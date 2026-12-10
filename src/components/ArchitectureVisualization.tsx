import { useState } from 'react';
import {
  evaluateS16Architecture,
  S16_ARCH_EDGES,
  S16_ARCH_NODES,
  S16_REPLAY_CHAIN,
  type ArchNodeDef,
} from '../scenes/choreographyFull';

interface ArchitectureVisualizationProps {
  p: number;
  isStatic?: boolean;
  isMobile?: boolean;
  forceReplay?: boolean;
}

export function ArchitectureVisualization({
  p,
  isStatic = false,
  isMobile = false,
  forceReplay = false,
}: ArchitectureVisualizationProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('backend-api');

  const effP = isStatic ? 1 : p;
  const ev = evaluateS16Architecture(effP);
  const replayOn = forceReplay || ev.replayActive;

  const nodeMap = new Map<string, ArchNodeDef>(S16_ARCH_NODES.map((n) => [n.id, n]));
  const selectedNode = nodeMap.get(selectedNodeId) ?? S16_ARCH_NODES[2];
  const connectedEdges = S16_ARCH_EDGES.filter(
    (e) => e.from === selectedNode.id || e.to === selectedNode.id,
  );

  return (
    <div className="space-y-4">
      {!isMobile && (
        <div className="rounded-xl border border-white/10 bg-[#14181E] p-4">
          <svg
            viewBox="0 0 1160 470"
            className="h-auto max-h-[360px] w-full rounded-lg border border-white/10 bg-[#0B0D10]"
            role="img"
            aria-label="Proposed architecture diagram organized from Clients to API, Services, and Data"
          >
            <g stroke="rgba(244,241,234,0.05)" strokeWidth="1">
              {[94, 188, 282, 376].map((y) => <line key={y} x1="0" y1={y} x2="1160" y2={y} />)}
              {[290, 580, 870].map((x) => <line key={x} x1={x} y1="0" x2={x} y2="470" />)}
            </g>

            {[
              { x: 135, title: 'Clients' },
              { x: 435, title: 'API Gateway' },
              { x: 735, title: 'Core Services' },
              { x: 1025, title: 'Data & Reports' },
            ].map((col) => (
              <text
                key={col.title}
                x={col.x}
                y="26"
                textAnchor="middle"
                fill="#A1A6B2"
                fontSize="12"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {col.title}
              </text>
            ))}

            {(() => {
              const posMap: Record<string, { x: number; y: number }> = {
                'web-clients': { x: 135, y: 135 },
                'mobile-clients': { x: 135, y: 345 },
                'backend-api': { x: 435, y: 235 },
                auth: { x: 735, y: 80 },
                tracking: { x: 735, y: 185 },
                notifications: { x: 735, y: 295 },
                maps: { x: 735, y: 405 },
                database: { x: 1025, y: 175 },
                reporting: { x: 1025, y: 325 },
              };
              const labelPos: Record<string, { x: number; y: number }> = {
                e1: { x: 285, y: 168 },
                e2: { x: 285, y: 282 },
                e3: { x: 575, y: 135 },
                e4: { x: 585, y: 204 },
                e5: { x: 882, y: 162 },
                e6: { x: 735, y: 240 },
                e7: { x: 435, y: 345 },
                e8: { x: 1025, y: 250 },
                e9: { x: 580, y: 318 },
                e10: { x: 880, y: 242 },
              };

              return (
                <>
                  {S16_ARCH_EDGES.map((edge) => {
                    const from = posMap[edge.from];
                    const to = posMap[edge.to];
                    if (!from || !to) return null;
                    const visible = isStatic || effP >= edge.appearAt;
                    const isHighlighted =
                      selectedNode.id === edge.from ||
                      selectedNode.id === edge.to ||
                      (replayOn && edge.replayStep !== undefined);
                    const d =
                      edge.id === 'e7'
                        ? `M ${from.x} ${from.y + 18} Q 435 375 ${to.x + 84} ${to.y + 10}`
                        : `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
                    return (
                      <path
                        key={edge.id}
                        d={d}
                        fill="none"
                        opacity={visible ? 1 : 0.14}
                        stroke={isHighlighted ? '#FF5A1F' : 'rgba(244,241,234,0.2)'}
                        strokeWidth={isHighlighted ? 2.2 : 1.3}
                        strokeDasharray={replayOn && edge.replayStep ? '6 4' : undefined}
                      />
                    );
                  })}

                  {S16_ARCH_NODES.map((node) => {
                    const pos = posMap[node.id] ?? { x: node.x, y: node.y };
                    const visible = isStatic || effP >= node.appearAt;
                    const isSel = selectedNode.id === node.id;
                    return (
                      <g
                        key={node.id}
                        transform={`translate(${pos.x - 88}, ${pos.y - 26})`}
                        opacity={visible ? 1 : 0.25}
                        role="button"
                        tabIndex={0}
                        aria-label={`${node.label}: ${node.role}`}
                        onClick={() => setSelectedNodeId(node.id)}
                        onFocus={() => setSelectedNodeId(node.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedNodeId(node.id);
                          }
                        }}
                        style={{ cursor: 'pointer' }}
                      >
                        <rect
                          width="176"
                          height="52"
                          rx="8"
                          fill={isSel ? '#FF5A1F' : '#14181E'}
                          stroke={isSel ? '#FF5A1F' : 'rgba(244,241,234,0.18)'}
                          strokeWidth={isSel ? 2 : 1.2}
                        />
                        <text
                          x="88"
                          y="22"
                          textAnchor="middle"
                          fill={isSel ? '#0B0D10' : '#F4F1EA'}
                          fontSize="12"
                          fontWeight="600"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                        >
                          {node.label}
                        </text>
                        <text
                          x="88"
                          y="38"
                          textAnchor="middle"
                          fill={isSel ? '#231610' : '#8F96A3'}
                          fontSize="10"
                          fontFamily="DM Sans, sans-serif"
                        >
                          {node.layer}
                        </text>
                      </g>
                    );
                  })}

                  {S16_ARCH_EDGES.map((edge) => {
                    const visible = isStatic || effP >= edge.appearAt;
                    const isHighlighted =
                      selectedNode.id === edge.from ||
                      selectedNode.id === edge.to ||
                      (replayOn && edge.replayStep !== undefined);
                    if (!visible || !isHighlighted) return null;
                    const lp = labelPos[edge.id];
                    if (!lp) return null;
                    const shortLabel = edge.label.length > 22 ? `${edge.label.slice(0, 20)}…` : edge.label;
                    const boxW = Math.max(92, shortLabel.length * 6.4 + 14);
                    return (
                      <g key={`${edge.id}-lbl`} transform={`translate(${lp.x - boxW / 2}, ${lp.y - 10})`}>
                        <rect
                          width={boxW}
                          height="20"
                          rx="4"
                          fill="#14181E"
                          stroke="rgba(255,90,31,0.45)"
                          strokeWidth="1"
                        />
                        <text
                          x={boxW / 2}
                          y="13.5"
                          textAnchor="middle"
                          fill="#F4F1EA"
                          fontSize="9.5"
                          fontWeight="500"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {shortLabel}
                        </text>
                      </g>
                    );
                  })}
                </>
              );
            })()}
          </svg>
        </div>
      )}

      {isMobile && (
        <div className="grid grid-cols-1 gap-2">
          {S16_ARCH_NODES.map((node) => (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedNodeId(node.id)}
              className={`rounded-lg border p-3 text-left text-xs ${
                selectedNode.id === node.id
                  ? 'border-[#FF5A1F] bg-[#14181E]'
                  : 'border-white/10 bg-[#14181E]/60'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-semibold text-[#FF5A1F]">
                <span>{node.layer}</span>
                <span className="text-[#F4F1EA]">{node.label}</span>
              </div>
              <div className="mt-1 text-zinc-400">{node.role}</div>
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="rounded-xl border border-white/10 bg-[#14181E] p-4 lg:col-span-6">
          <div className="text-xs font-semibold text-[#FF5A1F]">
            Selected Node · {selectedNode.label} ({selectedNode.layer})
          </div>
          <p className="mt-1 text-xs leading-relaxed text-zinc-300">{selectedNode.role}</p>
          <p className="mt-2.5 text-xs text-zinc-500">
            Connections: <span className="text-zinc-200">{connectedEdges.map((ed) => ed.label).join(' · ')}</span>
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#14181E] p-4 lg:col-span-6">
          <div className="text-xs font-semibold text-[#2FBF71]">
            Hub Scan Replay Pulse (End-to-End Flow)
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px]">
            {S16_REPLAY_CHAIN.map((step, idx) => {
              const lit = replayOn && (forceReplay || idx <= ev.replayStepIndex);
              return (
                <span
                  key={step}
                  className={`rounded-md border px-2 py-1 font-medium ${
                    lit
                      ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#0B0D10] font-semibold'
                      : 'border-white/10 bg-[#0B0D10] text-zinc-400'
                  }`}
                >
                  {idx + 1}. {step}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {isStatic && (
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#14181E] p-4">
          <div className="mb-2 text-xs font-semibold text-[#F4F1EA]">Architecture Connections Table</div>
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/10 text-[11px] font-semibold text-zinc-400">
              <tr>
                <th className="py-2 pr-3">From</th>
                <th className="py-2 pr-3">To</th>
                <th className="py-2">Connection &amp; Data Flow</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {S16_ARCH_EDGES.map((ed) => (
                <tr key={ed.id}>
                  <td className="py-2 pr-3 font-medium text-[#F4F1EA]">{nodeMap.get(ed.from)?.label}</td>
                  <td className="py-2 pr-3 font-medium text-[#F4F1EA]">{nodeMap.get(ed.to)?.label}</td>
                  <td className="py-2 text-zinc-400">{ed.label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
