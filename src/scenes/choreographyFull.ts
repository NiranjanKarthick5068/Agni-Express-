import { CORE_STATUS_ORDER } from '../data/demo';
import { type ShipmentStatus } from '../design/tokens';
import {
  clamp01,
  easePower2InOut,
  easePower3Out,
  lerp,
  lerpVec3,
  rangeProgress,
  type Vec3Tuple,
} from './choreography';

/**
 * Pure deterministic character-slice helper for scroll-driven typing.
 * Reverses cleanly when scrolling backwards.
 */
export function typedSlice(fullText: string, progress: number): string {
  const p = clamp01(progress);
  const count = Math.round(fullText.length * p);
  return fullText.slice(0, count);
}

/**
 * S03–S09 Web Workspace CSS perspective frame choreography (Section 5).
 * Enters at rotateY -18 deg, rotateX 8 deg, scale 0.8 -> settles flat by p = 0.12.
 * Exits sliding back 120 px and dimming on p > 0.92. Zero tilt on Lite.
 */
export interface WebFrameTransformState {
  rotateYDeg: number;
  rotateXDeg: number;
  scale: number;
  translateZPx: number;
  opacity: number;
}

export function evaluateWebFrameTransform(rawP: number, isLite = false): WebFrameTransformState {
  const p = clamp01(rawP);
  if (isLite) {
    return { rotateYDeg: 0, rotateXDeg: 0, scale: 1, translateZPx: 0, opacity: 1 };
  }
  const enterT = easePower3Out(rangeProgress(p, 0, 0.12));
  const exitT = easePower2InOut(rangeProgress(p, 0.92, 1.0));
  return {
    rotateYDeg: lerp(-18, 0, enterT),
    rotateXDeg: lerp(8, 0, enterT),
    scale: lerp(0.84, 1.0, enterT) * lerp(1.0, 0.95, exitT),
    translateZPx: lerp(0, -120, exitT),
    opacity: lerp(0.88, 1.0, enterT) * lerp(1.0, 0.52, exitT),
  };
}

/**
 * S10 Web-to-Mobile Transformation (Section 12).
 * Real component layout & depth choreography (never a flat crossfade).
 */
export interface S10TransformState {
  p: number;
  beatIndex: number;
  beatLabel: string;
  headline: string;
  dashboardPushScale: number; // 1.0 -> 1.08 on 0.00..0.20
  moduleLiftProgress: number; // 0.20..0.40
  dataLinesProgress: number; // 0.40..0.55
  reflowProgress: number; // 0.55..0.78 (table->cards, drawer->sheet, sidebar->bottom-nav)
  phoneDockProgress: number; // 0.78..0.90
  syncPulseProgress: number; // 0.90..1.00
  syncedStatus: ShipmentStatus;
}

export const S10_BEATS = [
  { index: 0, label: 'Dashboard Full Width', start: 0.0, end: 0.2, headline: 'Built for desktop workflows.' },
  { index: 1, label: 'Module Depth Lift', start: 0.2, end: 0.4, headline: 'Same system.' },
  { index: 2, label: 'Shared Data Node', start: 0.4, end: 0.55, headline: 'One live shipment record.' },
  { index: 3, label: 'Responsive Reflow', start: 0.55, end: 0.78, headline: 'Reflows for touch.' },
  { index: 4, label: 'Phone Docking', start: 0.78, end: 0.9, headline: 'Native mobile patterns.' },
  { index: 5, label: 'Live Cross-Device Sync', start: 0.9, end: 1.0, headline: 'In your pocket.' },
] as const;

export function evaluateS10Transform(rawP: number): S10TransformState {
  const p = clamp01(rawP);
  let beatIndex = 0;
  for (let i = S10_BEATS.length - 1; i >= 0; i--) {
    if (p >= S10_BEATS[i].start) {
      beatIndex = i;
      break;
    }
  }
  const beat = S10_BEATS[beatIndex];
  const pushT = easePower2InOut(rangeProgress(p, 0.0, 0.2));
  const moduleLiftProgress = easePower3Out(rangeProgress(p, 0.2, 0.4));
  const dataLinesProgress = easePower2InOut(rangeProgress(p, 0.4, 0.55));
  const reflowProgress = easePower2InOut(rangeProgress(p, 0.55, 0.78));
  const phoneDockProgress = easePower3Out(rangeProgress(p, 0.78, 0.9));
  const syncPulseProgress = easePower2InOut(rangeProgress(p, 0.9, 1.0));

  return {
    p,
    beatIndex,
    beatLabel: beat.label,
    headline: beat.headline,
    dashboardPushScale: lerp(1, 1.06, pushT) * lerp(1, 0.96, moduleLiftProgress),
    moduleLiftProgress,
    dataLinesProgress,
    reflowProgress,
    phoneDockProgress,
    syncPulseProgress,
    syncedStatus: syncPulseProgress > 0.45 ? 'OUT_FOR_DELIVERY' : 'IN_TRANSIT',
  };
}

