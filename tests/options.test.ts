import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeOptions } from '../src/options.js';

const ITEMS = { allowHtml: false };
const ANY = { allowHtml: true };

test('defaults: one paragraph, source all, no html, no seed', () => {
  assert.deepEqual(normalizeOptions(undefined, ANY), {
    mode: 'paragraphs',
    count: 1,
    source: 'all',
    html: false,
    seed: undefined,
  });
});

test('accepts each mode with a valid count', () => {
  assert.equal(normalizeOptions({ paragraphs: 3 }, ANY).mode, 'paragraphs');
  assert.equal(normalizeOptions({ sentences: 2 }, ANY).mode, 'sentences');
  assert.equal(normalizeOptions({ words: 10000 }, ANY).count, 10000);
  assert.equal(normalizeOptions({ paragraphs: 1000 }, ANY).count, 1000);
});

test('undefined values count as not given', () => {
  const plan = normalizeOptions({ paragraphs: undefined, words: 4 }, ANY);
  assert.equal(plan.mode, 'words');
  assert.equal(plan.count, 4);
});

test('rejects non-object options', () => {
  assert.throws(() => normalizeOptions('x', ANY), TypeError);
  assert.throws(() => normalizeOptions(null, ANY), TypeError);
  assert.throws(() => normalizeOptions([], ANY), TypeError);
});

test('rejects unknown keys and names the key', () => {
  assert.throws(() => normalizeOptions({ copy: true }, ANY), /unknown option "copy"/);
  assert.throws(() => normalizeOptions({ mixed: true }, ANY), /unknown option "mixed"/);
});

test('html is not accepted when allowHtml is false', () => {
  assert.throws(() => normalizeOptions({ html: true }, ITEMS), /unknown option "html"/);
  assert.equal(normalizeOptions({ html: true }, ANY).html, true);
});

test('rejects more than one mode', () => {
  assert.throws(
    () => normalizeOptions({ paragraphs: 1, words: 2 }, ANY),
    /use only one of paragraphs, sentences, words/,
  );
});

test('counts out of range throw RangeError', () => {
  assert.throws(() => normalizeOptions({ paragraphs: 0 }, ANY), RangeError);
  assert.throws(() => normalizeOptions({ paragraphs: 1001 }, ANY), RangeError);
  assert.throws(() => normalizeOptions({ sentences: 1001 }, ANY), RangeError);
  assert.throws(() => normalizeOptions({ words: 10001 }, ANY), RangeError);
  assert.throws(() => normalizeOptions({ words: 2.5 }, ANY), RangeError);
  assert.throws(() => normalizeOptions({ words: NaN }, ANY), RangeError);
});

test('counts with the wrong type throw TypeError', () => {
  assert.throws(() => normalizeOptions({ words: '3' }, ANY), TypeError);
});

test('seed must be an integer from 0 to 4294967295', () => {
  assert.equal(normalizeOptions({ seed: 0 }, ANY).seed, 0);
  assert.equal(normalizeOptions({ seed: 4294967295 }, ANY).seed, 4294967295);
  assert.throws(() => normalizeOptions({ seed: -1 }, ANY), RangeError);
  assert.throws(() => normalizeOptions({ seed: 4294967296 }, ANY), RangeError);
  assert.throws(() => normalizeOptions({ seed: 1.5 }, ANY), RangeError);
  assert.throws(() => normalizeOptions({ seed: '1' }, ANY), TypeError);
});

test('source must be all or proverbs', () => {
  assert.equal(normalizeOptions({ source: 'proverbs' }, ANY).source, 'proverbs');
  assert.throws(() => normalizeOptions({ source: 'mixed' }, ANY), TypeError);
});

test('html must be a boolean', () => {
  assert.throws(() => normalizeOptions({ html: 'yes' }, ANY), TypeError);
});

test('does not mutate the input object', () => {
  const input = Object.freeze({ words: 3, source: 'all' as const });
  assert.doesNotThrow(() => normalizeOptions(input, ANY));
  assert.deepEqual(input, { words: 3, source: 'all' });
});
