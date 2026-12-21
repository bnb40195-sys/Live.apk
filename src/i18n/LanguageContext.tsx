import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CategoryInfo, Channel, CountryCode, MatchDayOffset } from '../types/tv';
import { ARAB_COUNTRIES } from '../data/countries';
import { FIFA_211_TEAMS, type Confederation } from '../data/fifa211Teams';
import type { Language } from './types';

export type { Language };

const LANG_STORAGE_KEY = 'mubashir_lang';

interface LanguageContextValue {
  lang: Language;
  isEn: boolean;
  dir: 'rtl' | 'ltr';
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (ar: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      return localStorage.getItem(LANG_STORAGE_KEY) === 'en' ? 'en' : 'ar';
    } catch {
      return 'ar';
    }
  });

  useEffect(() => {
    const dir = lang === 'en' ? 'ltr' : 'rtl';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title =
      lang === 'en'
        ? 'Mubashir TV - Live Channels & Matches'
        : 'مباشر TV - القنوات والمباريات';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const setLang = useCallback((next: Language) => setLangState(next), []);
  const toggleLang = useCallback(
    () => setLangState((prev) => (prev === 'ar' ? 'en' : 'ar')),
    []
  );
  const t = useCallback(
    (ar: string, en: string) => (lang === 'en' ? en : ar),
    [lang]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      isEn: lang === 'en',
      dir: lang === 'en' ? 'ltr' : 'rtl',
      setLang,
      toggleLang,
      t,
    }),
    [lang, setLang, toggleLang, t]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}

// === Domain Localization Helpers ===

const CATEGORY_TITLE_EN: Record<string, string> = {
  sports: 'Sports',
  arabic: 'Arab Channels',
  mbc: 'MBC Group',
  documentary: 'Documentary',
  religious: 'Religious',
  news: 'News',
  turkish: 'Turkish Channels',
  kids: 'Kids Channels',
  custom: 'My Custom List',
};

export function getCategoryTitle(cat: CategoryInfo, lang: Language): string {
  if (lang === 'ar') return cat.titleAr;
  return CATEGORY_TITLE_EN[cat.id] || cat.titleEn || cat.titleAr;
}

const SUBGROUP_EN: Record<string, string> = {
  'الكل': 'All',
  'بي إن سبورت': 'beIN Sports',
  'الكأس': 'Al Kass',
  'ثمانية الرياضية': 'Thmanyah Sports',
  'السعودية الرياضية': 'KSA Sports',
  'ألوان سبورت': 'Alwan Sport',
  'أون تايم سبورت': 'ON Time Sports',
  'رياضة عربية': 'Arab Sports',
};

export function getSportsSubgroupLabel(group: string, lang: Language): string {
  if (lang === 'ar') return group;
  return SUBGROUP_EN[group] || group;
}

export function getChannelName(ch: Channel, lang: Language): string {
  if (lang === 'ar') return ch.nameAr;
  return ch.name || ch.nameAr;
}

const COUNTRY_NAME_EN_MAP = new Map<CountryCode, string>(
  ARAB_COUNTRIES.map((c) => [
    c.code,
    c.nameEn === 'UAE'
      ? 'UAE'
      : c.nameEn
          .toLowerCase()
          .replace(/\b\w/g, (m) => m.toUpperCase()),
  ])
);

export function getCountryName(
  code: CountryCode,
  fallbackAr: string,
  lang: Language
): string {
  if (lang === 'ar') return fallbackAr;
  return COUNTRY_NAME_EN_MAP.get(code) || fallbackAr;
}

const CONFED_EN: Record<Confederation | 'ALL' | 'ARAB', string> = {
  ALL: 'All',
  ARAB: 'Arab Teams (22)',
  CAF: 'CAF Africa',
  AFC: 'AFC Asia',
  UEFA: 'UEFA Europe',
  CONMEBOL: 'CONMEBOL South America',
  CONCACAF: 'CONCACAF North America',
  OFC: 'OFC Oceania',
};

const CONFED_AR: Record<Confederation | 'ALL' | 'ARAB', string> = {
  ALL: 'الكل',
  ARAB: 'العربية (22)',
  CAF: 'أفريقيا (CAF)',
  AFC: 'آسيا (AFC)',
  UEFA: 'أوروبا (UEFA)',
  CONMEBOL: 'أمريكا الجنوبية',
  CONCACAF: 'أمريكا الشمالية',
  OFC: 'أوقيانوسيا (OFC)',
};

export function getConfederationLabel(
  cid: Confederation | 'ALL' | 'ARAB',
  lang: Language
): string {
  return lang === 'en' ? CONFED_EN[cid] : CONFED_AR[cid];
}

