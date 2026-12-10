import { useCallback, useMemo, useRef, useState } from 'react';
import { MapPin, Search } from 'lucide-react';
import {
  latLngToMapXY,
  lookupPinServiceability,
  TERRITORY_LOCATIONS,
  TERRITORY_ZONES,
  TIRUCHENGODE_HQ,
  type ZoneId,
} from '../../data/businessPlan';
import { ScrollStorySection } from '../../components/ScrollStorySection';
import { useSceneStore } from '../../store/sceneStore';

interface SceneBTiruchengodeNetworkProps {
  onJumpToBeat: (sceneId: string, progress: number) => void;
}

export function SceneBTiruchengodeNetwork({ onJumpToBeat }: SceneBTiruchengodeNetworkProps) {
  const [activeZone, setActiveZone] = useState<ZoneId>('zone1');
  const [pinInput, setPinInput] = useState('637211');
  const [selectedLocId, setSelectedLocId] = useState('tiruchengode-town');
  const lastReportedRef = useRef(-1);
  const setActiveBeat = useSceneStore((s) => s.setActiveBeat);

  const handleProgress = useCallback(
    (p: number) => {
      const idx = p < 0.5 ? 0 : 1;
      if (lastReportedRef.current !== idx) {
        lastReportedRef.current = idx;
        setActiveBeat(idx, idx === 0 ? 'Tiruchengode Zones' : 'PIN Serviceability');
      }
    },
    [setActiveBeat],
  );

  const pinResult = useMemo(() => lookupPinServiceability(pinInput), [pinInput]);
  const hubPos = useMemo(() => latLngToMapXY(TIRUCHENGODE_HQ.lat, TIRUCHENGODE_HQ.lng), []);
  const zoneLocations = useMemo(
    () => TERRITORY_LOCATIONS.filter((l) => l.zoneId === activeZone),
    [activeZone],
  );
  const selectedLoc =
    TERRITORY_LOCATIONS.find((l) => l.id === selectedLocId) ?? TERRITORY_LOCATIONS[0];

  const zoneColor = (z: ZoneId) =>
    z === 'zone1' ? '#FF5A1F' : z === 'zone2' ? '#FFB020' : '#3B82F6';

  const renderContent = () => (
    <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-6">
      <div className="flex flex-col gap-2 border-b border-white/10 pb-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono-id text-xs font-medium text-[#FF5A1F]">
            TIRUCHENGODE TERRITORY · NAMAKKAL DISTRICT
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F4F1EA] md:text-3xl">
            Proposed local coverage &amp; PIN checker
          </h2>
        </div>
        <p className="text-xs text-zinc-400">
          Proposed zones pending launch verification · Outstation PINs route via Channel 4
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Clean Spacious Obsidian Coverage Map */}
        <div className="rounded-xl border border-white/10 bg-[#14181E] p-4 lg:col-span-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#F4F1EA]">
              <MapPin className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
              Tiruchengode HQ ({TIRUCHENGODE_HQ.primaryPin})
            </span>
            <div className="flex items-center gap-4 text-[11px] text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#FF5A1F]" /> Zone 1 Core
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#FFB020]" /> Zone 2 Scheduled
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#3B82F6]" /> Zone 3 Future
              </span>
            </div>
          </div>

          <svg
            viewBox="0 0 720 420"
            role="img"
            aria-label="Tiruchengode proposed delivery zones map showing Zones 1, 2, and 3"
            className="h-auto w-full rounded-lg border border-white/10 bg-[#0B0D10]"
          >
            <g stroke="rgba(244,241,234,0.05)" strokeWidth="1">
              {[84, 168, 252, 336].map((y) => (
                <line key={y} x1="0" y1={y} x2="720" y2={y} />
              ))}
              {[144, 288, 432, 576].map((x) => (
                <line key={x} x1={x} y1="0" x2={x} y2="420" />
              ))}
            </g>

            {/* Subtle range rings */}
            <circle cx={hubPos.x} cy={hubPos.y} r="78" fill="rgba(255,90,31,0.06)" stroke="rgba(255,90,31,0.3)" strokeDasharray="4 4" />
            <circle cx={hubPos.x} cy={hubPos.y} r="152" fill="none" stroke="rgba(255,176,32,0.22)" strokeDasharray="5 5" />
            <circle cx={hubPos.x} cy={hubPos.y} r="235" fill="none" stroke="rgba(59,130,246,0.18)" strokeDasharray="6 6" />

            {/* Spokes */}
            {TERRITORY_LOCATIONS.filter((l) => !l.isHub).map((loc) => {
              const p = latLngToMapXY(loc.lat, loc.lng);
              const isZoneMatch = loc.zoneId === activeZone;
              return (
                <line
                  key={`line-${loc.id}`}
                  x1={hubPos.x}
                  y1={hubPos.y}
                  x2={p.x}
                  y2={p.y}
                  stroke={zoneColor(loc.zoneId)}
                  strokeOpacity={isZoneMatch ? 0.55 : 0.16}
                  strokeWidth={isZoneMatch ? 1.8 : 1}
                  strokeDasharray={loc.zoneId === 'zone3' ? '4 4' : undefined}
                />
              );
            })}

            {/* Location Nodes */}
            {TERRITORY_LOCATIONS.map((loc) => {
              const p = latLngToMapXY(loc.lat, loc.lng);
              const isSelected = loc.id === selectedLoc.id;
              const isZoneMatch = loc.zoneId === activeZone || loc.isHub;
              const fill = zoneColor(loc.zoneId);
              const offsetMap: Record<string, { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' }> = {
                tiruchengode: { dx: 14, dy: 16, anchor: 'start' },
                seetharampalayam: { dx: -8, dy: -11, anchor: 'end' },
                karuveppampatti: { dx: 10, dy: -8, anchor: 'start' },
                devanankuruchi: { dx: -11, dy: 3, anchor: 'end' },
                thokkavadi: { dx: -10, dy: 14, anchor: 'end' },
                emapalli: { dx: 10, dy: 5, anchor: 'start' },
                elachipalayam: { dx: -10, dy: 4, anchor: 'end' },
                elayampalayam: { dx: -8, dy: -10, anchor: 'end' },
              };
              const labelPos = offsetMap[loc.id] ?? { dx: 0, dy: loc.isHub ? -13 : -10, anchor: 'middle' };
              return (
                <g
                  key={loc.id}
                  onClick={() => {
                    setSelectedLocId(loc.id);
                    setActiveZone(loc.zoneId);
                    setPinInput(loc.pinCodes[0]);
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  {isSelected && (
                    <circle cx={p.x} cy={p.y} r={loc.isHub ? 15 : 11} fill="none" stroke={fill} strokeWidth="2" opacity="0.8" />
                  )}
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={loc.isHub ? 8 : isZoneMatch ? 6 : 4.5}
                    fill={fill}
                    opacity={isZoneMatch ? 1 : 0.4}
                  />
                  <text
                    x={p.x + labelPos.dx}
                    y={p.y + labelPos.dy}
                    textAnchor={labelPos.anchor}
                    fill={isSelected ? '#FFFFFF' : isZoneMatch ? '#E4E4E7' : '#71717A'}
                    stroke="#0B0D10"
                    strokeWidth="3"
                    paintOrder="stroke"
                    fontSize={loc.isHub ? '11.5' : '10'}
                    fontWeight={loc.isHub || isSelected ? '700' : '500'}
                    fontFamily="DM Sans, sans-serif"
                  >
                    {loc.name}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
            <span>
              Selected: <strong className="text-[#F4F1EA]">{selectedLoc.name}</strong> ·{' '}
              <span className="font-mono-id">{selectedLoc.pinCodes.join(', ')}</span> ·{' '}
              {selectedLoc.distanceKmFromHub} km from HQ
            </span>
            <span className="text-[#FFB020]">{selectedLoc.status}</span>
          </div>
        </div>

        {/* Right: Clean PIN Checker + Concise 3-Zone Switcher */}
        <div className="space-y-4 lg:col-span-5">
          {/* Minimal PIN Checker Card */}
          <div className="rounded-xl border border-white/10 bg-[#14181E] p-5">
            <label htmlFor="pin-check-input" className="text-xs font-semibold text-[#F4F1EA]">
              Check Destination PIN Code
            </label>
            <div className="mt-2.5 flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" aria-hidden="true" />
                <input
                  id="pin-check-input"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="637211 or 600001"
                  className="w-full rounded-md border border-white/12 bg-[#0B0D10] py-2 pr-3 pl-8 font-mono-id text-sm text-[#F4F1EA] placeholder:text-zinc-600 focus:border-[#FF5A1F] focus:outline-none"
                />
              </div>
              {(['637211', '637205', '600001'] as const).map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => setPinInput(sample)}
                  className={`rounded-md border px-2.5 py-2 font-mono-id text-[11px] transition-colors ${
                    pinInput === sample
                      ? 'border-[#FF5A1F] bg-[#FF5A1F] font-semibold text-[#0B0D10]'
                      : 'border-white/10 bg-[#0B0D10] text-zinc-400 hover:text-[#F4F1EA]'
                  }`}
                >
                  {sample}
                </button>
              ))}
            </div>

            <div className="mt-3.5 border-t border-white/10 pt-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#F4F1EA]">{pinResult.zoneName}</span>
                {pinResult.recommendedChannel === 'third_party' && (
                  <button
                    type="button"
                    onClick={() => onJumpToBeat('sf', 0.04)}
                    className="font-medium text-[#FF5A1F] hover:underline"
                  >
                    Use 3rd-Party Desk →
                  </button>
                )}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">{pinResult.message}</p>
            </div>
          </div>

          {/* Clean 3-Zone Selector List */}
          <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-[#14181E]">
            {TERRITORY_ZONES.map((z) => {
              const isActive = z.id === activeZone;
              const locs = TERRITORY_LOCATIONS.filter((l) => l.zoneId === z.id);
              return (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => {
                    setActiveZone(z.id);
                    if (locs[0]) {
                      setSelectedLocId(locs[0].id);
                      setPinInput(locs[0].pinCodes[0]);
                    }
                  }}
                  className={`flex w-full flex-col gap-1.5 p-4 text-left transition-colors ${
                    isActive ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#F4F1EA]">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: zoneColor(z.id) }}
                      />
                      {z.code} · {z.name}
                    </span>
                    <span className="font-mono-id text-[11px] text-zinc-500">
                      {locs.length} areas
                    </span>
                  </div>
                  {isActive && (
                    <div className="pl-4 text-xs leading-relaxed text-zinc-400">
                      <div>{zoneLocations.map((l) => l.name).join(' · ')}</div>
                      <div className="mt-1 text-[11px] text-zinc-500">{z.cadence}</div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <ScrollStorySection
      sceneId="sb"
      chapter="Plan"
      lengthVh={140}
      ariaLabel="Scene SB: Tiruchengode Territory Coverage Plan"
      onProgress={handleProgress}
      staticContent={renderContent()}
    >
      <div className="pointer-events-auto flex h-full w-full items-start overflow-y-auto bg-[#0B0D10] px-4 pt-[116px] pb-[110px] md:px-10 md:pt-20 md:pb-24 lg:items-center">
        {renderContent()}
      </div>
    </ScrollStorySection>
  );
}
