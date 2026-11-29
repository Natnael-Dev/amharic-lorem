#!/usr/bin/env node
import { parseArgs, UsageError } from './cli-args.js';
import { HELP_TEXT } from './cli-help.js';
import { formatJson } from './format.js';
import { amharicLorem, amharicLoremItems } from './index.js';
import { VERSION } from './version.js';

function usageFailure(message: string): void {
  process.stderr.write(`amharic-lorem: ${message}. Run amharic-lorem --help for usage.\n`);
  process.exitCode = 2;
}

function main(argv: readonly string[]): void {
  let parsed;
  try {
    parsed = parseArgs(argv);
  } catch (error) {
    if (error instanceof UsageError) {
      usageFailure(error.message);
      return;
    }
    throw error;
  }

  if (parsed.kind === 'help') {
    process.stdout.write(HELP_TEXT);
    return;
  }
  if (parsed.kind === 'version') {
    process.stdout.write(`${VERSION}\n`);
    return;
  }

  const output = parsed.json
    ? formatJson(amharicLoremItems(parsed.options))
    : amharicLorem(parsed.options);
  process.stdout.write(`${output}\n`);
}

// Exit quietly when the reader closes the pipe early, e.g. `amharic-lorem | head`.
process.stdout.on('error', (error: NodeJS.ErrnoException) => {
  if (error.code === 'EPIPE') process.exit(0);
  throw error;
});

try {
  main(process.argv.slice(2));
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`amharic-lorem: internal error: ${message}\n`);
  if (process.env.AMHARIC_LOREM_DEBUG === '1' && error instanceof Error && error.stack) {
    process.stderr.write(`${error.stack}\n`);
  }
  process.exitCode = 1;
}
