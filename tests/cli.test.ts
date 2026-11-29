import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const CLI = 'dist/cli.js';

function run(args: string[]): { status: number | null; stdout: string; stderr: string } {
  const result = spawnSync(process.execPath, [CLI, ...args], { encoding: 'utf8' });
  return { status: result.status, stdout: result.stdout, stderr: result.stderr };
}

test('default run prints one paragraph and exits 0', () => {
  const r = run([]);
  assert.equal(r.status, 0);
  assert.ok(r.stdout.endsWith('\n') && !r.stdout.endsWith('\n\n'));
  assert.equal(r.stdout.split('\n\n').length, 1);
  assert.equal(r.stderr, '');
});

test('paragraphs are separated by one blank line', () => {
  const r = run(['--paragraphs', '3', '--seed', '42']);
  assert.equal(r.status, 0);
  assert.equal(r.stdout.trimEnd().split('\n\n').length, 3);
});

test('words mode prints exactly the requested number of words on one line', () => {
  const r = run(['--words', '6', '--seed', '1']);
  assert.equal(r.status, 0);
  const line = r.stdout.trimEnd();
  assert.ok(!line.includes('\n'));
  assert.equal(line.split(' ').length, 6);
});

test('html output wraps every paragraph', () => {
  const r = run(['--paragraphs', '2', '--html', '--seed', '42']);
  assert.equal(r.status, 0);
  const lines = r.stdout.trimEnd().split('\n');
  assert.equal(lines.length, 2);
  assert.ok(lines.every((line) => line.startsWith('<p>') && line.endsWith('</p>')));
});

test('json output is a parseable array of strings', () => {
  const r = run(['--sentences', '4', '--json', '--seed', '3']);
  assert.equal(r.status, 0);
  const parsed: unknown = JSON.parse(r.stdout);
  assert.ok(Array.isArray(parsed) && parsed.length === 4);
  assert.ok(parsed.every((s) => typeof s === 'string'));
});

test('help lists every supported option and exits 0', () => {
  const r = run(['--help']);
  assert.equal(r.status, 0);
  for (const flag of ['--paragraphs', '--sentences', '--words', '--proverbs', '--html', '--json', '--seed', '--version']) {
    assert.ok(r.stdout.includes(flag), `help is missing ${flag}`);
  }
  assert.ok(!r.stdout.includes('--copy') && !r.stdout.includes('--mixed'));
});

test('version prints the package version and exits 0', () => {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as { version: string };
  const r = run(['--version']);
  assert.equal(r.status, 0);
  assert.equal(r.stdout, `${pkg.version}\n`);
});

test('usage errors exit 2 with an exact message and empty stdout', () => {
  const cases: [string[], string][] = [
    [['--foo'], 'amharic-lorem: unknown option "--foo". Run amharic-lorem --help for usage.\n'],
    [['--words'], 'amharic-lorem: option "--words" needs a value. Run amharic-lorem --help for usage.\n'],
    [
      ['--words', 'abc'],
      'amharic-lorem: "--words" must be an integer from 1 to 10000, got "abc". Run amharic-lorem --help for usage.\n',
    ],
    [
      ['--paragraphs', '2', '--words', '3'],
      'amharic-lorem: use only one of --paragraphs, --sentences, --words. Run amharic-lorem --help for usage.\n',
    ],
    [
      ['--html', '--json'],
      'amharic-lorem: --html and --json cannot be used together. Run amharic-lorem --help for usage.\n',
    ],
  ];
  for (const [args, expected] of cases) {
    const r = run(args);
    assert.equal(r.status, 2, `exit code for ${args.join(' ')}`);
    assert.equal(r.stdout, '');
    assert.equal(r.stderr, expected);
  }
});

test('same seed gives the same output across two runs', () => {
  assert.equal(run(['--paragraphs', '2', '--seed', '7']).stdout, run(['--paragraphs', '2', '--seed', '7']).stdout);
});
