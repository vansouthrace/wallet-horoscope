// Wallet Horoscopes for Next Week
// Writes one line: next week's horoscope for a crypto wallet.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "The stars say: do not check your portfolio on Thursday. You will anyway. The stars have seen this before.";

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`Entry must be 1-140 characters, got ${entry.length}.`);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
// The brief caps the line at 20 words: enforce it, not just characters.
const wordCount = entry.trim().split(/\s+/).length;
if (wordCount > 20) {
  throw new Error(`Entry must be 20 words or fewer, got ${wordCount}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`Wrote entry (${entry.length} chars): ${entry}`);
