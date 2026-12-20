// Boost entry: publish the four quote-post links for scoring.
// Round four rewrite, authored fresh for this entry.
import { copyFileSync as duplicateFile, mkdirSync as ensureFolder, readFileSync as loadText } from "node:fs";
import { dirname as parentOf, join as gluePath } from "node:path";
import { fileURLToPath as pathFromUrl } from "node:url";
const quotePostLinks: readonly string[] = ["https://x.com/z8tluks/status/2134639649507217525","https://x.com/z8tluks/status/2134639853358698942","https://x.com/z8tluks/status/2134640039141224746","https://x.com/z8tluks/status/2134640237532074483"];
export { quotePostLinks as posts };
const entryFolder = parentOf(pathFromUrl(import.meta.url));
const manifestPath = gluePath(entryFolder, "POSTS.json");
const manifest = JSON.parse(loadText(manifestPath, "utf8")) as { posts?: unknown };
const listed = manifest.posts;
const everyLinkIsText = Array.isArray(listed) && listed.every((item) => typeof item === "string");
if (!everyLinkIsText || (listed as string[]).length !== quotePostLinks.length) { throw new Error("manifest must list exactly the four quote-post links"); }
const destinationFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
ensureFolder(destinationFolder, { recursive: true });
duplicateFile(manifestPath, gluePath(destinationFolder, "POSTS.json"));
console.log(`boost entry ready: ${quotePostLinks.length} quote-posts`);
