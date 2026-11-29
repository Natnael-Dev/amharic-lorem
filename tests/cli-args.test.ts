import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseArgs, UsageError } from '../src/cli-args.js';

function usage(argv: string[]): string {
  try {
    parseArgs(argv);
  } catch (error) {
    assert.ok(error instanceof UsageError, `expected UsageError, got ${String(error)}`);
    return error.message;
  }
  assert.fail(`expected a usage error for ${argv.join(' ')}`);
}

test('no arguments means one paragraph', () => {
  assert.deepEqual(parseArgs([]), { kind: 'run', options: {}, json: false });
});

test('parses counts, source, html, json and seed', () => {
  assert.deepEqual(parseArgs(['--words', '6', '--proverbs', '--seed', '1']), {
    kind: 'run',
    options: { words: 6, source: 'proverbs', seed: 1 },
    json: false,
  });
  assert.deepEqual(parseArgs(['--paragraphs', '2', '--html']), {
    kind: 'run',
    options: { paragraphs: 2, html: true },
    json: false,
  });
  assert.deepEqual(parseArgs(['--sentences', '3', '--json']), {
    kind: 'run',
    options: { sentences: 3 },
    json: true,
  });
});

test('help and version are recognized in short and long form', () => {
  assert.deepEqual(parseArgs(['-h']), { kind: 'help' });
  assert.deepEqual(parseArgs(['--help']), { kind: 'help' });
  assert.deepEqual(parseArgs(['-v']), { kind: 'version' });
  assert.deepEqual(parseArgs(['--version']), { kind: 'version' });
});

test('help takes precedence over other usage errors', () => {
  assert.deepEqual(parseArgs(['--bogus', '--help']), { kind: 'help' });
});

test('unknown option message', () => {
  assert.equal(usage(['--foo']), 'unknown option "--foo"');
});

test('--flag=value is an unknown option', () => {
  assert.equal(usage(['--words=3']), 'unknown option "--words=3"');
});

test('missing value message', () => {
  assert.equal(usage(['--words']), 'option "--words" needs a value');
  assert.equal(usage(['--words', '--html']), 'option "--words" needs a value');
});

test('invalid count message', () => {
  assert.equal(usage(['--words', 'abc']), '"--words" must be an integer from 1 to 10000, got "abc"');
  assert.equal(usage(['--words', '0']), '"--words" must be an integer from 1 to 10000, got "0"');
  assert.equal(usage(['--paragraphs', '1001']), '"--paragraphs" must be an integer from 1 to 1000, got "1001"');
  assert.equal(usage(['--words', '3x']), '"--words" must be an integer from 1 to 10000, got "3x"');
  assert.equal(usage(['--words', '2.5']), '"--words" must be an integer from 1 to 10000, got "2.5"');
});

test('invalid seed message', () => {
  assert.equal(usage(['--seed', '-1']), 'option "--seed" needs a value');
  assert.equal(usage(['--seed', '4294967296']), '"--seed" must be an integer from 0 to 4294967295, got "4294967296"');
});

test('two count flags conflict', () => {
  assert.equal(usage(['--paragraphs', '2', '--words', '3']), 'use only one of --paragraphs, --sentences, --words');
});

test('html and json conflict', () => {
  assert.equal(usage(['--html', '--json']), '--html and --json cannot be used together');
});

test('repeated flags are rejected', () => {
  assert.equal(usage(['--words', '2', '--words', '3']), 'option "--words" was given more than once');
  assert.equal(usage(['--html', '--html']), 'option "--html" was given more than once');
});

test('stray positional argument is rejected', () => {
  assert.equal(usage(['hello']), 'unexpected argument "hello"');
});
