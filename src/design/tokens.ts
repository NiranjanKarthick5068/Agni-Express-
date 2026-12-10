export const COLORS = {
  ink: '#0B0D10',
  surface: '#14181E',
  surfaceElevated: '#1C222B',
  paper: '#F4F1EA',
  paperMuted: '#B8B4AA',
  flame: '#FF5A1F',
  ember: '#FFB020',
  success: '#2FBF71',
  danger: '#E5484D',
  info: '#3B82F6',
} as const;

export const TYPOGRAPHY = {
  display: "'Space Grotesk', system-ui, sans-serif",
  interface: "'Inter', system-ui, sans-serif",
  mono: "'JetBrains Mono', ui-monospace, monospace",
  headlineClamp: 'clamp(2.5rem, 6vw, 6rem)',
} as const;

export const RADII = {
  sm: 8,
  md: 12,
  lg: 20,
} as const;

export const SPACING_UNIT = 4;

export const EASING = {
  camera: 'power2.inOut',
  entrance: 'power3.out',
  scrub: 'none',
  uiFast: [0.16, 1, 0.3, 1] as const,
} as const;

export const BRAND = {
  wordmark: 'AGNI EXPRESS',
  logoPath: '/brand/logo.svg',
  demoBadgeText: 'Presentation demo data',
  tbdToken: '[TO CONFIRM]',
} as const;

export type ShipmentStatus =
  | 'BOOKED'
  | 'PICKUP_ASSIGNED'
  | 'PICKED_UP'
  | 'ORIGIN_HUB'
  | 'SCANNED'
  | 'SORTED'
  | 'DISPATCHED'
  | 'IN_TRANSIT'
  | 'DESTINATION_HUB'
  | 'DELIVERY_ASSIGNED'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'PICKUP_FAILED'
  | 'DELIVERY_FAILED'
  | 'REATTEMPT'
  | 'RETURN_INITIATED'
  | 'RETURNED'
  | 'DAMAGED'
  | 'LOST';

export interface StatusMeta {
  code: ShipmentStatus;
  label: string;
  color: string;
  tone: 'flame' | 'ember' | 'success' | 'danger' | 'info' | 'neutral';
  shortStep: string;
}

export const STATUS_META: Record<ShipmentStatus, StatusMeta> = {
  BOOKED: { code: 'BOOKED', label: 'Booked', color: COLORS.paper, tone: 'neutral', shortStep: 'Booked' },
  PICKUP_ASSIGNED: { code: 'PICKUP_ASSIGNED', label: 'Pickup Assigned', color: COLORS.ember, tone: 'ember', shortStep: 'Pickup Assigned' },
  PICKED_UP: { code: 'PICKED_UP', label: 'Picked Up', color: COLORS.flame, tone: 'flame', shortStep: 'Picked Up' },
  ORIGIN_HUB: { code: 'ORIGIN_HUB', label: 'Origin Hub', color: COLORS.info, tone: 'info', shortStep: 'Origin Hub' },
  SCANNED: { code: 'SCANNED', label: 'Scanned', color: COLORS.info, tone: 'info', shortStep: 'Scanned' },
  SORTED: { code: 'SORTED', label: 'Sorted', color: COLORS.info, tone: 'info', shortStep: 'Sorted' },
  DISPATCHED: { code: 'DISPATCHED', label: 'Dispatched', color: COLORS.flame, tone: 'flame', shortStep: 'Dispatched' },
  IN_TRANSIT: { code: 'IN_TRANSIT', label: 'In Transit', color: COLORS.info, tone: 'info', shortStep: 'In Transit' },
  DESTINATION_HUB: { code: 'DESTINATION_HUB', label: 'Destination Hub', color: COLORS.info, tone: 'info', shortStep: 'Dest. Hub' },
  DELIVERY_ASSIGNED: { code: 'DELIVERY_ASSIGNED', label: 'Delivery Assigned', color: COLORS.ember, tone: 'ember', shortStep: 'Assigned' },
  OUT_FOR_DELIVERY: { code: 'OUT_FOR_DELIVERY', label: 'Out for Delivery', color: COLORS.flame, tone: 'flame', shortStep: 'Out for Delivery' },
  DELIVERED: { code: 'DELIVERED', label: 'Delivered', color: COLORS.success, tone: 'success', shortStep: 'Delivered' },
  PICKUP_FAILED: { code: 'PICKUP_FAILED', label: 'Pickup Failed', color: COLORS.danger, tone: 'danger', shortStep: 'Pickup Failed' },
  DELIVERY_FAILED: { code: 'DELIVERY_FAILED', label: 'Delivery Failed', color: COLORS.danger, tone: 'danger', shortStep: 'Delivery Failed' },
  REATTEMPT: { code: 'REATTEMPT', label: 'Reattempt Scheduled', color: COLORS.ember, tone: 'ember', shortStep: 'Reattempt' },
  RETURN_INITIATED: { code: 'RETURN_INITIATED', label: 'Return Initiated', color: COLORS.ember, tone: 'ember', shortStep: 'Return Init.' },
  RETURNED: { code: 'RETURNED', label: 'Returned to Sender', color: COLORS.danger, tone: 'danger', shortStep: 'Returned' },
  DAMAGED: { code: 'DAMAGED', label: 'Damaged', color: COLORS.danger, tone: 'danger', shortStep: 'Damaged' },
  LOST: { code: 'LOST', label: 'Lost', color: COLORS.danger, tone: 'danger', shortStep: 'Lost' },
};

