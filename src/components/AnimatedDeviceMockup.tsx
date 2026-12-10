import { type ReactNode } from 'react';
import { Lock, MousePointer2 } from 'lucide-react';
import { BRAND } from '../design/tokens';
import { evaluateWebFrameTransform } from '../scenes/choreographyFull';

interface BrowserDeviceMockupProps {
  url: string;
  roleBadge: string;
  progress: number;
  isLite?: boolean;
  isStatic?: boolean;
  cursor?: { xPct: number; yPct: number; clicking?: boolean } | null;
  children: ReactNode;
}

export function BrowserDeviceMockup({
  url,
  roleBadge,
  progress,
  isLite = false,
  isStatic = false,
  cursor,
  children,
}: BrowserDeviceMockupProps) {
  const tr = isStatic
    ? { rotateYDeg: 0, rotateXDeg: 0, scale: 1, translateZPx: 0, opacity: 1 }
    : evaluateWebFrameTransform(progress, isLite);

  return (
    <div
      className="w-full"
      style={{
        perspective: isLite || isStatic ? undefined : '1600px',
      }}
    >
      <div
        className="relative overflow-hidden rounded-xl border border-white/12 bg-[#14181E] shadow-2xl transition-opacity duration-150"
        style={{
          transform:
            isLite || isStatic
              ? undefined
              : `translateZ(${tr.translateZPx}px) rotateY(${tr.rotateYDeg}deg) rotateX(${tr.rotateXDeg}deg) scale(${tr.scale})`,
          opacity: tr.opacity,
          transformOrigin: 'center center',
          willChange: isStatic ? undefined : 'transform, opacity',
        }}
      >
        {/* Dark Obsidian Browser Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#0E1217] px-3.5 py-2">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" aria-hidden="true" />
            <div className="ml-2 inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#14181E] px-2.5 py-0.5 text-[11px] font-mono-id text-zinc-400">
              <Lock className="h-3 w-3 text-[#2FBF71]" aria-hidden="true" />
              <span className="max-w-[200px] truncate sm:max-w-[320px]">{url}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-zinc-400">
            <span className="font-medium text-[#F4F1EA]">{roleBadge}</span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <span className="text-zinc-500">{BRAND.demoBadgeText}</span>
          </div>
        </div>

        {/* Live Interactive Interface Body */}
        <div className="relative bg-[#10141A] text-[#F4F1EA]">
          {children}

          {cursor && !isStatic && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-30 transition-all duration-150"
              style={{
                left: `${cursor.xPct}%`,
                top: `${cursor.yPct}%`,
                transform: `translate(-20%, -15%) scale(${cursor.clicking ? 0.88 : 1})`,
              }}
            >
              {cursor.clicking && (
                <span className="absolute -inset-2 rounded-full border-2 border-[#FF5A1F] bg-[#FF5A1F]/20" />
              )}
              <MousePointer2 className="h-5 w-5 fill-[#FF5A1F] text-[#0B0D10] drop-shadow" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface PhoneDeviceMockupProps {
  theme: 'light-m3' | 'dark-rider' | 'light-rugged';
  statusTime?: string;
  rotYDeg?: number;
  rotXDeg?: number;
  isLite?: boolean;
  tapActive?: boolean;
  tapLabel?: string;
  children: ReactNode;
}

export function PhoneDeviceMockup({
  theme,
  statusTime = '10:42',
  rotYDeg = 0,
  rotXDeg = 0,
  isLite = false,
  tapActive = false,
  tapLabel,
  children,
}: PhoneDeviceMockupProps) {
  const isDark = theme === 'dark-rider';
  const isRugged = theme === 'light-rugged';

  return (
    <div style={{ perspective: isLite ? undefined : '1200px' }} className="flex justify-center">
      <div
        className={`relative w-[276px] sm:w-[316px] lg:w-[336px] overflow-hidden border-[5px] shadow-2xl transition-transform duration-150 ${
          isRugged
            ? 'rounded-[24px] border-zinc-700 bg-[#14181E]'
            : isDark
              ? 'rounded-[34px] border-zinc-800 bg-[#0B0D10]'
              : 'rounded-[34px] border-zinc-800 bg-[#F4F1EA]'
        }`}
        style={{
          transform: isLite ? undefined : `rotateY(${rotYDeg}deg) rotateX(${rotXDeg}deg)`,
          willChange: isLite ? undefined : 'transform',
        }}
      >
        <div className="flex items-center justify-between bg-[#0B0D10] px-4 py-1.5 text-[10px] font-mono-id text-zinc-300">
          <span>{statusTime}</span>
          <span className="text-[9px] text-[#FFB020]">Demo data</span>
          <span>5G · 94%</span>
        </div>

        <div
          className={`relative h-[395px] sm:h-[495px] lg:h-[545px] overflow-hidden flex flex-col ${
            isDark ? 'bg-[#0B0D10] text-[#F4F1EA]' : 'bg-[#F4F1EA] text-[#0B0D10]'
          }`}
        >
          {children}

          {tapActive && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-6 bottom-16 z-30 flex items-center gap-1.5 rounded-md border border-[#FF5A1F] bg-[#FF5A1F] px-2.5 py-1 text-[10px] font-semibold text-[#0B0D10] shadow-md"
            >
              <span>{tapLabel ?? 'Tap'}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
