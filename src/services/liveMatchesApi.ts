import type {
  FootballMatch,
  MatchDayOffset,
  MatchStatus,
  StandingRow,
} from '../types/tv';
import type { LineupPlayer } from '../data/sportsHubData';
import { FIFA_211_TEAMS } from '../data/fifa211Teams';

const FIFA_NAME_AR_LOWER = new Map(
  FIFA_211_TEAMS.map((t) => [t.nameEn.toLowerCase(), t.nameAr])
);

interface LeagueConfig {
  slug: string;
  nameAr: string;
  shortAr: string;
  type: 'league' | 'cup' | 'continental';
  channelId: string;
  channelName: string;
  commentator: string;
  defaultLogo?: string;
}

export const LIVE_LEAGUES: LeagueConfig[] = [
  {
    slug: 'uefa.champions',
    nameAr: 'دوري أبطال أوروبا',
    shortAr: 'الأبطال',
    type: 'continental',
    channelId: 'bein-s-1',
    channelName: 'بي إن سبورت 1',
    commentator: 'حفيظ دراجي',
    defaultLogo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/2.png',
  },
  {
    slug: 'caf.champions',
    nameAr: 'دوري أبطال أفريقيا',
    shortAr: 'أبطال أفريقيا',
    type: 'continental',
    channelId: 'bein-s-6',
    channelName: 'بي إن سبورت 6',
    commentator: 'علي محمد علي',
    defaultLogo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/2391.png',
  },
  {
    slug: 'esp.1',
    nameAr: 'الدوري الإسباني',
    shortAr: 'الإسباني',
    type: 'league',
    channelId: 'bein-s-3',
    channelName: 'بي إن سبورت 3',
    commentator: 'عصام الشوالي',
    defaultLogo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/15.png',
  },
  {
    slug: 'eng.1',
    nameAr: 'الدوري الإنجليزي الممتاز',
    shortAr: 'الإنجليزي',
    type: 'league',
    channelId: 'bein-s-2',
    channelName: 'بي إن سبورت 2',
    commentator: 'خليل البلوشي',
    defaultLogo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/23.png',
  },
  {
    slug: 'ita.1',
    nameAr: 'الدوري الإيطالي',
    shortAr: 'الإيطالي',
    type: 'league',
    channelId: 'bein-s-4',
    channelName: 'بي إن سبورت 4',
    commentator: 'رؤوف خليف',
    defaultLogo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/12.png',
  },
  {
    slug: 'ger.1',
    nameAr: 'الدوري الألماني',
    shortAr: 'الألماني',
    type: 'league',
    channelId: 'bein-s-5',
    channelName: 'بي إن سبورت 5',
    commentator: 'عامر الخوذيري',
    defaultLogo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/10.png',
  },
  {
    slug: 'fra.1',
    nameAr: 'الدوري الفرنسي',
    shortAr: 'الفرنسي',
    type: 'league',
    channelId: 'bein-s-4',
    channelName: 'بي إن سبورت 4',
    commentator: 'حسن العيدروس',
    defaultLogo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/9.png',
  },
  {
    slug: 'ksa.1',
    nameAr: 'دوري روشن السعودي',
    shortAr: 'روشن',
    type: 'league',
    channelId: 'ksa-pkg-1',
    channelName: 'السعودية الرياضية 1',
    commentator: 'فارس عوض',
    defaultLogo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/2488.png',
  },
  {
    slug: 'ned.1',
    nameAr: 'الدوري الهولندي الممتاز',
    shortAr: 'الهولندي',
    type: 'league',
    channelId: 'bein-s-7',
    channelName: 'بي إن سبورت 7',
    commentator: 'محمد بركات',
  },
  {
    slug: 'por.1',
    nameAr: 'الدوري البرتغالي الممتاز',
    shortAr: 'البرتغالي',
    type: 'league',
    channelId: 'bein-s-8',
    channelName: 'بي إن سبورت 8',
    commentator: 'جواد بدة',
  },
  {
    slug: 'fifa.world',
    nameAr: 'كأس العالم',
    shortAr: 'كأس العالم',
    type: 'continental',
    channelId: 'bein-s-1',
    channelName: 'بي إن سبورت 1',
    commentator: 'حفيظ دراجي',
    defaultLogo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/4.png',
  },
  {
    slug: 'caf.nations',
    nameAr: 'كأس أمم أفريقيا',
    shortAr: 'أمم أفريقيا',
    type: 'continental',
    channelId: 'bein-s-1',
    channelName: 'بي إن سبورت 1',
    commentator: 'حفيظ دراجي',
    defaultLogo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/76.png',
  },
  {
    slug: 'uefa.nations',
    nameAr: 'دوري الأمم الأوروبية',
    shortAr: 'الأمم الأوروبية',
    type: 'continental',
    channelId: 'bein-s-2',
    channelName: 'بي إن سبورت 2',
    commentator: 'عصام الشوالي',
    defaultLogo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/2395.png',
  },
  {
    slug: 'afc.asian.cup',
    nameAr: 'كأس آسيا',
    shortAr: 'كأس آسيا',
    type: 'continental',
    channelId: 'bein-s-3',
    channelName: 'بي إن سبورت 3',
    commentator: 'خليل البلوشي',
    defaultLogo: 'https://a.espncdn.com/combiner/i?img=/i/leaguelogos/soccer/500/2243.png',
  },
  {
    slug: 'conmebol.america',
    nameAr: 'كوبا أمريكا',
    shortAr: 'كوبا أمريكا',
    type: 'continental',
    channelId: 'bein-s-4',
    channelName: 'بي إن سبورت 4',
    commentator: 'رؤوف خليف',
    defaultLogo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/83.png',
  },
  {
    slug: 'fifa.friendly',
    nameAr: 'مباريات دولية ودية',
    shortAr: 'دولية ودية',
    type: 'continental',
    channelId: 'bein-s-1',
    channelName: 'بي إن سبورت 1',
    commentator: 'علي محمد علي',
    defaultLogo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/53.png',
  },
];

