// The One-Sentence Debugging Rule — entry program.
//
// Writes a single original debugging rule to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt when unset).
// No dependencies, no network; deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RULE =
  "Never debug the code you think you wrote: print the actual inputs, config, and version at runtime, because most 'impossible' bugs are a stale build, wrong env, or data you never checked.";

function main(): number {
  // Gate self-check: exactly one sentence, one line, 1-200 characters.
  const text = RULE.trim();
  const sentences = text.split(/[.!?]+/).filter((part) => part.trim());
  const terminalMarks = (text.match(/[.!?]/g) ?? []).length;
  if (
    !text ||
    text.includes("\n") ||
    text.length > 200 ||
    sentences.length !== 1 ||
    terminalMarks !== 1 ||
    !text.endsWith(".")
  ) {
    throw new Error(
      `entry failed gate: expected one sentence of 1-200 chars, got ${text.length} chars / ${sentences.length} sentences`,
    );
  }
  new TextEncoder().encode(text); // must be valid UTF-8
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), `${RULE}\n`, "utf-8");
  return 0;
}

process.exit(main());
