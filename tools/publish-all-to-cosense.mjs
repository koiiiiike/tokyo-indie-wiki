#!/usr/bin/env node

import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { collectArticleFiles, validateArticleFiles } from "./article-files.mjs";
import process from "node:process";
import {
  buildArticle,
  getPageState,
  hasUnresolvedFailure,
  markPublished,
  pageMatchesArticle,
  pageUrl,
  project,
  publishArticle,
  reconcilePage,
  root,
} from "./cosense-common.mjs";

const articlesRoot = path.join(root, "articles");
const outputRoot = path.join(root, "exports", "cosense");
const manifestRoot = path.join(root, "publishing", "cosense");
let manifestPath = path.join(manifestRoot, "publish-all-manifest.json");
function usage() {
  console.log(`Usage:\n  npm run publish:all -- --dry-run [--events | --artists]\n  npm run publish:all -- [--skip-preflight] [--events | --artists]\n  npm run publish:events -- [--dry-run]\n  npm run publish:artists -- [--dry-run]\n\nConverts, preflights, and sequentially publishes Markdown articles through the Cosense CLI. --events selects articles/events/ recursively; --artists selects articles/artists/ directly. README.md and AGENTS.md are excluded.`);
}

function parseArgs() {
  const args = process.argv.slice(2);
  if (args.includes("--help") || args.includes("-h")) { usage(); process.exit(0); }
  const allowed = new Set(["--dry-run", "--skip-preflight", "--events", "--artists"]);
  const unknown = args.find((arg) => !allowed.has(arg));
  if (unknown) throw new Error(`Unknown argument: ${unknown}`);
  if (args.includes("--dry-run") && args.includes("--skip-preflight")) throw new Error("--skip-preflight cannot be used with --dry-run");
  if (args.includes("--events") && args.includes("--artists")) throw new Error("--events and --artists cannot be combined");
  return { dryRun: args.includes("--dry-run"), skipPreflight: args.includes("--skip-preflight"), scope: args.includes("--events") ? "events" : args.includes("--artists") ? "artists" : "all" };
}

async function collectArticles(scope) {
  const target = scope === "all" ? articlesRoot : path.join(articlesRoot, scope);
  const files = await collectArticleFiles([target], { recursive: scope !== "artists" });
  await validateArticleFiles(files);
  return Promise.all(files.map(buildArticle));
}

