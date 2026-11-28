#!/usr/bin/env node

// Applies the article changes between two Git revisions to Cosense.
// A page is changed only when its current Cosense text equals a version of the
// article that Git knows (the starting revision or a commit inside the range).
// Pages edited directly on Cosense, missing pages and title collisions stop the
// sync for that article and make the command exit with 1. Deleted articles are
// reported and never deleted from Cosense.

import { execFile } from "node:child_process";
import { appendFile, mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { collectArticleFiles, isManagementFile, validateArticleFiles } from "./article-files.mjs";
import {
  buildArticleFromMarkdown,
  pageMatchesArticle,
  pageUrl,
  project,
  publishArticle,
  readPage,
  root,
} from "./cosense-common.mjs";

const execFileAsync = promisify(execFile);
const projectUrl = `https://scrapbox.io/${project}/`;
const cliOptions = { encoding: "utf8", maxBuffer: 20 * 1024 * 1024 };

function usage() {
  console.log(`Usage:
  npm run cosense:sync -- --from REV [--to REV] [--dry-run] [--concurrency N] [--create-missing] [--overwrite] [--path ARTICLE.md ...]

Applies article additions and changes between two Git revisions to the ${project} Cosense project.
--to defaults to HEAD and must be the checked-out commit.
--dry-run reads Cosense pages and prints the plan without editing.
--concurrency sets how many pages are read at once (default 4, 1-16; HTTP 429 is retried with backoff). Edits always run one at a time.
Pages whose Cosense text matches no Git version of the article are reported as conflicts and left unchanged.
--overwrite replaces such pages with the current article instead (Git is treated as correct).
--create-missing creates a changed article whose page is not found on Cosense.
Cosense titles ignore letter case; a page whose title differs only in case is another page and is never edited.
--path limits the sync to the given article files (repeatable).
Deleted articles are reported only.`);
}

export function parseArgs(args) {
  if (args.includes("--help") || args.includes("-h")) return { help: true };
  const options = { dryRun: false, to: "HEAD", concurrency: 4, createMissing: false, overwrite: false, paths: [] };
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === "--dry-run") options.dryRun = true;
    else if (arg === "--create-missing") options.createMissing = true;
    else if (arg === "--overwrite") options.overwrite = true;
    else if (arg === "--path") {
      const value = args[index + 1];
      if (!value || value.startsWith("--")) throw new Error("--path needs an article file");
      const normalized = path.posix.normalize(value.replaceAll(path.sep, "/"));
      if (!isArticlePath(normalized) || normalized.includes("..")) throw new Error(`--path must be an article Markdown file below articles/: ${value}`);
      options.paths.push(normalized);
      index += 1;
    }
    else if (arg === "--concurrency") {
      const value = Number(args[index + 1]);
      if (!Number.isInteger(value) || value < 1 || value > 16) throw new Error("--concurrency needs an integer from 1 to 16");
      options.concurrency = value;
      index += 1;
    } else if (arg === "--from" || arg === "--to") {
      const value = args[index + 1];
      if (!value || value.startsWith("--")) throw new Error(`${arg} needs a Git revision`);
      options[arg.slice(2)] = value;
      index += 1;
    } else throw new Error(`Unknown argument: ${arg}`);
  }
  if (!options.from) throw new Error("--from is required");
  return options;
}

async function git(args) {
  const { stdout } = await execFileAsync("git", args, { cwd: root, ...cliOptions });
  return stdout;
}

async function resolveCommit(rev) {
  return (await git(["rev-parse", "--verify", "--end-of-options", `${rev}^{commit}`])).trim();
}

async function showFile(commit, file) {
  try { return await git(["show", `${commit}:${file}`]); }
  catch { return null; }
}

export const isArticlePath = (file) => file.startsWith("articles/") && path.extname(file).toLowerCase() === ".md" && !isManagementFile(file);

