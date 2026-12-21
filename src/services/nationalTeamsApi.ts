import { FIFA_211_TEAMS, type FifaNationalTeam } from '../data/fifa211Teams';
import type { LineupPlayer } from '../data/sportsHubData';
import { fetchLiveMatchLineups } from './liveMatchesApi';

export type PositionGroup = 'gk' | 'def' | 'mid' | 'fwd';

export interface NationalSquadPlayer {
  id: string;
  name: string;
  jersey?: string;
  positionAr: string;
  positionGroup: PositionGroup;
  age?: number;
  height?: string;
  weight?: string;
}

export interface NationalMatchItem {
  id: string;
  eventId: string;
  leagueSlug: string;
  leagueNameAr: string;
  dateIso: string;
  dateLabelAr: string;
  timeLabel: string;
  isHome: boolean;
  opponentNameAr: string;
  opponentLogoUrl?: string;
  opponentAbbr: string;
  teamScore?: number;
  opponentScore?: number;
  status: 'upcoming' | 'live' | 'finished';
  statusLabelAr: string;
  venue: string;
  channelName: string;
}

export interface NationalTeamRecord {
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
}

export interface NationalTeamProfile {
  espnId: string;
  players: NationalSquadPlayer[];
  recentMatches: NationalMatchItem[];
  upcomingMatches: NationalMatchItem[];
  startingXi: LineupPlayer[];
  startingXiSourceLabel?: string;
  record: NationalTeamRecord;
}

const BY_ESPN_ID = new Map(FIFA_211_TEAMS.map((t) => [t.espnId, t]));
const BY_EN_LOWER = new Map(FIFA_211_TEAMS.map((t) => [t.nameEn.toLowerCase(), t]));

const LEAGUE_NAME_AR: Record<string, string> = {
  'fifa.world': 'كأس العالم',
  'uefa.nations': 'دوري الأمم الأوروبية',
  'caf.nations': 'كأس أمم أفريقيا',
  'caf.nations_qual': 'تصفيات أمم أفريقيا',
  'afc.asian.cup': 'كأس آسيا',
  'conmebol.america': 'كوبا أمريكا',
  'concacaf.gold': 'الكأس الذهبية',
  'concacaf.nations.league': 'دوري أمم الكونكاكاف',
  'fifa.worldq.uefa': 'تصفيات كأس العالم (أوروبا)',
  'fifa.worldq.caf': 'تصفيات كأس العالم (أفريقيا)',
  'fifa.worldq.afc': 'تصفيات كأس العالم (آسيا)',
  'fifa.worldq.conmebol': 'تصفيات كأس العالم (أمريكا الجنوبية)',
  'fifa.worldq.concacaf': 'تصفيات كأس العالم (الكونكاكاف)',
  'fifa.worldq.ofc': 'تصفيات كأس العالم (أوقيانوسيا)',
  'fifa.friendly': 'مباراة دولية ودية',
};

const LEAGUE_CHANNEL_AR: Record<string, string> = {
  'fifa.world': 'بي إن سبورت 1',
  'uefa.nations': 'بي إن سبورت 2',
  'caf.nations': 'بي إن سبورت 1',
  'caf.nations_qual': 'بي إن سبورت 6',
  'afc.asian.cup': 'بي إن سبورت 3',
  'conmebol.america': 'بي إن سبورت 4',
  'concacaf.gold': 'بي إن سبورت 5',
  'concacaf.nations.league': 'بي إن سبورت 5',
  'fifa.friendly': 'الرياضية المفتوحة',
};

export function translateFifaTeamName(espnId?: string, rawName?: string): string {
  if (espnId && BY_ESPN_ID.has(espnId)) {
    return BY_ESPN_ID.get(espnId)!.countryAr;
  }
  if (rawName) {
    const found = BY_EN_LOWER.get(rawName.toLowerCase());
    if (found) return found.countryAr;
  }
  return rawName || 'منافس';
}

function classifyPosition(abbr?: string, name?: string): {
  group: PositionGroup;
  labelAr: string;
} {
  const p = (abbr || name || '').toUpperCase();
  if (p === 'G' || p === 'GK' || p.includes('GOAL')) {
    return { group: 'gk', labelAr: 'حارس مرمى' };
  }
  if (p.includes('CB') || p === 'CD') return { group: 'def', labelAr: 'قلب دفاع' };
  if (p.includes('LB') || p === 'DL') return { group: 'def', labelAr: 'ظهير أيسر' };
  if (p.includes('RB') || p === 'DR') return { group: 'def', labelAr: 'ظهير أيمن' };
  if (p.startsWith('D') || p.includes('DEF') || p.includes('BACK')) {
    return { group: 'def', labelAr: 'مدافع' };
  }
  if (p.includes('DM') || p.includes('CM') || p.startsWith('M') || p.includes('MID')) {
    return { group: 'mid', labelAr: 'وسط ميدان' };
  }
  if (p.includes('LW') || p.includes('LM')) return { group: 'fwd', labelAr: 'جناح أيسر' };
  if (p.includes('RW') || p.includes('RM')) return { group: 'fwd', labelAr: 'جناح أيمن' };
  return { group: 'fwd', labelAr: 'مهاجم' };
}