/**
 * Mobile app screen storyboards (Sections 9, 10, 11).
 * 15 Customer screens, 13 Rider screens, 6 Hub Staff screens.
 */
export interface MobileScreenDef {
  index: number;
  id: string;
  title: string;
  caption: string;
  start: number;
  end: number;
  navTab: string;
  tapLabel: string;
}

export const S11_CUSTOMER_SCREENS: readonly MobileScreenDef[] = [
  { index: 0, id: 'splash', title: 'Splash', caption: 'Parcel match cut opens directly into the Flutter Material 3 wordmark.', start: 0.0, end: 0.06, navTab: 'Home', tapLabel: 'Launch App' },
  { index: 1, id: 'onboarding', title: 'Onboarding', caption: 'Three swipeable intro cards highlight live scans, COD, and doorstep alerts.', start: 0.06, end: 0.12, navTab: 'Home', tapLabel: 'Next Slide' },
  { index: 2, id: 'login', title: 'Login', caption: 'Phone number and masked OTP auto-fill with 48 dp touch targets.', start: 0.12, end: 0.18, navTab: 'Home', tapLabel: 'Verify OTP' },
  { index: 3, id: 'home', title: 'Home', caption: 'Active parcel AGX-DEMO-240117, quick actions, and recent scans stagger in.', start: 0.18, end: 0.26, navTab: 'Home', tapLabel: 'Book Parcel' },
  { index: 4, id: 'book', title: 'Book a Parcel', caption: 'Guided 4-step booking flow starts cleanly inside Material 3 sheets.', start: 0.26, end: 0.32, navTab: 'Book', tapLabel: 'Continue' },
  { index: 5, id: 'pickup', title: 'Pickup Address', caption: 'Saved sender address selected with one tap from the address sheet.', start: 0.32, end: 0.38, navTab: 'Book', tapLabel: 'Use Saved' },
  { index: 6, id: 'delivery', title: 'Delivery Address', caption: 'Coimbatore receiver address fields type in cleanly with floating labels.', start: 0.38, end: 0.44, navTab: 'Book', tapLabel: 'Next Step' },
  { index: 7, id: 'details', title: 'Parcel Details', caption: 'Size chips (Medium), 1.8 kg weight stepper, and COD ₹1,249 switch activate.', start: 0.44, end: 0.5, navTab: 'Book', tapLabel: 'Review Quote' },
  { index: 8, id: 'confirm', title: 'Confirmation', caption: 'Summary sheet confirms estimated charge [TO CONFIRM] and issues tracking ID.', start: 0.5, end: 0.57, navTab: 'Book', tapLabel: 'Track Now' },
  { index: 9, id: 'tracking', title: 'Live Tracking', caption: 'Corridor SVG map traces Chennai Origin Hub to Coimbatore Destination Hub.', start: 0.57, end: 0.66, navTab: 'Shipments', tapLabel: 'View Steps' },
  { index: 10, id: 'timeline', title: 'Shipment Timeline', caption: 'Milestone timestamps fill step by step directly from the shared demo ledger.', start: 0.66, end: 0.74, navTab: 'Shipments', tapLabel: 'All Orders' },
  { index: 11, id: 'history', title: 'History', caption: 'Scrollable list of past and active shipments with unified status chips.', start: 0.74, end: 0.8, navTab: 'Shipments', tapLabel: 'Alerts' },
  { index: 12, id: 'notifications', title: 'Notifications', caption: 'Push alert cards slide in for origin scan, transit dispatch, and rider ETA.', start: 0.8, end: 0.87, navTab: 'Home', tapLabel: 'Get Help' },
  { index: 13, id: 'support', title: 'Support', caption: 'In-app issue ticket raises against AGX-DEMO-240117 with instant reference ID.', start: 0.87, end: 0.94, navTab: 'Support', tapLabel: 'Profile' },
  { index: 14, id: 'profile', title: 'Profile & Handover', caption: 'Saved addresses & preferences — phone turns 90° to hand over to the Rider App.', start: 0.94, end: 1.0, navTab: 'Profile', tapLabel: 'To Rider App' },
] as const;

