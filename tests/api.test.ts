import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { amharicLorem, amharicLoremItems } from '../src/index.js';
import { VERSION } from '../src/version.js';

test('amharicLorem() with no options returns one paragraph without a trailing newline', () => {
  const text = amharicLorem();
  assert.ok(text.length > 0);
  assert.ok(!text.endsWith('\n'));
  assert.ok(!text.includes('\n\n'));
});

test('amharicLorem is deterministic for a seed', () => {
  assert.equal(amharicLorem({ paragraphs: 2, seed: 42 }), amharicLorem({ paragraphs: 2, seed: 42 }));
});

test('html option wraps paragraphs in p elements', () => {
  const text = amharicLorem({ paragraphs: 2, html: true, seed: 42 });
  assert.equal(text.split('\n').length, 2);
  assert.ok(text.split('\n').every((line) => line.startsWith('<p>') && line.endsWith('</p>')));
});

test('amharicLoremItems returns an array of strings', () => {
  const items = amharicLoremItems({ words: 5, seed: 1 });
  assert.equal(items.length, 5);
  assert.ok(items.every((w) => typeof w === 'string' && w.length > 0));
});

test('amharicLoremItems rejects the html option', () => {
  assert.throws(() => amharicLoremItems({ html: true } as never), /unknown option "html"/);
});

test('conflicting modes throw TypeError', () => {
  assert.throws(() => amharicLorem({ paragraphs: 1, sentences: 1 }), TypeError);
});

test('invalid seed throws RangeError', () => {
  assert.throws(() => amharicLorem({ seed: -5 }), RangeError);
});

test('VERSION matches package.json', () => {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as { version: string };
  assert.equal(VERSION, pkg.version);
});
