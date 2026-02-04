// Mock Tender Data
export interface Tender {
  id: string;
  title: string;
  tenderId: string;
  department: string;
  category: string;
  estimatedValue: number;
  purchaseCost: number;
  deadline: string;
  auctionType: 'Open Bid' | 'Reverse Auction' | 'Sealed Bid' | 'Two-Stage';
  status: 'Active' | 'Upcoming' | 'Closed' | 'Awarded';
  location: string;
  description: string;
  pointsEarned: number;
  redeemableWithPoints: boolean;
  pointsCost?: number;
  documents: string[];
  publishedDate: string;
  currentBids?: number;
  lowestBid?: number;
  featured?: boolean;
}

export const mockTenders: Tender[] = [
  {
    id: '1',
    title: 'Construction of 4-Lane Highway - Delhi to Jaipur (Phase 2)',
    tenderId: 'NHAI/2026/HW/001',
    department: 'National Highway Authority of India',
    category: 'Infrastructure',
    estimatedValue: 45000000000,
    purchaseCost: 50000,
    deadline: '2026-03-15T23:59:59',
    auctionType: 'Reverse Auction',
    status: 'Active',
    location: 'Delhi, Haryana, Rajasthan',
    description: 'Construction of a 4-lane highway connecting Delhi to Jaipur, including 6 flyovers, 12 underpasses, and complete signage system. Includes 5-year maintenance contract.',
    pointsEarned: 500,
    redeemableWithPoints: false,
    documents: ['Technical Specs.pdf', 'Bill of Quantities.xlsx', 'Site Plan.dwg'],
    publishedDate: '2026-01-15T10:00:00',
    currentBids: 45,
    lowestBid: 42500000000,
    featured: true,
  },
  {
    id: '2',
    title: 'Supply of 10,000 Desktop Computers for Government Schools',
    tenderId: 'EDU/2026/IT/045',
    department: 'Ministry of Education',
    category: 'IT & Electronics',
    estimatedValue: 500000000,
    purchaseCost: 15000,
    deadline: '2026-02-20T17:00:00',
    auctionType: 'Open Bid',
    status: 'Active',
    location: 'Pan India',
    description: 'Procurement of 10,000 desktop computers with minimum specifications: Intel i5, 8GB RAM, 512GB SSD, 21.5" monitor. Includes 3-year warranty and on-site support.',
    pointsEarned: 150,
    redeemableWithPoints: false,
    documents: ['Technical Requirements.pdf', 'Terms & Conditions.pdf'],
    publishedDate: '2026-01-10T09:00:00',
    currentBids: 23,
    lowestBid: 480000000,
    featured: true,
  },
  {
    id: '3',
    title: 'Development of Smart City Command & Control Center',
    tenderId: 'SMART/2026/DEV/012',
    department: 'Smart Cities Mission',
    category: 'IT & Technology',
    estimatedValue: 2500000000,
    purchaseCost: 25000,
    deadline: '2026-03-01T23:59:59',
    auctionType: 'Two-Stage',
    status: 'Active',
    location: 'Pune, Maharashtra',
    description: 'Design, development, and implementation of integrated command and control center including IoT sensors, AI-powered analytics, 24x7 monitoring systems, and mobile app.',
    pointsEarned: 250,
    redeemableWithPoints: false,
    documents: ['RFP.pdf', 'Technical Specifications.pdf', 'SLA Requirements.pdf'],
    publishedDate: '2026-01-05T10:00:00',
    currentBids: 18,
    lowestBid: 2350000000,
  },
  {
    id: '4',
    title: 'Medical Equipment Supply for District Hospitals (50 Units)',
    tenderId: 'HEALTH/2026/MED/089',
    department: 'Ministry of Health & Family Welfare',
    category: 'Healthcare',
    estimatedValue: 800000000,
    purchaseCost: 20000,
    deadline: '2026-02-28T18:00:00',
    auctionType: 'Open Bid',
    status: 'Active',
    location: 'Uttar Pradesh',
    description: 'Supply, installation, and commissioning of medical equipment including MRI machines, CT scanners, ventilators, and diagnostic equipment for 50 district hospitals.',
    pointsEarned: 200,
    redeemableWithPoints: false,
    documents: ['Equipment List.xlsx', 'Technical Specs.pdf', 'Installation Guidelines.pdf'],
    publishedDate: '2026-01-08T11:00:00',
    currentBids: 31,
    lowestBid: 785000000,
  },
  {
    id: '5',
    title: 'Solar Power Plant Installation - 100 MW',
    tenderId: 'ENERGY/2026/SOL/034',
    department: 'Ministry of New & Renewable Energy',
    category: 'Energy',
    estimatedValue: 6000000000,
    purchaseCost: 40000,
    deadline: '2026-04-10T23:59:59',
    auctionType: 'Reverse Auction',
    status: 'Active',
    location: 'Rajasthan',
    description: '100 MW solar power plant with battery storage system. Includes land development, installation, grid connectivity, and 25-year O&M contract.',
    pointsEarned: 400,
    redeemableWithPoints: false,
    documents: ['Project Report.pdf', 'Site Survey.pdf', 'Grid Connection Specs.pdf'],
    publishedDate: '2026-01-12T10:00:00',
    currentBids: 28,
    lowestBid: 5700000000,
    featured: true,
  },
  {
    id: '6',
    title: 'Railway Station Modernization - Tier 2 Cities (15 Stations)',
    tenderId: 'RAIL/2026/MOD/021',
    department: 'Indian Railways',
    category: 'Infrastructure',
    estimatedValue: 3500000000,
    purchaseCost: 35000,
    deadline: '2026-03-25T23:59:59',
    auctionType: 'Two-Stage',
    status: 'Upcoming',
    location: 'Multiple States',
    description: 'Complete modernization of 15 railway stations including waiting halls, platforms, LED displays, escalators, elevators, and commercial area development.',
    pointsEarned: 350,
    redeemableWithPoints: false,
    documents: ['Station List.pdf', 'Design Guidelines.pdf', 'Budget Breakdown.xlsx'],
    publishedDate: '2026-01-18T09:00:00',
  },
  {
    id: '7',
    title: 'Waste Management System for Smart Cities (3 Cities)',
    tenderId: 'ENV/2026/WST/056',
    department: 'Ministry of Environment',
    category: 'Environment',
    estimatedValue: 1200000000,
    purchaseCost: 18000,
    deadline: '2026-02-25T17:00:00',
    auctionType: 'Open Bid',
    status: 'Active',
    location: 'Indore, Surat, Bhopal',
    description: 'Integrated waste management solution including collection vehicles, processing plants, recycling facilities, and waste-to-energy conversion systems.',
    pointsEarned: 180,
    redeemableWithPoints: true,
    pointsCost: 5000,
    documents: ['Project Details.pdf', 'Environmental Clearance.pdf'],
    publishedDate: '2026-01-14T10:00:00',
    currentBids: 19,
    lowestBid: 1150000000,
  },
  {
    id: '8',
    title: 'E-Governance Platform Development for State Government',
    tenderId: 'IT/2026/GOV/078',
    department: 'National e-Governance Division',
    category: 'IT & Technology',
    estimatedValue: 900000000,
    purchaseCost: 22000,
    deadline: '2026-03-05T23:59:59',
    auctionType: 'Two-Stage',
    status: 'Active',
    location: 'Karnataka',
    description: 'Development of comprehensive e-governance platform with citizen services portal, mobile app, backend systems, and integration with existing government databases.',
    pointsEarned: 220,
    redeemableWithPoints: true,
    pointsCost: 8000,
    documents: ['RFP Document.pdf', 'System Architecture.pdf', 'API Specifications.pdf'],
    publishedDate: '2026-01-16T10:00:00',
    currentBids: 14,
    lowestBid: 880000000,
  },
];

