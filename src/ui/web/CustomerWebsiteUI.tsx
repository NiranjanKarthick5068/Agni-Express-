import { useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, Package, Search, UserCheck } from 'lucide-react';
import { BRAND } from '../../design/tokens';
import { CORE_STATUS_ORDER, DEMO_SHIPMENTS, HERO_SHIPMENT } from '../../data/demo';
import { rangeProgress } from '../../scenes/choreography';
import { typedSlice } from '../../scenes/choreographyFull';
import { StatusChip } from '../../components/StatusChip';

interface CustomerWebsiteUIProps {
  p: number;
  isStatic: boolean;
  onSignInJump?: () => void;
}

/**
 * S03 Public Customer Website (Section 8):
 * 0.00-0.20: Nav & hero load
 * 0.20-0.45: Tracking panel opens; AGX-DEMO-240117 types in; Track pressed
 * 0.45-0.85: Timeline fills step by step; route, weight & expected date [TO CONFIRM] appear
 * 0.85-1.00: "Sign in" pressed -> transitions to Customer Dashboard (S04)
 */
export function CustomerWebsiteUI({ p, isStatic, onSignInJump }: CustomerWebsiteUIProps) {
  const [manualId, setManualId] = useState<string | null>(null);
  const [manualTracked, setManualTracked] = useState(false);

  const effP = isStatic ? 0.85 : p;
  const typedId = typedSlice(HERO_SHIPMENT.id, rangeProgress(effP, 0.2, 0.38));
  const inputValue = manualId !== null ? manualId : typedId;
  const showResults = manualTracked || effP >= 0.42;
  const signInHighlighted = effP >= 0.85;

  const matchedShipment =
    DEMO_SHIPMENTS.find((s) => s.id.toLowerCase() === inputValue.trim().toLowerCase()) ?? HERO_SHIPMENT;

  const targetStepIndex = Math.max(0, CORE_STATUS_ORDER.indexOf(matchedShipment.status));
  const revealedSteps = manualTracked
    ? targetStepIndex + 1
    : Math.max(
        1,
        Math.round(rangeProgress(effP, 0.45, 0.84) * (targetStepIndex + 1)),
      );

  return (
    <div className="min-h-[430px] bg-[#F4F1EA] text-[#0B0D10]">
      {/* Public Website Top Navbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0B0D10]/10 bg-white px-5 py-3">
        <div className="flex items-center gap-6">
          <span className="font-display text-base font-bold tracking-tight text-[#0B0D10]">
            {BRAND.wordmark}
          </span>
          <div className="hidden items-center gap-4 text-xs font-medium text-[#0B0D10]/70 sm:flex">
            <span className="text-[#FF5A1F]">Track</span>
            <span>Book Parcel</span>
            <span>Business Shipping</span>
            <span>Support</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onSignInJump}
          className={`inline-flex items-center gap-1.5 rounded-[8px] px-3.5 py-1.5 text-xs font-semibold transition-all ${
            signInHighlighted
              ? 'bg-[#FF5A1F] text-[#0B0D10] ring-2 ring-[#FF5A1F]/40'
              : 'bg-[#0B0D10] text-[#F4F1EA] hover:bg-[#1C222B]'
          }`}
        >
          <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Sign in</span>
        </button>
      </div>

      {/* Hero + Live Tracking Panel */}
      <div className="grid gap-5 p-5 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="inline-block rounded-[6px] bg-[#0B0D10]/5 px-2.5 py-1 text-[11px] font-mono-id text-[#0B0D10]/70">
            PUBLIC PORTAL · TRACK &amp; SHIP
          </div>
          <h3 className="font-display text-2xl font-bold leading-tight text-[#0B0D10] md:text-3xl">
            Track every milestone from pickup to doorstep.
          </h3>
          <p className="text-xs leading-relaxed text-[#0B0D10]/70">
            Enter a tracking ID to inspect live hub scans, corridor progress, weight, COD value, and expected delivery date ({BRAND.tbdToken}).
          </p>

          {/* Interactive Tracking Search Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setManualTracked(true);
            }}
            className="flex flex-col gap-2 rounded-[12px] border border-[#0B0D10]/15 bg-white p-3 shadow-sm sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-2.5 left-2.5 h-4 w-4 text-[#0B0D10]/45" aria-hidden="true" />
              <input
                type="text"
                aria-label="Tracking ID"
                value={inputValue}
                onChange={(e) => setManualId(e.target.value)}
                placeholder="AGX-DEMO-240117"
                className="w-full rounded-[8px] border border-[#0B0D10]/15 bg-[#F4F1EA] py-2 pr-3 pl-8 font-mono-id text-xs text-[#0B0D10] outline-none focus:border-[#FF5A1F]"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-[8px] bg-[#FF5A1F] px-4 py-2 text-xs font-semibold text-[#0B0D10] hover:bg-[#ff713d] whitespace-nowrap shrink-0"
            >
              <span>Track</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </form>

          {/* Quick sample shipment buttons */}
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="text-[#0B0D10]/60">Try demo ID:</span>
            {['AGX-DEMO-240117', 'AGX-DEMO-240129', 'AGX-DEMO-240135'].map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setManualId(id);
                  setManualTracked(true);
                }}
                className="rounded-[6px] border border-[#0B0D10]/15 bg-white px-2 py-0.5 font-mono-id text-[10px] text-[#0B0D10] hover:border-[#FF5A1F]"
              >
                {id}
              </button>
            ))}
          </div>
        </div>

        {/* Live Tracking Result & Step-by-Step Timeline */}
        <div className="lg:col-span-7">
          {showResults ? (
            <div className="rounded-[12px] border border-[#0B0D10]/15 bg-white p-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0B0D10]/10 pb-3">
                <div>
                  <div className="font-mono-id text-sm font-bold text-[#0B0D10]">
                    {matchedShipment.id}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-xs text-[#0B0D10]/70">
                    <MapPin className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
                    <span>
                      {matchedShipment.originCity} → {matchedShipment.destinationCity}
                    </span>
                  </div>
                </div>
                <StatusChip status={matchedShipment.status} surface="light" />
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 rounded-[8px] bg-[#F4F1EA] p-2.5 text-xs">
                <div>
                  <div className="text-[10px] text-[#0B0D10]/60">Weight &amp; Box</div>
                  <div className="font-mono-id font-semibold">
                    {matchedShipment.weightKg} kg · {matchedShipment.packageSize}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-[#0B0D10]/60">Payment</div>
                  <div className="font-mono-id font-semibold">
                    {matchedShipment.paymentMode === 'COD'
                      ? `COD ₹${matchedShipment.codAmountInr.toLocaleString('en-IN')}`
                      : 'Prepaid'}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-[#0B0D10]/60">Expected Date</div>
                  <div className="font-mono-id font-semibold text-[#B45309]">
                    {matchedShipment.expectedDate}
                  </div>
                </div>
              </div>

              {/* Progressive 8-step core tracking rail */}
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {CORE_STATUS_ORDER.slice(0, 8).map((step, idx) => {
                  const active = idx < revealedSteps;
                  return (
                    <div
                      key={step}
                      className={`rounded-[8px] border px-2.5 py-2 text-[11px] transition-all ${
                        active
                          ? 'border-[#2FBF71]/50 bg-[#2FBF71]/10 text-[#0B0D10]'
                          : 'border-[#0B0D10]/10 bg-[#F4F1EA]/50 text-[#0B0D10]/45'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono-id text-[10px]">
                        <span>0{idx + 1}</span>
                        {active && <CheckCircle2 className="h-3 w-3 text-[#2FBF71]" aria-hidden="true" />}
                      </div>
                      <div className="mt-1 font-medium truncate">{step.replaceAll('_', ' ')}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="flex h-full min-h-[260px] flex-col items-center justify-center rounded-[12px] border border-dashed border-[#0B0D10]/20 bg-white/70 p-6 text-center">
              <Package className="h-8 w-8 text-[#FF5A1F]" aria-hidden="true" />
              <p className="mt-2 font-display text-sm font-semibold text-[#0B0D10]">
                Ready for live tracking lookup
              </p>
              <p className="mt-1 text-xs text-[#0B0D10]/60">
                Scroll or click Track to inspect AGX-DEMO-240117.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
