import { STATUS_META, type ShipmentStatus } from '../design/tokens';

interface StatusChipProps {
  status: ShipmentStatus;
  compact?: boolean;
  surface?: 'dark' | 'light';
}

const TONE_LIGHT: Record<string, { text: string; bg: string; border: string }> = {
  neutral: { text: '#334155', bg: '#F1F5F9', border: '#CBD5E1' },
  ember: { text: '#9A3412', bg: '#FFF7ED', border: '#FED7AA' },
  info: { text: '#1E40AF', bg: '#EFF6FF', border: '#BFDBFE' },
  success: { text: '#166534', bg: '#F0FDF4', border: '#BBF7D0' },
  flame: { text: '#9A3412', bg: '#FEF2F2', border: '#FECACA' },
  danger: { text: '#991B1B', bg: '#FEF2F2', border: '#FECACA' },
};

const TONE_DARK: Record<string, { text: string; bg: string; border: string }> = {
  neutral: { text: '#E2E8F0', bg: 'rgba(226,232,240,0.12)', border: 'rgba(226,232,240,0.28)' },
  ember: { text: '#FBBF24', bg: 'rgba(251,191,36,0.14)', border: 'rgba(251,191,36,0.35)' },
  info: { text: '#93C5FD', bg: 'rgba(59,130,246,0.16)', border: 'rgba(59,130,246,0.35)' },
  success: { text: '#4ADE80', bg: 'rgba(34,197,94,0.14)', border: 'rgba(34,197,94,0.35)' },
  flame: { text: '#FB923C', bg: 'rgba(251,146,60,0.15)', border: 'rgba(251,146,60,0.38)' },
  danger: { text: '#F87171', bg: 'rgba(248,113,113,0.14)', border: 'rgba(248,113,113,0.35)' },
};

export function StatusChip({ status, compact = false, surface = 'dark' }: StatusChipProps) {
  const meta = STATUS_META[status];
  const palette = (surface === 'dark' ? TONE_DARK : TONE_LIGHT)[meta.tone] ?? TONE_LIGHT.neutral;

  return (
    <span
      className={`inline-flex items-center rounded border font-medium whitespace-nowrap ${
        compact ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-0.5 text-[11px]'
      }`}
      style={{
        borderColor: palette.border,
        backgroundColor: palette.bg,
        color: palette.text,
      }}
    >
      {meta.shortStep}
    </span>
  );
}
