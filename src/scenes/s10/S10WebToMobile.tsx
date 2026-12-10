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
            <p className="mb-1 text-xs font-medium text-zinc-400">Section 10 · Web to Mobile Architecture</p>
            <h2 className="headline-scene font-bold text-[#F4F1EA]">Same system. In your pocket.</h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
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
              <div key={item.pair} className="rounded-xl border border-white/10 bg-[#14181E] p-4">
                <div className="text-xs font-semibold text-[#FF5A1F]">{item.pair}</div>
                <div className="mt-2.5 grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-lg bg-[#0B0D10] p-2.5 text-zinc-400">
                    <div className="mb-1 font-semibold text-[#F4F1EA]">Web</div>
                    {item.web}
                  </div>
                  <div className="rounded-lg bg-[#0B0D10] p-2.5 text-zinc-400">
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
          <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-medium text-zinc-400">
                Section 10 · Web to Mobile · <span className="font-semibold text-[#FF5A1F]">{state.beatLabel}</span>
              </p>
              <h2 className="mt-0.5 font-display text-2xl font-bold text-[#F4F1EA] md:text-3xl">
                {state.headline}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {S10_BEATS.map((b) => (
                <button
                  key={b.label}
                  type="button"
                  onClick={() => onJumpToBeat('s10', b.start + 0.04)}
                  className={`rounded-md border px-2.5 py-1 text-[11px] font-medium whitespace-nowrap ${
                    b.index === state.beatIndex
                      ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#0B0D10] font-semibold'
                      : 'border-white/10 bg-[#14181E] text-zinc-400 hover:border-white/25 hover:text-[#F4F1EA]'
                  }`}
                >
                  {b.index + 1}. {b.label}
                </button>
              ))}
              <button
                type="button"
                onClick={toggleLiveStatus}
                className="inline-flex items-center gap-1 rounded-md border border-[#2FBF71]/40 bg-[#2FBF71]/15 px-2.5 py-1 text-[11px] font-semibold text-[#2FBF71] hover:bg-[#2FBF71]/25"
              >
                <RefreshCw className="h-3 w-3" aria-hidden="true" />
                <span>Sync Status</span>
              </button>
            </div>
          </div>

          {/* Live Module Transformation Stage */}
          <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#14181E] p-4 md:p-6">
            {state.dataLinesProgress > 0.05 && !isDocked && (
              <div className="mb-3 flex items-center gap-2 rounded-md border border-white/10 bg-[#0B0D10] px-3 py-1.5 text-xs font-mono-id text-[#FF5A1F]">
                <Database className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Shared Data Node · {HERO_SHIPMENT.id} · {liveStatus}</span>
              </div>
            )}

            <div className="flex w-full flex-col items-center justify-center gap-6 lg:flex-row">
              {isSyncStage && (
                <div className="w-full max-w-[340px] rounded-xl border border-white/10 bg-[#0B0D10] p-3.5">
                  <div className="mb-2 flex items-center justify-between text-[11px] text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#F4F1EA]">
                      <Laptop className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" /> Web Dashboard
                    </span>
                    <span>{BRAND.demoBadgeText}</span>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-[#14181E] p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-id text-xs font-bold text-[#F4F1EA]">{HERO_SHIPMENT.id}</span>
                      <StatusChip status={liveStatus} compact />
                    </div>
                    <p className="mt-1.5 text-[11px] text-zinc-400">
                      Chennai Origin Hub → Coimbatore Destination Hub
                    </p>
                  </div>
                </div>
              )}

              <div
                className={`transition-all duration-300 ${
                  isDocked
                    ? 'w-[300px] rounded-[30px] border-4 border-zinc-700 bg-[#0B0D10] p-3 text-[#F4F1EA] shadow-2xl'
                    : isReflowed
                      ? 'w-full max-w-[360px] rounded-2xl border border-[#FF5A1F]/40 bg-[#0B0D10] p-3.5'
                      : 'w-full max-w-[820px] rounded-xl border border-white/10 bg-[#0B0D10] p-4'
                }`}
                style={{
                  transform:
                    isLite || isDocked
                      ? undefined
                      : `scale(${state.dashboardPushScale})`,
                }}
              >
                {isDocked && (
                  <div className="mb-2 flex items-center justify-between rounded-md bg-[#14181E] px-3 py-1 text-[10px] font-mono-id text-[#F4F1EA]">
                    <span className="inline-flex items-center gap-1">
                      <Smartphone className="h-3 w-3 text-[#FF5A1F]" aria-hidden="true" /> Mobile Preview
                    </span>
                    <span className="text-[#2FBF71]">Live Sync</span>
                  </div>
                )}

                <div
                  className={`grid gap-2.5 transition-all duration-300 ${
                    isReflowed || isDocked ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  <div
                    className={`rounded-lg border bg-[#14181E] p-3 transition-all ${
                      state.moduleLiftProgress > 0.2 ? 'border-[#FF5A1F]/45' : 'border-white/10'
                    }`}
                    style={{
                      transform:
                        !isLite && !isDocked && state.moduleLiftProgress > 0
                          ? `translateY(${-5 * state.moduleLiftProgress}px)`
                          : undefined,
                    }}
                  >
                    <div className="flex items-center justify-between text-[11px] text-zinc-400">
                      <span className="font-medium">{isReflowed ? 'Mobile Card View' : 'Shipment Table'}</span>
                      <StatusChip status={liveStatus} compact />
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-xs font-semibold text-[#F4F1EA]">
                      <span className="font-mono-id">{HERO_SHIPMENT.id}</span>
                      <span className="text-zinc-400">{DEMO_SHIPMENTS.length} records</span>
                    </div>
                  </div>

                  <div
                    className={`rounded-lg border bg-[#14181E] p-3 transition-all ${
                      state.moduleLiftProgress > 0.2 ? 'border-blue-500/40' : 'border-white/10'
                    }`}
                    style={{
                      transform:
                        !isLite && !isDocked && state.moduleLiftProgress > 0
                          ? `translateY(${-8 * state.moduleLiftProgress}px)`
                          : undefined,
                    }}
                  >
                    <div className="text-[11px] font-medium text-zinc-400">
                      {isReflowed ? 'Bottom Sheet Timeline' : 'Tracking Drawer'}
                    </div>
                    <div className="mt-1.5 text-xs font-medium text-[#F4F1EA]">
                      Chennai Origin Hub → Coimbatore Destination Hub
                    </div>
                  </div>

                  <div
                    className={`rounded-lg border bg-[#14181E] p-3 transition-all ${
                      state.moduleLiftProgress > 0.2 ? 'border-[#2FBF71]/40' : 'border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-medium text-zinc-400">
                      <span>Quick Booking</span>
                      <Package className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
                    </div>
                    <div className="mt-1.5 text-xs text-zinc-300">1.8 kg · Medium · COD ₹1,249 · Fare {BRAND.tbdToken}</div>
                  </div>

                  <div
                    className={`rounded-lg border bg-[#14181E] p-3 transition-all ${
                      state.moduleLiftProgress > 0.2 ? 'border-[#FFB020]/40' : 'border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-medium text-zinc-400">
                      <span>Push Notifications</span>
                      <Bell className="h-3.5 w-3.5 text-[#FFB020]" aria-hidden="true" />
                    </div>
                    <div className="mt-1.5 text-xs text-zinc-300">Live alert synced to Demo Customer – A. Kumar</div>
                  </div>
                </div>

                {(isReflowed || isDocked) && (
                  <div className="mt-2.5 grid grid-cols-5 rounded-lg border border-white/10 bg-[#14181E] px-1 py-1.5 text-center text-[10px] font-medium text-zinc-500">
                    <span className="font-semibold text-[#FF5A1F]">Home</span>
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
