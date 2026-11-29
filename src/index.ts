import { generate } from './generator.js';
import { formatHtml, formatPlain } from './format.js';
import { normalizeOptions } from './options.js';
import { createRng } from './random.js';
import type { LoremItemsOptions, LoremOptions } from './types.js';

export type { LoremItemsOptions, LoremOptions } from './types.js';

/** Returns Amharic placeholder text. The string has no trailing newline. */
export function amharicLorem(options?: LoremOptions): string {
  const plan = normalizeOptions(options, { allowHtml: true });
  const items = generate(plan, createRng(plan.seed));
  return plan.html ? formatHtml(plan.mode, items) : formatPlain(plan.mode, items);
}

/** Returns the generated paragraphs, sentences or words as an array of strings. */
export function amharicLoremItems(options?: LoremItemsOptions): string[] {
  const plan = normalizeOptions(options, { allowHtml: false });
  return generate(plan, createRng(plan.seed));
}