export const S12_RIDER_SCREENS: readonly MobileScreenDef[] = [
  { index: 0, id: 'rider-login', title: 'Rider Login', caption: 'High-contrast dark outdoor login with Rider ID R-07 and quick PIN entry.', start: 0.0, end: 0.07, navTab: 'Today', tapLabel: 'Sign In' },
  { index: 1, id: 'rider-dashboard', title: 'Dashboard', caption: 'On-duty switch flips live; today’s pickup, delivery, and COD counters populate.', start: 0.07, end: 0.15, navTab: 'Today', tapLabel: 'Go On Duty' },
  { index: 2, id: 'assigned-pickups', title: 'Assigned Pickups', caption: 'Card for AGX-DEMO-240117 expands with Kaveri Crafts warehouse details.', start: 0.15, end: 0.23, navTab: 'Pickups', tapLabel: 'Expand Stop' },
  { index: 3, id: 'assigned-deliveries', title: 'Assigned Deliveries', caption: 'Ordered last-mile stop queue prioritized for Coimbatore Destination Hub.', start: 0.23, end: 0.3, navTab: 'Deliveries', tapLabel: 'Open Scanner' },
  { index: 4, id: 'barcode-scanner', title: 'Barcode Scanner', caption: 'Camera viewfinder sweeps laser beam across label and locks verified match.', start: 0.3, end: 0.39, navTab: 'Pickups', tapLabel: 'Match Found' },
  { index: 5, id: 'pickup-confirm', title: 'Pickup Confirmation', caption: 'Single-purpose full-width swipe confirms physical parcel custody.', start: 0.39, end: 0.46, navTab: 'Pickups', tapLabel: 'Swipe Confirm' },
  { index: 6, id: 'navigation', title: 'Route Navigation', caption: 'High-contrast SVG last-mile route draws ahead as rider marker advances.', start: 0.46, end: 0.55, navTab: 'Deliveries', tapLabel: 'Start Run' },
  { index: 7, id: 'out-for-delivery', title: 'Out for Delivery', caption: 'Active status banner notifies A. Kumar with one-tap masked call button.', start: 0.55, end: 0.62, navTab: 'Deliveries', tapLabel: 'Call Receiver' },
  { index: 8, id: 'pod', title: 'Proof of Delivery', caption: '4-digit OTP verified, live signature stroke drawn, and doorstep photo slot.', start: 0.62, end: 0.7, navTab: 'Deliveries', tapLabel: 'Capture POD' },
  { index: 9, id: 'failed-delivery', title: 'Failed Delivery', caption: 'Second parcel AGX-DEMO-240135 captures structured non-delivery reason.', start: 0.7, end: 0.78, navTab: 'Deliveries', tapLabel: 'Log Reason' },
  { index: 10, id: 'reattempt', title: 'Reattempt Slot', caption: 'Next delivery window selected and synced straight to Operations & Customer.', start: 0.78, end: 0.84, navTab: 'Deliveries', tapLabel: 'Save Slot' },
  { index: 11, id: 'cod-collection', title: 'COD Collection', caption: '₹1,249 cash collected and marked reconciled with instant digital receipt.', start: 0.84, end: 0.92, navTab: 'COD', tapLabel: 'Confirm ₹1,249' },
  { index: 12, id: 'daily-summary', title: 'Daily Summary', caption: 'Shift totals for delivered stops, exceptions, and COD tally up clearly.', start: 0.92, end: 1.0, navTab: 'Profile', tapLabel: 'End Shift' },
] as const;

export const S13_HUB_SCREENS: readonly MobileScreenDef[] = [
  { index: 0, id: 'hub-dashboard', title: 'Staff Dashboard', caption: 'Light, high-density rugged terminal view showing Chennai Origin Hub shift counts.', start: 0.0, end: 0.15, navTab: 'Receive', tapLabel: 'Start Shift' },
  { index: 1, id: 'hub-receiving', title: 'Parcel Receiving', caption: 'Expected inbound manifest ticks down live as cartons unload at Dock 2.', start: 0.15, end: 0.32, navTab: 'Receive', tapLabel: 'SCAN' },
  { index: 2, id: 'hub-scanning', title: 'Barcode Scanning', caption: 'Scanner beam & haptic cue flip AGX-DEMO-240117 from ORIGIN_HUB to SCANNED.', start: 0.32, end: 0.5, navTab: 'Receive', tapLabel: 'SCAN' },
  { index: 3, id: 'hub-sorting', title: 'Lane Sorting', caption: 'High-visibility lane banner CBE-04 with directional arrow guides conveyor sort.', start: 0.5, end: 0.68, navTab: 'Sort', tapLabel: 'Confirm Lane' },
  { index: 4, id: 'hub-dispatch', title: 'Bag Dispatch', caption: 'Line-haul bag manifest scanned, sealed, and assigned to Coimbatore van.', start: 0.68, end: 0.84, navTab: 'Dispatch', tapLabel: 'Seal Bag' },
  { index: 5, id: 'hub-exception', title: 'Exception Report', caption: 'Damaged flag logged on AGX-DEMO-240139 with photo slot, opening TKT-901.', start: 0.84, end: 1.0, navTab: 'Issues', tapLabel: 'Submit Flag' },
] as const;

