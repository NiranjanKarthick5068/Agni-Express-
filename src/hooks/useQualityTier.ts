import { useEffect } from 'react';
import { type QualityTier, useSceneStore } from '../store/sceneStore';

export function detectWebGLAndSoftware(): { available: boolean; isSoftwareGl: boolean } {
  if (typeof document === 'undefined') {
    return { available: true, isSoftwareGl: false };
  }
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      return { available: false, isSoftwareGl: true };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { available: true, isSoftwareGl };
  } catch {
    return { available: false, isSoftwareGl: true };
  }
}

export function resolveQualityTier(params: {
  tierPreference: 'auto' | QualityTier;
  motionEnabled: boolean;
  prefersReducedMotion: boolean;
  webglAvailable: boolean;
  webglLost: boolean;
  isMobileViewport: boolean;
  deviceMemoryGb: number | undefined;
}): QualityTier {
  if (!params.motionEnabled || params.prefersReducedMotion || !params.webglAvailable || params.webglLost) {
    return 'static';
  }
  if (params.tierPreference !== 'auto') {
    return params.tierPreference;
  }
  if (params.isMobileViewport) {
    return 'lite';
  }
  if (typeof params.deviceMemoryGb === 'number' && params.deviceMemoryGb <= 4) {
    return 'lite';
  }
  return 'full';
}

export function useQualityTierSync() {
  const tierPreference = useSceneStore((s) => s.tierPreference);
  const motionEnabled = useSceneStore((s) => s.motionEnabled);
  const webglAvailable = useSceneStore((s) => s.webglAvailable);
  const webglLost = useSceneStore((s) => s.webglLost);
  const isMobileViewport = useSceneStore((s) => s.isMobileViewport);
  const setTier = useSceneStore((s) => s.setTier);
  const setMotionEnabled = useSceneStore((s) => s.setMotionEnabled);
  const setWebglStatus = useSceneStore((s) => s.setWebglStatus);
  const setMobileViewport = useSceneStore((s) => s.setMobileViewport);
  const setDebugEnabled = useSceneStore((s) => s.setDebugEnabled);

  useEffect(() => {
    const { available, isSoftwareGl } = detectWebGLAndSoftware();
    setWebglStatus(available, false, isSoftwareGl);

    const params = new URLSearchParams(window.location.search);
    if (params.get('debug') === '1') {
      setDebugEnabled(true);
    }

    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMq.matches) {
      setMotionEnabled(false);
    }
    const handleReducedChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMotionEnabled(false);
    };
    reducedMq.addEventListener('change', handleReducedChange);

    const updateViewport = () => {
      setMobileViewport(window.innerWidth < 768);
    };
    updateViewport();
    window.addEventListener('resize', updateViewport);

    return () => {
      reducedMq.removeEventListener('change', handleReducedChange);
      window.removeEventListener('resize', updateViewport);
    };
  }, [setDebugEnabled, setMobileViewport, setMotionEnabled, setWebglStatus]);

  useEffect(() => {
    const reducedMq = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const deviceMemoryGb =
      typeof navigator !== 'undefined' ? (navigator as Navigator & { deviceMemory?: number }).deviceMemory : undefined;

    const next = resolveQualityTier({
      tierPreference,
      motionEnabled,
      prefersReducedMotion: reducedMq && !motionEnabled,
      webglAvailable,
      webglLost,
      isMobileViewport,
      deviceMemoryGb,
    });
    setTier(next);
  }, [tierPreference, motionEnabled, webglAvailable, webglLost, isMobileViewport, setTier]);
}
