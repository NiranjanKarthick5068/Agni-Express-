import { useCallback, useRef, useState } from 'react';
import { Compass, MessageSquare, RotateCcw, X } from 'lucide-react';
import { BRAND, STORY_SCENES } from '../../design/tokens';
import { ScrollStorySection } from '../../components/ScrollStorySection';
import { AgniLogo } from '../../components/BrandLogos';
import { useSceneStore } from '../../store/sceneStore';

interface S17EcosystemFinaleProps {
  onReplayStory: () => void;
  onJumpToScene: (sceneId: string, progress: number) => void;
}

export function S17EcosystemFinale({
  onReplayStory,
  onJumpToScene,
}: S17EcosystemFinaleProps) {
  const [moduleDrawerOpen, setModuleDrawerOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const lastReportedRef = useRef(false);
  const setActiveBeat = useSceneStore((s) => s.setActiveBeat);

  const handleProgress = useCallback(
    () => {
      if (!lastReportedRef.current) {
        lastReportedRef.current = true;
        setActiveBeat(0, 'Ecosystem Finale');
      }
    },
    [setActiveBeat],
  );

  const renderActionsAndPanels = () => (
    <>
      <div className="pointer-events-auto flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onReplayStory}
          className="inline-flex items-center gap-2 rounded-md bg-[#FF5A1F] px-5 py-2.5 text-sm font-semibold text-[#0B0D10] transition-colors hover:bg-[#ff6e3a] whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Replay story</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setContactOpen(false);
            setModuleDrawerOpen((v) => !v);
          }}
          className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#14181E]/95 px-5 py-2.5 text-sm font-semibold text-[#F4F1EA] transition-colors hover:border-[#FF5A1F]/60 whitespace-nowrap shrink-0"
        >
          <Compass className="h-4 w-4 text-[#FF5A1F]" aria-hidden="true" />
          <span>Explore a module</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setModuleDrawerOpen(false);
            setContactOpen((v) => !v);
          }}
          className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#14181E]/95 px-5 py-2.5 text-sm font-semibold text-[#F4F1EA] transition-colors hover:border-[#FF5A1F]/60 whitespace-nowrap shrink-0"
        >
          <MessageSquare className="h-4 w-4 text-[#FFB020]" aria-hidden="true" />
          <span>Discuss next steps</span>
        </button>
      </div>

      {moduleDrawerOpen && (
        <div
          data-testid="s17-module-explorer"
          className="pointer-events-auto mt-4 rounded-xl border border-white/12 bg-[#14181E]/95 p-4 shadow-2xl backdrop-blur-md"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold text-[#F4F1EA]">
              Jump to Any Section (S01–S17 · Plan SA–SF · Manager SM)
            </span>
            <button
              type="button"
              onClick={() => setModuleDrawerOpen(false)}
              aria-label="Close module explorer"
              className="rounded-md border border-white/10 p-1 text-zinc-400 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="grid max-h-[40vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-3 lg:grid-cols-6">
            {STORY_SCENES.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setModuleDrawerOpen(false);
                  onJumpToScene(sc.id, 0.04);
                }}
                className="rounded-md border border-white/10 bg-[#0B0D10] px-2.5 py-2 text-left text-xs hover:border-[#FF5A1F]"
              >
                <div className="font-mono-id text-[10px] font-semibold text-[#FF5A1F]">{sc.code}</div>
                <div className="mt-0.5 truncate font-medium text-[#F4F1EA]">{sc.title}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {contactOpen && (
        <div
          data-testid="s17-contact-panel"
          className="pointer-events-auto mt-4 max-w-xl rounded-xl border border-white/12 bg-[#14181E]/95 p-5 shadow-2xl backdrop-blur-md"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-xs font-medium text-zinc-400">
                Next Steps · {BRAND.demoBadgeText}
              </div>
              <h3 className="mt-1 font-display text-lg font-bold text-[#F4F1EA]">
                Ready to tailor {BRAND.wordmark} for production launch
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setContactOpen(false)}
              aria-label="Close contact panel"
              className="rounded-md border border-white/10 p-1 text-zinc-400 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <dl className="mt-3 grid gap-2.5 text-xs sm:grid-cols-2">
            <div className="rounded-lg bg-[#0B0D10] p-2.5">
              <dt className="text-[11px] font-medium text-zinc-500">Brand Assets &amp; Logo</dt>
              <dd className="mt-0.5 font-medium text-[#F4F1EA]">{BRAND.logoPath}</dd>
            </div>
            <div className="rounded-lg bg-[#0B0D10] p-2.5">
              <dt className="text-[11px] font-medium text-zinc-500">Delivery SLAs &amp; Tariffs</dt>
              <dd className="mt-0.5 font-mono-id font-medium text-[#FFB020]">{BRAND.tbdToken}</dd>
            </div>
            <div className="rounded-lg bg-[#0B0D10] p-2.5">
              <dt className="text-[11px] font-medium text-zinc-500">3D Blender GLB Swap</dt>
              <dd className="mt-0.5 font-medium text-[#F4F1EA]">13 assets via docs/BLENDER_ASSET_SPEC.md</dd>
            </div>
            <div className="rounded-lg bg-[#0B0D10] p-2.5">
              <dt className="text-[11px] font-medium text-zinc-500">Project Contact</dt>
              <dd className="mt-0.5 font-mono-id font-medium text-[#FFB020]">{BRAND.tbdToken}</dd>
            </div>
          </dl>
        </div>
      )}
    </>
  );

  return (
    <ScrollStorySection
      sceneId="s17"
      chapter="Close"
      lengthVh={120}
      ariaLabel="Scene S17: Agni Express ecosystem finale"
      onProgress={handleProgress}
      staticContent={
        <div className="space-y-5">
          <AgniLogo size="md" showWordmark subtitle="Tiruchengode HQ · Connected Logistics" />
          <h2 className="headline-hero font-bold text-[#F4F1EA]">
            Agni Express. From booking to doorstep, one system.
          </h2>
          <p className="max-w-2xl text-sm text-zinc-400">
            Web workspaces, mobile applications, hub floor scanners, and corridor logistics united around one parcel record.
          </p>
          {renderActionsAndPanels()}
        </div>
      }
    >
      <p className="sr-only">
        3D ecosystem finale platform showing the Agni Express hero parcel surrounded by the web laptop, customer and rider phones, courier van, and logistics hub joined by routes.
      </p>

      <div className="flex h-full w-full flex-col justify-between px-5 pt-[124px] pb-[122px] md:px-12 md:pt-28 md:pb-24">
        <div className="max-w-2xl space-y-3">
          <AgniLogo size="md" showWordmark subtitle="Section 17 · Close" />
          <h2 className="headline-scene font-bold text-[#F4F1EA]">
            Agni Express. From booking to doorstep, one system.
          </h2>
        </div>

        <div className="w-full max-w-4xl">{renderActionsAndPanels()}</div>
      </div>
    </ScrollStorySection>
  );
}
