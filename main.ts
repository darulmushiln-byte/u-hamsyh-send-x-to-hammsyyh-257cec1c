// Entry program for the make.fun bounty "Send X to @hammsyyh_".
//
// The entry itself is an X post: a short video recommending people follow
// @hammsyyh_ for AI agents, Web3 and crypto insights. This program does the
// one mechanical job the house asks of it: it carries POST.json — the file
// that names the post's address — from this repository into the output
// directory, where the gate reads it. Nothing else is scored from here.
//
// Runs on Node 22 with the standard library only. It touches no network,
// reads no clock, and reads no file outside the repository. The two
// directories come from the environment so the grader can point them at
// /bot and /output, while a local run can point them at the checkout and
// a throwaway folder:
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POST.json');
const target = join(outputDir, 'POST.json');

if (!existsSync(source)) {
  console.error(`POST.json not found in ${botDir}`);
  process.exit(1);
}

// Refuse to copy a file that is not a JSON object naming a URL: a broken
// POST.json should fail loudly here instead of reaching the gate half-formed.
let parsed;
try {
  parsed = JSON.parse(readFileSync(source, 'utf8'));
} catch (err) {
  console.error(`POST.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
if (typeof parsed !== 'object' || parsed === null || typeof parsed.url !== 'string') {
  console.error('POST.json must be a JSON object with a string "url" field');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);

// Confirm the copy landed byte for byte: the gate reads what we wrote,
// so a truncated or partial copy must fail here, not downstream.
const written = readFileSync(target, 'utf8');
if (written !== readFileSync(source, 'utf8')) {
  console.error('POST.json copy does not match the source');
  process.exit(1);
}