function formatDateAr(iso?: string): string {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('ar-DZ', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return iso.slice(0, 10);
  }
}

function formatTime(iso?: string): string {
  if (!iso) return '--:--';
  try {
    return new Date(iso).toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '--:--';
  }
}

function extractScore(val: unknown): number | undefined {
  if (val == null) return undefined;
  if (typeof val === 'number') return val;
  if (typeof val === 'string' && val.trim() !== '') {
    const n = Number(val);
    return Number.isFinite(n) ? n : undefined;
  }
  if (typeof val === 'object' && val !== null) {
    const obj = val as { value?: unknown; displayValue?: unknown };
    if (typeof obj.value === 'number') return obj.value;
    if (typeof obj.displayValue === 'string') {
      const n = Number(obj.displayValue);
      return Number.isFinite(n) ? n : undefined;
    }
  }
  return undefined;
}

function safeLogo(team?: {
  id?: string;
  logos?: { href?: string }[];
  logo?: string;
}): string | undefined {
  if (team?.id && BY_ESPN_ID.has(String(team.id))) {
    return BY_ESPN_ID.get(String(team.id))!.logoUrl;
  }
  if (team?.logos?.[0]?.href) return team.logos[0].href;
  if (team?.logo) return team.logo;
  return undefined;
}

function buildStartingXiFromRoster(players: NationalSquadPlayer[]): LineupPlayer[] {
  const gk = players.filter((p) => p.positionGroup === 'gk').slice(0, 1);
  const def = players.filter((p) => p.positionGroup === 'def').slice(0, 4);
  const mid = players.filter((p) => p.positionGroup === 'mid').slice(0, 3);
  const fwd = players.filter((p) => p.positionGroup === 'fwd').slice(0, 3);
  const selected = [...gk, ...def, ...mid, ...fwd];
  if (selected.length < 11) {
    for (const p of players) {
      if (selected.length >= 11) break;
      if (!selected.some((s) => s.id === p.id)) selected.push(p);
    }
  }
  return selected.slice(0, 11).map((p, i) => ({
    num: Number(p.jersey) || i + 1,
    name: p.name,
    role: p.positionAr,
  }));
}

function parseScheduleEvents(
  events: any[] | undefined,
  teamId: string,
  leagueSlug: string
): NationalMatchItem[] {
  if (!Array.isArray(events)) return [];
  const items: NationalMatchItem[] = [];
  for (const ev of events) {
    const comp = ev?.competitions?.[0];
    const competitors: any[] = comp?.competitors || [];
    const me = competitors.find((c) => String(c?.team?.id) === teamId);
    const opp = competitors.find((c) => String(c?.team?.id) !== teamId);
    if (!opp) continue;

    const state = comp?.status?.type?.state || ev?.status?.type?.state;
    const status: NationalMatchItem['status'] =
      state === 'in' ? 'live' : state === 'post' ? 'finished' : 'upcoming';

    const oppId = String(opp?.team?.id || '');
    const oppRaw = opp?.team?.displayName || opp?.team?.name || '';
    const oppAr = translateFifaTeamName(oppId, oppRaw);

    const statusLabelAr =
      status === 'live'
        ? comp?.status?.type?.shortDetail || 'مباشر'
        : status === 'finished'
          ? 'انتهت'
          : 'قادمة';

    items.push({
      id: `${leagueSlug}-${ev.id}`,
      eventId: String(ev.id),
      leagueSlug,
      leagueNameAr: LEAGUE_NAME_AR[leagueSlug] || 'مباراة دولية',
      dateIso: ev?.date || '',
      dateLabelAr: formatDateAr(ev?.date),
      timeLabel: formatTime(ev?.date),
      isHome: me?.homeAway === 'home',
      opponentNameAr: oppAr,
      opponentLogoUrl: safeLogo(opp?.team),
      opponentAbbr: (opp?.team?.abbreviation || oppAr.slice(0, 3)).toUpperCase(),
      teamScore: status === 'upcoming' ? undefined : extractScore(me?.score),
      opponentScore: status === 'upcoming' ? undefined : extractScore(opp?.score),
      status,
      statusLabelAr,
      venue: comp?.venue?.fullName || LEAGUE_NAME_AR[leagueSlug] || 'ملعب دولي',
      channelName: LEAGUE_CHANNEL_AR[leagueSlug] || 'القناة الرياضية',
    });
  }
  return items;
}

const profileCache = new Map<string, NationalTeamProfile>();

