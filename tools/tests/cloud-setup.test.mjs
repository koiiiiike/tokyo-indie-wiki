import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { access, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { test } from 'node:test';

const exec = promisify(execFile);
const script = fileURLToPath(new URL('../../.claude/hooks/cloud-setup.sh', import.meta.url));
const version = '26.99.0';
const arch = { x64: 'x64', arm64: 'arm64' }[process.arch];

// Node.js is pre-placed and npm is replaced, so the test never uses the network.
async function fixture(t, npmExit = 0) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'wiki-cloud-setup-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const project = path.join(root, 'project');
  const bin = path.join(root, `.local/share/tokyo-indie-wiki/node-v${version}-linux-${arch}/bin`);
  await mkdir(project, { recursive: true });
  await mkdir(bin, { recursive: true });
  for (const [name, body] of Object.entries({
    '.nvmrc': `${version}\n`, '.npmrc': 'engine-strict=true\n', 'package.json': '{}\n', 'package-lock.json': '{}\n',
  })) await writeFile(path.join(project, name), body);
  await writeFile(path.join(bin, 'node'), `#!/bin/bash\necho v${version}\n`, { mode: 0o755 });
  await writeFile(path.join(bin, 'npm'), `#!/bin/bash\necho "$@" >> "$HOME/npm-calls"\nmkdir -p node_modules\nexit ${npmExit}\n`, { mode: 0o755 });
  const envFile = path.join(root, 'env');
  const run = (remote) => exec('bash', [script], {
    env: { PATH: process.env.PATH, HOME: root, CLAUDE_PROJECT_DIR: project, CLAUDE_ENV_FILE: envFile, CLAUDE_CODE_REMOTE: remote },
  });
  return { root, project, bin, envFile, run };
}

const calls = async (root) => (await readFile(path.join(root, 'npm-calls'), 'utf8')).trim().split('\n');

test('cloud setup does nothing in a local session', async (t) => {
  const { root, envFile, run } = await fixture(t);
  assert.equal((await run('')).stdout, '');
  await assert.rejects(access(envFile));
  await assert.rejects(access(path.join(root, 'npm-calls')));
});

test('cloud setup exposes the .nvmrc Node.js and reinstalls only after a change', { skip: !arch }, async (t) => {
  const { root, project, bin, envFile, run } = await fixture(t);
  assert.match((await run('true')).stdout, new RegExp(`v${version}`));
  assert.equal(await readFile(envFile, 'utf8'), `export PATH="${bin}:$PATH"\n`);
  await run('true');
  assert.equal((await calls(root)).length, 1);
  await writeFile(path.join(project, 'package-lock.json'), '{"changed":true}\n');
  await run('true');
  assert.equal((await calls(root)).length, 2);
});

test('cloud setup reports a failed install and retries it next time', { skip: !arch }, async (t) => {
  const { root, run } = await fixture(t, 1);
  assert.match((await run('true')).stdout, /準備に失敗: npm ci/);
  await run('true');
  assert.equal((await calls(root)).length, 2);
});
