import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PROVERBS, SENTENCES, VOCABULARY } from '../src/data/index.js';
import { FULL_STOP, textProblems } from '../src/text-rules.js';

// Minimum counts for the current corpus. Raise these in the same commit as any corpus addition.
const FLOORS = { proverbs: 7, sentences: 3, words: 41 } as const;
const ALLOWED_LICENSES = ['MIT (owner)'];

test('corpus meets the current minimum counts', () => {
  assert.ok(PROVERBS.length >= FLOORS.proverbs, `proverbs: ${PROVERBS.length}`);
  assert.ok(SENTENCES.length >= FLOORS.sentences, `sentences: ${SENTENCES.length}`);
  assert.ok(VOCABULARY.length >= FLOORS.words, `words: ${VOCABULARY.length}`);
});

test('every entry has valid Amharic text', () => {
  for (const entry of [...PROVERBS, ...SENTENCES, ...VOCABULARY]) {
    assert.deepEqual(textProblems(entry.text), [], `${entry.id}: ${entry.text}`);
  }
});

test('proverbs and sentences end with the full stop', () => {
  for (const entry of [...PROVERBS, ...SENTENCES]) {
    assert.ok(entry.text.endsWith(FULL_STOP), `${entry.id} must end with ${FULL_STOP}`);
  }
});

test('vocabulary is single words with no punctuation', () => {
  for (const word of VOCABULARY) {
    assert.ok(!word.text.includes(FULL_STOP), `${word.id} contains a full stop`);
    assert.ok(!word.text.includes(' '), `${word.id} contains a space`);
  }
});

test('ids are unique within each pool and texts are unique across the corpus', () => {
  for (const pool of [PROVERBS, SENTENCES, VOCABULARY]) {
    assert.equal(new Set(pool.map((e) => e.id)).size, pool.length);
  }
  const texts = [...PROVERBS, ...SENTENCES, ...VOCABULARY].map((e) => e.text);
  assert.equal(new Set(texts).size, texts.length);
});

test('every entry has provenance with an allowed license and a valid date', () => {
  for (const entry of [...PROVERBS, ...SENTENCES, ...VOCABULARY]) {
    const p = entry.provenance;
    assert.ok(p.source.length > 0, `${entry.id}: source missing`);
    assert.ok(ALLOWED_LICENSES.includes(p.license), `${entry.id}: license ${p.license}`);
    assert.ok(p.verifiedBy.length > 0, `${entry.id}: verifiedBy missing`);
    assert.match(p.addedOn, /^\d{4}-\d{2}-\d{2}$/, `${entry.id}: addedOn`);
  }
});

test('proverbs have transliteration and meaning', () => {
  for (const p of PROVERBS) {
    assert.ok(p.transliteration.length > 0 && p.meaning.length > 0, p.id);
  }
});
