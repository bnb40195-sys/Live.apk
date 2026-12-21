import { Play, Star, Trash2 } from 'lucide-react';
import type { Channel, ViewMode } from '../types/tv';
import { getChannelName, useLanguage } from '../i18n/LanguageContext';
import { ChannelLogo } from './ChannelLogo';

interface ChannelCardProps {
  channel: Channel;
  viewMode: ViewMode;
  isFavorite: boolean;
  hasStream: boolean;
  onPlay: (channel: Channel) => void;
  onToggleFavorite: (channelId: string) => void;
  onDeleteCustom?: (channelId: string) => void;
}

export function ChannelCard({
  channel,
  viewMode,
  isFavorite,
  hasStream,
  onPlay,
  onToggleFavorite,
  onDeleteCustom,
}: ChannelCardProps) {
  const { lang, isEn, t } = useLanguage();
  const displayName = getChannelName(channel, lang);

  if (viewMode === 'list') {
    return (
      <div className="group relative flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#165b80] dark:bg-[#0b1929] border border-[#6cb0d6]/70 dark:border-[#e5a93b]/70 hover:border-[#e5a93b] transition-colors">
        <button
          type="button"
          onClick={() => onPlay(channel)}
          className={`flex-1 flex items-center gap-4 min-w-0 cursor-pointer ${
            isEn ? 'text-left' : 'text-right'
          }`}
        >
          <ChannelLogo channel={channel} size="sm" />
          <div className="min-w-0 flex-1">
            <h3 className="font-display font-bold text-sm sm:text-base text-white truncate leading-snug">
              {displayName}
            </h3>
            <div className="flex items-center gap-2 text-xs text-blue-100/80 truncate mt-0.5">
              <span className={hasStream ? 'text-emerald-300 font-medium' : ''}>
                {hasStream
                  ? t('بث مباشر جاهز', 'Live stream ready')
                  : t('يتطلب رابط بث', 'Stream link required')}
              </span>
            </div>
          </div>
        </button>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onToggleFavorite(channel.id)}
            className={`min-w-[40px] min-h-[40px] rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
              isFavorite
                ? 'text-[#e5a93b] bg-black/20'
                : 'text-blue-100/70 hover:text-[#e5a93b] hover:bg-white/10'
            }`}
            aria-label={
              isFavorite
                ? t('إزالة من المفضلة', 'Remove from favorites')
                : t('إضافة للمفضلة', 'Add to favorites')
            }
          >
            <Star className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
          {onDeleteCustom && (
            <button
              type="button"
              onClick={() => onDeleteCustom(channel.id)}
              className="min-w-[40px] min-h-[40px] rounded-lg flex items-center justify-center text-blue-100/70 hover:text-rose-300 hover:bg-rose-500/20 transition-colors cursor-pointer"
              aria-label={t('حذف القناة', 'Delete channel')}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => onPlay(channel)}
            className="min-w-[40px] min-h-[40px] rounded-lg flex items-center justify-center text-[#e5a93b] hover:bg-white/10 transition-colors cursor-pointer"
            aria-label={isEn ? `Play ${displayName}` : `تشغيل ${displayName}`}
          >
            <Play className="w-4 h-4 fill-current" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative aspect-[3/4] sm:aspect-[4/4.6] flex flex-col rounded-xl bg-[#165e85] dark:bg-[#134e70] border-[1.5px] border-[#8cc5e3]/85 dark:border-[#5da4cc]/85 hover:border-white dark:hover:border-[#e5a93b] hover:brightness-110 active:scale-[0.98] transition-all overflow-hidden shadow-sm">
      <button
        type="button"
        onClick={() => onToggleFavorite(channel.id)}
        className={`absolute top-1.5 start-1.5 z-10 w-7 h-7 rounded-full flex items-center justify-center transition-opacity cursor-pointer ${
          isFavorite
            ? 'text-[#f6c453] bg-black/35 opacity-100'
            : 'text-white/75 hover:text-[#f6c453] bg-black/20 opacity-0 group-hover:opacity-100 focus:opacity-100'
        }`}
        aria-label={
          isFavorite
            ? t('إزالة من المفضلة', 'Remove from favorites')
            : t('إضافة للمفضلة', 'Add to favorites')
        }
      >
        <Star className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current' : ''}`} />
      </button>

      {onDeleteCustom && (
        <button
          type="button"
          onClick={() => onDeleteCustom(channel.id)}
          className="absolute top-1.5 end-1.5 z-10 w-7 h-7 rounded-full flex items-center justify-center text-rose-200 bg-black/30 hover:bg-rose-600/80 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
          aria-label={t('حذف القناة', 'Delete channel')}
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      )}

      <button
        type="button"
        onClick={() => onPlay(channel)}
        className="flex-1 flex flex-col items-center justify-between px-2 pt-3 pb-2.5 h-full text-center cursor-pointer"
      >
        <div className="flex-1 flex items-center justify-center w-full transition-transform duration-150 group-hover:scale-105">
          <ChannelLogo channel={channel} size="md" />
        </div>
        <h3 className="w-full font-display font-semibold text-[11px] sm:text-xs text-[#e8f4fa] leading-tight line-clamp-2 pt-1.5">
          {displayName}
        </h3>
      </button>
    </div>
  );
}
