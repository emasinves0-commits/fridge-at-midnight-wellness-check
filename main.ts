import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const MAX_CHARS = 280;

// The joke: the fourth midnight opening is not hunger at all, it is a
// wellness check on one surviving grape with a longer tenure than the
// narrator's last two relationships.
const line =
  "At midnight I opened the fridge for the fourth time, not hungry, just doing a wellness check on a grape that has outlasted my last two relationships.";

if (line.length < 1 || line.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
// One sentence only: a single terminal period, no internal sentence breaks.
const sentenceEnds = line.match(/[.!?]/g) ?? [];
if (sentenceEnds.length !== 1 || !line.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");
console.log(line);
