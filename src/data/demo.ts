import { BRAND, type ShipmentStatus } from '../design/tokens';

export const CORE_STATUS_ORDER: readonly ShipmentStatus[] = [
  'BOOKED',
  'PICKUP_ASSIGNED',
  'PICKED_UP',
  'ORIGIN_HUB',
  'SCANNED',
  'SORTED',
  'DISPATCHED',
  'IN_TRANSIT',
  'DESTINATION_HUB',
  'DELIVERY_ASSIGNED',
  'OUT_FOR_DELIVERY',
  'DELIVERED',
] as const;

export const EXCEPTION_TRANSITIONS: Record<string, readonly ShipmentStatus[]> = {
  PICKUP_ASSIGNED: ['PICKUP_FAILED'],
  PICKUP_FAILED: ['PICKUP_ASSIGNED'],
  OUT_FOR_DELIVERY: ['DELIVERY_FAILED'],
  DELIVERY_FAILED: ['REATTEMPT', 'RETURN_INITIATED'],
  REATTEMPT: ['OUT_FOR_DELIVERY'],
  RETURN_INITIATED: ['RETURNED'],
  ORIGIN_HUB: ['DAMAGED', 'LOST'],
  SCANNED: ['DAMAGED', 'LOST'],
  SORTED: ['DAMAGED', 'LOST'],
  DISPATCHED: ['DAMAGED', 'LOST'],
  IN_TRANSIT: ['DAMAGED', 'LOST'],
  DESTINATION_HUB: ['DAMAGED', 'LOST'],
};

export interface DemoCustomer {
  id: string;
  name: string;
  city: string;
  phone: string;
  savedAddresses: string[];
}

export interface DemoSeller {
  id: string;
  name: string;
  city: string;
  verified: boolean;
  codPendingInr: number;
}

export interface DemoRider {
  id: string;
  code: string;
  name: string;
  hub: string;
  onDuty: boolean;
  vehicle: 'Motorcycle' | 'Courier Van';
  codCollectedInr: number;
}

export interface DemoSupportTicket {
  id: string;
  shipmentId: string;
  priority: 'High' | 'Medium' | 'Low';
  category: 'Damaged' | 'Lost' | 'Delivery Delay' | 'COD Query' | 'Pickup Retry' | 'Return';
  status: 'Open' | 'Assigned' | 'Escalated' | 'Resolved';
  assignedAgent: string;
  summary: string;
}

export interface DemoShipment {
  id: string;
  originCity: string;
  destinationCity: string;
  originHub: string;
  destinationHub: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  receiverName: string;
  receiverPhone: string;
  riderId: string;
  riderName: string;
  weightKg: number;
  packageSize: 'Small' | 'Medium' | 'Large' | 'Poly Mailer';
  paymentMode: 'COD' | 'Prepaid';
  codAmountInr: number;
  status: ShipmentStatus;
  expectedDate: string;
  isHero?: boolean;
}

export const DEMO_HUBS = [
  { id: 'HUB-CHN', name: 'Chennai Origin Hub', city: 'Chennai', laneCount: 6, role: 'Origin & Line-haul' },
  { id: 'HUB-CBE', name: 'Coimbatore Destination Hub', city: 'Coimbatore', laneCount: 4, role: 'Destination & Last-mile' },
  { id: 'HUB-MDU', name: 'Madurai Regional Hub', city: 'Madurai', laneCount: 4, role: 'Regional Sort' },
  { id: 'HUB-TRY', name: 'Trichy Transit Hub', city: 'Trichy', laneCount: 3, role: 'Cross-dock' },
] as const;