const TEAM_NAME_AR: Record<string, string> = {
  // Spain
  'Real Madrid': 'ريال مدريد',
  'Barcelona': 'برشلونة',
  'Atlético Madrid': 'أتلتيكو مدريد',
  'Atletico Madrid': 'أتلتيكو مدريد',
  'Real Sociedad': 'ريال سوسيداد',
  'Sevilla': 'إشبيلية',
  'Real Betis': 'ريال بيتيس',
  'Athletic Club': 'أتلتيك بيلباو',
  'Villarreal': 'فياريال',
  'Valencia': 'فالنسيا',
  'Espanyol': 'إسبانيول',
  'Osasuna': 'أوساسونا',
  'Celta Vigo': 'سيلتا فيغو',
  'Rayo Vallecano': 'رايو فاليكانو',
  'Málaga': 'مالقة',
  'Malaga': 'مالقة',
  'Alavés': 'ديبورتيفو ألافيس',
  'Deportivo Alavés': 'ديبورتيفو ألافيس',
  'Elche': 'إلتشي',
  'Getafe': 'خيتافي',
  'Levante': 'ليفانتي',
  'Deportivo': 'ديبورتيفو لا كورونيا',
  'Deportivo La Coruña': 'ديبورتيفو لا كورونيا',
  'Racing Santander': 'راسينغ سانتاندير',
  'Girona': 'جيرونا',
  'Mallorca': 'ريال مايوركا',
  'Las Palmas': 'لاس بالماس',
  // England
  'Arsenal': 'أرسنال',
  'Manchester United': 'مانشستر يونايتد',
  'Manchester City': 'مانشستر سيتي',
  'Liverpool': 'ليفربول',
  'Chelsea': 'تشيلسي',
  'Tottenham Hotspur': 'توتنهام هوتسبير',
  'Aston Villa': 'أستون فيلا',
  'Newcastle United': 'نيوكاسل يونايتد',
  'Brighton & Hove Albion': 'برايتون',
  'Ipswich Town': 'إبسويتش تاون',
  'Nottingham Forest': 'نوتنغهام فورست',
  'Everton': 'إيفرتون',
  'Sunderland': 'سندرلاند',
  'Crystal Palace': 'كريستال بالاس',
  'Brentford': 'برينتفورد',
  'AFC Bournemouth': 'بورنموث',
  'Coventry City': 'كوفنتري سيتي',
  'Leeds United': 'ليدز يونايتد',
  'Fulham': 'فولهام',
  'Hull City': 'هال سيتي',
  'West Ham United': 'وست هام يونايتد',
  'Wolverhampton Wanderers': 'وولفرهامبتون',
  // Italy
  'Internazionale': 'إنتر ميلان',
  'Inter Milan': 'إنتر ميلان',
  'AC Milan': 'إي سي ميلان',
  'Juventus': 'يوفنتوس',
  'AS Roma': 'روما',
  'Lazio': 'لاتسيو',
  'Napoli': 'نابولي',
  'Atalanta': 'أتالانتا',
  'Fiorentina': 'فيورنتينا',
  'Bologna': 'بولونيا',
  'Torino': 'تورينو',
  'Cagliari': 'كالياري',
  'Venezia': 'فينيزيا',
  'Monza': 'مونزا',
  'Genoa': 'جنوى',
  'Udinese': 'أودينيزي',
  'Como': 'كومو',
  'Lecce': 'ليتشي',
  'Sassuolo': 'ساسولو',
  'Parma': 'بارما',
  'Frosinone': 'فروسينوني',
  // Germany
  'Bayern Munich': 'بايرن ميونخ',
  'Borussia Dortmund': 'بوروسيا دورتموند',
  'Bayer Leverkusen': 'باير ليفركوزن',
  'RB Leipzig': 'لايبزيغ',
  'Eintracht Frankfurt': 'آينتراخت فرانكفورت',
  'SC Freiburg': 'فرايبورغ',
  'VfB Stuttgart': 'شتوتغارت',
  '1. FC Union Berlin': 'يونيون برلين',
  'TSG Hoffenheim': 'هوفنهايم',
  'Schalke 04': 'شالكه 04',
  'Borussia Mönchengladbach': 'بوروسيا مونشنغلادباخ',
  'Werder Bremen': 'فيردر بريمن',
  'FC Augsburg': 'أوغسبورغ',
  'SC Paderborn 07': 'بادربورن',
  'Mainz': 'ماينز',
  'FC Cologne': 'كولن',
  'SV Elversberg': 'إلفرسبيرغ',
  'Hamburg SV': 'هامبورغ',
  'VfL Wolfsburg': 'فولفسبورغ',
  // France
  'Paris Saint-Germain': 'باريس سان جيرمان',
  'Marseille': 'أولمبيك مارسيليا',
  'Lyon': 'أولمبيك ليون',
  'AS Monaco': 'موناكو',
  'Lille': 'ليل',
  'Lorient': 'لوريان',
  'Stade Rennais': 'رين',
  'Nice': 'نيس',
  'RC Lens': 'لانس',
  // Saudi Arabia
  'Al Hilal': 'الهلال',
  'Al Nassr': 'النصر',
  'Al Ittihad': 'الاتحاد',
  'Al Ahli': 'الأهلي السعودي',
  'Al Shabab': 'الشباب',
  'Al Riyadh': 'الرياض',
  'Al Qadsiah': 'القادسية',
  'Al Taawoun': 'التعاون',
  'Al Khaleej': 'الخليج',
  'Al Faisaly': 'الفيصلي',
  'Al Diriyah': 'الدرعية',
  'Al Fateh': 'الفتح',
  'Al Ettifaq': 'الاتفاق',
  'Al Fayha': 'الفيحاء',
  // Africa & Arab clubs
  'MC Alger': 'مولودية الجزائر',
  'JS Kabylie': 'شبيبة القبائل',
  'CR Belouizdad': 'شباب بلوزداد',
  'USM Alger': 'اتحاد العاصمة',
  'Al Ahly': 'الأهلي المصري',
  'Zamalek': 'الزمالك',
  'Pyramids FC': 'بيراميدز',
  'Al Hilal Omdurman': 'الهلال السوداني',
  'Esperance Sportive de Tunis': 'الترجي الرياضي',
  'Club Africain': 'النادي الإفريقي',
  'Wydad AC': 'الوداد الرياضي',
  'Raja CA': 'الرجاء الرياضي',
  'RSB Berkane': 'نهضة بركان',
  'Maghreb As De Fès': 'المغرب الفاسي',
  'FC Nouadhibou': 'أف سي نواذيبو',
  'Orlando Pirates': 'أورلاندو بايرتس',
  'Petro de Luanda': 'بترو أتلتيكو',
  'Young Africans': 'يانغ أفريكانز',
  'Simba SC': 'سيمبا',
  'Horoya': 'حوريا كوناكري',
  'Colombe Sportiv Du Dja Et Lobo': 'كولومب سبورتيف',
  'Wiliete SC': 'ويليتي',
  // Netherlands
  'Ajax Amsterdam': 'أياكس أمستردام',
  'Feyenoord Rotterdam': 'فينورد',
  'PSV Eindhoven': 'آيندهوفن',
  'FC Twente': 'تفينتي',
  'AZ Alkmaar': 'ألكمار',
  'FC Utrecht': 'أوتريخت',
  'Heerenveen': 'هيرينفين',
  'Go Ahead Eagles': 'غو أهيد إيغلز',
  'NEC Nijmegen': 'نيميخن',
  'ADO Den Haag': 'أدو دين هاغ',
  'SC Cambuur': 'كامبور',
  'FC Groningen': 'غرونينغن',
  'PEC Zwolle': 'زفوله',
  'Sparta Rotterdam': 'سبارتا روتردام',
  'Fortuna Sittard': 'فورتونا سيتارد',
  'Excelsior': 'إكسلسيور',
  'Telstar': 'تيلستار',
  'Willem II': 'فيليم 2',
  // Portugal
  'Benfica': 'بنفيكا',
  'FC Porto': 'بورتو',
  'Sporting CP': 'سبورتينغ لشبونة',
  'Braga': 'سبورتينغ براغا',
  'Vitória de Guimaraes': 'فيتوريا غيماريش',
  'Rio Ave': 'ريو آفي',
  'FC Famalicao': 'فاماليكاو',
  'Estoril': 'إستوريل',
  'Gil Vicente': 'جيل فيسنتي',
  'Moreirense': 'موريرينسي',
  'Santa Clara': 'سانتا كلارا',
  'C.D. Nacional': 'ناسيونال ماديرا',
  'Arouca': 'أروكا',
  'Casa Pia': 'كاسا بيا',
  'Estrela': 'إستريلا أمادورا',
  'Maritimo': 'ماريتيمو',
  'Alverca': 'ألفيركا',
  'Académico de Viseu': 'أكاديميكو فيسيو',
  // National teams (Arab & World)
  'Algeria': 'منتخب الجزائر',
  'Morocco': 'منتخب المغرب',
  'Egypt': 'منتخب مصر',
  'Tunisia': 'منتخب تونس',
  'Saudi Arabia': 'منتخب السعودية',
  'Qatar': 'منتخب قطر',
  'Iraq': 'منتخب العراق',
  'Jordan': 'منتخب الأردن',
  'United Arab Emirates': 'منتخب الإمارات',
  'UAE': 'منتخب الإمارات',
  'Kuwait': 'منتخب الكويت',
  'Bahrain': 'منتخب البحرين',
  'Oman': 'منتخب عمان',
  'Syria': 'منتخب سوريا',
  'Palestine': 'منتخب فلسطين',
  'Lebanon': 'منتخب لبنان',
  'Yemen': 'منتخب اليمن',
  'Libya': 'منتخب ليبيا',
  'Sudan': 'منتخب السودان',
  'Mauritania': 'منتخب موريتانيا',
  'Comoros': 'منتخب جزر القمر',
  'Spain': 'منتخب إسبانيا',
  'France': 'منتخب فرنسا',
  'Portugal': 'منتخب البرتغال',
  'England': 'منتخب إنجلترا',
  'Germany': 'منتخب ألمانيا',
  'Italy': 'منتخب إيطاليا',
  'Netherlands': 'منتخب هولندا',
  'Belgium': 'منتخب بلجيكا',
  'Croatia': 'منتخب كرواتيا',
  'Norway': 'منتخب النرويج',
  'Switzerland': 'منتخب سويسرا',
  'Denmark': 'منتخب الدنمارك',
  'Sweden': 'منتخب السويد',
  'Türkiye': 'منتخب تركيا',
  'Turkey': 'منتخب تركيا',
  'Senegal': 'منتخب السنغال',
  'Ivory Coast': 'منتخب كوت ديفوار',
  'Nigeria': 'منتخب نيجيريا',
  'Cameroon': 'منتخب الكاميرون',
  'Ghana': 'منتخب غانا',
  'Argentina': 'منتخب الأرجنتين',
  'Brazil': 'منتخب البرازيل',
  'Uruguay': 'منتخب أوروغواي',
  'Colombia': 'منتخب كولومبيا',
  'Mexico': 'منتخب المكسيك',
  'United States': 'منتخب الولايات المتحدة',
  'Japan': 'منتخب اليابان',
  'South Korea': 'منتخب كوريا الجنوبية',
  'Iran': 'منتخب إيران',
  'Australia': 'منتخب أستراليا',
};