// Mock Transaction Data
export interface Transaction {
  id: string;
  type: 'purchase' | 'bid' | 'refund' | 'points_redemption' | 'points_earned';
  tenderId: string;
  tenderTitle: string;
  amount?: number;
  points?: number;
  date: string;
  status: 'completed' | 'pending' | 'failed';
}

export const mockTransactions: Transaction[] = [
  {
    id: 'txn1',
    type: 'purchase',
    tenderId: '1',
    tenderTitle: 'Construction of 4-Lane Highway',
    amount: 50000,
    points: 500,
    date: '2026-02-01T14:30:00',
    status: 'completed',
  },
  {
    id: 'txn2',
    type: 'bid',
    tenderId: '2',
    tenderTitle: 'Supply of Desktop Computers',
    amount: 480000000,
    date: '2026-01-28T11:20:00',
    status: 'completed',
  },
  {
    id: 'txn3',
    type: 'points_earned',
    tenderId: '3',
    tenderTitle: 'Smart City Command Center',
    points: 250,
    date: '2026-01-25T09:15:00',
    status: 'completed',
  },
  {
    id: 'txn4',
    type: 'purchase',
    tenderId: '4',
    tenderTitle: 'Medical Equipment Supply',
    amount: 20000,
    points: 200,
    date: '2026-01-22T16:45:00',
    status: 'completed',
  },
];

