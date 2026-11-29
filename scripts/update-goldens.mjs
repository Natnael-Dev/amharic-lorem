import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

// Rewrites tests/golden/*. Run only when the corpus or the generator output is changed on purpose.
const dir = join('tests', 'golden');
const manifest = JSON.parse(readFileSync(join(dir, 'manifest.json'), 'utf8'));

for (const entry of manifest) {
  const result = spawnSync(process.execPath, ['dist/cli.js', ...entry.args], { encoding: 'utf8' });
  if (result.status !== 0) {
    console.error(`failed: ${entry.args.join(' ')}\n${result.stderr}`);
    process.exit(1);
  }
  writeFileSync(join(dir, entry.file), result.stdout);
  console.log(`wrote ${entry.file}`);
}