export type ChapterId = 'Intro' | 'Web' | 'Mobile' | 'Journey' | 'System' | 'Close';

export interface SceneDescriptor {
  id: string;
  code: string;
  title: string;
  chapter: ChapterId;
  startVh: number;
  endVh: number;
  lengthVh: number;
  phase: 1 | 2 | 3 | 4;
}

export const STORY_SCENES: SceneDescriptor[] = [
  { id: 's01', code: 'S01', title: 'Opening parcel', chapter: 'Intro', startVh: 0, endVh: 260, lengthVh: 260, phase: 1 },
  { id: 's02', code: 'S02', title: 'Business introduction', chapter: 'Intro', startVh: 260, endVh: 360, lengthVh: 100, phase: 1 },
  { id: 's03', code: 'S03', title: 'Customer website', chapter: 'Web', startVh: 360, endVh: 580, lengthVh: 220, phase: 2 },
  { id: 's04', code: 'S04', title: 'Customer dashboard', chapter: 'Web', startVh: 580, endVh: 760, lengthVh: 180, phase: 2 },
  { id: 's05', code: 'S05', title: 'Seller workspace', chapter: 'Web', startVh: 760, endVh: 930, lengthVh: 170, phase: 2 },
  { id: 's06', code: 'S06', title: 'Admin dashboard', chapter: 'Web', startVh: 930, endVh: 1170, lengthVh: 240, phase: 2 },
  { id: 's07', code: 'S07', title: 'Operations manager', chapter: 'Web', startVh: 1170, endVh: 1340, lengthVh: 170, phase: 2 },
  { id: 's08', code: 'S08', title: 'Hub manager', chapter: 'Web', startVh: 1340, endVh: 1510, lengthVh: 170, phase: 2 },
  { id: 's09', code: 'S09', title: 'Support workspace', chapter: 'Web', startVh: 1510, endVh: 1640, lengthVh: 130, phase: 2 },
  { id: 's10', code: 'S10', title: 'Web to mobile', chapter: 'Mobile', startVh: 1640, endVh: 1820, lengthVh: 180, phase: 3 },
  { id: 's11', code: 'S11', title: 'Customer app', chapter: 'Mobile', startVh: 1820, endVh: 2200, lengthVh: 380, phase: 3 },
  { id: 's12', code: 'S12', title: 'Rider app', chapter: 'Mobile', startVh: 2200, endVh: 2540, lengthVh: 340, phase: 3 },
  { id: 's13', code: 'S13', title: 'Hub staff app', chapter: 'Mobile', startVh: 2540, endVh: 2690, lengthVh: 150, phase: 3 },
  { id: 's14', code: 'S14', title: 'Logistics journey', chapter: 'Journey', startVh: 2690, endVh: 3070, lengthVh: 380, phase: 4 },
  { id: 's15', code: 'S15', title: 'Exceptions', chapter: 'Journey', startVh: 3070, endVh: 3250, lengthVh: 180, phase: 4 },
  { id: 's16', code: 'S16', title: 'Architecture', chapter: 'System', startVh: 3250, endVh: 3470, lengthVh: 220, phase: 4 },
  { id: 's17', code: 'S17', title: 'Ecosystem finale', chapter: 'Close', startVh: 3470, endVh: 3590, lengthVh: 120, phase: 4 },
];

export const CHAPTERS: { id: ChapterId; firstSceneId: string; phase: 1 | 2 | 3 | 4 }[] = [
  { id: 'Intro', firstSceneId: 's01', phase: 1 },
  { id: 'Web', firstSceneId: 's03', phase: 2 },
  { id: 'Mobile', firstSceneId: 's10', phase: 3 },
  { id: 'Journey', firstSceneId: 's14', phase: 4 },
  { id: 'System', firstSceneId: 's16', phase: 4 },
  { id: 'Close', firstSceneId: 's17', phase: 4 },
];
