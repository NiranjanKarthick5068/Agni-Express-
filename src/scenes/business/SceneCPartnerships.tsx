import { useCallback, useMemo, useRef, useState } from 'react';
import { ExternalLink, Info, X } from 'lucide-react';
import {
  COURIER_PARTNER_OPPORTUNITIES,
  ECOM_EXPRESS_ADVISORY,
  LOCAL_BRANCH_APPROACH,
  type CourierPartnerOpportunity,
  type PartnerPriority,
} from '../../data/businessPlan';
import { ScrollStorySection } from '../../components/ScrollStorySection';
import { CourierBrandMark } from '../../components/BrandLogos';
import { useSceneStore } from '../../store/sceneStore';

interface SceneCPartnershipsProps {
  onJumpToBeat: (sceneId: string, progress: number) => void;
}

export function SceneCPartnerships({ onJumpToBeat: _onJumpToBeat }: SceneCPartnershipsProps) {
  const [activePriority, setActivePriority] = useState<PartnerPriority>('Priority 1');
  const [selectedPartner, setSelectedPartner] = useState<CourierPartnerOpportunity | null>(null);
  const [branchGuideOpen, setBranchGuideOpen] = useState(false);
  const lastReportedRef = useRef(-1);
  const setActiveBeat = useSceneStore((s) => s.setActiveBeat);

  const handleProgress = useCallback(
    (p: number) => {
      const idx = p < 0.5 ? 0 : 1;
      if (lastReportedRef.current !== idx) {
        lastReportedRef.current = idx;
        setActiveBeat(idx, idx === 0 ? 'Target Couriers' : 'Branch Approach');
      }
    },
    [setActiveBeat],
  );

  const filtered = useMemo(
    () => COURIER_PARTNER_OPPORTUNITIES.filter((p) => p.priority === activePriority),
    [activePriority],
  );

  const priorityTabs: { id: PartnerPriority; label: string; count: number }[] = [
    { id: 'Priority 1', label: 'Priority 1', count: COURIER_PARTNER_OPPORTUNITIES.filter((p) => p.priority === 'Priority 1').length },
    { id: 'Priority 2', label: 'Priority 2', count: COURIER_PARTNER_OPPORTUNITIES.filter((p) => p.priority === 'Priority 2').length },
    { id: 'Regional / Marketplace', label: 'Regional & Marketplace', count: COURIER_PARTNER_OPPORTUNITIES.filter((p) => p.priority === 'Regional / Marketplace').length },
  ];

  const renderContent = () => (
    <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-5">
      {/* Crisp Header + Priority Switcher */}
      <div className="flex flex-col gap-3 border-b border-white/10 pb-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono-id text-xs font-medium text-[#FF5A1F]">
            TARGET COMPANIES UNDER RESEARCH · NOT CONFIRMED PARTNERS
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F4F1EA] md:text-3xl">
            Courier &amp; logistics partnership directory
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-white/10 bg-[#14181E] p-1">
            {priorityTabs.map((tab) => {
              const active = tab.id === activePriority;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActivePriority(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#FF5A1F] font-semibold text-[#0B0D10]'
                      : 'text-zinc-400 hover:text-[#F4F1EA]'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setBranchGuideOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-[#14181E] px-3 py-2 text-xs font-medium text-zinc-300 hover:border-[#FF5A1F] hover:text-[#F4F1EA] whitespace-nowrap"
          >
            <Info className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
            <span>Branch Checklist</span>
          </button>
        </div>
      </div>

      {/* Spacious Company Logo Grid — Max 6 Clean Cards at Once */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#14181E] p-5 transition-colors hover:border-white/25"
          >
            <div>
              <div className="flex items-start gap-3.5">
                <CourierBrandMark partnerId={item.id} name={item.company} />
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-base font-bold text-[#F4F1EA] leading-snug">
                    {item.company}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#FF5A1F]">{item.workType}</p>
                </div>
              </div>

              <p className="mt-3.5 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                {item.partnershipModel}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
              <button
                type="button"
                onClick={() => setSelectedPartner(item)}
                className="font-semibold text-[#F4F1EA] hover:text-[#FF5A1F]"
              >
                View terms &amp; requirements →
              </button>
              <a
                href={item.officialApplicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Official website for ${item.company}`}
                className="inline-flex items-center gap-1 text-zinc-500 hover:text-zinc-200"
              >
                <span>Portal</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Concise 1-Line Industry Advisory Footer */}
      <p className="text-xs leading-relaxed text-zinc-400">
        <span className="font-semibold text-[#FFB020]">Market note:</span>{' '}
        Ecom Express was acquired by Delhivery (2025) — do not treat independently. All terms require official verification directly with each company; no partnership is claimed active until signed.
      </p>

      {/* Clean Progressive-Disclosure Detail Modal for Selected Company */}
      {selectedPartner && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedPartner.company} research details`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setSelectedPartner(null)}
        >
          <div
            className="w-full max-w-xl rounded-xl border border-white/15 bg-[#14181E] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3.5">
                <CourierBrandMark partnerId={selectedPartner.id} name={selectedPartner.company} />
                <div>
                  <h3 className="font-display text-lg font-bold text-[#F4F1EA]">
                    {selectedPartner.company}
                  </h3>
                  <p className="text-xs text-zinc-400">
                    {selectedPartner.workType} · {selectedPartner.status}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPartner(null)}
                aria-label="Close company details"
                className="rounded-md border border-white/10 p-1.5 text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <dl className="mt-4 space-y-3 text-xs">
              <div>
                <dt className="text-zinc-500">Model</dt>
                <dd className="mt-0.5 text-[#F4F1EA]">{selectedPartner.partnershipModel}</dd>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <dt className="text-zinc-500">Investment / Deposit</dt>
                  <dd className="mt-0.5 text-zinc-300">{selectedPartner.investment}</dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Payout / Commission</dt>
                  <dd className="mt-0.5 text-zinc-300">{selectedPartner.payout}</dd>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <dt className="text-zinc-500">Facility</dt>
                  <dd className="mt-0.5 text-zinc-300">{selectedPartner.facilityRequirements}</dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Contact Role</dt>
                  <dd className="mt-0.5 text-zinc-300">{selectedPartner.contactRole}</dd>
                </div>
              </div>
              <div>
                <dt className="text-zinc-500">Research Notes</dt>
                <dd className="mt-0.5 leading-relaxed text-zinc-300">{selectedPartner.notes}</dd>
              </div>
              {selectedPartner.caution && (
                <div className="rounded-lg border border-[#FFB020]/30 bg-[#FFB020]/10 p-3 text-[#FFB020]">
                  {selectedPartner.caution}
                </div>
              )}
            </dl>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
              <span className="text-[11px] text-zinc-500">
                Research target only · Not a confirmed partner
              </span>
              <a
                href={selectedPartner.officialApplicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#FF5A1F] px-3.5 py-2 text-xs font-semibold text-[#0B0D10] hover:bg-[#ff6e3a]"
              >
                <span>{selectedPartner.officialUrlLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Clean Branch Approach & Ecom Express Update Modal */}
      {branchGuideOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Branch approach checklist"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setBranchGuideOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-xl border border-white/15 bg-[#14181E] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-display text-lg font-bold text-[#F4F1EA]">
                Local Branch Approach &amp; Market Advisory
              </h3>
              <button
                type="button"
                onClick={() => setBranchGuideOpen(false)}
                aria-label="Close branch checklist"
                className="rounded-md border border-white/10 p-1.5 text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              <div>
                <div className="font-semibold text-[#FF5A1F]">Roles to Contact Locally</div>
                <p className="mt-1 text-zinc-300">{LOCAL_BRANCH_APPROACH.targetRoles.join(' · ')}</p>
              </div>
              <div>
                <div className="font-semibold text-[#F4F1EA]">Verification Checklist Before Paying Any Deposit</div>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-zinc-300">
                  {LOCAL_BRANCH_APPROACH.objectives.map((obj) => (
                    <li key={obj}>{obj}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-[#FFB020]/30 bg-[#FFB020]/10 p-3 text-zinc-200">
                <div className="font-semibold text-[#FFB020]">{ECOM_EXPRESS_ADVISORY.title}</div>
                <p className="mt-1 leading-relaxed text-zinc-300">{ECOM_EXPRESS_ADVISORY.body}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <ScrollStorySection
      sceneId="sc"
      chapter="Plan"
      lengthVh={140}
      ariaLabel="Scene SC: Courier Company Partnership Opportunities"
      onProgress={handleProgress}
      staticContent={renderContent()}
    >
      <div className="pointer-events-auto flex h-full w-full items-start overflow-y-auto bg-[#0B0D10] px-4 pt-[116px] pb-[110px] md:px-10 md:pt-20 md:pb-24 lg:items-center">
        {renderContent()}
      </div>
    </ScrollStorySection>
  );
}
