import { useCallback, useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import {
  ListVideo,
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

interface AndroidPipBridge {
  enterPip?: () => boolean;
  isPipSupported?: () => boolean;
  setVideoPlaying?: (playing: boolean) => void;
}

declare global {
  interface Window {
    AndroidPiP?: AndroidPipBridge;
  }
}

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
  const hideControlsTimerRef = useRef<number | null>(null);
  const pipNoticeTimerRef = useRef<number | null>(null);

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
  const [showControls, setShowControls] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [qualities, setQualities] = useState<QualityLevel[]>([]);
  const [activeQuality, setActiveQuality] = useState<number>(-1);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [retrying, setRetrying] = useState(false);
  const [isInPip, setIsInPip] = useState(false);
  const [pipNotice, setPipNotice] = useState<string | null>(null);

  const activeUrl =
    serverOptions.find((s) => s.id === selectedServer)?.url || serverOptions[0]?.url;

  const scheduleHideControls = useCallback(() => {
    if (hideControlsTimerRef.current !== null) {
      window.clearTimeout(hideControlsTimerRef.current);
      hideControlsTimerRef.current = null;
    }
    if (status === 'playing' && isPlaying && !drawerOpen) {
      hideControlsTimerRef.current = window.setTimeout(() => {
        setShowControls(false);
      }, 3500);
    }
  }, [status, isPlaying, drawerOpen]);

  const revealControls = useCallback(() => {
    setShowControls(true);
    scheduleHideControls();
  }, [scheduleHideControls]);

  const showPipMessage = useCallback((msg: string) => {
    if (pipNoticeTimerRef.current !== null) {
      window.clearTimeout(pipNoticeTimerRef.current);
    }
    setPipNotice(msg);
    pipNoticeTimerRef.current = window.setTimeout(() => {
      setPipNotice(null);
    }, 3000);
  }, []);

  // Automatically enter true fullscreen viewport & request native fullscreen if allowed
  useEffect(() => {
    const el = containerRef.current;
    if (el && !document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {
        // Fallback edge-to-edge 100dvh fullscreen stage is already active
      });
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      if (hideControlsTimerRef.current !== null) {
        window.clearTimeout(hideControlsTimerRef.current);
      }
      if (pipNoticeTimerRef.current !== null) {
        window.clearTimeout(pipNoticeTimerRef.current);
      }
      window.AndroidPiP?.setVideoPlaying?.(false);
      if (document.fullscreenElement === el) {
        document.exitFullscreen?.().catch(() => {});
      }
    };
  }, []);

  // Keep Android native PiP bridge informed of active playback state
  useEffect(() => {
    window.AndroidPiP?.setVideoPlaying?.(status === 'playing' && isPlaying);
  }, [status, isPlaying]);

  // Listen to Web & Android Picture-in-Picture state changes
  useEffect(() => {
    const video = videoRef.current;
    const onEnterPip = () => setIsInPip(true);
    const onLeavePip = () => setIsInPip(false);
    const onAndroidPipEvent = (ev: Event) => {
      const detail = (ev as CustomEvent<{ active?: boolean }>).detail;
      setIsInPip(Boolean(detail?.active));
    };

    video?.addEventListener('enterpictureinpicture', onEnterPip);
    video?.addEventListener('leavepictureinpicture', onLeavePip);
    window.addEventListener('android-pip-change', onAndroidPipEvent);
    return () => {
      video?.removeEventListener('enterpictureinpicture', onEnterPip);
      video?.removeEventListener('leavepictureinpicture', onLeavePip);
      window.removeEventListener('android-pip-change', onAndroidPipEvent);
    };
  }, []);

  useEffect(() => {
    scheduleHideControls();
  }, [status, isPlaying, drawerOpen, scheduleHideControls]);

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
      setShowControls(true);
      setRetrying(false);
      return;
    }

    if (!video) return;

    setStatus('loading');
    setShowControls(true);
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
        setShowControls(true);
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
        setShowControls(true);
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
      setShowControls(true);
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
      if (e.key === 'Escape') {
        if (drawerOpen) {
          setDrawerOpen(false);
        } else {
          onClose();
        }
      }
      if (e.key === ' ' && videoRef.current) {
        e.preventDefault();
        if (videoRef.current.paused) {
          videoRef.current.play().catch(() => {});
        } else {
          videoRef.current.pause();
        }
        revealControls();
      }
      if (e.key === 'm' || e.key === 'M') {
        toggleMute();
      }
      if (e.key === 'p' || e.key === 'P') {
        void handlePiP();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, drawerOpen, revealControls]);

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
    revealControls();
  };

  const handleStageTap = () => {
    if (drawerOpen) {
      setDrawerOpen(false);
      return;
    }
    if (status !== 'playing') return;
    if (showControls) {
      setShowControls(false);
    } else {
      revealControls();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
    revealControls();
  };

  const handleVolumeChange = (val: number) => {
    const video = videoRef.current;
    setVolume(val);
    if (video) {
      video.volume = val;
      video.muted = val === 0;
      setIsMuted(val === 0);
    }
    revealControls();
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
    revealControls();
  };

  const handlePiP = async () => {
    // 1) Native Android OS Picture-in-Picture over other apps (inside APK)
    if (window.AndroidPiP?.enterPip) {
      const ok = window.AndroidPiP.enterPip();
      if (ok) {
        setShowControls(false);
        setDrawerOpen(false);
        return;
      }
    }

    // 2) Browser Picture-in-Picture API (floats over other tabs/apps)
    const video = videoRef.current;
    if (!video) return;
    if (document.pictureInPictureElement) {
      try {
        await document.exitPictureInPicture();
        return;
      } catch {
        // ignore exit error
      }
    }

    if (document.pictureInPictureEnabled && typeof video.requestPictureInPicture === 'function') {
      try {
        await video.requestPictureInPicture();
        return;
      } catch {
        showPipMessage(
          t(
            'شغّل البث أولًا ثم اضغط على الشاشة العائمة',
            'Start playback first, then tap Floating PiP'
          )
        );
        return;
      }
    }

    // 3) Safari / iOS inline webkit PiP fallback
    const webkitVideo = video as HTMLVideoElement & {
      webkitSupportsPresentationMode?: (mode: string) => boolean;
      webkitSetPresentationMode?: (mode: string) => void;
    };
    if (
      webkitVideo.webkitSupportsPresentationMode?.('picture-in-picture') &&
      webkitVideo.webkitSetPresentationMode
    ) {
      try {
        webkitVideo.webkitSetPresentationMode('picture-in-picture');
        return;
      } catch {
        // fall through to message
      }
    }

    showPipMessage(
      t(
        'هذا المتصفح لا يدعم الشاشة العائمة فوق التطبيقات',
        'This browser does not support Picture-in-Picture overlay'
      )
    );
  };

  const handleQualityChange = (idx: number) => {
    setActiveQuality(idx);
    if (hlsRef.current) {
      hlsRef.current.autoLevelCapping = idx === -1 ? -1 : idx;
      hlsRef.current.currentLevel = idx;
    }
    revealControls();
  };

  const handleClose = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
    onClose();
  };

  const displayName = getChannelName(channel, lang);
  const controlsVisible = !isInPip && (showControls || status !== 'playing' || drawerOpen);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 w-screen h-[100dvh] bg-black overflow-hidden select-none"
      role="dialog"
      aria-modal="true"
      aria-label={t(`مشاهدة ${displayName}`, `Watching ${displayName}`)}
      onMouseMove={() => {
        if (status === 'playing' && !isInPip) revealControls();
      }}
    >
      {/* Fullscreen video stage */}
      <video
        ref={videoRef}
        playsInline
        autoPlay
        onClick={handleStageTap}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="w-full h-full object-contain bg-black cursor-pointer"
      />

      {/* Loading overlay */}
      {status === 'loading' && (
        <div className="absolute inset-0 bg-[#050c14]/95 flex flex-col items-center justify-center gap-4 text-white pointer-events-none">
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

      {/* No stream / error overlay */}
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

      {/* Non-intrusive PiP notice */}
      {pipNotice && !isInPip && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-30 px-4 py-2 rounded-xl bg-black/85 border border-white/20 text-white text-xs font-display font-bold shadow-lg whitespace-nowrap">
          {pipNotice}
        </div>
      )}

      {/* Floating top overlay bar */}
      <div
        className={`absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-2 px-3 sm:px-5 pt-safe py-3 bg-gradient-to-b from-black/85 via-black/50 to-transparent text-white transition-opacity duration-200 ${
          controlsVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <ChannelLogo channel={channel} size="sm" />
          <div className="min-w-0">
            <h2 className="font-display font-bold text-sm sm:text-base truncate leading-tight">
              {displayName}
            </h2>
            {status === 'playing' && (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-display font-bold text-red-400">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                {t('مباشر', 'LIVE')}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Floating Picture-in-Picture over other apps */}
          <button
            type="button"
            onClick={() => void handlePiP()}
            className="h-9 px-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-[11px] font-display font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            title={t('تشغيل كشاشة فوق التطبيقات الأخرى', 'Float over other apps (PiP)')}
            aria-label={t('شاشة فوق التطبيقات الأخرى', 'Float over other apps')}
          >
            <PictureInPicture2 className="w-4 h-4 text-[#e5a93b]" />
            <span className="hidden sm:inline">
              {t('شاشة عائمة', 'Floating PiP')}
            </span>
          </button>

          {/* Data Saver quick toggle */}
          <button
            type="button"
            onClick={() => {
              toggleDataSaver();
              revealControls();
            }}
            className={`h-9 px-2.5 rounded-xl text-[11px] font-display font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              isLowDataActive
                ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-400/50'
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
            <span className="hidden md:inline">
              {isLowDataActive
                ? t('بيانات منخفضة', 'Data Saver')
                : t('جودة عادية', 'Standard')}
            </span>
          </button>

          {/* Related channels drawer toggle */}
          {relatedChannels.length > 0 && (
            <button
              type="button"
              onClick={() => setDrawerOpen((o) => !o)}
              className={`min-w-[38px] h-9 px-2.5 rounded-xl flex items-center justify-center gap-1 text-[11px] font-display font-bold transition-colors cursor-pointer ${
                drawerOpen ? 'bg-[#0b58b3] text-white' : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
              title={t('قنوات أخرى', 'More channels')}
              aria-label={t('قنوات أخرى', 'More channels')}
            >
              <ListVideo className="w-4 h-4" />
              <span className="hidden md:inline">{t('القنوات', 'Channels')}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onToggleFavorite(channel.id)}
            className={`min-w-[38px] h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
              isFavorite
                ? 'bg-[#e5a93b]/25 text-[#e5a93b]'
                : 'bg-white/10 hover:bg-white/20 text-white/85'
            }`}
            title={isFavorite ? t('إزالة من المفضلة', 'Remove from favorites') : t('إضافة للمفضلة', 'Add to favorites')}
            aria-label={isFavorite ? t('إزالة من المفضلة', 'Remove from favorites') : t('إضافة للمفضلة', 'Add to favorites')}
          >
            <Star className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>

          <button
            type="button"
            onClick={handleClose}
            className="min-w-[38px] h-9 rounded-xl bg-white/10 hover:bg-rose-600/80 flex items-center justify-center transition-colors cursor-pointer"
            aria-label={t('إغلاق المشغل', 'Close player')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Floating bottom overlay bar (Controls + Servers) */}
      <div
        className={`absolute inset-x-0 bottom-0 z-20 px-3 sm:px-5 pb-safe pb-3 pt-12 bg-gradient-to-t from-black/90 via-black/55 to-transparent text-white space-y-2.5 transition-opacity duration-200 ${
          controlsVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {serverOptions.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {serverOptions.map((srv) => (
              <button
                key={srv.id}
                type="button"
                onClick={() => {
                  setSelectedServer(srv.id);
                  revealControls();
                }}
                className={`px-3 py-1 rounded-lg text-[11px] font-display font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedServer === srv.id
                    ? srv.id === 'custom'
                      ? 'bg-[#e5a93b] text-slate-950'
                      : 'bg-[#0b58b3] text-white'
                    : 'bg-white/15 text-slate-200 hover:bg-white/25'
                }`}
              >
                {srv.label}
              </button>
            ))}
          </div>
        )}

        {status === 'playing' && (
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={togglePlay}
                className="min-w-[40px] min-h-[40px] rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                aria-label={isPlaying ? t('إيقاف مؤقت', 'Pause') : t('تشغيل', 'Play')}
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                className="min-w-[40px] min-h-[40px] rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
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
            </div>

            <div className="flex items-center gap-1.5">
              {qualities.length > 0 && (
                <select
                  value={activeQuality}
                  onChange={(e) => handleQualityChange(Number(e.target.value))}
                  className="bg-black/75 border border-white/25 rounded-xl px-2 py-1.5 text-xs font-medium text-white focus:outline-none cursor-pointer"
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
                onClick={() => void handlePiP()}
                className="min-w-[40px] min-h-[40px] rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                title={t('تشغيل كشاشة فوق التطبيقات الأخرى', 'Float over other apps (PiP)')}
                aria-label={t('شاشة فوق التطبيقات الأخرى', 'Float over other apps')}
              >
                <PictureInPicture2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                className="min-w-[40px] min-h-[40px] rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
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

      {/* Slide-over related channels drawer (keeps video 100% fullscreen when closed) */}
      {drawerOpen && !isInPip && (
        <aside
          className={`absolute inset-y-0 ${isEn ? 'right-0 border-l' : 'left-0 border-r'} z-30 w-72 max-w-[82vw] bg-[#081523]/95 backdrop-blur-md border-slate-700/70 flex flex-col pt-16 pb-safe shadow-2xl`}
        >
          <div className="px-4 py-3 border-b border-slate-700/60 flex items-center justify-between text-xs font-display font-bold text-slate-200 shrink-0">
            <span>{t('قنوات أخرى', 'More Channels')}</span>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center cursor-pointer"
              aria-label={t('إغلاق القائمة', 'Close list')}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-slate-800/70">
            {relatedChannels.slice(0, 40).map((item) => {
              const active = item.id === channel.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectChannel(item);
                    setDrawerOpen(false);
                  }}
                  className={`w-full px-3 py-2.5 flex items-center gap-3 ${isEn ? 'text-left' : 'text-right'} transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0b58b3]/40 text-white'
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
      )}
    </div>
  );
}
