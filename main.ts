// Entry contract: the grader reads exactly one line from entry.txt —
// the houseplant's own complaint, delivered in its voice, with no
// trailing newline and no extra text. Everything below exists only to
// guarantee that single line lands byte-for-byte, every single run.
// The Houseplant's Complaint, One Line — v3
// Writes the plant's single text message to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate (from the kit): UTF-8 text, 1-140 characters, not only whitespace;
// the brief also caps the line at 20 words, one line, no set-up.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I watched you water the fake plant on the shelf. Twice. My leaves are crisp.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

// Gate check, mirroring the sealed scorer: 1-140 characters, not only
// whitespace, a single line of at most 20 words.
const chars = [...LINE].length;
const words = LINE.trim().split(/\s+/).length;
if (LINE.trim().length === 0 || chars < 1 || chars > 140) {
  console.error(`gate fail: ${chars} characters (need 1-140)`);
  process.exit(1);
}
if (words > 20 || LINE.includes("\n")) {
  console.error(`gate fail: ${words} words / not a single line`);
  process.exit(1);
}

// Never delete the output dir itself: /output is the grader's mount point.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Read back what was written: the graded artifact must be byte-identical
// to the line above, with no trailing newline added by the write.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  console.error("gate fail: written entry.txt differs from the line");
  process.exit(1);
}
console.log(`wrote entry.txt (${chars} characters, ${words} words)`);
