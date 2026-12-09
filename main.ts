// Describe Your Cat in One Line — entry program (program/v1).
// Reads the single-line entry from entry.txt next to this file and writes
// it verbatim to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only. Deterministic: same input, same bytes, every run.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

// Strict UTF-8: reject invalid byte sequences instead of silently
// replacing them, so the bytes we write are exactly the bytes we read.
let source: string;
try {
  source = new TextDecoder("utf-8", { fatal: true }).decode(
    readFileSync(join(here, "entry.txt")),
  );
} catch {
  console.error("entry.txt is not valid UTF-8");
  process.exit(1);
}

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
// No control characters: the gate counts visible text, and a stray
// control byte would silently change what the judge reads.
if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(line)) {
  console.error("entry.txt contains control characters");
  process.exit(1);
}
// No leading or trailing whitespace: padding would count toward the
// 200-character gate without adding anything to the line.
if (line !== line.trim()) {
  console.error("entry.txt must not start or end with whitespace");
  process.exit(1);
}

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