function outputPath(article) {
  return path.join(outputRoot, article.source.replace(/^articles\//, "").replace(/\.md$/i, ".txt"));
}

async function loadManifest() {
  try { return JSON.parse(await readFile(manifestPath, "utf8")); }
  catch (error) { if (error.code === "ENOENT") return null; throw new Error(`Could not read publish manifest: ${error.message}`); }
}

async function saveManifest(manifest) {
  manifest.updatedAt = new Date().toISOString();
  await mkdir(path.dirname(manifestPath), { recursive: true });
  const temporary = `${manifestPath}.tmp`;
  await writeFile(temporary, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  await rename(temporary, manifestPath);
}

function mergeManifest(previous, articles) {
  const oldItems = new Map((previous?.items ?? []).map((item) => [item.source, item]));
  return {
    version: 1, project,
    generatedAt: previous?.generatedAt ?? new Date().toISOString(), updatedAt: new Date().toISOString(),
    items: articles.map((article) => {
      const old = oldItems.get(article.source);
      const sameTitle = old?.title === article.title;
      const unresolved = sameTitle && hasUnresolvedFailure(old);
      const reusable = sameTitle && (unresolved || (old?.fingerprint === article.fingerprint && ["published", "existing"].includes(old.status)));
      return {
        source: article.source,
        output: path.relative(root, outputPath(article)),
        title: article.title,
        url: pageUrl(article.title),
        fingerprint: article.fingerprint,
        status: reusable ? old.status : "pending",
        error: unresolved ? old.error ?? `Previous publication has not been verified: ${article.title}` : null,
        ...(reusable && !unresolved && old.completedAt ? { completedAt: old.completedAt } : {}),
      };
    }),
  };
}


async function convertAll(articles) {
  for (const article of articles) {
    const filename = outputPath(article);
    await mkdir(path.dirname(filename), { recursive: true });
    await writeFile(filename, `${article.text}\n`, "utf8");
  }
}

async function preflight(manifest, articlesBySource) {
  console.log(`Preflight: checking ${manifest.items.length} page(s)`);
  const pendingItems = manifest.items;
  const concurrency = 12;
  for (let index = 0; index < pendingItems.length; index += concurrency) {
    const batch = pendingItems.slice(index, index + concurrency);
    await Promise.all(batch.map(async (item) => {
      const state = await getPageState(item.title);
      reconcilePage(item, articlesBySource.get(item.source), state);
    }));
    if ((index + batch.length) % 120 === 0 || index + batch.length === pendingItems.length) {
      console.log(`Preflight: ${index + batch.length}/${pendingItems.length}`);
    }
  }
  await saveManifest(manifest);
}

function printSummary(manifest, dryRun) {
  const counts = Object.groupBy(manifest.items, (item) => item.status);
  console.log(`Summary: ${manifest.items.length} total, ${counts.pending?.length ?? 0} pending, ${counts.published?.length ?? 0} published, ${counts.existing?.length ?? 0} existing, ${counts.failed?.length ?? 0} failed, ${counts.unverified?.length ?? 0} unverified`);
  if (dryRun) console.log(`Manifest: ${path.relative(root, manifestPath)}`);
}

function setExitStatus(manifest) {
  if (manifest.items.some(hasUnresolvedFailure)) process.exitCode = 1;
}

async function main() {
  const { dryRun, skipPreflight, scope } = parseArgs();
  if (scope === "events") manifestPath = path.join(manifestRoot, "events", "publish-events-manifest.json");
  if (scope === "artists") manifestPath = path.join(manifestRoot, "publish-manifest.json");
  const previous = await loadManifest();
  const articles = await collectArticles(scope);
  if (skipPreflight && !previous) throw new Error("Run a full --dry-run before --skip-preflight");
  const articlesBySource = new Map(articles.map((article) => [article.source, article]));
  console.log(scope === "all" ? "Scope: articles/ (all article files)" : `Scope: articles/${scope}/ only`);
  await convertAll(articles);
  const manifest = mergeManifest(previous, articles);
  await saveManifest(manifest);
  if (!skipPreflight) await preflight(manifest, articlesBySource);
  else console.log("Preflight: skipped; using the current manifest state");
  printSummary(manifest, dryRun);
  if (dryRun) { setExitStatus(manifest); return; }

  for (const item of manifest.items) {
      if (!["pending", "failed", "unverified"].includes(item.status) && !hasUnresolvedFailure(item)) continue;
      const article = articlesBySource.get(item.source);
      try {
        const state = await getPageState(article.title);
        if (state.persistent) {
          reconcilePage(item, article, state);
          await saveManifest(manifest);
          if (item.status === "unverified") {
            console.error(`Unverified; not overwritten: ${item.url}: ${item.error}`);
            setExitStatus(manifest);
            return;
          }
          console.log(item.status === "published" ? `Published: ${item.url}` : `Already persistent; skipped: ${item.url}`);
          continue;
        }
        console.log(`Publishing: ${item.title}`);
        await publishArticle(article);
        markPublished(item);
        await saveManifest(manifest);
        console.log(`Published: ${item.url}`);
      } catch (error) {
        item.error = error.message;
        delete item.completedAt;
        try {
          const state = await getPageState(article.title);
          if (pageMatchesArticle(article, state)) markPublished(item);
          else item.status = state.persistent ? "unverified" : "failed";
        } catch (verificationError) {
          item.status = "unverified";
          item.error = `${error.message}; follow-up verification failed: ${verificationError.message}`;
        }
        await saveManifest(manifest);
        if (item.status === "published") { console.log(`Published: ${item.url}`); continue; }
        throw error;
      }
    }
  printSummary(manifest, false);
  setExitStatus(manifest);
}

main().catch((error) => { console.error(`Cosense all-article publishing failed: ${error.message}`); process.exitCode = 1; });
