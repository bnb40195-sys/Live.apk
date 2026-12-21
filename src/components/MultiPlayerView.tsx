import { useEffect, useMemo, useRef, useState } from 'react';
import Hls from 'hls.js';
import {
  ArrowLeft,
  ArrowRight,
  Maximize2,
  Minimize2,
  Plus,
  RefreshCw,
  Search,
  SignalLow,
  Volume2,
  VolumeX,
  Wifi,
  X,
} from 'lucide-react';
import type { Channel } from '../types/tv';
import { getChannelName, useLanguage } from '../i18n/LanguageContext';
import {
  getHlsConfig,
  pickPreferredStreamUrl,
  useDataSaver,
} from '../context/DataSaverContext';
import { ChannelLogo } from './ChannelLogo';

interface MultiPlayerViewProps {
  channels: Channel[];
  customStreamMap: Record<string, string>;
}

const SCREEN_OPTIONS = [2, 3, 4, 5] as const;

interface PlayerPaneProps {
  slotIndex: number;
  channel: Channel | null;
  streamUrl?: string;
  isExpanded: boolean;
  onPickChannel: () => void;
  onClearChannel: () => void;
  onToggleExpand: () => void;
}

function MultiPlayerPane({
  slotIndex,
  channel,
  streamUrl,
  isExpanded,
  onPickChannel,
  onClearChannel,
  onToggleExpand,
}: PlayerPaneProps) {
  const { lang, t } = useLanguage();
  const { isLowDataActive } = useDataSaver();
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const retryCountRef = useRef(0);
  const retryTimerRef = useRef<number | null>(null);
  const [muted, setMuted] = useState(slotIndex > 0);
  const [status, setStatus] = useState<'empty' | 'loading' | 'playing' | 'standby'>(
    channel ? (streamUrl ? 'loading' : 'standby') : 'empty'
  );

  useEffect(() => {
    const hls = hlsRef.current;
    if (!hls) return;
    if (isLowDataActive) {
      hls.autoLevelCapping = 0;
      hls.currentLevel = 0;
    } else {
      hls.autoLevelCapping = -1;
      hls.currentLevel = -1;
    }
  }, [isLowDataActive]);

  useEffect(() => {
    const video = videoRef.current;
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    if (!channel) {
      setStatus('empty');
      return;
    }

    if (!streamUrl || !video) {
      setStatus('standby');
      return;
    }

    setStatus('loading');
    retryCountRef.current = 0;
    const isHls = streamUrl.toLowerCase().includes('.m3u8');

    if (isHls && Hls.isSupported()) {
      const hls = new Hls(getHlsConfig(isLowDataActive, true));
      hlsRef.current = hls;
      hls.loadSource(streamUrl);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, (_e, data) => {
        if (isLowDataActive && data.levels.length > 0) {
          hls.autoLevelCapping = 0;
          hls.currentLevel = 0;
        }
        video.muted = muted;
        video
          .play()
          .then(() => setStatus('playing'))
          .catch(() => setStatus('playing'));
      });

      hls.on(Hls.Events.ERROR, (_e, data) => {
        if (data.fatal) {
          if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
            hls.recoverMediaError();
            return;
          }
          if (data.type === Hls.ErrorTypes.NETWORK_ERROR && retryCountRef.current < 3) {
            retryCountRef.current += 1;
            setStatus('loading');
            retryTimerRef.current = window.setTimeout(() => {
              hls.startLoad();
            }, 1500 * retryCountRef.current);
            return;
          }
          setStatus('standby');
          hls.destroy();
          hlsRef.current = null;
        }
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl') || !isHls) {
      video.src = streamUrl;
      video.muted = muted;
      const onReady = () => {
        video
          .play()
          .then(() => setStatus('playing'))
          .catch(() => setStatus('playing'));
      };
      const onErr = () => setStatus('standby');
      video.addEventListener('loadedmetadata', onReady);
      video.addEventListener('error', onErr);
      return () => {
        video.removeEventListener('loadedmetadata', onReady);
        video.removeEventListener('error', onErr);
      };
    } else {
      setStatus('standby');
    }

    return () => {
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
        retryTimerRef.current = null;
      }
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [channel?.id, streamUrl]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = muted;
    }
  }, [muted]);

  return (
    <div
      className={`relative rounded-2xl overflow-hidden bg-[#061321] border border-[#2d6289]/70 flex flex-col ${
        isExpanded ? 'col-span-full aspect-video max-h-[68vh]' : 'aspect-video'
      }`}
    >
      {!channel ? (
        <button
          type="button"
          onClick={onPickChannel}
          className="flex-1 flex flex-col items-center justify-center gap-2.5 text-blue-100/80 hover:bg-white/5 transition-colors cursor-pointer"
        >
          <span className="w-12 h-12 rounded-2xl bg-[#165e85]/70 border border-[#72b5da]/60 flex items-center justify-center">
            <Plus className="w-6 h-6 text-white" />
          </span>
          <span className="font-display font-bold text-sm">
            {t(`اختر قناة للشاشة ${slotIndex + 1}`, `Select channel for screen ${slotIndex + 1}`)}
          </span>
        </button>
      ) : (
        <>
          <video
            ref={videoRef}
            playsInline
            autoPlay
            muted={muted}
            className="w-full h-full object-contain bg-black"
          />

          {status === 'loading' && (
            <div className="absolute inset-0 bg-[#050e19] flex flex-col items-center justify-center gap-2 text-white">
              <ChannelLogo channel={channel} size="md" />
              <div className="flex items-center gap-1.5 text-xs text-blue-100/80 font-display">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#e5a93b]" />
                <span>{getChannelName(channel, lang)}</span>
              </div>
            </div>
          )}

          {status === 'standby' && (
            <div className="absolute inset-0 bg-gradient-to-b from-[#0b2540] to-[#050d17] flex flex-col items-center justify-center gap-2 p-3 text-center">
              <ChannelLogo channel={channel} size="md" />
              <span className="font-display font-bold text-sm text-white truncate max-w-full">
                {getChannelName(channel, lang)}
              </span>
            </div>
          )}

          {/* Top overlay bar */}
          <div className="absolute inset-x-0 top-0 p-2 bg-gradient-to-b from-black/80 to-transparent flex items-center justify-between gap-2 text-white">
            <button
              type="button"
              onClick={onPickChannel}
              className="px-2.5 py-1 rounded-lg bg-black/55 hover:bg-black/80 text-xs font-display font-bold truncate max-w-[65%] cursor-pointer"
            >
              {getChannelName(channel, lang)}
            </button>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                className="w-7 h-7 rounded-lg bg-black/55 hover:bg-black/80 flex items-center justify-center cursor-pointer"
                aria-label={muted ? t('تشغيل الصوت', 'Unmute') : t('كتم الصوت', 'Mute')}
              >
                {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={onToggleExpand}
                className="w-7 h-7 rounded-lg bg-black/55 hover:bg-black/80 flex items-center justify-center cursor-pointer"
                aria-label={isExpanded ? t('تصغير', 'Minimize') : t('توسيع', 'Expand')}
              >
                {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={onClearChannel}
                className="w-7 h-7 rounded-lg bg-black/55 hover:bg-rose-600/85 flex items-center justify-center cursor-pointer"
                aria-label={t('إزالة القناة', 'Remove channel')}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export function MultiPlayerView({ channels, customStreamMap }: MultiPlayerViewProps) {
  const { lang, isEn, t } = useLanguage();
  const { isLowDataActive, toggleDataSaver } = useDataSaver();
  const [screenCount, setScreenCount] = useState<number | null>(null);
  const [slots, setSlots] = useState<(Channel | null)[]>([]);
  const [pickerSlot, setPickerSlot] = useState<number | null>(null);
  const [expandedSlot, setExpandedSlot] = useState<number | null>(null);
  const [query, setQuery] = useState('');
  const BackIcon = isEn ? ArrowLeft : ArrowRight;

  const handleSelectCount = (count: number) => {
    setScreenCount(count);
    setSlots(Array.from({ length: count }, () => null));
    setExpandedSlot(null);
  };

  const filteredChannels = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return channels.slice(0, 80);
    return channels.filter(
      (c) =>
        c.nameAr.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        (c.subGroup && c.subGroup.toLowerCase().includes(q))
    );
  }, [channels, query]);

  const handleAssignChannel = (ch: Channel) => {
    if (pickerSlot === null) return;
    setSlots((prev) => prev.map((s, idx) => (idx === pickerSlot ? ch : s)));
    setPickerSlot(null);
    setQuery('');
  };

  // Picker screen matching Screenshot 3 (2, 3, 4, 5 vertical frosted glass cards)
  if (screenCount === null) {
    return (
      <div className="relative overflow-hidden rounded-3xl min-h-[calc(100vh-11rem)] bg-gradient-to-br from-[#0e7c86] via-[#0b6878] to-[#083f56] px-4 py-8 flex flex-col items-center justify-center">
        {/* Soft decorative ambient orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-12 w-56 h-56 rounded-full bg-[#38bdf8]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 -left-16 w-48 h-48 rounded-full bg-[#f59e0b]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 right-1/4 w-44 h-44 rounded-full bg-[#ec4899]/18 blur-3xl"
        />

        <div className="relative z-10 w-full max-w-xs flex flex-col items-center gap-4">
          <h1 className="font-display font-extrabold text-xl text-white mb-1 drop-shadow-sm">
            {t('مشغل متعدد', 'Multi-Player')}
          </h1>

          <div className="w-full flex flex-col items-center gap-3.5">
            {SCREEN_OPTIONS.map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => handleSelectCount(num)}
                className="w-44 h-28 sm:w-48 sm:h-32 rounded-2xl bg-[#081d2c]/70 backdrop-blur-md border border-white/15 hover:border-[#e5a93b]/80 hover:bg-[#081d2c]/85 active:scale-[0.98] transition-all flex items-center justify-center shadow-xl cursor-pointer"
                aria-label={t(`تشغيل ${num} شاشات`, `Launch ${num} screens`)}
              >
                <span className="font-display font-bold text-4xl text-white tabular-nums">
                  {num}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const gridClass =
    screenCount === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : screenCount === 3
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
        : screenCount === 4
          ? 'grid-cols-1 sm:grid-cols-2'
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div className="space-y-4 pb-8">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setScreenCount(null);
              setSlots([]);
              setExpandedSlot(null);
            }}
            className="px-3 py-2 rounded-xl bg-white dark:bg-[#0e2238] border border-slate-200 dark:border-slate-700/70 text-xs font-display font-bold flex items-center gap-1.5 hover:border-[#0b58b3] cursor-pointer"
          >
            <BackIcon className="w-4 h-4" />
            {t('تغيير العدد', 'Change layout')}
          </button>
          <h1 className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
            {isEn ? (
              <>
                Multi-Player · <span className="tabular-nums">{screenCount}</span> screens
              </>
            ) : (
              <>
                مشغل متعدد · <span className="tabular-nums">{screenCount}</span> شاشات
              </>
            )}
          </h1>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={toggleDataSaver}
            className={`h-9 px-3 rounded-xl text-xs font-display font-bold flex items-center gap-1.5 border cursor-pointer transition-colors ${
              isLowDataActive
                ? 'bg-emerald-500/15 border-emerald-500/60 text-emerald-600 dark:text-emerald-300'
                : 'bg-white dark:bg-[#0e2238] border-slate-200 dark:border-slate-700/70 text-slate-700 dark:text-slate-300'
            }`}
          >
            {isLowDataActive ? <SignalLow className="w-3.5 h-3.5" /> : <Wifi className="w-3.5 h-3.5" />}
            {isLowDataActive ? t('بيانات منخفضة', 'Data Saver') : t('عادي', 'Standard')}
          </button>
          {SCREEN_OPTIONS.map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => {
                setScreenCount(num);
                setSlots((prev) =>
                  Array.from({ length: num }, (_, idx) => prev[idx] || null)
                );
                setExpandedSlot(null);
              }}
              className={`w-9 h-9 rounded-xl font-display font-bold text-xs tabular-nums transition-colors cursor-pointer ${
                screenCount === num
                  ? 'bg-[#0b58b3] text-white'
                  : 'bg-white dark:bg-[#0e2238] border border-slate-200 dark:border-slate-700/70 text-slate-700 dark:text-slate-300'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      {/* Player grid */}
      <div className={`grid ${gridClass} gap-3`}>
        {slots.map((ch, idx) => (
          <MultiPlayerPane
            key={idx}
            slotIndex={idx}
            channel={ch}
            streamUrl={ch ? pickPreferredStreamUrl(ch, customStreamMap, isLowDataActive) : undefined}
            isExpanded={expandedSlot === idx}
            onPickChannel={() => {
              setPickerSlot(idx);
              setQuery('');
            }}
            onClearChannel={() =>
              setSlots((prev) => prev.map((s, i) => (i === idx ? null : s)))
            }
            onToggleExpand={() =>
              setExpandedSlot((cur) => (cur === idx ? null : idx))
            }
          />
        ))}
      </div>

      {/* Channel Picker Modal */}
      {pickerSlot !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t('اختر قناة', 'Choose channel')}
        >
          <div className="w-full max-w-lg rounded-2xl bg-[#0d1f33] border border-slate-700/70 text-white shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700/60">
              <h2 className="font-display font-bold text-base">
                {t(`اختر قناة للشاشة ${pickerSlot + 1}`, `Choose channel for screen ${pickerSlot + 1}`)}
              </h2>
              <button
                type="button"
                onClick={() => setPickerSlot(null)}
                className="w-9 h-9 rounded-xl hover:bg-white/10 flex items-center justify-center cursor-pointer"
                aria-label={t('إغلاق', 'Close')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 border-b border-slate-700/50">
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#071524] border border-slate-700/70">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="search"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('ابحث عن قناة...', 'Search for a channel...')}
                  className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {filteredChannels.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleAssignChannel(ch)}
                  className="p-2.5 rounded-xl bg-[#165e85]/70 border border-[#8cc5e3]/50 hover:border-[#e5a93b] flex flex-col items-center gap-2 text-center transition-colors cursor-pointer"
                >
                  <ChannelLogo channel={ch} size="sm" />
                  <span className="font-display font-semibold text-xs text-[#e8f4fa] line-clamp-2 leading-snug">
                    {getChannelName(ch, lang)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