// Mock Analytics Data
export const mockAnalyticsData = {
  spendingOverTime: [
    { month: 'Aug', amount: 2500000 },
    { month: 'Sep', amount: 3200000 },
    { month: 'Oct', amount: 2800000 },
    { month: 'Nov', amount: 4100000 },
    { month: 'Dec', amount: 3600000 },
    { month: 'Jan', amount: 5200000 },
  ],
  tendersActivity: [
    { month: 'Aug', purchased: 12, won: 5 },
    { month: 'Sep', purchased: 15, won: 7 },
    { month: 'Oct', purchased: 10, won: 4 },
    { month: 'Nov', purchased: 18, won: 8 },
    { month: 'Dec', purchased: 14, won: 6 },
    { month: 'Jan', purchased: 20, won: 9 },
  ],
  categoryDistribution: [
    { category: 'Infrastructure', value: 45, count: 12 },
    { category: 'IT & Technology', value: 25, count: 8 },
    { category: 'Healthcare', value: 15, count: 5 },
    { category: 'Energy', value: 10, count: 3 },
    { category: 'Environment', value: 5, count: 2 },
  ],
};

// Tier Benefits
export const tierBenefits = {
  Bronze: {
    minPoints: 0,
    discount: 0,
    earlyAccess: false,
    pointsMultiplier: 1,
    color: 'from-amber-600 to-amber-700',
  },
  Silver: {
    minPoints: 1000,
    discount: 5,
    earlyAccess: false,
    pointsMultiplier: 1.2,
    color: 'from-gray-400 to-gray-500',
  },
  Gold: {
    minPoints: 5000,
    discount: 10,
    earlyAccess: true,
    pointsMultiplier: 1.5,
    color: 'from-yellow-400 to-yellow-600',
  },
  Platinum: {
    minPoints: 15000,
    discount: 15,
    earlyAccess: true,
    pointsMultiplier: 2,
    color: 'from-purple-400 to-purple-600',
  },
};

// Points Formula: ₹1000 spent = 1 point
export const calculatePoints = (amountSpent: number): number => {
  return Math.floor(amountSpent / 1000);
};

export const getTierFromPoints = (points: number): 'Bronze' | 'Silver' | 'Gold' | 'Platinum' => {
  if (points >= 15000) return 'Platinum';
  if (points >= 5000) return 'Gold';
  if (points >= 1000) return 'Silver';
  return 'Bronze';
};
