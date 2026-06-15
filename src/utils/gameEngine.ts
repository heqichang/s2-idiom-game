import type { GameStatus, Difficulty, MatchMode, HistoryItem, Idiom } from '../types';
import { isValidIdiom, getIdiomByWord, getRandomIdiom } from './dictionary';
import { isSamePinyin } from './pinyin';
import { selectComputerIdiom, getThinkingTime, getHintIdiom } from './aiStrategy';

export interface GameConfig {
  difficulty: Difficulty;
  matchMode: MatchMode;
  timeLimit: number;
  maxHints: number;
}

export interface GameState {
  status: GameStatus;
  history: HistoryItem[];
  usedWords: Set<string>;
  currentLastChar: string;
  currentLastPinyin: string;
  timeLeft: number;
  hintsRemaining: number;
  message: string;
  currentIdiom: Idiom | null;
}

export const DEFAULT_CONFIG: GameConfig = {
  difficulty: 'medium',
  matchMode: 'sameChar',
  timeLimit: 10,
  maxHints: 3,
};

export function createInitialState(config: GameConfig = DEFAULT_CONFIG): GameState {
  return {
    status: 'idle',
    history: [],
    usedWords: new Set(),
    currentLastChar: '',
    currentLastPinyin: '',
    timeLeft: config.timeLimit,
    hintsRemaining: config.maxHints,
    message: '点击开始游戏',
    currentIdiom: null,
  };
}

export function startGame(config: GameConfig = DEFAULT_CONFIG): GameState {
  const firstIdiom = getRandomIdiom(1);
  
  return {
    status: 'playerTurn',
    history: [{
      word: firstIdiom.word,
      player: 'computer',
      idiom: firstIdiom,
    }],
    usedWords: new Set([firstIdiom.word]),
    currentLastChar: firstIdiom.lastChar,
    currentLastPinyin: firstIdiom.lastPinyin,
    timeLeft: config.timeLimit,
    hintsRemaining: config.maxHints,
    message: '轮到你了，请输入成语',
    currentIdiom: firstIdiom,
  };
}

export interface ValidationResult {
  valid: boolean;
  message: string;
  idiom?: Idiom;
}

export function validatePlayerInput(
  input: string,
  state: GameState,
  config: GameConfig
): ValidationResult {
  const trimmedInput = input.trim();
  
  if (trimmedInput.length === 0) {
    return { valid: false, message: '请输入成语' };
  }
  
  if (trimmedInput.length !== 4) {
    return { valid: false, message: '请输入四字成语' };
  }
  
  const chinesePattern = /^[\u4e00-\u9fa5]+$/;
  if (!chinesePattern.test(trimmedInput)) {
    return { valid: false, message: '请输入汉字成语' };
  }
  
  if (!isValidIdiom(trimmedInput)) {
    return { valid: false, message: '该成语不在词典中' };
  }
  
  const idiom = getIdiomByWord(trimmedInput);
  if (!idiom) {
    return { valid: false, message: '该成语不在词典中' };
  }
  
  if (state.usedWords.has(trimmedInput)) {
    return { valid: false, message: '这个成语已经用过了' };
  }
  
  if (config.matchMode === 'sameChar') {
    if (idiom.firstChar !== state.currentLastChar) {
      return {
        valid: false,
        message: `成语首字必须是"${state.currentLastChar}"`,
      };
    }
  } else {
    if (!isSamePinyin(idiom.firstPinyin, state.currentLastPinyin)) {
      return {
        valid: false,
        message: `成语首字拼音必须是"${state.currentLastPinyin}"`,
      };
    }
  }
  
  return { valid: true, message: '接龙成功', idiom };
}

export function playerTurn(
  input: string,
  state: GameState,
  config: GameConfig
): GameState {
  const validation = validatePlayerInput(input, state, config);
  
  if (!validation.valid) {
    return {
      ...state,
      message: validation.message,
    };
  }
  
  const idiom = validation.idiom!;
  
  const newHistory = [...state.history, {
    word: idiom.word,
    player: 'player' as const,
    idiom,
  }];
  
  const newUsedWords = new Set(state.usedWords);
  newUsedWords.add(idiom.word);
  
  return {
    ...state,
    status: 'computerTurn',
    history: newHistory,
    usedWords: newUsedWords,
    currentLastChar: idiom.lastChar,
    currentLastPinyin: idiom.lastPinyin,
    timeLeft: config.timeLimit,
    message: '电脑思考中...',
    currentIdiom: idiom,
  };
}

export async function computerTurn(
  state: GameState,
  config: GameConfig
): Promise<GameState> {
  const thinkingTime = getThinkingTime(config.difficulty);
  
  await new Promise(resolve => setTimeout(resolve, thinkingTime));
  
  const computerIdiom = selectComputerIdiom(
    state.currentLastChar,
    state.currentLastPinyin,
    config.matchMode,
    state.usedWords,
    config.difficulty
  );
  
  if (!computerIdiom) {
    return {
      ...state,
      status: 'playerWin',
      message: '电脑接不上了，你赢了！',
    };
  }
  
  const newHistory = [...state.history, {
    word: computerIdiom.word,
    player: 'computer' as const,
    idiom: computerIdiom,
  }];
  
  const newUsedWords = new Set(state.usedWords);
  newUsedWords.add(computerIdiom.word);
  
  return {
    ...state,
    status: 'playerTurn',
    history: newHistory,
    usedWords: newUsedWords,
    currentLastChar: computerIdiom.lastChar,
    currentLastPinyin: computerIdiom.lastPinyin,
    timeLeft: config.timeLimit,
    message: '轮到你了',
    currentIdiom: computerIdiom,
  };
}

export function playerTimeout(state: GameState): GameState {
  return {
    ...state,
    status: 'computerWin',
    message: '时间到！你输了',
  };
}

export function playerSurrender(state: GameState): GameState {
  return {
    ...state,
    status: 'computerWin',
    message: '你认输了',
  };
}

export function useHint(
  state: GameState,
  config: GameConfig
): { state: GameState; hint: Idiom | null } {
  if (state.hintsRemaining <= 0) {
    return {
      state: {
        ...state,
        message: '提示次数已用完',
      },
      hint: null,
    };
  }
  
  const hint = getHintIdiom(
    state.currentLastChar,
    state.currentLastPinyin,
    config.matchMode,
    state.usedWords
  );
  
  if (!hint) {
    return {
      state: {
        ...state,
        message: '没有可用的提示',
      },
      hint: null,
    };
  }
  
  return {
    state: {
      ...state,
      hintsRemaining: state.hintsRemaining - 1,
      message: `提示：${hint.word}`,
    },
    hint,
  };
}
