import { useEffect, useState } from 'react';
import { ASSET_MANIFEST, type AssetId, type AssetManifestEntry } from './manifest';
import { useSceneStore } from '../store/sceneStore';

export interface LoadedAssetResult {
  entry: AssetManifestEntry;
  source: 'glb' | 'procedural';
  glbUrl: string | null;
}

const loggedFallbacks = new Set<string>();

/**
 * Resolves an asset from ASSET_MANIFEST. When a GLB path is configured, verifies reachability;
 * if null or unavailable, cleanly resolves to the procedural stand-in and logs once.
 */
export function useAsset(id: AssetId): LoadedAssetResult {
  const isMobileViewport = useSceneStore((s) => s.isMobileViewport);
  const markAssetStandIn = useSceneStore((s) => s.markAssetStandIn);
  const entry = ASSET_MANIFEST[id];
  const candidateUrl = isMobileViewport && entry.glbMobile ? entry.glbMobile : entry.glb;

  const [source, setSource] = useState<'glb' | 'procedural'>(candidateUrl ? 'glb' : 'procedural');

  useEffect(() => {
    if (!candidateUrl) {
      setSource('procedural');
      markAssetStandIn(id);
      return;
    }

    let cancelled = false;
    fetch(candidateUrl, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        if (res.ok) {
          setSource('glb');
        } else {
          throw new Error(`HTTP ${res.status}`);
        }
      })
      .catch(() => {
        if (cancelled) return;
        if (!loggedFallbacks.has(id)) {
          loggedFallbacks.add(id);
          console.info(`[Agni Express] GLB unavailable for "${id}", using procedural stand-in.`);
        }
        setSource('procedural');
        markAssetStandIn(id);
      });

    return () => {
      cancelled = true;
    };
  }, [candidateUrl, id, markAssetStandIn]);

  return {
    entry,
    source,
    glbUrl: source === 'glb' ? candidateUrl : null,
  };
}
