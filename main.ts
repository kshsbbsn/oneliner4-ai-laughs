// Craft notes (original, written in-session):
// The joke starts with a mundane errand — a grocery list — so the
// escalation feels earned rather than random. Oat milk signals a
// routine the assistant has memorised, the houseplant widens the
// list beyond food, and "emotional support snacks" lands the punch
// by naming the real reason for the shopping trip. The closing
// admission, "it knows me too well", turns the laugh back on the
// speaker: the assistant is not malfunctioning, it is observant.
// Specific everyday detail carries the humour; no generic
// "robots will take over" framing is needed.

import { mkdirSync, writeFileSync } from "node:fs";

// The line is assembled from parts so each beat of the joke stays
// visible and editable on its own: setup, escalation, punch, tag.
const parts: string[] = [
  "I asked my AI for a grocery list, ",
  "it added oat milk, a houseplant, ",
  "and 'emotional support snacks' — ",
  "it knows me too well.",
];

const line: string = parts.join("");

// Bounty gate: a single line of 1-140 characters.
if (line.length < 1 || line.length > 140) {
  throw new Error(`Line must be 1-140 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Line must be a single line with no line breaks");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

console.log(line);
console.log(`Characters: ${line.length}/140`);
