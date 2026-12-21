import { useRef, useState } from 'react';
import { X, AlertCircle, ImagePlus, Trash2 } from 'lucide-react';
import type { CategoryId, CategoryInfo, Channel } from '../types/tv';

interface ChannelFormModalProps {
  sections: CategoryInfo[];
  initialSectionId?: CategoryId;
  editingChannel?: Channel | null;
  onSave: (channel: Channel) => void;
  onClose: () => void;
}

function isValidOptionalUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function isValidLogoValue(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('data:image/')) return true;
  return isValidOptionalUrl(trimmed);
}

function compressImageToDataUrl(file: File, maxSize = 256): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/webp', 0.86);
        resolve(dataUrl.startsWith('data:image/webp') ? dataUrl : canvas.toDataURL('image/png'));
      };
      img.onerror = () => reject(new Error('Invalid image'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('File read error'));
    reader.readAsDataURL(file);
  });
}

export function ChannelFormModal({
  sections,
  initialSectionId,
  editingChannel,
  onSave,
  onClose,
}: ChannelFormModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [category, setCategory] = useState<CategoryId>(
    editingChannel?.category || initialSectionId || sections[0]?.id || 'custom'
  );
  const [nameAr, setNameAr] = useState(editingChannel?.nameAr || '');
  const [logoUrl, setLogoUrl] = useState(editingChannel?.logoUrl || '');
  const [primary, setPrimary] = useState(
    editingChannel?.servers?.primary || editingChannel?.streamUrl || ''
  );
  const [hd, setHd] = useState(editingChannel?.servers?.hd || '');
  const [sd, setSd] = useState(editingChannel?.servers?.sd || '');
  const [low, setLow] = useState(editingChannel?.servers?.low || '');
  const [backup1, setBackup1] = useState(
    editingChannel?.servers?.backup1 || editingChannel?.backupStreamUrl || ''
  );
  const [backup2, setBackup2] = useState(editingChannel?.servers?.backup2 || '');
  const [error, setError] = useState('');
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [logoPreviewError, setLogoPreviewError] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('يرجى اختيار ملف صورة صالح.');
      return;
    }
    setUploadingLogo(true);
    setError('');
    try {
      const compressed = await compressImageToDataUrl(file, 256);
      setLogoUrl(compressed);
      setLogoPreviewError(false);
    } catch {
      setError('تعذر قراءة الصورة المختارة من الهاتف.');
    } finally {
      setUploadingLogo(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameAr.trim()) {
      setError('يرجى إدخال اسم القناة.');
      return;
    }

    if (!isValidLogoValue(logoUrl)) {
      setError('شعار القناة غير صالح. أدخل رابطًا يبدأ بـ https:// أو اختر صورة من الهاتف.');
      return;
    }

    const urlFields = [
      { label: 'رابط السيرفر الأساسي', val: primary },
      { label: 'رابط السيرفر عالي الجودة', val: hd },
      { label: 'رابط السيرفر المتوسط', val: sd },
      { label: 'رابط السيرفر المنخفض', val: low },
      { label: 'رابط السيرفر الاحتياطي 1', val: backup1 },
      { label: 'رابط السيرفر الاحتياطي 2', val: backup2 },
    ];

    for (const field of urlFields) {
      if (!isValidOptionalUrl(field.val)) {
        setError(`${field.label} غير صالح. يجب أن يبدأ بـ https:// أو http://`);
        return;
      }
    }

    const mainStream =
      primary.trim() || hd.trim() || sd.trim() || low.trim() || backup1.trim() || backup2.trim();

    const saved: Channel = {
      ...(editingChannel || {}),
      id: editingChannel?.id || `custom-${Date.now()}`,
      name: editingChannel?.name || nameAr.trim(),
      nameAr: nameAr.trim(),
      category,
      badgeText: editingChannel?.badgeText || nameAr.trim().slice(0, 8),
      color: editingChannel?.color || '#0b58b3',
      logoUrl: logoUrl.trim() || undefined,
      streamUrl: mainStream || undefined,
      backupStreamUrl: backup1.trim() || backup2.trim() || undefined,
      servers: {
        primary: primary.trim() || undefined,
        hd: hd.trim() || undefined,
        sd: sd.trim() || undefined,
        low: low.trim() || undefined,
        backup1: backup1.trim() || undefined,
        backup2: backup2.trim() || undefined,
      },
      quality: hd.trim() ? 'HD' : editingChannel?.quality || 'HD',
      isFreeToAir: Boolean(mainStream),
      isUserCreated: editingChannel?.isUserCreated ?? true,
    };

    onSave(saved);
  };

  const isUploadedDataUrl = logoUrl.startsWith('data:image/');

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={editingChannel ? 'تعديل قناة' : 'إضافة قناة'}
    >
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#0e2036] border border-slate-200 dark:border-slate-700/70 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-700/60 shrink-0">
          <h2 className="font-display font-extrabold text-lg text-slate-900 dark:text-white w-full text-center pr-8">
            {editingChannel ? 'تعديل قناة' : 'إضافة قناة'}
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

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-3 overflow-y-auto flex-1">
          {/* Category selector */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="اختر القسم"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-[#081728] border border-slate-300 dark:border-slate-700 text-sm font-display font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-[#0b58b3]"
          >
            {sections.map((sec) => (
              <option key={sec.id} value={sec.id}>
                {sec.titleAr}
              </option>
            ))}
          </select>

          {/* Channel Name */}
          <input
            type="text"
            value={nameAr}
            onChange={(e) => setNameAr(e.target.value)}
            placeholder="اسم القناة"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#0b58b3]"
            required
          />

          {/* Logo upload from phone + URL input */}
          <div className="space-y-2 p-3 rounded-xl bg-slate-50 dark:bg-[#081728]/80 border border-slate-200 dark:border-slate-700/80">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-display font-bold text-slate-700 dark:text-slate-200">
                شعار القناة
              </span>
              <div className="flex items-center gap-1.5">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  aria-label="رفع شعار من الهاتف"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploadingLogo}
                  className="px-3 py-1.5 rounded-lg bg-[#0b58b3] hover:bg-[#0e68d1] text-white text-xs font-display font-bold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
                >
                  <ImagePlus className="w-3.5 h-3.5" />
                  {uploadingLogo ? 'جارٍ التحميل...' : 'من الهاتف'}
                </button>
                {logoUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setLogoUrl('');
                      setLogoPreviewError(false);
                    }}
                    className="p-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-600 dark:text-rose-400 cursor-pointer"
                    aria-label="حذف الشعار"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {logoUrl.trim() && !logoPreviewError ? (
                <img
                  src={logoUrl.trim()}
                  alt="معاينة الشعار"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoPreviewError(true)}
                  className="w-12 h-12 rounded-xl object-contain bg-white border border-slate-200 p-1 shrink-0"
                />
              ) : (
                <div className="w-12 h-12 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 border border-dashed border-slate-300 dark:border-slate-600 flex items-center justify-center shrink-0">
                  <ImagePlus className="w-5 h-5 text-slate-400" />
                </div>
              )}

              {isUploadedDataUrl ? (
                <div className="flex-1 text-xs font-display font-semibold text-emerald-700 dark:text-emerald-400">
                  تم اختيار شعار القناة من الهاتف
                </div>
              ) : (
                <input
                  type="url"
                  dir="ltr"
                  value={logoUrl}
                  onChange={(e) => {
                    setLogoUrl(e.target.value);
                    setLogoPreviewError(false);
                  }}
                  placeholder="أو أدخل رابط الشعار"
                  className="flex-1 px-3 py-2 rounded-lg bg-white dark:bg-[#061322] border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 text-right focus:outline-none focus:border-[#0b58b3]"
                />
              )}
            </div>
          </div>

          {/* Multi-server quality links */}
          <input
            type="url"
            dir="ltr"
            value={primary}
            onChange={(e) => setPrimary(e.target.value)}
            placeholder="رابط السيرفر الأساسي"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 text-right focus:outline-none focus:border-[#0b58b3]"
          />
          <input
            type="url"
            dir="ltr"
            value={hd}
            onChange={(e) => setHd(e.target.value)}
            placeholder="رابط السيرفر عالي الجودة"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 text-right focus:outline-none focus:border-[#0b58b3]"
          />
          <input
            type="url"
            dir="ltr"
            value={sd}
            onChange={(e) => setSd(e.target.value)}
            placeholder="رابط السيرفر المتوسط"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 text-right focus:outline-none focus:border-[#0b58b3]"
          />
          <input
            type="url"
            dir="ltr"
            value={low}
            onChange={(e) => setLow(e.target.value)}
            placeholder="رابط السيرفر المنخفض"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 text-right focus:outline-none focus:border-[#0b58b3]"
          />
          <input
            type="url"
            dir="ltr"
            value={backup1}
            onChange={(e) => setBackup1(e.target.value)}
            placeholder="رابط السيرفر الاحتياطي 1 (اختياري)"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 text-right focus:outline-none focus:border-[#0b58b3]"
          />
          <input
            type="url"
            dir="ltr"
            value={backup2}
            onChange={(e) => setBackup2(e.target.value)}
            placeholder="رابط السيرفر الاحتياطي 2 (اختياري)"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 text-right focus:outline-none focus:border-[#0b58b3]"
          />

          {error && (
            <div className="p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Save / Cancel buttons */}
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
