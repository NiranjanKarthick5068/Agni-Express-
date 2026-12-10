import { Briefcase, Handshake, IndianRupee, MapPin, Users } from 'lucide-react';
import {
  COURIER_PARTNER_OPPORTUNITIES,
  DEFAULT_MONTHLY_FINANCIALS,
  FIVE_MEMBER_TEAM,
  FOUR_CHANNELS,
  TERRITORY_ZONES,
  TIRUCHENGODE_HQ,
  calculateMonthlyFinancials,
} from '../../data/businessPlan';
import { type MobileScreenDef } from '../../scenes/choreographyFull';

export const SM_MANAGER_SCREENS: readonly MobileScreenDef[] = [
  {
    id: 'sm-channels',
    index: 0,
    title: 'Four-Channel Overview',
    caption: 'Live snapshot of Subcontract, E-commerce, Own Local, and Third-Party Counter parcel streams.',
    navTab: 'Channels',
    tapLabel: 'Inspect Channels',
    start: 0,
    end: 0.2,
  },
  {
    id: 'sm-territory',
    index: 1,
    title: 'Tiruchengode Territory',
    caption: 'Proposed Zone 1 core, Zone 2 scheduled villages, and Zone 3 future expansion status.',
    navTab: 'Territory',
    tapLabel: 'Inspect Zones',
    start: 0.2,
    end: 0.4,
  },
  {
    id: 'sm-partners',
    index: 2,
    title: 'Partner Applications',
    caption: 'Track Priority 1 & regional courier outreach — confirmed only after signed written agreement.',
    navTab: 'Partners',
    tapLabel: 'Track Pipeline',
    start: 0.4,
    end: 0.6,
  },
  {
    id: 'sm-team',
    index: 3,
    title: '5-Member Staff Ops',
    caption: 'Daily shift allocation across Owner, Hub Executive, Rider 1, Rider 2, and Counter/Support.',
    navTab: 'Team',
    tapLabel: 'View Shifts',
    start: 0.6,
    end: 0.8,
  },
  {
    id: 'sm-finance',
    index: 4,
    title: 'Revenue & Break-Even',
    caption: 'Editable ₹1–2L launch plan and monthly break-even tracking (illustrative model).',
    navTab: 'Finance',
    tapLabel: 'Check Margin',
    start: 0.8,
    end: 1,
  },
];

interface ManagerAppScreensProps {
  screenIndex: number;
}

const CHANNEL_DARK_COLOR: Record<string, string> = {
  subcontract: '#FF5A1F',
  marketplace: '#FFB020',
  own_local: '#2FBF71',
  third_party: '#60A5FA',
};

const ZONE_DARK_COLOR: Record<string, string> = {
  zone1: '#FF5A1F',
  zone2: '#FFB020',
  zone3: '#60A5FA',
};

