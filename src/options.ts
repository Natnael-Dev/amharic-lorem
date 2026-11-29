import type { Mode, Source } from './types.js';

export interface Plan {
  mode: Mode;
  count: number;
  source: Source;
  html: boolean;
  seed: number | undefined;
}

export const COUNT_LIMITS: Readonly<Record<Mode, number>> = Object.freeze({
  paragraphs: 1000,
  sentences: 1000,
  words: 10000,
});

export const SEED_MAX = 4294967295;

const MODES: readonly Mode[] = ['paragraphs', 'sentences', 'words'];
const ITEM_KEYS: readonly string[] = [...MODES, 'source', 'seed'];

function readCount(mode: Mode, value: unknown): number {
  if (typeof value !== 'number') {
    throw new TypeError(`${mode} must be a number`);
  }
  const max = COUNT_LIMITS[mode];
  if (!Number.isSafeInteger(value) || value < 1 || value > max) {
    throw new RangeError(`${mode} must be an integer from 1 to ${max}`);
  }
  return value;
}

function readSeed(value: unknown): number | undefined {
  if (value === undefined) {
    return undefined;
  }
  if (typeof value !== 'number') {
    throw new TypeError('seed must be a number');
  }
  if (!Number.isInteger(value) || value < 0 || value > SEED_MAX) {
    throw new RangeError(`seed must be an integer from 0 to ${SEED_MAX}`);
  }
  return value;
}

/**
 * Validates public options and fills in defaults.
 * Throws TypeError for wrong types, unknown keys and conflicting modes;
 * RangeError for out-of-range numbers.
 */
export function normalizeOptions(input: unknown, { allowHtml }: { allowHtml: boolean }): Plan {
  const options: unknown = input === undefined ? {} : input;
  if (typeof options !== 'object' || options === null || Array.isArray(options)) {
    throw new TypeError('options must be an object');
  }
  const record = options as Record<string, unknown>;

  const allowed = allowHtml ? [...ITEM_KEYS, 'html'] : ITEM_KEYS;
  for (const key of Object.keys(record)) {
    if (!allowed.includes(key)) {
      throw new TypeError(`unknown option "${key}"`);
    }
  }

  const given = MODES.filter((mode) => record[mode] !== undefined);
  if (given.length > 1) {
    throw new TypeError('use only one of paragraphs, sentences, words');
  }
  const mode: Mode = given[0] ?? 'paragraphs';
  const count = record[mode] === undefined ? 1 : readCount(mode, record[mode]);

  const source = record.source ?? 'all';
  if (source !== 'all' && source !== 'proverbs') {
    throw new TypeError('source must be "all" or "proverbs"');
  }

  const html = record.html ?? false;
  if (typeof html !== 'boolean') {
    throw new TypeError('html must be a boolean');
  }

  return { mode, count, source, html, seed: readSeed(record.seed) };
}
