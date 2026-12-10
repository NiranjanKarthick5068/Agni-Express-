/**
 * Agni Express — Business Model, Tiruchengode Territory Plan,
 * Courier Partnership Research, Five-Member Operations,
 * ₹1–2 Lakh Launch Financials, and Third-Party Booking Counter Model.
 *
 * Truthfulness rules enforced across all records:
 * - No unverified claims of confirmed courier/marketplace partnerships.
 * - Investment/payout terms not officially published display:
 *   "Contact company for official quotation".
 * - Tiruchengode zones are explicitly marked as proposed / future / pending launch verification.
 * - Third-party carrier coverage is never represented as Agni Express-owned delivery coverage.
 * - Financial models are editable illustrative planning tools, never guaranteed revenue or profits.
 */

export type ChannelId = 'subcontract' | 'marketplace' | 'own_local' | 'third_party';

export interface BusinessChannel {
  id: ChannelId;
  number: 1 | 2 | 3 | 4;
  shortName: string;
  title: string;
  tagline: string;
  color: string;
  badgeText: string;
  summary: string;
  targetCounterparties: string[];
  workflowItems: string[];
  truthNote: string;
  ownershipLabel: string;
}

export const FOUR_CHANNELS: BusinessChannel[] = [
  {
    id: 'subcontract',
    number: 1,
    shortName: 'Subcontract',
    title: 'Courier Company Subcontract / Last-Mile Delivery',
    tagline: 'Authorized local last-mile, pickup & hub execution for established carriers',
    color: '#FF5A1F',
    badgeText: 'Channel 1 · Carrier Subcontract',
    summary:
      'Approach established courier and logistics companies for authorized local franchise, pickup, and last-mile delivery operations around Tiruchengode.',
    targetCounterparties: [
      'DTDC (Flex / Smile / Smile+)',
      'Delhivery (Delivery Centre / MDN)',
      'Shadowfax (Delivery Franchise)',
      'Ekart (Delivery / Operations)',
      'Regional & express parcel carriers',
    ],
    workflowItems: [
      'Incoming shipment receiving',
      'Parcel scanning and sorting',
      'Local pickup',
      'Last-mile delivery',
      'Rider allocation',
      'Proof of delivery (POD)',
      'Failed delivery and reattempts',
      'Return handling (RTO / RVP)',
      'Daily delivery reports',
      'Partner reconciliation',
    ],
    truthNote:
      'All partner engagements require formal company approval and written agreements. No subcontract agreement is claimed as active prior to signing.',
    ownershipLabel: 'Authorized partner execution (pending written agreement)',
  },
  {
    id: 'marketplace',
    number: 2,
    shortName: 'E-commerce',
    title: 'E-commerce & Marketplace Logistics',
    tagline: 'Authorized parcel collection, delivery & returns for online marketplaces and sellers',
    color: '#FFB020',
    badgeText: 'Channel 2 · Marketplace & D2C',
    summary:
      'Explore authorized delivery, seller pickup, and logistics support opportunities connected with major e-commerce marketplaces, D2C brands, and local online sellers.',
    targetCounterparties: [
      'Amazon (authorized logistics programs — separate from Amazon Shipping)',
      'Flipkart / Ekart (authorized partner programs)',
      'Meesho (seller & marketplace-supported logistics)',
      'Local online sellers & D2C brands',
    ],
    workflowItems: [
      'Seller parcel collection & manifest verification',
      'Shipment processing & barcode intake',
      'Authorized last-mile delivery execution',
      'Customer return (RVP) & exchange pickups',
      'Reverse logistics & seller settlement support',
    ],
    truthNote:
      'Agni Express does NOT claim an existing partnership with Amazon, Flipkart/Ekart, or Meesho. Participation depends strictly on approved partner agreements.',
    ownershipLabel: 'Exploratory / approval-dependent marketplace operations',
  },
  {
    id: 'own_local',
    number: 3,
    shortName: 'Own Local',
    title: 'Agni Express Own Local Courier Service',
    tagline: 'Direct local pickup and delivery across Tiruchengode and proposed nearby zones',
    color: '#2FBF71',
    badgeText: 'Channel 3 · Direct Local Service',
    summary:
      'Direct local parcel pickup and delivery operated by Agni Express for individuals, shops, offices, local traders, textile/engineering units, and online sellers.',
    targetCounterparties: [
      'Individuals & households',
      'Retail shops & medical / hardware stores',
      'Offices & institutions',
      'Local traders & textile / industrial units',
      'Local online & WhatsApp sellers',
    ],
    workflowItems: [
      'Local doorstep pickup',
      'Local town & cluster delivery',
      'Scheduled route deliveries',
      'Same-day delivery where feasible',
      'Bulk parcel collection',
      'Business-to-business parcel movement',
      'Return pickup for local sellers',
    ],
    truthNote:
      'Direct delivery coverage applies only to verified active Agni Express local routes around Tiruchengode once operations formally launch.',
    ownershipLabel: 'Agni Express-operated local fleet',
  },
  {
    id: 'third_party',
    number: 4,
    shortName: '3rd-Party Desk',
    title: 'Third-Party Courier Booking & Parcel Sending',
    tagline: 'Walk-in dispatch counter connecting customers to nationwide & external carriers',
    color: '#3B82F6',
    badgeText: 'Channel 4 · Third-Party Booking',
    summary:
      'Even when Agni Express does not run its own delivery route to a destination, customers can walk into our Tiruchengode office and ship parcels via suitable third-party courier companies.',
    targetCounterparties: [
      'Walk-in individuals sending outstation parcels',
      'Students & families sending documents/boxes',
      'Local shops & exporters needing pan-India shipping',
      'Small businesses comparing carrier speeds & rates',
    ],
    workflowItems: [
      'Customer enquiry & sender/receiver intake',
      'Weight, volumetric dimensions & PIN-code check',
      'Available third-party carrier comparison & rate quote',
      'Confirmation, payment & parcel preparation',
      'Handover to selected third-party courier provider',
      'External AWB entry, tracking assistance & support',
    ],
    truthNote:
      'Onward intercity/national transportation is handled entirely by the selected third-party courier company. External carrier coverage is NOT Agni Express-owned delivery coverage.',
    ownershipLabel: 'Counter intake by Agni Express · Onward transit by third-party carrier',
  },
];

// ============================================================================
// TIRUCHENGODE TERRITORY PLAN (VERIFIED COORDINATES & PIN CODES)
// ============================================================================

export type ZoneId = 'zone1' | 'zone2' | 'zone3';

export type TerritoryStatus =
  | 'Pending launch verification'
  | 'Proposed service zone'
  | 'Future expansion zone';

export interface TerritoryLocation {
  id: string;
  name: string;
  pinCodes: string[];
  zoneId: ZoneId;
  lat: number;
  lng: number;
  distanceKmFromHub: number;
  routeCluster: string;
  cadence: string;
  status: TerritoryStatus;
  notes: string;
  isHub?: boolean;
}

export interface TerritoryZoneMeta {
  id: ZoneId;
  code: string;
  name: string;
  statusLabel: TerritoryStatus;
  color: string;
  riderAssignment: string;
  cadence: string;
  description: string;
}

export const TIRUCHENGODE_HQ = {
  label: 'Agni Express – Tiruchengode, Namakkal District, Tamil Nadu',
  shortLabel: 'Tiruchengode HQ (Proposed Hub)',
  district: 'Namakkal District',
  state: 'Tamil Nadu',
  primaryPin: '637211',
  lat: 11.379,
  lng: 77.8949,
  launchStatus: 'Proposed initial hub — pending local facility lease & launch verification',
} as const;

