import { useState } from 'react';
import { AlertTriangle, Camera, CheckCircle2, PackageCheck, ScanBarcode } from 'lucide-react';
import { HERO_SHIPMENT } from '../../data/demo';
import { StatusChip } from '../../components/StatusChip';

interface HubManagerUIProps {
  p: number;
  isStatic: boolean;
}

export function HubManagerUI({ p, isStatic }: HubManagerUIProps) {
  const [manualScanned, setManualScanned] = useState(false);
  const [manualSealed, setManualSealed] = useState(false);
  const [manualDamaged, setManualDamaged] = useState(false);

  const effP = isStatic ? 0.95 : p;
  const isScanned = manualScanned || effP >= 0.18;
  const isSorted = effP >= 0.35 || manualSealed;
  const isSealed = manualSealed || effP >= 0.62;
  const showDamageForm = manualDamaged || effP >= 0.76;

  const inventoryCount = isSealed ? 14 : 18;
  const currentHeroStatus = isSealed
    ? 'DISPATCHED'
    : isSorted
      ? 'SORTED'
      : isScanned
        ? 'SCANNED'
        : 'ORIGIN_HUB';

  return (
    <div className="min-h-[430px] space-y-4 bg-[#10141A] p-4 text-[#F4F1EA]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <div className="font-display text-base font-bold text-[#F4F1EA]">Chennai Origin Hub · Floor Operations</div>
          <div className="text-xs text-zinc-400">
            6 Active Sorting Lanes · Floor Inventory:{' '}
            <span className="font-mono-id font-semibold text-[#FFB020]">{inventoryCount} cartons</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setManualScanned(true)}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#14181E] px-3 py-1.5 text-xs font-medium text-[#F4F1EA] hover:border-[#FF5A1F]"
          >
            <ScanBarcode className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
            <span>{isScanned ? 'Scanned ✓' : 'Scan Barcode'}</span>
          </button>
          <button
            type="button"
            onClick={() => setManualSealed(true)}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#FF5A1F] px-3 py-1.5 text-xs font-semibold text-[#0B0D10] hover:bg-[#ff6e3a]"
          >
            <PackageCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isSealed ? 'Manifest Sealed' : 'Seal Dispatch Bag'}</span>
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <div className="rounded-lg border border-white/10 bg-[#14181E] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#F4F1EA]">Live Intake Scanner · Member 2 (Hub &amp; Dispatch)</span>
              <StatusChip status={currentHeroStatus} compact />
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-md border border-white/10 bg-[#0B0D10] px-3 py-2.5 text-xs">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-id font-bold text-[#F4F1EA]">{HERO_SHIPMENT.id}</span>
                  <span className="font-mono-id text-[10px] font-semibold text-[#FF5A1F]">
                    Ch1 · Subcontract (Demo)
                  </span>
                </div>
                <div className="mt-0.5 text-[11px] text-zinc-400">
                  {HERO_SHIPMENT.weightKg} kg · Target: {HERO_SHIPMENT.destinationHub} · Partner Ref: Pending Signed Carrier
                </div>
              </div>
              <span className="font-mono-id text-[11px] font-semibold text-[#2FBF71]">
                {isScanned ? 'BARCODE MATCH' : 'AWAITING SCAN'}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-zinc-400">
              <span className="font-medium text-[#2FBF71]">Tiruchengode Zone 1 Bin</span>
              <span>·</span>
              <span className="font-medium text-[#FFB020]">Zone 2 Scheduled Bin</span>
              <span>·</span>
              <span className="font-medium text-blue-400">Ch 4 · 3rd-Party Carrier Handover Bin</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {[
              { code: 'CBE-04', city: 'Coimbatore', count: isSorted ? 7 : 6, active: isSorted },
              { code: 'MDU-02', city: 'Madurai', count: 5, active: false },
              { code: 'TRY-01', city: 'Trichy', count: 4, active: false },
            ].map((lane) => (
              <div
                key={lane.code}
                className={`rounded-lg border p-3 transition-colors ${
                  lane.active
                    ? 'border-[#FF5A1F] bg-[#FF5A1F]/10'
                    : 'border-white/10 bg-[#14181E]'
                }`}
              >
                <div className="font-mono-id text-sm font-bold text-[#F4F1EA]">{lane.code}</div>
                <div className="text-[11px] text-zinc-400">{lane.city}</div>
                <div className="mt-2 font-mono-id text-xs font-semibold text-[#FF5A1F]">{lane.count} parcels</div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 lg:col-span-5">
          <div className="rounded-lg border border-white/10 bg-[#14181E] p-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#F4F1EA]">Line-Haul Dispatch Manifest</span>
              {isSealed && <CheckCircle2 className="h-4 w-4 text-[#2FBF71]" aria-hidden="true" />}
            </div>
            <div className="mt-1.5 font-mono-id text-[11px] text-zinc-400">
              MANIFEST #CHN-CBE-08 · Van R-03 · {isSealed ? 'SEALED & DISPATCHED' : 'LOADING'}
            </div>
          </div>

          <div className={`rounded-lg border p-3 text-xs ${showDamageForm ? 'border-[#E5484D]/40 bg-[#E5484D]/10' : 'border-white/10 bg-[#14181E]'}`}>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#E5484D]">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                Damaged / Lost Incident Form
              </span>
              <button
                type="button"
                onClick={() => setManualDamaged(true)}
                className="font-mono-id text-[10px] font-semibold text-[#FF5A1F] underline"
              >
                {showDamageForm ? 'Logged TKT-901' : 'Log Flag'}
              </button>
            </div>
            <div className="mt-2 space-y-2">
              <div className="rounded-md border border-white/10 bg-[#0B0D10] px-2.5 py-1.5 font-mono-id text-[11px] text-zinc-200">
                AGX-DEMO-240139 · Outer carton crushed at dock
              </div>
              <div className="flex items-center gap-2 rounded-md border border-dashed border-white/20 bg-[#0B0D10] px-2.5 py-2 text-[11px] text-zinc-400">
                <Camera className="h-4 w-4 text-[#FF5A1F]" aria-hidden="true" />
                <span>Inspection photo placeholder attached (Demo)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