export function getMobileScreenIndex(p: number, screens: readonly MobileScreenDef[]): number {
  const cp = clamp01(p);
  for (let i = screens.length - 1; i >= 0; i--) {
    if (cp >= screens[i].start) return i;
  }
  return 0;
}

export function evaluatePhoneStage(rawP: number, screens: readonly MobileScreenDef[], hasHandoverTurn = false) {
  const p = clamp01(rawP);
  const screenIndex = getMobileScreenIndex(p, screens);
  const screen = screens[screenIndex];
  const localP = rangeProgress(p, screen.start, screen.end);

  // Stay within y ±15 deg while reading; larger turn only on S11 exit handover (0.94..1.00)
  let rotYDeg = Math.sin(screenIndex * 1.15) * 10 + lerp(-4, 4, localP);
  if (hasHandoverTurn && p > 0.95) {
    const turnT = easePower2InOut(rangeProgress(p, 0.95, 1.0));
    rotYDeg = lerp(rotYDeg, 88, turnT);
  }
  const rotXDeg = lerp(4, -2, localP);
  const tapActive = localP >= 0.55 && localP <= 0.82;

  return {
    p,
    screenIndex,
    screen,
    localP,
    rotYDeg,
    rotXDeg,
    tapActive,
  };
}

/**
 * S14 Logistics Journey — 12 equal slices of 1/12 per status along X axis (0 -> 40 m)
 * Matches Section 5 table 1-for-1.
 */
export interface S14StageDef {
  index: number;
  status: ShipmentStatus;
  start: number;
  end: number;
  title: string;
  description: string;
  locationLabel: string;
  xPos: number;
}

export const S14_STATUS_STAGES: readonly S14StageDef[] = [
  { index: 0, status: 'BOOKED', start: 0 / 12, end: 1 / 12, title: 'Order Booked', description: 'Phone pings; shipping label AGX-DEMO-240117 prints onto the box.', locationLabel: 'Sender · Kaveri Crafts (Chennai)', xPos: 0 },
  { index: 1, status: 'PICKUP_ASSIGNED', start: 1 / 12, end: 2 / 12, title: 'Pickup Assigned', description: 'Rider marker links to sender warehouse; route queues for pickup.', locationLabel: 'Chennai Pickup Zone', xPos: 0.8 },
  { index: 2, status: 'PICKED_UP', start: 2 / 12, end: 3 / 12, title: 'Picked Up', description: 'Parcel loads into motorcycle cargo box and rides toward Chennai Origin Hub.', locationLabel: 'First-Mile Corridor', xPos: 4.2 },
  { index: 3, status: 'ORIGIN_HUB', start: 3 / 12, end: 4 / 12, title: 'Arrived Origin Hub', description: 'Chennai Origin Hub roof lifts away to reveal intake bays and conveyor.', locationLabel: 'Chennai Origin Hub', xPos: 8.0 },
  { index: 4, status: 'SCANNED', start: 4 / 12, end: 5 / 12, title: 'Inbound Scanned', description: 'Conveyor runs; gantry scanner beam sweeps barcode; status turns green.', locationLabel: 'Chennai Origin Hub · Intake', xPos: 8.4 },
  { index: 5, status: 'SORTED', start: 5 / 12, end: 6 / 12, title: 'Sorted to Lane', description: 'Diverter arm pushes carton cleanly onto the Coimbatore line-haul lane.', locationLabel: 'Chennai Origin Hub · Lane CBE-04', xPos: 9.2 },
  { index: 6, status: 'DISPATCHED', start: 6 / 12, end: 7 / 12, title: 'Dispatched', description: 'Parcel enters courier van at Dock 2; rear doors swing shut and seal.', locationLabel: 'Chennai Hub Dispatch Bay', xPos: 12.2 },
  { index: 7, status: 'IN_TRANSIT', start: 7 / 12, end: 8 / 12, title: 'In Transit', description: 'Courier van follows NH-544 highway spline; wheels rotate by distance.', locationLabel: 'Chennai → Coimbatore Highway', xPos: 20.5 },
  { index: 8, status: 'DESTINATION_HUB', start: 8 / 12, end: 9 / 12, title: 'Destination Hub', description: 'Van docks at Coimbatore Destination Hub; inbound scan confirms arrival.', locationLabel: 'Coimbatore Destination Hub', xPos: 32.0 },
  { index: 9, status: 'DELIVERY_ASSIGNED', start: 9 / 12, end: 10 / 12, title: 'Delivery Assigned', description: 'Demo Rider R-07 card attaches to AGX-DEMO-240117 for last-mile dispatch.', locationLabel: 'Coimbatore Hub · Bay 3', xPos: 33.4 },
  { index: 10, status: 'OUT_FOR_DELIVERY', start: 10 / 12, end: 11 / 12, title: 'Out for Delivery', description: 'Motorcycle follows last-mile spline toward 14 Race Course Rd, Coimbatore.', locationLabel: 'Coimbatore Last-Mile Route', xPos: 37.2 },
  { index: 11, status: 'DELIVERED', start: 11 / 12, end: 1.0, title: 'Delivered', description: 'Doorstep handover to A. Kumar, OTP proof tick, COD ₹1,249 settled, marker drops.', locationLabel: 'Receiver · A. Kumar (Coimbatore)', xPos: 40.0 },
] as const;

