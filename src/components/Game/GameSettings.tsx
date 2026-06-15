import { Settings, X } from 'lucide-react';
import { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import type { Difficulty, MatchMode } from '../../types';

export function GameSettings() {
  const [isOpen, setIsOpen] = useState(false);
  const { config, setDifficulty, setMatchMode, status } = useGameStore();
  const { difficulty, matchMode } = config;

  const isPlaying = status !== 'idle' && status !== 'playerWin' && status !== 'computerWin';

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 text-stone-600 hover:text-stone-800 hover:bg-stone-100 rounded-lg transition-colors"
        title="设置"
      >
        <Settings className="w-5 h-5" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden animate-scale-in">
            <div className="flex items-center justify-between p-4 border-b border-stone-200">
              <h3 className="text-lg font-bold text-stone-800">游戏设置</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-stone-500 hover:text-stone-700 hover:bg-stone-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-6">
              {isPlaying && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-amber-700 text-sm">
                  游戏进行中修改设置将在新游戏中生效
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  难度选择
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['easy', 'medium', 'hard'] as Difficulty[]).map((d) => (
                    <button
                      key={d}
                      onClick={() => setDifficulty(d)}
                      className={`py-2 px-3 rounded-lg font-medium text-sm transition-all ${
                        difficulty === d
                          ? 'bg-red-600 text-white shadow-md'
                          : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                      }`}
                    >
                      {d === 'easy' ? '简单' : d === 'medium' ? '中等' : '困难'}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-stone-500">
                  {difficulty === 'easy' && '电脑会故意放水，更容易获胜'}
                  {difficulty === 'medium' && '电脑正常发挥，有来有回'}
                  {difficulty === 'hard' && '电脑优先生僻成语，挑战性高'}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  匹配模式
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['sameChar', 'samePinyin'] as MatchMode[]).map((m) => (
                    <button
                      key={m}
                      onClick={() => setMatchMode(m)}
                      className={`py-2 px-3 rounded-lg font-medium text-sm transition-all ${
                        matchMode === m
                          ? 'bg-red-600 text-white shadow-md'
                          : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                      }`}
                    >
                      {m === 'sameChar' ? '同字接龙' : '同音接龙'}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-stone-500">
                  {matchMode === 'sameChar' && '必须是相同的汉字才能接龙'}
                  {matchMode === 'samePinyin' && '拼音相同即可（不考虑声调）'}
                </p>
              </div>
            </div>

            <div className="p-4 border-t border-stone-200">
              <button
                onClick={() => setIsOpen(false)}
                className="w-full py-2.5 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg font-medium hover:from-red-500 hover:to-red-600 transition-all"
              >
                确定
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
