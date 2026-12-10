export interface Vec3Tuple {
  x: number;
  y: number;
  z: number;
}

export interface S01BeatDef {
  index: number;
  id: string;
  label: string;
  start: number;
  end: number;
  headline: string;
  subline: string;
}

export const S01_BEATS: readonly S01BeatDef[] = [
  {
    index: 0,
    id: 'approach',
    label: 'Approach',
    start: 0.0,
    end: 0.2,
    headline: 'Every delivery starts with a promise.',
    subline: 'Chennai Origin Hub to Coimbatore Destination Hub · AGX-DEMO-240117',
  },
  {
    index: 1,
    id: 'rotation',
    label: 'Scan Label',
    start: 0.2,
    end: 0.4,
    headline: 'Every parcel carries its full identity.',
    subline: 'Medium box · 1.8 kg · COD ₹1,249 · Verified barcode scan',
  },
  {
    index: 2,
    id: 'brand',
    label: 'Brand Reveal',
    start: 0.4,
    end: 0.52,
    headline: 'Agni Express',
    subline: 'Connected courier & logistics platform',
  },
  {
    index: 3,
    id: 'travel',
    label: 'In Motion',
    start: 0.52,
    end: 0.68,
    headline: 'Built for continuous momentum.',
    subline: 'From seller pickup to hub sortation and doorstep handover',
  },
  {
    index: 4,
    id: 'route',
    label: 'Corridor Route',
    start: 0.68,
    end: 0.85,
    headline: 'Chennai to Coimbatore, tracked end to end.',
    subline: 'Expected delivery date: [TO CONFIRM] · Demo Rider R-07',
  },
  {
    index: 5,
    id: 'opening',
    label: 'Unpack System',
    start: 0.85,
    end: 0.93,
    headline: 'Inside every shipment is a shared platform.',
    subline: 'Six coordinated workspaces driven by one live shipment record',
  },
  {
    index: 6,
    id: 'handover',
    label: 'Ecosystem Handover',
    start: 0.93,
    end: 1.0,
    headline: 'One parcel. One connected system.',
    subline: 'Customers · Sellers · Riders · Hubs · Operations · Support',
  },
] as const;

export interface S02BeatDef {
  index: number;
  id: string;
  label: string;
  start: number;
  end: number;
  roleId: 'customers' | 'sellers' | 'riders' | 'hubs' | 'operations' | 'support' | 'handover';
}

export const S02_BEATS: readonly S02BeatDef[] = [
  { index: 0, id: 'customers', label: 'Customers', start: 0.0, end: 0.14, roleId: 'customers' },
  { index: 1, id: 'sellers', label: 'Sellers', start: 0.14, end: 0.28, roleId: 'sellers' },
  { index: 2, id: 'riders', label: 'Riders', start: 0.28, end: 0.42, roleId: 'riders' },
  { index: 3, id: 'hubs', label: 'Hubs', start: 0.42, end: 0.56, roleId: 'hubs' },
  { index: 4, id: 'operations', label: 'Operations', start: 0.56, end: 0.7, roleId: 'operations' },
  { index: 5, id: 'support', label: 'Support', start: 0.7, end: 0.85, roleId: 'support' },
  { index: 6, id: 'handover', label: 'To Customer Web', start: 0.85, end: 1.0, roleId: 'handover' },
] as const;

