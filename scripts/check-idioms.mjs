import { buildMergedIdioms } from '../src/data/mergedIdioms.js';
import { buildDictionaryIndex } from '../src/utils/dictionary.js';

console.log('Building dictionary...\n');

const idioms = buildMergedIdioms();
console.log('Total unique idioms:', idioms.length);

const byDifficulty = {
  1: idioms.filter(i => i.difficulty === 1).length,
  2: idioms.filter(i => i.difficulty === 2).length,
  3: idioms.filter(i => i.difficulty === 3).length,
};

console.log('\nBy difficulty:');
console.log('  Easy (1):', byDifficulty[1]);
console.log('  Medium (2):', byDifficulty[2]);
console.log('  Hard (3):', byDifficulty[3]);

const dict = buildDictionaryIndex();
console.log('\nDictionary built successfully!');
console.log('By first char index size:', dict.byFirstChar.size);
console.log('By last char index size:', dict.byLastChar.size);
console.log('By first pinyin index size:', dict.byFirstPinyin.size);
console.log('By last pinyin index size:', dict.byLastPinyin.size);
console.log('By word index size:', dict.byWord.size);

const firstChars = new Map();
for (const i of idioms) {
  const char = i.word[0];
  firstChars.set(char, (firstChars.get(char) || 0) + 1);
}
const sortedChars = Array.from(firstChars.entries()).sort((a, b) => b[1] - a[1]).slice(0, 15);
console.log('\nTop 15 first characters:');
for (const [char, count] of sortedChars) {
  console.log(`  ${char}: ${count}`);
}
