import type { Idiom, Difficulty } from '../types';
import { getAvailableIdioms } from './dictionary';

export function selectComputerIdiom(
  lastChar: string,
  lastPinyin: string,
  matchMode: 'sameChar' | 'samePinyin',
  usedWords: Set<string>,
  difficulty: Difficulty
): Idiom | null {
  const available = getAvailableIdioms(lastChar, lastPinyin, matchMode, usedWords);
  
  if (available.length === 0) {
    return null;
  }

  switch (difficulty) {
    case 'easy':
      return easyStrategy(available);
    case 'medium':
      return mediumStrategy(available);
    case 'hard':
      return hardStrategy(available);
    default:
      return mediumStrategy(available);
  }
}

function easyStrategy(available: Idiom[]): Idiom | null {
  if (Math.random() < 0.3) {
    return null;
  }

  const easyIdioms = available.filter(i => i.difficulty <= 1);
  
  if (easyIdioms.length > 0) {
    const randomIndex = Math.floor(Math.random() * easyIdioms.length);
    return easyIdioms[randomIndex];
  }
  
  const randomIndex = Math.floor(Math.random() * available.length);
  return available[randomIndex];
}

function mediumStrategy(available: Idiom[]): Idiom | null {
  if (Math.random() < 0.05) {
    return null;
  }

  const weights = available.map(idiom => {
    if (idiom.difficulty === 1) return 3;
    if (idiom.difficulty === 2) return 5;
    return 2;
  });

  return weightedRandomSelect(available, weights);
}

function hardStrategy(available: Idiom[]): Idiom | null {
  if (available.length <= 1) {
    return available[0] || null;
  }

  const sortedByDifficulty = [...available].sort((a, b) => b.difficulty - a.difficulty);
  
  const candidates = sortedByDifficulty.slice(0, Math.min(5, sortedByDifficulty.length));
  
  let bestIdiom = candidates[0];
  let bestScore = -Infinity;

  for (const idiom of candidates) {
    const score = evaluateIdiom(idiom, available);
    if (score > bestScore) {
      bestScore = score;
      bestIdiom = idiom;
    }
  }

  return bestIdiom;
}

function evaluateIdiom(idiom: Idiom, allAvailable: Idiom[]): number {
  let score = idiom.difficulty * 10;
  
  const lastChar = idiom.lastChar;
  const continuations = allAvailable.filter(i => i.firstChar === lastChar);
  score += continuations.length * 2;
  
  return score;
}

function weightedRandomSelect<T>(items: T[], weights: number[]): T | null {
  if (items.length === 0) return null;
  
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  let random = Math.random() * totalWeight;
  
  for (let i = 0; i < items.length; i++) {
    random -= weights[i];
    if (random <= 0) {
      return items[i];
    }
  }
  
  return items[items.length - 1];
}

export function getThinkingTime(difficulty: Difficulty): number {
  const baseTime = 1000;
  const maxExtraTime = 2000;
  
  const factor = difficulty === 'easy' ? 0.5 : difficulty === 'medium' ? 0.8 : 1;
  
  return baseTime + Math.random() * maxExtraTime * factor;
}

export function getHintIdiom(
  lastChar: string,
  lastPinyin: string,
  matchMode: 'sameChar' | 'samePinyin',
  usedWords: Set<string>
): Idiom | null {
  const available = getAvailableIdioms(lastChar, lastPinyin, matchMode, usedWords);
  
  if (available.length === 0) {
    return null;
  }

  const easyIdioms = available.filter(i => i.difficulty <= 2);
  
  if (easyIdioms.length > 0) {
    const randomIndex = Math.floor(Math.random() * easyIdioms.length);
    return easyIdioms[randomIndex];
  }
  
  const randomIndex = Math.floor(Math.random() * available.length);
  return available[randomIndex];
}
