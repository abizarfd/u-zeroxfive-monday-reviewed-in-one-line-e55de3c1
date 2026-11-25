// Monday, Reviewed in One Line — "The 9 a.m. Standup"
// Writes the single-line review to /output/entry.txt (1-200 chars, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "★☆☆☆☆ Monday's 9 a.m. standup lasted fifteen minutes, shared zero updates, and declared my weekend a blocker.";

// Gate: the sealed scorer only accepts 1-200 chars of non-whitespace UTF-8.
if (entry.length < 1 || entry.length > 200 || entry.trim().length === 0) {
  throw new Error(`entry length ${entry.length} is outside 1-200 chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
