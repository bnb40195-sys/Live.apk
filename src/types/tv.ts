export type BuiltinCategoryId =
  | 'sports'
  | 'arabic'
  | 'mbc'
  | 'documentary'
  | 'religious'
  | 'news'
  | 'turkish'
  | 'kids'
  | 'custom';

export type CategoryId = BuiltinCategoryId | string;

export type CountryCode =
  | 'DZ'
  | 'MA'
  | 'TN'
  | 'LY'
  | 'EG'
  | 'SA'
  | 'AE'
  | 'PS'
  | 'JO'
  | 'LB'
  | 'SY'
  | 'IQ'
  | 'KW'
  | 'BH'
  | 'QA'
  | 'YE'
  | 'OM'
  | 'SD'
  | 'MR'
  | 'DJ'
  | 'SO'
  | 'KM';

export type ChannelEmblemStyle =
  | 'bein'
  | 'alkass'
  | 'mbc'
  | 'algeria'
  | 'ontime'
  | 'rotana'
  | 'nile'
  | 'dubai'
  | 'kuwait'
  | 'qatar'
  | 'oman'
  | 'standard'
  | 'kids';

export interface ChannelServers {
  primary?: string;
  hd?: string;
  sd?: string;
  low?: string;
  backup1?: string;
  backup2?: string;
}

export interface Channel {
  id: string;
  name: string;
  nameAr: string;
  category: CategoryId;
  subGroup?: string;
  country?: CountryCode;
  badgeText?: string;
  subLabel?: string;
  color: string;
  secondaryColor?: string;
  textColor?: string;
  emblem?: ChannelEmblemStyle;
  streamUrl?: string;
  backupStreamUrl?: string;
  servers?: ChannelServers;
  logoUrl?: string;
  quality?: 'HD' | 'FHD' | 'SD' | '4K';
  isFreeToAir?: boolean;
  note?: string;
  isUserCreated?: boolean;
}

export interface CategoryInfo {
  id: CategoryId;
  titleEn: string;
  titleAr: string;
  subtitle: string;
  accentBg: string;
  accentBorder: string;
  goldBorder?: boolean;
  isCountryHub?: boolean;
  isCustom?: boolean;
  logoUrl?: string;
}

export interface CountryInfo {
  code: CountryCode;
  nameEn: string;
  nameAr: string;
}

export type MatchDayOffset = -2 | -1 | 0 | 1 | 2;
export type MatchStatus = 'live' | 'upcoming' | 'finished';

export interface FootballMatch {
  id: string;
  espnEventId?: string;
  espnLeagueSlug?: string;
  dayOffset: MatchDayOffset;
  league: string;
  leagueShort: string;
  leagueType?: 'league' | 'cup' | 'continental';
  leagueLogoUrl?: string;
  round: string;
  homeTeam: string;
  awayTeam: string;
  homeColor: string;
  awayColor: string;
  homeAbbr: string;
  awayAbbr: string;
  homeLogoUrl?: string;
  awayLogoUrl?: string;
  homeScore?: number;
  awayScore?: number;
  status: MatchStatus;
  minute?: number;
  time: string;
  channelId: string;
  channelName: string;
  commentator: string;
  stadium: string;
  homeScorers?: string[];
  awayScorers?: string[];
}

export interface TeamItem {
  id: string;
  name: string;
  type: 'club' | 'national';
  country: string;
  league: string;
  color: string;
  abbr: string;
  flagCode?: CountryCode;
  logoUrl?: string;
}

export interface PlayerItem {
  id: string;
  name: string;
  team: string;
  nationalTeam: string;
  position: 'مهاجم' | 'وسط' | 'مدافع' | 'حارس مرمى';
  number: number;
  goals: number;
  assists: number;
  rating: string;
  color: string;
  photoUrl?: string;
}

export interface StandingRow {
  rank: number;
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  points: number;
  logoUrl?: string;
}

export interface TournamentItem {
  id: string;
  name: string;
  subtitle: string;
  region: string;
  color: string;
  badge: string;
  logoUrl?: string;
  featured?: boolean;
  standings: StandingRow[];
}

export interface NewsItem {
  id: string;
  title: string;
  body: string;
  kind: 'news' | 'article';
  imageUrl?: string;
  createdAt: string;
}

export interface RadioStation {
  id: string;
  name: string;
  frequency?: string;
  streamUrl: string;
  logoUrl?: string;
}

export interface AppLinkItem {
  id: string;
  title: string;
  url: string;
  description?: string;
}

export interface PlaylistMeta {
  id: string;
  name: string;
  url?: string;
  channelCount: number;
  importedAt: string;
}

export type AppTab = 'home' | 'arabic' | 'matches' | 'multiplayer' | 'manage' | 'favorites';
export type ViewMode = 'grid' | 'list';
