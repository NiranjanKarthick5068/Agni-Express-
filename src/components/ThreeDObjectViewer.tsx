import { type AssetId } from '../assets/manifest';
import { useAsset } from '../assets/useAsset';

interface ThreeDObjectViewerProps {
  assetId: AssetId;
  clipProgress?: number;
  className?: string;
}

/**
 * Manifest-backed inspector badge / metadata readout for any 3D asset ID,
 * confirming live GLB vs procedural stand-in state.
 */
export function ThreeDObjectViewer({ assetId, clipProgress = 0, className = '' }: ThreeDObjectViewerProps) {
  const { entry, source } = useAsset(assetId);

  return (
    <div
      className={`rounded-[12px] border border-white/10 bg-[#14181E] p-3 text-xs text-[#F4F1EA] ${className}`}
      data-asset-id={assetId}
      data-asset-source={source}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-display font-semibold tracking-tight">{entry.label}</span>
        <span className="font-mono-id text-[11px] text-[#FFB020]">
          {source === 'glb' ? 'GLB' : 'Procedural stand-in'}
        </span>
      </div>
      <p className="mt-1 text-[11px] leading-relaxed text-[#B8B4AA]">{entry.description}</p>
      <div className="mt-2 flex items-center justify-between text-[11px] font-mono-id text-[#B8B4AA]">
        <span>Nodes: {entry.nodes.length}</span>
        <span>Scrub: {Math.round(clipProgress * 100)}%</span>
      </div>
    </div>
  );
}
