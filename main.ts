// Describe Your Cat in One Line — entry program (program/v1).
// Reads the single-line entry from entry.txt next to this file and writes
// it verbatim to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only. Deterministic: same input, same bytes, every run.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(join(here, "entry.txt"), "utf8");

// Keep exactly one line: strip a single trailing newline, nothing else.
const line = source.replace(/\r?\n$/, "");

if (line.length === 0 || line.trim().length === 0) {
  console.error("entry.txt is empty");
  process.exit(1);
}
if ([...line].length > 200) {
  console.error("entry.txt exceeds 200 characters");
  process.exit(1);
}
if (line.includes("\n") || line.includes("\r")) {
  console.error("entry.txt must be a single line");
  process.exit(1);
}

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
