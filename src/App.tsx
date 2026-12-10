import { useCallback, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CHAPTERS, STORY_SCENES, type ChapterId } from './design/tokens';
import { S01_BEATS, S02_BEATS } from './scenes/choreography';
import {
  S10_BEATS,
  S11_CUSTOMER_SCREENS,
  S12_RIDER_SCREENS,
  S13_HUB_SCREENS,
  S14_STATUS_STAGES,
  S15_EXCEPTION_CASES,
} from './scenes/choreographyFull';
import { useQualityTierSync } from './hooks/useQualityTier';
import { scrollRuntime, setSceneScrollProgress, useSceneStore } from './store/sceneStore';
import { CinematicCanvas } from './three/CinematicCanvas';
import { PresentationNavigation } from './components/PresentationNavigation';
import { DebugOverlay } from './components/DebugOverlay';
import { S01OpeningParcel } from './scenes/s01/S01OpeningParcel';
import { S02BusinessIntro } from './scenes/s02/S02BusinessIntro';
import { BusinessStrategyScenes } from './scenes/business/BusinessStrategyScenes';
import { WebWorkspaceScenes } from './scenes/web/WebWorkspaceScenes';
import { MobileAppScenes } from './scenes/mobile/MobileAppScenes';
import { SM_MANAGER_SCREENS } from './ui/mobile/ManagerAppScreens';
import { S14LogisticsJourney } from './scenes/s14/S14LogisticsJourney';
import { S15Exceptions } from './scenes/s15/S15Exceptions';
import { S16Architecture } from './scenes/s16/S16Architecture';
import { S17EcosystemFinale } from './scenes/s17/S17EcosystemFinale';

gsap.registerPlugin(ScrollTrigger);

interface BeatBookmark {
  sceneId: string;
  progress: number;
}

const ALL_STORY_BOOKMARKS: BeatBookmark[] = [
  ...S01_BEATS.map((b) => ({ sceneId: 's01', progress: Math.min(0.98, b.start + 0.03) })),
  ...S02_BEATS.map((b) => ({ sceneId: 's02', progress: Math.min(0.96, b.start + 0.04) })),
  ...[0.05, 0.52].map((progress) => ({ sceneId: 'sa', progress })),
  ...[0.05, 0.52].map((progress) => ({ sceneId: 'sb', progress })),
  ...[0.05, 0.52].map((progress) => ({ sceneId: 'sc', progress })),
  ...[0.05, 0.52].map((progress) => ({ sceneId: 'sd', progress })),
  ...[0.05, 0.52].map((progress) => ({ sceneId: 'se', progress })),
  ...[0.05, 0.52].map((progress) => ({ sceneId: 'sf', progress })),
  ...[0.04, 0.25, 0.52, 0.88].map((progress) => ({ sceneId: 's03', progress })),
  ...[0.04, 0.36, 0.62, 0.93].map((progress) => ({ sceneId: 's04', progress })),
  ...[0.04, 0.28, 0.52, 0.78].map((progress) => ({ sceneId: 's05', progress })),
  ...[0.04, 0.22, 0.4, 0.56, 0.72, 0.88].map((progress) => ({ sceneId: 's06', progress })),
  ...[0.04, 0.28, 0.55, 0.82].map((progress) => ({ sceneId: 's07', progress })),
  ...[0.04, 0.38, 0.62, 0.82].map((progress) => ({ sceneId: 's08', progress })),
  ...[0.04, 0.42, 0.76].map((progress) => ({ sceneId: 's09', progress })),
  ...S10_BEATS.map((b) => ({ sceneId: 's10', progress: Math.min(0.97, b.start + 0.03) })),
  ...S11_CUSTOMER_SCREENS.map((s) => ({ sceneId: 's11', progress: Math.min(0.98, s.start + 0.02) })),
  ...S12_RIDER_SCREENS.map((s) => ({ sceneId: 's12', progress: Math.min(0.98, s.start + 0.02) })),
  ...S13_HUB_SCREENS.map((s) => ({ sceneId: 's13', progress: Math.min(0.98, s.start + 0.03) })),
  ...SM_MANAGER_SCREENS.map((s) => ({ sceneId: 'sm', progress: Math.min(0.98, s.start + 0.03) })),
  ...S14_STATUS_STAGES.map((st) => ({ sceneId: 's14', progress: Math.min(0.98, st.start + 0.02) })),
  ...S15_EXCEPTION_CASES.map((ex) => ({ sceneId: 's15', progress: ex.index / 5 + 0.04 })),
  ...[0.05, 0.35, 0.68, 0.96].map((progress) => ({ sceneId: 's16', progress })),
  { sceneId: 's17', progress: 0.45 },
];

