import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  BarChart3,
  Clock,
  FileText,
  Heart,
  MapPin,
  Play,
  Plus,
  RefreshCw,
  Search,
  Star,
  Trophy,
  Tv,
  Users,
  X,
} from 'lucide-react';
import type {
  FootballMatch,
  MatchDayOffset,
  StandingRow,
  TeamItem,
  TournamentItem,
} from '../types/tv';
import {
  PLAYERS_CATALOG,
  REAL_LINEUPS,
  TEAMS_CATALOG,
  TOURNAMENTS_CATALOG,
  type LineupPlayer,
} from '../data/sportsHubData';
import {
  fetchLiveMatchesForDay,
  fetchLiveMatchLineups,
  fetchLiveStandings,
} from '../services/liveMatchesApi';
import {
  formatMatchDayDate,
  getBroadcastLabel,
  getConfederationLabel,
  getLeagueName,
  getTeamName,
  useLanguage,
} from '../i18n/LanguageContext';
import {
  localizePlayerName,
  localizeRole,
  localizeScorerEntry,
} from '../utils/playerNames';
import { CountryFlag } from './CountryFlag';
import { NationalTeamModal } from './NationalTeamModal';
import { useDataSaver } from '../context/DataSaverContext';
import {
  FIFA_211_TEAMS,
  type Confederation,
  type FifaNationalTeam,
} from '../data/fifa211Teams';

interface MatchesViewProps {
  matches: FootballMatch[];
  onWatchChannelById: (channelId: string) => void;
}

type MatchesSubTab = 'matches' | 'teams' | 'players' | 'tournaments' | 'widgets';
type MatchModalTab = 'lineup' | 'standings' | 'summary';

function getCatalogIdForFifaTeam(nt: FifaNationalTeam): string {
  return nt.flagCode ? `n-${nt.flagCode.toLowerCase()}` : nt.id;
}

const DAY_TABS: { offset: MatchDayOffset; labelAr: string; labelEn: string }[] = [
  { offset: -2, labelAr: 'قبل أمس', labelEn: '2 Days Ago' },
  { offset: -1, labelAr: 'الأمس', labelEn: 'Yesterday' },
  { offset: 0, labelAr: 'اليوم', labelEn: 'Today' },
  { offset: 1, labelAr: 'الغد', labelEn: 'Tomorrow' },
  { offset: 2, labelAr: 'بعد غد', labelEn: 'In 2 Days' },
];

const STORAGE = {
  teams: 'mubashir_followed_teams',
  players: 'mubashir_followed_players',
  tournaments: 'mubashir_fav_tournaments',
  widgets: 'mubashir_pinned_widgets',
};