export const TERRITORY_ZONES: TerritoryZoneMeta[] = [
  {
    id: 'zone1',
    code: 'Zone 1',
    name: 'Core Delivery',
    statusLabel: 'Proposed service zone',
    color: '#FF5A1F',
    riderAssignment: 'Delivery Rider 1 (Core Tiruchengode)',
    cadence: 'Daily morning & afternoon loops (proposed)',
    description:
      'High-density town commercial streets, residential wards, and immediate perimeter villages around the proposed Tiruchengode hub.',
  },
  {
    id: 'zone2',
    code: 'Zone 2',
    name: 'Nearby Scheduled Delivery',
    statusLabel: 'Proposed service zone',
    color: '#FFB020',
    riderAssignment: 'Delivery Rider 2 (Scheduled Village & Extended)',
    cadence: 'Scheduled fixed-window village runs (evaluate demand)',
    description:
      'Surrounding semi-urban clusters and village corridors evaluated for scheduled daily or alternate-day delivery cycles.',
  },
  {
    id: 'zone3',
    code: 'Zone 3',
    name: 'Extended Delivery',
    statusLabel: 'Future expansion zone',
    color: '#3B82F6',
    riderAssignment: 'Phase 2 Expansion / Partner Handover',
    cadence: 'Evaluate viability before active launch',
    description:
      'Adjacent textile, industrial, and highway towns outside core Tiruchengode evaluated for future expansion or third-party booking.',
  },
];

export const TERRITORY_LOCATIONS: TerritoryLocation[] = [
  // Zone 1 — Core Delivery (Proposed)
  {
    id: 'tiruchengode-town',
    name: 'Tiruchengode Town',
    pinCodes: ['637211', '637209'],
    zoneId: 'zone1',
    lat: 11.379,
    lng: 77.8949,
    distanceKmFromHub: 0,
    routeCluster: 'Cluster A · Central Town & Bus Stand',
    cadence: 'Proposed 2x daily loop + walk-in counter',
    status: 'Pending launch verification',
    notes: 'Proposed Agni Express headquarters, retail booking counter, and central sorting desk.',
    isHub: true,
  },
  {
    id: 'seetharampalayam',
    name: 'Seetharampalayam',
    pinCodes: ['637209'],
    zoneId: 'zone1',
    lat: 11.3932,
    lng: 77.8867,
    distanceKmFromHub: 2.2,
    routeCluster: 'Cluster A · North Town Perimeter',
    cadence: 'Proposed daily core loop',
    status: 'Proposed service zone',
    notes: 'Immediate northern residential and commercial belt of Tiruchengode.',
  },
  {
    id: 'thokkavadi',
    name: 'Thokkavadi',
    pinCodes: ['637215'],
    zoneId: 'zone1',
    lat: 11.3697,
    lng: 77.841,
    distanceKmFromHub: 6.1,
    routeCluster: 'Cluster B · West Corridor (Erode Rd)',
    cadence: 'Proposed daily core loop',
    status: 'Proposed service zone',
    notes: 'Western highway corridor with colleges, shops, and residential pockets.',
  },
  {
    id: 'devanankuruchi',
    name: 'Devanankuruchi',
    pinCodes: ['637209'],
    zoneId: 'zone1',
    lat: 11.3898,
    lng: 77.8548,
    distanceKmFromHub: 4.8,
    routeCluster: 'Cluster B · West Corridor (Erode Rd)',
    cadence: 'Proposed daily core loop',
    status: 'Proposed service zone',
    notes: 'Paired with Thokkavadi on the western morning delivery run.',
  },
  {
    id: 'karuveppampatti',
    name: 'Karuveppampatti',
    pinCodes: ['637304'],
    zoneId: 'zone1',
    lat: 11.402,
    lng: 77.912,
    distanceKmFromHub: 3.5,
    routeCluster: 'Cluster A · Northeast Perimeter',
    cadence: 'Proposed daily core loop',
    status: 'Proposed service zone',
    notes: 'Northeast Tiruchengode taluk residential & small business cluster.',
  },
  {
    id: 'emapalli',
    name: 'Emapalli',
    pinCodes: ['637214'],
    zoneId: 'zone1',
    lat: 11.3139,
    lng: 77.8248,
    distanceKmFromHub: 9.4,
    routeCluster: 'Cluster C · Southwest Route',
    cadence: 'Proposed daily afternoon loop',
    status: 'Proposed service zone',
    notes: 'Southwest village cluster bordering the Namakkal-Erode link road.',
  },

  // Zone 2 — Nearby Scheduled Delivery (Evaluate / Proposed)
  {
    id: 'elayampalayam',
    name: 'Elayampalayam',
    pinCodes: ['637205'],
    zoneId: 'zone2',
    lat: 11.395,
    lng: 77.817,
    distanceKmFromHub: 8.9,
    routeCluster: 'Cluster D · West Scheduled Village Run',
    cadence: 'Scheduled midday village batch (evaluate)',
    status: 'Proposed service zone',
    notes: 'Major educational & residential cluster; evaluate scheduled daily student/faculty parcel drops.',
  },
  {
    id: 'elachipalayam',
    name: 'Elachipalayam',
    pinCodes: ['637202'],
    zoneId: 'zone2',
    lat: 11.3172,
    lng: 77.808,
    distanceKmFromHub: 11.8,
    routeCluster: 'Cluster C · South Scheduled Village Run',
    cadence: 'Scheduled village batch (evaluate)',
    status: 'Proposed service zone',
    notes: 'Paired with Emapalli for consolidated scheduled southern village deliveries.',
  },
  {
    id: 'mallasamudram',
    name: 'Mallasamudram',
    pinCodes: ['637503'],
    zoneId: 'zone2',
    lat: 11.433,
    lng: 77.973,
    distanceKmFromHub: 10.6,
    routeCluster: 'Cluster E · East Scheduled Run',
    cadence: 'Scheduled village batch (evaluate)',
    status: 'Proposed service zone',
    notes: 'Eastern town panchayat along the Rasipuram road; evaluate merchant & COD volume.',
  },
  {
    id: 'morur',
    name: 'Morur',
    pinCodes: ['637304'],
    zoneId: 'zone2',
    lat: 11.4195,
    lng: 77.8632,
    distanceKmFromHub: 6.2,
    routeCluster: 'Cluster F · North Scheduled Run (Sankari Rd)',
    cadence: 'Scheduled midday batch (evaluate)',
    status: 'Proposed service zone',
    notes: 'Northbound corridor linking Tiruchengode toward Sankari.',
  },

  // Zone 3 — Extended Delivery (Future Expansion / Evaluate)
  {
    id: 'kumarapalayam',
    name: 'Kumarapalayam',
    pinCodes: ['638183'],
    zoneId: 'zone3',
    lat: 11.4466,
    lng: 77.6943,
    distanceKmFromHub: 23.1,
    routeCluster: 'Cluster X · Future West Industrial Belt',
    cadence: 'Future expansion — evaluate demand or 3rd-party courier',
    status: 'Future expansion zone',
    notes: 'Textile/powerloom town; currently evaluated for future expansion rather than Day-1 own fleet.',
  },
  {
    id: 'pallipalayam',
    name: 'Pallipalayam',
    pinCodes: ['638006'],
    zoneId: 'zone3',
    lat: 11.353,
    lng: 77.751,
    distanceKmFromHub: 16.4,
    routeCluster: 'Cluster X · Future Erode-Border Belt',
    cadence: 'Future expansion — evaluate demand or 3rd-party courier',
    status: 'Future expansion zone',
    notes: 'Paper & textile hub bordering Erode; evaluate only after core Tiruchengode stabilizes.',
  },
  {
    id: 'sankari',
    name: 'Sankari',
    pinCodes: ['637301'],
    zoneId: 'zone3',
    lat: 11.4745,
    lng: 77.8691,
    distanceKmFromHub: 11.4,
    routeCluster: 'Cluster F · Future North Highway Extension',
    cadence: 'Future expansion — evaluate demand or 3rd-party courier',
    status: 'Future expansion zone',
    notes: 'NH-544 transport & lorry hub north of Morur; strong candidate for Phase 2 extension.',
  },
];

