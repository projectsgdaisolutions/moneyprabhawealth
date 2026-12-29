import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Umbrella,
  HeartPulse,
  AlertTriangle,
  Calculator,
  FileCheck2,
} from 'lucide-react';
import type { AdvisorConfig } from '../config/advisorConfig';

export type GuideType = 'health' | 'term';

interface InsuranceGuidePageProps {
  type: GuideType;
  config: AdvisorConfig;
  onBack: () => void;
  onBookCall: (cat: 'Health' | 'Term') => void;
  onOpenQuoteForm: (cat: 'Health' | 'Term') => void;
}

const HEALTH_INSURERS: Record<string, string[]> = {
  'HDFC ERGO': ['Optima Secure', 'Optima Restore', 'Energy (Diabetes/BP)'],
  'Care Health': ['Care Supreme', 'Care Advantage', 'Care Senior'],
  'Niva Bupa': ['ReAssure 2.0', 'Aspire Titanium+', 'Senior First'],
  'Star Health': ['Comprehensive', 'Assure', 'Senior Citizens Red Carpet'],
  'ICICI Lombard': ['Elevate', 'Complete Health Insurance', 'Health AdvantEdge'],
  'Tata AIG': ['Medicare Premier', 'Medicare Select', 'Elder Care'],
  'Aditya Birla Health': ['Activ One MAX', 'Activ Health Platinum', 'Activ Assure'],
  'Bajaj Allianz': ['Health Guard', 'My Health Care Plan'],
  'ManipalCigna': ['ProHealth Prime', 'Lifetime Health'],
  'SBI General': ['Arogya Supreme', 'Super Health Insurance'],
};

const TERM_INSURERS: Record<string, string[]> = {
  'HDFC Life': ['Click 2 Protect Super', 'Click 2 Protect Ultimate'],
  'ICICI Prudential': ['iProtect Smart', 'iProtect Return of Premium'],
  'Axis Max Life': ['Smart Secure Plus', 'Smart Term Plan Plus'],
  'Tata AIA Life': ['Sampoorna Raksha Supreme', 'Maha Raksha Supreme'],
  'Bajaj Allianz Life': ['eTouch II', 'Smart Protect Goal'],
  'LIC': ['Tech Term', 'Jeevan Amar', 'Yuva Term'],
  'SBI Life': ['eShield Next', 'Smart Shield'],
  'Kotak Life': ['e-Term', 'Term Plan'],
  'Aditya Birla Sun Life': ['DigiShield Plan', 'Salaried Term Plan'],
  'PNB MetLife': ['Mera Term Plan Plus'],
};

const HEALTH_FAQS = [
  {
    q: 'How much health insurance cover do I need in 2026?',
    a: 'For a young family in a metro or tier-1 city, a minimum ₹10L–₹15L base family floater is recommended, optionally paired with a ₹40L–₹50L super top-up to guard against major ICU, cardiac, or oncology hospitalisations.',
  },
  {
    q: 'Is my corporate / employer health insurance enough?',
    a: 'No. Corporate cover ends when you change jobs, take a sabbatical, or retire—and often carries room-rent caps or co-pay clauses. Buying a personal policy early lets you complete waiting periods while you are healthy.',
  },
  {
    q: 'Should I buy a base policy + super top-up or a single large base policy?',
    a: 'Combining a ₹10L–₹15L base policy with a ₹40L–₹50L super top-up (matching the base sum insured as deductible) often gives ₹50L–₹65L total protection at 40%–55% lower premium than a single ₹50L base plan.',
  },
  {
    q: 'Should I include my parents in my family floater?',
    a: 'Usually no. Family floater premiums are priced on the oldest member’s age. Keeping parents on a separate senior/parents policy avoids inflating your own premium and preserves your no-claim bonus.',
  },
  {
    q: 'How do pre-existing disease (PED) waiting periods work?',
    a: 'Most personal policies have a 2–3 year PED waiting period for conditions diagnosed before buying. After 5 continuous years of coverage (IRDAI moratorium), insurers cannot reject claims for non-disclosure except for proven fraud.',
  },
  {
    q: 'What is proportionate deduction on room rent?',
    a: 'If your policy caps room rent at ₹5,000/day and you choose a ₹10,000/day room, the insurer cuts not just the room difference, but also 50% of doctor, surgeon, and OT charges. Always pick a plan with no room-rent cap.',
  },
  {
    q: 'Does Section 80D still offer tax benefits?',
    a: 'Under the old tax regime, premiums qualify for deduction under Section 80D (up to ₹25,000 for self/family and ₹25,000–₹50,000 for parents).',
  },
  {
    q: 'Can I port my existing health policy to a better insurer?',
    a: 'Yes. You can initiate portability 45–60 days before your renewal date without losing accrued waiting-period credits.',
  },
];