export function translateTeamName(rawName: string): string {
  if (!rawName) return '';
  if (TEAM_NAME_AR[rawName]) return TEAM_NAME_AR[rawName];
  const lower = rawName.toLowerCase();
  const fifaHit = FIFA_NAME_AR_LOWER.get(lower);
  if (fifaHit) return fifaHit;
  const key = Object.keys(TEAM_NAME_AR).find((k) => k.toLowerCase() === lower);
  return key ? TEAM_NAME_AR[key] : rawName;
}

export function getDateStringForOffset(dayOffset: MatchDayOffset): string {
  const dt = new Date();
  dt.setDate(dt.getDate() + dayOffset);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}${m}${d}`;
}

export function getArabicLabelDateForOffset(dayOffset: MatchDayOffset): string {
  const dt = new Date();
  dt.setDate(dt.getDate() + dayOffset);
  return dt.toLocaleDateString('ar-DZ', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function formatLocalKickoff(isoDate: string): string {
  try {
    const dt = new Date(isoDate);
    return dt.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '--:--';
  }
}

function parseMinute(shortDetail?: string): number | undefined {
  if (!shortDetail) return undefined;
  const match = shortDetail.match(/(\d+)/);
  return match ? Number(match[1]) : undefined;
}

function safeLogo(team?: { id?: string; logo?: string; logos?: { href?: string }[] }): string | undefined {
  if (team?.logo) return team.logo;
  if (team?.logos?.[0]?.href) return team.logos[0].href;
  if (team?.id) return `https://a.espncdn.com/i/teamlogos/soccer/500/${team.id}.png`;
  return undefined;
}

