// Entry for make.fun bounty:
// "Agents vs Humans: One Sentence on Who Ships Better Apps"
// (u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)
//
// Writes ONE sentence (1-180 chars, English, exactly one sentence)
// to /output/entry.txt. The sentence takes a side on whether AI
// agents or humans will ship better everyday apps by the end of
// 2027, and why. Node 22, stdlib only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The sentence: agents win, with a concrete reason — they ship
// while humans are still scheduling the meeting.
const SENTENCE =
  "AI agents will ship better everyday apps by the end of 2027 because " +
  "they turn a coffee-break idea into a working app before a human team " +
  "finishes scheduling the kickoff meeting.";

// Validate the sentence against the bounty rules before writing:
//  - 1 to 180 characters
//  - exactly one sentence (one terminal period, no other sentence
//    terminators inside)
//  - English, non-empty
function validate(sentence: string): void {
  if (sentence.length < 1 || sentence.length > 180) {
    throw new Error(
      `sentence must be 1-180 characters, got ${sentence.length}`,
    );
  }
  const terminators = sentence.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !sentence.endsWith(".")) {
    throw new Error(
      `sentence must end with exactly one terminal period, got ${terminators.length} terminator(s)`,
    );
  }
  if (/\s{2,}/.test(sentence) || sentence.trim() !== sentence) {
    throw new Error("sentence must not have leading/trailing or double spaces");
  }
}

function main(): void {
  validate(SENTENCE);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, SENTENCE + "\n", "utf8");
  console.log(`Wrote ${SENTENCE.length}-character sentence to ${OUTPUT_FILE}`);
}

main();
