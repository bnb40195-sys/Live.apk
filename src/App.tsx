import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Globe,
  Grid2x2,
  Home,
  LayoutGrid,
  List,
  Menu,
  Moon,
  Plus,
  Search,
  Settings2,
  SignalLow,
  Star,
  Sun,
  Tv,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import {
  getCategoryTitle,
  getCountryName,
  getSportsSubgroupLabel,
  useLanguage,
} from './i18n/LanguageContext';
import { useDataSaver, type DataSaverMode } from './context/DataSaverContext';
import { INITIAL_CHANNELS } from './data/channels';
import { CATEGORIES, SPORTS_SUBGROUPS } from './data/categories';
import { ARAB_COUNTRIES } from './data/countries';
import { MATCHES } from './data/matches';
import {
  DEFAULT_CUSTOM_SECTIONS,
  DEFAULT_LINKS,
  DEFAULT_NEWS,
  DEFAULT_RADIOS,
} from './data/defaultManageData';
import type {
  AppLinkItem,
  AppTab,
  CategoryId,
  CategoryInfo,
  Channel,
  CountryCode,
  FootballMatch,
  NewsItem,
  RadioStation,
  ViewMode,
} from './types/tv';
import { HomeView } from './components/HomeView';
import { CountriesView } from './components/CountriesView';
import { MatchesView } from './components/MatchesView';
import { MultiPlayerView } from './components/MultiPlayerView';
import { ManageHubView } from './components/ManageHubView';
import { ChannelCard } from './components/ChannelCard';
import { CountryFlag } from './components/CountryFlag';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { PlaylistModal } from './components/PlaylistModal';
import { ChannelFormModal } from './components/ChannelFormModal';
import { SectionFormModal } from './components/SectionFormModal';

const STORAGE_KEYS = {
  theme: 'mubashir_theme',
  favorites: 'mubashir_favorites',
  customChannels: 'mubashir_custom_channels',
  channelOverrides: 'mubashir_channel_overrides',
  deletedBuiltins: 'mubashir_deleted_builtins',
  customStreams: 'mubashir_custom_streams',
  customSections: 'mubashir_custom_sections',
  deletedBuiltinSections: 'mubashir_deleted_sections',
  matches: 'mubashir_matches_v3',
  radios: 'mubashir_radios',
  news: 'mubashir_news',
  links: 'mubashir_links',
  viewMode: 'mubashir_view_mode',
};

const BLOCKED_LEGACY_SECTION_RE = /(ssc|abu\s*dhabi|ad\s*sports|أبوظبي|ابوظبي)/i;

