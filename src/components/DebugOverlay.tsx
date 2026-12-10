import { useEffect, useState } from 'react';
import { scrollRuntime, useSceneStore } from '../store/sceneStore';

/**
 * Rendered ONLY when ?debug=1 is present in URL query parameters.
 * Reports active scene, local p, global p, FPS, quality tier, GPU mode, and procedural stand-in assets.
 */
export function DebugOverlay() {
  const debugEnabled = useSceneStore((s) => s.debugEnabled);
  const activeSceneId = useSceneStore((s) => s.activeSceneId);
  const activeBeatLabel = useSceneStore((s) => s.activeBeatLabel);
  const tier = useSceneStore((s) => s.tier);
  const isSoftwareGl = useSceneStore((s) => s.isSoftwareGl);
  const fps = useSceneStore((s) => s.fps);
  const standInAssets = useSceneStore((s) => s.standInAssets);

  const [liveP, setLiveP] = useState(0);

  useEffect(() => {
    if (!debugEnabled) return;
    const id = window.setInterval(() => {
      const current = scrollRuntime.sceneProgress[scrollRuntime.activeSceneId] ?? 0;
      setLiveP(current);
    }, 100);
    return () => window.clearInterval(id);
  }, [debugEnabled]);

  if (!debugEnabled) return null;

  return (
    <aside
      data-testid="debug-overlay"
      aria-label="Presentation debug overlay"
      className="fixed top-28 right-4 z-50 w-72 rounded-lg border border-white/15 bg-[#14181E]/95 p-3 font-mono-id text-[11px] text-[#F4F1EA] shadow-2xl backdrop-blur-md md:right-8"
    >
      <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5 font-semibold text-[#FF5A1F]">
        <span>DEBUG OVERLAY (?debug=1)</span>
        <span>{fps} FPS</span>
      </div>
      <dl className="grid grid-cols-2 gap-y-1 text-zinc-400">
        <dt>Scene</dt>
        <dd className="text-right font-semibold text-[#F4F1EA]">{activeSceneId.toUpperCase()} ({activeBeatLabel})</dd>
        <dt>Local p</dt>
        <dd className="text-right font-semibold text-[#FF5A1F]">{liveP.toFixed(3)}</dd>
        <dt>Tier</dt>
        <dd className="text-right text-[#F4F1EA]">{tier}</dd>
        <dt>Renderer</dt>
        <dd className="text-right text-[#F4F1EA]">{isSoftwareGl ? 'Software WebGL' : 'Hardware GPU'}</dd>
      </dl>
      <div className="mt-2.5 border-t border-white/10 pt-2">
        <div className="text-[10px] font-semibold text-[#FFB020]">
          Stand-in Procedural Assets ({standInAssets.length}):
        </div>
        <div className="mt-1 max-h-24 overflow-y-auto text-[10px] leading-relaxed text-zinc-400">
          {standInAssets.join(', ')}
        </div>
      </div>
    </aside>
  );
}
