#!/usr/bin/env node

import path from "node:path";
import process from "node:process";
import {
  buildArticle,
  getPageState,
  pageUrl,
  project,
  publishArticle,
  root,
} from "./cosense-common.mjs";

function usage() {
  console.log(`Usage:
  npm run publish -- ARTICLE.md
  npm run publish -- --dry-run ARTICLE.md

Publishes exactly one new Markdown article to the ${project} Cosense project.
If a page with the same title already exists, the command stops without opening it.`);
}

function parseArgs() {
  const args = process.argv.slice(2);
  if (args.includes("--help") || args.includes("-h")) {
    usage();
    process.exit(0);
  }
  const dryRun = args.includes("--dry-run");
  const files = args.filter((arg) => arg !== "--dry-run");
  if (files.length !== 1) throw new Error("Specify exactly one Markdown article");
  return { dryRun, file: files[0] };
}

async function main() {
  const { dryRun, file } = parseArgs();
  const article = await buildArticle(file);
  const url = pageUrl(article.title);

  console.log(`Target: ${project}/${article.title}`);
  console.log(`Source: ${path.relative(root, article.absolute)}`);
  console.log(`Lines: ${article.lines.length}`);
  if (dryRun) return;

  if ((await getPageState(article.title)).persistent) {
    throw new Error(`Page already exists; refusing to append: ${url}`);
  }

  await publishArticle(article);
  console.log(`Published: ${url}`);
}

main().catch((error) => {
  console.error(`Cosense publish failed: ${error.message}`);
  process.exitCode = 1;
});
