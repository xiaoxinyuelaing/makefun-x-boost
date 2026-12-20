import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const posts: string[] = [
  "https://x.com/z8tluks/status/2134612179672543261",
  "https://x.com/z8tluks/status/2134611992690200916",
  "https://x.com/z8tluks/status/2134611831029485749",
  "https://x.com/z8tluks/status/2134611696807465043",
];

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "POSTS.json");
const parsed = JSON.parse(readFileSync(source, "utf8")) as { posts?: unknown };

if (!Array.isArray(parsed.posts) || parsed.posts.some((post) => typeof post !== "string")) {
  throw new Error("POSTS.json must contain a posts array of URL strings");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POSTS.json"));
console.log(`Wrote ${parsed.posts.length} posts to ${join(outputDir, "POSTS.json")}`);
