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

const outputRoot = path.join(root, "exports", "cosense", "music");
const manifestRoot = path.join(root, "publishing", "cosense", "music");

function usage() {
  console.log(`Usage:
  npm run publish:music -- --dry-run
  npm run publish:music -- --artist sham-cats --dry-run
  npm run publish:music

Converts, preflights, and sequentially publishes Markdown articles below
articles/releases/ and articles/songs/ (excluding README.md and AGENTS.md) to ${project}.
--artist selects only files stored below that artist's directories.
The command never appends to an existing persistent Cosense page.`);
}

function parseArgs() {
  const args = process.argv.slice(2);
  if (args.includes("--help") || args.includes("-h")) {
    usage();
    process.exit(0);
  }
  const artistFlagIndex = args.indexOf("--artist");
  const artist = artistFlagIndex === -1 ? null : args[artistFlagIndex + 1];
  const allowed = new Set(["--dry-run", "--skip-preflight", "--artist"]);
  const unknown = args.find((arg, index) => !allowed.has(arg) && !(artistFlagIndex !== -1 && index === artistFlagIndex + 1));
  if (unknown) throw new Error(`Unknown argument: ${unknown}`);
  if (artistFlagIndex !== -1 && (!artist || !/^[a-z0-9][a-z0-9-]*$/.test(artist))) {
    throw new Error("--artist requires an article-directory slug, for example --artist sham-cats");
  }
  if (args.filter((arg) => arg === "--artist").length > 1) throw new Error("Specify --artist at most once");
  if (args.includes("--dry-run") && args.includes("--skip-preflight")) {
    throw new Error("--skip-preflight cannot be used with --dry-run");
  }
  return {
    dryRun: args.includes("--dry-run"),
    skipPreflight: args.includes("--skip-preflight"),
    artist,
  };
}

async function collectArticles(artist) {
  const roots = [path.join(root, "articles", "releases"), path.join(root, "articles", "songs")];
  const targets = artist ? roots.map((directory) => path.join(directory, artist)) : roots;
  const files = await collectArticleFiles(targets, { allowMissing: Boolean(artist) });
  await validateArticleFiles(files);
  const articles = await Promise.all(files.map(buildArticle));
  return articles.sort((left, right) => {
    const leftParts = left.source.split("/");
    const rightParts = right.source.split("/");
    const artistOrder = leftParts[2].localeCompare(rightParts[2], "en");
    if (artistOrder !== 0) return artistOrder;
    const typeOrder = leftParts[1].localeCompare(rightParts[1], "en");
    if (typeOrder !== 0) return typeOrder;
    return left.source.localeCompare(right.source, "en");
  });
}

