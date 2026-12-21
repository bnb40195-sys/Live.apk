import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { HlsConfig } from 'hls.js';
import type { Channel } from '../types/tv';

export type DataSaverMode = 'auto' | 'on' | 'off';

interface NetworkConnectionLike {
  effectiveType?: string;
  type?: string;
  saveData?: boolean;
  downlink?: number;
  addEventListener?: (type: 'change', listener: () => void) => void;
  removeEventListener?: (type: 'change', listener: () => void) => void;
}

interface NavigatorWithConnection extends Navigator {
  connection?: NetworkConnectionLike;
  mozConnection?: NetworkConnectionLike;
  webkitConnection?: NetworkConnectionLike;
}

export interface NetworkStatusInfo {
  effectiveType: string | null;
  type: string | null;
  saveData: boolean;
  downlink: number | null;
  isSlowConnection: boolean;
  isCellular: boolean;
}

const STORAGE_KEY = 'mubashir_data_saver_mode';

function getNetworkConnection(): NetworkConnectionLike | undefined {
  if (typeof navigator === 'undefined') return undefined;
  const nav = navigator as NavigatorWithConnection;
  return nav.connection || nav.mozConnection || nav.webkitConnection;
}

function readNetworkInfo(): NetworkStatusInfo {
  const conn = getNetworkConnection();
  const effectiveType = conn?.effectiveType ?? null;
  const type = conn?.type ?? null;
  const saveData = Boolean(conn?.saveData);
  const downlink = typeof conn?.downlink === 'number' ? conn.downlink : null;
  const isCellular = type === 'cellular';
  const isSlowConnection =
    saveData ||
    effectiveType === 'slow-2g' ||
    effectiveType === '2g' ||
    effectiveType === '3g' ||
    (downlink !== null && downlink > 0 && downlink < 1.8);

  return {
    effectiveType,
    type,
    saveData,
    downlink,
    isSlowConnection,
    isCellular,
  };
}

function readInitialMode(): DataSaverMode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'on' || saved === 'off' || saved === 'auto') return saved;
  } catch {
    // ignore storage errors
  }
  return 'auto';
}

interface DataSaverContextValue {
  mode: DataSaverMode;
  setMode: (next: DataSaverMode) => void;
  toggleDataSaver: () => void;
  isLowDataActive: boolean;
  isOffline: boolean;
  networkInfo: NetworkStatusInfo;
}

const DataSaverContext = createContext<DataSaverContextValue | null>(null);

