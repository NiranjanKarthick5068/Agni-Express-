import { useState } from 'react';
import { AlertTriangle, Camera, CheckCircle2, PackageCheck, ScanBarcode } from 'lucide-react';
import { HERO_SHIPMENT } from '../../data/demo';
import { StatusChip } from '../../components/StatusChip';

interface HubManagerUIProps {
  p: number;
  isStatic: boolean;
}

/**
 * S08 Hub Manager (Section 8):
 * 0.00-0.30: Scan panel; parcel scanned; row flips ORIGIN_HUB -> SCANNED
 * 0.30-0.55: Sorting lanes fill; parcel moves to Coimbatore lane (CBE-04)
 * 0.55-0.75: Dispatch manifest sealed; inventory count drops
 * 0.75-1.00: Damaged or lost report form with reason & photo placeholder
 */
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
    <div className="min-h-[430px] space-y-4 bg-[#0B0D10] p-4 text-[#F4F1EA]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <div className="font-display text-base font-bold">Chennai Origin Hub · Floor Operations</div>
          <div className="text-xs text-[#B8B4AA]">6 Active Sorting Lanes · Floor Inventory: <span className="font-mono-id text-[#FFB020]">{inventoryCount} cartons</span></div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setManualScanned(true)}
            className="inline-flex items-center gap-1.5 rounded-[8px] border border-white/15 bg-[#14181E] px-3 py-1.5 text-xs hover:border-[#FF5A1F]"
          >
            <ScanBarcode className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
            <span>{isScanned ? 'Scanned ✓' : 'Scan Barcode'}</span>
          </button>
          <button
            type="button"
            onClick={() => setManualSealed(true)}
            className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#FF5A1F] px-3 py-1.5 text-xs font-semibold text-[#0B0D10]"
          >
            <PackageCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isSealed ? 'Manifest Sealed' : 'Seal Dispatch Bag'}</span>
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Intake Scan + Sorting Lanes */}
        <div className="space-y-3 lg:col-span-7">
          <div className="rounded-[10px] border border-white/10 bg-[#14181E] p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold">Live Intake Scanner</span>
              <StatusChip status={currentHeroStatus} compact />
            </div>
            <div className="mt-2 flex items-center justify-between rounded-[8px] border border-[#FF5A1F]/40 bg-[#0B0D10] px-3 py-2.5 text-xs">
              <div>
                <div className="font-mono-id font-bold text-[#F4F1EA]">{HERO_SHIPMENT.id}</div>
                <div className="text-[11px] text-[#B8B4AA]">
                  {HERO_SHIPMENT.weightKg} kg · Target: {HERO_SHIPMENT.destinationHub}
                </div>
              </div>
              <span className="font-mono-id text-[11px] text-[#2FBF71]">
                {isScanned ? 'BARCODE MATCH' : 'AWAITING SCAN'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { code: 'CBE-04', city: 'Coimbatore', count: isSorted ? 7 : 6, active: isSorted },
              { code: 'MDU-02', city: 'Madurai', count: 5, active: false },
              { code: 'TRY-01', city: 'Trichy', count: 4, active: false },
            ].map((lane) => (
              <div
                key={lane.code}
                className={`rounded-[10px] border p-3 transition-colors ${
                  lane.active
                    ? 'border-[#FF5A1F] bg-[#FF5A1F]/15'
                    : 'border-white/10 bg-[#14181E]'
                }`}
              >
                <div className="font-mono-id text-sm font-bold text-[#F4F1EA]">{lane.code}</div>
                <div className="text-[11px] text-[#B8B4AA]">{lane.city}</div>
                <div className="mt-2 font-mono-id text-xs text-[#FFB020]">{lane.count} parcels</div>
              </div>
            ))}
          </div>
        </div>

        {/* Manifest Seal & Damaged/Lost Exception Form */}
        <div className="space-y-3 lg:col-span-5">
          <div className="rounded-[10px] border border-white/10 bg-[#14181E] p-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-semibold">Line-Haul Dispatch Manifest</span>
              {isSealed && <CheckCircle2 className="h-4 w-4 text-[#2FBF71]" aria-hidden="true" />}
            </div>
            <div className="mt-1.5 font-mono-id text-[11px] text-[#B8B4AA]">
              MANIFEST #CHN-CBE-08 · Van R-03 · {isSealed ? 'SEALED & DISPATCHED' : 'LOADING'}
            </div>
          </div>

          <div className={`rounded-[10px] border p-3 text-xs ${showDamageForm ? 'border-[#E5484D]/50 bg-[#14181E]' : 'border-white/10 bg-[#14181E]/60'}`}>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#E5484D]">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                Damaged / Lost Incident Form
              </span>
              <button
                type="button"
                onClick={() => setManualDamaged(true)}
                className="font-mono-id text-[10px] text-[#FFB020] underline"
              >
                {showDamageForm ? 'Logged TKT-901' : 'Log Flag'}
              </button>
            </div>
            <div className="mt-2 space-y-2">
              <div className="rounded-[6px] bg-[#0B0D10] px-2.5 py-1.5 font-mono-id text-[11px]">
                AGX-DEMO-240139 · Outer carton crushed at dock
              </div>
              <div className="flex items-center gap-2 rounded-[6px] border border-dashed border-white/20 bg-[#0B0D10] px-2.5 py-2 text-[11px] text-[#B8B4AA]">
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
