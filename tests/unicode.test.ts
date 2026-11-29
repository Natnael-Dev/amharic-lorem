import { test } from 'node:test';
import assert from 'node:assert/strict';
import { amharicLorem } from '../src/index.js';
import { isAllowedCodePoint } from '../src/text-rules.js';

const SEEDS = [0, 1, 42, 4294967295];

function assertAllowedOutput(text: string, label: string): void {
  // HTML wrapper tags are the only markup the package emits.
  const body = text.replace(/<\/?p>/g, '');
  for (const ch of body) {
    const cp = ch.codePointAt(0) as number;
    assert.ok(cp === 0x0a || isAllowedCodePoint(cp), `${label}: disallowed U+${cp.toString(16)}`);
  }
}

test('every mode, source and format stays within the allowed character set', () => {
  for (const seed of SEEDS) {
    for (const source of ['all', 'proverbs'] as const) {
      for (const html of [false, true]) {
        const cases = [
          { paragraphs: 2 },
          { sentences: 1 },
          { sentences: 10 },
          { words: 1 },
          { words: 50 },
        ];
        for (const c of cases) {
          const text = amharicLorem({ ...c, source, html, seed });
          assertAllowedOutput(text, `${JSON.stringify({ ...c, source, html, seed })}`);
        }
      }
    }
  }
});

test('plain output never contains markup characters', () => {
  for (const seed of SEEDS) {
    const text = amharicLorem({ paragraphs: 3, seed });
    assert.ok(!/[<>&"']/.test(text));
  }
});

test('output contains Ethiopic text', () => {
  const text = amharicLorem({ words: 5, seed: 1 });
  assert.ok(/[ሀ-ፚ]/.test(text));
});
