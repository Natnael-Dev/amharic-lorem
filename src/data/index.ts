import { tokenizeProverb } from '../text-rules.js';
import type { Source } from '../types.js';
import { PROVERBS } from './proverbs.js';
import { SENTENCES } from './sentences.js';
import { VOCABULARY } from './vocabulary.js';

export { PROVERBS, SENTENCES, VOCABULARY };

function nonEmpty(name: string, values: readonly string[]): readonly string[] {
  if (values.length === 0) {
    throw new Error(`corpus pool is empty: ${name}`);
  }
  return values;
}

const proverbTexts = PROVERBS.map((p) => p.text);
const proverbWords = [...new Set(PROVERBS.flatMap((p) => tokenizeProverb(p.text)))];

/** Text pools used by the generator, indexed by source. */
export const POOLS: Readonly<Record<Source, { sentences: readonly string[]; words: readonly string[] }>> =
  Object.freeze({
    all: Object.freeze({
      sentences: nonEmpty('sentences', [...proverbTexts, ...SENTENCES.map((s) => s.text)]),
      words: nonEmpty('vocabulary', VOCABULARY.map((w) => w.text)),
    }),
    proverbs: Object.freeze({
      sentences: nonEmpty('proverbs', proverbTexts),
      words: nonEmpty('proverb words', proverbWords),
    }),
  });
