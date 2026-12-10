import { useCallback, useRef, useState } from 'react';
import { HERO_SHIPMENT } from '../../data/demo';
import { evaluateS14Journey, S14_STATUS_STAGES } from '../choreographyFull';
import { ScrollStorySection } from '../../components/ScrollStorySection';
import { StatusChip } from '../../components/StatusChip';
import { useSceneStore } from '../../store/sceneStore';

interface S14LogisticsJourneyProps {
  onJumpToBeat: (sceneId: string, progress: number) => void;
}

export function S14LogisticsJourney({ onJumpToBeat }: S14LogisticsJourneyProps) {
  const [stageIndex, setStageIndex] = useState(0);
  const lastIdxRef = useRef(-1);
  const setActiveBeat = useSceneStore((s) => s.setActiveBeat);

  const handleProgress = useCallback(
    (p: number) => {
      const ev = evaluateS14Journey(p);
      if (lastIdxRef.current !== ev.stageIndex) {
        lastIdxRef.current = ev.stageIndex;
        setStageIndex(ev.stageIndex);
        setActiveBeat(ev.stageIndex, `${ev.stageIndex + 1}/12 ${ev.status}`);
      }
    },
    [setActiveBeat],
  );

  const activeStage = S14_STATUS_STAGES[stageIndex] ?? S14_STATUS_STAGES[0];

  return (
    <ScrollStorySection
      sceneId="s14"
      chapter="Journey"
      lengthVh={380}
      ariaLabel="Scene S14: 12-stage physical logistics journey"
      onProgress={handleProgress}
      staticContent={
        <div className="space-y-6">
          <div>
            <p className="text-xs font-medium text-zinc-400">Section 14 · Physical Logistics Journey · 12 Status Stages</p>
            <h2 className="mt-1 headline-scene font-bold text-[#F4F1EA]">
              Twelve verified states from sender to doorstep.
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">
              Parcel {HERO_SHIPMENT.id} · Chennai Origin Hub to Coimbatore Destination Hub · Expected date {HERO_SHIPMENT.expectedDate}.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {S14_STATUS_STAGES.map((st) => (
              <div key={st.status} className="rounded-xl border border-white/10 bg-[#14181E] p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono-id text-xs text-zinc-500">Step {String(st.index + 1).padStart(2, '0')}</span>
                  <StatusChip status={st.status} compact />
                </div>
                <div className="mt-2 font-display text-base font-bold text-[#F4F1EA]">{st.title}</div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">{st.description}</p>
                <div className="mt-2 font-mono-id text-[11px] text-[#FF5A1F]">{st.locationLabel}</div>
              </div>
            ))}
          </div>
        </div>
      }
    >
      <p className="sr-only">
        3D isometric logistics diorama tracking parcel AGX-DEMO-240117 across 12 lifecycle states from sender warehouse, motorcycle pickup, Chennai Origin Hub conveyor sorting, highway courier van, Coimbatore Destination Hub, and last-mile delivery.
      </p>

      <div className="flex h-full w-full flex-col justify-between px-4 pt-[124px] pb-[118px] md:px-10 md:pt-24 md:pb-24">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          {/* Active Stage Info Card (top-left) */}
          <div className="pointer-events-auto max-w-md rounded-xl border border-white/12 bg-[#14181E]/95 p-4 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-zinc-400">
                Section 14 · Step {stageIndex + 1} of 12
              </span>
              <StatusChip status={activeStage.status} />
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#F4F1EA]">
              {activeStage.title}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-zinc-400">
              {activeStage.description}
            </p>
            <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2 font-mono-id text-[11px]">
              <span className="font-medium text-[#FF5A1F]">{activeStage.locationLabel}</span>
              <span className="text-zinc-400">{HERO_SHIPMENT.id}</span>
            </div>
          </div>

          {/* Clickable 12-Status Vertical Side Rail (desktop right) */}
          <aside
            aria-label="12 shipment lifecycle statuses"
            className="pointer-events-auto hidden w-60 rounded-xl border border-white/12 bg-[#14181E]/95 p-2.5 shadow-2xl backdrop-blur-md lg:block"
          >
            <div className="mb-1.5 px-2 text-[11px] font-semibold text-zinc-400">
              12-Stage Status Rail
            </div>
            <div className="space-y-0.5">
              {S14_STATUS_STAGES.map((st) => {
                const isCurrent = st.index === stageIndex;
                const isDone = st.index < stageIndex;
                return (
                  <button
                    key={st.status}
                    type="button"
                    onClick={() => onJumpToBeat('s14', st.start + 0.02)}
                    className={`flex w-full items-center justify-between rounded-md px-2 py-1 text-left font-mono-id text-[10px] transition-colors ${
                      isCurrent
                        ? 'bg-[#FF5A1F] font-semibold text-[#0B0D10]'
                        : isDone
                          ? 'text-[#2FBF71] hover:bg-white/5'
                          : 'text-zinc-400 hover:bg-white/5 hover:text-[#F4F1EA]'
                    }`}
                  >
                    <span className="truncate">
                      {String(st.index + 1).padStart(2, '0')}. {st.status}
                    </span>
                    {isDone && <span aria-hidden="true">✓</span>}
                  </button>
                );
              })}
            </div>
          </aside>
        </div>

        {/* Mobile compact 12-step quick jump strip */}
        <div className="pointer-events-auto flex gap-1.5 overflow-x-auto pb-1 lg:hidden">
          {S14_STATUS_STAGES.map((st) => (
            <button
              key={st.status}
              type="button"
              onClick={() => onJumpToBeat('s14', st.start + 0.02)}
              className={`rounded-md border px-2 py-1 font-mono-id text-[10px] whitespace-nowrap shrink-0 ${
                st.index === stageIndex
                  ? 'border-[#FF5A1F] bg-[#FF5A1F] font-semibold text-[#0B0D10]'
                  : 'border-white/10 bg-[#14181E] text-zinc-400'
              }`}
            >
              {st.index + 1}. {st.status}
            </button>
          ))}
        </div>
      </div>
    </ScrollStorySection>
  );
}
