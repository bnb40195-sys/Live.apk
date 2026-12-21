import type { CountryCode } from '../types/tv';

export type Confederation = 'CAF' | 'AFC' | 'UEFA' | 'CONMEBOL' | 'CONCACAF' | 'OFC';

export interface FifaNationalTeam {
  id: string;
  espnId: string;
  nameAr: string;
  countryAr: string;
  nameEn: string;
  abbr: string;
  confederation: Confederation;
  leagueAr: string;
  color: string;
  logoUrl: string;
  isArab?: boolean;
  flagCode?: CountryCode;
  leagues: string[];
}

export const CONFEDERATION_LABELS: Record<Confederation | 'ALL' | 'ARAB', string> = {
  ALL: 'الكل',
  ARAB: 'العربية (22)',
  CAF: 'أفريقيا',
  AFC: 'آسيا',
  UEFA: 'أوروبا',
  CONMEBOL: 'أمريكا الجنوبية',
  CONCACAF: 'أمريكا الشمالية',
  OFC: 'أوقيانوسيا',
};

export const FIFA_211_TEAMS: FifaNationalTeam[] = [
  {
    "id": "n-624",
    "espnId": "624",
    "nameAr": "منتخب الجزائر",
    "countryAr": "الجزائر",
    "nameEn": "Algeria",
    "abbr": "ALG",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#4F9A44",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/alg.png",
    "isArab": true,
    "flagCode": "DZ",
    "leagues": [
      "caf.nations",
      "fifa.world",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2869",
    "espnId": "2869",
    "nameAr": "منتخب المغرب",
    "countryAr": "المغرب",
    "nameEn": "Morocco",
    "abbr": "MAR",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#df2027",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/mar.png",
    "isArab": true,
    "flagCode": "MA",
    "leagues": [
      "caf.nations",
      "fifa.world",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2620",
    "espnId": "2620",
    "nameAr": "منتخب مصر",
    "countryAr": "مصر",
    "nameEn": "Egypt",
    "abbr": "EGY",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#D20300",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/egy.png",
    "isArab": true,
    "flagCode": "EG",
    "leagues": [
      "caf.nations",
      "fifa.world",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-655",
    "espnId": "655",
    "nameAr": "منتخب السعودية",
    "countryAr": "السعودية",
    "nameEn": "Saudi Arabia",
    "abbr": "KSA",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#FFFFFF",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/ksa.png",
    "isArab": true,
    "flagCode": "SA",
    "leagues": [
      "afc.asian.cup",
      "fifa.world",
      "concacaf.gold",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-659",
    "espnId": "659",
    "nameAr": "منتخب تونس",
    "countryAr": "تونس",
    "nameEn": "Tunisia",
    "abbr": "TUN",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#D20300",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/tun.png",
    "isArab": true,
    "flagCode": "TN",
    "leagues": [
      "caf.nations",
      "fifa.world",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4398",
    "espnId": "4398",
    "nameAr": "منتخب قطر",
    "countryAr": "قطر",
    "nameEn": "Qatar",
    "abbr": "QAT",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#691a40",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/qat.png",
    "isArab": true,
    "flagCode": "QA",
    "leagues": [
      "afc.asian.cup",
      "fifa.world",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4375",
    "espnId": "4375",
    "nameAr": "منتخب العراق",
    "countryAr": "العراق",
    "nameEn": "Iraq",
    "abbr": "IRQ",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#FFFFFF",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/irq.png",
    "isArab": true,
    "flagCode": "IQ",
    "leagues": [
      "afc.asian.cup",
      "fifa.world",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2917",
    "espnId": "2917",
    "nameAr": "منتخب الأردن",
    "countryAr": "الأردن",
    "nameEn": "Jordan",
    "abbr": "JOR",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#E70000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/jor.png",
    "isArab": true,
    "flagCode": "JO",
    "leagues": [
      "afc.asian.cup",
      "fifa.world",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-164",
    "espnId": "164",
    "nameAr": "منتخب إسبانيا",
    "countryAr": "إسبانيا",
    "nameEn": "Spain",
    "abbr": "ESP",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#c60b1e",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/esp.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.world",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-478",
    "espnId": "478",
    "nameAr": "منتخب فرنسا",
    "countryAr": "فرنسا",
    "nameEn": "France",
    "abbr": "FRA",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#000080",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/fra.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.world",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-202",
    "espnId": "202",
    "nameAr": "منتخب الأرجنتين",
    "countryAr": "الأرجنتين",
    "nameEn": "Argentina",
    "abbr": "ARG",
    "confederation": "CONMEBOL",
    "leagueAr": "كوبا أمريكا",
    "color": "#74acdf",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/arg.png",
    "isArab": false,
    "leagues": [
      "fifa.world",
      "conmebol.america",
      "fifa.worldq.conmebol",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-205",
    "espnId": "205",
    "nameAr": "منتخب البرازيل",
    "countryAr": "البرازيل",
    "nameEn": "Brazil",
    "abbr": "BRA",
    "confederation": "CONMEBOL",
    "leagueAr": "كوبا أمريكا",
    "color": "#fee000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/bra.png",
    "isArab": false,
    "leagues": [
      "fifa.world",
      "conmebol.america",
      "fifa.worldq.conmebol",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-482",
    "espnId": "482",
    "nameAr": "منتخب البرتغال",
    "countryAr": "البرتغال",
    "nameEn": "Portugal",
    "abbr": "POR",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#da291c",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/por.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.world",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-448",
    "espnId": "448",
    "nameAr": "منتخب إنجلترا",
    "countryAr": "إنجلترا",
    "nameEn": "England",
    "abbr": "ENG",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#FFFFFF",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/eng.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.world",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-481",
    "espnId": "481",
    "nameAr": "منتخب ألمانيا",
    "countryAr": "ألمانيا",
    "nameEn": "Germany",
    "abbr": "GER",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#FFFFFF",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/ger.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.world",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-162",
    "espnId": "162",
    "nameAr": "منتخب إيطاليا",
    "countryAr": "إيطاليا",
    "nameEn": "Italy",
    "abbr": "ITA",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#103cd6",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/ita.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-449",
    "espnId": "449",
    "nameAr": "منتخب هولندا",
    "countryAr": "هولندا",
    "nameEn": "Netherlands",
    "abbr": "NED",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#fb5d00",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/ned.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.world",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-459",
    "espnId": "459",
    "nameAr": "منتخب بلجيكا",
    "countryAr": "بلجيكا",
    "nameEn": "Belgium",
    "abbr": "BEL",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#E30613",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/bel.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.world",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-477",
    "espnId": "477",
    "nameAr": "منتخب كرواتيا",
    "countryAr": "كرواتيا",
    "nameEn": "Croatia",
    "abbr": "CRO",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#ff0000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/cro.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.world",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-654",
    "espnId": "654",
    "nameAr": "منتخب السنغال",
    "countryAr": "السنغال",
    "nameEn": "Senegal",
    "abbr": "SEN",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#FFFFFF",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/sen.png",
    "isArab": false,
    "leagues": [
      "caf.nations",
      "fifa.world",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4397",
    "espnId": "4397",
    "nameAr": "منتخب الإمارات",
    "countryAr": "الإمارات",
    "nameEn": "United Arab Emirates",
    "abbr": "UAE",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#E70000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/uae.png",
    "isArab": true,
    "flagCode": "AE",
    "leagues": [
      "afc.asian.cup",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4381",
    "espnId": "4381",
    "nameAr": "منتخب البحرين",
    "countryAr": "البحرين",
    "nameEn": "Bahrain",
    "abbr": "BHR",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#d50032",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/bhr.png",
    "isArab": true,
    "flagCode": "BH",
    "leagues": [
      "afc.asian.cup",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4319",
    "espnId": "4319",
    "nameAr": "منتخب السودان",
    "countryAr": "السودان",
    "nameEn": "Sudan",
    "abbr": "SUD",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#D20300",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/sud.png",
    "isArab": true,
    "flagCode": "SD",
    "leagues": [
      "caf.nations",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-5776",
    "espnId": "5776",
    "nameAr": "منتخب الصومال",
    "countryAr": "الصومال",
    "nameEn": "Somalia",
    "abbr": "SOM",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#418FDE",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/som.png",
    "isArab": true,
    "flagCode": "SO",
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf"
    ]
  },
  {
    "id": "n-841",
    "espnId": "841",
    "nameAr": "منتخب الكويت",
    "countryAr": "الكويت",
    "nameEn": "Kuwait",
    "abbr": "KUW",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#000000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/kuw.png",
    "isArab": true,
    "flagCode": "KW",
    "leagues": [
      "afc.asian.cup",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-6014",
    "espnId": "6014",
    "nameAr": "منتخب اليمن",
    "countryAr": "اليمن",
    "nameEn": "Yemen",
    "abbr": "YEM",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#CE1126",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/yem.png",
    "isArab": true,
    "flagCode": "YE",
    "leagues": [
      "afc.asian.cup",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-8601",
    "espnId": "8601",
    "nameAr": "منتخب جزر القمر",
    "countryAr": "جزر القمر",
    "nameEn": "Comoros",
    "abbr": "COM",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#3d8e33",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/com.png",
    "isArab": true,
    "flagCode": "KM",
    "leagues": [
      "caf.nations",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-5775",
    "espnId": "5775",
    "nameAr": "منتخب جيبوتي",
    "countryAr": "جيبوتي",
    "nameEn": "Djibouti",
    "abbr": "DJI",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#6AB2E7",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/dji.png",
    "isArab": true,
    "flagCode": "DJ",
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4380",
    "espnId": "4380",
    "nameAr": "منتخب سوريا",
    "countryAr": "سوريا",
    "nameEn": "Syria",
    "abbr": "SYR",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#E70000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/syr.png",
    "isArab": true,
    "flagCode": "SY",
    "leagues": [
      "afc.asian.cup",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2841",
    "espnId": "2841",
    "nameAr": "منتخب عمان",
    "countryAr": "عمان",
    "nameEn": "Oman",
    "abbr": "OMA",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#E70000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/oma.png",
    "isArab": true,
    "flagCode": "OM",
    "leagues": [
      "afc.asian.cup",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-6167",
    "espnId": "6167",
    "nameAr": "منتخب فلسطين",
    "countryAr": "فلسطين",
    "nameEn": "Palestine",
    "abbr": "PLE",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#CE1126",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/pal.png",
    "isArab": true,
    "flagCode": "PS",
    "leagues": [
      "afc.asian.cup",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4388",
    "espnId": "4388",
    "nameAr": "منتخب لبنان",
    "countryAr": "لبنان",
    "nameEn": "Lebanon",
    "abbr": "LIB",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#E70000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/lib.png",
    "isArab": true,
    "flagCode": "LB",
    "leagues": [
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2621",
    "espnId": "2621",
    "nameAr": "منتخب ليبيا",
    "countryAr": "ليبيا",
    "nameEn": "Libya",
    "abbr": "LBY",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#E70000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/lby.png",
    "isArab": true,
    "flagCode": "LY",
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-8940",
    "espnId": "8940",
    "nameAr": "منتخب موريتانيا",
    "countryAr": "موريتانيا",
    "nameEn": "Mauritania",
    "abbr": "MTN",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#00843d",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/mtn.png",
    "isArab": true,
    "flagCode": "MR",
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-470",
    "espnId": "470",
    "nameAr": "منتخب آيسلندا",
    "countryAr": "آيسلندا",
    "nameEn": "Iceland",
    "abbr": "ISL",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#0c2fff",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/isl.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-5777",
    "espnId": "5777",
    "nameAr": "منتخب إثيوبيا",
    "countryAr": "إثيوبيا",
    "nameEn": "Ethiopia",
    "abbr": "ETH",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#078930",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/eth.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-581",
    "espnId": "581",
    "nameAr": "منتخب أذربيجان",
    "countryAr": "أذربيجان",
    "nameEn": "Azerbaijan",
    "abbr": "AZE",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#2D4AB0",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/aze.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-579",
    "espnId": "579",
    "nameAr": "منتخب أرمينيا",
    "countryAr": "أرمينيا",
    "nameEn": "Armenia",
    "abbr": "ARM",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#DE2400",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/fifa.armenia.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2642",
    "espnId": "2642",
    "nameAr": "منتخب أروبا",
    "countryAr": "أروبا",
    "nameEn": "Aruba",
    "abbr": "ARU",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#418FDE",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/aru.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-5774",
    "espnId": "5774",
    "nameAr": "منتخب إريتريا",
    "countryAr": "إريتريا",
    "nameEn": "Eritrea",
    "abbr": "ERI",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#43B02A",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/eri.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf"
    ]
  },
  {
    "id": "n-628",
    "espnId": "628",
    "nameAr": "منتخب أستراليا",
    "countryAr": "أستراليا",
    "nameEn": "Australia",
    "abbr": "AUS",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#FFCD00",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/aus.png",
    "isArab": false,
    "leagues": [
      "afc.asian.cup",
      "fifa.world",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-444",
    "espnId": "444",
    "nameAr": "منتخب إستونيا",
    "countryAr": "إستونيا",
    "nameEn": "Estonia",
    "abbr": "EST",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#195ccd",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/est.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-461",
    "espnId": "461",
    "nameAr": "منتخب إسرائيل",
    "countryAr": "إسرائيل",
    "nameEn": "Israel",
    "abbr": "ISR",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#2f4fa2",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/isr.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-580",
    "espnId": "580",
    "nameAr": "منتخب إسكتلندا",
    "countryAr": "إسكتلندا",
    "nameEn": "Scotland",
    "abbr": "SCO",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#1a2d69",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/sco.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.world",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-6686",
    "espnId": "6686",
    "nameAr": "منتخب إسواتيني",
    "countryAr": "إسواتيني",
    "nameEn": "Eswatini",
    "abbr": "SWZ",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#000000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/swz.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-5780",
    "espnId": "5780",
    "nameAr": "منتخب أفغانستان",
    "countryAr": "أفغانستان",
    "nameEn": "Afghanistan",
    "abbr": "AFG",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#000000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/afg.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-209",
    "espnId": "209",
    "nameAr": "منتخب الإكوادور",
    "countryAr": "الإكوادور",
    "nameEn": "Ecuador",
    "abbr": "ECU",
    "confederation": "CONMEBOL",
    "leagueAr": "كوبا أمريكا",
    "color": "#ffdd00",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/ecu.png",
    "isArab": false,
    "leagues": [
      "fifa.world",
      "conmebol.america",
      "fifa.worldq.conmebol",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-585",
    "espnId": "585",
    "nameAr": "منتخب ألبانيا",
    "countryAr": "ألبانيا",
    "nameEn": "Albania",
    "abbr": "ALB",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#E70000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/alb.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2640",
    "espnId": "2640",
    "nameAr": "منتخب الباهاماس",
    "countryAr": "الباهاماس",
    "nameEn": "Bahamas",
    "abbr": "BAH",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#00A9CE",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/bah.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-452",
    "espnId": "452",
    "nameAr": "منتخب البوسنة والهرسك",
    "countryAr": "البوسنة والهرسك",
    "nameEn": "Bosnia-Herzegovina",
    "abbr": "BIH",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#112855",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/bih.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.world",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-450",
    "espnId": "450",
    "nameAr": "منتخب التشيك",
    "countryAr": "التشيك",
    "nameEn": "Czechia",
    "abbr": "CZE",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#d7141a",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/cze.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.world",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-6775",
    "espnId": "6775",
    "nameAr": "منتخب الجبل الأسود",
    "countryAr": "الجبل الأسود",
    "nameEn": "Montenegro",
    "abbr": "MNE",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#E70000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/mtg.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-479",
    "espnId": "479",
    "nameAr": "منتخب الدنمارك",
    "countryAr": "الدنمارك",
    "nameEn": "Denmark",
    "abbr": "DEN",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#d02a3e",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/den.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2597",
    "espnId": "2597",
    "nameAr": "منتخب الرأس الأخضر",
    "countryAr": "الرأس الأخضر",
    "nameEn": "Cape Verde",
    "abbr": "CPV",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#000080",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/cpv.png",
    "isArab": false,
    "leagues": [
      "fifa.world",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2650",
    "espnId": "2650",
    "nameAr": "منتخب السلفادور",
    "countryAr": "السلفادور",
    "nameEn": "El Salvador",
    "abbr": "SLV",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#0537e4",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/slv.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "concacaf.gold",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-466",
    "espnId": "466",
    "nameAr": "منتخب السويد",
    "countryAr": "السويد",
    "nameEn": "Sweden",
    "abbr": "SWE",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#fecb00",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/swe.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.world",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-658",
    "espnId": "658",
    "nameAr": "منتخب الصين",
    "countryAr": "الصين",
    "nameEn": "China",
    "abbr": "CHN",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#dd342c",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/chn.png",
    "isArab": false,
    "leagues": [
      "afc.asian.cup",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4231",
    "espnId": "4231",
    "nameAr": "منتخب الغابون",
    "countryAr": "الغابون",
    "nameEn": "Gabon",
    "abbr": "GAB",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#00843d",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/gab.png",
    "isArab": false,
    "leagues": [
      "caf.nations",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-7347",
    "espnId": "7347",
    "nameAr": "منتخب الفلبين",
    "countryAr": "الفلبين",
    "nameEn": "Philippines",
    "abbr": "PHI",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#1f449b",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/phi.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-656",
    "espnId": "656",
    "nameAr": "منتخب الكاميرون",
    "countryAr": "الكاميرون",
    "nameEn": "Cameroon",
    "abbr": "CMR",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#197b63",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/crm.png",
    "isArab": false,
    "leagues": [
      "caf.nations",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4276",
    "espnId": "4276",
    "nameAr": "منتخب الكونغو",
    "countryAr": "الكونغو",
    "nameEn": "Congo",
    "abbr": "CGO",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#d50032",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/cgo.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf"
    ]
  },
  {
    "id": "n-4390",
    "espnId": "4390",
    "nameAr": "منتخب المالديف",
    "countryAr": "المالديف",
    "nameEn": "Maldives",
    "abbr": "MDV",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#D21034",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/mdv.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-480",
    "espnId": "480",
    "nameAr": "منتخب المجر",
    "countryAr": "المجر",
    "nameEn": "Hungary",
    "abbr": "HUN",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#ce2029",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/hun.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-203",
    "espnId": "203",
    "nameAr": "منتخب المكسيك",
    "countryAr": "المكسيك",
    "nameEn": "Mexico",
    "abbr": "MEX",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#006847",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/mex.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.world",
      "concacaf.gold",
      "conmebol.america",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-464",
    "espnId": "464",
    "nameAr": "منتخب النرويج",
    "countryAr": "النرويج",
    "nameEn": "Norway",
    "abbr": "NOR",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#C8102E",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/nor.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.world",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-474",
    "espnId": "474",
    "nameAr": "منتخب النمسا",
    "countryAr": "النمسا",
    "nameEn": "Austria",
    "abbr": "AUT",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#d72b2c",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/aut.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.world",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-8937",
    "espnId": "8937",
    "nameAr": "منتخب النيجر",
    "countryAr": "النيجر",
    "nameEn": "Niger",
    "abbr": "NIG",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#E05206",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/nig.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4385",
    "espnId": "4385",
    "nameAr": "منتخب الهند",
    "countryAr": "الهند",
    "nameEn": "India",
    "abbr": "IND",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#1e8943",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/ind.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-660",
    "espnId": "660",
    "nameAr": "منتخب الولايات المتحدة",
    "countryAr": "الولايات المتحدة",
    "nameEn": "United States",
    "abbr": "USA",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#213065",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/usa.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.world",
      "concacaf.gold",
      "conmebol.america",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-627",
    "espnId": "627",
    "nameAr": "منتخب اليابان",
    "countryAr": "اليابان",
    "nameEn": "Japan",
    "abbr": "JPN",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#000555",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/jpn.png",
    "isArab": false,
    "leagues": [
      "afc.asian.cup",
      "fifa.world",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-455",
    "espnId": "455",
    "nameAr": "منتخب اليونان",
    "countryAr": "اليونان",
    "nameEn": "Greece",
    "abbr": "GRE",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#295da8",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/gre.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2638",
    "espnId": "2638",
    "nameAr": "منتخب أنتيغوا وباربودا",
    "countryAr": "أنتيغوا وباربودا",
    "nameEn": "Antigua and Barbuda",
    "abbr": "ATG",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#c8102e",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/atg.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.worldq.concacaf"
    ]
  },
  {
    "id": "n-587",
    "espnId": "587",
    "nameAr": "منتخب أندورا",
    "countryAr": "أندورا",
    "nameEn": "Andorra",
    "abbr": "AND",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#E70000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/and.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4895",
    "espnId": "4895",
    "nameAr": "منتخب إندونيسيا",
    "countryAr": "إندونيسيا",
    "nameEn": "Indonesia",
    "abbr": "IDN",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#E70000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/idn.png",
    "isArab": false,
    "leagues": [
      "afc.asian.cup",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-653",
    "espnId": "653",
    "nameAr": "منتخب أنغولا",
    "countryAr": "أنغولا",
    "nameEn": "Angola",
    "abbr": "ANG",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#BE0027",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/ang.png",
    "isArab": false,
    "leagues": [
      "caf.nations",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-8942",
    "espnId": "8942",
    "nameAr": "منتخب أنغويلا",
    "countryAr": "أنغويلا",
    "nameEn": "Anguilla",
    "abbr": "AIA",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#012169",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/aia.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-212",
    "espnId": "212",
    "nameAr": "منتخب أوروغواي",
    "countryAr": "أوروغواي",
    "nameEn": "Uruguay",
    "abbr": "URU",
    "confederation": "CONMEBOL",
    "leagueAr": "كوبا أمريكا",
    "color": "#55B5E5",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/uru.png",
    "isArab": false,
    "leagues": [
      "fifa.world",
      "conmebol.america",
      "fifa.worldq.conmebol",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2570",
    "espnId": "2570",
    "nameAr": "منتخب أوزبكستان",
    "countryAr": "أوزبكستان",
    "nameEn": "Uzbekistan",
    "abbr": "UZB",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#ffffff",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/uzb.png",
    "isArab": false,
    "leagues": [
      "afc.asian.cup",
      "fifa.world",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4211",
    "espnId": "4211",
    "nameAr": "منتخب أوغندا",
    "countryAr": "أوغندا",
    "nameEn": "Uganda",
    "abbr": "UGA",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#FCDC04",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/uga.png",
    "isArab": false,
    "leagues": [
      "caf.nations",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-457",
    "espnId": "457",
    "nameAr": "منتخب أوكرانيا",
    "countryAr": "أوكرانيا",
    "nameEn": "Ukraine",
    "abbr": "UKR",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#fede00",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/ukr.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-469",
    "espnId": "469",
    "nameAr": "منتخب إيران",
    "countryAr": "إيران",
    "nameEn": "Iran",
    "abbr": "IRN",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#FFFFFF",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/irn.png",
    "isArab": false,
    "leagues": [
      "afc.asian.cup",
      "fifa.world",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-476",
    "espnId": "476",
    "nameAr": "منتخب أيرلندا",
    "countryAr": "أيرلندا",
    "nameEn": "Republic of Ireland",
    "abbr": "IRL",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#049a64",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/irl.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-586",
    "espnId": "586",
    "nameAr": "منتخب أيرلندا الشمالية",
    "countryAr": "أيرلندا الشمالية",
    "nameEn": "Northern Ireland",
    "abbr": "NIR",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#cc0000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/nir.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4885",
    "espnId": "4885",
    "nameAr": "منتخب بابوا غينيا الجديدة",
    "countryAr": "بابوا غينيا الجديدة",
    "nameEn": "Papua New Guinea",
    "abbr": "PNG",
    "confederation": "OFC",
    "leagueAr": "تصفيات أوقيانوسيا",
    "color": "#000000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/png.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.ofc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-210",
    "espnId": "210",
    "nameAr": "منتخب باراغواي",
    "countryAr": "باراغواي",
    "nameEn": "Paraguay",
    "abbr": "PAR",
    "confederation": "CONMEBOL",
    "leagueAr": "كوبا أمريكا",
    "color": "#ea2300",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/par.png",
    "isArab": false,
    "leagues": [
      "fifa.world",
      "conmebol.america",
      "fifa.worldq.conmebol",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-5781",
    "espnId": "5781",
    "nameAr": "منتخب باكستان",
    "countryAr": "باكستان",
    "nameEn": "Pakistan",
    "abbr": "PAK",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#01411c",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/pak.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2637",
    "espnId": "2637",
    "nameAr": "منتخب بربادوس",
    "countryAr": "بربادوس",
    "nameEn": "Barbados",
    "abbr": "BRB",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#00267F",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/brb.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2643",
    "espnId": "2643",
    "nameAr": "منتخب برمودا",
    "countryAr": "برمودا",
    "nameEn": "Bermuda",
    "abbr": "BER",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#c8102e",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/ber.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-10525",
    "espnId": "10525",
    "nameAr": "منتخب بروناي",
    "countryAr": "بروناي",
    "nameEn": "Brunei Darussalam",
    "abbr": "BRU",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#FFF633",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/soccer/500/10525.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.afc"
    ]
  },
  {
    "id": "n-462",
    "espnId": "462",
    "nameAr": "منتخب بلغاريا",
    "countryAr": "بلغاريا",
    "nameEn": "Bulgaria",
    "abbr": "BUL",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#d62612",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/bul.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2641",
    "espnId": "2641",
    "nameAr": "منتخب بليز",
    "countryAr": "بليز",
    "nameEn": "Belize",
    "abbr": "BLZ",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#D90F19",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/blz.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-5783",
    "espnId": "5783",
    "nameAr": "منتخب بنغلاديش",
    "countryAr": "بنغلاديش",
    "nameEn": "Bangladesh",
    "abbr": "BAN",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#006747",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/ban.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2659",
    "espnId": "2659",
    "nameAr": "منتخب بنما",
    "countryAr": "بنما",
    "nameEn": "Panama",
    "abbr": "PAN",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#d21034",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/pan.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.world",
      "concacaf.gold",
      "conmebol.america",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2844",
    "espnId": "2844",
    "nameAr": "منتخب بنين",
    "countryAr": "بنين",
    "nameEn": "Benin",
    "abbr": "BEN",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#008751",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/ben.png",
    "isArab": false,
    "leagues": [
      "caf.nations",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-5784",
    "espnId": "5784",
    "nameAr": "منتخب بوتان",
    "countryAr": "بوتان",
    "nameEn": "Bhutan",
    "abbr": "BHU",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#000000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/soccer/500/5784.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4245",
    "espnId": "4245",
    "nameAr": "منتخب بوتسوانا",
    "countryAr": "بوتسوانا",
    "nameEn": "Botswana",
    "abbr": "BOT",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#0099ff",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/bot.png",
    "isArab": false,
    "leagues": [
      "caf.nations",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-11766",
    "espnId": "11766",
    "nameAr": "منتخب بورتوريكو",
    "countryAr": "بورتوريكو",
    "nameEn": "Puerto Rico",
    "abbr": "PUR",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#0537e4",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/soccer/500/11766.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2845",
    "espnId": "2845",
    "nameAr": "منتخب بوركينا فاسو",
    "countryAr": "بوركينا فاسو",
    "nameEn": "Burkina Faso",
    "abbr": "BKA",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#008000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/bka.png",
    "isArab": false,
    "leagues": [
      "caf.nations",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-5779",
    "espnId": "5779",
    "nameAr": "منتخب بوروندي",
    "countryAr": "بوروندي",
    "nameEn": "Burundi",
    "abbr": "BDI",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#D20300",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/bdi.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-471",
    "espnId": "471",
    "nameAr": "منتخب بولندا",
    "countryAr": "بولندا",
    "nameEn": "Poland",
    "abbr": "POL",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#ffffff",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/pol.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-204",
    "espnId": "204",
    "nameAr": "منتخب بوليفيا",
    "countryAr": "بوليفيا",
    "nameEn": "Bolivia",
    "abbr": "BOL",
    "confederation": "CONMEBOL",
    "leagueAr": "كوبا أمريكا",
    "color": "#00843d",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/bol.png",
    "isArab": false,
    "leagues": [
      "conmebol.america",
      "fifa.worldq.conmebol",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-211",
    "espnId": "211",
    "nameAr": "منتخب بيرو",
    "countryAr": "بيرو",
    "nameEn": "Peru",
    "abbr": "PER",
    "confederation": "CONMEBOL",
    "leagueAr": "كوبا أمريكا",
    "color": "#cb292e",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/per.png",
    "isArab": false,
    "leagues": [
      "conmebol.america",
      "fifa.worldq.conmebol",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-583",
    "espnId": "583",
    "nameAr": "منتخب بيلاروسيا",
    "countryAr": "بيلاروسيا",
    "nameEn": "Belarus",
    "abbr": "BLR",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#ffffff",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/blr.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4863",
    "espnId": "4863",
    "nameAr": "منتخب تاهيتي",
    "countryAr": "تاهيتي",
    "nameEn": "Tahiti",
    "abbr": "TAH",
    "confederation": "OFC",
    "leagueAr": "تصفيات أوقيانوسيا",
    "color": "#1e3a8a",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/tah.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.ofc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4396",
    "espnId": "4396",
    "nameAr": "منتخب تايلاند",
    "countryAr": "تايلاند",
    "nameEn": "Thailand",
    "abbr": "THA",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#273476",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/tha.png",
    "isArab": false,
    "leagues": [
      "afc.asian.cup",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-14561",
    "espnId": "14561",
    "nameAr": "منتخب تايوان",
    "countryAr": "تايوان",
    "nameEn": "Chinese Taipei",
    "abbr": "TPE",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#FFFFFF",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/soccer/500/14561.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-7507",
    "espnId": "7507",
    "nameAr": "منتخب تركمانستان",
    "countryAr": "تركمانستان",
    "nameEn": "Turkmenistan",
    "abbr": "TKM",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#009f4d",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/tkm.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-465",
    "espnId": "465",
    "nameAr": "منتخب تركيا",
    "countryAr": "تركيا",
    "nameEn": "Türkiye",
    "abbr": "TUR",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#ffffff",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/tur.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.world",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2627",
    "espnId": "2627",
    "nameAr": "منتخب ترينيداد وتوباغو",
    "countryAr": "ترينيداد وتوباغو",
    "nameEn": "Trinidad and Tobago",
    "abbr": "TRI",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#c8102e",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/tri.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "concacaf.gold",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-8941",
    "espnId": "8941",
    "nameAr": "منتخب تشاد",
    "countryAr": "تشاد",
    "nameEn": "Chad",
    "abbr": "CHA",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#002664",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/cha.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf"
    ]
  },
  {
    "id": "n-207",
    "espnId": "207",
    "nameAr": "منتخب تشيلي",
    "countryAr": "تشيلي",
    "nameEn": "Chile",
    "abbr": "CHI",
    "confederation": "CONMEBOL",
    "leagueAr": "كوبا أمريكا",
    "color": "#d3362a",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/chi.png",
    "isArab": false,
    "leagues": [
      "conmebol.america",
      "fifa.worldq.conmebol",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-5778",
    "espnId": "5778",
    "nameAr": "منتخب تنزانيا",
    "countryAr": "تنزانيا",
    "nameEn": "Tanzania",
    "abbr": "TAN",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#0033a0",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/tan.png",
    "isArab": false,
    "leagues": [
      "caf.nations",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4356",
    "espnId": "4356",
    "nameAr": "منتخب توغو",
    "countryAr": "توغو",
    "nameEn": "Togo",
    "abbr": "TOG",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#179354",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/tog.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4883",
    "espnId": "4883",
    "nameAr": "منتخب تونغا",
    "countryAr": "تونغا",
    "nameEn": "Tonga",
    "abbr": "TGA",
    "confederation": "OFC",
    "leagueAr": "تصفيات أوقيانوسيا",
    "color": "#c10000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/tga.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.ofc"
    ]
  },
  {
    "id": "n-8664",
    "espnId": "8664",
    "nameAr": "منتخب تيمور الشرقية",
    "countryAr": "تيمور الشرقية",
    "nameEn": "Timor-Leste",
    "abbr": "TLS",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#000000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/tmp.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.afc"
    ]
  },
  {
    "id": "n-1038",
    "espnId": "1038",
    "nameAr": "منتخب جامايكا",
    "countryAr": "جامايكا",
    "nameEn": "Jamaica",
    "abbr": "JAM",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#348b42",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/jam.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "concacaf.gold",
      "conmebol.america",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-16721",
    "espnId": "16721",
    "nameAr": "منتخب جبل طارق",
    "countryAr": "جبل طارق",
    "nameEn": "Gibraltar",
    "abbr": "GIB",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#DE2918",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/gib.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2645",
    "espnId": "2645",
    "nameAr": "منتخب جزر العذراء الأمريكية",
    "countryAr": "جزر العذراء الأمريكية",
    "nameEn": "US Virgin Islands",
    "abbr": "USVI",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#FFFFFF",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/vir.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2644",
    "espnId": "2644",
    "nameAr": "منتخب جزر العذراء البريطانية",
    "countryAr": "جزر العذراء البريطانية",
    "nameEn": "British Virgin Islands",
    "abbr": "BVI",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#0033a0",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/bvr.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2665",
    "espnId": "2665",
    "nameAr": "منتخب جزر توركس وكايكوس",
    "countryAr": "جزر توركس وكايكوس",
    "nameEn": "Turks and Caicos Islands",
    "abbr": "TCA",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#000080",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/tca.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.worldq.concacaf"
    ]
  },
  {
    "id": "n-4861",
    "espnId": "4861",
    "nameAr": "منتخب جزر سليمان",
    "countryAr": "جزر سليمان",
    "nameEn": "Solomon Islands",
    "abbr": "SOL",
    "confederation": "OFC",
    "leagueAr": "تصفيات أوقيانوسيا",
    "color": "#0051BA",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/sol.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.ofc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-447",
    "espnId": "447",
    "nameAr": "منتخب جزر فارو",
    "countryAr": "جزر فارو",
    "nameEn": "Faroe Islands",
    "abbr": "FRO",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#ffffff",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/fro.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2646",
    "espnId": "2646",
    "nameAr": "منتخب جزر كايمان",
    "countryAr": "جزر كايمان",
    "nameEn": "Cayman Islands",
    "abbr": "CAY",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#ff0000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/cay.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4884",
    "espnId": "4884",
    "nameAr": "منتخب جزر كوك",
    "countryAr": "جزر كوك",
    "nameEn": "Cook Islands",
    "abbr": "COK",
    "confederation": "OFC",
    "leagueAr": "تصفيات أوقيانوسيا",
    "color": "#00205B",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/cok.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.ofc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-10528",
    "espnId": "10528",
    "nameAr": "منتخب جمهورية أفريقيا الوسطى",
    "countryAr": "جمهورية أفريقيا الوسطى",
    "nameEn": "Central African Republic",
    "abbr": "CTA",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#071d49",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/soccer/500/10528.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2649",
    "espnId": "2649",
    "nameAr": "منتخب جمهورية الدومينيكان",
    "countryAr": "جمهورية الدومينيكان",
    "nameEn": "Dominican Republic",
    "abbr": "DOM",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#002d62",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/dom.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "concacaf.gold",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2850",
    "espnId": "2850",
    "nameAr": "منتخب جمهورية الكونغو الديمقراطية",
    "countryAr": "جمهورية الكونغو الديمقراطية",
    "nameEn": "Congo DR",
    "abbr": "COD",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#418fde",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/rdc.png",
    "isArab": false,
    "leagues": [
      "caf.nations",
      "fifa.world",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-467",
    "espnId": "467",
    "nameAr": "منتخب جنوب أفريقيا",
    "countryAr": "جنوب أفريقيا",
    "nameEn": "South Africa",
    "abbr": "RSA",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#FFB81C",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/rsa.png",
    "isArab": false,
    "leagues": [
      "caf.nations",
      "fifa.world",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-14075",
    "espnId": "14075",
    "nameAr": "منتخب جنوب السودان",
    "countryAr": "جنوب السودان",
    "nameEn": "South Sudan",
    "abbr": "SSD",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#da131a",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/soccer/500/14075.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf"
    ]
  },
  {
    "id": "n-584",
    "espnId": "584",
    "nameAr": "منتخب جورجيا",
    "countryAr": "جورجيا",
    "nameEn": "Georgia",
    "abbr": "GEO",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#ffffff",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/geo.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-13582",
    "espnId": "13582",
    "nameAr": "منتخب دومينيكا",
    "countryAr": "دومينيكا",
    "nameEn": "Dominica",
    "abbr": "DMA",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#32ad42",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/dma.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2851",
    "espnId": "2851",
    "nameAr": "منتخب رواندا",
    "countryAr": "رواندا",
    "nameEn": "Rwanda",
    "abbr": "RWA",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#e2e201",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/rwa.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-454",
    "espnId": "454",
    "nameAr": "منتخب روسيا",
    "countryAr": "روسيا",
    "nameEn": "Russia",
    "abbr": "RUS",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#e4181c",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/rus.png",
    "isArab": false,
    "leagues": [
      "fifa.friendly"
    ]
  },
  {
    "id": "n-473",
    "espnId": "473",
    "nameAr": "منتخب رومانيا",
    "countryAr": "رومانيا",
    "nameEn": "Romania",
    "abbr": "ROU",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#fcd116",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/rom.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4277",
    "espnId": "4277",
    "nameAr": "منتخب زامبيا",
    "countryAr": "زامبيا",
    "nameEn": "Zambia",
    "abbr": "ZAM",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#00843d",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/zam.png",
    "isArab": false,
    "leagues": [
      "caf.nations",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4214",
    "espnId": "4214",
    "nameAr": "منتخب زيمبابوي",
    "countryAr": "زيمبابوي",
    "nameEn": "Zimbabwe",
    "abbr": "ZIM",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#FFFF00",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/soccer/500/4214.png",
    "isArab": false,
    "leagues": [
      "caf.nations",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4887",
    "espnId": "4887",
    "nameAr": "منتخب ساموا",
    "countryAr": "ساموا",
    "nameEn": "Samoa",
    "abbr": "SAM",
    "confederation": "OFC",
    "leagueAr": "تصفيات أوقيانوسيا",
    "color": "#002B7F",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/sam.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.ofc"
    ]
  },
  {
    "id": "n-4886",
    "espnId": "4886",
    "nameAr": "منتخب ساموا الأمريكية",
    "countryAr": "ساموا الأمريكية",
    "nameEn": "American Samoa",
    "abbr": "ASA",
    "confederation": "OFC",
    "leagueAr": "تصفيات أوقيانوسيا",
    "color": "#000066",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/asa.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.ofc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-588",
    "espnId": "588",
    "nameAr": "منتخب سان مارينو",
    "countryAr": "سان مارينو",
    "nameEn": "San Marino",
    "abbr": "SMR",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#00bfff",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/smr.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-13584",
    "espnId": "13584",
    "nameAr": "منتخب سانت فنسنت وجزر غرينادين",
    "countryAr": "سانت فنسنت وجزر غرينادين",
    "nameEn": "St. Vincent and the Grenadines",
    "abbr": "VIN",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#32ad42",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/vin.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2662",
    "espnId": "2662",
    "nameAr": "منتخب سانت كيتس ونيفيس",
    "countryAr": "سانت كيتس ونيفيس",
    "nameEn": "St. Kitts and Nevis",
    "abbr": "SKN",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#228B22",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/skn.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2661",
    "espnId": "2661",
    "nameAr": "منتخب سانت لوسيا",
    "countryAr": "سانت لوسيا",
    "nameEn": "St. Lucia",
    "abbr": "LCA",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#0077C8",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/lca.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-11808",
    "espnId": "11808",
    "nameAr": "منتخب ساو تومي وبرينسيبي",
    "countryAr": "ساو تومي وبرينسيبي",
    "nameEn": "Sao Tome and Principe",
    "abbr": "STP",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#009739",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/soccer/500/11808.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-5782",
    "espnId": "5782",
    "nameAr": "منتخب سريلانكا",
    "countryAr": "سريلانكا",
    "nameEn": "Sri Lanka",
    "abbr": "SRI",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#EB7400",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/sri.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-468",
    "espnId": "468",
    "nameAr": "منتخب سلوفاكيا",
    "countryAr": "سلوفاكيا",
    "nameEn": "Slovakia",
    "abbr": "SVK",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#0c2fff",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/svk.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-472",
    "espnId": "472",
    "nameAr": "منتخب سلوفينيا",
    "countryAr": "سلوفينيا",
    "nameEn": "Slovenia",
    "abbr": "SVN",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#ffffff",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/svn.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4384",
    "espnId": "4384",
    "nameAr": "منتخب سنغافورة",
    "countryAr": "سنغافورة",
    "nameEn": "Singapore",
    "abbr": "SIN",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#ed2939",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/sin.png",
    "isArab": false,
    "leagues": [
      "afc.asian.cup",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2664",
    "espnId": "2664",
    "nameAr": "منتخب سورينام",
    "countryAr": "سورينام",
    "nameEn": "Suriname",
    "abbr": "SUR",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#007A33",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/sur.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "concacaf.gold",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-475",
    "espnId": "475",
    "nameAr": "منتخب سويسرا",
    "countryAr": "سويسرا",
    "nameEn": "Switzerland",
    "abbr": "SUI",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#FF0000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/sui.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.world",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-8600",
    "espnId": "8600",
    "nameAr": "منتخب سيراليون",
    "countryAr": "سيراليون",
    "nameEn": "Sierra Leone",
    "abbr": "SLE",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#1EB53A",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/sle.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-6726",
    "espnId": "6726",
    "nameAr": "منتخب سيشل",
    "countryAr": "سيشل",
    "nameEn": "Seychelles",
    "abbr": "SEY",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#002F6C",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/sey.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-6757",
    "espnId": "6757",
    "nameAr": "منتخب صربيا",
    "countryAr": "صربيا",
    "nameEn": "Serbia",
    "abbr": "SRB",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#E70000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/sba.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-6723",
    "espnId": "6723",
    "nameAr": "منتخب طاجيكستان",
    "countryAr": "طاجيكستان",
    "nameEn": "Tajikistan",
    "abbr": "TJK",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#E70000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/tjk.png",
    "isArab": false,
    "leagues": [
      "afc.asian.cup",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-7368",
    "espnId": "7368",
    "nameAr": "منتخب غامبيا",
    "countryAr": "غامبيا",
    "nameEn": "Gambia",
    "abbr": "GAM",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#c8102e",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/gam.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4469",
    "espnId": "4469",
    "nameAr": "منتخب غانا",
    "countryAr": "غانا",
    "nameEn": "Ghana",
    "abbr": "GHA",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#fbd632",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/gha.png",
    "isArab": false,
    "leagues": [
      "fifa.world",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2651",
    "espnId": "2651",
    "nameAr": "منتخب غرينادا",
    "countryAr": "غرينادا",
    "nameEn": "Grenada",
    "abbr": "GRN",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#EF3340",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/grn.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2652",
    "espnId": "2652",
    "nameAr": "منتخب غواتيمالا",
    "countryAr": "غواتيمالا",
    "nameEn": "Guatemala",
    "abbr": "GUA",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#4997d0",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/gua.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "concacaf.gold",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-10529",
    "espnId": "10529",
    "nameAr": "منتخب غوام",
    "countryAr": "غوام",
    "nameEn": "Guam",
    "abbr": "GUA",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#C71B36",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/soccer/500/10529.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2653",
    "espnId": "2653",
    "nameAr": "منتخب غيانا",
    "countryAr": "غيانا",
    "nameEn": "Guyana",
    "abbr": "GUY",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#fff200",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/guy.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2847",
    "espnId": "2847",
    "nameAr": "منتخب غينيا",
    "countryAr": "غينيا",
    "nameEn": "Guinea",
    "abbr": "GUI",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#D20300",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/gui.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-8938",
    "espnId": "8938",
    "nameAr": "منتخب غينيا الاستوائية",
    "countryAr": "غينيا الاستوائية",
    "nameEn": "Equatorial Guinea",
    "abbr": "EQG",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#d50032",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/eqg.png",
    "isArab": false,
    "leagues": [
      "caf.nations",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-8602",
    "espnId": "8602",
    "nameAr": "منتخب غينيا بيساو",
    "countryAr": "غينيا بيساو",
    "nameEn": "Guinea-Bissau",
    "abbr": "GNB",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#EF3340",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/gnb.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf"
    ]
  },
  {
    "id": "n-4864",
    "espnId": "4864",
    "nameAr": "منتخب فانواتو",
    "countryAr": "فانواتو",
    "nameEn": "Vanuatu",
    "abbr": "VAN",
    "confederation": "OFC",
    "leagueAr": "تصفيات أوقيانوسيا",
    "color": "#C0102E",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/van.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.ofc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-213",
    "espnId": "213",
    "nameAr": "منتخب فنزويلا",
    "countryAr": "فنزويلا",
    "nameEn": "Venezuela",
    "abbr": "VEN",
    "confederation": "CONMEBOL",
    "leagueAr": "كوبا أمريكا",
    "color": "#d02a36",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/ven.png",
    "isArab": false,
    "leagues": [
      "conmebol.america",
      "fifa.worldq.conmebol",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-458",
    "espnId": "458",
    "nameAr": "منتخب فنلندا",
    "countryAr": "فنلندا",
    "nameEn": "Finland",
    "abbr": "FIN",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#003580",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/fin.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-7349",
    "espnId": "7349",
    "nameAr": "منتخب فيتنام",
    "countryAr": "فيتنام",
    "nameEn": "Vietnam",
    "abbr": "VIE",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#E70000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/vie.png",
    "isArab": false,
    "leagues": [
      "afc.asian.cup",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4862",
    "espnId": "4862",
    "nameAr": "منتخب فيجي",
    "countryAr": "فيجي",
    "nameEn": "Fiji",
    "abbr": "FIJ",
    "confederation": "OFC",
    "leagueAr": "تصفيات أوقيانوسيا",
    "color": "#ffffff",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/fij.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.ofc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-445",
    "espnId": "445",
    "nameAr": "منتخب قبرص",
    "countryAr": "قبرص",
    "nameEn": "Cyprus",
    "abbr": "CYP",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#195ccd",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/cyp.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-6724",
    "espnId": "6724",
    "nameAr": "منتخب قيرغيزستان",
    "countryAr": "قيرغيزستان",
    "nameEn": "Kyrgyz Republic",
    "abbr": "KGZ",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#E70000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/kgz.png",
    "isArab": false,
    "leagues": [
      "afc.asian.cup",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2619",
    "espnId": "2619",
    "nameAr": "منتخب كازاخستان",
    "countryAr": "كازاخستان",
    "nameEn": "Kazakhstan",
    "abbr": "KAZ",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#00abc2",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/kaz.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4888",
    "espnId": "4888",
    "nameAr": "منتخب كاليدونيا الجديدة",
    "countryAr": "كاليدونيا الجديدة",
    "nameEn": "New Caledonia",
    "abbr": "NCD",
    "confederation": "OFC",
    "leagueAr": "تصفيات أوقيانوسيا",
    "color": "#000000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/ncd.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.ofc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-5518",
    "espnId": "5518",
    "nameAr": "منتخب كمبوديا",
    "countryAr": "كمبوديا",
    "nameEn": "Cambodia",
    "abbr": "CAM",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#d50032",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/cam.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-206",
    "espnId": "206",
    "nameAr": "منتخب كندا",
    "countryAr": "كندا",
    "nameEn": "Canada",
    "abbr": "CAN",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#000000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/can.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.world",
      "concacaf.gold",
      "conmebol.america",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2647",
    "espnId": "2647",
    "nameAr": "منتخب كوبا",
    "countryAr": "كوبا",
    "nameEn": "Cuba",
    "abbr": "CUB",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#cb1515",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/cub.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4789",
    "espnId": "4789",
    "nameAr": "منتخب كوت ديفوار",
    "countryAr": "كوت ديفوار",
    "nameEn": "Ivory Coast",
    "abbr": "CIV",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#FF8200",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/civ.png",
    "isArab": false,
    "leagues": [
      "caf.nations",
      "fifa.world",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-11678",
    "espnId": "11678",
    "nameAr": "منتخب كوراساو",
    "countryAr": "كوراساو",
    "nameEn": "Curaçao",
    "abbr": "CUW",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#0537e4",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/soccer/500/11678.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.world",
      "concacaf.gold",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-451",
    "espnId": "451",
    "nameAr": "منتخب كوريا الجنوبية",
    "countryAr": "كوريا الجنوبية",
    "nameEn": "South Korea",
    "abbr": "KOR",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#ce2028",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/kors.png",
    "isArab": false,
    "leagues": [
      "afc.asian.cup",
      "fifa.world",
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4860",
    "espnId": "4860",
    "nameAr": "منتخب كوريا الشمالية",
    "countryAr": "كوريا الشمالية",
    "nameEn": "North Korea",
    "abbr": "PRK",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#ea2300",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/korn.png",
    "isArab": false,
    "leagues": [
      "afc.asian.cup",
      "fifa.worldq.afc"
    ]
  },
  {
    "id": "n-214",
    "espnId": "214",
    "nameAr": "منتخب كوستاريكا",
    "countryAr": "كوستاريكا",
    "nameEn": "Costa Rica",
    "abbr": "CRC",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#ce1126",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/crc.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "concacaf.gold",
      "conmebol.america",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-18272",
    "espnId": "18272",
    "nameAr": "منتخب كوسوفو",
    "countryAr": "كوسوفو",
    "nameEn": "Kosovo",
    "abbr": "KOS",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#0000cd",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/kosovo.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-208",
    "espnId": "208",
    "nameAr": "منتخب كولومبيا",
    "countryAr": "كولومبيا",
    "nameEn": "Colombia",
    "abbr": "COL",
    "confederation": "CONMEBOL",
    "leagueAr": "كوبا أمريكا",
    "color": "#fbd632",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/col.png",
    "isArab": false,
    "leagues": [
      "fifa.world",
      "conmebol.america",
      "fifa.worldq.conmebol",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2848",
    "espnId": "2848",
    "nameAr": "منتخب كينيا",
    "countryAr": "كينيا",
    "nameEn": "Kenya",
    "abbr": "KEN",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#bb0000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/ken.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-456",
    "espnId": "456",
    "nameAr": "منتخب لاتفيا",
    "countryAr": "لاتفيا",
    "nameEn": "Latvia",
    "abbr": "LVA",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#992242",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/lva.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa"
    ]
  },
  {
    "id": "n-7348",
    "espnId": "7348",
    "nameAr": "منتخب لاوس",
    "countryAr": "لاوس",
    "nameEn": "Laos",
    "abbr": "LAO",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#EF3340",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/lao.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.afc"
    ]
  },
  {
    "id": "n-582",
    "espnId": "582",
    "nameAr": "منتخب لوكسمبورغ",
    "countryAr": "لوكسمبورغ",
    "nameEn": "Luxembourg",
    "abbr": "LUX",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#E70000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/lux.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4205",
    "espnId": "4205",
    "nameAr": "منتخب ليبيريا",
    "countryAr": "ليبيريا",
    "nameEn": "Liberia",
    "abbr": "LBR",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#00205B",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/lbr.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-460",
    "espnId": "460",
    "nameAr": "منتخب ليتوانيا",
    "countryAr": "ليتوانيا",
    "nameEn": "Lithuania",
    "abbr": "LTU",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#ffe400",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/ltu.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-589",
    "espnId": "589",
    "nameAr": "منتخب ليختنشتاين",
    "countryAr": "ليختنشتاين",
    "nameEn": "Liechtenstein",
    "abbr": "LIE",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#0000cd",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/lie.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-6640",
    "espnId": "6640",
    "nameAr": "منتخب ليسوتو",
    "countryAr": "ليسوتو",
    "nameEn": "Lesotho",
    "abbr": "LES",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#0000cd",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/les.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-6722",
    "espnId": "6722",
    "nameAr": "منتخب ماكاو",
    "countryAr": "ماكاو",
    "nameEn": "Macau",
    "abbr": "MAC",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#00795E",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/mac.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-4325",
    "espnId": "4325",
    "nameAr": "منتخب مالاوي",
    "countryAr": "مالاوي",
    "nameEn": "Malawi",
    "abbr": "MWI",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#D20300",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/mwi.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-453",
    "espnId": "453",
    "nameAr": "منتخب مالطا",
    "countryAr": "مالطا",
    "nameEn": "Malta",
    "abbr": "MLT",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#DE2400",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/mlt.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2849",
    "espnId": "2849",
    "nameAr": "منتخب مالي",
    "countryAr": "مالي",
    "nameEn": "Mali",
    "abbr": "MLI",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#14b53a",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/mli.png",
    "isArab": false,
    "leagues": [
      "caf.nations",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2405",
    "espnId": "2405",
    "nameAr": "منتخب ماليزيا",
    "countryAr": "ماليزيا",
    "nameEn": "Malaysia",
    "abbr": "MAS",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#ffd933",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/mas.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-5533",
    "espnId": "5533",
    "nameAr": "منتخب مدغشقر",
    "countryAr": "مدغشقر",
    "nameEn": "Madagascar",
    "abbr": "MAD",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#F9423A",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/mad.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-463",
    "espnId": "463",
    "nameAr": "منتخب مقدونيا الشمالية",
    "countryAr": "مقدونيا الشمالية",
    "nameEn": "North Macedonia",
    "abbr": "MKD",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#E70000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/mkd.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-8663",
    "espnId": "8663",
    "nameAr": "منتخب منغوليا",
    "countryAr": "منغوليا",
    "nameEn": "Mongolia",
    "abbr": "MGL",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#c4272F",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/mgl.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-5534",
    "espnId": "5534",
    "nameAr": "منتخب موريشيوس",
    "countryAr": "موريشيوس",
    "nameEn": "Mauritius",
    "abbr": "MRI",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#EA2839",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/mri.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-8939",
    "espnId": "8939",
    "nameAr": "منتخب موزمبيق",
    "countryAr": "موزمبيق",
    "nameEn": "Mozambique",
    "abbr": "MOZ",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#D20300",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/moz.png",
    "isArab": false,
    "leagues": [
      "caf.nations",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-483",
    "espnId": "483",
    "nameAr": "منتخب مولدوفا",
    "countryAr": "مولدوفا",
    "nameEn": "Moldova",
    "abbr": "MDA",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#0046ae",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/mda.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2655",
    "espnId": "2655",
    "nameAr": "منتخب مونتسيرات",
    "countryAr": "مونتسيرات",
    "nameEn": "Montserrat",
    "abbr": "MSR",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#012169",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/msr.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.worldq.concacaf"
    ]
  },
  {
    "id": "n-6770",
    "espnId": "6770",
    "nameAr": "منتخب ميانمار",
    "countryAr": "ميانمار",
    "nameEn": "Myanmar",
    "abbr": "MYA",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#E70000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/mya.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-6725",
    "espnId": "6725",
    "nameAr": "منتخب ناميبيا",
    "countryAr": "ناميبيا",
    "nameEn": "Namibia",
    "abbr": "NAM",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#D20300",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/nam.png",
    "isArab": false,
    "leagues": [
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-5785",
    "espnId": "5785",
    "nameAr": "منتخب نيبال",
    "countryAr": "نيبال",
    "nameEn": "Nepal",
    "abbr": "NEP",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#E70000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/nep.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.afc"
    ]
  },
  {
    "id": "n-657",
    "espnId": "657",
    "nameAr": "منتخب نيجيريا",
    "countryAr": "نيجيريا",
    "nameEn": "Nigeria",
    "abbr": "NGA",
    "confederation": "CAF",
    "leagueAr": "كأس أمم أفريقيا",
    "color": "#008751",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/nga.png",
    "isArab": false,
    "leagues": [
      "caf.nations",
      "caf.nations_qual",
      "fifa.worldq.caf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2658",
    "espnId": "2658",
    "nameAr": "منتخب نيكاراغوا",
    "countryAr": "نيكاراغوا",
    "nameEn": "Nicaragua",
    "abbr": "NCA",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#333ebd",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/nca.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2666",
    "espnId": "2666",
    "nameAr": "منتخب نيوزيلندا",
    "countryAr": "نيوزيلندا",
    "nameEn": "New Zealand",
    "abbr": "NZL",
    "confederation": "OFC",
    "leagueAr": "تصفيات أوقيانوسيا",
    "color": "#000000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/nzl.png",
    "isArab": false,
    "leagues": [
      "fifa.world",
      "fifa.worldq.ofc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-2654",
    "espnId": "2654",
    "nameAr": "منتخب هايتي",
    "countryAr": "هايتي",
    "nameEn": "Haiti",
    "abbr": "HAI",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#0033a0",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/hai.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "fifa.world",
      "concacaf.gold",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-215",
    "espnId": "215",
    "nameAr": "منتخب هندوراس",
    "countryAr": "هندوراس",
    "nameEn": "Honduras",
    "abbr": "HON",
    "confederation": "CONCACAF",
    "leagueAr": "الكأس الذهبية / الكونكاكاف",
    "color": "#333ebd",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/hon.png",
    "isArab": false,
    "leagues": [
      "concacaf.nations.league",
      "concacaf.gold",
      "fifa.worldq.concacaf",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-1928",
    "espnId": "1928",
    "nameAr": "منتخب هونغ كونغ",
    "countryAr": "هونغ كونغ",
    "nameEn": "Hong Kong",
    "abbr": "HKG",
    "confederation": "AFC",
    "leagueAr": "كأس آسيا",
    "color": "#E70000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/hkg.png",
    "isArab": false,
    "leagues": [
      "fifa.worldq.afc",
      "fifa.friendly"
    ]
  },
  {
    "id": "n-578",
    "espnId": "578",
    "nameAr": "منتخب ويلز",
    "countryAr": "ويلز",
    "nameEn": "Wales",
    "abbr": "WAL",
    "confederation": "UEFA",
    "leagueAr": "دوري الأمم الأوروبية",
    "color": "#E70000",
    "logoUrl": "https://a.espncdn.com/i/teamlogos/countries/500/wal.png",
    "isArab": false,
    "leagues": [
      "uefa.nations",
      "fifa.worldq.uefa",
      "fifa.friendly"
    ]
  }
];
