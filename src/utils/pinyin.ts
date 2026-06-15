export function removeTone(pinyin: string): string {
  const toneMap: Record<string, string> = {
    'ā': 'a', 'á': 'a', 'ǎ': 'a', 'à': 'a',
    'ō': 'o', 'ó': 'o', 'ǒ': 'o', 'ò': 'o',
    'ē': 'e', 'é': 'e', 'ě': 'e', 'è': 'e',
    'ī': 'i', 'í': 'i', 'ǐ': 'i', 'ì': 'i',
    'ū': 'u', 'ú': 'u', 'ǔ': 'u', 'ù': 'u',
    'ǖ': 'v', 'ǘ': 'v', 'ǚ': 'v', 'ǜ': 'v', 'ü': 'v',
    'Ā': 'A', 'Á': 'A', 'Ǎ': 'A', 'À': 'A',
    'Ō': 'O', 'Ó': 'O', 'Ǒ': 'O', 'Ò': 'O',
    'Ē': 'E', 'É': 'E', 'Ě': 'E', 'È': 'E',
    'Ī': 'I', 'Í': 'I', 'Ǐ': 'I', 'Ì': 'I',
    'Ū': 'U', 'Ú': 'U', 'Ǔ': 'U', 'Ù': 'U',
  };
  
  let result = '';
  for (const char of pinyin) {
    result += toneMap[char] || char;
  }
  return result;
}

export function getPinyinInitial(pinyin: string): string {
  const withoutTone = removeTone(pinyin);
  return withoutTone.charAt(0).toUpperCase();
}

export function isSamePinyin(pinyin1: string, pinyin2: string): boolean {
  return removeTone(pinyin1).toLowerCase() === removeTone(pinyin2).toLowerCase();
}

export function formatPinyin(pinyinArray: string[]): string {
  return pinyinArray.join(' ');
}
