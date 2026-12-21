import { ARAB_COUNTRIES } from '../data/countries';
import type { Channel, CountryCode } from '../types/tv';
import { getCountryName, useLanguage } from '../i18n/LanguageContext';
import { CountryFlag } from './CountryFlag';

interface CountriesViewProps {
  channels: Channel[];
  onSelectCountry: (code: CountryCode) => void;
}

export function CountriesView({ channels, onSelectCountry }: CountriesViewProps) {
  const { lang, isEn, t } = useLanguage();

  return (
    <div className="space-y-4 pb-8">
      <div className="px-0.5">
        <h1 className="font-display font-extrabold text-xl text-slate-900 dark:text-white">
          {t('القنوات العربية حسب الدولة', 'Arab Channels by Country')}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          {t(
            'اختر الدولة لاستعراض قنواتها الرياضية والإخبارية والدرامية',
            'Choose a country to browse its sports, news, and drama channels'
          )}
        </p>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
        {ARAB_COUNTRIES.map((country) => {
          const count = channels.filter((c) => c.country === country.code).length;
          return (
            <button
              key={country.code}
              type="button"
              onClick={() => onSelectCountry(country.code)}
              className="group flex flex-col items-center justify-center gap-2.5 px-2.5 py-4 rounded-2xl bg-white dark:bg-[#0e3254] border border-slate-200 dark:border-[#2a5c8a] hover:border-[#0b58b3] dark:hover:border-[#e5a93b] active:scale-[0.98] transition-all text-center cursor-pointer"
            >
              <div className="transition-transform duration-150 group-hover:scale-105">
                <CountryFlag code={country.code} className="w-14 h-10 sm:w-16 sm:h-11" />
              </div>
              <div className="min-w-0 w-full">
                <h2 className="font-display font-bold text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                  {getCountryName(country.code, country.nameAr, lang)}
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-blue-100/75 tabular-nums mt-0.5 truncate">
                  {isEn
                    ? `${count} ${count === 1 ? 'channel' : 'channels'}`
                    : `${count} قناة`}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
