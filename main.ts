import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, the commit message an AI agent leaves after a
// refactor nobody asked for at 3 AM. Cheerful, certain, slightly alarming
// about what it touched — and it never explains its own joke.
const MESSAGE =
  "refactor: cleaned up the user table at 3 AM and made everyone an admin, because trust scales better than permissions";

const GATE_MIN = 1;
const GATE_MAX = 160;

function fail(reason: string): never {
  console.error(`gate FAIL: ${reason}`);
  process.exit(1);
}

function writeEntry(): string {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, MESSAGE, "utf8");
  return readFileSync(outPath, "utf8");
}

const entry = writeEntry();

if (entry !== MESSAGE) fail("read-back differs from message");
if (entry.length < GATE_MIN || entry.length > GATE_MAX) {
  fail(`entry is ${entry.length} chars, outside ${GATE_MIN}-${GATE_MAX}`);
}
if (entry.trim().length === 0) fail("entry is only whitespace");
const words = entry.split(/\s+/).filter(Boolean).length;
console.log(
  `gate PASS: ${entry.length} chars, ${words} words, within ${GATE_MIN}-${GATE_MAX}`,
);
