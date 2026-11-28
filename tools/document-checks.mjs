import { readFile, readdir, realpath } from "node:fs/promises";
import path from "node:path";
import ignore from "ignore";
import { fromMarkdown } from "mdast-util-from-markdown";
import { assertUniqueTitles, isManagementFile } from "./article-files.mjs";

// These links describe files created when the template is applied. Check the
// corresponding source template, rather than requiring one particular artist
// or event to exist in every checkout.
const templateLinks = new Map([
  ["templates/event-research.md:editions/README.md", "templates/event-edition-research.md"],
  ["templates/event-research.md:claims.md", "templates/claim-ledger.md"],
  ["templates/event-research.md:sources.md", "templates/source-record.md"],
]);
const inside = relative => relative !== ".." && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
const posix = filename => filename.split(path.sep).join("/");

function* nodes(node) {
  yield node;
  for (const child of node.children ?? []) yield* nodes(child);
}

function ignoredBy(relative, directory, scopes) {
  let ignored = false;
  for (const scope of scopes) {
    if (scope.base && !relative.startsWith(`${scope.base}/`)) continue;
    const local = scope.base ? relative.slice(scope.base.length + 1) : relative;
    if (!local) continue;
    const result = scope.matcher.test(`${local}${directory ? "/" : ""}`);
    if (result.ignored) ignored = true;
    else if (result.unignored) ignored = false;
  }
  return ignored;
}

async function inventory(root, errors) {
  const files = new Set();
  const directories = new Set([""]);
  const rulesByDirectory = new Map();
  async function visit(directory, inherited) {
    let scopes = inherited;
    try {
      const rules = await readFile(path.join(root, directory, ".gitignore"), "utf8");
      scopes = [...inherited, { base: directory, matcher: ignore({ ignorecase: false }).add(rules) }];
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
    rulesByDirectory.set(directory, scopes);
    const entries = await readdir(path.join(root, directory), { withFileTypes: true });
    for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name, "en"))) {
      const relative = directory ? `${directory}/${entry.name}` : entry.name;
      if (entry.name === ".git" || ignoredBy(relative, entry.isDirectory(), scopes)) continue;
      if (entry.isSymbolicLink()) {
        errors.push({ file: relative, line: 1, message: "公開範囲のシンボリックリンクは検査できません。通常のファイルを使用してください。" });
      } else if (entry.isDirectory()) {
        directories.add(relative);
        await visit(relative, scopes);
      } else if (entry.isFile()) files.add(relative);
    }
  }
  await visit("", []);
  return {
    files,
    directories,
    isIgnored(relative, directory = false) {
      if (!relative) return false;
      let parent = path.posix.dirname(relative);
      while (!rulesByDirectory.has(parent === "." ? "" : parent)) parent = path.posix.dirname(parent);
      return ignoredBy(relative, directory || directories.has(relative), rulesByDirectory.get(parent === "." ? "" : parent));
    },
  };
}

function markdownLinks(tree) {
  const definitions = new Map();
  for (const node of nodes(tree)) {
    if (node.type === "definition" && !definitions.has(node.identifier)) definitions.set(node.identifier, node.url);
  }
  const links = [];
  for (const node of nodes(tree)) {
    if (node.type === "link" || node.type === "image") {
      links.push({ url: node.url, line: node.position.start.line, navigation: node.type === "link" });
    } else if (node.type === "linkReference" || node.type === "imageReference") {
      const url = definitions.get(node.identifier);
      if (url !== undefined) links.push({ url, line: node.position.start.line, navigation: node.type === "linkReference" });
    }
  }
  return links;
}

