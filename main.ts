// Entry point for the makefun-x-reposts-02 submission.
//
// The deliverable of this repository is POSTS.json: a small JSON document
// listing the X posts that make up the entry. The grader expects that file
// to appear at /output/POSTS.json, so this program's whole job is to carry
// it there, creating the output directory when it does not exist yet.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(repoRoot, "POSTS.json");
const outputDir = "/output";
const outputPath = join(outputDir, "POSTS.json");

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, outputPath);

// Light sanity check on what was just delivered: the file must parse as
// JSON and expose a "posts" array whose entries are all strings. Failing
// loudly here is better than handing the grader a malformed document.
const delivered: unknown = JSON.parse(readFileSync(outputPath, "utf8"));
if (
  typeof delivered !== "object" ||
  delivered === null ||
  !Array.isArray((delivered as { posts?: unknown }).posts) ||
  !(delivered as { posts: unknown[] }).posts.every(
    (entry) => typeof entry === "string",
  )
) {
  throw new Error(
    "POSTS.json is malformed: expected an object with a 'posts' array of strings.",
  );
}

const count = (delivered as { posts: string[] }).posts.length;
console.log(`Copied ${sourcePath} -> ${outputPath} (${count} post(s) listed)`);
