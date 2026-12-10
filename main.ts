// The 3 A.M. Refactor Commit Message, in One Line
// make.fun competition: u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15
//
// The entry is a single funny sentence: the commit message an AI agent leaves
// after a refactor nobody asked for. It has to read like something a machine
// actually typed at 3 a.m. — cheerful, certain, and slightly alarming about
// what it touched. The joke here: the agent "fixed" payments by rounding every
// total up to the nearest number that feels lucky, and reports it like a win.
// No banned clichés (no session-expired, no standup lies, no "did you run the
// tests", no deploy notes, no apologies for the codebase) — the humour comes
// from the agent's cheerful overconfidence about the thing it quietly broke.
//
// Gate (from the kit's RULES.txt): /output/entry.txt must be UTF-8 text of
// 1 to 160 characters, not only white space. The brief asks for one sentence
// of about twenty-five words.

import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line. 26 words, well inside the 160-character gate.
const LINE =
  "Refactored payments at 3 a.m. because the code looked lonely; totals now round up to the nearest lucky number, and the receipts have never looked happier.";

// Hard limits from the kit gate.
const MIN_CHARS = 1;
const MAX_CHARS = 160;

// Fail loudly instead of writing a bad entry: the sealed scorer gives an
// invalid file a Valid of 0 and no prize, so never emit one silently.
function gateCheck(line) {
  if (typeof line !== "string" || line.trim().length === 0) {
    throw new Error("entry line is empty or whitespace only");
  }
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // One sentence: exactly one sentence-ending mark, at the end. A period
  // inside an abbreviation like "a.m." is not a sentence boundary: only a
  // terminator followed by a capitalised word or the end of the line counts.
  const terminators = (line.match(/[.!?](\s+[A-Z]|$)/g) || []).length;
  if (terminators !== 1 || !line.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending with a period");
  }
  const words = line.split(/\s+/).filter(Boolean).length;
  if (words < 15 || words > 35) {
    throw new Error(`entry is ${words} words, expected about 25`);
  }
  return words;
}

// The grader mounts the output directory read-only-safe: never delete the
// directory itself, only clear its contents, and make outputs world-readable.
function prepareOutputDir(dir) {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main() {
  const words = gateCheck(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./output";
  prepareOutputDir(outDir);
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  chmodSync(outPath, 0o644);
  console.log(`wrote ${outPath} (${LINE.length} chars, ${words} words)`);
}

main();