export function DataSaverProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<DataSaverMode>(readInitialMode);
  const [networkInfo, setNetworkInfo] = useState<NetworkStatusInfo>(readNetworkInfo);
  const [isOffline, setIsOffline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // ignore storage errors
    }
  }, [mode]);

  useEffect(() => {
    const conn = getNetworkConnection();
    const handleNetworkChange = () => setNetworkInfo(readNetworkInfo());
    const handleOnline = () => {
      setIsOffline(false);
      setNetworkInfo(readNetworkInfo());
    };
    const handleOffline = () => setIsOffline(true);

    conn?.addEventListener?.('change', handleNetworkChange);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      conn?.removeEventListener?.('change', handleNetworkChange);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const isLowDataActive = useMemo(() => {
    if (mode === 'on') return true;
    if (mode === 'off') return false;
    return networkInfo.isSlowConnection || networkInfo.isCellular;
  }, [mode, networkInfo]);

  const setMode = useCallback((next: DataSaverMode) => {
    setModeState(next);
  }, []);

  const toggleDataSaver = useCallback(() => {
    setModeState((prev) => {
      if (prev === 'on') return 'off';
      if (prev === 'off') return 'on';
      return networkInfo.isSlowConnection || networkInfo.isCellular ? 'off' : 'on';
    });
  }, [networkInfo]);

  const value = useMemo<DataSaverContextValue>(
    () => ({
      mode,
      setMode,
      toggleDataSaver,
      isLowDataActive,
      isOffline,
      networkInfo,
    }),
    [mode, setMode, toggleDataSaver, isLowDataActive, isOffline, networkInfo]
  );

  return <DataSaverContext.Provider value={value}>{children}</DataSaverContext.Provider>;
}

export function useDataSaver(): DataSaverContextValue {
  const ctx = useContext(DataSaverContext);
  if (!ctx) {
    throw new Error('useDataSaver must be used inside DataSaverProvider');
  }
  return ctx;
}

/**
 * Returns tuned hls.js configuration for weak internet / mobile data vs normal broadband.
 */
export function getHlsConfig(isLowData: boolean, isMultiPlayer = false): Partial<HlsConfig> {
  if (isLowData) {
    return {
      enableWorker: true,
      lowLatencyMode: false,
      startLevel: 0,
      capLevelToPlayerSize: true,
      abrEwmaDefaultEstimate: 220_000,
      abrMaxWithRealBitrate: true,
      maxBufferLength: isMultiPlayer ? 8 : 12,
      maxMaxBufferLength: isMultiPlayer ? 16 : 24,
      backBufferLength: 8,
      maxBufferHole: 1.0,
      fragLoadingMaxRetry: 8,
      fragLoadingRetryDelay: 1200,
      fragLoadingMaxRetryTimeout: 15_000,
      fragLoadingTimeOut: 25_000,
      manifestLoadingMaxRetry: 6,
      manifestLoadingRetryDelay: 1200,
      manifestLoadingTimeOut: 20_000,
      levelLoadingMaxRetry: 6,
      levelLoadingRetryDelay: 1200,
      levelLoadingTimeOut: 20_000,
    };
  }

  return {
    enableWorker: true,
    lowLatencyMode: true,
    capLevelToPlayerSize: true,
    maxBufferLength: isMultiPlayer ? 16 : 30,
    backBufferLength: isMultiPlayer ? 20 : 60,
    fragLoadingMaxRetry: 4,
    manifestLoadingMaxRetry: 3,
  };
}

export function pickPreferredServerId(
  channel: Channel,
  customStreamUrl: string | undefined,
  isLowData: boolean
): string {
  if (customStreamUrl) return 'custom';
  if (isLowData) {
    if (channel.servers?.low) return 'low';
    if (channel.servers?.sd) return 'sd';
    if (channel.servers?.primary || channel.streamUrl) return 'primary';
    if (channel.servers?.backup1 || channel.backupStreamUrl) return 'backup1';
    if (channel.servers?.backup2) return 'backup2';
    if (channel.servers?.hd) return 'hd';
    return 'primary';
  }
  if (channel.servers?.primary || channel.streamUrl) return 'primary';
  if (channel.servers?.hd) return 'hd';
  if (channel.servers?.sd) return 'sd';
  if (channel.servers?.low) return 'low';
  if (channel.servers?.backup1 || channel.backupStreamUrl) return 'backup1';
  if (channel.servers?.backup2) return 'backup2';
  return 'primary';
}

export function pickPreferredStreamUrl(
  channel: Channel,
  customStreamMap: Record<string, string>,
  isLowData: boolean
): string | undefined {
  const custom = customStreamMap[channel.id];
  if (custom) return custom;
  if (isLowData) {
    return (
      channel.servers?.low ||
      channel.servers?.sd ||
      channel.servers?.primary ||
      channel.streamUrl ||
      channel.servers?.backup1 ||
      channel.backupStreamUrl ||
      channel.servers?.backup2 ||
      channel.servers?.hd
    );
  }
  return (
    channel.servers?.primary ||
    channel.streamUrl ||
    channel.servers?.hd ||
    channel.servers?.sd ||
    channel.servers?.low ||
    channel.servers?.backup1 ||
    channel.backupStreamUrl ||
    channel.servers?.backup2
  );
}