export interface S14EvaluatedState {
  p: number;
  stageIndex: number;
  status: ShipmentStatus;
  stage: S14StageDef;
  parcelX: number;
  parcelZ: number;
  cameraPos: Vec3Tuple;
  cameraTarget: Vec3Tuple;
  originRoofLift: number; // 0..1
  destRoofLift: number; // 0..1
  conveyorOffset: number; // scrolling distance
  scannerBeamActive: boolean;
  scannerMatched: boolean;
  diverterPush: number; // 0..1
  vanX: number;
  vanDoorClose: number; // 0 (open) -> 1 (closed)
  vanWheelAngle: number;
  motoPickupX: number;
  motoDeliveryX: number;
  motoWheelAngle: number;
  markerDropScale: number;
  routeProgress: number;
}

export function evaluateS14Journey(rawP: number): S14EvaluatedState {
  const p = clamp01(rawP);
  const stageIndex = Math.min(CORE_STATUS_ORDER.length - 1, Math.floor(p * 12));
  const stage = S14_STATUS_STAGES[stageIndex];

  // Continuous X trajectory across the 40 m diorama
  let parcelX = 0;
  let parcelZ = 0;
  if (p < 2 / 12) {
    parcelX = lerp(0, 0.5, rangeProgress(p, 0, 2 / 12));
  } else if (p < 3 / 12) {
    parcelX = lerp(0.5, 7.6, rangeProgress(p, 2 / 12, 3 / 12));
  } else if (p < 6 / 12) {
    parcelX = lerp(7.6, 10.6, rangeProgress(p, 3 / 12, 6 / 12));
    // Diverter pushes parcel to Coimbatore lane (+Z) during SORTED (5/12..6/12)
    parcelZ = lerp(0, 0.85, easePower2InOut(rangeProgress(p, 5 / 12, 5.7 / 12)));
  } else if (p < 7 / 12) {
    parcelX = lerp(10.6, 13.4, rangeProgress(p, 6 / 12, 7 / 12));
    parcelZ = lerp(0.85, 0, easePower2InOut(rangeProgress(p, 6 / 12, 6.6 / 12)));
  } else if (p < 8 / 12) {
    parcelX = lerp(13.4, 30.8, rangeProgress(p, 7 / 12, 8 / 12));
  } else if (p < 10 / 12) {
    parcelX = lerp(30.8, 33.8, rangeProgress(p, 8 / 12, 10 / 12));
  } else if (p < 11 / 12) {
    parcelX = lerp(33.8, 39.4, rangeProgress(p, 10 / 12, 11 / 12));
  } else {
    parcelX = lerp(39.4, 40.0, rangeProgress(p, 11 / 12, 1.0));
  }

  // Camera tracks parcel at (-4, 6, 8) offset, lowering to (hubX - 2, 3, 4) inside hubs
  const originHubFocus =
    easePower2InOut(rangeProgress(p, 3 / 12, 3.4 / 12)) *
    (1 - easePower2InOut(rangeProgress(p, 5.7 / 12, 6.2 / 12)));
  const destHubFocus =
    easePower2InOut(rangeProgress(p, 8 / 12, 8.4 / 12)) *
    (1 - easePower2InOut(rangeProgress(p, 9.6 / 12, 10.1 / 12)));
  const hubFocus = Math.max(originHubFocus, destHubFocus);

  const defaultCam: Vec3Tuple = { x: parcelX - 4, y: 6.0, z: 8.0 };
  const hubCam: Vec3Tuple = { x: parcelX - 2, y: 3.3, z: 4.5 };
  const cameraPos = lerpVec3(defaultCam, hubCam, hubFocus);
  const cameraTarget: Vec3Tuple = { x: parcelX + 0.4, y: lerp(0.5, 0.7, hubFocus), z: parcelZ * 0.4 };

  const originRoofLift = originHubFocus;
  const destRoofLift = destHubFocus;

  const conveyorOffset = rangeProgress(p, 3 / 12, 6 / 12) * 8;
  const scannerBeamActive = p >= 4 / 12 && p <= 5 / 12;
  const scannerMatched = p >= 4.55 / 12;
  const diverterPush =
    easePower2InOut(rangeProgress(p, 5 / 12, 5.55 / 12)) *
    (1 - easePower2InOut(rangeProgress(p, 5.75 / 12, 6 / 12)));

  // Van parks at origin dock (13.4), closes doors during DISPATCHED, drives 13.4 -> 30.8 during IN_TRANSIT
  const vanX = p < 7 / 12 ? 13.4 : p < 8 / 12 ? lerp(13.4, 30.8, rangeProgress(p, 7 / 12, 8 / 12)) : 30.8;
  const vanDoorClose = easePower2InOut(rangeProgress(p, 6.2 / 12, 6.9 / 12));
  const vanWheelAngle = (vanX - 13.4) / 0.34; // wheel angle = distance / radius

  // Pickup motorcycle rides 0.6 -> 6.8 during PICKED_UP
  const motoPickupX = p < 2 / 12 ? 0.6 : p < 3 / 12 ? lerp(0.6, 6.8, rangeProgress(p, 2 / 12, 3 / 12)) : 6.8;
  // Last-mile motorcycle rides 33.8 -> 39.4 during OUT_FOR_DELIVERY
  const motoDeliveryX = p < 10 / 12 ? 33.8 : p < 11 / 12 ? lerp(33.8, 39.4, rangeProgress(p, 10 / 12, 11 / 12)) : 39.4;
  const motoWheelAngle = ((motoPickupX - 0.6) + (motoDeliveryX - 33.8)) / 0.28;

  const markerDropScale = easePower3Out(rangeProgress(p, 11 / 12, 11.7 / 12));

  return {
    p,
    stageIndex,
    status: CORE_STATUS_ORDER[stageIndex],
    stage,
    parcelX,
    parcelZ,
    cameraPos,
    cameraTarget,
    originRoofLift,
    destRoofLift,
    conveyorOffset,
    scannerBeamActive,
    scannerMatched,
    diverterPush,
    vanX,
    vanDoorClose,
    vanWheelAngle,
    motoPickupX,
    motoDeliveryX,
    motoWheelAngle,
    markerDropScale,
    routeProgress: clamp01(parcelX / 40),
  };
}

