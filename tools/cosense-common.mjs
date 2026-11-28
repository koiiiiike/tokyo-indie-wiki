import { createRequire } from "node:module";
import { execFile } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import os from "node:os";
import { promisify } from "node:util";

const require = createRequire(import.meta.url);
import { parseArticleTitle, readArticleMetadata } from "./article-files.mjs";
const execFileAsync = promisify(execFile);

export const root = process.cwd();
export const project = "tokyo-indie";

export async function buildArticle(filename) {
  const { absolute, markdown } = await readArticleMetadata(filename, root);
  return { absolute, ...await buildArticleFromMarkdown(markdown, path.relative(root, absolute)) };
}

// Converts Markdown that is not read from the working tree, such as an older
// Git revision. `source` is the repository-relative path used in messages.
export async function buildArticleFromMarkdown(markdown, source) {
  const title = parseArticleTitle(markdown, source);
  const md2sb = require("md2sb").default;

  const converted = (await md2sb(markdown)).replace(/\r\n/g, "\n").replace(/\n$/, "");
  const lines = converted.split("\n");
  lines[0] = title;
  // md2sb renders a standalone Markdown link as `[[URL URL]]`. Cosense
  // recognizes a standalone YouTube URL only as `[URL]`, which is the form
  // required for the official-video embed at the beginning of song articles.
  for (let index = 1; index < lines.length; index += 1) {
    const match = lines[index].match(/^(\s*)\[\[(https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=[^\s\]]+|youtu\.be\/[^\s\]]+)) \2\]\]$/);
    if (match) lines[index] = `${match[1]}[${match[2]}]`;
  }
  if (lines[1] === "") lines.splice(1, 1);
  const text = lines.join("\n");

  return {
    source,
    title,
    lines,
    text,
    body: lines.slice(1).join("\n"),
    fingerprint: createHash("sha256").update(markdown).digest("hex"),
  };
}

export function pageUrl(title) {
  return `https://scrapbox.io/${project}/${encodeURIComponent(title)}`;
}

const isRateLimited = (error) => /HTTP 429|TooManyRequests/.test(`${error.stderr ?? ""}\n${error.message ?? ""}`);

// Cosense answers HTTP 429 when pages are read too quickly. Reads are retried
// with exponential backoff; COSENSE_RETRY_BASE_MS shortens the wait in tests.
export async function withRateLimitRetry(task, { retries = 6, baseMs = Number(process.env.COSENSE_RETRY_BASE_MS ?? 2000) } = {}) {
  for (let attempt = 0; ; attempt += 1) {
    try { return await task(); }
    catch (error) {
      if (attempt >= retries || !isRateLimited(error)) throw error;
      const wait = baseMs * 2 ** attempt * (1 + Math.random() / 2);
      await new Promise((resolve) => setTimeout(resolve, wait));
    }
  }
}

export async function readPage(title) {
  try {
    const { stdout } = await withRateLimitRetry(() => execFileAsync("cosense", ["readPage", pageUrl(title)], { encoding: "utf8", maxBuffer: 20 * 1024 * 1024 }));
    return JSON.parse(stdout);
  } catch (error) {
    throw new Error(`Could not check existing page ${title} through cosense CLI: ${error.message}`);
  }
}

export async function getPageState(title) {
  const page = await readPage(title);
  return {
    exists: page.persistent === true,
    persistent: page.persistent === true,
    title: page.title,
    text: Array.isArray(page.lines) ? page.lines.map((line) => line.text).join("\n") : null,
  };
}

export function pageMatchesArticle(article, state) {
  // The CLI input is article.text + one final newline. readPage can preserve
  // that newline as an empty last line; do not discard any other differences.
  return state.persistent && state.title === article.title &&
    (state.text === article.text || state.text === `${article.text}\n`);
}

export function hasUnresolvedFailure(item) {
  return ["failed", "unverified"].includes(item.status) || Boolean(item.error);
}

export function markPublished(item) {
  item.status = "published";
  item.completedAt = new Date().toISOString();
  item.error = null;
}

export function reconcilePage(item, article, state) {
  const unresolved = hasUnresolvedFailure(item);
  if (state.persistent) {
    if (unresolved) {
      if (pageMatchesArticle(article, state)) markPublished(item);
      else {
        item.status = "unverified";
        item.error ||= `Persistent page title/body does not match the current article: ${article.title}`;
        delete item.completedAt;
      }
    } else {
      item.status = "existing";
      item.completedAt = new Date().toISOString();
      item.error = null;
    }
  } else {
    item.status = unresolved ? "failed" : "pending";
    if (unresolved) item.error ||= `Previous publication has not been verified: ${article.title}`;
    delete item.completedAt;
  }
}

export async function publishArticle(article) {
  const temporaryDirectory = await mkdtemp(path.join(os.tmpdir(), "tokyo-indie-cosense-"));
  try {
    const inputFile = path.join(temporaryDirectory, "article.txt");
    await writeFile(inputFile, `${article.text}\n`, "utf8");
    const preview = await execFileAsync("cosense", ["previewEdit", "--new", "--input-file", inputFile, `https://scrapbox.io/${project}/`], { encoding: "utf8", maxBuffer: 20 * 1024 * 1024 });
    const previewId = preview.stdout.match(/^previewId:\s*(.+)$/m)?.[1];
    const previewTitle = preview.stdout.match(/^title:\s*(.+)$/m)?.[1];
    if (!previewId || previewTitle !== article.title || !/^status:\s+create$/m.test(preview.stdout)) throw new Error(`Unsafe create preview for ${article.title}`);
    const submitted = await execFileAsync("cosense", ["submitEdit", `https://scrapbox.io/${project}/`, previewId], { encoding: "utf8", maxBuffer: 20 * 1024 * 1024 });
    if (submitted.stdout.match(/^title:\s*(.+)$/m)?.[1] !== article.title || !/^commitId:\s+.+$/m.test(submitted.stdout)) throw new Error(`Unexpected create response for ${article.title}`);
    const state = await getPageState(article.title);
    if (!pageMatchesArticle(article, state)) throw new Error(`Post-publication verification failed for ${article.title}`);
  } finally { await rm(temporaryDirectory, { recursive: true, force: true }); }
}
