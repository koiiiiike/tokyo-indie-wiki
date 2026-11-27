import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { cp, mkdir, mkdtemp, readFile, rm, stat, symlink, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { test } from "node:test";
import { collectArticleFiles, validateArticleFiles } from "../article-files.mjs";

const exec = promisify(execFile);
const tools = fileURLToPath(new URL("..", import.meta.url));

async function fixture(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), "wiki-article-test-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const directory of ["articles/artists", "articles/events", "articles/releases", "articles/songs", "bin"]) await mkdir(path.join(root, directory), { recursive: true });
  return root;
}

async function put(root, name, text) {
  const filename = path.join(root, name);
  await mkdir(path.dirname(filename), { recursive: true });
  await writeFile(filename, text);
}

async function absent(filename) {
  await assert.rejects(stat(filename), { code: "ENOENT" });
}

test("article selection excludes management files in directory targets and rejects explicit nonarticles", async (t) => {
  const root = await fixture(t);
  await put(root, "articles/artists/a.md", "# A\nBody\n");
  await put(root, "articles/artists/README.md", "# Index\n");
  await put(root, "articles/events/agents.MD", "# Rules\n");
  await put(root, "articles/notes.txt", "Notes\n");
  assert.deepEqual((await collectArticleFiles(["articles", "articles/artists/a.md"], { root })).map((file) => path.relative(root, file)), ["articles/artists/a.md"]);
  for (const target of ["articles/artists/README.md", "articles/events/agents.MD", "articles/notes.txt", "package.json", "."]) {
    await assert.rejects(collectArticleFiles([target], { root }));
  }
  await put(root, "outside.md", "# Outside\n");
  await symlink(path.join(root, "outside.md"), path.join(root, "articles", "outside.md"));
  await assert.rejects(collectArticleFiles(["articles"], { root }), /Symbolic links/);
});

test("metadata validation rejects empty scopes, missing titles and duplicate page names", async (t) => {
  const root = await fixture(t);
  await assert.rejects(collectArticleFiles(["articles"], { root }), /No article/);
  await put(root, "articles/artists/a.md", "No heading\n");
  await assert.rejects(validateArticleFiles(await collectArticleFiles(["articles"], { root }), root), /no level-one heading/);
  await put(root, "articles/artists/a.md", "# Same\n");
  await put(root, "articles/events/b.md", "# Same\n");
  await assert.rejects(validateArticleFiles(await collectArticleFiles(["articles"], { root }), root), /Duplicate Cosense titles/);
});

test("conversion dry-run needs no md2sb and explicit directories obey the same exclusions", async (t) => {
  const root = await fixture(t);
  await mkdir(path.join(root, "tools"));
  for (const name of ["convert-to-cosense.mjs", "cosense-common.mjs", "article-files.mjs"]) await cp(path.join(tools, name), path.join(root, "tools", name));
  await put(root, "articles/artists/a.md", "# A\n");
  await put(root, "articles/artists/README.md", "# Index\n");
  await put(root, "articles/AGENTS.md", "# Rules\n");
  await put(root, "articles/events/CLAUDE.md", "@AGENTS.md\n");
  const result = await exec(process.execPath, ["tools/convert-to-cosense.mjs", "--dry-run", "articles"], { cwd: root });
  assert.equal(result.stdout, "articles/artists/a.md\n1 file(s)\n");
  await assert.rejects(exec(process.execPath, ["tools/convert-to-cosense.mjs", "--dry-run", "articles/AGENTS.md"], { cwd: root }), /Not an article/);
  await assert.rejects(exec(process.execPath, ["tools/convert-to-cosense.mjs", "--dry-run", "articles/events/CLAUDE.md"], { cwd: root }), /Not an article/);
  await absent(path.join(root, "exports"));
});

async function fakeCosense(root) {
  await put(root, "bin/cosense", `#!${process.execPath}
import { appendFileSync } from 'node:fs';
appendFileSync('cli-calls.log', process.argv.slice(2).join(' ') + '\\n');
const command = process.argv[2];
if (command === 'readPage') console.log(JSON.stringify({persistent: true}));
else throw new Error('Forbidden test CLI command: ' + command);
`);
  // .mjs forces ESM for the Node entry point without a fixture package.json.
  await cp(path.join(root, "bin/cosense"), path.join(root, "bin/cosense.mjs"));
  await put(root, "bin/cosense", `#!/bin/sh\nexec '${process.execPath}' '${path.join(root, "bin/cosense.mjs")}' "$@"\n`);
  const { chmod } = await import("node:fs/promises");
  await chmod(path.join(root, "bin/cosense"), 0o755);
  return { ...process.env, PATH: `${path.join(root, "bin")}${path.delimiter}${process.env.PATH}` };
}

