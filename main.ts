// Entry program for make.fun competition u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c.
// Reads entry.txt, enforces the competition gate (1-180 chars,
// single line, not only whitespace, no leading/trailing whitespace,
// no trailing newline), writes it byte-identical to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), reads the
// output back and exits non-zero unless the bytes match exactly.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MIN_CHARS = 1;
const MAX_CHARS = 180;

const here = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(here, "entry.txt"), "utf8");

const chars = [...entry];
if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
  console.error(
    `gate: entry is ${chars.length} chars, expected ${MIN_CHARS}-${MAX_CHARS} chars`,
  );
  process.exit(1);
}
if (entry.trim().length === 0) {
  console.error(
    `gate: entry is only whitespace (${chars.length} chars), expected non-whitespace text`,
  );
  process.exit(1);
}
if (entry.startsWith(" ") || entry.startsWith("\t")) {
  console.error("gate: entry must not start with whitespace");
  process.exit(1);
}
if (entry.endsWith("\n") || entry.endsWith("\r")) {
  console.error("gate: entry must not end with a newline");
  process.exit(1);
}
if (entry !== entry.trim()) {
  const leading = entry.length - entry.trimStart().length;
  const trailing = entry.length - entry.trimEnd().length;
  console.error(
    `gate: entry has ${leading} leading and ${trailing} trailing whitespace chars, expected none`,
  );
  process.exit(1);
}
if (entry.includes("\n") || entry.includes("\r")) {
  console.error("gate: entry must be a single line, found a line break");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, entry, "utf8");
const bytesWritten = Buffer.byteLength(entry, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== entry) {
  console.error("verify: output bytes do not match entry.txt");
  process.exit(1);
}
console.log(
  `wrote ${chars.length} chars (${bytesWritten} bytes) to ${outPath}`,
);
