// Explain Your Job to Grandma in One Line (Node 22, standard library only).
// Writes the one line to /output/entry.txt (or MAKEFUN_OUTPUT_DIR
// outside the grader). Deterministic: every run writes identical bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "Grandma, I'm a data analyst: I read the shop's notebook of numbers and tell the boss which shelf is secretly stealing his money.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(line);
