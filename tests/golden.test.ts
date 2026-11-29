import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

interface GoldenEntry {
  file: string;
  args: string[];
}

const dir = join('tests', 'golden');
const manifest = JSON.parse(readFileSync(join(dir, 'manifest.json'), 'utf8')) as GoldenEntry[];

for (const entry of manifest) {
  test(`golden output: ${entry.file}`, () => {
    const result = spawnSync(process.execPath, ['dist/cli.js', ...entry.args], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    const expected = readFileSync(join(dir, entry.file), 'utf8');
    assert.equal(result.stdout, expected);
  });
}
