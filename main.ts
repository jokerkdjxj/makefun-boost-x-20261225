// Boost ledger for the 2026-12-25 make.fun round.
// Reads POSTS.json next to this file and prints a small summary.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

interface BoostEntry {
  posts: string[];
}

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const entry = JSON.parse(raw) as BoostEntry;

const urls = entry.posts.filter((u) => u.startsWith("https://x.com/"));
const unique = new Set(urls);

console.log(`boost posts recorded: ${urls.length}`);
console.log(`unique post urls: ${unique.size}`);
for (const [index, url] of urls.entries()) {
  console.log(`${index + 1}. ${url}`);
}
const expected = 4;
console.log(`expected at round end: ${expected}, remaining: ${Math.max(0, expected - urls.length)}`);
console.log(urls.length === unique.size ? "ledger ok" : "duplicate urls found");
