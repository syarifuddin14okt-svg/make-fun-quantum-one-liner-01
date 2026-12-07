import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: cut the draft's throat-clearing ("As a quantum computer... at
// the same time") so the collapse lands on 'fine' fast, then added the
// one-branch coda as a second, quieter turn.
const line =
  "I hold a million answers in superposition, but ask how I'm doing and I collapse into 'fine,' true in exactly one branch.";

const chars = [...line].length;
if (line.trim().length === 0 || /[\r\n]/.test(line) || chars > 280) {
  throw new Error(`Invalid entry: must be one non-blank line of at most 280 characters (got ${chars}).`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`${chars} characters: ${line}`);
