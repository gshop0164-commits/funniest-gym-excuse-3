// The Funniest Gym Excuse — entry program (Node 22, standard library only).
//
// The joke, and why it is built this way: a gym excuse needs one concrete,
// instantly recognisable detail — a gym bag neglected for eleven months —
// and then the turn: the bag has filed for divorce, and the court has
// ordered a stay at home to reflect. The bag is the plaintiff, and the
// verdict is a day on the couch. Deadpan, no setup outside the line
// itself, because the judge reads exactly one line.
//
// The program writes that single line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set, so it can be run locally). It
// refuses to write anything that would fail the gate: empty text, more than
// one line, or over 200 characters.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// One line, 139 characters. The bag, the divorce, and the court order are
// all from the same morning, in the order they hit.
const LINE =
  'Cannot make the gym today. My gym bag filed for divorce after eleven months of neglect, and the court says I have to stay home and reflect.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.txt');

// Gate checks, done here so a bad line fails loudly instead of silently.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry is ${chars.length} characters, must be 1-200`);
}
if (LINE.trim().length === 0 || LINE.includes('\n')) {
  throw new Error('entry must be a single non-blank line');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, LINE, 'utf8');

// Read the file back and confirm it holds exactly the line that was
// checked above: a stray newline or a partial write would hand the grader
// a different entry from the one the gate just passed.
const readBack = readFileSync;
if (readBack(target, 'utf8') !== LINE) {
  throw new Error('round-trip check failed: entry.txt does not match the checked line');
}
console.log(`wrote ${target} (${chars.length} characters)`);
