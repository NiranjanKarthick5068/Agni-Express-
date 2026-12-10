import { create } from 'zustand';
import { type AssetId, getStandInAssetIds } from '../assets/manifest';
import { type ChapterId } from '../design/tokens';

export type QualityTier = 'full' | 'lite' | 'static';
export type TierPreference = 'auto' | QualityTier;

/**
 * Non-reactive scroll runtime read directly inside R3F useFrame / demand draws
 * so native scrolling causes ZERO React re-renders per scroll frame.
 */
export const WEBGL_SCENE_IDS = new Set(['s01', 's02', 's14', 's17']);

export const scrollRuntime = {
  activeSceneId: 's01',
  sceneProgress: {
    s01: 0,
    s02: 0,
    sa: 0,
    sb: 0,
    sc: 0,
    sd: 0,
    se: 0,
    sf: 0,
    s03: 0,
    s04: 0,
    s05: 0,
    s06: 0,
    s07: 0,
    s08: 0,
    s09: 0,
    s10: 0,
    s11: 0,
    s12: 0,
    s13: 0,
    sm: 0,
    s14: 0,
    s15: 0,
    s16: 0,
    s17: 0,
  } as Record<string, number>,
  globalProgress: 0,
  invalidateCanvas: null as (() => void) | null,
};

export function setSceneScrollProgress(sceneId: string, progress: number, globalProgress?: number) {
  const clamped = Math.max(0, Math.min(1, progress));
  scrollRuntime.sceneProgress[sceneId] = clamped;
  scrollRuntime.activeSceneId = sceneId;
  if (typeof globalProgress === 'number') {
    scrollRuntime.globalProgress = Math.max(0, Math.min(1, globalProgress));
  }
  if (WEBGL_SCENE_IDS.has(sceneId)) {
    scrollRuntime.invalidateCanvas?.();
  }
}

export interface SceneStoreState {
  activeSceneId: string;
  activeChapter: ChapterId;
  activeBeatIndex: number;
  activeBeatLabel: string;
  globalProgressStep: number; // quantized 0..100 integer to avoid per-pixel React renders
  tier: QualityTier;
  tierPreference: TierPreference;
  motionEnabled: boolean;
  webglAvailable: boolean;
  webglLost: boolean;
  isSoftwareGl: boolean;
  isMobileViewport: boolean;
  debugEnabled: boolean;
  fps: number;
  selectedRoleId: string | null;
  standInAssets: AssetId[];

  setActiveScene: (sceneId: string, chapter: ChapterId) => void;
  setActiveBeat: (beatIndex: number, label: string) => void;
  setGlobalProgressStep: (step: number) => void;
  setTier: (tier: QualityTier) => void;
  setTierPreference: (pref: TierPreference) => void;
  setMotionEnabled: (enabled: boolean) => void;
  setWebglStatus: (available: boolean, lost: boolean, isSoftwareGl?: boolean) => void;
  setMobileViewport: (mobile: boolean) => void;
  setDebugEnabled: (enabled: boolean) => void;
  setFps: (fps: number) => void;
  setSelectedRoleId: (roleId: string | null) => void;
  markAssetStandIn: (assetId: AssetId) => void;
}

export const useSceneStore = create<SceneStoreState>((set) => ({
  activeSceneId: 's01',
  activeChapter: 'Intro',
  activeBeatIndex: 0,
  activeBeatLabel: 'Approach',
  globalProgressStep: 0,
  tier: 'full',
  tierPreference: 'auto',
  motionEnabled: true,
  webglAvailable: true,
  webglLost: false,
  isSoftwareGl: false,
  isMobileViewport: false,
  debugEnabled: false,
  fps: 60,
  selectedRoleId: null,
  standInAssets: getStandInAssetIds(),

  setActiveScene: (activeSceneId, activeChapter) =>
    set((s) => (s.activeSceneId === activeSceneId && s.activeChapter === activeChapter ? s : { activeSceneId, activeChapter })),
  setActiveBeat: (activeBeatIndex, activeBeatLabel) =>
    set((s) => (s.activeBeatIndex === activeBeatIndex && s.activeBeatLabel === activeBeatLabel ? s : { activeBeatIndex, activeBeatLabel })),
  setGlobalProgressStep: (globalProgressStep) =>
    set((s) => (s.globalProgressStep === globalProgressStep ? s : { globalProgressStep })),
  setTier: (tier) => set((s) => (s.tier === tier ? s : { tier })),
  setTierPreference: (tierPreference) => set({ tierPreference }),
  setMotionEnabled: (motionEnabled) => set({ motionEnabled }),
  setWebglStatus: (webglAvailable, webglLost, isSoftwareGl) =>
    set((s) => ({
      webglAvailable,
      webglLost,
      isSoftwareGl: isSoftwareGl ?? s.isSoftwareGl,
    })),
  setMobileViewport: (isMobileViewport) =>
    set((s) => (s.isMobileViewport === isMobileViewport ? s : { isMobileViewport })),
  setDebugEnabled: (debugEnabled) => set({ debugEnabled }),
  setFps: (fps) => set((s) => (s.fps === fps ? s : { fps })),
  setSelectedRoleId: (selectedRoleId) => set({ selectedRoleId }),
  markAssetStandIn: (assetId) =>
    set((s) => (s.standInAssets.includes(assetId) ? s : { standInAssets: [...s.standInAssets, assetId] })),
}));
