import type { Idiom } from '../../types';
import { formatPinyin } from '../../utils/pinyin';

interface IdiomCardProps {
  idiom: Idiom;
  onClick: () => void;
}

export function IdiomCard({ idiom, onClick }: IdiomCardProps) {
  const difficultyColors = {
    1: 'bg-green-100 text-green-700',
    2: 'bg-amber-100 text-amber-700',
    3: 'bg-red-100 text-red-700',
  };

  const difficultyText = {
    1: '简单',
    2: '中等',
    3: '困难',
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl p-4 shadow-sm border border-stone-200 cursor-pointer hover:shadow-md hover:border-red-200 transition-all group"
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-lg font-bold text-stone-800 group-hover:text-red-600 transition-colors">
          {idiom.word}
        </h3>
        <span className={`px-2 py-0.5 rounded text-xs font-medium ${difficultyColors[idiom.difficulty as keyof typeof difficultyColors] || difficultyColors[2]}`}>
          {difficultyText[idiom.difficulty as keyof typeof difficultyText] || '中等'}
        </span>
      </div>
      <p className="text-sm text-stone-500 mb-2">
        {formatPinyin(idiom.pinyin)}
      </p>
      <p className="text-sm text-stone-600 line-clamp-2">
        {idiom.meaning}
      </p>
    </div>
  );
}
