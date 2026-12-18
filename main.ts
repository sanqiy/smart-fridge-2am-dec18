import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one sentence a smart fridge drops in the family
// group chat after the fourth 2 AM door opening, cap 180
// characters. The specificity does the work — "number four" and
// "since 1:47" make it feel logged by a machine that has been
// keeping receipts all night, and the pizza's lack of character
// development is the punchline.
const LINE =
  "It's 2 AM, this is door-opening number four, and the leftover pizza would like the family to know it has not, in fact, gotten more interesting since 1:47.";

const CAP = 180;

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("Line must not be empty.");
  }
  if (line !== line.trim()) {
    throw new Error("Line must not have leading or trailing whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line with no line breaks.");
  }
  if (line.length > CAP) {
    throw new Error(
      `Line is ${line.length} characters, over the ${CAP}-character cap.`
    );
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  const outPath =
    process.env.MAKEFUN_OUTPUT ??
    (outDir ? `${outDir}/entry.txt` : "/output/entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE + "\n", "utf8");
  console.log(`Wrote ${LINE.length}-character line to ${outPath}`);
}

main();
