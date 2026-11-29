import type { ProverbEntry } from '../types.js';
import { AUTHOR_PROVENANCE } from './provenance.js';

export const PROVERBS: readonly ProverbEntry[] = Object.freeze([
  {
    id: 'proverb-dir-biyabir',
    text: 'ድር ቢያብር አንበሳ ያስር።',
    transliteration: 'Dir biyabir anbesa yasir',
    meaning: 'When spider webs unite, they can tie a lion',
    provenance: AUTHOR_PROVENANCE,
  },
  {
    id: 'proverb-kes-bekes',
    text: 'ቀስ በቀስ እንቁላል በእግሩ ይሄዳል።',
    transliteration: 'Kes bekes inkulal begiru yihedal',
    meaning: 'Slowly, slowly, an egg walks on its legs',
    provenance: AUTHOR_PROVENANCE,
  },
  {
    id: 'proverb-yafesese-wuha',
    text: 'የፈሰሰ ውሃ አይታፈስም።',
    transliteration: 'Yafesese wuha aytafesm',
    meaning: 'Spilled water cannot be gathered',
    provenance: AUTHOR_PROVENANCE,
  },
  {
    id: 'proverb-ke-af',
    text: 'ከአፍ የወጣ አፍ ያጠፋል።',
    transliteration: "Ke'af yeweta af yatefal",
    meaning: 'What comes out of the mouth destroys the mouth',
    provenance: AUTHOR_PROVENANCE,
  },
  {
    id: 'proverb-ij-le-ij',
    text: 'እጅ ለአጅ ከጣጠቡ ንጹህ ወጥ ይወጣል።',
    transliteration: "Ij le'ij ketattebu nitsuh wet yiwetalal",
    meaning: 'When hands wash each other, clean stew comes out',
    provenance: AUTHOR_PROVENANCE,
  },
  {
    id: 'proverb-sew-besew',
    text: 'ሰው በሰው ይጠነክራል።',
    transliteration: 'Sew besew yitenekkiral',
    meaning: 'A person is strengthened by people',
    provenance: AUTHOR_PROVENANCE,
  },
  {
    id: 'proverb-sira-lesew',
    text: 'ስራ ለሰው ክብር ነው።',
    transliteration: 'Sira lesew kibir new',
    meaning: 'Work is honor for a person',
    provenance: AUTHOR_PROVENANCE,
  },
]);
