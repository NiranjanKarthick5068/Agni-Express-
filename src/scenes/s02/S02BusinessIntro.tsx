import { useCallback, useMemo, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { BRAND } from '../../design/tokens';
import {
  DEMO_CUSTOMERS,
  DEMO_HUBS,
  DEMO_RIDERS,
  DEMO_SELLERS,
  DEMO_SHIPMENTS,
  DEMO_TICKETS,
  getEcosystemRoles,
  HERO_SHIPMENT,
  type EcosystemRole,
} from '../../data/demo';
import { evaluateS02State, getS02BeatIndex, S02_BEATS } from '../choreography';
import { S02_CONFIG } from './config';
import { ScrollStorySection } from '../../components/ScrollStorySection';
import { useSceneStore } from '../../store/sceneStore';

interface S02BusinessIntroProps {
  onJumpToBeat: (sceneId: string, progress: number) => void;
}

function getRoleSnapshotRows(roleId: EcosystemRole['id']): { primary: string; secondary: string }[] {
  switch (roleId) {
    case 'customers':
      return [
        { primary: HERO_SHIPMENT.receiverName, secondary: `${HERO_SHIPMENT.id} · ${HERO_SHIPMENT.status}` },
        { primary: `${DEMO_CUSTOMERS.length} demo customer profiles`, secondary: 'Saved addresses & live tracking' },
      ];
    case 'sellers':
      return [
        { primary: HERO_SHIPMENT.senderName, secondary: 'Verified · Chennai Origin Hub' },
        { primary: `${DEMO_SELLERS.length} demo sellers`, secondary: 'CSV bulk booking & COD settlement' },
      ];
    case 'riders':
      return [
        { primary: HERO_SHIPMENT.riderName, secondary: `${HERO_SHIPMENT.destinationHub} · On duty` },
        { primary: `${DEMO_RIDERS.filter((r) => r.onDuty).length} active of ${DEMO_RIDERS.length} riders`, secondary: 'Barcode scan, OTP proof & COD' },
      ];
    case 'hubs':
      return [
        { primary: HERO_SHIPMENT.originHub, secondary: `${DEMO_HUBS[0].laneCount} sorting lanes` },
        { primary: HERO_SHIPMENT.destinationHub, secondary: `${DEMO_HUBS[1].laneCount} sorting lanes` },
      ];
    case 'operations':
      return [
        { primary: `${DEMO_SHIPMENTS.length} demo shipments tracked`, secondary: '12 lifecycle states + exception routing' },
        { primary: 'Live pickup & line-haul allocation', secondary: 'SLA & ETA targets: [TO CONFIRM]' },
      ];
    case 'support':
      return [
        { primary: `${DEMO_TICKETS[0].id} · ${DEMO_TICKETS[0].category}`, secondary: `${DEMO_TICKETS[0].shipmentId} (${DEMO_TICKETS[0].priority})` },
        { primary: `${DEMO_TICKETS.length} support tickets linked to scans`, secondary: 'Escalation & resolution workflows' },
      ];
  }
}

export function S02BusinessIntro({ onJumpToBeat }: S02BusinessIntroProps) {
  const roles = useMemo(() => getEcosystemRoles(), []);
  const [beatIndex, setBeatIndex] = useState(0);
  const [revealedCount, setRevealedCount] = useState(1);
  const beatIndexRef = useRef(0);
  const revealedCountRef = useRef(1);

  const tier = useSceneStore((s) => s.tier);
  const setActiveBeat = useSceneStore((s) => s.setActiveBeat);
  const selectedRoleId = useSceneStore((s) => s.selectedRoleId);
  const setSelectedRoleId = useSceneStore((s) => s.setSelectedRoleId);

  const handleProgress = useCallback(
    (p: number) => {
      const nextBeat = getS02BeatIndex(p);
      const evaluated = evaluateS02State(p);
      if (revealedCountRef.current !== evaluated.revealedCount) {
        revealedCountRef.current = evaluated.revealedCount;
        setRevealedCount(evaluated.revealedCount);
      }
      if (beatIndexRef.current !== nextBeat) {
        beatIndexRef.current = nextBeat;
        setBeatIndex(nextBeat);
        setActiveBeat(nextBeat, S02_BEATS[nextBeat].label);
      }
    },
    [setActiveBeat],
  );

  const activeRole = useMemo(
    () => roles.find((r) => r.id === selectedRoleId) ?? null,
    [roles, selectedRoleId],
  );

  const renderRoleGrid = (showAll: boolean) => (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-2 text-xs font-mono-id text-[#B8B4AA]">
            <span>S02</span>
            <span className="mx-2">/</span>
            <span>Business introduction</span>
          </div>
          <h2 className="headline-scene text-[#F4F1EA]">
            One parcel. One connected system.
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#B8B4AA]">
          Select any role to inspect how <span className="font-mono-id text-[#F4F1EA]">{HERO_SHIPMENT.id}</span> connects across the platform.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {roles.map((role, index) => {
          const isVisible = showAll || index < revealedCount;
          const isSelected = selectedRoleId === role.id;
          const isCurrentBeat = !showAll && beatIndex === index;

          return (
            <button
              key={role.id}
              type="button"
              onClick={() => setSelectedRoleId(isSelected ? null : role.id)}
              aria-pressed={isSelected}
              className={`group text-left rounded-[12px] border p-5 transition-all ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-30 translate-y-2'
              } ${
                isSelected || isCurrentBeat
                  ? 'border-[#FF5A1F] bg-[#1C222B]'
                  : 'border-white/10 bg-[#14181E] hover:border-white/25'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs font-mono-id text-[#B8B4AA]">
                <span>0{index + 1}</span>
                <span style={{ color: role.accentColor }}>{role.metricValue}</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-semibold text-[#F4F1EA]">
                {role.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#B8B4AA]">{role.oneLiner}</p>
            </button>
          );
        })}
      </div>

      {activeRole && (
        <div
          data-testid="s02-role-detail"
          className="rounded-[12px] border border-[#FF5A1F]/50 bg-[#14181E] p-5"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs font-mono-id text-[#FF5A1F]">
                {activeRole.title} · {BRAND.demoBadgeText}
              </div>
              <p className="mt-1 text-sm text-[#F4F1EA]">{activeRole.oneLiner}</p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedRoleId(null)}
              aria-label={`Close ${activeRole.title} details`}
              className="rounded-[8px] border border-white/10 p-1.5 text-[#B8B4AA] hover:border-white/30 hover:text-[#F4F1EA]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {getRoleSnapshotRows(activeRole.id).map((row) => (
              <div key={row.primary} className="rounded-[8px] border border-white/10 bg-[#0B0D10] px-3.5 py-2.5">
                <div className="text-sm font-medium text-[#F4F1EA]">{row.primary}</div>
                <div className="mt-0.5 text-xs font-mono-id text-[#B8B4AA]">{row.secondary}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const isLiteOrStatic = tier === 'lite' || tier === 'static';

  return (
    <ScrollStorySection
      sceneId={S02_CONFIG.id}
      chapter={S02_CONFIG.chapter}
      lengthVh={S02_CONFIG.lengthVh}
      ariaLabel="Scene S02: Business introduction and six connected roles"
      onProgress={handleProgress}
      staticContent={renderRoleGrid(true)}
    >
      <p className="sr-only">
        Six ecosystem panels — Customers, Sellers, Riders, Hubs, Operations, and Support — orbit the
        opened parcel in a connected arc before the Customers panel expands into the web experience.
      </p>

      {isLiteOrStatic ? (
        <div className="pointer-events-auto flex h-full w-full items-start overflow-y-auto px-5 pt-24 pb-28 md:items-center md:px-12 md:py-24">
          <div className="mx-auto w-full max-w-6xl">{renderRoleGrid(false)}</div>
        </div>
      ) : (
        <div className="flex h-full w-full flex-col justify-between px-5 pt-24 pb-24 md:px-12 md:pt-28">
          {/* Top title leaving the central 3D ring of 6 panels unobstructed */}
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div className="max-w-2xl">
              <div className="mb-2 text-xs font-mono-id text-[#B8B4AA]">
                <span>S02</span>
                <span className="mx-2">/</span>
                <span>Ecosystem Overview</span>
                <span className="mx-2">·</span>
                <span className="text-[#FF5A1F]">
                  {beatIndex < 6 ? roles[beatIndex].title : 'Handover to Customer Web'}
                </span>
              </div>
              <h2 className="headline-scene text-[#F4F1EA]">
                One parcel. One connected system.
              </h2>
            </div>

            {activeRole && (
              <div
                data-testid="s02-role-detail"
                className="pointer-events-auto w-full max-w-sm rounded-[12px] border border-[#FF5A1F]/60 bg-[#14181E] p-4 md:mt-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-mono-id text-[#FF5A1F]">
                      {activeRole.title} · {activeRole.metricValue}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#F4F1EA]">{activeRole.oneLiner}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedRoleId(null)}
                    aria-label={`Close ${activeRole.title} details`}
                    className="rounded-[8px] border border-white/10 p-1 text-[#B8B4AA] hover:text-[#F4F1EA]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <div className="mt-3 space-y-2">
                  {getRoleSnapshotRows(activeRole.id).map((row) => (
                    <div key={row.primary} className="rounded-[8px] border border-white/10 bg-[#0B0D10] px-3 py-2">
                      <div className="text-xs font-medium text-[#F4F1EA]">{row.primary}</div>
                      <div className="text-[11px] font-mono-id text-[#B8B4AA]">{row.secondary}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom clickable 6-role dock (compact horizontal strip, solid surface, zero occlusion) */}
          <div className="pointer-events-auto space-y-2.5">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
              {roles.map((role, index) => {
                const isRevealed = index < revealedCount;
                const isSelected = selectedRoleId === role.id;
                const isBeatActive = beatIndex === index;

                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => {
                      setSelectedRoleId(isSelected ? null : role.id);
                      onJumpToBeat('s02', S02_BEATS[index].start + 0.05);
                    }}
                    aria-pressed={isSelected}
                    className={`rounded-[10px] border px-3 py-2.5 text-left transition-all ${
                      isSelected || isBeatActive
                        ? 'border-[#FF5A1F] bg-[#1C222B] opacity-100'
                        : isRevealed
                          ? 'border-white/15 bg-[#14181E]/95 opacity-100 hover:border-white/30'
                          : 'border-white/10 bg-[#14181E]/70 opacity-45 hover:opacity-85'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono-id">
                      <span className="text-[#B8B4AA]">0{index + 1}</span>
                      <span style={{ color: role.accentColor }}>{role.metricValue}</span>
                    </div>
                    <div className="mt-1 font-display text-sm font-semibold text-[#F4F1EA] whitespace-nowrap truncate">
                      {role.title}
                    </div>
                    <div className="mt-0.5 line-clamp-1 text-[11px] text-[#B8B4AA]">{role.oneLiner}</div>
                  </button>
                );
              })}
            </div>

            {beatIndex === 6 && (
              <div className="flex items-center justify-between rounded-[10px] border border-[#FF5A1F]/40 bg-[#14181E] px-4 py-2 text-xs text-[#F4F1EA]">
                <span>Handover ready: Customers panel expands directly into S03 Customer Website.</span>
                <button
                  type="button"
                  onClick={() => onJumpToBeat('s03', 0.04)}
                  className="inline-flex items-center gap-1.5 font-medium text-[#FF5A1F] hover:underline whitespace-nowrap shrink-0"
                >
                  Open S03 Website
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </ScrollStorySection>
  );
}