async function mockedPublisher(root, script) {
  await mkdir(path.join(root, "tools"), { recursive: true });
  for (const name of [script, "cosense-common.mjs", "article-files.mjs"]) await cp(path.join(tools, name), path.join(root, "tools", name));
  // Conversion and CLI are separate boundaries. These tests exercise target
  // selection, validation and counts without invoking the conversion engine.
  await put(root, "node_modules/md2sb/package.json", JSON.stringify({ main: "index.cjs" }));
  await put(root, "node_modules/md2sb/index.cjs", "exports.default = async (markdown) => markdown.replace(/^# /, '');\n");
  return path.join(root, "tools", script);
}

const publishers = [
  ["publish-all-to-cosense.mjs", "articles/artists", ["--artists", "--dry-run"]],
  ["publish-all-to-cosense.mjs", "articles/events", ["--events", "--dry-run"]],
  ["publish-all-to-cosense.mjs", "articles/events", ["--dry-run"]],
  ["publish-music-to-cosense.mjs", "articles/songs/demo", ["--artist", "demo", "--dry-run"]],
];

for (const [script, directory, args] of publishers) {
  test(`${script} ${args.join(" ")}: article counts can grow and invalid input fails before CLI or output`, async (t) => {
    const root = await fixture(t);
    await mkdir(path.join(root, directory), { recursive: true });
    const env = await fakeCosense(root);
    const entry = await mockedPublisher(root, script);
    const run = () => exec(process.execPath, [entry, ...args], { cwd: root, env, timeout: 15000 });
    await assert.rejects(run(), /No article/);
    await absent(path.join(root, "cli-calls.log"));
    await absent(path.join(root, "exports"));
    await absent(path.join(root, "publishing"));
    await put(root, `${directory}/a.md`, "# Same\nBody\n");
    await put(root, `${directory}/b.md`, "# Same\nOther\n");
    await put(root, `${directory}/README.md`, "# Index\n");
    await put(root, `${directory}/AGENTS.md`, "# Rules\n");
    await put(root, `${directory}/CLAUDE.md`, "@AGENTS.md\n");
    await assert.rejects(run(), /Duplicate Cosense titles/);
    await absent(path.join(root, "cli-calls.log"));
    await absent(path.join(root, "exports"));
    await absent(path.join(root, "publishing"));
    await put(root, `${directory}/b.md`, "# Second\nOther\n");
    const result = await run();
    assert.match(result.stdout, /2 (?:total|source articles|articles)/);
    const calls = await readFile(path.join(root, "cli-calls.log"), "utf8");
    assert.match(calls, /^readPage /m);
    assert.doesNotMatch(calls, /previewEdit|submitEdit/);
    await rm(path.join(root, `${directory}/b.md`));
    assert.match((await run()).stdout, /1 (?:total|source articles|articles)/);
  });
}

