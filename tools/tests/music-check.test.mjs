import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { cp, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { test } from 'node:test';

const exec = promisify(execFile);
const script = fileURLToPath(new URL('../check-music-research.mjs', import.meta.url));

async function fixture(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'wiki-music-check-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, 'tools'));
  await cp(script, path.join(root, 'tools/check-music-research.mjs'));
  return {
    root,
    run: (...args) => exec(process.execPath, [path.join(root, 'tools/check-music-research.mjs'), ...args], { cwd: root }),
  };
}

async function fullMusic(root, slug) {
  const directory = path.join(root, 'research/artists', slug, 'music');
  await mkdir(directory, { recursive: true });
  for (const name of [
    'README.md', 'release-index.md', 'edition-index.md', 'song-index.md',
    'versions.md', 'coverage.md', 'unresolved.md', 'search-log.md', 'sources.md',
  ]) await writeFile(path.join(directory, name), '# Fixture\n');
}

test('music check rejects unknown artists and artists without music research', async (t) => {
  const { root, run } = await fixture(t);
  await fullMusic(root, 'known');
  await mkdir(path.join(root, 'research/artists/partial'));
  for (const [slug, message] of [['typo', /アーティストが見つかりません/], ['partial', /音源調査ディレクトリがありません/]]) {
    await assert.rejects(run('--artist', slug), error => {
      assert.equal(error.code, 1);
      assert.match(error.stderr, message);
      assert.match(error.stdout, /対象 0組 \/ ERROR 1件/);
      return true;
    });
  }
});

test('music check rejects an absent research root or an empty overall scope', async (t) => {
  const { root, run } = await fixture(t);
  for (const prepare of [async () => {}, async () => mkdir(path.join(root, 'research/artists/partial'), { recursive: true })]) {
    await prepare();
    await assert.rejects(run(), error => {
      assert.equal(error.code, 1);
      assert.match(error.stdout, /対象 0組 \/ ERROR 1件/);
      return true;
    });
  }
});

test('music check rejects malformed arguments instead of silently checking another scope', async (t) => {
  const { root, run } = await fixture(t);
  await fullMusic(root, 'known');
  for (const args of [
    ['--artist'], ['--artists', 'known'], ['known'], ['--artist', 'known', '--typo'],
    ['--artist', 'known', '--artist', 'known'], ['--artist', '--help'],
    ['--artist', '../known'], ['--artist', '..'], ['--artist', 'nested/known'], ['--artist', 'nested\\known'],
  ]) {
    await assert.rejects(run(...args), error => {
      assert.equal(error.code, 2);
      assert.match(error.stderr, /Usage:/);
      assert.doesNotMatch(error.stdout, /SUMMARY/);
      return true;
    });
  }
});

test('music check preserves successful selection, all-target checks and real validation failures', async (t) => {
  const { root, run } = await fixture(t);
  await fullMusic(root, 'alpha');
  await fullMusic(root, 'beta');
  await mkdir(path.join(root, 'research/artists/partial'));
  assert.match((await run('--artist', 'alpha')).stdout, /対象 1組 \/ ERROR 0件/);
  assert.match((await run()).stdout, /対象 2組 \/ ERROR 0件/);
  await rm(path.join(root, 'research/artists/beta/music/sources.md'));
  await assert.rejects(run('--artist', 'beta'), error => {
    assert.equal(error.code, 1);
    assert.match(error.stdout, /必須ファイルなし: sources\.md/);
    assert.match(error.stdout, /対象 1組 \/ ERROR 1件/);
    return true;
  });
  assert.match((await run('--artist', 'alpha')).stdout, /対象 1組 \/ ERROR 0件/);
  assert.match((await run('--help')).stdout, /Usage:/);
});
