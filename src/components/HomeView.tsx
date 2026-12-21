import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { CategoryId, CategoryInfo, Channel } from '../types/tv';
import { getCategoryTitle, useLanguage } from '../i18n/LanguageContext';

interface HomeViewProps {
  sections: CategoryInfo[];
  channels: Channel[];
  onOpenCategory: (categoryId: CategoryId) => void;
  onOpenManage: () => void;
}

export function HomeView({
  sections,
  channels,
  onOpenCategory,
  onOpenManage,
}: HomeViewProps) {
  const { lang, isEn, t } = useLanguage();
  const countForCategory = (catId: CategoryId) => {
    return channels.filter((c) => c.category === catId).length;
  };
  const ArrowIcon = isEn ? ChevronRight : ChevronLeft;

  return (
    <div className="space-y-6 pb-8">
      {/* Main Category Banners */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2 px-0.5">
          <h2 className="font-display font-bold text-base text-slate-900 dark:text-white">
            {t('باقات القنوات والأقسام', 'Channel Packages & Sections')}
          </h2>
          <button
            type="button"
            onClick={onOpenManage}
            className="text-xs font-display font-semibold text-[#0b58b3] dark:text-[#e5a93b] hover:underline cursor-pointer"
          >
            {t('إدارة الأقسام', 'Manage Sections')}
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {sections.map((cat) => {
            const count = countForCategory(cat.id);
            const title = getCategoryTitle(cat, lang);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onOpenCategory(cat.id)}
                className={`group relative overflow-hidden rounded-2xl ${
                  isEn ? 'bg-gradient-to-r text-left' : 'bg-gradient-to-l text-right'
                } ${cat.accentBg} border ${cat.accentBorder} hover:brightness-110 active:scale-[0.99] transition-all px-5 py-5 flex items-center justify-between gap-4 cursor-pointer min-h-[86px]`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  {cat.logoUrl && (
                    <img
                      src={cat.logoUrl}
                      alt={title}
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-xl object-contain bg-white/95 p-1 shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-white leading-tight truncate">
                      {title}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-white/80 mt-1 truncate">
                      <span className="tabular-nums">
                        {isEn
                          ? `${count} ${count === 1 ? 'channel' : 'channels'}`
                          : `${count} قناة`}
                      </span>
                    </div>
                  </div>
                </div>
                <ArrowIcon
                  className={`w-5 h-5 text-white/75 transition-transform shrink-0 ${
                    isEn ? 'group-hover:translate-x-1' : 'group-hover:-translate-x-1'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
