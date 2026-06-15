import { create } from 'zustand';
import type { GameStatus, Difficulty, MatchMode, HistoryItem, Idiom } from '../types';
import {
  startGame,
  playerTurn,
  computerTurn,
  playerTimeout,
  playerSurrender,
  useHint,
  DEFAULT_CONFIG,
  type GameConfig,
  type GameState as EngineState,
} from '../utils/gameEngine';

interface GameStore extends EngineState {
  config: GameConfig;
  setDifficulty: (difficulty: Difficulty) => void;
  setMatchMode: (matchMode: MatchMode) => void;
  startNewGame: () => void;
  submitPlayerInput: (input: string) => void;
  handleTimeout: () => void;
  handleSurrender: () => void;
  requestHint: () => Idiom | null;
  setTimeLeft: (time: number) => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
  status: 'idle',
  history: [],
  usedWords: new Set(),
  currentLastChar: '',
  currentLastPinyin: '',
  timeLeft: DEFAULT_CONFIG.timeLimit,
  hintsRemaining: DEFAULT_CONFIG.maxHints,
  message: '点击开始游戏',
  currentIdiom: null,
  config: DEFAULT_CONFIG,

  setDifficulty: (difficulty) => {
    set((state) => ({
      config: { ...state.config, difficulty },
    }));
  },

  setMatchMode: (matchMode) => {
    set((state) => ({
      config: { ...state.config, matchMode },
    }));
  },

  startNewGame: () => {
    const { config } = get();
    const newState = startGame(config);
    set(newState);
  },

  submitPlayerInput: (input) => {
    const state = get();
    if (state.status !== 'playerTurn') return;

    const newState = playerTurn(input, state, state.config);
    set(newState);

    if (newState.status === 'computerTurn') {
      setTimeout(async () => {
        const currentState = get();
        if (currentState.status !== 'computerTurn') return;

        const result = await computerTurn(currentState, currentState.config);
        set(result);
      }, 100);
    }
  },

  handleTimeout: () => {
    const state = get();
    if (state.status !== 'playerTurn') return;
    set(playerTimeout(state));
  },

  handleSurrender: () => {
    const state = get();
    if (state.status !== 'playerTurn' && state.status !== 'computerTurn') return;
    set(playerSurrender(state));
  },

  requestHint: () => {
    const state = get();
    if (state.status !== 'playerTurn') return null;

    const { state: newState, hint } = useHint(state, state.config);
    set(newState);
    return hint;
  },

  setTimeLeft: (time) => {
    set({ timeLeft: time });
  },
}));
