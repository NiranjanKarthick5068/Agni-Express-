import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Package, ScanBarcode, Route } from 'lucide-react';
import { EASING } from '../../design/tokens';
import { HERO_SHIPMENT } from '../../data/demo';
import { getS01BeatIndex, S01_BEATS } from '../choreography';
import { S01_CONFIG } from './config';
import { ScrollStorySection } from '../../components/ScrollStorySection';
import { AgniLogo } from '../../components/BrandLogos';
import { useSceneStore } from '../../store/sceneStore';

interface S01OpeningParcelProps {
  onJumpToBeat: (sceneId: string, progress: number) => void;
}

function S01StaticPoster({ onJumpToS02 }: { onJumpToS02: () => void }) {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
      <div className="space-y-5 lg:col-span-6">
        <AgniLogo size="lg" showWordmark subtitle="Tiruchengode HQ · Logistics Network" />

        <h1 className="headline-hero font-bold text-[#F4F1EA]">
          Every delivery starts with a promise.
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-zinc-400">
          Follow parcel <span className="font-mono-id font-medium text-[#F4F1EA]">{HERO_SHIPMENT.id}</span>{' '}
          from {HERO_SHIPMENT.senderName} ({HERO_SHIPMENT.originHub}) to{' '}
          {HERO_SHIPMENT.receiverName} ({HERO_SHIPMENT.destinationHub}) — {HERO_SHIPMENT.weightKg} kg,
          medium box, COD ₹{HERO_SHIPMENT.codAmountInr.toLocaleString('en-IN')}. Expected date:{' '}
          <span className="font-mono-id font-medium text-[#FFB020]">{HERO_SHIPMENT.expectedDate}</span>.
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            onClick={onJumpToS02}
            className="inline-flex items-center gap-2 rounded-md bg-[#FF5A1F] px-5 py-2.5 text-sm font-semibold text-[#0B0D10] transition-colors hover:bg-[#ff6e3a] whitespace-nowrap shrink-0"
          >
            Explore connected system
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Accessible Dark SVG Parcel & Route Poster (Static / No-WebGL fallback) */}
      <div className="lg:col-span-6">
        <div className="rounded-xl border border-white/10 bg-[#14181E] p-5">
          <svg
            viewBox="0 0 640 420"
            role="img"
            aria-label="Illustration of Agni Express parcel AGX-DEMO-240117 travelling from Chennai Origin Hub to Coimbatore Destination Hub"
            className="h-auto w-full"
          >
            <rect width="640" height="420" rx="10" fill="#0B0D10" />
            <g stroke="rgba(244,241,234,0.06)" strokeWidth="1">
              <line x1="0" y1="105" x2="640" y2="105" />
              <line x1="0" y1="210" x2="640" y2="210" />
              <line x1="0" y1="315" x2="640" y2="315" />
              <line x1="160" y1="0" x2="160" y2="420" />
              <line x1="320" y1="0" x2="320" y2="420" />
              <line x1="480" y1="0" x2="480" y2="420" />
            </g>
            <path
              d="M 92 332 Q 320 264 548 310"
              fill="none"
              stroke="#FF5A1F"
              strokeWidth="3.5"
              strokeDasharray="8 6"
            />
            <circle cx="92" cy="332" r="7" fill="#FF5A1F" />
            <circle cx="548" cy="310" r="7" fill="#2FBF71" />
            <text x="64" y="366" fill="#F4F1EA" fontSize="12" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
              CHENNAI HUB
            </text>
            <text x="458" y="346" fill="#F4F1EA" fontSize="12" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
              COIMBATORE HUB
            </text>

            <g transform="translate(220, 74)">
              <polygon points="100,12 200,56 100,102 0,56" fill="#C99966" stroke="#14181E" strokeWidth="1.5" />
              <polygon points="0,56 100,102 100,214 0,168" fill="#B08150" stroke="#14181E" strokeWidth="1.5" />
              <polygon points="100,102 200,56 200,168 100,214" fill="#9A6D40" stroke="#14181E" strokeWidth="1.5" />
              <polygon points="86,18 114,30 114,96 86,84" fill="#14181E" />
              <polygon points="90,20 96,23 96,88 90,85" fill="#FF5A1F" />
              <polygon points="116,110 184,78 184,142 116,174" fill="#F4F1EA" stroke="#27272A" strokeWidth="1" />
              <line x1="126" y1="146" x2="174" y2="124" stroke="#FF5A1F" strokeWidth="3" />
            </g>
            <text x="320" y="40" textAnchor="middle" fill="#A1A6B2" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              AGX-DEMO-240117 · 1.8 KG · COD ₹1,249
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}

