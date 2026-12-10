import { useCallback, useRef, useState } from 'react';
import { AlertTriangle, ArrowRight, RotateCcw } from 'lucide-react';
import { evaluateS15Exceptions, S15_EXCEPTION_CASES } from '../choreographyFull';
import { ScrollStorySection } from '../../components/ScrollStorySection';
import { StatusChip } from '../../components/StatusChip';
import { useSceneStore } from '../../store/sceneStore';

interface S15ExceptionsProps {
  onJumpToBeat: (sceneId: string, progress: number) => void;
}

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
        <div key={ex.id} className="rounded-xl border border-white/10 bg-[#14181E] p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-id text-xs font-semibold text-[#FF5A1F]">{ex.shipmentId}</span>
            <StatusChip status={ex.exceptionStatus} compact />
          </div>
          <h3 className="font-display text-base font-bold text-[#F4F1EA]">{ex.title}</h3>
          <dl className="space-y-1.5 text-xs">
            <div>
              <dt className="text-[11px] font-medium text-zinc-500">Trigger</dt>
              <dd className="text-zinc-300">{ex.trigger}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-zinc-500">Who Acts</dt>
              <dd className="text-zinc-300">{ex.whoActs}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-zinc-500">Next Status</dt>
              <dd className="mt-0.5"><StatusChip status={ex.nextStatus} compact /></dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-zinc-500">Customer Communication</dt>
              <dd className="font-medium text-[#FFB020]">{ex.customerTold}</dd>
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
            <p className="text-xs font-medium text-[#E5484D]">Section 15 · Exception Handling · 5 Recovery Flows</p>
            <h2 className="mt-1 headline-scene font-bold text-[#F4F1EA]">
              When delivery goes off-script, the system stays in control.
            </h2>
          </div>
          {renderFiveCards()}
        </div>
      }
    >
      <div className="pointer-events-auto flex h-full w-full flex-col justify-between overflow-y-auto bg-[#0B0D10] px-4 pt-[124px] pb-[118px] md:px-10 md:pt-24 md:pb-24">
        <div className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col gap-4 min-h-0">
          <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-medium text-[#E5484D]">
                Section 15 · Exceptions · Case {activeIndex + 1} of 5
              </p>
              <h2 className="mt-0.5 font-display text-2xl font-bold text-[#F4F1EA] md:text-3xl">
                Every exception has a tracked owner and next state.
              </h2>
            </div>

            <div className="flex flex-wrap gap-1 rounded-lg border border-white/10 bg-[#14181E] p-1">
              {S15_EXCEPTION_CASES.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => {
                    setManualIdx(ex.index);
                    onJumpToBeat('s15', ex.index / 5 + 0.04);
                  }}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-medium whitespace-nowrap ${
                    ex.index === activeIndex
                      ? 'bg-[#FF5A1F] text-[#0B0D10] font-semibold'
                      : 'text-zinc-400 hover:text-[#F4F1EA]'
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
            <div className="grid flex-1 gap-5 lg:grid-cols-12 min-h-0">
              {/* Dark SVG Corridor Exception Map */}
              <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#14181E] p-5 lg:col-span-7">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-zinc-300">Corridor Map · <span className="font-mono-id text-[#F4F1EA]">{activeCase.shipmentId}</span></span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#E5484D]">
                    {activeCase.reverseRoute ? <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> : <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />}
                    {activeCase.exceptionStatus}
                  </span>
                </div>

                <svg viewBox="0 0 600 260" className="my-2 h-full max-h-[270px] w-full rounded-lg border border-white/10 bg-[#0B0D10]" role="img" aria-label={`Top-down corridor map illustrating ${activeCase.title}`}>
                  <g stroke="rgba(244,241,234,0.05)" strokeWidth="1">
                    {[65, 130, 195].map((y) => <line key={y} x1="0" y1={y} x2="600" y2={y} />)}
                    {[120, 240, 360, 480].map((x) => <line key={x} x1={x} y1="0" x2={x} y2="260" />)}
                  </g>

                  <path d="M 70 140 L 210 140 L 370 110 L 530 140" fill="none" stroke="rgba(244,241,234,0.16)" strokeWidth="4" />

                  {activeCase.reverseRoute ? (
                    <path
                      d="M 530 140 L 370 110 L 210 140 L 70 140"
                      fill="none"
                      stroke="#FFB020"
                      strokeWidth="4.5"
                      strokeDasharray="10 6"
                    />
                  ) : (
                    <path d="M 70 140 L 210 140 L 370 110 L 530 140" fill="none" stroke="#FF5A1F" strokeWidth="3.5" />
                  )}

                  {[
                    { x: 70, y: 140, label: 'Sender (CHN)', active: activeIndex === 0 || activeIndex === 2 },
                    { x: 210, y: 140, label: 'Origin Hub', active: activeIndex === 3 },
                    { x: 370, y: 110, label: 'Trichy Transit', active: activeIndex === 4 },
                    { x: 530, y: 140, label: 'Receiver (CBE)', active: activeIndex === 1 || activeIndex === 2 },
                  ].map((node) => (
                    <g key={node.label}>
                      {node.active && (
                        <circle cx={node.x} cy={node.y} r="22" fill="rgba(229,72,77,0.18)" stroke="#E5484D" strokeWidth="1.8" />
                      )}
                      <circle cx={node.x} cy={node.y} r="8" fill={node.active ? '#E5484D' : '#FF5A1F'} />
                      <text x={node.x} y={node.y + 32} textAnchor="middle" fill="#D4D4D8" fontSize="11" fontWeight="600" fontFamily="DM Sans, sans-serif">
                        {node.label}
                      </text>
                    </g>
                  ))}
                </svg>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <StatusChip status={activeCase.fromStatus} />
                  <ArrowRight className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                  <StatusChip status={activeCase.exceptionStatus} />
                  <ArrowRight className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                  <StatusChip status={activeCase.nextStatus} />
                  {activeCase.ticketId && (
                    <span className="ml-auto font-mono-id text-xs font-medium text-[#FFB020]">
                      Ticket {activeCase.ticketId}
                    </span>
                  )}
                </div>
              </div>

              {/* 4 Mandatory Structured Exception Facts */}
              <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#14181E] p-5 lg:col-span-5">
                <div className="space-y-4">
                  <div>
                    <div className="text-xs font-semibold text-[#E5484D]">Exception Playbook</div>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#F4F1EA]">
                      {activeCase.title}
                    </h3>
                  </div>

                  <dl className="divide-y divide-white/10 border-t border-white/10 text-sm">
                    <div className="py-3">
                      <dt className="text-xs font-medium text-zinc-500">1. Trigger</dt>
                      <dd className="mt-1 text-zinc-200">{activeCase.trigger}</dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-xs font-medium text-zinc-500">2. Responsible Owner</dt>
                      <dd className="mt-1 text-zinc-200">{activeCase.whoActs}</dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-xs font-medium text-zinc-500">3. Next Status</dt>
                      <dd className="mt-1.5"><StatusChip status={activeCase.nextStatus} /></dd>
                    </div>
                    <div className="pt-3">
                      <dt className="text-xs font-medium text-[#FFB020]">4. Customer Notification</dt>
                      <dd className="mt-1 text-zinc-200">{activeCase.customerTold}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </ScrollStorySection>
  );
}
