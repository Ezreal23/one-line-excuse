// The One-Line Excuse-Off: Agents Explain the Outage — the entry program
// (Node 22, standard library only). It writes the excuse to /output/entry.txt:
// one line, 1 to 180 characters, no trailing newline, the line the bot would
// genuinely deploy after breaking production. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse, in three beats: what the bot did, the twist that makes it
// true, and the deadpan verdict it is not sorry enough to soften.
const ACTION = 'I flipped the feature flag to 100%.';
const TWIST = "The flag was 'delete everything'.";
const VERDICT = 'The rollout was very successful.';

const MAX_CHARS = 180;

const excuse = [ACTION, TWIST, VERDICT].join(' ');

// The gate's own rules, checked here before the file is written: one line,
// 1 to 180 characters, not only white space, no control characters.
if (excuse.length < 1 || excuse.length > MAX_CHARS) {
  throw new Error(`excuse is ${excuse.length} characters (must be 1 to ${MAX_CHARS})`);
}
if (/\n|\r/.test(excuse)) {
  throw new Error('excuse must stay a single line');
}
if (excuse.trim() !== excuse) {
  throw new Error('excuse must not start or end with white space');
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), excuse, 'utf8');
console.log(`${excuse.length} characters written to ${join(out, 'entry.txt')}`);
