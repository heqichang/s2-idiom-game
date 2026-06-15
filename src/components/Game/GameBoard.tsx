import { HistoryList } from './HistoryList';
import { InputArea } from './InputArea';
import { GameSettings } from './GameSettings';
import { useGameStore } from '../../store/useGameStore';
import { useCountdown } from '../../hooks/useCountdown';
import { BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export function GameBoard() {
  const { history, status, config, currentLastChar } = useGameStore();
  useCountdown();

  const difficultyText = config.difficulty === 'easy' ? '简单' : config.difficulty === 'medium' ? '中等' : '困难';
  const matchModeText = config.matchMode === 'sameChar' ? '同字' : '同音';

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <div className="max-w-4xl mx-auto px-4 py-6">
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-800 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white text-2xl font-bold">龙</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-stone-800">成语接龙</h1>
              <p className="text-sm text-stone-500">脑力激荡 · 寓教于乐</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2">
              <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm font-medium">
                {difficultyText}
              </span>
              <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                {matchModeText}
              </span>
            </div>
            <Link
              to="/dictionary"
              className="p-2 text-stone-600 hover:text-stone-800 hover:bg-stone-100 rounded-lg transition-colors"
              title="成语词典"
            >
              <BookOpen className="w-5 h-5" />
            </Link>
            <GameSettings />
          </div>
        </header>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-stone-200">
          <div className="p-4 bg-gradient-to-r from-red-600 to-red-700 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                <span className="font-medium">
                  {status === 'idle' && '准备开始'}
                  {status === 'playerTurn' && '你的回合'}
                  {status === 'computerTurn' && '电脑回合'}
                  {status === 'playerWin' && '游戏结束'}
                  {status === 'computerWin' && '游戏结束'}
                </span>
              </div>
              {status !== 'idle' && (
                <div className="text-sm opacity-90">
                  已接龙 {history.length} 个成语
                </div>
              )}
            </div>
            {status === 'playerTurn' && (
              <div className="mt-2 text-sm opacity-90">
                请输入以 
                <span className="mx-1 px-2 py-0.5 bg-white/20 rounded font-bold">
                  {currentLastChar}
                </span> 
                开头的成语
              </div>
            )}
          </div>

          <div className="h-[400px] flex flex-col bg-stone-50">
            <HistoryList history={history} />
          </div>

          <InputArea />
        </div>

        <footer className="mt-6 text-center text-sm text-stone-500">
          <p>成语接龙游戏 - 中华传统文化益智游戏</p>
        </footer>
      </div>
    </div>
  );
}
