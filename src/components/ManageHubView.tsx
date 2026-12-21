import { useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  Download,
  ExternalLink,
  FileText,
  Link2,
  Newspaper,
  Pause,
  Pencil,
  Play,
  Plus,
  Radio,
  Trash2,
  Tv,
  Upload,
} from 'lucide-react';
import type {
  AppLinkItem,
  CategoryId,
  CategoryInfo,
  Channel,
  FootballMatch,
  MatchDayOffset,
  MatchStatus,
  NewsItem,
  RadioStation,
} from '../types/tv';
import { ChannelLogo } from './ChannelLogo';

type ManageSubPage =
  | 'hub'
  | 'channels'
  | 'matches'
  | 'radios'
  | 'news'
  | 'articles'
  | 'links';

interface ManageHubViewProps {
  allSections: CategoryInfo[];
  channels: Channel[];
  matches: FootballMatch[];
  radios: RadioStation[];
  newsItems: NewsItem[];
  links: AppLinkItem[];
  onPlayChannel: (channel: Channel) => void;
  onOpenAddChannel: (sectionId?: CategoryId) => void;
  onOpenEditChannel: (channel: Channel) => void;
  onDeleteChannel: (channelId: string) => void;
  onOpenAddSection: () => void;
  onOpenEditSection: (section: CategoryInfo) => void;
  onDeleteSection: (sectionId: CategoryId) => void;
  deletedBuiltinSectionCount: number;
  onRestoreBuiltinSections: () => void;
  onSaveMatch: (match: FootballMatch) => void;
  onDeleteMatch: (matchId: string) => void;
  onSaveRadio: (radio: RadioStation) => void;
  onDeleteRadio: (radioId: string) => void;
  onSaveNews: (item: NewsItem) => void;
  onDeleteNews: (itemId: string) => void;
  onSaveLink: (link: AppLinkItem) => void;
  onDeleteLink: (linkId: string) => void;
  onOpenPlaylistModal: () => void;
  onExportBackup: () => void;
  onImportBackup: (jsonText: string) => boolean;
}

