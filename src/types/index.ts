export interface Idiom {
  id: string;
  word: string;
  pinyin: string[];
  firstChar: string;
  lastChar: string;
  firstPinyin: string;
  lastPinyin: string;
  meaning: string;
  source?: string;
  example?: string;
  difficulty: number;
}

export type GameStatus = 'idle' | 'playing' | 'playerTurn' | 'computerTurn' | 'playerWin' | 'computerWin';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type MatchMode = 'sameChar' | 'samePinyin';

export interface HistoryItem {
  word: string;
  player: 'player' | 'computer';
  idiom?: Idiom;
}

export interface GameState {
  status: GameStatus;
  difficulty: Difficulty;
  matchMode: MatchMode;
  history: HistoryItem[];
  usedWords: Set<string>;
  currentLastChar: string;
  currentLastPinyin: string;
  timeLeft: number;
  hintsRemaining: number;
  message: string;
}

export interface DictionaryIndex {
  allIdioms: Idiom[];
  byFirstChar: Map<string, Idiom[]>;
  byLastChar: Map<string, Idiom[]>;
  byFirstPinyin: Map<string, Idiom[]>;
  byLastPinyin: Map<string, Idiom[]>;
  byWord: Map<string, Idiom>;
}
