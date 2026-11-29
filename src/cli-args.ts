import { COUNT_LIMITS, SEED_MAX } from './options.js';
import type { LoremOptions, Mode } from './types.js';

export class UsageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'UsageError';
  }
}

export type ParsedArgs =
  | { kind: 'help' }
  | { kind: 'version' }
  | { kind: 'run'; options: LoremOptions; json: boolean };

const MODE_FLAGS: Readonly<Record<string, Mode>> = {
  '--paragraphs': 'paragraphs',
  '--sentences': 'sentences',
  '--words': 'words',
};

const VALUE_FLAGS = new Set([...Object.keys(MODE_FLAGS), '--seed']);
const SWITCH_FLAGS = new Set(['--proverbs', '--html', '--json']);

function parseBounded(flag: string, raw: string, max: number): number {
  const valid = /^[0-9]+$/.test(raw) ? Number(raw) : Number.NaN;
  if (!Number.isSafeInteger(valid) || valid > max) {
    throw new UsageError(`"${flag}" must be an integer from 0 to ${max}, got "${raw}"`);
  }
  return valid;
}

function parseCount(flag: string, raw: string, mode: Mode): number {
  const max = COUNT_LIMITS[mode];
  const value = /^[0-9]+$/.test(raw) ? Number(raw) : Number.NaN;
  if (!Number.isSafeInteger(value) || value < 1 || value > max) {
    throw new UsageError(`"${flag}" must be an integer from 1 to ${max}, got "${raw}"`);
  }
  return value;
}

/**
 * Parses command-line arguments. Help and version win over other flags, as in the spec;
 * otherwise the first usage error found is thrown.
 */
export function parseArgs(argv: readonly string[]): ParsedArgs {
  let help = false;
  let version = false;
  let firstError: UsageError | undefined;
  const fail = (message: string): void => {
    firstError ??= new UsageError(message);
  };

  const seen = new Set<string>();
  const values = new Map<string, string>();
  const switches = new Set<string>();

  for (let i = 0; i < argv.length; i++) {
    const token = argv[i] as string;

    if (token === '-h' || token === '--help') {
      help = true;
    } else if (token === '-v' || token === '--version') {
      version = true;
    } else if (SWITCH_FLAGS.has(token)) {
      if (seen.has(token)) fail(`option "${token}" was given more than once`);
      seen.add(token);
      switches.add(token);
    } else if (VALUE_FLAGS.has(token)) {
      if (seen.has(token)) fail(`option "${token}" was given more than once`);
      seen.add(token);
      const next = argv[i + 1];
      if (next === undefined || next.startsWith('-')) {
        fail(`option "${token}" needs a value`);
      } else {
        values.set(token, next);
        i++;
      }
    } else if (token.startsWith('-')) {
      fail(`unknown option "${token}"`);
    } else {
      fail(`unexpected argument "${token}"`);
    }
  }

  if (help) return { kind: 'help' };
  if (version) return { kind: 'version' };
  if (firstError) throw firstError;

  const modeFlags = [...values.keys()].filter((flag) => flag in MODE_FLAGS);
  if (modeFlags.length > 1) {
    throw new UsageError('use only one of --paragraphs, --sentences, --words');
  }
  if (switches.has('--html') && switches.has('--json')) {
    throw new UsageError('--html and --json cannot be used together');
  }

  const options: LoremOptions = {};
  for (const flag of modeFlags) {
    const mode = MODE_FLAGS[flag] as Mode;
    options[mode] = parseCount(flag, values.get(flag) as string, mode);
  }
  const seedRaw = values.get('--seed');
  if (seedRaw !== undefined) {
    options.seed = parseBounded('--seed', seedRaw, SEED_MAX);
  }
  if (switches.has('--proverbs')) options.source = 'proverbs';
  if (switches.has('--html')) options.html = true;

  return { kind: 'run', options, json: switches.has('--json') };
}