// Parses `git diff --name-status -z -M` into article additions, changes and
// deletions. A rename across the articles/ boundary is an addition or deletion.
export function parseNameStatus(output) {
  const fields = output.split("\0");
  const changes = [];
  for (let index = 0; index < fields.length && fields[index];) {
    const status = fields[index++];
    let oldPath = null;
    let newPath = null;
    if (/^[RC]/.test(status)) { oldPath = fields[index++]; newPath = fields[index++]; }
    else if (status === "D") oldPath = fields[index++];
    else { newPath = fields[index++]; if (status === "M" || status === "T") oldPath = newPath; }
    if (status.startsWith("C")) oldPath = null; // A copy leaves the source page as it is.
    if (oldPath && !isArticlePath(oldPath)) oldPath = null;
    if (newPath && !isArticlePath(newPath)) newPath = null;
    if (oldPath && newPath) changes.push({ kind: "modify", oldPath, newPath });
    else if (newPath) changes.push({ kind: "add", newPath });
    else if (oldPath) changes.push({ kind: "delete", oldPath });
  }
  return changes;
}

// Line-level edit operations that turn `current` (Cosense lines with ids)
// into `target` (text lines). Unchanged lines keep their ids and history.
export function buildEditOps(current, target) {
  const n = current.length;
  const m = target.length;
  const width = m + 1;
  const lcs = new Uint32Array((n + 1) * width);
  for (let i = n - 1; i >= 0; i -= 1) {
    for (let j = m - 1; j >= 0; j -= 1) {
      lcs[i * width + j] = current[i].text === target[j]
        ? lcs[(i + 1) * width + j + 1] + 1
        : Math.max(lcs[(i + 1) * width + j], lcs[i * width + j + 1]);
    }
  }
  const ops = [];
  let i = 0;
  let j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && current[i].text === target[j]) { i += 1; j += 1; continue; }
    const deleted = [];
    const inserted = [];
    while ((i < n || j < m) && !(i < n && j < m && current[i].text === target[j])) {
      if (j >= m || (i < n && lcs[(i + 1) * width + j] >= lcs[i * width + j + 1])) deleted.push(current[i++]);
      else inserted.push(target[j++]);
    }
    const paired = Math.min(deleted.length, inserted.length);
    for (let k = 0; k < paired; k += 1) ops.push({ replace: deleted[k].id, text: inserted[k] });
    for (const line of deleted.slice(paired)) ops.push({ delete: line.id });
    if (inserted.length > paired) ops.push({ insertBefore: i < n ? current[i].id : "_end", text: inserted.slice(paired).join("\n") });
  }
  return ops;
}

const textOf = (page) => (Array.isArray(page.lines) ? page.lines.map((line) => line.text).join("\n") : null);
const sameText = (article, text) => text === article.text || text === `${article.text}\n`;

async function previousVersions(change, from, to, finalArticle) {
  const paths = [...new Set([change.oldPath, change.newPath].filter(Boolean))];
  const commits = [from, ...(await git(["log", "--format=%H", `${from}..${to}`, "--", ...paths])).split("\n").filter(Boolean)];
  const versions = [];
  const seen = new Set([finalArticle.text]);
  for (const commit of commits) {
    for (const file of paths) {
      const markdown = await showFile(commit, file);
      if (markdown === null) continue;
      let article;
      try { article = await buildArticleFromMarkdown(markdown, file); }
      catch { continue; }
      if (!seen.has(article.text)) { seen.add(article.text); versions.push(article); }
    }
  }
  return versions;
}

