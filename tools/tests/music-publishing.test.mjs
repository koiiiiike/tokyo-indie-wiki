import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { chmod, cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { test } from "node:test";

const exec = promisify(execFile);
const tools = fileURLToPath(new URL("..", import.meta.url));

async function fixture(t, mode = "ok", articles = { "example.md": "# Fixture\nBody\n" }, scope = "music") {
  const root = await mkdtemp(path.join(os.tmpdir(), "wiki-publish-result-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const sourceDirectory = scope === "artists" ? "articles/artists" : scope === "events" ? "articles/events/series" : "articles/songs/demo";
  const script = scope === "music" ? "publish-music-to-cosense.mjs" : "publish-all-to-cosense.mjs";
  const flags = scope === "music" ? ["--artist", "demo"] : scope === "all" ? [] : [`--${scope}`];
  for (const directory of ["tools", "bin", sourceDirectory, "node_modules/md2sb"]) {
    await mkdir(path.join(root, directory), { recursive: true });
  }
  for (const name of [script, "cosense-common.mjs", "article-files.mjs"]) {
    await cp(path.join(tools, name), path.join(root, "tools", name));
  }
  await writeFile(path.join(root, "node_modules/md2sb/package.json"), JSON.stringify({ main: "index.cjs" }));
  await writeFile(path.join(root, "node_modules/md2sb/index.cjs"), "exports.default = async markdown => markdown.replace(/^# /, '');\n");
  for (const [name, text] of Object.entries(articles)) await writeFile(path.join(root, sourceDirectory, name), text);
  await writeFile(path.join(root, "control.json"), JSON.stringify({ mode, pages: {} }));
  const cli = path.join(root, "bin/cosense");
  await writeFile(cli, `#!${process.execPath}
const fs = require('node:fs');
const args = process.argv.slice(2);
const command = args[0];
const state = JSON.parse(fs.readFileSync('control.json', 'utf8'));
const save = () => fs.writeFileSync('control.json', JSON.stringify(state));
const log = title => fs.appendFileSync('cli-calls.jsonl', JSON.stringify({ command, title }) + '\\n');
if (command === 'readPage') {
  const title = decodeURIComponent(new URL(args[1]).pathname.split('/').at(-1));
  log(title);
  const page = state.pages[title];
  if (page && (state.mode === 'unreadable' || (state.mode === 'transient' && !state.transientReadFailed))) {
    state.transientReadFailed = true;
    save();
    console.error('Simulated read timeout');
    process.exit(1);
  }
  console.log(JSON.stringify(page ? {
    persistent: true,
    title: page.title,
    lines: page.text.split('\\n').map(text => ({ text })),
  } : { persistent: false, title, lines: [{ text: title }] }));
} else if (command === 'previewEdit') {
  const text = fs.readFileSync(args[args.indexOf('--input-file') + 1], 'utf8').replace(/\\n$/, '');
  const title = text.split('\\n')[0];
  log(title);
  if (state.mode === 'fail' && title === 'Bad') {
    console.error('Simulated preview failure');
    process.exit(1);
  }
  state.preview = { title, text };
  save();
  console.log('status: create\\ntitle: ' + title + '\\npreviewId: fixture-preview');
} else if (command === 'submitEdit') {
  const page = { ...state.preview };
  log(page.title);
  if (state.mode === 'mismatch') page.text = page.title + '\\nWRONG BODY';
  if (state.mode === 'title_mismatch') page.title = 'Other title';
  if (state.mode === 'terminal_newline') page.text += '\\n';
  if (state.mode === 'extra_terminal_newline') page.text += '\\n\\n';
  state.pages[state.preview.title] = page;
  save();
  console.log('title: ' + state.preview.title + '\\ncommitId: fixture-commit');
} else {
  throw new Error('Unexpected fake CLI command: ' + command);
}
`);
  await chmod(cli, 0o755);
  const env = { ...process.env, PATH: `${path.join(root, "bin")}${path.delimiter}${process.env.PATH}` };
  const manifestName = scope === "music" ? "music/by-artist/demo/publish-music-manifest.json" : scope === "artists" ? "publish-manifest.json" : scope === "events" ? "events/publish-events-manifest.json" : "publish-all-manifest.json";
  const manifestPath = path.join(root, "publishing/cosense", manifestName);
  return {
    root,
    sourceDirectory,
    manifestPath,
    manifest: async () => JSON.parse(await readFile(manifestPath, "utf8")),
    control: async (change) => {
      const state = JSON.parse(await readFile(path.join(root, "control.json"), "utf8"));
      change(state);
      await writeFile(path.join(root, "control.json"), JSON.stringify(state));
    },
    calls: async () => (await readFile(path.join(root, "cli-calls.jsonl"), "utf8")).trim().split("\n").map(JSON.parse),
    run: async (...args) => {
      try {
        return { code: 0, ...await exec(process.execPath, [`tools/${script}`, ...flags, ...args], { cwd: root, env, timeout: 15000 }) };
      } catch (error) {
        if (typeof error.code !== "number") throw error;
        return { code: error.code, stdout: error.stdout, stderr: error.stderr };
      }
    },
  };
}

test("music publishing reports partial failure, continues other articles and can retry", async (t) => {
  const f = await fixture(t, "fail", { "a-bad.md": "# Bad\nBody\n", "b-good.md": "# Good\nBody\n" });
  const first = await f.run();
  assert.equal(first.code, 1);
  assert.match(first.stdout, /1 published, 0 existing, 1 failed, 0 unverified/);
  const items = (await f.manifest()).items;
  assert.deepEqual(items.map(item => item.status), ["failed", "published"]);
  assert.match(items[0].error, /Simulated preview failure/);
  await f.control(state => { state.mode = "ok"; });
  const retried = await f.run("--skip-preflight");
  assert.equal(retried.code, 0);
  assert.ok((await f.manifest()).items.every(item => item.status === "published" && item.error === null));
  assert.equal((await f.calls()).filter(call => call.command === "submitEdit" && call.title === "Good").length, 1);
});

for (const mode of ["mismatch", "title_mismatch"]) {
  test(`music publishing preserves ${mode} across dry-run and resume until exact verification`, async (t) => {
    const f = await fixture(t, mode);
    const result = await f.run();
    assert.equal(result.code, 1);
    assert.doesNotMatch(result.stdout, /Published:|Verified after timeout/);
    assert.match(result.stdout, /1 unverified/);
    const original = (await f.manifest()).items[0];
    assert.equal(original.status, "unverified");
    assert.match(original.error, /Post-publication verification failed/);
    assert.equal(original.completedAt, undefined);
    for (const args of [["--dry-run"], ["--skip-preflight"]]) {
      assert.equal((await f.run(...args)).code, 1);
      const item = (await f.manifest()).items[0];
      assert.equal(item.status, "unverified");
      assert.equal(item.error, original.error);
    }
    assert.equal((await f.calls()).filter(call => call.command === "submitEdit").length, 1);
    await f.control(state => { state.mode = "ok"; state.pages.Fixture = { title: "Fixture", text: "Fixture\nBody" }; });
    assert.equal((await f.run("--dry-run")).code, 0);
    const verified = (await f.manifest()).items[0];
    assert.equal(verified.status, "published");
    assert.equal(verified.error, null);
    assert.ok(verified.completedAt);
    assert.equal((await f.calls()).filter(call => call.command === "submitEdit").length, 1);
  });
}

test("music publishing leaves unreadable saved pages unverified and recovers after a successful read", async (t) => {
  const f = await fixture(t, "unreadable");
  assert.equal((await f.run()).code, 1);
  const item = (await f.manifest()).items[0];
  assert.equal(item.status, "unverified");
  assert.match(item.error, /follow-up verification failed/);
  await f.control(state => { state.mode = "ok"; });
  assert.equal((await f.run("--skip-preflight")).code, 0);
  assert.equal((await f.manifest()).items[0].status, "published");
  assert.equal((await f.calls()).filter(call => call.command === "submitEdit").length, 1);
});

test("music publishing recovers a transient verification timeout only when title and body match", async (t) => {
  const f = await fixture(t, "transient");
  const result = await f.run();
  assert.equal(result.code, 0);
  assert.match(result.stdout, /Published:/);
  const item = (await f.manifest()).items[0];
  assert.equal(item.status, "published");
  assert.equal(item.error, null);
});

test("legacy existing-page errors survive source changes and are cleared only by exact verification", async (t) => {
  const f = await fixture(t);
  await f.control(state => { state.pages.Fixture = { title: "Fixture", text: "Fixture\nWRONG BODY" }; });
  await mkdir(path.dirname(f.manifestPath), { recursive: true });
  await writeFile(f.manifestPath, JSON.stringify({ items: [{
    source: "articles/songs/demo/example.md", title: "Fixture", status: "existing",
    fingerprint: createHash("sha256").update("# Fixture\nBody\n").digest("hex"),
    error: "Previous verification failure", completedAt: "old-completion",
  }] }));
  assert.equal((await f.run("--dry-run")).code, 1);
  await writeFile(path.join(f.root, "articles/songs/demo/example.md"), "# Fixture\nChanged body\n");
  assert.equal((await f.run("--dry-run")).code, 1);
  const item = (await f.manifest()).items[0];
  assert.equal(item.status, "unverified");
  assert.equal(item.error, "Previous verification failure");
  assert.equal(item.completedAt, undefined);
  assert.ok((await f.calls()).every(call => call.command === "readPage"));
});

test("pre-existing pages without a failed attempt are skipped without overwriting", async (t) => {
  const f = await fixture(t);
  await f.control(state => { state.pages.Fixture = { title: "Fixture", text: "Fixture\nExisting editorial text" }; });
  assert.equal((await f.run()).code, 0);
  assert.equal((await f.manifest()).items[0].status, "existing");
  assert.ok((await f.calls()).every(call => call.command === "readPage"));
});

for (const scope of ["all", "artists", "events"]) {
  for (const mode of ["mismatch", "title_mismatch"]) {
    test(`${scope} publishing preserves ${mode} on dry-run and resume until exact verification`, async (t) => {
      const f = await fixture(t, mode, undefined, scope);
      assert.equal((await f.run()).code, 1);
      const failed = (await f.manifest()).items[0];
      assert.equal(failed.status, "unverified");
      assert.match(failed.error, /Post-publication verification failed/);
      for (const args of [["--dry-run"], ["--skip-preflight"]]) {
        assert.equal((await f.run(...args)).code, 1);
        const item = (await f.manifest()).items[0];
        assert.equal(item.status, "unverified");
        assert.equal(item.error, failed.error);
        assert.equal(item.completedAt, undefined);
      }
      assert.equal((await f.calls()).filter(call => call.command === "submitEdit").length, 1);
      await f.control(state => { state.mode = "ok"; state.pages.Fixture = { title: "Fixture", text: "Fixture\nBody" }; });
      assert.equal((await f.run("--dry-run")).code, 0);
      assert.equal((await f.manifest()).items[0].status, "published");
      assert.equal((await f.manifest()).items[0].error, null);
      assert.equal((await f.calls()).filter(call => call.command === "submitEdit").length, 1);
    });
  }
}

test("general publishing retains legacy verification errors after article changes", async (t) => {
  const f = await fixture(t, "ok", undefined, "all");
  await f.control(state => { state.pages.Fixture = { title: "Fixture", text: "Fixture\nWRONG BODY" }; });
  await mkdir(path.dirname(f.manifestPath), { recursive: true });
  await writeFile(f.manifestPath, JSON.stringify({ items: [{
    source: f.sourceDirectory + "/example.md", title: "Fixture", status: "existing",
    fingerprint: createHash("sha256").update("# Fixture\nBody\n").digest("hex"),
    error: "Previous verification failure", completedAt: "old-completion",
  }] }));
  assert.equal((await f.run("--dry-run")).code, 1);
  await writeFile(path.join(f.root, f.sourceDirectory, "example.md"), "# Fixture\nChanged body\n");
  assert.equal((await f.run("--skip-preflight")).code, 1);
  const item = (await f.manifest()).items[0];
  assert.equal(item.status, "unverified");
  assert.equal(item.error, "Previous verification failure");
  assert.equal(item.completedAt, undefined);
  assert.ok((await f.calls()).every(call => call.command === "readPage"));
});

test("general publishing stops on failure and can resume without republishing earlier pages", async (t) => {
  const f = await fixture(t, "fail", { "a-bad.md": "# Bad\nBody\n", "b-good.md": "# Good\nBody\n" }, "all");
  assert.equal((await f.run()).code, 1);
  assert.deepEqual((await f.manifest()).items.map(item => item.status), ["failed", "pending"]);
  assert.ok(!(await f.calls()).some(call => call.command === "submitEdit"));
  await f.control(state => { state.mode = "ok"; });
  assert.equal((await f.run("--skip-preflight")).code, 0);
  assert.ok((await f.manifest()).items.every(item => item.status === "published"));
  assert.equal((await f.calls()).filter(call => call.command === "submitEdit").length, 2);
});

test("general publishing recovers a lost verification response by exact comparison", async (t) => {
  const f = await fixture(t, "transient", undefined, "all");
  assert.equal((await f.run()).code, 0);
  assert.equal((await f.manifest()).items[0].status, "published");
  assert.equal((await f.calls()).filter(call => call.command === "submitEdit").length, 1);
});

test("general publishing requires a saved manifest before skipping preflight", async (t) => {
  const f = await fixture(t, "ok", undefined, "all");
  const result = await f.run("--skip-preflight");
  assert.equal(result.code, 1);
  assert.match(result.stderr, /Run a full --dry-run/);
  await assert.rejects(readFile(path.join(f.root, "cli-calls.jsonl")), { code: "ENOENT" });
});

for (const scope of ["music", "all"]) {
  test(`${scope} publishing accepts the one terminal newline used in CLI input`, async (t) => {
    const f = await fixture(t, "terminal_newline", undefined, scope);
    assert.equal((await f.run()).code, 0);
    assert.equal((await f.manifest()).items[0].status, "published");
    assert.equal((await f.calls()).filter(call => call.command === "submitEdit").length, 1);
  });
  test(`${scope} publishing does not hide additional blank lines during verification`, async (t) => {
    const f = await fixture(t, "extra_terminal_newline", undefined, scope);
    assert.equal((await f.run()).code, 1);
    assert.equal((await f.manifest()).items[0].status, "unverified");
    assert.equal((await f.run("--dry-run")).code, 1);
    assert.equal((await f.manifest()).items[0].status, "unverified");
    assert.equal((await f.calls()).filter(call => call.command === "submitEdit").length, 1);
  });
}