const TERM_FAQS = [
  {
    q: 'How much term insurance cover do I actually need?',
    a: 'A reliable baseline is Liabilities (home/car loans) + 10× to 15× your annual income, adjusted for existing savings and dependents’ milestones like children’s higher education.',
  },
  {
    q: 'Pure Term Plan vs Return of Premium (TROP) — which is better?',
    a: 'Pure Term is almost always better. Return-of-premium plans charge 2×–3× higher premiums just to return your own money decades later without inflation-beating returns.',
  },
  {
    q: 'Till what age should my term cover run (60 vs 75 vs Whole Life)?',
    a: 'Coverage until age 60–65 is ideal for most earning individuals—long enough for loans to be paid off and dependents to become financially independent, without overpaying for whole-life cover.',
  },
  {
    q: 'Which riders are actually worth adding?',
    a: 'Waiver of Premium (waives future premiums on disability/critical illness) and a Critical Illness lump-sum rider are genuinely useful. Accidental Death riders are optional and shouldn’t replace core life cover.',
  },
  {
    q: 'What happens if I survive the policy term?',
    a: 'In a pure term plan, the policy expires with zero payout—just like car or health insurance. Its job was protecting your family during your peak earning years.',
  },
  {
    q: 'What is a good Claim Settlement Ratio (CSR)?',
    a: 'Look for >97% policy CSR alongside ≥90% amount-settled ratio, low complaint volume (<20 per 10,000 claims), and solvency ratio >1.5.',
  },
  {
    q: 'What is Section 45 (3-year rule) in life insurance?',
    a: 'Under Section 45 of the Insurance Act, once a life policy has been active for 3 continuous years, the insurer cannot question or repudiate a claim on grounds of misstatement.',
  },
  {
    q: 'Should occasional smokers disclose smoking?',
    a: 'Yes, always. Hiding smoking or alcohol habits is a leading cause of claim rejection. Honest disclosure ensures rock-solid claim certainty for your family.',
  },
];

