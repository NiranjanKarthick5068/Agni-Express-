import { STATUS_META, type ShipmentStatus } from '../design/tokens';

interface StatusChipProps {
  status: ShipmentStatus;
  compact?: boolean;
  surface?: 'dark' | 'light';
}

const LIGHT_INK_MAP: Record<string, string> = {
  '#F4F1EA': '#334155',
  '#FFB020': '#9A5B00',
  '#2F80ED': '#1D4ED8',
  '#2FBF71': '#15803D',
  '#FF5A1F': '#C2410C',
  '#E5484D': '#B91C1C',
};

export function StatusChip({ status, compact = false, surface = 'dark' }: StatusChipProps) {
  const meta = STATUS_META[status];
  const color = surface === 'light' ? (LIGHT_INK_MAP[meta.color] ?? '#1E293B') : meta.color;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[6px] border font-mono-id whitespace-nowrap ${
        compact ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-0.5 text-[11px]'
      }`}
      style={{
        borderColor: surface === 'light' ? `${color}45` : `${color}55`,
        backgroundColor: surface === 'light' ? `${color}14` : `${color}18`,
        color,
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full shrink-0"
        style={{ backgroundColor: color }}
        aria-hidden="true"
      />
      <span>{meta.shortStep}</span>
    </span>
  );
}
