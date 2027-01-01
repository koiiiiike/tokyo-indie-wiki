import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { cp, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { test } from 'node:test';

const exec = promisify(execFile);
const ignoreFile = fileURLToPath(new URL('../../.gitignore', import.meta.url));

test('Git sees new shared paths while local data and runtime files remain ignored', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'wiki-gitignore-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  // Initialize only this temporary fixture; never the working project.
  await exec('git', ['init', '--quiet', '--template=', root]);
  await cp(ignoreFile, path.join(root, '.gitignore'));
  const shared = [
    '.gitignore', 'README.md', 'AGENTS.md', 'CONTRIBUTING.md', 'LICENSE.md',
    'package.json', 'package-lock.json', '.nvmrc', '.editorconfig', '.gitattributes',
    'tests/example.test.mjs', 'docs/contributing.md', 'new-shared-directory/example.md',
    '.github/workflows/check.yml', '.claude/settings.json', '.claude/hooks/cloud-setup.sh', 'CLAUDE.md', 'articles/events/CLAUDE.md', 'tools/tests/example.test.mjs',
    'articles/songs/example/song.md', 'templates/music/README.md',
    'research/artists/example/music/search-log.md', 'research/artists/example/music/review.md',
    'editorial/music-research-progress.md', '.env.example', 'tools/.env.example',
  ];
  const local = [
    'fromGPT/README.md', 'fromGPT/packages/raw.zip', 'exports/README.md',
    'exports/cosense/article.txt', 'publishing/README.md', 'publishing/cosense/manifest.json',
    'bk/README.md', '.claude/settings.local.json', '.claude/worktrees/example/README.md', '.local/maintenance/result.json', '.cosense-browser-profile/Default/Preferences',
    'research/legacy/README.md', 'editorial/release-progress.md', 'editorial/release-workflow.md',
    'node_modules/example/index.js', 'tools/node_modules/example/index.js',
    '.env', '.env.production', 'tools/.env.local', '.DS_Store', 'research/.DS_Store',
    'Thumbs.db', 'tools/run.log', 'tools/run.pid', 'tools/result.tmp',
    'tools/source.bak', 'tools/source.bk', 'tools/source~',
    'tools/__pycache__/example.pyc', 'tools/example.pyc', '.cache/output.json', 'tools/.cache/output.json',
  ];
  for (const filename of [...shared, ...local]) {
    const absolute = path.join(root, filename);
    await mkdir(path.dirname(absolute), { recursive: true });
    await writeFile(absolute, 'fixture\n');
  }
  // Restore the real rules after creating placeholder files.
  await cp(ignoreFile, path.join(root, '.gitignore'));
  const { stdout } = await exec('git', [
    '-C', root, '-c', 'core.excludesFile=/dev/null',
    'ls-files', '--others', '--exclude-standard', '-z',
  ]);
  const visible = new Set(stdout.split('\0').filter(Boolean));
  for (const filename of shared) assert.ok(visible.has(filename), `Shared file was hidden: ${filename}`);
  for (const filename of local) assert.ok(!visible.has(filename), `Local data became visible: ${filename}`);
});
