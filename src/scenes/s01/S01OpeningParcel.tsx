import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Package, ScanBarcode, Route } from 'lucide-react';
import { BRAND, EASING } from '../../design/tokens';
import { HERO_SHIPMENT } from '../../data/demo';
import { getS01BeatIndex, S01_BEATS } from '../choreography';
import { S01_CONFIG } from './config';
import { ScrollStorySection } from '../../components/ScrollStorySection';
import { useSceneStore } from '../../store/sceneStore';

interface S01OpeningParcelProps {
  onJumpToBeat: (sceneId: string, progress: number) => void;
}

function S01StaticPoster({ onJumpToS02 }: { onJumpToS02: () => void }) {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
      <div className="space-y-6 lg:col-span-6">
        <div className="text-xs font-mono-id text-[#B8B4AA]">
          <span>S01</span>
          <span className="mx-2">/</span>
          <span>Intro</span>
        </div>

        <h1 className="headline-hero text-[#F4F1EA]">
          Every delivery starts with a promise.
        </h1>

        <p className="font-display text-2xl font-semibold text-[#FF5A1F]">
          {BRAND.wordmark}
        </p>

        <p className="max-w-xl text-base leading-relaxed text-[#B8B4AA]">
          Follow parcel <span className="font-mono-id text-[#F4F1EA]">{HERO_SHIPMENT.id}</span>{' '}
          from {HERO_SHIPMENT.senderName} ({HERO_SHIPMENT.originHub}) to{' '}
          {HERO_SHIPMENT.receiverName} ({HERO_SHIPMENT.destinationHub}) — {HERO_SHIPMENT.weightKg} kg,
          medium box, COD ₹{HERO_SHIPMENT.codAmountInr.toLocaleString('en-IN')}. Expected date:{' '}
          <span className="font-mono-id text-[#FFB020]">{HERO_SHIPMENT.expectedDate}</span>.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={onJumpToS02}
            className="inline-flex items-center gap-2 rounded-[8px] bg-[#FF5A1F] px-5 py-3 text-sm font-semibold text-[#0B0D10] transition-colors hover:bg-[#ff713d] whitespace-nowrap shrink-0"
          >
            Explore connected system
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Accessible SVG Parcel & Route Poster (Static / No-WebGL fallback) */}
      <div className="lg:col-span-6">
        <div className="rounded-[20px] border border-white/10 bg-[#14181E] p-6">
          <svg
            viewBox="0 0 640 420"
            role="img"
            aria-label="Illustration of Agni Express parcel AGX-DEMO-240117 travelling from Chennai Origin Hub to Coimbatore Destination Hub"
            className="h-auto w-full"
          >
            <rect width="640" height="420" rx="14" fill="#0B0D10" />
            {/* Subtle corridor grid */}
            <g stroke="rgba(244,241,234,0.07)" strokeWidth="1">
              <line x1="0" y1="105" x2="640" y2="105" />
              <line x1="0" y1="210" x2="640" y2="210" />
              <line x1="0" y1="315" x2="640" y2="315" />
              <line x1="160" y1="0" x2="160" y2="420" />
              <line x1="320" y1="0" x2="320" y2="420" />
              <line x1="480" y1="0" x2="480" y2="420" />
            </g>
            {/* Flame corridor arc */}
            <path
              d="M 92 332 Q 320 264 548 310"
              fill="none"
              stroke="#FF5A1F"
              strokeWidth="4"
              strokeDasharray="8 6"
            />
            <circle cx="92" cy="332" r="8" fill="#FF5A1F" />
            <circle cx="548" cy="310" r="8" fill="#2FBF71" />
            <text x="64" y="366" fill="#F4F1EA" fontSize="13" fontFamily="JetBrains Mono, monospace">
              CHENNAI HUB
            </text>
            <text x="458" y="346" fill="#F4F1EA" fontSize="13" fontFamily="JetBrains Mono, monospace">
              COIMBATORE HUB
            </text>

            {/* Isometric cardboard parcel */}
            <g transform="translate(220, 74)">
              <polygon points="100,12 200,56 100,102 0,56" fill="#C99966" stroke="#14181E" strokeWidth="2" />
              <polygon points="0,56 100,102 100,214 0,168" fill="#A87A4A" stroke="#14181E" strokeWidth="2" />
              <polygon points="100,102 200,56 200,168 100,214" fill="#92673C" stroke="#14181E" strokeWidth="2" />
              {/* Branded tape */}
              <polygon points="86,18 114,30 114,96 86,84" fill="#14181E" />
              <polygon points="90,20 96,23 96,88 90,85" fill="#FF5A1F" />
              {/* Shipping label */}
              <polygon points="116,110 184,78 184,142 116,174" fill="#F4F1EA" />
              <line x1="126" y1="146" x2="174" y2="124" stroke="#FF5A1F" strokeWidth="3" />
            </g>
            <text x="320" y="42" textAnchor="middle" fill="#B8B4AA" fontSize="12" fontFamily="JetBrains Mono, monospace">
              STATIC POSTER FALLBACK · AGX-DEMO-240117 · 1.8 KG · COD ₹1,249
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
      {/* Screen-reader description of the 3D scene */}
      <p className="sr-only">
        Interactive 3D courier parcel AGX-DEMO-240117 rotating to reveal its shipping label, barcode
        scan line, Agni Express brand mark, Chennai to Coimbatore floor map route, and opening top
        flaps that launch six connected workspace panels.
      </p>

      {/* Non-occluding layout keeping central 3D parcel 100% unobstructed */}
      <div className="flex h-full w-full flex-col justify-between px-5 pt-[124px] pb-36 md:px-12 md:pt-24 md:pb-24">
        {/* Top headline slot: constrained width so text never collides with central 3D parcel */}
        <div
          className={`max-w-lg ${isMobileViewport ? 'text-center mx-auto' : 'text-left'}`}
          data-testid="s01-headline-slot"
        >
          <div className="mb-2.5 flex flex-wrap items-center gap-2 text-xs font-mono-id text-[#B8B4AA]">
            <span>S01</span>
            <span aria-hidden="true">/</span>
            <span>Beat {activeBeat.index + 1} of {S01_BEATS.length}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#FF5A1F]">{activeBeat.label}</span>
          </div>

          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBeat.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.32, ease: EASING.uiFast }}
              >
                <h1
                  className={
                    activeBeat.id === 'brand'
                      ? 'font-display text-4xl font-bold tracking-tight text-[#FF5A1F] md:text-6xl'
                      : 'font-display text-3xl font-bold leading-[1.06] tracking-tight text-[#F4F1EA] md:text-5xl'
                  }
                >
                  {activeBeat.headline}
                </h1>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#B8B4AA]">
                  {activeBeat.subline}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom compact interactive action row (solid surface, zero backdrop-filter over WebGL) */}
        <div className="pointer-events-auto flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          {/* Quick clickable story beat triggers */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onJumpToBeat('s01', 0.31)}
              className={`inline-flex items-center gap-2 rounded-[8px] border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                beatIndex === 1
                  ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#0B0D10]'
                  : 'border-white/15 bg-[#14181E] text-[#F4F1EA] hover:border-[#FF5A1F]/70'
              }`}
            >
              <ScanBarcode className="h-3.5 w-3.5" aria-hidden="true" />
              Inspect Label
            </button>

            <button
              type="button"
              onClick={() => onJumpToBeat('s01', 0.78)}
              className={`inline-flex items-center gap-2 rounded-[8px] border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                beatIndex === 4
                  ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#0B0D10]'
                  : 'border-white/15 bg-[#14181E] text-[#F4F1EA] hover:border-[#FF5A1F]/70'
              }`}
            >
              <Route className="h-3.5 w-3.5" aria-hidden="true" />
              Trace Route
            </button>

            <button
              type="button"
              onClick={() => onJumpToBeat('s01', 0.94)}
              className={`inline-flex items-center gap-2 rounded-[8px] border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                beatIndex >= 5
                  ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#0B0D10]'
                  : 'border-white/15 bg-[#14181E] text-[#F4F1EA] hover:border-[#FF5A1F]/70'
              }`}
            >
              <Package className="h-3.5 w-3.5" aria-hidden="true" />
              Open Parcel
            </button>
          </div>

          {/* Live demo shipment ledger readout */}
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono-id text-[#B8B4AA]">
            <span className="text-[#F4F1EA]">{HERO_SHIPMENT.id}</span>
            <span aria-hidden="true">·</span>
            <span>{HERO_SHIPMENT.originCity} → {HERO_SHIPMENT.destinationCity}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#FFB020]">COD ₹{HERO_SHIPMENT.codAmountInr.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>
    </ScrollStorySection>
  );
}