export function clamp01(v: number): number {
  if (Number.isNaN(v)) return 0;
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

export function rangeProgress(p: number, start: number, end: number): number {
  if (end <= start) return p >= end ? 1 : 0;
  return clamp01((p - start) / (end - start));
}

export function easePower2InOut(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

export function easePower3Out(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function lerpVec3(a: Vec3Tuple, b: Vec3Tuple, t: number): Vec3Tuple {
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    z: lerp(a.z, b.z, t),
  };
}

export function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export interface S01EvaluatedState {
  p: number;
  beatIndex: number;
  beat: S01BeatDef;
  cameraPos: Vec3Tuple;
  cameraTarget: Vec3Tuple;
  cameraFov: number;
  parcelPos: Vec3Tuple;
  parcelRotDeg: Vec3Tuple;
  scanLineVisible: boolean;
  scanLineProgress: number; // 0..1 across barcode
  wordmarkReveal: number; // 0..1
  floorMapOpacity: number; // 0..1
  routeDrawProgress: number; // 0..1
  originMarkerScale: number; // 0..1
  destMarkerScale: number; // 0..1
  flapFrontOpen: number; // 0..1 (opens first)
  flapBackOpen: number; // 0..1 (lags slightly behind front)
  tapeOpacity: number; // 1 -> 0 as flaps open
  panelsRiseProgress: number; // 0..1
}

export function getS01BeatIndex(p: number): number {
  const cp = clamp01(p);
  for (let i = S01_BEATS.length - 1; i >= 0; i--) {
    if (cp >= S01_BEATS[i].start) return i;
  }
  return 0;
}

export function evaluateS01State(rawP: number, isLite = false): S01EvaluatedState {
  const p = clamp01(rawP);
  const beatIndex = getS01BeatIndex(p);
  const beat = S01_BEATS[beatIndex];

  // Camera choreography (pure function of p)
  // Start: (0, 0.4, 5) -> (0, 0, 0), fov 35
  // 0.00-0.20: dollies to (0, 0.25, 2.6)
  // 0.52-0.70: follows to (0.8, 1.6, 3.5) (or centered on Lite)
  // 0.92-1.00: overlaps smoothly toward S02 camera (0, 1.6, 4.5) -> (0, 0.6, 0)
  const approachT = easePower2InOut(rangeProgress(p, 0.0, 0.2));
  const travelCamT = easePower2InOut(rangeProgress(p, 0.52, 0.7));
  const handoverT = easePower2InOut(rangeProgress(p, 0.92, 1.0));

  let cameraPos: Vec3Tuple = lerpVec3({ x: 0, y: 0.4, z: 5.0 }, { x: 0, y: 0.25, z: 2.6 }, approachT);
  const travelCamGoal: Vec3Tuple = isLite ? { x: 0, y: 1.4, z: 3.8 } : { x: 0.8, y: 1.6, z: 3.5 };
  cameraPos = lerpVec3(cameraPos, travelCamGoal, travelCamT);
  cameraPos = lerpVec3(cameraPos, { x: 0, y: 1.62, z: 5.35 }, handoverT);

  let cameraTarget: Vec3Tuple = { x: 0, y: 0, z: 0 };
  const travelTargetGoal: Vec3Tuple = isLite ? { x: 0, y: 0.1, z: 0 } : { x: 0.45, y: 0.1, z: -0.7 };
  cameraTarget = lerpVec3(cameraTarget, travelTargetGoal, travelCamT);
  cameraTarget = lerpVec3(cameraTarget, { x: 0, y: 1.04, z: 0 }, handoverT);

  // Parcel position
  // Start: (0, 0, 0). 0.52-0.70: travels to (1.6, 0.2, -2) on Full; stays centered on Lite.
  // 0.85-1.00: recenters smoothly to (0, 0, 0) for S02 ring handover.
  const travelT = rangeProgress(p, 0.52, 0.7);
  const recenterT = easePower2InOut(rangeProgress(p, 0.85, 0.98));
  const travelGoal: Vec3Tuple = isLite ? { x: 0, y: 0.05, z: 0 } : { x: 1.6, y: 0.2, z: -2.0 };
  let parcelPos = lerpVec3({ x: 0, y: 0, z: 0 }, travelGoal, travelT);
  parcelPos = lerpVec3(parcelPos, { x: 0, y: 0, z: 0 }, recenterT);

  // Parcel rotation (degrees)
  // Start: (8, -25, 0)
  // 0.20-0.40: rotates to (0, 155, 0) showing shipping label & barcode
  // 0.40-0.52: rotates to (0, 360, 0) showing brand front face
  // 0.52-0.70: subtle bank while traveling
  const rotLabelT = easePower2InOut(rangeProgress(p, 0.2, 0.34));
  const rotFrontT = easePower2InOut(rangeProgress(p, 0.4, 0.52));
  const bankAmount = Math.sin(travelT * Math.PI) * (isLite ? 0 : -8);

  let rotX = lerp(8, 0, rotLabelT);
  let rotY = lerp(-25, 155, rotLabelT);
  rotY = lerp(rotY, 360, rotFrontT);
  const rotZ = bankAmount;

  // Scan line crosses barcode during 0.26..0.39
  const scanLineProgress = rangeProgress(p, 0.26, 0.39);
  const scanLineVisible = p >= 0.25 && p <= 0.40;

  // Wordmark reveal during 0.40..0.52
  const wordmarkReveal = easePower3Out(rangeProgress(p, 0.4, 0.5));

  // Floor map & flame route during 0.66..0.85
  const floorMapOpacity =
    easePower3Out(rangeProgress(p, 0.65, 0.72)) * (1 - easePower2InOut(rangeProgress(p, 0.93, 1.0)));
  const routeDrawProgress = rangeProgress(p, 0.68, 0.85);
  const originMarkerScale = easePower3Out(rangeProgress(p, 0.67, 0.72));
  const destMarkerScale = easePower3Out(rangeProgress(p, 0.81, 0.86));

  // Flaps open (front first!) during 0.85..0.95
  const flapFrontOpen = easePower2InOut(rangeProgress(p, 0.85, 0.92));
  const flapBackOpen = easePower2InOut(rangeProgress(p, 0.88, 0.95));
  const tapeOpacity = 1 - easePower2InOut(rangeProgress(p, 0.84, 0.88));

  // Device panels rise out in an arc during 0.89..1.00
  const panelsRiseProgress = easePower3Out(rangeProgress(p, 0.89, 1.0));

  return {
    p,
    beatIndex,
    beat,
    cameraPos,
    cameraTarget,
    cameraFov: 35,
    parcelPos,
    parcelRotDeg: { x: rotX, y: rotY, z: rotZ },
    scanLineVisible,
    scanLineProgress,
    wordmarkReveal,
    floorMapOpacity,
    routeDrawProgress,
    originMarkerScale,
    destMarkerScale,
    flapFrontOpen,
    flapBackOpen,
    tapeOpacity,
    panelsRiseProgress,
  };
}

export interface S02PanelTransform {
  index: number;
  position: Vec3Tuple;
  rotationYDeg: number;
  tiltXDeg: number;
  scale: number;
  opacity: number;
  revealT: number;
  isHighlighted: boolean;
}

export interface S02EvaluatedState {
  p: number;
  beatIndex: number;
  beat: S02BeatDef;
  cameraPos: Vec3Tuple;
  cameraTarget: Vec3Tuple;
  cameraFov: number;
  revealedCount: number; // 1..6
  panels: S02PanelTransform[];
  customersExpandProgress: number; // 0..1 on exit (0.85..1.00)
  headlineOpacity: number;
}

export function getS02BeatIndex(p: number): number {
  const cp = clamp01(p);
  for (let i = S02_BEATS.length - 1; i >= 0; i--) {
    if (cp >= S02_BEATS[i].start) return i;
  }
  return 0;
}

/**
 * Six spacious, non-overlapping gallery slots arranged in a graceful curved arch
 * above and flanking the open parcel (y=0.36 center) so the box stays clearly visible.
 */
const S02_GALLERY_SLOTS: readonly {
  x: number;
  y: number;
  z: number;
  rotY: number;
  tiltX: number;
}[] = [
  { x: -1.96, y: 1.04, z: 0.48, rotY: 22, tiltX: 4 }, // 0: Customers
  { x: -1.28, y: 1.66, z: -0.08, rotY: 14, tiltX: 7 }, // 1: Sellers
  { x: -0.45, y: 1.88, z: -0.34, rotY: 5, tiltX: 8 }, // 2: Riders
  { x: 0.45, y: 1.88, z: -0.34, rotY: -5, tiltX: 8 }, // 3: Hubs
  { x: 1.28, y: 1.66, z: -0.08, rotY: -14, tiltX: 7 }, // 4: Operations
  { x: 1.96, y: 1.04, z: 0.48, rotY: -22, tiltX: 4 }, // 5: Support
];

export function evaluateS02State(rawP: number): S02EvaluatedState {
  const p = clamp01(rawP);
  const beatIndex = getS02BeatIndex(p);
  const beat = S02_BEATS[beatIndex];
  const customersExpandProgress = easePower2InOut(rangeProgress(p, 0.85, 1.0));

  // Wide studio framing showing the open parcel below and all 6 cards arching above without clipping
  const cameraPos = lerpVec3({ x: 0, y: 1.62, z: 5.35 }, { x: 0, y: 1.15, z: 3.15 }, customersExpandProgress);
  const cameraTarget = lerpVec3({ x: 0, y: 1.04, z: 0 }, { x: 0, y: 1.05, z: 0.65 }, customersExpandProgress);

  const panelCount = 6;
  const revealedCount = Math.min(6, Math.max(1, Math.floor(rangeProgress(p, 0.0, 0.84) * 6) + 1));

  // Box interior origin where each card naturally emerges from inside the open flaps
  const boxMouth = { x: 0, y: 0.42, z: 0 };

  const panels: S02PanelTransform[] = [];
  for (let i = 0; i < panelCount; i++) {
    const slot = S02_GALLERY_SLOTS[i];
    // Sequential non-overlapping emergence windows as the user scrolls through S02
    const revealStart = i === 0 ? 0.0 : i * 0.132;
    const revealEnd = revealStart + 0.138;
    const linearT = rangeProgress(p, revealStart, revealEnd);
    // For card 0 at p=0, let it already peek gently out of the box mouth (t >= 0.22)
    const rawT = i === 0 ? Math.max(0.22, linearT) : linearT;
    const revealT = easePower3Out(rawT);

    // Quadratic Bezier arc: straight UP out of the open box mouth first, then glide to gallery slot
    const liftControl = {
      x: slot.x * 0.22,
      y: Math.max(1.38, slot.y + 0.34),
      z: slot.z * 0.2 + 0.18,
    };
    const inv = 1 - revealT;
    let x = inv * inv * boxMouth.x + 2 * inv * revealT * liftControl.x + revealT * revealT * slot.x;
    let y = inv * inv * boxMouth.y + 2 * inv * revealT * liftControl.y + revealT * revealT * slot.y;
    let z = inv * inv * boxMouth.z + 2 * inv * revealT * liftControl.z + revealT * revealT * slot.z;

    let rotY = lerp(0, slot.rotY, revealT);
    // Card pitches upward from flat inside the box (-55 deg) to upright viewing angle
    let tiltX = lerp(-55, slot.tiltX, revealT);

    const isCurrent = beatIndex === i && customersExpandProgress === 0;
    const focusBoost = isCurrent && revealT > 0.75 ? 1 : 0;
    let scale = lerp(0.14, 0.96 + focusBoost * 0.06, revealT);
    if (focusBoost > 0) {
      z += 0.14;
    }

    // Completely hidden inside the box before its turn, then crisp fade-in as it clears the flaps
    let opacity = rawT <= 0.005 ? 0 : clamp01(rawT * 3.2);

    // Exit: Customers panel (index 0) glides forward cleanly to hand off to the next chapter
    if (i === 0 && customersExpandProgress > 0) {
      x = lerp(x, 0, customersExpandProgress);
      y = lerp(y, 1.08, customersExpandProgress);
      z = lerp(z, 1.45, customersExpandProgress);
      rotY = lerp(rotY, 0, customersExpandProgress);
      tiltX = lerp(tiltX, 0, customersExpandProgress);
      scale = lerp(scale, 1.45, customersExpandProgress);
      opacity = 1;
    } else if (customersExpandProgress > 0) {
      opacity = lerp(opacity, 0.14, customersExpandProgress);
      z = lerp(z, z - 0.55, customersExpandProgress);
    }

    panels.push({
      index: i,
      position: { x, y, z },
      rotationYDeg: rotY,
      tiltXDeg: tiltX,
      scale,
      opacity,
      revealT,
      isHighlighted: beatIndex === i || (beatIndex === 6 && i === 0),
    });
  }

  return {
    p,
    beatIndex,
    beat,
    cameraPos,
    cameraTarget,
    cameraFov: 36,
    revealedCount,
    panels,
    customersExpandProgress,
    headlineOpacity: 1 - easePower2InOut(rangeProgress(p, 0.9, 1.0)),
  };
}
