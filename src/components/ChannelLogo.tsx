import { useState } from 'react';
import type { Channel } from '../types/tv';

interface ChannelLogoProps {
  channel: Channel;
  size?: 'sm' | 'md' | 'lg';
}

export function ChannelLogo({ channel, size = 'md' }: ChannelLogoProps) {
  const [imgError, setImgError] = useState(false);

  const dims =
    size === 'sm'
      ? 'w-14 h-10 text-xs'
      : size === 'lg'
        ? 'w-24 h-16 text-lg'
        : 'w-[78px] h-[58px] sm:w-[92px] sm:h-[68px] text-sm';

  if (channel.logoUrl && !imgError) {
    return (
      <div className={`${dims} rounded-xl bg-white/95 p-1 flex items-center justify-center overflow-hidden shrink-0`}>
        <img
          src={channel.logoUrl}
          alt={channel.nameAr}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  // Authentic styled typographic emblems matching the user's screenshots
  if (channel.emblem === 'bein') {
    return (
      <div
        className={`${dims} rounded-xl overflow-hidden flex flex-col shrink-0 shadow-sm ring-1 ring-black/10`}
        style={{ backgroundColor: channel.color }}
      >
        <div className="flex-1 bg-white flex items-center justify-center px-1.5">
          <span className="font-display font-extrabold tracking-tight text-[#5c2d91] leading-none text-[0.95em]">
            beIN
          </span>
        </div>
        <div className="h-[46%] flex items-center justify-center px-1 text-white font-display font-bold leading-none text-[0.7em] tracking-wide">
          {channel.badgeText || 'SPORTS'}
        </div>
      </div>
    );
  }

  if (channel.emblem === 'alkass') {
    return (
      <div
        className={`${dims} rounded-xl flex items-center justify-between px-2 shrink-0 shadow-sm`}
        style={{ backgroundColor: '#7a1226' }}
      >
        <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" aria-hidden="true">
          <path d="M4 5 H24 V24 H17 V12 H4 Z" fill="#ffffff" />
        </svg>
        <span className="font-display font-extrabold text-white text-base tabular-nums leading-none">
          {channel.badgeText}
        </span>
      </div>
    );
  }

  if (channel.emblem === 'mbc') {
    return (
      <div
        className={`${dims} rounded-xl flex flex-col items-center justify-center px-1 shrink-0 shadow-sm`}
        style={{ backgroundColor: channel.color, color: channel.textColor || '#ffffff' }}
      >
        <span className="font-display font-extrabold leading-none tracking-tight text-[1.15em]">
          {channel.badgeText}
        </span>
        <span className="text-[0.65em] font-display font-bold opacity-90 tracking-widest mt-0.5 leading-none">
          mbc
        </span>
      </div>
    );
  }

  if (channel.emblem === 'algeria') {
    return (
      <div className={`${dims} rounded-xl bg-[#0e1b14] ring-1 ring-[#e5a93b]/50 flex flex-col items-center justify-center shrink-0`}>
        <div className="w-9 h-9 rounded-full border-2 border-[#d32f2f] border-t-[#1b5e20] border-r-[#1b5e20] flex items-center justify-center">
          <span className="font-display font-extrabold text-white text-xs leading-none tabular-nums">
            {channel.badgeText}
          </span>
        </div>
      </div>
    );
  }

  if (channel.emblem === 'ontime') {
    return (
      <div className={`${dims} rounded-xl bg-[#0f172a] flex flex-col items-center justify-center px-1 shrink-0 shadow-sm`}>
        <div className="flex items-center gap-0.5">
          <span className="font-display font-extrabold text-[#ef4444] text-[0.95em] leading-none">
            ON
          </span>
          <span className="font-display font-bold text-white text-[0.75em] leading-none">
            TIME
          </span>
        </div>
        <span className="text-[0.6em] font-display text-slate-300 tracking-wider mt-0.5 leading-none">
          {channel.badgeText}
        </span>
      </div>
    );
  }

  if (channel.emblem === 'rotana') {
    return (
      <div
        className={`${dims} rounded-xl flex flex-col items-center justify-center px-1 shrink-0 shadow-sm`}
        style={{ background: `linear-gradient(135deg, ${channel.color} 0%, #0f172a 140%)` }}
      >
        <div className="w-5 h-5 rounded-full bg-white/25 mb-0.5 ring-1 ring-white/50" />
        <span className="font-display font-bold text-white text-[0.68em] leading-none truncate max-w-full">
          {channel.badgeText}
        </span>
      </div>
    );
  }

  if (channel.emblem === 'nile') {
    return (
      <div className={`${dims} rounded-xl bg-white/95 flex flex-col items-center justify-center px-1 shrink-0 shadow-sm`}>
        <span className="font-display font-extrabold text-xs leading-none" style={{ color: channel.color }}>
          NILE
        </span>
        <span className="font-display font-bold text-[0.65em] text-slate-700 mt-0.5 leading-none">
          {channel.badgeText}
        </span>
      </div>
    );
  }

  if (channel.emblem === 'dubai') {
    return (
      <div className={`${dims} rounded-xl bg-white/95 flex flex-col items-center justify-center px-1 shrink-0 shadow-sm`}>
        <span className="font-display font-extrabold text-[0.8em] leading-none" style={{ color: channel.color }}>
          دبي
        </span>
        <span className="font-display font-bold text-[0.72em] text-slate-900 mt-0.5 leading-none tabular-nums">
          {channel.badgeText}
        </span>
      </div>
    );
  }

  if (channel.emblem === 'kuwait') {
    return (
      <div
        className={`${dims} rounded-xl flex flex-col items-center justify-center px-1 shrink-0 shadow-sm`}
        style={{ backgroundColor: channel.color }}
      >
        <div className="w-5 h-5 rounded-full border-2 border-dashed border-white/80 mb-0.5" />
        <span className="font-display font-bold text-white text-[0.65em] leading-none">
          {channel.badgeText}
        </span>
      </div>
    );
  }

  if (channel.emblem === 'qatar') {
    return (
      <div
        className={`${dims} rounded-xl flex flex-col items-center justify-center px-1 shrink-0 shadow-sm`}
        style={{ backgroundColor: channel.color }}
      >
        <span className="font-display font-extrabold text-white text-[0.95em] leading-none">
          {channel.badgeText}
        </span>
        <span className="text-[0.55em] text-white/75 tracking-widest mt-0.5 leading-none">QATAR</span>
      </div>
    );
  }

  if (channel.emblem === 'oman') {
    return (
      <div
        className={`${dims} rounded-xl flex flex-col items-center justify-center px-1 shrink-0 shadow-sm`}
        style={{ background: `linear-gradient(135deg, ${channel.color} 0%, #1e293b 130%)` }}
      >
        <span className="font-display font-extrabold text-white text-[0.9em] leading-none">
          {channel.badgeText}
        </span>
        <span className="text-[0.55em] text-white/80 mt-0.5 leading-none">OMAN TV</span>
      </div>
    );
  }

  // Standard clean brand badge
  return (
    <div
      className={`${dims} rounded-xl flex flex-col items-center justify-center px-1.5 text-center shrink-0 shadow-sm ring-1 ring-white/10`}
      style={{
        background: channel.secondaryColor
          ? `linear-gradient(145deg, ${channel.color} 0%, ${channel.secondaryColor} 100%)`
          : channel.color,
        color: channel.textColor || '#ffffff',
      }}
    >
      <span className="font-display font-extrabold leading-tight line-clamp-1 max-w-full text-[0.85em]">
        {channel.badgeText || channel.name.slice(0, 6)}
      </span>
      {channel.subLabel && (
        <span className="text-[0.58em] font-semibold opacity-90 tracking-wide mt-0.5 leading-none truncate max-w-full">
          {channel.subLabel}
        </span>
      )}
    </div>
  );
}
