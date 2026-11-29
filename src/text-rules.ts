/** Ethiopic full stop, ends every sentence and proverb. */
export const FULL_STOP = '።';

/**
 * Allowed in corpus text and output:
 * ASCII space, Ethiopic fidel (U+1200 to U+135F), and Ethiopic punctuation
 * U+1361 to U+1364. Numerals, other punctuation, Latin letters, digits,
 * zero-width characters and symbols are not allowed.
 */
export function isAllowedCodePoint(cp: number): boolean {
  return cp === 0x20 || (cp >= 0x1200 && cp <= 0x1364);
}

/** Returns a list of problems with a corpus string. An empty list means the text is valid. */
export function textProblems(text: string): string[] {
  const problems: string[] = [];
  if (text.normalize('NFC') !== text) {
    problems.push('text is not NFC normalized');
  }
  if (text !== text.trim()) {
    problems.push('text has leading or trailing whitespace');
  }
  if (text.includes('  ')) {
    problems.push('text has a double space');
  }
  for (const ch of text) {
    const cp = ch.codePointAt(0) as number;
    if (!isAllowedCodePoint(cp)) {
      problems.push(`disallowed character U+${cp.toString(16).toUpperCase().padStart(4, '0')}`);
    }
  }
  return problems;
}

/** Splits a proverb into words, removing trailing punctuation. */
export function tokenizeProverb(text: string): string[] {
  return text
    .split(' ')
    .map((token) => token.replace(/[።፡]+$/u, ''))
    .filter((token) => token.length > 0);
}
