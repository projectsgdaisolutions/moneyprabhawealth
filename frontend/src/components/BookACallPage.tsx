import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Globe,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import type { AdvisorConfig } from '../config/advisorConfig';
import type { BeshakBookingPayload, ConsultationCategory } from './BeshakBookingModal';

interface BookACallPageProps {
  config: AdvisorConfig;
  initialCategory?: ConsultationCategory;
  calculatorSummary?: string;
  onBack: () => void;
  onConfirmBooking: (payload: BeshakBookingPayload) => string;
}

const TIME_SLOTS = [
  '10:00 AM – 10:30 AM',
  '11:30 AM – 12:00 PM',
  '02:30 PM – 03:00 PM',
  '04:30 PM – 05:00 PM',
  '06:30 PM – 07:00 PM',
];

export const BookACallPage: React.FC<BookACallPageProps> = ({
  config,
  initialCategory = 'Health',
  calculatorSummary,
  onBack,
  onConfirmBooking,
}) => {
  const dateOptions = useMemo(() => {
    const out: { iso: string; day: string; num: string; month: string; label: string }[] = [];
    const base = new Date();
    for (let i = 0; i < 6; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      const iso = d.toISOString().split('T')[0];
      out.push({
        iso,
        day: i === 0 ? 'Today' : d.toLocaleDateString('en-IN', { weekday: 'short' }),
        num: d.toLocaleDateString('en-IN', { day: '2-digit' }),
        month: d.toLocaleDateString('en-IN', { month: 'short' }),
        label: d.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short' }),
      });
    }
    return out;
  }, []);

  const [selectedDate, setSelectedDate] = useState<string>(dateOptions[0]?.iso || '');
  const [selectedSlot, setSelectedSlot] = useState<string>(TIME_SLOTS[0]);
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = mobile.replace(/\D/g, '');
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    const refId = onConfirmBooking({
      category: initialCategory,
      preferredLanguages: ['English', 'Hindi'],
      fullName: fullName.trim(),
      countryCode: '+91',
      mobile: cleanPhone.slice(-10),
      email: '',
      city: calculatorSummary ? `Calc: ${calculatorSummary}` : '',
      preferredDate: selectedDate,
      preferredTimeSlot: selectedSlot,
    });
    setConfirmedRef(refId);
  };

  const whatsappText = encodeURIComponent(
    `Hello ${config.advisorName}, I want to book a free 30-min call.${
      calculatorSummary ? ` (${calculatorSummary})` : ''
    }`
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#475569]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 space-y-12">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0A2240] hover:text-[#F47B20] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Website
        </button>

        {/* ABOVE-THE-FOLD SPLIT LAYOUT (MATCHING NYVO BOOK-A-CALL) */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN: HERO + GUARANTEE CARD */}
          <div className="lg:col-span-6 space-y-7">
            <div className="space-y-4">
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#0A2240] leading-[1.12] tracking-tight">
                Buy the right insurance with{' '}
                <span className="text-[#F47B20]">{config.advisorName}</span>
              </h1>
              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl">
                Our role isn&apos;t just to sell you a policy. It&apos;s to get your claim paid at
                time of need.
              </p>
            </div>

            {/* Dark Navy Claim Support Guarantee Card */}
            <div className="rounded-3xl bg-gradient-to-br from-[#0A2240] via-[#202C54] to-[#2B3E7A] text-white p-6 sm:p-8 shadow-xl border border-[#F47B20]/30 relative overflow-hidden space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold uppercase tracking-widest text-[#FFE8D6]">
                  Dedicated Advocacy
                </span>
                <div className="w-11 h-11 rounded-full bg-[#F47B20] border-2 border-[#FFE8D6] flex items-center justify-center shadow-md shrink-0">
                  <ShieldCheck className="w-5 h-5 text-white" />
                </div>
              </div>
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold leading-snug">
                Claim Support Guarantee, from admission to settlement.
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                Buy through {config.advisorName} and our dedicated claim desk handles cashless
                pre-authorisation, reimbursement paperwork, and insurer follow-ups when your family
                needs it most.
              </p>
              <div className="pt-2 flex flex-wrap gap-3 text-xs text-[#FFE8D6] font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Zero sales pressure
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> {config.stats.claimsProcessed} Claim Assistance
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: STICKY BOOKING CARD */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="rounded-[24px] bg-white border border-[#E5E2F3] shadow-xl overflow-hidden">
              {/* Soft Indigo/Lavender Header Band */}
              <div className="bg-gradient-to-r from-[#EEF2FF] via-[#FCD9BD] to-[#F4F1FC] px-6 py-5 border-b border-[#E5E2F3]">
                <h2 className="font-heading text-lg sm:text-xl font-extrabold text-[#0A2240]">
                  Book your free call
                </h2>
                <p className="text-xs sm:text-sm font-medium text-[#F47B20] mt-0.5">
                  30 min · with an IRDAI-certified advisor
                </p>
                <p className="text-[11px] text-[#475569] mt-1">
                  No spam, no pressure, no obligation
                </p>
              </div>

              <div className="p-6 space-y-5">
                {calculatorSummary && (
                  <div className="rounded-2xl bg-[#F4F6FF] border border-[#C9BFEF] px-4 py-3 text-xs text-[#0A2240]">
                    <p className="font-bold text-[#F47B20] uppercase tracking-wider text-[10px]">
                      Carried Over From Calculator
                    </p>
                    <p className="font-semibold mt-0.5">{calculatorSummary}</p>
                  </div>
                )}

                {confirmedRef ? (
                  <div className="py-6 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#F47B20]">
                        Booking Confirmed • Ref {confirmedRef}
                      </p>
                      <h3 className="font-heading text-xl font-extrabold text-[#0A2240] mt-1">
                        Your 30-minute call is scheduled!
                      </h3>
                      <p className="text-xs text-[#475569] mt-1">
                        {dateOptions.find((d) => d.iso === selectedDate)?.label} • {selectedSlot}
                      </p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                      <a
                        href={`https://wa.me/${config.whatsappNumber}?text=${whatsappText}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                      >
                        <MessageSquare className="w-4 h-4" />
                        Chat on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => setConfirmedRef(null)}
                        className="px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-xs font-semibold text-[#0A2240] hover:bg-[#F8FAFC] cursor-pointer"
                      >
                        Book Another Slot
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Choose a date */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="font-heading text-sm font-bold text-[#0A2240]">
                            Choose a date
                          </p>
                          <p className="text-[11px] text-[#475569]">
                            Pick a day that works for you
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#475569]">
                          <Globe className="w-3 h-3 text-[#F47B20]" />
                          Asia/Calcutta (GMT+5:30)
                        </span>
                      </div>

                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                        {dateOptions.map((d) => {
                          const active = selectedDate === d.iso;
                          return (
                            <button
                              key={d.iso}
                              type="button"
                              onClick={() => setSelectedDate(d.iso)}
                              className={`rounded-xl py-2 px-1.5 border text-center transition-all cursor-pointer ${
                                active
                                  ? 'border-[#F47B20] bg-[#EEF2FF] text-[#0A2240] shadow-2xs'
                                  : 'border-[#E2E8F0] bg-white hover:border-[#C9BFEF] text-[#475569]'
                              }`}
                            >
                              <p className="text-[10px] font-semibold uppercase">{d.day}</p>
                              <p className="font-heading text-sm font-extrabold text-[#0A2240]">
                                {d.num}
                              </p>
                              <p className="text-[10px]">{d.month}</p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Time Slot */}
                    <div className="space-y-1.5">
                      <p className="text-xs font-bold text-[#0A2240] flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#F47B20]" />
                        Choose a 30-min slot
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`px-3 py-1.5 rounded-lg border text-[11px] font-semibold cursor-pointer transition-colors ${
                              selectedSlot === slot
                                ? 'border-[#F47B20] bg-[#0A2240] text-white'
                                : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0A2240] hover:border-[#F47B20]'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Name & Mobile */}
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-[#0A2240] mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your name"
                          className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm text-[#0A2240] focus:outline-none focus:border-[#F47B20]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0A2240] mb-1">
                          Mobile Number *
                        </label>
                        <input
                          type="tel"
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          placeholder="10-digit WhatsApp / phone"
                          className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm text-[#0A2240] focus:outline-none focus:border-[#F47B20]"
                        />
                      </div>
                    </div>

                    {error && <p className="text-xs font-semibold text-rose-600">{error}</p>}

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <button
                        type="submit"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0A2240] hover:bg-[#F47B20] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                      >
                        <Calendar className="w-4 h-4" />
                        Confirm Free Call →
                      </button>
                      <a
                        href={`https://wa.me/${config.whatsappNumber}?text=${whatsappText}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                      >
                        <MessageSquare className="w-4 h-4" />
                        WhatsApp
                      </a>
                    </div>
                  </form>
                )}
              </div>

              {/* Card Footer */}
              <div className="px-6 py-3.5 bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-wrap items-center justify-center gap-4 text-[11px] font-semibold text-[#0A2240]">
                <span className="inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-[#F47B20]" /> 100% free
                </span>
                <span className="inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-[#F47B20]" /> No spam
                </span>
                <span className="inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-[#F47B20]" /> No obligation
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4-METRIC TRUST BAR */}
        <div className="grid grid-cols-2 sm:grid-cols-4 rounded-2xl bg-white border border-[#E2E8F0] divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0] overflow-hidden">
          {[
            { value: config.stats.familiesHelped, label: 'Families served' },
            { value: '30+', label: 'Insurers compared' },
            { value: '30 min', label: 'Free call' },
            { value: '₹0', label: 'Advisory fee' },
          ].map((stat) => (
            <div key={stat.label} className="p-5 text-center">
              <p className="font-heading text-2xl font-extrabold text-[#0A2240]">{stat.value}</p>
              <p className="text-xs text-[#475569] mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* HOW IT WORKS (01 - 03) */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#F47B20]">
              HOW IT WORKS
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0A2240] mt-1">
              With you from choosing the policy to making the claim.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                num: '01',
                title: 'Choose the right policy',
                desc: 'We review your family structure, existing cover, and hospital needs to shortlist clean plans without hidden traps.',
              },
              {
                num: '02',
                title: `Buy through ${config.advisorName}`,
                desc: 'Zero extra cost compared to buying direct, with accurate medical disclosures documented properly from day one.',
              },
              {
                num: '03',
                title: `Smooth claim process with ${config.advisorName}`,
                desc: 'When a hospitalisation or claim happens, our dedicated Claim Desk coordinates with the TPA and insurer till settlement.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="nyvo-card-clean rounded-2xl p-6 space-y-2.5 bg-white border border-[#E2E8F0]"
              >
                <span className="inline-block px-2.5 py-1 rounded-lg bg-[#FFE8D6]/70 text-[#0A2240] font-mono text-xs font-bold">
                  {step.num}
                </span>
                <h3 className="font-heading text-base font-bold text-[#0A2240]">{step.title}</h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
