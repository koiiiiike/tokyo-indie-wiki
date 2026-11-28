import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { checkDocuments } from "../document-checks.mjs";

async function put(root, filename, content) {
  const absolute = path.join(root, filename);
  await mkdir(path.dirname(absolute), { recursive: true });
  await writeFile(absolute, content);
}

async function fixture(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), "wiki-document-check-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await put(root, ".gitignore", "/.local/\n/fromGPT/\n/research/legacy/\nnode_modules/\n");
  await put(root, "package.json", JSON.stringify({ scripts: { "docs:check": "node tools/check-docs.mjs" } }));
  await put(root, "articles/songs/demo/song.md", "# Song\n本文。\n");
  await put(root, "articles/songs/demo/README.md", "# Song index\n\n- 記事数：1件\n\n[Song](song.md)\n");
  return root;
}

test("document checks understand Markdown references and ignore Wiki links, code and local data", async (t) => {
  const root = await fixture(t);
  await put(root, "docs/guide.md", [
    "# Guide", "[Song][song]", "[Asset](<assets/a (b).png>)", "[Wiki page]",
    "`[Code example](missing.md)`", "```md", "[Another example](missing.md)", "```",
    "[song]: ../articles/songs/demo/song.md", "[song]: missing-definition.md",
    "npm run docs:check", "",
  ].join("\n"));
  await put(root, "docs/assets/a (b).png", "image fixture");
  await put(root, "new-docs/README.md", "# New shared docs\n[Guide](../docs/guide.md)\n");
  await put(root, "docs/.gitignore", "ignored.md\n");
  await put(root, "docs/ignored.md", "[Broken local file](missing.md)\n");
  await put(root, ".local/private.md", "[Broken local file](missing.md)\n");
  await put(root, "research/partial.md", "# Partial source contribution\n資料一件。\n");
  const result = await checkDocuments(root);
  assert.deepEqual(result.errors, []);
  assert.equal(result.stats.documents, 5);
  assert.equal(result.stats.articles, 1);
  assert.equal(await readFile(path.join(root, "articles/songs/demo/song.md"), "utf8"), "# Song\n本文。\n");
});

test("document checks reject broken files, case mismatches and paths outside the repository", async (t) => {
  const root = await fixture(t);
  await put(root, "docs/broken.md", "# Broken\n[Missing](missing.md)\n[Case](../articles/songs/demo/SONG.md)\n[Escape](../../outside.md)\n[Absolute](/tmp/example.md)\n");
  const { errors } = await checkDocuments(root);
  assert.equal(errors.length, 4);
  assert.ok(errors.some(error => error.message.includes("missing.md") && error.line === 2));
  assert.ok(errors.some(error => error.message.includes("SONG.md")));
  assert.ok(errors.some(error => error.message.includes("リポジトリ外")));
  assert.ok(errors.some(error => error.message.includes("相対リンク")));
});

test("article coverage and declared counts catch an unlinked new file", async (t) => {
  const root = await fixture(t);
  await put(root, "articles/songs/demo/new.md", "# New song\n本文。\n");
  const { errors } = await checkDocuments(root);
  assert.ok(errors.some(error => error.message.includes("正本への相対Markdownリンク") && error.message.includes("new.md")));
  assert.ok(errors.some(error => error.message.includes("記載1件 / 正本参照2件")));
});

test("shared articles count once in each index without duplicating canonical files", async (t) => {
  const root = await fixture(t);
  await put(root, "articles/songs/other/README.md", "# Shared song index\n- 記事数：1件\n[Shared song](../demo/song.md)\n");
  const { errors, stats } = await checkDocuments(root);
  assert.deepEqual(errors, []);
  assert.equal(stats.articles, 1);
  assert.equal(stats.indexCounts, 2);
});

test("general article navigation covers artists, fixed pages and nested event editions", async (t) => {
  const root = await fixture(t);
  await put(root, "articles/about.md", "# About\nBody\n");
  await put(root, "articles/artists/demo.md", "# Demo\nBody\n");
  await put(root, "articles/events/editions/demo/2026.md", "# Demo 2026\nBody\n");
  await put(root, "articles/README.md", "# Articles\n[About](about.md)\n");
  await put(root, "articles/artists/README.md", "# Artists\n[Demo](demo.md)\n");
  await put(root, "articles/events/editions/README.md", "# Editions\n[Demo 2026](demo/2026.md)\n");
  assert.deepEqual((await checkDocuments(root)).errors, []);
  await put(root, "articles/artists/new.md", "# New artist\nBody\n");
  assert.ok((await checkDocuments(root)).errors.some(error => error.file === "articles/artists/README.md" && error.message.includes("new.md")));
  await put(root, "articles/events/editions/README.md", "# Editions\n`demo/2026.md`\n");
  assert.ok((await checkDocuments(root)).errors.some(error => error.file === "articles/events/editions/README.md" && error.message.includes("2026.md")));
});

