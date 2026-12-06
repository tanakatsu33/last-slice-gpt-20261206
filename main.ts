import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";

const entry = "We were eight at 7:14. By 9:03 I was inventory. They counted the wings twice, the beers three times — nobody counts the slice who watched.";
// Count Unicode code points, not UTF-8 bytes.
const characterCount = Array.from(entry).length;
assert(characterCount > 0, "Entry must not be empty");
assert(characterCount <= 140, "Entry must be at most 140 characters");
assert.equal(characterCount, 138, "Entry must retain its exact character count");
assert(!/[\r\n]/u.test(entry), "Entry must remain a single line");

function writeEntry(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  // Write only the entry: no trailing newline or byte-order mark.
  writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
}

writeEntry(process.env.MAKEFUN_OUTPUT_DIR || "/output");