export function S01OpeningParcel({ onJumpToBeat }: S01OpeningParcelProps) {
  const [beatIndex, setBeatIndex] = useState(0);
  const beatIndexRef = useRef(0);
  const setActiveBeat = useSceneStore((s) => s.setActiveBeat);
  const isMobileViewport = useSceneStore((s) => s.isMobileViewport);

  const handleProgress = useCallback(
    (p: number) => {
      const nextBeat = getS01BeatIndex(p);
      if (beatIndexRef.current !== nextBeat) {
        beatIndexRef.current = nextBeat;
        setBeatIndex(nextBeat);
        setActiveBeat(nextBeat, S01_BEATS[nextBeat].label);
      }
    },
    [setActiveBeat],
  );

  const activeBeat = S01_BEATS[beatIndex] ?? S01_BEATS[0];

  return (
    <ScrollStorySection
      sceneId={S01_CONFIG.id}
      chapter={S01_CONFIG.chapter}
      lengthVh={S01_CONFIG.lengthVh}
      ariaLabel="Scene S01: Opening parcel story"
      onProgress={handleProgress}
      staticContent={<S01StaticPoster onJumpToS02={() => onJumpToBeat('s02', 0)} />}
    >
      <p className="sr-only">
        Interactive 3D courier parcel AGX-DEMO-240117 rotating to reveal its shipping label, barcode
        scan line, Agni Express brand mark, Chennai to Coimbatore floor map route, and opening top
        flaps that launch six connected workspace panels.
      </p>

      {/* Non-occluding layout over dark obsidian 3D studio */}
      <div className="flex h-full w-full flex-col justify-between px-5 pt-[124px] pb-36 md:px-12 md:pt-24 md:pb-24">
        <div
          className={`max-w-lg ${isMobileViewport ? 'text-center mx-auto' : 'text-left'}`}
          data-testid="s01-headline-slot"
        >
          <div className={`mb-3 flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-400 ${isMobileViewport ? 'justify-center' : ''}`}>
            <span className="font-mono-id">S01</span>
            <span aria-hidden="true">·</span>
            <span>Step {activeBeat.index + 1} of {S01_BEATS.length}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#FF5A1F]">{activeBeat.label}</span>
          </div>

          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBeat.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3, ease: EASING.uiFast }}
              >
                {activeBeat.id === 'brand' && (
                  <div className={`mb-3 ${isMobileViewport ? 'flex justify-center' : ''}`}>
                    <AgniLogo size="lg" showWordmark={false} />
                  </div>
                )}
                <h1
                  className={
                    activeBeat.id === 'brand'
                      ? 'font-display text-4xl font-extrabold tracking-tight text-[#FF5A1F] md:text-5xl'
                      : 'font-display text-3xl font-bold leading-[1.1] tracking-tight text-[#F4F1EA] md:text-5xl'
                  }
                >
                  {activeBeat.headline}
                </h1>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-400">
                  {activeBeat.subline}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom compact interactive action row */}
        <div className="pointer-events-auto flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onJumpToBeat('s01', 0.31)}
              className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                beatIndex === 1
                  ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#0B0D10] font-semibold'
                  : 'border-white/12 bg-[#14181E]/90 text-[#F4F1EA] hover:border-[#FF5A1F]/60'
              }`}
            >
              <ScanBarcode className="h-3.5 w-3.5" aria-hidden="true" />
              Inspect Label
            </button>

            <button
              type="button"
              onClick={() => onJumpToBeat('s01', 0.78)}
              className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                beatIndex === 4
                  ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#0B0D10] font-semibold'
                  : 'border-white/12 bg-[#14181E]/90 text-[#F4F1EA] hover:border-[#FF5A1F]/60'
              }`}
            >
              <Route className="h-3.5 w-3.5" aria-hidden="true" />
              Trace Route
            </button>

            <button
              type="button"
              onClick={() => onJumpToBeat('s01', 0.94)}
              className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                beatIndex >= 5
                  ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#0B0D10] font-semibold'
                  : 'border-white/12 bg-[#14181E]/90 text-[#F4F1EA] hover:border-[#FF5A1F]/60'
              }`}
            >
              <Package className="h-3.5 w-3.5" aria-hidden="true" />
              Open Parcel
            </button>
          </div>

          {/* Live demo shipment ledger readout */}
          <div className="hidden sm:flex items-center gap-2 rounded-md border border-white/10 bg-[#14181E]/90 px-3 py-1.5 text-xs text-zinc-400 backdrop-blur-md">
            <span className="font-mono-id font-semibold text-[#F4F1EA]">{HERO_SHIPMENT.id}</span>
            <span aria-hidden="true">·</span>
            <span>{HERO_SHIPMENT.originCity} → {HERO_SHIPMENT.destinationCity}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-id font-medium text-[#FFB020]">COD ₹{HERO_SHIPMENT.codAmountInr.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>
    </ScrollStorySection>
  );
}
