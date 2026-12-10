import { type ReactNode, useCallback, useRef, useState } from 'react';
import { type ChapterId } from '../design/tokens';
import { evaluatePhoneStage, type MobileScreenDef } from '../scenes/choreographyFull';
import { ScrollStorySection } from './ScrollStorySection';
import { PhoneDeviceMockup } from './AnimatedDeviceMockup';
import { useSceneStore } from '../store/sceneStore';

interface MobileAppShowcaseProps {
  sceneId: string;
  sceneCode: string;
  chapter: ChapterId;
  lengthVh: number;
  appTitle: string;
  designTag: string;
  headline: string;
  theme: 'light-m3' | 'dark-rider' | 'light-rugged';
  screens: readonly MobileScreenDef[];
  hasHandoverTurn?: boolean;
  onJumpToBeat: (sceneId: string, progress: number) => void;
  renderScreen: (screenIndex: number, localP: number) => ReactNode;
}

/**
 * MobileAppShowcase hosts S11 (15 Customer screens), S12 (13 Rider screens), and S13 (6 Hub Staff screens).
 * - Desktop: captions & clickable screen selector on left, 3D-tilted phone on right.
 * - Mobile (< 768px): centered phone with compact caption above.
 * - Static: horizontal swipeable row of all screens so every screen is inspectable.
 */
export function MobileAppShowcase({
  sceneId,
  sceneCode,
  chapter,
  lengthVh,
  appTitle,
  designTag,
  headline,
  theme,
  screens,
  hasHandoverTurn = false,
  onJumpToBeat,
  renderScreen,
}: MobileAppShowcaseProps) {
  const [stepP, setStepP] = useState(0);
  const [manualIndex, setManualIndex] = useState<number | null>(null);
  const lastStepRef = useRef(-1);
  const lastIdxRef = useRef(-1);

  const tier = useSceneStore((s) => s.tier);
  const setActiveBeat = useSceneStore((s) => s.setActiveBeat);

  const handleProgress = useCallback(
    (p: number) => {
      const q = Math.round(p * 48) / 48;
      if (lastStepRef.current !== q) {
        lastStepRef.current = q;
        setStepP(q);
        setManualIndex(null);
      }
      const ev = evaluatePhoneStage(p, screens, hasHandoverTurn);
      if (lastIdxRef.current !== ev.screenIndex) {
        lastIdxRef.current = ev.screenIndex;
        setActiveBeat(ev.screenIndex, `${ev.screenIndex + 1}/${screens.length} ${ev.screen.title}`);
      }
    },
    [screens, hasHandoverTurn, setActiveBeat],
  );

  const stage = evaluatePhoneStage(stepP, screens, hasHandoverTurn);
  const activeIndex = manualIndex ?? stage.screenIndex;
  const activeScreen = screens[activeIndex] ?? screens[0];
  const isLite = tier === 'lite';

  return (
    <ScrollStorySection
      sceneId={sceneId}
      chapter={chapter}
      lengthVh={lengthVh}
      ariaLabel={`Scene ${sceneCode}: ${appTitle} (${screens.length} screens)`}
      onProgress={handleProgress}
      staticContent={
        <div className="space-y-5">
          <div>
            <div className="text-xs font-mono-id text-[#FF5A1F]">
              {sceneCode} / {appTitle} · {screens.length} Screens · {designTag}
            </div>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#F4F1EA]">{headline}</h2>
            <p className="mt-1 text-sm text-[#B8B4AA]">Swipe or scroll horizontally to inspect all {screens.length} screens.</p>
          </div>
          <div className="flex gap-5 overflow-x-auto pb-4">
            {screens.map((sc) => (
              <div key={sc.id} className="shrink-0 space-y-2">
                <div className="text-xs font-mono-id text-[#FFB020]">
                  {String(sc.index + 1).padStart(2, '0')} · {sc.title}
                </div>
                <PhoneDeviceMockup theme={theme} isLite>
                  {renderScreen(sc.index, 0.85)}
                </PhoneDeviceMockup>
              </div>
            ))}
          </div>
        </div>
      }
    >
      <div className="pointer-events-auto flex h-full w-full items-start overflow-y-auto bg-[#0B0D10] px-4 pt-[124px] pb-[118px] md:px-10 md:pt-24 md:pb-24 lg:items-center">
        <div className="mx-auto grid w-full max-w-[1220px] items-center gap-4 lg:grid-cols-12 lg:gap-6">
          {/* Left Caption & Clickable Screen Index */}
          <div className="space-y-2.5 lg:col-span-6 lg:space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-id text-[#B8B4AA]">
              <span>{sceneCode}</span>
              <span aria-hidden="true">/</span>
              <span className="text-[#FF5A1F]">{appTitle}</span>
              <span aria-hidden="true">·</span>
              <span>
                Screen {activeIndex + 1} of {screens.length}
              </span>
            </div>

            <h2 className="font-display text-xl font-bold leading-tight text-[#F4F1EA] sm:text-2xl md:text-4xl">
              {headline}
            </h2>

            <div className="rounded-[12px] border border-white/10 bg-[#14181E] p-3 lg:p-3.5">
              <div className="flex items-center justify-between gap-2 text-xs font-mono-id">
                <span className="text-[#FF5A1F]">{activeScreen.title}</span>
                <span className="truncate text-[#B8B4AA]">{designTag}</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#F4F1EA]/90 sm:text-sm">
                {activeScreen.caption}
              </p>
            </div>

            {/* Interactive Clickable Screen Selector Pills */}
            <div className="hidden flex-wrap gap-1.5 sm:flex" role="list" aria-label={`${appTitle} screen list`}>
              {screens.map((sc) => {
                const isActive = sc.index === activeIndex;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => {
                      setManualIndex(sc.index);
                      onJumpToBeat(sceneId, Math.min(0.98, sc.start + 0.02));
                    }}
                    className={`rounded-[6px] border px-2 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#0B0D10]'
                        : 'border-white/10 bg-[#14181E] text-[#B8B4AA] hover:border-white/30 hover:text-[#F4F1EA]'
                    }`}
                  >
                    {sc.index + 1}. {sc.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right CSS 3D Phone Mockup (centered on small viewports) */}
          <div className="lg:col-span-6">
            <PhoneDeviceMockup
              theme={theme}
              rotYDeg={stage.rotYDeg}
              rotXDeg={stage.rotXDeg}
              isLite={isLite}
              tapActive={stage.tapActive}
              tapLabel={activeScreen.tapLabel}
            >
              {renderScreen(activeIndex, manualIndex !== null ? 0.8 : stage.localP)}
            </PhoneDeviceMockup>
          </div>
        </div>
      </div>
    </ScrollStorySection>
  );
}
