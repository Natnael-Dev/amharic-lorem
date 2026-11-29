import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generate } from '../src/generator.js';
import { POOLS, PROVERBS } from '../src/data/index.js';
import { FULL_STOP } from '../src/text-rules.js';
import { createRng } from '../src/random.js';
import type { Plan } from '../src/options.js';

function plan(overrides: Partial<Plan>): Plan {
  return { mode: 'paragraphs', count: 1, source: 'all', html: false, seed: 1, ...overrides };
}

function sentencesOf(paragraph: string): string[] {
  return paragraph.match(/[^።]+።/gu)?.map((s) => s.trim()) ?? [];
}

test('paragraph mode returns the requested number of paragraphs', () => {
  const out = generate(plan({ count: 5 }), createRng(11));
  assert.equal(out.length, 5);
});

test('each paragraph has between 4 and 7 sentences', () => {
  for (let seed = 0; seed < 200; seed++) {
    for (const paragraph of generate(plan({ count: 3 }), createRng(seed))) {
      const n = sentencesOf(paragraph).length;
      assert.ok(n >= 4 && n <= 7, `seed ${seed}: ${n} sentences`);
    }
  }
});

test('no sentence repeats inside one paragraph while the pool has unused sentences', () => {
  for (let seed = 0; seed < 100; seed++) {
    for (const paragraph of generate(plan({ count: 2 }), createRng(seed))) {
      const sentences = sentencesOf(paragraph);
      assert.equal(new Set(sentences).size, sentences.length, `seed ${seed}`);
    }
  }
});

test('sentences mode returns the requested count from the sentence pool', () => {
  const out = generate(plan({ mode: 'sentences', count: 6 }), createRng(5));
  assert.equal(out.length, 6);
  for (const s of out) {
    assert.ok(POOLS.all.sentences.includes(s), s);
    assert.ok(s.endsWith(FULL_STOP));
  }
});

test('words mode returns the requested count with no immediate repeats', () => {
  for (let seed = 0; seed < 50; seed++) {
    const out = generate(plan({ mode: 'words', count: 30 }), createRng(seed));
    assert.equal(out.length, 30);
    for (let i = 1; i < out.length; i++) {
      assert.notEqual(out[i], out[i - 1], `seed ${seed} repeats at ${i}`);
    }
  }
});

test('proverbs source only uses proverb sentences', () => {
  const proverbTexts = PROVERBS.map((p) => p.text);
  const out = generate(plan({ mode: 'sentences', count: 20, source: 'proverbs' }), createRng(2));
  for (const s of out) {
    assert.ok(proverbTexts.includes(s), s);
  }
});

test('proverbs source words come from proverb tokens only', () => {
  const out = generate(plan({ mode: 'words', count: 20, source: 'proverbs' }), createRng(4));
  for (const word of out) {
    assert.ok(POOLS.proverbs.words.includes(word), word);
    assert.ok(!/[።፡]/u.test(word), word);
  }
});

test('the same seed and plan give the same output', () => {
  const a = generate(plan({ count: 4 }), createRng(99));
  const b = generate(plan({ count: 4 }), createRng(99));
  assert.deepEqual(a, b);
});

test('output is built only from corpus entries', () => {
  const out = generate(plan({ count: 3 }), createRng(8));
  const known = new Set(POOLS.all.sentences);
  for (const paragraph of out) {
    for (const s of sentencesOf(paragraph)) {
      assert.ok(known.has(s), s);
    }
  }
});

test('a seeded run never calls Math.random', () => {
  const original = Math.random;
  Math.random = () => {
    throw new Error('Math.random used');
  };
  try {
    generate(plan({ count: 2 }), createRng(3));
  } finally {
    Math.random = original;
  }
});