async function safeJson(url: string): Promise<any | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchNationalTeamProfile(
  team: FifaNationalTeam,
  forceRefresh = false
): Promise<NationalTeamProfile> {
  if (!forceRefresh && profileCache.has(team.espnId)) {
    return profileCache.get(team.espnId)!;
  }

  // Pick up to 4 most relevant leagues for this national team + ensure fifa.friendly is checked
  const leagueSet = new Set<string>(team.leagues.slice(0, 3));
  leagueSet.add('fifa.friendly');
  const queryLeagues = Array.from(leagueSet);

  const [rosterResults, pastResults, upcomingResults] = await Promise.all([
    Promise.all(
      queryLeagues.map((lg) =>
        safeJson(
          `https://site.api.espn.com/apis/site/v2/sports/soccer/${lg}/teams/${team.espnId}/roster`
        )
      )
    ),
    Promise.all(
      queryLeagues.map((lg) =>
        safeJson(
          `https://site.api.espn.com/apis/site/v2/sports/soccer/${lg}/teams/${team.espnId}/schedule`
        )
      )
    ),
    Promise.all(
      queryLeagues.map((lg) =>
        safeJson(
          `https://site.api.espn.com/apis/site/v2/sports/soccer/${lg}/teams/${team.espnId}/schedule?fixture=true`
        )
      )
    ),
  ]);

  // Deduplicate real players (prefer entry that has jersey number)
  const playerMap = new Map<string, NationalSquadPlayer>();
  for (const data of rosterResults) {
    for (const a of data?.athletes || []) {
      const id = String(a?.id || a?.displayName || '');
      if (!id) continue;
      const pos = classifyPosition(a?.position?.abbreviation, a?.position?.name);
      const item: NationalSquadPlayer = {
        id,
        name: a?.displayName || a?.fullName || a?.shortName || 'لاعب',
        jersey: a?.jersey ? String(a.jersey) : undefined,
        positionAr: pos.labelAr,
        positionGroup: pos.group,
        age: typeof a?.age === 'number' ? a.age : undefined,
        height: a?.displayHeight || undefined,
        weight: a?.displayWeight || undefined,
      };
      const existing = playerMap.get(id);
      if (!existing || (!existing.jersey && item.jersey)) {
        playerMap.set(id, item);
      }
    }
  }

  const groupOrder: Record<PositionGroup, number> = { gk: 0, def: 1, mid: 2, fwd: 3 };
  const players = Array.from(playerMap.values()).sort((a, b) => {
    const g = groupOrder[a.positionGroup] - groupOrder[b.positionGroup];
    if (g !== 0) return g;
    return (Number(a.jersey) || 999) - (Number(b.jersey) || 999);
  });

  // Deduplicate matches by eventId
  const pastMap = new Map<string, NationalMatchItem>();
  const upcomingMap = new Map<string, NationalMatchItem>();
  const nowMs = Date.now();

  queryLeagues.forEach((lg, idx) => {
    for (const m of parseScheduleEvents(pastResults[idx]?.events, team.espnId, lg)) {
      if (m.status === 'upcoming') {
        if (!upcomingMap.has(m.eventId)) upcomingMap.set(m.eventId, m);
      } else {
        if (!pastMap.has(m.eventId)) pastMap.set(m.eventId, m);
      }
    }
    for (const m of parseScheduleEvents(upcomingResults[idx]?.events, team.espnId, lg)) {
      const tMs = m.dateIso ? new Date(m.dateIso).getTime() : 0;
      if (m.status === 'upcoming' || tMs >= nowMs - 3_600_000) {
        if (!upcomingMap.has(m.eventId)) upcomingMap.set(m.eventId, m);
      }
    }
  });

  const recentMatches = Array.from(pastMap.values()).sort((a, b) =>
    (b.dateIso || '').localeCompare(a.dateIso || '')
  );
  const upcomingMatches = Array.from(upcomingMap.values()).sort((a, b) =>
    (a.dateIso || '').localeCompare(b.dateIso || '')
  );

  // Compute recent record from finished matches
  const record: NationalTeamRecord = {
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    goalsFor: 0,
    goalsAgainst: 0,
  };
  for (const m of recentMatches) {
    if (m.status !== 'finished' || m.teamScore == null || m.opponentScore == null) {
      continue;
    }
    record.played += 1;
    record.goalsFor += m.teamScore;
    record.goalsAgainst += m.opponentScore;
    if (m.teamScore > m.opponentScore) record.won += 1;
    else if (m.teamScore === m.opponentScore) record.drawn += 1;
    else record.lost += 1;
  }

  // Try fetching the real official starting XI from the most recent completed match
  let startingXi: LineupPlayer[] = [];
  let startingXiSourceLabel: string | undefined;
  const latestFinished = recentMatches.find((m) => m.status === 'finished');
  if (latestFinished) {
    const lineups = await fetchLiveMatchLineups(
      latestFinished.leagueSlug,
      latestFinished.eventId
    );
    const side = latestFinished.isHome ? lineups?.home : lineups?.away;
    if (side && side.length >= 7) {
      startingXi = side;
      startingXiSourceLabel = `التشكيلة الرسمية ضد ${latestFinished.opponentNameAr} (${latestFinished.dateLabelAr})`;
    }
  }

  if (startingXi.length === 0 && players.length > 0) {
    startingXi = buildStartingXiFromRoster(players);
    startingXiSourceLabel = 'التشكيلة الأساسية من قائمة المنتخب الرسمية';
  }

  const profile: NationalTeamProfile = {
    espnId: team.espnId,
    players,
    recentMatches,
    upcomingMatches,
    startingXi,
    startingXiSourceLabel,
    record,
  };
  profileCache.set(team.espnId, profile);
  return profile;
}
