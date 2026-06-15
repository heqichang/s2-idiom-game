import { useState } from 'react';
import { Search, Plus, Info } from 'lucide-react';
import { searchIdioms, addCustomIdiom } from '../../utils/dictionary';
import type { Idiom } from '../../types';
import { formatPinyin } from '../../utils/pinyin';
import { IdiomCard } from './IdiomCard';
import { AddIdiomForm } from './AddIdiomForm';

export function DictionaryPanel() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIdiom, setSelectedIdiom] = useState<Idiom | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [idioms, setIdioms] = useState<Idiom[]>(() => searchIdioms(''));

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setIdioms(searchIdioms(term));
  };

  const handleAddSuccess = () => {
    setShowAddForm(false);
    setIdioms(searchIdioms(searchTerm));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <header className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-stone-800">成语词典</h1>
              <p className="text-sm text-stone-500 mt-1">
                共收录 {idioms.length} 条成语
              </p>
            </div>
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg font-medium shadow-md hover:shadow-lg hover:from-red-500 hover:to-red-600 transition-all"
            >
              <Plus className="w-4 h-4" />
              添加成语
            </button>
          </div>
        </header>

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="搜索成语、拼音或释义..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-stone-200 rounded-xl focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-200 transition-all shadow-sm"
            />
          </div>
        </div>

        {idioms.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-stone-100 rounded-full flex items-center justify-center">
              <Info className="w-8 h-8 text-stone-400" />
            </div>
            <p className="text-stone-500">没有找到相关成语</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {idioms.slice(0, 100).map((idiom) => (
              <IdiomCard
                key={idiom.id}
                idiom={idiom}
                onClick={() => setSelectedIdiom(idiom)}
              />
            ))}
          </div>
        )}

        {idioms.length > 100 && (
          <div className="text-center mt-6 text-stone-500 text-sm">
            显示前 100 条结果，请输入更精确的关键词
          </div>
        )}

        {selectedIdiom && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={() => setSelectedIdiom(null)}
          >
            <div
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-scale-in"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 bg-gradient-to-r from-red-600 to-red-700 text-white">
                <h2 className="text-2xl font-bold tracking-wider">
                  {selectedIdiom.word}
                </h2>
                <p className="mt-1 opacity-90">
                  {formatPinyin(selectedIdiom.pinyin)}
                </p>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-stone-500 mb-1">释义</h3>
                  <p className="text-stone-800">{selectedIdiom.meaning}</p>
                </div>
                {selectedIdiom.source && (
                  <div>
                    <h3 className="text-sm font-medium text-stone-500 mb-1">出处</h3>
                    <p className="text-stone-700">{selectedIdiom.source}</p>
                  </div>
                )}
                {selectedIdiom.example && (
                  <div>
                    <h3 className="text-sm font-medium text-stone-500 mb-1">例句</h3>
                    <p className="text-stone-700">{selectedIdiom.example}</p>
                  </div>
                )}
                <div className="flex items-center gap-2 pt-2">
                  <span className="px-2 py-1 bg-stone-100 text-stone-600 rounded text-sm">
                    难度：{selectedIdiom.difficulty === 1 ? '简单' : selectedIdiom.difficulty === 2 ? '中等' : '困难'}
                  </span>
                </div>
              </div>
              <div className="p-4 border-t border-stone-200">
                <button
                  onClick={() => setSelectedIdiom(null)}
                  className="w-full py-2.5 bg-stone-100 text-stone-700 rounded-lg font-medium hover:bg-stone-200 transition-colors"
                >
                  关闭
                </button>
              </div>
            </div>
          </div>
        )}

        {showAddForm && (
          <AddIdiomForm
            onClose={() => setShowAddForm(false)}
            onSuccess={handleAddSuccess}
          />
        )}
      </div>
    </div>
  );
}
