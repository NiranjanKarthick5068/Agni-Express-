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

/**
 * Accessible SVG Technical Architecture diagram (Section 13).
 * Left-to-right layers: Clients -> API -> Services -> Data.
 * Every node is focusable/clickable and states its role + labelled connections.
 */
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
    <div className="space-y-3">
      {/* Desktop / Tablet Left-to-Right Accessible SVG Diagram */}
      {!isMobile && (
        <div className="rounded-[14px] border border-white/10 bg-[#14181E] p-3.5">
          <svg
            viewBox="0 0 1160 470"
            className="h-auto max-h-[360px] w-full rounded-[10px] bg-[#0B0D10]"
            role="img"
            aria-label="Proposed architecture diagram organized from Clients to API, Services, and Data"
          >
            {/* Faint architectural depth grid */}
            <g stroke="rgba(244,241,234,0.05)" strokeWidth="1">
              {[94, 188, 282, 376].map((y) => <line key={y} x1="0" y1={y} x2="1160" y2={y} />)}
              {[290, 580, 870].map((x) => <line key={x} x1={x} y1="0" x2={x} y2="470" />)}
            </g>

            {/* Layer Column Headers */}
            {[
              { x: 135, title: 'CLIENTS' },
              { x: 435, title: 'API GATEWAY' },
              { x: 735, title: 'CORE SERVICES' },
              { x: 1025, title: 'DATA & REPORTS' },
            ].map((col) => (
              <text
                key={col.title}
                x={col.x}
                y="26"
                textAnchor="middle"
                fill="#B8B4AA"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
              >
                {col.title}
              </text>
            ))}

            {/* Labelled Connections with Explicit Non-Overlapping Label Pills */}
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
                  {/* Pass 1: Lines underneath */}
                  {S16_ARCH_EDGES.map((edge) => {
                    const from = posMap[edge.from];
                    const to = posMap[edge.to];
                    if (!from || !to) return null;
                    const visible = isStatic || effP >= edge.appearAt;
                    const isHighlighted =
                      selectedNode.id === edge.from ||
                      selectedNode.id === edge.to ||
                      (replayOn && edge.replayStep !== undefined);
                    // Route e7 (notifications -> mobile-clients) along a clean bottom curve
                    const d =
                      edge.id === 'e7'
                        ? `M ${from.x} ${from.y + 18} Q 435 375 ${to.x + 84} ${to.y + 10}`
                        : `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
                    return (
                      <path
                        key={edge.id}
                        d={d}
                        fill="none"
                        opacity={visible ? 1 : 0.08}
                        stroke={isHighlighted ? '#FF5A1F' : 'rgba(244,241,234,0.25)'}
                        strokeWidth={isHighlighted ? 2.4 : 1.4}
                        strokeDasharray={replayOn && edge.replayStep ? '6 4' : undefined}
                      />
                    );
                  })}

                  {/* Pass 2: Focusable Interactive Nodes */}
                  {S16_ARCH_NODES.map((node) => {
                    const pos = posMap[node.id] ?? { x: node.x, y: node.y };
                    const visible = isStatic || effP >= node.appearAt;
                    const isSel = selectedNode.id === node.id;
                    return (
                      <g
                        key={node.id}
                        transform={`translate(${pos.x - 88}, ${pos.y - 26})`}
                        opacity={visible ? 1 : 0.14}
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
                          rx="10"
                          fill={isSel ? '#1C222B' : '#14181E'}
                          stroke={isSel ? '#FF5A1F' : 'rgba(244,241,234,0.22)'}
                          strokeWidth={isSel ? 2.2 : 1.2}
                        />
                        <text
                          x="88"
                          y="22"
                          textAnchor="middle"
                          fill="#F4F1EA"
                          fontSize="12"
                          fontWeight="600"
                          fontFamily="Space Grotesk, sans-serif"
                        >
                          {node.label}
                        </text>
                        <text
                          x="88"
                          y="38"
                          textAnchor="middle"
                          fill={isSel ? '#FF5A1F' : '#B8B4AA'}
                          fontSize="10"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {node.layer}
                        </text>
                      </g>
                    );
                  })}

                  {/* Pass 3: Crisp Non-Overlapping Edge Label Pills on Top */}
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
                    const boxW = Math.max(88, shortLabel.length * 6.4 + 14);
                    return (
                      <g key={`${edge.id}-lbl`} transform={`translate(${lp.x - boxW / 2}, ${lp.y - 10})`}>
                        <rect
                          width={boxW}
                          height="20"
                          rx="5"
                          fill="#0B0D10"
                          stroke="rgba(255,176,32,0.45)"
                          strokeWidth="1"
                        />
                        <text
                          x={boxW / 2}
                          y="13.5"
                          textAnchor="middle"
                          fill="#FFB020"
                          fontSize="9.5"
                          fontFamily="JetBrains Mono, monospace"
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

      {/* Mobile Vertical Layered Node List */}
      {isMobile && (
        <div className="grid grid-cols-1 gap-2">
          {S16_ARCH_NODES.map((node) => (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedNodeId(node.id)}
              className={`rounded-[10px] border p-3 text-left text-xs ${
                selectedNode.id === node.id
                  ? 'border-[#FF5A1F] bg-[#1C222B]'
                  : 'border-white/10 bg-[#14181E]'
              }`}
            >
              <div className="flex items-center justify-between font-mono-id text-[10px] text-[#FF5A1F]">
                <span>{node.layer}</span>
                <span>{node.label}</span>
              </div>
              <div className="mt-1 text-[#B8B4AA]">{node.role}</div>
            </button>
          ))}
        </div>
      )}

      {/* Selected Node Role Inspector + Live Hub Scan Replay Chain */}
      <div className="grid gap-3 lg:grid-cols-12">
        <div className="rounded-[12px] border border-[#FF5A1F]/40 bg-[#14181E] p-3.5 lg:col-span-6">
          <div className="font-mono-id text-[11px] text-[#FF5A1F]">
            SELECTED NODE · {selectedNode.label.toUpperCase()} ({selectedNode.layer})
          </div>
          <p className="mt-1 text-xs text-[#F4F1EA]">{selectedNode.role}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {connectedEdges.map((ed) => (
              <span
                key={ed.id}
                className="rounded-[6px] border border-white/10 bg-[#0B0D10] px-2 py-0.5 font-mono-id text-[10px] text-[#FFB020]"
              >
                {ed.label}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-[12px] border border-white/10 bg-[#14181E] p-3.5 lg:col-span-6">
          <div className="font-mono-id text-[11px] text-[#2FBF71]">
            HUB SCAN REPLAY PULSE (END-TO-END FLOW)
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[10px] font-mono-id">
            {S16_REPLAY_CHAIN.map((step, idx) => {
              const lit = replayOn && (forceReplay || idx <= ev.replayStepIndex);
              return (
                <span
                  key={step}
                  className={`rounded-[6px] border px-2 py-1 ${
                    lit
                      ? 'border-[#FF5A1F] bg-[#FF5A1F] font-bold text-[#0B0D10]'
                      : 'border-white/10 bg-[#0B0D10] text-[#B8B4AA]'
                  }`}
                >
                  {idx + 1}. {step}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Static Connection Reference Table */}
      {isStatic && (
        <div className="overflow-x-auto rounded-[12px] border border-white/10 bg-[#14181E] p-4">
          <div className="mb-2 font-mono-id text-xs text-[#FFB020]">ARCHITECTURE CONNECTIONS TABLE</div>
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/10 font-mono-id text-[10px] text-[#B8B4AA]">
              <tr>
                <th className="py-1.5 pr-3">From</th>
                <th className="py-1.5 pr-3">To</th>
                <th className="py-1.5">Connection &amp; Data Flow</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {S16_ARCH_EDGES.map((ed) => (
                <tr key={ed.id}>
                  <td className="py-1.5 pr-3 font-medium text-[#F4F1EA]">{nodeMap.get(ed.from)?.label}</td>
                  <td className="py-1.5 pr-3 font-medium text-[#F4F1EA]">{nodeMap.get(ed.to)?.label}</td>
                  <td className="py-1.5 font-mono-id text-[#B8B4AA]">{ed.label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