export const DEMO_CUSTOMERS: DemoCustomer[] = [
  {
    id: 'CUS-01',
    name: 'Demo Customer – A. Kumar',
    city: 'Coimbatore',
    phone: '+91 XXXXX X0117',
    savedAddresses: ['14 Race Course Rd, Coimbatore', '88 Avinashi Rd, Peelamedu, Coimbatore'],
  },
  {
    id: 'CUS-02',
    name: 'Demo Customer – M. Priya',
    city: 'Chennai',
    phone: '+91 XXXXX X0204',
    savedAddresses: ['22 Cathedral Rd, Gopalapuram, Chennai'],
  },
  {
    id: 'CUS-03',
    name: 'Demo Customer – S. Karthik',
    city: 'Madurai',
    phone: '+91 XXXXX X0319',
    savedAddresses: ['9 KK Nagar Main Rd, Madurai'],
  },
  {
    id: 'CUS-04',
    name: 'Demo Customer – R. Deepa',
    city: 'Salem',
    phone: '+91 XXXXX X0422',
    savedAddresses: ['51 Fairlands, Salem'],
  },
  {
    id: 'CUS-05',
    name: 'Demo Customer – V. Arun',
    city: 'Trichy',
    phone: '+91 XXXXX X0511',
    savedAddresses: ['3 Thillai Nagar, Trichy'],
  },
  {
    id: 'CUS-06',
    name: 'Demo Customer – N. Lakshmi',
    city: 'Erode',
    phone: '+91 XXXXX X0638',
    savedAddresses: ['17 Perundurai Rd, Erode'],
  },
  {
    id: 'CUS-07',
    name: 'Demo Customer – K. Vignesh',
    city: 'Tiruppur',
    phone: '+91 XXXXX X0745',
    savedAddresses: ['64 Kumaran Rd, Tiruppur'],
  },
  {
    id: 'CUS-08',
    name: 'Demo Customer – P. Divya',
    city: 'Vellore',
    phone: '+91 XXXXX X0852',
    savedAddresses: ['12 Katpadi Rd, Vellore'],
  },
];

export const DEMO_SELLERS: DemoSeller[] = [
  { id: 'SEL-01', name: 'Demo Seller – Kaveri Crafts', city: 'Chennai', verified: true, codPendingInr: 4890 },
  { id: 'SEL-02', name: 'Demo Seller – Nilgiri Looms', city: 'Coimbatore', verified: true, codPendingInr: 3250 },
  { id: 'SEL-03', name: 'Demo Seller – Vaigai Brassware', city: 'Madurai', verified: true, codPendingInr: 2140 },
  { id: 'SEL-04', name: 'Demo Seller – Coromandel Roasters', city: 'Chennai', verified: false, codPendingInr: 1580 },
  { id: 'SEL-05', name: 'Demo Seller – Kongu Organics', city: 'Erode', verified: true, codPendingInr: 1920 },
];

export const DEMO_RIDERS: DemoRider[] = [
  { id: 'RID-07', code: 'R-07', name: 'Demo Rider R-07', hub: 'Coimbatore Destination Hub', onDuty: true, vehicle: 'Motorcycle', codCollectedInr: 3649 },
  { id: 'RID-02', code: 'R-02', name: 'Demo Rider R-02', hub: 'Chennai Origin Hub', onDuty: true, vehicle: 'Motorcycle', codCollectedInr: 1850 },
  { id: 'RID-03', code: 'R-03', name: 'Demo Rider R-03', hub: 'Chennai Origin Hub', onDuty: true, vehicle: 'Courier Van', codCollectedInr: 0 },
  { id: 'RID-04', code: 'R-04', name: 'Demo Rider R-04', hub: 'Coimbatore Destination Hub', onDuty: true, vehicle: 'Motorcycle', codCollectedInr: 2190 },
  { id: 'RID-05', code: 'R-05', name: 'Demo Rider R-05', hub: 'Madurai Regional Hub', onDuty: false, vehicle: 'Motorcycle', codCollectedInr: 920 },
  { id: 'RID-06', code: 'R-06', name: 'Demo Rider R-06', hub: 'Trichy Transit Hub', onDuty: true, vehicle: 'Courier Van', codCollectedInr: 1120 },
];

export const HERO_SHIPMENT: DemoShipment = {
  id: 'AGX-DEMO-240117',
  originCity: 'Chennai',
  destinationCity: 'Coimbatore',
  originHub: 'Chennai Origin Hub',
  destinationHub: 'Coimbatore Destination Hub',
  senderId: 'SEL-01',
  senderName: 'Demo Seller – Kaveri Crafts',
  receiverId: 'CUS-01',
  receiverName: 'Demo Customer – A. Kumar',
  receiverPhone: '+91 XXXXX X0117',
  riderId: 'RID-07',
  riderName: 'Demo Rider R-07',
  weightKg: 1.8,
  packageSize: 'Medium',
  paymentMode: 'COD',
  codAmountInr: 1249,
  status: 'IN_TRANSIT',
  expectedDate: BRAND.tbdToken,
  isHero: true,
};