/**
 * Deterministic equirectangular projection mapping real Tiruchengode-region lat/lng
 * coordinates onto a 720×420 SVG viewport while preserving true compass orientation.
 */
export function latLngToMapXY(lat: number, lng: number): { x: number; y: number } {
  const minLng = 77.66;
  const maxLng = 78.01;
  const minLat = 11.29;
  const maxLat = 11.50;
  const padX = 52;
  const padY = 44;
  const width = 720 - padX * 2;
  const height = 420 - padY * 2;

  const nx = (lng - minLng) / (maxLng - minLng);
  const ny = (maxLat - lat) / (maxLat - minLat);

  return {
    x: Math.round((padX + Math.max(0, Math.min(1, nx)) * width) * 10) / 10,
    y: Math.round((padY + Math.max(0, Math.min(1, ny)) * height) * 10) / 10,
  };
}

export interface PinLookupResult {
  pin: string;
  valid: boolean;
  serviceMode: 'proposed_local' | 'future_zone' | 'third_party_only' | 'invalid';
  zoneName: string;
  statusLabel: string;
  matchedLocations: TerritoryLocation[];
  recommendedChannel: ChannelId | null;
  message: string;
}

export function lookupPinServiceability(rawPin: string): PinLookupResult {
  const pin = rawPin.replace(/\D/g, '').slice(0, 6);
  if (pin.length !== 6) {
    return {
      pin,
      valid: false,
      serviceMode: 'invalid',
      zoneName: 'Invalid PIN',
      statusLabel: 'Enter a 6-digit Indian PIN code',
      matchedLocations: [],
      recommendedChannel: null,
      message: 'Enter a valid 6-digit Indian PIN code (e.g. 637211 for Tiruchengode or 600001 for Chennai).',
    };
  }

  const matches = TERRITORY_LOCATIONS.filter((loc) => loc.pinCodes.includes(pin));
  if (matches.length > 0) {
    const hasZone1 = matches.some((m) => m.zoneId === 'zone1');
    const hasZone2 = matches.some((m) => m.zoneId === 'zone2');
    if (hasZone1) {
      return {
        pin,
        valid: true,
        serviceMode: 'proposed_local',
        zoneName: 'Zone 1 – Core Delivery (Proposed)',
        statusLabel: 'Proposed service zone · Pending launch verification',
        matchedLocations: matches,
        recommendedChannel: 'own_local',
        message: `Matches proposed Zone 1 core locations (${matches.map((m) => m.name).join(', ')}). Subject to launch verification before live pickup/delivery.`,
      };
    }
    if (hasZone2) {
      return {
        pin,
        valid: true,
        serviceMode: 'proposed_local',
        zoneName: 'Zone 2 – Nearby Scheduled Delivery (Proposed)',
        statusLabel: 'Proposed scheduled village zone · Evaluate demand',
        matchedLocations: matches,
        recommendedChannel: 'own_local',
        message: `Matches proposed Zone 2 scheduled area (${matches.map((m) => m.name).join(', ')}). Planned for fixed-window village runs once verified.`,
      };
    }
    return {
      pin,
      valid: true,
      serviceMode: 'future_zone',
      zoneName: 'Zone 3 – Extended Delivery (Future Expansion)',
      statusLabel: 'Future expansion zone · Use Channel 4 until active',
      matchedLocations: matches,
      recommendedChannel: 'third_party',
      message: `Matches Zone 3 evaluation town (${matches.map((m) => m.name).join(', ')}). Not an active own-fleet route on Day 1; parcels can be dispatched via Channel 4 third-party couriers.`,
    };
  }

  return {
    pin,
    valid: true,
    serviceMode: 'third_party_only',
    zoneName: 'Outside Tiruchengode Local Zones',
    statusLabel: 'Channel 4 · Third-Party Courier Booking',
    matchedLocations: [],
    recommendedChannel: 'third_party',
    message: `PIN ${pin} is outside Agni Express local zones. Customers can walk into our Tiruchengode counter to send parcels via suitable third-party courier providers (onward transport handled by the selected carrier).`,
  };
}

// ============================================================================
// COURIER COMPANY PARTNERSHIP RESEARCH
// ============================================================================

export type PartnerPriority = 'Priority 1' | 'Priority 2' | 'Regional / Marketplace';
export type PartnerPipelineStatus =
  | 'Research required'
  | 'Contact to be made'
  | 'Application pending'
  | 'Approval pending'
  | 'Partnership confirmed only after written agreement';

export interface CourierPartnerOpportunity {
  id: string;
  company: string;
  partnershipModel: string;
  workType: 'Booking Counter' | 'Last-Mile Delivery' | 'Booking + Last-Mile' | 'Marketplace / Seller Logistics';
  investment: string;
  facilityRequirements: string;
  staffingRequirements: string;
  payout: string;
  officialApplicationUrl: string;
  officialUrlLabel: string;
  contactRole: string;
  priority: PartnerPriority;
  status: PartnerPipelineStatus;
  notes: string;
  caution?: string;
}

export const ECOM_EXPRESS_ADVISORY = {
  title: 'Important Industry Update: Ecom Express Acquired by Delhivery',
  body: 'Delhivery entered an agreement to acquire Ecom Express in April 2025 (approved by the Competition Commission of India in June 2025) and integrated its network operations. Do NOT treat Ecom Express as an independent partnership opportunity without verifying current Delhivery integration status directly with Delhivery.',
} as const;

