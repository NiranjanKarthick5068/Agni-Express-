import { useCallback, useRef, useState } from 'react';
import { Check, Clock } from 'lucide-react';
import {
  FIVE_MEMBER_TEAM,
  PHASED_STAFFING_STAGES,
  type PhasedStaffingStage,
} from '../../data/businessPlan';
import { ScrollStorySection } from '../../components/ScrollStorySection';
import { useSceneStore } from '../../store/sceneStore';

interface SceneDFiveMemberTeamProps {
  onJumpToBeat: (sceneId: string, progress: number) => void;
}

export function SceneDFiveMemberTeam({ onJumpToBeat: _onJumpToBeat }: SceneDFiveMemberTeamProps) {
  const [selectedPhaseId, setSelectedPhaseId] = useState<PhasedStaffingStage['id']>('phaseA');
  const [selectedMemberNum, setSelectedMemberNum] = useState<1 | 2 | 3 | 4 | 5>(1);
  const lastReportedRef = useRef(-1);
  const setActiveBeat = useSceneStore((s) => s.setActiveBeat);

  const handleProgress = useCallback(
    (p: number) => {
      const idx = p < 0.5 ? 0 : 1;
      if (lastReportedRef.current !== idx) {
        lastReportedRef.current = idx;
        setActiveBeat(idx, idx === 0 ? '5-Member Structure' : 'Phased Hiring');
      }
    },
    [setActiveBeat],
  );

  const activePhase =
    PHASED_STAFFING_STAGES.find((s) => s.id === selectedPhaseId) ?? PHASED_STAFFING_STAGES[0];
  const activeMember =
    FIVE_MEMBER_TEAM.find((m) => m.memberNumber === selectedMemberNum) ?? FIVE_MEMBER_TEAM[0];

  const renderContent = () => (
    <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-6">
      <div className="flex flex-col gap-3 border-b border-white/10 pb-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono-id text-xs font-medium text-[#FF5A1F]">
            OPERATIONS STRUCTURE · PHASED STAFFING
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F4F1EA] md:text-3xl">
            Five-member model, hired as volume grows
          </h2>
        </div>

        {/* Clean 3-Stage Hiring Toggle */}
        <div className="inline-flex rounded-lg border border-white/10 bg-[#14181E] p-1">
          {PHASED_STAFFING_STAGES.map((st) => {
            const isSel = st.id === activePhase.id;
            const shortLabel =
              st.id === 'phaseA' ? 'Day 1 Lean' : st.id === 'phaseB' ? 'Volume Ramp' : 'Full 5-Member';
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setSelectedPhaseId(st.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  isSel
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

      {/* Clean 5-Role Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {FIVE_MEMBER_TEAM.map((member) => {
          const activeInPhase = activePhase.activeMembers.includes(member.memberNumber);
          const isSelected = member.memberNumber === activeMember.memberNumber;
          return (
            <button
              key={member.id}
              type="button"
              onClick={() => setSelectedMemberNum(member.memberNumber)}
              className={`rounded-xl border p-4 text-left transition-all ${
                isSelected
                  ? 'border-[#FF5A1F] bg-[#14181E]'
                  : activeInPhase
                    ? 'border-white/12 bg-[#14181E]/80 hover:border-white/25'
                    : 'border-white/5 bg-[#14181E]/35 opacity-55 hover:opacity-90'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono-id">
                <span className={isSelected ? 'font-bold text-[#FF5A1F]' : 'text-zinc-500'}>
                  0{member.memberNumber}
                </span>
                <span
                  className={`h-2 w-2 rounded-full ${
                    activeInPhase ? 'bg-[#2FBF71]' : 'bg-zinc-700'
                  }`}
                  title={activeInPhase ? 'Active in selected phase' : 'Added in later phase'}
                />
              </div>
              <div className="mt-2.5 font-display text-sm font-bold text-[#F4F1EA]">
                {member.shortTitle}
              </div>
              <div className="mt-1 truncate text-[11px] text-zinc-500">{member.primaryZone}</div>
            </button>
          );
        })}
      </div>

      {/* Balanced 2-Column Executive Detail Strip */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-white/10 bg-[#14181E] p-6 lg:col-span-5">
          <div className="font-mono-id text-xs font-semibold text-[#FFB020]">
            {activePhase.name}
          </div>
          <div className="mt-2 font-display text-xl font-bold text-[#F4F1EA]">
            {activePhase.headcount}
          </div>
          <p className="mt-1 font-mono-id text-xs text-zinc-400">
            Payroll guidance: {activePhase.monthlyPayrollGuidance}
          </p>
          <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-relaxed text-zinc-300">
            {activePhase.howRolesWork}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-zinc-400">
            <span className="font-semibold text-[#FFB020]">Cash discipline:</span>{' '}
            {activePhase.cashRealityNote}
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#14181E] p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono-id text-xs text-[#FF5A1F]">
                ROLE 0{activeMember.memberNumber} · {activeMember.phaseJoined}
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-[#F4F1EA]">
                {activeMember.title}
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono-id text-xs text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
              {activeMember.shiftWindow}
            </span>
          </div>

          <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-sm text-zinc-300">
            {activeMember.dailyResponsibilities.slice(0, 4).map((resp) => (
              <li key={resp} className="flex items-start gap-2.5">
                <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#2FBF71]" aria-hidden="true" />
                <span>{resp}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs text-zinc-500">
            <span>Reports to: <strong className="text-zinc-300">{activeMember.reportsTo}</strong></span>
            <span>Zone: <strong className="text-zinc-300">{activeMember.primaryZone}</strong></span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <ScrollStorySection
      sceneId="sd"
      chapter="Plan"
      lengthVh={130}
      ariaLabel="Scene SD: Five-Member Operations Team & Phased Staffing"
      onProgress={handleProgress}
      staticContent={renderContent()}
    >
      <div className="pointer-events-auto flex h-full w-full items-start overflow-y-auto bg-[#0B0D10] px-4 pt-[116px] pb-[110px] md:px-10 md:pt-20 md:pb-24 lg:items-center">
        {renderContent()}
      </div>
    </ScrollStorySection>
  );
}
