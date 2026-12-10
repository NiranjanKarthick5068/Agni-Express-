interface AgniLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  subtitle?: string;
  className?: string;
}

/**
 * Official Agni Express geometric parcel-flame emblem + refined wordmark.
 */
export function AgniLogo({
  size = 'md',
  showWordmark = true,
  subtitle,
  className = '',
}: AgniLogoProps) {
  const iconDims =
    size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-11 w-11' : 'h-8 w-8';
  const titleSize =
    size === 'sm'
      ? 'text-[14px]'
      : size === 'lg'
        ? 'text-xl md:text-2xl'
        : 'text-[15px] md:text-[16px]';

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={`${iconDims} shrink-0`}
      >
        <rect width="64" height="64" rx="14" fill="#14181E" />
        <rect
          x="1.25"
          y="1.25"
          width="61.5"
          height="61.5"
          rx="12.75"
          stroke="#FF5A1F"
          strokeOpacity="0.45"
          strokeWidth="2.5"
        />
        <path d="M15 45L28.5 18H48L34.5 45H15Z" fill="#FF5A1F" />
        <path d="M31.5 27.5L48 18L41.5 32L31.5 27.5Z" fill="#FFB020" />
        <path d="M21 45L29.5 29.5L35 45H21Z" fill="#0B0D10" fillOpacity="0.42" />
        <path d="M39 45L45 33.5H51.5L45.5 45H39Z" fill="#F4F1EA" />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display font-extrabold tracking-tight text-[#F4F1EA] whitespace-nowrap ${titleSize}`}
          >
            AGNI <span className="text-[#FF5A1F]">EXPRESS</span>
          </span>
          {subtitle && (
            <span className="mt-0.5 text-[10px] font-medium tracking-wider text-zinc-400 uppercase whitespace-nowrap">
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );
}

interface CourierBrandSpec {
  abbr: string;
  accent: string;
  bg: string;
  mark: 'chevron' | 'cube' | 'bolt' | 'route' | 'grid' | 'shield';
}

const COURIER_SPECS: Record<string, CourierBrandSpec> = {
  'dtdc-multi': { abbr: 'DTDC', accent: '#3B82F6', bg: '#0F1B33', mark: 'chevron' },
  'delhivery-ocs': { abbr: 'DLV', accent: '#EF4444', bg: '#261214', mark: 'cube' },
  'delhivery-mdn': { abbr: 'MDN', accent: '#F97316', bg: '#27170E', mark: 'route' },
  'shadowfax-channel': { abbr: 'SFX', accent: '#10B981', bg: '#0E241C', mark: 'bolt' },
  'shadowfax-delivery': { abbr: 'SFX', accent: '#34D399', bg: '#0E241C', mark: 'bolt' },
  'ekart-franchise': { abbr: 'EKT', accent: '#FACC15', bg: '#25200E', mark: 'chevron' },
  'blue-dart': { abbr: 'BDT', accent: '#38BDF8', bg: '#0D2130', mark: 'chevron' },
  'professional-couriers': { abbr: 'TPC', accent: '#60A5FA', bg: '#101D30', mark: 'shield' },
  'st-courier': { abbr: 'STC', accent: '#FB7185', bg: '#271219', mark: 'route' },
  xpressbees: { abbr: 'XPB', accent: '#F59E0B', bg: '#261E0E', mark: 'bolt' },
  safexpress: { abbr: 'SFE', accent: '#34D399', bg: '#0D241C', mark: 'shield' },
  'tci-express': { abbr: 'TCI', accent: '#F87171', bg: '#261313', mark: 'grid' },
  'vrl-logistics': { abbr: 'VRL', accent: '#FBBF24', bg: '#261E0D', mark: 'route' },
  'akr-express': { abbr: 'AKR', accent: '#A78BFA', bg: '#1C142B', mark: 'cube' },
  'amazon-shipping': { abbr: 'AMZ', accent: '#FB923C', bg: '#26180E', mark: 'route' },
  'meesho-logistics': { abbr: 'MSH', accent: '#EC4899', bg: '#26121E', mark: 'cube' },
};

interface CourierBrandMarkProps {
  partnerId: string;
  name: string;
  size?: 'sm' | 'md';
}

/**
 * Uniform vector monogram emblem for researched logistics & courier companies.
 * Always presented in the Research / Target Opportunities context (never claiming partnership).
 */
export function CourierBrandMark({ partnerId, name, size = 'md' }: CourierBrandMarkProps) {
  const spec = COURIER_SPECS[partnerId] ?? {
    abbr: name.slice(0, 3).toUpperCase(),
    accent: '#FF5A1F',
    bg: '#1B2028',
    mark: 'cube' as const,
  };

  const boxClass = size === 'sm' ? 'h-9 w-9 rounded-lg' : 'h-11 w-11 rounded-xl';
  const textClass = size === 'sm' ? 'text-[9px]' : 'text-[10px]';

  return (
    <div
      aria-hidden="true"
      className={`${boxClass} relative flex shrink-0 flex-col items-center justify-center overflow-hidden border border-white/10`}
      style={{ backgroundColor: spec.bg }}
    >
      <span
        className="absolute top-0 right-0 left-0 h-[3px]"
        style={{ backgroundColor: spec.accent }}
      />
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 mb-0.5" fill="none">
        {spec.mark === 'chevron' && (
          <path d="M5 6L13 12L5 18M12 6L20 12L12 18" stroke={spec.accent} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        )}
        {spec.mark === 'cube' && (
          <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3ZM12 12L20 7.5M12 12V21M12 12L4 7.5" stroke={spec.accent} strokeWidth="2" strokeLinejoin="round" />
        )}
        {spec.mark === 'bolt' && (
          <path d="M13 2L4 14H12L11 22L20 10H12L13 2Z" stroke={spec.accent} strokeWidth="2" strokeLinejoin="round" />
        )}
        {spec.mark === 'route' && (
          <path d="M5 18C5 13 19 11 19 6M5 18H9M15 6H19" stroke={spec.accent} strokeWidth="2.2" strokeLinecap="round" />
        )}
        {spec.mark === 'shield' && (
          <path d="M12 3L19 6V12C19 16.5 16 19.5 12 21C8 19.5 5 16.5 5 12V6L12 3Z" stroke={spec.accent} strokeWidth="2" strokeLinejoin="round" />
        )}
        {spec.mark === 'grid' && (
          <path d="M4 4H10V10H4V4ZM14 4H20V10H14V4ZM4 14H10V20H4V14ZM14 14H20V20H14V14Z" stroke={spec.accent} strokeWidth="2" strokeLinejoin="round" />
        )}
      </svg>
      <span
        className={`font-mono-id font-bold tracking-wider leading-none ${textClass}`}
        style={{ color: '#F4F1EA' }}
      >
        {spec.abbr}
      </span>
    </div>
  );
}
