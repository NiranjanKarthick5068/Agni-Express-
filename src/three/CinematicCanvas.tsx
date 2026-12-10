import { Suspense, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { useSceneStore, WEBGL_SCENE_IDS } from '../store/sceneStore';
import { StudioEnvironment } from './StudioEnvironment';
import { OpeningEcosystem3D } from './OpeningEcosystem3D';
import { LogisticsJourney3D } from './LogisticsJourney3D';
import { EcosystemFinale3D } from './EcosystemFinale3D';

function MountedWebGLCanvas({
  activeSceneId,
  isLite,
  isSoftwareGl,
  isMobileViewport,
}: {
  activeSceneId: string;
  isLite: boolean;
  isSoftwareGl: boolean;
  isMobileViewport: boolean;
}) {
  const setWebglStatus = useSceneStore((s) => s.setWebglStatus);
  const activeRef = useRef(true);
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    activeRef.current = true;
    return () => {
      activeRef.current = false;
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, []);

  const dpr: number | [number, number] = isSoftwareGl
    ? 1
    : isMobileViewport
      ? [1, 1.5]
      : [1, 2];

  const is3DSceneActive = WEBGL_SCENE_IDS.has(activeSceneId);
  const keepOpeningMounted = activeSceneId === 's01' || activeSceneId === 's02' || activeSceneId === 'sa';

  return (
    <div
      data-testid="cinematic-canvas-container"
      data-3d-active={is3DSceneActive ? 'true' : 'false'}
      className={`fixed inset-0 z-0 transition-opacity duration-200 ${
        is3DSceneActive ? 'visible opacity-100 pointer-events-auto' : 'invisible opacity-0 pointer-events-none'
      }`}
      aria-hidden="true"
    >
      <Canvas
        frameloop="demand"
        dpr={dpr}
        shadows={!isSoftwareGl && !isLite}
        camera={{ position: [0, 0.4, 5], fov: 35, near: 0.1, far: 110 }}
        gl={{
          antialias: !isSoftwareGl,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
        onCreated={({ gl }) => {
          const dom = gl.domElement;
          const handleLost = (e: Event) => {
            if (!activeRef.current) return;
            e.preventDefault();
            setWebglStatus(true, true);
          };
          const handleRestored = () => {
            if (!activeRef.current) return;
            setWebglStatus(true, false);
          };
          dom.addEventListener('webglcontextlost', handleLost, false);
          dom.addEventListener('webglcontextrestored', handleRestored, false);
          cleanupRef.current = () => {
            dom.removeEventListener('webglcontextlost', handleLost, false);
            dom.removeEventListener('webglcontextrestored', handleRestored, false);
          };
        }}
      >
        <Suspense fallback={null}>
          <StudioEnvironment castShadows={!isSoftwareGl && !isLite} />
          {keepOpeningMounted && (
            <OpeningEcosystem3D
              isLite={isLite}
              isSoftwareGl={isSoftwareGl}
              visible={activeSceneId === 's01' || activeSceneId === 's02'}
            />
          )}
          {activeSceneId === 's14' && <LogisticsJourney3D isLite={isLite} />}
          {activeSceneId === 's17' && <EcosystemFinale3D isLite={isLite} />}
        </Suspense>
      </Canvas>
    </div>
  );
}

/**
 * Single fixed WebGL canvas serving all 3D scenes on demand (frameloop="demand").
 * Unmounts cleanly when tier === 'static' or WebGL is unavailable/lost.
 */
export function CinematicCanvas() {
  const tier = useSceneStore((s) => s.tier);
  const activeSceneId = useSceneStore((s) => s.activeSceneId);
  const isSoftwareGl = useSceneStore((s) => s.isSoftwareGl);
  const isMobileViewport = useSceneStore((s) => s.isMobileViewport);

  if (tier === 'static') {
    return null;
  }

  return (
    <MountedWebGLCanvas
      activeSceneId={activeSceneId}
      isLite={tier === 'lite'}
      isSoftwareGl={isSoftwareGl}
      isMobileViewport={isMobileViewport}
    />
  );
}
