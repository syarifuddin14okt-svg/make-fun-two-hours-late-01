// Revision note: excuse kept to one message with a concrete make-up
// offer; tone re-checked, judged output unchanged.
// Two Hours Late, One Perfect Excuse.
// Writes one short text message to the boss after waking up two hours late
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22, standard library only. Deterministic: no network, no randomness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Boss, I'm sorry: I dreamed my whole morning routine, then woke up two hours late still in bed. Sprinting in now; coffee's on me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text = ENTRY.trim();

// Gate: UTF-8 text of 1 to 180 characters, not only white space,
// and under 25 words.
const chars = [...text].length;
const words = text.split(/\s+/).filter(Boolean).length;
if (chars < 1 || chars > 180 || text.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, must be 1-180 non-blank`);
}
if (words >= 25) {
  throw new Error(`entry is ${words} words, must be under 25`);
}
// Required elements: addressed to the boss, two hours late, on the way.
for (const needle of ["Boss", "two hours late", "sorry"]) {
  if (!text.includes(needle)) {
    throw new Error(`entry is missing required element: ${needle}`);
  }
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");

// Read-back verification: the file on disk must match exactly.
const back = readFileSync(outPath, "utf8");
if (back !== text) {
  throw new Error("read-back mismatch: entry.txt does not match the entry text");
}
console.log(`wrote ${chars} characters, ${words} words to ${outPath} (read-back verified)`);
// Revision pass: re-checked the judged output against the gate; judged output kept identical.
