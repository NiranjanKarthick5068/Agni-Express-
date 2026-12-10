import { useState } from 'react';
import { BarChart3, Briefcase, Building2, CheckCircle2, ShieldCheck, Truck, Users } from 'lucide-react';
import { type ShipmentStatus } from '../../design/tokens';
import {
  DEMO_CUSTOMERS,
  DEMO_HUBS,
  DEMO_RIDERS,
  DEMO_SELLERS,
  DEMO_SHIPMENTS,
  getDemoMetrics,
} from '../../data/demo';
import {
  COURIER_PARTNER_OPPORTUNITIES,
  FIVE_MEMBER_TEAM,
  FOUR_CHANNELS,
  TIRUCHENGODE_HQ,
} from '../../data/businessPlan';
import { StatusChip } from '../../components/StatusChip';

interface AdminDashboardUIProps {
  p: number;
  isStatic: boolean;
}

type AdminSection = 'shipments' | 'directory' | 'riders' | 'hubs' | 'reports' | 'owner';

export function AdminDashboardUI({ p, isStatic }: AdminDashboardUIProps) {
  const metrics = getDemoMetrics();
  const [manualTab, setManualTab] = useState<AdminSection | null>(null);
  const [statusFilter, setStatusFilter] = useState<'ALL' | ShipmentStatus>('ALL');
  const [assignedToR07, setAssignedToR07] = useState(false);

  const effP = isStatic ? 0.92 : p;
  const derivedTab: AdminSection =
    effP < 0.35
      ? 'shipments'
      : effP < 0.5
        ? 'directory'
        : effP < 0.68
          ? 'riders'
          : effP < 0.82
            ? 'hubs'
            : 'reports';
  const activeTab = manualTab ?? derivedTab;

  const autoFilter: 'ALL' | ShipmentStatus =
    manualTab === null && effP >= 0.22 && effP < 0.35 ? 'IN_TRANSIT' : statusFilter;
  const filteredShipments =
    autoFilter === 'ALL'
      ? DEMO_SHIPMENTS.slice(0, 6)
      : DEMO_SHIPMENTS.filter((s) => s.status === autoFilter);

  const codCollected = DEMO_RIDERS.reduce((sum, r) => sum + r.codCollectedInr, 0);
  const codPending = DEMO_SELLERS.reduce((sum, s) => sum + s.codPendingInr, 0);
  const isR07Assigned = assignedToR07 || effP >= 0.58;

  const navItems: { id: AdminSection; label: string; icon: typeof Truck }[] = [
    { id: 'shipments', label: `Shipments (${metrics.totalShipments})`, icon: Truck },
    { id: 'directory', label: `Users (${metrics.totalCustomers + metrics.totalSellers})`, icon: Users },
    { id: 'riders', label: `Riders (${metrics.totalRiders})`, icon: ShieldCheck },
    { id: 'hubs', label: `Hubs & COD (${metrics.totalHubs})`, icon: Building2 },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'owner', label: 'Owner & 4 Channels', icon: Briefcase },
  ];

  return (
    <div className="grid min-h-[440px] grid-cols-12 bg-[#0E1217] text-[#F4F1EA]">
      {/* Admin Sidebar */}
      <aside className="col-span-12 border-b border-white/10 bg-[#0B0D10] p-3.5 md:col-span-3 md:border-r md:border-b-0">
        <div className="mb-3 text-xs font-semibold text-[#FF5A1F]">
          Admin Control Tower
        </div>
        <nav className="flex flex-wrap gap-1 md:flex-col" aria-label="Admin sections">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setManualTab(item.id)}
                className={`flex items-center gap-2 rounded-md px-2.5 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#FF5A1F] text-[#0B0D10] font-semibold'
                    : 'text-zinc-400 hover:bg-white/5 hover:text-[#F4F1EA]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Control Panel */}
      <div className="col-span-12 space-y-3.5 bg-[#10141A] p-4 md:col-span-9">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-lg border border-white/10 bg-[#14181E] px-3 py-2">
            <div className="text-[11px] text-zinc-500">Total Shipments</div>
            <div className="font-display text-lg font-bold tabular-nums text-[#F4F1EA]">{metrics.totalShipments}</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#14181E] px-3 py-2">
            <div className="text-[11px] text-zinc-500">In Transit / Hub</div>
            <div className="font-display text-lg font-bold tabular-nums text-blue-400">{metrics.inTransitCount}</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#14181E] px-3 py-2">
            <div className="text-[11px] text-zinc-500">Delivered</div>
            <div className="font-display text-lg font-bold tabular-nums text-[#2FBF71]">{metrics.deliveredCount}</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#14181E] px-3 py-2">
            <div className="text-[11px] text-zinc-500">Total COD Ledger</div>
            <div className="font-display text-lg font-bold tabular-nums text-[#FFB020]">
              ₹{metrics.totalCodInr.toLocaleString('en-IN')}
            </div>
          </div>
        </div>

        {activeTab === 'shipments' && (
          <div className="rounded-lg border border-white/10 bg-[#14181E] p-3">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#F4F1EA]">Live Shipment Ledger</span>
              <div className="flex flex-wrap gap-1">
                {(['ALL', 'IN_TRANSIT', 'DELIVERED', 'DELIVERY_FAILED'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => {
                      setManualTab('shipments');
                      setStatusFilter(f);
                    }}
                    className={`rounded border px-2 py-0.5 text-[10px] font-mono-id transition-colors ${
                      autoFilter === f
                        ? 'border-[#FF5A1F] bg-[#FF5A1F] font-semibold text-[#0B0D10]'
                        : 'border-white/10 bg-[#0B0D10] text-zinc-400 hover:border-white/25'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-white/10 bg-[#0E1217] text-[11px] font-semibold text-zinc-400">
                  <tr>
                    <th className="px-2 py-1.5">ID</th>
                    <th className="px-2 py-1.5">Corridor</th>
                    <th className="px-2 py-1.5">Rider</th>
                    <th className="px-2 py-1.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {filteredShipments.map((s) => (
                    <tr key={s.id} className="hover:bg-white/[0.03]">
                      <td className="px-2 py-1.5 font-mono-id font-medium text-[#F4F1EA]">{s.id}</td>
                      <td className="px-2 py-1.5 text-zinc-400">{s.originCity} → {s.destinationCity}</td>
                      <td className="px-2 py-1.5 text-zinc-400">{s.riderName}</td>
                      <td className="px-2 py-1.5"><StatusChip status={s.status} compact /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'directory' && (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-white/10 bg-[#14181E] p-3">
              <div className="mb-2 text-xs font-semibold text-[#F4F1EA]">Customers ({DEMO_CUSTOMERS.length})</div>
              <div className="divide-y divide-white/10 text-xs">
                {DEMO_CUSTOMERS.slice(0, 5).map((c) => (
                  <div key={c.id} className="flex items-center justify-between py-1.5">
                    <span className="truncate font-medium text-zinc-200">{c.name}</span>
                    <span className="font-mono-id text-[10px] text-zinc-500">{c.city}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#14181E] p-3">
              <div className="mb-2 text-xs font-semibold text-[#F4F1EA]">Sellers &amp; Verification ({DEMO_SELLERS.length})</div>
              <div className="divide-y divide-white/10 text-xs">
                {DEMO_SELLERS.map((s) => (
                  <div key={s.id} className="flex items-center justify-between py-1.5">
                    <span className="truncate font-medium text-zinc-200">{s.name}</span>
                    <span
                      className={`font-mono-id text-[10px] font-semibold ${
                        s.verified ? 'text-[#2FBF71]' : 'text-[#FFB020]'
                      }`}
                    >
                      {s.verified ? 'Verified' : 'KYC Pending'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'riders' && (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-white/10 bg-[#14181E] p-3">
              <div className="mb-2 text-xs font-semibold text-[#F4F1EA]">Unassigned Pickup Queue</div>
              <div className="rounded-md border border-white/10 bg-[#0B0D10] p-3 text-xs">
                <div className="font-mono-id font-bold text-[#FF5A1F]">AGX-DEMO-240117</div>
                <div className="mt-0.5 text-zinc-400">Chennai Origin Hub → Coimbatore · 1.8 kg</div>
                <button
                  type="button"
                  onClick={() => setAssignedToR07(true)}
                  className={`mt-2.5 rounded-md px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                    isR07Assigned
                      ? 'border border-[#2FBF71]/40 bg-[#2FBF71]/15 text-[#2FBF71]'
                      : 'bg-[#FF5A1F] text-[#0B0D10] hover:bg-[#ff6e3a]'
                  }`}
                >
                  {isR07Assigned ? 'Assigned to Demo Rider R-07' : 'Assign to Demo Rider R-07'}
                </button>
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#14181E] p-3">
              <div className="mb-2 text-xs font-semibold text-[#F4F1EA]">Active Fleet ({metrics.activeRiders}/{metrics.totalRiders})</div>
              <div className="space-y-1.5 text-xs">
                {DEMO_RIDERS.slice(0, 4).map((r) => (
                  <div
                    key={r.id}
                    className={`flex items-center justify-between rounded-md border px-2.5 py-1.5 ${
                      r.code === 'R-07' && isR07Assigned
                        ? 'border-[#2FBF71]/40 bg-[#2FBF71]/10'
                        : 'border-white/10 bg-[#0B0D10]'
                    }`}
                  >
                    <span className="font-medium text-zinc-200">{r.name}</span>
                    <span className="font-mono-id text-[10px] font-semibold text-[#2FBF71]">
                      {r.code === 'R-07' && isR07Assigned ? 'Assigned · AGX-240117' : r.vehicle}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'hubs' && (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-white/10 bg-[#14181E] p-3">
              <div className="mb-2 text-xs font-semibold text-[#F4F1EA]">Hub Load Panels ({DEMO_HUBS.length})</div>
              <div className="space-y-2.5 text-xs">
                {DEMO_HUBS.map((h) => {
                  const load = DEMO_SHIPMENTS.filter((s) => s.originHub === h.name || s.destinationHub === h.name).length;
                  return (
                    <div key={h.id} className="space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="font-medium text-zinc-200">{h.name}</span>
                        <span className="font-mono-id text-zinc-400">{load} parcels</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/10">
                        <div className="h-full rounded-full bg-[#FF5A1F]" style={{ width: `${Math.min(100, load * 4)}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="space-y-2 rounded-lg border border-white/10 bg-[#14181E] p-3">
              <div className="text-xs font-semibold text-[#F4F1EA]">COD Reconciliation</div>
              <div className="flex justify-between rounded-md bg-[#0B0D10] px-3 py-2 text-xs">
                <span className="text-zinc-400">Rider COD Collected</span>
                <span className="font-mono-id font-semibold text-[#2FBF71]">₹{codCollected.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between rounded-md bg-[#0B0D10] px-3 py-2 text-xs">
                <span className="text-zinc-400">Seller COD Pending</span>
                <span className="font-mono-id font-semibold text-[#FFB020]">₹{codPending.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between rounded-md bg-[#0B0D10] px-3 py-2 text-xs">
                <span className="text-zinc-400">Settled Batch</span>
                <span className="inline-flex items-center gap-1 font-mono-id font-semibold text-[#F4F1EA]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#2FBF71]" aria-hidden="true" />
                  ₹8,349
                </span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-white/10 bg-[#14181E] p-3">
              <div className="text-[11px] font-semibold text-[#F4F1EA]">Delivery Trend</div>
              <svg viewBox="0 0 180 76" className="mt-2 h-20 w-full" role="img" aria-label="Delivery trend sparkline">
                <line x1="6" y1="68" x2="174" y2="68" stroke="rgba(244,241,234,0.12)" />
                <polyline fill="none" stroke="#2FBF71" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" points="10,60 45,52 80,44 115,36 150,24 172,14" />
              </svg>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#14181E] p-3">
              <div className="text-[11px] font-semibold text-[#F4F1EA]">Status Mix (26 total)</div>
              <div className="mt-2 space-y-1.5 text-[11px] font-mono-id">
                <div className="flex justify-between"><span className="text-blue-400">In Transit/Hub</span><span className="font-semibold text-[#F4F1EA]">{metrics.inTransitCount}</span></div>
                <div className="flex justify-between"><span className="text-[#2FBF71]">Delivered</span><span className="font-semibold text-[#F4F1EA]">{metrics.deliveredCount}</span></div>
                <div className="flex justify-between"><span className="text-[#E5484D]">Exceptions</span><span className="font-semibold text-[#F4F1EA]">{metrics.exceptionCount}</span></div>
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#14181E] p-3">
              <div className="text-[11px] font-semibold text-[#F4F1EA]">Hub Comparison</div>
              <div className="mt-2 flex h-16 items-end gap-2">
                {[82, 68, 42, 34].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t bg-[#FF5A1F]" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'owner' && (
          <div className="space-y-3">
            <div className="grid gap-2.5 sm:grid-cols-4">
              {FOUR_CHANNELS.map((ch) => (
                <div key={ch.id} className="rounded-lg border border-white/10 bg-[#14181E] p-2.5">
                  <div className="font-mono-id text-[10px] font-semibold" style={{ color: ch.color }}>
                    Channel 0{ch.number} · {ch.shortName}
                  </div>
                  <div className="mt-1 text-[11px] font-semibold leading-snug text-[#F4F1EA]">{ch.title}</div>
                  <div className="mt-1 text-[10px] text-zinc-400">{ch.ownershipLabel}</div>
                </div>
              ))}
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-white/10 bg-[#14181E] p-3 text-xs">
                <div className="text-[11px] font-semibold text-[#FF5A1F]">Partner Pipeline ({COURIER_PARTNER_OPPORTUNITIES.length})</div>
                <div className="mt-1.5 space-y-1 text-[11px] text-zinc-400">
                  <div className="flex justify-between gap-2">
                    <span>Priority 1 (DTDC / Delhivery / Shadowfax / Ekart)</span>
                    <span className="font-mono-id font-semibold text-[#F4F1EA]">
                      {COURIER_PARTNER_OPPORTUNITIES.filter((p) => p.priority === 'Priority 1').length}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span>Confirmed Written Agreements</span>
                    <span className="font-mono-id font-semibold text-[#FFB020]">0 (Pending)</span>
                  </div>
                </div>
              </div>
              <div className="rounded-lg border border-white/10 bg-[#14181E] p-3 text-xs">
                <div className="text-[11px] font-semibold text-[#2FBF71]">Tiruchengode Territory</div>
                <div className="mt-1 text-[11px] font-semibold text-[#F4F1EA]">{TIRUCHENGODE_HQ.shortLabel}</div>
                <div className="mt-0.5 text-[10px] text-zinc-400">
                  Zone 1 Core (6) · Zone 2 Scheduled (4) · Zone 3 Future (3) — Proposed pending launch
                </div>
              </div>
              <div className="rounded-lg border border-white/10 bg-[#14181E] p-3 text-xs">
                <div className="text-[11px] font-semibold text-blue-400">5-Member Operations Team</div>
                <div className="mt-1 text-[11px] font-medium text-zinc-200">
                  {FIVE_MEMBER_TEAM.map((m) => m.shortTitle).join(' · ')}
                </div>
                <div className="mt-0.5 text-[10px] text-zinc-400">Phased hiring aligned with ₹1–2L launch cash flow</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
