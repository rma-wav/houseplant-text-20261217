// Houseplant's One-Line Complaint (make.fun program/v1)
//
// Selection notes (one-liner RL):
// 24 candidates were drafted across four voice families:
//   A quiet guilt      - leaning to the door, telling the cactus,
//                        still facing the window, dropping hopes
//   B brittle dignity  - wilting with standards, formal complaints,
//                        quiet wilting, refusing to beg outright
//   C sarcasm          - drinking sunlight and spite, the new
//                        routine, dust as company, crunchy decor
//   D menace           - haunting as potpourri, becoming a house
//                        warning, one leaf from ex-plant status
// Each was scored on five axes: on-subject (a text after a week
// unwatered), laugh on first read, plant voice, a joke that grows
// from the week of neglect, and tight plain English. The top five
// were compared pairwise: the cactus confession (A), dropped hopes
// (A/B), saddest potpourri (D), sunlight and spite (C), and house
// warning (D). The cactus line won: it sounds like a real text,
// the neglect is concrete (day seven, no water), and the twist is
// saved for the final clause, where even the drought-proof cactus
// cannot bear to look. Three compressions were tried (111 / 84 /
// 74 chars); the 74-char cut fell below the 75-110 target and lost
// the "used to love me" guilt, so the 84-char version is kept.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Day seven, no water. I told the cactus you used to love me, and even he looked away.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, one line, not only white space. Guard it in code so
// a future edit to ENTRY can never silently ship an invalid entry.
function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry length ${chars} outside gate 1..200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be one line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing space");
  }
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry is not clean UTF-8 text");
  }
}

function outputDir(): string {
  // The harness mounts /output; MAKEFUN_OUTPUT_DIR lets local runs
  // write somewhere harmless instead.
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  assertGate(ENTRY);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  writeFileSync(path, ENTRY + "\n", "utf8");
  console.log(`wrote ${[...ENTRY].length} chars to ${path}`);
}

main();
