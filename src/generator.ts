import { POOLS } from './data/index.js';
import type { Plan } from './options.js';
import { nextInt, shuffle, type Rng } from './random.js';

const MIN_SENTENCES_PER_PARAGRAPH = 4;
const MAX_SENTENCES_PER_PARAGRAPH = 7;

/**
 * Picks `count` entries from `pool`. Entries are not repeated until the pool is
 * used up, and the same entry is never picked twice in a row.
 */
export function pick(rng: Rng, pool: readonly string[], count: number): string[] {
  const out: string[] = [];
  let bag: string[] = [];
  while (out.length < count) {
    if (bag.length === 0) {
      bag = shuffle(rng, [...pool]);
      const last = out[out.length - 1];
      const top = bag.length - 1;
      if (last !== undefined && bag.length > 1 && bag[top] === last) {
        [bag[top], bag[top - 1]] = [bag[top - 1], bag[top]];
      }
    }
    out.push(bag.pop() as string);
  }
  return out;
}

/** Returns the output units for a plan: paragraphs, sentences, or words. */
export function generate(plan: Plan, rng: Rng): string[] {
  const pools = POOLS[plan.source];

  if (plan.mode === 'words') {
    return pick(rng, pools.words, plan.count);
  }
  if (plan.mode === 'sentences') {
    return pick(rng, pools.sentences, plan.count);
  }

  const span = MAX_SENTENCES_PER_PARAGRAPH - MIN_SENTENCES_PER_PARAGRAPH + 1;
  const paragraphs: string[] = [];
  for (let i = 0; i < plan.count; i++) {
    const size = MIN_SENTENCES_PER_PARAGRAPH + nextInt(rng, span);
    paragraphs.push(pick(rng, pools.sentences, size).join(' '));
  }
  return paragraphs;
}