async function updatePage(page, article) {
  const ops = buildEditOps(page.lines, article.lines);
  const temporaryDirectory = await mkdtemp(path.join(os.tmpdir(), "tokyo-indie-cosense-sync-"));
  try {
    const inputFile = path.join(temporaryDirectory, "ops.json");
    await writeFile(inputFile, JSON.stringify({ ops }), "utf8");
    const preview = await execFileAsync("cosense", ["previewEdit", "--input-file", inputFile, projectUrl, page.id], cliOptions);
    const previewId = preview.stdout.match(/^previewId:\s*(.+)$/m)?.[1];
    const previewTitle = preview.stdout.match(/^title:\s*(.+)$/m)?.[1];
    if (!previewId || previewTitle !== article.title || !/^status:\s+update$/m.test(preview.stdout)) throw new Error(`Unsafe update preview for ${article.title}`);
    const submitted = await execFileAsync("cosense", ["submitEdit", projectUrl, previewId], cliOptions);
    if (submitted.stdout.match(/^title:\s*(.+)$/m)?.[1] !== article.title || !/^commitId:\s+.+$/m.test(submitted.stdout)) throw new Error(`Unexpected update response for ${article.title}`);
  } finally { await rm(temporaryDirectory, { recursive: true, force: true }); }
  const after = await readPage(article.title);
  if (!pageMatchesArticle(article, { persistent: after.persistent === true, title: after.title, text: textOf(after) })) {
    throw new Error(`Post-update verification failed for ${article.title}`);
  }
  return ops.length;
}

// Reads Cosense and decides what to do with one change. Planning makes no
// edits, so it runs concurrently; `apply` is run later, one page at a time.
async function planChange(change, context) {
  const { from, to } = context;
  if (change.kind === "delete") {
    const old = await buildArticleFromMarkdown(await git(["show", `${from}:${change.oldPath}`]), change.oldPath);
    return { status: "deleted-in-git", title: old.title, source: change.oldPath, note: "Cosense page left unchanged" };
  }
  const article = await buildArticleFromMarkdown(await git(["show", `${to}:${change.newPath}`]), change.newPath);
  const result = { title: article.title, source: change.newPath };
  const target = await readPage(article.title);
  const create = (note) => ({
    ...result, status: "would-create", ...(note ? { note } : {}),
    apply: async () => { await publishArticle(article); return { ...result, status: "created", ...(note ? { note } : {}) }; },
  });
  const update = (page, note, renamed = page.title !== article.title ? { renamedFrom: page.title } : {}) => {
    const count = buildEditOps(page.lines, article.lines).length;
    const text = [note, `${count} line operation(s)`].filter(Boolean).join("; ");
    return {
      ...result, ...renamed, status: "would-update", note: text,
      apply: async () => ({ ...result, ...renamed, status: "updated", note: [note, `${await updatePage(page, article)} line operation(s)`].filter(Boolean).join("; ") }),
    };
  };
  // Cosense resolves titles without regard to letter case, so readPage("COSMOS")
  // may return the page "cosmos". Only an exact title is the article's page.
  const exact = (page, title) => page.persistent === true && page.title === title;
  const caseVariant = (page, title) => page.persistent === true && page.title !== title;
  if (caseVariant(target, article.title)) {
    return { ...result, status: "conflict", note: `The title is taken by the different page ${JSON.stringify(target.title)} (Cosense titles ignore letter case)` };
  }

  if (change.kind === "add") {
    if (!exact(target, article.title)) return create();
    if (sameText(article, textOf(target))) return { ...result, status: "unchanged" };
    if (context.overwrite) return update(target, "overwrote the existing page");
    return { ...result, status: "conflict", note: "A different page with this title already exists" };
  }

  const previous = await previousVersions(change, from, to, article);
  if (exact(target, article.title) && sameText(article, textOf(target))) return { ...result, status: "unchanged" };
  if (previous.length === 0) return { ...result, status: "unchanged", note: "Converted text did not change" };

  // The page is looked up by every earlier title, newest first, so that a
  // title change inside the range is followed to the page that still has it.
  // The new title comes last: a different page there blocks the rename.
  const earlierTitles = previous.slice().reverse().map((version) => version.title).filter((title) => title !== article.title);
  const titles = [...new Set([...earlierTitles, article.title])];
  let page = null;
  const skipped = [];
  for (const title of titles) {
    const found = title === article.title ? target : await readPage(title);
    if (exact(found, title)) { page = found; break; }
    if (caseVariant(found, title)) skipped.push(`${JSON.stringify(title)} resolved to the different page ${JSON.stringify(found.title)}`);
  }
  if (!page) {
    const note = [`No Cosense page found for ${titles.map((title) => JSON.stringify(title)).join(", ")}`, ...skipped].join("; ");
    return context.createMissing ? create(note) : { ...result, status: "conflict", note: `${note}; use --create-missing to create it` };
  }
  if (page.title !== article.title && target.persistent === true) {
    return { ...result, status: "conflict", note: `Cannot rename ${JSON.stringify(page.title)}: the new title is already used` };
  }
  const known = previous.find((version) => version.title === page.title && sameText(version, textOf(page)));
  if (!known) {
    if (context.overwrite) return update(page, "overwrote edits made on Cosense");
    return { ...result, status: "conflict", note: `Cosense text of ${JSON.stringify(page.title)} matches no Git version; it may have been edited on Cosense` };
  }
  return update(page);
}

