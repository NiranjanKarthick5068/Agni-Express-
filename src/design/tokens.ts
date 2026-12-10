export const COLORS = {
  ink: '#0B0D10',
  canvas: '#0B0D10',
  studioBg: '#0B0D10',
  surface: '#14181E',
  surfaceElevated: '#1A2029',
  border: 'rgba(244, 241, 234, 0.1)',
  paper: '#F4F1EA',
  paperMuted: '#A1A6B2',
  navy: '#FF5A1F',
  flame: '#FF5A1F',
  ember: '#FFB020',
  success: '#2FBF71',
  danger: '#E5484D',
  info: '#3B82F6',
} as const;

export const TYPOGRAPHY = {
  display: "'Plus Jakarta Sans', system-ui, sans-serif",
  interface: "'DM Sans', system-ui, sans-serif",
  mono: "'IBM Plex Mono', ui-monospace, monospace",
  headlineClamp: 'clamp(2.15rem, 4.4vw, 3.85rem)',
} as const;

export const RADII = {
  sm: 6,
  md: 10,
  lg: 14,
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

export type ChapterId = 'Intro' | 'Plan' | 'Web' | 'Mobile' | 'Journey' | 'System' | 'Close';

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
  { id: 'sa', code: 'SA', title: 'Four business channels', chapter: 'Plan', startVh: 360, endVh: 500, lengthVh: 140, phase: 1 },
  { id: 'sb', code: 'SB', title: 'Tiruchengode network', chapter: 'Plan', startVh: 500, endVh: 640, lengthVh: 140, phase: 1 },
  { id: 'sc', code: 'SC', title: 'Courier partnerships', chapter: 'Plan', startVh: 640, endVh: 780, lengthVh: 140, phase: 1 },
  { id: 'sd', code: 'SD', title: 'Five-member ops team', chapter: 'Plan', startVh: 780, endVh: 910, lengthVh: 130, phase: 1 },
  { id: 'se', code: 'SE', title: '₹1–2L business plan', chapter: 'Plan', startVh: 910, endVh: 1050, lengthVh: 140, phase: 1 },
  { id: 'sf', code: 'SF', title: '3rd-party booking desk', chapter: 'Plan', startVh: 1050, endVh: 1190, lengthVh: 140, phase: 1 },
  { id: 's03', code: 'S03', title: 'Customer website', chapter: 'Web', startVh: 1190, endVh: 1410, lengthVh: 220, phase: 2 },
  { id: 's04', code: 'S04', title: 'Customer dashboard', chapter: 'Web', startVh: 1410, endVh: 1590, lengthVh: 180, phase: 2 },
  { id: 's05', code: 'S05', title: 'Seller workspace', chapter: 'Web', startVh: 1590, endVh: 1760, lengthVh: 170, phase: 2 },
  { id: 's06', code: 'S06', title: 'Admin & owner dashboard', chapter: 'Web', startVh: 1760, endVh: 2000, lengthVh: 240, phase: 2 },
  { id: 's07', code: 'S07', title: 'Operations manager', chapter: 'Web', startVh: 2000, endVh: 2170, lengthVh: 170, phase: 2 },
  { id: 's08', code: 'S08', title: 'Hub manager', chapter: 'Web', startVh: 2170, endVh: 2340, lengthVh: 170, phase: 2 },
  { id: 's09', code: 'S09', title: 'Support workspace', chapter: 'Web', startVh: 2340, endVh: 2470, lengthVh: 130, phase: 2 },
  { id: 's10', code: 'S10', title: 'Web to mobile', chapter: 'Mobile', startVh: 2470, endVh: 2650, lengthVh: 180, phase: 3 },
  { id: 's11', code: 'S11', title: 'Customer app', chapter: 'Mobile', startVh: 2650, endVh: 3030, lengthVh: 380, phase: 3 },
  { id: 's12', code: 'S12', title: 'Rider app', chapter: 'Mobile', startVh: 3030, endVh: 3370, lengthVh: 340, phase: 3 },
  { id: 's13', code: 'S13', title: 'Hub staff app', chapter: 'Mobile', startVh: 3370, endVh: 3520, lengthVh: 150, phase: 3 },
  { id: 'sm', code: 'SM', title: 'Manager mobile app', chapter: 'Mobile', startVh: 3520, endVh: 3660, lengthVh: 140, phase: 3 },
  { id: 's14', code: 'S14', title: 'Logistics journey', chapter: 'Journey', startVh: 3660, endVh: 4040, lengthVh: 380, phase: 4 },
  { id: 's15', code: 'S15', title: 'Exceptions', chapter: 'Journey', startVh: 4040, endVh: 4220, lengthVh: 180, phase: 4 },
  { id: 's16', code: 'S16', title: 'Architecture', chapter: 'System', startVh: 4220, endVh: 4440, lengthVh: 220, phase: 4 },
  { id: 's17', code: 'S17', title: 'Ecosystem finale', chapter: 'Close', startVh: 4440, endVh: 4560, lengthVh: 120, phase: 4 },
];

export const CHAPTERS: { id: ChapterId; firstSceneId: string; phase: 1 | 2 | 3 | 4 }[] = [
  { id: 'Intro', firstSceneId: 's01', phase: 1 },
  { id: 'Plan', firstSceneId: 'sa', phase: 1 },
  { id: 'Web', firstSceneId: 's03', phase: 2 },
  { id: 'Mobile', firstSceneId: 's10', phase: 3 },
  { id: 'Journey', firstSceneId: 's14', phase: 4 },
  { id: 'System', firstSceneId: 's16', phase: 4 },
  { id: 'Close', firstSceneId: 's17', phase: 4 },
];