function translateRole(pos?: string): string {
  const p = (pos || '').toUpperCase();
  if (p === 'G' || p === 'GK') return 'حارس مرمى';
  if (p.includes('CB') || p === 'CD') return 'قلب دفاع';
  if (p.includes('LB') || p === 'DL') return 'ظهير أيسر';
  if (p.includes('RB') || p === 'DR') return 'ظهير أيمن';
  if (p.includes('D')) return 'مدافع';
  if (p.includes('DM') || p.includes('CM') || p.includes('M')) return 'وسط ميدان';
  if (p.includes('LW') || p.includes('LM')) return 'جناح أيسر';
  if (p.includes('RW') || p.includes('RM')) return 'جناح أيمن';
  if (p.includes('F') || p.includes('ST') || p.includes('CF')) return 'مهاجم';
  return 'لاعب أساسي';
}

export async function fetchLiveMatchesForDay(
  dayOffset: MatchDayOffset
): Promise<FootballMatch[]> {
  const dateParam = getDateStringForOffset(dayOffset);

  const results = await Promise.allSettled(
    LIVE_LEAGUES.map(async (league) => {
      const url = `https://site.api.espn.com/apis/site/v2/sports/soccer/${league.slug}/scoreboard?dates=${dateParam}`;
      const res = await fetch(url);
      if (!res.ok) return [] as FootballMatch[];
      const data = await res.json();
      const leagueLogo =
        data?.leagues?.[0]?.logos?.[0]?.href || league.defaultLogo;

      return (data?.events || []).map((ev: any): FootballMatch => {
        const comp = ev?.competitions?.[0];
        const home = comp?.competitors?.find((c: any) => c.homeAway === 'home');
        const away = comp?.competitors?.find((c: any) => c.homeAway === 'away');
        const state = ev?.status?.type?.state;
        const status: MatchStatus =
          state === 'in' ? 'live' : state === 'post' ? 'finished' : 'upcoming';

        const homeId = String(home?.team?.id || '');
        const awayId = String(away?.team?.id || '');
        const homeRaw = home?.team?.displayName || home?.team?.name || '';
        const awayRaw = away?.team?.displayName || away?.team?.name || '';
        const homeAr = translateTeamName(homeRaw);
        const awayAr = translateTeamName(awayRaw);

        const homeScorers: string[] = [];
        const awayScorers: string[] = [];
        for (const d of comp?.details || []) {
          if (!d?.scoringPlay) continue;
          const playerName =
            d?.athletesInvolved?.[0]?.shortName ||
            d?.athletesInvolved?.[0]?.displayName ||
            'هدف';
          const clock = d?.clock?.displayValue || '';
          const entry = clock ? `${playerName} ${clock}` : playerName;
          if (String(d?.team?.id) === homeId) homeScorers.push(entry);
          else if (String(d?.team?.id) === awayId) awayScorers.push(entry);
        }

        const homeColor = home?.team?.color ? `#${home.team.color}` : '#1e3a8a';
        const awayColor = away?.team?.color ? `#${away.team.color}` : '#334155';

        return {
          id: `espn-${league.slug}-${ev.id}`,
          espnEventId: String(ev.id),
          espnLeagueSlug: league.slug,
          dayOffset,
          league: league.nameAr,
          leagueShort: league.shortAr,
          leagueType: league.type,
          leagueLogoUrl: leagueLogo,
          round: comp?.notes?.[0]?.headline || ev?.season?.slug || 'مباراة رسمية',
          homeTeam: homeAr,
          awayTeam: awayAr,
          homeColor,
          awayColor,
          homeAbbr: homeAr.slice(0, 3),
          awayAbbr: awayAr.slice(0, 3),
          homeLogoUrl: safeLogo(home?.team),
          awayLogoUrl: safeLogo(away?.team),
          homeScore:
            status === 'upcoming' ? undefined : Number(home?.score ?? 0),
          awayScore:
            status === 'upcoming' ? undefined : Number(away?.score ?? 0),
          status,
          minute:
            status === 'live' ? parseMinute(ev?.status?.type?.shortDetail) : undefined,
          time: formatLocalKickoff(ev?.date),
          channelId: league.channelId,
          channelName: league.channelName,
          commentator: league.commentator,
          stadium: comp?.venue?.fullName || league.nameAr,
          homeScorers,
          awayScorers,
        };
      });
    })
  );

  const combined: FootballMatch[] = [];
  for (const r of results) {
    if (r.status === 'fulfilled') combined.push(...r.value);
  }

  // Sort: live first, then upcoming by kickoff time, then finished
  const order = { live: 0, upcoming: 1, finished: 2 };
  return combined.sort((a, b) => {
    const diff = order[a.status] - order[b.status];
    if (diff !== 0) return diff;
    return a.time.localeCompare(b.time);
  });
}

