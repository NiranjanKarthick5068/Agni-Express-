import { useState } from 'react';
import { AlertOctagon, Download, MapPin, RefreshCw, Truck } from 'lucide-react';
import { DEMO_RIDERS, DEMO_SHIPMENTS, getDemoMetrics } from '../../data/demo';
import { rangeProgress } from '../../scenes/choreography';
import { StatusChip } from '../../components/StatusChip';

interface OperationsManagerUIProps {
  p: number;
  isStatic: boolean;
}

export function OperationsManagerUI({ p, isStatic }: OperationsManagerUIProps) {
  const metrics = getDemoMetrics();
  const [manualReattempt, setManualReattempt] = useState(false);
  const [manualExport, setManualExport] = useState(false);

  const effP = isStatic ? 0.96 : p;
  const riderProgress = isStatic ? 0.78 : rangeProgress(effP, 0.45, 0.75);
  const reattemptAssigned = manualReattempt || effP >= 0.8;
  const reportExported = manualExport || effP >= 0.92;

  const riderX = 44 + riderProgress * 224;

  return (
    <div className="min-h-[430px] space-y-4 bg-[#10141A] p-4 text-[#F4F1EA]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <div className="font-display text-base font-bold text-[#F4F1EA]">Operations Dispatch Console</div>
          <div className="text-xs text-zinc-400">Live Corridor Balancing · {metrics.activeRiders} of {metrics.totalRiders} riders active</div>
        </div>
        <button
          type="button"
          onClick={() => setManualExport(true)}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#14181E] px-3 py-1.5 text-xs font-medium text-[#F4F1EA] hover:border-[#FF5A1F]"
        >
          <Download className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
          <span>{reportExported ? 'Shift CSV Exported' : 'Export Shift Report'}</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <div className="rounded-lg border border-white/10 bg-[#14181E] px-3 py-2">
          <div className="text-[11px] text-zinc-500">Today’s Ledger</div>
          <div className="font-display text-lg font-bold tabular-nums text-[#F4F1EA]">{metrics.totalShipments}</div>
        </div>
        <div className="rounded-lg border border-white/10 bg-[#14181E] px-3 py-2">
          <div className="text-[11px] text-zinc-500">Active Corridor</div>
          <div className="font-display text-lg font-bold tabular-nums text-blue-400">{metrics.inTransitCount}</div>
        </div>
        <div className="rounded-lg border border-white/10 bg-[#14181E] px-3 py-2">
          <div className="text-[11px] text-zinc-500">Delivered</div>
          <div className="font-display text-lg font-bold tabular-nums text-[#2FBF71]">{metrics.deliveredCount}</div>
        </div>
        <div className="rounded-lg border border-white/10 bg-[#14181E] px-3 py-2">
          <div className="text-[11px] text-zinc-500">Exceptions Open</div>
          <div className="font-display text-lg font-bold tabular-nums text-[#E5484D]">{metrics.exceptionCount}</div>
        </div>
      </div>

      <div className="grid gap-2 rounded-lg border border-white/10 bg-[#14181E] p-2.5 text-[11px] sm:grid-cols-2">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-zinc-300">
          <span className="font-semibold text-zinc-500">Parcel Sources (Demo):</span>
          <span className="font-mono-id text-[10px] font-semibold text-[#FF5A1F]">Ch1 Subcontract · 10</span>
          <span className="font-mono-id text-[10px] font-semibold text-[#FFB020]">Ch2 Marketplace · 6</span>
          <span className="font-mono-id text-[10px] font-semibold text-[#2FBF71]">Ch3 Own Local · 6</span>
          <span className="font-mono-id text-[10px] font-semibold text-blue-400">Ch4 3rd-Party · 4</span>
        </div>
        <div className="flex flex-wrap items-center justify-start gap-2 text-[11px] text-zinc-400 sm:justify-end">
          <span className="text-zinc-500">Tiruchengode Proposed:</span>
          <span className="font-medium text-[#F4F1EA]">Rider 1 (Zone 1 Core)</span>
          <span>·</span>
          <span className="font-medium text-[#F4F1EA]">Rider 2 (Zone 2 Village &amp; Reattempts)</span>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="rounded-lg border border-white/10 bg-[#14181E] p-3.5 lg:col-span-7">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#F4F1EA]">Live Rider Monitor · Chennai → Coimbatore</span>
            <span className="font-mono-id text-[11px] font-semibold text-[#FF5A1F]">Demo Rider R-07</span>
          </div>
          <svg viewBox="0 0 320 120" className="h-32 w-full rounded-md border border-white/10 bg-[#0B0D10]" role="img" aria-label="Operations corridor map showing live rider progress from Chennai to Coimbatore">
            <g stroke="rgba(244,241,234,0.06)" strokeWidth="1">
              <line x1="0" y1="40" x2="320" y2="40" />
              <line x1="0" y1="80" x2="320" y2="80" />
              <line x1="80" y1="0" x2="80" y2="120" />
              <line x1="160" y1="0" x2="160" y2="120" />
              <line x1="240" y1="0" x2="240" y2="120" />
            </g>
            <path d="M 44 76 Q 156 32 268 62" fill="none" stroke="rgba(244,241,234,0.16)" strokeWidth="3.5" />
            <path
              d="M 44 76 Q 156 32 268 62"
              fill="none"
              stroke="#FF5A1F"
              strokeWidth="3.5"
              strokeDasharray="240"
              strokeDashoffset={Math.round(240 * (1 - riderProgress))}
            />
            <circle cx="44" cy="76" r="5.5" fill="#FF5A1F" />
            <circle cx="268" cy="62" r="5.5" fill="#2FBF71" />
            <circle cx={riderX} cy={62 - Math.sin(riderProgress * Math.PI) * 18} r="6.5" fill="#FF5A1F" stroke="#F4F1EA" strokeWidth="2" />
            <text x="24" y="102" fill="#A1A6B2" fontSize="9.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">CHENNAI HUB</text>
            <text x="218" y="96" fill="#A1A6B2" fontSize="9.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">COIMBATORE</text>
          </svg>

          <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-md border border-white/10 bg-[#0B0D10] p-2.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-blue-400">
                <Truck className="h-3 w-3" aria-hidden="true" /> Incoming Hub Queue
              </div>
              <div className="mt-1 font-medium text-zinc-200">Chennai Origin Hub · {DEMO_SHIPMENTS.filter((s) => s.originHub === 'Chennai Origin Hub').length} items</div>
            </div>
            <div className="rounded-md border border-white/10 bg-[#0B0D10] p-2.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#2FBF71]">
                <MapPin className="h-3 w-3" aria-hidden="true" /> Outgoing Last-Mile
              </div>
              <div className="mt-1 font-medium text-zinc-200">Coimbatore Hub · {DEMO_RIDERS.filter((r) => r.hub.includes('Coimbatore')).length} riders</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-lg border border-[#E5484D]/35 bg-[#E5484D]/10 p-3.5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5484D]">
                <AlertOctagon className="h-3.5 w-3.5" aria-hidden="true" />
                Exception Intervention
              </span>
              <StatusChip status={reattemptAssigned ? 'REATTEMPT' : 'DELIVERY_FAILED'} compact />
            </div>
            <div className="mt-2.5 space-y-1 rounded-md border border-white/10 bg-[#14181E] p-3 text-xs">
              <div className="font-mono-id font-bold text-[#F4F1EA]">AGX-DEMO-240135</div>
              <div className="text-zinc-400">Receiver: Demo Customer – A. Kumar (Coimbatore)</div>
              <div className="text-zinc-400">Reason: Customer unavailable at doorstep</div>
              <div className="font-mono-id text-[11px] font-semibold text-[#FFB020]">COD ₹1,380 · Rider R-07</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setManualReattempt(true)}
            className={`mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
              reattemptAssigned
                ? 'border border-[#2FBF71]/40 bg-[#2FBF71]/15 text-[#2FBF71]'
                : 'bg-[#FF5A1F] text-[#0B0D10] hover:bg-[#ff6e3a]'
            }`}
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{reattemptAssigned ? 'Reattempt Assigned to R-07' : 'Assign Reattempt Slot'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
