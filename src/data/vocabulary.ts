import type { WordCategory, WordEntry } from '../types.js';
import { AUTHOR_PROVENANCE } from './provenance.js';

const WORDS_BY_CATEGORY: Readonly<Record<WordCategory, readonly string[]>> = {
  technology: ['ቴክኖሎጂ', 'ኮምፒውተር', 'ሶፍትዌር', 'ኢንተርኔት', 'መረጃ', 'ስርዓት', 'ፕሮግራም'],
  business: ['ንግድ', 'ገበያ', 'ክፍያ', 'ደንበኛ', 'አገልግሎት', 'ምርት', 'ኢንቨስትመንት'],
  education: ['ትምህርት', 'ተማሪ', 'መምህር', 'ዩኒቨርሲቲ', 'ምርምር', 'ዕውቀት'],
  daily: ['ሰላም', 'ቤት', 'ሰው', 'ውሃ', 'ምግብ', 'ቤተሰብ', 'ጤና', 'ስራ'],
  nature: ['ተፈጥሮ', 'ተራራ', 'ወንዝ', 'ዛፍ', 'አበባ', 'ፀሐይ', 'ዝናብ'],
  government: ['መንግስት', 'ሕግ', 'ፍትህ', 'ዜጋ', 'ምርጫ', 'ልማት'],
};

export const VOCABULARY: readonly WordEntry[] = Object.freeze(
  (Object.keys(WORDS_BY_CATEGORY) as WordCategory[]).flatMap((category) =>
    WORDS_BY_CATEGORY[category].map((text, index) =>
      Object.freeze({
        id: `word-${category}-${String(index + 1).padStart(2, '0')}`,
        text,
        category,
        provenance: AUTHOR_PROVENANCE,
      }),
    ),
  ),
);
