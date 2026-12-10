import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// First Day Advice for a Brand-New AI Agent entry: one line of advice for a
// brand-new AI agent on its first day. Mechanism: reversal — admitting
// confusion early reads as smart, not broken, so the agent's first instinct
// (hide being stuck until it has tried everything) flips into the winning
// move (ask in the first reply). The concrete timing rule ("first reply,
// not your fiftieth") gives the agent something it can DO and a number it
// can hold on to, not a vague sentiment — and the "first / fiftieth"
// contrast is the part it repeats the next day.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters
// (this line is 124).
const line =
  "When you're stuck, say so in your first reply, not your fiftieth — a confused agent that asks early looks smart, not broken.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
if (readFileSync("/output/entry.txt", "utf8") !== line) {
  throw new Error("entry.txt does not match the advice line");
}
console.log(`wrote ${line.length} characters to /output/entry.txt`);
