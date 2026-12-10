import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  ClipboardList,
  IndianRupee,
  Navigation,
  PackageCheck,
  PhoneCall,
  ScanBarcode,
  Truck,
  User,
} from 'lucide-react';
import { DEMO_RIDERS, DEMO_SHIPMENTS, HERO_SHIPMENT } from '../../data/demo';
import { S12_RIDER_SCREENS } from '../../scenes/choreographyFull';
import { StatusChip } from '../../components/StatusChip';

interface RiderAppScreensProps {
  screenIndex: number;
  localP: number;
}

/**
 * S12 Delivery Partner / Rider App — ALL 13 distinct outdoor high-contrast dark screens (Section 10).
 * Large single-purpose buttons, pitch #0B0D10 background, 5-tab nav (Today, Pickups, Deliveries, COD, Profile).
 */
export function RiderAppScreens({ screenIndex, localP }: RiderAppScreensProps) {
  const screen = S12_RIDER_SCREENS[screenIndex] ?? S12_RIDER_SCREENS[0];
  const rider = DEMO_RIDERS[0]; // Demo Rider R-07
  const failedShipment = DEMO_SHIPMENTS.find((s) => s.id === 'AGX-DEMO-240135') ?? HERO_SHIPMENT;

  const navTabs = [
    { id: 'Today', icon: ClipboardList },
    { id: 'Pickups', icon: PackageCheck },
    { id: 'Deliveries', icon: Truck },
    { id: 'COD', icon: IndianRupee },
    { id: 'Profile', icon: User },
  ];

  return (
    <div className="flex h-full flex-col bg-[#0B0D10] text-[#F4F1EA]">
      {/* High-Contrast Dark Outdoor Header */}
      <div className="flex items-center justify-between border-b border-white/15 bg-[#14181E] px-4 py-3">
        <div>
          <div className="font-display text-sm font-bold text-[#F4F1EA]">{screen.title}</div>
          <div className="font-mono-id text-[10px] text-[#2FBF71]">{rider.name} · ON DUTY</div>
        </div>
        <span className="rounded-[6px] bg-[#FF5A1F] px-2 py-0.5 font-mono-id text-[10px] font-bold text-[#0B0D10]">
          {screenIndex + 1}/13
        </span>
      </div>

      {/* Active Screen Body (13 distinct layouts) */}
      <div className="flex-1 overflow-y-auto p-3.5 text-xs">
        {screenIndex === 0 && (
          <div className="space-y-4 pt-6">
            <div className="font-display text-xl font-bold">Rider Partner Sign-In</div>
            <div className="rounded-[10px] border border-white/20 bg-[#14181E] p-3">
              <div className="font-mono-id text-[10px] text-[#B8B4AA]">RIDER CODE</div>
              <div className="mt-1 font-mono-id text-base font-bold text-[#FF5A1F]">{rider.code}</div>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {['•', '•', '•', '•'].map((ch, i) => (
                <div key={i} className="flex h-12 items-center justify-center rounded-[10px] border border-[#2FBF71] bg-[#14181E] text-lg font-bold">
                  {ch}
                </div>
              ))}
            </div>
            <div className="flex h-12 items-center justify-center rounded-[10px] bg-[#FF5A1F] text-sm font-bold text-[#0B0D10]">
              START SHIFT
            </div>
          </div>
        )}

        {screenIndex === 1 && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between rounded-[12px] border border-[#2FBF71] bg-[#2FBF71]/15 p-3">
              <div>
                <div className="font-display text-sm font-bold text-[#2FBF71]">DUTY STATUS: ONLINE</div>
                <div className="font-mono-id text-[9px] text-[#F4F1EA]/80">Rider 1 · Tiruchengode Zone 1 Core (Proposed)</div>
              </div>
              <span className="h-3.5 w-3.5 rounded-full bg-[#2FBF71]" />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-[10px] bg-[#14181E] p-3">
                <div className="text-[10px] text-[#B8B4AA]">PICKUPS</div>
                <div className="font-display text-2xl font-bold">4</div>
              </div>
              <div className="rounded-[10px] bg-[#14181E] p-3">
                <div className="text-[10px] text-[#B8B4AA]">DELIVERIES</div>
                <div className="font-display text-2xl font-bold text-[#FF5A1F]">6</div>
              </div>
              <div className="col-span-2 rounded-[10px] bg-[#14181E] p-3">
                <div className="text-[10px] text-[#B8B4AA]">COD IN HAND</div>
                <div className="font-display text-2xl font-bold text-[#FFB020]">
                  ₹{rider.codCollectedInr.toLocaleString('en-IN')}
                </div>
              </div>
            </div>
          </div>
        )}

        {screenIndex === 2 && (
          <div className="space-y-2.5">
            <div className="rounded-[12px] border-2 border-[#FF5A1F] bg-[#14181E] p-3.5">
              <div className="flex items-center justify-between">
                <span className="font-mono-id font-bold text-[#FF5A1F]">{HERO_SHIPMENT.id}</span>
                <StatusChip status="PICKUP_ASSIGNED" compact surface="dark" />
              </div>
              <div className="mt-1 inline-block rounded bg-[#2FBF71]/20 px-1.5 py-0.5 font-mono-id text-[9px] text-[#2FBF71]">
                SOURCE: CH3 OWN LOCAL · TIRUCHENGODE SHOP
              </div>
              <div className="mt-1.5 font-semibold">{HERO_SHIPMENT.senderName}</div>
              <div className="mt-0.5 text-[11px] text-[#B8B4AA]">1.8 kg · Medium box · COD ₹1,249</div>
              <div className="mt-3 flex h-11 items-center justify-center rounded-[8px] bg-[#FF5A1F] font-bold text-[#0B0D10]">
                SCAN &amp; COLLECT
              </div>
            </div>
          </div>
        )}

        {screenIndex === 3 && (
          <div className="space-y-2">
            {[
              { stop: HERO_SHIPMENT, src: 'CH1 · Subcontract Ref (Demo)' },
              { stop: failedShipment, src: 'CH2 · Marketplace Ref (Demo)' },
              { stop: DEMO_SHIPMENTS[10], src: 'CH3 · Agni Own Local' },
            ].map(({ stop, src }, idx) => (
              <div key={stop.id} className="rounded-[10px] border border-white/15 bg-[#14181E] p-2.5">
                <div className="flex items-center justify-between font-mono-id text-[10px]">
                  <span className="text-[#FFB020]">STOP 0{idx + 1} · {stop.id}</span>
                  <span>{stop.codAmountInr > 0 ? `₹${stop.codAmountInr}` : 'PREPAID'}</span>
                </div>
                <div className="mt-0.5 font-mono-id text-[9px] text-[#93C5FD]">{src}</div>
                <div className="mt-0.5 font-medium">{stop.receiverName}</div>
                <div className="text-[11px] text-[#B8B4AA]">{stop.destinationCity}</div>
              </div>
            ))}
          </div>
        )}

        {screenIndex === 4 && (
          <div className="space-y-3">
            <div className="relative flex h-56 flex-col items-center justify-center overflow-hidden rounded-[14px] border-2 border-[#FF5A1F] bg-[#14181E]">
              <ScanBarcode className="h-14 w-14 text-[#F4F1EA]/80" aria-hidden="true" />
              <div
                className="absolute right-4 left-4 h-1 bg-[#FF5A1F] shadow"
                style={{ top: `${25 + localP * 50}%` }}
              />
              <div className="mt-3 rounded-[6px] bg-[#2FBF71] px-3 py-1 font-mono-id text-[11px] font-bold text-[#0B0D10]">
                MATCH · {HERO_SHIPMENT.id}
              </div>
            </div>
            <div className="text-center font-mono-id text-[11px] text-[#2FBF71]">Barcode verified · Ready to load</div>
          </div>
        )}

        {screenIndex === 5 && (
          <div className="flex h-full flex-col justify-between py-3">
            <div className="rounded-[12px] bg-[#14181E] p-4 space-y-1.5">
              <div className="font-mono-id text-[#FF5A1F]">{HERO_SHIPMENT.id}</div>
              <div className="font-display text-base font-bold">Confirm Pickup Custody</div>
              <div className="text-[#B8B4AA]">From: {HERO_SHIPMENT.senderName}</div>
            </div>
            <div className="relative flex h-14 items-center rounded-full border border-[#2FBF71] bg-[#14181E] px-2">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2FBF71] font-bold text-[#0B0D10]"
                style={{ transform: `translateX(${Math.round(localP * 195)}px)` }}
              >
                →
              </div>
              <span className="pointer-events-none mx-auto font-mono-id text-[11px] font-bold text-[#2FBF71]">
                SWIPE TO CONFIRM PICKUP
              </span>
            </div>
          </div>
        )}

        {screenIndex === 6 && (
          <div className="space-y-3">
            <svg viewBox="0 0 260 220" className="w-full rounded-[12px] bg-[#14181E]" role="img" aria-label="Rider last-mile route map">
              <path d="M 36 188 L 106 130 L 178 110 L 226 42" fill="none" stroke="rgba(255,90,31,0.3)" strokeWidth="6" strokeLinecap="round" />
              <path
                d="M 36 188 L 106 130 L 178 110 L 226 42"
                fill="none"
                stroke="#FF5A1F"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="280"
                strokeDashoffset={Math.round(280 * (1 - localP))}
              />
              <circle cx="226" cy="42" r="8" fill="#2FBF71" />
              <circle cx={36 + localP * 190} cy={188 - localP * 146} r="9" fill="#FFB020" />
            </svg>
            <div className="flex items-center justify-between rounded-[10px] bg-[#14181E] p-3">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Navigation className="h-4 w-4 text-[#FF5A1F]" aria-hidden="true" />
                14 Race Course Rd, Coimbatore
              </span>
              <span className="font-mono-id text-[#FFB020]">ETA [TO CONFIRM]</span>
            </div>
          </div>
        )}

        {screenIndex === 7 && (
          <div className="space-y-3">
            <div className="rounded-[12px] bg-[#FF5A1F] p-3.5 text-[#0B0D10]">
              <div className="font-mono-id text-[10px] font-bold">ACTIVE STATUS BANNER</div>
              <div className="mt-1 font-display text-lg font-bold">OUT FOR DELIVERY</div>
              <div className="font-mono-id text-xs">{HERO_SHIPMENT.id} · COD ₹1,249</div>
            </div>
            <div className="rounded-[12px] bg-[#14181E] p-3.5">
              <div className="font-semibold">{HERO_SHIPMENT.receiverName}</div>
              <div className="font-mono-id text-[#B8B4AA]">{HERO_SHIPMENT.receiverPhone}</div>
            </div>
            <div className="flex h-12 items-center justify-center gap-2 rounded-[10px] bg-[#2FBF71] text-sm font-bold text-[#0B0D10]">
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>CALL RECEIVER (MASKED)</span>
            </div>
          </div>
        )}

        {screenIndex === 8 && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between rounded-[10px] bg-[#14181E] p-2.5">
              <span className="text-[#B8B4AA]">DELIVERY OTP</span>
              <span className="font-mono-id font-bold text-[#2FBF71]">4 8 1 9 ✓</span>
            </div>
            <div className="rounded-[10px] border border-white/15 bg-[#14181E] p-2.5">
              <div className="mb-1 text-[10px] font-mono-id text-[#B8B4AA]">RECEIVER SIGNATURE</div>
              <svg viewBox="0 0 220 70" className="h-16 w-full rounded bg-[#0B0D10]" role="img" aria-label="Receiver signature stroke">
                <path
                  d="M 20 50 Q 52 14 78 44 T 136 32 T 200 40"
                  fill="none"
                  stroke="#F4F1EA"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="240"
                  strokeDashoffset={Math.round(240 * (1 - localP))}
                />
              </svg>
            </div>
            <div className="flex items-center gap-2 rounded-[10px] border border-dashed border-white/20 bg-[#14181E] p-2.5 text-[11px] text-[#B8B4AA]">
              <Camera className="h-4 w-4 text-[#FF5A1F]" aria-hidden="true" />
              <span>Doorstep proof photo placeholder</span>
            </div>
          </div>
        )}

        {screenIndex === 9 && (
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 rounded-[10px] border border-[#E5484D] bg-[#E5484D]/15 p-3 text-[#E5484D]">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-mono-id font-bold">FAILED STOP · {failedShipment.id}</span>
            </div>
            {['Customer unavailable', 'Door locked / unreachable', 'Address incomplete', 'Customer requested reschedule'].map((reason, idx) => (
              <div
                key={reason}
                className={`rounded-[10px] border p-3 font-medium ${
                  idx === 0 ? 'border-[#FF5A1F] bg-[#FF5A1F]/15 text-[#F4F1EA]' : 'border-white/10 bg-[#14181E] text-[#B8B4AA]'
                }`}
              >
                {reason}
              </div>
            ))}
          </div>
        )}

        {screenIndex === 10 && (
          <div className="space-y-3">
            <div className="font-display text-base font-bold">Schedule Reattempt Slot</div>
            <div className="font-mono-id text-[11px] text-[#FFB020]">{failedShipment.id} · {failedShipment.receiverName}</div>
            {['Tomorrow 09:00 – 12:00 [Selected]', 'Tomorrow 14:00 – 18:00', 'Return to Hub Queue'].map((slot, idx) => (
              <div
                key={slot}
                className={`rounded-[10px] border p-3 font-medium ${
                  idx === 0 ? 'border-[#2FBF71] bg-[#2FBF71]/15 text-[#2FBF71]' : 'border-white/10 bg-[#14181E] text-[#B8B4AA]'
                }`}
              >
                {slot}
              </div>
            ))}
          </div>
        )}

        {screenIndex === 11 && (
          <div className="space-y-3">
            <div className="rounded-[14px] border border-[#2FBF71] bg-[#14181E] p-4 text-center">
              <div className="font-mono-id text-[10px] text-[#B8B4AA]">COD CASH COLLECTED</div>
              <div className="mt-1 font-display text-3xl font-bold text-[#2FBF71]">₹1,249</div>
              <div className="mt-1 font-mono-id text-[11px] text-[#F4F1EA]">{HERO_SHIPMENT.id}</div>
            </div>
            <div className="flex items-center justify-center gap-2 rounded-[10px] bg-[#2FBF71]/20 py-3 font-semibold text-[#2FBF71]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Cash Receipt Logged · Synced to Admin</span>
            </div>
          </div>
        )}

        {screenIndex === 12 && (
          <div className="space-y-2.5">
            <div className="font-display text-base font-bold">Daily Shift Summary · R-07</div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-[10px] bg-[#14181E] p-3">
                <div className="text-[10px] text-[#B8B4AA]">DELIVERED</div>
                <div className="font-display text-2xl font-bold text-[#2FBF71]">6</div>
              </div>
              <div className="rounded-[10px] bg-[#14181E] p-3">
                <div className="text-[10px] text-[#B8B4AA]">FAILED / RETRY</div>
                <div className="font-display text-2xl font-bold text-[#E5484D]">1</div>
              </div>
              <div className="col-span-2 rounded-[10px] border border-[#FFB020]/40 bg-[#14181E] p-3">
                <div className="text-[10px] text-[#B8B4AA]">TOTAL COD TO DEPOSIT</div>
                <div className="font-display text-2xl font-bold text-[#FFB020]">
                  ₹{rider.codCollectedInr.toLocaleString('en-IN')}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Outdoor Dark 5-Tab Bottom Bar */}
      <div className="grid grid-cols-5 border-t border-white/15 bg-[#14181E] px-1 py-2">
        {navTabs.map((tab) => {
          const Icon = tab.icon;
          const active = screen.navTab === tab.id;
          return (
            <div
              key={tab.id}
              className={`flex flex-col items-center gap-0.5 text-[9px] font-bold ${
                active ? 'text-[#FF5A1F]' : 'text-[#B8B4AA]'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{tab.id}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