test("batch scopes stay isolated and reuse their existing manifest paths", async (t) => {
  const root = await fixture(t);
  const env = await fakeCosense(root);
  const entry = await mockedPublisher(root, "publish-all-to-cosense.mjs");
  await put(root, "articles/artists/a.md", "# Artist\nBody\n");
  await put(root, "articles/artists/nested/a.md", "# Artist\nExcluded nested file\n");
  await put(root, "articles/events/series/a.md", "# Event\nBody\n");
  await put(root, "articles/other.md", "# Artist\nOutside selected scope\n");
  const run = (...args) => exec(process.execPath, [entry, ...args], { cwd: root, env, timeout: 15000 });
  await assert.rejects(run("--artists", "--events", "--dry-run"), /cannot be combined/);
  await absent(path.join(root, "cli-calls.log"));
  for (const [flag, source, manifest] of [
    ["--artists", "articles/artists/a.md", "publish-manifest.json"],
    ["--events", "articles/events/series/a.md", "events/publish-events-manifest.json"],
  ]) {
    await run(flag, "--dry-run");
    const manifestPath = path.join(root, "publishing/cosense", manifest);
    const before = JSON.parse(await readFile(manifestPath, "utf8"));
    assert.deepEqual(before.items.map((item) => item.source), [source]);
    assert.equal(before.items[0].output, source.replace(/^articles\//, "exports/cosense/").replace(/\.md$/, ".txt"));
    assert.equal(before.items[0].status, "existing");
    await run(flag, "--skip-preflight");
    const resumed = JSON.parse(await readFile(manifestPath, "utf8"));
    assert.equal(resumed.items[0].status, "existing");
    assert.equal(resumed.items[0].completedAt, before.items[0].completedAt);
  }
  const calls = (await readFile(path.join(root, "cli-calls.log"), "utf8")).trim().split("\n");
  assert.equal(calls.length, 2);
  assert.ok(calls.every((call) => call.startsWith("readPage ")));
});

test("single-article publishing rejects management files without invoking Cosense", async (t) => {
  const root = await fixture(t);
  const env = await fakeCosense(root);
  const entry = await mockedPublisher(root, "publish-to-cosense.mjs");
  await put(root, "articles/README.md", "# Index\n");
  await assert.rejects(exec(process.execPath, [entry, "articles/README.md"], { cwd: root, env, timeout: 15000 }), /Not an article/);
  await absent(path.join(root, "cli-calls.log"));
});

test("music resume validates current scope and drops stale manifest aliases", async (t) => {
  const root = await fixture(t);
  const env = await fakeCosense(root);
  const entry = await mockedPublisher(root, "publish-music-to-cosense.mjs");
  await put(root, "articles/songs/demo/a.md", "# Song\nBody\n");
  await put(root, "articles/songs/demo/README.md", "# Index\n[Song](../other/a.md)\n");
  await put(root, "articles/songs/other/a.md", "# Other song\nBody\n");
  const run = (args) => exec(process.execPath, [entry, ...args], { cwd: root, env, timeout: 15000 });
  await assert.rejects(run(["--typo"]), /Unknown argument/);
  await run(["--artist", "demo", "--dry-run"]);
  const manifestPath = path.join(root, "publishing/cosense/music/by-artist/demo/publish-music-manifest.json");
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  assert.deepEqual(manifest.items.map((item) => item.source), ["articles/songs/demo/a.md"]);
  manifest.items.push({ source: "articles/songs/deleted.md", title: "Deleted", status: "pending" });
  await writeFile(manifestPath, JSON.stringify(manifest));
  await run(["--artist", "demo", "--skip-preflight"]);
  const resumed = JSON.parse(await readFile(manifestPath, "utf8"));
  assert.deepEqual(resumed.items.map((item) => item.source), ["articles/songs/demo/a.md"]);
  assert.equal(resumed.items[0].status, "existing");
  const calls = await readFile(path.join(root, "cli-calls.log"), "utf8");
  assert.equal(calls.trim().split("\n").length, 1);
  assert.doesNotMatch(calls, /Deleted|Other|previewEdit|submitEdit/);
});

test("all-music publishing keeps artist order with releases before songs", async (t) => {
  const root = await fixture(t);
  const env = await fakeCosense(root);
  const entry = await mockedPublisher(root, "publish-music-to-cosense.mjs");
  const expected = [
    "articles/releases/alpha/a.md",
    "articles/releases/alpha/b.md",
    "articles/songs/alpha/song.md",
    "articles/releases/zebra/album.md",
    "articles/songs/zebra/song.md",
  ];
  for (const [index, source] of [...expected].reverse().entries()) await put(root, source, `# Article ${index}\nBody\n`);
  await exec(process.execPath, [entry, "--dry-run"], { cwd: root, env, timeout: 15000 });
  const manifest = JSON.parse(await readFile(path.join(root, "publishing/cosense/music/publish-music-manifest.json"), "utf8"));
  assert.deepEqual(manifest.items.map((item) => item.source), expected);
});

test("real conversion keeps the title, YouTube embed and body without creating exports for stdout", async (t) => {
  const root = await fixture(t);
  const source = "articles/songs/example/song.md";
  await put(root, source, "# Example song\n\n[https://www.youtube.com/watch?v=example123]\n\n本文です。\n");
  const { stdout } = await exec(process.execPath, [path.join(tools, "convert-to-cosense.mjs"), "--stdout", source], { cwd: root, timeout: 15000 });
  assert.match(stdout, /^Example song\n\[https:\/\/www\.youtube\.com\/watch\?v=example123\]\n/);
  assert.match(stdout, /本文です。/);
  await absent(path.join(root, "exports"));
});
