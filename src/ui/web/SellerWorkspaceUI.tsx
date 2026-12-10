import { useState } from 'react';
import { AlertTriangle, CheckCircle2, FileSpreadsheet, RotateCcw, Truck } from 'lucide-react';
import { DEMO_SELLERS, DEMO_SHIPMENTS } from '../../data/demo';
import { rangeProgress } from '../../scenes/choreography';
import { StatusChip } from '../../components/StatusChip';

interface SellerWorkspaceUIProps {
  p: number;
  isStatic: boolean;
}

/**
 * S05 Seller Workspace (Section 8):
 * 0.00-0.20: Business overview (orders, pending pickups, returns, COD due)
 * 0.20-0.45: CSV upload fills bulk table; rows validate; 1 error shown and fixed
 * 0.45-0.65: Select rows, request pickup, statuses change
 * 0.65-1.00: Return approved; business report SVG chart draws
 */
export function SellerWorkspaceUI({ p, isStatic }: SellerWorkspaceUIProps) {
  const seller = DEMO_SELLERS[0]; // Demo Seller – Kaveri Crafts
  const sellerOrders = DEMO_SHIPMENTS.filter((s) => s.senderId === seller.id);
  const pendingPickups = sellerOrders.filter((s) => ['BOOKED', 'PICKUP_ASSIGNED', 'PICKUP_FAILED'].includes(s.status)).length;
  const returnCount = DEMO_SHIPMENTS.filter((s) => ['RETURN_INITIATED', 'RETURNED'].includes(s.status)).length;

  const [manualFix, setManualFix] = useState(false);
  const [manualPickupRequested, setManualPickupRequested] = useState(false);
  const [manualReturnApproved, setManualReturnApproved] = useState(false);

  const effP = isStatic ? 0.96 : p;
  const csvUploaded = effP >= 0.2;
  const errorFixed = manualFix || effP >= 0.36;
  const pickupRequested = manualPickupRequested || effP >= 0.52;
  const returnApproved = manualReturnApproved || effP >= 0.72;
  const chartDraw = isStatic ? 1 : rangeProgress(effP, 0.7, 0.96);

  const csvRows = [
    { id: 'AGX-DEMO-240117', dest: 'Coimbatore', weight: '1.8 kg', cod: '₹1,249', valid: true },
    { id: 'AGX-DEMO-240118', dest: 'Coimbatore', weight: '0.9 kg', cod: 'Prepaid', valid: true },
    {
      id: 'AGX-DEMO-240119',
      dest: errorFixed ? 'Madurai (625020)' : 'Missing PIN code',
      weight: '2.4 kg',
      cod: '₹1,850',
      valid: errorFixed,
    },
  ];

  return (
    <div className="min-h-[430px] space-y-4 bg-[#0B0D10] p-4 text-[#F4F1EA]">
      {/* Seller Header + Overview KPIs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <div className="font-display text-base font-bold text-[#F4F1EA]">{seller.name}</div>
          <div className="text-xs text-[#B8B4AA]">Verified Seller Account · {seller.city} Origin Hub</div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setManualFix(true)}
            className="inline-flex items-center gap-1.5 rounded-[8px] border border-white/15 bg-[#14181E] px-3 py-1.5 text-xs text-[#F4F1EA] hover:border-[#FF5A1F]"
          >
            <FileSpreadsheet className="h-3.5 w-3.5 text-[#FFB020]" aria-hidden="true" />
            <span>{errorFixed ? 'CSV Validated (3/3)' : 'Fix CSV Row Error'}</span>
          </button>
          <button
            type="button"
            onClick={() => setManualPickupRequested(true)}
            className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#FF5A1F] px-3 py-1.5 text-xs font-semibold text-[#0B0D10] hover:bg-[#ff713d]"
          >
            <Truck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{pickupRequested ? 'Pickup Requested' : 'Request Pickup'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <div className="rounded-[10px] border border-white/10 bg-[#14181E] px-3 py-2.5">
          <div className="text-[11px] text-[#B8B4AA]">Seller Orders</div>
          <div className="font-display text-xl font-bold tabular-nums">{sellerOrders.length}</div>
        </div>
        <div className="rounded-[10px] border border-white/10 bg-[#14181E] px-3 py-2.5">
          <div className="text-[11px] text-[#B8B4AA]">Pending Pickups</div>
          <div className="font-display text-xl font-bold tabular-nums text-[#FFB020]">{pendingPickups}</div>
        </div>
        <div className="rounded-[10px] border border-white/10 bg-[#14181E] px-3 py-2.5">
          <div className="text-[11px] text-[#B8B4AA]">Network Returns</div>
          <div className="font-display text-xl font-bold tabular-nums">{returnCount}</div>
        </div>
        <div className="rounded-[10px] border border-white/10 bg-[#14181E] px-3 py-2.5">
          <div className="text-[11px] text-[#B8B4AA]">COD Settlement Due</div>
          <div className="font-display text-xl font-bold tabular-nums text-[#2FBF71]">
            ₹{seller.codPendingInr.toLocaleString('en-IN')}
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Bulk CSV Table */}
        <div className="rounded-[10px] border border-white/10 bg-[#14181E] p-3.5 lg:col-span-7">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#F4F1EA]">Bulk CSV Upload Queue</span>
            <span className="font-mono-id text-[11px] text-[#B8B4AA]">
              {csvUploaded ? 'kaveri_batch_dec.csv' : 'Awaiting upload'}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-white/10 text-[10px] font-mono-id text-[#B8B4AA]">
                <tr>
                  <th className="py-1.5 pr-2">ID</th>
                  <th className="py-1.5 pr-2">Destination</th>
                  <th className="py-1.5 pr-2">COD</th>
                  <th className="py-1.5">Validation / Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {csvRows.map((row) => (
                  <tr key={row.id}>
                    <td className="py-2 pr-2 font-mono-id text-[#F4F1EA]">{row.id}</td>
                    <td className={`py-2 pr-2 ${row.valid ? 'text-[#B8B4AA]' : 'text-[#E5484D] font-medium'}`}>
                      {row.dest}
                    </td>
                    <td className="py-2 pr-2 font-mono-id">{row.cod}</td>
                    <td className="py-2">
                      {!row.valid ? (
                        <span className="inline-flex items-center gap-1 text-[11px] text-[#E5484D]">
                          <AlertTriangle className="h-3 w-3" aria-hidden="true" /> Fix PIN
                        </span>
                      ) : pickupRequested ? (
                        <StatusChip status="PICKUP_ASSIGNED" compact />
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] text-[#2FBF71]">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> Ready
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Return Approval & SVG Business Report Chart */}
        <div className="space-y-3 lg:col-span-5">
          <div className="rounded-[10px] border border-white/10 bg-[#14181E] p-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-mono-id text-[#FFB020]">RETURN REQUEST · AGX-DEMO-240137</div>
                <div className="mt-0.5 text-xs text-[#B8B4AA]">Customer unavailable · RTO verification</div>
              </div>
              <button
                type="button"
                onClick={() => setManualReturnApproved(true)}
                className={`inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1 text-[11px] font-semibold ${
                  returnApproved
                    ? 'bg-[#2FBF71]/20 text-[#2FBF71] border border-[#2FBF71]/40'
                    : 'bg-[#FF5A1F] text-[#0B0D10]'
                }`}
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>{returnApproved ? 'Approved' : 'Approve Return'}</span>
              </button>
            </div>
          </div>

          <div className="rounded-[10px] border border-white/10 bg-[#14181E] p-3">
            <div className="mb-2 flex items-center justify-between text-[11px]">
              <span className="font-medium text-[#F4F1EA]">Weekly Dispatch &amp; COD Trend</span>
              <span className="font-mono-id text-[#B8B4AA]">Demo data</span>
            </div>
            <svg viewBox="0 0 280 96" className="h-24 w-full" role="img" aria-label="Seller weekly dispatch trend chart">
              <line x1="8" y1="80" x2="272" y2="80" stroke="rgba(244,241,234,0.12)" />
              <line x1="8" y1="45" x2="272" y2="45" stroke="rgba(244,241,234,0.08)" strokeDasharray="3 3" />
              <polyline
                fill="none"
                stroke="#FF5A1F"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="14,70 58,56 102,62 146,40 190,32 234,22 266,14"
                strokeDasharray="320"
                strokeDashoffset={Math.round(320 * (1 - chartDraw))}
              />
              {[
                [14, 70],
                [58, 56],
                [102, 62],
                [146, 40],
                [190, 32],
                [234, 22],
                [266, 14],
              ].map(([cx, cy], idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r="3.5"
                  fill="#FFB020"
                  opacity={chartDraw > idx / 7 ? 1 : 0.15}
                />
              ))}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