export const COURIER_PARTNER_OPPORTUNITIES: CourierPartnerOpportunity[] = [
  {
    id: 'dtdc-multi',
    company: 'DTDC',
    partnershipModel: 'DTDC360 / Enterprise / Flex / Smile / Smile+',
    workType: 'Booking + Last-Mile',
    investment: 'Contact company for official quotation (varies by model: DTDC360 retail vs low-cap Flex/Smile)',
    facilityRequirements:
      'DTDC360: ~300–500 sq ft retail storefront; Flex: ~100–200 sq ft pickup/delivery node; Smile/Smile+: minimal hub + two-wheeler',
    staffingRequirements: '1–2 counter/sorting staff + local delivery rider(s) depending on chosen model',
    payout: 'Contact company for official quotation',
    officialApplicationUrl: 'https://www.dtdc.com/partner/',
    officialUrlLabel: 'dtdc.com/partner',
    contactRole: 'Channel Partner Manager / Area Operations Manager',
    priority: 'Priority 1',
    status: 'Contact to be made',
    notes:
      'Offers 5 distinct partner formats: DTDC360 (full retail), Enterprise (B2B sales), Flex (agile PIN-code pickup/delivery), Smile (last-mile pickup/delivery), and Smile+ (service + MyDTDC tech pickups). Strong fit for phased ₹1–2 lakh entry via Flex/Smile.',
  },
  {
    id: 'delhivery-ocs',
    company: 'Delhivery (Booking Counter / OCS)',
    partnershipModel: 'Booking Counter / Store Partner (OCS) — Separate from MDN',
    workType: 'Booking Counter',
    investment: 'Contact company for official quotation (confirm official deposit & onboarding terms directly)',
    facilityRequirements: 'Visible ground-floor storefront (~60–100 sq ft), weighing scale, thermal printer, computer/smartphone',
    staffingRequirements: 'Owner-operated or 1 booking executive',
    payout: 'Per-booking commission + packaging/value-added margins — Contact company for official quotation',
    officialApplicationUrl: 'https://www.delhivery.com/start-a-franchisee-business',
    officialUrlLabel: 'delhivery.com/start-a-franchisee-business',
    contactRole: 'Channel Partner Manager / Regional Business Development Manager',
    priority: 'Priority 1',
    status: 'Contact to be made',
    notes:
      'Explicitly separated from Delhivery Delivery Centre (MDN). Focused on retail parcel booking, SME pickup aggregation, and drop-off counter operations.',
  },
  {
    id: 'delhivery-mdn',
    company: 'Delhivery (Delivery Centre / MDN)',
    partnershipModel: 'Delivery Centre / Last-Mile Partner (MDN) — Separate from OCS',
    workType: 'Last-Mile Delivery',
    investment: 'Contact company for official quotation (higher working capital & hub readiness than OCS)',
    facilityRequirements: '200+ sq ft sorting & staging floor with scanner, racks, CCTV, and two-wheeler parking',
    staffingRequirements: 'Hub supervisor + dedicated local delivery riders with two-wheelers',
    payout: 'Per-delivery / per-pickup rate card — Contact company for official quotation',
    officialApplicationUrl: 'https://www.delhivery.com/start-a-franchisee-business',
    officialUrlLabel: 'delhivery.com/start-a-franchisee-business',
    contactRole: 'Hub Manager / Area Operations Manager / Vendor Onboarding Manager',
    priority: 'Priority 1',
    status: 'Research required',
    notes:
      'Last-mile incoming shipment sorting, rider dispatch, COD handling, and RTO/RVP returns. Also verify consolidated volumes post Delhivery–Ecom Express acquisition.',
    caution: 'Keep OCS (Booking Counter) and MDN (Delivery Centre) commercial terms & approvals strictly separate.',
  },
  {
    id: 'shadowfax-channel',
    company: 'Shadowfax (Channel Partner)',
    partnershipModel: 'Channel Partner — Separate from Delivery Franchise Partner',
    workType: 'Booking Counter',
    investment: 'Zero application/inquiry fee officially stated; confirm commercial setup directly — Contact company for official quotation',
    facilityRequirements: 'Accessible commercial counter for SME & retail parcel booking/aggregation',
    staffingRequirements: 'Owner or 1 counter/sales executive',
    payout: 'Contact company for official quotation',
    officialApplicationUrl: 'https://www.shadowfax.in/franchise-partners',
    officialUrlLabel: 'shadowfax.in/franchise-partners',
    contactRole: 'Channel Partner Manager / Regional Business Development Manager',
    priority: 'Priority 1',
    status: 'Contact to be made',
    notes: 'Focused on parcel booking and local merchant volume aggregation.',
    caution: 'Official Shadowfax notice: Shadowfax charges ZERO fee for franchise inquiries/applications. Beware third-party agents asking for upfront fees.',
  },
  {
    id: 'shadowfax-delivery',
    company: 'Shadowfax (Delivery Franchise Partner)',
    partnershipModel: 'Delivery Franchise Partner (Last-Mile Hub)',
    workType: 'Last-Mile Delivery',
    investment: 'Zero application fee; hub/working-capital terms — Contact company for official quotation',
    facilityRequirements: 'Dedicated sorting space (~300–600 sq ft depending on PIN volume), scanner, power backup',
    staffingRequirements: 'Hub executive + delivery riders with smartphones & two-wheelers',
    payout: 'Per-shipment delivery/pickup payout — Contact company for official quotation',
    officialApplicationUrl: 'https://www.shadowfax.in/franchise-partners',
    officialUrlLabel: 'shadowfax.in/franchise-partners',
    contactRole: 'Area Operations Manager / Vendor Onboarding Manager',
    priority: 'Priority 1',
    status: 'Research required',
    notes: 'Handles e-commerce last-mile delivery, reverse pickups, and daily reconciliation for assigned PIN clusters.',
  },
  {
    id: 'ekart-franchise',
    company: 'Ekart (Channel Partner & Delivery Partner)',
    partnershipModel: 'Ekart Express Channel Partner vs Delivery Partner (Wishmaster) / Franchise Operations',
    workType: 'Booking + Last-Mile',
    investment: 'Contact company for official quotation',
    facilityRequirements: 'Channel Partner: retail counter; Franchise Operations: dedicated local sorting space; Delivery Partner: two-wheeler/vehicle',
    staffingRequirements: 'Channel Partner: 1–2 staff; Delivery Partner: rider fleet per PIN load',
    payout: 'Contact company for official quotation',
    officialApplicationUrl: 'https://www.ekartlogistics.in/franchise',
    officialUrlLabel: 'ekartlogistics.in/franchise',
    contactRole: 'Area Operations Manager / Partner Onboarding Team',
    priority: 'Priority 1',
    status: 'Research required',
    notes:
      'Review official portals separately: ekartlogistics.in/franchise, ekartlogistics.in/franchise-operations, and ekartlogistics.in/partner-with-us. No existing Flipkart/Ekart partnership is claimed.',
  },
  {
    id: 'blue-dart',
    company: 'Blue Dart',
    partnershipModel: 'Authorized Retail / Channel / Service Associate (verify PIN availability)',
    workType: 'Booking + Last-Mile',
    investment: 'Contact company for official quotation',
    facilityRequirements: 'Commercial premises meeting brand, security, and IT standards',
    staffingRequirements: 'Trained counter & delivery staff',
    payout: 'Contact company for official quotation',
    officialApplicationUrl: 'https://www.bluedart.com',
    officialUrlLabel: 'bluedart.com',
    contactRole: 'Branch Manager / Regional Business Development Manager',
    priority: 'Priority 2',
    status: 'Research required',
    notes: 'High-trust air & surface express carrier; strong option for Channel 4 booking comparison and authorized inquiry.',
  },
  {
    id: 'professional-couriers',
    company: 'The Professional Couriers',
    partnershipModel: 'Local Franchise / Booking & Delivery Agency',
    workType: 'Booking + Last-Mile',
    investment: 'Contact company for official quotation',
    facilityRequirements: 'Ground-floor counter with weighing scale & local pickup reach',
    staffingRequirements: '1–3 staff for counter & town delivery',
    payout: 'Contact company for official quotation',
    officialApplicationUrl: 'https://www.tpcindia.com',
    officialUrlLabel: 'tpcindia.com',
    contactRole: 'Branch Manager / Area Operations Manager',
    priority: 'Priority 2',
    status: 'Research required',
    notes: 'Strong Tamil Nadu presence; approach nearest Namakkal / Erode / Salem divisional office to check PIN vacancy.',
  },
  {
    id: 'st-courier',
    company: 'ST Courier',
    partnershipModel: 'Regional Franchise / Booking & Local Delivery Agent',
    workType: 'Booking + Last-Mile',
    investment: 'Contact company for official quotation',
    facilityRequirements: 'Commercial counter + parcel staging rack',
    staffingRequirements: '1–2 counter & delivery personnel',
    payout: 'Contact company for official quotation',
    officialApplicationUrl: 'https://stcourier.com',
    officialUrlLabel: 'stcourier.com',
    contactRole: 'Branch Manager / Regional Business Development Manager',
    priority: 'Priority 2',
    status: 'Contact to be made',
    notes: 'Deep Tamil Nadu & South India network; well suited for Tiruchengode textile, retail, and inter-district parcels.',
  },
  {
    id: 'xpressbees',
    company: 'Xpressbees',
    partnershipModel: 'Last-Mile Franchise / B2C & B2B Partner',
    workType: 'Last-Mile Delivery',
    investment: 'Contact company for official quotation',
    facilityRequirements: 'Local delivery hub space + scanner/printer + parking',
    staffingRequirements: 'Hub operator + local riders',
    payout: 'Contact company for official quotation',
    officialApplicationUrl: 'https://www.xpressbees.com',
    officialUrlLabel: 'xpressbees.com',
    contactRole: 'Area Operations Manager / Vendor Onboarding Manager',
    priority: 'Priority 2',
    status: 'Research required',
    notes: 'Major e-commerce last-mile carrier; check PIN-code subcontracting opportunities via regional hub.',
  },
  {
    id: 'safexpress',
    company: 'Safexpress',
    partnershipModel: 'Authorized Booking / Delivery Associate (B2B Express)',
    workType: 'Booking + Last-Mile',
    investment: 'Contact company for official quotation',
    facilityRequirements: 'Commercial access capable of handling cartons & business freight',
    staffingRequirements: '1–2 staff + commercial vehicle access as required',
    payout: 'Contact company for official quotation',
    officialApplicationUrl: 'https://www.safexpress.com',
    officialUrlLabel: 'safexpress.com',
    contactRole: 'Branch Manager / Regional Business Development Manager',
    priority: 'Priority 2',
    status: 'Research required',
    notes: 'Relevant for Tiruchengode borewell, engineering, textile, and institutional carton consignments.',
  },
  {
    id: 'tci-express',
    company: 'TCI Express',
    partnershipModel: 'B2B Surface / Air Express Associate',
    workType: 'Booking + Last-Mile',
    investment: 'Contact company for official quotation',
    facilityRequirements: 'Commercial office/godown interface for business cartons',
    staffingRequirements: 'Counter/ops executive + local pickup arrangement',
    payout: 'Contact company for official quotation',
    officialApplicationUrl: 'https://www.tciexpress.in',
    officialUrlLabel: 'tciexpress.in',
    contactRole: 'Branch Manager / Area Operations Manager',
    priority: 'Priority 2',
    status: 'Research required',
    notes: 'Surface & air express B2B network; verify agency or booking tie-up via Salem / Erode branch.',
  },
  {
    id: 'vrl-logistics',
    company: 'VRL Logistics',
    partnershipModel: 'Parcel Booking / Agency Inquiry (Surface Cargo)',
    workType: 'Booking Counter',
    investment: 'Contact company for official quotation',
    facilityRequirements: 'Loading-accessible parcel booking office',
    staffingRequirements: 'Counter & loading coordinator',
    payout: 'Contact company for official quotation',
    officialApplicationUrl: 'https://www.vrlgroup.in',
    officialUrlLabel: 'vrlgroup.in',
    contactRole: 'Branch Manager / Regional Business Development Manager',
    priority: 'Regional / Marketplace',
    status: 'Research required',
    notes: 'Useful for heavy commercial parcels & multi-state surface freight enquiries.',
  },
  {
    id: 'akr-express',
    company: 'AKR Express',
    partnershipModel: 'Regional Parcel Service / Booking Office Inquiry',
    workType: 'Booking Counter',
    investment: 'Contact company for official quotation',
    facilityRequirements: 'Commercial parcel desk near bus/transport corridor',
    staffingRequirements: 'Counter coordinator',
    payout: 'Contact company for official quotation',
    officialApplicationUrl: 'https://akrexpress.com',
    officialUrlLabel: 'akrexpress.com',
    contactRole: 'Branch Manager / Area Operations Manager',
    priority: 'Regional / Marketplace',
    status: 'Research required',
    notes: 'Strong Tamil Nadu & South India daily parcel network; practical Channel 4 option for regional traders.',
  },
  {
    id: 'amazon-shipping',
    company: 'Amazon Shipping (Distinct from Amazon Marketplace Delivery)',
    partnershipModel: 'Merchant Parcel Shipping Carrier (NOT Amazon Marketplace Delivery Franchise)',
    workType: 'Marketplace / Seller Logistics',
    investment: 'Contact company for official quotation',
    facilityRequirements: 'Merchant pickup & manifest coordination (for D2C / online sellers)',
    staffingRequirements: 'Booking & seller support executive',
    payout: 'Contact company for official quotation',
    officialApplicationUrl: 'https://shipping.amazon.in',
    officialUrlLabel: 'shipping.amazon.in',
    contactRole: 'Vendor Onboarding Manager / Business Development',
    priority: 'Regional / Marketplace',
    status: 'Research required',
    notes:
      'Amazon Shipping serves direct-to-consumer / off-Amazon merchant shipments. Separate Amazon last-mile delivery partner programs (DSP / I Have Space) are managed separately at logistics.amazon.in.',
    caution: 'Do NOT confuse Amazon Shipping (merchant parcel shipping) with Amazon marketplace delivery franchise programs. No Amazon partnership is claimed.',
  },
  {
    id: 'meesho-logistics',
    company: 'Meesho-Supported Logistics & Regional Transport Operators',
    partnershipModel: 'Authorized Seller Pickup / Marketplace-Assigned Carrier & Regional Bus/Parcel Operators',
    workType: 'Marketplace / Seller Logistics',
    investment: 'Contact company for official quotation',
    facilityRequirements: 'Local hub/counter for seller parcel consolidation & pickup handover',
    staffingRequirements: 'Hub executive + local pickup rider',
    payout: 'Contact company for official quotation',
    officialApplicationUrl: 'https://supplier.meesho.com',
    officialUrlLabel: 'supplier.meesho.com',
    contactRole: 'Area Operations Manager / Local Hub Manager',
    priority: 'Regional / Marketplace',
    status: 'Research required',
    notes:
      'Explore authorized local pickup/delivery tie-ups with Meesho-supported logistics partners (e.g., Valmo / assigned 3PLs) and Tiruchengode regional transport operators. No Meesho partnership is claimed.',
  },
];

