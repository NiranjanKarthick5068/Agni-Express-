import { useCallback, useRef, useState } from 'react';
import { Bell, Database, Laptop, Package, RefreshCw, Smartphone } from 'lucide-react';
import { BRAND, type ShipmentStatus } from '../../design/tokens';
import { DEMO_SHIPMENTS, HERO_SHIPMENT } from '../../data/demo';
import { evaluateS10Transform, S10_BEATS } from '../choreographyFull';
import { ScrollStorySection } from '../../components/ScrollStorySection';
import { StatusChip } from '../../components/StatusChip';
import { useSceneStore } from '../../store/sceneStore';

interface S10WebToMobileProps {
  onJumpToBeat: (sceneId: string, progress: number) => void;
}

/**
 * S10 Signature Web-to-Mobile Transformation (Section 12).
 * Built with real React modules reflowing and docking via computed transforms (never a crossfade).
 */
export function S10WebToMobile({ onJumpToBeat }: S10WebToMobileProps) {
  const [stepP, setStepP] = useState(0);
  const [manualSyncedStatus, setManualSyncedStatus] = useState<ShipmentStatus | null>(null);
  const lastStepRef = useRef(-1);
  const lastBeatRef = useRef(-1);

  const tier = useSceneStore((s) => s.tier);
  const setActiveBeat = useSceneStore((s) => s.setActiveBeat);

  const handleProgress = useCallback(
    (p: number) => {
      const q = Math.round(p * 32) / 32;
      if (lastStepRef.current !== q) {
        lastStepRef.current = q;
        setStepP(q);
      }
      const ev = evaluateS10Transform(p);
      if (lastBeatRef.current !== ev.beatIndex) {
        lastBeatRef.current = ev.beatIndex;
        setActiveBeat(ev.beatIndex, ev.beatLabel);
      }
    },
    [setActiveBeat],
  );

  const state = evaluateS10Transform(stepP);
  const liveStatus = manualSyncedStatus ?? state.syncedStatus;
  const isReflowed = state.reflowProgress > 0.45;
  const isDocked = state.phoneDockProgress > 0.45;
  const isSyncStage = state.syncPulseProgress > 0.05;
  const isLite = tier === 'lite';

  const toggleLiveStatus = () => {
    setManualSyncedStatus((prev) => (prev === 'DELIVERED' ? 'OUT_FOR_DELIVERY' : 'DELIVERED'));
  };

  return (
    <ScrollStorySection
      sceneId="s10"
      chapter="Mobile"
      lengthVh={180}
      ariaLabel="Scene S10: Web to Mobile transformation"
      onProgress={handleProgress}
      staticContent={
        <div className="space-y-6">
          <div>
            <div className="mb-1 text-xs font-mono-id text-[#FF5A1F]">S10 / WEB TO MOBILE · SIDE-BY-SIDE PAIRS</div>
            <h2 className="headline-scene text-[#F4F1EA]">Same system. In your pocket.</h2>
            <p className="mt-2 max-w-2xl text-sm text-[#B8B4AA]">
              Every web module maps directly to its native mobile pattern sharing one live record ({HERO_SHIPMENT.id}).
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { pair: 'Shipment Table → Mobile Cards', web: 'Multi-column shipment table', mobile: 'Touch-friendly parcel cards with quick scan status' },
              { pair: 'Side Drawer → Bottom Sheet', web: 'Right-hand tracking timeline drawer', mobile: 'Swipe-up Material 3 bottom sheet' },
              { pair: 'Left Sidebar → Bottom Navigation', web: 'Desktop workspace navigation rail', mobile: '5-tab thumb-reach bottom navigation bar' },
              { pair: 'Live Cross-Device Sync', web: `Laptop updates ${HERO_SHIPMENT.id}`, mobile: 'Phone updates at the exact same instant' },
            ].map((item) => (
              <div key={item.pair} className="rounded-[12px] border border-white/10 bg-[#14181E] p-4">
                <div className="font-mono-id text-xs text-[#FF5A1F]">{item.pair}</div>
                <div className="mt-2 grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-[8px] bg-[#0B0D10] p-2.5 text-[#B8B4AA]">
                    <div className="mb-1 font-semibold text-[#F4F1EA]">Web</div>
                    {item.web}
                  </div>
                  <div className="rounded-[8px] bg-[#0B0D10] p-2.5 text-[#B8B4AA]">
                    <div className="mb-1 font-semibold text-[#F4F1EA]">Mobile</div>
                    {item.mobile}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      }
    >
      <div className="pointer-events-auto flex h-full w-full flex-col justify-between overflow-y-auto bg-[#0B0D10] px-4 pt-[124px] pb-[118px] md:px-10 md:pt-24 md:pb-24">
        <div className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col gap-3 min-h-0">
          {/* Header & Beat Switcher */}
          <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="text-xs font-mono-id text-[#B8B4AA]">
                <span>S10</span>
                <span className="mx-2">/</span>
                <span>Web to Mobile</span>
                <span className="mx-2">·</span>
                <span className="text-[#FF5A1F]">{state.beatLabel}</span>
              </div>
              <h2 className="mt-0.5 font-display text-2xl font-bold text-[#F4F1EA] md:text-4xl">
                {state.headline}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {S10_BEATS.map((b) => (
                <button
                  key={b.label}
                  type="button"
                  onClick={() => onJumpToBeat('s10', b.start + 0.04)}
                  className={`rounded-[6px] border px-2.5 py-1 text-[11px] font-medium whitespace-nowrap ${
                    b.index === state.beatIndex
                      ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#0B0D10]'
                      : 'border-white/15 bg-[#14181E] text-[#B8B4AA] hover:text-[#F4F1EA]'
                  }`}
                >
                  {b.index + 1}. {b.label}
                </button>
              ))}
              <button
                type="button"
                onClick={toggleLiveStatus}
                className="inline-flex items-center gap-1 rounded-[6px] border border-[#2FBF71]/50 bg-[#2FBF71]/15 px-2.5 py-1 text-[11px] font-semibold text-[#2FBF71]"
              >
                <RefreshCw className="h-3 w-3" aria-hidden="true" />
                <span>Sync Status</span>
              </button>
            </div>
          </div>

          {/* Real Live Module Transformation Stage */}
          <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-[16px] border border-white/10 bg-[#11151C] p-4 md:p-6">
            {/* Shared Data Node + Flame SVG Lines (p 0.40..0.75) */}
            {state.dataLinesProgress > 0.05 && !isDocked && (
              <div className="mb-3 flex items-center gap-2 rounded-[8px] border border-[#FF5A1F] bg-[#0B0D10] px-3 py-1.5 text-xs font-mono-id text-[#FF5A1F] shadow-lg">
                <Database className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Shared Data Node · {HERO_SHIPMENT.id} · {liveStatus}</span>
              </div>
            )}

            {/* Stage Layout: transitions smoothly from 4-module Web Grid -> Narrowed Reflow -> Phone Dock + Mini Laptop Sync */}
            <div className="flex w-full flex-col items-center justify-center gap-6 lg:flex-row">
              {/* Mini Laptop preview appears during Sync beat (0.90..1.00) */}
              {isSyncStage && (
                <div className="w-full max-w-[340px] rounded-[12px] border border-white/15 bg-[#14181E] p-3.5 shadow-xl">
                  <div className="mb-2 flex items-center justify-between text-[11px] font-mono-id text-[#B8B4AA]">
                    <span className="inline-flex items-center gap-1.5 text-[#F4F1EA]">
                      <Laptop className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" /> Web Dashboard
                    </span>
                    <span className="text-[#FFB020]">{BRAND.demoBadgeText}</span>
                  </div>
                  <div className="rounded-[8px] border border-[#FF5A1F]/40 bg-[#0B0D10] p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-id text-xs font-bold">{HERO_SHIPMENT.id}</span>
                      <StatusChip status={liveStatus} compact />
                    </div>
                    <p className="mt-1.5 text-[11px] text-[#B8B4AA]">
                      Chennai Origin Hub → Coimbatore Destination Hub
                    </p>
                  </div>
                </div>
              )}

              {/* Transforming Live Modules Container -> docks smoothly into Phone Shell */}
              <div
                className={`transition-all duration-300 ${
                  isDocked
                    ? 'w-[300px] rounded-[32px] border-4 border-[#FF5A1F]/80 bg-[#F4F1EA] p-3 text-[#0B0D10] shadow-2xl'
                    : isReflowed
                      ? 'w-full max-w-[360px] rounded-[20px] border border-[#FF5A1F]/40 bg-[#14181E] p-3'
                      : 'w-full max-w-[820px] rounded-[14px] border border-white/15 bg-[#14181E] p-4'
                }`}
                style={{
                  transform:
                    isLite || isDocked
                      ? undefined
                      : `scale(${state.dashboardPushScale})`,
                }}
              >
                {isDocked && (
                  <div className="mb-2 flex items-center justify-between rounded-[8px] bg-[#0B0D10] px-3 py-1 text-[10px] font-mono-id text-[#F4F1EA]">
                    <span className="inline-flex items-center gap-1">
                      <Smartphone className="h-3 w-3 text-[#FF5A1F]" aria-hidden="true" /> Flutter App
                    </span>
                    <span className="text-[#FFB020]">Live Sync</span>
                  </div>
                )}

                {/* Four Real Modules lifting on depth layers and reflowing structurally */}
                <div
                  className={`grid gap-2.5 transition-all duration-300 ${
                    isReflowed || isDocked ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {/* Module 1: Shipment List (Table -> Card) */}
                  <div
                    className={`rounded-[10px] border p-2.5 transition-all ${
                      isDocked
                        ? 'border-[#0B0D10]/15 bg-white text-[#0B0D10]'
                        : state.moduleLiftProgress > 0.2
                          ? 'border-[#FF5A1F]/60 bg-[#0B0D10] shadow-lg'
                          : 'border-white/10 bg-[#0B0D10]'
                    }`}
                    style={{
                      transform:
                        !isLite && !isDocked && state.moduleLiftProgress > 0
                          ? `translateY(${-6 * state.moduleLiftProgress}px)`
                          : undefined,
                    }}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono-id opacity-75">
                      <span>{isReflowed ? 'MOBILE CARD VIEW' : 'SHIPMENT TABLE'}</span>
                      <StatusChip status={liveStatus} compact />
                    </div>
                    <div className="mt-1 flex items-center justify-between text-xs font-semibold">
                      <span className="font-mono-id">{HERO_SHIPMENT.id}</span>
                      <span>{DEMO_SHIPMENTS.length} records</span>
                    </div>
                  </div>

                  {/* Module 2: Tracking Timeline (Side Drawer -> Bottom Sheet) */}
                  <div
                    className={`rounded-[10px] border p-2.5 transition-all ${
                      isDocked
                        ? 'border-[#0B0D10]/15 bg-white text-[#0B0D10]'
                        : state.moduleLiftProgress > 0.2
                          ? 'border-[#3B82F6]/60 bg-[#0B0D10] shadow-lg'
                          : 'border-white/10 bg-[#0B0D10]'
                    }`}
                    style={{
                      transform:
                        !isLite && !isDocked && state.moduleLiftProgress > 0
                          ? `translateY(${-10 * state.moduleLiftProgress}px)`
                          : undefined,
                    }}
                  >
                    <div className="text-[10px] font-mono-id opacity-75">
                      {isReflowed ? 'BOTTOM SHEET TIMELINE' : 'TRACKING DRAWER'}
                    </div>
                    <div className="mt-1 text-xs font-medium">
                      Chennai Origin Hub → Coimbatore Destination Hub
                    </div>
                  </div>

                  {/* Module 3: Booking Form */}
                  <div
                    className={`rounded-[10px] border p-2.5 transition-all ${
                      isDocked
                        ? 'border-[#0B0D10]/15 bg-white text-[#0B0D10]'
                        : state.moduleLiftProgress > 0.2
                          ? 'border-[#2FBF71]/60 bg-[#0B0D10] shadow-lg'
                          : 'border-white/10 bg-[#0B0D10]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono-id opacity-75">
                      <span>QUICK BOOKING</span>
                      <Package className="h-3 w-3 text-[#FF5A1F]" aria-hidden="true" />
                    </div>
                    <div className="mt-1 text-xs">1.8 kg · Medium · COD ₹1,249 · Fare {BRAND.tbdToken}</div>
                  </div>

                  {/* Module 4: Notifications */}
                  <div
                    className={`rounded-[10px] border p-2.5 transition-all ${
                      isDocked
                        ? 'border-[#0B0D10]/15 bg-white text-[#0B0D10]'
                        : state.moduleLiftProgress > 0.2
                          ? 'border-[#FFB020]/60 bg-[#0B0D10] shadow-lg'
                          : 'border-white/10 bg-[#0B0D10]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono-id opacity-75">
                      <span>PUSH NOTIFICATIONS</span>
                      <Bell className="h-3 w-3 text-[#FFB020]" aria-hidden="true" />
                    </div>
                    <div className="mt-1 text-xs">Live alert synced to Demo Customer – A. Kumar</div>
                  </div>
                </div>

                {/* Reflowed Navigation Rail -> Bottom Navigation Bar */}
                {(isReflowed || isDocked) && (
                  <div
                    className={`mt-2.5 grid grid-cols-5 rounded-[10px] border px-1 py-1.5 text-center text-[10px] font-medium ${
                      isDocked
                        ? 'border-[#0B0D10]/10 bg-[#0B0D10] text-[#F4F1EA]'
                        : 'border-white/10 bg-[#0B0D10] text-[#B8B4AA]'
                    }`}
                  >
                    <span className="text-[#FF5A1F]">Home</span>
                    <span>Orders</span>
                    <span>Book</span>
                    <span>Support</span>
                    <span>Profile</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ScrollStorySection>
  );
}