/**
 * S15 Exceptions — Five equal beats (Section 5).
 * Each beat states trigger, who acts, next status, and what the customer is told.
 */
export interface S15ExceptionCase {
  index: number;
  id: string;
  title: string;
  shipmentId: string;
  fromStatus: ShipmentStatus;
  exceptionStatus: ShipmentStatus;
  nextStatus: ShipmentStatus;
  trigger: string;
  whoActs: string;
  customerTold: string;
  reverseRoute?: boolean;
  ticketId?: string;
}

export const S15_EXCEPTION_CASES: readonly S15ExceptionCase[] = [
  {
    index: 0,
    id: 'failed-pickup',
    title: 'Failed Pickup',
    shipmentId: 'AGX-DEMO-240134',
    fromStatus: 'PICKUP_ASSIGNED',
    exceptionStatus: 'PICKUP_FAILED',
    nextStatus: 'PICKUP_ASSIGNED',
    trigger: 'Sender warehouse closed at scheduled pickup window.',
    whoActs: 'Rider R-02 logs reason -> Operations reassigns next slot.',
    customerTold: 'Pickup rescheduled; updated pickup window [TO CONFIRM].',
    ticketId: 'TKT-904',
  },
  {
    index: 1,
    id: 'failed-delivery',
    title: 'Failed Delivery -> Reattempt',
    shipmentId: 'AGX-DEMO-240135',
    fromStatus: 'OUT_FOR_DELIVERY',
    exceptionStatus: 'DELIVERY_FAILED',
    nextStatus: 'REATTEMPT',
    trigger: 'Receiver unavailable at doorstep after masked call.',
    whoActs: 'Rider R-07 records reason -> Operations schedules REATTEMPT -> OUT_FOR_DELIVERY.',
    customerTold: 'We missed you today. Choose your preferred reattempt slot in the app.',
    ticketId: 'TKT-903',
  },
  {
    index: 2,
    id: 'return',
    title: 'Return to Origin (RTO)',
    shipmentId: 'AGX-DEMO-240137',
    fromStatus: 'DELIVERY_FAILED',
    exceptionStatus: 'RETURN_INITIATED',
    nextStatus: 'RETURNED',
    trigger: 'Final delivery attempt unsuccessful or seller approves return.',
    whoActs: 'Seller & Hub Manager trigger reverse line-haul back to origin hub.',
    customerTold: 'Shipment returning to sender (Demo Seller – Vaigai Brassware).',
    reverseRoute: true,
    ticketId: 'TKT-905',
  },
  {
    index: 3,
    id: 'damaged',
    title: 'Damaged Parcel',
    shipmentId: 'AGX-DEMO-240139',
    fromStatus: 'ORIGIN_HUB',
    exceptionStatus: 'DAMAGED',
    nextStatus: 'DAMAGED',
    trigger: 'Outer carton crushed during Chennai Origin Hub transfer.',
    whoActs: 'Hub Staff flags parcel with photo -> Support opens TKT-901 immediately.',
    customerTold: 'Package held for inspection. Support ticket TKT-901 is active.',
    ticketId: 'TKT-901',
  },
  {
    index: 4,
    id: 'lost',
    title: 'Lost / Missing Scan',
    shipmentId: 'AGX-DEMO-240140',
    fromStatus: 'IN_TRANSIT',
    exceptionStatus: 'LOST',
    nextStatus: 'LOST',
    trigger: 'No inbound scan recorded after Trichy Transit Hub unload.',
    whoActs: 'Operations flags missing scan -> Support escalates TKT-902 to Hub Lead.',
    customerTold: 'Last scan under investigation. Priority ticket TKT-902 escalated.',
    ticketId: 'TKT-902',
  },
] as const;

