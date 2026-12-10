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
import { AgniLogo } from './BrandLogos';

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
      {/* Sleek Obsidian Top Bar: Agni Express Logo — Chapter Links — Motion Control */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0B0D10]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-6 px-4 md:gap-8 md:px-8">
          <a
            href="#s01"
            onClick={(e) => {
              e.preventDefault();
              onJumpChapter('Intro');
            }}
            aria-label="Agni Express Home"
            className="shrink-0 focus-visible:outline-none"
          >
            <AgniLogo size="sm" showWordmark />
          </a>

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
                      ? 'text-[#F4F1EA] font-semibold'
                      : 'text-zinc-400 hover:text-[#F4F1EA]'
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

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setMotionEnabled(!motionEnabled)}
              aria-pressed={!motionEnabled}
              className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#14181E] px-3 py-1.5 text-xs font-medium text-[#F4F1EA] transition-colors hover:border-[#FF5A1F]/60 whitespace-nowrap shrink-0"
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

        {/* Mobile Chapter Navigation */}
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
                className={`relative py-0.5 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#F4F1EA] font-semibold'
                    : 'text-zinc-400 hover:text-[#F4F1EA]'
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

        {/* Subtle Hairline Scroll Progress Bar */}
        <div className="h-[2px] w-full bg-white/5" aria-hidden="true">
          <div
            className="h-full bg-[#FF5A1F] transition-[width] duration-150"
            style={{ width: `${globalProgressStep}%` }}
          />
        </div>
      </header>

      {/* Quiet Presentation Data Notice (subtle obsidian chip, top-right on desktop) */}
      <div
        role="note"
        data-testid="demo-data-badge"
        className="fixed top-16 right-8 z-40 hidden rounded-md border border-white/10 bg-[#14181E]/90 px-2.5 py-1 text-[11px] font-medium text-zinc-400 backdrop-blur-md md:block"
      >
        {BRAND.demoBadgeText}
      </div>

      {/* Collapsible Bottom Presentation Dock */}
      <div className="fixed bottom-3 left-1/2 z-50 w-[min(860px,94vw)] -translate-x-1/2">
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setDockCollapsed((c) => !c)}
            aria-expanded={!dockCollapsed}
            aria-label={dockCollapsed ? 'Show presentation controls' : 'Hide presentation controls'}
            className="inline-flex items-center gap-1.5 rounded-t-md border border-b-0 border-white/10 bg-[#14181E]/95 px-3 py-1 text-[11px] font-medium text-zinc-400 hover:text-[#F4F1EA]"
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
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/12 bg-[#14181E]/95 px-3 py-2 shadow-2xl backdrop-blur-md md:flex-nowrap md:gap-4 md:px-4"
          >
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onPrevBeat}
                aria-label="Previous beat"
                className="inline-flex items-center gap-1 rounded-md border border-white/12 bg-[#0B0D10] px-2.5 py-1.5 text-xs font-medium text-zinc-300 hover:border-white/25 hover:text-white whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Prev</span>
              </button>

              <button
                type="button"
                onClick={onNextBeat}
                aria-label="Next beat"
                className="inline-flex items-center gap-1 rounded-md bg-[#FF5A1F] px-3 py-1.5 text-xs font-semibold text-[#0B0D10] hover:bg-[#ff6e3a] whitespace-nowrap shrink-0"
              >
                <span>Next beat</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onSkipScene}
                className="inline-flex items-center gap-1 rounded-md border border-white/12 bg-[#0B0D10] px-2.5 py-1.5 text-xs font-medium text-zinc-300 hover:border-white/25 hover:text-white whitespace-nowrap shrink-0"
              >
                <FastForward className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
                <span>Skip scene</span>
              </button>
            </div>

            <div className="hidden items-center gap-2 text-xs text-zinc-400 lg:flex whitespace-nowrap">
              <span className="font-mono-id font-semibold text-[#F4F1EA] uppercase">{activeSceneId}</span>
              <span aria-hidden="true">·</span>
              <span className="max-w-[155px] truncate text-zinc-400">{activeBeatLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-id font-medium text-[#FF5A1F] tabular-nums">{globalProgressStep}%</span>
            </div>

            <div
              role="group"
              aria-label="Rendering quality tier"
              className="hidden items-center gap-0.5 rounded-md border border-white/10 bg-[#0B0D10] p-0.5 sm:flex"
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
                    className={`rounded px-2 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-[#1F2630] text-[#F4F1EA]'
                        : 'text-zinc-500 hover:text-zinc-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
              <span className="hidden px-2 font-mono-id text-[10px] text-zinc-500 sm:inline">
                ({tier})
              </span>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
