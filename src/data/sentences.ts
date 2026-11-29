import type { SentenceEntry } from '../types.js';
import { AUTHOR_PROVENANCE } from './provenance.js';

export const SENTENCES: readonly SentenceEntry[] = Object.freeze([
  {
    id: 'sentence-student-completed',
    text: 'ተማሪው ትምህርቱን አጠናቀቀ።',
    meaning: 'The student completed his studies.',
    provenance: AUTHOR_PROVENANCE,
  },
  {
    id: 'sentence-technology-development',
    text: 'ቴክኖሎጂ ለልማት አስፈላጊ ነው።',
    meaning: 'Technology is essential for development.',
    provenance: AUTHOR_PROVENANCE,
  },
  {
    id: 'sentence-ethiopia-civilization',
    text: 'ኢትዮጵያ የጥንት ሥልጣኔ ባለቤት ናት።',
    meaning: 'Ethiopia is the owner of ancient civilization.',
    provenance: AUTHOR_PROVENANCE,
  },
]);
