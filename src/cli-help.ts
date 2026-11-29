export const HELP_TEXT = `amharic-lorem · አማርኛ ሎረም

Amharic placeholder text from verified sentences and proverbs.

Usage:
  amharic-lorem [options]

Options:
  --paragraphs <n>   n paragraphs, 1 to 1000 (default: 1)
  --sentences <n>    n sentences on one line, 1 to 1000
  --words <n>        n words on one line, 1 to 10000
                     (use only one of --paragraphs, --sentences, --words)
  --proverbs         use only traditional proverbs
  --html             wrap output in <p> elements
  --json             print a JSON array of strings
  --seed <n>         repeat the same output, 0 to 4294967295
  -h, --help         show this help
  -v, --version      show the version

Examples:
  npx amharic-lorem
  npx amharic-lorem --paragraphs 3 --seed 42
  npx amharic-lorem --words 6 --proverbs
  npx amharic-lorem --paragraphs 2 --html
`;
