import { useState } from 'react';
import { AlertOctagon, Download, MapPin, RefreshCw, Truck } from 'lucide-react';
import { DEMO_RIDERS, DEMO_SHIPMENTS, getDemoMetrics } from '../../data/demo';
import { rangeProgress } from '../../scenes/choreography';
import { StatusChip } from '../../components/StatusChip';

interface OperationsManagerUIProps {
  p: number;
  isStatic: boolean;
}

/**
 * S07 Operations Manager (Section 8):
 * 0.00-0.20: Today's parcels by status
 * 0.20-0.45: Pickup allocation board; incoming and outgoing hub queues
 * 0.45-0.75: Delivery monitor with rider progress on an SVG map
 * 0.75-1.00: Failed delivery exception: assign reattempt; report exports
 */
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
    <div className="min-h-[430px] space-y-4 bg-[#0B0D10] p-4 text-[#F4F1EA]">
      {/* Top Status Counters */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <div className="font-display text-base font-bold">Operations Dispatch Console</div>
          <div className="text-xs text-[#B8B4AA]">Live Corridor Balancing · {metrics.activeRiders} of {metrics.totalRiders} riders active</div>
        </div>
        <button
          type="button"
          onClick={() => setManualExport(true)}
          className="inline-flex items-center gap-1.5 rounded-[8px] border border-white/15 bg-[#14181E] px-3 py-1.5 text-xs hover:border-[#FF5A1F]"
        >
          <Download className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
          <span>{reportExported ? 'Shift CSV Exported' : 'Export Shift Report'}</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <div className="rounded-[8px] border border-white/10 bg-[#14181E] px-3 py-2">
          <div className="text-[10px] text-[#B8B4AA]">Today’s Ledger</div>
          <div className="font-display text-lg font-bold tabular-nums">{metrics.totalShipments}</div>
        </div>
        <div className="rounded-[8px] border border-white/10 bg-[#14181E] px-3 py-2">
          <div className="text-[10px] text-[#B8B4AA]">Active Corridor</div>
          <div className="font-display text-lg font-bold tabular-nums text-[#3B82F6]">{metrics.inTransitCount}</div>
        </div>
        <div className="rounded-[8px] border border-white/10 bg-[#14181E] px-3 py-2">
          <div className="text-[10px] text-[#B8B4AA]">Delivered</div>
          <div className="font-display text-lg font-bold tabular-nums text-[#2FBF71]">{metrics.deliveredCount}</div>
        </div>
        <div className="rounded-[8px] border border-white/10 bg-[#14181E] px-3 py-2">
          <div className="text-[10px] text-[#B8B4AA]">Exceptions Open</div>
          <div className="font-display text-lg font-bold tabular-nums text-[#E5484D]">{metrics.exceptionCount}</div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* SVG Live Rider Delivery Monitor Map */}
        <div className="rounded-[10px] border border-white/10 bg-[#14181E] p-3.5 lg:col-span-7">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-semibold">Live Rider Monitor · Chennai → Coimbatore</span>
            <span className="font-mono-id text-[11px] text-[#FF5A1F]">Demo Rider R-07</span>
          </div>
          <svg viewBox="0 0 320 120" className="h-32 w-full rounded-[8px] bg-[#0B0D10]" role="img" aria-label="Operations corridor map showing live rider progress from Chennai to Coimbatore">
            <g stroke="rgba(244,241,234,0.06)" strokeWidth="1">
              <line x1="0" y1="40" x2="320" y2="40" />
              <line x1="0" y1="80" x2="320" y2="80" />
              <line x1="80" y1="0" x2="80" y2="120" />
              <line x1="160" y1="0" x2="160" y2="120" />
              <line x1="240" y1="0" x2="240" y2="120" />
            </g>
            <path d="M 44 76 Q 156 32 268 62" fill="none" stroke="rgba(255,90,31,0.28)" strokeWidth="4" />
            <path
              d="M 44 76 Q 156 32 268 62"
              fill="none"
              stroke="#FF5A1F"
              strokeWidth="4"
              strokeDasharray="240"
              strokeDashoffset={Math.round(240 * (1 - riderProgress))}
            />
            <circle cx="44" cy="76" r="6" fill="#FF5A1F" />
            <circle cx="268" cy="62" r="6" fill="#2FBF71" />
            <circle cx={riderX} cy={62 - Math.sin(riderProgress * Math.PI) * 18} r="7" fill="#FFB020" stroke="#0B0D10" strokeWidth="2" />
            <text x="26" y="102" fill="#B8B4AA" fontSize="10" fontFamily="JetBrains Mono, monospace">CHENNAI HUB</text>
            <text x="218" y="96" fill="#B8B4AA" fontSize="10" fontFamily="JetBrains Mono, monospace">COIMBATORE</text>
          </svg>

          {/* Hub Incoming / Outgoing Queues */}
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-[8px] border border-white/10 bg-[#0B0D10] p-2.5">
              <div className="flex items-center gap-1.5 text-[10px] font-mono-id text-[#3B82F6]">
                <Truck className="h-3 w-3" aria-hidden="true" /> INCOMING HUB QUEUE
              </div>
              <div className="mt-1 font-medium">Chennai Origin Hub · {DEMO_SHIPMENTS.filter((s) => s.originHub === 'Chennai Origin Hub').length} items</div>
            </div>
            <div className="rounded-[8px] border border-white/10 bg-[#0B0D10] p-2.5">
              <div className="flex items-center gap-1.5 text-[10px] font-mono-id text-[#2FBF71]">
                <MapPin className="h-3 w-3" aria-hidden="true" /> OUTGOING LAST-MILE
              </div>
              <div className="mt-1 font-medium">Coimbatore Hub · {DEMO_RIDERS.filter((r) => r.hub.includes('Coimbatore')).length} riders</div>
            </div>
          </div>
        </div>

        {/* Failed Delivery Exception & Reattempt Action */}
        <div className="flex flex-col justify-between rounded-[10px] border border-[#E5484D]/40 bg-[#14181E] p-3.5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono-id text-xs text-[#E5484D]">
                <AlertOctagon className="h-3.5 w-3.5" aria-hidden="true" />
                EXCEPTION INTERVENTION
              </span>
              <StatusChip status={reattemptAssigned ? 'REATTEMPT' : 'DELIVERY_FAILED'} compact />
            </div>
            <div className="mt-2.5 rounded-[8px] border border-white/10 bg-[#0B0D10] p-3 text-xs space-y-1">
              <div className="font-mono-id font-bold text-[#F4F1EA]">AGX-DEMO-240135</div>
              <div className="text-[#B8B4AA]">Receiver: Demo Customer – A. Kumar (Coimbatore)</div>
              <div className="text-[#B8B4AA]">Reason: Customer unavailable at doorstep</div>
              <div className="text-[#FFB020] font-mono-id text-[11px]">COD ₹1,380 · Rider R-07</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setManualReattempt(true)}
            className={`mt-3 inline-flex w-full items-center justify-center gap-2 rounded-[8px] px-3.5 py-2 text-xs font-semibold transition-colors ${
              reattemptAssigned
                ? 'border border-[#2FBF71]/50 bg-[#2FBF71]/15 text-[#2FBF71]'
                : 'bg-[#FF5A1F] text-[#0B0D10] hover:bg-[#ff713d]'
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
