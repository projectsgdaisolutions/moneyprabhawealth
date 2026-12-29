export type MegaMenuKey = 'health' | 'term' | 'claims';

export interface MegaMenuLinkItem {
  label: string;
  title: string;
  summary: string;
  highlights: string[];
  actionType: 'guide' | 'booking' | 'claim' | 'faq' | 'section';
  targetCategory?: 'Health' | 'Term' | 'SIP';
  targetSectionId?: string;
}

export interface MegaMenuColumn {
  heading: string;
  items: MegaMenuLinkItem[];
  ctaCard?: {
    label: string;
    title: string;
    summary: string;
    highlights: string[];
    actionType: 'guide' | 'booking' | 'claim';
    targetCategory?: 'Health' | 'Term' | 'SIP';
  };
}

export interface MegaMenuFooterBar {
  prefixLabel?: string;
  quickLinks: MegaMenuLinkItem[];
  allArticlesLink: MegaMenuLinkItem;
  showExpertButton?: boolean;
}

export interface MegaMenuConfig {
  key: MegaMenuKey;
  columns: MegaMenuColumn[];
  footer: MegaMenuFooterBar;
}

export const MEGA_MENUS: Record<MegaMenuKey, MegaMenuConfig> = {
  health: {
    key: 'health',
    columns: [
      {
        heading: 'Start Here',
        items: [
          {
            label: 'Why Health Insurance?',
            title: 'Why Health Insurance Matters for Every Indian Family',
            summary:
              'Medical inflation in Indian metro and tier-2 hospitals rises faster than general inflation. A dedicated health plan protects your long-term savings and investments from sudden hospitalisation expenses.',
            highlights: [
              'Shields emergency funds and SIPs from sudden surgical or ICU bills',
              'Covers pre-hospitalisation, daycare procedures, and post-hospitalisation care',
              'Provides cashless treatment access across network hospitals',
            ],
            actionType: 'guide',
            targetCategory: 'Health',
          },
          {
            label: 'Health Insurance Guide',
            title: 'Complete Health Insurance Buying Checklist',
            summary:
              'Before choosing a policy, evaluate room-rent rules, disease-wise sub-limits, waiting periods, and claim settlement track records rather than looking at premium alone.',
            highlights: [
              'Opt for No Room-Rent Capping to avoid proportionate deductions',
              'Check consumables cover, restoration benefit, and no-claim bonus rules',
              'Disclose all pre-existing conditions honestly during proposal',
            ],
            actionType: 'guide',
            targetCategory: 'Health',
          },
          {
            label: 'Coverage Calculator',
            title: 'How to Estimate Your Family Health Cover',
            summary:
              'Your ideal sum insured depends on your city tier, hospital preference, number of family members, and age profile.',
            highlights: [
              'Metro Cities (Mumbai, Delhi NCR, Bengaluru): ₹15L – ₹25L+ recommended',
              'Tier-2 / Tier-3 Cities: ₹10L – ₹15L base cover + Super Top-Up option',
              'Schedule a 1:1 session with Money Prabha to size your cover accurately',
            ],
            actionType: 'booking',
            targetCategory: 'Health',
          },
          {
            label: 'Frequently Asked Questions',
            title: 'Health Insurance FAQs',
            summary: 'Browse answers to common questions on policy selection, renewals, and claim support.',
            highlights: [],
            actionType: 'section',
            targetSectionId: 'faq',
          },
          {
            label: 'Insurance for NRIs',
            title: 'Health Insurance Guidance for NRIs & Returning Indians',
            summary:
              'NRIs can cover parents residing in India or purchase individual/family health plans for upcoming visits and planned relocation back to India.',
            highlights: [
              'Dedicated policies for parents living in India with local cashless network support',
              'Serve waiting periods early if planning to return to India in 2–4 years',
              '1:1 video consultations available across international time zones',
            ],
            actionType: 'booking',
            targetCategory: 'Health',
          },
        ],
      },
      {
        heading: 'Choose a Plan',
        items: [
          {
            label: 'Best Health Plans 2026',
            title: 'Best Health Insurance Plans in India (2026)',
            summary:
              'There is no single "best" policy for everyone. Money Prabha shortlists plans based on your family’s medical profile, city hospital network, and budget.',
            highlights: [
              'Unbiased comparison across leading health insurers',
              'Focus on clean policy wordings with zero room-rent capping',
              'Personalised shortlist shared after understanding your needs',
            ],
            actionType: 'booking',
            targetCategory: 'Health',
          },
          {
            label: 'How Much Cover Do I Need',
            title: 'Sizing Your Sum Insured for Medical Inflation',
            summary:
              'A single cardiac or orthopedic hospitalisation in a private hospital can cost ₹5L–₹12L. Choosing an adequate base cover today prevents under-insurance later.',
            highlights: [
              'Account for medical inflation over the next 5–10 years',
              'Separate senior parents from young family floaters so premiums stay balanced',
              'Use cumulative bonus and restoration features wisely',
            ],
            actionType: 'guide',
            targetCategory: 'Health',
          },
          {
            label: 'Cover for Parents Above 50',
            title: "Parents' Health Insurance (Ages 50–60)",
            summary:
              'Buying health insurance for parents in their 50s requires careful comparison of pre-existing disease waiting periods and co-payment clauses.',
            highlights: [
              'Compare 1-year, 2-year, and 3-year PED waiting period options',
              'Check mandatory co-pay percentages vs. zero co-pay riders',
              'Verify cashless hospital tie-ups near your parents’ residence',
            ],
            actionType: 'booking',
            targetCategory: 'Health',
          },
          {
            label: 'Senior Citizen Plans (60+)',
            title: 'Senior Citizen Health Coverage (60+ Years)',
            summary:
              'Dedicated senior citizen plans offer tailored underwriting for hypertension, diabetes, and age-related care with transparent terms.',
            highlights: [
              'Understand sub-limits on cataract, joint replacement, and modern treatments',
              'Evaluate domiciliary hospitalisation and daycare treatment coverage',
              'Get step-by-step guidance on medical underwriting disclosures',
            ],
            actionType: 'booking',
            targetCategory: 'Health',
          },
        ],
        ctaCard: {
          label: 'Know Your Policy',
          title: 'Know Your Existing Health Policy',
          summary:
            'Already own a health insurance policy? Share your policy details for a structured review of room-rent limits, waiting periods, and coverage gaps.',
          highlights: [
            'Identify hidden sub-limits or co-payment clauses before a hospitalisation',
            'Check if your sum insured keeps pace with current hospital costs',
            'Clear, jargon-free walkthrough with Money Prabha',
          ],
          actionType: 'booking',
          targetCategory: 'Health',
        },
      },
      {
        heading: 'Understand the Terms',
        items: [
          {
            label: 'Waiting Periods',
            title: 'Initial, Specific Illness & Pre-Existing Waiting Periods',
            summary:
              'Every health policy includes three distinct waiting periods before full coverage begins.',
            highlights: [
              'Initial Waiting Period: Typically 30 days for non-accidental hospitalisations',
              'Specific Illnesses: Usually 24 months for listed conditions (e.g., hernia, cataract)',
              'Pre-Existing Diseases (PED): Typically 24–36 months from policy inception',
            ],
            actionType: 'guide',
            targetCategory: 'Health',
          },
          {
            label: 'Room Rent Limits',
            title: 'Why Room-Rent Capping Matters at Claim Time',
            summary:
              'If your policy caps room rent at 1% of sum insured or a specific room category and you choose a higher room, insurers apply proportionate deductions across the entire hospital bill.',
            highlights: [
              'Choosing a higher room increases doctor fees, OT, and diagnostic charges proportionally',
              'Prefer plans with "Single Private AC Room" or "No Room-Rent Capping"',
            ],
            actionType: 'guide',
            targetCategory: 'Health',
          },
          {
            label: 'Restoration Benefit',
            title: 'How Sum Insured Restoration Works',
            summary:
              'Restoration refills your base sum insured if it gets exhausted during a policy year, safeguarding other family members or subsequent hospitalisations.',
            highlights: [
              'Check whether restoration triggers on partial or complete exhaustion',
              'Verify if restoration applies to the same illness or unrelated illnesses',
            ],
            actionType: 'guide',
            targetCategory: 'Health',
          },
          {
            label: 'Co-pay',
            title: 'Understanding Co-Payment Clauses',
            summary:
              'Co-payment is the fixed percentage of an admissible claim bill that the policyholder agrees to pay out of pocket.',
            highlights: [
              'Common in senior citizen plans or zone-upgrade hospitalisations',
              'Zero co-pay policies keep out-of-pocket expenses predictable during emergencies',
            ],
            actionType: 'guide',
            targetCategory: 'Health',
          },
          {
            label: 'No Claim Bonus',
            title: 'No Claim Bonus (NCB) & Cumulative Bonus',
            summary:
              'Insurers reward claim-free years by increasing your sum insured by 10% to 50% per year up to a maximum cap.',
            highlights: [
              'Builds higher protection over time without proportional premium jumps',
              'Check whether a small claim reduces your accumulated bonus on renewal',
            ],
            actionType: 'guide',
            targetCategory: 'Health',
          },
        ],
      },
    ],
    footer: {
      prefixLabel: 'ALREADY INSURED?',
      quickLinks: [
        {
          label: 'Renew',
          title: 'Pre-Renewal Policy Checkup',
          summary:
            'Review your existing coverage before renewing to ensure your sum insured, family additions, and terms remain up to date.',
          highlights: [
            'Check if newborn or spouse addition is needed',
            'Evaluate top-up or sum-insured enhancement at renewal',
          ],
          actionType: 'booking',
          targetCategory: 'Health',
        },
        {
          label: 'Claims Support',
          title: 'Health Insurance Claim Support',
          summary: 'Need guidance for cashless or reimbursement hospitalisation claims?',
          highlights: [],
          actionType: 'section',
          targetSectionId: 'claims',
        },
        {
          label: 'Porting',
          title: 'Health Insurance Portability Guidance',
          summary:
            'Porting lets you move your health policy to another insurer while carrying forward accrued waiting-period credits.',
          highlights: [
            'Initiate portability request at least 45–60 days before your renewal date',
            'Subject to underwriting acceptance by the new insurer',
            'Discuss pros and cons with Money Prabha before porting',
          ],
          actionType: 'booking',
          targetCategory: 'Health',
        },
      ],
      allArticlesLink: {
        label: 'All health articles →',
        title: 'Health Insurance Articles & Guides',
        summary: '',
        highlights: [],
        actionType: 'section',
        targetSectionId: 'categories',
      },
      showExpertButton: true,
    },
  },

  term: {
    key: 'term',
    columns: [
      {
        heading: 'Start Here',
        items: [
          {
            label: 'Why Term Insurance?',
            title: 'Why Pure Term Insurance is Essential',
            summary:
              'Term life insurance provides high financial protection at an affordable premium so your spouse, children, and parents can maintain their lifestyle and meet goals if you are not around.',
            highlights: [
              'Pure income replacement without mixing high-cost investment charges',
              'Protects home loans, children’s higher education, and household expenses',
              'Locks in lower premiums when purchased early in your career',
            ],
            actionType: 'guide',
            targetCategory: 'Term',
          },
          {
            label: 'Term Insurance Guide',
            title: 'Step-by-Step Term Insurance Planning Guide',
            summary:
              'Learn how to choose the right sum assured, policy tenure, payout structure, and disclosures.',
            highlights: [
              'Avoid paying extra for Return-of-Premium (TROP) plans in most cases',
              'Choose cover up to your active earning/retirement age (typically 60–65)',
              'Ensure complete accuracy in medical, tobacco, and income disclosures',
            ],
            actionType: 'guide',
            targetCategory: 'Term',
          },
          {
            label: 'Find Your Life Cover',
            title: 'Calculate Your Ideal Term Life Cover',
            summary:
              'A structured life cover calculation balances your annual income, outstanding loans, future family milestones, and existing assets.',
            highlights: [
              'Typically 15x–20x of annual take-home income plus major liabilities',
              'Adjusts for children’s education corpus and spouse’s financial independence',
              'Book a 1:1 call with Money Prabha for a personalized cover calculation',
            ],
            actionType: 'booking',
            targetCategory: 'Term',
          },
          {
            label: 'Term Cover for NRIs',
            title: 'Term Insurance Options for NRIs',
            summary:
              'NRIs can purchase Indian term insurance plans with convenient tele-medical or global medical underwriting options.',
            highlights: [
              'Covers available across major global residence countries',
              'Guidance on KYC, NRI bank account payment, and medical scheduling',
            ],
            actionType: 'booking',
            targetCategory: 'Term',
          },
        ],
      },
      {
        heading: 'Choose a Plan',
        items: [
          {
            label: 'Best Term Plans 2026',
            title: 'Best Term Insurance Plans in 2026',
            summary:
              'We compare claim settlement consistency, amount settlement ratio, solvency ratios, rider flexibility, and underwriting friendliness across top Indian life insurers.',
            highlights: [
              'Transparent comparison tailored to salaried & self-employed profiles',
              'Clear explanation of policy terms and claim documentation',
            ],
            actionType: 'booking',
            targetCategory: 'Term',
          },
          {
            label: 'How Much Cover Do I Need',
            title: 'Right-Sizing Your Term Cover',
            summary:
              'Under-insuring leaves dependents vulnerable to inflation; over-insuring strains monthly cash flow. Find the balanced sweet spot.',
            highlights: [
              'Factor in home/business loans + 15–20 years of household expenses',
              'Pair term cover with disciplined monthly SIPs for long-term wealth',
            ],
            actionType: 'guide',
            targetCategory: 'Term',
          },
          {
            label: 'Best ₹1 Crore Term Plans',
            title: 'Planning ₹1 Crore to ₹5 Crore Term Protection',
            summary:
              'Understand income eligibility proofs, financial underwriting requirements, and medical checkups for high-value term policies.',
            highlights: [
              'Income proof guidelines for salaried employees and business owners',
              'How to structure lump-sum vs. monthly income payout for dependents',
            ],
            actionType: 'booking',
            targetCategory: 'Term',
          },
          {
            label: '₹1 Crore: What It Costs',
            title: '₹1 Crore Term Insurance: What It Costs by Age',
            summary:
              'Compare indicative monthly and annual premiums for ₹1 Crore pure term cover across age brackets 25 to 45, plus Regular Pay vs Limited Pay math.',
            highlights: [
              'Regular Pay usually offers the lowest total present-value cost',
              'Locking in early in your 20s or 30s saves 40%–60% over the policy term',
            ],
            actionType: 'guide',
            targetCategory: 'Term',
          },
        ],
        ctaCard: {
          label: 'Know Your Policy',
          title: 'Review Your Existing Life Insurance',
          summary:
            'Holding traditional endowment/money-back policies or an older term plan? Get an unbiased check on whether your family’s life cover is truly sufficient.',
          highlights: [
            'Evaluate actual death benefit vs. your family’s current expenses',
            'Verify nominee details and Married Women’s Property (MWP) Act applicability',
          ],
          actionType: 'booking',
          targetCategory: 'Term',
        },
      },
      {
        heading: 'Understand the Terms',
        items: [
          {
            label: 'Tenure',
            title: 'Choosing the Right Policy Term (Tenure)',
            summary:
              'Term insurance is meant to replace your working income until your dependents become financially self-reliant and your major liabilities are paid off.',
            highlights: [
              'Coverage up to age 60 or 65 is optimal for most working professionals',
              'Whole-life (till age 85–99) plans significantly increase premiums unnecessarily',
            ],
            actionType: 'guide',
            targetCategory: 'Term',
          },
          {
            label: 'Riders',
            title: 'Evaluating Term Insurance Riders',
            summary:
              'Riders add targeted protection to your base term plan at a nominal extra cost.',
            highlights: [
              'Critical Illness Rider: Lump-sum payout on diagnosis of listed major illnesses',
              'Waiver of Premium Rider: Waives future premiums on permanent disability or critical illness',
              'Accidental Death Benefit: Optional add-on; prioritize base cover first',
            ],
            actionType: 'guide',
            targetCategory: 'Term',
          },
          {
            label: 'Medical Test',
            title: 'Medical Underwriting in Term Insurance',
            summary:
              'Insurers often schedule a free home-visit or diagnostic-center health checkup before issuing high-cover term policies.',
            highlights: [
              'Completing medical tests strengthens policy validity at claim time',
              'Always disclose smoking/alcohol habits and past treatments truthfully',
            ],
            actionType: 'guide',
            targetCategory: 'Term',
          },
          {
            label: 'Tax Benefits 80C',
            title: 'Tax Rules for Term Insurance (80C & 10(10D))',
            summary:
              'Understand how premiums and claim payouts are treated under Indian income tax laws.',
            highlights: [
              'Premiums eligible under Section 80C (under the old tax regime)',
              'Death benefit received by nominees is exempt under Section 10(10D)',
            ],
            actionType: 'guide',
            targetCategory: 'Term',
          },
        ],
      },
      {
        heading: 'Life vs Term Insurance',
        items: [
          {
            label: 'Life vs Term, Explained',
            title: 'Pure Term Insurance vs. Savings Life Policies',
            summary:
              'Keeping insurance and wealth creation separate gives your family higher protection and better long-term financial flexibility.',
            highlights: [
              'Pure Term Plan = High life cover at low annual cost',
              'SIPs / Mutual Funds = Transparent, flexible long-term wealth building',
            ],
            actionType: 'guide',
            targetCategory: 'Term',
          },
          {
            label: '7 Types of Life Insurance',
            title: '7 Types of Life Insurance in India Explained',
            summary:
              'Compare Pure Term, Term with Return of Premium (TROP), Endowment, Money-Back, ULIP, Whole Life, and Annuity policies.',
            highlights: [
              'Understand how mortality charges, lock-ins, and returns differ',
              'Choose the structure aligned with your family’s financial goals',
            ],
            actionType: 'guide',
            targetCategory: 'Term',
          },
          {
            label: 'Benefit Illustration',
            title: 'How to Read a Policy Benefit Illustration',
            summary:
              'Learn to distinguish guaranteed benefits from non-guaranteed projected illustrations before signing any life policy.',
            highlights: [
              'Check surrender value rules, premium payment term vs. policy term',
              'Ask Money Prabha to review any illustration before you commit',
            ],
            actionType: 'booking',
            targetCategory: 'Term',
          },
          {
            label: 'Guaranteed Plan Reviews',
            title: 'Guaranteed Return Plans & MWP Act Reviews',
            summary:
              'Evaluate actual post-tax XIRR of guaranteed life plans vs pure term + SIP, and learn how MWP Act protects payouts from creditors.',
            highlights: [
              'Compare 4.5%–5.5% guaranteed IRR vs inflation',
              'Use Section 6 MWP Act endorsement for pure term protection',
            ],
            actionType: 'booking',
            targetCategory: 'Term',
          },
        ],
      },
    ],
    footer: {
      prefixLabel: 'ALREADY INSURED?',
      quickLinks: [
        {
          label: 'Renew',
          title: 'Term Cover Adequacy Check',
          summary:
            'Major life milestones like marriage, home loan, or childbirth call for reviewing your existing life cover.',
          highlights: [
            'Check whether an additional term layer is needed for new liabilities',
            'Verify nominee and contact details are current',
          ],
          actionType: 'booking',
          targetCategory: 'Term',
        },
        {
          label: 'Claims Support',
          title: 'Term & Health Claim Support',
          summary: 'Guidance on documentation and insurer follow-up during claims.',
          highlights: [],
          actionType: 'section',
          targetSectionId: 'claims',
        },
        {
          label: 'Nominee vs Legal Heir',
          title: 'Nominee vs. Legal Heir in Life Insurance',
          summary:
            'A nominee receives the claim payout from the insurer as a trustee, while legal heirs hold ultimate succession rights unless covered under the MWP Act.',
          highlights: [
            'Keep nominee details updated after marriage or family changes',
            'Consider MWP Act endorsement for direct beneficiary ownership',
          ],
          actionType: 'guide',
          targetCategory: 'Term',
        },
      ],
      allArticlesLink: {
        label: 'All term articles →',
        title: 'Term Insurance Articles & Guides',
        summary: '',
        highlights: [],
        actionType: 'section',
        targetSectionId: 'categories',
      },
      showExpertButton: true,
    },
  },

  claims: {
    key: 'claims',
    columns: [
      {
        heading: 'In a Crisis Now',
        items: [
          {
            label: 'Cashless Pre-Auth Denied: 60-min Plan',
            title: 'Cashless Pre-Auth Denied? Your 60-Minute Action Plan',
            summary:
              'Stay calm and follow a clear 6-step sequence when cashless pre-authorisation is queried or denied at the hospital desk.',
            highlights: [
              'Denial of cashless is NOT denial of claim—you can still file for reimbursement',
              'Obtain the written query/denial reason from the TPA desk immediately',
              'Get a signed clinical clarification from the treating doctor within 60 minutes',
            ],
            actionType: 'claim',
          },
          {
            label: 'Claim Rejected? 7 Reasons & Fixes',
            title: 'Claim Rejected? 7 Reasons & Fixes',
            summary:
              'Many claim rejections stem from incomplete medical notes, misinterpreted history, or documentation gaps that can be addressed through structured representation.',
            highlights: [
              'Review the exact policy clause cited in the insurer’s denial letter',
              'Obtain a detailed clarification certificate from the treating doctor',
              'Submit a formal grievance escalation to the insurer’s GRO / Ombudsman',
            ],
            actionType: 'claim',
          },
          {
            label: 'Hospital Bill Audit',
            title: 'Hospital Bill Audit: Spot Unfair Deductions',
            summary:
              'Know which items are payable under your policy and how to spot billing errors or avoidable non-medical deductions.',
            highlights: [
              'Request an itemised final hospital bill before discharge',
              'Verify room-rent, consumables, and pharmacy line items against policy terms',
            ],
            actionType: 'claim',
          },
          {
            label: 'Insurance Ombudsman',
            title: 'Escalating Unresolved Claims to the Insurance Ombudsman',
            summary:
              'If an insurer fails to resolve a valid claim grievance within 30 days, policyholders can approach the Insurance Ombudsman free of charge.',
            highlights: [
              'Requires prior written complaint to the insurer’s Grievance Redressal Officer',
              'Compile chronological medical records, bills, and insurer correspondence',
            ],
            actionType: 'claim',
          },
        ],
      },
      {
        heading: 'How a Claim Works',
        items: [
          {
            label: 'Health Claim Guide (Overview)',
            title: 'Complete Health Insurance Claim Process',
            summary:
              'Understand the end-to-end flow for both planned and emergency hospitalisations.',
            highlights: [
              'Step 1: Intimation & Pre-Authorisation',
              'Step 2: Treatment & Interim Query Responses',
              'Step 3: Final Discharge Summary, Bill Verification & Settlement',
            ],
            actionType: 'section',
            targetSectionId: 'claims',
          },
          {
            label: 'Cashless Walkthrough',
            title: 'Cashless Claim Process at Network Hospitals',
            summary:
              'In a cashless claim, the insurer settles admissible hospital expenses directly with the network hospital.',
            highlights: [
              'For planned surgeries, submit pre-auth 48–72 hours before admission',
              'Final discharge approval typically takes 3–6 hours after final bill upload',
            ],
            actionType: 'claim',
          },
          {
            label: 'Reimbursement Checklist',
            title: 'Reimbursement Claim Document Checklist',
            summary:
              'If treated at a non-network hospital, pay the bill at discharge and submit original documents for reimbursement.',
            highlights: [
              'Original discharge summary, itemised hospital bill & payment receipts',
              'Signed claim form, diagnostic reports, prescriptions, and cancelled cheque',
              'Submit within the insurer’s stipulated window (typically 15–30 days post-discharge)',
            ],
            actionType: 'claim',
          },
          {
            label: 'Term Death Claim Guide',
            title: 'How Nominees File a Term Life Claim',
            summary:
              'A clear, compassionate checklist to help families submit a term insurance claim smoothly.',
            highlights: [
              'Notify the life insurer promptly with policy number and death certificate',
              'Submit nominee KYC, bank details, and hospital/medical records if applicable',
              'Money Prabha assists client families with paperwork organisation and follow-up',
            ],
            actionType: 'claim',
          },
        ],
      },
      {
        heading: 'Your Insurer',
        items: [
          {
            label: "Find Your Insurer's Guide",
            title: "Find Your Insurer's Claim Process & Helplines",
            summary:
              'Locate your insurer’s cashless intimation steps, TPA contact channels, and required hospitalisation documents.',
            highlights: [
              'Keep policy number, e-health card, and 24x7 TPA helpline handy',
              'Get procedural guidance from Money Prabha before submitting files',
            ],
            actionType: 'claim',
          },
          {
            label: 'Health/Life Complaint Ratios',
            title: 'Understanding Insurer Complaint & Settlement Ratios',
            summary:
              'Look beyond headline Claim Settlement Ratio—check complaints per 10,000 claims and Amount Settlement Ratio.',
            highlights: [
              'Lower complaint ratios indicate smoother TPA & claims handling',
              'Review multi-year trends rather than a single year’s data',
            ],
            actionType: 'claim',
          },
          {
            label: 'Grievance Letter Template',
            title: 'Grievance Escalation Letter Template & Checklist',
            summary:
              'Learn how to structure a factual, clause-referenced representation when contesting a partial deduction or rejection.',
            highlights: [
              'Align treating doctor’s medical justification with policy definitions',
              'Note: Final claim decisions rest solely with the insurer per policy terms',
            ],
            actionType: 'claim',
          },
        ],
        ctaCard: {
          label: 'Get Claim Assistance',
          title: 'Need Help With an Active Claim?',
          summary:
            'Submit your insurer name and claim details to get step-by-step procedural and documentation guidance from Money Prabha.',
          highlights: [
            'Guidance for Cashless, Reimbursement & Claim Rejection queries',
            'Clear communication on required hospital & TPA documents',
            'Note: Final settlement decisions are made solely by the insurer per policy terms',
          ],
          actionType: 'claim',
        },
      },
    ],
    footer: {
      quickLinks: [],
      allArticlesLink: {
        label: 'All claims articles →',
        title: 'All Claims Guides & Support',
        summary: '',
        highlights: [],
        actionType: 'section',
        targetSectionId: 'claims',
      },
      showExpertButton: false,
    },
  },
};
