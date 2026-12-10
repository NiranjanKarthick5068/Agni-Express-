export type AssetId =
  | 'parcel_hero'
  | 'parcel_set'
  | 'delivery_boxes'
  | 'motorcycle'
  | 'courier_van'
  | 'warehouse'
  | 'conveyor'
  | 'scanner'
  | 'smartphone'
  | 'laptop'
  | 'logistics_hub'
  | 'route_path'
  | 'location_marker';

export interface AssetManifestEntry {
  id: AssetId;
  label: string;
  glb: string | null;
  glbMobile: string | null;
  poster: string;
  nodes: string[];
  clips: string[];
  procedural: boolean;
  maxTriangles: { desktop: number; mobile: number };
  maxTexture: { desktop: number | null; mobile: number | null };
  description: string;
}

export const ASSET_MANIFEST: Record<AssetId, AssetManifestEntry> = {
  parcel_hero: {
    id: 'parcel_hero',
    label: 'Hero Courier Parcel',
    glb: null,
    glbMobile: null,
    poster: 'poster:s01-parcel',
    nodes: ['BoxBody', 'Flap_FL', 'Flap_FR', 'Flap_BL', 'Flap_BR', 'Label', 'Tape', 'ScanLine'],
    clips: ['parcel_turn', 'parcel_travel', 'parcel_open', 'parcel_to_phone'],
    procedural: true,
    maxTriangles: { desktop: 12000, mobile: 4000 },
    maxTexture: { desktop: 2048, mobile: 1024 },
    description: 'Bevelled corrugated carton 1.0 × 0.7 × 0.8 m with 4 articulated flaps, packing tape, shipping label AGX-DEMO-240117, and barcode.',
  },
  parcel_set: {
    id: 'parcel_set',
    label: 'Parcel Size Set',
    glb: null,
    glbMobile: null,
    poster: 'poster:parcel-set',
    nodes: ['Carton_Small', 'Carton_Medium', 'Carton_Large', 'Poly_Mailer'],
    clips: [],
    procedural: true,
    maxTriangles: { desktop: 6000, mobile: 2000 },
    maxTexture: { desktop: 1024, mobile: 512 },
    description: 'Small, medium, large corrugated cartons plus sealed poly mailer.',
  },
  delivery_boxes: {
    id: 'delivery_boxes',
    label: 'Instanced Box Stack',
    glb: null,
    glbMobile: null,
    poster: 'poster:boxes',
    nodes: ['Stack_Root'],
    clips: [],
    procedural: true,
    maxTriangles: { desktop: 3000, mobile: 1000 },
    maxTexture: { desktop: 512, mobile: 512 },
    description: 'Instanced stack of 5 parcel box variants for hub staging.',
  },
  motorcycle: {
    id: 'motorcycle',
    label: 'Delivery Motorcycle',
    glb: null,
    glbMobile: null,
    poster: 'poster:motorcycle',
    nodes: ['Chassis', 'Wheel_F', 'Wheel_R', 'Handlebar', 'CargoBox', 'Rider'],
    clips: ['drive'],
    procedural: true,
    maxTriangles: { desktop: 25000, mobile: 8000 },
    maxTexture: { desktop: 1024, mobile: 512 },
    description: 'Last-mile courier motorcycle with rotating wheels, cargo box, and rider silhouette.',
  },
  courier_van: {
    id: 'courier_van',
    label: 'Line-Haul Courier Van',
    glb: null,
    glbMobile: null,
    poster: 'poster:van',
    nodes: ['Body', 'Wheel_FL', 'Wheel_FR', 'Wheel_RL', 'Wheel_RR', 'Door_Rear_L', 'Door_Rear_R', 'BrandPanel'],
    clips: ['doors_close', 'drive'],
    procedural: true,
    maxTriangles: { desktop: 30000, mobile: 10000 },
    maxTexture: { desktop: 1024, mobile: 512 },
    description: 'Inter-city van with articulated rear doors, rolling wheels, and brand side panel.',
  },
  warehouse: {
    id: 'warehouse',
    label: 'Sorting Warehouse Hub',
    glb: null,
    glbMobile: null,
    poster: 'poster:warehouse',
    nodes: ['Shell', 'Roof', 'Racks', 'DockDoors'],
    clips: [],
    procedural: true,
    maxTriangles: { desktop: 30000, mobile: 8000 },
    maxTexture: { desktop: 1024, mobile: 512 },
    description: 'Hub shell with lift-off roof, internal sorting racks, and loading dock bays.',
  },
  conveyor: {
    id: 'conveyor',
    label: 'Sorting Conveyor',
    glb: null,
    glbMobile: null,
    poster: 'poster:conveyor',
    nodes: ['Belt', 'Rollers', 'Diverter'],
    clips: ['belt_run', 'divert'],
    procedural: true,
    maxTriangles: { desktop: 8000, mobile: 3000 },
    maxTexture: { desktop: 512, mobile: 512 },
    description: 'UV-scrolling sorting belt, instanced rollers, and actuated diverter arm.',
  },
  scanner: {
    id: 'scanner',
    label: 'Barcode Scanner',
    glb: null,
    glbMobile: null,
    poster: 'poster:scanner',
    nodes: ['Gantry', 'Handheld', 'Beam'],
    clips: ['scan_pass'],
    procedural: true,
    maxTriangles: { desktop: 6000, mobile: 2000 },
    maxTexture: { desktop: 512, mobile: 512 },
    description: 'Overhead gantry & handheld barcode scanner with emissive sweep plane.',
  },
  smartphone: {
    id: 'smartphone',
    label: 'Mobile Device Frame',
    glb: null,
    glbMobile: null,
    poster: 'poster:smartphone',
    nodes: ['Body', 'Glass', 'Screen'],
    clips: ['phone_reveal', 'parcel_to_phone'],
    procedural: true,
    maxTriangles: { desktop: 12000, mobile: 5000 },
    maxTexture: { desktop: 1024, mobile: 512 },
    description: 'Rounded aluminum smartphone shell with 9:19.5 blank Screen plane for live React UI.',
  },
  laptop: {
    id: 'laptop',
    label: 'Workspace Laptop',
    glb: null,
    glbMobile: null,
    poster: 'poster:laptop',
    nodes: ['Base', 'LidHinge', 'Screen'],
    clips: ['laptop_open'],
    procedural: true,
    maxTriangles: { desktop: 12000, mobile: 5000 },
    maxTexture: { desktop: 1024, mobile: 512 },
    description: 'Hinged laptop chassis with 16:10 blank Screen plane for live React UI.',
  },
  logistics_hub: {
    id: 'logistics_hub',
    label: 'Logistics Hub Landmark',
    glb: null,
    glbMobile: null,
    poster: 'poster:hub',
    nodes: ['Building', 'Yard', 'Signage'],
    clips: [],
    procedural: true,
    maxTriangles: { desktop: 15000, mobile: 5000 },
    maxTexture: { desktop: 1024, mobile: 512 },
    description: 'Exterior landmark hub with yard markings and Agni Express signage.',
  },
  route_path: {
    id: 'route_path',
    label: 'Corridor Route Path',
    glb: null,
    glbMobile: null,
    poster: 'poster:route',
    nodes: ['Route_Pickup', 'Route_Line', 'Route_LastMile'],
    clips: ['route_draw'],
    procedural: true,
    maxTriangles: { desktop: 2000, mobile: 1000 },
    maxTexture: { desktop: null, mobile: null },
    description: 'Scrubbed tube/spline routes with progressive drawRange reveal.',
  },
  location_marker: {
    id: 'location_marker',
    label: 'Location Pin & Ring',
    glb: null,
    glbMobile: null,
    poster: 'poster:marker',
    nodes: ['Pin', 'GroundRing'],
    clips: ['marker_drop'],
    procedural: true,
    maxTriangles: { desktop: 1000, mobile: 500 },
    maxTexture: { desktop: null, mobile: null },
    description: 'Origin and destination drop pins with concentric ground ring.',
  },
};

export function getStandInAssetIds(): AssetId[] {
  return (Object.values(ASSET_MANIFEST) as AssetManifestEntry[])
    .filter((entry) => entry.glb === null || entry.procedural)
    .map((entry) => entry.id);
}