export const DEMO_SHIPMENTS: DemoShipment[] = [
  HERO_SHIPMENT,
  { id: 'AGX-DEMO-240118', originCity: 'Chennai', destinationCity: 'Coimbatore', originHub: 'Chennai Origin Hub', destinationHub: 'Coimbatore Destination Hub', senderId: 'SEL-01', senderName: 'Demo Seller – Kaveri Crafts', receiverId: 'CUS-02', receiverName: 'Demo Customer – M. Priya', receiverPhone: '+91 XXXXX X0204', riderId: 'RID-02', riderName: 'Demo Rider R-02', weightKg: 0.9, packageSize: 'Small', paymentMode: 'Prepaid', codAmountInr: 0, status: 'BOOKED', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240119', originCity: 'Chennai', destinationCity: 'Madurai', originHub: 'Chennai Origin Hub', destinationHub: 'Madurai Regional Hub', senderId: 'SEL-01', senderName: 'Demo Seller – Kaveri Crafts', receiverId: 'CUS-03', receiverName: 'Demo Customer – S. Karthik', receiverPhone: '+91 XXXXX X0319', riderId: 'RID-02', riderName: 'Demo Rider R-02', weightKg: 2.4, packageSize: 'Large', paymentMode: 'COD', codAmountInr: 1850, status: 'PICKUP_ASSIGNED', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240120', originCity: 'Chennai', destinationCity: 'Salem', originHub: 'Chennai Origin Hub', destinationHub: 'Coimbatore Destination Hub', senderId: 'SEL-04', senderName: 'Demo Seller – Coromandel Roasters', receiverId: 'CUS-04', receiverName: 'Demo Customer – R. Deepa', receiverPhone: '+91 XXXXX X0422', riderId: 'RID-02', riderName: 'Demo Rider R-02', weightKg: 1.2, packageSize: 'Medium', paymentMode: 'Prepaid', codAmountInr: 0, status: 'PICKED_UP', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240121', originCity: 'Chennai', destinationCity: 'Coimbatore', originHub: 'Chennai Origin Hub', destinationHub: 'Coimbatore Destination Hub', senderId: 'SEL-01', senderName: 'Demo Seller – Kaveri Crafts', receiverId: 'CUS-01', receiverName: 'Demo Customer – A. Kumar', receiverPhone: '+91 XXXXX X0117', riderId: 'RID-03', riderName: 'Demo Rider R-03', weightKg: 1.5, packageSize: 'Medium', paymentMode: 'COD', codAmountInr: 990, status: 'ORIGIN_HUB', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240122', originCity: 'Chennai', destinationCity: 'Trichy', originHub: 'Chennai Origin Hub', destinationHub: 'Trichy Transit Hub', senderId: 'SEL-04', senderName: 'Demo Seller – Coromandel Roasters', receiverId: 'CUS-05', receiverName: 'Demo Customer – V. Arun', receiverPhone: '+91 XXXXX X0511', riderId: 'RID-03', riderName: 'Demo Rider R-03', weightKg: 0.6, packageSize: 'Poly Mailer', paymentMode: 'Prepaid', codAmountInr: 0, status: 'SCANNED', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240123', originCity: 'Chennai', destinationCity: 'Coimbatore', originHub: 'Chennai Origin Hub', destinationHub: 'Coimbatore Destination Hub', senderId: 'SEL-01', senderName: 'Demo Seller – Kaveri Crafts', receiverId: 'CUS-07', receiverName: 'Demo Customer – K. Vignesh', receiverPhone: '+91 XXXXX X0745', riderId: 'RID-03', riderName: 'Demo Rider R-03', weightKg: 3.1, packageSize: 'Large', paymentMode: 'COD', codAmountInr: 2450, status: 'SORTED', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240124', originCity: 'Coimbatore', destinationCity: 'Chennai', originHub: 'Coimbatore Destination Hub', destinationHub: 'Chennai Origin Hub', senderId: 'SEL-02', senderName: 'Demo Seller – Nilgiri Looms', receiverId: 'CUS-02', receiverName: 'Demo Customer – M. Priya', receiverPhone: '+91 XXXXX X0204', riderId: 'RID-06', riderName: 'Demo Rider R-06', weightKg: 1.4, packageSize: 'Medium', paymentMode: 'Prepaid', codAmountInr: 0, status: 'DISPATCHED', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240125', originCity: 'Madurai', destinationCity: 'Coimbatore', originHub: 'Madurai Regional Hub', destinationHub: 'Coimbatore Destination Hub', senderId: 'SEL-03', senderName: 'Demo Seller – Vaigai Brassware', receiverId: 'CUS-01', receiverName: 'Demo Customer – A. Kumar', receiverPhone: '+91 XXXXX X0117', riderId: 'RID-06', riderName: 'Demo Rider R-06', weightKg: 4.2, packageSize: 'Large', paymentMode: 'COD', codAmountInr: 3100, status: 'IN_TRANSIT', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240126', originCity: 'Chennai', destinationCity: 'Coimbatore', originHub: 'Chennai Origin Hub', destinationHub: 'Coimbatore Destination Hub', senderId: 'SEL-01', senderName: 'Demo Seller – Kaveri Crafts', receiverId: 'CUS-06', receiverName: 'Demo Customer – N. Lakshmi', receiverPhone: '+91 XXXXX X0638', riderId: 'RID-07', riderName: 'Demo Rider R-07', weightKg: 1.1, packageSize: 'Small', paymentMode: 'COD', codAmountInr: 780, status: 'DESTINATION_HUB', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240127', originCity: 'Erode', destinationCity: 'Coimbatore', originHub: 'Coimbatore Destination Hub', destinationHub: 'Coimbatore Destination Hub', senderId: 'SEL-05', senderName: 'Demo Seller – Kongu Organics', receiverId: 'CUS-07', receiverName: 'Demo Customer – K. Vignesh', receiverPhone: '+91 XXXXX X0745', riderId: 'RID-07', riderName: 'Demo Rider R-07', weightKg: 2.0, packageSize: 'Medium', paymentMode: 'COD', codAmountInr: 1120, status: 'DELIVERY_ASSIGNED', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240128', originCity: 'Chennai', destinationCity: 'Coimbatore', originHub: 'Chennai Origin Hub', destinationHub: 'Coimbatore Destination Hub', senderId: 'SEL-04', senderName: 'Demo Seller – Coromandel Roasters', receiverId: 'CUS-01', receiverName: 'Demo Customer – A. Kumar', receiverPhone: '+91 XXXXX X0117', riderId: 'RID-07', riderName: 'Demo Rider R-07', weightKg: 0.8, packageSize: 'Small', paymentMode: 'Prepaid', codAmountInr: 0, status: 'OUT_FOR_DELIVERY', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240129', originCity: 'Coimbatore', destinationCity: 'Madurai', originHub: 'Coimbatore Destination Hub', destinationHub: 'Madurai Regional Hub', senderId: 'SEL-02', senderName: 'Demo Seller – Nilgiri Looms', receiverId: 'CUS-03', receiverName: 'Demo Customer – S. Karthik', receiverPhone: '+91 XXXXX X0319', riderId: 'RID-05', riderName: 'Demo Rider R-05', weightKg: 1.6, packageSize: 'Medium', paymentMode: 'COD', codAmountInr: 1450, status: 'DELIVERED', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240130', originCity: 'Chennai', destinationCity: 'Vellore', originHub: 'Chennai Origin Hub', destinationHub: 'Chennai Origin Hub', senderId: 'SEL-01', senderName: 'Demo Seller – Kaveri Crafts', receiverId: 'CUS-08', receiverName: 'Demo Customer – P. Divya', receiverPhone: '+91 XXXXX X0852', riderId: 'RID-02', riderName: 'Demo Rider R-02', weightKg: 0.5, packageSize: 'Poly Mailer', paymentMode: 'Prepaid', codAmountInr: 0, status: 'DELIVERED', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240131', originCity: 'Madurai', destinationCity: 'Trichy', originHub: 'Madurai Regional Hub', destinationHub: 'Trichy Transit Hub', senderId: 'SEL-03', senderName: 'Demo Seller – Vaigai Brassware', receiverId: 'CUS-05', receiverName: 'Demo Customer – V. Arun', receiverPhone: '+91 XXXXX X0511', riderId: 'RID-06', riderName: 'Demo Rider R-06', weightKg: 2.7, packageSize: 'Large', paymentMode: 'COD', codAmountInr: 2200, status: 'DELIVERED', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240132', originCity: 'Erode', destinationCity: 'Salem', originHub: 'Coimbatore Destination Hub', destinationHub: 'Coimbatore Destination Hub', senderId: 'SEL-05', senderName: 'Demo Seller – Kongu Organics', receiverId: 'CUS-04', receiverName: 'Demo Customer – R. Deepa', receiverPhone: '+91 XXXXX X0422', riderId: 'RID-04', riderName: 'Demo Rider R-04', weightKg: 1.3, packageSize: 'Medium', paymentMode: 'COD', codAmountInr: 840, status: 'DELIVERED', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240133', originCity: 'Coimbatore', destinationCity: 'Tiruppur', originHub: 'Coimbatore Destination Hub', destinationHub: 'Coimbatore Destination Hub', senderId: 'SEL-02', senderName: 'Demo Seller – Nilgiri Looms', receiverId: 'CUS-07', receiverName: 'Demo Customer – K. Vignesh', receiverPhone: '+91 XXXXX X0745', riderId: 'RID-04', riderName: 'Demo Rider R-04', weightKg: 0.7, packageSize: 'Poly Mailer', paymentMode: 'Prepaid', codAmountInr: 0, status: 'DELIVERED', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240134', originCity: 'Chennai', destinationCity: 'Erode', originHub: 'Chennai Origin Hub', destinationHub: 'Coimbatore Destination Hub', senderId: 'SEL-04', senderName: 'Demo Seller – Coromandel Roasters', receiverId: 'CUS-06', receiverName: 'Demo Customer – N. Lakshmi', receiverPhone: '+91 XXXXX X0638', riderId: 'RID-02', riderName: 'Demo Rider R-02', weightKg: 1.1, packageSize: 'Small', paymentMode: 'COD', codAmountInr: 690, status: 'PICKUP_FAILED', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240135', originCity: 'Chennai', destinationCity: 'Coimbatore', originHub: 'Chennai Origin Hub', destinationHub: 'Coimbatore Destination Hub', senderId: 'SEL-01', senderName: 'Demo Seller – Kaveri Crafts', receiverId: 'CUS-01', receiverName: 'Demo Customer – A. Kumar', receiverPhone: '+91 XXXXX X0117', riderId: 'RID-07', riderName: 'Demo Rider R-07', weightKg: 1.9, packageSize: 'Medium', paymentMode: 'COD', codAmountInr: 1380, status: 'DELIVERY_FAILED', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240136', originCity: 'Coimbatore', destinationCity: 'Salem', originHub: 'Coimbatore Destination Hub', destinationHub: 'Coimbatore Destination Hub', senderId: 'SEL-02', senderName: 'Demo Seller – Nilgiri Looms', receiverId: 'CUS-04', receiverName: 'Demo Customer – R. Deepa', receiverPhone: '+91 XXXXX X0422', riderId: 'RID-04', riderName: 'Demo Rider R-04', weightKg: 1.0, packageSize: 'Small', paymentMode: 'Prepaid', codAmountInr: 0, status: 'REATTEMPT', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240137', originCity: 'Madurai', destinationCity: 'Chennai', originHub: 'Madurai Regional Hub', destinationHub: 'Chennai Origin Hub', senderId: 'SEL-03', senderName: 'Demo Seller – Vaigai Brassware', receiverId: 'CUS-02', receiverName: 'Demo Customer – M. Priya', receiverPhone: '+91 XXXXX X0204', riderId: 'RID-05', riderName: 'Demo Rider R-05', weightKg: 2.2, packageSize: 'Medium', paymentMode: 'COD', codAmountInr: 1620, status: 'RETURN_INITIATED', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240138', originCity: 'Erode', destinationCity: 'Vellore', originHub: 'Coimbatore Destination Hub', destinationHub: 'Chennai Origin Hub', senderId: 'SEL-05', senderName: 'Demo Seller – Kongu Organics', receiverId: 'CUS-08', receiverName: 'Demo Customer – P. Divya', receiverPhone: '+91 XXXXX X0852', riderId: 'RID-04', riderName: 'Demo Rider R-04', weightKg: 1.5, packageSize: 'Medium', paymentMode: 'Prepaid', codAmountInr: 0, status: 'RETURNED', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240139', originCity: 'Chennai', destinationCity: 'Coimbatore', originHub: 'Chennai Origin Hub', destinationHub: 'Coimbatore Destination Hub', senderId: 'SEL-03', senderName: 'Demo Seller – Vaigai Brassware', receiverId: 'CUS-06', receiverName: 'Demo Customer – N. Lakshmi', receiverPhone: '+91 XXXXX X0638', riderId: 'RID-03', riderName: 'Demo Rider R-03', weightKg: 3.4, packageSize: 'Large', paymentMode: 'Prepaid', codAmountInr: 0, status: 'DAMAGED', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240140', originCity: 'Chennai', destinationCity: 'Trichy', originHub: 'Chennai Origin Hub', destinationHub: 'Trichy Transit Hub', senderId: 'SEL-04', senderName: 'Demo Seller – Coromandel Roasters', receiverId: 'CUS-05', receiverName: 'Demo Customer – V. Arun', receiverPhone: '+91 XXXXX X0511', riderId: 'RID-06', riderName: 'Demo Rider R-06', weightKg: 0.9, packageSize: 'Small', paymentMode: 'COD', codAmountInr: 890, status: 'LOST', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240141', originCity: 'Coimbatore', destinationCity: 'Chennai', originHub: 'Coimbatore Destination Hub', destinationHub: 'Chennai Origin Hub', senderId: 'SEL-02', senderName: 'Demo Seller – Nilgiri Looms', receiverId: 'CUS-02', receiverName: 'Demo Customer – M. Priya', receiverPhone: '+91 XXXXX X0204', riderId: 'RID-07', riderName: 'Demo Rider R-07', weightKg: 1.7, packageSize: 'Medium', paymentMode: 'COD', codAmountInr: 1520, status: 'OUT_FOR_DELIVERY', expectedDate: BRAND.tbdToken },
  { id: 'AGX-DEMO-240142', originCity: 'Erode', destinationCity: 'Madurai', originHub: 'Coimbatore Destination Hub', destinationHub: 'Madurai Regional Hub', senderId: 'SEL-05', senderName: 'Demo Seller – Kongu Organics', receiverId: 'CUS-03', receiverName: 'Demo Customer – S. Karthik', receiverPhone: '+91 XXXXX X0319', riderId: 'RID-05', riderName: 'Demo Rider R-05', weightKg: 2.1, packageSize: 'Medium', paymentMode: 'Prepaid', codAmountInr: 0, status: 'DELIVERED', expectedDate: BRAND.tbdToken },
];

export const DEMO_TICKETS: DemoSupportTicket[] = [
  { id: 'TKT-901', shipmentId: 'AGX-DEMO-240139', priority: 'High', category: 'Damaged', status: 'Open', assignedAgent: 'Unassigned', summary: 'Outer carton crushed during Chennai Origin Hub transfer.' },
  { id: 'TKT-902', shipmentId: 'AGX-DEMO-240140', priority: 'High', category: 'Lost', status: 'Escalated', assignedAgent: 'Demo Agent – Meera', summary: 'No scan recorded after Trichy Transit Hub unload.' },
  { id: 'TKT-903', shipmentId: 'AGX-DEMO-240135', priority: 'Medium', category: 'Delivery Delay', status: 'Assigned', assignedAgent: 'Demo Agent – Rahul', summary: 'Receiver unavailable; reattempt slot requested.' },
  { id: 'TKT-904', shipmentId: 'AGX-DEMO-240134', priority: 'Medium', category: 'Pickup Retry', status: 'Open', assignedAgent: 'Unassigned', summary: 'Sender warehouse closed at first pickup window.' },
  { id: 'TKT-905', shipmentId: 'AGX-DEMO-240137', priority: 'Low', category: 'Return', status: 'Assigned', assignedAgent: 'Demo Agent – Meera', summary: 'Return-to-origin confirmation requested by seller.' },
  { id: 'TKT-906', shipmentId: 'AGX-DEMO-240129', priority: 'Low', category: 'COD Query', status: 'Resolved', assignedAgent: 'Demo Agent – Rahul', summary: 'COD settlement batch verified against delivery receipt.' },
];

export interface EcosystemRole {
  id: 'customers' | 'sellers' | 'riders' | 'hubs' | 'operations' | 'support';
  title: string;
  oneLiner: string;
  metricLabel: string;
  metricValue: string;
  targetSceneId: string;
  accentColor: string;
}

export function getDemoMetrics() {
  const totalShipments = DEMO_SHIPMENTS.length;
  const deliveredCount = DEMO_SHIPMENTS.filter((s) => s.status === 'DELIVERED').length;
  const inTransitCount = DEMO_SHIPMENTS.filter((s) =>
    ['ORIGIN_HUB', 'SCANNED', 'SORTED', 'DISPATCHED', 'IN_TRANSIT', 'DESTINATION_HUB', 'DELIVERY_ASSIGNED', 'OUT_FOR_DELIVERY'].includes(s.status),
  ).length;
  const exceptionCount = DEMO_SHIPMENTS.filter((s) =>
    ['PICKUP_FAILED', 'DELIVERY_FAILED', 'REATTEMPT', 'RETURN_INITIATED', 'RETURNED', 'DAMAGED', 'LOST'].includes(s.status),
  ).length;
  const openTickets = DEMO_TICKETS.filter((t) => t.status !== 'Resolved').length;
  const totalCodInr = DEMO_SHIPMENTS.reduce((sum, s) => sum + s.codAmountInr, 0);
  const activeRiders = DEMO_RIDERS.filter((r) => r.onDuty).length;

  return {
    totalShipments,
    deliveredCount,
    inTransitCount,
    exceptionCount,
    openTickets,
    totalCodInr,
    activeRiders,
    totalCustomers: DEMO_CUSTOMERS.length,
    totalSellers: DEMO_SELLERS.length,
    totalRiders: DEMO_RIDERS.length,
    totalHubs: DEMO_HUBS.length,
    totalTickets: DEMO_TICKETS.length,
  };
}

export function getEcosystemRoles(): EcosystemRole[] {
  const m = getDemoMetrics();
  return [
    {
      id: 'customers',
      title: 'Customers',
      oneLiner: 'Book parcels, pay COD or prepaid, and follow every scan live.',
      metricLabel: 'Demo customers',
      metricValue: `${m.totalCustomers} profiles`,
      targetSceneId: 's03',
      accentColor: '#FF5A1F',
    },
    {
      id: 'sellers',
      title: 'Sellers',
      oneLiner: 'Upload bulk orders, schedule pickups, approve returns, track COD.',
      metricLabel: 'Demo sellers',
      metricValue: `${m.totalSellers} businesses`,
      targetSceneId: 's05',
      accentColor: '#FFB020',
    },
    {
      id: 'riders',
      title: 'Riders',
      oneLiner: 'Scan pickups, navigate routes, capture OTP proof and COD.',
      metricLabel: 'On-duty riders',
      metricValue: `${m.activeRiders} of ${m.totalRiders}`,
      targetSceneId: 's12',
      accentColor: '#2FBF71',
    },
    {
      id: 'hubs',
      title: 'Hubs',
      oneLiner: 'Receive line-haul loads, sort by lane, seal dispatch manifests.',
      metricLabel: 'Connected hubs',
      metricValue: `${m.totalHubs} hubs`,
      targetSceneId: 's08',
      accentColor: '#3B82F6',
    },
    {
      id: 'operations',
      title: 'Operations',
      oneLiner: 'Balance hub queues, allocate riders, intervene on failed stops.',
      metricLabel: 'Active shipments',
      metricValue: `${m.inTransitCount} moving`,
      targetSceneId: 's07',
      accentColor: '#FF5A1F',
    },
    {
      id: 'support',
      title: 'Support',
      oneLiner: 'Resolve damaged, lost, and delay tickets beside live scan timelines.',
      metricLabel: 'Open tickets',
      metricValue: `${m.openTickets} of ${m.totalTickets}`,
      targetSceneId: 's09',
      accentColor: '#E5484D',
    },
  ];
}
