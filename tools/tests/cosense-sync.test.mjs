import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { chmod, cp, mkdir, mkdtemp, readFile, rename, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { test } from "node:test";
import { buildEditOps, parseArgs, parseNameStatus } from "../sync-to-cosense.mjs";

const exec = promisify(execFile);
const tools = fileURLToPath(new URL("..", import.meta.url));

// Applies CLI edit ops the way the Cosense CLI documents them.
function applyOps(lines, ops, nextId) {
  const result = lines.map((line) => ({ ...line }));
  const indexOf = (id) => {
    const index = result.findIndex((line) => line.id === id);
    if (index < 0) throw new Error(`Unknown line id ${id}`);
    return index;
  };
  for (const op of ops) {
    if ("replace" in op) {
      if (op.text.includes("\n")) throw new Error("replace text must be one line");
      result[indexOf(op.replace)].text = op.text;
    } else if ("delete" in op) result.splice(indexOf(op.delete), 1);
    else {
      const at = op.insertBefore === "_end" ? result.length : indexOf(op.insertBefore);
      result.splice(at, 0, ...op.text.split("\n").map((text) => ({ id: nextId(), text })));
    }
  }
  return result;
}

test("edit ops keep unchanged line ids and reproduce the target text", () => {
  let counter = 0;
  const nextId = () => `new${counter++}`;
  const cases = [
    [["T", "a", "b", "c"], ["T", "a", "b", "c"]],
    [["T", "a", "b", "c"], ["T", "a", "x", "c"]],
    [["T", "a", "b", "c"], ["U", "a", "c", "d", "e"]],
    [["T", "a"], ["T", "z", "y", "a", "b"]],
    [["T", "a", "b", "c", "d"], ["T"]],
    [["T", "", "a", ""], ["T", "a", "", "", "b"]],
  ];
  for (const [before, after] of cases) {
    const current = before.map((text, index) => ({ id: `id${index}`, text }));
    const ops = buildEditOps(current, after);
    const applied = applyOps(current, ops, nextId);
    assert.deepEqual(applied.map((line) => line.text), after);
    if (before.join("\n") === after.join("\n")) assert.equal(ops.length, 0);
  }
  const current = ["T", "keep", "old", "keep2"].map((text, index) => ({ id: `id${index}`, text }));
  assert.deepEqual(buildEditOps(current, ["T", "keep", "new", "keep2"]), [{ replace: "id2", text: "new" }]);
});

test("arguments require a start revision and a bounded read concurrency", () => {
  assert.deepEqual(parseArgs(["--from", "abc"]), { dryRun: false, to: "HEAD", concurrency: 4, createMissing: false, overwrite: false, paths: [], from: "abc" });
  assert.equal(parseArgs(["--from", "abc", "--concurrency", "1", "--dry-run"]).concurrency, 1);
  assert.deepEqual([parseArgs(["--from", "a", "--create-missing", "--overwrite"])].map(({ createMissing, overwrite }) => [createMissing, overwrite]), [[true, true]]);
  assert.throws(() => parseArgs([]), /--from is required/);
  for (const value of ["0", "17", "x"]) assert.throws(() => parseArgs(["--from", "abc", "--concurrency", value]), /--concurrency/);
  assert.throws(() => parseArgs(["--from", "abc", "--bogus"]), /Unknown argument/);
  assert.deepEqual(parseArgs(["--from", "a", "--path", "articles/x.md", "--path", "./articles/y.md"]).paths, ["articles/x.md", "articles/y.md"]);
  for (const value of ["README.md", "articles/README.md", "articles/../x.md", "articles/x.txt"]) assert.throws(() => parseArgs(["--from", "a", "--path", value]), /--path/);
});

test("name-status parsing keeps only article changes and follows renames", () => {
  const output = [
    "M", "articles/a.md",
    "A", "articles/new.md",
    "D", "articles/old.md",
    "R087", "articles/x.md", "articles/y.md",
    "R100", "notes/z.md", "articles/z.md",
    "R100", "articles/w.md", "articles/README.md",
    "C090", "articles/a.md", "articles/copy.md",
    "M", "articles/README.md",
    "A", "articles/AGENTS.md",
    "M", "articles/image.png",
    "",
  ].join("\0");
  assert.deepEqual(parseNameStatus(output), [
    { kind: "modify", oldPath: "articles/a.md", newPath: "articles/a.md" },
    { kind: "add", newPath: "articles/new.md" },
    { kind: "delete", oldPath: "articles/old.md" },
    { kind: "modify", oldPath: "articles/x.md", newPath: "articles/y.md" },
    { kind: "add", newPath: "articles/z.md" },
    { kind: "delete", oldPath: "articles/w.md" },
    { kind: "add", newPath: "articles/copy.md" },
  ]);
});

const fakeCli = `
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';
const statePath = process.env.FAKE_COSENSE_STATE;
const state = JSON.parse(readFileSync(statePath, 'utf8'));
const save = () => writeFileSync(statePath, JSON.stringify(state, null, 2));
const args = process.argv.slice(2);
appendFileSync(process.env.FAKE_COSENSE_LOG, args[0] + '\\n');
const project = 'https://scrapbox.io/tokyo-indie/';
const nextId = () => 'L' + (state.counter++);
// Cosense resolves page titles without regard to letter case.
const page = (title) => Object.values(state.pages).find((item) => item.title.toLowerCase() === title.toLowerCase());
${applyOps.toString()}
const option = (name) => { const index = args.indexOf(name); return index < 0 ? null : args[index + 1]; };
const positional = args.slice(1).filter((arg, index, all) => !arg.startsWith('--') && all[index - 1] !== '--input-file');
if (args[0] === 'readPage' && process.env.FAKE_429 && state.counter++ % 2 === 0) {
  save();
  console.error('HTTP 429 Too Many Requests');
  process.exit(1);
} else if (args[0] === 'readPage') {
  const title = decodeURIComponent(args[1].slice(project.length));
  const found = page(title);
  console.log(JSON.stringify(found ? { ...found, persistent: true } : { title, persistent: false, lines: [{ text: title }] }));
} else if (args[0] === 'previewEdit') {
  if (positional[0] !== project) throw new Error('bad project URL');
  const input = readFileSync(option('--input-file'), 'utf8');
  const id = 'P' + (state.counter++);
  if (args.includes('--new')) {
    const lines = input.replace(/\\n$/, '').split('\\n');
    if (page(lines[0])) throw new Error('exists');
    state.previews[id] = { create: true, lines };
    save();
    console.log('previewId: ' + id + '\\nstatus: create\\ntitle: ' + lines[0]);
  } else {
    const target = state.pages[positional[1]];
    const lines = applyOps(target.lines, JSON.parse(input).ops, nextId);
    state.previews[id] = { pageId: target.id, commitId: target.commitId, lines };
    save();
    console.log('previewId: ' + id + '\\nstatus: update\\ntitle: ' + lines[0].text + '\\ncommitId: ' + target.commitId);
  }
} else if (args[0] === 'submitEdit') {
  const preview = state.previews[args[2]];
  const commitId = 'C' + (state.counter++);
  let title;
  if (preview.create) {
    const id = 'G' + (state.counter++);
    state.pages[id] = { id, commitId, title: preview.lines[0], lines: preview.lines.map((text) => ({ id: nextId(), text })) };
    title = preview.lines[0];
  } else {
    const target = state.pages[preview.pageId];
    if (target.commitId !== preview.commitId) throw new Error('HTTP 409 NotFastForward');
    Object.assign(target, { commitId, title: preview.lines[0].text, lines: preview.lines });
    title = target.title;
  }
  save();
  console.log('commitId: ' + commitId + '\\ntitle: ' + title + '\\nurl: ' + project + encodeURIComponent(title));
} else throw new Error('Forbidden test CLI command: ' + args[0]);
`;

async function put(root, name, text) {
  const filename = path.join(root, name);
  await mkdir(path.dirname(filename), { recursive: true });
  await writeFile(filename, text);
}

async function fixture(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), "wiki-sync-test-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, "tools"));
  for (const name of ["sync-to-cosense.mjs", "cosense-common.mjs", "article-files.mjs"]) await cp(path.join(tools, name), path.join(root, "tools", name));
  // Conversion is tested separately; here the H1 marker is simply removed.
  await put(root, "node_modules/md2sb/package.json", JSON.stringify({ main: "index.cjs" }));
  await put(root, "node_modules/md2sb/index.cjs", "exports.default = async (markdown) => markdown.replace(/^# /, '');\n");
  await put(root, ".gitignore", "node_modules/\nbin/\nstate.json\ncalls.log\n");
  await put(root, "bin/cosense.mjs", fakeCli);
  await put(root, "bin/cosense", `#!/bin/sh\nexec '${process.execPath}' '${path.join(root, "bin/cosense.mjs")}' "$@"\n`);
  await chmod(path.join(root, "bin/cosense"), 0o755);
  const git = (...args) => exec("git", args, { cwd: root });
  await git("init", "-q", "-b", "main");
  await git("config", "user.email", "test@example.invalid");
  await git("config", "user.name", "Test");
  const commit = async (message) => {
    await git("add", "-A");
    await git("commit", "-q", "-m", message);
    return (await git("rev-parse", "HEAD")).stdout.trim();
  };
  const statePath = path.join(root, "state.json");
  const logPath = path.join(root, "calls.log");
  const env = { ...process.env, PATH: `${path.join(root, "bin")}${path.delimiter}${process.env.PATH}`, FAKE_COSENSE_STATE: statePath, FAKE_COSENSE_LOG: logPath };
  delete env.GITHUB_STEP_SUMMARY;
  env.COSENSE_RETRY_BASE_MS = "1";
  const seed = async (pages) => {
    const state = { counter: 0, previews: {}, pages: {} };
    for (const [index, text] of pages.entries()) {
      const lines = text.split("\n");
      state.pages[`page${index}`] = { id: `page${index}`, commitId: `seed${index}`, title: lines[0], lines: lines.map((line, number) => ({ id: `p${index}l${number}`, text: line })) };
    }
    await writeFile(statePath, JSON.stringify(state));
  };
  const pages = async () => Object.fromEntries(Object.values(JSON.parse(await readFile(statePath, "utf8")).pages).map((item) => [item.title, item.lines.map((line) => line.text).join("\n")]));
  const sync = async (...args) => {
    await writeFile(logPath, "");
    const extra = args[0] && typeof args[0] === "object" ? args.shift() : {};
    try {
      const { stdout } = await exec(process.execPath, ["tools/sync-to-cosense.mjs", ...args], { cwd: root, env: { ...env, ...extra }, timeout: 30000 });
      return { code: 0, stdout, calls: await readFile(logPath, "utf8") };
    } catch (error) {
      return { code: error.code, stdout: error.stdout, stderr: error.stderr, calls: await readFile(logPath, "utf8") };
    }
  };
  return { root, commit, seed, pages, sync };
}

