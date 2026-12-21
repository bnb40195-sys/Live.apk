import { useState } from 'react';
import { Upload, Link2, Plus, X, CheckCircle2, AlertCircle } from 'lucide-react';
import type { CategoryId, Channel } from '../types/tv';
import { parseM3UPlaylist } from '../utils/m3u';

interface PlaylistModalProps {
  onImportChannels: (channels: Channel[], playlistName: string) => void;
  onAddSingleChannel: (channel: Channel) => void;
  onClose: () => void;
}

export function PlaylistModal({
  onImportChannels,
  onAddSingleChannel,
  onClose,
}: PlaylistModalProps) {
  const [tab, setTab] = useState<'m3u' | 'single'>('m3u');
  const [playlistUrl, setPlaylistUrl] = useState('');
  const [playlistName, setPlaylistName] = useState('قائمتي M3U');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Single channel form
  const [chNameAr, setChNameAr] = useState('');
  const [chNameEn, setChNameEn] = useState('');
  const [chUrl, setChUrl] = useState('');
  const [chCategory, setChCategory] = useState<CategoryId>('custom');

  const handleImportUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!playlistUrl.trim()) return;
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch(playlistUrl.trim());
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.text();
      const parsed = parseM3UPlaylist(text, playlistName.trim() || 'قائمتي');
      if (parsed.length === 0) {
        setMessage({ type: 'err', text: 'لم يتم العثور على روابط قنوات صالحة داخل الملف.' });
      } else {
        onImportChannels(parsed, playlistName.trim() || 'قائمتي');
        setMessage({
          type: 'ok',
          text: `تم استيراد ${parsed.length} قناة بنجاح إلى قسم "قائمتي الخاصة".`,
        });
      }
    } catch {
      setMessage({
        type: 'err',
        text: 'تعذر جلب الرابط مباشرة (قد يمنع الخادم التحميل عبر CORS). يمكنك تحميل الملف ورفعه من جهازك بالأسفل.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMessage(null);
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      const parsed = parseM3UPlaylist(text, file.name.replace(/\.(m3u8?|txt)$/i, ''));
      if (parsed.length === 0) {
        setMessage({ type: 'err', text: 'لم يتم العثور على روابط بث صالحة داخل الملف المرفوع.' });
      } else {
        onImportChannels(parsed, file.name.replace(/\.(m3u8?|txt)$/i, ''));
        setMessage({
          type: 'ok',
          text: `تم استيراد ${parsed.length} قناة بنجاح من "${file.name}".`,
        });
      }
    };
    reader.readAsText(file);
  };

  const handleAddSingle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chNameAr.trim() || !chUrl.trim()) return;
    try {
      const parsed = new URL(chUrl.trim());
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        setMessage({ type: 'err', text: 'يجب أن يبدأ الرابط بـ https:// أو http://' });
        return;
      }
      const newCh: Channel = {
        id: `custom-${Date.now()}`,
        name: chNameEn.trim() || chNameAr.trim(),
        nameAr: chNameAr.trim(),
        category: chCategory,
        badgeText: chNameAr.trim().slice(0, 8),
        color: '#0b58b3',
        streamUrl: chUrl.trim(),
        quality: 'HD',
        isFreeToAir: true,
      };
      onAddSingleChannel(newCh);
      setMessage({ type: 'ok', text: `تمت إضافة قناة "${newCh.nameAr}" بنجاح.` });
      setChNameAr('');
      setChNameEn('');
      setChUrl('');
    } catch {
      setMessage({ type: 'err', text: 'الرابط المدخل غير صالح.' });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="إضافة قناة أو استيراد قائمة M3U"
    >
      <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#0e2036] border border-slate-200 dark:border-slate-700/70 overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 bg-[#0b58b3] dark:bg-[#093259] text-white">
          <h2 className="font-display font-bold text-base">
            إضافة قنوات / استيراد M3U
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] rounded-xl hover:bg-white/15 flex items-center justify-center cursor-pointer"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Segmented tabs */}
        <div className="px-5 pt-4">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => {
                setTab('m3u');
                setMessage(null);
              }}
              className={`py-2 rounded-lg text-xs font-display font-bold transition-colors cursor-pointer ${
                tab === 'm3u'
                  ? 'bg-white dark:bg-[#0b58b3] text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              استيراد قائمة M3U
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('single');
                setMessage(null);
              }}
              className={`py-2 rounded-lg text-xs font-display font-bold transition-colors cursor-pointer ${
                tab === 'single'
                  ? 'bg-white dark:bg-[#0b58b3] text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              إضافة قناة واحدة
            </button>
          </div>
        </div>

        <div className="p-5 space-y-4">
          {tab === 'm3u' ? (
            <>
              <form onSubmit={handleImportUrl} className="space-y-3">
                <div>
                  <label className="block text-xs font-display font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    اسم القائمة
                  </label>
                  <input
                    type="text"
                    value={playlistName}
                    onChange={(e) => setPlaylistName(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0b58b3]"
                    placeholder="قنواتي المفضلة"
                  />
                </div>
                <div>
                  <label className="block text-xs font-display font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    رابط ملف M3U / M3U8
                  </label>
                  <input
                    type="url"
                    dir="ltr"
                    value={playlistUrl}
                    onChange={(e) => setPlaylistUrl(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#0b58b3]"
                    placeholder="https://example.com/playlist.m3u"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 rounded-xl bg-[#0b58b3] hover:bg-[#0e68d1] disabled:opacity-60 text-white font-display font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Link2 className="w-4 h-4" />
                  {loading ? 'جارٍ الاستيراد...' : 'استيراد من الرابط'}
                </button>
              </form>

              <div className="relative flex items-center py-1">
                <div className="flex-1 border-t border-slate-200 dark:border-slate-700/70" />
                <span className="px-3 text-xs text-slate-500">أو</span>
                <div className="flex-1 border-t border-slate-200 dark:border-slate-700/70" />
              </div>

              <label className="flex flex-col items-center justify-center gap-2 p-5 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-[#e5a93b] dark:hover:border-[#e5a93b] bg-slate-50/70 dark:bg-slate-900/50 cursor-pointer transition-colors text-center">
                <Upload className="w-6 h-6 text-[#0b58b3] dark:text-[#e5a93b]" />
                <span className="font-display font-semibold text-sm text-slate-800 dark:text-slate-200">
                  اختر ملف M3U / M3U8 من جهازك
                </span>
                <span className="text-xs text-slate-500">يدعم ملفات .m3u و .m3u8 و .txt</span>
                <input
                  type="file"
                  accept=".m3u,.m3u8,.txt,audio/x-mpegurl"
                  onChange={handleFileUpload}
                  className="sr-only"
                />
              </label>
            </>
          ) : (
            <form onSubmit={handleAddSingle} className="space-y-3">
              <div>
                <label className="block text-xs font-display font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  اسم القناة بالعربية
                </label>
                <input
                  type="text"
                  value={chNameAr}
                  onChange={(e) => setChNameAr(e.target.value)}
                  placeholder="مثال: قناة الأخبار"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0b58b3]"
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-display font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    الاسم اللاتيني (اختياري)
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={chNameEn}
                    onChange={(e) => setChNameEn(e.target.value)}
                    placeholder="News TV"
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0b58b3]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-display font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    التصنيف
                  </label>
                  <select
                    value={chCategory}
                    onChange={(e) => setChCategory(e.target.value as CategoryId)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0b58b3]"
                  >
                    <option value="custom">قائمتي الخاصة</option>
                    <option value="sports">رياضة</option>
                    <option value="mbc">مجموعة قنوات إم بي سي</option>
                    <option value="documentary">القنوات الوثائقية</option>
                    <option value="religious">القنوات الدينية</option>
                    <option value="news">القنوات الإخبارية</option>
                    <option value="turkish">القنوات التركية</option>
                    <option value="kids">قنوات الأطفال</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-display font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  رابط البث المباشر (M3U8 أو MP4)
                </label>
                <input
                  type="url"
                  dir="ltr"
                  value={chUrl}
                  onChange={(e) => setChUrl(e.target.value)}
                  placeholder="https://example.com/live/index.m3u8"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#0b58b3]"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#e5a93b] hover:bg-[#f0b84f] text-slate-950 font-display font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                إضافة القناة
              </button>
            </form>
          )}

          {message && (
            <div
              className={`p-3 rounded-xl text-xs sm:text-sm flex items-start gap-2 ${
                message.type === 'ok'
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                  : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30'
              }`}
            >
              {message.type === 'ok' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <span>{message.text}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
