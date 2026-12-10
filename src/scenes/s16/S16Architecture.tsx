import { useCallback, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { evaluateS16Architecture } from '../choreographyFull';
import { ScrollStorySection } from '../../components/ScrollStorySection';
import { ArchitectureVisualization } from '../../components/ArchitectureVisualization';
import { useSceneStore } from '../../store/sceneStore';

interface S16ArchitectureProps {
  onJumpToBeat: (sceneId: string, progress: number) => void;
}

/**
 * S16 Technical Architecture (Section 13).
 * Explicitly labelled "Proposed architecture – technology choices to be confirmed".
 */
export function S16Architecture({ onJumpToBeat }: S16ArchitectureProps) {
  const [stepP, setStepP] = useState(0);
  const [manualReplay, setManualReplay] = useState(false);
  const lastStepRef = useRef(-1);
  const lastCountRef = useRef(-1);

  const isMobileViewport = useSceneStore((s) => s.isMobileViewport);
  const setActiveBeat = useSceneStore((s) => s.setActiveBeat);

  const handleProgress = useCallback(
    (p: number) => {
      const q = Math.round(p * 32) / 32;
      if (lastStepRef.current !== q) {
        lastStepRef.current = q;
        setStepP(q);
      }
      const ev = evaluateS16Architecture(p);
      if (lastCountRef.current !== ev.visibleNodesCount) {
        lastCountRef.current = ev.visibleNodesCount;
        setActiveBeat(ev.visibleNodesCount, ev.replayActive ? 'Scan Replay' : `${ev.visibleNodesCount}/9 Nodes`);
      }
    },
    [setActiveBeat],
  );

  return (
    <ScrollStorySection
      sceneId="s16"
      chapter="System"
      lengthVh={220}
      ariaLabel="Scene S16: Proposed technical architecture"
      onProgress={handleProgress}
      staticContent={
        <div className="space-y-5">
          <div>
            <div className="text-xs font-mono-id text-[#FFB020]">
              S16 / SYSTEM · Proposed architecture – technology choices to be confirmed
            </div>
            <h2 className="mt-1 headline-scene text-[#F4F1EA]">
              One central API unifying web, mobile, hubs, and tracking.
            </h2>
          </div>
          <ArchitectureVisualization p={1} isStatic />
        </div>
      }
    >
      <div className="pointer-events-auto flex h-full w-full flex-col justify-between overflow-y-auto bg-[#0B0D10] px-4 pt-[124px] pb-[118px] md:px-10 md:pt-24 md:pb-24">
        <div className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col gap-3 min-h-0 overflow-y-auto">
          <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="text-xs font-mono-id text-[#FFB020]">
                S16 / SYSTEM · Proposed architecture – technology choices to be confirmed
              </div>
              <h2 className="mt-0.5 font-display text-2xl font-bold text-[#F4F1EA] md:text-4xl">
                Every scan flows through one validated platform.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setManualReplay(true);
                  onJumpToBeat('s16', 0.96);
                }}
                className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#FF5A1F] px-3.5 py-1.5 text-xs font-semibold text-[#0B0D10] hover:bg-[#ff713d] whitespace-nowrap"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Replay Hub Scan Pulse</span>
              </button>
            </div>
          </div>

          <ArchitectureVisualization
            p={stepP}
            isMobile={isMobileViewport}
            forceReplay={manualReplay}
          />
        </div>
      </div>
    </ScrollStorySection>
  );
}
