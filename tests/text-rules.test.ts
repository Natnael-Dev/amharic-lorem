import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isAllowedCodePoint, textProblems, tokenizeProverb } from '../src/text-rules.js';

test('allowed characters: space, fidel and Ethiopic punctuation 1361 to 1364', () => {
  assert.equal(isAllowedCodePoint(0x20), true);
  assert.equal(isAllowedCodePoint(0x1200), true);
  assert.equal(isAllowedCodePoint(0x1361), true);
  assert.equal(isAllowedCodePoint(0x1362), true);
  assert.equal(isAllowedCodePoint(0x1364), true);
});

test('disallowed characters: Latin, digits, numerals, symbols, zero-width, NBSP, tab, newline', () => {
  for (const cp of [0x41, 0x31, 0x1369, 0x137c, 0x1365, 0x200b, 0xfeff, 0xa0, 0x3c, 0x1f600, 0x09, 0x0a]) {
    assert.equal(isAllowedCodePoint(cp), false, `U+${cp.toString(16)} should be disallowed`);
  }
});

test('textProblems accepts a valid sentence', () => {
  assert.deepEqual(textProblems('ተማሪው ትምህርቱን አጠናቀቀ።'), []);
});

test('textProblems reports whitespace, double space and disallowed characters', () => {
  assert.ok(textProblems(' ሰላም').some((p) => p.includes('whitespace')));
  assert.ok(textProblems('ሰላም  ቤት').some((p) => p.includes('double space')));
  assert.ok(textProblems('ሰላም A').some((p) => p.includes('U+0041')));
});

test('textProblems reports text that is not NFC', () => {
  const decomposed = 'é';
  assert.ok(textProblems(decomposed).some((p) => p.includes('NFC')));
});

test('tokenizeProverb removes trailing punctuation and empty tokens', () => {
  assert.deepEqual(tokenizeProverb('ስራ ለሰው ክብር ነው።'), ['ስራ', 'ለሰው', 'ክብር', 'ነው']);
  assert.deepEqual(tokenizeProverb('ሰላም  ቤት።'), ['ሰላም', 'ቤት']);
});
