import { useState } from 'react';
import { AlertCircle, CheckCircle2, MessageSquare, Send, UserPlus } from 'lucide-react';
import { CORE_STATUS_ORDER, DEMO_TICKETS } from '../../data/demo';
import { rangeProgress } from '../../scenes/choreography';
import { typedSlice } from '../../scenes/choreographyFull';

interface SupportWorkspaceUIProps {
  p: number;
  isStatic: boolean;
}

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
    <div className="grid min-h-[430px] grid-cols-12 bg-[#0E1217] text-[#F4F1EA]">
      <aside className="col-span-12 border-b border-white/10 bg-[#0B0D10] p-3.5 md:col-span-4 md:border-r md:border-b-0">
        <div className="mb-2.5 flex items-center justify-between text-xs">
          <span className="font-semibold text-[#F4F1EA]">Support Queue ({DEMO_TICKETS.length})</span>
          <span className="font-mono-id text-[10px] font-semibold text-[#FFB020]">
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
                className={`w-full rounded-md border p-2.5 text-left text-xs transition-colors ${
                  isSel
                    ? 'border-[#FF5A1F] bg-[#14181E]'
                    : 'border-white/10 bg-[#14181E]/60 hover:border-white/25 hover:bg-[#14181E]'
                }`}
              >
                <div className="flex items-center justify-between font-mono-id text-[10px]">
                  <span className="font-semibold text-[#F4F1EA]">{t.id} · {t.category}</span>
                  <span
                    className={
                      t.priority === 'High'
                        ? 'font-semibold text-[#E5484D]'
                        : t.priority === 'Medium'
                          ? 'font-semibold text-[#FFB020]'
                          : 'text-zinc-500'
                    }
                  >
                    {t.priority}
                  </span>
                </div>
                <div className="mt-1 truncate text-[11px] text-zinc-400">{t.summary}</div>
                <div className="mt-1 flex items-center justify-between font-mono-id text-[10px]">
                  <span className="text-zinc-500">{t.shipmentId}</span>
                  <span
                    className={`font-semibold ${
                      liveStatus === 'Resolved'
                        ? 'text-[#2FBF71]'
                        : liveStatus === 'Escalated'
                          ? 'text-[#E5484D]'
                          : 'text-[#FFB020]'
                    }`}
                  >
                    {liveStatus}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      <div className="col-span-12 space-y-3.5 bg-[#10141A] p-4 md:col-span-8">
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <div className="font-mono-id text-xs font-semibold text-[#FF5A1F]">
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
              className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-[#14181E] px-2.5 py-1 text-[11px] font-medium text-[#F4F1EA] hover:border-[#FF5A1F]"
            >
              <UserPlus className="h-3 w-3 text-[#FF5A1F]" aria-hidden="true" />
              <span>{agentAssigned ? 'Agent: Meera' : 'Assign Agent'}</span>
            </button>
            <button
              type="button"
              onClick={() => setManualResolved(true)}
              className="inline-flex items-center gap-1 rounded-md bg-[#2FBF71] px-2.5 py-1 text-[11px] font-semibold text-[#0B0D10] hover:bg-[#38d07e]"
            >
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              <span>{tktResolved ? 'Resolved' : 'Resolve Ticket'}</span>
            </button>
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-[#14181E] p-3">
          <div className="mb-2 text-[11px] font-semibold text-zinc-400">Linked Scan Timeline</div>
          <div className="grid grid-cols-2 gap-1.5 text-[11px] sm:grid-cols-4">
            {CORE_STATUS_ORDER.slice(0, 4).map((st) => (
              <div key={st} className="rounded-md border border-[#2FBF71]/30 bg-[#2FBF71]/10 px-2 py-1.5 font-mono-id text-[#2FBF71]">
                ✓ {st}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-[#14181E] p-3">
          <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#F4F1EA]">
            <MessageSquare className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
            <span>Customer Response</span>
          </div>
          <div className="min-h-[54px] rounded-md border border-white/10 bg-[#0B0D10] p-2.5 text-xs text-zinc-200">
            {replyText || 'Drafting customer response...'}
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="inline-flex items-center gap-1 font-medium text-[#E5484D]">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              TKT-902 (AGX-DEMO-240140) escalated to Hub Lead
            </span>
            <span className="inline-flex items-center gap-1 font-mono-id font-semibold text-[#2FBF71]">
              <Send className="h-3 w-3" aria-hidden="true" />
              {tktResolved ? 'Sent & TKT-901 Resolved' : 'Ready to Send'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
