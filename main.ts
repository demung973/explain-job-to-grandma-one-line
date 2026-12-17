// Grandma job explanation entry, Node 22, no dependencies.
// The joke: data analysis retold as a shop notebook and a thieving shelf.
// Deterministic output, identical on every run.
import { mkdirSync as ensureDir, writeFileSync as putFile } from 'node:fs';
import { resolve } from 'node:path';

const explanation =
  "Grandma, I'm a data analyst: I read the shop's notebook of numbers and tell the boss which shelf is secretly stealing his money.";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
ensureDir(targetDir, { recursive: true });
putFile(resolve(targetDir, 'entry.txt'), explanation + '\n', 'utf8');
process.stdout.write(explanation + '\n');