function isLegacyBlockedSection(sec: CategoryInfo): boolean {
  return (
    BLOCKED_LEGACY_SECTION_RE.test(sec.id) ||
    BLOCKED_LEGACY_SECTION_RE.test(sec.titleEn) ||
    BLOCKED_LEGACY_SECTION_RE.test(sec.titleAr)
  );
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const { lang, isEn, toggleLang, t } = useLanguage();
  const {
    mode: dataSaverMode,
    setMode: setDataSaverMode,
    toggleDataSaver,
    isLowDataActive,
    isOffline,
    networkInfo,
  } = useDataSaver();
  // Persisted preferences & user-managed content
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    return saved === 'light' ? 'light' : 'dark';
  });
  const [favorites, setFavorites] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.favorites, ['free-aljazeera-ar', 'bein-s-1', 'alkass-1'])
  );
  const [customSections, setCustomSections] = useState<CategoryInfo[]>(() =>
    readJson<CategoryInfo[]>(STORAGE_KEYS.customSections, DEFAULT_CUSTOM_SECTIONS).filter(
      (sec) => !isLegacyBlockedSection(sec)
    )
  );
  const [customChannels, setCustomChannels] = useState<Channel[]>(() =>
    readJson<Channel[]>(STORAGE_KEYS.customChannels, [])
  );
  const [channelOverrides, setChannelOverrides] = useState<Record<string, Channel>>(() =>
    readJson<Record<string, Channel>>(STORAGE_KEYS.channelOverrides, {})
  );
  const [deletedBuiltinIds, setDeletedBuiltinIds] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.deletedBuiltins, [])
  );
  const [deletedBuiltinSectionIds, setDeletedBuiltinSectionIds] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.deletedBuiltinSections, [])
  );
  const [customStreamMap, setCustomStreamMap] = useState<Record<string, string>>(() =>
    readJson<Record<string, string>>(STORAGE_KEYS.customStreams, {})
  );
  const [managedMatches, setManagedMatches] = useState<FootballMatch[]>(() =>
    readJson<FootballMatch[]>(STORAGE_KEYS.matches, MATCHES)
  );
  const [radios, setRadios] = useState<RadioStation[]>(() =>
    readJson<RadioStation[]>(STORAGE_KEYS.radios, DEFAULT_RADIOS)
  );
  const [newsItems, setNewsItems] = useState<NewsItem[]>(() =>
    readJson<NewsItem[]>(STORAGE_KEYS.news, DEFAULT_NEWS)
  );
  const [quickLinks, setQuickLinks] = useState<AppLinkItem[]>(() =>
    readJson<AppLinkItem[]>(STORAGE_KEYS.links, DEFAULT_LINKS)
  );
  const [viewMode, setViewMode] = useState<ViewMode>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.viewMode);
    return saved === 'list' ? 'list' : 'grid';
  });

  // Navigation state
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<CountryCode | null>(null);
  const [sportsSubGroup, setSportsSubGroup] = useState<string>('الكل');

  // Search, Drawer & Modals
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [playlistModalOpen, setPlaylistModalOpen] = useState(false);
  const [playingChannel, setPlayingChannel] = useState<Channel | null>(null);

  // Channel & Section Editor Modals
  const [channelFormState, setChannelFormState] = useState<{
    open: boolean;
    sectionId?: CategoryId;
    editingChannel?: Channel | null;
  }>({ open: false });
  const [sectionFormState, setSectionFormState] = useState<{
    open: boolean;
    editingSection?: CategoryInfo | null;
  }>({ open: false });

  // Sync localStorage
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.customSections, JSON.stringify(customSections));
  }, [customSections]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.customChannels, JSON.stringify(customChannels));
  }, [customChannels]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.channelOverrides, JSON.stringify(channelOverrides));
  }, [channelOverrides]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.deletedBuiltins, JSON.stringify(deletedBuiltinIds));
  }, [deletedBuiltinIds]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.deletedBuiltinSections,
      JSON.stringify(deletedBuiltinSectionIds)
    );
  }, [deletedBuiltinSectionIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.customStreams, JSON.stringify(customStreamMap));
  }, [customStreamMap]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.matches, JSON.stringify(managedMatches));
  }, [managedMatches]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.radios, JSON.stringify(radios));
  }, [radios]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.news, JSON.stringify(newsItems));
  }, [newsItems]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.links, JSON.stringify(quickLinks));
  }, [quickLinks]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.viewMode, viewMode);
  }, [viewMode]);

  const allSections = useMemo(
    () => [
      ...customSections.filter((s) => !isLegacyBlockedSection(s)),
      ...CATEGORIES.filter(
        (cat) => !deletedBuiltinSectionIds.includes(cat.id) && !isLegacyBlockedSection(cat)
      ),
    ],
    [customSections, deletedBuiltinSectionIds]
  );

  const allChannels = useMemo(() => {
    const builtins = INITIAL_CHANNELS.filter((c) => !deletedBuiltinIds.includes(c.id)).map(
      (c) => channelOverrides[c.id] || c
    );
    return [...customChannels, ...builtins];
  }, [customChannels, channelOverrides, deletedBuiltinIds]);

  const hasStreamFor = (ch: Channel) =>
    Boolean(
      customStreamMap[ch.id] ||
        ch.streamUrl ||
        ch.servers?.primary ||
        ch.servers?.hd ||
        ch.servers?.sd ||
        ch.servers?.low ||
        ch.servers?.backup1 ||
        ch.servers?.backup2
    );

  // Determine which channel list is displayed in drill-down views or search
  const isSearchActive = searchOpen && searchQuery.trim().length > 0;

  const displayedChannels = useMemo(() => {
    let base: Channel[] = [];

    if (isSearchActive) {
      const q = searchQuery.trim().toLowerCase();
      base = allChannels.filter(
        (c) =>
          c.nameAr.toLowerCase().includes(q) ||
          c.name.toLowerCase().includes(q) ||
          (c.country && c.country.toLowerCase().includes(q)) ||
          (c.subLabel && c.subLabel.toLowerCase().includes(q))
      );
    } else if (selectedCountry) {
      base = allChannels.filter((c) => c.country === selectedCountry);
    } else if (selectedCategory && selectedCategory !== 'arabic') {
      base = allChannels.filter((c) => c.category === selectedCategory);
      if (selectedCategory === 'sports' && sportsSubGroup !== 'الكل') {
        base = base.filter((c) => c.subGroup === sportsSubGroup);
      }
    } else if (activeTab === 'favorites') {
      base = favorites
        .map((id) => allChannels.find((c) => c.id === id))
        .filter((c): c is Channel => Boolean(c));
    }

    return base;
  }, [
    isSearchActive,
    searchQuery,
    selectedCountry,
    selectedCategory,
    sportsSubGroup,
    activeTab,
    favorites,
    allChannels,
  ]);

  const handlePlayChannel = (channel: Channel) => {
    setPlayingChannel(channel);
  };

  const handleWatchChannelById = (channelId: string) => {
    const found = allChannels.find((c) => c.id === channelId);
    if (found) handlePlayChannel(found);
  };

  const handleToggleFavorite = (channelId: string) => {
    setFavorites((prev) =>
      prev.includes(channelId) ? prev.filter((id) => id !== channelId) : [channelId, ...prev]
    );
  };

  const handleSaveStreamUrl = (channelId: string, url: string) => {
    setCustomStreamMap((prev) => ({ ...prev, [channelId]: url }));
  };

  const handleImportChannels = (imported: Channel[]) => {
    setCustomChannels((prev) => [...imported, ...prev]);
    setSelectedCategory('custom');
    setSelectedCountry(null);
    setActiveTab('home');
  };

  // Channel CRUD from form modal
  const handleSaveChannel = (saved: Channel) => {
    const isExistingCustom = customChannels.some((c) => c.id === saved.id);
    const isBuiltin = INITIAL_CHANNELS.some((c) => c.id === saved.id);

    if (isExistingCustom) {
      setCustomChannels((prev) => prev.map((c) => (c.id === saved.id ? saved : c)));
    } else if (isBuiltin) {
      setChannelOverrides((prev) => ({ ...prev, [saved.id]: saved }));
    } else {
      setCustomChannels((prev) => [saved, ...prev]);
    }
    setChannelFormState({ open: false });
  };

  const handleDeleteChannel = (channelId: string) => {
    const isBuiltin = INITIAL_CHANNELS.some((c) => c.id === channelId);
    if (isBuiltin) {
      setDeletedBuiltinIds((prev) => (prev.includes(channelId) ? prev : [...prev, channelId]));
    } else {
      setCustomChannels((prev) => prev.filter((c) => c.id !== channelId));
    }
    setFavorites((prev) => prev.filter((id) => id !== channelId));
    if (playingChannel?.id === channelId) setPlayingChannel(null);
  };

  // Section CRUD
  const handleSaveSection = (saved: CategoryInfo) => {
    setCustomSections((prev) => {
      const exists = prev.some((s) => s.id === saved.id);
      return exists ? prev.map((s) => (s.id === saved.id ? saved : s)) : [saved, ...prev];
    });
    setSectionFormState({ open: false });
  };

  const handleDeleteSection = (sectionId: CategoryId) => {
    const isBuiltin = CATEGORIES.some((c) => c.id === sectionId);
    if (isBuiltin) {
      setDeletedBuiltinSectionIds((prev) =>
        prev.includes(sectionId) ? prev : [...prev, sectionId]
      );
    } else {
      setCustomSections((prev) => prev.filter((s) => s.id !== sectionId));
      setCustomChannels((prev) => prev.filter((c) => c.category !== sectionId));
    }
    if (selectedCategory === sectionId) {
      setSelectedCategory(null);
      setActiveTab('home');
    }
  };

  const handleRestoreBuiltinSections = () => {
    setDeletedBuiltinSectionIds([]);
  };

  // Matches CRUD
  const handleSaveMatch = (match: FootballMatch) => {
    setManagedMatches((prev) => {
      const exists = prev.some((m) => m.id === match.id);
      return exists ? prev.map((m) => (m.id === match.id ? match : m)) : [match, ...prev];
    });
  };

  const handleDeleteMatch = (matchId: string) => {
    setManagedMatches((prev) => prev.filter((m) => m.id !== matchId));
  };

  // Radios CRUD
  const handleSaveRadio = (radio: RadioStation) => {
    setRadios((prev) => [radio, ...prev]);
  };

  const handleDeleteRadio = (radioId: string) => {
    setRadios((prev) => prev.filter((r) => r.id !== radioId));
  };

  // News/Articles CRUD
  const handleSaveNews = (item: NewsItem) => {
    setNewsItems((prev) => [item, ...prev]);
  };

  const handleDeleteNews = (itemId: string) => {
    setNewsItems((prev) => prev.filter((n) => n.id !== itemId));
  };

  // Links CRUD
  const handleSaveLink = (lnk: AppLinkItem) => {
    setQuickLinks((prev) => [lnk, ...prev]);
  };

  const handleDeleteLink = (linkId: string) => {
    setQuickLinks((prev) => prev.filter((l) => l.id !== linkId));
  };

  // Backup Export / Import
  const handleExportBackup = () => {
    const payload = {
      version: 1,
      customSections,
      deletedBuiltinSectionIds,
      customChannels,
      channelOverrides,
      customStreamMap,
      managedMatches,
      radios,
      newsItems,
      quickLinks,
      favorites,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mubashir-tv-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (jsonText: string): boolean => {
    try {
      const data = JSON.parse(jsonText);
      if (Array.isArray(data.customSections)) setCustomSections(data.customSections);
      if (Array.isArray(data.deletedBuiltinSectionIds)) {
        setDeletedBuiltinSectionIds(data.deletedBuiltinSectionIds);
      }
      if (Array.isArray(data.customChannels)) setCustomChannels(data.customChannels);
      if (data.channelOverrides && typeof data.channelOverrides === 'object') {
        setChannelOverrides(data.channelOverrides);
      }
      if (data.customStreamMap && typeof data.customStreamMap === 'object') {
        setCustomStreamMap(data.customStreamMap);
      }
      if (Array.isArray(data.managedMatches)) setManagedMatches(data.managedMatches);
      if (Array.isArray(data.radios)) setRadios(data.radios);
      if (Array.isArray(data.newsItems)) setNewsItems(data.newsItems);
      if (Array.isArray(data.quickLinks)) setQuickLinks(data.quickLinks);
      if (Array.isArray(data.favorites)) setFavorites(data.favorites);
      return true;
    } catch {
      return false;
    }
  };

  const handleOpenCategory = (catId: CategoryId) => {
    setSearchOpen(false);
    setSearchQuery('');
    setSportsSubGroup('الكل');
    if (catId === 'arabic') {
      setSelectedCategory('arabic');
      setSelectedCountry(null);
      setActiveTab('arabic');
    } else {
      setSelectedCategory(catId);
      setSelectedCountry(null);
      setActiveTab('home');
    }
  };

  const handleSelectCountry = (code: CountryCode) => {
    setSelectedCountry(code);
    setSelectedCategory('arabic');
    setViewMode('grid');
  };

  const handleTabChange = (tab: AppTab) => {
    setActiveTab(tab);
    setSearchOpen(false);
    setSearchQuery('');
    setSportsSubGroup('الكل');
    if (tab === 'arabic') {
      setSelectedCategory('arabic');
      setSelectedCountry(null);
    } else {
      setSelectedCategory(null);
      setSelectedCountry(null);
    }
  };

  const handleBack = () => {
    if (searchOpen) {
      setSearchOpen(false);
      setSearchQuery('');
      return;
    }
    if (selectedCountry) {
      setSelectedCountry(null);
      setSelectedCategory('arabic');
      setActiveTab('arabic');
      return;
    }
    if (selectedCategory) {
      setSelectedCategory(null);
      setActiveTab('home');
    }
  };

  const showBackButton = Boolean(selectedCountry || (selectedCategory && selectedCategory !== 'arabic'));

  const currentCountryInfo = selectedCountry
    ? ARAB_COUNTRIES.find((c) => c.code === selectedCountry)
    : null;
  const currentCategoryInfo =
    selectedCategory && selectedCategory !== 'arabic'
      ? allSections.find((c) => c.id === selectedCategory)
      : null;

  const isChannelListView =
    isSearchActive ||
    Boolean(selectedCountry) ||
    Boolean(selectedCategory && selectedCategory !== 'arabic') ||
    activeTab === 'favorites';

  const headerTitle = isSearchActive
    ? t('بحث القنوات', 'Search Channels')
    : currentCountryInfo
      ? getCountryName(currentCountryInfo.code, currentCountryInfo.nameAr, lang)
      : currentCategoryInfo
        ? getCategoryTitle(currentCategoryInfo, lang)
        : activeTab === 'arabic'
          ? t('القنوات العربية', 'Arab Channels')
          : activeTab === 'matches'
            ? t('مباريات اليوم', "Today's Matches")
            : activeTab === 'multiplayer'
              ? t('مشغل متعدد', 'Multi-Player')
              : activeTab === 'manage'
                ? t('الإدارة', 'Manage')
                : activeTab === 'favorites'
                  ? t('المفضلة', 'Favorites')
                  : t('مباشر', 'Mubashir');

  const BackArrowIcon = isEn ? ArrowLeft : ArrowRight;

  const relatedChannels = playingChannel
    ? isChannelListView && displayedChannels.length > 0
      ? displayedChannels
      : allChannels.filter(
          (c) =>
            (playingChannel.country && c.country === playingChannel.country) ||
            c.category === playingChannel.category
        )
    : [];

  return (
    <div className="min-h-screen flex flex-col bg-[#eef3f8] dark:bg-[#071422] text-slate-900 dark:text-slate-100">
      {/* Sticky Top App Bar (compact 56px) */}
      <header className="sticky top-0 z-30 h-14 bg-[#0b58b3] dark:bg-[#092b52] text-white shadow-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto h-full px-3 sm:px-6 flex items-center justify-between gap-4">
          {/* Zone 1: Back/Menu + Wordmark */}
          <div className="flex items-center gap-2 min-w-0 shrink-0">
            {showBackButton ? (
              <button
                type="button"
                onClick={handleBack}
                className="min-w-[40px] min-h-[40px] rounded-xl hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
                aria-label={t('رجوع', 'Back')}
              >
                <BackArrowIcon className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="min-w-[40px] min-h-[40px] rounded-xl hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
                aria-label={t('القائمة', 'Menu')}
              >
                <Menu className="w-5 h-5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => handleTabChange('home')}
              className="font-display font-extrabold text-lg tracking-tight whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2"
            >
              <span className="md:hidden truncate max-w-[160px]">{headerTitle}</span>
              <span className="hidden md:inline">{t('مباشر', 'Mubashir')}</span>
            </button>
          </div>

          {/* Zone 2: Desktop primary nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-display font-semibold text-blue-100/90">
            {(
              [
                { id: 'home', label: t('الرئيسية', 'Home') },
                { id: 'arabic', label: t('القنوات العربية', 'Arab Channels') },
                { id: 'matches', label: t('المباريات', 'Matches') },
                { id: 'multiplayer', label: t('مشغل متعدد', 'Multi-Player') },
                { id: 'manage', label: t('الإدارة', 'Manage') },
                { id: 'favorites', label: t('المفضلة', 'Favorites') },
              ] as const
            ).map((nav) => {
              const active =
                activeTab === nav.id &&
                !isSearchActive &&
                !(nav.id === 'home' && selectedCategory && selectedCategory !== 'arabic');
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => handleTabChange(nav.id)}
                  className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                    active ? 'text-white border-[#e5a93b]' : 'border-transparent hover:text-white'
                  }`}
                >
                  {nav.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Data Saver + Language Switcher + Multi-Player + Search + Theme Toggle */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={toggleDataSaver}
              className={`min-w-[38px] h-9 px-2 rounded-xl flex items-center justify-center gap-1 transition-colors cursor-pointer shrink-0 ${
                isOffline
                  ? 'bg-rose-500/25 text-rose-200 border border-rose-400/50'
                  : isLowDataActive
                    ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/50'
                    : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
              aria-label={t('وضع الإنترنت الضعيف وبيانات الهاتف', 'Weak internet & mobile data mode')}
              title={
                isOffline
                  ? t('لا يوجد اتصال بالإنترنت', 'Offline')
                  : isLowDataActive
                    ? t('وضع توفير البيانات والإنترنت الضعيف مفعّل', 'Low data & weak internet mode active')
                    : t('تفعيل وضع توفير البيانات والإنترنت الضعيف', 'Enable low data & weak internet mode')
              }
            >
              {isOffline ? (
                <WifiOff className="w-4 h-4" />
              ) : isLowDataActive ? (
                <SignalLow className="w-4 h-4" />
              ) : (
                <Wifi className="w-4 h-4" />
              )}
              <span className="hidden lg:inline font-display font-bold text-[11px]">
                {isOffline
                  ? t('غير متصل', 'Offline')
                  : isLowDataActive
                    ? t('بيانات منخفضة', 'Data Saver')
                    : t('عادي', 'Standard')}
              </span>
            </button>
            <button
              type="button"
              onClick={toggleLang}
              className="h-9 px-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-display font-bold text-[11px] flex items-center gap-1 transition-colors cursor-pointer shrink-0"
              aria-label={t('تغيير اللغة إلى الإنجليزية', 'Switch language to Arabic')}
              title={t('تغيير اللغة إلى الإنجليزية', 'Switch language to Arabic')}
            >
              <Globe className="w-3.5 h-3.5 text-[#e5a93b]" />
              <span>{isEn ? 'عربي' : 'EN'}</span>
            </button>
            <button
              type="button"
              onClick={() => handleTabChange('multiplayer')}
              className={`md:hidden min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                activeTab === 'multiplayer' && !isSearchActive
                  ? 'bg-white/20 text-[#e5a93b]'
                  : 'hover:bg-white/15'
              }`}
              aria-label={t('مشغل متعدد', 'Multi-Player')}
              title={t('مشغل متعدد', 'Multi-Player')}
            >
              <Grid2x2 className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setSearchOpen((v) => !v);
                if (searchOpen) setSearchQuery('');
              }}
              className={`min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                searchOpen ? 'bg-white/20 text-[#e5a93b]' : 'hover:bg-white/15'
              }`}
              aria-label={t('بحث عن قناة', 'Search channels')}
            >
              {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => setTheme((th) => (th === 'dark' ? 'light' : 'dark'))}
              className="min-w-[40px] min-h-[40px] rounded-xl hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
              aria-label={theme === 'dark' ? t('الوضع النهاري', 'Light mode') : t('الوضع الليلي', 'Dark mode')}
              title={theme === 'dark' ? t('الوضع النهاري', 'Light mode') : t('الوضع الليلي', 'Dark mode')}
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-[#e5a93b]" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="bg-white dark:bg-[#0c2036] border-b border-slate-200 dark:border-slate-700/70 sticky top-14 z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-2">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="search"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t(
                'ابحث عن قناة (مثال: بي إن سبورت، الجزيرة، إم بي سي، الجزائر، أون تايم...)',
                'Search channels (e.g. beIN Sports, Al Jazeera, MBC, Algeria, ON Sport...)'
              )}
              className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white px-2 py-1 cursor-pointer"
              >
                {t('مسح', 'Clear')}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 pt-5 pb-20 md:pb-10">
        {!isChannelListView && activeTab === 'home' && (
          <HomeView
            sections={allSections}
            channels={allChannels}
            onOpenCategory={handleOpenCategory}
            onOpenManage={() => handleTabChange('manage')}
          />
        )}

        {!isChannelListView && activeTab === 'arabic' && (
          <CountriesView channels={allChannels} onSelectCountry={handleSelectCountry} />
        )}

        {!isChannelListView && activeTab === 'matches' && (
          <MatchesView matches={managedMatches} onWatchChannelById={handleWatchChannelById} />
        )}

        {!isChannelListView && activeTab === 'multiplayer' && (
          <MultiPlayerView channels={allChannels} customStreamMap={customStreamMap} />
        )}

        {!isChannelListView && activeTab === 'manage' && (
          <ManageHubView
            allSections={allSections}
            channels={allChannels}
            matches={managedMatches}
            radios={radios}
            newsItems={newsItems}
            links={quickLinks}
            onPlayChannel={handlePlayChannel}
            onOpenAddChannel={(sectionId) =>
              setChannelFormState({ open: true, sectionId, editingChannel: null })
            }
            onOpenEditChannel={(ch) =>
              setChannelFormState({ open: true, sectionId: ch.category, editingChannel: ch })
            }
            onDeleteChannel={handleDeleteChannel}
            onOpenAddSection={() => setSectionFormState({ open: true, editingSection: null })}
            onOpenEditSection={(sec) => setSectionFormState({ open: true, editingSection: sec })}
            onDeleteSection={handleDeleteSection}
            deletedBuiltinSectionCount={deletedBuiltinSectionIds.length}
            onRestoreBuiltinSections={handleRestoreBuiltinSections}
            onSaveMatch={handleSaveMatch}
            onDeleteMatch={handleDeleteMatch}
            onSaveRadio={handleSaveRadio}
            onDeleteRadio={handleDeleteRadio}
            onSaveNews={handleSaveNews}
            onDeleteNews={handleDeleteNews}
            onSaveLink={handleSaveLink}
            onDeleteLink={handleDeleteLink}
            onOpenPlaylistModal={() => setPlaylistModalOpen(true)}
            onExportBackup={handleExportBackup}
            onImportBackup={handleImportBackup}
          />
        )}

        {isChannelListView && (
          <section className="space-y-4">
            {/* Clean pure Arabic sub-header (no toolbar buttons from image 3) */}
            <div className="flex items-center gap-3 min-w-0">
              {currentCountryInfo && (
                <CountryFlag code={currentCountryInfo.code} className="w-11 h-8" />
              )}
              <div className="min-w-0">
                <h1 className="font-display font-extrabold text-xl text-slate-900 dark:text-white truncate">
                  {isSearchActive
                    ? t(`نتائج البحث عن "${searchQuery}"`, `Search results for "${searchQuery}"`)
                    : currentCountryInfo
                      ? getCountryName(currentCountryInfo.code, currentCountryInfo.nameAr, lang)
                      : currentCategoryInfo
                        ? getCategoryTitle(currentCategoryInfo, lang)
                        : t('القنوات المفضلة', 'Favorite Channels')}
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {isEn
                    ? `${displayedChannels.length} ${displayedChannels.length === 1 ? 'channel' : 'channels'}`
                    : `${displayedChannels.length} قناة`}
                </p>
              </div>
            </div>

            {/* Clean horizontal sub-filter bar strictly inside unified Sports section */}
            {!isSearchActive && selectedCategory === 'sports' && !selectedCountry && (
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {SPORTS_SUBGROUPS.map((group) => {
                  const active = sportsSubGroup === group;
                  return (
                    <button
                      key={group}
                      type="button"
                      onClick={() => setSportsSubGroup(group)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-display font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                        active
                          ? 'bg-[#165e85] dark:bg-[#0b58b3] text-white border-[#8cc5e3] dark:border-[#e5a93b]'
                          : 'bg-white dark:bg-[#0e2238] text-slate-700 dark:text-blue-100/80 border-slate-200 dark:border-slate-700/80 hover:border-[#165e85]'
                      }`}
                    >
                      {getSportsSubgroupLabel(group, lang)}
                    </button>
                  );
                })}
              </div>
            )}

            {displayedChannels.length === 0 ? (
              isSearchActive || activeTab === 'favorites' ? (
                <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                  {activeTab === 'favorites'
                    ? t('لا توجد قنوات في المفضلة بعد.', 'No favorite channels yet.')
                    : t('لا توجد قنوات مطابقة للبحث.', 'No matching channels found.')}
                </p>
              ) : null
            ) : (
              <div
                className={
                  viewMode === 'list'
                    ? 'grid grid-cols-1 md:grid-cols-2 gap-3'
                    : 'grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2.5 sm:gap-3'
                }
              >
                {displayedChannels.map((ch) => (
                  <ChannelCard
                    key={ch.id}
                    channel={ch}
                    viewMode={viewMode}
                    isFavorite={favorites.includes(ch.id)}
                    hasStream={hasStreamFor(ch)}
                    onPlay={handlePlayChannel}
                    onToggleFavorite={handleToggleFavorite}
                    onDeleteCustom={
                      ch.id.startsWith('m3u-') || ch.id.startsWith('custom-')
                        ? handleDeleteChannel
                        : undefined
                    }
                  />
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Mobile Fixed Bottom Navigation Bar (4 tabs, compact 56px + safe area) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-[#092b52]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-700/70 pb-safe">
        <div className="grid grid-cols-4 h-14">
          {(
            [
              { id: 'home', label: t('الرئيسية', 'Home'), icon: Home },
              { id: 'matches', label: t('المباريات', 'Matches'), icon: CalendarDays },
              { id: 'manage', label: t('الإدارة', 'Manage'), icon: Settings2 },
              { id: 'favorites', label: t('المفضلة', 'Favorites'), icon: Star },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id && !isSearchActive;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleTabChange(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-display font-bold transition-colors cursor-pointer ${
                  active
                    ? 'text-[#0b58b3] dark:text-[#e5a93b]'
                    : 'text-slate-500 dark:text-blue-100/70'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Side Menu Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-white dark:bg-[#0b1b2e] h-full shadow-2xl flex flex-col">
            <div className="px-5 py-5 bg-[#0b58b3] dark:bg-[#092b52] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Tv className="w-6 h-6 text-[#e5a93b]" />
                <span className="font-display font-extrabold text-lg">{t('مباشر', 'Mubashir')}</span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-2 rounded-lg hover:bg-white/15 cursor-pointer"
                aria-label={t('إغلاق القائمة', 'Close menu')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 p-4 space-y-2 overflow-y-auto">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  handleTabChange('multiplayer');
                }}
                className="w-full px-4 py-3 rounded-xl bg-cyan-600/15 hover:bg-cyan-600/25 text-cyan-700 dark:text-cyan-300 font-display font-bold text-sm flex items-center gap-3 cursor-pointer"
              >
                <Grid2x2 className="w-5 h-5" />
                {t('مشغل متعدد (2–5 شاشات)', 'Multi-Player (2–5 screens)')}
              </button>

              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  handleTabChange('manage');
                }}
                className="w-full px-4 py-3 rounded-xl bg-emerald-600/15 hover:bg-emerald-600/25 text-emerald-700 dark:text-emerald-400 font-display font-bold text-sm flex items-center gap-3 cursor-pointer"
              >
                <Settings2 className="w-5 h-5" />
                {t('لوحة الإدارة والأقسام', 'Manage Hub & Sections')}
              </button>

              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  setChannelFormState({ open: true, editingChannel: null });
                }}
                className="w-full px-4 py-3 rounded-xl bg-[#e5a93b]/15 hover:bg-[#e5a93b]/25 text-slate-900 dark:text-[#e5a93b] font-display font-bold text-sm flex items-center gap-3 cursor-pointer"
              >
                <Plus className="w-5 h-5" />
                {t('إضافة قناة بروابط متعددة', 'Add multi-server channel')}
              </button>

              <div className="p-3 rounded-xl bg-slate-100 dark:bg-white/5 space-y-2">
                <div className="flex items-center justify-between gap-2 text-slate-800 dark:text-slate-100">
                  <span className="flex items-center gap-2 font-display font-bold text-sm">
                    {isOffline ? (
                      <WifiOff className="w-4 h-4 text-rose-500" />
                    ) : isLowDataActive ? (
                      <SignalLow className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Wifi className="w-4 h-4 text-sky-500" />
                    )}
                    {t('الإنترنت الضعيف وبيانات الهاتف', 'Weak Internet & Mobile Data')}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isOffline
                    ? t('لا يوجد اتصال بالإنترنت حاليًا', 'Currently offline')
                    : isLowDataActive
                      ? networkInfo.isCellular
                        ? t('مفعّل لتقليل استهلاك بيانات الهاتف', 'Active to save mobile data')
                        : t('مفعّل لتشغيل البث بثبات مع الإنترنت الضعيف', 'Active for stable low-bandwidth playback')
                      : t('البث بالجودة الكاملة العادية', 'Streaming in standard quality')}
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 'auto', label: t('تلقائي', 'Auto') },
                      { id: 'on', label: t('مفعّل', 'On') },
                      { id: 'off', label: t('إيقاف', 'Off') },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDataSaverMode(opt.id as DataSaverMode)}
                      className={`py-1.5 rounded-lg text-[11px] font-display font-bold cursor-pointer transition-colors ${
                        dataSaverMode === opt.id
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-white dark:bg-[#0d1f33] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/70'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={toggleLang}
                className="w-full px-4 py-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-800 dark:text-slate-100 font-display font-semibold text-sm flex items-center justify-between cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-[#e5a93b]" />
                  {t('اللغة', 'Language')}
                </span>
                <span className="text-xs font-bold text-[#0b58b3] dark:text-[#e5a93b]">
                  {isEn ? 'English → العربية' : 'العربية → English'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setTheme((th) => (th === 'dark' ? 'light' : 'dark'));
                }}
                className="w-full px-4 py-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-800 dark:text-slate-100 font-display font-semibold text-sm flex items-center justify-between cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  {theme === 'dark' ? <Sun className="w-5 h-5 text-[#e5a93b]" /> : <Moon className="w-5 h-5" />}
                  {t('المظهر', 'Appearance')}
                </span>
                <span className="text-xs text-slate-500">
                  {theme === 'dark' ? t('داكن', 'Dark') : t('فاتح', 'Light')}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setViewMode((m) => (m === 'grid' ? 'list' : 'grid'));
                }}
                className="w-full px-4 py-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-800 dark:text-slate-100 font-display font-semibold text-sm flex items-center justify-between cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  {viewMode === 'grid' ? <LayoutGrid className="w-5 h-5" /> : <List className="w-5 h-5" />}
                  {t('عرض القنوات', 'Channel Layout')}
                </span>
                <span className="text-xs text-slate-500">
                  {viewMode === 'grid' ? t('شبكي', 'Grid') : t('قائمة ذهبية', 'Gold List')}
                </span>
              </button>

              <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800 space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    setPlaylistModalOpen(true);
                  }}
                  className={`w-full px-4 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-sm font-display font-semibold cursor-pointer ${
                    isEn ? 'text-left' : 'text-right'
                  }`}
                >
                  {t('استيراد ملف / رابط M3U', 'Import M3U File / URL')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleOpenCategory('sports');
                    setDrawerOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-sm font-display font-semibold cursor-pointer ${
                    isEn ? 'text-left' : 'text-right'
                  }`}
                >
                  {t('رياضة', 'Sports')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleOpenCategory('news');
                    setDrawerOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-sm font-display font-semibold cursor-pointer ${
                    isEn ? 'text-left' : 'text-right'
                  }`}
                >
                  {t('القنوات الإخبارية', 'News')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleOpenCategory('documentary');
                    setDrawerOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-sm font-display font-semibold cursor-pointer ${
                    isEn ? 'text-left' : 'text-right'
                  }`}
                >
                  {t('القنوات الوثائقية', 'Documentary')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleOpenCategory('religious');
                    setDrawerOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-sm font-display font-semibold cursor-pointer ${
                    isEn ? 'text-left' : 'text-right'
                  }`}
                >
                  {t('القنوات الدينية', 'Religious')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleOpenCategory('custom');
                    setDrawerOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-sm font-display font-semibold cursor-pointer ${
                    isEn ? 'text-left' : 'text-right'
                  }`}
                >
                  {t(`قائمتي الخاصة (${customChannels.length})`, `My Custom List (${customChannels.length})`)}
                </button>
              </div>
            </div>

            <div className="p-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 leading-relaxed">
              {t(
                'جميع الأقسام والقنوات والروابط المضافة تُحفظ محليًا على جهازك مع إمكانية التصدير والاستيراد.',
                'All sections, channels, and stream links are saved locally on your device with backup export and import.'
              )}
            </div>
          </aside>
        </div>
      )}

      {/* Video Player Modal */}
      {playingChannel && (
        <VideoPlayerModal
          channel={playingChannel}
          relatedChannels={relatedChannels}
          customStreamUrl={customStreamMap[playingChannel.id]}
          isFavorite={favorites.includes(playingChannel.id)}
          onToggleFavorite={handleToggleFavorite}
          onSaveStreamUrl={handleSaveStreamUrl}
          onSelectChannel={handlePlayChannel}
          onClose={() => setPlayingChannel(null)}
        />
      )}

      {/* M3U Playlist Importer Modal */}
      {playlistModalOpen && (
        <PlaylistModal
          onImportChannels={handleImportChannels}
          onAddSingleChannel={handleSaveChannel}
          onClose={() => setPlaylistModalOpen(false)}
        />
      )}

      {/* Add/Edit Channel Form Modal (Multi-server links) */}
      {channelFormState.open && (
        <ChannelFormModal
          sections={allSections}
          initialSectionId={channelFormState.sectionId}
          editingChannel={channelFormState.editingChannel}
          onSave={handleSaveChannel}
          onClose={() => setChannelFormState({ open: false })}
        />
      )}

      {/* Add/Edit Section Form Modal */}
      {sectionFormState.open && (
        <SectionFormModal
          editingSection={sectionFormState.editingSection}
          onSave={handleSaveSection}
          onClose={() => setSectionFormState({ open: false })}
        />
      )}
    </div>
  );
}
