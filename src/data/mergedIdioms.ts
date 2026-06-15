import type { Idiom } from '../types';
import { idiomsData } from './idioms';
import { additionalIdioms2 } from './idioms_added2';
import { additionalIdioms3 } from './idioms_added3';
import { additionalIdioms4 } from './idioms_added4';

export function buildMergedIdioms() {
  const allData = [
    ...idiomsData,
    ...additionalIdioms2,
    ...additionalIdioms3,
    ...additionalIdioms4,
  ];
  
  const seen = new Set<string>();
  const unique: typeof idiomsData = [];
  
  for (const idiom of allData) {
    if (!seen.has(idiom.word)) {
      seen.add(idiom.word);
      unique.push(idiom);
    }
  }
  
  return unique;
}
