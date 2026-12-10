import { useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, Package, Search, UserCheck } from 'lucide-react';
import { BRAND } from '../../design/tokens';
import { CORE_STATUS_ORDER, DEMO_SHIPMENTS, HERO_SHIPMENT } from '../../data/demo';
import { lookupPinServiceability } from '../../data/businessPlan';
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
  const [pinQuery, setPinQuery] = useState('637211');
  const pinCheck = lookupPinServiceability(pinQuery);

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
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E0DACD] bg-white px-5 py-3">
        <div className="flex items-center gap-6">
          <span className="font-display text-base font-bold tracking-tight text-[#0B0D10]">
            {BRAND.wordmark}
          </span>
          <div className="hidden items-center gap-5 text-xs font-medium text-[#525A65] sm:flex">
            <span className="border-b-2 border-[#FF5A1F] pb-0.5 font-semibold text-[#0B0D10]">Track</span>
            <span>Book Parcel</span>
            <span>Business Shipping</span>
            <span>Support</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onSignInJump}
          className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-all ${
            signInHighlighted
              ? 'bg-[#FF5A1F] text-[#0B0D10] ring-2 ring-[#FF5A1F]/35'
              : 'bg-[#0B0D10] text-[#F4F1EA] hover:bg-[#1C212A]'
          }`}
        >
          <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Sign in</span>
        </button>
      </div>

      {/* Hero + Live Tracking Panel */}
      <div className="grid gap-5 p-5 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="text-xs font-semibold text-[#D94712]">
            Public Portal · Track &amp; Ship
          </div>
          <h3 className="font-display text-2xl font-bold leading-tight text-[#0B0D10] md:text-[1.75rem]">
            Track every milestone from pickup to doorstep.
          </h3>
          <p className="text-xs leading-relaxed text-[#525A65]">
            Enter a tracking ID to inspect live hub scans, corridor progress, weight, COD value, and expected delivery date ({BRAND.tbdToken}).
          </p>

          {/* Interactive Tracking Search Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setManualTracked(true);
            }}
            className="flex flex-col gap-2 rounded-lg border border-[#E0DACD] bg-white p-3 shadow-xs sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-2.5 left-2.5 h-4 w-4 text-[#7A828E]" aria-hidden="true" />
              <input
                type="text"
                aria-label="Tracking ID"
                value={inputValue}
                onChange={(e) => setManualId(e.target.value)}
                placeholder="AGX-DEMO-240117"
                className="w-full rounded-md border border-[#E0DACD] bg-[#F8F6F1] py-2 pr-3 pl-8 font-mono-id text-xs text-[#0B0D10] outline-none focus:border-[#FF5A1F] focus:bg-white"
              />
            </div>
            <button
              type="submit"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-[#FF5A1F] px-4 py-2 text-xs font-semibold text-[#0B0D10] hover:bg-[#FF7340]"
            >
              <span>Track</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </form>

          {/* Quick sample shipment buttons */}
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="text-[#6B7280]">Demo IDs:</span>
            {['AGX-DEMO-240117', 'AGX-DEMO-240129', 'AGX-DEMO-240135'].map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setManualId(id);
                  setManualTracked(true);
                }}
                className="rounded border border-[#DDD7C9] bg-white px-2 py-0.5 font-mono-id text-[10px] text-[#374151] hover:border-[#FF5A1F] hover:text-[#D94712]"
              >
                {id}
              </button>
            ))}
          </div>

          {/* Tiruchengode Local vs Channel 4 3rd-Party PIN Check */}
          <div className="rounded-lg border border-[#E0DACD] bg-white p-3 text-[11px]">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-[#0B0D10]">Tiruchengode PIN &amp; 3rd-Party Desk Check</span>
              <input
                type="text"
                maxLength={6}
                aria-label="Check PIN code serviceability"
                value={pinQuery}
                onChange={(e) => setPinQuery(e.target.value.replace(/\D/g, '').slice(0, 6))}
                className="w-20 rounded border border-[#D4CEC0] bg-[#F8F6F1] px-2 py-0.5 font-mono-id text-[11px] text-[#0B0D10] focus:border-[#FF5A1F] focus:bg-white focus:outline-none"
              />
            </div>
            <div className="mt-1.5 text-[11px] leading-relaxed text-[#525A65]">
              <strong className="text-[#D94712]">{pinCheck.zoneName}:</strong>{' '}
              {pinCheck.serviceMode === 'third_party_only'
                ? 'Send via Channel 4 Third-Party Courier Desk at our Tiruchengode office (onward transit by chosen carrier).'
                : pinCheck.statusLabel}
            </div>
          </div>
        </div>

        {/* Live Tracking Result & Step-by-Step Timeline */}
        <div className="lg:col-span-7">
          {showResults ? (
            <div className="rounded-lg border border-[#E0DACD] bg-white p-4 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE5DA] pb-3">
                <div>
                  <div className="font-mono-id text-sm font-bold text-[#0B0D10]">
                    {matchedShipment.id}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-xs text-[#525A65]">
                    <MapPin className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
                    <span>
                      {matchedShipment.originCity} → {matchedShipment.destinationCity}
                    </span>
                  </div>
                </div>
                <StatusChip status={matchedShipment.status} surface="light" />
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 rounded-md border border-[#EAE5DA] bg-[#F8F6F1] p-2.5 text-xs">
                <div>
                  <div className="text-[11px] text-[#6B7280]">Weight &amp; Box</div>
                  <div className="mt-0.5 font-mono-id font-semibold text-[#0B0D10]">
                    {matchedShipment.weightKg} kg · {matchedShipment.packageSize}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#6B7280]">Payment</div>
                  <div className="mt-0.5 font-mono-id font-semibold text-[#0B0D10]">
                    {matchedShipment.paymentMode === 'COD'
                      ? `COD ₹${matchedShipment.codAmountInr.toLocaleString('en-IN')}`
                      : 'Prepaid'}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#6B7280]">Expected Date</div>
                  <div className="mt-0.5 font-mono-id font-semibold text-[#B45309]">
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
                      className={`rounded-md border px-2.5 py-2 text-[11px] transition-all ${
                        active
                          ? 'border-emerald-200 bg-emerald-50 text-[#0B0D10]'
                          : 'border-[#EAE5DA] bg-[#F8F6F1] text-[#8E96A3]'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono-id text-[10px]">
                        <span>0{idx + 1}</span>
                        {active && <CheckCircle2 className="h-3 w-3 text-emerald-700" aria-hidden="true" />}
                      </div>
                      <div className="mt-1 truncate font-medium">{step.replaceAll('_', ' ')}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="flex h-full min-h-[260px] flex-col items-center justify-center rounded-lg border border-dashed border-[#D4CEC0] bg-white p-6 text-center">
              <Package className="h-8 w-8 text-[#FF5A1F]" aria-hidden="true" />
              <p className="mt-2 font-display text-sm font-semibold text-[#0B0D10]">
                Ready for live tracking lookup
              </p>
              <p className="mt-1 text-xs text-[#6B7280]">
                Scroll or click Track to inspect AGX-DEMO-240117.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
