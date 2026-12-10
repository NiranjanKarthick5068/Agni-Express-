import { useState } from 'react';
import { BarChart3, Building2, CheckCircle2, ShieldCheck, Truck, Users } from 'lucide-react';
import { type ShipmentStatus } from '../../design/tokens';
import {
  DEMO_CUSTOMERS,
  DEMO_HUBS,
  DEMO_RIDERS,
  DEMO_SELLERS,
  DEMO_SHIPMENTS,
  getDemoMetrics,
} from '../../data/demo';
import { StatusChip } from '../../components/StatusChip';

interface AdminDashboardUIProps {
  p: number;
  isStatic: boolean;
}

type AdminSection = 'shipments' | 'directory' | 'riders' | 'hubs' | 'reports';

/**
 * S06 Admin Dashboard (Section 8):
 * 0.00-0.15: Full-screen shell; sidebar; overview metrics (exact match to getDemoMetrics())
 * 0.15-0.35: Shipment table filters by status
 * 0.35-0.50: Customer list & seller list with verification state
 * 0.50-0.68: Rider allocation: assign pickup onto Demo Rider R-07
 * 0.68-0.82: Hub load panels; COD collected, pending and settled
 * 0.82-1.00: Reports: delivery trend, status mix, hub comparison
 */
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
  ];

  return (
    <div className="grid min-h-[440px] grid-cols-12 bg-[#0B0D10] text-[#F4F1EA]">
      {/* Admin Sidebar */}
      <aside className="col-span-12 border-b border-white/10 bg-[#14181E] p-3 md:col-span-3 md:border-r md:border-b-0">
        <div className="mb-3 font-mono-id text-[10px] tracking-wider text-[#FF5A1F]">
          ADMIN CONTROL TOWER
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
                className={`flex items-center gap-2 rounded-[8px] px-2.5 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#FF5A1F] text-[#0B0D10]'
                    : 'text-[#B8B4AA] hover:bg-white/5 hover:text-[#F4F1EA]'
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
      <div className="col-span-12 space-y-3.5 p-4 md:col-span-9">
        {/* Exact Ledger Totals matching data/demo.ts */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <div className="rounded-[8px] border border-white/10 bg-[#14181E] px-3 py-2">
            <div className="text-[10px] text-[#B8B4AA]">Total Shipments</div>
            <div className="font-display text-lg font-bold tabular-nums">{metrics.totalShipments}</div>
          </div>
          <div className="rounded-[8px] border border-white/10 bg-[#14181E] px-3 py-2">
            <div className="text-[10px] text-[#B8B4AA]">In Transit / Hub</div>
            <div className="font-display text-lg font-bold tabular-nums text-[#3B82F6]">{metrics.inTransitCount}</div>
          </div>
          <div className="rounded-[8px] border border-white/10 bg-[#14181E] px-3 py-2">
            <div className="text-[10px] text-[#B8B4AA]">Delivered</div>
            <div className="font-display text-lg font-bold tabular-nums text-[#2FBF71]">{metrics.deliveredCount}</div>
          </div>
          <div className="rounded-[8px] border border-white/10 bg-[#14181E] px-3 py-2">
            <div className="text-[10px] text-[#B8B4AA]">Total COD Ledger</div>
            <div className="font-display text-lg font-bold tabular-nums text-[#FFB020]">
              ₹{metrics.totalCodInr.toLocaleString('en-IN')}
            </div>
          </div>
        </div>

        {/* Active Tab Workspace */}
        {activeTab === 'shipments' && (
          <div className="rounded-[10px] border border-white/10 bg-[#14181E] p-3">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold">Live Shipment Ledger</span>
              <div className="flex flex-wrap gap-1">
                {(['ALL', 'IN_TRANSIT', 'DELIVERED', 'DELIVERY_FAILED'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => {
                      setManualTab('shipments');
                      setStatusFilter(f);
                    }}
                    className={`rounded-[6px] border px-2 py-0.5 text-[10px] font-mono-id ${
                      autoFilter === f
                        ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#0B0D10]'
                        : 'border-white/10 bg-[#0B0D10] text-[#B8B4AA]'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-white/10 text-[10px] font-mono-id text-[#B8B4AA]">
                  <tr>
                    <th className="py-1.5 pr-2">ID</th>
                    <th className="py-1.5 pr-2">Corridor</th>
                    <th className="py-1.5 pr-2">Rider</th>
                    <th className="py-1.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredShipments.map((s) => (
                    <tr key={s.id}>
                      <td className="py-1.5 pr-2 font-mono-id text-[#F4F1EA]">{s.id}</td>
                      <td className="py-1.5 pr-2 text-[#B8B4AA]">{s.originCity} → {s.destinationCity}</td>
                      <td className="py-1.5 pr-2 text-[#B8B4AA]">{s.riderName}</td>
                      <td className="py-1.5"><StatusChip status={s.status} compact /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'directory' && (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[10px] border border-white/10 bg-[#14181E] p-3">
              <div className="mb-2 text-xs font-semibold">Customers ({DEMO_CUSTOMERS.length})</div>
              <div className="space-y-1.5 text-xs">
                {DEMO_CUSTOMERS.slice(0, 5).map((c) => (
                  <div key={c.id} className="flex items-center justify-between rounded-[6px] bg-[#0B0D10] px-2.5 py-1.5">
                    <span className="truncate">{c.name}</span>
                    <span className="font-mono-id text-[10px] text-[#B8B4AA]">{c.city}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[10px] border border-white/10 bg-[#14181E] p-3">
              <div className="mb-2 text-xs font-semibold">Sellers &amp; Verification ({DEMO_SELLERS.length})</div>
              <div className="space-y-1.5 text-xs">
                {DEMO_SELLERS.map((s) => (
                  <div key={s.id} className="flex items-center justify-between rounded-[6px] bg-[#0B0D10] px-2.5 py-1.5">
                    <span className="truncate">{s.name}</span>
                    <span
                      className={`font-mono-id text-[10px] ${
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
            <div className="rounded-[10px] border border-white/10 bg-[#14181E] p-3">
              <div className="mb-2 text-xs font-semibold">Unassigned Pickup Queue</div>
              <div className="rounded-[8px] border border-[#FF5A1F]/50 bg-[#0B0D10] p-3 text-xs">
                <div className="font-mono-id text-[#FF5A1F]">AGX-DEMO-240117</div>
                <div className="mt-0.5 text-[#B8B4AA]">Chennai Origin Hub → Coimbatore · 1.8 kg</div>
                <button
                  type="button"
                  onClick={() => setAssignedToR07(true)}
                  className="mt-2.5 rounded-[6px] bg-[#FF5A1F] px-3 py-1 text-[11px] font-semibold text-[#0B0D10]"
                >
                  {isR07Assigned ? 'Assigned to Demo Rider R-07' : 'Assign to Demo Rider R-07'}
                </button>
              </div>
            </div>
            <div className="rounded-[10px] border border-white/10 bg-[#14181E] p-3">
              <div className="mb-2 text-xs font-semibold">Active Fleet ({metrics.activeRiders}/{metrics.totalRiders})</div>
              <div className="space-y-1.5 text-xs">
                {DEMO_RIDERS.slice(0, 4).map((r) => (
                  <div
                    key={r.id}
                    className={`flex items-center justify-between rounded-[6px] border px-2.5 py-1.5 ${
                      r.code === 'R-07' && isR07Assigned
                        ? 'border-[#2FBF71] bg-[#2FBF71]/10'
                        : 'border-white/5 bg-[#0B0D10]'
                    }`}
                  >
                    <span>{r.name}</span>
                    <span className="font-mono-id text-[10px] text-[#2FBF71]">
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
            <div className="rounded-[10px] border border-white/10 bg-[#14181E] p-3">
              <div className="mb-2 text-xs font-semibold">Hub Load Panels ({DEMO_HUBS.length})</div>
              <div className="space-y-2 text-xs">
                {DEMO_HUBS.map((h) => {
                  const load = DEMO_SHIPMENTS.filter((s) => s.originHub === h.name || s.destinationHub === h.name).length;
                  return (
                    <div key={h.id} className="space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span>{h.name}</span>
                        <span className="font-mono-id text-[#FFB020]">{load} parcels</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/10">
                        <div className="h-full rounded-full bg-[#FF5A1F]" style={{ width: `${Math.min(100, load * 4)}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="rounded-[10px] border border-white/10 bg-[#14181E] p-3 space-y-2">
              <div className="text-xs font-semibold">COD Reconciliation</div>
              <div className="flex justify-between rounded-[6px] bg-[#0B0D10] px-3 py-2 text-xs">
                <span className="text-[#B8B4AA]">Rider COD Collected</span>
                <span className="font-mono-id text-[#2FBF71]">₹{codCollected.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between rounded-[6px] bg-[#0B0D10] px-3 py-2 text-xs">
                <span className="text-[#B8B4AA]">Seller COD Pending</span>
                <span className="font-mono-id text-[#FFB020]">₹{codPending.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between rounded-[6px] bg-[#0B0D10] px-3 py-2 text-xs">
                <span className="text-[#B8B4AA]">Settled Batch</span>
                <span className="inline-flex items-center gap-1 font-mono-id text-[#F4F1EA]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#2FBF71]" aria-hidden="true" />
                  ₹8,349
                </span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-[10px] border border-white/10 bg-[#14181E] p-3">
              <div className="text-[11px] font-semibold">Delivery Trend</div>
              <svg viewBox="0 0 180 76" className="mt-2 h-20 w-full" role="img" aria-label="Delivery trend sparkline">
                <polyline fill="none" stroke="#2FBF71" strokeWidth="3" points="10,60 45,52 80,44 115,36 150,24 172,14" />
              </svg>
            </div>
            <div className="rounded-[10px] border border-white/10 bg-[#14181E] p-3">
              <div className="text-[11px] font-semibold">Status Mix (26 total)</div>
              <div className="mt-2 space-y-1.5 text-[11px] font-mono-id">
                <div className="flex justify-between"><span className="text-[#3B82F6]">In Transit/Hub</span><span>{metrics.inTransitCount}</span></div>
                <div className="flex justify-between"><span className="text-[#2FBF71]">Delivered</span><span>{metrics.deliveredCount}</span></div>
                <div className="flex justify-between"><span className="text-[#E5484D]">Exceptions</span><span>{metrics.exceptionCount}</span></div>
              </div>
            </div>
            <div className="rounded-[10px] border border-white/10 bg-[#14181E] p-3">
              <div className="text-[11px] font-semibold">Hub Comparison</div>
              <div className="mt-2 flex h-16 items-end gap-2">
                {[82, 68, 42, 34].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t bg-[#FF5A1F]/80" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
