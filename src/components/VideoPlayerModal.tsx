import { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import {
  Maximize2,
  Minimize2,
  Pause,
  PictureInPicture2,
  Play,
  RefreshCw,
  SignalLow,
  Star,
  Volume2,
  VolumeX,
  Wifi,
  X,
} from 'lucide-react';
import type { Channel } from '../types/tv';
import { getChannelName, useLanguage } from '../i18n/LanguageContext';
import {
  getHlsConfig,
  pickPreferredServerId,
  useDataSaver,
} from '../context/DataSaverContext';
import { ChannelLogo } from './ChannelLogo';

interface VideoPlayerModalProps {
  channel: Channel;
  relatedChannels: Channel[];
  customStreamUrl?: string;
  isFavorite: boolean;
  onToggleFavorite: (channelId: string) => void;
  onSaveStreamUrl?: (channelId: string, url: string) => void;
  onSelectChannel: (channel: Channel) => void;
  onClose: () => void;
}

interface QualityLevel {
  index: number;
  label: string;
}

export function VideoPlayerModal({
  channel,
  relatedChannels,
  customStreamUrl,
  isFavorite,
  onToggleFavorite,
  onSelectChannel,
  onClose,
}: VideoPlayerModalProps) {
  const { lang, isEn, t } = useLanguage();
  const { isLowDataActive, toggleDataSaver } = useDataSaver();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const retryCountRef = useRef(0);
  const retryTimerRef = useRef<number | null>(null);

  const serverOptions = [
    ...(channel.servers?.primary || channel.streamUrl
      ? [{ id: 'primary', label: t('الأساسي', 'Primary'), url: channel.servers?.primary || channel.streamUrl! }]
      : []),
    ...(channel.servers?.hd ? [{ id: 'hd', label: t('عالي الجودة', 'HD'), url: channel.servers.hd }] : []),
    ...(channel.servers?.sd ? [{ id: 'sd', label: t('متوسط', 'SD'), url: channel.servers.sd }] : []),
    ...(channel.servers?.low
      ? [{ id: 'low', label: t('منخفض (بيانات)', 'Low (Data)'), url: channel.servers.low }]
      : []),
    ...(channel.servers?.backup1 || channel.backupStreamUrl
      ? [{ id: 'backup1', label: t('احتياطي 1', 'Backup 1'), url: channel.servers?.backup1 || channel.backupStreamUrl! }]
      : []),
    ...(channel.servers?.backup2
      ? [{ id: 'backup2', label: t('احتياطي 2', 'Backup 2'), url: channel.servers.backup2 }]
      : []),
    ...(customStreamUrl ? [{ id: 'custom', label: t('رابطي الخاص', 'My Link'), url: customStreamUrl }] : []),
  ];

  const [selectedServer, setSelectedServer] = useState<string>(() =>
    pickPreferredServerId(channel, customStreamUrl, isLowDataActive)
  );
  const [status, setStatus] = useState<'idle' | 'loading' | 'playing' | 'error' | 'no-stream'>('idle');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.9);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [qualities, setQualities] = useState<QualityLevel[]>([]);
  const [activeQuality, setActiveQuality] = useState<number>(-1);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [retrying, setRetrying] = useState(false);

  const activeUrl =
    serverOptions.find((s) => s.id === selectedServer)?.url || serverOptions[0]?.url;

  useEffect(() => {
    setSelectedServer(pickPreferredServerId(channel, customStreamUrl, isLowDataActive));
    setQualities([]);
    setActiveQuality(-1);
    retryCountRef.current = 0;
  }, [channel.id, customStreamUrl, channel.streamUrl, channel.servers, isLowDataActive]);

  useEffect(() => {
    const hls = hlsRef.current;
    if (!hls) return;
    if (isLowDataActive) {
      hls.autoLevelCapping = 0;
      hls.currentLevel = 0;
      setActiveQuality(0);
    } else {
      hls.autoLevelCapping = -1;
      hls.currentLevel = -1;
      setActiveQuality(-1);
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

    if (!activeUrl) {
      setStatus('no-stream');
      setRetrying(false);
      return;
    }

    if (!video) return;

    setStatus('loading');
    setRetrying(false);
    setQualities([]);
    retryCountRef.current = 0;

    const isHls = activeUrl.toLowerCase().includes('.m3u8');

    if (isHls && Hls.isSupported()) {
      const hls = new Hls(getHlsConfig(isLowDataActive, false));
      hlsRef.current = hls;

      hls.loadSource(activeUrl);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, (_evt, data) => {
        const levels: QualityLevel[] = data.levels
          .map((lvl, idx) => ({
            index: idx,
            label: lvl.height ? `${lvl.height}p` : t(`مستوى ${idx + 1}`, `Level ${idx + 1}`),
          }))
          .filter((v, i, arr) => arr.findIndex((o) => o.label === v.label) === i);
        setQualities(levels);

        if (isLowDataActive && data.levels.length > 0) {
          hls.autoLevelCapping = 0;
          hls.currentLevel = 0;
          setActiveQuality(0);
        } else {
          setActiveQuality(-1);
        }

        retryCountRef.current = 0;
        setRetrying(false);
        video
          .play()
          .then(() => {
            setStatus('playing');
            setIsPlaying(true);
          })
          .catch(() => {
            setStatus('playing');
            setIsPlaying(false);
          });
      });

      hls.on(Hls.Events.ERROR, (_evt, data) => {
        if (!data.fatal) return;

        if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
          hls.recoverMediaError();
          return;
        }

        if (data.type === Hls.ErrorTypes.NETWORK_ERROR && retryCountRef.current < 3) {
          retryCountRef.current += 1;
          setRetrying(true);
          setStatus('loading');
          retryTimerRef.current = window.setTimeout(() => {
            hls.startLoad();
          }, 1500 * retryCountRef.current);
          return;
        }

        setRetrying(false);
        setStatus('error');
        setIsPlaying(false);
        hls.destroy();
        hlsRef.current = null;
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl') || !isHls) {
      video.src = activeUrl;
      const handleLoaded = () => {
        setRetrying(false);
        video
          .play()
          .then(() => {
            setStatus('playing');
            setIsPlaying(true);
          })
          .catch(() => {
            setStatus('playing');
            setIsPlaying(false);
          });
      };
      const handleError = () => {
        setRetrying(false);
        setStatus('error');
        setIsPlaying(false);
      };
      video.addEventListener('loadedmetadata', handleLoaded);
      video.addEventListener('error', handleError);
      return () => {
        video.removeEventListener('loadedmetadata', handleLoaded);
        video.removeEventListener('error', handleError);
      };
    } else {
      setStatus('error');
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
  }, [activeUrl, reloadNonce]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'Escape') onClose();
      if (e.key === ' ' && videoRef.current) {
        e.preventDefault();
        if (videoRef.current.paused) {
          videoRef.current.play().catch(() => {});
        } else {
          videoRef.current.pause();
        }
      }
      if (e.key === 'm' || e.key === 'M') {
        toggleMute();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  useEffect(() => {
    const handleFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', handleFs);
    return () => document.removeEventListener('fullscreenchange', handleFs);
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleVolumeChange = (val: number) => {
    const video = videoRef.current;
    setVolume(val);
    if (video) {
      video.volume = val;
      video.muted = val === 0;
      setIsMuted(val === 0);
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const handlePiP = async () => {
    const video = videoRef.current;
    if (!video || !document.pictureInPictureEnabled) return;
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else {
        await video.requestPictureInPicture();
      }
    } catch {
      // ignore PiP rejection
    }
  };

  const handleQualityChange = (idx: number) => {
    setActiveQuality(idx);
    if (hlsRef.current) {
      hlsRef.current.autoLevelCapping = idx === -1 ? -1 : idx;
      hlsRef.current.currentLevel = idx;
    }
  };

  const displayName = getChannelName(channel, lang);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-0 md:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={t(`مشاهدة ${displayName}`, `Watching ${displayName}`)}
    >
      <div className="w-full max-w-6xl bg-[#0b1829] md:rounded-2xl border-0 md:border border-slate-700/60 overflow-hidden shadow-2xl flex flex-col max-h-[100dvh] md:max-h-[92vh]">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#093259] text-white shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <ChannelLogo channel={channel} size="sm" />
            <h2 className="font-display font-bold text-base truncate leading-tight">
              {displayName}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={toggleDataSaver}
              className={`h-9 px-2.5 rounded-xl text-[11px] font-display font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                isLowDataActive
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/50'
                  : 'bg-white/10 text-white/85 hover:bg-white/20'
              }`}
              title={t('وضع الإنترنت الضعيف وبيانات الهاتف', 'Weak internet & mobile data mode')}
              aria-label={t('وضع الإنترنت الضعيف وبيانات الهاتف', 'Weak internet & mobile data mode')}
            >
              {isLowDataActive ? (
                <SignalLow className="w-4 h-4" />
              ) : (
                <Wifi className="w-4 h-4" />
              )}
              <span className="hidden sm:inline">
                {isLowDataActive
                  ? t('بيانات منخفضة', 'Data Saver')
                  : t('جودة عادية', 'Standard')}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onToggleFavorite(channel.id)}
              className={`min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-[#e5a93b]/20 text-[#e5a93b]'
                  : 'hover:bg-white/10 text-white/80'
              }`}
              title={isFavorite ? t('إزالة من المفضلة', 'Remove from favorites') : t('إضافة للمفضلة', 'Add to favorites')}
              aria-label={isFavorite ? t('إزالة من المفضلة', 'Remove from favorites') : t('إضافة للمفضلة', 'Add to favorites')}
            >
              <Star className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-w-[40px] min-h-[40px] rounded-xl hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
              aria-label={t('إغلاق المشغل', 'Close player')}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body split: Player + Related Channels */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-y-auto">
          {/* Player column */}
          <div className="flex-1 flex flex-col min-w-0 bg-black">
            <div
              ref={containerRef}
              className="relative aspect-video bg-black w-full overflow-hidden group"
            >
              <video
                ref={videoRef}
                playsInline
                autoPlay
                onClick={togglePlay}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="w-full h-full object-contain cursor-pointer"
              />

              {/* Quiet minimal stage for loading */}
              {status === 'loading' && (
                <div className="absolute inset-0 bg-[#050c14] flex flex-col items-center justify-center gap-4 text-white">
                  <ChannelLogo channel={channel} size="lg" />
                  <div className="flex items-center gap-2 text-sm text-slate-300 font-display">
                    <RefreshCw className="w-4 h-4 animate-spin text-[#e5a93b]" />
                    <span>
                      {retrying
                        ? t('إعادة الاتصال تلقائيًا...', 'Reconnecting...')
                        : displayName}
                    </span>
                  </div>
                </div>
              )}

              {(status === 'no-stream' || status === 'error') && (
                <div className="absolute inset-0 bg-gradient-to-b from-[#071626] to-[#040b13] flex flex-col items-center justify-center gap-3 p-6 text-center text-white">
                  <ChannelLogo channel={channel} size="lg" />
                  <h3 className="font-display font-bold text-lg text-white">
                    {displayName}
                  </h3>
                  {status === 'error' && activeUrl && (
                    <div className="flex flex-wrap items-center justify-center gap-2 mt-1">
                      <button
                        type="button"
                        onClick={() => setReloadNonce((n) => n + 1)}
                        className="px-4 py-2 rounded-xl bg-[#0b58b3] hover:bg-[#0e68d1] text-white text-xs font-display font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        {t('إعادة المحاولة', 'Retry')}
                      </button>
                      {!isLowDataActive && (
                        <button
                          type="button"
                          onClick={toggleDataSaver}
                          className="px-4 py-2 rounded-xl bg-emerald-600/80 hover:bg-emerald-500 text-white text-xs font-display font-bold flex items-center gap-1.5 cursor-pointer"
                        >
                          <SignalLow className="w-3.5 h-3.5" />
                          {t('التبديل لبيانات منخفضة', 'Switch to Low Data')}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Controls bar when stream is active */}
              {status === 'playing' && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-3 pt-10 pb-2.5 flex items-center justify-between gap-2 text-white">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={togglePlay}
                      className="min-w-[40px] min-h-[40px] rounded-lg hover:bg-white/15 flex items-center justify-center cursor-pointer"
                      aria-label={isPlaying ? t('إيقاف مؤقت', 'Pause') : t('تشغيل', 'Play')}
                    >
                      {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    </button>
                    <button
                      type="button"
                      onClick={toggleMute}
                      className="min-w-[40px] min-h-[40px] rounded-lg hover:bg-white/15 flex items-center justify-center cursor-pointer"
                      aria-label={isMuted ? t('إلغاء الكتم', 'Unmute') : t('كتم الصوت', 'Mute')}
                    >
                      {isMuted || volume === 0 ? (
                        <VolumeX className="w-5 h-5" />
                      ) : (
                        <Volume2 className="w-5 h-5" />
                      )}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={isMuted ? 0 : volume}
                      onChange={(e) => handleVolumeChange(Number(e.target.value))}
                      className="w-16 sm:w-24 accent-[#e5a93b] cursor-pointer hidden sm:block"
                      aria-label={t('مستوى الصوت', 'Volume')}
                    />
                    <span className="flex items-center gap-1.5 text-xs font-display font-bold text-red-400 ms-2">
                      <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                      {t('مباشر', 'LIVE')}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {qualities.length > 0 && (
                      <select
                        value={activeQuality}
                        onChange={(e) => handleQualityChange(Number(e.target.value))}
                        className="bg-black/70 border border-white/25 rounded-lg px-2 py-1 text-xs font-medium text-white focus:outline-none cursor-pointer"
                        aria-label={t('جودة الفيديو', 'Video quality')}
                      >
                        <option value={-1}>{t('تلقائي', 'Auto')}</option>
                        {qualities.map((q) => (
                          <option key={q.index} value={q.index}>
                            {q.label}
                          </option>
                        ))}
                      </select>
                    )}
                    <button
                      type="button"
                      onClick={handlePiP}
                      className="min-w-[40px] min-h-[40px] rounded-lg hover:bg-white/15 hidden sm:flex items-center justify-center cursor-pointer"
                      title={t('صورة داخل صورة', 'Picture in Picture')}
                      aria-label={t('صورة داخل صورة', 'Picture in Picture')}
                    >
                      <PictureInPicture2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={toggleFullscreen}
                      className="min-w-[40px] min-h-[40px] rounded-lg hover:bg-white/15 flex items-center justify-center cursor-pointer"
                      aria-label={isFullscreen ? t('إنهاء ملء الشاشة', 'Exit fullscreen') : t('ملء الشاشة', 'Fullscreen')}
                    >
                      {isFullscreen ? (
                        <Minimize2 className="w-4 h-4" />
                      ) : (
                        <Maximize2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Server switcher shown ONLY when server options exist */}
            {serverOptions.length > 0 && (
              <div className="px-4 py-3 bg-[#0e2036] border-t border-slate-700/50 flex items-center gap-2 flex-wrap">
                {serverOptions.map((srv) => (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setSelectedServer(srv.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-display font-bold transition-colors cursor-pointer ${
                      selectedServer === srv.id
                        ? srv.id === 'custom'
                          ? 'bg-[#e5a93b] text-slate-950'
                          : 'bg-[#0b58b3] text-white'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {srv.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Related channels rail */}
          <aside className={`lg:w-72 bg-[#081523] border-t lg:border-t-0 ${isEn ? 'lg:border-l' : 'lg:border-r'} border-slate-700/50 flex flex-col max-h-60 lg:max-h-none`}>
            <div className="px-4 py-3 border-b border-slate-700/50 flex items-center justify-between text-xs font-display font-bold text-slate-300 shrink-0">
              <span>{t('قنوات أخرى', 'More Channels')}</span>
              <span className="tabular-nums text-slate-500">{relatedChannels.length}</span>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-slate-800/70">
              {relatedChannels.slice(0, 40).map((item) => {
                const active = item.id === channel.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectChannel(item)}
                    className={`w-full px-3 py-2.5 flex items-center gap-3 ${isEn ? 'text-left' : 'text-right'} transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0b58b3]/30 text-white'
                        : 'hover:bg-white/5 text-slate-300'
                    }`}
                  >
                    <ChannelLogo channel={item} size="sm" />
                    <p className="font-display font-semibold text-sm truncate leading-snug flex-1 min-w-0">
                      {getChannelName(item, lang)}
                    </p>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
