import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { DictionaryPanel } from '../components/Dictionary/DictionaryPanel';

export function DictionaryPage() {
  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-stone-600 hover:text-stone-800 transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          返回游戏
        </Link>
      </div>
      <DictionaryPanel />
    </div>
  );
}
