import { execSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// Packs the package, installs the tarball into an empty project and runs the bin and the API.
const work = mkdtempSync(join(tmpdir(), 'amharic-lorem-smoke-'));
let failed = false;

function check(label, ok, detail = '') {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}${detail ? `: ${detail}` : ''}`);
  if (!ok) failed = true;
}

try {
  const packed = JSON.parse(
    execSync(`npm pack --json --pack-destination "${work}"`, { encoding: 'utf8', shell: true }),
  );
  // npm 11 prints an array of packs; npm 12 prints an object keyed by package name.
  const [{ filename }] = Array.isArray(packed) ? packed : Object.values(packed);
  writeFileSync(join(work, 'package.json'), JSON.stringify({ name: 'smoke', private: true, type: 'module' }));
  execSync(`npm install --no-audit --no-fund "${join(work, filename)}"`, { cwd: work, shell: true, stdio: 'ignore' });

  const cli = join(work, 'node_modules', 'amharic-lorem', 'dist', 'cli.js');
  const run = spawnSync(process.execPath, [cli, '--paragraphs', '2', '--seed', '42'], { encoding: 'utf8' });
  check('cli runs from installed package', run.status === 0 && run.stdout.trim().length > 0, `exit ${run.status}`);

  const version = execSync('npx --no-install amharic-lorem --version', { cwd: work, encoding: 'utf8', shell: true });
  const expected = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
  check('bin link resolves', version.trim() === expected, version.trim());

  writeFileSync(
    join(work, 'api-check.mjs'),
    "import { amharicLorem } from 'amharic-lorem';\nprocess.stdout.write(amharicLorem({ paragraphs: 1, seed: 42 }));\n",
  );
  const api = spawnSync(process.execPath, [join(work, 'api-check.mjs')], { cwd: work, encoding: 'utf8' });
  check('api import works', api.status === 0 && api.stdout.length > 0, `exit ${api.status}`);
} catch (error) {
  check('smoke run', false, error instanceof Error ? error.message : String(error));
} finally {
  rmSync(work, { recursive: true, force: true });
}

if (failed) process.exit(1);
console.log('smoke ok');
