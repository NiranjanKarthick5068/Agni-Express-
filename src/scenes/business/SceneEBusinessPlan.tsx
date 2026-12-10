import { useCallback, useMemo, useRef, useState } from 'react';
import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import {
  calculateMonthlyFinancials,
  calculateScenarioBudget,
  DEFAULT_MONTHLY_FINANCIALS,
  LAUNCH_SCENARIO_META,
  type LaunchScenarioId,
  type MonthlyFinancialInputs,
} from '../../data/businessPlan';
import { ScrollStorySection } from '../../components/ScrollStorySection';
import { useSceneStore } from '../../store/sceneStore';

interface SceneEBusinessPlanProps {
  onJumpToBeat: (sceneId: string, progress: number) => void;
}

const formatInr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;

export function SceneEBusinessPlan({ onJumpToBeat: _onJumpToBeat }: SceneEBusinessPlanProps) {
  const [scenarioId, setScenarioId] = useState<LaunchScenarioId>('rec_1_5l');
  const [reuseEquipment, setReuseEquipment] = useState(true);
  const [overrides, setOverrides] = useState<Partial<Record<string, number>>>({});
  const [monthlyInputs, setMonthlyInputs] = useState<MonthlyFinancialInputs>(DEFAULT_MONTHLY_FINANCIALS);
  const [budgetModalOpen, setBudgetModalOpen] = useState(false);

  const lastReportedRef = useRef(-1);
  const setActiveBeat = useSceneStore((s) => s.setActiveBeat);

  const handleProgress = useCallback(
    (p: number) => {
      const idx = p < 0.5 ? 0 : 1;
      if (lastReportedRef.current !== idx) {
        lastReportedRef.current = idx;
        setActiveBeat(idx, idx === 0 ? '₹1–2L Budget' : 'Break-Even Model');
      }
    },
    [setActiveBeat],
  );

  const budget = useMemo(
    () => calculateScenarioBudget(scenarioId, reuseEquipment, overrides),
    [scenarioId, reuseEquipment, overrides],
  );
  const financials = useMemo(() => calculateMonthlyFinancials(monthlyInputs), [monthlyInputs]);

  const updateInput = (key: keyof MonthlyFinancialInputs, value: number) => {
    setMonthlyInputs((prev) => ({
      ...prev,
      [key]: Number.isFinite(value) ? Math.max(0, value) : 0,
    }));
  };

  const renderContent = () => (
    <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-5">
      <div className="flex flex-col gap-3 border-b border-white/10 pb-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono-id text-xs font-medium text-[#FF5A1F]">
            FINANCIAL PLAN · ILLUSTRATIVE EDITABLE CALCULATOR
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F4F1EA] md:text-3xl">
            ₹1–2 lakh launch budget &amp; break-even
          </h2>
        </div>

        {/* Clean 3-Scenario Toggle */}
        <div className="inline-flex rounded-lg border border-white/10 bg-[#14181E] p-1">
          {(['min_1l', 'rec_1_5l', 'strong_2l'] as LaunchScenarioId[]).map((id) => {
            const active = scenarioId === id;
            const shortLabel = id === 'min_1l' ? '₹1.0L Min' : id === 'rec_1_5l' ? '₹1.5L Rec' : '₹2.0L Strong';
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setScenarioId(id);
                  setOverrides({});
                }}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#FF5A1F] font-semibold text-[#0B0D10]'
                    : 'text-zinc-400 hover:text-[#F4F1EA]'
                }`}
              >
                {shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4 Clean Executive KPI Numbers */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-xl border border-white/10 bg-[#14181E] p-4">
          <div className="text-xs text-zinc-500">Launch Capital</div>
          <div className="mt-1 font-mono-id text-2xl font-bold text-[#F4F1EA] tabular-nums">
            {formatInr(budget.totalInr)}
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#14181E] p-4">
          <div className="text-xs text-zinc-500">Est. Monthly Revenue</div>
          <div className="mt-1 font-mono-id text-2xl font-bold text-[#F4F1EA] tabular-nums">
            {formatInr(financials.totalGrossRevenue)}
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#14181E] p-4">
          <div className="text-xs text-zinc-500">Est. Monthly Net</div>
          <div
            className={`mt-1 font-mono-id text-2xl font-bold tabular-nums ${
              financials.monthlyNetResult >= 0 ? 'text-[#2FBF71]' : 'text-[#E5484D]'
            }`}
          >
            {financials.monthlyNetResult >= 0 ? '+' : ''}
            {formatInr(financials.monthlyNetResult)}
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#14181E] p-4">
          <div className="text-xs text-zinc-500">Break-Even Volume</div>
          <div className="mt-1 font-mono-id text-2xl font-bold text-[#FFB020] tabular-nums">
            {financials.breakEvenShipmentsDaily !== null
              ? `${financials.breakEvenShipmentsDaily}/day`
              : 'N/A'}
          </div>
        </div>
      </div>

      {/* Spacious 2-Column Studio: Capital Summary (Left) + Live Volume Simulator (Right) */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Capital Allocation Summary + Edit 13 Line Items Drawer Trigger */}
        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#14181E] p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold text-[#F4F1EA]">
                {LAUNCH_SCENARIO_META[scenarioId].label}
              </h3>
              <button
                type="button"
                onClick={() => setBudgetModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-[#0B0D10] px-2.5 py-1.5 text-xs font-medium text-[#F4F1EA] hover:border-[#FF5A1F]"
              >
                <SlidersHorizontal className="h-3 w-3 text-[#FF5A1F]" aria-hidden="true" />
                <span>Edit 13 items</span>
              </button>
            </div>
            <p className="mt-1 text-xs text-zinc-400">
              {LAUNCH_SCENARIO_META[scenarioId].subtitle}
            </p>

            <div className="mt-5 space-y-3">
              {(['Setup', 'Equipment', 'Operations', 'Reserve'] as const).map((cat) => {
                const val = budget.byCategory[cat];
                const pct = budget.totalInr > 0 ? Math.round((val / budget.totalInr) * 100) : 0;
                return (
                  <div key={cat}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-300">{cat}</span>
                      <span className="font-mono-id font-semibold text-[#F4F1EA] tabular-nums">
                        {formatInr(val)} <span className="text-zinc-500">({pct}%)</span>
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-[#FF5A1F]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <label className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-zinc-300 cursor-pointer">
            <span>Reuse existing laptop / smartphone</span>
            <input
              type="checkbox"
              checked={reuseEquipment}
              onChange={(e) => setReuseEquipment(e.target.checked)}
              className="h-4 w-4 accent-[#FF5A1F]"
            />
          </label>
        </div>

        {/* Right: Clean 4-Channel Monthly Volume Inputs */}
        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#14181E] p-5 lg:col-span-7">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold text-[#F4F1EA]">
                Monthly Channel Volume &amp; Expenses
              </h3>
              <button
                type="button"
                onClick={() => setMonthlyInputs(DEFAULT_MONTHLY_FINANCIALS)}
                className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-[#F4F1EA]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            <div className="mt-4 divide-y divide-white/10 border-t border-b border-white/10 text-xs">
              {[
                { label: '01 · Subcontract parcels/mo', volKey: 'subcontractParcels' as const, rateKey: 'subcontractPayoutPerParcel' as const, rev: financials.channelRevenue.subcontract },
                { label: '02 · Marketplace parcels/mo', volKey: 'marketplaceParcels' as const, rateKey: 'marketplacePayoutPerParcel' as const, rev: financials.channelRevenue.marketplace },
                { label: '03 · Own local parcels/mo', volKey: 'ownLocalParcels' as const, rateKey: 'ownLocalChargePerParcel' as const, rev: financials.channelRevenue.ownLocal },
                { label: '04 · 3rd-party bookings/mo', volKey: 'thirdPartyBookings' as const, rateKey: 'thirdPartyMarginPerBooking' as const, rev: financials.channelRevenue.thirdPartyMargin },
              ].map((row) => (
                <div key={row.label} className="grid grid-cols-12 items-center gap-2 py-2.5">
                  <span className="col-span-5 text-zinc-300">{row.label}</span>
                  <div className="col-span-3">
                    <input
                      type="number"
                      min={0}
                      step={50}
                      aria-label={row.label}
                      value={monthlyInputs[row.volKey]}
                      onChange={(e) => updateInput(row.volKey, Number(e.target.value))}
                      className="w-full rounded border border-white/12 bg-[#0B0D10] px-2 py-1 text-right font-mono-id text-xs text-[#F4F1EA]"
                    />
                  </div>
                  <div className="col-span-2 flex items-center gap-1 text-zinc-500">
                    <span>×₹</span>
                    <input
                      type="number"
                      min={0}
                      aria-label={`Rate for ${row.label}`}
                      value={monthlyInputs[row.rateKey]}
                      onChange={(e) => updateInput(row.rateKey, Number(e.target.value))}
                      className="w-full rounded border border-white/12 bg-[#0B0D10] px-1.5 py-1 text-right font-mono-id text-xs text-[#F4F1EA]"
                    />
                  </div>
                  <span className="col-span-2 text-right font-mono-id font-semibold text-[#F4F1EA] tabular-nums">
                    {formatInr(row.rev)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'Staff / mo', key: 'staffCostMonthly' as const },
                { label: 'Fuel / mo', key: 'fuelCostMonthly' as const },
                { label: 'Rent & Power', key: 'rentUtilitiesMonthly' as const },
                { label: 'Other OpEx', key: 'otherOpexMonthly' as const },
              ].map((exp) => (
                <label key={exp.key} className="block text-[11px] text-zinc-500">
                  {exp.label}
                  <input
                    type="number"
                    min={0}
                    step={500}
                    value={monthlyInputs[exp.key]}
                    onChange={(e) => updateInput(exp.key, Number(e.target.value))}
                    className="mt-1 w-full rounded border border-white/12 bg-[#0B0D10] px-2 py-1.5 font-mono-id text-xs text-[#F4F1EA]"
                  />
                </label>
              ))}
            </div>
          </div>

          <p className="mt-4 text-[11px] text-zinc-500">
            Illustrative planning estimates only — not guaranteed revenue or profit. Total monthly expenses: {formatInr(financials.totalExpenses)} ({financials.dailyShipmentsAvg} parcels/day avg).
          </p>
        </div>
      </div>

      {/* Progressive-Disclosure Modal for Itemized 13-Line Budget Editor */}
      {budgetModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Edit itemized launch budget"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setBudgetModalOpen(false)}
        >
          <div
            className="flex max-h-[82vh] w-full max-w-2xl flex-col rounded-xl border border-white/15 bg-[#14181E] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="font-display text-lg font-bold text-[#F4F1EA]">
                  Itemized Launch Capital ({formatInr(budget.totalInr)})
                </h3>
                <p className="text-xs text-zinc-400">Adjust any line item for your local Tiruchengode quotes</p>
              </div>
              <button
                type="button"
                onClick={() => setBudgetModalOpen(false)}
                aria-label="Close itemized budget"
                className="rounded-md border border-white/10 p-1.5 text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-3 flex-1 divide-y divide-white/10 overflow-y-auto pr-1">
              {budget.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-4 py-2.5 text-xs">
                  <div className="min-w-0">
                    <div className="font-medium text-[#F4F1EA]">{item.label}</div>
                    <div className="text-[11px] text-zinc-500">{item.category} · {item.note}</div>
                  </div>
                  <input
                    type="number"
                    min={0}
                    step={500}
                    aria-label={item.label}
                    value={item.amount}
                    onChange={(e) =>
                      setOverrides((prev) => ({
                        ...prev,
                        [item.id]: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="w-24 shrink-0 rounded border border-white/12 bg-[#0B0D10] px-2 py-1 text-right font-mono-id text-xs text-[#F4F1EA]"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <ScrollStorySection
      sceneId="se"
      chapter="Plan"
      lengthVh={140}
      ariaLabel="Scene SE: ₹1–2 Lakh Launch Budget & Monthly Break-Even Plan"
      onProgress={handleProgress}
      staticContent={renderContent()}
    >
      <div className="pointer-events-auto flex h-full w-full items-start overflow-y-auto bg-[#0B0D10] px-4 pt-[116px] pb-[110px] md:px-10 md:pt-20 md:pb-24 lg:items-center">
        {renderContent()}
      </div>
    </ScrollStorySection>
  );
}