// Bracketed page names in article prose, as Cosense reads them. Code, inline
// code and the YouTube embed line ([https://...]) are not page links.
function wikiLinks(tree) {
  const links = [];
  for (const node of nodes(tree)) {
    if (node.type !== "text") continue;
    for (const match of node.value.matchAll(/\[([^\[\]]+)\]/g)) {
      if (/^https?:\/\//i.test(match[1])) continue;
      const line = node.position.start.line + node.value.slice(0, match.index).split("\n").length - 1;
      links.push({ name: match[1], line });
    }
  }
  return links;
}

export const internalLinksFile = "editorial/internal-links.md";

// Page names declared in the list items and the same-name table of the list.
export function listedPageNames(markdown) {
  const names = new Set();
  for (const match of markdown.matchAll(/^(?:- `([^`]+)`\s*$|\| `([^`]+)` \|)/gm)) names.add(match[1] ?? match[2]);
  return names;
}

export async function checkDocuments(rootInput) {
  const root = await realpath(rootInput);
  const errors = [];
  const stats = { documents: 0, links: 0, articles: 0, indexes: 0, indexCounts: 0, provenanceLinks: 0, wikiLinks: 0, wikiPages: 0 };
  const add = (file, line, message) => errors.push({ file, line, message });
  const source = await inventory(root, errors);
  const packageJson = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
  const documents = new Map();
  const articles = new Map();
  const usedPages = new Map();

  for (const file of [...source.files].filter(file => /\.md$/i.test(file)).sort()) {
    const markdown = await readFile(path.join(root, file), "utf8");
    const tree = fromMarkdown(markdown);
    const targets = new Set();
    stats.documents += 1;
    for (const link of markdownLinks(tree)) {
      if (!link.url || link.url.startsWith("#") || link.url.startsWith("//") || /^[a-z][a-z0-9+.-]*:/i.test(link.url)) continue;
      stats.links += 1;
      let destination;
      try { destination = decodeURIComponent(link.url.split(/[?#]/, 1)[0]); }
      catch { add(file, link.line, `リンクのURLエンコードが不正です: ${link.url}`); continue; }
      if (path.isAbsolute(destination) || /^[a-z]:[\\/]/i.test(destination)) {
        add(file, link.line, `ファイル参照には相対リンクを使用してください: ${link.url}`);
        continue;
      }
      const relative = path.relative(root, path.resolve(root, path.posix.dirname(file), destination));
      if (!inside(relative)) {
        add(file, link.line, `リポジトリ外へのファイル参照です: ${link.url}`);
        continue;
      }
      let target = posix(relative);
      const template = templateLinks.get(`${file}:${destination}`);
      if (template) target = template;
      if (source.isIgnored(target, destination.endsWith("/"))) {
        if (file.startsWith("research/")) stats.provenanceLinks += 1;
        else add(file, link.line, `Git対象外へのファイル参照です: ${link.url}`);
        continue;
      }
      if (!source.files.has(target) && !source.directories.has(target)) {
        add(file, link.line, `リンク先がありません（大文字・小文字も確認してください）: ${link.url}`);
        continue;
      }
      if (link.navigation) targets.add(target);
    }
    if (!file.startsWith("research/")) {
      for (const match of markdown.matchAll(/\bnpm run ([a-z][a-z0-9:._-]*)/gi)) {
        if (!Object.hasOwn(packageJson.scripts ?? {}, match[1])) {
          add(file, markdown.slice(0, match.index).split("\n").length, `package.jsonにないコマンドです: npm run ${match[1]}`);
        }
      }
    }
    if (file.startsWith("articles/") && !isManagementFile(file)) {
      const heading = tree.children.find(node => node.type === "heading" && node.depth === 1);
      const headingLine = heading ? markdown.split(/\r?\n/)[heading.position.start.line - 1] : "";
      const title = headingLine.match(/^#\s+(.+?)\s*$/)?.[1]?.trim();
      if (!title) add(file, 1, "記事のページ名となるH1（# ページ名）がありません。");
      else {
        const publishingTitle = markdown.match(/^#\s+(.+?)\s*$/m)?.[1]?.trim();
        if (publishingTitle !== title) add(file, heading.position.start.line, "コード例などにより投稿ツールとページ名の解釈が異なります。記事のH1を先に置いてください。");
        articles.set(file, { source: file, title });
      }
      for (const link of wikiLinks(tree)) {
        stats.wikiLinks += 1;
        if (!usedPages.has(link.name)) usedPages.set(link.name, { file, line: link.line });
      }
    }
    if (path.posix.basename(file).toLowerCase() === "readme.md") documents.set(file, { markdown, targets });
  }
  stats.articles = articles.size;
  stats.wikiPages = usedPages.size;
  if (source.files.has(internalLinksFile)) {
    const listed = listedPageNames(await readFile(path.join(root, internalLinksFile), "utf8"));
    for (const [name, first] of usedPages) {
      if (!listed.has(name)) add(first.file, first.line, `内部リンク一覧にないページ名です: [${name}]（${internalLinksFile}へ追加するか、既存の表記に揃えてください）`);
    }
  }
  if (articles.size === 0) add("articles/", 1, "検査対象の記事が0件です。");
  try { assertUniqueTitles([...articles.values()]); }
  catch (error) { add("articles/", 1, error.message); }

  const owners = new Map();
  for (const file of articles.keys()) {
    const parts = file.split("/");
    if (!["releases", "songs"].includes(parts[1])) {
      let directory = path.posix.dirname(file);
      while (directory !== "articles" && !documents.has(`${directory}/README.md`)) directory = path.posix.dirname(directory);
      const index = `${directory}/README.md`;
      if (!documents.has(index)) add(file, 1, `記事索引がありません: ${index}`);
      else if (!documents.get(index).targets.has(file)) add(index, 1, `正本への相対Markdownリンクがありません: ${file}`);
      continue;
    }
    if (parts.length !== 4) add(file, 1, `articles/${parts[1]}/<artist-slug>/<slug>.mdへ保存してください。`);
    const index = `${parts.slice(0, 3).join("/")}/README.md`;
    if (!owners.has(index)) owners.set(index, new Set());
    owners.get(index).add(file);
    if (!documents.has(index)) add(file, 1, `記事索引がありません: ${index}`);
    else if (!documents.get(index).targets.has(file)) add(index, 1, `正本への相対Markdownリンクがありません: ${file}`);
  }
  for (const [file, document] of documents) {
    const parts = file.split("/");
    if (parts[0] !== "articles" || !["releases", "songs"].includes(parts[1]) || parts.length !== 4) continue;
    stats.indexes += 1;
    const references = new Set(owners.get(file) ?? []);
    for (const target of document.targets) {
      if (target.startsWith(`articles/${parts[1]}/`) && articles.has(target)) references.add(target);
    }
    for (const match of document.markdown.matchAll(/^- 記事数[：:]\s*(\d+)\s*件/gm)) {
      stats.indexCounts += 1;
      if (Number(match[1]) !== references.size) {
        add(file, document.markdown.slice(0, match.index).split("\n").length, `記事数が不一致です: 記載${match[1]}件 / 正本参照${references.size}件`);
      }
    }
  }
  return { errors, stats };
}
