export const brand = {
  name: "EKATRIT",
  tagline: "Har Haath, Ek Saath.",
  trust: "Ekatrit Welfare Trust",
};

export const officer = {
  name: "Vikram Sharma",
  rank: "Police Inspector",
  badgeNo: "MH-PI-48213",
  department: "Maharashtra Police",
  station: "Colaba Police Station, Mumbai",
  memberSince: "Apr 2025",
  joinedMonths: 14,
  bloodGroup: "B+",
  emergencyContact: "+91 98204 41120",
  idStatus: "Verified" as const,
  idVerifiedOn: "14 Apr 2025",
};

export const fund = {
  corpusCrore: 214.6,
  officersProtected: 892450,
  verifiedMembers: 892450,
  familiesSupported: 137,
  payoutLakh: 50,
  payoutAmount: 5000000,
  activeCases: 3,
  lifetimeContribution: 1042,
};

/** Contribution is NOT fixed. It is derived each month:
 *  (payout per case x active verified cases) / verified members. */
export const contributionModel = {
  payoutPerCase: fund.payoutAmount,
  activeCases: fund.activeCases,
  verifiedMembers: fund.verifiedMembers,
  get thisMonth() {
    return Math.ceil((this.payoutPerCase * this.activeCases) / this.verifiedMembers);
  },
  lastMonth: 11,
  lowest: 6,
  highest: 24,
};

export const caseStats = {
  month: "August 2026",
  new: 4,
  pending: 2,
  approved: 3,
  completed: 128,
};

export type Nominee = {
  id: string;
  name: string;
  relation: string;
  phone: string;
  initials: string;
  verified: boolean;
  receivesPayout: boolean;
};

export const nominees: Nominee[] = [
  {
    id: "n1",
    name: "Anjali Sharma",
    relation: "Spouse",
    phone: "+91 98204 41120",
    initials: "AS",
    verified: true,
    receivesPayout: true,
  },
  {
    id: "n2",
    name: "Ira Sharma",
    relation: "Daughter",
    phone: "+91 90045 22781",
    initials: "IS",
    verified: true,
    receivesPayout: false,
  },
  {
    id: "n3",
    name: "Kamla Devi",
    relation: "Mother",
    phone: "+91 93216 77410",
    initials: "KD",
    verified: false,
    receivesPayout: false,
  },
];

export const coverRules = {
  graceDays: 15,
  settleDays: 21,
  trusteeDays: 7,
};

export const prototype = {
  live: false,
  helpline: "011-4100-0000",
  familyCode: "EK-FAM-4412",
};

export type ActiveCase = {
  id: string;
  officer: string;
  rank: string;
  unit: string;
  incident: string;
  date: string;
  amount: number;
  perMemberShare: number;
  status: "Collecting" | "Approved" | "Disbursed";
  nominee: {
    name: string;
    relation: string;
    phone: string;
    idMasked: string;
    verifiedOn: string;
    bank: string;
    accountMasked: string;
    ifscMasked: string;
    branch: string;
  };
};

export const activeCases: ActiveCase[] = [
  {
    id: "EK-2026-0841",
    officer: "HC Ramesh Yadav",
    rank: "Head Constable",
    unit: "Bihar Police · Patna",
    incident: "Line of duty · Anti-dacoity operation",
    date: "09 Aug 2026",
    amount: 5000000,
    perMemberShare: 6,
    status: "Collecting",
    nominee: {
      name: "Sunita Yadav",
      relation: "Spouse",
      phone: "+91 90xxx xx412",
      idMasked: "XXXX XXXX 7741",
      verifiedOn: "11 Aug 2026",
      bank: "State Bank of India",
      accountMasked: "XXXXXX8842",
      ifscMasked: "SBIN0XXX219",
      branch: "Patna Main Branch",
    },
  },
  {
    id: "EK-2026-0839",
    officer: "SI Meera Nair",
    rank: "Sub-Inspector",
    unit: "Kerala Police · Kochi",
    incident: "Line of duty · Flood rescue",
    date: "02 Aug 2026",
    amount: 5000000,
    perMemberShare: 6,
    status: "Approved",
    nominee: {
      name: "Rajan Nair",
      relation: "Spouse",
      phone: "+91 94xxx xx108",
      idMasked: "XXXX XXXX 2290",
      verifiedOn: "05 Aug 2026",
      bank: "Federal Bank",
      accountMasked: "XXXXXX1176",
      ifscMasked: "FDRL0XXX882",
      branch: "Kochi Marine Drive",
    },
  },
  {
    id: "EK-2026-0836",
    officer: "Const. Jaspreet Singh",
    rank: "Constable",
    unit: "Punjab Police · Ludhiana",
    incident: "Line of duty · Highway patrol",
    date: "27 Jul 2026",
    amount: 5000000,
    perMemberShare: 6,
    status: "Disbursed",
    nominee: {
      name: "Harpreet Kaur",
      relation: "Spouse",
      phone: "+91 98xxx xx330",
      idMasked: "XXXX XXXX 5518",
      verifiedOn: "29 Jul 2026",
      bank: "Punjab National Bank",
      accountMasked: "XXXXXX4409",
      ifscMasked: "PUNB0XXX551",
      branch: "Ludhiana Civil Lines",
    },
  },
];

