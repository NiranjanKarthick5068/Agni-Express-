import { useState } from 'react';
import {
  Bell,
  CheckCircle2,
  Headphones,
  Home,
  MapPin,
  Package,
  PlusCircle,
  User,
} from 'lucide-react';
import { BRAND } from '../../design/tokens';
import { CORE_STATUS_ORDER, DEMO_CUSTOMERS, DEMO_SHIPMENTS, HERO_SHIPMENT } from '../../data/demo';
import { S11_CUSTOMER_SCREENS, typedSlice } from '../../scenes/choreographyFull';
import { StatusChip } from '../../components/StatusChip';

interface CustomerAppScreensProps {
  screenIndex: number;
  localP: number;
}

/**
 * S11 Flutter Material 3 Customer App — ALL 15 distinct screens (Section 9).
 * Light warm paper #F4F1EA palette, M3 app bar, 48 dp touch targets, 5-tab bottom navigation.
 */
export function CustomerAppScreens({ screenIndex, localP }: CustomerAppScreensProps) {
  const [sizeChip, setSizeChip] = useState<'Small' | 'Medium' | 'Large'>('Medium');
  const [weightKg, setWeightKg] = useState(1.8);
  const [codOn, setCodOn] = useState(true);

  const screen = S11_CUSTOMER_SCREENS[screenIndex] ?? S11_CUSTOMER_SCREENS[0];
  const customer = DEMO_CUSTOMERS[0];

  const navTabs = [
    { id: 'Home', icon: Home },
    { id: 'Shipments', icon: Package },
    { id: 'Book', icon: PlusCircle },
    { id: 'Support', icon: Headphones },
    { id: 'Profile', icon: User },
  ];

  const showChrome = screenIndex >= 3;

  return (
    <div className="flex h-full flex-col bg-[#F4F1EA] text-[#0B0D10]">
      {/* Material 3 Top App Bar */}
      {showChrome && (
        <div className="flex items-center justify-between border-b border-[#0B0D10]/10 bg-white px-4 py-3">
          <div>
            <div className="font-display text-sm font-bold text-[#0B0D10]">{screen.title}</div>
            <div className="text-[10px] font-mono-id text-[#0B0D10]/55">{BRAND.wordmark} · M3</div>
          </div>
          <span className="rounded-full bg-[#FF5A1F]/15 px-2 py-0.5 font-mono-id text-[10px] font-semibold text-[#FF5A1F]">
            {screenIndex + 1}/15
          </span>
        </div>
      )}

      {/* Active Screen Content (15 distinct layouts) */}
      <div className="flex-1 overflow-y-auto p-3.5 text-xs">
        {screenIndex === 0 && (
          <div className="flex h-full flex-col items-center justify-center rounded-[20px] bg-[#0B0D10] p-6 text-center text-[#F4F1EA]">
            <div className="flex h-16 w-16 items-center justify-center rounded-[16px] bg-[#FF5A1F] text-[#0B0D10] shadow-lg">
              <Package className="h-9 w-9" aria-hidden="true" />
            </div>
            <div className="mt-4 font-display text-2xl font-bold tracking-tight">{BRAND.wordmark}</div>
            <p className="mt-1 text-xs text-[#B8B4AA]">From booking to doorstep</p>
          </div>
        )}

        {screenIndex === 1 && (
          <div className="flex h-full flex-col justify-between py-4">
            <div className="rounded-[20px] bg-white p-5 shadow-sm">
              <div className="font-mono-id text-[10px] text-[#FF5A1F]">ONBOARDING · SLIDE {Math.min(3, Math.floor(localP * 3) + 1)} OF 3</div>
              <h4 className="mt-2 font-display text-xl font-bold">Book in 60 seconds, track every hub scan live.</h4>
              <p className="mt-2 text-xs text-[#0B0D10]/70">Instant COD receipts, saved addresses, and doorstep OTP security.</p>
            </div>
            <div className="flex items-center justify-center gap-2">
              {[0, 1, 2].map((dot) => (
                <span key={dot} className={`h-2 rounded-full ${dot === Math.min(2, Math.floor(localP * 3)) ? 'w-6 bg-[#FF5A1F]' : 'w-2 bg-[#0B0D10]/20'}`} />
              ))}
            </div>
          </div>
        )}

        {screenIndex === 2 && (
          <div className="space-y-4 pt-6">
            <div>
              <div className="font-display text-xl font-bold">Welcome back</div>
              <p className="text-xs text-[#0B0D10]/65">Sign in with your mobile number</p>
            </div>
            <div className="rounded-[12px] border border-[#0B0D10]/15 bg-white p-3">
              <div className="text-[10px] font-mono-id text-[#0B0D10]/50">MOBILE NUMBER</div>
              <div className="mt-1 font-mono-id text-sm font-semibold">{customer.phone}</div>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {['•', '•', '•', '7'].map((ch, idx) => (
                <div key={idx} className="flex h-12 items-center justify-center rounded-[12px] border border-[#FF5A1F]/60 bg-white font-mono-id text-lg font-bold">
                  {localP > idx * 0.2 ? ch : ''}
                </div>
              ))}
            </div>
            <div className="flex h-12 items-center justify-center rounded-[12px] bg-[#FF5A1F] font-semibold text-[#0B0D10]">
              Verify &amp; Continue
            </div>
          </div>
        )}

        {screenIndex === 3 && (
          <div className="space-y-3">
            <div className="rounded-[16px] bg-[#0B0D10] p-3.5 text-[#F4F1EA]">
              <div className="flex items-center justify-between">
                <span className="font-mono-id text-[11px] text-[#FFB020]">{HERO_SHIPMENT.id}</span>
                <StatusChip status={HERO_SHIPMENT.status} compact />
              </div>
              <div className="mt-2 font-display text-base font-bold">Chennai → Coimbatore</div>
              <div className="mt-1 text-[11px] text-[#B8B4AA]">Expected: {HERO_SHIPMENT.expectedDate} · COD ₹1,249</div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {['Book Parcel', 'Track Live', 'COD Ledger', 'Support'].map((act) => (
                <div key={act} className="flex h-12 items-center justify-center rounded-[12px] border border-[#0B0D10]/10 bg-white font-semibold">
                  {act}
                </div>
              ))}
            </div>
          </div>
        )}

        {screenIndex === 4 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-[12px] bg-white p-3 font-mono-id text-[10px]">
              <span className="font-bold text-[#FF5A1F]">1. Route</span>
              <span>2. Pickup</span>
              <span>3. Details</span>
              <span>4. Confirm</span>
            </div>
            <div className="rounded-[16px] bg-white p-4 space-y-2">
              <div className="font-display text-base font-bold">Start a new parcel booking</div>
              <p className="text-[#0B0D10]/70">Standard courier pickup from Chennai to Coimbatore.</p>
              <div className="flex h-12 items-center justify-center rounded-[12px] bg-[#FF5A1F] font-semibold text-[#0B0D10]">
                Choose Pickup Address
              </div>
            </div>
          </div>
        )}

        {screenIndex === 5 && (
          <div className="space-y-2.5">
            <div className="text-[11px] font-semibold text-[#0B0D10]/70">Saved Pickup Addresses</div>
            {customer.savedAddresses.map((addr, idx) => (
              <div
                key={addr}
                className={`rounded-[12px] border p-3 ${
                  idx === 0 ? 'border-[#FF5A1F] bg-[#FF5A1F]/10' : 'border-[#0B0D10]/10 bg-white'
                }`}
              >
                <div className="flex items-center justify-between font-semibold">
                  <span>{idx === 0 ? 'Primary Warehouse' : 'Secondary Branch'}</span>
                  {idx === 0 && <CheckCircle2 className="h-4 w-4 text-[#FF5A1F]" aria-hidden="true" />}
                </div>
                <div className="mt-1 text-[11px] text-[#0B0D10]/75">{addr}</div>
              </div>
            ))}
          </div>
        )}

        {screenIndex === 6 && (
          <div className="space-y-2.5">
            <div className="rounded-[12px] border border-[#FF5A1F] bg-white p-3">
              <div className="text-[10px] font-mono-id text-[#FF5A1F]">RECEIVER NAME</div>
              <div className="mt-0.5 font-medium">{typedSlice(HERO_SHIPMENT.receiverName, Math.min(1, localP * 1.4)) || 'Demo Customer – A. Kumar'}</div>
            </div>
            <div className="rounded-[12px] border border-[#0B0D10]/15 bg-white p-3">
              <div className="text-[10px] font-mono-id text-[#0B0D10]/55">DELIVERY ADDRESS</div>
              <div className="mt-0.5 font-medium">{typedSlice('14 Race Course Rd, Coimbatore', localP) || '14 Race Course Rd, Coimbatore'}</div>
            </div>
            <div className="rounded-[12px] border border-[#0B0D10]/15 bg-white p-3">
              <div className="text-[10px] font-mono-id text-[#0B0D10]/55">PHONE</div>
              <div className="mt-0.5 font-mono-id">{HERO_SHIPMENT.receiverPhone}</div>
            </div>
          </div>
        )}

        {screenIndex === 7 && (
          <div className="space-y-3">
            <div>
              <div className="mb-1.5 text-[11px] font-semibold">Package Size</div>
              <div className="grid grid-cols-3 gap-2">
                {(['Small', 'Medium', 'Large'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSizeChip(sz)}
                    className={`h-11 rounded-[10px] border font-semibold ${
                      sizeChip === sz ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#0B0D10]' : 'border-[#0B0D10]/15 bg-white'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between rounded-[12px] bg-white p-3">
              <span>Weight (kg)</span>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setWeightKg((w) => Math.max(0.5, +(w - 0.2).toFixed(1)))} className="h-8 w-8 rounded-full bg-[#F4F1EA] font-bold">−</button>
                <span className="font-mono-id font-bold">{weightKg.toFixed(1)} kg</span>
                <button type="button" onClick={() => setWeightKg((w) => +(w + 0.2).toFixed(1))} className="h-8 w-8 rounded-full bg-[#F4F1EA] font-bold">+</button>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setCodOn((c) => !c)}
              className="flex h-12 w-full items-center justify-between rounded-[12px] bg-white px-3.5 font-semibold"
            >
              <span>Cash on Delivery (₹1,249)</span>
              <span className={`rounded-full px-2.5 py-0.5 text-[10px] ${codOn ? 'bg-[#2FBF71] text-[#0B0D10]' : 'bg-[#0B0D10]/15'}`}>
                {codOn ? 'ON' : 'OFF'}
              </span>
            </button>
          </div>
        )}

        {screenIndex === 8 && (
          <div className="space-y-3 rounded-[16px] bg-white p-4 text-center shadow-sm">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#2FBF71]" aria-hidden="true" />
            <div className="font-display text-lg font-bold">Booking Confirmed</div>
            <div className="rounded-[8px] bg-[#F4F1EA] py-2 font-mono-id text-sm font-bold text-[#FF5A1F]">
              {HERO_SHIPMENT.id}
            </div>
            <div className="text-[11px] text-[#0B0D10]/70">
              Chennai → Coimbatore · 1.8 kg · Tariff {BRAND.tbdToken}
            </div>
          </div>
        )}

        {screenIndex === 9 && (
          <div className="space-y-2.5">
            <svg viewBox="0 0 260 170" className="w-full rounded-[14px] bg-[#0B0D10]" role="img" aria-label="Customer app live route map">
              <path d="M 32 132 Q 130 48 228 92" fill="none" stroke="#FF5A1F" strokeWidth="4" />
              <circle cx="32" cy="132" r="7" fill="#FF5A1F" />
              <circle cx="228" cy="92" r="7" fill="#2FBF71" />
              <circle cx={32 + localP * 196} cy={104 - Math.sin(localP * Math.PI) * 32} r="8" fill="#FFB020" />
              <text x="20" y="154" fill="#F4F1EA" fontSize="10" fontFamily="JetBrains Mono, monospace">Chennai</text>
              <text x="178" y="122" fill="#F4F1EA" fontSize="10" fontFamily="JetBrains Mono, monospace">Coimbatore</text>
            </svg>
            <div className="rounded-[12px] bg-white p-3">
              <div className="font-mono-id text-xs font-bold">{HERO_SHIPMENT.id}</div>
              <div className="mt-0.5 text-[11px] text-[#0B0D10]/70">Demo Rider R-07 · Expected {HERO_SHIPMENT.expectedDate}</div>
            </div>
          </div>
        )}

        {screenIndex === 10 && (
          <div className="space-y-2">
            {CORE_STATUS_ORDER.slice(0, 8).map((st, idx) => (
              <div key={st} className="flex items-center gap-2.5 rounded-[10px] bg-white px-3 py-2">
                <span className={`h-2.5 w-2.5 rounded-full ${idx <= 6 ? 'bg-[#2FBF71]' : 'bg-[#0B0D10]/20'}`} />
                <span className="font-mono-id text-[11px] font-medium">{st}</span>
              </div>
            ))}
          </div>
        )}

        {screenIndex === 11 && (
          <div className="space-y-2">
            {DEMO_SHIPMENTS.slice(0, 5).map((sh) => (
              <div key={sh.id} className="rounded-[12px] bg-white p-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono-id text-[11px] font-bold">{sh.id}</span>
                  <StatusChip status={sh.status} compact surface="light" />
                </div>
                <div className="mt-1 text-[11px] text-[#0B0D10]/65">
                  {sh.originCity} → {sh.destinationCity} · {sh.weightKg} kg
                </div>
              </div>
            ))}
          </div>
        )}

        {screenIndex === 12 && (
          <div className="space-y-2">
            {[
              { title: 'Dispatched from Chennai Origin Hub', body: 'AGX-DEMO-240117 loaded onto Coimbatore line-haul van.' },
              { title: 'Inbound Scan Confirmed', body: 'Barcode verified at Chennai Origin Hub.' },
              { title: 'Pickup Completed', body: 'Collected from Demo Seller – Kaveri Crafts.' },
            ].map((n) => (
              <div key={n.title} className="flex gap-2.5 rounded-[12px] bg-white p-3">
                <Bell className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A1F]" aria-hidden="true" />
                <div>
                  <div className="font-semibold">{n.title}</div>
                  <div className="mt-0.5 text-[11px] text-[#0B0D10]/65">{n.body}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {screenIndex === 13 && (
          <div className="space-y-3">
            <div className="rounded-[12px] bg-white p-3">
              <div className="font-mono-id text-[10px] text-[#FF5A1F]">RAISE SUPPORT TICKET</div>
              <div className="mt-1 font-semibold">Linked Parcel: {HERO_SHIPMENT.id}</div>
              <div className="mt-2 rounded-[8px] bg-[#F4F1EA] p-2 text-[11px]">
                Requesting updated Coimbatore delivery slot confirmation.
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-[12px] border border-[#2FBF71]/50 bg-[#2FBF71]/15 p-3 text-[11px] font-semibold text-[#0B0D10]">
              <CheckCircle2 className="h-4 w-4 text-[#2FBF71]" aria-hidden="true" />
              <span>Ticket raised · Synced to Support Workspace</span>
            </div>
          </div>
        )}

        {screenIndex === 14 && (
          <div className="space-y-3">
            <div className="flex items-center gap-3 rounded-[14px] bg-white p-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0B0D10] font-display font-bold text-[#F4F1EA]">
                AK
              </div>
              <div>
                <div className="font-semibold">{customer.name}</div>
                <div className="font-mono-id text-[11px] text-[#0B0D10]/60">{customer.phone}</div>
              </div>
            </div>
            <div className="rounded-[12px] bg-white p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                <MapPin className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
                Saved Addresses ({customer.savedAddresses.length})
              </div>
              <div className="mt-1 text-[11px] text-[#0B0D10]/70">{customer.savedAddresses[0]}</div>
            </div>
            <div className="rounded-[10px] bg-[#0B0D10] px-3 py-2 text-center font-mono-id text-[10px] text-[#FFB020]">
              HANDOVER → DELIVERY PARTNER APP (S12)
            </div>
          </div>
        )}
      </div>

      {/* Flutter Material 3 5-Tab Bottom Navigation Bar */}
      {showChrome && (
        <div className="grid grid-cols-5 border-t border-[#0B0D10]/10 bg-white px-1 py-2">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const active = screen.navTab === tab.id;
            return (
              <div
                key={tab.id}
                className={`flex flex-col items-center gap-0.5 text-[9px] font-medium ${
                  active ? 'text-[#FF5A1F]' : 'text-[#0B0D10]/55'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{tab.id}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
