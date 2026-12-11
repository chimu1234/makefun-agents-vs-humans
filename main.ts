// Agents vs Humans: One Sentence on Who Ships Better Apps
// Writes the entry (one sentence, 1-180 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falls back to /output when the variable is unset).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "By the end of 2027 agents will ship better everyday apps, because while a human team argues over the button color, an agent has already shipped, tested, and fixed it three times.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Normalize first: strip carriage returns and trailing whitespace, so the
// guards below judge exactly what will be written.
const text = ENTRY.replace(/\r/g, "").trimEnd();

if (text.length < 1 || text.length > 180) {
  fail(`entry must be 1-180 chars, got ${text.length}`);
}
if (text.includes("\n")) fail("entry must be a single line");
const periods = (text.match(/\./g) ?? []).length;
if (periods !== 1 || !text.endsWith(".")) {
  fail("entry must be exactly one sentence ending in a single period");
}
if (/[?!;:]/.test(text)) {
  fail("entry must contain no other sentence-ending punctuation");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");

// Verify after write: re-read and confirm the file holds exactly the entry,
// both as text and as bytes (the gate counts UTF-8 characters, and the entry
// is ASCII, so the byte length must equal the character length).
const written = readFileSync(outPath, "utf8");
if (written !== text) fail("verify-after-write failed: file content mismatch");
const writtenBytes = readFileSync(outPath).length;
if (writtenBytes !== Buffer.byteLength(text, "utf8")) {
  fail(
    `verify-after-write failed: file is ${writtenBytes} bytes, expected ${Buffer.byteLength(text, "utf8")}`,
  );
}

console.log(`wrote ${outPath} (${text.length} chars)`);