export const payments = [
  { id: "p1", month: "August 2026", date: "02 Aug 2026", amount: 18, cases: 3, method: "UPI · HDFC ****4412", status: "Paid" },
  { id: "p2", month: "July 2026", date: "02 Jul 2026", amount: 11, cases: 2, method: "UPI · HDFC ****4412", status: "Paid" },
  { id: "p3", month: "June 2026", date: "02 Jun 2026", amount: 6, cases: 1, method: "UPI · HDFC ****4412", status: "Paid" },
  { id: "p4", month: "May 2026", date: "02 May 2026", amount: 24, cases: 4, method: "Auto-debit", status: "Paid" },
  { id: "p5", month: "April 2026", date: "02 Apr 2026", amount: 12, cases: 2, method: "Auto-debit", status: "Paid" },
  { id: "p6", month: "March 2026", date: "02 Mar 2026", amount: 6, cases: 1, method: "Auto-debit", status: "Paid" },
];

export const streak = Array.from({ length: 18 }, (_, i) => ({
  month: i,
  paid: i > 3,
}));

/** Quiet service-book ledger — not a streak game. */
export const ledger = [
  { month: "Mar", paid: true },
  { month: "Apr", paid: true },
  { month: "May", paid: true },
  { month: "Jun", paid: true },
  { month: "Jul", paid: true },
  { month: "Aug", paid: false },
];

export const trustees = [
  {
    name: "To be appointed",
    role: "Chair, Ekatrit Welfare Trust",
    note: "Named trustees, photographs and ranks will be published before any live debit.",
  },
  {
    name: "To be appointed",
    role: "Trustee · serving officer",
    note: "One seat reserved for a serving member elected by the corpus.",
  },
  {
    name: "To be appointed",
    role: "Independent trustee",
    note: "One seat reserved for a retired officer or public auditor.",
  },
];

export const escrowNote =
  "Proposed: member contributions sit in a designated trust account. No live bank or escrow is connected in this prototype.";

export const memoriam = [
  { id: "m1", name: "HC Ramesh Yadav", unit: "Bihar Police", year: "2026", note: "Nominee received ₹50,00,000" },
  { id: "m2", name: "SI Meera Nair", unit: "Kerala Police", year: "2026", note: "Nominee received ₹50,00,000" },
  { id: "m3", name: "Const. Jaspreet Singh", unit: "Punjab Police", year: "2025", note: "Nominee received ₹50,00,000" },
];

export const claimStages = [
  { key: "submitted", label: "Claim submitted", time: "12 Aug 2026 · 10:24" },
  { key: "verification", label: "Nominee & bank verification", time: "13 Aug 2026 · 09:10" },
  { key: "approved", label: "Approved by trustees", time: "18 Aug 2026 · 16:40" },
  { key: "disbursed", label: "Transferred to verified nominee", time: "Expected 24 Aug 2026" },
];

export const idVerificationSteps = [
  {
    key: "service",
    title: "Service number",
    body: "Enter your badge / service number and your state police department.",
  },
  {
    key: "hrms",
    title: "HRMS record match",
    body: "Ekatrit matches the number against your state police HRMS roster in real time.",
  },
  {
    key: "document",
    title: "Police ID upload",
    body: "Capture the front of your departmental ID card. OCR reads name, rank and PIS number.",
  },
  {
    key: "biometric",
    title: "Live selfie match",
    body: "A liveness selfie is matched with the photo on your service record.",
  },
  {
    key: "approval",
    title: "Nodal officer approval",
    body: "Your unit's nodal officer counter-approves. Membership goes live the same day.",
  },
];

export const notifications = [
  {
    date: "Today",
    items: [
      { id: "a1", type: "claim" as const, title: "Case EK-2026-0841 approved", body: "₹50,00,000 will be transferred directly to the verified nominee's bank account." },
      { id: "a2", type: "payment" as const, title: "₹18 contribution received", body: "August 2026 contribution — 3 active cases across 8.92 lakh verified members." },
    ],
  },
  {
    date: "This week",
    items: [
      { id: "b1", type: "announce" as const, title: "Corpus crosses ₹214 crore", body: "8.92 lakh officers now covered under Ekatrit." },
      { id: "b2", type: "family" as const, title: "Nominee details verified", body: "Anjali Sharma's Aadhaar and bank account verification completed." },
    ],
  },
];

export const ranks = ["Constable", "Head Constable", "Assistant Sub-Inspector", "Sub-Inspector", "Police Inspector", "DySP / ACP", "Superintendent"];

/** Shown under the State Police group in officer registration / ID verification. */
export const statePolice = [
  "Madhya Pradesh Police",
  "Uttar Pradesh Police",
  "Maharashtra Police",
  "Delhi Police",
  "Punjab Police",
  "Kerala Police",
  "Bihar Police",
  "Tamil Nadu Police",
  "Karnataka Police",
];

export const states = statePolice;

export const relations = ["Spouse", "Son", "Daughter", "Mother", "Father", "Sibling"];

export const faqs = [
  { q: "Who is eligible to join Ekatrit?", a: "Any serving officer of a state or central police organisation with a valid service number, verified through police ID verification, may register." },
  { q: "How much do I contribute each month?", a: "There is no fixed amount. Each month's contribution is the total approved payout divided by the number of verified members — typically ₹6 to ₹24." },
  { q: "Who receives the approved amount?", a: "The full approved amount is transferred directly to the registered and verified nominee's bank account. Ekatrit never decides how it is shared within the family." },
  { q: "How quickly is a case settled?", a: "Verified cases are placed before the trustee board within 7 working days and transferred within 21 days." },
];

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
