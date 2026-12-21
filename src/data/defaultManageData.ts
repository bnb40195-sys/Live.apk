import type { AppLinkItem, CategoryInfo, NewsItem, RadioStation } from '../types/tv';

// Empty by default now that SSC/KSA & AD Sports are built-in packages
export const DEFAULT_CUSTOM_SECTIONS: CategoryInfo[] = [];

export const DEFAULT_RADIOS: RadioStation[] = [
  {
    id: 'rad-quran-cairo',
    name: 'إذاعة القرآن الكريم',
    frequency: 'مباشر',
    streamUrl: 'https://n0a.radiojar.com/8s5u5tpdtwzuv?rj-ttl=5&rj-tok=AAAB',
  },
  {
    id: 'rad-mc-doualiya',
    name: 'مونت كارلو الدولية',
    frequency: 'MCD',
    streamUrl: 'https://montecarlodoualiya128k.ice.infomaniak.ch/mc-doualiya.mp3',
  },
];

export const DEFAULT_NEWS: NewsItem[] = [
  {
    id: 'news-welcome',
    title: 'مرحبًا بك في لوحة إدارة مباشر TV',
    body: 'يمكنك من هنا إضافة وتعديل وحذف أي باقة أو قناة مع روابط سيرفرات متعددة (الأساسي، HD، SD، Low، واحتياطي 1 و2)، بالإضافة إلى إدارة المباريات والإذاعات والأخبار والروابط.',
    kind: 'news',
    createdAt: new Date().toISOString().slice(0, 10),
  },
];

export const DEFAULT_LINKS: AppLinkItem[] = [
  {
    id: 'lnk-site',
    title: 'موقعي / القناة الرسمية',
    url: 'https://example.com',
    description: 'رابط قابل للتعديل من لوحة الإدارة',
  },
];

export const SECTION_COLOR_PRESETS = [
  { label: 'أزرق رياضي', bg: 'from-[#0e4b82] to-[#093259]', border: 'border-[#3478b5]/60' },
  { label: 'بنفسجي', bg: 'from-[#3b1566] to-[#230c40]', border: 'border-[#6d38a8]/60' },
  { label: 'عنابي', bg: 'from-[#6f1627] to-[#410b15]', border: 'border-[#b3324a]/60' },
  { label: 'أخضر', bg: 'from-[#14532d] to-[#0b2e19]', border: 'border-[#22c55e]/50' },
  { label: 'فيروزي', bg: 'from-[#0f4c5c] to-[#082d38]', border: 'border-[#258096]/60' },
  { label: 'ذهبي داكن', bg: 'from-[#6e4a11] to-[#3d2807]', border: 'border-[#e5a93b]/60' },
  { label: 'رمادي داكن', bg: 'from-[#28384a] to-[#17222e]', border: 'border-[#64748b]/60' },
];
