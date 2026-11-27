#!/usr/bin/env node

import path from "node:path";
import { fileURLToPath } from "node:url";
import { checkDocuments } from "./document-checks.mjs";

const args = process.argv.slice(2);
if (args.length === 1 && ["--help", "-h"].includes(args[0])) {
  console.log("Usage: npm run docs:check\n\nChecks public Markdown links, article titles, internal page names, index coverage and declared article counts without network access or generated files.");
} else if (args.length > 0) {
  console.error(`Unknown argument: ${args[0]}\nUsage: npm run docs:check`);
  process.exitCode = 2;
} else {
  try {
    const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
    const { errors, stats } = await checkDocuments(root);
    for (const error of errors) console.error(`ERROR\t${error.file}:${error.line}\t${error.message}`);
    console.log(`SUMMARY\t文書 ${stats.documents}件 / 相対リンク ${stats.links}件 / 記事 ${stats.articles}件 / 作品・楽曲索引 ${stats.indexes}件 / 件数欄 ${stats.indexCounts}件 / 来歴リンク ${stats.provenanceLinks}件 / 内部リンク ${stats.wikiLinks}件（ページ名 ${stats.wikiPages}件） / ERROR ${errors.length}件`);
    if (errors.length) process.exitCode = 1;
  } catch (error) {
    console.error(`Document check failed: ${error.message}`);
    process.exitCode = 1;
  }
}
