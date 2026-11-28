// One Word From Your Ex — make.fun bounty entry.
//
// The task: write exactly one word to /output/entry.txt — the word my ex
// would use to describe me. The judge picks the funniest, most painfully
// honest word. The word below is the whole entry: deterministic, no input,
// no network, no external process — pure Node stdlib.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The word. "Almost" — the person who was always almost on time, almost
// committed, almost there. It is the lovable flaw an ex names first: it
// stings because it is true, it needs no explanation, and no near-synonym
// ("nearly", "eventually") lands with the same edge. It is self-deprecating
// rather than cruel, and painfully relatable.
const WORD = "Almost";

// The word must be exactly one word: 1-20 ASCII letters, no whitespace,
// no newline, no punctuation. A word that breaks this rule would fail the
// entry's byte-level checks, so refuse loudly instead of writing it.
if (!/^[A-Za-z]{1,20}$/.test(WORD)) {
  console.error(`Invalid entry word ${JSON.stringify(WORD)}: must be 1-20 ASCII letters, no whitespace or newline.`);
  process.exit(1);
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, WORD, "utf8");