const LEAGUE_AR_TO_EN: Record<string, string> = {
  'دوري أبطال أوروبا': 'UEFA Champions League',
  'دوري أبطال أفريقيا': 'CAF Champions League',
  'الدوري الإسباني': 'La Liga',
  'الدوري الإنجليزي الممتاز': 'Premier League',
  'الدوري الإيطالي': 'Serie A',
  'الدوري الألماني': 'Bundesliga',
  'الدوري الفرنسي': 'Ligue 1',
  'دوري روشن السعودي': 'Saudi Pro League',
  'الدوري الهولندي الممتاز': 'Eredivisie',
  'الدوري البرتغالي الممتاز': 'Primeira Liga',
  'الرابطة المحترفة الجزائرية': 'Algerian Ligue 1',
  'الدوري المصري الممتاز': 'Egyptian Premier League',
  'الدوري المغربي الاحترافي': 'Botola Pro',
  'الرابطة التونسية المحترفة': 'Tunisian Ligue 1',
  'كأس العالم': 'FIFA World Cup',
  'كأس أمم أفريقيا': 'AFCON',
  'دوري الأمم الأوروبية': 'UEFA Nations League',
  'كأس آسيا': 'AFC Asian Cup',
  'كوبا أمريكا': 'Copa América',
  'الكأس الذهبية': 'CONCACAF Gold Cup',
  'دوري أمم الكونكاكاف': 'CONCACAF Nations League',
  'تصفيات أمم أفريقيا': 'AFCON Qualifiers',
  'تصفيات كأس العالم (أوروبا)': 'World Cup Qualifiers (UEFA)',
  'تصفيات كأس العالم (أفريقيا)': 'World Cup Qualifiers (CAF)',
  'تصفيات كأس العالم (آسيا)': 'World Cup Qualifiers (AFC)',
  'تصفيات كأس العالم (أمريكا الجنوبية)': 'World Cup Qualifiers (CONMEBOL)',
  'تصفيات كأس العالم (الكونكاكاف)': 'World Cup Qualifiers (CONCACAF)',
  'تصفيات كأس العالم (أوقيانوسيا)': 'World Cup Qualifiers (OFC)',
  'مباراة دولية ودية': 'International Friendly',
  'مباريات دولية ودية': 'International Friendlies',
  'مباراة دولية': 'International Match',
  'الدرجة الأولى · إسبانيا': 'First Division · Spain',
  'الدرجة الممتازة · إنجلترا': 'Top Flight · England',
  'الدرجة الأولى · إيطاليا': 'First Division · Italy',
  'الدرجة الأولى · ألمانيا': 'First Division · Germany',
  'الممتاز · السعودية': 'Pro League · Saudi Arabia',
  'أندية · أوروبا': 'Clubs · Europe',
  'أندية · أفريقيا': 'Clubs · Africa',
  'القسم الأول · الجزائر': 'Division 1 · Algeria',
  'الدرجة الممتازة · مصر': 'Premier · Egypt',
  'البطولة الاحترافية · المغرب': 'Pro League · Morocco',
  'منتخبات · أوروبا 2026': 'National Teams · Europe 2026',
  'منتخبات · البطولة العالمية': 'National Teams · World Championship',
  'منتخبات · أفريقيا': 'National Teams · Africa',
  'منتخبات · آسيا': 'National Teams · Asia',
  'منتخبات · أمريكا الجنوبية': 'National Teams · South America',
};

export function getLeagueName(leagueAr: string, lang: Language): string {
  if (lang === 'ar') return leagueAr;
  return LEAGUE_AR_TO_EN[leagueAr] || leagueAr;
}

