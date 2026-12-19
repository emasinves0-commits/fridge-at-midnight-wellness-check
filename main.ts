import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const MAX_CHARS = 280;

// Revision line: every leftover presents its label like a class that
// rehearsed being chosen, and the soup alone knows it never will be.
const line =
  "At midnight I opened the fridge and every leftover turned its label toward me like a class that had rehearsed being chosen, except the soup, which knew.";

if (line.length < 1 || line.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
const sentenceEnds = line.match(/[.!?]/g) ?? [];
if (sentenceEnds.length !== 1 || !line.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");
console.log(`${line} (${line.length} chars)`);
