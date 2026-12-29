import type { InsightArticle } from '../types/advisory';

export const INITIAL_INSIGHTS: InsightArticle[] = [
  {
    id: 'blog-1',
    title: 'Room-Rent Limits & Proportionate Deductions: The Hidden Clause That Shrinks Health Claims',
    category: 'Health Insurance',
    readTime: '4 min read',
    publishedDate: 'November 2026',
    summary:
      'Many policyholders assume a ₹10 Lakh health policy pays every rupee up to ₹10 Lakh. Learn how a 1% room-rent cap triggers proportionate deductions across surgeon fees, diagnostics, and OT charges.',
    keyTakeaways: [
      'If room rent is capped at ₹5,000/day and you choose a ₹10,000/day room, insurers may deduct 50% across the entire hospital bill.',
      'Always prioritise policies with "No Room-Rent Capping" or at least "Single Private AC Room" eligibility.',
      'Review room-rent wording before hospital admission or at renewal time.',
    ],
    featured: true,
  },
  {
    id: 'blog-2',
    title: 'Pure Term Insurance vs. Return-of-Premium Plans: Which Protects Your Family Better?',
    category: 'Term Insurance',
    readTime: '5 min read',
    publishedDate: 'November 2026',
    summary:
      'Return-of-Premium (TROP) plans often cost 2x–3x more than pure term cover for the exact same sum assured. See how separating pure term cover and monthly SIPs creates stronger protection.',
    keyTakeaways: [
      'Pure term insurance keeps premiums low so you can afford an adequate ₹1 Cr–₹2 Cr+ cover early.',
      'Investing the premium difference in a disciplined monthly SIP builds inflation-beating wealth.',
      'Choose policy coverage up to age 60–65 rather than paying extra for whole-life cover.',
    ],
    featured: true,
  },
  {
    id: 'blog-3',
    title: 'Emergency Hospitalisation Checklist: 5 Documents to Keep Ready for Smooth Cashless Pre-Auth',
    category: 'Claims',
    readTime: '3 min read',
    publishedDate: 'December 2026',
    summary:
      'During an urgent hospital admission, missing KYC or incomplete doctor notes can delay cashless pre-authorisation. Keep this checklist handy for your family.',
    keyTakeaways: [
      'Policy copy / e-health card + Government photo ID (Aadhaar / PAN) of the patient.',
      'First consultation prescription and diagnostic reports advising indoor hospitalisation.',
      'Accurate medical history disclosure aligned with your original policy proposal.',
    ],
    featured: true,
  },
  {
    id: 'blog-4',
    title: 'Buying Health Insurance for Parents Above 55: Waiting Periods & Co-Pay Trade-Offs',
    category: 'Health Insurance',
    readTime: '4 min read',
    publishedDate: 'October 2026',
    summary:
      'Insuring senior parents requires balancing pre-existing disease (PED) waiting periods, co-payment clauses, and local network hospital access.',
    keyTakeaways: [
      'Keep parents on a dedicated policy separate from younger family members so age-based renewals stay predictable.',
      'Compare 2-year vs. 3-year PED waiting periods and optional co-pay waiver riders.',
      'Disclose hypertension, diabetes, or past surgeries completely during underwriting.',
    ],
  },
];

export interface AdvisoryServiceItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  deliverables: string[];
  enquiryInterest: 'Health Insurance' | 'Term Insurance' | 'Claim Assistance' | 'SIP Financial Planning' | 'Policy Review';
  bookingCategory?: 'Health' | 'Term' | 'SIP';
}

export const ADVISORY_SERVICES: AdvisoryServiceItem[] = [
  {
    id: 'srv-health',
    title: 'Family & Individual Health Insurance Planning',
    badge: 'Medical Cover',
    description:
      'Structured shortlisting of comprehensive health plans for individuals, young families, and senior parents without hidden room-rent traps.',
    deliverables: [
      'Family Floater & Individual Cover Sizing',
      "Parents' & Senior Citizen Plan Comparison",
      'Waiting Period & Exclusion Walkthrough',
    ],
    enquiryInterest: 'Health Insurance',
    bookingCategory: 'Health',
  },
  {
    id: 'srv-term',
    title: 'Term Life Insurance & Family Income Protection',
    badge: 'Life Protection',
    description:
      'Calculate the right life cover for your dependents, evaluate riders objectively, and structure payouts for long-term family security.',
    deliverables: [
      'Human Life Value & Liability Assessment',
      'Rider Selection (Critical Illness & Waiver of Premium)',
      'MWP Act & Nominee Structuring Guidance',
    ],
    enquiryInterest: 'Term Insurance',
    bookingCategory: 'Term',
  },
  {
    id: 'srv-audit',
    title: 'Existing Policy Portfolio Review',
    badge: 'Second Opinion',
    description:
      'Already own health or life policies? Get an unbiased clause-by-clause check to identify sub-limits, under-insurance, or porting options.',
    deliverables: [
      'Sub-Limit & Co-Pay Gap Identification',
      'Inflation-Adjusted Sum Insured Check',
      'Pre-Renewal & Portability Guidance',
    ],
    enquiryInterest: 'Policy Review',
    bookingCategory: 'Health',
  },
  {
    id: 'srv-claims',
    title: 'Dedicated Claim Documentation & Follow-Up Guidance',
    badge: 'Claim Desk',
    description:
      'Step-by-step procedural assistance during emergency hospitalisations, cashless pre-authorisations, reimbursements, and claim rejection queries.',
    deliverables: [
      'Pre-Auth & Reimbursement Checklist',
      'Insurer / TPA Query Response Guidance',
      'Grievance Escalation Support (Insurer Decisions Apply)',
    ],
    enquiryInterest: 'Claim Assistance',
  },
  {
    id: 'srv-sip',
    title: 'SIP & Goal-Based Financial Planning Discussion',
    badge: 'Wealth Discipline',
    description:
      'Align systematic monthly investments (SIPs) alongside your core insurance shield for retirement, child education, and long-term milestones.',
    deliverables: [
      'Protection-First Financial Framework',
      'Monthly SIP Goal Mapping Discussion',
      'Long-Term Horizon & Risk Alignment',
    ],
    enquiryInterest: 'SIP Financial Planning',
    bookingCategory: 'SIP',
  },
];
