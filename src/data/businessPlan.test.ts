import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  COURIER_PARTNER_OPPORTUNITIES,
  DEFAULT_MONTHLY_FINANCIALS,
  DEMO_CARRIER_QUOTE_OPTIONS,
  ECOM_EXPRESS_ADVISORY,
  FIVE_MEMBER_TEAM,
  FOUR_CHANNELS,
  TERRITORY_LOCATIONS,
  THIRD_PARTY_BOOKING_STEPS,
  TIRUCHENGODE_HQ,
  calculateMonthlyFinancials,
  calculateScenarioBudget,
  computeChargeableWeightKg,
  estimateDemoCarrierQuote,
  latLngToMapXY,
  lookupPinServiceability,
} from './businessPlan';

describe('Agni Express Business Model, Territory, Partners & Financials', () => {
  it('defines all four required business channels with honesty disclosures', () => {
    assert.equal(FOUR_CHANNELS.length, 4);
    assert.deepEqual(
      FOUR_CHANNELS.map((c) => c.id),
      ['subcontract', 'marketplace', 'own_local', 'third_party'],
    );
    const marketplace = FOUR_CHANNELS.find((c) => c.id === 'marketplace')!;
    assert.match(marketplace.truthNote, /does NOT claim an existing partnership/i);
    const thirdParty = FOUR_CHANNELS.find((c) => c.id === 'third_party')!;
    assert.match(thirdParty.truthNote, /third-party courier company/i);
  });

  it('centers territory on Tiruchengode with all 13 towns, valid map projection, and accurate PIN lookup', () => {
    assert.match(TIRUCHENGODE_HQ.label, /Tiruchengode, Namakkal District, Tamil Nadu/);
    assert.equal(TERRITORY_LOCATIONS.length, 13);

    // Compass sanity: Sankari is north of Tiruchengode (smaller SVG y), Kumarapalayam is west (smaller SVG x)
    const hub = latLngToMapXY(TIRUCHENGODE_HQ.lat, TIRUCHENGODE_HQ.lng);
    const sankari = TERRITORY_LOCATIONS.find((l) => l.id === 'sankari')!;
    const kumarapalayam = TERRITORY_LOCATIONS.find((l) => l.id === 'kumarapalayam')!;
    assert.ok(latLngToMapXY(sankari.lat, sankari.lng).y < hub.y);
    assert.ok(latLngToMapXY(kumarapalayam.lat, kumarapalayam.lng).x < hub.x);

    // PIN lookups
    const z1 = lookupPinServiceability('637211');
    assert.equal(z1.serviceMode, 'proposed_local');
    assert.match(z1.zoneName, /Zone 1/);

    const z2 = lookupPinServiceability('637205');
    assert.equal(z2.serviceMode, 'proposed_local');
    assert.match(z2.zoneName, /Zone 2/);

    const z3 = lookupPinServiceability('637301');
    assert.equal(z3.serviceMode, 'future_zone');
    assert.equal(z3.recommendedChannel, 'third_party');

    const outOfZone = lookupPinServiceability('600001');
    assert.equal(outOfZone.serviceMode, 'third_party_only');
    assert.equal(outOfZone.recommendedChannel, 'third_party');

    const badPin = lookupPinServiceability('123');
    assert.equal(badPin.valid, false);
  });

  it('keeps Delhivery OCS vs MDN separate, flags Shadowfax zero-fee, Amazon Shipping distinction, and Ecom Express/Delhivery acquisition', () => {
    const ocs = COURIER_PARTNER_OPPORTUNITIES.find((p) => p.id === 'delhivery-ocs');
    const mdn = COURIER_PARTNER_OPPORTUNITIES.find((p) => p.id === 'delhivery-mdn');
    assert.ok(ocs && mdn);
    assert.equal(ocs.workType, 'Booking Counter');
    assert.equal(mdn.workType, 'Last-Mile Delivery');

    const shadowfax = COURIER_PARTNER_OPPORTUNITIES.find((p) => p.id === 'shadowfax-channel');
    assert.ok(shadowfax);
    assert.match(shadowfax.caution ?? '', /ZERO fee/i);

    const amazon = COURIER_PARTNER_OPPORTUNITIES.find((p) => p.id === 'amazon-shipping');
    assert.ok(amazon);
    assert.match(amazon.caution ?? '', /NOT confuse Amazon Shipping/i);

    assert.match(ECOM_EXPRESS_ADVISORY.body, /Delhivery/i);
    assert.match(ECOM_EXPRESS_ADVISORY.body, /Ecom Express/i);
  });

  it('models 5-member operations team and 3 editable ₹1L–₹2L launch scenarios accurately', () => {
    assert.equal(FIVE_MEMBER_TEAM.length, 5);
    assert.equal(THIRD_PARTY_BOOKING_STEPS.length, 12);

    const s1 = calculateScenarioBudget('min_1l', true);
    const s2 = calculateScenarioBudget('rec_1_5l', false);
    const s2Reuse = calculateScenarioBudget('rec_1_5l', true);
    const s3 = calculateScenarioBudget('strong_2l', false);

    assert.equal(s1.totalInr, 100000);
    assert.equal(s2.totalInr, 150000);
    assert.ok(s2Reuse.totalInr < s2.totalInr);
    assert.ok(s2Reuse.equipmentSavingsInr > 0);
    assert.equal(s3.totalInr, 200000);
  });

  it('calculates 4-channel monthly P&L, break-even volume, and third-party volumetric quotes safely', () => {
    const base = calculateMonthlyFinancials(DEFAULT_MONTHLY_FINANCIALS);
    assert.equal(base.totalShipments, 1770);
    assert.ok(base.totalGrossRevenue > base.totalExpenses);
    assert.ok(base.breakEvenShipmentsMonthly !== null && base.breakEvenShipmentsMonthly > 0);

    // Edge case: zero margin yields null break-even instead of Infinity/NaN
    const zeroMargin = calculateMonthlyFinancials({
      ...DEFAULT_MONTHLY_FINANCIALS,
      subcontractPayoutPerParcel: 0,
      marketplacePayoutPerParcel: 0,
      ownLocalChargePerParcel: 0,
      thirdPartyMarginPerBooking: 0,
    });
    assert.equal(zeroMargin.breakEvenShipmentsMonthly, null);
    assert.equal(zeroMargin.breakEvenShipmentsDaily, null);

    // Volumetric weight check: 30x20x20 / 5000 = 2.4 kg > 1.0 kg dead weight
    const wt = computeChargeableWeightKg(1.0, 30, 20, 20);
    assert.equal(wt.volumetricWeightKg, 2.4);
    assert.equal(wt.chargeableWeightKg, 2.4);

    const quote = estimateDemoCarrierQuote(DEMO_CARRIER_QUOTE_OPTIONS[0], wt.chargeableWeightKg);
    assert.ok(quote > DEMO_CARRIER_QUOTE_OPTIONS[0].baseRatePer500g);
  });
});
