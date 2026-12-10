import { useState } from 'react';
import { AlertCircle, CheckCircle2, MessageSquare, Send, UserPlus } from 'lucide-react';
import { CORE_STATUS_ORDER, DEMO_TICKETS } from '../../data/demo';
import { rangeProgress } from '../../scenes/choreography';
import { typedSlice } from '../../scenes/choreographyFull';

interface SupportWorkspaceUIProps {
  p: number;
  isStatic: boolean;
}

/**
 * S09 Support Workspace (Section 8):
 * 0.00-0.30: Ticket list with priority; complaint opens beside shipment timeline
 * 0.30-0.60: Assign agent; reply typed
 * 0.60-1.00: Escalate one ticket (TKT-902); resolve another (TKT-901)
 */
export function SupportWorkspaceUI({ p, isStatic }: SupportWorkspaceUIProps) {
  const [selectedTicketId, setSelectedTicketId] = useState(DEMO_TICKETS[0].id);
  const [manualAssigned, setManualAssigned] = useState(false);
  const [manualResolved, setManualResolved] = useState(false);

  const effP = isStatic ? 0.95 : p;
  const agentAssigned = manualAssigned || effP >= 0.35;
  const replyText = typedSlice(
    'Inspection verified at Chennai Origin Hub. Priority claim & replacement dispatch queued.',
    isStatic ? 1 : rangeProgress(effP, 0.38, 0.6),
  );
  const tktResolved = manualResolved || effP >= 0.72;

  const activeTicket = DEMO_TICKETS.find((t) => t.id === selectedTicketId) ?? DEMO_TICKETS[0];

  return (
    <div className="grid min-h-[430px] grid-cols-12 bg-[#0B0D10] text-[#F4F1EA]">
      {/* Priority Ticket Queue */}
      <aside className="col-span-12 border-b border-white/10 bg-[#14181E] p-3 md:col-span-4 md:border-r md:border-b-0">
        <div className="mb-2.5 flex items-center justify-between text-xs">
          <span className="font-semibold">Support Queue ({DEMO_TICKETS.length})</span>
          <span className="font-mono-id text-[10px] text-[#FFB020]">
            {DEMO_TICKETS.filter((t) => t.status !== 'Resolved').length} Open
          </span>
        </div>
        <div className="space-y-1.5">
          {DEMO_TICKETS.map((t) => {
            const isSel = t.id === activeTicket.id;
            const liveStatus =
              t.id === 'TKT-901' && tktResolved
                ? 'Resolved'
                : t.id === 'TKT-901' && agentAssigned
                  ? 'Assigned'
                  : t.status;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedTicketId(t.id)}
                className={`w-full rounded-[8px] border p-2.5 text-left text-xs transition-colors ${
                  isSel
                    ? 'border-[#FF5A1F] bg-[#1C222B]'
                    : 'border-white/10 bg-[#0B0D10] hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between font-mono-id text-[10px]">
                  <span className="text-[#F4F1EA]">{t.id} · {t.category}</span>
                  <span
                    className={
                      t.priority === 'High'
                        ? 'text-[#E5484D]'
                        : t.priority === 'Medium'
                          ? 'text-[#FFB020]'
                          : 'text-[#B8B4AA]'
                    }
                  >
                    {t.priority}
                  </span>
                </div>
                <div className="mt-1 truncate text-[11px] text-[#B8B4AA]">{t.summary}</div>
                <div className="mt-1 flex items-center justify-between font-mono-id text-[10px]">
                  <span className="text-[#B8B4AA]">{t.shipmentId}</span>
                  <span className={liveStatus === 'Resolved' ? 'text-[#2FBF71]' : liveStatus === 'Escalated' ? 'text-[#E5484D]' : 'text-[#FFB020]'}>
                    {liveStatus}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Active Ticket + Side-by-Side Live Shipment Timeline */}
      <div className="col-span-12 space-y-3.5 p-4 md:col-span-8">
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <div className="font-mono-id text-xs text-[#FF5A1F]">
              {activeTicket.id} · Linked to {activeTicket.shipmentId}
            </div>
            <h4 className="mt-0.5 font-display text-base font-bold text-[#F4F1EA]">
              {activeTicket.summary}
            </h4>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setManualAssigned(true)}
              className="inline-flex items-center gap-1 rounded-[6px] border border-white/15 bg-[#14181E] px-2.5 py-1 text-[11px] hover:border-[#FF5A1F]"
            >
              <UserPlus className="h-3 w-3 text-[#FFB020]" aria-hidden="true" />
              <span>{agentAssigned ? 'Agent: Meera' : 'Assign Agent'}</span>
            </button>
            <button
              type="button"
              onClick={() => setManualResolved(true)}
              className="inline-flex items-center gap-1 rounded-[6px] bg-[#2FBF71] px-2.5 py-1 text-[11px] font-semibold text-[#0B0D10]"
            >
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              <span>{tktResolved ? 'Resolved' : 'Resolve Ticket'}</span>
            </button>
          </div>
        </div>

        {/* Linked Shipment Scan Timeline */}
        <div className="rounded-[10px] border border-white/10 bg-[#14181E] p-3">
          <div className="mb-2 text-[11px] font-mono-id text-[#B8B4AA]">LINKED SCAN TIMELINE</div>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 text-[11px]">
            {CORE_STATUS_ORDER.slice(0, 4).map((st) => (
              <div key={st} className="rounded-[6px] bg-[#0B0D10] px-2 py-1.5 font-mono-id text-[#2FBF71]">
                ✓ {st}
              </div>
            ))}
          </div>
        </div>

        {/* Live Typed Agent Reply */}
        <div className="rounded-[10px] border border-white/10 bg-[#14181E] p-3">
          <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold">
            <MessageSquare className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
            <span>Customer Response</span>
          </div>
          <div className="min-h-[54px] rounded-[8px] border border-white/10 bg-[#0B0D10] p-2.5 text-xs text-[#F4F1EA]">
            {replyText || 'Drafting customer response...'}
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="inline-flex items-center gap-1 text-[#E5484D]">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              TKT-902 (AGX-DEMO-240140) escalated to Hub Lead
            </span>
            <span className="inline-flex items-center gap-1 font-mono-id text-[#2FBF71]">
              <Send className="h-3 w-3" aria-hidden="true" />
              {tktResolved ? 'Sent & TKT-901 Resolved' : 'Ready to Send'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
