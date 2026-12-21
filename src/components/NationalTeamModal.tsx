import { useEffect, useState } from 'react';
import {
  Calendar,
  CalendarClock,
  Heart,
  Loader2,
  MapPin,
  RefreshCw,
  Shield,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import type { FifaNationalTeam } from '../data/fifa211Teams';
import {
  fetchNationalTeamProfile,
  type NationalSquadPlayer,
  type NationalTeamProfile,
  type PositionGroup,
} from '../services/nationalTeamsApi';
import type { LineupPlayer } from '../data/sportsHubData';
import {
  formatLocalizedDate,
  getBroadcastLabel,
  getConfederationLabel,
  getLeagueName,
  getTeamName,
  useLanguage,
} from '../i18n/LanguageContext';
import { localizePlayerName, localizeRole } from '../utils/playerNames';

interface NationalTeamModalProps {
  team: FifaNationalTeam;
  followed: boolean;
  onToggleFollow: () => void;
  fallbackLineup: LineupPlayer[];
  onClose: () => void;
}

type ModalTab = 'lineup' | 'players' | 'results' | 'upcoming';

const GROUP_LABELS: { key: PositionGroup; labelAr: string; labelEn: string }[] = [
  { key: 'gk', labelAr: 'حراس المرمى', labelEn: 'Goalkeepers' },
  { key: 'def', labelAr: 'المدافعون', labelEn: 'Defenders' },
  { key: 'mid', labelAr: 'لاعبو الوسط', labelEn: 'Midfielders' },
  { key: 'fwd', labelAr: 'المهاجمون', labelEn: 'Forwards' },
];

function Emblem({
  logoUrl,
  abbr,
  color,
  size = 'md',
}: {
  logoUrl?: string;
  abbr: string;
  color: string;
  size?: 'sm' | 'md';
}) {
  const [err, setErr] = useState(false);
  const cls = size === 'sm' ? 'w-8 h-8 text-[10px]' : 'w-12 h-12 text-xs';
  if (logoUrl && !err) {
    return (
      <div
        className={`${cls} rounded-full bg-white/95 p-1 flex items-center justify-center ring-2 ring-white/15 shrink-0 overflow-hidden`}
      >
        <img
          src={logoUrl}
          alt={abbr}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setErr(true)}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }
  return (
    <div
      className={`${cls} rounded-full flex items-center justify-center font-display font-extrabold text-white ring-2 ring-white/15 shrink-0`}
      style={{ backgroundColor: color }}
    >
      {abbr.slice(0, 3)}
    </div>
  );
}

export function NationalTeamModal({
  team,
  followed,
  onToggleFollow,
  fallbackLineup,
  onClose,
}: NationalTeamModalProps) {
  const { lang, isEn, t } = useLanguage();
  const [tab, setTab] = useState<ModalTab>('lineup');
  const [profile, setProfile] = useState<NationalTeamProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const load = (force = false) => {
    setLoading(true);
    fetchNationalTeamProfile(team, force)
      .then((res) => setProfile(res))
      .catch(() => setProfile(null))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load(false);
  }, [team.espnId]);

  const teamDisplayName = isEn ? `${team.nameEn} National Team` : team.nameAr;
  const teamCountryName = isEn ? team.nameEn : team.countryAr;

  const displayedXi =
    profile?.startingXi && profile.startingXi.length > 0
      ? profile.startingXi
      : fallbackLineup;

  const groupedPlayers: Record<PositionGroup, NationalSquadPlayer[]> = {
    gk: [],
    def: [],
    mid: [],
    fwd: [],
  };
  for (const p of profile?.players || []) {
    groupedPlayers[p.positionGroup].push(p);
  }

  const xiSourceText = (() => {
    if (!profile?.startingXiSourceLabel) return undefined;
    if (!isEn) return profile.startingXiSourceLabel;
    const latestFinished = profile.recentMatches.find((m) => m.status === 'finished');
    if (latestFinished && profile.startingXiSourceLabel.includes('التشكيلة الرسمية')) {
      return `Official XI vs ${getTeamName(latestFinished.opponentNameAr, lang)} (${formatLocalizedDate(latestFinished.dateIso, lang)})`;
    }
    return 'Starting XI from official national team squad';
  })();

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={teamDisplayName}
    >
      <div className="w-full max-w-2xl rounded-2xl bg-[#0d1f33] border border-slate-700/70 text-white shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div
          className={`p-4 border-b border-slate-700/60 ${
            isEn ? 'bg-gradient-to-r' : 'bg-gradient-to-l'
          } from-[#102b46] to-[#0d1f33]`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <Emblem
                logoUrl={team.logoUrl}
                abbr={team.abbr}
                color={team.color}
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-display font-extrabold text-base sm:text-lg truncate">
                    {teamDisplayName}
                  </h2>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 text-[10px] font-display font-bold">
                    {team.abbr}
                  </span>
                </div>
                <p className="text-xs text-slate-300 truncate mt-0.5">
                  {getConfederationLabel(team.confederation, lang)} ·{' '}
                  {getLeagueName(team.leagueAr, lang)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onToggleFollow}
                className={`w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer transition-colors ${
                  followed
                    ? 'bg-rose-500/20 text-rose-400'
                    : 'bg-white/5 text-slate-300 hover:text-white'
                }`}
                aria-label={
                  followed
                    ? t(`إلغاء متابعة ${team.nameAr}`, `Unfollow ${team.nameEn}`)
                    : t(`متابعة ${team.nameAr}`, `Follow ${team.nameEn}`)
                }
              >
                <Heart className={`w-4 h-4 ${followed ? 'fill-current' : ''}`} />
              </button>
              <button
                type="button"
                onClick={() => load(true)}
                disabled={loading}
                className="w-9 h-9 rounded-xl bg-white/5 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer disabled:opacity-50"
                aria-label={t('تحديث بيانات المنتخب', 'Refresh team data')}
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-xl hover:bg-white/10 flex items-center justify-center cursor-pointer"
                aria-label={t('إغلاق', 'Close')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick stats row */}
          {profile && profile.record.played > 0 && (
            <div className="mt-3 grid grid-cols-5 gap-2 text-center">
              <div className="py-1.5 rounded-xl bg-[#08131f]/80 border border-slate-700/60">
                <div className="font-display font-extrabold text-sm tabular-nums">
                  {profile.record.played}
                </div>
                <div className="text-[10px] text-slate-400">
                  {t('مباريات', 'Played')}
                </div>
              </div>
              <div className="py-1.5 rounded-xl bg-[#08131f]/80 border border-slate-700/60">
                <div className="font-display font-extrabold text-sm text-emerald-400 tabular-nums">
                  {profile.record.won}
                </div>
                <div className="text-[10px] text-slate-400">
                  {t('فوز', 'Won')}
                </div>
              </div>
              <div className="py-1.5 rounded-xl bg-[#08131f]/80 border border-slate-700/60">
                <div className="font-display font-extrabold text-sm text-amber-300 tabular-nums">
                  {profile.record.drawn}
                </div>
                <div className="text-[10px] text-slate-400">
                  {t('تعادل', 'Drawn')}
                </div>
              </div>
              <div className="py-1.5 rounded-xl bg-[#08131f]/80 border border-slate-700/60">
                <div className="font-display font-extrabold text-sm text-rose-400 tabular-nums">
                  {profile.record.lost}
                </div>
                <div className="text-[10px] text-slate-400">
                  {t('خسارة', 'Lost')}
                </div>
              </div>
              <div className="py-1.5 rounded-xl bg-[#08131f]/80 border border-slate-700/60">
                <div className="font-display font-extrabold text-sm text-sky-300 tabular-nums">
                  {profile.record.goalsFor}:{profile.record.goalsAgainst}
                </div>
                <div className="text-[10px] text-slate-400">
                  {t('الأهداف', 'Goals')}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sub-tabs */}
        <div className="px-4 py-2.5 border-b border-slate-800 grid grid-cols-4 gap-1.5">
          {(
            [
              { id: 'lineup', label: t('التشكيلة', 'Lineup'), icon: Shield },
              {
                id: 'players',
                label: `${t('اللاعبون', 'Squad')}${profile?.players.length ? ` (${profile.players.length})` : ''}`,
                icon: Users,
              },
              {
                id: 'results',
                label: `${t('المباريات', 'Results')}${profile?.recentMatches.length ? ` (${profile.recentMatches.length})` : ''}`,
                icon: Calendar,
              },
              {
                id: 'upcoming',
                label: `${t('القادمة', 'Upcoming')}${profile?.upcomingMatches.length ? ` (${profile.upcomingMatches.length})` : ''}`,
                icon: CalendarClock,
              },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`py-2 px-1.5 rounded-xl text-[11px] sm:text-xs font-display font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                  tab === item.id
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-[#102030] text-slate-300 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5 hidden sm:block shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {loading && !profile && (
            <div className="py-12 flex flex-col items-center justify-center gap-2 text-slate-400 text-xs font-display">
              <Loader2 className="w-6 h-6 animate-spin text-emerald-400" />
              <span>
                {t(
                  `جارٍ جلب بيانات ${team.nameAr} المباشرة...`,
                  `Loading live data for ${team.nameEn}...`
                )}
              </span>
            </div>
          )}

          {/* TAB 1: STARTING XI */}
          {tab === 'lineup' && (!loading || profile || displayedXi.length > 0) && (
            <div className="space-y-2.5">
              {xiSourceText && (
                <div className="px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-[11px] text-emerald-300 font-display font-semibold">
                  {xiSourceText}
                </div>
              )}
              {displayedXi.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-400 font-display">
                  {t(
                    'لا تتوفر تشكيلة منشورة لهذا المنتخب حاليًا',
                    'No published lineup available for this team yet'
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {displayedXi.map((pl, idx) => (
                    <div
                      key={`${pl.num}-${pl.name}-${idx}`}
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
              )}
            </div>
          )}

          {/* TAB 2: FULL REAL SQUAD PLAYERS */}
          {tab === 'players' && !loading && (
            <>
              {!profile || profile.players.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-400 font-display">
                  {t(
                    'لا توجد قائمة لاعبين متاحة حاليًا لهذا المنتخب',
                    'No squad list currently available for this team'
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {GROUP_LABELS.map(({ key, labelAr, labelEn }) => {
                    const list = groupedPlayers[key];
                    if (list.length === 0) return null;
                    return (
                      <div key={key} className="space-y-1.5">
                        <h3 className="font-display font-bold text-xs text-emerald-400 px-1">
                          {isEn ? labelEn : labelAr} ({list.length})
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {list.map((p) => (
                            <div
                              key={p.id}
                              className="px-3 py-2 rounded-xl bg-[#08131f] border border-slate-800/80 flex items-center justify-between gap-2 text-xs"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="w-7 h-7 rounded-lg bg-sky-500/15 text-sky-300 font-display font-extrabold text-[11px] flex items-center justify-center tabular-nums shrink-0">
                                  {p.jersey || '—'}
                                </span>
                                <div className="min-w-0">
                                  <div className="font-display font-bold truncate">
                                    {localizePlayerName(p.name, lang)}
                                  </div>
                                  <div className="text-[10px] text-slate-400 truncate">
                                    {localizeRole(p.positionAr, lang)}
                                    {p.age ? ` · ${p.age} ${t('سنة', 'yrs')}` : ''}
                                    {p.height ? ` · ${p.height}` : ''}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {/* TAB 3: RECENT MATCHES & RESULTS */}
          {tab === 'results' && !loading && (
            <>
              {!profile || profile.recentMatches.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-400 font-display">
                  {t('لا توجد نتائج مباريات مسجلة حاليًا', 'No recent match results found')}
                </div>
              ) : (
                <div className="space-y-2">
                  {profile.recentMatches.slice(0, 18).map((m) => (
                    <div
                      key={m.id}
                      className="p-3 rounded-xl bg-[#08131f] border border-slate-800/80 space-y-2"
                    >
                      <div className="flex items-center justify-between text-[11px] text-slate-400 gap-2">
                        <span className="flex items-center gap-1 truncate">
                          <Trophy className="w-3 h-3 text-emerald-400 shrink-0" />
                          {getLeagueName(m.leagueNameAr, lang)}
                        </span>
                        <span className="shrink-0 tabular-nums">
                          {formatLocalizedDate(m.dateIso, lang)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-xs font-display font-bold">
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <Emblem
                            logoUrl={team.logoUrl}
                            abbr={team.abbr}
                            color={team.color}
                            size="sm"
                          />
                          <span className="truncate">{teamCountryName}</span>
                        </div>
                        <div className="px-3 py-1 rounded-lg bg-[#102030] tabular-nums text-sm shrink-0">
                          {m.teamScore ?? 0} : {m.opponentScore ?? 0}
                        </div>
                        <div className="flex items-center gap-2 flex-1 min-w-0 justify-end">
                          <span className={`truncate ${isEn ? 'text-right' : 'text-left'}`}>
                            {getTeamName(m.opponentNameAr, lang)}
                          </span>
                          <Emblem
                            logoUrl={m.opponentLogoUrl}
                            abbr={m.opponentAbbr}
                            color="#334155"
                            size="sm"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* TAB 4: UPCOMING FIXTURES */}
          {tab === 'upcoming' && !loading && (
            <>
              {!profile || profile.upcomingMatches.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-400 font-display space-y-1">
                  <p>
                    {t(
                      'لا توجد مباريات قادمة مجدولة رسميًا لهذا المنتخب حاليًا',
                      'No officially scheduled upcoming fixtures for this team yet'
                    )}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {t(
                      'ستظهر تلقائيًا فور إعلان مواعيد التوقف الدولي أو التصفيات',
                      'Fixtures appear automatically once international windows or qualifiers are announced'
                    )}
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {profile.upcomingMatches.slice(0, 15).map((m) => (
                    <div
                      key={m.id}
                      className="p-3 rounded-xl bg-[#08131f] border border-emerald-500/25 space-y-2"
                    >
                      <div className="flex items-center justify-between text-[11px] text-slate-400 gap-2">
                        <span className="flex items-center gap-1 truncate text-emerald-400 font-display font-semibold">
                          <Trophy className="w-3 h-3 shrink-0" />
                          {getLeagueName(m.leagueNameAr, lang)}
                        </span>
                        <span className="shrink-0 tabular-nums">
                          {formatLocalizedDate(m.dateIso, lang)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-xs font-display font-bold">
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <Emblem
                            logoUrl={team.logoUrl}
                            abbr={team.abbr}
                            color={team.color}
                            size="sm"
                          />
                          <span className="truncate">{teamCountryName}</span>
                        </div>
                        <div className="px-3 py-1 rounded-lg bg-[#102030] text-[#e5a93b] tabular-nums text-xs shrink-0">
                          {m.timeLabel}
                        </div>
                        <div className="flex items-center gap-2 flex-1 min-w-0 justify-end">
                          <span className={`truncate ${isEn ? 'text-right' : 'text-left'}`}>
                            {getTeamName(m.opponentNameAr, lang)}
                          </span>
                          <Emblem
                            logoUrl={m.opponentLogoUrl}
                            abbr={m.opponentAbbr}
                            color="#334155"
                            size="sm"
                          />
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-800/80 gap-2">
                        <span className="flex items-center gap-1 truncate">
                          <MapPin className="w-3 h-3 shrink-0" />
                          {m.venue}
                        </span>
                        <span className="text-sky-400 font-display font-bold shrink-0">
                          {getBroadcastLabel(m.channelName, lang)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
