// Last Slice, One Line — u-adzinsyariif-last-slice-one-line-12be72c5
// Writes the winning one-liner (136 chars, inside the kit gate of 1-140)
// to /output/entry.txt. Deterministic: same line, same bytes, every run.
// Stdlib only; no network, no randomness, no input files read.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "I have survived three fridge raids, two 'just one bite' attempts, and one man who opened the box at 2 a.m., sighed, and chose the salad.";

// Fail loudly instead of shipping an invalid entry: the kit gate is 1-140 chars.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(`entry line out of gate: ${LINE.length} chars`);
  process.exit(1);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, LINE, "utf8");
