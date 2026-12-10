import { useCallback, useRef, useState } from 'react';
import { Compass, MessageSquare, RotateCcw, X } from 'lucide-react';
import { BRAND, STORY_SCENES } from '../../design/tokens';
import { ScrollStorySection } from '../../components/ScrollStorySection';
import { useSceneStore } from '../../store/sceneStore';

interface S17EcosystemFinaleProps {
  onReplayStory: () => void;
  onJumpToScene: (sceneId: string, progress: number) => void;
}

/**
 * S17 Ecosystem Finale (Section 5).
 * Headline: "Agni Express. From booking to doorstep, one system."
 * Three interactive buttons: "Replay story", "Explore a module", "Discuss next steps".
 */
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
          className="inline-flex items-center gap-2 rounded-[8px] bg-[#FF5A1F] px-5 py-3 text-sm font-semibold text-[#0B0D10] transition-colors hover:bg-[#ff713d] whitespace-nowrap shrink-0"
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
          className="inline-flex items-center gap-2 rounded-[8px] border border-white/20 bg-[#14181E] px-5 py-3 text-sm font-semibold text-[#F4F1EA] transition-colors hover:border-[#FF5A1F] whitespace-nowrap shrink-0"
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
          className="inline-flex items-center gap-2 rounded-[8px] border border-white/20 bg-[#14181E] px-5 py-3 text-sm font-semibold text-[#F4F1EA] transition-colors hover:border-[#FFB020] whitespace-nowrap shrink-0"
        >
          <MessageSquare className="h-4 w-4 text-[#FFB020]" aria-hidden="true" />
          <span>Discuss next steps</span>
        </button>
      </div>

      {/* Interactive 17-Scene Module Explorer */}
      {moduleDrawerOpen && (
        <div
          data-testid="s17-module-explorer"
          className="pointer-events-auto mt-4 rounded-[14px] border border-[#FF5A1F]/50 bg-[#14181E] p-4 shadow-2xl"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono-id text-xs text-[#FF5A1F]">
              JUMP TO ANY SCENE (S01–S17)
            </span>
            <button
              type="button"
              onClick={() => setModuleDrawerOpen(false)}
              aria-label="Close module explorer"
              className="rounded-[6px] border border-white/10 p-1 text-[#B8B4AA] hover:text-[#F4F1EA]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
            {STORY_SCENES.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setModuleDrawerOpen(false);
                  onJumpToScene(sc.id, 0.04);
                }}
                className="rounded-[8px] border border-white/10 bg-[#0B0D10] px-2.5 py-2 text-left text-xs hover:border-[#FF5A1F]"
              >
                <div className="font-mono-id text-[10px] text-[#FF5A1F]">{sc.code}</div>
                <div className="mt-0.5 truncate font-medium text-[#F4F1EA]">{sc.title}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Placeholder Contact & Discovery Panel */}
      {contactOpen && (
        <div
          data-testid="s17-contact-panel"
          className="pointer-events-auto mt-4 max-w-xl rounded-[14px] border border-[#FFB020]/50 bg-[#14181E] p-5 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="font-mono-id text-xs text-[#FFB020]">
                NEXT STEPS · {BRAND.demoBadgeText}
              </div>
              <h3 className="mt-1 font-display text-lg font-bold text-[#F4F1EA]">
                Ready to tailor {BRAND.wordmark} for production launch
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setContactOpen(false)}
              aria-label="Close contact panel"
              className="rounded-[6px] border border-white/10 p-1 text-[#B8B4AA] hover:text-[#F4F1EA]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <dl className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
            <div className="rounded-[8px] bg-[#0B0D10] p-2.5">
              <dt className="font-mono-id text-[10px] text-[#B8B4AA]">BRAND ASSETS &amp; LOGO</dt>
              <dd className="mt-0.5 text-[#F4F1EA]">{BRAND.logoPath} ({BRAND.tbdToken})</dd>
            </div>
            <div className="rounded-[8px] bg-[#0B0D10] p-2.5">
              <dt className="font-mono-id text-[10px] text-[#B8B4AA]">DELIVERY SLAs &amp; TARIFFS</dt>
              <dd className="mt-0.5 text-[#FFB020]">{BRAND.tbdToken}</dd>
            </div>
            <div className="rounded-[8px] bg-[#0B0D10] p-2.5">
              <dt className="font-mono-id text-[10px] text-[#B8B4AA]">3D BLENDER GLB SWAP</dt>
              <dd className="mt-0.5 text-[#F4F1EA]">13 assets via docs/BLENDER_ASSET_SPEC.md</dd>
            </div>
            <div className="rounded-[8px] bg-[#0B0D10] p-2.5">
              <dt className="font-mono-id text-[10px] text-[#B8B4AA]">PROJECT CONTACT</dt>
              <dd className="mt-0.5 text-[#FFB020]">{BRAND.tbdToken}</dd>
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
        <div className="space-y-6">
          <div className="text-xs font-mono-id text-[#FF5A1F]">S17 / CLOSE · ECOSYSTEM FINALE</div>
          <h2 className="headline-hero text-[#F4F1EA]">
            Agni Express. From booking to doorstep, one system.
          </h2>
          <p className="max-w-2xl text-sm text-[#B8B4AA]">
            Web workspaces, Flutter mobile apps, hub floor scanners, and real-time corridor logistics united around one parcel record.
          </p>
          {renderActionsAndPanels()}
        </div>
      }
    >
      <p className="sr-only">
        3D ecosystem finale platform showing the Agni Express hero parcel surrounded by the web laptop, customer and rider phones, courier van, and logistics hub joined by glowing routes.
      </p>

      <div className="flex h-full w-full flex-col justify-between px-5 pt-[124px] pb-[122px] md:px-12 md:pt-28 md:pb-24">
        <div className="max-w-2xl">
          <div className="mb-2 font-mono-id text-xs text-[#FF5A1F]">
            S17 / CLOSE · ECOSYSTEM FINALE
          </div>
          <h2 className="headline-scene text-[#F4F1EA]">
            Agni Express. From booking to doorstep, one system.
          </h2>
        </div>

        <div className="w-full max-w-4xl">{renderActionsAndPanels()}</div>
      </div>
    </ScrollStorySection>
  );
}