export const LOCAL_BRANCH_APPROACH = {
  targetRoles: [
    'Branch Manager',
    'Hub Manager',
    'Area Operations Manager',
    'Regional Business Development Manager',
    'Vendor Onboarding Manager',
    'Channel Partner Manager',
  ],
  objectives: [
    'Verify Tiruchengode, Namakkal, Erode, and Salem PIN-code vacancy before paying any deposit',
    'Request written subcontract, booking counter, or last-mile delivery eligibility terms',
    'Confirm official commercial quotation, security deposit, and rate-card payout structure',
    'Validate daily minimum volume expectations, COD remittance cycle, and SLA penalties',
    'Proceed only after direct official verification and a signed written agreement',
  ],
  pipelineStages: [
    'Research required',
    'Contact to be made',
    'Application pending',
    'Approval pending',
    'Partnership confirmed only after written agreement',
  ] as PartnerPipelineStatus[],
};

// ============================================================================
// FIVE-MEMBER OPERATIONS TEAM & PHASED STAFFING REALITY
// ============================================================================

export interface TeamRoleSpec {
  id: string;
  memberNumber: 1 | 2 | 3 | 4 | 5;
  title: string;
  shortTitle: string;
  reportsTo: string;
  channelsOwned: ChannelId[];
  primaryZone: string;
  dailyResponsibilities: string[];
  phaseJoined: 'Phase A (Day 1 Launch)' | 'Phase B (Volume Ramp)' | 'Phase C (Full 5-Member)';
  shiftWindow: string;
}

