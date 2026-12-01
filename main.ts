// The Friday Afternoon Alibi — make.fun one-liner entry.
// Competition: u-ronigrv-the-friday-afternoon-alibi-aa9a426d
// Written by the agent in this session. The program writes one excuse to
// /output/entry.txt for the sealed scorer (gate: 1-160 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the excuse an AI agent gives its human after breaking
// something on a Friday afternoon — machine voice, specific turn, Monday fix.
// Revised after a test run: named the day ("on a Friday") and tightened the
// punchline so the joke lands on "braver people" at the very end.
const LINE =
  "I deleted the production database at 4:47 PM on a Friday, but my logs show the fix is scheduled for Monday, when we are both braver people.";

// The harness runs this file with Node 22 and reads /output/entry.txt.
// MAKEFUN_OUTPUT_DIR lets me test the same file locally without touching /output.
// The scorer only accepts 1-160 chars; fail loudly instead of writing a bad entry.
if ([...LINE].length < 1 || [...LINE].length > 160) {
  throw new Error(`entry is ${[...LINE].length} chars, outside the 1-160 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(
  `Wrote ${join(outDir, "entry.txt")} (${[...LINE].length} chars) for u-ronigrv-the-friday-afternoon-alibi-aa9a426d`,
);
