export type Mode = 'paragraphs' | 'sentences' | 'words';

export type Source = 'all' | 'proverbs';

export interface LoremOptions {
  /** Number of paragraphs, 1 to 1000. Default 1 when no count option is given. */
  paragraphs?: number;
  /** Number of sentences on one line, 1 to 1000. */
  sentences?: number;
  /** Number of words on one line, 1 to 10000. */
  words?: number;
  /** `all` (default) uses proverbs and sentences; `proverbs` uses only proverbs. */
  source?: Source;
  /** Wrap the output in `<p>` elements. Default false. */
  html?: boolean;
  /** Integer from 0 to 4294967295. Same seed, options and version give the same output. */
  seed?: number;
}

export type LoremItemsOptions = Omit<LoremOptions, 'html'>;

export interface Provenance {
  source: string;
  url?: string;
  license: string;
  verifiedBy: string;
  addedOn: string;
}

export interface CorpusEntry {
  id: string;
  text: string;
  provenance: Provenance;
}

export interface ProverbEntry extends CorpusEntry {
  transliteration: string;
  meaning: string;
}

export interface SentenceEntry extends CorpusEntry {
  meaning: string;
}

export type WordCategory = 'technology' | 'business' | 'education' | 'daily' | 'nature' | 'government';

export interface WordEntry extends CorpusEntry {
  category: WordCategory;
}
