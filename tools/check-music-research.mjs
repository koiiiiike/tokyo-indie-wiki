#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const artistsRoot = path.join(root, 'research', 'artists');
const args = process.argv.slice(2);

const usage = 'Usage: npm run music:check -- [--artist <slug>]';
if (args.length === 1 && ['--help', '-h'].includes(args[0])) {
  console.log(usage);
  process.exit(0);
}
if (args.length !== 0 && !(
  args.length === 2 && args[0] === '--artist' &&
  args[1] && !args[1].startsWith('-') &&
  !['.', '..'].includes(args[1]) && !/[/\\]/.test(args[1])
)) {
  console.error(`引数が不正です。--artistには一つのアーティストslugを指定してください。\n${usage}`);
  process.exit(2);
}
const selected = args[1] ?? null;

const exists = file => fs.existsSync(file);
const isDirectory = directory => exists(directory) && fs.statSync(directory).isDirectory();
function failNoTargets(message) {
  console.error(`ERROR\t${message}`);
  console.log('SUMMARY\t対象 0組 / ERROR 1件 / WARN 0件');
  process.exit(1);
}
const read = file => fs.readFileSync(file, 'utf8');
const mdFiles = directory => exists(directory)
  ? fs.readdirSync(directory).filter(name => name.endsWith('.md') && name !== 'README.md')
  : [];
const unique = values => [...new Set(values)];
const linkedFiles = (content, directory) => unique(
  [...content.matchAll(new RegExp(`${directory}/([^\\s)\\]#]+\\.md)`, 'g'))].map(match => match[1]),
);

if (!isDirectory(artistsRoot)) failNoTargets('調査ディレクトリがありません: research/artists/');
if (selected && !isDirectory(path.join(artistsRoot, selected))) {
  failNoTargets(`アーティストが見つかりません: ${selected}`);
}
if (selected && !isDirectory(path.join(artistsRoot, selected, 'music'))) {
  failNoTargets(`音源調査ディレクトリがありません: research/artists/${selected}/music/`);
}

const slugs = selected ? [selected] : fs.readdirSync(artistsRoot)
  .filter(name => fs.statSync(path.join(artistsRoot, name)).isDirectory())
  .filter(name => isDirectory(path.join(artistsRoot, name, 'music')))
  .sort();
if (slugs.length === 0) failNoTargets('検査対象の音源調査ディレクトリがありません: research/artists/*/music/');

let errors = 0;
let warnings = 0;
let checked = 0;

for (const slug of slugs) {
  const music = path.join(artistsRoot, slug, 'music');
  checked += 1;
  const result = [];
  const required = [
    'README.md', 'release-index.md', 'edition-index.md', 'song-index.md',
    'versions.md', 'coverage.md', 'unresolved.md', 'search-log.md', 'sources.md',
  ];
  for (const file of required) {
    if (!exists(path.join(music, file))) result.push(['ERROR', `必須ファイルなし: ${file}`]);
  }

  const releaseIndex = path.join(music, 'release-index.md');
  if (exists(releaseIndex)) {
    const releaseLinks = linkedFiles(read(releaseIndex), 'releases');
    const editionIndex = path.join(music, 'edition-index.md');
    const editionLinks = exists(editionIndex) ? linkedFiles(read(editionIndex), 'releases') : [];
    const links = unique([...releaseLinks, ...editionLinks]);
    const files = mdFiles(path.join(music, 'releases'));
    const missing = links.filter(file => !exists(path.join(music, 'releases', file)));
    const unlinked = files.filter(file => !links.includes(file));
    if (missing.length) result.push(['ERROR', `作品索引から参照するファイルなし: ${missing.join(', ')}`]);
    if (unlinked.length) result.push(['WARN', `作品索引から未参照の作品ファイル: ${unlinked.join(', ')}`]);
    result.push(['INFO', `作品索引リンク ${releaseLinks.length}件 / 版索引リンク ${editionLinks.length}件 / 作品ファイル ${files.length}件`]);
  }

  const videoIndex = path.join(music, 'video-index.md');
  if (exists(videoIndex)) {
    const content = read(videoIndex);
    const adopted = (content.match(/\b(?:music_video|lyric_video)\b/g) || []).length;
    const videos = mdFiles(path.join(music, 'videos')).length;
    const songs = mdFiles(path.join(music, 'songs')).length;
    if (adopted && (!videos || !songs)) result.push(['ERROR', '採用映像があるのに個別映像または楽曲調査ファイルがない']);
    result.push(['INFO', `採用映像種別の記載 ${adopted}件 / 個別映像 ${videos}件 / 個別楽曲 ${songs}件`]);
  }

  for (const [level, message] of result) {
    if (level === 'ERROR') errors += 1;
    if (level === 'WARN') warnings += 1;
    console.log(`${level}\t${slug}\t${message}`);
  }
}

console.log(`SUMMARY\t対象 ${checked}組 / ERROR ${errors}件 / WARN ${warnings}件`);
process.exitCode = errors ? 1 : 0;