export function evaluateS15Exceptions(rawP: number) {
  const p = clamp01(rawP);
  const caseIndex = Math.min(S15_EXCEPTION_CASES.length - 1, Math.floor(p * S15_EXCEPTION_CASES.length));
  const localP = rangeProgress(p, caseIndex / 5, (caseIndex + 1) / 5);
  return {
    p,
    caseIndex,
    activeCase: S15_EXCEPTION_CASES[caseIndex],
    localP,
  };
}

/**
 * S16 Technical Architecture (Section 13).
 * Left-to-right layers: clients, API, services, data.
 */
export interface ArchNodeDef {
  id: string;
  label: string;
  layer: 'Clients' | 'API' | 'Services' | 'Data';
  role: string;
  x: number;
  y: number;
  appearAt: number;
}

export interface ArchEdgeDef {
  id: string;
  from: string;
  to: string;
  label: string;
  appearAt: number;
  replayStep?: number; // 1..6 for the hub scan replay pulse
}

export const S16_ARCH_NODES: readonly ArchNodeDef[] = [
  { id: 'web-clients', label: 'Web Workspaces', layer: 'Clients', role: 'Public site plus Customer, Seller, Admin, Operations, Hub, and Support portals.', x: 120, y: 120, appearAt: 0.1 },
  { id: 'mobile-apps', label: 'Flutter Mobile Apps', layer: 'Clients', role: 'Customer, Rider, and Hub Staff apps sharing tokens and live shipment status.', x: 120, y: 310, appearAt: 0.3 },
  { id: 'backend-api', label: 'Backend API', layer: 'API', role: 'Central platform gateway validating every web and mobile request.', x: 380, y: 215, appearAt: 0.0 },
  { id: 'auth', label: 'Authentication', layer: 'Services', role: 'Issues session tokens and enforces role-based access on every API call.', x: 640, y: 75, appearAt: 0.45 },
  { id: 'tracking', label: 'Tracking Engine', layer: 'Services', role: 'Turns each hub or rider scan into a validated status change and timeline entry.', x: 640, y: 170, appearAt: 0.65 },
  { id: 'notifications', label: 'Notifications', layer: 'Services', role: 'Dispatches push, SMS, or email alerts whenever a shipment changes state.', x: 640, y: 265, appearAt: 0.75 },
  { id: 'maps', label: 'Maps & Routing', layer: 'Services', role: 'Handles address geocoding, corridor routes, and live rider position.', x: 640, y: 360, appearAt: 0.83 },
  { id: 'database', label: 'Primary Database', layer: 'Data', role: 'Stores shipments, scan events, users, hubs, COD ledgers, and tickets.', x: 890, y: 155, appearAt: 0.55 },
  { id: 'reporting', label: 'Reporting Store', layer: 'Data', role: 'Aggregates delivery trends, status mix, and COD metrics for Admin and Sellers.', x: 890, y: 295, appearAt: 0.9 },
] as const;

