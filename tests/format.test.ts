import { test } from 'node:test';
import assert from 'node:assert/strict';
import { escapeHtml, formatHtml, formatJson, formatPlain } from '../src/format.js';

test('plain paragraphs are separated by a blank line', () => {
  assert.equal(formatPlain('paragraphs', ['a።', 'b።']), 'a።\n\nb።');
});

test('plain sentences and words are one line separated by spaces', () => {
  assert.equal(formatPlain('sentences', ['a።', 'b።']), 'a። b።');
  assert.equal(formatPlain('words', ['ሰላም', 'ቤት']), 'ሰላም ቤት');
});

test('html paragraphs get one p element each, joined by newlines', () => {
  assert.equal(formatHtml('paragraphs', ['a።', 'b።']), '<p>a።</p>\n<p>b።</p>');
});

test('html sentences and words are wrapped in one p element', () => {
  assert.equal(formatHtml('words', ['ሰላም', 'ቤት']), '<p>ሰላም ቤት</p>');
});

test('html escapes special characters', () => {
  assert.equal(escapeHtml(`<a href="x">'&'</a>`), '&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;');
});

test('json is a pretty-printed array of strings without a trailing newline', () => {
  assert.equal(formatJson(['ሰላም', 'ቤት']), '[\n  "ሰላም",\n  "ቤት"\n]');
});

test('json output never contains html tags', () => {
  assert.ok(!formatJson(['ሰላም።']).includes('<p>'));
});