export const InsuranceGuidePage: React.FC<InsuranceGuidePageProps> = ({
  type,
  config,
  onBack,
  onBookCall,
  onOpenQuoteForm,
}) => {
  const isHealth = type === 'health';
  const insurersMap = isHealth ? HEALTH_INSURERS : TERM_INSURERS;
  const insurerNames = Object.keys(insurersMap);

  const [selectedInsurer, setSelectedInsurer] = useState('');
  const [selectedPolicy, setSelectedPolicy] = useState('');
  const [viewingPolicyDetail, setViewingPolicyDetail] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedInsurer('');
    setSelectedPolicy('');
    setViewingPolicyDetail(false);
    setOpenFaqIdx(0);
  }, [type]);

  const availablePolicies = selectedInsurer ? insurersMap[selectedInsurer] ?? [] : [];
  const faqs = isHealth ? HEALTH_FAQS : TERM_FAQS;

  const tocItems = isHealth
    ? [
        { id: 'who-this-is-for', label: 'Who this is for' },
        { id: 'optimizer', label: 'Policy Optimizer' },
        { id: 'structure', label: 'Base vs super top-up' },
        { id: 'checklist', label: 'Quick checklist' },
        { id: 'features', label: 'Features that matter' },
        { id: 'pitfalls', label: 'Corporate cover & mistakes' },
        { id: 'faq', label: 'FAQs' },
        { id: 'next', label: 'Your next moves' },
      ]
    : [
        { id: 'optimizer', label: 'Policy Optimizer' },
        { id: 'checklist', label: 'Buying checklist' },
        { id: 'cover', label: 'How much cover?' },
        { id: 'hierarchy', label: 'Decision hierarchy' },
        { id: 'pitfalls', label: 'Tenure & mistakes' },
        { id: 'faq', label: 'FAQs' },
        { id: 'next', label: 'Your next moves' },
      ];

  const scrollToAnchor = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (viewingPolicyDetail && selectedInsurer && selectedPolicy) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] text-[#0A2240]">
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                setViewingPolicyDetail(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] hover:border-[#0A2240] text-xs sm:text-sm font-semibold text-[#0A2240] transition-colors cursor-pointer bg-white"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to {isHealth ? 'Health' : 'Term'} Guide</span>
            </button>

            <button
              type="button"
              onClick={() => onBookCall(isHealth ? 'Health' : 'Term')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F47B20] hover:bg-[#DC6812] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Book a Free Call</span>
            </button>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
          {/* Policy Hero Summary */}
          <div className="rounded-3xl bg-white border border-[#FCD9BD] p-6 sm:p-10 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF5ED] border border-[#FCD9BD] text-xs font-bold text-[#0A2240]">
                {isHealth ? (
                  <HeartPulse className="w-3.5 h-3.5 text-[#F47B20]" />
                ) : (
                  <Umbrella className="w-3.5 h-3.5 text-[#F47B20]" />
                )}
                <span>{selectedInsurer} • {isHealth ? 'Health Insurance' : 'Term Insurance'}</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-[#0A2240] text-white text-xs font-bold">
                Policy Review &amp; Breakdown
              </span>
            </div>

            <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#0A2240]">
              {selectedInsurer} — <span className="text-[#F47B20]">{selectedPolicy}</span>
            </h1>

            <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-3xl">
              {isHealth
                ? `Unbiased breakdown of ${selectedInsurer} ${selectedPolicy}. Before buying or renewing, verify room-rent limits, waiting periods, restoration triggers, and non-payable consumables with an advisor.`
                : `Unbiased breakdown of ${selectedInsurer} ${selectedPolicy}. Evaluate claim settlement track record, optimal cover tenure (age 60–65), rider fine print, and proposal disclosures before locking in your plan.`}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenQuoteForm(isHealth ? 'Health' : 'Term')}
                className="mp-btn-shine inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F47B20] hover:bg-[#DC6812] text-white font-heading font-bold text-sm shadow-sm cursor-pointer"
              >
                <span>{isHealth ? 'Get Health Quote' : 'Get Term Quote'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onBookCall(isHealth ? 'Health' : 'Term')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#0A2240] text-[#0A2240] hover:bg-[#0A2240] hover:text-white font-heading font-bold text-sm transition-colors cursor-pointer bg-white"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Ask Advisor About {selectedPolicy}</span>
              </button>
            </div>
          </div>

          {/* 2-Column Strengths vs Watch-outs */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
              <h2 className="font-heading font-bold text-lg text-[#0A2240] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#F47B20]" />
                <span>Key Features We Evaluate</span>
              </h2>
              <ul className="space-y-3 text-sm text-[#475569]">
                {(isHealth
                  ? [
                      'Room-rent eligibility & proportionate deduction protection',
                      'Pre-existing disease (PED) waiting period & specific illness clauses',
                      'Restoration benefit (same-illness vs unrelated-illness trigger)',
                      'Consumables cover & no-claim bonus (NCB) retention',
                    ]
                  : [
                      'Policy Claim Settlement Ratio (>97%) & Amount-Settled Ratio (≥90%)',
                      'Optimal tenure matching your earning years (age 60–65)',
                      'Waiver of Premium & Critical Illness rider utility vs cost',
                      'Section 45 (3-year) protection & clean lifestyle disclosures',
                    ]
                ).map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#F47B20] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#FFF9F4] border border-[#FCD9BD] p-6 space-y-4">
              <h2 className="font-heading font-bold text-lg text-[#0A2240] flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-[#F47B20]" />
                <span>Fine Print to Verify Before Buying</span>
              </h2>
              <ul className="space-y-3 text-sm text-[#475569]">
                {(isHealth
                  ? [
                      'Check if any mandatory co-payment applies by age or city zone.',
                      'Confirm daycare procedures and modern treatment sub-limits.',
                      'Verify cashless network hospitals near your home.',
                    ]
                  : [
                      'Avoid Return-of-Premium (TROP) variants that double your premium.',
                      'Disclose all smoking, alcohol, and medical history honestly.',
                      'Consider MWP Act endorsement if protecting spouse & children.',
                    ]
                ).map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F47B20] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#0A2240]">
      {/* Centered Editorial Hero */}
      <section className="nyvo-hero-wash border-b border-[#E2E8F0] pt-6 pb-12 lg:pt-8 lg:pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#F47B20] hover:text-[#F47B20] text-xs sm:text-sm font-semibold text-[#0A2240] shadow-2xs transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF5ED] border border-[#FCD9BD] text-[#0A2240] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#F47B20]" />
            <span>The complete playbook</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#0A2240] leading-[1.12] tracking-tight">
            {isHealth ? 'Health Insurance Guide' : 'Term Insurance Guide'}{' '}
            <span className="text-[#F47B20]">for Indian Families</span>
          </h1>

          <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl mx-auto">
            {isHealth
              ? 'Everything you need to size your cover, avoid room-rent and co-pay traps, combine base + super top-up plans, and protect your family’s savings.'
              : 'Understand how much life cover your family needs, pick the right tenure, evaluate insurers beyond headline CSR, and avoid common claim-rejection traps.'}
          </p>

          <p className="text-xs text-[#64748B]">
            Curated by {config.advisorName} Advisory • {config.stats.familyLegacyYears} Years Family Legacy • Unbiased Guidance (No Commission-Based Ranking)
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => onOpenQuoteForm(isHealth ? 'Health' : 'Term')}
              className="mp-btn-shine inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F47B20] hover:bg-[#DC6812] text-white font-heading font-bold text-sm shadow-md transition-all cursor-pointer"
            >
              <Calculator className="w-4 h-4" />
              <span>{isHealth ? 'Get Your Health Insurance Quote' : 'Get Your Term Insurance Quote'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onBookCall(isHealth ? 'Health' : 'Term')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#0A2240] text-[#0A2240] hover:bg-[#0A2240] hover:text-white font-heading font-bold text-sm transition-all cursor-pointer bg-white"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Book a Free Call</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2-Column Body Layout (Sticky Left TOC + Main Content) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Sticky Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-6">
            <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-5 space-y-3">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">
                On this page
              </p>
              <nav className="space-y-1">
                {tocItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToAnchor(item.id)}
                    className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-[#475569] hover:text-[#0A2240] hover:bg-[#FFF5ED] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-[#0A2240] to-[#14365D] p-5 text-white space-y-3 shadow-md">
              <p className="font-heading font-bold text-base">Want a shortcut?</p>
              <p className="text-xs text-slate-200 leading-relaxed">
                Get a personalised cover number and plan shortlist from {config.advisorName} — free.
              </p>
              <button
                type="button"
                onClick={() => onBookCall(isHealth ? 'Health' : 'Term')}
                className="w-full py-2.5 rounded-xl bg-[#F47B20] hover:bg-[#DC6812] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Talk to an advisor
              </button>
            </div>
          </aside>

          {/* Right Main Content Column */}
          <main className="lg:col-span-9 space-y-14">
            {/* HEALTH SECTION 1: WHO THIS GUIDE IS FOR */}
            {isHealth && (
              <section id="who-this-is-for" className="scroll-mt-24 space-y-5">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F47B20]">
                    Start Here
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0A2240] mt-1">
                    Who this guide is for
                  </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-3 shadow-2xs">
                    <p className="font-heading font-bold text-base text-[#0A2240]">
                      You are in the right place if:
                    </p>
                    <ul className="space-y-2.5 text-sm text-[#475569]">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F47B20] shrink-0 mt-0.5" />
                        <span>You have no personal health policy yet or rely solely on employer group cover.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F47B20] shrink-0 mt-0.5" />
                        <span>You want to cover a nuclear family without hidden room-rent or co-pay traps.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F47B20] shrink-0 mt-0.5" />
                        <span>You care about claim-friendly policy wording before comparing premiums.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-[#FFF9F4] border border-[#FCD9BD] p-6 space-y-3">
                    <p className="font-heading font-bold text-base text-[#0A2240]">
                      Where most first-time buyers end up
                    </p>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      Most families shortlist clean, zero-room-rent-cap plans like{' '}
                      <strong className="text-[#0A2240]">HDFC ERGO Optima Secure</strong> or{' '}
                      <strong className="text-[#0A2240]">Care Supreme</strong>, sized to ₹10L–₹15L+ based on city hospitalisation costs.
                    </p>
                    <button
                      type="button"
                      onClick={() => onBookCall('Health')}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F47B20] hover:text-[#0A2240] cursor-pointer"
                    >
                      <span>Compare plans on a free call</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </section>
            )}

            {/* POLICY OPTIMIZER (SHARED PATTERN) */}
            <section id="optimizer" className="scroll-mt-24 space-y-5">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F47B20]">
                  Policy Optimizer
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0A2240] mt-1">
                  {isHealth ? 'Know your health insurance policy' : 'Know your term insurance policy'}
                </h2>
              </div>

              <div className="rounded-3xl overflow-hidden border border-[#E2E8F0] shadow-md bg-white">
                <div className="bg-gradient-to-r from-[#0A2240] to-[#14365D] px-6 py-4 text-white flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    {isHealth ? (
                      <HeartPulse className="w-5 h-5 text-[#F47B20]" />
                    ) : (
                      <Umbrella className="w-5 h-5 text-[#F47B20]" />
                    )}
                    <span className="font-heading font-bold text-sm sm:text-base">
                      {isHealth ? 'Health Policy Checker' : 'Term Policy Checker'}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#FDBA74] font-semibold">
                    {insurerNames.length} Insurers Supported
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0A2240] mb-1.5">
                        Step 1 · Select insurer
                      </label>
                      <div className="relative">
                        <select
                          value={selectedInsurer}
                          onChange={(e) => {
                            setSelectedInsurer(e.target.value);
                            setSelectedPolicy('');
                          }}
                          style={{ appearance: 'none', WebkitAppearance: 'none', MozAppearance: 'none' }}
                          className="w-full appearance-none px-4 py-3 pr-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#0A2240] focus:outline-none focus:border-[#F47B20] cursor-pointer"
                        >
                          <option value="">Choose an insurer</option>
                          {insurerNames.map((ins) => (
                            <option key={ins} value={ins}>
                              {ins}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-[#475569] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0A2240] mb-1.5">
                        Step 2 · Select policy
                      </label>
                      <div className="relative">
                        <select
                          value={selectedPolicy}
                          disabled={!selectedInsurer}
                          onChange={(e) => setSelectedPolicy(e.target.value)}
                          style={{ appearance: 'none', WebkitAppearance: 'none', MozAppearance: 'none' }}
                          className="w-full appearance-none px-4 py-3 pr-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] disabled:opacity-50 text-sm text-[#0A2240] focus:outline-none focus:border-[#F47B20] cursor-pointer"
                        >
                          <option value="">
                            {selectedInsurer ? 'Choose a policy' : 'Select insurer first'}
                          </option>
                          {availablePolicies.map((pol) => (
                            <option key={pol} value={pol}>
                              {pol}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-[#475569] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <p className="text-xs text-[#64748B]">
                      Can&apos;t find your policy? Book a free call and an advisor will review the wording for you.
                    </p>
                    <button
                      type="button"
                      disabled={!selectedPolicy}
                      onClick={() => {
                        setViewingPolicyDetail(true);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-5 py-2.5 rounded-xl bg-[#F47B20] hover:bg-[#DC6812] disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                    >
                      Check details →
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* HEALTH-SPECIFIC: BASE VS SUPER TOP-UP */}
            {isHealth && (
              <section id="structure" className="scroll-mt-24 space-y-5">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F47B20]">
                    Strategic Combo
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0A2240] mt-1">
                    Base policy vs super top-up
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-[#475569]">
                    Pair a ₹10–15L base plan with a ₹40–50L super top-up to build ₹50L–₹65L of total protection affordably.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-2">
                    <span className="text-xs font-bold uppercase text-[#F47B20]">Layer 1</span>
                    <h3 className="font-heading font-bold text-lg text-[#0A2240]">Base Policy (e.g. ₹10L)</h3>
                    <p className="text-sm text-[#475569]">
                      Pays from ₹0 up to your base sum insured. Handles routine surgeries, infections, and initial hospital bills.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#FFF9F4] border border-[#FCD9BD] p-6 space-y-2">
                    <span className="text-xs font-bold uppercase text-[#F47B20]">Layer 2</span>
                    <h3 className="font-heading font-bold text-lg text-[#0A2240]">Super Top-Up (e.g. ₹50L)</h3>
                    <p className="text-sm text-[#475569]">
                      Activates once cumulative medical bills in a policy year cross the ₹10L deductible—covering catastrophic bills at low cost.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-5 space-y-3">
                  <p className="text-xs font-bold text-[#0A2240]">
                    How a ₹10L base + ₹50L super top-up stack to ₹60L of cover
                  </p>
                  <div className="flex rounded-xl overflow-hidden text-xs font-bold text-white text-center">
                    <div className="w-1/4 bg-[#0A2240] py-3 px-2">₹0 – ₹10L Base</div>
                    <div className="w-3/4 bg-[#F47B20] py-3 px-2">₹10L – ₹60L Super Top-Up Umbrella</div>
                  </div>
                </div>
              </section>
            )}

            {/* HEALTH: 5-QUESTION QUICK CHECKLIST */}
            {isHealth && (
              <section id="checklist" className="scroll-mt-24 space-y-5">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F47B20]">
                    Strategic Selection
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0A2240] mt-1">
                    Quick checklist: 5 questions before you buy
                  </h2>
                </div>
                <div className="space-y-3">
                  {[
                    'Do you already have corporate coverage? (Never rely on employer cover alone.)',
                    'Do you have parents as dependents? (Keep parents on a separate dedicated policy.)',
                    'Any pre-existing diseases? (Declare every condition upfront to serve waiting periods cleanly.)',
                    'Do you need maternity benefits? (Check waiting periods vs extra premium cost.)',
                    'Are you okay paying more during a claim? (Avoid co-payment & room-rent caps.)',
                  ].map((item, idx) => (
                    <div
                      key={item}
                      className="flex items-center gap-4 rounded-2xl bg-white border border-[#E2E8F0] p-4 shadow-2xs"
                    >
                      <span className="w-8 h-8 rounded-full bg-[#0A2240] text-white font-heading font-bold text-xs flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <p className="text-sm font-medium text-[#0A2240]">{item}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* TERM-SPECIFIC: BASELINE MATH (COVER CALCULATOR PREVIEW) */}
            {!isHealth && (
              <section id="cover" className="scroll-mt-24 space-y-5">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F47B20]">
                    Baseline Math
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0A2240] mt-1">
                    How much term insurance cover do you need?
                  </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
                    <p className="font-heading font-bold text-base text-[#0A2240]">The Formula</p>
                    <div className="rounded-xl bg-[#0A2240] text-white p-4 font-heading font-bold text-sm text-center">
                      Term Cover = Liabilities + (10–15 yrs Income Gap)
                    </div>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      Your cover should clear every outstanding loan immediately and replace your family&apos;s monthly living expenses for at least 10–15 years.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#FFF9F4] border border-[#FCD9BD] p-6 space-y-3">
                    <p className="font-heading font-bold text-base text-[#0A2240]">Example Calculation</p>
                    <div className="divide-y divide-[#FCD9BD]/70 text-sm">
                      <div className="py-2 flex justify-between">
                        <span className="text-[#475569]">Home loan outstanding</span>
                        <span className="font-bold text-[#0A2240]">₹25L</span>
                      </div>
                      <div className="py-2 flex justify-between">
                        <span className="text-[#475569]">Car &amp; personal loans</span>
                        <span className="font-bold text-[#0A2240]">₹15L</span>
                      </div>
                      <div className="py-2 flex justify-between">
                        <span className="text-[#475569]">Family expenses × 10 yrs</span>
                        <span className="font-bold text-[#0A2240]">₹100L</span>
                      </div>
                      <div className="pt-3 flex justify-between text-base font-extrabold text-[#F47B20]">
                        <span>Calculated need</span>
                        <span>₹1.4 Cr+</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* TERM-SPECIFIC: 5-STEP DECISION HIERARCHY */}
            {!isHealth && (
              <section id="hierarchy" className="scroll-mt-24 space-y-5">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F47B20]">
                    Strategic Selection
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0A2240] mt-1">
                    Decision hierarchy: the 5 choices, in order
                  </h2>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { step: '1. Cover Amount', desc: 'Size cover for loans + 10–15 yrs income replacement.' },
                    { step: '2. Policy Tenure', desc: 'Cover up to age 60–65, not unnecessary whole-life.' },
                    { step: '3. Useful Riders', desc: 'Prioritise Waiver of Premium & Critical Illness.' },
                    { step: '4. Honest Disclosures', desc: 'Disclose smoking, alcohol & health history accurately.' },
                    { step: '5. Nomination / MWP', desc: 'Set clear nominees or MWP Act protection for spouse/kids.' },
                  ].map((c) => (
                    <div key={c.step} className="rounded-2xl bg-white border border-[#E2E8F0] p-5 space-y-1.5">
                      <p className="font-heading font-bold text-sm text-[#F47B20]">{c.step}</p>
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{c.desc}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* MUST-HAVE FEATURES / INSURER CHECKLIST TABLE (BOTH) */}
            <section id={isHealth ? 'features' : 'checklist'} className="scroll-mt-24 space-y-5">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F47B20]">
                  Strategic Details
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0A2240] mt-1">
                  {isHealth
                    ? 'What to check before buying health insurance'
                    : 'What to check before buying term insurance'}
                </h2>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] overflow-hidden bg-white">
                <div className="bg-[#F8FAFC] px-5 py-3 border-b border-[#E2E8F0] flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-[#F47B20]" />
                  <h3 className="font-heading font-bold text-sm text-[#0A2240]">
                    {isHealth ? 'Must-have policy features' : 'Insurance company & feature checklist'}
                  </h3>
                </div>
                <div className="divide-y divide-[#E2E8F0] text-sm">
                  {(isHealth
                    ? [
                        ['No co-payment', 'Avoid paying 10%–20% of every hospital bill out of pocket.'],
                        ['No room-rent limit', 'Prevents proportionate deduction cuts across surgeon & OT fees.'],
                        ['No disease sub-limits', 'Full sum insured available for cataracts, knee or cardiac care.'],
                        ['Pre & post hospitalisation', 'At least 60 days pre + 180 days post-hospitalisation cover.'],
                        ['Restoration benefit', '100% unlimited restoration if a family member exhausts cover.'],
                      ]
                    : [
                        ['Claim Settlement Ratio', 'Look for >97% policy CSR and ≥90% amount-settled ratio.'],
                        ['Complaint volume', 'Fewer than 20 complaints per 10,000 claims.'],
                        ['Settlement speed', 'Standard claims settled within 15 days (45 days if investigated).'],
                        ['Critical & Terminal Illness', 'Lump-sum payout on diagnosis or terminal stage.'],
                        ['Waiver of Premium', 'Waives future premiums upon accidental disability or critical illness.'],
                      ]
                  ).map(([feat, desc]) => (
                    <div key={feat} className="grid sm:grid-cols-3 gap-2 px-5 py-3.5 items-center">
                      <span className="font-bold text-[#0A2240]">{feat}</span>
                      <span className="sm:col-span-2 text-[#475569]">{desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* PITFALLS / MISTAKES TO AVOID */}
            <section id="pitfalls" className="scroll-mt-24 space-y-5">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F47B20]">
                  Reality Check
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0A2240] mt-1">
                  {isHealth
                    ? 'Is corporate health insurance enough? Mistakes to avoid'
                    : 'Term insurance till what age – and mistakes to avoid'}
                </h2>
              </div>

              <div className="rounded-2xl bg-[#FFF9F4] border border-[#FCD9BD] p-6 space-y-3">
                <div className="flex items-center gap-2 text-[#0A2240] font-heading font-bold text-base">
                  <AlertTriangle className="w-5 h-5 text-[#F47B20]" />
                  <span>Critical mistakes to avoid</span>
                </div>
                <ul className="space-y-2 text-sm text-[#475569]">
                  {(isHealth
                    ? [
                        'Relying only on employer group cover that vanishes on job change or retirement.',
                        'Buying a low sum insured (₹3L–₹5L) that gets wiped out by one metro ICU stay.',
                        'Hiding pre-existing conditions like BP, diabetes, or thyroid at proposal stage.',
                        'Choosing plans with room-rent caps or mandatory co-pay to save small premiums.',
                      ]
                    : [
                        'Buying Return of Premium (TROP) or endowment plans instead of pure term cover.',
                        'Under-insuring with ₹25L–₹50L when family liabilities and income require ₹1 Cr+.',
                        'Picking whole-life tenure (age 85–100) and overpaying 2× in premiums.',
                        'Hiding smoking, alcohol, or medical history — risking claim rejection later.',
                      ]
                  ).map((m) => (
                    <li key={m} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F47B20] mt-2 shrink-0" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* COMMON QUESTIONS ACCORDION */}
            <section id="faq" className="scroll-mt-24 space-y-5">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F47B20]">
                  Common Questions
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0A2240] mt-1">
                  Frequently asked questions
                </h2>
              </div>

              <div className="space-y-3">
                {faqs.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={item.q}
                      className="rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-heading font-bold text-sm sm:text-base text-[#0A2240] hover:bg-[#F8FAFC] cursor-pointer"
                      >
                        <span>{item.q}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-[#F47B20] shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#64748B] shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-sm text-[#475569] leading-relaxed border-t border-[#E2E8F0]/60 pt-3">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* ACTION PLAN / YOUR NEXT MOVES */}
            <section id="next" className="scroll-mt-24 space-y-5">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F47B20]">
                  Action Plan
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0A2240] mt-1">
                  Your next moves
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <button
                  type="button"
                  onClick={() => onOpenQuoteForm(isHealth ? 'Health' : 'Term')}
                  className="text-left rounded-2xl bg-[#FFF9F4] border border-[#FCD9BD] hover:border-[#F47B20] p-6 space-y-2 transition-all cursor-pointer"
                >
                  <p className="font-heading font-bold text-lg text-[#0A2240]">
                    {isHealth ? 'Get Your Health Insurance Quote' : 'Get Your Term Insurance Quote'}
                  </p>
                  <p className="text-sm text-[#475569]">
                    Answer 3 quick steps and receive tailored, jargon-free plan recommendations.
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F47B20] pt-1">
                    Launch form <ArrowRight className="w-4 h-4" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onBookCall(isHealth ? 'Health' : 'Term')}
                  className="text-left rounded-2xl bg-[#0A2240] text-white p-6 space-y-2 hover:bg-[#14365D] transition-all cursor-pointer"
                >
                  <p className="font-heading font-bold text-lg">
                    Talk to {config.advisorName}
                  </p>
                  <p className="text-sm text-slate-200">
                    Book a free 1:1 call to review existing policies or shortlist the right plan.
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FDBA74] pt-1">
                    Book a Free Call <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </section>
          </main>
        </div>
      </div>

      {/* Bottom Conversion Banner */}
      <section className="bg-gradient-to-r from-[#0A2240] to-[#14365D] text-white py-12 border-t border-[#0A2240]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold">
            Ready to simplify your insurance?
          </h2>
          <p className="text-sm sm:text-base text-slate-200 max-w-xl mx-auto">
            Book a free {config.consultation.durationMinutes}-minute call with {config.advisorName}. No pressure, no spam, just honest advice.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onBookCall(isHealth ? 'Health' : 'Term')}
              className="mp-btn-shine inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#F47B20] hover:bg-[#DC6812] text-white font-heading font-bold text-sm shadow-lg cursor-pointer"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Book a Free Call</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