async function mapConcurrent(items, limit, task) {
  const results = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await task(items[index]);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

async function writeSummary(results, context) {
  if (!process.env.GITHUB_STEP_SUMMARY) return;
  const escape = (value) => String(value ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");
  const rows = results.map((item) => `| ${escape(item.status)} | ${escape(item.title)} | ${escape(item.source)} | ${escape([item.renamedFrom && `renamed from ${item.renamedFrom}`, item.note].filter(Boolean).join("; "))} |`);
  await appendFile(process.env.GITHUB_STEP_SUMMARY, [
    `## Cosense sync${context.dryRun ? " (dry run)" : ""}`,
    "",
    `Range: \`${context.from.slice(0, 12)}..${context.to.slice(0, 12)}\``,
    "",
    ...(rows.length ? ["| Status | Page | Source | Note |", "|---|---|---|---|", ...rows] : ["No article changes."]),
    "",
  ].join("\n"));
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) { usage(); return; }
  const from = await resolveCommit(options.from);
  const to = await resolveCommit(options.to);
  if (to !== await resolveCommit("HEAD")) throw new Error(`--to must be the checked-out commit (HEAD): ${options.to}`);
  try { await git(["merge-base", "--is-ancestor", from, to]); }
  catch { throw new Error(`--from ${options.from} is not an ancestor of ${options.to}`); }

  const changes = parseNameStatus(await git(["diff", "--name-status", "-z", "-M", "--no-ext-diff", from, to, "--", ...(options.paths.length ? options.paths : ["articles"])]));
  const context = { from, to, dryRun: options.dryRun, createMissing: options.createMissing, overwrite: options.overwrite };
  console.log(`Range: ${from.slice(0, 12)}..${to.slice(0, 12)}`);
  console.log(`${changes.length} article change(s)`);
  if (changes.some((change) => change.kind !== "delete")) {
    // Same validation as the publishers: every current title must be unique.
    await validateArticleFiles(await collectArticleFiles(["articles"], { root }), root);
  }

  const failed = (change, error) => ({ status: "failed", source: change.newPath ?? change.oldPath, note: error.message });
  const plans = await mapConcurrent(changes, options.concurrency, (change) => planChange(change, context).catch((error) => failed(change, error)));
  const results = [];
  for (const [index, plan] of plans.entries()) {
    let result = plan;
    if (!options.dryRun && plan.apply) {
      // A page may change between planning and editing; the create preview
      // and the update commitId make the CLI reject such an edit.
      try { result = await plan.apply(); }
      catch (error) { result = failed(changes[index], error); }
    }
    results.push(result);
    const extra = [result.renamedFrom && `renamed from ${result.renamedFrom}`, result.note].filter(Boolean).join("; ");
    console.log(`${result.status}: ${result.title ?? "(unknown)"} <- ${result.source}${extra ? ` (${extra})` : ""}`);
    if (["created", "updated", "unchanged"].includes(result.status) && result.title) console.log(`  ${pageUrl(result.title)}`);
  }
  await writeSummary(results, context);
  const counts = Object.entries(Object.groupBy(results, (item) => item.status)).map(([status, items]) => `${status} ${items.length}`);
  console.log(counts.length ? counts.join(", ") : "Nothing to sync");
  if (results.some((item) => ["conflict", "failed"].includes(item.status))) process.exitCode = 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(`Cosense sync failed: ${error.message}`);
    process.exitCode = 1;
  });
}
