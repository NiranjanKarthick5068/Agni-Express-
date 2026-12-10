import {
  AlertTriangle,
  ArrowRight,
  Camera,
  CheckCircle2,
  Package,
  ScanBarcode,
  Truck,
} from 'lucide-react';
import { HERO_SHIPMENT } from '../../data/demo';
import { S13_HUB_SCREENS } from '../../scenes/choreographyFull';
import { StatusChip } from '../../components/StatusChip';

interface HubStaffAppScreensProps {
  screenIndex: number;
  localP: number;
}

/**
 * S13 Hub Staff App — ALL 6 rugged light-dense scanner screens (Section 11).
 * Industrial light surface, monospace manifests, persistent large SCAN button, 4 tabs (Receive, Sort, Dispatch, Issues).
 */
export function HubStaffAppScreens({ screenIndex, localP }: HubStaffAppScreensProps) {
  const screen = S13_HUB_SCREENS[screenIndex] ?? S13_HUB_SCREENS[0];
  const tabs = ['Receive', 'Sort', 'Dispatch', 'Issues'];
  const expectedRemaining = Math.max(1, 14 - Math.round(localP * 5));

  return (
    <div className="flex h-full flex-col bg-[#F4F1EA] text-[#0B0D10]">
      {/* Rugged Industrial Top Bar */}
      <div className="flex items-center justify-between border-b-2 border-[#0B0D10] bg-[#14181E] px-3.5 py-2.5 text-[#F4F1EA]">
        <div>
          <div className="font-mono-id text-xs font-bold">CHENNAI ORIGIN HUB</div>
          <div className="font-mono-id text-[10px] text-[#FFB020]">SCANNER TERMINAL · {screen.title.toUpperCase()}</div>
        </div>
        <span className="rounded bg-[#FF5A1F] px-2 py-0.5 font-mono-id text-[10px] font-bold text-[#0B0D10]">
          {screenIndex + 1}/6
        </span>
      </div>

      {/* 4 Industrial Tabs */}
      <div className="grid grid-cols-4 border-b border-[#0B0D10]/20 bg-white font-mono-id text-[10px] font-bold">
        {tabs.map((t) => (
          <div
            key={t}
            className={`py-2 text-center ${
              screen.navTab === t ? 'border-b-2 border-[#FF5A1F] bg-[#FF5A1F]/10 text-[#0B0D10]' : 'text-[#0B0D10]/55'
            }`}
          >
            {t}
          </div>
        ))}
      </div>

      {/* Screen Content (6 rugged layouts) */}
      <div className="flex-1 overflow-y-auto p-3 font-mono-id text-xs">
        {screenIndex === 0 && (
          <div className="space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-[8px] border-2 border-[#0B0D10]/15 bg-white p-2.5">
                <div className="text-[10px] text-[#0B0D10]/60">EXPECTED</div>
                <div className="text-2xl font-bold">18</div>
              </div>
              <div className="rounded-[8px] border-2 border-[#0B0D10]/15 bg-white p-2.5">
                <div className="text-[10px] text-[#0B0D10]/60">SCANNED</div>
                <div className="text-2xl font-bold text-[#2FBF71]">14</div>
              </div>
              <div className="rounded-[8px] border-2 border-[#0B0D10]/15 bg-white p-2.5">
                <div className="text-[10px] text-[#0B0D10]/60">SORT LANES</div>
                <div className="text-2xl font-bold text-[#FF5A1F]">6</div>
              </div>
              <div className="rounded-[8px] border-2 border-[#0B0D10]/15 bg-white p-2.5">
                <div className="text-[10px] text-[#0B0D10]/60">EXCEPTIONS</div>
                <div className="text-2xl font-bold text-[#E5484D]">2</div>
              </div>
            </div>
            <div className="rounded-[8px] bg-[#0B0D10] p-2.5 text-[11px] text-[#F4F1EA]">
              SHIFT A · DOCK 2 ACTIVE · LINE-HAUL COIMBATORE
            </div>
          </div>
        )}

        {screenIndex === 1 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between rounded-[8px] bg-[#0B0D10] px-3 py-2 text-[#F4F1EA]">
              <span>INBOUND REMAINING</span>
              <span className="text-base font-bold text-[#FFB020]">{expectedRemaining}</span>
            </div>
            {[
              { id: 'AGX-DEMO-240117', src: 'CH1 · Subcontract (Demo)' },
              { id: 'AGX-DEMO-240121', src: 'CH3 · Own Local' },
              { id: 'AGX-DEMO-240123', src: 'CH4 · 3rd-Party Handover' },
              { id: 'AGX-DEMO-240126', src: 'CH2 · Marketplace (Demo)' },
            ].map((row, idx) => (
              <div key={row.id} className="flex items-center justify-between rounded-[6px] border border-[#0B0D10]/15 bg-white px-2.5 py-1.5">
                <div>
                  <div className="font-bold">{row.id}</div>
                  <div className="text-[9px] text-[#0B0D10]/60">{row.src}</div>
                </div>
                <span className={idx < 2 ? 'text-[#2FBF71] font-bold' : 'text-[#0B0D10]/55'}>
                  {idx < 2 ? 'RECEIVED ✓' : 'EXPECTED'}
                </span>
              </div>
            ))}
          </div>
        )}

        {screenIndex === 2 && (
          <div className="space-y-2.5">
            <div className="relative flex h-36 flex-col items-center justify-center rounded-[10px] border-2 border-[#0B0D10] bg-[#0B0D10] text-[#F4F1EA]">
              <ScanBarcode className="h-12 w-12" aria-hidden="true" />
              <div className="absolute right-4 left-4 h-1 bg-[#2FBF71]" style={{ top: `${30 + localP * 40}%` }} />
              <div className="mt-2 text-[11px] text-[#2FBF71]">BEEP · HAPTIC CONFIRMED</div>
            </div>
            <div className="flex items-center justify-between rounded-[8px] border border-[#0B0D10]/20 bg-white p-2.5">
              <div>
                <div className="font-bold">{HERO_SHIPMENT.id}</div>
                <div className="text-[9px] text-[#0B0D10]/60">CH1 · Subcontract · Partner Ref Pending</div>
              </div>
              <StatusChip status={localP > 0.4 ? 'SCANNED' : 'ORIGIN_HUB'} compact surface="light" />
            </div>
          </div>
        )}

        {screenIndex === 3 && (
          <div className="space-y-3 text-center">
            <div className="rounded-[12px] border-4 border-[#0B0D10] bg-[#FF5A1F] p-5 text-[#0B0D10]">
              <div className="text-[11px] font-bold">DIVERT TO LANE</div>
              <div className="mt-1 font-display text-4xl font-black tracking-tight">CBE-04</div>
              <div className="mt-2 inline-flex items-center gap-1 rounded bg-[#0B0D10] px-3 py-1 text-xs font-bold text-[#F4F1EA]">
                <span>COIMBATORE HUB</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </div>
            <div className="text-[11px] text-[#0B0D10]/70">{HERO_SHIPMENT.id} · 1.8 KG · MEDIUM</div>
          </div>
        )}

        {screenIndex === 4 && (
          <div className="space-y-2.5">
            <div className="rounded-[8px] border-2 border-[#0B0D10] bg-white p-3">
              <div className="flex items-center justify-between">
                <span className="font-bold">BAG #CHN-CBE-08</span>
                <Truck className="h-4 w-4 text-[#FF5A1F]" aria-hidden="true" />
              </div>
              <div className="mt-1 text-[11px] text-[#0B0D10]/70">7 cartons · Van R-03 · Dock 2</div>
            </div>
            <div className="flex items-center justify-center gap-2 rounded-[8px] bg-[#2FBF71] p-3 font-bold text-[#0B0D10]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>MANIFEST SCANNED &amp; SEALED</span>
            </div>
          </div>
        )}

        {screenIndex === 5 && (
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 rounded-[8px] bg-[#E5484D] p-2.5 font-bold text-white">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <span>DAMAGED · AGX-DEMO-240139</span>
            </div>
            <div className="rounded-[8px] border border-[#0B0D10]/20 bg-white p-2.5 text-[11px]">
              Reason: Outer carton crushed at transfer conveyor
            </div>
            <div className="flex items-center gap-2 rounded-[8px] border-2 border-dashed border-[#0B0D10]/30 bg-white p-2.5 text-[11px]">
              <Camera className="h-4 w-4 text-[#FF5A1F]" aria-hidden="true" />
              <span>Damage photo placeholder attached</span>
            </div>
            <div className="rounded-[8px] bg-[#0B0D10] p-2 text-center text-[11px] font-bold text-[#2FBF71]">
              SUBMITTED · TICKET TKT-901 OPENED
            </div>
          </div>
        )}
      </div>

      {/* Persistent Large Rugged SCAN Trigger Button */}
      <div className="border-t-2 border-[#0B0D10] bg-white p-2.5">
        <div className="flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[#FF5A1F] font-mono-id text-sm font-black tracking-wider text-[#0B0D10]">
          <Package className="h-4 w-4" aria-hidden="true" />
          <span>SCAN PARCEL</span>
        </div>
      </div>
    </div>
  );
}