function outputPath(article) {
  return path.join(outputRoot, article.source.replace(/^articles\//, "").replace(/\.md$/i, ".txt"));
}

function manifestPathFor(artist) {
  return artist
    ? path.join(manifestRoot, "by-artist", artist, "publish-music-manifest.json")
    : path.join(manifestRoot, "publish-music-manifest.json");
}

async function loadManifest(manifestPath) {
  try { return JSON.parse(await readFile(manifestPath, "utf8")); }
  catch (error) { if (error.code === "ENOENT") return null; throw new Error(`Could not read publish manifest: ${error.message}`); }
}

function mergeManifest(previous, articles, artist) {
  const oldItems = new Map((previous?.items ?? []).map((item) => [item.source, item]));
  return {
    version: 1,
    project,
    scope: ["articles/releases", "articles/songs"],
    ...(artist ? { artist } : {}),
    generatedAt: previous?.generatedAt ?? new Date().toISOString(),
    updatedAt: new Date().toISOString(),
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

async function saveManifest(manifest, manifestPath) {
  manifest.updatedAt = new Date().toISOString();
  await mkdir(path.dirname(manifestPath), { recursive: true });
  const temporary = `${manifestPath}.tmp`;
  await writeFile(temporary, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  await rename(temporary, manifestPath);
}


async function convertAll(articles) {
  for (const article of articles) {
    const filename = outputPath(article);
    await mkdir(path.dirname(filename), { recursive: true });
    await writeFile(filename, `${article.text}\n`, "utf8");
  }
}

async function preflight(manifest, manifestPath, articlesBySource) {
  console.log(`Preflight: checking ${manifest.items.length} page(s)`);
  // An existing page can be skipped, but a previous failed or unverified
  // publication is resolved only by matching its title and full text.
  const pendingItems = manifest.items;
  const concurrency = 12;
  for (let index = 0; index < pendingItems.length; index += concurrency) {
    const batch = pendingItems.slice(index, index + concurrency);
    await Promise.all(batch.map(async (item) => {
      const state = await getPageState(item.title);
      reconcilePage(item, articlesBySource.get(item.source), state);
    }));
    if ((index + batch.length) % 120 === 0 || index + batch.length === pendingItems.length) console.log(`Preflight: ${index + batch.length}/${pendingItems.length}`);
  }
  await saveManifest(manifest, manifestPath);
}

function printSummary(manifest, dryRun, manifestPath) {
  const counts = Object.groupBy(manifest.items, (item) => item.status);
  console.log(`Summary: ${manifest.items.length} total, ${counts.pending?.length ?? 0} pending, ${counts.published?.length ?? 0} published, ${counts.existing?.length ?? 0} existing, ${counts.failed?.length ?? 0} failed, ${counts.unverified?.length ?? 0} unverified`);
  if (dryRun) console.log(`Manifest: ${path.relative(root, manifestPath)}`);
}

function setExitStatus(manifest) {
  if (manifest.items.some(hasUnresolvedFailure)) process.exitCode = 1;
}

async function main() {
  const { dryRun, skipPreflight, artist } = parseArgs();
  const manifestPath = manifestPathFor(artist);
  const previous = await loadManifest(manifestPath);
  const articles = await collectArticles(artist);
  if (skipPreflight && !previous) throw new Error("Run a full --dry-run before --skip-preflight");
  const manifest = mergeManifest(previous, articles, artist);
  const articlesBySource = new Map(articles.map((article) => [article.source, article]));
  await convertAll(articles);
  await saveManifest(manifest, manifestPath);
  if (skipPreflight) console.log("Preflight: skipped; using the current manifest state");
  else await preflight(manifest, manifestPath, articlesBySource);
  printSummary(manifest, dryRun, manifestPath);
  if (dryRun) {
    setExitStatus(manifest);
    return;
  }

  for (const item of manifest.items) {
      if (!["pending", "failed", "unverified"].includes(item.status) && !hasUnresolvedFailure(item)) continue;
      const article = articlesBySource.get(item.source);
      try {
        // Recheck immediately before any write, including resumed runs.
        const state = await getPageState(article.title);
        if (state.persistent) {
          reconcilePage(item, article, state);
          await saveManifest(manifest, manifestPath);
          if (item.status === "unverified") console.error(`Unverified; not overwritten: ${item.url}: ${item.error}`);
          else if (item.status === "published") console.log(`Published: ${item.url}`);
          else console.log(`Already persistent; skipped: ${item.url}`);
          continue;
        }
        console.log(`Publishing: ${item.title}`);
        await publishArticle(article);
        markPublished(item);
        await saveManifest(manifest, manifestPath);
        console.log(`Published: ${item.url}`);
      } catch (error) {
        item.error = error.message;
        delete item.completedAt;
        // A lost response can follow a successful save. Recovery still
        // requires an exact title/body match; existence alone is insufficient.
        try {
          const state = await getPageState(article.title);
          if (pageMatchesArticle(article, state)) markPublished(item);
          else item.status = state.persistent ? "unverified" : "failed";
        } catch (verificationError) {
          item.status = "unverified";
          item.error = `${error.message}; follow-up verification failed: ${verificationError.message}`;
        }
        await saveManifest(manifest, manifestPath);
        if (item.status === "published") console.log(`Published: ${item.url}`);
        else console.error(`${item.status === "unverified" ? "Unverified" : "Failed"}: ${item.title}: ${item.error}`);
      }
    }
  printSummary(manifest, false, manifestPath);
  setExitStatus(manifest);
}

main().catch((error) => {
  console.error(`Cosense music publishing failed: ${error.message}`);
  process.exitCode = 1;
});
