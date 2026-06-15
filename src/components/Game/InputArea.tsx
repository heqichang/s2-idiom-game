import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { Send, Lightbulb, Flag, Play } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { Countdown } from './Countdown';
import { getIdiomsByFirstChar, searchIdioms } from '../../utils/dictionary';
import { formatPinyin } from '../../utils/pinyin';

export function InputArea() {
  const {
    status,
    currentLastChar,
    timeLeft,
    config,
    hintsRemaining,
    message,
    startNewGame,
    submitPlayerInput,
    handleSurrender,
    requestHint,
  } = useGameStore();

  const [input, setInput] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<Array<{ word: string; pinyin: string[] }>>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (status === 'playerTurn' && inputRef.current) {
      inputRef.current.focus();
    }
  }, [status]);

  useEffect(() => {
    if (input.length > 0 && status === 'playerTurn') {
      const results = searchIdioms(input).slice(0, 8).map(i => ({
        word: i.word,
        pinyin: i.pinyin,
      }));
      setSuggestions(results);
      setShowSuggestions(results.length > 0);
    } else {
      setShowSuggestions(false);
    }
  }, [input, status]);

  const handleSubmit = () => {
    if (status === 'playerTurn' && input.trim()) {
      submitPlayerInput(input.trim());
      setInput('');
      setShowSuggestions(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  const handleHint = () => {
    const hint = requestHint();
    if (hint) {
      setInput(hint.word);
    }
  };

  const selectSuggestion = (word: string) => {
    setInput(word);
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  const isGameOver = status === 'playerWin' || status === 'computerWin';
  const canInput = status === 'playerTurn';

  return (
    <div className="p-4 bg-stone-50 border-t border-stone-200">
      {status === 'idle' && (
        <div className="text-center py-4">
          <button
            onClick={startNewGame}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:from-red-500 hover:to-red-600 transition-all transform hover:scale-105"
          >
            <Play className="w-6 h-6" />
            开始游戏
          </button>
        </div>
      )}

      {isGameOver && (
        <div className="text-center py-4">
          <div className="text-2xl font-bold mb-3">
            {status === 'playerWin' ? (
              <span className="text-green-600">🎉 你赢了！</span>
            ) : (
              <span className="text-red-600">😢 你输了</span>
            )}
          </div>
          <p className="text-stone-600 mb-4">{message}</p>
          <button
            onClick={startNewGame}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-bold shadow-md hover:shadow-lg hover:from-red-500 hover:to-red-600 transition-all"
          >
            <Play className="w-5 h-5" />
            再来一局
          </button>
        </div>
      )}

      {canInput && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-sm text-stone-600">
              请输入以
              <span className="mx-1 px-2 py-0.5 bg-red-100 text-red-700 font-bold rounded">
                {currentLastChar}
              </span>
              开头的成语
            </div>
            <Countdown timeLeft={timeLeft} totalTime={config.timeLimit} />
          </div>

          <div className="relative">
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onFocus={() => {
                    if (suggestions.length > 0) setShowSuggestions(true);
                  }}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  placeholder="输入成语..."
                  className="w-full px-4 py-3 text-lg border-2 border-stone-300 rounded-xl focus:border-red-500 focus:outline-none transition-colors"
                  maxLength={10}
                />
                
                {showSuggestions && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-stone-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {suggestions.map((s, idx) => (
                      <div
                        key={idx}
                        onMouseDown={() => selectSuggestion(s.word)}
                        className="px-4 py-2 hover:bg-stone-100 cursor-pointer border-b border-stone-100 last:border-b-0"
                      >
                        <span className="font-medium text-stone-800">{s.word}</span>
                        <span className="ml-2 text-sm text-stone-500">
                          {formatPinyin(s.pinyin)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={handleSubmit}
                disabled={!input.trim()}
                className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-bold shadow-md hover:shadow-lg hover:from-red-500 hover:to-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>

          {message && (
            <div className="text-sm text-center text-amber-600">{message}</div>
          )}

          <div className="flex gap-2">
            <button
              onClick={handleHint}
              disabled={hintsRemaining <= 0}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-amber-100 text-amber-700 rounded-lg font-medium hover:bg-amber-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Lightbulb className="w-4 h-4" />
              提示 ({hintsRemaining})
            </button>
            <button
              onClick={handleSurrender}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-stone-200 text-stone-700 rounded-lg font-medium hover:bg-stone-300 transition-colors"
            >
              <Flag className="w-4 h-4" />
              认输
            </button>
          </div>
        </div>
      )}

      {status === 'computerTurn' && (
        <div className="text-center py-6">
          <div className="inline-flex items-center gap-2 text-stone-600">
            <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            <span className="ml-2">电脑思考中...</span>
          </div>
        </div>
      )}
    </div>
  );
}
