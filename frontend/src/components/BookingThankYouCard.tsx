import React, { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Check,
  ShieldCheck,
  Sparkles,
  PhoneCall,
  FileCheck2,
  ClipboardCheck,
  ArrowRight,
} from 'lucide-react';

export interface ThankYouSummaryItem {
  label: string;
  value: string;
  accent?: boolean;
}

interface BookingThankYouCardProps {
  advisorName: string;
  fullName: string;
  referenceId: string;
  subtitle: string;
  language?: string;
  badgeLabel?: string;
  summaryItems: ThankYouSummaryItem[];
  onDone: () => void;
  doneLabel?: string;
}

export const BookingThankYouCard: React.FC<BookingThankYouCardProps> = ({
  advisorName,
  fullName,
  referenceId,
  subtitle,
  language = 'English',
  badgeLabel,
  summaryItems,
  onDone,
  doneLabel,
}) => {
  const [copied, setCopied] = useState(false);
  const [showFinalThankYou, setShowFinalThankYou] = useState(false);

  const isHindi = language === 'Hindi';
  const isMarathi = language === 'Marathi';
  const tr = (en: string, hi: string, mr: string) => (isHindi ? hi : isMarathi ? mr : en);

  const handleCopyRef = () => {
    if (!referenceId) return;
    navigator.clipboard?.writeText(referenceId).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  if (showFinalThankYou) {
    return (
      <div className="bg-white min-h-full px-4 sm:px-8 py-6 sm:py-10 max-w-2xl mx-auto flex flex-col justify-center space-y-5">
        {/* Celebratory Navy & Orange Hero Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0A2240] via-[#102E54] to-[#173E6E] p-6 sm:p-10 text-center text-white shadow-lg">
          <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#F47B20]/20 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 w-44 h-44 rounded-full bg-[#FB923C]/15 blur-2xl" />

          <div className="relative z-10 flex flex-col items-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#FDBA74] text-[11px] font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#F47B20]" />
              <span>
                {badgeLabel || tr('Booking Confirmed', 'बुकिंग कन्फर्म हो गई', 'बुकिंग निश्चित झाली')}
              </span>
            </div>

            <div className="relative mb-4">
              <div className="absolute inset-0 rounded-full bg-[#F47B20]/30 animate-ping" />
              <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-[#F47B20] to-[#EA580C] text-white flex items-center justify-center shadow-lg ring-4 ring-white/15">
                <CheckCircle2 className="w-9 h-9" />
              </div>
            </div>

            <h2
              id="beshak-booking-modal-title"
              className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-white"
            >
              {tr(`Thank You, ${fullName}!`, `धन्यवाद, ${fullName}!`, `धन्यवाद, ${fullName}!`)}
            </h2>

            <p className="text-xs sm:text-sm text-[#CBD5E1] mt-2 max-w-md leading-relaxed">
              {subtitle}
            </p>

            {/* Reference ID Pill with Copy */}
            <button
              type="button"
              onClick={handleCopyRef}
              title={tr('Copy Reference ID', 'रेफरेंस आईडी कॉपी करें', 'रेफरन्स आयडी कॉपी करा')}
              className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-xs font-bold text-white transition-colors cursor-pointer"
            >
              <span className="text-[#FDBA74]">
                {tr('Ref ID:', 'रेफ आईडी:', 'रेफ आयडी:')}
              </span>
              <span className="tracking-wide">{referenceId}</span>
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-white/75" />
              )}
            </button>
          </div>
        </div>

        <div className="w-full space-y-3 pt-1">
          <button
            type="button"
            onClick={onDone}
            className="w-full py-3.5 rounded-xl bg-[#0A2240] hover:bg-[#F47B20] text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>
              {doneLabel || tr('Done & Return to Page', 'पूर्ण करें और वापस जाएं', 'पूर्ण करा आणि परत जा')}
            </span>
            <ArrowRight className="w-4 h-4 text-[#FFE8D6]" />
          </button>

          <p className="text-[11px] text-[#64748B] flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#F47B20] shrink-0" />
            <span>
              {tr(
                '100% Unbiased Guidance • Zero Spam Guarantee',
                '100% निष्पक्ष सलाह • कोई स्पैम कॉल नहीं',
                '100% निष्पक्ष मार्गदर्शन • स्पॅम कॉल्स नाहीत'
              )}
            </span>
          </p>
        </div>
      </div>
    );
  }

  const steps = [
    {
      icon: ClipboardCheck,
      title: tr('Details Received', 'विवरण प्राप्त हुआ', 'तपशील प्राप्त झाला'),
      desc: tr('Logged with our desk', 'हमारी टीम के पास दर्ज', 'आमच्या डेस्ककडे नोंदवले'),
    },
    {
      icon: FileCheck2,
      title: tr('Unbiased Review', 'निष्पक्ष समीक्षा', 'निष्पक्ष तपासणी'),
      desc: tr('Tailored plan shortlist', 'आपकी जरूरत के अनुसार विकल्प', 'तुमच्या गरजेनुसार पर्याय'),
    },
    {
      icon: PhoneCall,
      title: tr('1:1 Advisor Call', '1:1 सलाहकार कॉल', '1:1 सल्लागार कॉल'),
      desc: tr('Zero spam, clear advice', 'बिना किसी दबाव के सलाह', 'कोणत्याही दबावाशिवाय सल्ला'),
    },
  ];

  return (
    <div className="bg-white min-h-full px-4 sm:px-8 py-6 sm:py-8 max-w-2xl mx-auto space-y-5">
      {/* What Happens Next Mini Timeline */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div
              key={idx}
              className="rounded-2xl bg-[#FFF9F4] border border-[#FCD9BD]/80 p-3 sm:p-3.5 flex sm:flex-col items-center text-left sm:text-center gap-3 sm:gap-0"
            >
              <div className="w-9 h-9 sm:w-8 sm:h-8 rounded-xl bg-[#FFE8D6] text-[#F47B20] flex items-center justify-center shrink-0 sm:mb-2">
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0A2240] leading-tight">
                  {s.title}
                </p>
                <p className="text-[11px] text-[#64748B] mt-0.5 leading-snug">
                  {s.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Submitted Summary Card */}
      <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-4 sm:p-5 text-left space-y-2.5">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0]">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
            {tr('Your Request Summary', 'आपके अनुरोध का सारांश', 'तुमच्या विनंतीचा सारांश')}
          </span>
          <span className="text-[11px] font-semibold text-[#F47B20] shrink-0">
            {advisorName}
          </span>
        </div>

        <div className="space-y-2 text-xs sm:text-sm">
          {summaryItems.map((item, idx) => (
            <div key={idx} className="flex items-start justify-between gap-3">
              <span className="text-[#475569] shrink-0">{item.label}</span>
              <span
                className={`font-bold text-right min-w-0 break-words ${
                  item.accent ? 'text-[#F47B20]' : 'text-[#0A2240]'
                }`}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Trust Note + Primary Action */}
      <div className="space-y-3 pt-1">
        <button
          type="button"
          onClick={() => setShowFinalThankYou(true)}
          className="w-full py-3.5 rounded-xl bg-[#0A2240] hover:bg-[#F47B20] text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <span>
            {tr('Continue', 'आगे बढ़ें', 'पुढे जा')}
          </span>
          <ArrowRight className="w-4 h-4 text-[#FFE8D6]" />
        </button>

        <p className="text-[11px] text-[#64748B] flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#F47B20] shrink-0" />
          <span>
            {tr(
              '100% Unbiased Guidance • Zero Spam Guarantee',
              '100% निष्पक्ष सलाह • कोई स्पैम कॉल नहीं',
              '100% निष्पक्ष मार्गदर्शन • स्पॅम कॉल्स नाहीत'
            )}
          </span>
        </p>
      </div>
    </div>
  );
};
