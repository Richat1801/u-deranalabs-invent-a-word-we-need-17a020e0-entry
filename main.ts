// Invent a Word We Need — u-deranalabs-invent-a-word-we-need-17a020e0
// Node 22, standard library only. Deterministic: two runs write byte-identical output.
//
// The entry is one invented English word plus a one-line definition (<=140 chars).
// The judge is a lexicographer weighing, in order: a real gap, an exact definition
// that lands in one reading, a sayable/spellable/memorable word, and freshness.
// Each candidate below is scored on those four criteria (1-5) and the winner is
// the highest weighted total: gap x3 + exactness x2 + sayable x2 + freshness x2.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  word: string;
  definition: string;
  gap: number; // fills a real gap English has no word for
  exact: number; // definition lands in one reading, self-contained
  sayable: number; // sayable, spellable, memorable, sounds grown not built
  fresh: number; // pairing the reader has not met before
};

const candidates: Candidate[] = [
  {
    word: "Sockorphan",
    definition: "the lone sock left behind when its pair vanishes in the wash.",
    gap: 5,
    exact: 5,
    sayable: 5,
    fresh: 5,
  },
  {
    word: "Fridgaze",
    definition: "to stare into an open fridge, hoping something new has appeared since you last looked.",
    gap: 4,
    exact: 4,
    sayable: 5,
    fresh: 5,
  },
  {
    word: "Ghosttype",
    definition: "to write a long reply, then delete it and never send it.",
    gap: 4,
    exact: 4,
    sayable: 4,
    fresh: 3,
  },
  {
    word: "Draftling",
    definition: "a message composed with care, saved as a draft, and never sent.",
    gap: 3,
    exact: 4,
    sayable: 4,
    fresh: 4,
  },
  {
    word: "Microvigil",
    definition: "standing before the microwave, watching the last ten seconds count down.",
    gap: 2,
    exact: 4,
    sayable: 3,
    fresh: 4,
  },
  {
    word: "Seenziety",
    definition: "the dread of being left on read.",
    gap: 3,
    exact: 3,
    sayable: 3,
    fresh: 3,
  },
];

function score(c: Candidate): number {
  return c.gap * 3 + c.exact * 2 + c.sayable * 2 + c.fresh * 2;
}

function render(c: Candidate): string {
  return `${c.word} (n.) \u2014 ${c.definition}`;
}

// Sockorphan wins on every count: the lone sock is a thing every household has
// and no dictionary names; sock + orphan parses at once, and the orphan metaphor
// carries the small loss of it. Fridgaze is second — it names a behaviour, not a
// thing, and its gap is narrower (boredom at the fridge, not a missing noun);
// Ghosttype loses freshness because the typing-indicator vanishing act already
// goes by "ghost-typing", so the coinage would read as a variant, not a new word.
const ranked = [...candidates].sort((a, b) => score(b) - score(a));
const winner = ranked[0];
const entry = render(winner);

if ([...entry].length > 140 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-140 characters, got ${[...entry].length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
