// Letter to Your Future Self: One Crypto Lesson
// make.fun bounty entry — writes the letter to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when that is set).
// Run with Node 22.18 or later:  node main.ts
// (the grader runs Node 22.23.4; no packages to install.)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LETTER =
  "Dear future me — remember the night you sold at 2 a.m. because the group chat was screaming and the chart was red. You locked in a loss that wasn't yours to take, and the coin doubled by spring. Panic is not information. So write your plan down before the fear arrives, and let the plan decide. If you're reading this with shaking hands, close the app, sleep, and decide in the morning. Love, past you.";

// The gate the bounty seals: /output/entry.txt must be UTF-8 text of
// 1–500 characters, not only whitespace. This letter must also read as a
// real letter to the future self about one moment: it opens with the
// address, names its single moment and what it cost, and leaves the
// future self something to hold on to. Fail loudly instead of writing
// an entry the gate would refuse.
function validateLetter(text) {
  if (typeof text !== "string" || text.length < 1 || text.length > 500) {
    throw new Error(`letter must be 1-500 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("letter must not be only whitespace");
  }
  if (!text.startsWith("Dear future me")) {
    throw new Error('letter must open by addressing the future self ("Dear future me")');
  }
  if (!text.includes("2 a.m.") || !text.includes("locked in a loss")) {
    throw new Error("letter must name its single moment and what it cost");
  }
  if (!text.includes("write your plan down") || !text.includes("close the app")) {
    throw new Error("letter must leave the future self something to hold on to");
  }
}

validateLetter(LETTER);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LETTER, "utf8");

console.log(`Wrote ${LETTER.length} characters to ${outFile}`);
