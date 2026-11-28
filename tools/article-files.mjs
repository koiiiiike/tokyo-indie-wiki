import { lstat, readFile, readdir, realpath } from "node:fs/promises";
import path from "node:path";

// Repository guides that live beside articles but are never Cosense pages.
// AGENTS.md and CLAUDE.md are agent instructions; README.md is an index.
const managementFiles = new Set(["readme.md", "agents.md", "claude.md"]);

export const isManagementFile = (filename) => managementFiles.has(path.basename(filename).toLowerCase());

export async function assertArticlePath(filename, root = process.cwd()) {
  const absolute = path.resolve(root, filename);
  const articlesRoot = path.join(root, "articles");
  const relative = path.relative(articlesRoot, absolute);
  if (!relative || relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    throw new Error(`Only files below articles/ can be converted or published: ${filename}`);
  }
  if (path.extname(absolute).toLowerCase() !== ".md" || isManagementFile(absolute)) {
    throw new Error(`Not an article Markdown file: ${filename}`);
  }
  const info = await lstat(absolute);
  if (!info.isFile()) throw new Error(`Not a regular article file: ${filename}`);
  const actualRelative = path.relative(await realpath(articlesRoot), await realpath(absolute));
  if (actualRelative === ".." || actualRelative.startsWith(`..${path.sep}`) || path.isAbsolute(actualRelative)) {
    throw new Error(`Article path escapes articles/: ${filename}`);
  }
  return absolute;
}

export async function collectArticleFiles(targets = ["articles"], { root = process.cwd(), recursive = true, allowMissing = false } = {}) {
  const articlesRoot = path.join(root, "articles");
  async function collect(target, explicit = true) {
    const absolute = path.resolve(root, target);
    const relative = path.relative(articlesRoot, absolute);
    if (relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
      throw new Error(`Only targets within articles/ are supported: ${target}`);
    }
    let info;
    try { info = await lstat(absolute); }
    catch (error) { if (allowMissing && explicit && error.code === "ENOENT") return []; throw error; }
    if (info.isFile()) return [await assertArticlePath(absolute, root)];
    if (!info.isDirectory()) throw new Error(`Not a regular article target: ${target}`);
    const actualRelative = path.relative(await realpath(articlesRoot), await realpath(absolute));
    if (actualRelative === ".." || actualRelative.startsWith(`..${path.sep}`) || path.isAbsolute(actualRelative)) {
      throw new Error(`Article directory escapes articles/: ${target}`);
    }
    const files = [];
    for (const entry of await readdir(absolute, { withFileTypes: true })) {
      if (isManagementFile(entry.name)) continue;
      if (entry.isDirectory() && recursive) files.push(...await collect(path.join(absolute, entry.name), false));
      else if (entry.isFile() && path.extname(entry.name).toLowerCase() === ".md") files.push(await assertArticlePath(path.join(absolute, entry.name), root));
      else if (entry.isSymbolicLink()) throw new Error(`Symbolic links are not article targets: ${path.join(absolute, entry.name)}`);
    }
    return files;
  }
  const files = [...new Set((await Promise.all(targets.map((target) => collect(target)))).flat())].sort((a, b) => a.localeCompare(b, "en"));
  if (files.length === 0) throw new Error("No article Markdown files found in the requested scope");
  return files;
}

export function parseArticleTitle(markdown, filename) {
  const title = markdown.match(/^#\s+(.+?)\s*$/m)?.[1]?.trim();
  if (!title) throw new Error(`The Markdown article has no level-one heading: ${filename}`);
  return title;
}

export async function readArticleMetadata(filename, root = process.cwd()) {
  const absolute = await assertArticlePath(filename, root);
  const markdown = await readFile(absolute, "utf8");
  return { absolute, source: path.relative(root, absolute), title: parseArticleTitle(markdown, filename), markdown };
}

export function assertUniqueTitles(articles) {
  const sourcesByTitle = new Map();
  for (const article of articles) sourcesByTitle.set(article.title, [...(sourcesByTitle.get(article.title) ?? []), article.source]);
  const duplicates = [...sourcesByTitle].filter(([, sources]) => sources.length > 1);
  if (duplicates.length) throw new Error(`Duplicate Cosense titles: ${duplicates.map(([title, sources]) => `${JSON.stringify(title)}: ${sources.join(", ")}`).join("; ")}`);
}

export async function validateArticleFiles(files, root = process.cwd()) {
  if (files.length === 0) throw new Error("No article Markdown files found in the requested scope");
  const articles = await Promise.all(files.map((file) => readArticleMetadata(file, root)));
  assertUniqueTitles(articles);
  return articles;
}