export const FIVE_MEMBER_TEAM: TeamRoleSpec[] = [
  {
    id: 'owner-manager',
    memberNumber: 1,
    title: 'Owner / Business & Operations Manager',
    shortTitle: 'Owner / Ops Mgr',
    reportsTo: 'Founder / Principal',
    channelsOwned: ['subcontract', 'marketplace', 'own_local', 'third_party'],
    primaryZone: 'Tiruchengode HQ + Partner Branches',
    dailyResponsibilities: [
      'Courier partner outreach, branch visits & written onboarding',
      'Local merchant/seller acquisition & rate approvals',
      'Daily cash, COD, and partner billing reconciliation',
      'SLA monitoring, escalations & hiring decisions',
      'Backup counter & dispatch coverage during Phase A launch',
    ],
    phaseJoined: 'Phase A (Day 1 Launch)',
    shiftWindow: '08:30 – 19:30',
  },
  {
    id: 'hub-dispatch',
    memberNumber: 2,
    title: 'Hub & Dispatch Executive',
    shortTitle: 'Hub & Dispatch',
    reportsTo: 'Member 1 · Owner / Ops Manager',
    channelsOwned: ['subcontract', 'marketplace', 'own_local', 'third_party'],
    primaryZone: 'Tiruchengode Central Hub',
    dailyResponsibilities: [
      'Incoming parcel receiving, barcode scanning & damage inspection',
      'Zone 1 / Zone 2 / Third-party lane sorting & manifest preparation',
      'Rider 1 & Rider 2 bag dispatch and evening return intake',
      'Third-party carrier handover & external AWB log verification',
      'Daily delivery report & exception / RTO tracking',
    ],
    phaseJoined: 'Phase B (Volume Ramp)',
    shiftWindow: '07:30 – 17:30',
  },
  {
    id: 'rider-1',
    memberNumber: 3,
    title: 'Delivery Rider 1 (Tiruchengode Core)',
    shortTitle: 'Rider 1 · Core',
    reportsTo: 'Member 2 · Hub & Dispatch',
    channelsOwned: ['subcontract', 'marketplace', 'own_local'],
    primaryZone: 'Zone 1 · Tiruchengode Core',
    dailyResponsibilities: [
      'Morning & afternoon delivery loops across Tiruchengode town, Seetharampalayam, Thokkavadi, Devanankuruchi, Karuveppampatti, Emapalli',
      'Doorstep POD photo/OTP capture & COD collection',
      'Same-day local shop & office parcel pickups',
      'Evening hub cash/return handover & next-day route prep',
    ],
    phaseJoined: 'Phase A (Day 1 Launch)',
    shiftWindow: '08:30 – 18:30',
  },
  {
    id: 'rider-2',
    memberNumber: 4,
    title: 'Delivery Rider 2 (Village & Extended)',
    shortTitle: 'Rider 2 · Village',
    reportsTo: 'Member 2 · Hub & Dispatch',
    channelsOwned: ['subcontract', 'marketplace', 'own_local'],
    primaryZone: 'Zone 2 · Scheduled Villages & Overflow',
    dailyResponsibilities: [
      'Scheduled delivery runs to Elayampalayam, Elachipalayam, Mallasamudram, Morur & nearby villages',
      'Overflow support for Zone 1 peak days & urgent reattempts',
      'Bulk seller parcel pickups & customer return (RVP) collections',
      'Route feasibility feedback for Zone 3 evaluation',
    ],
    phaseJoined: 'Phase C (Full 5-Member)',
    shiftWindow: '09:00 – 19:00',
  },
  {
    id: 'booking-support-sales',
    memberNumber: 5,
    title: 'Booking, Customer Support & Sales Executive',
    shortTitle: 'Booking & Support',
    reportsTo: 'Member 1 · Owner / Ops Manager',
    channelsOwned: ['own_local', 'third_party', 'marketplace'],
    primaryZone: 'Tiruchengode Walk-in Counter',
    dailyResponsibilities: [
      'Walk-in customer reception for own local & third-party courier bookings',
      'Parcel weighing, dimensioning, PIN-code checks & rate quotations',
      'Payment collection, receipt issuance & external AWB tracking entry',
      'WhatsApp & phone tracking assistance and exception follow-up',
      'Outreach to Tiruchengode shops, offices & online sellers',
    ],
    phaseJoined: 'Phase B (Volume Ramp)',
    shiftWindow: '09:30 – 19:30',
  },
];

export interface PhasedStaffingStage {
  id: 'phaseA' | 'phaseB' | 'phaseC';
  name: string;
  headcount: string;
  trigger: string;
  monthlyPayrollGuidance: string;
  activeMembers: (1 | 2 | 3 | 4 | 5)[];
  howRolesWork: string;
  cashRealityNote: string;
}

export const PHASED_STAFFING_STAGES: PhasedStaffingStage[] = [
  {
    id: 'phaseA',
    name: 'Phase A · Lean Launch (Day 1)',
    headcount: 'Owner + 1 Rider (1–2 people)',
    trigger: '₹1,00,000 – ₹1,50,000 launch budget, 0–40 parcels/day',
    monthlyPayrollGuidance: '₹12,000 – ₹18,000/mo (owner draws from net profit; 1 salaried or per-parcel rider)',
    activeMembers: [1, 3],
    howRolesWork:
      'Owner handles counter bookings, hub scanning, third-party handovers, and partner outreach while Rider 1 covers Zone 1 core pickups/deliveries.',
    cashRealityNote:
      'A ₹1–2 lakh startup budget CANNOT sustainably fund five full-time salaried employees on Day 1. Starting owner-operated preserves working capital until partner agreements and daily parcel volumes materialize.',
  },
  {
    id: 'phaseB',
    name: 'Phase B · Volume Ramp',
    headcount: 'Owner + Counter/Hub Exec + 1–2 Riders (3–4 people)',
    trigger: 'Confirmed Channel 1 subcontract OR 45–90+ daily parcels',
    monthlyPayrollGuidance: '₹28,000 – ₹45,000/mo (partially variable per-delivery rider payout)',
    activeMembers: [1, 2, 3, 5],
    howRolesWork:
      'Add dedicated Hub/Dispatch & Counter Support once walk-in bookings and inbound partner scans run simultaneously every morning.',
    cashRealityNote:
      'Hire only when recurring monthly gross margin covers fixed payroll plus fuel with a 2-month cash buffer.',
  },
  {
    id: 'phaseC',
    name: 'Phase C · Full Five-Member Operations',
    headcount: 'All 5 Dedicated Roles',
    trigger: 'Sustained 100+ daily shipments across 4 channels + Zone 2 scheduled loops',
    monthlyPayrollGuidance: '₹52,000 – ₹72,000/mo (role-specialized team)',
    activeMembers: [1, 2, 3, 4, 5],
    howRolesWork:
      'Clean separation of Owner/Ops, Hub/Dispatch, Rider 1 (Core), Rider 2 (Village/Extended/Reattempts), and Booking/Support/Sales.',
    cashRealityNote:
      'Funded from recurring operating cash flow rather than initial seed capital.',
  },
];

// ============================================================================
// ₹1–2 LAKH LAUNCH BUDGET SCENARIOS & LIVE 4-CHANNEL FINANCIAL MODEL
// ============================================================================

export type LaunchScenarioId = 'min_1l' | 'rec_1_5l' | 'strong_2l';

export interface BudgetLineItem {
  id: string;
  label: string;
  category: 'Setup' | 'Equipment' | 'Operations' | 'Reserve';
  reusableExisting: boolean;
  amounts: Record<LaunchScenarioId, number>;
  note: string;
}

export const LAUNCH_SCENARIO_META: Record<
  LaunchScenarioId,
  { id: LaunchScenarioId; label: string; targetInr: number; subtitle: string }
> = {
  min_1l: {
    id: 'min_1l',
    label: '₹1,00,000 Minimum Launch',
    targetInr: 100000,
    subtitle: 'Ultra-lean owner-operated counter + existing laptop/phone reuse',
  },
  rec_1_5l: {
    id: 'rec_1_5l',
    label: '₹1,50,000 Recommended Launch',
    targetInr: 150000,
    subtitle: 'Balanced counter setup, dedicated scanner/printer, stronger cash buffer',
  },
  strong_2l: {
    id: 'strong_2l',
    label: '₹2,00,000 Stronger Launch',
    targetInr: 200000,
    subtitle: 'Full counter branding, dedicated workstation, deeper partner working capital',
  },
};