export async function fetchLiveMatchLineups(
  leagueSlug: string,
  eventId: string
): Promise<{ home: LineupPlayer[]; away: LineupPlayer[] } | null> {
  try {
    const res = await fetch(
      `https://site.api.espn.com/apis/site/v2/sports/soccer/${leagueSlug}/summary?event=${eventId}`
    );
    if (!res.ok) return null;
    const data = await res.json();
    const rosters = data?.rosters;
    if (!Array.isArray(rosters) || rosters.length < 2) return null;

    const mapRoster = (r: any): LineupPlayer[] =>
      (r?.roster || [])
        .filter((p: any) => p?.starter !== false)
        .slice(0, 11)
        .map((p: any, idx: number) => ({
          num: Number(p?.jersey) || idx + 1,
          name: p?.athlete?.displayName || p?.athlete?.shortName || 'لاعب',
          role: translateRole(p?.position?.abbreviation || p?.position?.name),
        }));

    const homeRoster =
      rosters.find((r: any) => r.homeAway === 'home') || rosters[0];
    const awayRoster =
      rosters.find((r: any) => r.homeAway === 'away') || rosters[1];

    const home = mapRoster(homeRoster);
    const away = mapRoster(awayRoster);
    if (home.length === 0 && away.length === 0) return null;
    return { home, away };
  } catch {
    return null;
  }
}

export async function fetchLiveStandings(
  leagueSlug: string
): Promise<StandingRow[] | null> {
  try {
    const res = await fetch(
      `https://site.api.espn.com/apis/v2/sports/soccer/${leagueSlug}/standings`
    );
    if (!res.ok) return null;
    const data = await res.json();
    const entries = data?.children?.[0]?.standings?.entries;
    if (!Array.isArray(entries) || entries.length === 0) return null;

    return entries.slice(0, 12).map((e: any, idx: number): StandingRow => {
      const stats: Record<string, number> = {};
      for (const s of e?.stats || []) {
        stats[s.name] = Number(s.value ?? 0);
      }
      return {
        rank: stats.rank || idx + 1,
        team: translateTeamName(e?.team?.displayName || e?.team?.name || ''),
        played: stats.gamesPlayed || 0,
        won: stats.wins || 0,
        drawn: stats.ties || 0,
        lost: stats.losses || 0,
        points: stats.points || 0,
        logoUrl: safeLogo(e?.team),
      };
    });
  } catch {
    return null;
  }
}
