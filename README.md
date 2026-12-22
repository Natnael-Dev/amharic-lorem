# amharic-lorem · አማርኛ ሎረም

Amharic placeholder text for interfaces: complete, verified sentences and traditional proverbs, from the command line or from code. No dependencies.

An Amharic lorem ipsum generator for designers and developers working in Ethiopic (Ge'ez) script. [Project page](https://natnaeltezazu.pro.et/work/amharic-lorem).

[![npm](https://img.shields.io/npm/v/amharic-lorem)](https://www.npmjs.com/package/amharic-lorem)
[![CI](https://github.com/Natnael-Dev/amharic-lorem/actions/workflows/ci.yml/badge.svg)](https://github.com/Natnael-Dev/amharic-lorem/actions/workflows/ci.yml)
![license](https://img.shields.io/npm/l/amharic-lorem)
![node](https://img.shields.io/node/v/amharic-lorem)

## Quick start

```sh
npx amharic-lorem --paragraphs 2
```

```sh
npm install amharic-lorem
```

## Command line

```sh
npx amharic-lorem                       # one paragraph
npx amharic-lorem --paragraphs 3        # three paragraphs
npx amharic-lorem --sentences 4         # four sentences on one line
npx amharic-lorem --words 6             # six words on one line
npx amharic-lorem --proverbs --sentences 3   # only proverbs
npx amharic-lorem --paragraphs 2 --html      # <p> elements
npx amharic-lorem --paragraphs 2 --json      # JSON array of strings
npx amharic-lorem --words 6 --seed 1         # repeatable output
```

| Option | Value | Meaning |
|---|---|---|
| `--paragraphs <n>` | 1 to 1000 | Number of paragraphs. Default is 1. |
| `--sentences <n>` | 1 to 1000 | Number of sentences on one line. |
| `--words <n>` | 1 to 10000 | Number of words on one line. |
| `--proverbs` | | Use only traditional proverbs. |
| `--html` | | Wrap output in `<p>` elements. |
| `--json` | | Print a JSON array of strings. |
| `--seed <n>` | 0 to 4294967295 | Same seed, same output (for the same version). |
| `-h`, `--help` | | Show help. |
| `-v`, `--version` | | Show the version. |

Use only one of `--paragraphs`, `--sentences` or `--words`. `--html` and `--json` cannot be combined.

Errors print a one-line message to stderr and exit with code 2.

## Library

```ts
import { amharicLorem, amharicLoremItems } from 'amharic-lorem';

const text = amharicLorem({ paragraphs: 2 });          // string, no trailing newline
const items = amharicLoremItems({ words: 5, seed: 1 }); // string[]
```

`amharicLorem(options?)` accepts `paragraphs`, `sentences`, `words`, `source` (`'all'` or `'proverbs'`), `html` and `seed`. Only one of `paragraphs`, `sentences` or `words` may be given.

`amharicLoremItems(options?)` accepts the same options except `html`, and returns the items as an array.

Invalid options throw a `TypeError` (wrong type, unknown option, conflicting modes) or a `RangeError` (number out of range).

## Example output

`npx amharic-lorem --words 6 --seed 1`

```
ቤተሰብ ቴክኖሎጂ ሰላም ፍትህ መንግስት ደንበኛ
```

`npx amharic-lorem --paragraphs 2 --html --seed 42`

```html
<p>እጅ ለአጅ ከጣጠቡ ንጹህ ወጥ ይወጣል። ተማሪው ትምህርቱን አጠናቀቀ። ሰው በሰው ይጠነክራል። ቀስ በቀስ እንቁላል በእግሩ ይሄዳል። ከአፍ የወጣ አፍ ያጠፋል። ስራ ለሰው ክብር ነው።</p>
<p>ቴክኖሎጂ ለልማት አስፈላጊ ነው። ስራ ለሰው ክብር ነው። የፈሰሰ ውሃ አይታፈስም። ቀስ በቀስ እንቁላል በእግሩ ይሄዳል።</p>
```

## Content

Every sentence, proverb and word comes from a verified corpus maintained by the author. Text is not randomly assembled, so the output reads as real Amharic. The corpus grows over time; each release notes what was added in the [changelog](CHANGELOG.md).

## Display notes

Use a font with Ethiopic coverage (for example Noto Sans Ethiopic) when you test layout. On Windows, run `chcp 65001` in the console before printing the output to see the text correctly.

## Requirements

Node.js 18 or later. ESM only (`import`). The package has no runtime dependencies.

## Feedback

If a word or sentence looks wrong, open an issue and include the entry text. Please quote the exact phrase.

## License

[MIT](LICENSE). Third-party notices are in [NOTICE](NOTICE).
