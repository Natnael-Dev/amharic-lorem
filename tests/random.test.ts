import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRng, mulberry32, nextInt, shuffle } from '../src/random.js';

test('mulberry32 produces the fixed sequence for seed 1', () => {
  const rng = mulberry32(1);
  const values = [rng(), rng(), rng(), rng(), rng()];
  assert.deepEqual(values, [
    0.6270739405881613, 0.002735721180215478, 0.5274470399599522, 0.9810509674716741,
    0.9683778982143849,
  ]);
});

test('the same seed always gives the same sequence', () => {
  const a = mulberry32(42);
  const b = mulberry32(42);
  for (let i = 0; i < 100; i++) {
    assert.equal(a(), b());
  }
});

test('different seeds give different first values', () => {
  assert.notEqual(mulberry32(1)(), mulberry32(2)());
});

test('values stay in [0, 1)', () => {
  const rng = mulberry32(7);
  for (let i = 0; i < 10000; i++) {
    const v = rng();
    assert.ok(v >= 0 && v < 1, `value ${v} out of range`);
  }
});

test('nextInt stays within [0, n)', () => {
  const rng = mulberry32(3);
  for (let i = 0; i < 10000; i++) {
    const v = nextInt(rng, 5);
    assert.ok(Number.isInteger(v) && v >= 0 && v < 5);
  }
});

test('shuffle returns a permutation of its input', () => {
  const input = Array.from({ length: 20 }, (_, i) => i);
  const out = shuffle(mulberry32(9), [...input]);
  assert.deepEqual([...out].sort((x, y) => x - y), input);
});

test('a seeded createRng does not call Math.random', () => {
  const original = Math.random;
  Math.random = () => {
    throw new Error('Math.random must not be used when a seed is given');
  };
  try {
    const rng = createRng(123);
    assert.equal(typeof rng(), 'number');
  } finally {
    Math.random = original;
  }
});
