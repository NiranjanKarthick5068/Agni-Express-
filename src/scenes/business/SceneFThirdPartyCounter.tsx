import { useCallback, useMemo, useRef, useState } from 'react';
import { CheckCircle2, ListChecks, X } from 'lucide-react';
import {
  computeChargeableWeightKg,
  DEMO_CARRIER_QUOTE_OPTIONS,
  estimateDemoCarrierQuote,
  lookupPinServiceability,
  THIRD_PARTY_BOOKING_STEPS,
} from '../../data/businessPlan';
import { ScrollStorySection } from '../../components/ScrollStorySection';
import { useSceneStore } from '../../store/sceneStore';

interface SceneFThirdPartyCounterProps {
  onJumpToBeat: (sceneId: string, progress: number) => void;
}

const FOUR_PHASES = [
  { range: 'Steps 01–03', title: 'Counter Intake', summary: 'Customer enquiry, KYC details, digital weighing & volumetric dimensions.' },
  { range: 'Steps 04–06', title: 'PIN Check & Quote', summary: 'Destination check, multi-carrier rate comparison & transparent pricing.' },
  { range: 'Steps 07–09', title: 'Pay & Handover', summary: 'UPI/cash confirmation, secure sealing & handover to selected third-party carrier.' },
  { range: 'Steps 10–12', title: 'External AWB & Support', summary: 'Log external carrier AWB, assist live tracking & coordinate delivery support.' },
];

