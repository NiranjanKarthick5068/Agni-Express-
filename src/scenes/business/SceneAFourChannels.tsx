import { useCallback, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { FOUR_CHANNELS, type ChannelId } from '../../data/businessPlan';
import { ScrollStorySection } from '../../components/ScrollStorySection';
import { AgniLogo } from '../../components/BrandLogos';
import { useSceneStore } from '../../store/sceneStore';

interface SceneAFourChannelsProps {
  onJumpToBeat: (sceneId: string, progress: number) => void;
}

export function SceneAFourChannels({ onJumpToBeat }: SceneAFourChannelsProps) {
  const [selectedId, setSelectedId] = useState<ChannelId>('subcontract');
  const lastReportedRef = useRef(-1);
  const setActiveBeat = useSceneStore((s) => s.setActiveBeat);

  const handleProgress = useCallback(
    (p: number) => {
      const idx = p < 0.25 ? 0 : p < 0.5 ? 1 : p < 0.75 ? 2 : 3;
      if (lastReportedRef.current !== idx) {
        lastReportedRef.current = idx;
        setActiveBeat(idx, `Channel ${idx + 1} · ${FOUR_CHANNELS[idx].shortName}`);
      }
    },
    [setActiveBeat],
  );

  const active = FOUR_CHANNELS.find((c) => c.id === selectedId) ?? FOUR_CHANNELS[0];

  const renderContent = () => (
    <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-6">
      {/* Clean Executive Header with Agni Express Company Logo */}
      <div className="flex flex-col gap-3 border-b border-white/10 pb-5 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2.5">
          <AgniLogo size="md" showWordmark subtitle="Business Plan · Tiruchengode HQ" />
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#F4F1EA] md:text-4xl">
            Four revenue channels. One local hub.
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onJumpToBeat('sf', 0.04)}
          className="inline-flex items-center gap-2 self-start rounded-md border border-white/15 bg-[#14181E] px-4 py-2 text-xs font-medium text-[#F4F1EA] transition-colors hover:border-[#FF5A1F] md:self-auto whitespace-nowrap shrink-0"
        >
          <span>Open 3rd-Party Counter</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
        </button>
      </div>

      {/* Spacious 2-Column Executive Layout — Zero Nested Boxes */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Clean Hairline-Separated 4-Channel Index */}
        <div className="divide-y divide-white/10 border-t border-b border-white/10 lg:col-span-5" role="tablist" aria-label="Four Agni Express business channels">
          {FOUR_CHANNELS.map((ch) => {
            const isSelected = ch.id === active.id;
            return (
              <button
                key={ch.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(ch.id)}
                className={`group flex w-full items-start gap-4 py-4 px-3 text-left transition-colors ${
                  isSelected ? 'bg-[#14181E]' : 'hover:bg-white/[0.03]'
                }`}
              >
                <span
                  className="mt-0.5 font-mono-id text-xs font-semibold tabular-nums"
                  style={{ color: isSelected ? ch.color : '#71717A' }}
                >
                  0{ch.number}
                </span>
                <div className="min-w-0 flex-1">
                  <div
                    className={`font-display text-base font-semibold transition-colors ${
                      isSelected ? 'text-[#F4F1EA]' : 'text-zinc-300 group-hover:text-[#F4F1EA]'
                    }`}
                  >
                    {ch.title}
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-500">
                    {ch.tagline}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full transition-opacity"
                  style={{
                    backgroundColor: ch.color,
                    opacity: isSelected ? 1 : 0,
                  }}
                />
              </button>
            );
          })}
        </div>

        {/* Right: Calm Single-Level Detail Surface */}
        <div
          role="tabpanel"
          className="rounded-xl border border-white/10 bg-[#14181E] p-6 md:p-8 lg:col-span-7"
        >
          <div className="flex items-center justify-between gap-3">
            <span
              className="font-mono-id text-xs font-semibold tracking-wide uppercase"
              style={{ color: active.color }}
            >
              Channel 0{active.number} · {active.shortName}
            </span>
            <span className="text-xs text-zinc-500">{active.ownershipLabel}</span>
          </div>

          <h3 className="mt-3 font-display text-xl font-bold text-[#F4F1EA] md:text-2xl">
            {active.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">{active.summary}</p>

          <div className="mt-6 grid gap-6 border-t border-white/10 pt-5 sm:grid-cols-2">
            <div>
              <div className="text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
                Core Scope
              </div>
              <ul className="mt-3 space-y-2 text-xs text-zinc-300">
                {active.workflowItems.slice(0, 6).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      style={{ color: active.color }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
                Target Counterparties
              </div>
              <ul className="mt-3 space-y-2 text-xs text-zinc-300">
                {active.targetCounterparties.map((cp) => (
                  <li key={cp} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-600"
                    />
                    <span>{cp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-relaxed text-zinc-400">
            <span className="font-semibold text-[#FFB020]">Note:</span> {active.truthNote}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <ScrollStorySection
      sceneId="sa"
      chapter="Plan"
      lengthVh={140}
      ariaLabel="Scene SA: Agni Express Four Business Channels"
      onProgress={handleProgress}
      staticContent={renderContent()}
    >
      <div className="pointer-events-auto flex h-full w-full items-start overflow-y-auto bg-[#0B0D10] px-4 pt-[116px] pb-[110px] md:px-10 md:pt-20 md:pb-24 lg:items-center">
        {renderContent()}
      </div>
    </ScrollStorySection>
  );
}