export const S16_ARCH_EDGES: readonly ArchEdgeDef[] = [
  { id: 'e-web-api', from: 'web-clients', to: 'backend-api', label: 'HTTPS requests', appearAt: 0.12 },
  { id: 'e-mob-api', from: 'mobile-apps', to: 'backend-api', label: 'HTTPS & scan events', appearAt: 0.32, replayStep: 1 },
  { id: 'e-api-auth', from: 'backend-api', to: 'auth', label: 'Verify token & role', appearAt: 0.46, replayStep: 2 },
  { id: 'e-api-track', from: 'backend-api', to: 'tracking', label: 'Validate scan state', appearAt: 0.66, replayStep: 3 },
  { id: 'e-track-db', from: 'tracking', to: 'database', label: 'Persist event & ledger', appearAt: 0.68, replayStep: 4 },
  { id: 'e-api-db', from: 'backend-api', to: 'database', label: 'Read/write shipments & COD', appearAt: 0.57 },
  { id: 'e-track-notif', from: 'tracking', to: 'notifications', label: 'Trigger status alert', appearAt: 0.76, replayStep: 5 },
  { id: 'e-notif-mob', from: 'notifications', to: 'mobile-apps', label: 'Push alert to customer phone', appearAt: 0.79, replayStep: 6 },
  { id: 'e-api-maps', from: 'backend-api', to: 'maps', label: 'Geocode & route ETA', appearAt: 0.84 },
  { id: 'e-db-rep', from: 'database', to: 'reporting', label: 'Aggregate KPIs', appearAt: 0.91 },
] as const;

export const S16_REPLAY_CHAIN = [
  'Hub App Scan',
  'Backend API',
  'Authentication',
  'Tracking Engine',
  'Primary Database',
  'Notifications',
  'Customer Phone',
] as const;

export function evaluateS16Architecture(rawP: number) {
  const p = clamp01(rawP);
  const replayProgress = rangeProgress(p, 0.94, 1.0);
  const replayActive = p >= 0.94;
  const replayStepIndex = replayActive ? Math.min(S16_REPLAY_CHAIN.length - 1, Math.floor(replayProgress * S16_REPLAY_CHAIN.length)) : -1;
  const visibleNodesCount = S16_ARCH_NODES.filter((n) => p >= n.appearAt).length;
  return {
    p,
    visibleNodesCount,
    replayActive,
    replayProgress,
    replayStepIndex,
  };
}

/**
 * S17 Ecosystem Finale (Section 5).
 * Camera (0, 2.5, 7) -> (0, 0.5, 0) with slow 20° orbit scrubbed by p; laptop lid opens.
 */
export function evaluateS17Finale(rawP: number) {
  const p = clamp01(rawP);
  const orbitDeg = lerp(-10, 10, p);
  const orbitRad = (orbitDeg * Math.PI) / 180;
  const radius = 7.0;
  const cameraPos: Vec3Tuple = {
    x: Math.sin(orbitRad) * radius,
    y: lerp(2.6, 2.35, p),
    z: Math.cos(orbitRad) * radius,
  };
  const cameraTarget: Vec3Tuple = { x: 0, y: 0.5, z: 0 };
  const laptopLidOpen = easePower3Out(rangeProgress(p, 0.05, 0.45));
  const routePulse = easePower2InOut(rangeProgress(p, 0.15, 0.85));

  return {
    p,
    orbitDeg,
    cameraPos,
    cameraTarget,
    laptopLidOpen,
    routePulse,
  };
}