export function ManageHubView({
  allSections,
  channels,
  matches,
  radios,
  newsItems,
  links,
  onPlayChannel,
  onOpenAddChannel,
  onOpenEditChannel,
  onDeleteChannel,
  onOpenAddSection,
  onOpenEditSection,
  onDeleteSection,
  deletedBuiltinSectionCount,
  onRestoreBuiltinSections,
  onSaveMatch,
  onDeleteMatch,
  onSaveRadio,
  onDeleteRadio,
  onSaveNews,
  onDeleteNews,
  onSaveLink,
  onDeleteLink,
  onOpenPlaylistModal,
  onExportBackup,
  onImportBackup,
}: ManageHubViewProps) {
  const [subPage, setSubPage] = useState<ManageSubPage>('hub');
  const [showAllBuiltins, setShowAllBuiltins] = useState(true);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [backupNotice, setBackupNotice] = useState<string | null>(null);

  // Audio player for radio stations
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playingRadioId, setPlayingRadioId] = useState<string | null>(null);

  // Inline match form state
  const [editingMatchId, setEditingMatchId] = useState<string | null>(null);
  const [mHome, setMHome] = useState('');
  const [mAway, setMAway] = useState('');
  const [mLeague, setMLeague] = useState('دوري أبطال أوروبا');
  const [mTime, setMTime] = useState('21:00');
  const [mDayOffset, setMDayOffset] = useState<MatchDayOffset>(0);
  const [mStatus, setMStatus] = useState<MatchStatus>('upcoming');
  const [mHomeScore, setMHomeScore] = useState('');
  const [mAwayScore, setMAwayScore] = useState('');
  const [mMinute, setMMinute] = useState('');
  const [mChannelId, setMChannelId] = useState(channels[0]?.id || 'bein-s-1');
  const [mCommentator, setMCommentator] = useState('');

  // Inline radio form state
  const [rName, setRName] = useState('');
  const [rFreq, setRFreq] = useState('');
  const [rUrl, setRUrl] = useState('');

  // Inline news/article form state
  const [nTitle, setNTitle] = useState('');
  const [nBody, setNBody] = useState('');

  // Inline link form state
  const [lTitle, setLTitle] = useState('');
  const [lUrl, setLUrl] = useState('');
  const [lDesc, setLDesc] = useState('');

  const handleToggleRadio = (station: RadioStation) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playingRadioId === station.id) {
      audio.pause();
      setPlayingRadioId(null);
    } else {
      audio.src = station.streamUrl;
      audio
        .play()
        .then(() => setPlayingRadioId(station.id))
        .catch(() => setPlayingRadioId(null));
    }
  };

  const resetMatchForm = () => {
    setEditingMatchId(null);
    setMHome('');
    setMAway('');
    setMTime('21:00');
    setMStatus('upcoming');
    setMHomeScore('');
    setMAwayScore('');
    setMMinute('');
    setMCommentator('');
  };

  const handleEditMatchClick = (m: FootballMatch) => {
    setEditingMatchId(m.id);
    setMHome(m.homeTeam);
    setMAway(m.awayTeam);
    setMLeague(m.league);
    setMTime(m.time);
    setMDayOffset(m.dayOffset);
    setMStatus(m.status);
    setMHomeScore(m.homeScore !== undefined ? String(m.homeScore) : '');
    setMAwayScore(m.awayScore !== undefined ? String(m.awayScore) : '');
    setMMinute(m.minute !== undefined ? String(m.minute) : '');
    setMChannelId(m.channelId);
    setMCommentator(m.commentator);
  };

  const handleMatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mHome.trim() || !mAway.trim()) return;
    const ch = channels.find((c) => c.id === mChannelId);
    const match: FootballMatch = {
      id: editingMatchId || `m-custom-${Date.now()}`,
      dayOffset: mDayOffset,
      league: mLeague.trim() || 'مباراة ودية',
      leagueShort: mLeague.trim().slice(0, 10),
      round: 'مباشر',
      homeTeam: mHome.trim(),
      awayTeam: mAway.trim(),
      homeColor: '#0b58b3',
      awayColor: '#c8102e',
      homeAbbr: mHome.trim().slice(0, 3),
      awayAbbr: mAway.trim().slice(0, 3),
      homeScore: mHomeScore !== '' ? Number(mHomeScore) : undefined,
      awayScore: mAwayScore !== '' ? Number(mAwayScore) : undefined,
      minute: mMinute !== '' ? Number(mMinute) : undefined,
      status: mStatus,
      time: mTime,
      channelId: mChannelId,
      channelName: ch?.nameAr || ch?.name || 'قناة',
      commentator: mCommentator.trim() || 'غير محدد',
      stadium: 'ملعب المباراة',
    };
    onSaveMatch(match);
    resetMatchForm();
  };

  const handleRadioSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rName.trim() || !rUrl.trim()) return;
    try {
      const parsed = new URL(rUrl.trim());
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return;
      onSaveRadio({
        id: `rad-${Date.now()}`,
        name: rName.trim(),
        frequency: rFreq.trim() || 'مباشر',
        streamUrl: rUrl.trim(),
      });
      setRName('');
      setRFreq('');
      setRUrl('');
    } catch {
      // ignore invalid URL
    }
  };

  const handleNewsSubmit = (e: React.FormEvent, kind: 'news' | 'article') => {
    e.preventDefault();
    if (!nTitle.trim() || !nBody.trim()) return;
    onSaveNews({
      id: `item-${Date.now()}`,
      title: nTitle.trim(),
      body: nBody.trim(),
      kind,
      createdAt: new Date().toISOString().slice(0, 10),
    });
    setNTitle('');
    setNBody('');
  };

  const handleLinkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lTitle.trim() || !lUrl.trim()) return;
    try {
      const parsed = new URL(lUrl.trim());
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return;
      onSaveLink({
        id: `lnk-${Date.now()}`,
        title: lTitle.trim(),
        url: lUrl.trim(),
        description: lDesc.trim() || undefined,
      });
      setLTitle('');
      setLUrl('');
      setLDesc('');
    } catch {
      // ignore invalid URL
    }
  };

  const handleBackupUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportBackup(String(reader.result || ''));
      setBackupNotice(
        ok ? 'تم استعادة النسخة الاحتياطية بنجاح.' : 'ملف النسخة الاحتياطية غير صالح.'
      );
      setTimeout(() => setBackupNotice(null), 3500);
    };
    reader.readAsText(file);
  };

  // Back header for sub-pages
  const renderSubHeader = (title: string) => (
    <div className="flex items-center justify-between gap-3 mb-4">
      <button
        type="button"
        onClick={() => {
          setSubPage('hub');
          setConfirmDeleteId(null);
        }}
        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white dark:bg-[#0e2238] border border-slate-200 dark:border-slate-700 text-sm font-display font-bold text-slate-800 dark:text-white hover:border-[#0b58b3] cursor-pointer"
      >
        <ArrowRight className="w-4 h-4" />
        العودة للإدارة
      </button>
      <h1 className="font-display font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white truncate">
        {title}
      </h1>
    </div>
  );

  // =========================================================================
  // HUB VIEW (Screenshot 4: 2-column management buttons grid)
  // =========================================================================
  if (subPage === 'hub') {
    const hubItems: {
      id: ManageSubPage | 'm3u';
      label: string;
      count: string;
      icon: React.ComponentType<{ className?: string }>;
      onClick: () => void;
    }[] = [
      {
        id: 'channels',
        label: 'إدارة القنوات والأقسام',
        count: `${allSections.length} قسم · ${channels.length} قناة`,
        icon: Tv,
        onClick: () => setSubPage('channels'),
      },
      {
        id: 'matches',
        label: 'إدارة المباريات',
        count: `${matches.length} مباراة`,
        icon: CalendarDays,
        onClick: () => setSubPage('matches'),
      },
      {
        id: 'news',
        label: 'الأخبار',
        count: `${newsItems.filter((n) => n.kind === 'news').length} خبر`,
        icon: Newspaper,
        onClick: () => setSubPage('news'),
      },
      {
        id: 'articles',
        label: 'المقالات',
        count: `${newsItems.filter((n) => n.kind === 'article').length} مقال`,
        icon: FileText,
        onClick: () => setSubPage('articles'),
      },
      {
        id: 'radios',
        label: 'إدارة الإذاعات',
        count: `${radios.length} إذاعة`,
        icon: Radio,
        onClick: () => setSubPage('radios'),
      },
      {
        id: 'links',
        label: 'موقعي والروابط',
        count: `${links.length} رابط`,
        icon: Link2,
        onClick: () => setSubPage('links'),
      },
      {
        id: 'm3u',
        label: 'استيراد M3U',
        count: 'ملف أو رابط خارجي',
        icon: Upload,
        onClick: onOpenPlaylistModal,
      },
    ];

    return (
      <div className="space-y-6 pb-10">
        <div className="space-y-1">
          <h1 className="font-display font-extrabold text-xl text-slate-900 dark:text-white">
            لوحة الإدارة والتخصيص
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            أضف الأقسام والقنوات وروابط السيرفرات المتعددة والمباريات والإذاعات واحفظ كل شيء على جهازك
          </p>
        </div>

        {/* 2-col mobile / 3-col desktop grid matching Screenshot 4 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {hubItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className="flex flex-col items-center justify-center gap-2 p-5 rounded-2xl bg-slate-200/80 dark:bg-[#0e2238] border border-slate-300/70 dark:border-slate-700/80 hover:border-[#0b58b3] dark:hover:border-[#e5a93b] hover:bg-white dark:hover:bg-[#14304f] transition-all text-center cursor-pointer min-h-[108px]"
              >
                <Icon className="w-6 h-6 text-[#0b58b3] dark:text-[#e5a93b]" />
                <span className="font-display font-bold text-sm text-slate-900 dark:text-white leading-snug">
                  {item.label}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Backup / Restore strip */}
        <div className="p-4 rounded-2xl bg-white dark:bg-[#0d2036] border border-slate-200 dark:border-slate-700/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">
              النسخ الاحتياطي للبيانات
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              صدّر أو استورد جميع أقسامك وقنواتك وروابطك بصيغة JSON
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onExportBackup}
              className="px-4 py-2 rounded-xl bg-[#0b58b3] hover:bg-[#0e68d1] text-white font-display font-bold text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              تصدير
            </button>
            <label className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-display font-bold text-xs flex items-center gap-1.5 cursor-pointer">
              <Upload className="w-4 h-4" />
              استيراد
              <input
                type="file"
                accept=".json,application/json"
                onChange={handleBackupUpload}
                className="sr-only"
              />
            </label>
          </div>
        </div>

        {backupNotice && (
          <p className="text-xs font-display font-semibold text-emerald-600 dark:text-emerald-400 text-center">
            {backupNotice}
          </p>
        )}
      </div>
    );
  }

  // =========================================================================
  // CHANNELS & SECTIONS MANAGER (Screenshot 3!)
  // =========================================================================
  if (subPage === 'channels') {
    const visibleSections = showAllBuiltins
      ? allSections
      : allSections.filter((s) => s.isCustom || s.id === 'custom' || s.id === 'sports');

    return (
      <div className="space-y-5 pb-12">
        {renderSubHeader('إدارة القنوات والأقسام')}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAllBuiltins(false)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-display font-bold cursor-pointer ${
                !showAllBuiltins
                  ? 'bg-[#0b58b3] text-white'
                  : 'bg-white dark:bg-[#0e2238] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              الأقسام المخصصة والرئيسية
            </button>
            <button
              type="button"
              onClick={() => setShowAllBuiltins(true)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-display font-bold cursor-pointer ${
                showAllBuiltins
                  ? 'bg-[#0b58b3] text-white'
                  : 'bg-white dark:bg-[#0e2238] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              كل الأقسام ({allSections.length})
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {deletedBuiltinSectionCount > 0 && (
              <button
                type="button"
                onClick={onRestoreBuiltinSections}
                className="px-3.5 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-700 dark:text-amber-300 font-display font-bold text-xs cursor-pointer"
              >
                استعادة الباقات المحذوفة ({deletedBuiltinSectionCount})
              </button>
            )}
            <button
              type="button"
              onClick={onOpenAddSection}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              إضافة قسم جديد
            </button>
          </div>
        </div>

        {/* Sections list matching Screenshot 3 */}
        <div className="space-y-5">
          {visibleSections.map((section) => {
            const secChannels = channels.filter((c) => c.category === section.id);
            const isDeletingSec = confirmDeleteId === `sec:${section.id}`;

            return (
              <div
                key={section.id}
                className="rounded-2xl bg-white dark:bg-[#0d2036] border border-slate-200 dark:border-slate-700/70 overflow-hidden"
              >
                {/* Section Header row with Green Add, Blue Edit, Red Delete */}
                <div className="p-4 bg-slate-50 dark:bg-[#0a1a2c] border-b border-slate-200 dark:border-slate-700/60 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="font-display font-extrabold text-base text-slate-900 dark:text-white truncate">
                      {section.titleAr}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      <span className="tabular-nums">{secChannels.length} قناة</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenAddChannel(section.id)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-xs flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      إضافة قناة
                    </button>
                    {section.isCustom && (
                      <button
                        type="button"
                        onClick={() => onOpenEditSection(section)}
                        className="px-3 py-1.5 rounded-lg bg-[#0b58b3] hover:bg-[#0e68d1] text-white font-display font-bold text-xs flex items-center gap-1 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        تعديل
                      </button>
                    )}
                    {isDeletingSec ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteSection(section.id);
                            setConfirmDeleteId(null);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-600 text-white font-display font-bold text-xs cursor-pointer"
                        >
                          تأكيد الحذف
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100 font-display font-bold text-xs cursor-pointer"
                        >
                          إلغاء
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(`sec:${section.id}`)}
                        className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-display font-bold text-xs flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        حذف الباقة
                      </button>
                    )}
                  </div>
                </div>

                {/* Channels inside this section */}
                {secChannels.length === 0 ? (
                  <div className="py-6 px-4 text-center text-sm text-slate-500 dark:text-slate-400">
                    لا توجد قنوات في هذا القسم
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {secChannels.slice(0, showAllBuiltins ? 50 : 100).map((ch) => {
                      const isDeletingCh = confirmDeleteId === `ch:${ch.id}`;
                      const serverCount = ch.servers
                        ? Object.values(ch.servers).filter(Boolean).length
                        : ch.streamUrl
                          ? 1
                          : 0;
                      return (
                        <div
                          key={ch.id}
                          className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-white/[0.03]"
                        >
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <ChannelLogo channel={ch} size="sm" />
                            <div className="min-w-0">
                              <p className="font-display font-bold text-sm text-slate-900 dark:text-white truncate">
                                {ch.nameAr}
                              </p>
                              <p className="text-xs text-slate-500 dark:text-slate-400 truncate tabular-nums">
                                {serverCount > 0 ? `${serverCount} رابط سيرفر` : 'بدون رابط بث'}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => onPlayChannel(ch)}
                              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-xs flex items-center gap-1 cursor-pointer"
                            >
                              <Play className="w-3 h-3 fill-current" />
                              مشاهدة
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenEditChannel(ch)}
                              className="px-3 py-1.5 rounded-lg bg-[#0b58b3] hover:bg-[#0e68d1] text-white font-display font-bold text-xs flex items-center gap-1 cursor-pointer"
                            >
                              <Pencil className="w-3 h-3" />
                              تعديل
                            </button>
                            {isDeletingCh ? (
                              <button
                                type="button"
                                onClick={() => {
                                  onDeleteChannel(ch.id);
                                  setConfirmDeleteId(null);
                                }}
                                className="px-3 py-1.5 rounded-lg bg-rose-700 text-white font-display font-bold text-xs cursor-pointer"
                              >
                                تأكيد
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(`ch:${ch.id}`)}
                                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-display font-bold text-xs flex items-center gap-1 cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                                حذف
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom centered green button matching Screenshot 3 */}
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={onOpenAddSection}
            className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-sm flex items-center gap-2 shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            إضافة قسم جديد
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // MATCHES MANAGER
  // =========================================================================
  if (subPage === 'matches') {
    return (
      <div className="space-y-5 pb-12">
        {renderSubHeader('إدارة المباريات')}

        <form
          onSubmit={handleMatchSubmit}
          className="p-4 rounded-2xl bg-white dark:bg-[#0d2036] border border-slate-200 dark:border-slate-700/70 space-y-3"
        >
          <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">
            {editingMatchId ? 'تعديل المباراة' : 'إضافة مباراة جديدة'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={mHome}
              onChange={(e) => setMHome(e.target.value)}
              placeholder="الفريق المستضيف"
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-[#0b58b3]"
              required
            />
            <input
              type="text"
              value={mAway}
              onChange={(e) => setMAway(e.target.value)}
              placeholder="الفريق الضيف"
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-[#0b58b3]"
              required
            />
            <input
              type="text"
              value={mLeague}
              onChange={(e) => setMLeague(e.target.value)}
              placeholder="البطولة / الدوري"
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-[#0b58b3]"
            />
            <input
              type="text"
              value={mCommentator}
              onChange={(e) => setMCommentator(e.target.value)}
              placeholder="المعلق (اختياري)"
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-[#0b58b3]"
            />
            <select
              value={mDayOffset}
              onChange={(e) => setMDayOffset(Number(e.target.value) as MatchDayOffset)}
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-[#0b58b3]"
            >
              <option value={-1}>أمس</option>
              <option value={0}>اليوم</option>
              <option value={1}>غدًا</option>
            </select>
            <select
              value={mStatus}
              onChange={(e) => setMStatus(e.target.value as MatchStatus)}
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-[#0b58b3]"
            >
              <option value="upcoming">لم تبدأ</option>
              <option value="live">مباشر الآن</option>
              <option value="finished">انتهت</option>
            </select>
            <input
              type="text"
              dir="ltr"
              value={mTime}
              onChange={(e) => setMTime(e.target.value)}
              placeholder="21:00"
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm text-right tabular-nums focus:outline-none focus:border-[#0b58b3]"
            />
            <select
              value={mChannelId}
              onChange={(e) => setMChannelId(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-[#0b58b3]"
            >
              {channels.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  {ch.nameAr}
                </option>
              ))}
            </select>
          </div>
          {mStatus !== 'upcoming' && (
            <div className="grid grid-cols-3 gap-3">
              <input
                type="number"
                min={0}
                value={mHomeScore}
                onChange={(e) => setMHomeScore(e.target.value)}
                placeholder="أهداف 1"
                className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm tabular-nums"
              />
              <input
                type="number"
                min={0}
                value={mAwayScore}
                onChange={(e) => setMAwayScore(e.target.value)}
                placeholder="أهداف 2"
                className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm tabular-nums"
              />
              {mStatus === 'live' && (
                <input
                  type="number"
                  min={0}
                  max={130}
                  value={mMinute}
                  onChange={(e) => setMMinute(e.target.value)}
                  placeholder="الدقيقة"
                  className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm tabular-nums"
                />
              )}
            </div>
          )}
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-sm cursor-pointer"
            >
              {editingMatchId ? 'تحديث المباراة' : 'إضافة المباراة'}
            </button>
            {editingMatchId && (
              <button
                type="button"
                onClick={resetMatchForm}
                className="px-4 py-2 rounded-xl bg-slate-500 text-white font-display font-bold text-sm cursor-pointer"
              >
                إلغاء
              </button>
            )}
          </div>
        </form>

        <div className="space-y-2.5">
          {matches.map((m) => (
            <div
              key={m.id}
              className="p-3.5 rounded-xl bg-white dark:bg-[#0d2036] border border-slate-200 dark:border-slate-700/70 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="font-display font-bold text-sm text-slate-900 dark:text-white">
                  {m.homeTeam} ضد {m.awayTeam}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {m.league} · {m.time} · {m.channelName}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleEditMatchClick(m)}
                  className="px-3 py-1.5 rounded-lg bg-[#0b58b3] text-white font-display font-bold text-xs cursor-pointer"
                >
                  تعديل
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteMatch(m.id)}
                  className="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-display font-bold text-xs cursor-pointer"
                >
                  حذف
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // =========================================================================
  // RADIOS MANAGER
  // =========================================================================
  if (subPage === 'radios') {
    return (
      <div className="space-y-5 pb-12">
        {renderSubHeader('إدارة الإذاعات')}
        <audio ref={audioRef} className="hidden" />

        <form
          onSubmit={handleRadioSubmit}
          className="p-4 rounded-2xl bg-white dark:bg-[#0d2036] border border-slate-200 dark:border-slate-700/70 space-y-3"
        >
          <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">
            إضافة إذاعة جديدة
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={rName}
              onChange={(e) => setRName(e.target.value)}
              placeholder="اسم الإذاعة"
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm"
              required
            />
            <input
              type="text"
              value={rFreq}
              onChange={(e) => setRFreq(e.target.value)}
              placeholder="التردد (اختياري)"
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm"
            />
            <input
              type="url"
              dir="ltr"
              value={rUrl}
              onChange={(e) => setRUrl(e.target.value)}
              placeholder="رابط البث الصوتي (MP3 / AAC)"
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm text-right"
              required
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-sm cursor-pointer"
          >
            إضافة إذاعة
          </button>
        </form>

        <div className="space-y-2.5">
          {radios.map((station) => {
            const playing = playingRadioId === station.id;
            return (
              <div
                key={station.id}
                className="p-3.5 rounded-xl bg-white dark:bg-[#0d2036] border border-slate-200 dark:border-slate-700/70 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm text-slate-900 dark:text-white truncate">
                    {station.name}
                  </p>
                  <p className="text-xs text-slate-500 truncate">
                    {station.frequency || 'بث صوتي'}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleRadio(station)}
                    className={`px-3 py-1.5 rounded-lg text-white font-display font-bold text-xs flex items-center gap-1 cursor-pointer ${
                      playing ? 'bg-[#e5a93b] text-slate-950' : 'bg-emerald-600'
                    }`}
                  >
                    {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                    {playing ? 'إيقاف' : 'استماع'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteRadio(station.id)}
                    className="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-display font-bold text-xs cursor-pointer"
                  >
                    حذف
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================================
  // NEWS & ARTICLES MANAGER
  // =========================================================================
  if (subPage === 'news' || subPage === 'articles') {
    const kind: 'news' | 'article' = subPage === 'news' ? 'news' : 'article';
    const items = newsItems.filter((n) => n.kind === kind);
    return (
      <div className="space-y-5 pb-12">
        {renderSubHeader(kind === 'news' ? 'إدارة الأخبار' : 'إدارة المقالات')}

        <form
          onSubmit={(e) => handleNewsSubmit(e, kind)}
          className="p-4 rounded-2xl bg-white dark:bg-[#0d2036] border border-slate-200 dark:border-slate-700/70 space-y-3"
        >
          <input
            type="text"
            value={nTitle}
            onChange={(e) => setNTitle(e.target.value)}
            placeholder={kind === 'news' ? 'عنوان الخبر' : 'عنوان المقال'}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm"
            required
          />
          <textarea
            rows={3}
            value={nBody}
            onChange={(e) => setNBody(e.target.value)}
            placeholder="اكتب المحتوى هنا..."
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm resize-none"
            required
          />
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-sm cursor-pointer"
          >
            نشر
          </button>
        </form>

        <div className="space-y-3">
          {items.length === 0 ? (
            <p className="text-center text-sm text-slate-500 py-8">
              لا توجد عناصر مضافة حاليًا
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-white dark:bg-[#0d2036] border border-slate-200 dark:border-slate-700/70 space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 tabular-nums mt-0.5">{item.createdAt}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteNews(item.id)}
                    className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-display font-bold cursor-pointer shrink-0"
                  >
                    حذف
                  </button>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // LINKS MANAGER
  // =========================================================================
  return (
    <div className="space-y-5 pb-12">
      {renderSubHeader('موقعي والروابط')}

      <form
        onSubmit={handleLinkSubmit}
        className="p-4 rounded-2xl bg-white dark:bg-[#0d2036] border border-slate-200 dark:border-slate-700/70 space-y-3"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            value={lTitle}
            onChange={(e) => setLTitle(e.target.value)}
            placeholder="عنوان الرابط (مثال: قناة تيليجرام)"
            className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm"
            required
          />
          <input
            type="url"
            dir="ltr"
            value={lUrl}
            onChange={(e) => setLUrl(e.target.value)}
            placeholder="https://..."
            className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm text-right"
            required
          />
        </div>
        <input
          type="text"
          value={lDesc}
          onChange={(e) => setLDesc(e.target.value)}
          placeholder="وصف مختصر (اختياري)"
          className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#081728] border border-slate-200 dark:border-slate-700 text-sm"
        />
        <button
          type="submit"
          className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-sm cursor-pointer"
        >
          حفظ الرابط
        </button>
      </form>

      <div className="space-y-2.5">
        {links.map((lnk) => (
          <div
            key={lnk.id}
            className="p-3.5 rounded-xl bg-white dark:bg-[#0d2036] border border-slate-200 dark:border-slate-700/70 flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <p className="font-display font-bold text-sm text-slate-900 dark:text-white truncate">
                {lnk.title}
              </p>
              <p className="text-xs text-slate-500 truncate" dir="ltr">
                {lnk.url}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={lnk.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-[#0b58b3] text-white font-display font-bold text-xs flex items-center gap-1"
              >
                <ExternalLink className="w-3 h-3" />
                فتح
              </a>
              <button
                type="button"
                onClick={() => onDeleteLink(lnk.id)}
                className="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-display font-bold text-xs cursor-pointer"
              >
                حذف
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