function readIds(key: string, fallback: string[]): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function TeamBadge({
  abbr,
  color,
  logoUrl,
  size = 'md',
}: {
  abbr: string;
  color: string;
  logoUrl?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const [imgErr, setImgErr] = useState(false);
  const isLight =
    color === '#f8fafc' || color === '#e2e8f0' || color === '#eab308';
  const cls =
    size === 'sm'
      ? 'w-8 h-8 text-[10px]'
      : size === 'lg'
        ? 'w-14 h-14 text-sm'
        : 'w-11 h-11 text-[11px]';

  if (logoUrl && !imgErr) {
    return (
      <div
        className={`${cls} rounded-full bg-white/95 p-1 flex items-center justify-center shadow-sm ring-2 ring-white/15 shrink-0 overflow-hidden`}
      >
        <img
          src={logoUrl}
          alt={abbr}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgErr(true)}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className={`${cls} rounded-full flex items-center justify-center font-display font-extrabold shadow-sm ring-2 ring-white/15 shrink-0`}
      style={{
        backgroundColor: color,
        color: isLight ? '#0f172a' : '#ffffff',
      }}
    >
      {abbr}
    </div>
  );
}

function PlayerAvatar({
  name,
  number,
  color,
  photoUrl,
}: {
  name: string;
  number: number;
  color: string;
  photoUrl?: string;
}) {
  const [imgErr, setImgErr] = useState(false);

  if (photoUrl && !imgErr) {
    return (
      <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-emerald-400/50 bg-slate-800 shrink-0">
        <img
          src={photoUrl}
          alt={name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgErr(true)}
          className="w-full h-full object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      className="w-12 h-12 rounded-full flex items-center justify-center font-display font-extrabold text-sm text-white ring-2 ring-white/15 shrink-0 tabular-nums"
      style={{ backgroundColor: color }}
    >
      {number}
    </div>
  );
}

function LeagueBadge({
  name,
  color,
  logoUrl,
  size = 'md',
}: {
  name: string;
  color?: string;
  logoUrl?: string;
  size?: 'sm' | 'md';
}) {
  const [imgErr, setImgErr] = useState(false);
  const boxCls = size === 'sm' ? 'w-6 h-6 rounded-lg p-0.5' : 'w-10 h-10 rounded-xl p-1';

  if (logoUrl && !imgErr) {
    return (
      <div className={`${boxCls} bg-white/95 flex items-center justify-center shrink-0 overflow-hidden`}>
        <img
          src={logoUrl}
          alt={name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgErr(true)}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className={`${boxCls} flex items-center justify-center shrink-0`}
      style={{ backgroundColor: color || '#0f766e' }}
    >
      <Trophy className={size === 'sm' ? 'w-3.5 h-3.5 text-white' : 'w-5 h-5 text-white'} />
    </div>
  );
}

function leagueTypeLabel(type: FootballMatch['leagueType'] | undefined, isEn: boolean): string {
  if (type === 'cup') return isEn ? 'Cup' : 'بطولة كأس';
  if (type === 'continental') return isEn ? 'Continental' : 'بطولة قارية';
  return isEn ? 'League' : 'بطولة دوري';
}

function buildLineup(teamName: string) {
  const clean = teamName.replace(/^منتخب\s+/, '').trim();
  const exact = REAL_LINEUPS[teamName] || REAL_LINEUPS[clean];
  if (exact) return exact;
  const matchedKey = Object.keys(REAL_LINEUPS).find(
    (k) => teamName.includes(k) || k.includes(clean)
  );
  if (matchedKey) return REAL_LINEUPS[matchedKey];
  return [
    { num: 1, role: 'حارس مرمى', name: 'حارس الفريق الأساسي' },
    { num: 2, role: 'ظهير أيمن', name: 'الظهير الأيمن الأساسي' },
    { num: 4, role: 'قلب دفاع', name: 'قلب الدفاع (قائد الفريق)' },
    { num: 5, role: 'قلب دفاع', name: 'قلب الدفاع الثاني' },
    { num: 3, role: 'ظهير أيسر', name: 'الظهير الأيسر الأساسي' },
    { num: 6, role: 'وسط دفاعي', name: 'لاعب الارتكاز' },
    { num: 8, role: 'وسط ميدان', name: 'لاعب وسط محوري' },
    { num: 10, role: 'صانع ألعاب', name: 'صانع الألعاب' },
    { num: 7, role: 'جناح أيمن', name: 'الجناح الأيمن' },
    { num: 11, role: 'جناح أيسر', name: 'الجناح الأيسر' },
    { num: 9, role: 'رأس حربة', name: 'المهاجم الصريح' },
  ];
}

export function MatchesView({ matches, onWatchChannelById }: MatchesViewProps) {
  const { lang, isEn, t } = useLanguage();
  const { isLowDataActive, isOffline } = useDataSaver();
  const [subTab, setSubTab] = useState<MatchesSubTab>('matches');
  const [dayOffset, setDayOffset] = useState<MatchDayOffset>(0);
  const [statusFilter, setStatusFilter] = useState<'all' | 'live' | 'upcoming' | 'finished'>('all');
  const [leagueFilter, setLeagueFilter] = useState<string>('الكل');
  const [matchSearch, setMatchSearch] = useState('');

  // Persisted favorites / follows
  const [followedTeamIds, setFollowedTeamIds] = useState<string[]>(() =>
    readIds(STORAGE.teams, ['t-mca', 't-rma', 't-liv', 'n-dz'])
  );
  const [followedPlayerIds, setFollowedPlayerIds] = useState<string[]>(() =>
    readIds(STORAGE.players, ['p-mahrez', 'p-salah', 'p-hakimi'])
  );
  const [favoriteTournamentIds, setFavoriteTournamentIds] = useState<string[]>(() =>
    readIds(STORAGE.tournaments, ['tr-ucl', 'tr-epl', 'tr-spl'])
  );
  const [pinnedWidgetIds, setPinnedWidgetIds] = useState<string[]>(() =>
    readIds(STORAGE.widgets, [])
  );

  // Team picker modal state
  const [teamPickerOpen, setTeamPickerOpen] = useState(false);
  const [teamPickerQuery, setTeamPickerQuery] = useState('');
  const [teamPickerType, setTeamPickerType] = useState<'all' | 'club' | 'national'>('all');
  const [myTeamsFilter, setMyTeamsFilter] = useState<'all' | 'national' | 'club'>('all');
  const [selectedSquadTeam, setSelectedSquadTeam] = useState<TeamItem | null>(null);

  // 211 FIFA National Teams merged inside فرقي
  const [myTeamsView, setMyTeamsView] = useState<'followed' | 'all211'>('followed');
  const [nationQuery, setNationQuery] = useState('');
  const [nationConfed, setNationConfed] = useState<Confederation | 'ALL' | 'ARAB'>('ALL');
  const [selectedFifaTeam, setSelectedFifaTeam] = useState<FifaNationalTeam | null>(null);

  // Players tab state
  const [playerQuery, setPlayerQuery] = useState('');
  const [playerMode, setPlayerMode] = useState<'all' | 'followed'>('all');

  // Tournaments tab state
  const [tournamentQuery, setTournamentQuery] = useState('');
  const [selectedTournament, setSelectedTournament] = useState<TournamentItem | null>(null);

  // Match detail modal state
  const [detailMatch, setDetailMatch] = useState<{
    match: FootballMatch;
    tab: MatchModalTab;
  } | null>(null);

  // Live API sync state
  const [liveMatchesByDay, setLiveMatchesByDay] = useState<
    Partial<Record<MatchDayOffset, FootballMatch[]>>
  >({});
  const [isSyncing, setIsSyncing] = useState(false);
  const requestedDaysRef = useRef<Set<MatchDayOffset>>(new Set());

  // Live match detail state
  const [liveLineups, setLiveLineups] = useState<{
    home: LineupPlayer[];
    away: LineupPlayer[];
  } | null>(null);
  const [liveStandings, setLiveStandings] = useState<StandingRow[] | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  // Live clock for Widget screen
  const [now, setNow] = useState(() => new Date());

  const syncDay = useCallback(async (offset: MatchDayOffset) => {
    requestedDaysRef.current.add(offset);
    setIsSyncing(true);
    try {
      const fresh = await fetchLiveMatchesForDay(offset);
      if (fresh.length > 0) {
        setLiveMatchesByDay((prev) => ({ ...prev, [offset]: fresh }));
      }
    } catch {
      // Silently keep real local snapshot if network is unavailable
    } finally {
      setIsSyncing(false);
    }
  }, []);

  // Fetch real today's matches immediately on mount
  useEffect(() => {
    void syncDay(0);
  }, [syncDay]);

  // Fetch selected day on demand (once per session unless manually refreshed)
  useEffect(() => {
    if (dayOffset !== 0 && !requestedDaysRef.current.has(dayOffset)) {
      void syncDay(dayOffset);
    }
  }, [dayOffset, syncDay]);

  // Auto-refresh today's live scores (slower on weak internet/mobile data, paused offline)
  useEffect(() => {
    if (subTab !== 'matches' || dayOffset !== 0 || isOffline) return;
    const intervalMs = isLowDataActive ? 180_000 : 60_000;
    const id = window.setInterval(() => {
      void syncDay(0);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [subTab, dayOffset, syncDay, isLowDataActive, isOffline]);

  // Reset cached modal detail when switching match
  useEffect(() => {
    setLiveLineups(null);
    setLiveStandings(null);
    setLoadingDetail(false);
  }, [detailMatch?.match.id]);

  // Fetch real official lineups or live standings when viewing modal tabs
  useEffect(() => {
    if (!detailMatch) return;
    const { match, tab } = detailMatch;
    if (tab === 'lineup' && match.espnLeagueSlug && match.espnEventId) {
      let cancelled = false;
      setLoadingDetail(true);
      void fetchLiveMatchLineups(match.espnLeagueSlug, match.espnEventId)
        .then((res) => {
          if (!cancelled && res) setLiveLineups(res);
        })
        .finally(() => {
          if (!cancelled) setLoadingDetail(false);
        });
      return () => {
        cancelled = true;
      };
    }
    if (tab === 'standings' && match.espnLeagueSlug) {
      let cancelled = false;
      setLoadingDetail(true);
      void fetchLiveStandings(match.espnLeagueSlug)
        .then((rows) => {
          if (!cancelled && rows && rows.length > 0) setLiveStandings(rows);
        })
        .finally(() => {
          if (!cancelled) setLoadingDetail(false);
        });
      return () => {
        cancelled = true;
      };
    }
  }, [detailMatch?.match.id, detailMatch?.tab, detailMatch?.match.espnLeagueSlug, detailMatch?.match.espnEventId]);

  useEffect(() => {
    localStorage.setItem(STORAGE.teams, JSON.stringify(followedTeamIds));
  }, [followedTeamIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE.players, JSON.stringify(followedPlayerIds));
  }, [followedPlayerIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE.tournaments, JSON.stringify(favoriteTournamentIds));
  }, [favoriteTournamentIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE.widgets, JSON.stringify(pinnedWidgetIds));
  }, [pinnedWidgetIds]);

  useEffect(() => {
    if (subTab !== 'widgets') return;
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, [subTab]);

  const toggleId = (
    id: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev]
    );
  };

  // Merge live fetched ESPN fixtures with any user-created custom matches (non-espn-)
  const effectiveMatches = useMemo(() => {
    const offsets: MatchDayOffset[] = [-2, -1, 0, 1, 2];
    const combined: FootballMatch[] = [];
    for (const offset of offsets) {
      const customForDay = matches.filter(
        (m) => m.dayOffset === offset && !m.id.startsWith('espn-')
      );
      const liveForDay = liveMatchesByDay[offset];
      if (liveForDay && liveForDay.length > 0) {
        combined.push(...customForDay, ...liveForDay);
      } else {
        combined.push(
          ...matches.filter((m) => m.dayOffset === offset)
        );
      }
    }
    // Include any custom matches with out-of-range dayOffset if present
    const extraCustom = matches.filter(
      (m) => !offsets.includes(m.dayOffset)
    );
    return [...combined, ...extraCustom];
  }, [matches, liveMatchesByDay]);

  // Filtered matches for the selected day
  const dayMatches = useMemo(
    () => effectiveMatches.filter((m) => m.dayOffset === dayOffset),
    [effectiveMatches, dayOffset]
  );

  const dayCounts = useMemo(
    () => ({
      all: dayMatches.length,
      live: dayMatches.filter((m) => m.status === 'live').length,
      upcoming: dayMatches.filter((m) => m.status === 'upcoming').length,
      finished: dayMatches.filter((m) => m.status === 'finished').length,
    }),
    [dayMatches]
  );

  const leaguesForDay = useMemo(
    () => Array.from(new Set(dayMatches.map((m) => m.league))),
    [dayMatches]
  );

  const filteredMatches = useMemo(() => {
    const q = matchSearch.trim().toLowerCase();
    return dayMatches.filter((m) => {
      if (statusFilter !== 'all' && m.status !== statusFilter) return false;
      if (leagueFilter !== 'الكل' && m.league !== leagueFilter) return false;
      if (q) {
        return (
          m.homeTeam.toLowerCase().includes(q) ||
          m.awayTeam.toLowerCase().includes(q) ||
          m.league.toLowerCase().includes(q) ||
          m.stadium.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [dayMatches, statusFilter, leagueFilter, matchSearch]);

  const findTournamentForLeague = (leagueName: string) =>
    TOURNAMENTS_CATALOG.find(
      (t) =>
        t.name === leagueName ||
        leagueName.includes(t.region) ||
        t.name.includes(leagueName.split(' ')[1] || leagueName)
    ) || TOURNAMENTS_CATALOG[0];

  const followedTeams = useMemo(
    () =>
      followedTeamIds
        .map((id) => TEAMS_CATALOG.find((t) => t.id === id))
        .filter((t): t is (typeof TEAMS_CATALOG)[number] => Boolean(t)),
    [followedTeamIds]
  );

  const pickerTeams = useMemo(() => {
    const q = teamPickerQuery.trim().toLowerCase();
    return TEAMS_CATALOG.filter((t) => {
      if (teamPickerType !== 'all' && t.type !== teamPickerType) return false;
      if (q) {
        return (
          t.name.toLowerCase().includes(q) ||
          t.country.toLowerCase().includes(q) ||
          t.league.toLowerCase().includes(q) ||
          t.abbr.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [teamPickerQuery, teamPickerType]);

  const filteredNations = useMemo(() => {
    const q = nationQuery.trim().toLowerCase();
    return FIFA_211_TEAMS.filter((nt) => {
      if (nationConfed === 'ARAB' && !nt.isArab) return false;
      if (nationConfed !== 'ALL' && nationConfed !== 'ARAB' && nt.confederation !== nationConfed) {
        return false;
      }
      if (q) {
        return (
          nt.nameAr.toLowerCase().includes(q) ||
          nt.countryAr.toLowerCase().includes(q) ||
          nt.nameEn.toLowerCase().includes(q) ||
          nt.abbr.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [nationQuery, nationConfed]);

  const findFifaTeamByItem = (team: TeamItem): FifaNationalTeam | undefined => {
    if (team.type !== 'national') return undefined;
    return FIFA_211_TEAMS.find(
      (nt) =>
        getCatalogIdForFifaTeam(nt) === team.id ||
        nt.countryAr === team.country ||
        nt.nameAr === team.name
    );
  };

  const filteredPlayers = useMemo(() => {
    const q = playerQuery.trim().toLowerCase();
    return PLAYERS_CATALOG.filter((p) => {
      if (playerMode === 'followed' && !followedPlayerIds.includes(p.id)) {
        return false;
      }
      if (q) {
        return (
          p.name.toLowerCase().includes(q) ||
          localizePlayerName(p.name, 'en').toLowerCase().includes(q) ||
          p.team.toLowerCase().includes(q) ||
          getTeamName(p.team, 'en').toLowerCase().includes(q) ||
          p.nationalTeam.toLowerCase().includes(q) ||
          getTeamName(p.nationalTeam, 'en').toLowerCase().includes(q) ||
          p.position.toLowerCase().includes(q) ||
          localizeRole(p.position, 'en').toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [playerQuery, playerMode, followedPlayerIds]);

  const filteredTournaments = useMemo(() => {
    const q = tournamentQuery.trim().toLowerCase();
    if (!q) return TOURNAMENTS_CATALOG;
    return TOURNAMENTS_CATALOG.filter(
      (tr) =>
        tr.name.toLowerCase().includes(q) ||
        getLeagueName(tr.name, 'en').toLowerCase().includes(q) ||
        tr.region.toLowerCase().includes(q) ||
        tr.subtitle.toLowerCase().includes(q) ||
        getLeagueName(tr.subtitle, 'en').toLowerCase().includes(q)
    );
  }, [tournamentQuery]);

  const favoriteTournaments = useMemo(
    () =>
      favoriteTournamentIds
        .map((id) => TOURNAMENTS_CATALOG.find((t) => t.id === id))
        .filter((t): t is TournamentItem => Boolean(t)),
    [favoriteTournamentIds]
  );

  // Featured matches for Widgets (prefer today's real matches)
  const todayMatches = useMemo(
    () => effectiveMatches.filter((m) => m.dayOffset === 0),
    [effectiveMatches]
  );
  const widgetPool = todayMatches.length > 0 ? todayMatches : effectiveMatches;
  const liveMatches = useMemo(
    () => widgetPool.filter((m) => m.status === 'live'),
    [widgetPool]
  );
  const upcomingMatches = useMemo(
    () => widgetPool.filter((m) => m.status === 'upcoming'),
    [widgetPool]
  );
  const featuredLive = liveMatches[0] || widgetPool[0];
  const featuredNext = upcomingMatches[0] || widgetPool[0];
  const detailedLive = liveMatches[1] || liveMatches[0] || widgetPool[0];

  const widgetCards = useMemo(() => {
    const items = [
      { id: 'w-live', title: t('مباراة مباشرة', 'Live Match'), kind: 'live' as const },
      { id: 'w-next', title: t('المباراة القادمة', 'Next Match'), kind: 'next' as const },
      { id: 'w-top', title: t('مباريات اليوم الكبرى', "Today's Top Matches"), kind: 'top' as const },
      { id: 'w-clock', title: t('الساعة والنتيجة المباشرة', 'Clock & Live Score'), kind: 'clock' as const },
      { id: 'w-detail', title: t('مباراة مباشرة تفصيلية', 'Live Match Details'), kind: 'detail' as const },
      { id: 'w-table', title: t('جدول المباريات الحية المباشر', 'Live Scoreboard Table'), kind: 'table' as const },
    ];
    return [...items].sort((a, b) => {
      const aPin = pinnedWidgetIds.includes(a.id) ? 1 : 0;
      const bPin = pinnedWidgetIds.includes(b.id) ? 1 : 0;
      return bPin - aPin;
    });
  }, [pinnedWidgetIds, t]);

  const formattedClock = now.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
  const formattedArabicDate = now.toLocaleDateString(isEn ? 'en-GB' : 'ar-DZ', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const getTeamLatestMatch = (teamName: string) => {
    const clean = teamName.replace(/^منتخب\s+/, '').trim();
    const matchFn = (m: FootballMatch) =>
      m.homeTeam.includes(clean) ||
      m.awayTeam.includes(clean) ||
      clean.includes(m.homeTeam) ||
      clean.includes(m.awayTeam);
    return (
      effectiveMatches.find((m) => m.dayOffset === 0 && matchFn(m)) ||
      effectiveMatches.find(matchFn)
    );
  };

  return (
    <div className="space-y-4 pb-10">
      {/* Top Segmented Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h1 className="font-display font-extrabold text-xl text-slate-900 dark:text-white">
          {t('المباريات والبطولات', 'Matches & Tournaments')}
        </h1>

        <div className="flex items-center gap-1 p-1 rounded-2xl bg-slate-200/90 dark:bg-[#0e1b29] border border-slate-300/60 dark:border-slate-700/60 overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'matches', label: t('المباريات', 'Matches') },
              { id: 'teams', label: t('فرقي', 'My Teams') },
              { id: 'players', label: t('اللاعبون', 'Players') },
              { id: 'tournaments', label: t('البطولات', 'Leagues') },
              { id: 'widgets', label: t('ودجت', 'Widgets') },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-display font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                subTab === tab.id
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ================= TAB 1: MATCHES (Screenshot 4) ================= */}
      {subTab === 'matches' && (
        <div className="space-y-3.5">
          {/* 5-day strip */}
          <div className="p-2 rounded-2xl bg-[#102030] border border-slate-700/60 flex items-center justify-center gap-1.5 overflow-x-auto no-scrollbar">
            {DAY_TABS.map((d) => (
              <button
                key={d.offset}
                type="button"
                onClick={() => {
                  setDayOffset(d.offset);
                  setStatusFilter('all');
                  setLeagueFilter('الكل');
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-display font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  dayOffset === d.offset
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                {isEn ? d.labelEn : d.labelAr}
              </button>
            ))}
          </div>

          {/* Summary counts + real date + refresh button */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-display text-slate-600 dark:text-slate-300">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-slate-800 dark:text-white">
                {formatMatchDayDate(dayOffset, lang)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums font-bold">
                {t(`${dayCounts.all} مباراة`, `${dayCounts.all} matches`)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold tabular-nums">
                {t(`${dayCounts.live} مباشر الآن`, `${dayCounts.live} live`)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {t(`${dayCounts.upcoming} قادمة`, `${dayCounts.upcoming} upcoming`)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {t(`${dayCounts.finished} منتهية`, `${dayCounts.finished} finished`)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => void syncDay(dayOffset)}
              disabled={isSyncing}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#102030] border border-slate-700/70 text-slate-200 hover:border-emerald-500/60 hover:text-emerald-400 disabled:opacity-60 font-display font-bold text-xs cursor-pointer transition-colors shrink-0"
              aria-label={t('تحديث المباريات المباشرة', 'Refresh live matches')}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{t('تحديث', 'Refresh')}</span>
            </button>
          </div>

          {/* Search box */}
          <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-white dark:bg-[#0d1c2b] border border-slate-200 dark:border-slate-700/70">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="search"
              value={matchSearch}
              onChange={(e) => setMatchSearch(e.target.value)}
              placeholder={t('ابحث عن نادٍ، بطولة، أو ملعب...', 'Search club, league, or stadium...')}
              className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          {/* Status filter chips */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {(
              [
                { id: 'all', label: t(`الكل (${dayCounts.all})`, `All (${dayCounts.all})`) },
                { id: 'live', label: t(`مباشر الآن (${dayCounts.live})`, `Live (${dayCounts.live})`) },
                { id: 'upcoming', label: t(`القادمة (${dayCounts.upcoming})`, `Upcoming (${dayCounts.upcoming})`) },
                { id: 'finished', label: t(`المنتهية (${dayCounts.finished})`, `Finished (${dayCounts.finished})`) },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setStatusFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-display font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer flex items-center gap-1.5 border ${
                  statusFilter === f.id
                    ? 'bg-emerald-500 border-emerald-500 text-slate-950'
                    : 'bg-[#102030] border-slate-700/70 text-slate-200 hover:border-emerald-500/60'
                }`}
              >
                {f.id === 'live' && dayCounts.live > 0 && (
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                )}
                {f.label}
              </button>
            ))}
          </div>

          {/* Tournament filter chips */}
          {leaguesForDay.length > 0 && (
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {['الكل', ...leaguesForDay].map((lg) => (
                <button
                  key={lg}
                  type="button"
                  onClick={() => setLeagueFilter(lg)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-display font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                    leagueFilter === lg
                      ? 'bg-white text-slate-950 border-white'
                      : 'bg-[#102030] border-slate-700/70 text-slate-300 hover:text-white'
                  }`}
                >
                  {lg === 'الكل' ? t('كل البطولات', 'All Leagues') : getLeagueName(lg, lang)}
                </button>
              ))}
            </div>
          )}

          {/* Match cards list */}
          {filteredMatches.length === 0 ? (
            <div className="p-10 rounded-2xl bg-[#0f1f2f] border border-slate-700/60 text-center text-slate-300 font-display font-semibold text-sm">
              {t('لا توجد مباريات مطابقة لهذا التصنيف', 'No matches found for this filter')}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {filteredMatches.map((match) => (
                <article
                  key={match.id}
                  className="rounded-2xl bg-[#0f1f2f] border border-slate-700/70 overflow-hidden text-white"
                >
                  {/* Card header: league + minute/status */}
                  <div className="px-4 py-2.5 flex items-center justify-between gap-2 border-b border-slate-800/80">
                    <div className="flex items-center gap-2 min-w-0">
                      <LeagueBadge
                        name={getLeagueName(match.league, lang)}
                        logoUrl={match.leagueLogoUrl}
                        size="sm"
                      />
                      <span className="font-display font-bold text-xs truncate">
                        {getLeagueName(match.league, lang)}
                      </span>
                      <span className="text-[11px] text-emerald-400/90 hidden sm:inline">
                        · {leagueTypeLabel(match.leagueType, isEn)}
                      </span>
                    </div>
                    <span className="text-xs font-display font-bold tabular-nums shrink-0">
                      {match.status === 'live' ? (
                        <span className="text-emerald-400">{match.minute}'</span>
                      ) : match.status === 'finished' ? (
                        <span className="text-slate-400">{t('انتهت', 'FT')}</span>
                      ) : (
                        <span className="text-[#e5a93b]">{match.time}</span>
                      )}
                    </span>
                  </div>

                  {/* Teams & score box */}
                  <div className="px-4 py-4 flex items-center justify-between gap-3">
                    <div className="flex-1 flex flex-col items-center gap-1.5 min-w-0 text-center">
                      <TeamBadge
                        abbr={match.homeAbbr}
                        color={match.homeColor}
                        logoUrl={match.homeLogoUrl}
                      />
                      <span className="font-display font-bold text-xs sm:text-sm truncate max-w-full">
                        {getTeamName(match.homeTeam, lang)}
                      </span>
                    </div>

                    <div className="px-4 py-2 rounded-xl bg-[#08131f] border border-slate-700/70 flex items-center gap-2.5 font-display font-extrabold text-xl tabular-nums shrink-0">
                      {match.status === 'upcoming' ? (
                        <span className="text-base text-slate-200">{match.time}</span>
                      ) : (
                        <>
                          <span>{match.homeScore ?? 0}</span>
                          <span className="text-slate-500">:</span>
                          <span>{match.awayScore ?? 0}</span>
                        </>
                      )}
                    </div>

                    <div className="flex-1 flex flex-col items-center gap-1.5 min-w-0 text-center">
                      <TeamBadge
                        abbr={match.awayAbbr}
                        color={match.awayColor}
                        logoUrl={match.awayLogoUrl}
                      />
                      <span className="font-display font-bold text-xs sm:text-sm truncate max-w-full">
                        {getTeamName(match.awayTeam, lang)}
                      </span>
                    </div>
                  </div>

                  {/* Scorers + stadium + channel row */}
                  <div className="mx-3 mb-3 px-3 py-2 rounded-xl bg-[#0a1624] border border-slate-800/80 space-y-1.5 text-[11px] text-slate-300">
                    {(match.homeScorers?.length || match.awayScorers?.length) ? (
                      <div className="flex items-center justify-between gap-2 text-emerald-300/95">
                        <span className="truncate">
                          {match.homeScorers?.map((s) => localizeScorerEntry(s, lang)).join(' · ') || '—'}
                        </span>
                        <span className={`truncate ${isEn ? 'text-right' : 'text-left'}`}>
                          {match.awayScorers?.map((s) => localizeScorerEntry(s, lang)).join(' · ') || '—'}
                        </span>
                      </div>
                    ) : null}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-slate-400">
                      <span className="flex items-center gap-1 truncate">
                        <MapPin className="w-3 h-3 shrink-0" />
                        {match.stadium}
                      </span>
                      <button
                        type="button"
                        onClick={() => onWatchChannelById(match.channelId)}
                        className="flex items-center gap-1 text-sky-400 hover:text-sky-300 font-display font-bold cursor-pointer shrink-0"
                      >
                        <Tv className="w-3 h-3" />
                        {getBroadcastLabel(match.channelName, lang)}
                        <Play className="w-2.5 h-2.5 fill-current ms-0.5" />
                      </button>
                    </div>
                  </div>

                  {/* 3 Action buttons */}
                  <div className="px-3 pb-3 grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setDetailMatch({ match, tab: 'lineup' })}
                      className="py-2 rounded-xl bg-[#162738] hover:bg-[#1e344a] border border-slate-700/70 text-sky-300 font-display font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Users className="w-3.5 h-3.5" />
                      {t('التشكيلة', 'Lineup')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDetailMatch({ match, tab: 'standings' })}
                      className="py-2 rounded-xl bg-[#162738] hover:bg-[#1e344a] border border-slate-700/70 text-emerald-400 font-display font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Trophy className="w-3.5 h-3.5" />
                      {t('الترتيب', 'Table')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDetailMatch({ match, tab: 'summary' })}
                      className="py-2 rounded-xl bg-[#162738] hover:bg-[#1e344a] border border-slate-700/70 text-[#e5a93b] font-display font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      {t('الملخص', 'Summary')}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 2: MY TEAMS & ALL FIFA NATIONAL TEAMS ================= */}
      {subTab === 'teams' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
                {t('فرقي والمنتخبات', 'My Teams & National Teams')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t(
                  'تابع أنديتك ومنتخباتك المفضلة أو تصفح جميع منتخبات الفيفا مباشرةً',
                  'Follow your favorite clubs & nations or browse all FIFA national teams'
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setTeamPickerOpen(true);
                setTeamPickerQuery('');
                setTeamPickerType('all');
              }}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-display font-bold text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              {t('إضافة فريق أو منتخب', 'Add Team or Nation')}
            </button>
          </div>

          {/* Unified switcher inside My Teams: Followed vs All FIFA National Teams */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-[#102030] border border-slate-700/70 w-full sm:w-fit">
            <button
              type="button"
              onClick={() => setMyTeamsView('followed')}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-display font-bold whitespace-nowrap cursor-pointer transition-colors ${
                myTeamsView === 'followed'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {t(`المتابَعون (${followedTeams.length})`, `Following (${followedTeams.length})`)}
            </button>
            <button
              type="button"
              onClick={() => setMyTeamsView('all211')}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-display font-bold whitespace-nowrap cursor-pointer transition-colors ${
                myTeamsView === 'all211'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {t('جميع المنتخبات', 'All National Teams')}
            </button>
          </div>

          {myTeamsView === 'all211' ? (
            <div className="space-y-3.5">
              <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-white dark:bg-[#0d1c2b] border border-slate-200 dark:border-slate-700/70">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="search"
                  value={nationQuery}
                  onChange={(e) => setNationQuery(e.target.value)}
                  placeholder={t(
                    'ابحث عن منتخب (الجزائر، البرازيل، BRA، Japan...)',
                    'Search national teams (Algeria, Brazil, BRA, Japan...)'
                  )}
                  className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
                />
                <span className="text-[11px] text-emerald-500 dark:text-emerald-400 font-display font-bold tabular-nums shrink-0">
                  {filteredNations.length}
                </span>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                {(
                  [
                    'ALL',
                    'ARAB',
                    'CAF',
                    'AFC',
                    'UEFA',
                    'CONMEBOL',
                    'CONCACAF',
                    'OFC',
                  ] as const
                ).map((cid) => (
                  <button
                    key={cid}
                    type="button"
                    onClick={() => setNationConfed(cid)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-display font-bold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                      nationConfed === cid
                        ? 'bg-emerald-500 border-emerald-500 text-slate-950'
                        : 'bg-[#102030] border-slate-700/70 text-slate-300 hover:text-white'
                    }`}
                  >
                    {getConfederationLabel(cid, lang)}
                  </button>
                ))}
              </div>

              {filteredNations.length === 0 ? (
                <div className="p-10 rounded-2xl bg-[#0f1f2f] border border-slate-700/60 text-center text-slate-300 font-display font-semibold text-sm">
                  {t('لا توجد منتخبات مطابقة للبحث', 'No matching national teams found')}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {filteredNations.map((nt) => {
                    const cid = getCatalogIdForFifaTeam(nt);
                    const followed = followedTeamIds.includes(cid);
                    return (
                      <div
                        key={nt.espnId}
                        className="rounded-2xl bg-[#0f1f2f] border border-slate-700/70 hover:border-emerald-500/60 transition-colors p-3 flex items-center justify-between gap-2 text-white"
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedFifaTeam(nt)}
                          className={`flex items-center gap-3 min-w-0 flex-1 cursor-pointer ${
                            isEn ? 'text-left' : 'text-right'
                          }`}
                        >
                          <TeamBadge
                            abbr={nt.abbr}
                            color={nt.color}
                            logoUrl={nt.logoUrl}
                          />
                          <div className="min-w-0">
                            <div className="font-display font-bold text-sm truncate">
                              {isEn ? nt.nameEn : nt.nameAr}
                            </div>
                            <div className="text-[11px] text-slate-400 truncate">
                              {getConfederationLabel(nt.confederation, lang)} · {nt.abbr}
                            </div>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleId(cid, setFollowedTeamIds)}
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                            followed
                              ? 'bg-rose-500/20 text-rose-400'
                              : 'bg-white/5 text-slate-400 hover:text-white'
                          }`}
                          aria-label={
                            followed
                              ? t(`إلغاء متابعة ${nt.nameAr}`, `Unfollow ${nt.nameEn}`)
                              : t(`متابعة ${nt.nameAr}`, `Follow ${nt.nameEn}`)
                          }
                        >
                          <Heart className={`w-4 h-4 ${followed ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {/* Filter followed teams by clubs / national teams */}
              {followedTeams.length > 0 && (
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                  {(
                    [
                      { id: 'all', label: t(`الكل (${followedTeams.length})`, `All (${followedTeams.length})`) },
                      {
                        id: 'national',
                        label: t(
                          `المنتخبات (${followedTeams.filter((tm) => tm.type === 'national').length})`,
                          `National Teams (${followedTeams.filter((tm) => tm.type === 'national').length})`
                        ),
                      },
                      {
                        id: 'club',
                        label: t(
                          `الأندية (${followedTeams.filter((tm) => tm.type === 'club').length})`,
                          `Clubs (${followedTeams.filter((tm) => tm.type === 'club').length})`
                        ),
                      },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setMyTeamsFilter(f.id)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-display font-bold whitespace-nowrap shrink-0 cursor-pointer border ${
                        myTeamsFilter === f.id
                          ? 'bg-emerald-500 border-emerald-500 text-slate-950'
                          : 'bg-[#102030] border-slate-700/70 text-slate-300 hover:text-white'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              )}

              {followedTeams.length === 0 ? (
                <div className="p-10 rounded-2xl bg-[#0f1f2f] border border-slate-700/60 text-center space-y-3 text-white">
                  <p className="font-display font-bold text-sm">
                    {t('لم تضف أي نادٍ أو منتخب بعد', 'You have not followed any clubs or nations yet')}
                  </p>
                  <button
                    type="button"
                    onClick={() => setTeamPickerOpen(true)}
                    className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-display font-bold text-xs cursor-pointer"
                  >
                    {t('إضافة فريق أو منتخب', 'Add Team or Nation')}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {followedTeams
                    .filter((tm) => myTeamsFilter === 'all' || tm.type === myTeamsFilter)
                    .map((team) => {
                      const latest = getTeamLatestMatch(team.name);
                      return (
                        <div
                          key={team.id}
                          className="rounded-2xl bg-[#0f1f2f] border border-slate-700/70 p-4 space-y-3 text-white"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              {team.logoUrl ? (
                                <TeamBadge
                                  abbr={team.abbr}
                                  color={team.color}
                                  logoUrl={team.logoUrl}
                                />
                              ) : team.flagCode ? (
                                <CountryFlag
                                  code={team.flagCode}
                                  className="w-11 h-8 rounded-md shrink-0"
                                />
                              ) : (
                                <TeamBadge abbr={team.abbr} color={team.color} />
                              )}
                              <div className="min-w-0">
                                <h3 className="font-display font-bold text-sm sm:text-base truncate">
                                  {getTeamName(team.name, lang)}
                                </h3>
                                <p className="text-xs text-slate-400 truncate">
                                  {team.type === 'national'
                                    ? t('منتخب وطني', 'National Team')
                                    : getTeamName(team.country, lang)}{' '}
                                  · {getLeagueName(team.league, lang)}
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => toggleId(team.id, setFollowedTeamIds)}
                              className="w-9 h-9 rounded-xl bg-rose-500/15 text-rose-400 hover:bg-rose-500/25 flex items-center justify-center shrink-0 cursor-pointer"
                              aria-label={t(
                                `إلغاء متابعة ${team.name}`,
                                `Unfollow ${getTeamName(team.name, lang)}`
                              )}
                            >
                              <Heart className="w-4 h-4 fill-current" />
                            </button>
                          </div>

                          {latest ? (
                            <div className="px-3 py-2.5 rounded-xl bg-[#08131f] border border-slate-800/80 space-y-1.5">
                              <div className="flex items-center justify-between text-[11px] text-slate-400">
                                <span>{getLeagueName(latest.league, lang)}</span>
                                <span className={latest.status === 'live' ? 'text-emerald-400 font-bold' : ''}>
                                  {latest.status === 'live'
                                    ? t(`مباشر ${latest.minute}'`, `Live ${latest.minute}'`)
                                    : latest.status === 'finished'
                                      ? t('انتهت', 'FT')
                                      : latest.time}
                                </span>
                              </div>
                              <div className="flex items-center justify-between font-display font-bold text-sm">
                                <span className="truncate">{getTeamName(latest.homeTeam, lang)}</span>
                                <span className="px-2.5 py-0.5 rounded-lg bg-[#102030] tabular-nums text-xs mx-2 shrink-0">
                                  {latest.status === 'upcoming'
                                    ? latest.time
                                    : `${latest.homeScore ?? 0} : ${latest.awayScore ?? 0}`}
                                </span>
                                <span className={`truncate ${isEn ? 'text-right' : 'text-left'}`}>
                                  {getTeamName(latest.awayTeam, lang)}
                                </span>
                              </div>
                            </div>
                          ) : (
                            <p className="px-3 py-2.5 rounded-xl bg-[#08131f] border border-slate-800/80 text-xs text-slate-400 text-center">
                              {t(
                                'لا توجد مباراة مسجلة لهذا الفريق اليوم',
                                'No match scheduled for this team today'
                              )}
                            </p>
                          )}

                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                const fifa = findFifaTeamByItem(team);
                                if (fifa) {
                                  setSelectedFifaTeam(fifa);
                                } else if (latest) {
                                  setDetailMatch({ match: latest, tab: 'lineup' });
                                } else {
                                  setSelectedSquadTeam(team);
                                }
                              }}
                              className="py-2.5 rounded-xl bg-[#162738] hover:bg-[#1e344a] border border-slate-700/70 text-xs font-display font-bold text-emerald-400 flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <Users className="w-3.5 h-3.5" />
                              {t('التشكيلة واللاعبون', 'Lineup & Squad')}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                const fifa = findFifaTeamByItem(team);
                                if (fifa) {
                                  setSelectedFifaTeam(fifa);
                                } else if (latest) {
                                  setDetailMatch({ match: latest, tab: 'standings' });
                                } else {
                                  setSelectedTournament(findTournamentForLeague(team.league));
                                }
                              }}
                              className="py-2.5 rounded-xl bg-[#162738] hover:bg-[#1e344a] border border-slate-700/70 text-xs font-display font-bold text-sky-300 flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <BarChart3 className="w-3.5 h-3.5" />
                              {t('المباريات والترتيب', 'Matches & Table')}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 3: PLAYERS SEARCH & FOLLOW ================= */}
      {subTab === 'players' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
              {t('البحث ومتابعة اللاعبين', 'Search & Follow Players')}
            </h2>
            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: 'all', label: t(`الكل (${PLAYERS_CATALOG.length})`, `All (${PLAYERS_CATALOG.length})`) },
                  { id: 'followed', label: t(`المتابَعون (${followedPlayerIds.length})`, `Following (${followedPlayerIds.length})`) },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPlayerMode(m.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-display font-bold cursor-pointer border ${
                    playerMode === m.id
                      ? 'bg-emerald-500 border-emerald-500 text-slate-950'
                      : 'bg-[#102030] border-slate-700/70 text-slate-300'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-white dark:bg-[#0d1c2b] border border-slate-200 dark:border-slate-700/70">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="search"
              value={playerQuery}
              onChange={(e) => setPlayerQuery(e.target.value)}
              placeholder={t('ابحث عن لاعب أو نادٍ أو منتخب...', 'Search for a player, club, or national team...')}
              className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          {filteredPlayers.length === 0 ? (
            <div className="p-10 rounded-2xl bg-[#0f1f2f] border border-slate-700/60 text-center text-slate-300 text-sm font-display">
              {t('لا يوجد لاعبون مطابقون للبحث', 'No players match your search')}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredPlayers.map((player) => {
                const followed = followedPlayerIds.includes(player.id);
                const displayName = localizePlayerName(player.name, lang);
                const displayRole = localizeRole(player.position, lang);
                const displayTeam = getTeamName(player.team, lang);
                const displayNationalTeam = getTeamName(player.nationalTeam, lang);
                return (
                  <div
                    key={player.id}
                    className="rounded-2xl bg-[#0f1f2f] border border-slate-700/70 p-4 text-white space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <PlayerAvatar
                          name={displayName}
                          number={player.number}
                          color={player.color}
                          photoUrl={player.photoUrl}
                        />
                        <div className="min-w-0">
                          <h3 className="font-display font-bold text-sm truncate">
                            {displayName}
                          </h3>
                          <p className="text-[11px] text-slate-400 truncate">
                            {displayRole} · {displayTeam}
                          </p>
                          <p className="text-[11px] text-emerald-400/90 truncate">
                            {displayNationalTeam}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleId(player.id, setFollowedPlayerIds)}
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                          followed
                            ? 'bg-rose-500/20 text-rose-400'
                            : 'bg-white/5 text-slate-400 hover:text-white'
                        }`}
                        aria-label={
                          followed
                            ? t(`إلغاء متابعة ${displayName}`, `Unfollow ${displayName}`)
                            : t(`متابعة ${displayName}`, `Follow ${displayName}`)
                        }
                      >
                        <Heart className={`w-4 h-4 ${followed ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center pt-1">
                      <div className="py-1.5 rounded-xl bg-[#08131f] border border-slate-800/80">
                        <div className="font-display font-extrabold text-sm text-white tabular-nums">
                          {player.goals}
                        </div>
                        <div className="text-[10px] text-slate-400">{t('أهداف', 'Goals')}</div>
                      </div>
                      <div className="py-1.5 rounded-xl bg-[#08131f] border border-slate-800/80">
                        <div className="font-display font-extrabold text-sm text-white tabular-nums">
                          {player.assists}
                        </div>
                        <div className="text-[10px] text-slate-400">{t('صناعة', 'Assists')}</div>
                      </div>
                      <div className="py-1.5 rounded-xl bg-[#08131f] border border-slate-800/80">
                        <div className="font-display font-extrabold text-sm text-emerald-400 tabular-nums">
                          {player.rating}
                        </div>
                        <div className="text-[10px] text-slate-400">{t('التقييم', 'Rating')}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 4: TOURNAMENTS (Screenshot 6) ================= */}
      {subTab === 'tournaments' && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-white dark:bg-[#0d1c2b] border border-slate-200 dark:border-slate-700/70">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="search"
              value={tournamentQuery}
              onChange={(e) => setTournamentQuery(e.target.value)}
              placeholder={t('ابحث عن دوري أو كأس أو بطولة...', 'Search for a league, cup, or tournament...')}
              className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          {favoriteTournaments.length > 0 && !tournamentQuery.trim() && (
            <section className="space-y-2.5">
              <h2 className="font-display font-bold text-sm text-slate-700 dark:text-slate-300 px-1">
                {t(`المفضلة (${favoriteTournaments.length})`, `Favorites (${favoriteTournaments.length})`)}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {favoriteTournaments.map((tr) => {
                  const trName = getLeagueName(tr.name, lang);
                  const trSub = getLeagueName(tr.subtitle, lang);
                  return (
                    <div
                      key={tr.id}
                      className="rounded-2xl bg-[#0f1f2f] border border-[#e5a93b]/50 p-3.5 flex items-center justify-between gap-3 text-white"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedTournament(tr)}
                        className={`flex items-center gap-3 min-w-0 flex-1 ${isEn ? 'text-left' : 'text-right'} cursor-pointer`}
                      >
                        <LeagueBadge
                          name={trName}
                          color={tr.color}
                          logoUrl={tr.logoUrl}
                        />
                        <div className="min-w-0">
                          <div className="font-display font-bold text-sm truncate">
                            {trName}
                          </div>
                          <div className="text-[11px] text-slate-400 truncate">
                            {trSub}
                          </div>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleId(tr.id, setFavoriteTournamentIds)}
                        className="w-9 h-9 rounded-xl bg-[#e5a93b]/15 text-[#e5a93b] flex items-center justify-center shrink-0 cursor-pointer"
                        aria-label={t(`إزالة ${trName} من المفضلة`, `Remove ${trName} from favorites`)}
                      >
                        <Star className="w-4 h-4 fill-current" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          <section className="space-y-2.5">
            <h2 className="font-display font-bold text-sm text-slate-700 dark:text-slate-300 px-1">
              {t('أهم البطولات', 'Top Leagues')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {filteredTournaments.map((tr) => {
                const isFav = favoriteTournamentIds.includes(tr.id);
                const trName = getLeagueName(tr.name, lang);
                const trSub = getLeagueName(tr.subtitle, lang);
                return (
                  <div
                    key={tr.id}
                    className="rounded-2xl bg-[#0f1f2f] border border-slate-700/70 hover:border-emerald-500/60 transition-colors p-3.5 flex items-center justify-between gap-3 text-white"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedTournament(tr)}
                      className={`flex items-center gap-3 min-w-0 flex-1 ${isEn ? 'text-left' : 'text-right'} cursor-pointer`}
                    >
                      <LeagueBadge
                        name={trName}
                        color={tr.color}
                        logoUrl={tr.logoUrl}
                      />
                      <div className="min-w-0">
                        <div className="font-display font-bold text-sm truncate">
                          {trName}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate">
                          {trSub}
                        </div>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleId(tr.id, setFavoriteTournamentIds)}
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 cursor-pointer ${
                        isFav
                          ? 'bg-[#e5a93b]/15 text-[#e5a93b]'
                          : 'bg-white/5 text-slate-400 hover:text-white'
                      }`}
                      aria-label={
                        isFav
                          ? t(`إزالة ${trName} من المفضلة`, `Remove ${trName} from favorites`)
                          : t(`إضافة ${trName} للمفضلة`, `Add ${trName} to favorites`)
                      }
                    >
                      <Star className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ================= TAB 5: WIDGETS (Screenshot 7) ================= */}
      {subTab === 'widgets' && (
        <div className="space-y-4">
          <div className="px-1">
            <h2 className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
              {t('معرض الودجت', 'Widgets Gallery')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {t('اضغط على القلب لتثبيت بطاقتك المفضلة في الأعلى', 'Tap the heart to pin your favorite widget to the top')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {widgetCards.map((w) => {
              const pinned = pinnedWidgetIds.includes(w.id);
              return (
                <div
                  key={w.id}
                  className={`rounded-2xl bg-[#0d1c2b] border p-4 text-white flex flex-col gap-3 ${
                    pinned ? 'border-emerald-500/80' : 'border-slate-700/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                      <h3 className="font-display font-bold text-sm truncate">
                        {w.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleId(w.id, setPinnedWidgetIds)}
                      className={`w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer ${
                        pinned
                          ? 'bg-rose-500/20 text-rose-400'
                          : 'bg-white/5 text-slate-400 hover:text-white'
                      }`}
                      aria-label={pinned ? t('إلغاء تثبيت الودجت', 'Unpin widget') : t('تثبيت الودجت', 'Pin widget')}
                    >
                      <Heart className={`w-4 h-4 ${pinned ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Widget Body */}
                  {w.kind === 'live' && featuredLive && (
                    <div className="rounded-xl bg-[#08131f] border border-slate-800/80 p-3.5 space-y-3 flex-1 flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span className="truncate">{getLeagueName(featuredLive.league, lang)}</span>
                        <span className="text-emerald-400 font-bold tabular-nums">
                          {featuredLive.status === 'live' ? `${featuredLive.minute}'` : featuredLive.time}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex flex-col items-center gap-1 flex-1 min-w-0">
                          <TeamBadge
                            abbr={featuredLive.homeAbbr}
                            color={featuredLive.homeColor}
                            logoUrl={featuredLive.homeLogoUrl}
                            size="sm"
                          />
                          <span className="text-xs font-display font-bold truncate max-w-full">
                            {getTeamName(featuredLive.homeTeam, lang)}
                          </span>
                        </div>
                        <div className="font-display font-extrabold text-xl tabular-nums shrink-0">
                          {featuredLive.homeScore ?? 0} - {featuredLive.awayScore ?? 0}
                        </div>
                        <div className="flex flex-col items-center gap-1 flex-1 min-w-0">
                          <TeamBadge
                            abbr={featuredLive.awayAbbr}
                            color={featuredLive.awayColor}
                            logoUrl={featuredLive.awayLogoUrl}
                            size="sm"
                          />
                          <span className="text-xs font-display font-bold truncate max-w-full">
                            {getTeamName(featuredLive.awayTeam, lang)}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onWatchChannelById(featuredLive.channelId)}
                        className="w-full py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-display font-bold text-xs cursor-pointer"
                      >
                        {t('مشاهدة المباراة', 'Watch Match')}
                      </button>
                    </div>
                  )}

                  {w.kind === 'next' && featuredNext && (
                    <div className="rounded-xl bg-[#08131f] border border-slate-800/80 p-3.5 space-y-3 flex-1 flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span className="truncate">{getLeagueName(featuredNext.league, lang)}</span>
                        <span className="text-[#e5a93b] font-bold">{t('قادمة', 'Upcoming')}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex flex-col items-center gap-1 flex-1 min-w-0">
                          <TeamBadge
                            abbr={featuredNext.homeAbbr}
                            color={featuredNext.homeColor}
                            logoUrl={featuredNext.homeLogoUrl}
                            size="sm"
                          />
                          <span className="text-xs font-display font-bold truncate max-w-full">
                            {getTeamName(featuredNext.homeTeam, lang)}
                          </span>
                        </div>
                        <div className="font-display font-extrabold text-lg text-[#e5a93b] tabular-nums shrink-0">
                          {featuredNext.time}
                        </div>
                        <div className="flex flex-col items-center gap-1 flex-1 min-w-0">
                          <TeamBadge
                            abbr={featuredNext.awayAbbr}
                            color={featuredNext.awayColor}
                            logoUrl={featuredNext.awayLogoUrl}
                            size="sm"
                          />
                          <span className="text-xs font-display font-bold truncate max-w-full">
                            {getTeamName(featuredNext.awayTeam, lang)}
                          </span>
                        </div>
                      </div>
                      <div className="text-[11px] text-slate-400 text-center truncate">
                        {getBroadcastLabel(featuredNext.channelName, lang)}
                      </div>
                    </div>
                  )}

                  {w.kind === 'top' && (
                    <div className="rounded-xl bg-[#08131f] border border-slate-800/80 p-3 space-y-2 flex-1">
                      {widgetPool.slice(0, 4).map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setDetailMatch({ match: m, tab: 'summary' })}
                          className="w-full flex items-center justify-between gap-2 text-xs py-1 px-2 rounded-lg hover:bg-white/5 cursor-pointer"
                        >
                          <span className={`truncate flex-1 ${isEn ? 'text-left' : 'text-right'} font-display font-semibold`}>
                            {getTeamName(m.homeTeam, lang)} × {getTeamName(m.awayTeam, lang)}
                          </span>
                          <span className="tabular-nums font-bold text-emerald-400 shrink-0">
                            {m.status === 'upcoming'
                              ? m.time
                              : `${m.homeScore ?? 0}-${m.awayScore ?? 0}`}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {w.kind === 'clock' && (
                    <div className="rounded-xl bg-gradient-to-br from-[#0b2540] to-[#08131f] border border-slate-700/60 p-4 flex-1 flex flex-col items-center justify-center text-center gap-2">
                      <div className="flex items-center gap-1.5 text-emerald-400 text-[11px] font-display font-bold">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{t('التوقيت الحالي', 'Current Time')}</span>
                      </div>
                      <div className="font-display font-extrabold text-3xl tracking-wider tabular-nums text-white" dir="ltr">
                        {formattedClock}
                      </div>
                      <div className="text-xs text-slate-300">{formattedArabicDate}</div>
                      {featuredLive && (
                        <div className="mt-2 pt-2 border-t border-white/10 w-full flex items-center justify-between text-[11px]">
                          <span className="truncate">
                            {getTeamName(featuredLive.homeTeam, lang)} × {getTeamName(featuredLive.awayTeam, lang)}
                          </span>
                          <span className="text-emerald-400 font-bold tabular-nums shrink-0 ms-2">
                            {featuredLive.homeScore ?? 0} : {featuredLive.awayScore ?? 0}
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  {w.kind === 'detail' && detailedLive && (
                    <div className="rounded-xl bg-[#08131f] border border-slate-800/80 p-3.5 space-y-2.5 flex-1">
                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span className="truncate">{getLeagueName(detailedLive.league, lang)}</span>
                        <span className="flex items-center gap-1 text-emerald-400 font-bold">
                          <Activity className="w-3 h-3" />
                          {detailedLive.status === 'live' ? `${detailedLive.minute}'` : t('محدث', 'Updated')}
                        </span>
                      </div>
                      <div className="flex items-center justify-between font-display font-bold text-sm">
                        <span className="truncate">{getTeamName(detailedLive.homeTeam, lang)}</span>
                        <span className="tabular-nums text-emerald-400 mx-2 shrink-0">
                          {detailedLive.homeScore ?? 0} - {detailedLive.awayScore ?? 0}
                        </span>
                        <span className={`truncate ${isEn ? 'text-right' : 'text-left'}`}>
                          {getTeamName(detailedLive.awayTeam, lang)}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-300 space-y-1 border-t border-slate-800/80 pt-2">
                        {(detailedLive.homeScorers || []).slice(0, 2).map((s) => (
                          <div key={s} className="truncate text-emerald-300/90">
                            {localizeScorerEntry(s, lang)}
                          </div>
                        ))}
                        {(detailedLive.awayScorers || []).slice(0, 2).map((s) => (
                          <div key={s} className="truncate text-sky-300/90">
                            {localizeScorerEntry(s, lang)}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {w.kind === 'table' && (
                    <div className="rounded-xl bg-[#08131f] border border-slate-800/80 overflow-hidden flex-1">
                      <div className="px-3 py-1.5 bg-[#102030] text-[10px] font-display font-bold text-slate-400 flex items-center justify-between">
                        <span>{t('المواجهة', 'Fixture')}</span>
                        <span>{t('الحالة', 'Status')}</span>
                      </div>
                      <div className="divide-y divide-slate-800/70">
                        {(liveMatches.length > 0 ? liveMatches : widgetPool).slice(0, 4).map((m) => (
                          <div
                            key={m.id}
                            className="px-3 py-2 flex items-center justify-between gap-2 text-xs"
                          >
                            <span className="truncate font-display font-semibold">
                              {getTeamName(m.homeTeam, lang)} - {getTeamName(m.awayTeam, lang)}
                            </span>
                            <span className="tabular-nums font-bold text-emerald-400 shrink-0">
                              {m.status === 'upcoming'
                                ? m.time
                                : `${m.homeScore ?? 0}:${m.awayScore ?? 0}`}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================= MODAL: ADD TEAM / NATIONAL TEAM ================= */}
      {teamPickerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t('إضافة فريق أو منتخب', 'Add Club or National Team')}
        >
          <div className="w-full max-w-lg rounded-2xl bg-[#0d1f33] border border-slate-700/70 text-white shadow-2xl overflow-hidden flex flex-col max-h-[86vh]">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700/60">
              <h2 className="font-display font-bold text-base">
                {t('إضافة فريق أو منتخب', 'Add Club or National Team')}
              </h2>
              <button
                type="button"
                onClick={() => setTeamPickerOpen(false)}
                className="w-9 h-9 rounded-xl hover:bg-white/10 flex items-center justify-center cursor-pointer"
                aria-label={t('إغلاق', 'Close')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 space-y-2.5 border-b border-slate-700/50">
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#071524] border border-slate-700/70">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="search"
                  autoFocus
                  value={teamPickerQuery}
                  onChange={(e) => setTeamPickerQuery(e.target.value)}
                  placeholder={t('ابحث عن نادٍ أو منتخب...', 'Search for a club or national team...')}
                  className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                {(
                  [
                    { id: 'all', label: t('الكل', 'All') },
                    { id: 'club', label: t('أندية', 'Clubs') },
                    { id: 'national', label: t('منتخبات', 'National Teams') },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTeamPickerType(opt.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-display font-bold cursor-pointer ${
                      teamPickerType === opt.id
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-[#102030] text-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {pickerTeams.map((team) => {
                const followed = followedTeamIds.includes(team.id);
                return (
                  <button
                    key={team.id}
                    type="button"
                    onClick={() => toggleId(team.id, setFollowedTeamIds)}
                    className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${isEn ? 'text-left' : 'text-right'} transition-colors cursor-pointer ${
                      followed
                        ? 'bg-emerald-500/15 border-emerald-500/70'
                        : 'bg-[#08131f] border-slate-700/60 hover:border-slate-500'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {team.logoUrl ? (
                        <TeamBadge
                          abbr={team.abbr}
                          color={team.color}
                          logoUrl={team.logoUrl}
                          size="sm"
                        />
                      ) : team.flagCode ? (
                        <CountryFlag
                          code={team.flagCode}
                          className="w-8 h-6 rounded shrink-0"
                        />
                      ) : (
                        <TeamBadge abbr={team.abbr} color={team.color} size="sm" />
                      )}
                      <div className="min-w-0">
                        <div className="font-display font-bold text-xs truncate">
                          {getTeamName(team.name, lang)}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">
                          {team.type === 'national'
                            ? t('منتخب وطني', 'National Team')
                            : getTeamName(team.country, lang)}
                        </div>
                      </div>
                    </div>
                    <Heart
                      className={`w-4 h-4 shrink-0 ${
                        followed ? 'fill-emerald-400 text-emerald-400' : 'text-slate-500'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: MATCH DETAILS (Lineup / Standings / Summary) ================= */}
      {detailMatch && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t('تفاصيل المباراة', 'Match Details')}
        >
          <div className="w-full max-w-xl rounded-2xl bg-[#0d1f33] border border-slate-700/70 text-white shadow-2xl overflow-hidden flex flex-col max-h-[88vh]">
            <div className="px-4 py-3 border-b border-slate-700/60 flex items-center justify-between gap-2">
              <div className="font-display font-bold text-sm truncate">
                {getTeamName(detailMatch.match.homeTeam, lang)} × {getTeamName(detailMatch.match.awayTeam, lang)}
              </div>
              <button
                type="button"
                onClick={() => setDetailMatch(null)}
                className="w-9 h-9 rounded-xl hover:bg-white/10 flex items-center justify-center cursor-pointer"
                aria-label={t('إغلاق', 'Close')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-4 pt-3 flex items-center gap-2 border-b border-slate-800 pb-3">
              {(
                [
                  { id: 'lineup', label: t('التشكيلة', 'Lineup') },
                  { id: 'standings', label: t('الترتيب', 'Standings') },
                  { id: 'summary', label: t('الملخص', 'Summary') },
                ] as const
              ).map((tabItem) => (
                <button
                  key={tabItem.id}
                  type="button"
                  onClick={() => setDetailMatch({ ...detailMatch, tab: tabItem.id })}
                  className={`flex-1 py-2 rounded-xl text-xs font-display font-bold cursor-pointer ${
                    detailMatch.tab === tabItem.id
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-[#102030] text-slate-300'
                  }`}
                >
                  {tabItem.label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {detailMatch.tab === 'lineup' && (
                <div className="space-y-3">
                  {loadingDetail && !liveLineups && (
                    <div className="text-center text-[11px] text-slate-400 font-display">
                      {t('جارٍ جلب التشكيلة الرسمية للمباراة...', 'Loading official match lineups...')}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      {
                        name: detailMatch.match.homeTeam,
                        players:
                          liveLineups?.home && liveLineups.home.length > 0
                            ? liveLineups.home
                            : buildLineup(detailMatch.match.homeTeam),
                      },
                      {
                        name: detailMatch.match.awayTeam,
                        players:
                          liveLineups?.away && liveLineups.away.length > 0
                            ? liveLineups.away
                            : buildLineup(detailMatch.match.awayTeam),
                      },
                    ].map((side) => (
                      <div key={side.name} className="space-y-1.5">
                        <h4 className="font-display font-bold text-xs text-emerald-400 mb-2">
                          {getTeamName(side.name, lang)}
                        </h4>
                        {side.players.map((pl) => (
                          <div
                            key={`${pl.num}-${pl.name}`}
                            className="px-2.5 py-1.5 rounded-lg bg-[#08131f] flex items-center justify-between text-xs gap-2"
                          >
                            <span className="truncate">{localizePlayerName(pl.name, lang)}</span>
                            <span className="text-[10px] text-slate-400 shrink-0">
                              {localizeRole(pl.role, lang)}
                            </span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {detailMatch.tab === 'standings' && (() => {
                const tr = findTournamentForLeague(detailMatch.match.league);
                const rows = liveStandings && liveStandings.length > 0 ? liveStandings : tr.standings;
                return (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display font-bold text-xs text-emerald-400">
                        {getLeagueName(detailMatch.match.league, lang)}
                      </h4>
                      {loadingDetail && !liveStandings && (
                        <span className="text-[10px] text-slate-400 font-display">
                          {t('جارٍ التحديث...', 'Updating...')}
                        </span>
                      )}
                    </div>
                    <div className="overflow-x-auto rounded-xl border border-slate-800">
                      <table className={`w-full text-xs ${isEn ? 'text-left' : 'text-right'}`}>
                        <thead className="bg-[#08131f] text-slate-400">
                          <tr>
                            <th className="py-2 px-3">#</th>
                            <th className="py-2 px-3">{t('الفريق', 'Team')}</th>
                            <th className="py-2 px-2">{t('لعب', 'P')}</th>
                            <th className="py-2 px-2">{t('ف', 'W')}</th>
                            <th className="py-2 px-2">{t('ت', 'D')}</th>
                            <th className="py-2 px-2">{t('خ', 'L')}</th>
                            <th className="py-2 px-3">{t('نقاط', 'Pts')}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/70 tabular-nums">
                          {rows.map((row) => (
                            <tr key={`${row.rank}-${row.team}`}>
                              <td className="py-2 px-3 font-bold">{row.rank}</td>
                              <td className="py-2 px-3 font-display font-bold">
                                <div className="flex items-center gap-2">
                                  {row.logoUrl && (
                                    <img
                                      src={row.logoUrl}
                                      alt={getTeamName(row.team, lang)}
                                      referrerPolicy="no-referrer"
                                      className="w-5 h-5 object-contain rounded-full bg-white p-0.5 shrink-0"
                                    />
                                  )}
                                  <span className="truncate">{getTeamName(row.team, lang)}</span>
                                </div>
                              </td>
                              <td className="py-2 px-2">{row.played}</td>
                              <td className="py-2 px-2">{row.won}</td>
                              <td className="py-2 px-2">{row.drawn}</td>
                              <td className="py-2 px-2">{row.lost}</td>
                              <td className="py-2 px-3 font-bold text-emerald-400">{row.points}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })()}

              {detailMatch.tab === 'summary' && (
                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#08131f] flex items-center justify-between">
                    <span className="text-slate-400">{t('النتيجة', 'Score')}</span>
                    <span className="font-display font-extrabold text-base tabular-nums">
                      {detailMatch.match.status === 'upcoming'
                        ? t(`لم تبدأ · ${detailMatch.match.time}`, `Kickoff · ${detailMatch.match.time}`)
                        : `${detailMatch.match.homeScore ?? 0} : ${detailMatch.match.awayScore ?? 0}`}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#08131f] space-y-1.5">
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-400">{t('البطولة', 'League')}</span>
                      <span className="font-display font-bold text-end">
                        {getLeagueName(detailMatch.match.league, lang)}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-400">{t('الملعب', 'Stadium')}</span>
                      <span className="text-end">{detailMatch.match.stadium}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-400">{t('المعلق', 'Commentator')}</span>
                      <span className="text-end">{detailMatch.match.commentator}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-400">{t('القناة الناقلة', 'Broadcast')}</span>
                      <span className="text-sky-400 font-bold text-end">
                        {getBroadcastLabel(detailMatch.match.channelName, lang)}
                      </span>
                    </div>
                  </div>
                  {(detailMatch.match.homeScorers?.length ||
                    detailMatch.match.awayScorers?.length) ? (
                    <div className="p-3 rounded-xl bg-[#08131f] space-y-2">
                      <div className="font-display font-bold text-emerald-400">
                        {t('أحداث المباراة والأهداف', 'Match Events & Goals')}
                      </div>
                      {detailMatch.match.homeScorers?.map((g) => (
                        <div key={g} className="text-emerald-300">
                          {getTeamName(detailMatch.match.homeTeam, lang)}: {localizeScorerEntry(g, lang)}
                        </div>
                      ))}
                      {detailMatch.match.awayScorers?.map((g) => (
                        <div key={g} className="text-sky-300">
                          {getTeamName(detailMatch.match.awayTeam, lang)}: {localizeScorerEntry(g, lang)}
                        </div>
                      ))}
                    </div>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => {
                      onWatchChannelById(detailMatch.match.channelId);
                      setDetailMatch(null);
                    }}
                    className="w-full py-2.5 rounded-xl bg-[#0b58b3] hover:bg-[#0e68d1] font-display font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    {t(
                      `مشاهدة عبر ${getBroadcastLabel(detailMatch.match.channelName, lang)}`,
                      `Watch on ${getBroadcastLabel(detailMatch.match.channelName, lang)}`
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: TOURNAMENT STANDINGS ================= */}
      {selectedTournament && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={getLeagueName(selectedTournament.name, lang)}
        >
          <div className="w-full max-w-lg rounded-2xl bg-[#0d1f33] border border-slate-700/70 text-white shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
            <div className="px-4 py-3 border-b border-slate-700/60 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <LeagueBadge
                  name={getLeagueName(selectedTournament.name, lang)}
                  color={selectedTournament.color}
                  logoUrl={selectedTournament.logoUrl}
                />
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-sm truncate">
                    {getLeagueName(selectedTournament.name, lang)}
                  </h3>
                  <p className="text-[11px] text-slate-400 truncate">
                    {getLeagueName(selectedTournament.subtitle, lang)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTournament(null)}
                className="w-9 h-9 rounded-xl hover:bg-white/10 flex items-center justify-center cursor-pointer"
                aria-label={t('إغلاق', 'Close')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto">
              <div className="overflow-x-auto rounded-xl border border-slate-800">
                <table className={`w-full text-xs ${isEn ? 'text-left' : 'text-right'}`}>
                  <thead className="bg-[#08131f] text-slate-400">
                    <tr>
                      <th className="py-2 px-3">#</th>
                      <th className="py-2 px-3">{t('الفريق', 'Team')}</th>
                      <th className="py-2 px-2">{t('لعب', 'P')}</th>
                      <th className="py-2 px-2">{t('ف', 'W')}</th>
                      <th className="py-2 px-2">{t('ت', 'D')}</th>
                      <th className="py-2 px-2">{t('خ', 'L')}</th>
                      <th className="py-2 px-3">{t('نقاط', 'Pts')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 tabular-nums">
                    {selectedTournament.standings.map((row) => (
                      <tr key={row.rank}>
                        <td className="py-2 px-3 font-bold">{row.rank}</td>
                        <td className="py-2 px-3 font-display font-bold">
                          <div className="flex items-center gap-2">
                            {row.logoUrl && (
                              <img
                                src={row.logoUrl}
                                alt={getTeamName(row.team, lang)}
                                referrerPolicy="no-referrer"
                                className="w-5 h-5 object-contain rounded-full bg-white p-0.5 shrink-0"
                              />
                            )}
                            <span className="truncate">{getTeamName(row.team, lang)}</span>
                          </div>
                        </td>
                        <td className="py-2 px-2">{row.played}</td>
                        <td className="py-2 px-2">{row.won}</td>
                        <td className="py-2 px-2">{row.drawn}</td>
                        <td className="py-2 px-2">{row.lost}</td>
                        <td className="py-2 px-3 font-bold text-emerald-400">{row.points}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* ================= MODAL: NATIONAL / CLUB SQUAD LINEUP ================= */}
      {selectedSquadTeam && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t(`تشكيلة ${selectedSquadTeam.name}`, `${getTeamName(selectedSquadTeam.name, lang)} Squad`)}
        >
          <div className="w-full max-w-md rounded-2xl bg-[#0d1f33] border border-slate-700/70 text-white shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
            <div className="px-4 py-3 border-b border-slate-700/60 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <TeamBadge
                  abbr={selectedSquadTeam.abbr}
                  color={selectedSquadTeam.color}
                  logoUrl={selectedSquadTeam.logoUrl}
                  size="sm"
                />
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-sm truncate">
                    {getTeamName(selectedSquadTeam.name, lang)}
                  </h3>
                  <p className="text-[11px] text-slate-400 truncate">
                    {t('التشكيلة الأساسية', 'Starting XI')} · {getLeagueName(selectedSquadTeam.league, lang)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSquadTeam(null)}
                className="w-9 h-9 rounded-xl hover:bg-white/10 flex items-center justify-center cursor-pointer"
                aria-label={t('إغلاق', 'Close')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-1.5">
              {buildLineup(selectedSquadTeam.name).map((pl) => (
                <div
                  key={`${pl.num}-${pl.name}`}
                  className="px-3 py-2 rounded-xl bg-[#08131f] border border-slate-800/80 flex items-center justify-between gap-2 text-xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-6 h-6 rounded-lg bg-emerald-500/15 text-emerald-400 font-display font-extrabold text-[11px] flex items-center justify-center tabular-nums shrink-0">
                      {pl.num}
                    </span>
                    <span className="font-display font-semibold truncate">
                      {localizePlayerName(pl.name, lang)}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 shrink-0">
                    {localizeRole(pl.role, lang)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {/* ================= MODAL: FULL LIVE 211 FIFA NATIONAL TEAM PROFILE ================= */}
      {selectedFifaTeam && (
        <NationalTeamModal
          team={selectedFifaTeam}
          followed={followedTeamIds.includes(getCatalogIdForFifaTeam(selectedFifaTeam))}
          onToggleFollow={() =>
            toggleId(getCatalogIdForFifaTeam(selectedFifaTeam), setFollowedTeamIds)
          }
          fallbackLineup={buildLineup(selectedFifaTeam.nameAr)}
          onClose={() => setSelectedFifaTeam(null)}
        />
      )}
    </div>
  );
}
