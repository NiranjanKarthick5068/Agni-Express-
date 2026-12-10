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

/**
 * AnimatedDeviceMockup — Browser variant for S03–S09.
 * Enters with CSS perspective tilt (-18 deg Y, 8 deg X, 0.84 scale) and settles flat by p = 0.12.
 * Always displays the persistent "Presentation demo data" badge inside the chrome.
 */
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
        className="relative overflow-hidden rounded-[14px] border border-white/15 bg-[#14181E] shadow-2xl transition-opacity duration-150"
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
        {/* Browser Chrome Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#0E1218] px-3.5 py-2">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E5484D]/75" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFB020]/75" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2FBF71]/75" aria-hidden="true" />
            <div className="ml-2 inline-flex items-center gap-1.5 rounded-[6px] border border-white/10 bg-[#0B0D10] px-2.5 py-0.5 text-[11px] font-mono-id text-[#B8B4AA]">
              <Lock className="h-3 w-3 text-[#2FBF71]" aria-hidden="true" />
              <span className="max-w-[200px] truncate sm:max-w-[320px]">{url}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-[6px] border border-white/10 bg-[#14181E] px-2 py-0.5 text-[10px] font-mono-id text-[#F4F1EA]">
              {roleBadge}
            </span>
            <span className="rounded-[6px] border border-[#FFB020]/40 bg-[#FFB020]/10 px-2 py-0.5 text-[10px] font-mono-id text-[#FFB020]">
              {BRAND.demoBadgeText}
            </span>
          </div>
        </div>

        {/* Live Interactive Interface Body */}
        <div className="relative bg-[#0B0D10] text-[#F4F1EA]">
          {children}

          {/* Simulated presenter cursor driven purely from scroll progress */}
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
                <span className="absolute -inset-2 rounded-full border-2 border-[#FF5A1F] bg-[#FF5A1F]/25" />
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

/**
 * AnimatedDeviceMockup — CSS 3D Phone shell for S10–S13.
 * Renders crisp 1:1 live React Flutter-style mobile UI with zero WebGL text blur.
 */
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
        className={`relative w-[276px] sm:w-[316px] lg:w-[336px] overflow-hidden border-4 shadow-2xl transition-transform duration-150 ${
          isRugged
            ? 'rounded-[24px] border-[#394352] bg-[#F4F1EA]'
            : isDark
              ? 'rounded-[36px] border-[#2C3340] bg-[#0B0D10]'
              : 'rounded-[36px] border-[#262D38] bg-[#F4F1EA]'
        }`}
        style={{
          transform: isLite ? undefined : `rotateY(${rotYDeg}deg) rotateX(${rotXDeg}deg)`,
          willChange: isLite ? undefined : 'transform',
        }}
      >
        {/* Material 3 / Rugged Mobile Status Bar */}
        <div
          className={`flex items-center justify-between px-4 py-1.5 text-[10px] font-mono-id ${
            isDark ? 'bg-[#0B0D10] text-[#F4F1EA]' : 'bg-[#0B0D10] text-[#F4F1EA]'
          }`}
        >
          <span>{statusTime}</span>
          <span className="rounded-full bg-[#FFB020]/20 px-1.5 py-0.5 text-[9px] text-[#FFB020]">
            Demo data
          </span>
          <span>5G · 94%</span>
        </div>

        {/* Screen viewport (responsive height so mobile 390x844 fits above dock with zero clipping) */}
        <div
          className={`relative h-[395px] sm:h-[495px] lg:h-[545px] overflow-hidden flex flex-col ${
            isDark ? 'bg-[#0B0D10] text-[#F4F1EA]' : 'bg-[#F4F1EA] text-[#0B0D10]'
          }`}
        >
          {children}

          {/* Ripple tap indicator before every mobile interaction */}
          {tapActive && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-6 bottom-16 z-30 flex items-center gap-1.5 rounded-full border border-[#FF5A1F] bg-[#FF5A1F]/90 px-2.5 py-1 text-[10px] font-semibold text-[#0B0D10] shadow-lg"
            >
              <span className="h-2 w-2 rounded-full bg-[#0B0D10]" />
              <span>{tapLabel ?? 'Tap'}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