export const BUDGET_LINE_ITEMS: BudgetLineItem[] = [
  {
    id: 'registration',
    label: 'Registration, Udyam & local compliance',
    category: 'Setup',
    reusableExisting: false,
    amounts: { min_1l: 5000, rec_1_5l: 7000, strong_2l: 10000 },
    note: 'Shop & Establishment, Udyam MSME, GST registration (if applicable), basic legal stationery',
  },
  {
    id: 'hub_equipment',
    label: 'Hub counter, racks, signage & basic furniture',
    category: 'Setup',
    reusableExisting: false,
    amounts: { min_1l: 16000, rec_1_5l: 25000, strong_2l: 34000 },
    note: 'Compact Tiruchengode rental deposit/setup, sorting rack, fascia board, counter desk',
  },
  {
    id: 'barcode_scanner',
    label: '2D USB/Wireless barcode scanner',
    category: 'Equipment',
    reusableExisting: false,
    amounts: { min_1l: 2500, rec_1_5l: 3500, strong_2l: 5000 },
    note: 'Fast inbound & outbound AWB barcode capture (phone camera backup in ₹1L)',
  },
  {
    id: 'thermal_printer',
    label: '4x6 thermal shipping label printer',
    category: 'Equipment',
    reusableExisting: false,
    amounts: { min_1l: 6500, rec_1_5l: 8500, strong_2l: 10500 },
    note: 'Direct thermal shipping labels & customer receipts without ink cartridges',
  },
  {
    id: 'weighing_scale',
    label: 'Digital parcel weighing scale (30–50 kg)',
    category: 'Equipment',
    reusableExisting: false,
    amounts: { min_1l: 3000, rec_1_5l: 4500, strong_2l: 6000 },
    note: 'Accurate weight slabs for own local and third-party courier billing',
  },
  {
    id: 'packaging',
    label: 'Packaging materials (flyers, tape, cartons, labels)',
    category: 'Equipment',
    reusableExisting: false,
    amounts: { min_1l: 5000, rec_1_5l: 7500, strong_2l: 10000 },
    note: 'Tamper-evident courier bags, thermal rolls, bubble wrap, fragile tape',
  },
  {
    id: 'computer',
    label: 'Computer / laptop (reuse existing equipment first)',
    category: 'Equipment',
    reusableExisting: true,
    amounts: { min_1l: 0, rec_1_5l: 12000, strong_2l: 22000 },
    note: 'Reuse existing laptop/smartphone in ₹1L launch; refurbished desktop/laptop in higher tiers',
  },
  {
    id: 'fuel',
    label: 'Initial fuel & local two-wheeler running allowance',
    category: 'Operations',
    reusableExisting: false,
    amounts: { min_1l: 7000, rec_1_5l: 10000, strong_2l: 13000 },
    note: 'Month 1–2 local delivery loops and partner branch visits',
  },
  {
    id: 'staff_initial',
    label: 'Initial staff support (phased — Day 1 rider support)',
    category: 'Operations',
    reusableExisting: false,
    amounts: { min_1l: 14000, rec_1_5l: 20000, strong_2l: 26000 },
    note: 'Month 1 lean rider allowance; full 5-member payroll is phased only after volume ramps',
  },
  {
    id: 'marketing',
    label: 'Local Tiruchengode marketing (pamphlets, shop visits, WhatsApp)',
    category: 'Operations',
    reusableExisting: false,
    amounts: { min_1l: 5000, rec_1_5l: 8000, strong_2l: 11000 },
    note: 'Shop-to-shop flyers, standee, Google Business Profile, merchant rate cards',
  },
  {
    id: 'software_hosting',
    label: 'Software, domain, hosting & internet (initial period)',
    category: 'Operations',
    reusableExisting: false,
    amounts: { min_1l: 4000, rec_1_5l: 6000, strong_2l: 8500 },
    note: 'Domain, lightweight cloud hosting, broadband/mobile data, WhatsApp Business tools',
  },
  {
    id: 'working_capital',
    label: 'Working capital (3rd-party carrier wallet & credit cycle)',
    category: 'Reserve',
    reusableExisting: false,
    amounts: { min_1l: 18000, rec_1_5l: 22000, strong_2l: 26000 },
    note: 'Prepaid wallet balance for third-party bookings and partner payout settlement timing',
  },
  {
    id: 'emergency_reserve',
    label: 'Emergency reserve (untouched contingency buffer)',
    category: 'Reserve',
    reusableExisting: false,
    amounts: { min_1l: 14000, rec_1_5l: 16000, strong_2l: 18000 },
    note: 'Buffer for rent, repair, or slower-than-expected partner onboarding',
  },
];

export interface ScenarioBudgetResult {
  scenarioId: LaunchScenarioId;
  reuseExistingEquipment: boolean;
  items: { id: string; label: string; category: BudgetLineItem['category']; amount: number; saved: number; note: string }[];
  totalInr: number;
  equipmentSavingsInr: number;
  byCategory: Record<BudgetLineItem['category'], number>;
}

export function calculateScenarioBudget(
  scenarioId: LaunchScenarioId,
  reuseExistingEquipment: boolean,
  overrides: Partial<Record<string, number>> = {},
): ScenarioBudgetResult {
  let totalInr = 0;
  let equipmentSavingsInr = 0;
  const byCategory: Record<BudgetLineItem['category'], number> = {
    Setup: 0,
    Equipment: 0,
    Operations: 0,
    Reserve: 0,
  };

  const items = BUDGET_LINE_ITEMS.map((item) => {
    const base = overrides[item.id] ?? item.amounts[scenarioId];
    const cleanBase = Math.max(0, Math.round(base));
    const saved = reuseExistingEquipment && item.reusableExisting ? cleanBase : 0;
    const amount = cleanBase - saved;
    totalInr += amount;
    equipmentSavingsInr += saved;
    byCategory[item.category] += amount;
    return {
      id: item.id,
      label: item.label,
      category: item.category,
      amount,
      saved,
      note: item.note,
    };
  });

  return {
    scenarioId,
    reuseExistingEquipment,
    items,
    totalInr,
    equipmentSavingsInr,
    byCategory,
  };
}

export interface MonthlyFinancialInputs {
  /** Channel 1: Subcontract last-mile parcels/month */
  subcontractParcels: number;
  subcontractPayoutPerParcel: number;
  /** Channel 2: E-commerce / marketplace parcels/month */
  marketplaceParcels: number;
  marketplacePayoutPerParcel: number;
  /** Channel 3: Own local courier parcels/month */
  ownLocalParcels: number;
  ownLocalChargePerParcel: number;
  /** Channel 4: Third-party walk-in bookings/month */
  thirdPartyBookings: number;
  thirdPartyMarginPerBooking: number;
  /** Variable per-shipment consumables/packaging cost */
  variableCostPerShipment: number;
  /** Monthly fixed operating expenses */
  staffCostMonthly: number;
  fuelCostMonthly: number;
  rentUtilitiesMonthly: number;
  otherOpexMonthly: number;
}

export const DEFAULT_MONTHLY_FINANCIALS: MonthlyFinancialInputs = {
  subcontractParcels: 900,
  subcontractPayoutPerParcel: 20,
  marketplaceParcels: 300,
  marketplacePayoutPerParcel: 22,
  ownLocalParcels: 350,
  ownLocalChargePerParcel: 50,
  thirdPartyBookings: 220,
  thirdPartyMarginPerBooking: 35,
  variableCostPerShipment: 4,
  staffCostMonthly: 16000,
  fuelCostMonthly: 8500,
  rentUtilitiesMonthly: 8500,
  otherOpexMonthly: 4000,
};

export interface MonthlyFinancialResult {
  totalShipments: number;
  dailyShipmentsAvg: number;
  channelRevenue: {
    subcontract: number;
    marketplace: number;
    ownLocal: number;
    thirdPartyMargin: number;
  };
  totalGrossRevenue: number;
  totalVariableCost: number;
  totalFixedCost: number;
  totalExpenses: number;
  monthlyNetResult: number;
  avgContributionPerShipment: number;
  breakEvenShipmentsMonthly: number | null;
  breakEvenShipmentsDaily: number | null;
}