test("sync creates, updates, renames and stops on pages edited on Cosense", async (t) => {
  const { root, commit, seed, pages, sync } = await fixture(t);
  await put(root, "articles/artists/a.md", "# A\nOne\nTwo\n");
  await put(root, "articles/artists/b.md", "# B\nX\n");
  await put(root, "articles/artists/f.md", "# F\nRenamed body\n");
  await put(root, "articles/events/d.md", "# D\nGone\n");
  await put(root, "articles/README.md", "# Index\n");
  const base = await commit("base");
  await seed(["A\nOne\nTwo", "B\nManual edit", "F\nRenamed body", "D\nGone"]);

  await put(root, "articles/artists/a.md", "# A\nOne\nTwo changed\nThree\n");
  await put(root, "articles/artists/b.md", "# B\nY\n");
  await put(root, "articles/songs/e.md", "# E\nNew\n");
  await rename(path.join(root, "articles/artists/f.md"), path.join(root, "articles/artists/g.md"));
  await put(root, "articles/artists/g.md", "# G\nRenamed body\n");
  await rm(path.join(root, "articles/events/d.md"));
  await put(root, "articles/README.md", "# Index changed\n");
  await commit("change");

  const dry = await sync("--from", base, "--dry-run");
  assert.equal(dry.code, 1);
  assert.doesNotMatch(dry.calls, /previewEdit|submitEdit/);
  assert.match(dry.stdout, /would-update: A <- articles\/artists\/a\.md/);
  assert.match(dry.stdout, /would-create: E <- articles\/songs\/e\.md/);
  assert.match(dry.stdout, /would-update: G <- articles\/artists\/g\.md \(renamed from F;/);
  assert.match(dry.stdout, /conflict: B <- articles\/artists\/b\.md/);
  assert.match(dry.stdout, /deleted-in-git: D <- articles\/events\/d\.md/);
  assert.doesNotMatch(dry.stdout, /Index/);

  const first = await sync("--from", base);
  assert.equal(first.code, 1);
  assert.match(first.stdout, /updated: A /);
  assert.match(first.stdout, /created: E /);
  assert.match(first.stdout, /updated: G .*renamed from F/);
  assert.match(first.stdout, /conflict: B .*edited on Cosense/);
  assert.deepEqual(await pages(), { A: "A\nOne\nTwo changed\nThree", B: "B\nManual edit", G: "G\nRenamed body", D: "D\nGone", E: "E\nNew" });

  // Rerunning is safe: applied pages are recognised and only the conflict remains.
  const second = await sync("--from", base);
  assert.equal(second.code, 1);
  assert.match(second.stdout, /unchanged: A /);
  assert.match(second.stdout, /unchanged: E /);
  assert.match(second.stdout, /unchanged: G /);
  assert.doesNotMatch(second.calls, /previewEdit|submitEdit/);

  // Once the Cosense page is brought back to a Git version, the sync proceeds.
  await seed(["A\nOne\nTwo changed\nThree", "B\nX", "G\nRenamed body", "D\nGone", "E\nNew"]);
  const third = await sync("--from", base);
  assert.equal(third.code, 0, third.stdout);
  assert.match(third.stdout, /updated: B /);
  assert.equal((await pages()).B, "B\nY");
});

test("sync accepts a page left at an intermediate commit and rejects unsafe ranges", async (t) => {
  const { root, commit, seed, pages, sync } = await fixture(t);
  await put(root, "articles/a.md", "# A\nv1\n");
  const first = await commit("v1");
  await put(root, "articles/a.md", "# A\nv2\n");
  const second = await commit("v2");
  await put(root, "articles/a.md", "# A\nv3\n");
  await commit("v3");
  await seed(["A\nv2"]);
  const result = await sync("--from", first);
  assert.equal(result.code, 0, result.stdout);
  assert.match(result.stdout, /updated: A /);
  assert.equal((await pages()).A, "A\nv3");

  // Rate-limited reads are retried instead of failing the article.
  await put(root, "articles/a.md", "# A\nv4\n");
  await commit("v4");
  const limited = await sync({ FAKE_429: "1" }, "--from", first);
  assert.equal(limited.code, 0, limited.stdout);
  assert.match(limited.stdout, /updated: A /);
  assert.match(limited.calls, /readPage\nreadPage/);
  assert.equal((await pages()).A, "A\nv4");

  const missing = await sync("--from", second, "--to", first);
  assert.equal(missing.code, 1);
  assert.match(missing.stderr, /checked-out commit/);
  assert.equal((await sync()).code, 1);
  assert.equal((await sync("--from", "HEAD")).code, 0);
});

test("sync reports a missing page and a title that is already taken", async (t) => {
  const { root, commit, seed, sync } = await fixture(t);
  await put(root, "articles/a.md", "# A\nv1\n");
  await put(root, "articles/b.md", "# B\nv1\n");
  const base = await commit("base");
  await seed(["B\nv1", "Taken\nOther"]);
  await put(root, "articles/a.md", "# A\nv2\n");
  await put(root, "articles/b.md", "# Taken\nv1\n");
  await commit("change");
  const result = await sync("--from", base);
  assert.equal(result.code, 1);
  assert.match(result.stdout, /conflict: A .*No Cosense page found/);
  assert.match(result.stdout, /conflict: Taken .*already used/);
  assert.doesNotMatch(result.calls, /previewEdit|submitEdit/);
});

test("pages whose titles differ only in case are other pages; --create-missing and --overwrite apply Git", async (t) => {
  const { root, commit, seed, pages, sync } = await fixture(t);
  await put(root, "articles/songs/cosmos.md", "# COSMOS\nOld\n");
  await put(root, "articles/artists/drift.md", "# Drift\nv1\n");
  await put(root, "articles/artists/case.md", "# Case\nv1\n");
  const base = await commit("base");
  // "cosmos" is another artist's song; "Drift" was edited on Cosense.
  await seed(["cosmos\nAnother song", "Drift\nEdited on Cosense", "case\nAnother page"]);
  await put(root, "articles/songs/cosmos.md", "# COSMOS (Band)\nNew\n");
  await put(root, "articles/artists/drift.md", "# Drift\nv2\n");
  await put(root, "articles/artists/case.md", "# Case\nv2\n");
  await commit("change");

  const limited = await sync("--from", base, "--dry-run", "--path", "articles/artists/drift.md");
  assert.match(limited.stdout, /^1 article change\(s\)$/m);
  assert.doesNotMatch(limited.stdout, /COSMOS|Case/);

  const plain = await sync("--from", base, "--dry-run");
  assert.equal(plain.code, 1);
  assert.match(plain.stdout, /conflict: COSMOS \(Band\) .*"COSMOS" resolved to the different page "cosmos"; use --create-missing/);
  assert.match(plain.stdout, /conflict: Drift .*edited on Cosense/);
  assert.match(plain.stdout, /conflict: Case .*taken by the different page "case"/);

  const forced = await sync("--from", base, "--create-missing", "--overwrite");
  assert.equal(forced.code, 1, forced.stdout);
  assert.match(forced.stdout, /created: COSMOS \(Band\) /);
  assert.match(forced.stdout, /updated: Drift .*overwrote edits made on Cosense/);
  // A case-only collision is never overwritten, even with --overwrite.
  assert.match(forced.stdout, /conflict: Case /);
  assert.deepEqual(await pages(), { cosmos: "cosmos\nAnother song", Drift: "Drift\nv2", case: "case\nAnother page", "COSMOS (Band)": "COSMOS (Band)\nNew" });
});
