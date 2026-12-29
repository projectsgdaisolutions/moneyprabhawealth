import type { TopicPageContent } from '../types/topicPages';

export const EXTENDED_TOPIC_PAGES: Record<string, TopicPageContent> = {
  // =========================================================================
  // HEALTH INSURANCE PAGES
  // =========================================================================
  'insurance-for-nris': {
    slug: 'insurance-for-nris',
    category: 'Health Insurance',
    navKey: 'health',
    bookingCategory: 'Health',
    eyebrow: 'HEALTH INSURANCE FOR NRIs',
    title: 'Health Insurance in India for NRIs & Returning Indians',
    subtitle:
      'Whether you are covering ageing parents in India or planning to return within 2–4 years, buying an Indian health policy early locks in waiting-period credits and cashless access.',
    readTime: '5 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Waiting periods (2–3 years for pre-existing diseases) run even while you live abroad—buying early helps if you plan to return.',
      'For parents residing in India, choose a policy with strong cashless hospital networks in their exact city.',
      'NRE/NRO bank accounts and valid KYC make Indian policy issuance and GST refund (where eligible) straightforward.',
    ],
    sections: [
      {
        id: 'nri-use-cases',
        heading: 'Two Main Reasons NRIs Buy Indian Health Insurance',
        paragraphs: [
          'Indian health plans only cover treatments within India (unless an explicit global emergency rider is added), making them ideal in two scenarios:',
        ],
        bullets: [
          'Covering parents living in India so they have cashless access without out-of-pocket remittances.',
          'Serving 2–3 year pre-existing disease waiting periods ahead of a planned move back to India.',
        ],
      },
      {
        id: 'nri-checklist',
        heading: 'NRI Proposal & Underwriting Checklist',
        paragraphs: ['Keep these documents ready for smooth issuance via video consultation:'],
        table: {
          title: 'NRI Health Insurance Requirements',
          headers: ['Requirement', 'Details'],
          rows: [
            ['KYC & Residency Proof', 'Passport copy, Visa/OCI/PR, overseas & Indian address proof'],
            ['Payment Mode', 'NRE / NRO bank account or international card (as permitted by insurer)'],
            ['Tele-Medical / Video MER', 'Scheduled online across your local time zone'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Can an NRI claim GST refund on Indian health insurance?',
        answer:
          'Select insurers offer GST exemption/refund for NRIs paying from an NRE account with valid non-resident proof, subject to current tax rules.',
      },
    ],
    relatedSlugs: ['why-health-insurance', 'cover-for-parents-above-50', 'health-insurance-guide'],
  },

  'shortlisting-health-plans-2026': {
    slug: 'shortlisting-health-plans-2026',
    category: 'Health Insurance',
    navKey: 'health',
    bookingCategory: 'Health',
    eyebrow: 'CHOOSE A PLAN',
    title: 'How to Shortlist the Right Health Plan in 2026',
    subtitle:
      'There is no single "best" health plan for everyone. Compare insurers on claim settlement experience, room-rent rules, consumables cover, and network hospitals in your city.',
    readTime: '6 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Shortlist based on policy wording quality first, then premium—not the other way around.',
      'Check whether consumables (non-medical items) and modern treatments are covered without sub-limits.',
      'Review Incurred Claim Ratio (ICR) and complaint ratios alongside hospital tie-ups near your home.',
    ],
    sections: [
      {
        id: 'shortlist-criteria',
        heading: '5-Point Framework We Use to Shortlist Plans',
        paragraphs: [
          'When comparing leading health insurers, we score every plan on real-world claim behaviour rather than marketing brochures:',
        ],
        table: {
          title: 'Plan Evaluation Scorecard',
          headers: ['Checkpoint', 'What to Look For', 'Red Flag to Avoid'],
          rows: [
            ['Room Rent', 'No capping / Single Private AC Room', '1% of Sum Insured per day cap'],
            ['Consumables', 'Built-in or rider covering 68+ items', '10%–15% bill deduction on disposables'],
            ['Restoration', '100% / Unlimited for same & unrelated illness', 'Only for unrelated illness once/yr'],
            ['Co-payment', '0% mandatory co-pay', '10%–20% mandatory co-pay by age/zone'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Should I always pick the insurer with the lowest premium?',
        answer:
          'No. Low-premium plans often hide room-rent caps, disease sub-limits, or high co-payments that cost far more during a single hospitalisation.',
      },
    ],
    relatedSlugs: ['health-insurance-guide', 'room-rent-limits', 'health-coverage-calculator'],
  },

  'how-much-cover-do-i-need': {
    slug: 'how-much-cover-do-i-need',
    category: 'Health Insurance',
    navKey: 'health',
    bookingCategory: 'Health',
    eyebrow: 'COVER SIZING GUIDE',
    title: 'How Much Health Insurance Cover Do You Need?',
    subtitle:
      'Use our interactive estimator and city-tier benchmarks to calculate a sum insured that keeps pace with medical inflation.',
    readTime: 'Interactive + 4 min read',
    updatedAt: 'December 2026',
    calculatorType: 'health',
    keyTakeaways: [
      'Metro families should target ₹15L–₹25L+ combined cover.',
      'Pair a ₹10L–₹15L base policy with a Super Top-Up if you want ₹25L–₹50L protection economically.',
    ],
    sections: [
      {
        id: 'city-sizing',
        heading: 'Recommended Cover by Household & City',
        paragraphs: ['Hospital tariffs vary sharply between metro corporate hospitals and tier-2 cities:'],
        table: {
          title: 'Health Cover Sizing Benchmarks',
          headers: ['Household Type', 'Metro Cities', 'Tier-2 / Tier-3'],
          rows: [
            ['Individual (22–35 yrs)', '₹10 Lakh', '₹7.5 Lakh – ₹10 Lakh'],
            ['Couple + 1–2 Children', '₹15 Lakh – ₹25 Lakh', '₹10 Lakh – ₹15 Lakh'],
            ['Senior Parents (Separate Plan)', '₹10 Lakh – ₹15 Lakh', '₹7.5 Lakh – ₹10 Lakh'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Is a ₹1 Crore health plan necessary?',
        answer:
          'Usually only if you want global coverage or very high-end multi-hospitalisation protection. For most Indian families, ₹15L–₹25L (or ₹10L base + ₹25L Super Top-Up) is practical.',
      },
    ],
    relatedSlugs: ['health-coverage-calculator', 'health-insurance-guide', 'why-health-insurance'],
  },

  'cover-for-parents-above-50': {
    slug: 'cover-for-parents-above-50',
    category: 'Health Insurance',
    navKey: 'health',
    bookingCategory: 'Health',
    eyebrow: 'PARENTS HEALTH COVER',
    title: 'Buying Health Insurance for Parents Above 50',
    subtitle:
      'Parents in their 50s and 60s often have diabetes, hypertension, or thyroid history. Learn how to balance waiting periods, co-pay waivers, and premiums.',
    readTime: '6 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Always keep parents on a dedicated policy separate from your own family floater.',
      'Compare 2-year vs 3-year Pre-Existing Disease (PED) waiting periods.',
      'Check if a co-pay waiver rider is available to avoid paying 20% of every hospital bill.',
    ],
    sections: [
      {
        id: 'separate-vs-floater',
        heading: 'Why Parents Need a Separate Policy',
        paragraphs: [
          'Adding parents to your own floater causes the entire family’s premium to be calculated at your parents’ age bracket, and any claim by parents wipes out your No Claim Bonus.',
        ],
        bullets: [
          'Keep your spouse & kids in one clean floater; place parents in their own 2-adult policy.',
          'Disclose every daily medication (BP, sugar, cholesterol, past stents) completely.',
          'Check cashless hospital tie-ups within 5 km of your parents’ home.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What if my parents already have diabetes or high BP?',
        answer:
          'Standard comprehensive plans accept controlled diabetes and hypertension with a 2–3 year PED waiting period or a moderate underwriting loading. Full disclosure guarantees smooth future claims.',
      },
    ],
    relatedSlugs: ['senior-citizen-plans-60', 'waiting-periods-explained', 'co-pay-explained'],
  },

  'senior-citizen-plans-60': {
    slug: 'senior-citizen-plans-60',
    category: 'Health Insurance',
    navKey: 'health',
    bookingCategory: 'Health',
    eyebrow: 'SENIOR CITIZEN PLANS (60+)',
    title: 'Senior Citizen Health Insurance (60+): What to Check',
    subtitle:
      'Navigate senior-specific rules like mandatory co-payments, disease sub-limits, day-1 riders, and cashless hospital networks.',
    readTime: '5 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Prefer standard adult comprehensive plans over restricted "Senior Citizen" plans whenever underwriting allows.',
      'Watch out for 20%–30% mandatory co-payments and cataract/joint-replacement sub-limits.',
    ],
    sections: [
      {
        id: 'senior-tradeoffs',
        heading: 'Comprehensive Plan vs Dedicated Senior Plan',
        paragraphs: ['Understanding the trade-offs helps you avoid heavy out-of-pocket deductions:'],
        table: {
          title: 'Senior Policy Trade-Offs',
          headers: ['Feature', 'Comprehensive Plan (Preferred if Eligible)', 'Senior-Specific Plan'],
          rows: [
            ['Mandatory Co-pay', 'Usually 0% (or optional waiver)', 'Often 20%–30% mandatory'],
            ['Disease Sub-Limits', 'Minimal / None', 'Common on cataract, hernia, knee'],
            ['Underwriting', 'Stricter medical screening', 'Easier acceptance for multiple conditions'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Can I buy a policy for parents aged 68–75?',
        answer:
          'Yes, several insurers offer entry up to age 75 or lifelong entry. We shortlist options based on their exact medical history and city hospitals.',
      },
    ],
    relatedSlugs: ['cover-for-parents-above-50', 'waiting-periods-explained', 'co-pay-explained'],
  },

  'waiting-periods-explained': {
    slug: 'waiting-periods-explained',
    category: 'Health Insurance',
    navKey: 'health',
    bookingCategory: 'Health',
    eyebrow: 'UNDERSTAND THE TERMS',
    title: 'Waiting Periods in Health Insurance Explained',
    subtitle:
      'Every health policy has 3 types of waiting periods—Initial, Specific Illness, and Pre-Existing Disease (PED). Knowing them upfront prevents claim shocks.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      '30-day initial waiting period applies to all non-accidental illnesses from Day 1.',
      '24-month specific illness waiting period covers planned surgeries like cataract, hernia, and piles.',
      '24–36 month PED waiting period applies to conditions diagnosed before buying the policy.',
    ],
    sections: [
      {
        id: 'three-waiting-periods',
        heading: 'The 3 Standard Health Insurance Waiting Periods',
        paragraphs: ['Here is how each waiting period works across Indian health insurers:'],
        table: {
          title: 'Waiting Period Breakdown',
          headers: ['Type', 'Typical Duration', 'What It Covers / Excludes'],
          rows: [
            ['Initial Waiting Period', '30 Days', 'Accidents covered from Day 1; illnesses after 30 days'],
            ['Specific / Slow-Growing Illnesses', '24 Months', 'Cataract, hernia, gallstones, joint replacement, ENT'],
            ['Pre-Existing Diseases (PED)', '24–36 Months', 'Declared diabetes, BP, asthma, thyroid, past surgeries'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Do waiting periods restart when I renew my policy?',
        answer:
          'No! Waiting periods are served once from your continuous policy start date—even if you port to another insurer later.',
      },
    ],
    relatedSlugs: ['room-rent-limits', 'co-pay-explained', 'health-insurance-guide'],
  },

  'room-rent-limits': {
    slug: 'room-rent-limits',
    category: 'Health Insurance',
    navKey: 'health',
    bookingCategory: 'Health',
    eyebrow: 'UNDERSTAND THE TERMS',
    title: 'Room Rent Limits & Proportionate Deductions Explained',
    subtitle:
      'A 1% room-rent cap does not just reduce your room reimbursement—it slashes surgeon fees, OT charges, and diagnostics proportionally across your entire bill.',
    readTime: '5 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'If your room eligibility is ₹5,000/day and you take a ₹10,000/day room, you pay 50% of the entire hospital bill.',
      'Always choose "No Room-Rent Capping" or "Single Private AC Room" eligibility.',
    ],
    sections: [
      {
        id: 'proportionate-math',
        heading: 'Worked Example: How Proportionate Deduction Cuts Your Claim',
        paragraphs: [
          'Suppose you hold a ₹5 Lakh policy with a 1% room-rent cap (₹5,000/day). During admission, only a ₹10,000/day room is available, and your total bill is ₹3,00,000:',
        ],
        table: {
          title: 'Impact of Room-Rent Capping on a ₹3,00,000 Hospital Bill',
          headers: ['Scenario', 'Room Eligibility', 'Room Taken', 'Insurer Pays'],
          rows: [
            ['With 1% Room Cap', '₹5,000 / day', '₹10,000 / day', '~₹1,50,000 (50% cut across bill)'],
            ['No Room-Rent Cap', 'Any Room / Single Pvt AC', '₹10,000 / day', 'Full ₹3,00,000 (minus consumables if excluded)'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Does Single Private AC Room eligibility trigger proportionate deductions?',
        answer:
          'Only if you upgrade to a Deluxe / Suite room above Single Private AC. Choosing "No Room-Rent Capping" removes this risk completely.',
      },
    ],
    relatedSlugs: ['waiting-periods-explained', 'restoration-benefit', 'health-insurance-guide'],
  },

  'restoration-benefit': {
    slug: 'restoration-benefit',
    category: 'Health Insurance',
    navKey: 'health',
    bookingCategory: 'Health',
    eyebrow: 'UNDERSTAND THE TERMS',
    title: 'Restoration Benefit in Health Insurance: How It Works',
    subtitle:
      'Restoration refills your sum insured back to 100% if a claim exhausts it during the policy year—vital for family floaters.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Check if restoration applies for the same illness/person or only unrelated illnesses.',
      'Unlimited restoration plans refill your base cover multiple times in a single policy year.',
    ],
    sections: [
      {
        id: 'restoration-types',
        heading: 'Types of Restoration Benefits',
        paragraphs: ['Not all restoration clauses are equal—check these fine-print differences:'],
        bullets: [
          '100% Once-a-Year (Unrelated Illness): Refills once for a different family member or different illness.',
          'Unlimited Restoration (Same & Unrelated): Refills after every claim—strongest protection for floaters.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does restoration double my single-claim limit?',
        answer:
          'Usually no. In most plans, a single hospitalisation is capped at your base sum insured + bonus, and restoration kicks in for subsequent claims.',
      },
    ],
    relatedSlugs: ['no-claim-bonus', 'room-rent-limits', 'health-insurance-guide'],
  },

  'co-pay-explained': {
    slug: 'co-pay-explained',
    category: 'Health Insurance',
    navKey: 'health',
    bookingCategory: 'Health',
    eyebrow: 'UNDERSTAND THE TERMS',
    title: 'Co-payment in Health Insurance: Mandatory vs Zonal Co-pay',
    subtitle:
      'A co-pay clause requires you to pay a fixed percentage (e.g., 10%–20%) of every approved claim out of pocket.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Young buyers should always insist on 0% co-pay.',
      'Watch out for zonal co-pays if you live in Tier-2 today and later get treated in a Metro.',
    ],
    sections: [
      {
        id: 'copay-types',
        heading: 'Common Co-Pay Traps to Check',
        paragraphs: ['Co-payment reduces your upfront premium slightly but creates large bills later:'],
        bullets: [
          'Age-Based Co-Pay: Triggered automatically when the insured crosses age 60 or 65.',
          'Zonal Co-Pay: 10%–20% deduction if you buy a Tier-2 zone policy and get treated in Mumbai/Delhi.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I remove a co-pay using a rider?',
        answer:
          'Yes, several senior and comprehensive plans offer an optional "Co-pay Waiver" add-on at purchase.',
      },
    ],
    relatedSlugs: ['cover-for-parents-above-50', 'senior-citizen-plans-60', 'waiting-periods-explained'],
  },

  'no-claim-bonus': {
    slug: 'no-claim-bonus',
    category: 'Health Insurance',
    navKey: 'health',
    bookingCategory: 'Health',
    eyebrow: 'UNDERSTAND THE TERMS',
    title: 'No Claim Bonus (NCB) & Super NCB in Health Insurance',
    subtitle:
      'Every claim-free year rewards you with 10%–50% extra sum insured—up to 100%–500% in modern plans—helping your cover fight medical inflation.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Look for plans where NCB does not drop (or drops minimally) even if you make a claim.',
      'Remember that NCB protects against inflation, but base sum insured should still be sized properly.',
    ],
    sections: [
      {
        id: 'ncb-rules',
        heading: 'Standard NCB vs Guaranteed / Super NCB',
        paragraphs: ['Modern policies have upgraded how bonuses accumulate:'],
        bullets: [
          'Traditional NCB: +10% to +50% per claim-free year; reduces by the same rate after a claim.',
          'Guaranteed / Super Bonus: Continues accumulating regardless of claims in select plans.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does my NCB transfer if I port my health policy?',
        answer:
          'Yes, earned cumulative bonus credits are added into your base/ported sum insured when porting under IRDAI rules.',
      },
    ],
    relatedSlugs: ['restoration-benefit', 'switching-insurer-porting', 'health-insurance-guide'],
  },

  'switching-insurer-porting': {
    slug: 'switching-insurer-porting',
    category: 'Health Insurance',
    navKey: 'health',
    bookingCategory: 'Health',
    eyebrow: 'ALREADY INSURED?',
    title: 'Porting Your Health Insurance Without Losing Waiting Periods',
    subtitle:
      'Unhappy with room-rent caps, high renewal hikes, or poor claim service? Port your policy 45–60 days before renewal and keep your continuity credits.',
    readTime: '5 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Initiate porting at least 45–60 days before your current policy’s expiry date.',
      'Served waiting periods and earned NCB carry over up to the existing sum insured.',
    ],
    sections: [
      {
        id: 'porting-steps',
        heading: '4-Step Health Policy Porting Process',
        paragraphs: ['Follow this timeline so there is zero lapse in coverage:'],
        bullets: [
          '1. Review your current policy wording and renewal notice 60 days before expiry.',
          '2. Shortlist the target clean policy and submit the IRDAI Portability Form.',
          '3. Disclose all medical history & past claims honestly to the new insurer.',
          '4. Complete underwriting before your old policy expires.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a new insurer reject a porting request?',
        answer:
          'Yes, porting is subject to fresh medical underwriting by the new insurer—so never cancel your existing policy until the new one is issued.',
      },
    ],
    relatedSlugs: ['health-insurance-guide', 'waiting-periods-explained', 'renew-your-policy'],
  },

  'renew-your-policy': {
    slug: 'renew-your-policy',
    category: 'Health Insurance',
    navKey: 'health',
    bookingCategory: 'Health',
    eyebrow: 'ALREADY INSURED?',
    title: 'Annual Health Policy Renewal Checklist',
    subtitle:
      'Before paying your renewal premium, review your sum insured against inflation, check for new exclusions or member additions, and verify your nominee.',
    readTime: '3 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Never miss the grace period—continuity loss resets all 2–3 year waiting periods.',
      'Use renewal time to add a spouse/newborn or upgrade sum insured.',
    ],
    sections: [
      {
        id: 'renewal-checks',
        heading: '4 Things to Check at Every Renewal',
        paragraphs: ['A 5-minute annual review keeps your protection sharp:'],
        bullets: [
          'Verify all family members’ names, ages, and nominee details.',
          'Check if your ₹5L–₹10L cover needs a Super Top-Up upgrade.',
          'Ensure No Claim Bonus was credited accurately.',
          'Keep digital copies of the renewed policy & e-health cards handy.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can an insurer refuse renewal because I made a claim?',
        answer:
          'No. Health insurance in India is guaranteed lifelong renewable (except in proven fraud/non-disclosure cases).',
      },
    ],
    relatedSlugs: ['switching-insurer-porting', 'no-claim-bonus', 'health-coverage-calculator'],
  },

  'know-your-policy': {
    slug: 'know-your-policy',
    category: 'Health Insurance',
    navKey: 'health',
    bookingCategory: 'Health',
    eyebrow: 'POLICY AUDIT',
    title: 'Know Your Policy: Unbiased Clause-by-Clause Review',
    subtitle:
      'Already hold a health or term policy? Share your policy schedule with Money Prabha for an honest review of hidden sub-limits, waiting periods, and gaps.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Most policyholders discover room-rent caps or co-pays only during hospital admission.',
      'A 30-minute review tells you whether to keep, upgrade, or port your existing plan.',
    ],
    sections: [
      {
        id: 'what-we-audit',
        heading: 'What We Check in Your Existing Policy',
        paragraphs: ['Our review covers the 6 clauses that most often cause claim deductions:'],
        bullets: [
          'Room rent & ICU capping rules',
          'Disease-wise sub-limits & modern treatment caps',
          'Consumables coverage & co-payment clauses',
          'Restoration & No Claim Bonus terms',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I have to buy a new policy after a policy review?',
        answer:
          'Not at all. If your existing policy is strong, we will tell you to keep it as-is.',
      },
    ],
    relatedSlugs: ['health-insurance-guide', 'switching-insurer-porting', 'term-insurance-guide'],
  },

  // =========================================================================
  // TERM INSURANCE PAGES
  // =========================================================================
  'term-cover-for-nris': {
    slug: 'term-cover-for-nris',
    category: 'Term Insurance',
    navKey: 'term',
    bookingCategory: 'Term',
    eyebrow: 'TERM INSURANCE FOR NRIs',
    title: 'Term Life Insurance in India for NRIs',
    subtitle:
      'NRIs can lock in high ₹1 Cr–₹5 Cr+ pure term life cover from leading Indian insurers—often at significantly lower premiums than overseas term plans.',
    readTime: '5 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Indian term insurance is valid worldwide—claims are paid regardless of where the insured passes away.',
      'Tele-medicals or local medical tests abroad can be coordinated depending on country and sum assured.',
    ],
    sections: [
      {
        id: 'nri-term-docs',
        heading: 'Documents & Underwriting for NRIs',
        paragraphs: ['Indian insurers classify NRIs by country group; keep these ready:'],
        bullets: [
          'Valid Passport, Visa / Residence Permit / OCI card',
          'Last 6 months overseas salary slips / tax returns / bank statements',
          'NRE / NRO bank account details for premium payment',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are payouts tax-free and repatriable for NRI nominees?',
        answer:
          'Death claim payouts under Section 10(10D) are tax-free in India; repatriation depends on NRE/NRO account status and FEMA guidelines.',
      },
    ],
    relatedSlugs: ['why-term-insurance', 'term-cover-calculator', 'mwp-act-protection'],
  },

  'shortlisting-term-plans-2026': {
    slug: 'shortlisting-term-plans-2026',
    category: 'Term Insurance',
    navKey: 'term',
    bookingCategory: 'Term',
    eyebrow: 'CHOOSE A PLAN',
    title: 'Shortlisting Term Insurance Plans in 2026',
    subtitle:
      'Look beyond Claim Settlement Ratio headlines—evaluate Amount Settlement Ratio, complaint volume, solvency ratio, and claim turnaround.',
    readTime: '5 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Claim Settlement Ratio (CSR) alone can be misleading—check Amount Settlement Ratio and complaint ratios too.',
      'Keep your plan simple: Pure Term + Regular Pay up to age 60–65.',
    ],
    sections: [
      {
        id: 'term-metrics',
        heading: 'Metrics That Actually Matter When Comparing Insurers',
        paragraphs: ['Use these four objective benchmarks:'],
        table: {
          title: 'Insurer Evaluation Checklist',
          headers: ['Metric', 'What to Look For'],
          rows: [
            ['Claim Settlement Ratio (CSR)', '98%+ consistently across multiple years'],
            ['Amount Settlement Ratio', '95%+ (ensures large ₹1 Cr+ claims are paid, not just small ones)'],
            ['Solvency Ratio', 'Well above IRDAI minimum of 1.50'],
            ['Complaint Ratio', 'Low complaints per 10,000 claims'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Is LIC always the best term insurance option?',
        answer:
          'Not necessarily for pure term cover. Private life insurers often offer equally strong settlement ratios with significantly lower premiums and smoother online underwriting.',
      },
    ],
    relatedSlugs: ['term-insurance-guide', 'term-cover-calculator', 'which-riders-are-worth-it'],
  },

  '1-crore-term-cover-planning': {
    slug: '1-crore-term-cover-planning',
    category: 'Term Insurance',
    navKey: 'term',
    bookingCategory: 'Term',
    eyebrow: 'TERM COVER PLANNING',
    title: '₹1 Crore+ Term Cover Planning: Costs & Sizing',
    subtitle:
      'Is ₹1 Crore enough for your family today? With urban expenses and inflation, many earners need ₹1.5 Cr–₹3 Cr+. Check exact sizing and indicative premiums.',
    readTime: 'Interactive + 4 min read',
    updatedAt: 'December 2026',
    calculatorType: 'term',
    keyTakeaways: [
      '₹1 Crore invested at 6%–7% yields ~₹50,000–₹58,000/month—check if that covers your family’s lifestyle + EMIs.',
      'Buying ₹2 Cr early in your late 20s/early 30s costs only slightly more than ₹1 Cr.',
    ],
    sections: [
      {
        id: 'one-cr-reality',
        heading: 'Why ₹1 Crore Might Be Your Floor, Not Your Ceiling',
        paragraphs: [
          'A ₹1 Crore cover was the gold standard 10 years ago. Today, after factoring in home loans, children’s higher education, and 10+ years of household expenses, ₹1.5 Cr–₹2.5 Cr is often more realistic.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I increase my ₹1 Cr term cover later?',
        answer:
          'Some plans offer Life Stage Increment options at marriage or childbirth; otherwise, you can buy an additional pure term policy anytime while healthy.',
      },
    ],
    relatedSlugs: ['term-cover-calculator', 'term-insurance-guide', 'premium-payment-options'],
  },

  'premium-payment-options': {
    slug: 'premium-payment-options',
    category: 'Term Insurance',
    navKey: 'term',
    bookingCategory: 'Term',
    eyebrow: 'PAYMENT OPTIONS',
    title: 'Regular Pay vs Limited Pay vs Single Pay in Term Insurance',
    subtitle:
      'Insurers heavily promote 5-year and 10-year Limited Pay plans. Here is the math on why Regular Pay usually wins for most salaried buyers.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Regular Pay keeps annual premiums lowest and lets inflation shrink the real cost over time.',
      'Limited Pay front-loads premiums—if an early claim occurs, you overpaid unnecessarily.',
    ],
    sections: [
      {
        id: 'pay-comparison',
        heading: 'Regular Pay vs Limited Pay Comparison',
        paragraphs: ['Compare cashflow and opportunity cost before locking into Limited Pay:'],
        table: {
          title: 'Payment Term Trade-Offs',
          headers: ['Option', 'Annual Outflow', 'Best For'],
          rows: [
            ['Regular Pay (Throughout Policy)', 'Lowest', 'Most salaried & long-term planners'],
            ['Limited Pay (5 / 10 / 15 yrs)', 'Much higher', 'Irregular income or early retirement plans'],
            ['Single Pay', 'Very high lump sum', 'Rarely optimal for pure term cover'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Should I pay monthly or annually?',
        answer:
          'Annual mode is usually 3%–5% cheaper and avoids missed-payment lapses on credit/debit cards.',
      },
    ],
    relatedSlugs: ['term-insurance-guide', 'how-long-should-cover-run', 'why-term-insurance'],
  },

  'how-long-should-cover-run': {
    slug: 'how-long-should-cover-run',
    category: 'Term Insurance',
    navKey: 'term',
    bookingCategory: 'Term',
    eyebrow: 'UNDERSTAND THE TERMS',
    title: 'How Long Should Your Term Insurance Cover Run?',
    subtitle:
      'Whole-life term plans up to age 85 or 100 sound attractive—but they inflate premiums by 40%–70%. Cover yourself until financial independence (age 60–65).',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Term insurance is meant to protect your earning years—not to leave a guaranteed estate at age 90.',
      'Choosing cover up to age 60–65 saves significant premium that you can invest in SIPs.',
    ],
    sections: [
      {
        id: 'tenure-guide',
        heading: 'Choosing Between Age 60, 65, and 85+',
        paragraphs: ['Align your policy end-age with when your loans are paid off and children are independent:'],
        bullets: [
          'Age 60–65: Optimal for 90% of families—lowest premium for maximum protection during peak responsibilities.',
          'Age 70: Useful if you started a family late or plan to work/run a business past 65.',
          'Age 85–100 (Whole Life): Expensive and rarely needed if you invest consistently.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What happens if I outlive my term policy at age 65?',
        answer:
          'Your policy ends cleanly—just like car insurance after a safe year—and by age 65 your accumulated retirement corpus protects your spouse.',
      },
    ],
    relatedSlugs: ['term-insurance-guide', 'premium-payment-options', 'why-term-insurance'],
  },

  'which-riders-are-worth-it': {
    slug: 'which-riders-are-worth-it',
    category: 'Term Insurance',
    navKey: 'term',
    bookingCategory: 'Term',
    eyebrow: 'UNDERSTAND THE TERMS',
    title: 'Which Term Insurance Riders Are Worth Adding?',
    subtitle:
      'Skip unnecessary add-ons and focus on the two riders that genuinely protect your policy and cashflow: Waiver of Premium and Critical Illness.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Waiver of Premium is high-value—it keeps your policy active without future premiums if you become disabled or critically ill.',
      'Accidental Death Benefit is often cheaper and broader via a standalone Personal Accident policy.',
    ],
    sections: [
      {
        id: 'rider-breakdown',
        heading: 'Rider-by-Rider Breakdown',
        paragraphs: ['Review each rider before checking boxes at checkout:'],
        table: {
          title: 'Term Riders Verdict',
          headers: ['Rider', 'Recommendation', 'Reason'],
          rows: [
            ['Waiver of Premium (WoP)', 'Yes', 'Prevents policy lapse if income stops due to disability/CI'],
            ['Critical Illness (CI)', 'Consider', 'Provides lump sum on diagnosis of listed major illnesses'],
            ['Accidental Death', 'Optional', 'Standalone PA policy also covers permanent disability'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Does Accelerated Critical Illness reduce my base death cover?',
        answer:
          'Yes—an accelerated CI rider pays out from your base sum assured, whereas an additional CI rider pays over and above the base cover.',
      },
    ],
    relatedSlugs: ['term-insurance-guide', 'shortlisting-term-plans-2026', 'do-i-need-a-medical-test'],
  },

  'do-i-need-a-medical-test': {
    slug: 'do-i-need-a-medical-test',
    category: 'Term Insurance',
    navKey: 'term',
    bookingCategory: 'Term',
    eyebrow: 'UNDERSTAND THE TERMS',
    title: 'Why Full Medical Underwriting Protects Your Family’s Claim',
    subtitle:
      'Policies issued after full medical tests (blood, urine, ECG/TMT) are far harder for an insurer to dispute later at claim time.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Always welcome insurer-arranged medical tests—they establish a verified health baseline.',
      'Section 45 of the Insurance Act protects policies in force for 3+ years, but honest disclosure is non-negotiable.',
    ],
    sections: [
      {
        id: 'medical-test-benefits',
        heading: 'What Happens During Term Insurance Medicals?',
        paragraphs: ['The insurer arranges and pays for a home visit or diagnostic centre checkup:'],
        bullets: [
          'Standard tests: Fasting blood sugar, HbA1c, lipid profile, liver/kidney function, urine, BP, and ECG.',
          'For higher sums assured (₹2 Cr+) or age 40+, a TMT or chest X-ray may be requested.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What if the medical test finds slightly elevated cholesterol or sugar?',
        answer:
          'The insurer may issue the policy with a small premium loading—which is far safer than hiding a condition and risking claim rejection.',
      },
    ],
    relatedSlugs: ['term-insurance-guide', 'shortlisting-term-plans-2026', 'why-term-insurance'],
  },

  'tax-benefits-80c-10-10d': {
    slug: 'tax-benefits-80c-10-10d',
    category: 'Term Insurance',
    navKey: 'term',
    bookingCategory: 'Term',
    eyebrow: 'TAX RULES',
    title: 'Term Insurance Tax Benefits: Section 80C & Section 10(10D)',
    subtitle:
      'How pure term insurance premiums and death claim payouts are taxed under Old vs New Tax Regimes.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Death claim payouts to nominees remain 100% tax-free under Section 10(10D) in both tax regimes.',
      'Section 80C deduction (up to ₹1.5L/yr) on premiums applies only if you opt for the Old Tax Regime.',
    ],
    sections: [
      {
        id: 'tax-table',
        heading: 'Old vs New Tax Regime for Term Insurance',
        paragraphs: ['Keep these distinctions clear when planning taxes:'],
        table: {
          title: 'Tax Treatment Summary',
          headers: ['Aspect', 'Old Tax Regime', 'New Tax Regime'],
          rows: [
            ['Premium Deduction (Sec 80C)', 'Eligible up to ₹1.5L limit', 'Not applicable'],
            ['Death Claim Payout (Sec 10(10D))', '100% Tax-Free', '100% Tax-Free'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Does the ₹5 Lakh annual premium cap under Section 10(10D) affect pure term plans?',
        answer:
          'No—Section 10(10D) maturity tax rules apply to savings/investment policies; death benefits on pure term plans remain tax-exempt.',
      },
    ],
    relatedSlugs: ['why-term-insurance', 'life-vs-term-explained', 'term-insurance-guide'],
  },

  'life-vs-term-explained': {
    slug: 'life-vs-term-explained',
    category: 'Term Insurance',
    navKey: 'term',
    bookingCategory: 'Term',
    eyebrow: 'LIFE VS TERM INSURANCE',
    title: 'Life Insurance vs Term Insurance: What’s the Difference?',
    subtitle:
      'Term insurance is pure protection (highest cover, lowest cost). Traditional life plans mix insurance with low-return savings.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Every term plan is life insurance—but not every life insurance plan is pure term.',
      'Separating pure term cover and mutual fund SIPs almost always beats bundled endowment/ULIP plans.',
    ],
    sections: [
      {
        id: 'comparison-life-term',
        heading: 'Side-by-Side Comparison',
        paragraphs: ['Compare what ₹25,000/year buys you in each category:'],
        table: {
          title: 'Pure Term vs Bundled Life Insurance',
          headers: ['Feature', 'Pure Term Plan', 'Endowment / Money-Back'],
          rows: [
            ['Life Cover for ₹25k/yr', '₹1.5 Crore – ₹2 Crore+', '₹3 Lakh – ₹5 Lakh'],
            ['Maturity Return', 'None (Pure protection)', '4%–5.5% typical IRR'],
            ['Best Strategy', 'Buy Term + Invest difference in SIP', 'Avoid mixing protection & savings'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Should I surrender an old endowment policy?',
        answer:
          'Not blindly—we calculate your paid-up value, remaining years, and surrender penalty first before recommending whether to keep, make paid-up, or exit.',
      },
    ],
    relatedSlugs: ['types-of-life-insurance', 'why-term-insurance', 'reading-a-benefit-illustration'],
  },

  'types-of-life-insurance': {
    slug: 'types-of-life-insurance',
    category: 'Term Insurance',
    navKey: 'term',
    bookingCategory: 'Term',
    eyebrow: 'LIFE VS TERM INSURANCE',
    title: '7 Types of Life Insurance in India Explained',
    subtitle:
      'From Pure Term and TROP to Endowment, Money-Back, ULIPs, Whole Life, and Annuities—know which one fits protection vs retirement.',
    readTime: '5 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Pure Term is the only tool designed for high-value income replacement.',
      'Avoid judging investment-linked policies by "guaranteed" headline bonuses—check actual XIRR.',
    ],
    sections: [
      {
        id: 'types-list',
        heading: 'Overview of Life Insurance Categories',
        paragraphs: ['Understand each category before signing any proposal:'],
        bullets: [
          '1. Pure Term Plan: High death cover, zero maturity value, lowest cost.',
          '2. Term with Return of Premium (TROP): Refunds premiums at maturity, 2x–3x cost.',
          '3. Endowment / Guaranteed Plans: Low cover + 4.5%–5.5% long-term returns.',
          '4. Money-Back Plans: Periodic payouts + low cover.',
          '5. ULIPs: Market-linked funds + mortality/admin charges.',
          '6. Whole Life Plans: Coverage up to age 85–100.',
          '7. Annuity / Pension Plans: Guaranteed lifelong income after retirement.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which type should a 30-year-old earning member buy first?',
        answer:
          'Start with Pure Term Insurance for income protection and disciplined Mutual Fund SIPs for wealth creation.',
      },
    ],
    relatedSlugs: ['life-vs-term-explained', 'reading-a-benefit-illustration', 'why-term-insurance'],
  },

  'reading-a-benefit-illustration': {
    slug: 'reading-a-benefit-illustration',
    category: 'Term Insurance',
    navKey: 'term',
    bookingCategory: 'Term',
    eyebrow: 'LIFE VS TERM INSURANCE',
    title: 'How to Read a Life Insurance Benefit Illustration',
    subtitle:
      'Before signing any guaranteed or savings life policy, learn how to spot guaranteed vs non-guaranteed columns and calculate real IRR.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      '8% return columns in illustrations are non-guaranteed projections, not promises.',
      'Check the Surrender Value column in Years 3–7 to understand lock-in penalties.',
    ],
    sections: [
      {
        id: 'illustration-columns',
        heading: '3 Columns Every Buyer Must Verify',
        paragraphs: ['Ask your advisor to highlight these three numbers on your Benefit Illustration:'],
        bullets: [
          'Guaranteed Maturity Benefit vs Non-Guaranteed Bonus (4% vs 8% scenarios).',
          'Exact Death Benefit vs total premiums paid.',
          'Actual post-tax XIRR compared to PPF, debt funds, or equity SIPs.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can Money Prabha review a Benefit Illustration I received?',
        answer:
          'Yes! Book a consultation and share the PDF—we will calculate the exact XIRR for you in minutes.',
      },
    ],
    relatedSlugs: ['life-vs-term-explained', 'types-of-life-insurance', 'review-your-cover'],
  },

  'mwp-act-protection': {
    slug: 'mwp-act-protection',
    category: 'Term Insurance',
    navKey: 'term',
    bookingCategory: 'Term',
    eyebrow: 'SPECIAL PROTECTION',
    title: 'MWP Act Protection in Term Insurance (Section 6)',
    subtitle:
      'If you run a business or have loans, endorsing your term policy under the Married Women’s Property (MWP) Act shields the claim payout from creditors.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'MWP Act endorsement can ONLY be added at the time of buying the policy—never later.',
      'It creates an irrevocable trust exclusively for your wife and/or children.',
    ],
    sections: [
      {
        id: 'mwp-rules',
        heading: 'Who Should Opt for MWP Act Endorsement?',
        paragraphs: ['Essential for married men who are:'],
        bullets: [
          'Business owners, startup founders, or partners with commercial guarantees.',
          'Professionals with large home, car, or personal loans.',
          'Anyone wanting to ensure 100% of the term payout goes strictly to their spouse/children.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I add MWP Act to my existing term policy?',
        answer:
          'No. Under Section 6 of the MWP Act, it must be opted for during initial policy purchase.',
      },
    ],
    relatedSlugs: ['nominee-vs-legal-heir', 'term-insurance-guide', 'why-term-insurance'],
  },

  'review-your-cover': {
    slug: 'review-your-cover',
    category: 'Term Insurance',
    navKey: 'term',
    bookingCategory: 'Term',
    eyebrow: 'ALREADY INSURED?',
    title: 'Annual Term Cover & Portfolio Review',
    subtitle:
      'Marriage, a new child, or a new home loan changes your family’s protection needs. Review whether your existing term cover is still adequate.',
    readTime: '3 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Recalculate your term need whenever your income jumps 30%+ or you take a new loan.',
      'Verify nominee details and MWP status across all active life policies.',
    ],
    sections: [
      {
        id: 'review-triggers',
        heading: '4 Life Events That Trigger a Term Review',
        paragraphs: ['Check your coverage whenever any of these occur:'],
        bullets: [
          'Getting married or welcoming a child',
          'Taking a home or business loan',
          'Significant salary or business income growth',
          'Parents becoming financially dependent on you',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should I cancel an old term policy to buy a bigger one?',
        answer:
          'Often it is cheaper to keep the older low-premium policy and layer a second term policy for the additional gap.',
      },
    ],
    relatedSlugs: ['term-cover-calculator', 'nominee-vs-legal-heir', 'mwp-act-protection'],
  },

  'nominee-vs-legal-heir': {
    slug: 'nominee-vs-legal-heir',
    category: 'Term Insurance',
    navKey: 'term',
    bookingCategory: 'Term',
    eyebrow: 'ALREADY INSURED?',
    title: 'Nominee vs Legal Heir in Life Insurance (Beneficial Nominee)',
    subtitle:
      'Under Section 39 of the Insurance Act (2015 amendment), naming your spouse, parents, or children as "Beneficial Nominees" gives them legal ownership of the payout.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Immediate family (spouse, children, parents) qualify as Beneficial Nominees with full payout rights.',
      'Always keep nominee KYC and percentages updated after marriage or childbirth.',
    ],
    sections: [
      {
        id: 'nominee-rules',
        heading: 'How to Prevent Nomination Disputes',
        paragraphs: ['Take these two simple steps on every life policy:'],
        bullets: [
          'Name spouse, children, or parents explicitly as Beneficial Nominees.',
          'If naming a minor child, appoint a trusted adult Appointee.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I split the nomination between my spouse and parents?',
        answer:
          'Yes, most insurers allow percentage splits (e.g., 70% spouse, 30% mother) cleanly on the policy record.',
      },
    ],
    relatedSlugs: ['mwp-act-protection', 'review-your-cover', 'term-death-claim-guide'],
  },

  'know-your-term-policy': {
    slug: 'know-your-term-policy',
    category: 'Term Insurance',
    navKey: 'term',
    bookingCategory: 'Term',
    eyebrow: 'TERM POLICY AUDIT',
    title: 'Know Your Term Policy: Sum Assured, Tenure & Nominee Check',
    subtitle:
      'Already own a term or life policy? Review whether your cover amount, policy end-age, riders, and nominee/MWP status actually protect your family.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Verify whether you hold a Pure Term plan or a low-cover Endowment/ULIP plan.',
      'Check if your sum assured covers 12x–15x annual income + outstanding loans.',
    ],
    sections: [
      {
        id: 'term-audit',
        heading: '4 Checkpoints in a Term Policy Audit',
        paragraphs: ['Bring your existing policy schedule to a 1:1 call and we check:'],
        bullets: [
          '1. Pure Term vs Return-of-Premium / Endowment structure',
          '2. Coverage adequacy against current income and loans',
          '3. Policy tenure (covering up to age 60–65)',
          '4. Beneficial Nominee & MWP Act status',
        ],
      },
    ],
    faqs: [
      {
        question: 'What if I have an old LIC/endowment policy with ₹5L cover?',
        answer:
          'We evaluate its paid-up/surrender math and usually recommend adding a separate Pure Term plan so your family has true ₹1 Cr+ protection.',
      },
    ],
    relatedSlugs: ['review-your-cover', 'term-cover-calculator', 'life-vs-term-explained'],
  },

  // =========================================================================
  // CLAIMS PAGES
  // =========================================================================
  'emergency-hospitalisation-guide': {
    slug: 'emergency-hospitalisation-guide',
    category: 'Claims',
    navKey: 'claims',
    bookingCategory: 'Health',
    eyebrow: 'IN A CRISIS NOW',
    title: 'Emergency Hospitalisation: First 24 Hours Checklist',
    subtitle:
      'What to do at the hospital admission desk so cashless pre-authorisation is approved smoothly without unnecessary delays.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Submit your e-health card + patient Aadhaar/PAN at the hospital Insurance/TPA desk immediately.',
      'Inform your insurer/TPA within 24 hours of emergency admission (even if the hospital is non-network).',
      'Ensure the initial doctor’s admission note states exact symptoms & duration accurately.',
    ],
    sections: [
      {
        id: 'first-24-hours',
        heading: 'Step-by-Step Hospital Desk Action Plan',
        paragraphs: ['Follow these steps during an urgent admission:'],
        bullets: [
          '1. Carry the patient’s policy copy / e-card and Government Photo ID.',
          '2. Ask the TPA desk to send the Pre-Authorisation Form with the treating doctor’s indoor note.',
          '3. Ensure your room category matches your policy’s room-rent eligibility.',
          '4. Keep copies of all lab reports, prescriptions, and interim deposit receipts.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What if cashless pre-auth is denied in an emergency?',
        answer:
          'Denial of cashless pre-auth does NOT mean your claim is rejected. Proceed with treatment, collect all original bills and discharge papers, and file for reimbursement.',
      },
    ],
    relatedSlugs: ['claims-hub', 'cashless-walkthrough', 'reimbursement-checklist'],
  },

  'claim-rejected-reasons-fixes': {
    slug: 'claim-rejected-reasons-fixes',
    category: 'Claims',
    navKey: 'claims',
    bookingCategory: 'Health',
    eyebrow: 'IN A CRISIS NOW',
    title: 'Claim Rejected or Queried? Top Reasons & How to Fix Them',
    subtitle:
      'Do not accept a claim rejection at face value. Learn the most common reasons insurers cite and the exact medical/documentary evidence needed to challenge them.',
    readTime: '6 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Always request the formal written rejection letter citing the exact policy clause.',
      'Many rejections stem from misread doctor notes (e.g., wrong duration of hypertension/diabetes)—a treating doctor’s clarification letter often resolves this.',
    ],
    sections: [
      {
        id: 'rejection-fixes-table',
        heading: 'Common Rejection Reasons & Practical Fixes',
        paragraphs: ['Match your rejection reason with the right next step:'],
        table: {
          title: 'Rejection Diagnosis & Action Plan',
          headers: ['Cited Reason', 'What Usually Happened', 'How to Respond'],
          rows: [
            ['Non-disclosure of PED', 'Typo in admission sheet / prior history misread', 'Obtain treating doctor’s certificate clarifying exact onset date'],
            ['Not Medically Necessary', 'Hospitalisation for observation/diagnostics only', 'Submit doctor justification explaining why indoor care was required'],
            ['Missing Documents', 'Incomplete indoor case papers or break-up bills', 'Collect stamped hospital records & submit via Grievance portal'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Can Money Prabha review my rejection letter?',
        answer:
          'Yes—click "Request Claim Assistance" above and share the insurer name and rejection reason so we can guide you on the documentation and escalation steps.',
      },
    ],
    relatedSlugs: ['insurance-ombudsman-step-by-step', 'grievance-escalation-support', 'claims-hub'],
  },

  'hospital-bill-deduction-review': {
    slug: 'hospital-bill-deduction-review',
    category: 'Claims',
    navKey: 'claims',
    bookingCategory: 'Health',
    eyebrow: 'IN A CRISIS NOW',
    title: 'Hospital Bill & Deduction Review: Spot Unfair Cuts',
    subtitle:
      'Received a shorter claim payout than expected? Understand valid non-payable consumables vs wrongful proportionate or tariff deductions.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Always ask the insurer/TPA for the line-by-line Claim Settlement / Deduction Sheet.',
      'Check if proportionate deduction was applied mistakenly despite Single Private Room eligibility.',
    ],
    sections: [
      {
        id: 'deduction-checks',
        heading: 'How to Audit Your Settlement Sheet',
        paragraphs: ['Compare each deduction against your policy schedule:'],
        bullets: [
          'Verify room-rent category vs billed room tariff.',
          'Check if non-medical items were covered under your policy’s Consumables Rider.',
          'Challenge duplicate or unexplained "reasonable & customary" cuts with hospital tariff proof.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I appeal a partial deduction after discharge?',
        answer:
          'Yes. You can file a representation with the insurer’s claims team and Grievance Redressal Officer along with the itemised bill and settlement sheet.',
      },
    ],
    relatedSlugs: ['claim-rejected-reasons-fixes', 'insurance-ombudsman-step-by-step', 'claims-hub'],
  },

  'insurance-ombudsman-step-by-step': {
    slug: 'insurance-ombudsman-step-by-step',
    category: 'Claims',
    navKey: 'claims',
    bookingCategory: 'Health',
    eyebrow: 'ESCALATION GUIDE',
    title: 'Insurance Ombudsman: Step-by-Step Free Escalation Guide',
    subtitle:
      'For disputed claims up to ₹50 Lakh, the Insurance Ombudsman provides a free, independent, and binding resolution without needing a lawyer.',
    readTime: '5 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'You must first file a written complaint with the insurer’s Grievance Redressal Officer (GRO) and wait up to 30 days.',
      'Ombudsman awards are binding on the insurance company (up to ₹50 Lakh claim value).',
    ],
    sections: [
      {
        id: 'ombudsman-steps',
        heading: '3-Step Escalation Timeline',
        paragraphs: ['Follow this official sequence so your complaint is accepted smoothly:'],
        bullets: [
          'Step 1: Email the insurer’s Grievance Redressal Officer (GRO) and log the ticket on IRDAI Bima Bharosa.',
          'Step 2: If unsatisfied or no reply in 30 days, file Form P-II / online complaint with your regional Insurance Ombudsman.',
          'Step 3: Attend the concise hearing (in-person or video) with your chronological paper trail.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is there any fee to approach the Insurance Ombudsman?',
        answer: 'No, the Insurance Ombudsman process is completely free for policyholders.',
      },
    ],
    relatedSlugs: ['claim-rejected-reasons-fixes', 'grievance-escalation-support', 'claims-hub'],
  },

  'cashless-walkthrough': {
    slug: 'cashless-walkthrough',
    category: 'Claims',
    navKey: 'claims',
    bookingCategory: 'Health',
    eyebrow: 'HOW A CLAIM WORKS',
    title: 'Cashless Hospitalisation Walkthrough: Admission to Discharge',
    subtitle:
      'Know the exact timeline from Pre-Authorisation submission to Final Discharge Approval so you avoid last-minute billing delays.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Planned admissions should be intimated 48–72 hours prior for pre-auth before admission.',
      'Final discharge approval typically takes 3–6 hours after the hospital uploads the final bill & discharge summary.',
    ],
    sections: [
      {
        id: 'cashless-flow',
        heading: '5 Stages of a Cashless Claim',
        paragraphs: ['Stay proactive at each stage:'],
        bullets: [
          '1. Submit e-health card & ID at the hospital TPA desk.',
          '2. Initial pre-authorisation (usually approved for an initial deposit amount).',
          '3. Enhancement requests if stay extends or surgical costs rise.',
          '4. Final bill + discharge summary uploaded by hospital.',
          '5. Final approval letter issued; settle only non-payable consumables if applicable.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why does discharge take a few hours on the final day?',
        answer:
          'The hospital billing team must finalise all pharmacy/lab entries before the TPA medical team audits the final itemised bill.',
      },
    ],
    relatedSlugs: ['emergency-hospitalisation-guide', 'reimbursement-checklist', 'claims-hub'],
  },

  'reimbursement-checklist': {
    slug: 'reimbursement-checklist',
    category: 'Claims',
    navKey: 'claims',
    bookingCategory: 'Health',
    eyebrow: 'HOW A CLAIM WORKS',
    title: 'Reimbursement Claim Checklist: Every Document You Need',
    subtitle:
      'Treated at a non-network hospital or paid upfront? Use this complete document checklist before submitting your reimbursement docket.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Submit original stamped bills, payment receipts, and signed discharge summary within 15–30 days of discharge.',
      'Keep scanned PDFs of every single page before handing originals to the TPA.',
    ],
    sections: [
      {
        id: 'reimbursement-docs',
        heading: 'Mandatory Reimbursement Documents',
        paragraphs: ['Tick off every item before courier/upload:'],
        bullets: [
          'Duly filled & signed Claim Form (Part A & Part B by hospital)',
          'Original signed Discharge Summary & Indoor Case Papers (if requested)',
          'Original final itemised hospital bill + numbered payment receipts',
          'Original diagnostic reports (blood, X-ray, MRI) & pharmacy bills with prescriptions',
          'Cancelled cheque / bank passbook copy + KYC of policyholder',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I also claim pre- and post-hospitalisation bills?',
        answer:
          'Yes! Keep all related doctor consultations, medicines, and lab bills from 30–60 days before admission and 60–180 days after discharge.',
      },
    ],
    relatedSlugs: ['cashless-walkthrough', 'hospital-bill-deduction-review', 'claims-hub'],
  },

  'term-death-claim-guide': {
    slug: 'term-death-claim-guide',
    category: 'Claims',
    navKey: 'claims',
    bookingCategory: 'Term',
    eyebrow: 'HOW A CLAIM WORKS',
    title: 'Term Insurance Death Claim Guide for Families',
    subtitle:
      'A clear, compassionate checklist for nominees to intimate and settle a term life insurance claim smoothly.',
    readTime: '5 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Inform the life insurer promptly via their claims helpline/portal with policy number and death certificate.',
      'Under IRDAI rules, straightforward claims (no investigation needed) must be settled within 15–30 days.',
    ],
    sections: [
      {
        id: 'term-claim-docs',
        heading: 'Documents Required for a Term Death Claim',
        paragraphs: ['Keep these documents organised:'],
        bullets: [
          'Original Policy Bond (or e-Policy copy) & Claim Intimation Form',
          'Municipal Death Certificate (certified copy)',
          'Hospital Death Summary / Medical Attendant’s Certificate (if hospitalised)',
          'FIR & Post-Mortem Report (only in accidental death cases)',
          'Nominee’s PAN, Aadhaar, and cancelled bank cheque for NEFT payout',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can Money Prabha assist a nominee during a term claim?',
        answer:
          'Yes. Our family-first advisory model ensures nominees have direct human guidance on documentation and insurer follow-ups during a difficult time.',
      },
    ],
    relatedSlugs: ['nominee-vs-legal-heir', 'mwp-act-protection', 'claims-hub'],
  },

  'claim-documentation-assistance': {
    slug: 'claim-documentation-assistance',
    category: 'Claims',
    navKey: 'claims',
    bookingCategory: 'Health',
    eyebrow: 'CLAIM SUPPORT',
    title: 'Claim Documentation Assistance Desk',
    subtitle:
      'Incomplete paperwork is the #1 cause of delayed claims. Get structured checklists for cashless, reimbursement, and pre/post-hospitalisation submissions.',
    readTime: '3 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Organise bills chronologically with matching doctor prescriptions.',
      'Verify hospital stamp & registration number on every original invoice.',
    ],
    sections: [
      {
        id: 'doc-support',
        heading: 'How Our Documentation Desk Helps',
        paragraphs: ['Submit a Claim Assistance request to get guidance on:'],
        bullets: [
          'Reviewing pre-authorisation & discharge documentation completeness',
          'Drafting clear replies to TPA medical queries',
          'Organising pre- and post-hospitalisation claim packets',
        ],
      },
    ],
    faqs: [
      {
        question: 'Who makes the final claim approval decision?',
        answer:
          'Final claim approval and settlement decisions rest solely with the insurance company under policy terms; Money Prabha provides procedural and documentation guidance.',
      },
    ],
    relatedSlugs: ['reimbursement-checklist', 'tpa-insurer-follow-up', 'claims-hub'],
  },

  'tpa-insurer-follow-up': {
    slug: 'tpa-insurer-follow-up',
    category: 'Claims',
    navKey: 'claims',
    bookingCategory: 'Health',
    eyebrow: 'CLAIM SUPPORT',
    title: 'TPA & Insurer Follow-Up Guidance',
    subtitle:
      'Stuck waiting on a TPA query or enhancement approval? Learn how to track claim reference numbers and escalate stalled reviews.',
    readTime: '3 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Always note down the Claim Intimation / Pre-Auth ID and TPA email trail.',
      'Respond to interim medical queries with exact treating-doctor notes rather than verbal summaries.',
    ],
    sections: [
      {
        id: 'followup-steps',
        heading: 'Keeping Your Claim Moving',
        paragraphs: ['Follow these steps when a TPA review stalls:'],
        bullets: [
          'Request the exact query text from the hospital TPA desk.',
          'Get a signed clarification from the treating consultant directly addressing the query.',
          'Escalate via the insurer’s nodal claims desk if pending beyond TAT.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long should a cashless enhancement take?',
        answer:
          'Typically 2–4 hours once the hospital submits updated clinical notes and interim bill.',
      },
    ],
    relatedSlugs: ['cashless-walkthrough', 'grievance-escalation-support', 'claims-hub'],
  },

  'grievance-escalation-support': {
    slug: 'grievance-escalation-support',
    category: 'Claims',
    navKey: 'claims',
    bookingCategory: 'Health',
    eyebrow: 'CLAIM SUPPORT',
    title: 'Grievance & Escalation Support',
    subtitle:
      'When standard claims support stalls, escalate formally through the Insurer Grievance Redressal Officer (GRO), IRDAI Bima Bharosa, and the Insurance Ombudsman.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    keyTakeaways: [
      'Always keep escalation emails factual, chronological, and backed by policy clause numbers.',
      'Log unresolved complaints on IRDAI’s Bima Bharosa portal to create an official regulatory trail.',
    ],
    sections: [
      {
        id: 'escalation-ladder',
        heading: 'Official Escalation Ladder',
        paragraphs: ['Follow the 3-tier escalation path:'],
        bullets: [
          'Level 1: Insurer Grievance Redressal Officer (GRO)',
          'Level 2: IRDAI Bima Bharosa Portal',
          'Level 3: Insurance Ombudsman (for claims up to ₹50 Lakh)',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long do insurers have to reply to a GRO complaint?',
        answer: 'Insurers are expected to resolve or respond within 15–30 days under IRDAI norms.',
      },
    ],
    relatedSlugs: ['insurance-ombudsman-step-by-step', 'claim-rejected-reasons-fixes', 'claims-hub'],
  },
};