export default function App() {
  useQualityTierSync();

  const tier = useSceneStore((s) => s.tier);
  const activeSceneId = useSceneStore((s) => s.activeSceneId);

  // Single coordinated ScrollTrigger refresh on mount, tier change, fonts load, and resize
  useEffect(() => {
    let resizeTimer = 0;
    const initTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);

    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 160);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    return () => {
      window.clearTimeout(initTimer);
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
    };
  }, [tier]);

  // Scroll smoothly to any scene + normalized local progress (purely driving native scroll)
  const jumpToSceneProgress = useCallback((sceneId: string, progress: number) => {
    const clamped = Math.max(0, Math.min(1, progress));
    const triggers = ScrollTrigger.getAll();
    const match = triggers.find((t) => (t.trigger as HTMLElement | null)?.id === sceneId);
    const meta = STORY_SCENES.find((s) => s.id === sceneId);

    if (match) {
      const targetY = match.start + (match.end - match.start) * clamped;
      window.scrollTo({ top: Math.round(targetY), behavior: 'smooth' });
      setSceneScrollProgress(sceneId, clamped);
      if (meta) {
        useSceneStore.getState().setActiveScene(meta.id, meta.chapter);
      }
      window.history.replaceState(null, '', `#${sceneId}`);
      return;
    }

    // Static tier or direct anchor fallback
    const el = document.getElementById(sceneId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (meta) {
        useSceneStore.getState().setActiveScene(meta.id, meta.chapter);
      }
      window.history.replaceState(null, '', `#${sceneId}`);
    }
  }, []);

  // Support deep link hashes (#s01 .. #s17) on initial load
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (!hash) return;
    const timer = window.setTimeout(() => {
      jumpToSceneProgress(hash, 0.03);
    }, 280);
    return () => window.clearTimeout(timer);
  }, [jumpToSceneProgress]);

  const handleJumpChapter = useCallback(
    (chapter: ChapterId) => {
      const entry = CHAPTERS.find((c) => c.id === chapter);
      if (!entry) return;
      jumpToSceneProgress(entry.firstSceneId, 0.03);
    },
    [jumpToSceneProgress],
  );

  const findCurrentBookmarkIndex = useCallback(() => {
    const scene = scrollRuntime.activeSceneId || 's01';
    const p = scrollRuntime.sceneProgress[scene] ?? 0;
    let best = 0;
    let bestDist = Infinity;
    ALL_STORY_BOOKMARKS.forEach((bm, idx) => {
      if (bm.sceneId !== scene) return;
      const d = Math.abs(bm.progress - p);
      if (d < bestDist) {
        bestDist = d;
        best = idx;
      }
    });
    return best;
  }, []);

  const handleNextBeat = useCallback(() => {
    const idx = findCurrentBookmarkIndex();
    const next = ALL_STORY_BOOKMARKS[Math.min(ALL_STORY_BOOKMARKS.length - 1, idx + 1)];
    jumpToSceneProgress(next.sceneId, next.progress);
  }, [findCurrentBookmarkIndex, jumpToSceneProgress]);

  const handlePrevBeat = useCallback(() => {
    const idx = findCurrentBookmarkIndex();
    const prev = ALL_STORY_BOOKMARKS[Math.max(0, idx - 1)];
    jumpToSceneProgress(prev.sceneId, prev.progress);
  }, [findCurrentBookmarkIndex, jumpToSceneProgress]);

  const handleSkipScene = useCallback(() => {
    const idx = STORY_SCENES.findIndex((s) => s.id === activeSceneId);
    const nextScene = STORY_SCENES[(idx + 1) % STORY_SCENES.length];
    jumpToSceneProgress(nextScene.id, 0.04);
  }, [activeSceneId, jumpToSceneProgress]);

  const handleReplayStory = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSceneScrollProgress('s01', 0, 0);
    useSceneStore.getState().setActiveScene('s01', 'Intro');
    window.history.replaceState(null, '', '#s01');
  }, []);

  return (
    <div
      data-tier={tier}
      data-active-scene={activeSceneId}
      className="relative min-h-screen bg-[#0B0D10] text-[#F4F1EA]"
    >
      <a href="#story-main" className="skip-link">
        Skip to story content
      </a>

      {/* Single Fixed Shared 3D WebGL Canvas (S01/S02, S14, S17; paused on DOM scenes) */}
      <CinematicCanvas />

      {/* Presentation Navigation, Chapter Bar, Motion/Tier Controls */}
      <PresentationNavigation
        onJumpChapter={handleJumpChapter}
        onPrevBeat={handlePrevBeat}
        onNextBeat={handleNextBeat}
        onSkipScene={handleSkipScene}
      />

      {/* Complete 17-Scene Scroll-Driven Story (Phases 1–4: S01–S17) */}
      <main id="story-main" className="relative z-10">
        {/* Phase 1: Intro (S01–S02) */}
        <S01OpeningParcel onJumpToBeat={jumpToSceneProgress} />
        <S02BusinessIntro onJumpToBeat={jumpToSceneProgress} />

        {/* Business Plan & Tiruchengode Operations Strategy (Scenes A–F) */}
        <BusinessStrategyScenes onJumpToBeat={jumpToSceneProgress} />

        {/* Phase 2: Web Experience (S03–S09) */}
        <WebWorkspaceScenes onJumpToBeat={jumpToSceneProgress} />

        {/* Phase 3: Mobile Experience (S10–S13) */}
        <MobileAppScenes onJumpToBeat={jumpToSceneProgress} />

        {/* Phase 4: Logistics Journey, Exceptions, Architecture & Finale (S14–S17) */}
        <S14LogisticsJourney onJumpToBeat={jumpToSceneProgress} />
        <S15Exceptions onJumpToBeat={jumpToSceneProgress} />
        <S16Architecture onJumpToBeat={jumpToSceneProgress} />
        <S17EcosystemFinale
          onReplayStory={handleReplayStory}
          onJumpToScene={jumpToSceneProgress}
        />
      </main>

      {/* Debug Telemetry Overlay (visible only with ?debug=1) */}
      <DebugOverlay />
    </div>
  );
}
