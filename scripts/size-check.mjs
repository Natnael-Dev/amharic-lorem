import { execSync } from 'node:child_process';

const LIMIT = Number(process.env.AMHARIC_LOREM_SIZE_LIMIT ?? 50 * 1024);
const ALLOWED = [/^dist\//, /^README\.md$/, /^LICENSE$/, /^NOTICE$/, /^CHANGELOG\.md$/, /^package\.json$/];

const raw = execSync('npm pack --dry-run --json', { encoding: 'utf8', shell: true });
// npm 11 prints an array of packs; npm 12 prints an object keyed by package name.
const parsed = JSON.parse(raw);
const [pack] = Array.isArray(parsed) ? parsed : Object.values(parsed);

const problems = [];
if (pack.size > LIMIT) {
  problems.push(`packed size ${pack.size} bytes exceeds the limit of ${LIMIT} bytes`);
}
for (const file of pack.files) {
  if (!ALLOWED.some((pattern) => pattern.test(file.path))) {
    problems.push(`unexpected file in the package: ${file.path}`);
  }
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`package ok: ${pack.files.length} files, ${pack.size} bytes packed (limit ${LIMIT})`);
