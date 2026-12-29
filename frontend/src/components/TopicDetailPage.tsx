import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  MessageSquare,
  ShieldCheck,
  Calculator,
  Sparkles,
} from 'lucide-react';
import type { AdvisorConfig } from '../config/advisorConfig';
import { TOPIC_PAGES, type TopicPageContent } from '../data/topicPagesData';

interface TopicDetailPageProps {
  page: TopicPageContent;
  config: AdvisorConfig;
  onBackHome: () => void;
  onNavigateTopic: (slug: string) => void;
  onOpenBooking: (category?: 'Health' | 'Term' | 'SIP', summary?: string) => void;
  onOpenClaimModal: () => void;
}

type CoverMemberRole = 'You' | 'Spouse' | 'Child' | 'Parent';

interface CoverMember {
  id: string;
  role: CoverMemberRole;
  age: number;
  hasPed: boolean;
}

function getAgeTierBase(age: number, mode: 'floater' | 'individual'): number {
  if (age <= 34) return mode === 'floater' ? 25 : 20;
  if (age <= 44) return 30;
  return 50;
}

function applyPedAddition(amount: number, hasPed: boolean): number {
  return hasPed ? Number((amount * 1.3).toFixed(1)) : amount;
}

function HealthCalculatorWidget({
  onBook,
}: {
  onBook: (summary: string) => void;
}) {
  const [planType, setPlanType] = useState<'floater' | 'individual'>('floater');
  const [members, setMembers] = useState<CoverMember[]>([
    { id: 'you', role: 'You', age: 30, hasPed: false },
  ]);
  const [existingCoverInput, setExistingCoverInput] = useState<string>('');
  const [showAssumptions, setShowAssumptions] = useState<boolean>(false);

  const handleReset = () => {
    setPlanType('floater');
    setMembers([{ id: 'you', role: 'You', age: 30, hasPed: false }]);
    setExistingCoverInput('');
    setShowAssumptions(false);
  };

  const addMember = (role: Exclude<CoverMemberRole, 'You'>) => {
    const defaultAge = role === 'Parent' ? 55 : role === 'Child' ? 5 : 28;
    setMembers((prev) => [
      ...prev,
      {
        id: `${role.toLowerCase()}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        role,
        age: defaultAge,
        hasPed: false,
      },
    ]);
  };

  const updateMember = (id: string, patch: Partial<CoverMember>) => {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  };

  const removeMember = (id: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
  };

  const oldestAge = Math.max(...members.map((m) => Math.max(0, m.age || 0)));
  const anyPed = members.some((m) => m.hasPed);

  const recommendedCover =
    planType === 'floater'
      ? applyPedAddition(getAgeTierBase(oldestAge, 'floater'), anyPed)
      : Number(
          members
            .reduce(
              (sum, m) =>
                sum + applyPedAddition(getAgeTierBase(Math.max(0, m.age || 0), 'individual'), m.hasPed),
              0
            )
            .toFixed(1)
        );

  const existingCover = Math.max(0, Number(existingCoverInput) || 0);
  const additionalCoverNeeded = Math.max(
    0,
    Number((recommendedCover - existingCover).toFixed(1))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3">
        <p className="text-xs sm:text-sm text-[#475569]">
          Edit any detail · Your estimate updates automatically
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="text-xs font-bold text-[#F47B20] hover:underline cursor-pointer"
        >
          Start again ↺
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* LEFT CARD: WHO ARE WE COVERING */}
        <div className="lg:col-span-6 nyvo-card-clean rounded-3xl p-6 sm:p-7 bg-white border border-[#E2E8F0] space-y-5">
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0A2240]">
              Who are we covering?
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] mt-1">
              Start with yourself. Add anyone else you want to include.
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-bold text-[#0A2240]">How should the cover be shared?</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                {
                  id: 'floater' as const,
                  title: 'Family floater',
                  desc: 'One cover amount shared by everyone.',
                },
                {
                  id: 'individual' as const,
                  title: 'Individual',
                  desc: 'Separate cover for each person.',
                },
              ].map((opt) => {
                const selected = planType === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPlanType(opt.id)}
                    className={`text-left rounded-2xl p-3.5 border transition-all cursor-pointer flex items-start gap-2.5 ${
                      selected
                        ? 'border-[#F47B20] bg-[#F4F6FF] shadow-2xs'
                        : 'border-[#E2E8F0] bg-white hover:border-[#C9BFEF]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                        selected ? 'border-[#F47B20]' : 'border-slate-300'
                      }`}
                    >
                      {selected && <span className="w-2 h-2 rounded-full bg-[#F47B20]" />}
                    </span>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-[#0A2240]">{opt.title}</p>
                      <p className="text-[11px] text-[#475569] mt-0.5 leading-snug">{opt.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Member Cards */}
          <div className="space-y-4 border-t border-[#E2E8F0] pt-4">
            {members.map((member, idx) => (
              <div
                key={member.id}
                className="rounded-2xl bg-[#F8FAFC]/70 border border-[#E2E8F0] p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <p className="font-heading text-sm font-bold text-[#0A2240]">
                    {member.role === 'You' ? 'You' : `${member.role} · Member ${idx + 1}`}
                  </p>
                  {member.role !== 'You' && (
                    <button
                      type="button"
                      onClick={() => removeMember(member.id)}
                      className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-end gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0A2240] mb-1">
                      Age (years)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={member.age}
                      onChange={(e) =>
                        updateMember(member.id, {
                          age: Math.max(0, Math.min(100, Number(e.target.value) || 0)),
                        })
                      }
                      className="w-28 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-sm font-semibold text-[#0A2240] focus:outline-none focus:border-[#F47B20]"
                    />
                  </div>

                  <label className="flex items-center gap-2 pb-2 text-xs font-medium text-[#0A2240] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={member.hasPed}
                      onChange={(e) => updateMember(member.id, { hasPed: e.target.checked })}
                      className="w-4 h-4 rounded border-[#E2E8F0] accent-[#F47B20]"
                    />
                    <span>Pre-existing condition</span>
                  </label>
                </div>
              </div>
            ))}

            <p className="text-[11px] text-[#475569]">
              Tick if the person already has a diagnosed medical condition.
            </p>

            <div className="flex flex-wrap gap-2">
              {(['Spouse', 'Child', 'Parent'] as const).map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => addMember(role)}
                  className="px-3.5 py-2 rounded-full border border-[#E2E8F0] bg-white hover:border-[#F47B20] hover:bg-[#FFE8D6]/30 text-xs font-bold text-[#0A2240] transition-colors cursor-pointer"
                >
                  + Add {role.toLowerCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Existing Cover */}
          <div className="border-t border-[#E2E8F0] pt-4 space-y-1.5">
            <label className="block text-xs font-bold text-[#0A2240]">
              Existing health cover (₹ lakh)
            </label>
            <p className="text-[11px] text-[#475569]">
              Employer or personal cover available to this group. Leave blank if there is none.
            </p>
            <input
              type="number"
              min={0}
              step={1}
              placeholder="0"
              value={existingCoverInput}
              onChange={(e) => setExistingCoverInput(e.target.value)}
              className="w-full sm:w-44 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-sm font-semibold text-[#0A2240] focus:outline-none focus:border-[#F47B20]"
            />
          </div>
        </div>

        {/* RIGHT CARD: YOUR HEALTH COVER ESTIMATE */}
        <div className="lg:col-span-6 nyvo-card-clean rounded-3xl p-6 sm:p-7 bg-white border border-[#E2E8F0] border-t-4 border-t-[#F47B20] space-y-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#F47B20]">
              YOUR HEALTH COVER ESTIMATE
            </p>
            <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0A2240] mt-1">
              A starting point for your cover
            </h3>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#475569]">
              {planType === 'floater'
                ? 'Recommended shared cover'
                : 'Recommended total across individual covers'}
            </p>
            <p className="font-heading text-4xl sm:text-5xl font-extrabold text-[#0A2240] tracking-tight">
              ₹{recommendedCover} lakh
            </p>
            <p className="text-xs text-[#475569] pt-1 leading-relaxed">
              {planType === 'floater'
                ? `Based on the oldest member’s age (${oldestAge}), with one amount shared by ${
                    members.length === 1 ? 'you' : 'the family'
                  }.`
                : 'Each person’s age-based cover is calculated separately, then added together.'}
            </p>
          </div>

          {/* The Working */}
          <div className="border-t border-[#E2E8F0] pt-4 space-y-2.5">
            <p className="font-heading text-sm font-bold text-[#0A2240]">The working</p>
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex items-center justify-between py-1 border-b border-[#F2F1F7]">
                <span className="text-[#475569]">Recommended cover</span>
                <span className="font-bold text-[#0A2240]">₹{recommendedCover} lakh</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-[#F2F1F7]">
                <span className="text-[#475569]">Less existing cover</span>
                <span className="font-bold text-[#0A2240]">₹{existingCover} lakh</span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="font-semibold text-[#0A2240]">Additional cover needed</span>
                <span className="font-extrabold text-[#F47B20]">₹{additionalCoverNeeded} lakh</span>
              </div>
            </div>

            {existingCover > 0 && existingCover < recommendedCover && (
              <div className="rounded-2xl bg-[#F4F6FF] border border-[#C9BFEF] p-3.5 space-y-1">
                <p className="text-xs font-bold text-[#0A2240]">A super top-up may help</p>
                <p className="text-[11px] text-[#475569] leading-relaxed">
                  Consider extra cover of ₹{additionalCoverNeeded} lakh with a deductible of ₹
                  {existingCover} lakh. The deductible is the eligible expense threshold before the
                  top-up pays. Check how it works with your existing policy; this is not a price
                  comparison.
                </p>
              </div>
            )}
          </div>

          {/* Age tiers and assumptions */}
          <div className="border-t border-[#E2E8F0] pt-3">
            <button
              type="button"
              onClick={() => setShowAssumptions((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A2240] hover:text-[#F47B20] cursor-pointer"
            >
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  showAssumptions ? 'rotate-180' : '-rotate-90'
                }`}
              />
              Age tiers and assumptions
            </button>
            {showAssumptions && (
              <div className="mt-2.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5 text-[11px] text-[#475569] space-y-2 leading-relaxed">
                <p>
                  The fixed table uses these amounts before the 30% addition for a pre-existing
                  condition:
                </p>
                <ul className="list-disc pl-4 space-y-1 text-[#0A2240] font-medium">
                  <li>Up to 34 · ₹20 lakh individual or ₹25 lakh shared.</li>
                  <li>35–44 · ₹30 lakh for either type.</li>
                  <li>45 and above · ₹50 lakh for either type.</li>
                </ul>
                <p>
                  Shared cover uses the oldest member’s tier. Existing cover is subtracted from the
                  recommendation, with the gap never below zero. This does not check whether each
                  person can access the existing cover.
                </p>
              </div>
            )}
          </div>

          <p className="text-[11px] text-[#475569] leading-relaxed">
            This is a fixed age-table estimate, not a medical assessment or a policy quote. It does
            not model medical inflation, local hospital costs, specific conditions, waiting periods
            or policy exclusions. Actual needs and eligibility may differ.
          </p>

          {/* Make sense of your next step */}
          <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-3">
            <div>
              <h4 className="font-heading text-sm font-bold text-[#0A2240]">
                Make sense of your next step
              </h4>
              <p className="text-xs text-[#475569] mt-0.5">
                Review this estimate and your existing policy with a Money Prabha advisor. The
                30-minute call is free.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  onBook(
                    `Recommended: ₹${recommendedCover} lakh · Additional needed: ₹${additionalCoverNeeded} lakh (${
                      planType === 'floater' ? 'Family floater' : 'Individual'
                    }, oldest age ${oldestAge})`
                  )
                }
                className="px-5 py-2.5 rounded-xl bg-[#0A2240] hover:bg-[#F47B20] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Book a Free Call
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2.5 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#F47B20] text-[#0A2240] text-xs font-semibold transition-colors cursor-pointer"
              >
                Start again
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Strip matching reference */}
      <div className="grid grid-cols-2 sm:grid-cols-4 rounded-2xl bg-white border border-[#E2E8F0] divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0] overflow-hidden">
        {[
          { value: '1500+', label: 'Families served' },
          { value: '30+', label: 'Insurers compared' },
          { value: '30 min', label: 'Free call' },
          { value: '₹0', label: 'Advisory fee' },
        ].map((stat) => (
          <div key={stat.label} className="p-4 text-center">
            <p className="font-heading text-xl font-extrabold text-[#0A2240]">{stat.value}</p>
            <p className="text-xs text-[#475569] mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function TermCalculatorWidget({
  onBook,
}: {
  onBook: () => void;
}) {
  const [age, setAge] = useState<number>(30);
  const [retireAge, setRetireAge] = useState<number>(60);
  const [monthlyExpenseInr, setMonthlyExpenseInr] = useState<number>(75000);
  const [childrenCount, setChildrenCount] = useState<number>(1);
  const [loansLakhs, setLoansLakhs] = useState<number>(40);
  const [existingTermLakhs, setExistingTermLakhs] = useState<number>(0);

  const handleReset = () => {
    setAge(30);
    setRetireAge(60);
    setMonthlyExpenseInr(75000);
    setChildrenCount(1);
    setLoansLakhs(40);
    setExistingTermLakhs(0);
  };

  const supportYears = Math.max(10, retireAge - age);
  const expenseReplacementLakhs = Math.round(((monthlyExpenseInr * 12) / 100000) * Math.min(18, Math.round(supportYears * 0.6)));
  const childGoalBufferLakhs = childrenCount * 25;
  const totalNeedLakhs = Math.max(50, expenseReplacementLakhs + childGoalBufferLakhs + loansLakhs - existingTermLakhs);
  const recommendedCrores = Math.max(0.5, Math.round((totalNeedLakhs / 100) * 2) / 2);

  return (
    <div className="nyvo-card-clean rounded-3xl p-6 sm:p-8 border-2 border-[#FFE8D6] bg-white space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-[#FFE8D6] text-[#F47B20] flex items-center justify-center">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-heading text-lg sm:text-xl font-extrabold text-[#0A2240]">
              Find Your Ideal Life Cover
            </h2>
            <p className="text-xs text-[#475569]">
              Calculate your term sum assured from expenses, child goals, and loans.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="text-xs font-bold text-[#F47B20] hover:underline cursor-pointer"
        >
          Start again ↺
        </button>
      </div>

      <div className="grid md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-7 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0A2240] mb-1.5">
                Current Age: <span className="text-[#F47B20]">{age} yrs</span>
              </label>
              <input
                type="range"
                min={22}
                max={55}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full accent-[#F47B20] cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0A2240] mb-1.5">
                Support Family Until Age: <span className="text-[#F47B20]">{retireAge} yrs</span>
              </label>
              <input
                type="range"
                min={55}
                max={70}
                value={retireAge}
                onChange={(e) => setRetireAge(Number(e.target.value))}
                className="w-full accent-[#F47B20] cursor-pointer"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0A2240] mb-1.5">
              Monthly Household Expenses:{' '}
              <span className="text-[#F47B20]">₹{monthlyExpenseInr.toLocaleString('en-IN')} / mo</span>
            </label>
            <input
              type="range"
              min={25000}
              max={300000}
              step={5000}
              value={monthlyExpenseInr}
              onChange={(e) => setMonthlyExpenseInr(Number(e.target.value))}
              className="w-full accent-[#F47B20] cursor-pointer"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-bold text-[#0A2240]">Dependent Children:</span>
            {[0, 1, 2, 3].map((cnt) => (
              <button
                key={cnt}
                type="button"
                onClick={() => setChildrenCount(cnt)}
                className={`px-3 py-1 rounded-full border text-xs font-bold cursor-pointer ${
                  childrenCount === cnt
                    ? 'border-[#F47B20] bg-[#FFE8D6]/60 text-[#0A2240]'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]'
                }`}
              >
                {cnt}
              </button>
            ))}
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0A2240] mb-1.5">
              Home / Business Loans: <span className="text-[#F47B20]">₹{loansLakhs} Lakh</span>
            </label>
            <input
              type="range"
              min={0}
              max={200}
              step={10}
              value={loansLakhs}
              onChange={(e) => setLoansLakhs(Number(e.target.value))}
              className="w-full accent-[#F47B20] cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0A2240] mb-1.5">
              Existing Pure Term Cover: <span className="text-[#F47B20]">₹{existingTermLakhs} Lakh</span>
            </label>
            <input
              type="range"
              min={0}
              max={200}
              step={25}
              value={existingTermLakhs}
              onChange={(e) => setExistingTermLakhs(Number(e.target.value))}
              className="w-full accent-[#F47B20] cursor-pointer"
            />
          </div>
        </div>

        <div className="md:col-span-5 rounded-2xl bg-gradient-to-br from-[#0A2240] via-[#14365D] to-[#F47B20] text-white p-5 space-y-4">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#FFE8D6] font-semibold">
              Recommended Term Cover
            </p>
            <p className="font-heading text-3xl font-extrabold mt-1">
              ₹{recommendedCrores} Crore
            </p>
            <p className="text-xs text-slate-200 mt-1">
              Suggested policy tenure: {supportYears} years (until age {retireAge})
            </p>
          </div>

          <div className="rounded-xl bg-white/10 border border-white/15 p-3 space-y-1.5 text-[11px]">
            <p className="font-bold text-[#FFE8D6] uppercase tracking-wider">The Working</p>
            <div className="flex justify-between">
              <span>Income / expense corpus:</span>
              <span className="font-semibold">₹{expenseReplacementLakhs}L</span>
            </div>
            {childGoalBufferLakhs > 0 && (
              <div className="flex justify-between">
                <span>Children education buffer:</span>
                <span className="font-semibold">+₹{childGoalBufferLakhs}L</span>
              </div>
            )}
            {loansLakhs > 0 && (
              <div className="flex justify-between">
                <span>Outstanding loans:</span>
                <span className="font-semibold">+₹{loansLakhs}L</span>
              </div>
            )}
            {existingTermLakhs > 0 && (
              <div className="flex justify-between text-emerald-200">
                <span>Less existing term cover:</span>
                <span className="font-semibold">-₹{existingTermLakhs}L</span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onBook}
            className="w-full py-3 rounded-xl bg-white hover:bg-[#FFE8D6] text-[#0A2240] font-bold text-xs sm:text-sm transition-colors cursor-pointer"
          >
            Book a Free Call to Shortlist →
          </button>
        </div>
      </div>
    </div>
  );
}

export const TopicDetailPage: React.FC<TopicDetailPageProps> = ({
  page,
  config,
  onBackHome,
  onNavigateTopic,
  onOpenBooking,
  onOpenClaimModal,
}) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const scrollToTopicSection = (id: string) => {
    const el = document.getElementById(`topic-sec-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const relatedPages = page.relatedSlugs
    .map((s) => TOPIC_PAGES[s])
    .filter((item): item is TopicPageContent => Boolean(item));

  return (
    <div className="min-h-screen bg-[#F8FAFC] overflow-x-hidden">
      {/* HERO BANNER */}
      <section className="nyvo-hero-wash border-b border-[#FCD9BD] py-10 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#F47B20] hover:text-[#0A2240] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </button>

            <div className="text-xs text-[#475569] flex items-center gap-1.5">
              <button
                type="button"
                onClick={onBackHome}
                className="hover:text-[#0A2240] cursor-pointer"
              >
                Home
              </button>
              <span>/</span>
              <span className="font-semibold text-[#0A2240]">{page.category}</span>
            </div>
          </div>

          <div className="space-y-4 max-w-4xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE8D6] text-[#0A2240] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#F47B20]" />
              {page.eyebrow}
            </span>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0A2240] leading-tight">
              {page.title}
            </h1>

            <p className="text-sm sm:text-lg text-[#475569] leading-relaxed">
              {page.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#475569] pt-1">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Clock className="w-3.5 h-3.5 text-[#F47B20]" />
                {page.readTime}
              </span>
              <span>•</span>
              <span>Updated {page.updatedAt}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1 text-[#0A2240] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-[#F47B20]" />
                {config.advisorName} ({config.stats.familyLegacyYears} Yrs Family Legacy)
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {page.category === 'Claims' ? (
                <button
                  type="button"
                  onClick={onOpenClaimModal}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0A2240] hover:bg-[#F47B20] text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-[#FFE8D6]" />
                  Request Claim Assistance
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenBooking(page.bookingCategory)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0A2240] hover:bg-[#F47B20] text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#FFE8D6]" />
                  Book a Free 1:1 Consultation
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              <a
                href={`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
                  `Hello ${config.advisorName}, I was reading "${page.title}" and would like guidance.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#F47B20] bg-white hover:bg-[#FFE8D6]/35 text-[#0A2240] font-bold text-sm transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-[#F47B20]" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2-COLUMN BODY (Sticky TOC Sidebar + Rich Content) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sticky Sidebar (On This Page + Advisor Shortcut) */}
          <aside className="lg:col-span-4 min-w-0 lg:sticky lg:top-24 space-y-5">
            <div className="nyvo-card-clean rounded-2xl p-5 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F47B20]">
                On This Page
              </p>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToTopicSection('takeaways')}
                    className="text-left font-medium text-[#475569] hover:text-[#F47B20] cursor-pointer"
                  >
                    • Key Takeaways
                  </button>
                </li>
                {page.sections.map((sec) => (
                  <li key={sec.id}>
                    <button
                      type="button"
                      onClick={() => scrollToTopicSection(sec.id)}
                      className="text-left font-medium text-[#475569] hover:text-[#F47B20] cursor-pointer"
                    >
                      • {sec.heading}
                    </button>
                  </li>
                ))}
                {page.faqs.length > 0 && (
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToTopicSection('faqs')}
                      className="text-left font-medium text-[#475569] hover:text-[#F47B20] cursor-pointer"
                    >
                      • Frequently Asked Questions
                    </button>
                  </li>
                )}
              </ul>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-[#0A2240] via-[#14365D] to-[#F47B20] text-white p-5 space-y-3 shadow-md">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FFE8D6]">
                Want a Shortcut?
              </p>
              <h3 className="font-heading text-lg font-bold leading-snug">
                Talk directly with {config.advisorName}
              </h3>
              <p className="text-xs text-slate-200 leading-relaxed">
                Get unbiased clarity on your family’s exact policy options in a {config.consultation.durationMinutes}-minute call.
              </p>
              <button
                type="button"
                onClick={() => onOpenBooking(page.bookingCategory)}
                className="w-full py-2.5 rounded-xl bg-white hover:bg-[#FFE8D6] text-[#0A2240] font-bold text-xs transition-colors cursor-pointer"
              >
                Book Call with Expert →
              </button>
            </div>
          </aside>

          {/* Main Content Column */}
          <div className="lg:col-span-8 min-w-0 space-y-8">
            {page.calculatorType === 'health' && (
              <HealthCalculatorWidget onBook={(summary) => onOpenBooking('Health', summary)} />
            )}
            {page.calculatorType === 'term' && (
              <TermCalculatorWidget onBook={() => onOpenBooking('Term')} />
            )}

            {/* Key Takeaways Box */}
            <div
              id="topic-sec-takeaways"
              className="scroll-mt-24 rounded-2xl bg-[#FFE8D6]/45 border border-[#FCD9BD] p-6 space-y-3"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[#F47B20] flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                Key Takeaways
              </p>
              <ul className="space-y-2.5">
                {page.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm font-medium text-[#0A2240]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#F47B20] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Structured Content Sections */}
            {page.sections.map((sec) => (
              <div
                key={sec.id}
                id={`topic-sec-${sec.id}`}
                className="scroll-mt-24 nyvo-card-clean rounded-3xl p-6 sm:p-8 space-y-4"
              >
                <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0A2240]">
                  {sec.heading}
                </h2>

                {sec.paragraphs.map((para) => (
                  <p key={para} className="text-sm sm:text-base text-[#475569] leading-relaxed">
                    {para}
                  </p>
                ))}

                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="space-y-2.5 pt-1">
                    {sec.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm text-[#0A2240]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#F47B20] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.table && (
                  <div className="pt-2 overflow-x-auto">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#F47B20] mb-2.5">
                      {sec.table.title}
                    </p>
                    <table className="w-full text-left border-collapse rounded-xl overflow-hidden border border-[#E2E8F0] text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-[#FFE8D6]/55 text-[#0A2240]">
                          {sec.table.headers.map((h) => (
                            <th key={h} className="py-3 px-4 font-bold border-b border-[#FCD9BD]">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2E8F0] bg-white">
                        {sec.table.rows.map((row, idx) => (
                          <tr key={idx} className="hover:bg-[#F8FAFC]">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-3 px-4 ${
                                  cIdx === 0 ? 'font-semibold text-[#0A2240]' : 'text-[#475569]'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}

            {/* Topic FAQs */}
            {page.faqs.length > 0 && (
              <div id="topic-sec-faqs" className="scroll-mt-24 space-y-4">
                <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0A2240]">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {page.faqs.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div key={faq.question} className="nyvo-card-clean rounded-2xl overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                          className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                        >
                          <span className="font-heading font-bold text-sm sm:text-base text-[#0A2240]">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#F47B20] shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-[#E2E8F0] pt-3">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Related Guides */}
            {relatedPages.length > 0 && (
              <div className="space-y-4 pt-2">
                <h3 className="font-heading text-lg font-extrabold text-[#0A2240]">
                  Continue Reading
                </h3>
                <div className="grid sm:grid-cols-3 gap-4">
                  {relatedPages.map((rel) => (
                    <button
                      key={rel.slug}
                      type="button"
                      onClick={() => onNavigateTopic(rel.slug)}
                      className="nyvo-card-clean rounded-2xl p-4 text-left flex flex-col justify-between gap-3 cursor-pointer"
                    >
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#F47B20]">
                          {rel.category}
                        </span>
                        <p className="font-heading font-bold text-sm text-[#0A2240] mt-1 leading-snug">
                          {rel.title}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#F47B20]">Read guide →</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