export function ManagerAppScreens({ screenIndex }: ManagerAppScreensProps) {
  const screen = SM_MANAGER_SCREENS[screenIndex] ?? SM_MANAGER_SCREENS[0];
  const pnl = calculateMonthlyFinancials(DEFAULT_MONTHLY_FINANCIALS);

  const navTabs = [
    { id: 'Channels', icon: Briefcase },
    { id: 'Territory', icon: MapPin },
    { id: 'Partners', icon: Handshake },
    { id: 'Team', icon: Users },
    { id: 'Finance', icon: IndianRupee },
  ];

  return (
    <div className="flex h-full flex-col bg-[#0B0D10] text-[#F4F1EA]">
      <div className="flex items-center justify-between border-b border-[#262C36] bg-[#14181E] px-3.5 py-2.5">
        <div>
          <div className="font-display text-sm font-bold text-[#F4F1EA]">{screen.title}</div>
          <div className="text-[10px] font-medium text-[#9EA7B3]">Owner / Manager · Tiruchengode HQ</div>
        </div>
        <span className="font-mono-id text-[11px] font-semibold text-[#FF5A1F]">
          {screenIndex + 1}/5
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-3 text-xs space-y-2">
        {screenIndex === 0 && (
          <>
            {FOUR_CHANNELS.map((ch) => (
              <div key={ch.id} className="rounded-lg border border-[#262C36] bg-[#14181E] p-2.5">
                <div className="flex items-center justify-between text-[10px]">
                  <span style={{ color: CHANNEL_DARK_COLOR[ch.id] ?? '#FF5A1F' }} className="font-semibold">
                    Channel {ch.number} · {ch.shortName}
                  </span>
                  <span className="text-[#9EA7B3]">Active Plan</span>
                </div>
                <div className="mt-1 font-semibold text-[#F4F1EA]">{ch.title}</div>
                <div className="mt-0.5 text-[10px] text-[#9EA7B3]">{ch.ownershipLabel}</div>
              </div>
            ))}
          </>
        )}

        {screenIndex === 1 && (
          <>
            <div className="rounded-lg border border-[#FF5A1F]/40 bg-[#14181E] p-2.5 text-[#F4F1EA]">
              <div className="text-[10px] text-[#FF5A1F]">Proposed Starting Hub</div>
              <div className="mt-0.5 font-semibold">{TIRUCHENGODE_HQ.label}</div>
              <div className="mt-0.5 font-mono-id text-[10px] text-[#9EA7B3]">
                Primary PIN {TIRUCHENGODE_HQ.primaryPin} · Verification pending
              </div>
            </div>
            {TERRITORY_ZONES.map((z) => (
              <div key={z.id} className="rounded-lg border border-[#262C36] bg-[#14181E] p-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold" style={{ color: ZONE_DARK_COLOR[z.id] ?? '#FF5A1F' }}>
                    {z.code} · {z.name}
                  </span>
                  <span className="text-[10px] text-[#FFB020]">{z.statusLabel}</span>
                </div>
                <div className="mt-1 text-[10px] text-[#C4CCD6]">{z.riderAssignment}</div>
              </div>
            ))}
          </>
        )}

        {screenIndex === 2 && (
          <>
            <div className="rounded-lg border border-[#FFB020]/30 bg-[#FFB020]/10 p-2 text-[10px] text-[#FFE2A6]">
              No partner confirmed until written agreement is signed. Ecom Express integrated under Delhivery.
            </div>
            {COURIER_PARTNER_OPPORTUNITIES.slice(0, 6).map((p) => (
              <div key={p.id} className="rounded-lg border border-[#262C36] bg-[#14181E] p-2.5">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-semibold text-[#F4F1EA]">{p.company}</span>
                  <span className="text-[10px] font-medium text-[#FFB020]">{p.status}</span>
                </div>
                <div className="mt-0.5 text-[10px] text-[#9EA7B3]">{p.workType} · {p.contactRole}</div>
              </div>
            ))}
          </>
        )}

        {screenIndex === 3 && (
          <>
            <div className="rounded-lg border border-[#262C36] bg-[#10141A] p-2 text-[10px] text-[#9EA7B3]">
              Phased hiring: Owner + 1 Rider on Day 1 → Full 5-member team once volume scales.
            </div>
            {FIVE_MEMBER_TEAM.map((m) => (
              <div key={m.id} className="rounded-lg border border-[#262C36] bg-[#14181E] p-2.5">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-semibold text-[#FF5A1F]">Member {m.memberNumber}</span>
                  <span className="text-[#2FBF71]">{m.phaseJoined}</span>
                </div>
                <div className="mt-0.5 font-semibold text-[#F4F1EA]">{m.title}</div>
                <div className="mt-0.5 text-[10px] text-[#9EA7B3]">{m.primaryZone}</div>
              </div>
            ))}
          </>
        )}

        {screenIndex === 4 && (
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-[#262C36] bg-[#14181E] p-2.5">
              <div className="text-[10px] text-[#9EA7B3]">Launch Budget</div>
              <div className="mt-0.5 font-display text-lg font-bold text-[#FF5A1F]">₹1L–₹2L</div>
              <div className="text-[10px] text-[#9EA7B3]">3 editable tiers</div>
            </div>
            <div className="rounded-lg border border-[#262C36] bg-[#14181E] p-2.5">
              <div className="text-[10px] text-[#9EA7B3]">Break-Even Vol</div>
              <div className="mt-0.5 font-display text-lg font-bold text-[#F4F1EA]">
                ~{pnl.breakEvenShipmentsDaily}/day
              </div>
              <div className="font-mono-id text-[10px] text-[#9EA7B3]">{pnl.breakEvenShipmentsMonthly}/mo demo</div>
            </div>
            <div className="col-span-2 rounded-lg border border-[#2FBF71]/35 bg-[#14181E] p-3">
              <div className="text-[10px] font-medium text-[#9EA7B3]">Illustrative Monthly Model</div>
              <div className="mt-1 flex items-center justify-between font-mono-id text-xs font-semibold">
                <span className="text-[#F4F1EA]">Rev: ₹{pnl.totalGrossRevenue.toLocaleString('en-IN')}</span>
                <span className={pnl.monthlyNetResult >= 0 ? 'text-[#2FBF71]' : 'text-[#EF4444]'}>
                  Net: {pnl.monthlyNetResult >= 0 ? '+' : '-'}₹{Math.abs(pnl.monthlyNetResult).toLocaleString('en-IN')}
                </span>
              </div>
              <div className="mt-1 text-[10px] text-[#FFB020]">Editable planner only · No guaranteed profit</div>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-5 border-t border-[#262C36] bg-[#14181E] px-1 py-2">
        {navTabs.map((tab) => {
          const Icon = tab.icon;
          const active = screen.navTab === tab.id;
          return (
            <div
              key={tab.id}
              className={`flex flex-col items-center gap-0.5 text-[9px] font-semibold ${
                active ? 'text-[#FF5A1F]' : 'text-[#66707F]'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{tab.id}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
