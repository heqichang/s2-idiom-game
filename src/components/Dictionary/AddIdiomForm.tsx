import { useState } from 'react';
import { X, Check } from 'lucide-react';
import { addCustomIdiom } from '../../utils/dictionary';

interface AddIdiomFormProps {
  onClose: () => void;
  onSuccess: () => void;
}

export function AddIdiomForm({ onClose, onSuccess }: AddIdiomFormProps) {
  const [formData, setFormData] = useState({
    word: '',
    pinyin: '',
    meaning: '',
    source: '',
    example: '',
    difficulty: 2,
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.word.trim()) {
      setError('请输入成语');
      return;
    }

    if (formData.word.trim().length !== 4) {
      setError('请输入四字成语');
      return;
    }

    if (!formData.pinyin.trim()) {
      setError('请输入拼音');
      return;
    }

    const pinyinArray = formData.pinyin.trim().split(/\s+/);
    if (pinyinArray.length !== 4) {
      setError('请输入四个字的拼音，用空格分隔');
      return;
    }

    if (!formData.meaning.trim()) {
      setError('请输入释义');
      return;
    }

    const success = addCustomIdiom({
      word: formData.word.trim(),
      pinyin: pinyinArray,
      meaning: formData.meaning.trim(),
      source: formData.source.trim() || undefined,
      example: formData.example.trim() || undefined,
      difficulty: formData.difficulty,
    });

    if (success) {
      onSuccess();
    } else {
      setError('该成语已存在');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-stone-200">
          <h3 className="text-lg font-bold text-stone-800">添加成语</h3>
          <button
            onClick={onClose}
            className="p-1 text-stone-500 hover:text-stone-700 hover:bg-stone-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              成语 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.word}
              onChange={(e) => setFormData({ ...formData, word: e.target.value })}
              placeholder="例如：一心一意"
              className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
              maxLength={4}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              拼音 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.pinyin}
              onChange={(e) => setFormData({ ...formData, pinyin: e.target.value })}
              placeholder="例如：yī xīn yī yì"
              className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
            />
            <p className="mt-1 text-xs text-stone-500">每个字的拼音用空格分隔</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              释义 <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.meaning}
              onChange={(e) => setFormData({ ...formData, meaning: e.target.value })}
              placeholder="请输入成语释义"
              rows={2}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              出处
            </label>
            <input
              type="text"
              value={formData.source}
              onChange={(e) => setFormData({ ...formData, source: e.target.value })}
              placeholder="例如：《史记》"
              className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              例句
            </label>
            <input
              type="text"
              value={formData.example}
              onChange={(e) => setFormData({ ...formData, example: e.target.value })}
              placeholder="请输入例句"
              className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-2">
              难度
            </label>
            <div className="flex gap-2">
              {[1, 2, 3].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setFormData({ ...formData, difficulty: d })}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                    formData.difficulty === d
                      ? 'bg-red-600 text-white'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {d === 1 ? '简单' : d === 2 ? '中等' : '困难'}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 bg-stone-100 text-stone-700 rounded-lg font-medium hover:bg-stone-200 transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg font-medium hover:from-red-500 hover:to-red-600 transition-all"
            >
              <Check className="w-4 h-4" />
              添加
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
