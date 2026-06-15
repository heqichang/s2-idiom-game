import type { Idiom, DictionaryIndex } from '../types';
import { buildMergedIdioms } from '../data/mergedIdioms';
import { isSamePinyin } from './pinyin';

let dictionaryIndex: DictionaryIndex | null = null;

export function buildDictionaryIndex(idiomsList?: Idiom[]): DictionaryIndex {
  const idiomsData = buildMergedIdioms();
  const idioms = idiomsList || idiomsData.map((item, index) => ({
    id: `idiom_${index}`,
    ...item,
    firstChar: item.word.charAt(0),
    lastChar: item.word.charAt(item.word.length - 1),
    firstPinyin: item.pinyin[0],
    lastPinyin: item.pinyin[item.pinyin.length - 1],
  } as Idiom));

  const byFirstChar = new Map<string, Idiom[]>();
  const byLastChar = new Map<string, Idiom[]>();
  const byFirstPinyin = new Map<string, Idiom[]>();
  const byLastPinyin = new Map<string, Idiom[]>();
  const byWord = new Map<string, Idiom>();

  for (const idiom of idioms) {
    byWord.set(idiom.word, idiom);

    if (!byFirstChar.has(idiom.firstChar)) {
      byFirstChar.set(idiom.firstChar, []);
    }
    byFirstChar.get(idiom.firstChar)!.push(idiom);

    if (!byLastChar.has(idiom.lastChar)) {
      byLastChar.set(idiom.lastChar, []);
    }
    byLastChar.get(idiom.lastChar)!.push(idiom);

    const firstPinyinKey = idiom.firstPinyin.toLowerCase();
    if (!byFirstPinyin.has(firstPinyinKey)) {
      byFirstPinyin.set(firstPinyinKey, []);
    }
    byFirstPinyin.get(firstPinyinKey)!.push(idiom);

    const lastPinyinKey = idiom.lastPinyin.toLowerCase();
    if (!byLastPinyin.has(lastPinyinKey)) {
      byLastPinyin.set(lastPinyinKey, []);
    }
    byLastPinyin.get(lastPinyinKey)!.push(idiom);
  }

  dictionaryIndex = {
    allIdioms: idioms,
    byFirstChar,
    byLastChar,
    byFirstPinyin,
    byLastPinyin,
    byWord,
  };

  return dictionaryIndex;
}

export function getDictionary(): DictionaryIndex {
  if (!dictionaryIndex) {
    buildDictionaryIndex();
  }
  return dictionaryIndex!;
}

export function getIdiomByWord(word: string): Idiom | undefined {
  const dict = getDictionary();
  return dict.byWord.get(word);
}

export function isValidIdiom(word: string): boolean {
  const dict = getDictionary();
  return dict.byWord.has(word);
}

export function getIdiomsByFirstChar(char: string): Idiom[] {
  const dict = getDictionary();
  return dict.byFirstChar.get(char) || [];
}

export function getIdiomsByLastChar(char: string): Idiom[] {
  const dict = getDictionary();
  return dict.byLastChar.get(char) || [];
}

export function getIdiomsByFirstPinyin(pinyin: string): Idiom[] {
  const dict = getDictionary();
  const key = pinyin.toLowerCase();
  
  let result: Idiom[] = [];
  for (const [pyKey, idioms] of dict.byFirstPinyin) {
    if (isSamePinyin(pyKey, key)) {
      result = result.concat(idioms);
    }
  }
  return result;
}

export function getIdiomsByLastPinyin(pinyin: string): Idiom[] {
  const dict = getDictionary();
  const key = pinyin.toLowerCase();
  
  let result: Idiom[] = [];
  for (const [pyKey, idioms] of dict.byLastPinyin) {
    if (isSamePinyin(pyKey, key)) {
      result = result.concat(idioms);
    }
  }
  return result;
}

export function searchIdioms(keyword: string): Idiom[] {
  const dict = getDictionary();
  
  if (!keyword) {
    return dict.allIdioms;
  }

  const lowerKeyword = keyword.toLowerCase();
  
  return dict.allIdioms.filter(idiom => 
    idiom.word.includes(keyword) ||
    idiom.meaning.includes(keyword) ||
    idiom.pinyin.join('').toLowerCase().includes(lowerKeyword)
  );
}

export function getAvailableIdioms(
  lastChar: string,
  lastPinyin: string,
  matchMode: 'sameChar' | 'samePinyin',
  usedWords: Set<string>
): Idiom[] {
  let candidates: Idiom[];
  
  if (matchMode === 'sameChar') {
    candidates = getIdiomsByFirstChar(lastChar);
  } else {
    candidates = getIdiomsByFirstPinyin(lastPinyin);
  }
  
  return candidates.filter(idiom => !usedWords.has(idiom.word));
}

export function addCustomIdiom(idiom: Omit<Idiom, 'id' | 'firstChar' | 'lastChar' | 'firstPinyin' | 'lastPinyin'>): boolean {
  const dict = getDictionary();
  
  if (dict.byWord.has(idiom.word)) {
    return false;
  }

  const newIdiom: Idiom = {
    id: `custom_${Date.now()}`,
    ...idiom,
    firstChar: idiom.word.charAt(0),
    lastChar: idiom.word.charAt(idiom.word.length - 1),
    firstPinyin: idiom.pinyin[0],
    lastPinyin: idiom.pinyin[idiom.pinyin.length - 1],
  };

  dict.allIdioms.push(newIdiom);
  dict.byWord.set(newIdiom.word, newIdiom);

  if (!dict.byFirstChar.has(newIdiom.firstChar)) {
    dict.byFirstChar.set(newIdiom.firstChar, []);
  }
  dict.byFirstChar.get(newIdiom.firstChar)!.push(newIdiom);

  if (!dict.byLastChar.has(newIdiom.lastChar)) {
    dict.byLastChar.set(newIdiom.lastChar, []);
  }
  dict.byLastChar.get(newIdiom.lastChar)!.push(newIdiom);

  const firstPinyinKey = newIdiom.firstPinyin.toLowerCase();
  if (!dict.byFirstPinyin.has(firstPinyinKey)) {
    dict.byFirstPinyin.set(firstPinyinKey, []);
  }
  dict.byFirstPinyin.get(firstPinyinKey)!.push(newIdiom);

  const lastPinyinKey = newIdiom.lastPinyin.toLowerCase();
  if (!dict.byLastPinyin.has(lastPinyinKey)) {
    dict.byLastPinyin.set(lastPinyinKey, []);
  }
  dict.byLastPinyin.get(lastPinyinKey)!.push(newIdiom);

  return true;
}

export function getRandomIdiom(difficulty?: number): Idiom {
  const dict = getDictionary();
  let idioms = dict.allIdioms;
  
  if (difficulty !== undefined) {
    idioms = idioms.filter(i => i.difficulty === difficulty);
  }
  
  const randomIndex = Math.floor(Math.random() * idioms.length);
  return idioms[randomIndex];
}
