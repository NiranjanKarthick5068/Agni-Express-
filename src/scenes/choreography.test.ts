import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateS01State,
  evaluateS02State,
  S01_BEATS,
} from './choreography.ts';
import {
  evaluatePhoneStage,
  evaluateS10Transform,
  evaluateS14Journey,
  evaluateS15Exceptions,
  evaluateS16Architecture,
  evaluateS17Finale,
  evaluateWebFrameTransform,
  S11_CUSTOMER_SCREENS,
  S12_RIDER_SCREENS,
  S13_HUB_SCREENS,
  S14_STATUS_STAGES,
  S15_EXCEPTION_CASES,
  S16_ARCH_EDGES,
  S16_ARCH_NODES,
  typedSlice,
} from './choreographyFull.ts';
import { CORE_STATUS_ORDER, DEMO_CUSTOMERS, DEMO_RIDERS, DEMO_SELLERS, DEMO_SHIPMENTS, DEMO_TICKETS, getDemoMetrics, HERO_SHIPMENT } from '../data/demo.ts';
import { ASSET_MANIFEST, getStandInAssetIds } from '../assets/manifest.ts';

test('Phase 1: S01 covers all 7 opening beats and reverses cleanly', () => {
  assert.equal(S01_BEATS.length, 7);
  const samplePs = [0.05, 0.30, 0.46, 0.60, 0.76, 0.89, 0.97];
  const ids = samplePs.map((p) => evaluateS01State(p).beat.id);
  assert.deepEqual(ids, ['approach', 'rotation', 'brand', 'travel', 'route', 'opening', 'handover']);

  for (const p of [0, 0.25, 0.5, 0.88, 1]) {
    assert.deepEqual(evaluateS01State(p), evaluateS01State(p));
  }
  const sOpen = evaluateS01State(0.89);
  assert.ok(sOpen.flapFrontOpen > sOpen.flapBackOpen);
});

test('Phase 1: S02 reveals 6 panels and expands Customers on exit', () => {
  const end = evaluateS02State(0.98);
  assert.equal(end.panels.length, 6);
  assert.equal(end.revealedCount, 6);
  assert.ok(end.customersExpandProgress > 0.8);
});

test('Phase 2: Web frames flatten by p=0.12 and typing reverses purely from p', () => {
  const start = evaluateWebFrameTransform(0, false);
  const flat = evaluateWebFrameTransform(0.15, false);
  const lite = evaluateWebFrameTransform(0, true);
  assert.equal(start.rotateYDeg, -18);
  assert.equal(flat.rotateYDeg, 0);
  assert.equal(lite.rotateYDeg, 0);
  assert.equal(typedSlice('AGX-DEMO-240117', 0), '');
  assert.equal(typedSlice('AGX-DEMO-240117', 1), 'AGX-DEMO-240117');
  assert.equal(typedSlice('AGX-DEMO-240117', 0.5).length, 8);
});

test('Phase 2: Demo dataset totals match exact specification counts', () => {
  const metrics = getDemoMetrics();
  assert.equal(HERO_SHIPMENT.id, 'AGX-DEMO-240117');
  assert.equal(DEMO_SHIPMENTS.length, 26);
  assert.equal(DEMO_CUSTOMERS.length, 8);
  assert.equal(DEMO_SELLERS.length, 5);
  assert.equal(DEMO_RIDERS.length, 6);
  assert.equal(DEMO_TICKETS.length, 6);
  assert.equal(metrics.totalShipments, DEMO_SHIPMENTS.length);
});

test('Phase 3: S10 reflows modules into phone & S11/S12/S13 have 15, 13, and 6 screens', () => {
  const s10Mid = evaluateS10Transform(0.68);
  const s10End = evaluateS10Transform(0.96);
  assert.ok(s10Mid.reflowProgress > 0.5);
  assert.equal(s10End.phoneDockProgress, 1);
  assert.equal(s10End.syncedStatus, 'OUT_FOR_DELIVERY');

  assert.equal(S11_CUSTOMER_SCREENS.length, 15);
  assert.equal(S12_RIDER_SCREENS.length, 13);
  assert.equal(S13_HUB_SCREENS.length, 6);

  // Verify reading rotation stays within ±15 deg during normal screens
  const midPhone = evaluatePhoneStage(0.45, S11_CUSTOMER_SCREENS, true);
  assert.ok(Math.abs(midPhone.rotYDeg) <= 15);
});

test('Phase 4: S14 tracks all 12 core statuses in lockstep and S15 covers 5 exceptions', () => {
  assert.equal(S14_STATUS_STAGES.length, 12);
  assert.deepEqual(
    S14_STATUS_STAGES.map((s) => s.status),
    [...CORE_STATUS_ORDER],
  );
  for (let i = 0; i < 12; i++) {
    const ev = evaluateS14Journey((i + 0.5) / 12);
    assert.equal(ev.stageIndex, i);
    assert.equal(ev.status, CORE_STATUS_ORDER[i]);
  }
  assert.equal(S15_EXCEPTION_CASES.length, 5);
  assert.equal(evaluateS15Exceptions(0.5).activeCase.reverseRoute, true);
});

test('Phase 4: S16 every architecture node has a role and at least one labelled connection; S17 orbits 20 deg', () => {
  assert.ok(S16_ARCH_NODES.length >= 9);
  for (const node of S16_ARCH_NODES) {
    assert.ok(node.role.length > 10, `Node ${node.id} missing role`);
    const edges = S16_ARCH_EDGES.filter((e) => e.from === node.id || e.to === node.id);
    assert.ok(edges.length >= 1, `Node ${node.id} has no labelled connection`);
  }
  const s16Replay = evaluateS16Architecture(0.97);
  assert.equal(s16Replay.replayActive, true);

  const fStart = evaluateS17Finale(0);
  const fEnd = evaluateS17Finale(1);
  assert.equal(Math.round(fEnd.orbitDeg - fStart.orbitDeg), 20);
  assert.equal(Object.keys(ASSET_MANIFEST).length, 13);
  assert.equal(getStandInAssetIds().length, 13);
});
