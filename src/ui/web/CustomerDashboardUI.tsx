import { useState } from 'react';
import { Bell, CheckCircle2, FileText, MapPin, PackagePlus, Truck } from 'lucide-react';
import { BRAND } from '../../design/tokens';
import { CORE_STATUS_ORDER, DEMO_CUSTOMERS, DEMO_SHIPMENTS, HERO_SHIPMENT } from '../../data/demo';
import { rangeProgress } from '../../scenes/choreography';
import { typedSlice } from '../../scenes/choreographyFull';
import { StatusChip } from '../../components/StatusChip';

interface CustomerDashboardUIProps {
  p: number;
  isStatic: boolean;
}

/**
 * S04 Customer Dashboard (Section 8):
 * 0.00-0.30: Sidebar expands; 4 cards count up; shipment list populates
 * 0.30-0.55: Row opens a tracking drawer with timeline
 * 0.55-0.90: Booking form: saved pickup address, delivery address, parcel details, price [TO CONFIRM]
 * 0.90-1.00: Booking success and notification toast
 */
export function CustomerDashboardUI({ p, isStatic }: CustomerDashboardUIProps) {
  const customer = DEMO_CUSTOMERS[0]; // Demo Customer – A. Kumar
  const customerShipments = DEMO_SHIPMENTS.filter((s) => s.receiverId === customer.id || s.isHero);

  const [manualTab, setManualTab] = useState<'shipments' | 'book' | null>(null);
  const [selectedId, setSelectedId] = useState<string>(HERO_SHIPMENT.id);
  const [bookedManually, setBookedManually] = useState(false);

  const effP = isStatic ? 0.96 : p;
  const activeTab = manualTab ?? (effP >= 0.55 ? 'book' : 'shipments');
  const drawerOpen = activeTab === 'shipments' && effP >= 0.3;
  const showToast = bookedManually || effP >= 0.9;

  const countScale = isStatic ? 1 : rangeProgress(effP, 0.04, 0.28);
  const deliveredCount = customerShipments.filter((s) => s.status === 'DELIVERED').length;
  const activeCount = customerShipments.filter((s) => s.status !== 'DELIVERED').length;
  const codTotal = customerShipments.reduce((sum, s) => sum + s.codAmountInr, 0);

  const selectedShipment = customerShipments.find((s) => s.id === selectedId) ?? HERO_SHIPMENT;
  const deliveryAddrTyped = typedSlice('14 Race Course Rd, Coimbatore', rangeProgress(effP, 0.62, 0.78));

  return (
    <div className="grid min-h-[430px] grid-cols-12 bg-[#0E1217] text-[#F4F1EA]">
      {/* Left Workspace Sidebar */}
      <aside className="col-span-12 border-b border-[#262C36] bg-[#10141A] p-3.5 md:col-span-3 md:border-r md:border-b-0">
        <div className="mb-3.5 flex items-center justify-between">
          <div className="min-w-0">
            <div className="font-display text-sm font-bold text-[#F4F1EA]">{BRAND.wordmark}</div>
            <div className="truncate text-[11px] text-[#9EA7B3]">{customer.name}</div>
          </div>
          <Bell className="h-4 w-4 shrink-0 text-[#FF5A1F]" aria-hidden="true" />
        </div>

        <nav className="flex gap-1.5 md:flex-col" aria-label="Customer workspace navigation">
          <button
            type="button"
            onClick={() => setManualTab('shipments')}
            className={`flex items-center gap-2 rounded-md px-3 py-2 text-xs font-medium transition-colors ${
              activeTab === 'shipments'
                ? 'bg-[#FF5A1F] text-[#0B0D10] font-semibold'
                : 'text-[#9EA7B3] hover:bg-[#1B212A] hover:text-[#F4F1EA]'
            }`}
          >
            <Truck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>My Shipments ({customerShipments.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setManualTab('book')}
            className={`flex items-center gap-2 rounded-md px-3 py-2 text-xs font-medium transition-colors ${
              activeTab === 'book'
                ? 'bg-[#FF5A1F] text-[#0B0D10] font-semibold'
                : 'text-[#9EA7B3] hover:bg-[#1B212A] hover:text-[#F4F1EA]'
            }`}
          >
            <PackagePlus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Book New Parcel</span>
          </button>
        </nav>

        <div className="mt-4 hidden rounded-md border border-[#262C36] bg-[#14181E] p-2.5 text-[11px] md:block">
          <div className="font-semibold text-[#9EA7B3]">Saved Addresses</div>
          {customer.savedAddresses.map((addr) => (
            <div key={addr} className="mt-1.5 flex items-start gap-1.5 text-[#D6DCE5]">
              <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-[#FF5A1F]" aria-hidden="true" />
              <span>{addr}</span>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Panel */}
      <div className="relative col-span-12 space-y-4 bg-[#0E1217] p-4 md:col-span-9">
        {/* 4 Metric Cards matching customerShipments rows */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {[
            { label: 'Total Orders', value: Math.round(customerShipments.length * countScale) },
            { label: 'Active Transit', value: Math.round(activeCount * countScale) },
            { label: 'Delivered', value: Math.round(deliveredCount * countScale) },
            { label: 'COD Value', value: `₹${Math.round(codTotal * countScale).toLocaleString('en-IN')}` },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-lg border border-[#262C36] bg-[#14181E] px-3 py-2.5">
              <div className="text-[11px] text-[#9EA7B3]">{kpi.label}</div>
              <div className="mt-0.5 font-display text-xl font-bold tabular-nums text-[#F4F1EA]">
                {kpi.value}
              </div>
            </div>
          ))}
        </div>

        {activeTab === 'shipments' ? (
          <div className="grid gap-3 lg:grid-cols-12">
            {/* Shipment Table */}
            <div className={`${drawerOpen ? 'lg:col-span-7' : 'lg:col-span-12'} overflow-x-auto rounded-lg border border-[#262C36] bg-[#14181E]`}>
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#262C36] bg-[#10141A] text-[11px] font-semibold text-[#9EA7B3]">
                  <tr>
                    <th className="px-3 py-2">Tracking ID</th>
                    <th className="px-3 py-2">Route</th>
                    <th className="px-3 py-2">COD</th>
                    <th className="px-3 py-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#262C36]">
                  {customerShipments.map((sh) => {
                    const isSel = selectedShipment.id === sh.id;
                    return (
                      <tr
                        key={sh.id}
                        onClick={() => setSelectedId(sh.id)}
                        className={`cursor-pointer transition-colors ${
                          isSel ? 'bg-[#1D2430]' : 'hover:bg-[#171C24]'
                        }`}
                      >
                        <td className="px-3 py-2 font-mono-id font-semibold text-[#F4F1EA]">{sh.id}</td>
                        <td className="px-3 py-2 text-[#C4CCD6]">
                          {sh.originCity} → {sh.destinationCity}
                        </td>
                        <td className="px-3 py-2 font-mono-id tabular-nums text-[#D6DCE5]">
                          {sh.codAmountInr > 0 ? `₹${sh.codAmountInr.toLocaleString('en-IN')}` : 'Prepaid'}
                        </td>
                        <td className="px-3 py-2">
                          <StatusChip status={sh.status} compact />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Slide-in Tracking Drawer */}
            {drawerOpen && (
              <div className="rounded-lg border border-[#303846] bg-[#14181E] p-3.5 lg:col-span-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-id text-xs font-bold text-[#F4F1EA]">{selectedShipment.id}</span>
                  <StatusChip status={selectedShipment.status} compact />
                </div>
                <p className="mt-1 text-[11px] text-[#9EA7B3]">
                  {selectedShipment.senderName} → {selectedShipment.receiverName}
                </p>
                <div className="mt-3 space-y-1.5">
                  {CORE_STATUS_ORDER.slice(0, 6).map((st, idx) => (
                    <div key={st} className="flex items-center gap-2 text-[11px]">
                      <span
                        className={`h-2 w-2 rounded-full ${idx <= 4 ? 'bg-[#2FBF71]' : 'bg-[#2E3642]'}`}
                      />
                      <span className={idx <= 4 ? 'font-medium text-[#F4F1EA]' : 'text-[#66707F]'}>
                        {st.replaceAll('_', ' ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Booking Form (p 0.55..0.90) */
          <div className="rounded-lg border border-[#262C36] bg-[#14181E] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-display text-sm font-semibold text-[#F4F1EA]">
                Book a Demo Parcel
              </h4>
              <span className="font-mono-id text-[11px] font-medium text-[#FFB020]">
                Estimated fare: {BRAND.tbdToken}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-md border border-[#262C36] bg-[#10141A] p-2.5 text-xs">
                <div className="text-[11px] font-medium text-[#9EA7B3]">Pickup Address (Saved)</div>
                <div className="mt-1 font-medium text-[#F4F1EA]">Demo Seller – Kaveri Crafts, Chennai</div>
              </div>
              <div className="rounded-md border border-[#FF5A1F]/40 bg-[#10141A] p-2.5 text-xs">
                <div className="text-[11px] font-medium text-[#9EA7B3]">Delivery Address</div>
                <div className="mt-1 font-mono-id text-[#F4F1EA]">{deliveryAddrTyped || '14 Race Course Rd, Coimbatore'}</div>
              </div>
              <div className="rounded-md border border-[#262C36] bg-[#10141A] p-2.5 text-xs">
                <div className="text-[11px] font-medium text-[#9EA7B3]">Parcel Details</div>
                <div className="mt-1 font-mono-id text-[#F4F1EA]">Medium box · 1.8 kg · COD ₹1,249</div>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-md border border-[#262C36] bg-[#10141A] p-2.5 text-xs">
                <div>
                  <div className="text-[11px] font-medium text-[#9EA7B3]">Quoted Tariff</div>
                  <div className="mt-0.5 font-mono-id font-semibold text-[#FFB020]">{BRAND.tbdToken}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setBookedManually(true)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#FF5A1F] px-3.5 py-2 text-xs font-semibold text-[#0B0D10] hover:bg-[#FF7340]"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Confirm Booking</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Booking Success Toast */}
        {showToast && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#2FBF71]/35 bg-[#2FBF71]/10 px-3.5 py-2 text-xs text-[#D5F5E3]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2FBF71]" aria-hidden="true" />
              <span>Booking confirmed · Demo tracking ID AGX-DEMO-240143 queued for pickup.</span>
            </div>
            <span className="font-mono-id text-[10px] font-semibold text-[#2FBF71]">BOOKED</span>
          </div>
        )}
      </div>
    </div>
  );
}
