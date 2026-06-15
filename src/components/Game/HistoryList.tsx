import { useEffect, useRef } from 'react';
import { User, Monitor } from 'lucide-react';
import type { HistoryItem } from '@/types';
import { formatPinyin } from '@/utils/pinyin';

interface HistoryListProps {
  history: HistoryItem[];
}

export function HistoryList({ history }: HistoryListProps) {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [history.length]);

  if (history.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center text-stone-400">
        <p>游戏开始后，接龙历史将显示在这里</p>
      </div>
    );
  }

  return (
    <div
      ref={listRef}
      className="flex-1 overflow-y-auto space-y-3 p-4"
    >
      {history.map((item, index) => (
        <HistoryItemCard key={index} item={item} index={index} />
      ))}
    </div>
  );
}

interface HistoryItemCardProps {
  item: HistoryItem;
  index: number;
}

function HistoryItemCard({ item, index }: HistoryItemCardProps) {
  const isPlayer = item.player === 'player';
  const word = item.word;
  const firstChar = word.charAt(0);
  const lastChar = word.charAt(word.length - 1);
  const middleChars = word.slice(1, -1);

  return (
    <div
      className={`flex items-start gap-3 animate-slide-in ${
        isPlayer ? 'flex-row-reverse' : 'flex-row'
      }`}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
          isPlayer
            ? 'bg-gradient-to-br from-red-500 to-red-700'
            : 'bg-gradient-to-br from-amber-500 to-amber-700'
        }`}
      >
        {isPlayer ? (
          <User className="w-5 h-5 text-white" />
        ) : (
          <Monitor className="w-5 h-5 text-white" />
        )}
      </div>

      <div
        className={`max-w-[70%] group ${
          isPlayer ? 'text-right' : 'text-left'
        }`}
      >
        <div
          className={`inline-block px-4 py-3 rounded-2xl shadow-md ${
            isPlayer
              ? 'bg-gradient-to-br from-red-500 to-red-600 text-white rounded-tr-sm'
              : 'bg-white text-stone-800 rounded-tl-sm border border-stone-200'
          }`}
        >
          <div className="text-xl font-bold tracking-wider">
            <span className={isPlayer ? 'text-yellow-200' : 'text-red-600'}>
              {firstChar}
            </span>
            {middleChars}
            <span className={isPlayer ? 'text-yellow-200' : 'text-red-600'}>
              {lastChar}
            </span>
          </div>
          
          {item.idiom && (
            <div
              className={`text-xs mt-1 ${
                isPlayer ? 'text-red-100' : 'text-stone-500'
              }`}
            >
              {formatPinyin(item.idiom.pinyin)}
            </div>
          )}
        </div>

        {item.idiom && (
          <div
            className={`mt-2 px-3 py-2 text-xs rounded-lg bg-stone-100 text-stone-600 opacity-0 group-hover:opacity-100 transition-opacity ${
              isPlayer ? 'ml-auto' : 'mr-auto'
            }`}
          >
            <p className="font-medium text-stone-700">释义</p>
            <p>{item.idiom.meaning}</p>
            {item.idiom.source && (
              <p className="mt-1 text-stone-500">出处：{item.idiom.source}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
