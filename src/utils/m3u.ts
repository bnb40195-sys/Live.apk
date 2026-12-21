import type { Channel } from '../types/tv';

const PALETTE = [
  '#0b58b3',
  '#5c2d91',
  '#8a152c',
  '#0f766e',
  '#b45309',
  '#15803d',
  '#be123c',
  '#0369a1',
];

function isSafeStreamUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function parseM3UPlaylist(content: string, playlistName = 'قائمتي'): Channel[] {
  const lines = content.split(/\r?\n/);
  const channels: Channel[] = [];
  let pendingMeta: {
    name?: string;
    logo?: string;
    group?: string;
  } | null = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    if (line.startsWith('#EXTINF:')) {
      const logoMatch = line.match(/tvg-logo="([^"]+)"/i);
      const groupMatch = line.match(/group-title="([^"]+)"/i);
      const commaIndex = line.lastIndexOf(',');
      const displayName = commaIndex !== -1 ? line.slice(commaIndex + 1).trim() : 'قناة بدون اسم';

      pendingMeta = {
        name: displayName || 'قناة',
        logo: logoMatch && isSafeStreamUrl(logoMatch[1]) ? logoMatch[1] : undefined,
        group: groupMatch ? groupMatch[1].trim() : playlistName,
      };
    } else if (!line.startsWith('#') && isSafeStreamUrl(line)) {
      const title = pendingMeta?.name || `قناة ${channels.length + 1}`;
      const color = PALETTE[channels.length % PALETTE.length];
      channels.push({
        id: `m3u-${Date.now()}-${channels.length}`,
        name: title,
        nameAr: title,
        category: 'custom',
        badgeText: title.slice(0, 8),
        subLabel: pendingMeta?.group || 'M3U',
        color,
        logoUrl: pendingMeta?.logo,
        streamUrl: line,
        quality: 'HD',
        isFreeToAir: true,
      });
      pendingMeta = null;
    }
  }

  return channels;
}
