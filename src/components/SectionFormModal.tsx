import { useState } from 'react';
import { X, AlertCircle } from 'lucide-react';
import type { CategoryInfo } from '../types/tv';
import { SECTION_COLOR_PRESETS } from '../data/defaultManageData';

interface SectionFormModalProps {
  editingSection?: CategoryInfo | null;
  onSave: (section: CategoryInfo) => void;
  onClose: () => void;
}

export function SectionFormModal({
  editingSection,
  onSave,
  onClose,
}: SectionFormModalProps) {
  const [titleAr, setTitleAr] = useState(editingSection?.titleAr || '');
  const [titleEn, setTitleEn] = useState(editingSection?.titleEn || '');
  const [subtitle, setSubtitle] = useState(editingSection?.subtitle || '');
  const [logoUrl, setLogoUrl] = useState(editingSection?.logoUrl || '');
  const [presetIdx, setPresetIdx] = useState(() => {
    const found = SECTION_COLOR_PRESETS.findIndex((p) => p.bg === editingSection?.accentBg);
    return found >= 0 ? found : 0;
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleAr.trim() && !titleEn.trim()) {
      setError('يرجى إدخال اسم القسم.');
      return;
    }
    if (logoUrl.trim()) {
      try {
        const parsed = new URL(logoUrl.trim());
        if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
          setError('رابط صورة القسم غير صالح.');
          return;
        }
      } catch {
        setError('رابط صورة القسم غير صالح.');
        return;
      }
    }

    const preset = SECTION_COLOR_PRESETS[presetIdx];
    const saved: CategoryInfo = {
      ...(editingSection || {}),
      id: editingSection?.id || `sec-${Date.now()}`,
      titleAr: titleAr.trim() || titleEn.trim(),
      titleEn: titleEn.trim() || titleAr.trim(),
      subtitle: subtitle.trim() || 'قسم مخصص',
      accentBg: preset.bg,
      accentBorder: preset.border,
      logoUrl: logoUrl.trim() || undefined,
      isCustom: editingSection?.isCustom ?? true,
    };

    onSave(saved);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={editingSection ? 'تعديل قسم' : 'إضافة قسم جديد'}
    >
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#0e2036] border border-slate-200 dark:border-slate-700/70 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-700/60">
          <h2 className="font-display font-extrabold text-lg text-slate-900 dark:text-white w-full text-center pr-8">
            {editingSection ? 'تعديل القسم' : 'إضافة قسم جديد'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[36px] min-h-[36px] rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 flex items-center justify-center text-slate-500 cursor-pointer"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3.5">
          <input
            type="text"
            value={titleAr}
            onChange={(e) => setTitleAr(e.target.value)}
            placeholder="اسم القسم بالعربية (مثال: قنوات الرياضة)"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0b58b3]"
            required
          />
          <input
            type="text"
            dir="ltr"
            value={titleEn}
            onChange={(e) => setTitleEn(e.target.value)}
            placeholder="الاسم الإنجليزي (مثال: Sports Pack)"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white text-right focus:outline-none focus:border-[#0b58b3]"
          />
          <input
            type="text"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            placeholder="وصف مختصر (اختياري)"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0b58b3]"
          />
          <input
            type="url"
            dir="ltr"
            value={logoUrl}
            onChange={(e) => setLogoUrl(e.target.value)}
            placeholder="رابط شعار أو صورة القسم (اختياري)"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white text-right focus:outline-none focus:border-[#0b58b3]"
          />

          <div className="space-y-2">
            <label className="block text-xs font-display font-semibold text-slate-600 dark:text-slate-400">
              لون بطاقة القسم
            </label>
            <div className="grid grid-cols-7 gap-2">
              {SECTION_COLOR_PRESETS.map((preset, idx) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setPresetIdx(idx)}
                  title={preset.label}
                  aria-label={preset.label}
                  className={`h-8 rounded-lg bg-gradient-to-br ${preset.bg} cursor-pointer transition-transform ${
                    presetIdx === idx ? 'ring-2 ring-[#e5a93b] scale-110' : 'opacity-80 hover:opacity-100'
                  }`}
                />
              ))}
            </div>
          </div>

          {error && (
            <div className="p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="submit"
              className="px-7 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-sm transition-colors cursor-pointer min-w-[100px]"
            >
              حفظ
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-7 py-2.5 rounded-xl bg-slate-500 hover:bg-slate-600 text-white font-display font-bold text-sm transition-colors cursor-pointer min-w-[100px]"
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