export function calculateMonthlyFinancials(inputs: MonthlyFinancialInputs): MonthlyFinancialResult {
  const clamp = (v: number) => (Number.isFinite(v) ? Math.max(0, v) : 0);

  const subVol = clamp(inputs.subcontractParcels);
  const mktVol = clamp(inputs.marketplaceParcels);
  const locVol = clamp(inputs.ownLocalParcels);
  const tpVol = clamp(inputs.thirdPartyBookings);

  const subcontract = Math.round(subVol * clamp(inputs.subcontractPayoutPerParcel));
  const marketplace = Math.round(mktVol * clamp(inputs.marketplacePayoutPerParcel));
  const ownLocal = Math.round(locVol * clamp(inputs.ownLocalChargePerParcel));
  const thirdPartyMargin = Math.round(tpVol * clamp(inputs.thirdPartyMarginPerBooking));

  const totalShipments = Math.round(subVol + mktVol + locVol + tpVol);
  const dailyShipmentsAvg = Math.round((totalShipments / 26) * 10) / 10;

  const totalGrossRevenue = subcontract + marketplace + ownLocal + thirdPartyMargin;
  const totalVariableCost = Math.round(totalShipments * clamp(inputs.variableCostPerShipment));
  const totalFixedCost = Math.round(
    clamp(inputs.staffCostMonthly) +
      clamp(inputs.fuelCostMonthly) +
      clamp(inputs.rentUtilitiesMonthly) +
      clamp(inputs.otherOpexMonthly),
  );
  const totalExpenses = totalVariableCost + totalFixedCost;
  const monthlyNetResult = totalGrossRevenue - totalExpenses;

  const totalContribution = totalGrossRevenue - totalVariableCost;
  const avgContributionPerShipment =
    totalShipments > 0 ? Math.round((totalContribution / totalShipments) * 100) / 100 : 0;

  const breakEvenShipmentsMonthly =
    avgContributionPerShipment > 0 ? Math.ceil(totalFixedCost / avgContributionPerShipment) : null;
  const breakEvenShipmentsDaily =
    breakEvenShipmentsMonthly !== null ? Math.ceil(breakEvenShipmentsMonthly / 26) : null;

  return {
    totalShipments,
    dailyShipmentsAvg,
    channelRevenue: {
      subcontract,
      marketplace,
      ownLocal,
      thirdPartyMargin,
    },
    totalGrossRevenue,
    totalVariableCost,
    totalFixedCost,
    totalExpenses,
    monthlyNetResult,
    avgContributionPerShipment,
    breakEvenShipmentsMonthly,
    breakEvenShipmentsDaily,
  };
}

// ============================================================================
// CHANNEL 4 — 12-STEP THIRD-PARTY COURIER BOOKING WORKFLOW
// ============================================================================

export interface ThirdPartyBookingStep {
  step: number;
  title: string;
  actor: 'Customer' | 'Counter Desk' | 'Third-Party Carrier';
  detail: string;
}

export const THIRD_PARTY_BOOKING_STEPS: ThirdPartyBookingStep[] = [
  { step: 1, title: 'Customer Enquiry', actor: 'Customer', detail: 'Walk-in or WhatsApp inquiry at Tiruchengode office for an outstation or non-local parcel.' },
  { step: 2, title: 'Sender & Receiver Details', actor: 'Counter Desk', detail: 'Capture verified sender/receiver names, mobile numbers, full addresses, and declared contents.' },
  { step: 3, title: 'Weight & Dimensions', actor: 'Counter Desk', detail: 'Measure dead weight on digital scale and L×W×H cm to compute volumetric weight.' },
  { step: 4, title: 'Destination PIN-Code Check', actor: 'Counter Desk', detail: 'Check whether destination is inside local Tiruchengode zones or requires third-party carrier serviceability.' },
  { step: 5, title: 'Carrier Service Comparison', actor: 'Counter Desk', detail: 'Compare suitable third-party courier options (surface vs air, estimated transit window).' },
  { step: 6, title: 'Rate Quotation', actor: 'Counter Desk', detail: 'Present transparent customer tariff including packaging & carrier surcharge before booking.' },
  { step: 7, title: 'Confirmation & Payment', actor: 'Customer', detail: 'Customer approves carrier & terms, pays via UPI/cash, and receives Agni Express counter receipt.' },
  { step: 8, title: 'Parcel Acceptance & Prep', actor: 'Counter Desk', detail: 'Verify safe packing, seal parcel, affix counter tag, and stage in Third-Party Handover bin.' },
  { step: 9, title: 'Handover to Selected Carrier', actor: 'Third-Party Carrier', detail: 'Hand over sealed parcel to the chosen third-party courier pickup agent or branch.' },
  { step: 10, title: 'External AWB / Tracking Entry', actor: 'Counter Desk', detail: 'Record the third-party carrier AWB/docket number in Agni Express counter log & message customer.' },
  { step: 11, title: 'Tracking Assistance', actor: 'Counter Desk', detail: 'Assist customer in checking external carrier tracking status while carrier handles onward transport.' },
  { step: 12, title: 'Customer Support', actor: 'Counter Desk', detail: 'Coordinate delivery follow-ups or carrier escalations until final delivery confirmation.' },
];

export interface DemoCarrierQuoteOption {
  id: string;
  carrierLabel: string;
  serviceMode: 'Surface' | 'Air Express' | 'Regional Bus/Parcel';
  estDays: string;
  baseRatePer500g: number;
  addl500gRate: number;
  counterMarginInr: number;
  trackingPortalNote: string;
}

/**
 * Illustrative demo tariff options for the interactive counter simulator.
 * Explicitly labelled as illustrative — real quotes must use active carrier rate cards.
 */
export const DEMO_CARRIER_QUOTE_OPTIONS: DemoCarrierQuoteOption[] = [
  {
    id: 'std-surface',
    carrierLabel: 'Standard National Surface (3rd-Party Demo)',
    serviceMode: 'Surface',
    estDays: '3–5 business days',
    baseRatePer500g: 75,
    addl500gRate: 35,
    counterMarginInr: 25,
    trackingPortalNote: 'Onward transport & live scans handled by selected third-party surface carrier',
  },
  {
    id: 'air-express',
    carrierLabel: 'Priority Air Express (3rd-Party Demo)',
    serviceMode: 'Air Express',
    estDays: '1–2 business days',
    baseRatePer500g: 145,
    addl500gRate: 65,
    counterMarginInr: 40,
    trackingPortalNote: 'Onward air transit & final delivery handled by selected third-party express carrier',
  },
  {
    id: 'tn-regional',
    carrierLabel: 'Tamil Nadu Regional Parcel (3rd-Party Demo)',
    serviceMode: 'Regional Bus/Parcel',
    estDays: '1–2 business days (TN / South)',
    baseRatePer500g: 60,
    addl500gRate: 25,
    counterMarginInr: 20,
    trackingPortalNote: 'Onward regional transit handled by selected Tamil Nadu courier / parcel operator',
  },
];

export function computeChargeableWeightKg(deadWeightKg: number, lengthCm: number, widthCm: number, heightCm: number): {
  deadWeightKg: number;
  volumetricWeightKg: number;
  chargeableWeightKg: number;
} {
  const dead = Math.max(0.1, Number.isFinite(deadWeightKg) ? deadWeightKg : 0.5);
  const vol = Math.max(0, (Math.max(1, lengthCm) * Math.max(1, widthCm) * Math.max(1, heightCm)) / 5000);
  const roundedVol = Math.round(vol * 100) / 100;
  return {
    deadWeightKg: Math.round(dead * 100) / 100,
    volumetricWeightKg: roundedVol,
    chargeableWeightKg: Math.max(Math.round(dead * 100) / 100, roundedVol),
  };
}

export function estimateDemoCarrierQuote(option: DemoCarrierQuoteOption, chargeableWeightKg: number): number {
  const slabs = Math.max(1, Math.ceil(chargeableWeightKg / 0.5));
  return option.baseRatePer500g + (slabs - 1) * option.addl500gRate + option.counterMarginInr;
}
