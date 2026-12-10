import { type ReactNode, useCallback, useRef, useState } from 'react';
import { type ChapterId } from '../design/tokens';
import { ScrollStorySection } from './ScrollStorySection';
import { BrowserDeviceMockup } from './AnimatedDeviceMockup';
import { useSceneStore } from '../store/sceneStore';

export interface WorkspaceBeat {
  label: string;
  start: number;
  end: number;
  cursor?: { xPct: number; yPct: number; clicking?: boolean };
}

interface DashboardShowcaseProps {
  sceneId: string;
  sceneCode: string;
  chapter: ChapterId;
  lengthVh: number;
  headline: string;
  subline: string;
  url: string;
  roleBadge: string;
  beats: readonly WorkspaceBeat[];
  onJumpToBeat: (sceneId: string, progress: number) => void;
  renderContent: (progress: number, beatIndex: number, isStatic: boolean) => ReactNode;
}

/**
 * DashboardShowcase hosts each Phase 2 web scene (S03–S09) cleanly:
 * - Headline & interactive beat buttons sit ABOVE the browser frame (never over data)
 * - Scrub progress quantized to 25 steps to keep typing/charts silky without per-pixel churn
 * - Full interactive click access inside every live workspace
 */
export function DashboardShowcase({
  sceneId,
  sceneCode,
  chapter,
  lengthVh,
  headline,
  subline,
  url,
  roleBadge,
  beats,
  onJumpToBeat,
  renderContent,
}: DashboardShowcaseProps) {
  const [stepP, setStepP] = useState(0);
  const [beatIndex, setBeatIndex] = useState(0);
  const lastStepRef = useRef(-1);
  const lastBeatRef = useRef(-1);

  const tier = useSceneStore((s) => s.tier);
  const setActiveBeat = useSceneStore((s) => s.setActiveBeat);

  const handleProgress = useCallback(
    (p: number) => {
      const quantized = Math.round(p * 32) / 32;
      if (lastStepRef.current !== quantized) {
        lastStepRef.current = quantized;
        setStepP(quantized);
      }

      let nextBeat = 0;
      for (let i = beats.length - 1; i >= 0; i--) {
        if (p >= beats[i].start) {
          nextBeat = i;
          break;
        }
      }
      if (lastBeatRef.current !== nextBeat) {
        lastBeatRef.current = nextBeat;
        setBeatIndex(nextBeat);
        setActiveBeat(nextBeat, beats[nextBeat].label);
      }
    },
    [beats, setActiveBeat],
  );

  const activeBeat = beats[beatIndex] ?? beats[0];
  const isLite = tier === 'lite';

  return (
    <ScrollStorySection
      sceneId={sceneId}
      chapter={chapter}
      lengthVh={lengthVh}
      ariaLabel={`Scene ${sceneCode}: ${headline}`}
      onProgress={handleProgress}
      staticContent={
        <div className="space-y-5">
          <div>
            <div className="mb-1.5 text-xs font-mono-id text-[#B8B4AA]">
              <span>{sceneCode}</span>
              <span className="mx-2">/</span>
              <span className="text-[#FF5A1F]">{roleBadge}</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F4F1EA] md:text-4xl">
              {headline}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[#B8B4AA]">{subline}</p>
          </div>
          <BrowserDeviceMockup url={url} roleBadge={roleBadge} progress={1} isStatic>
            {renderContent(1, beats.length - 1, true)}
          </BrowserDeviceMockup>
        </div>
      }
    >
      <div className="pointer-events-auto flex h-full w-full flex-col justify-between bg-[#0B0D10] px-4 pt-[126px] pb-[118px] md:px-10 md:pt-24 md:pb-24">
        <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-3 min-h-0">
          {/* Scene Headline + Clickable Beat Switcher (strictly ABOVE the browser frame) */}
          <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono-id text-[#B8B4AA]">
                <span>{sceneCode}</span>
                <span aria-hidden="true">/</span>
                <span>{roleBadge}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#FF5A1F]">{activeBeat.label}</span>
              </div>
              <h2 className="mt-0.5 font-display text-2xl font-bold tracking-tight text-[#F4F1EA] md:text-3xl">
                {headline}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {beats.map((b, idx) => (
                <button
                  key={b.label}
                  type="button"
                  onClick={() => onJumpToBeat(sceneId, Math.min(0.97, b.start + 0.04))}
                  className={`rounded-[6px] border px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    idx === beatIndex
                      ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#0B0D10]'
                      : 'border-white/15 bg-[#14181E] text-[#B8B4AA] hover:border-white/30 hover:text-[#F4F1EA]'
                  }`}
                >
                  {idx + 1}. {b.label}
                </button>
              ))}
            </div>
          </div>

          {/* Live Interactive Browser Workspace */}
          <div className="flex-1 min-h-0 overflow-y-auto">
            <BrowserDeviceMockup
              url={url}
              roleBadge={roleBadge}
              progress={stepP}
              isLite={isLite}
              cursor={activeBeat.cursor ?? null}
            >
              {renderContent(stepP, beatIndex, false)}
            </BrowserDeviceMockup>
          </div>
        </div>
      </div>
    </ScrollStorySection>
  );
}
