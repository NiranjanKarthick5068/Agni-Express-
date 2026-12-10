import { useCallback, useRef, useState } from 'react';
import { AlertTriangle, ArrowRight, RotateCcw } from 'lucide-react';
import { evaluateS15Exceptions, S15_EXCEPTION_CASES } from '../choreographyFull';
import { ScrollStorySection } from '../../components/ScrollStorySection';
import { StatusChip } from '../../components/StatusChip';
import { useSceneStore } from '../../store/sceneStore';

interface S15ExceptionsProps {
  onJumpToBeat: (sceneId: string, progress: number) => void;
}

/**
 * S15 Exceptions (Section 5).
 * Top-down flattened SVG corridor map + 5 equal beats showing:
 * Trigger, Who acts, Next status, and What the customer is told.
 */
export function S15Exceptions({ onJumpToBeat }: S15ExceptionsProps) {
  const [stepP, setStepP] = useState(0);
  const [manualIdx, setManualIdx] = useState<number | null>(null);
  const lastStepRef = useRef(-1);
  const lastIdxRef = useRef(-1);

  const tier = useSceneStore((s) => s.tier);
  const setActiveBeat = useSceneStore((s) => s.setActiveBeat);

  const handleProgress = useCallback(
    (p: number) => {
      const q = Math.round(p * 30) / 30;
      if (lastStepRef.current !== q) {
        lastStepRef.current = q;
        setStepP(q);
        setManualIdx(null);
      }
      const ev = evaluateS15Exceptions(p);
      if (lastIdxRef.current !== ev.caseIndex) {
        lastIdxRef.current = ev.caseIndex;
        setActiveBeat(ev.caseIndex, ev.activeCase.title);
      }
    },
    [setActiveBeat],
  );

  const ev = evaluateS15Exceptions(stepP);
  const activeIndex = manualIdx ?? ev.caseIndex;
  const activeCase = S15_EXCEPTION_CASES[activeIndex] ?? S15_EXCEPTION_CASES[0];
  const isLiteOrStatic = tier === 'lite' || tier === 'static';

  const renderFiveCards = () => (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {S15_EXCEPTION_CASES.map((ex) => (
        <div key={ex.id} className="rounded-[12px] border border-white/10 bg-[#14181E] p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-id text-xs text-[#FF5A1F]">{ex.shipmentId}</span>
            <StatusChip status={ex.exceptionStatus} compact />
          </div>
          <h3 className="font-display text-lg font-bold text-[#F4F1EA]">{ex.title}</h3>
          <dl className="space-y-1.5 text-xs">
            <div>
              <dt className="font-mono-id text-[10px] text-[#B8B4AA]">TRIGGER</dt>
              <dd className="text-[#F4F1EA]">{ex.trigger}</dd>
            </div>
            <div>
              <dt className="font-mono-id text-[10px] text-[#B8B4AA]">WHO ACTS</dt>
              <dd className="text-[#F4F1EA]">{ex.whoActs}</dd>
            </div>
            <div>
              <dt className="font-mono-id text-[10px] text-[#B8B4AA]">NEXT STATUS</dt>
              <dd className="mt-0.5"><StatusChip status={ex.nextStatus} compact /></dd>
            </div>
            <div>
              <dt className="font-mono-id text-[10px] text-[#B8B4AA]">CUSTOMER TOLD</dt>
              <dd className="text-[#FFB020]">{ex.customerTold}</dd>
            </div>
          </dl>
        </div>
      ))}
    </div>
  );

  return (
    <ScrollStorySection
      sceneId="s15"
      chapter="Journey"
      lengthVh={180}
      ariaLabel="Scene S15: Exception workflows and recovery paths"
      onProgress={handleProgress}
      staticContent={
        <div className="space-y-6">
          <div>
            <div className="text-xs font-mono-id text-[#E5484D]">S15 / EXCEPTIONS · 5 RECOVERY FLOWS</div>
            <h2 className="mt-1 headline-scene text-[#F4F1EA]">
              When delivery goes off-script, the system stays in control.
            </h2>
          </div>
          {renderFiveCards()}
        </div>
      }
    >
      <div className="pointer-events-auto flex h-full w-full flex-col justify-between overflow-y-auto bg-[#0B0D10] px-4 pt-[124px] pb-[118px] md:px-10 md:pt-24 md:pb-24">
        <div className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col gap-4 min-h-0">
          {/* Header + 5 Clickable Exception Pills */}
          <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="text-xs font-mono-id text-[#E5484D]">
                S15 / EXCEPTIONS · CASE {activeIndex + 1} OF 5
              </div>
              <h2 className="mt-0.5 font-display text-2xl font-bold text-[#F4F1EA] md:text-4xl">
                Every exception has a tracked owner and next state.
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {S15_EXCEPTION_CASES.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => {
                    setManualIdx(ex.index);
                    onJumpToBeat('s15', ex.index / 5 + 0.04);
                  }}
                  className={`rounded-[6px] border px-2.5 py-1 text-[11px] font-medium whitespace-nowrap ${
                    ex.index === activeIndex
                      ? 'border-[#E5484D] bg-[#E5484D] text-white'
                      : 'border-white/15 bg-[#14181E] text-[#B8B4AA] hover:text-[#F4F1EA]'
                  }`}
                >
                  {ex.index + 1}. {ex.title}
                </button>
              ))}
            </div>
          </div>

          {isLiteOrStatic ? (
            <div className="overflow-y-auto pr-1">{renderFiveCards()}</div>
          ) : (
            <div className="grid flex-1 gap-4 lg:grid-cols-12 min-h-0">
              {/* Flattened Top-Down SVG Corridor Exception Map */}
              <div className="flex flex-col justify-between rounded-[14px] border border-white/10 bg-[#14181E] p-4 lg:col-span-7">
                <div className="flex items-center justify-between text-xs font-mono-id">
                  <span className="text-[#B8B4AA]">TOP-DOWN CORRIDOR MAP · {activeCase.shipmentId}</span>
                  <span className="inline-flex items-center gap-1.5 text-[#E5484D]">
                    {activeCase.reverseRoute ? <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> : <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />}
                    {activeCase.exceptionStatus}
                  </span>
                </div>

                <svg viewBox="0 0 600 260" className="my-2 h-full max-h-[270px] w-full rounded-[10px] bg-[#0B0D10]" role="img" aria-label={`Top-down corridor map illustrating ${activeCase.title}`}>
                  {/* Subtle top-down grid */}
                  <g stroke="rgba(244,241,234,0.06)" strokeWidth="1">
                    {[65, 130, 195].map((y) => <line key={y} x1="0" y1={y} x2="600" y2={y} />)}
                    {[120, 240, 360, 480].map((x) => <line key={x} x1={x} y1="0" x2={x} y2="260" />)}
                  </g>

                  {/* Base Corridor */}
                  <path d="M 70 140 L 210 140 L 370 110 L 530 140" fill="none" stroke="rgba(244,241,234,0.18)" strokeWidth="4" />

                  {/* Active Exception Route Overlay (reverse amber line for Return, red pulse for Lost/Damaged) */}
                  {activeCase.reverseRoute ? (
                    <path
                      d="M 530 140 L 370 110 L 210 140 L 70 140"
                      fill="none"
                      stroke="#FFB020"
                      strokeWidth="5"
                      strokeDasharray="10 6"
                    />
                  ) : (
                    <path d="M 70 140 L 210 140 L 370 110 L 530 140" fill="none" stroke="#FF5A1F" strokeWidth="4" />
                  )}

                  {/* Corridor Nodes */}
                  {[
                    { x: 70, y: 140, label: 'SENDER (CHN)', active: activeIndex === 0 || activeIndex === 2 },
                    { x: 210, y: 140, label: 'ORIGIN HUB', active: activeIndex === 3 },
                    { x: 370, y: 110, label: 'TRICHY TRANSIT', active: activeIndex === 4 },
                    { x: 530, y: 140, label: 'RECEIVER (CBE)', active: activeIndex === 1 || activeIndex === 2 },
                  ].map((node) => (
                    <g key={node.label}>
                      {node.active && (
                        <circle cx={node.x} cy={node.y} r="24" fill="rgba(229,72,77,0.22)" stroke="#E5484D" strokeWidth="2" />
                      )}
                      <circle cx={node.x} cy={node.y} r="9" fill={node.active ? '#E5484D' : '#F4F1EA'} />
                      <text x={node.x} y={node.y + 34} textAnchor="middle" fill="#B8B4AA" fontSize="11" fontFamily="JetBrains Mono, monospace">
                        {node.label}
                      </text>
                    </g>
                  ))}
                </svg>

                {/* State Transition Bar */}
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <StatusChip status={activeCase.fromStatus} />
                  <ArrowRight className="h-3.5 w-3.5 text-[#B8B4AA]" aria-hidden="true" />
                  <StatusChip status={activeCase.exceptionStatus} />
                  <ArrowRight className="h-3.5 w-3.5 text-[#B8B4AA]" aria-hidden="true" />
                  <StatusChip status={activeCase.nextStatus} />
                  {activeCase.ticketId && (
                    <span className="ml-auto rounded-[6px] border border-[#FFB020]/40 bg-[#FFB020]/10 px-2 py-0.5 font-mono-id text-[11px] text-[#FFB020]">
                      Ticket {activeCase.ticketId}
                    </span>
                  )}
                </div>
              </div>

              {/* 4 Mandatory Structured Exception Facts */}
              <div className="flex flex-col justify-between rounded-[14px] border border-[#E5484D]/40 bg-[#14181E] p-5 lg:col-span-5">
                <div className="space-y-4">
                  <div>
                    <div className="font-mono-id text-xs text-[#E5484D]">EXCEPTION PLAYBOOK</div>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#F4F1EA]">
                      {activeCase.title}
                    </h3>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="rounded-[10px] border border-white/10 bg-[#0B0D10] p-3">
                      <div className="font-mono-id text-[10px] text-[#B8B4AA]">1. TRIGGER</div>
                      <div className="mt-1 text-[#F4F1EA]">{activeCase.trigger}</div>
                    </div>
                    <div className="rounded-[10px] border border-white/10 bg-[#0B0D10] p-3">
                      <div className="font-mono-id text-[10px] text-[#B8B4AA]">2. WHO ACTS</div>
                      <div className="mt-1 text-[#F4F1EA]">{activeCase.whoActs}</div>
                    </div>
                    <div className="rounded-[10px] border border-white/10 bg-[#0B0D10] p-3">
                      <div className="font-mono-id text-[10px] text-[#B8B4AA]">3. NEXT STATUS</div>
                      <div className="mt-1.5"><StatusChip status={activeCase.nextStatus} /></div>
                    </div>
                    <div className="rounded-[10px] border border-[#FFB020]/35 bg-[#FFB020]/10 p-3">
                      <div className="font-mono-id text-[10px] text-[#FFB020]">4. WHAT CUSTOMER IS TOLD</div>
                      <div className="mt-1 text-[#F4F1EA]">{activeCase.customerTold}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </ScrollStorySection>
  );
}