export function SceneFThirdPartyCounter({ onJumpToBeat: _onJumpToBeat }: SceneFThirdPartyCounterProps) {
  const [destPin, setDestPin] = useState('600001');
  const [weightKg, setWeightKg] = useState(1.2);
  const [selectedCarrierId, setSelectedCarrierId] = useState(DEMO_CARRIER_QUOTE_OPTIONS[0].id);
  const [confirmedReceipt, setConfirmedReceipt] = useState<{
    receiptId: string;
    externalAwb: string;
    carrierLabel: string;
    totalInr: number;
    pin: string;
  } | null>(null);
  const [stepsModalOpen, setStepsModalOpen] = useState(false);

  const lastReportedRef = useRef(-1);
  const setActiveBeat = useSceneStore((s) => s.setActiveBeat);

  const handleProgress = useCallback(
    (p: number) => {
      const idx = p < 0.5 ? 0 : 1;
      if (lastReportedRef.current !== idx) {
        lastReportedRef.current = idx;
        setActiveBeat(idx, idx === 0 ? 'Counter Simulator' : '12-Step Handover');
      }
    },
    [setActiveBeat],
  );

  const pinLookup = useMemo(() => lookupPinServiceability(destPin), [destPin]);
  const weightCalc = useMemo(() => computeChargeableWeightKg(weightKg, 22, 16, 12), [weightKg]);
  const selectedCarrier =
    DEMO_CARRIER_QUOTE_OPTIONS.find((o) => o.id === selectedCarrierId) ??
    DEMO_CARRIER_QUOTE_OPTIONS[0];
  const activeQuoteInr = estimateDemoCarrierQuote(selectedCarrier, weightCalc.chargeableWeightKg);

  const handleConfirmBooking = () => {
    const cleanPin = destPin.replace(/\D/g, '').slice(0, 6) || '600001';
    setConfirmedReceipt({
      receiptId: `AGX-CNT-${cleanPin.slice(-3)}42`,
      externalAwb: `EXT-${selectedCarrier.id.slice(0, 3).toUpperCase()}-8849102`,
      carrierLabel: selectedCarrier.carrierLabel,
      totalInr: activeQuoteInr,
      pin: cleanPin,
    });
  };

  const renderContent = () => (
    <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-6">
      <div className="flex flex-col gap-3 border-b border-white/10 pb-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono-id text-xs font-medium text-[#3B82F6]">
            CHANNEL 04 · WALK-IN COUNTER DESK
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F4F1EA] md:text-3xl">
            Third-party courier booking desk
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setStepsModalOpen(true)}
          className="inline-flex items-center gap-2 self-start rounded-md border border-white/12 bg-[#14181E] px-3.5 py-2 text-xs font-medium text-[#F4F1EA] hover:border-[#FF5A1F] md:self-auto whitespace-nowrap shrink-0"
        >
          <ListChecks className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
          <span>View all 12 SOP steps</span>
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Clean Walk-In Counter Quote & Booking Desk */}
        <div className="rounded-xl border border-white/10 bg-[#14181E] p-6 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-xs text-zinc-400">
              Destination PIN Code
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={destPin}
                onChange={(e) => {
                  setDestPin(e.target.value);
                  setConfirmedReceipt(null);
                }}
                className="mt-1.5 w-full rounded-md border border-white/12 bg-[#0B0D10] px-3 py-2 font-mono-id text-sm text-[#F4F1EA] focus:border-[#FF5A1F] focus:outline-none"
              />
            </label>

            <label className="block text-xs text-zinc-400">
              Parcel Weight (kg)
              <input
                type="number"
                min={0.2}
                max={30}
                step={0.2}
                value={weightKg}
                onChange={(e) => {
                  setWeightKg(Math.max(0.1, Number(e.target.value) || 0.5));
                  setConfirmedReceipt(null);
                }}
                className="mt-1.5 w-full rounded-md border border-white/12 bg-[#0B0D10] px-3 py-2 font-mono-id text-sm text-[#F4F1EA] focus:border-[#FF5A1F] focus:outline-none"
              />
            </label>
          </div>

          <div className="mt-2.5 flex items-center justify-between text-[11px] text-zinc-500">
            <span>{pinLookup.zoneName}</span>
            <span className="font-mono-id">Chargeable: {weightCalc.chargeableWeightKg} kg</span>
          </div>

          {/* 3 Clean Carrier Quote Cards */}
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {DEMO_CARRIER_QUOTE_OPTIONS.map((opt) => {
              const price = estimateDemoCarrierQuote(opt, weightCalc.chargeableWeightKg);
              const isSelected = opt.id === selectedCarrier.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setSelectedCarrierId(opt.id);
                    setConfirmedReceipt(null);
                  }}
                  className={`rounded-lg border p-3.5 text-left transition-colors ${
                    isSelected
                      ? 'border-[#FF5A1F] bg-[#0B0D10]'
                      : 'border-white/10 bg-[#0B0D10]/60 hover:border-white/25'
                  }`}
                >
                  <div className="text-[11px] font-medium text-zinc-400">{opt.serviceMode}</div>
                  <div className="mt-1 font-mono-id text-xl font-bold text-[#F4F1EA] tabular-nums">
                    ₹{price}
                  </div>
                  <div className="mt-1 text-[11px] text-zinc-500">{opt.estDays}</div>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <span className="text-xs text-zinc-400">
              Onward transportation is handled by the selected third-party carrier.
            </span>
            <button
              type="button"
              onClick={handleConfirmBooking}
              className="rounded-md bg-[#FF5A1F] px-4 py-2 text-xs font-semibold text-[#0B0D10] hover:bg-[#ff6e3a] whitespace-nowrap shrink-0"
            >
              Confirm Demo Booking · ₹{activeQuoteInr}
            </button>
          </div>

          {confirmedReceipt && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#2FBF71]/35 bg-[#2FBF71]/10 px-4 py-3 text-xs">
              <div className="flex items-center gap-2 text-[#2FBF71]">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="font-semibold">Receipt {confirmedReceipt.receiptId}</span>
              </div>
              <span className="font-mono-id text-zinc-200">
                External AWB: {confirmedReceipt.externalAwb} (PIN {confirmedReceipt.pin})
              </span>
            </div>
          )}
        </div>

        {/* Right: Clean 4-Phase Process Overview (Zero Cramped 12-Row Scroll Box) */}
        <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-[#14181E] lg:col-span-5">
          {FOUR_PHASES.map((phase) => (
            <div key={phase.range} className="p-4">
              <div className="font-mono-id text-[11px] font-semibold text-[#FF5A1F]">
                {phase.range}
              </div>
              <div className="mt-0.5 font-display text-sm font-bold text-[#F4F1EA]">
                {phase.title}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">{phase.summary}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Progressive-Disclosure Modal for Full 12-Step Counter SOP */}
      {stepsModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full 12-step third-party counter workflow"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setStepsModalOpen(false)}
        >
          <div
            className="flex max-h-[82vh] w-full max-w-2xl flex-col rounded-xl border border-white/15 bg-[#14181E] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="font-display text-lg font-bold text-[#F4F1EA]">
                  12-Step Third-Party Counter Workflow
                </h3>
                <p className="text-xs text-zinc-400">
                  Counter intake by Agni Express · Onward transit by selected third-party carrier
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStepsModalOpen(false)}
                aria-label="Close 12-step workflow"
                className="rounded-md border border-white/10 p-1.5 text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <ol className="mt-3 flex-1 divide-y divide-white/10 overflow-y-auto pr-1 text-xs">
              {THIRD_PARTY_BOOKING_STEPS.map((st) => (
                <li key={st.step} className="flex items-start gap-3 py-2.5">
                  <span className="font-mono-id font-semibold text-[#FF5A1F]">
                    {String(st.step).padStart(2, '0')}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#F4F1EA]">{st.title}</span>
                      <span className="text-[11px] text-zinc-500">{st.actor}</span>
                    </div>
                    <p className="mt-0.5 text-zinc-400">{st.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <ScrollStorySection
      sceneId="sf"
      chapter="Plan"
      lengthVh={140}
      ariaLabel="Scene SF: Third-Party Courier Booking Counter"
      onProgress={handleProgress}
      staticContent={renderContent()}
    >
      <div className="pointer-events-auto flex h-full w-full items-start overflow-y-auto bg-[#0B0D10] px-4 pt-[116px] pb-[110px] md:px-10 md:pt-20 md:pb-24 lg:items-center">
        {renderContent()}
      </div>
    </ScrollStorySection>
  );
}