const TEAM_AR_TO_EN: Record<string, string> = {
  'ريال مدريد': 'Real Madrid',
  'برشلونة': 'Barcelona',
  'أتلتيكو مدريد': 'Atlético Madrid',
  'ريال بيتيس': 'Real Betis',
  'إشبيلية': 'Sevilla',
  'ريال سوسيداد': 'Real Sociedad',
  'أتلتيك بيلباو': 'Athletic Club',
  'فياريال': 'Villarreal',
  'فالنسيا': 'Valencia',
  'إسبانيول': 'Espanyol',
  'أوساسونا': 'Osasuna',
  'سيلتا فيغو': 'Celta Vigo',
  'جيرونا': 'Girona',
  'ليفربول': 'Liverpool',
  'مانشستر سيتي': 'Manchester City',
  'مانشستر يونايتد': 'Manchester United',
  'أرسنال': 'Arsenal',
  'تشيلسي': 'Chelsea',
  'توتنهام هوتسبير': 'Tottenham Hotspur',
  'أستون فيلا': 'Aston Villa',
  'نيوكاسل يونايتد': 'Newcastle United',
  'برايتون': 'Brighton',
  'إيفرتون': 'Everton',
  'فولهام': 'Fulham',
  'وست هام يونايتد': 'West Ham',
  'باريس سان جيرمان': 'Paris Saint-Germain',
  'أولمبيك مارسيليا': 'Marseille',
  'أولمبيك ليون': 'Lyon',
  'موناكو': 'AS Monaco',
  'ليل': 'Lille',
  'بايرن ميونخ': 'Bayern Munich',
  'بوروسيا دورتموند': 'Borussia Dortmund',
  'باير ليفركوزن': 'Bayer Leverkusen',
  'لايبزيغ': 'RB Leipzig',
  'آينتراخت فرانكفورت': 'Eintracht Frankfurt',
  'فولفسبورغ': 'Wolfsburg',
  'إنتر ميلان': 'Inter Milan',
  'إي سي ميلان': 'AC Milan',
  'يوفنتوس': 'Juventus',
  'روما': 'AS Roma',
  'لاتسيو': 'Lazio',
  'نابولي': 'Napoli',
  'أتالانتا': 'Atalanta',
  'كومو': 'Como',
  'الهلال': 'Al Hilal',
  'النصر': 'Al Nassr',
  'الاتحاد': 'Al Ittihad',
  'الأهلي السعودي': 'Al Ahli',
  'الشباب': 'Al Shabab',
  'الأهلي المصري': 'Al Ahly',
  'الأهلي': 'Al Ahly',
  'الزمالك': 'Zamalek',
  'بيراميدز': 'Pyramids FC',
  'مولودية الجزائر': 'MC Alger',
  'شبيبة القبائل': 'JS Kabylie',
  'شباب بلوزداد': 'CR Belouizdad',
  'اتحاد العاصمة': 'USM Alger',
  'الوداد الرياضي': 'Wydad AC',
  'الرجاء الرياضي': 'Raja CA',
  'الترجي الرياضي': 'Espérance de Tunis',
  'السد القطري': 'Al Sadd',
  'الشمال القطري': 'Al Shamal',
  'إنتر ميامي': 'Inter Miami',
  'إسبانيا': 'Spain',
  'إنجلترا': 'England',
  'فرنسا': 'France',
  'ألمانيا': 'Germany',
  'إيطاليا': 'Italy',
  'الجزائر': 'Algeria',
  'المغرب': 'Morocco',
  'مصر': 'Egypt',
  'السعودية': 'Saudi Arabia',
  'تونس': 'Tunisia',
  'قطر': 'Qatar',
  'أوروبا': 'Europe',
  'أفريقيا': 'Africa',
  'آسيا': 'Asia',
  'العالم': 'World',
  'أمريكا الجنوبية': 'South America',
};

// Automatically index all 211 FIFA national teams Arabic -> English
for (const nt of FIFA_211_TEAMS) {
  if (!TEAM_AR_TO_EN[nt.nameAr]) {
    TEAM_AR_TO_EN[nt.nameAr] = nt.nameEn;
  }
  if (!TEAM_AR_TO_EN[nt.countryAr]) {
    TEAM_AR_TO_EN[nt.countryAr] = nt.nameEn;
  }
}

export function getTeamName(teamAr: string, lang: Language): string {
  if (lang === 'ar') return teamAr;
  return TEAM_AR_TO_EN[teamAr] || teamAr;
}

const CHANNEL_LABEL_AR_TO_EN: Record<string, string> = {
  'بي إن سبورت 1': 'beIN Sports 1',
  'بي إن سبورت 2': 'beIN Sports 2',
  'بي إن سبورت 3': 'beIN Sports 3',
  'بي إن سبورت 4': 'beIN Sports 4',
  'بي إن سبورت 5': 'beIN Sports 5',
  'بي إن سبورت 6': 'beIN Sports 6',
  'بي إن سبورت 7': 'beIN Sports 7',
  'بي إن سبورت 8': 'beIN Sports 8',
  'السعودية الرياضية 1': 'KSA Sports 1',
  'الرياضية المفتوحة': 'Open Sports',
  'القناة الرياضية': 'Sports Channel',
};

export function getBroadcastLabel(nameAr: string, lang: Language): string {
  if (lang === 'ar') return nameAr;
  return CHANNEL_LABEL_AR_TO_EN[nameAr] || nameAr;
}

export function formatMatchDayDate(
  dayOffset: MatchDayOffset,
  lang: Language
): string {
  const dt = new Date();
  dt.setDate(dt.getDate() + dayOffset);
  return dt.toLocaleDateString(lang === 'en' ? 'en-GB' : 'ar-DZ', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatLocalizedDate(
  iso: string | undefined,
  lang: Language,
  opts: Intl.DateTimeFormatOptions = {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }
): string {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString(lang === 'en' ? 'en-GB' : 'ar-DZ', opts);
  } catch {
    return iso.slice(0, 10);
  }
}