test("article titles are unique and code-block headings cannot replace a page title", async (t) => {
  const root = await fixture(t);
  await put(root, "articles/about.md", "# Song\nDuplicate page name.\n");
  await put(root, "articles/no-title.md", "```md\n# Example heading\n```\n");
  await put(root, "articles/ambiguous-title.md", "```md\n# Code heading\n```\n# Actual heading\n");
  const { errors } = await checkDocuments(root);
  assert.ok(errors.some(error => error.message.includes("Duplicate Cosense titles")));
  assert.ok(errors.some(error => error.file === "articles/no-title.md" && error.message.includes("H1")));
  assert.ok(errors.some(error => error.file === "articles/ambiguous-title.md" && error.message.includes("ページ名の解釈")));
});

test("template destination links are checked against their source templates", async (t) => {
  const root = await fixture(t);
  await put(root, "templates/event-research.md", "# Event template\n[Editions](editions/README.md)\n[Claims](claims.md)\n[Sources](sources.md)\n");
  for (const filename of ["event-edition-research.md", "claim-ledger.md", "source-record.md"]) {
    await put(root, `templates/${filename}`, "# Template\n");
  }
  assert.deepEqual((await checkDocuments(root)).errors, []);
  await rm(path.join(root, "templates/source-record.md"));
  assert.ok((await checkDocuments(root)).errors.some(error => error.file === "templates/event-research.md" && error.message.includes("sources.md")));
});

test("research provenance can reference absent ignored inputs without becoming an article dependency", async (t) => {
  const root = await fixture(t);
  await put(root, "research/note.md", "# Provenance\n[Original](../fromGPT/input.zip)\n[Input folder](../fromGPT/)\n過去の操作: npm run old-command\n");
  let result = await checkDocuments(root);
  assert.deepEqual(result.errors, []);
  assert.equal(result.stats.provenanceLinks, 2);
  await put(root, "docs/guide.md", "# Guide\n[Unavailable original](../fromGPT/input.zip)\n");
  result = await checkDocuments(root);
  assert.ok(result.errors.some(error => error.file === "docs/guide.md" && error.message.includes("Git対象外")));
});

test("new undocumented commands, symlinks and zero article scopes fail validation", async (t) => {
  const root = await fixture(t);
  await put(root, "docs/guide.md", "# Guide\nnpm run nonexistent\n");
  await symlink(path.join(root, "outside.md"), path.join(root, "articles/sneaky.md"));
  await rm(path.join(root, "articles/songs/demo/song.md"));
  const { errors } = await checkDocuments(root);
  assert.ok(errors.some(error => error.message.includes("nonexistent")));
  assert.ok(errors.some(error => error.message.includes("シンボリックリンク")));
  assert.ok(errors.some(error => error.message.includes("記事が0件")));
});

test("agent instruction files beside articles are not pages", async (t) => {
  const root = await fixture(t);
  await put(root, "articles/songs/demo/AGENTS.md", "Rules without a page title.\n");
  await put(root, "articles/songs/demo/CLAUDE.md", "@AGENTS.md\n");
  const { errors, stats } = await checkDocuments(root);
  assert.deepEqual(errors, []);
  assert.equal(stats.articles, 1);
});

test("article page links must be declared in the internal link list when it exists", async (t) => {
  const root = await fixture(t);
  await put(root, "articles/songs/demo/song.md", [
    "# Song", "[https://www.youtube.com/watch?v=abc]", "[Known]と[Same name (アルバム)]。", "",
    "`[Inline code]`", "```", "[Block code]", "```", "[Markdown link](https://example.com)", "",
    "- [Unknown]（[Known]）", "",
  ].join("\n"));
  let result = await checkDocuments(root);
  assert.deepEqual(result.errors, [], "the check is skipped without a list");
  assert.equal(result.stats.wikiPages, 3);
  await put(root, "editorial/internal-links.md", "# List\n\n- `Known`\n\n| ページ名 | 種別 |\n|---|---|\n| `Same name (アルバム)` | アルバム |\n");
  result = await checkDocuments(root);
  assert.equal(result.errors.length, 1);
  assert.equal(result.errors[0].file, "articles/songs/demo/song.md");
  assert.equal(result.errors[0].line, 11);
  assert.match(result.errors[0].message, /\[Unknown\]/);
  assert.equal(result.stats.wikiLinks, 4);
});
