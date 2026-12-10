import { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  FastForward,
  Pause,
  Play,
} from 'lucide-react';
import { BRAND, CHAPTERS, type ChapterId } from '../design/tokens';
import { type TierPreference, useSceneStore } from '../store/sceneStore';

interface PresentationNavigationProps {
  onJumpChapter: (chapter: ChapterId) => void;
  onPrevBeat: () => void;
  onNextBeat: () => void;
  onSkipScene: () => void;
}

export function PresentationNavigation({
  onJumpChapter,
  onPrevBeat,
  onNextBeat,
  onSkipScene,
}: PresentationNavigationProps) {
  const [dockCollapsed, setDockCollapsed] = useState(false);

  const activeSceneId = useSceneStore((s) => s.activeSceneId);
  const activeChapter = useSceneStore((s) => s.activeChapter);
  const activeBeatLabel = useSceneStore((s) => s.activeBeatLabel);
  const globalProgressStep = useSceneStore((s) => s.globalProgressStep);
  const tier = useSceneStore((s) => s.tier);
  const tierPreference = useSceneStore((s) => s.tierPreference);
  const motionEnabled = useSceneStore((s) => s.motionEnabled);
  const setMotionEnabled = useSceneStore((s) => s.setMotionEnabled);
  const setTierPreference = useSceneStore((s) => s.setTierPreference);

  // Keyboard presentation controls (ArrowRight/Left, PageDown/PageUp, H to collapse HUD)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        onNextBeat();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        onPrevBeat();
      } else if (e.key.toLowerCase() === 'h' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        setDockCollapsed((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onNextBeat, onPrevBeat]);

  const tierOptions: { value: TierPreference; label: string }[] = [
    { value: 'auto', label: 'Auto' },
    { value: 'full', label: 'Full' },
    { value: 'lite', label: 'Lite' },
    { value: 'static', label: 'Static' },
  ];

  return (
    <>
      {/* Top Bar: strict 3-zone contract (Wordmark — Chapter Links — Primary Motion Action) */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0B0D10]">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-6 px-4 md:gap-8 md:px-8">
          {/* Zone 1: Single text element Brand Wordmark */}
          <a
            href="#s01"
            onClick={(e) => {
              e.preventDefault();
              onJumpChapter('Intro');
            }}
            className="font-display text-base font-bold tracking-tight text-[#F4F1EA] whitespace-nowrap shrink-0 md:text-lg"
          >
            {BRAND.wordmark}
          </a>

          {/* Zone 2: Chapter Navigation (single-line text links) */}
          <nav
            aria-label="Presentation chapters"
            className="hidden items-center gap-6 md:flex"
          >
            {CHAPTERS.map((ch) => {
              const isActive = activeChapter === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onJumpChapter(ch.id)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#FF5A1F]'
                      : 'text-[#F4F1EA]/85 hover:text-[#F4F1EA]'
                  }`}
                >
                  {ch.id}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-0.5 bg-[#FF5A1F]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (Motion On / Off) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setMotionEnabled(!motionEnabled)}
              aria-pressed={!motionEnabled}
              className="inline-flex items-center gap-2 rounded-[8px] border border-white/15 bg-[#14181E] px-3.5 py-1.5 text-xs font-medium text-[#F4F1EA] transition-colors hover:border-[#FF5A1F] whitespace-nowrap shrink-0"
            >
              {motionEnabled ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
                  <span>Motion: On</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[#2FBF71]" aria-hidden="true" />
                  <span>Motion: Off</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Chapter Navigation: 1-click access to all 6 chapters on narrow screens */}
        <nav
          aria-label="Presentation chapters mobile"
          className="flex items-center justify-between gap-2 overflow-x-auto border-t border-white/5 px-3 py-1.5 md:hidden"
        >
          {CHAPTERS.map((ch) => {
            const isActive = activeChapter === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onJumpChapter(ch.id)}
                aria-current={isActive ? 'step' : undefined}
                className={`relative py-0.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#FF5A1F]'
                    : 'text-[#F4F1EA]/85 hover:text-[#F4F1EA]'
                }`}
              >
                {ch.id}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-0.5 bg-[#FF5A1F]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Continuous hairline scroll progress bar */}
        <div className="h-[2px] w-full bg-white/5" aria-hidden="true">
          <div
            className="h-full bg-[#FF5A1F] transition-[width] duration-150"
            style={{ width: `${globalProgressStep}%` }}
          />
        </div>
      </header>

      {/* Persistent Demo Data Notice (quiet, high-contrast, never overlapping central 3D subject) */}
      <div
        role="note"
        data-testid="demo-data-badge"
        className="fixed top-[94px] right-3 z-40 rounded-[8px] border border-[#FFB020]/35 bg-[#14181E] px-2.5 py-1 text-[11px] font-mono-id text-[#FFB020] md:top-16 md:right-8"
      >
        {BRAND.demoBadgeText}
      </div>

      {/* Collapsible Bottom Presentation Dock (solid dark surface, zero backdrop-filter over WebGL) */}
      <div className="fixed bottom-3 left-1/2 z-50 w-[min(860px,94vw)] -translate-x-1/2">
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setDockCollapsed((c) => !c)}
            aria-expanded={!dockCollapsed}
            aria-label={dockCollapsed ? 'Show presentation controls' : 'Hide presentation controls'}
            className="inline-flex items-center gap-1.5 rounded-t-[8px] border border-b-0 border-white/15 bg-[#14181E] px-3 py-1 text-[11px] font-medium text-[#B8B4AA] hover:text-[#F4F1EA]"
          >
            {dockCollapsed ? (
              <>
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Show Controls</span>
              </>
            ) : (
              <>
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Hide Controls</span>
              </>
            )}
          </button>
        </div>

        {!dockCollapsed && (
          <div
            data-testid="presentation-dock"
            className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-white/15 bg-[#14181E] px-3 py-2 shadow-lg md:flex-nowrap md:gap-4 md:px-4"
          >
            {/* Beat & Scene stepper controls */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onPrevBeat}
                aria-label="Previous beat"
                className="inline-flex items-center gap-1 rounded-[8px] border border-white/15 bg-[#0B0D10] px-2.5 py-1.5 text-xs font-medium text-[#F4F1EA] hover:border-[#FF5A1F] whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Prev</span>
              </button>

              <button
                type="button"
                onClick={onNextBeat}
                aria-label="Next beat"
                className="inline-flex items-center gap-1 rounded-[8px] bg-[#FF5A1F] px-3 py-1.5 text-xs font-semibold text-[#0B0D10] hover:bg-[#ff713d] whitespace-nowrap shrink-0"
              >
                <span>Next beat</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onSkipScene}
                className="inline-flex items-center gap-1 rounded-[8px] border border-white/15 bg-[#0B0D10] px-2.5 py-1.5 text-xs font-medium text-[#F4F1EA] hover:border-[#FF5A1F] whitespace-nowrap shrink-0"
              >
                <FastForward className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
                <span>Skip scene</span>
              </button>
            </div>

            {/* Active scene & progress readout */}
            <div className="hidden items-center gap-2 text-xs font-mono-id text-[#B8B4AA] lg:flex whitespace-nowrap">
              <span className="text-[#F4F1EA] uppercase">{activeSceneId}</span>
              <span aria-hidden="true">·</span>
              <span className="max-w-[140px] truncate">{activeBeatLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-[#FF5A1F]">{globalProgressStep}%</span>
            </div>

            {/* Quality Tier Segmented Control */}
            <div
              role="group"
              aria-label="Rendering quality tier"
              className="flex items-center gap-0.5 rounded-[8px] border border-white/10 bg-[#0B0D10] p-0.5"
            >
              {tierOptions.map((opt) => {
                const selected = tierPreference === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      if (opt.value === 'static') {
                        setTierPreference('static');
                      } else {
                        if (!motionEnabled) setMotionEnabled(true);
                        setTierPreference(opt.value);
                      }
                    }}
                    aria-pressed={selected}
                    className={`rounded-[6px] px-2 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-[#FF5A1F] text-[#0B0D10]'
                        : 'text-[#B8B4AA] hover:text-[#F4F1EA]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
              <span className="hidden px-2 font-mono-id text-[10px] text-[#B8B4AA] sm:inline">
                ({tier})
              </span>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
