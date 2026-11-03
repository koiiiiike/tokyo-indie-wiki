#!/usr/bin/env node

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { buildArticle } from "./cosense-common.mjs";
import { collectArticleFiles, validateArticleFiles } from "./article-files.mjs";

const root = process.cwd();
const outputRoot = path.join(root, "exports", "cosense");

function usage() {
  console.log(`Usage:
  npm run cosense -- [file-or-directory ...]
  npm run cosense -- --stdout FILE
  npm run cosense -- --dry-run [file-or-directory ...]

Targets must be below articles/. README.md and AGENTS.md are excluded from
directory targets and rejected as explicit file targets. If no target is given,
all articles are converted. --dry-run lists validated targets without conversion.
Generated files are written below exports/cosense/ with .txt extensions.`);
}

function destinationFor(source) {
  const articlesRoot = path.join(root, "articles");
  const relative = path.relative(articlesRoot, source);
  return path.join(outputRoot, relative.replace(/\.md$/i, ".txt"));
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes("--help") || args.includes("-h")) {
    usage();
    return;
  }

  const stdout = args.includes("--stdout");
  const dryRun = args.includes("--dry-run");
  const targets = args.filter((arg) => !["--stdout", "--dry-run"].includes(arg));
  const requested = targets.length > 0 ? targets : ["articles"];
  const files = await collectArticleFiles(requested);
  await validateArticleFiles(files);

  if (stdout && files.length !== 1) {
    throw new Error("--stdout requires exactly one Markdown file");
  }

  if (dryRun) {
    for (const file of files) {
      console.log(path.relative(root, file));
    }
    console.log(`${files.length} file(s)`);
    return;
  }

  const articles = await Promise.all(files.map(buildArticle));
  for (const article of articles) {
    const file = article.absolute;
    const converted = article.text;

    if (stdout) {
      process.stdout.write(converted);
      continue;
    }

    const destination = destinationFor(file);
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, converted, "utf8");
    console.log(`${path.relative(root, file)} -> ${path.relative(root, destination)}`);
  }

  if (!stdout) {
    console.log(`Converted ${files.length} file(s)`);
  }
}

main().catch((error) => {
  console.error(`cosense conversion failed: ${error.message}`);
  process.exitCode = 1;
});
