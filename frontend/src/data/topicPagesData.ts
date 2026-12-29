import { EXTENDED_TOPIC_PAGES } from './topicPagesExtended';

export type TopicCategory = 'Health Insurance' | 'Term Insurance' | 'Claims';

export interface TopicTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface TopicSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: TopicTable;
  callout?: {
    title: string;
    body: string;
  };
}

export interface TopicFaq {
  question: string;
  answer: string;
}

export interface TopicPageContent {
  slug: string;
  category: TopicCategory;
  navKey: 'health' | 'term' | 'claims';
  bookingCategory?: 'Health' | 'Term' | 'SIP';
  eyebrow: string;
  title: string;
  subtitle: string;
  readTime: string;
  updatedAt: string;
  calculatorType?: 'health' | 'term';
  keyTakeaways: string[];
  sections: TopicSection[];
  faqs: TopicFaq[];
  relatedSlugs: string[];
}

export const TOPIC_PAGES: Record<string, TopicPageContent> = {
  'why-health-insurance': {
    slug: 'why-health-insurance',
    category: 'Health Insurance',
    navKey: 'health',
    bookingCategory: 'Health',
    eyebrow: 'WHY HEALTH INSURANCE',
    title: 'Why Every Indian Family Needs Dedicated Health Insurance',
    subtitle:
      'Medical inflation in India rises 12%–14% annually—far faster than salary growth or FD returns. A single ICU or surgical stay can wipe out years of SIPs unless your family has the right health cover.',
    readTime: '6 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'A 5-day metro hospitalisation for cardiac or orthopaedic surgery routinely costs ₹6L–₹12L+.',
      'Employer corporate group cover ends when you switch jobs or retire—and often carries room-rent or co-pay limits.',
      'Buying a personal family floater early lets you serve 2–3 year waiting periods while you are healthy.',
    ],
    sections: [
      {
        id: 'medical-inflation',
        heading: 'The Real Cost of Hospitalisation in India',
        paragraphs: [
          'Hospitalisation costs in metro and tier-2 cities have doubled roughly every 6 years due to advanced diagnostics, consumables, and specialist fees.',
          'Without personal health insurance, families are forced to liquidate emergency funds, break mutual fund SIPs, or take high-interest loans during a medical crisis.',
        ],
        table: {
          title: 'Typical Hospitalisation Costs by City Tier (2026 Estimates)',
          headers: ['Procedure / Condition', 'Tier-2 City', 'Metro Hospital (Private Room)'],
          rows: [
            ['Dengue / Severe Infection (4-day stay)', '₹65,000 – ₹1.1L', '₹1.2L – ₹2.2L'],
            ['Knee Replacement / Major Orthopaedic', '₹2.5L – ₹4L', '₹4.5L – ₹7.5L'],
            ['Cardiac Angioplasty / Bypass', '₹3.5L – ₹5.5L', '₹6L – ₹12L+'],
            ['Cancer Chemotherapy & Surgery (Multi-cycle)', '₹6L – ₹10L', '₹12L – ₹25L+'],
          ],
        },
      },
      {
        id: 'corporate-cover-gaps',
        heading: 'Why Corporate Group Insurance Is Not Enough',
        paragraphs: [
          'Most salaried professionals rely solely on their employer’s ₹3L–₹5L group mediclaim. While convenient, corporate policies carry structural risks:',
        ],
        bullets: [
          'Coverage stops immediately if you change jobs, take a sabbatical, or start a business.',
          'Group policies frequently enforce 1% room-rent caps, disease-wise sub-limits, or parent co-payments.',
          'If you develop diabetes, hypertension, or thyroid issues at 38, buying a fresh personal policy later triggers 2–3 year pre-existing waiting periods.',
        ],
      },
      {
        id: 'ideal-cover-tiers',
        heading: 'How Much Cover Should You Target?',
        paragraphs: [
          'Rather than picking the cheapest ₹5L plan, size your cover for your city tier and family structure. You can combine a clean ₹10L–₹15L base policy with a Super Top-Up if needed.',
        ],
        table: {
          title: 'Recommended Health Cover Tiers',
          headers: ['Family Stage', 'Metro Cities', 'Tier-2 / Tier-3 Cities'],
          rows: [
            ['Young Individual (22–30 yrs)', '₹10 Lakh', '₹7.5 Lakh – ₹10 Lakh'],
            ['Couple + Kids (Family Floater)', '₹15 Lakh – ₹25 Lakh', '₹10 Lakh – ₹15 Lakh'],
            ['Parents (55+ yrs, Separate Policy)', '₹10 Lakh – ₹15 Lakh', '₹7.5 Lakh – ₹10 Lakh'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Should I include my parents in my own family floater?',
        answer:
          'Usually no. Floater premiums are priced based on the eldest member’s age. Keeping parents on a separate senior/parent policy keeps your own family’s renewal affordable and preserves your No Claim Bonus.',
      },
      {
        question: 'Can I buy health insurance if I already have corporate cover?',
        answer:
          'Yes, and it is strongly recommended. You can use corporate cover for minor claims while keeping your personal policy’s No Claim Bonus intact and serving waiting periods early.',
      },
    ],
    relatedSlugs: ['health-insurance-guide', 'health-coverage-calculator', 'room-rent-limits'],
  },

  'health-insurance-guide': {
    slug: 'health-insurance-guide',
    category: 'Health Insurance',
    navKey: 'health',
    bookingCategory: 'Health',
    eyebrow: 'THE COMPLETE PLAYBOOK',
    title: 'Complete Health Insurance Buying Checklist (2026)',
    subtitle:
      'Learn the 5 non-negotiable policy features to check before buying or porting any health plan—so you never face surprise proportionate deductions at claim time.',
    readTime: '8 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Insist on "No Room-Rent Capping" (or at least Single Private AC Room) to prevent proportionate bill deductions.',
      'Check consumables coverage (gloves, PPE, surgical kits), which otherwise eat 10%–15% of hospital bills.',
      'Disclose every past medication, surgery, or diagnostic test honestly on the proposal form.',
    ],
    sections: [
      {
        id: 'five-questions',
        heading: '5 Questions to Ask Before Shortlisting Any Plan',
        paragraphs: [
          'Two health plans with the exact same ₹10 Lakh sum insured can behave very differently inside a hospital. Always evaluate the policy wording across these five checkpoints:',
        ],
        bullets: [
          '1. Is there any room-rent or ICU sub-limit?',
          '2. Are non-medical consumables covered via a rider or built-in benefit?',
          '3. Does the policy offer unlimited or 100% restoration for unrelated/related illnesses?',
          '4. Are there mandatory co-payments or disease-wise caps (e.g., cataract, knee replacement)?',
          '5. How many network hospitals near your home offer direct cashless admission?',
        ],
      },
      {
        id: 'base-vs-super-topup',
        heading: 'Base Policy vs Super Top-Up: When to Combine',
        paragraphs: [
          'If a ₹25L base policy feels expensive, pairing a ₹10L clean base plan with a ₹15L–₹25L Super Top-Up (with a ₹10L aggregate deductible) gives strong catastrophic protection at a lower annual premium.',
        ],
        table: {
          title: 'Base Policy vs Super Top-Up Comparison',
          headers: ['Feature', 'Base Health Policy', 'Super Top-Up Plan'],
          rows: [
            ['Pays from Rupee 1?', 'Yes (after deductible = ₹0)', 'Only after total annual bills cross deductible'],
            ['Best Used For', 'First ₹10L–₹15L of annual bills', 'Large ICU / multi-hospitalisation bills'],
            ['Cost per Lakh of Cover', 'Standard', 'Significantly lower'],
          ],
        },
      },
      {
        id: 'common-mistakes',
        heading: 'Critical Mistakes to Avoid',
        paragraphs: [
          'Most claim rejections happen not because of the insurer, but because of rushed buying decisions or incomplete disclosures at proposal time.',
        ],
        bullets: [
          'Hiding blood pressure, diabetes, or thyroid medication to save on underwriting loading.',
          'Buying a policy purely because it has the lowest Year-1 premium.',
          'Ignoring pre- and post-hospitalisation window days (look for 60 days pre / 180 days post).',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is proportionate deduction in health insurance?',
        answer:
          'If your plan caps room rent at ₹5,000/day and you pick a ₹10,000/day room, the insurer can cut 50% across surgeon fees, OT charges, and diagnostics—not just the room difference.',
      },
      {
        question: 'Can I port my existing health policy without losing waiting periods?',
        answer:
          'Yes. Under IRDAI portability rules, you can request porting 45–60 days before your renewal date and carry forward served waiting period credits.',
      },
    ],
    relatedSlugs: ['why-health-insurance', 'health-coverage-calculator', 'waiting-periods-explained'],
  },

  'health-coverage-calculator': {
    slug: 'health-coverage-calculator',
    category: 'Health Insurance',
    navKey: 'health',
    bookingCategory: 'Health',
    eyebrow: 'HEALTH COVERAGE CALCULATOR',
    title: 'How Much Health Insurance Cover Do You Need?',
    subtitle:
      'Estimate an appropriate family health cover based on your city tier, family size, parent age profile, and existing employer cover.',
    readTime: 'Interactive Tool',
    updatedAt: 'December 2026',
    calculatorType: 'health',
    keyTakeaways: [
      'Metro families should anchor at ₹15L–₹25L+ due to private hospital tariffs.',
      'Adding senior parents into the same floater spikes premiums—evaluate a separate policy for parents 55+.',
      'Use this estimate as a starting point, then fine-tune with Money Prabha in a 1:1 call.',
    ],
    sections: [
      {
        id: 'how-sizing-works',
        heading: 'How We Size Your Family Health Cover',
        paragraphs: [
          'A practical sum insured accounts for your city’s surgical costs, the number of members sharing a floater, and 5–7 years of medical inflation.',
        ],
        table: {
          title: 'Quick Age & City Reference Table',
          headers: ['Profile', 'Recommended Cover', 'Suggested Structure'],
          rows: [
            ['Single Adult (22–32 yrs)', '₹10 Lakh', 'Clean Individual Base Plan'],
            ['Young Family (Couple + 1–2 Kids)', '₹15 Lakh – ₹25 Lakh', 'Family Floater (No Room Cap)'],
            ['Senior Parents (60+ yrs)', '₹10 Lakh – ₹15 Lakh', 'Dedicated Senior Policy'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Is ₹5 Lakh cover enough in a metro city?',
        answer:
          'For a single major surgery or ICU stay in Mumbai, Delhi NCR, or Bengaluru, ₹5 Lakh is often exhausted quickly. We recommend at least ₹10L–₹15L for metro residents.',
      },
    ],
    relatedSlugs: ['health-insurance-guide', 'parents-health-cover', 'why-health-insurance'],
  },

  'why-term-insurance': {
    slug: 'why-term-insurance',
    category: 'Term Insurance',
    navKey: 'term',
    bookingCategory: 'Term',
    eyebrow: 'WHY TERM INSURANCE',
    title: 'Why Pure Term Insurance Is the Foundation of Family Security',
    subtitle:
      'If your family depends on your income, pure term insurance replaces 10–15 years of lost earnings and clears every loan—at a fraction of the cost of endowment or ULIP plans.',
    readTime: '6 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Pure term insurance gives ₹1 Cr–₹2 Cr+ protection for roughly ₹800–₹1,500/month when bought in your late 20s or early 30s.',
      'Never mix insurance and investment—separate pure term cover from monthly mutual fund SIPs.',
      'Cover yourself until retirement/financial independence (age 60–65), not unnecessarily to age 85–100.',
    ],
    sections: [
      {
        id: 'without-vs-with-term',
        heading: 'Without Term Cover vs With ₹1 Cr+ Term Cover',
        paragraphs: [
          'Savings and investments take 15–20 years to compound. Term insurance bridges that gap from Day 1 so your spouse, children, and parents never have to compromise on their home or education.',
        ],
        table: {
          title: 'Term Insurance vs Endowment / Money-Back vs ULIP',
          headers: ['Parameter', 'Pure Term Insurance', 'Endowment / Traditional', 'ULIP'],
          rows: [
            ['Primary Purpose', '100% Income Replacement', 'Mixed Savings + Low Cover', 'Market-linked + Low Cover'],
            ['Cover for ₹15,000/yr', '₹1 Crore – ₹1.5 Crore', '₹1.5 Lakh – ₹3 Lakh', '₹1.5 Lakh – ₹2 Lakh'],
            ['Transparency & Flexibility', 'High & Simple', 'Low (Lock-in & low IRR)', 'High charges in early years'],
          ],
        },
      },
      {
        id: 'common-term-mistakes',
        heading: '4 Mistakes People Make When Buying Term Insurance',
        paragraphs: [
          'Avoid paying extra for features you don’t need while under-insuring the actual risk:',
        ],
        bullets: [
          'Buying Return-of-Premium (TROP) plans that cost 2x–3x more for the same cover.',
          'Choosing whole-life cover up to age 85–100 instead of age 60–65.',
          'Under-estimating cover at ₹50L when liabilities and family expenses require ₹1.5 Cr+.',
          'Not using the Married Women’s Property (MWP) Act endorsement when you have business liabilities.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is Return of Premium (TROP) worth it?',
        answer:
          'Generally no. Investing the extra premium you pay for TROP into a disciplined equity/hybrid SIP usually builds far more wealth than the refunded premiums.',
      },
    ],
    relatedSlugs: ['term-insurance-guide', 'term-cover-calculator', 'mwp-act'],
  },

  'term-insurance-guide': {
    slug: 'term-insurance-guide',
    category: 'Term Insurance',
    navKey: 'term',
    bookingCategory: 'Term',
    eyebrow: 'TERM INSURANCE PLAYBOOK',
    title: 'Complete Term Insurance Buying Guide (2026)',
    subtitle:
      'From sizing your cover and picking policy tenure to evaluating Critical Illness & Waiver of Premium riders—everything you need to buy term insurance once and get it right.',
    readTime: '7 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Target 12x–15x your annual income plus outstanding home/education loans, minus liquid assets.',
      'Regular Pay up to age 60–65 is usually more cost-effective than Limited Pay.',
      'Always opt for full medical underwriting and honest income/lifestyle disclosure.',
    ],
    sections: [
      {
        id: 'decision-hierarchy',
        heading: 'The 5-Choice Term Insurance Decision Hierarchy',
        paragraphs: [
          'Focus on these five structural choices before comparing insurer brochures:',
        ],
        bullets: [
          '1. Sum Assured: 12x–15x annual income + outstanding loans.',
          '2. Policy Tenure: Up to age 60–65 (when dependents are independent and corpus is built).',
          '3. Payment Mode: Regular Pay keeps annual cash outflow lowest.',
          '4. Useful Riders: Waiver of Premium & Critical Illness (skip Accidental Death if redundant).',
          '5. Nominee & MWP Act: Ensure clean nomination and MWP protection if self-employed.',
        ],
      },
      {
        id: 'riders-table',
        heading: 'Which Term Insurance Riders Are Worth Adding?',
        paragraphs: [
          'Not every add-on rider adds real value. Here is how we evaluate common riders:',
        ],
        table: {
          title: 'Term Rider Evaluation',
          headers: ['Rider', 'Verdict', 'Why'],
          rows: [
            ['Waiver of Premium', 'Recommended', 'Keeps policy active without future premiums if disabled or critically ill'],
            ['Critical Illness (Accelerated/Additional)', 'Situational', 'Useful lump sum on diagnosis if you lack standalone CI cover'],
            ['Accidental Death Benefit', 'Optional', 'Often cheaper via standalone Personal Accident policy'],
            ['Terminal Illness', 'Usually Built-in', 'Advances part of sum assured on terminal diagnosis'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Should I take Limited Pay (5/10/15 yrs) or Regular Pay?',
        answer:
          'Regular Pay is usually mathematically better because inflation makes future premiums cheaper in real terms, and if an early claim occurs, you paid far less total premium.',
      },
    ],
    relatedSlugs: ['why-term-insurance', 'term-cover-calculator', 'life-vs-term'],
  },

  'term-cover-calculator': {
    slug: 'term-cover-calculator',
    category: 'Term Insurance',
    navKey: 'term',
    bookingCategory: 'Term',
    eyebrow: 'LIFE COVER CALCULATOR',
    title: 'Find Your Ideal Term Life Insurance Cover',
    subtitle:
      'Calculate the exact life cover your family needs to replace your income, pay off loans, and fund major milestones—without overpaying.',
    readTime: 'Interactive Tool',
    updatedAt: 'December 2026',
    calculatorType: 'term',
    keyTakeaways: [
      'Combine 12x–15x annual income with outstanding home/business loans.',
      'Subtract existing term cover and liquid investments earmarked for dependents.',
      'Lock in your premium early—each 5-year delay increases annual premiums noticeably.',
    ],
    sections: [
      {
        id: 'sample-premiums',
        heading: 'Indicative ₹1 Crore Pure Term Cover Cost by Age',
        paragraphs: [
          'Non-smoker, regular pay up to age 60 (indicative range across leading insurers):',
        ],
        table: {
          title: 'Indicative Annual Premiums for ₹1 Crore Cover',
          headers: ['Entry Age', 'Approx. Monthly Equivalent', 'Approx. Annual Range'],
          rows: [
            ['25 Years', '₹750 – ₹950 / mo', '₹9,000 – ₹11,500 / yr'],
            ['30 Years', '₹950 – ₹1,250 / mo', '₹11,500 – ₹15,000 / yr'],
            ['35 Years', '₹1,300 – ₹1,700 / mo', '₹15,500 – ₹20,500 / yr'],
            ['40 Years', '₹1,900 – ₹2,500 / mo', '₹23,000 – ₹30,000 / yr'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Should my spouse also have term insurance?',
        answer:
          'If both spouses earn and contribute to household expenses or EMIs, both should carry separate pure term policies proportional to their income and responsibilities.',
      },
    ],
    relatedSlugs: ['why-term-insurance', 'term-insurance-guide', 'mwp-act-protection'],
  },

  'claims-hub': {
    slug: 'claims-hub',
    category: 'Claims',
    navKey: 'claims',
    bookingCategory: 'Health',
    eyebrow: 'CLAIMS HUB',
    title: 'Complete Insurance Claims Guide: Cashless, Reimbursement & Escalation',
    subtitle:
      'Step-by-step checklists for emergency hospitalisation, cashless pre-authorisation, reimbursement filing, and formal claim rejection escalation.',
    readTime: '7 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'For planned admissions, intimate your insurer/TPA 48–72 hours prior; for emergencies, within 24 hours.',
      'Keep indoor case papers, discharge summary, final itemised bill, and payment receipts intact.',
      'If a claim is unfairly queried or rejected, escalate systematically: Insurer Claims Team → Grievance Redressal Officer → Insurance Ombudsman.',
    ],
    sections: [
      {
        id: 'cashless-vs-reimbursement',
        heading: 'Cashless vs Reimbursement: 5-Step Walkthrough',
        paragraphs: [
          'Understanding the exact workflow reduces hospital-desk stress for your family:',
        ],
        table: {
          title: 'Cashless vs Reimbursement Process',
          headers: ['Stage', 'Cashless Claim (Network Hospital)', 'Reimbursement Claim'],
          rows: [
            ['1. Intimation', 'Present e-health card & ID at hospital TPA desk', 'Inform insurer within 24 hrs of admission'],
            ['2. Pre-Auth / Admission', 'Hospital sends pre-auth form + doctor notes', 'Pay hospital bills directly during stay'],
            ['3. Interim Queries', 'Respond promptly to TPA medical clarifications', 'Collect stamped itemised bills & reports'],
            ['4. Discharge', 'Final approval; pay only non-payable consumables', 'Submit complete claim docket within 15–30 days'],
            ['5. Settlement', 'Insurer settles directly with hospital', 'Amount credited directly to your bank account'],
          ],
        },
      },
      {
        id: 'rejection-escalation',
        heading: '3-Step Claim Rejection & Grievance Escalation Path',
        paragraphs: [
          'If your claim is deducted or rejected, do not give up after the first email:',
        ],
        bullets: [
          'Step 1: Obtain the exact written rejection/deduction letter citing the policy clause.',
          'Step 2: Collect clarifying certificates from the treating doctor and escalate to the insurer’s Grievance Redressal Officer (GRO) / IRDAI Bima Bharosa.',
          'Step 3: If unresolved after 30 days, file a free complaint with the Insurance Ombudsman for claims up to ₹50 Lakh.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does Money Prabha help if I bought my policy elsewhere?',
        answer:
          'Yes, you can submit a Claim Assistance request or book a consultation to review your rejection letter, documentation checklist, and next escalation steps.',
      },
    ],
    relatedSlugs: ['emergency-hospitalisation-guide', 'claim-rejected-reasons-fixes', 'insurance-ombudsman-step-by-step'],
  },
  ...EXTENDED_TOPIC_PAGES,
};

interface FallbackMeta {
  category: TopicCategory;
  navKey: 'health' | 'term' | 'claims';
  bookingCategory?: 'Health' | 'Term' | 'SIP';
  eyebrow: string;
}

export function buildTopicPageFromMeta(
  slug: string,
  title: string,
  summary: string,
  highlights: string[],
  meta: FallbackMeta
): TopicPageContent {
  if (TOPIC_PAGES[slug]) {
    return TOPIC_PAGES[slug];
  }

  const relatedByNav: Record<'health' | 'term' | 'claims', string[]> = {
    health: ['why-health-insurance', 'health-insurance-guide', 'health-coverage-calculator'],
    term: ['why-term-insurance', 'term-insurance-guide', 'term-cover-calculator'],
    claims: ['claims-hub', 'emergency-hospitalisation', 'claim-rejected'],
  };

  return {
    slug,
    category: meta.category,
    navKey: meta.navKey,
    bookingCategory: meta.bookingCategory,
    eyebrow: meta.eyebrow,
    title,
    subtitle: summary,
    readTime: '4 min read',
    updatedAt: 'December 2026',
    keyTakeaways:
      highlights.length > 0
        ? highlights
        : [
            'Review exact policy wordings and exclusions before making a commitment.',
            'Book a 1:1 consultation with Money Prabha for personalised guidance.',
          ],
    sections: [
      {
        id: 'overview',
        heading: 'What You Need to Know',
        paragraphs: [
          summary,
          'Every family’s medical history, income responsibilities, and existing coverage are unique. Evaluating these nuances upfront prevents surprises during renewal or claims.',
        ],
        bullets: highlights,
      },
      {
        id: 'action-steps',
        heading: 'Recommended Next Steps with Money Prabha',
        paragraphs: [
          'Instead of relying on generic comparison portals, walk through your exact policy wording or shortlist with an experienced practitioner:',
        ],
        bullets: [
          'Share your family profile and any existing corporate or personal policies.',
          'Compare waiting periods, sub-limits, and claim servicing track records side-by-side.',
          'Get transparent answers in plain English or Hindi with zero sales pressure.',
        ],
      },
    ],
    faqs: [
      {
        question: `Can Money Prabha help me review ${title}?`,
        answer:
          'Yes. You can book a 1:1 consultation in under 30 seconds to discuss your specific policy clauses, shortlist options, or review an existing policy.',
      },
    ],
    relatedSlugs: relatedByNav[meta.navKey].filter((s) => s !== slug).slice(0, 3),
  };
}
