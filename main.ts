// Letter to Your Future Self: One Crypto Lesson
// A program that writes one short letter to its writer's future self
// about a single crypto lesson worth remembering.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LETTER = [
  "Dear future me — remember the night you sold at 2 a.m. because the group",
  "chat was screaming and the chart was red. You locked in a loss that wasn't",
  "yours to take, and the coin doubled by spring. Panic is not information.",
  "So write your plan down before the fear arrives, and let the plan decide.",
  "If you're reading this with shaking hands, close the app, sleep, and decide",
  "in the morning. Love, past you.",
].join(" ");

// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1-500
// characters, not only whitespace. A real letter also needs its shape:
// addressed to the future self, one single moment, a plain cost, and
// something to hold on to.
function validateLetter(text) {
  if (text.length < 1 || text.length > 500) {
    throw new Error(`letter must be 1-500 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("letter must not be only whitespace");
  }
  if (!text.startsWith("Dear future me")) {
    throw new Error("letter must open addressed to the future self");
  }
  if (!/sold at 2 a\.m\./.test(text) || !/doubled by spring/.test(text)) {
    throw new Error("letter must name its single moment and its cost");
  }
  if (!/write your plan down/.test(text) || !/Love, past you\.$/.test(text)) {
    throw new Error("letter must leave the future self something to hold on to");
  }
  if (/\n/.test(text)) {
    throw new Error("letter must be a single flowing paragraph, no line breaks");
  }
}

validateLetter(LETTER);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LETTER, "utf8");
// Round-trip gate: what landed on disk must be exactly the validated
// letter, byte for byte, and still pass every gate above.
const onDisk = readFileSync(outPath, "utf8");
if (onDisk !== LETTER) {
  throw new Error("entry.txt on disk differs from the validated letter");
}
validateLetter(onDisk);
console.log(`wrote ${LETTER.length} characters to entry.txt`);
