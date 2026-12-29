import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  HeartPulse,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  playClickSound,
  playErrorSound,
  playFocusSound,
  playSuccessSound,
  playNavigateSound,
  playCompleteSound,
} from '../utils/soundEffects';
import { BookingThankYouCard } from './BookingThankYouCard';
import { loadVisitorProfile, saveVisitorProfile } from '../utils/visitorProfile';

export interface HealthQuoteSubmitPayload {
  fullName: string;
  mobile: string;
  email: string;
  city: string;
  age: string;
  familyMembers: string;
  occupation: string;
  hasExistingPolicy: 'Yes' | 'No';
  existingCoverageAmount?: string;
}

interface HealthQuoteFormProps {
  advisorName: string;
  language?: string;
  onBack: () => void;
  onPartialUpdate?: (partial: {
    fullName: string;
    mobile: string;
    email: string;
    city: string;
    notes?: string;
  }) => void;
  onSubmitQuote: (payload: HealthQuoteSubmitPayload) => string;
  onDone: () => void;
}

const OCCUPATION_HI: Record<string, string> = {
  'Salaried Person': 'नौकरीपेशा (Salaried)',
  'Business Owner': 'व्यवसाय मालिक (Business Owner)',
  'Self-Employed': 'स्व-रोजगार (Self-Employed)',
  Professional: 'पेशेवर (Professional)',
  Other: 'अन्य (Other)',
};

const COVERAGE_HI: Record<string, string> = {
  '₹1 Lakh': '₹1 लाख',
  '₹2 Lakh': '₹2 लाख',
  '₹3 Lakh': '₹3 लाख',
  '₹5 Lakh': '₹5 लाख',
  '₹10 Lakh': '₹10 लाख',
  '₹15 Lakh': '₹15 लाख',
  '₹20 Lakh': '₹20 लाख',
  '₹25 Lakh': '₹25 लाख',
  '₹50 Lakh or Above': '₹50 लाख या अधिक',
  'Other (Enter Amount)': 'अन्य (राशि दर्ज करें)',
};

const FAMILY_MEMBER_OPTIONS = ['1', '2', '3', '4', '5', '6 or More'];
const OCCUPATION_OPTIONS = [
  'Salaried Person',
  'Business Owner',
  'Self-Employed',
  'Professional',
  'Other',
];
const COVERAGE_OPTIONS = [
  '₹1 Lakh',
  '₹2 Lakh',
  '₹3 Lakh',
  '₹5 Lakh',
  '₹10 Lakh',
  '₹15 Lakh',
  '₹20 Lakh',
  '₹25 Lakh',
  '₹50 Lakh or Above',
  'Other (Enter Amount)',
];

const OCCUPATION_MR: Record<string, string> = {
  'Salaried Person': 'नोकरीपेशा (Salaried)',
  'Business Owner': 'व्यवसाय मालक (Business Owner)',
  'Self-Employed': 'स्वयंरोजगार (Self-Employed)',
  Professional: 'व्यावसायिक (Professional)',
  Other: 'इतर (Other)',
};

const COVERAGE_MR: Record<string, string> = {
  '₹1 Lakh': '₹1 लाख',
  '₹2 Lakh': '₹2 लाख',
  '₹3 Lakh': '₹3 लाख',
  '₹5 Lakh': '₹5 लाख',
  '₹10 Lakh': '₹10 लाख',
  '₹15 Lakh': '₹15 लाख',
  '₹20 Lakh': '₹20 लाख',
  '₹25 Lakh': '₹25 लाख',
  '₹50 Lakh or Above': '₹50 लाख किंवा अधिक',
  'Other (Enter Amount)': 'इतर (रक्कम प्रविष्ट करा)',
};

export const HealthQuoteForm: React.FC<HealthQuoteFormProps> = ({
  advisorName,
  language = 'English',
  onBack,
  onPartialUpdate,
  onSubmitQuote,
  onDone,
}) => {
  const isHindi = language === 'Hindi';
  const isMarathi = language === 'Marathi';
  const tr = (en: string, hi: string, mr: string) => (isHindi ? hi : isMarathi ? mr : en);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionText, setTransitionText] = useState('');

  // Step 1: Contact Details (autofilled from remembered visitor profile if available)
  const [fullName, setFullName] = useState(() => loadVisitorProfile().fullName);
  const [mobile, setMobile] = useState(() => loadVisitorProfile().mobile);
  const [email, setEmail] = useState(() => loadVisitorProfile().email);
  const [city, setCity] = useState(() => loadVisitorProfile().city);

  // Step 2: Age, Family Members, Occupation
  const [age, setAge] = useState('');
  const [familyMembers, setFamilyMembers] = useState('');
  const [occupation, setOccupation] = useState('');

  // Step 3: Existing Policy & Coverage
  const [hasExistingPolicy, setHasExistingPolicy] = useState<'Yes' | 'No' | ''>('');
  const [coverageAmount, setCoverageAmount] = useState('');
  const [customCoverageAmount, setCustomCoverageAmount] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (submittedRef) return;
    const timer = window.setTimeout(() => {
      saveVisitorProfile({ fullName, mobile, email, city });
      if (!onPartialUpdate) return;
      const extras = [
        age ? `Age: ${age}` : '',
        familyMembers ? `Members: ${familyMembers}` : '',
        occupation ? `Occupation: ${occupation}` : '',
      ]
        .filter(Boolean)
        .join(' | ');
      onPartialUpdate({
        fullName,
        mobile,
        email,
        city,
        notes: `Partial Lead (Health Quote • Step ${step} of 3${extras ? ` • ${extras}` : ''})`,
      });
    }, 600);
    return () => window.clearTimeout(timer);
  }, [onPartialUpdate, submittedRef, step, fullName, mobile, email, city, age, familyMembers, occupation]);

  const goToStep = (next: 1 | 2 | 3, msg: string) => {
    setTransitionText(msg);
    setIsTransitioning(true);
    window.setTimeout(() => {
      setStep(next);
      setIsTransitioning(false);
    }, 500);
  };

  const handleStep1Next = () => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Full Name is required';
    }
    if (!/^[6-9]\d{9}$/.test(mobile.replace(/\D/g, ''))) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid Email ID';
    }
    if (!city.trim()) {
      nextErrors.city = 'City / Location is required';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      playErrorSound();
      return;
    }
    playSuccessSound();
    goToStep(2, 'Saving Contact Details...');
  };

  const handleStep2Next = () => {
    const nextErrors: Record<string, string> = {};
    const ageNum = Number(age);
    if (!age.trim() || Number.isNaN(ageNum) || ageNum < 1 || ageNum > 100) {
      nextErrors.age = 'Please enter a valid age (1–100)';
    }
    if (!familyMembers) {
      nextErrors.familyMembers = 'Please select number of family members';
    }
    if (!occupation) {
      nextErrors.occupation = 'Please select your occupation';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      playErrorSound();
      return;
    }
    playSuccessSound();
    goToStep(3, 'Almost Done — Existing Policy Check...');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!hasExistingPolicy) {
      nextErrors.hasExistingPolicy = 'Please select Yes or No';
    }
    if (hasExistingPolicy === 'Yes') {
      if (!coverageAmount) {
        nextErrors.coverageAmount = 'Please select your existing coverage amount';
      } else if (coverageAmount === 'Other (Enter Amount)' && !customCoverageAmount.trim()) {
        nextErrors.customCoverageAmount = 'Please enter your existing coverage amount';
      }
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      playErrorSound();
      return;
    }

    const finalCoverage =
      hasExistingPolicy === 'Yes'
        ? coverageAmount === 'Other (Enter Amount)'
          ? customCoverageAmount.trim()
          : coverageAmount
        : undefined;

    const refId = onSubmitQuote({
      fullName: fullName.trim(),
      mobile: mobile.replace(/\D/g, ''),
      email: email.trim(),
      city: city.trim(),
      age: age.trim(),
      familyMembers,
      occupation,
      hasExistingPolicy: hasExistingPolicy as 'Yes' | 'No',
      existingCoverageAmount: finalCoverage,
    });

    playCompleteSound();
    setSubmittedRef(refId);
  };

  if (submittedRef) {
    return (
      <BookingThankYouCard
        advisorName={advisorName}
        fullName={fullName}
        referenceId={submittedRef}
        language={language}
        badgeLabel={tr('Health Quote Requested', 'हेल्थ कोट अनुरोध प्राप्त', 'हेल्थ कोट विनंती प्राप्त')}
        subtitle={tr(
          `Your Health Insurance quote request has been received. ${advisorName} will reach out shortly with tailored plan options.`,
          `आपका हेल्थ इंश्योरेंस कोट अनुरोध प्राप्त हो गया है। ${advisorName} जल्द ही आपके लिए उपयुक्त प्लान विकल्पों के साथ संपर्क करेंगे।`,
          `तुमची हेल्थ इन्शुरन्स कोट विनंती प्राप्त झाली आहे. ${advisorName} लवकरच तुमच्यासाठी योग्य प्लॅन पर्यायांसह संपर्क साधतील.`
        )}
        summaryItems={[
          {
            label: tr('Age:', 'उम्र:', 'वय:'),
            value: `${age} ${tr('Years', 'वर्ष', 'वर्षे')}`,
          },
          {
            label: tr('Family Members:', 'परिवार के सदस्य:', 'कुटुंबातील सदस्य:'),
            value: familyMembers,
          },
          {
            label: tr('Occupation:', 'व्यवसाय:', 'व्यवसाय:'),
            value: isHindi
              ? OCCUPATION_HI[occupation] || occupation
              : isMarathi
              ? OCCUPATION_MR[occupation] || occupation
              : occupation,
          },
          {
            label: tr('Existing Policy:', 'मौजूदा पॉलिसी:', 'सध्याची पॉलिसी:'),
            value:
              (hasExistingPolicy === 'Yes' ? tr('Yes', 'हाँ', 'होय') : tr('No', 'नहीं', 'नाही')) +
              (hasExistingPolicy === 'Yes'
                ? ` (${coverageAmount === 'Other (Enter Amount)' ? customCoverageAmount : coverageAmount})`
                : ''),
            accent: true,
          },
          {
            label: tr('City / Location:', 'शहर / स्थान:', 'शहर / ठिकाण:'),
            value: city,
          },
        ]}
        onDone={onDone}
      />
    );
  }

  if (isTransitioning) {
    return (
      <div className="flex flex-col items-center justify-center bg-white px-6 py-20 text-center space-y-5 min-h-[360px]">
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-[#FFF5ED] border-2 border-[#F47B20]/40 flex items-center justify-center animate-pulse">
            <img src="/moneyprabha-logo.jpg" alt={advisorName} className="w-14 h-14 rounded-full object-contain" />
          </div>
          <Sparkles className="w-5 h-5 text-[#F47B20] absolute -top-1 -right-1 animate-bounce" />
        </div>
        <div className="space-y-1.5">
          <p className="font-heading font-extrabold text-lg text-[#0A2240]">{advisorName} Advisory</p>
          <p className="text-xs sm:text-sm font-medium text-[#475569]">{transitionText}</p>
        </div>
        <div className="w-52 h-1.5 rounded-full bg-[#FFE8D6] overflow-hidden">
          <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#0A2240] to-[#F47B20] animate-pulse" />
        </div>
      </div>
    );
  }

  const progressPct = Math.round((step / 3) * 100);

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col min-h-full">
      {/* Progress Bar */}
      <div className="bg-[#FFF9F4] border-b border-[#FCD9BD] px-5 sm:px-8 py-3">
        <div className="flex items-center justify-between text-xs font-bold text-[#0A2240] mb-1.5">
          <span>
            {tr(
              `Step ${step} of 3 • Get Your Health Insurance Quote`,
              `चरण ${step} / 3 • अपना हेल्थ इंश्योरेंस कोट प्राप्त करें`,
              `टप्पा ${step} / 3 • तुमचा हेल्थ इन्शुरन्स कोट मिळवा`
            )}
          </span>
          <span className="text-[#F47B20]">{progressPct}%</span>
        </div>
        <div className="h-2 w-full rounded-full bg-[#FFE8D6] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#0A2240] via-[#F47B20] to-[#FB923C] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <div className="p-5 sm:p-8 max-w-2xl w-full mx-auto space-y-5 flex-1">
        <div className="rounded-2xl bg-gradient-to-r from-[#0A2240] to-[#14365D] p-4 sm:p-5 text-white flex items-center justify-between gap-4 shadow-sm">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#FDBA74] font-semibold">
              {tr('Health Insurance Enquiry', 'हेल्थ इंश्योरेंस पूछताछ', 'हेल्थ इन्शुरन्स चौकशी')}
            </p>
            <h2 id="beshak-booking-modal-title" className="font-heading text-lg sm:text-xl font-bold mt-0.5">
              {tr('Get Your Health Insurance Quote', 'अपना हेल्थ इंश्योरेंस कोट प्राप्त करें', 'तुमचा हेल्थ इन्शुरन्स कोट मिळवा')}
            </h2>
          </div>
          <HeartPulse className="w-9 h-9 text-[#F47B20] shrink-0" />
        </div>

        {/* STEP 1: CONTACT DETAILS FIRST */}
        {step === 1 && (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 space-y-4 shadow-2xs">
            <div className="flex items-center gap-2 pb-2 border-b border-[#E2E8F0]">
              <ShieldCheck className="w-4 h-4 text-[#F47B20]" />
              <h3 className="font-heading text-sm sm:text-base font-bold text-[#0A2240]">
                {tr('Contact Details', 'संपर्क विवरण', 'संपर्क तपशील')}
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0A2240] mb-1">
                  {tr('Full Name', 'पूरा नाम', 'पूर्ण नाव')} <span className="text-[#F47B20]">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={fullName}
                  onFocus={() => playFocusSound()}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors((p) => ({ ...p, fullName: '' }));
                  }}
                  placeholder={tr('Enter Full Name', 'पूरा नाम दर्ज करें', 'पूर्ण नाव टाका')}
                  className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0A2240] focus:outline-none ${
                    errors.fullName ? 'border-rose-500' : 'border-[#E2E8F0] focus:border-[#F47B20]'
                  }`}
                />
                {errors.fullName && <p className="text-xs text-rose-600 mt-1">{errors.fullName}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0A2240] mb-1">
                  {tr('Mobile Number', 'मोबाइल नंबर', 'मोबाईल नंबर')} <span className="text-[#F47B20]">*</span>
                </label>
                <input
                  type="tel"
                  name="tel"
                  autoComplete="tel"
                  maxLength={10}
                  value={mobile}
                  onFocus={() => playFocusSound()}
                  onChange={(e) => {
                    setMobile(e.target.value.replace(/\D/g, ''));
                    if (errors.mobile) setErrors((p) => ({ ...p, mobile: '' }));
                  }}
                  placeholder={tr('10-digit Mobile Number', '10 अंकों का मोबाइल नंबर', '10 अंकी मोबाईल नंबर')}
                  className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0A2240] focus:outline-none ${
                    errors.mobile ? 'border-rose-500' : 'border-[#E2E8F0] focus:border-[#F47B20]'
                  }`}
                />
                {errors.mobile && <p className="text-xs text-rose-600 mt-1">{errors.mobile}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0A2240] mb-1">
                  {tr('Email ID', 'ईमेल आईडी', 'ईमेल आयडी')} <span className="text-[#F47B20]">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={email}
                  onFocus={() => playFocusSound()}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                  }}
                  placeholder={tr('Enter Email ID', 'ईमेल आईडी दर्ज करें', 'ईमेल आयडी टाका')}
                  className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0A2240] focus:outline-none ${
                    errors.email ? 'border-rose-500' : 'border-[#E2E8F0] focus:border-[#F47B20]'
                  }`}
                />
                {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0A2240] mb-1">
                  {tr('City / Location', 'शहर / स्थान', 'शहर / ठिकाण')} <span className="text-[#F47B20]">*</span>
                </label>
                <input
                  type="text"
                  name="city"
                  autoComplete="address-level2"
                  value={city}
                  onFocus={() => playFocusSound()}
                  onChange={(e) => {
                    setCity(e.target.value);
                    if (errors.city) setErrors((p) => ({ ...p, city: '' }));
                  }}
                  placeholder={tr('Enter City / Location', 'शहर / स्थान दर्ज करें', 'शहर / ठिकाण टाका')}
                  className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0A2240] focus:outline-none ${
                    errors.city ? 'border-rose-500' : 'border-[#E2E8F0] focus:border-[#F47B20]'
                  }`}
                />
                {errors.city && <p className="text-xs text-rose-600 mt-1">{errors.city}</p>}
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Q1 AGE, Q2 FAMILY MEMBERS, Q3 OCCUPATION */}
        {step === 2 && (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 space-y-5 shadow-2xs">
            <div>
              <label className="block text-sm font-bold text-[#0A2240] mb-1.5">
                {tr('Q1. What is your age?', 'प्र1. आपकी उम्र क्या है?', 'प्र.1. तुमचे वय किती आहे?')} <span className="text-[#F47B20]">*</span>
              </label>
              <input
                type="number"
                min={1}
                max={100}
                value={age}
                onFocus={() => playFocusSound()}
                onChange={(e) => {
                  setAge(e.target.value);
                  if (errors.age) setErrors((p) => ({ ...p, age: '' }));
                }}
                placeholder={tr('Enter Age', 'उम्र दर्ज करें', 'वय टाका')}
                className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0A2240] bg-white focus:outline-none ${
                  errors.age ? 'border-rose-500' : 'border-[#E2E8F0] focus:border-[#F47B20]'
                }`}
              />
              {errors.age && <p className="text-xs text-rose-600 mt-1">{errors.age}</p>}
            </div>

            <div>
              <label className="block text-sm font-bold text-[#0A2240] mb-2">
                {tr(
                  'Q2. How many family members do you want to cover?',
                  'प्र2. आप परिवार के कितने सदस्यों को कवर करना चाहते हैं?',
                  'प्र.2. तुम्हाला कुटुंबातील किती सदस्यांचा विमा काढायचा आहे?'
                )}{' '}
                <span className="text-[#F47B20]">*</span>
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                {FAMILY_MEMBER_OPTIONS.map((opt) => {
                  const active = familyMembers === opt;
                  return (
                    <label
                      key={opt}
                      onClick={() => playClickSound()}
                      className={`flex items-center justify-center py-2.5 px-2 rounded-xl border-2 text-xs sm:text-sm font-bold cursor-pointer transition-all ${
                        active
                          ? 'border-[#F47B20] bg-[#FFE8D6]/45 text-[#0A2240]'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#F47B20]/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="health_family_members"
                        value={opt}
                        checked={active}
                        onChange={() => {
                          setFamilyMembers(opt);
                          setErrors((p) => ({ ...p, familyMembers: '' }));
                        }}
                        className="sr-only"
                      />
                      <span>{opt === '6 or More' ? tr('6 or More', '6 या अधिक', '6 किंवा अधिक') : opt}</span>
                    </label>
                  );
                })}
              </div>
              {errors.familyMembers && <p className="text-xs text-rose-600 mt-1">{errors.familyMembers}</p>}
            </div>

            <div>
              <label className="block text-sm font-bold text-[#0A2240] mb-1.5">
                {tr('Q3. What is your occupation?', 'प्र3. आपका व्यवसाय क्या है?', 'प्र.3. तुमचा व्यवसाय काय आहे?')} <span className="text-[#F47B20]">*</span>
              </label>
              <div className="relative">
                <select
                  value={occupation}
                  onFocus={() => playFocusSound()}
                  onChange={(e) => {
                    playClickSound();
                    setOccupation(e.target.value);
                    setErrors((p) => ({ ...p, occupation: '' }));
                  }}
                  className={`w-full appearance-none px-4 py-3 pr-10 rounded-xl border text-sm text-[#0A2240] bg-white focus:outline-none cursor-pointer ${
                    errors.occupation ? 'border-rose-500' : 'border-[#E2E8F0] focus:border-[#F47B20]'
                  }`}
                >
                  <option value="">{tr('Select occupation', 'व्यवसाय चुनें', 'व्यवसाय निवडा')}</option>
                  {OCCUPATION_OPTIONS.map((occ) => (
                    <option key={occ} value={occ}>
                      {isHindi ? (OCCUPATION_HI[occ] || occ) : isMarathi ? (OCCUPATION_MR[occ] || occ) : occ}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-[#475569] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>
              {errors.occupation && <p className="text-xs text-rose-600 mt-1">{errors.occupation}</p>}
            </div>
          </div>
        )}

        {/* STEP 3: Q4 EXISTING POLICY & COVERAGE */}
        {step === 3 && (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 space-y-4 shadow-2xs">
            <label className="block text-sm font-bold text-[#0A2240]">
              {tr(
                'Q4. Do you already have any Health Insurance Policy?',
                'प्र4. क्या आपके पास पहले से कोई हेल्थ इंश्योरेंस पॉलिसी है?',
                'प्र.4. तुमच्याकडे आधीपासून हेल्थ इन्शुरन्स पॉलिसी आहे का?'
              )}{' '}
              <span className="text-[#F47B20]">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(['Yes', 'No'] as const).map((opt) => {
                const active = hasExistingPolicy === opt;
                return (
                  <label
                    key={opt}
                    onClick={() => playClickSound()}
                    className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 text-sm font-bold cursor-pointer transition-all ${
                      active
                        ? 'border-[#F47B20] bg-[#FFE8D6]/45 text-[#0A2240]'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#F47B20]/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="health_existing_policy"
                      value={opt}
                      checked={active}
                      onChange={() => {
                        setHasExistingPolicy(opt);
                        if (opt === 'No') {
                          setCoverageAmount('');
                          setCustomCoverageAmount('');
                        }
                        setErrors((p) => ({
                          ...p,
                          hasExistingPolicy: '',
                          coverageAmount: '',
                          customCoverageAmount: '',
                        }));
                      }}
                      className="accent-[#F47B20]"
                    />
                    <span>{opt === 'Yes' ? tr('Yes', 'हाँ', 'होय') : tr('No', 'नहीं', 'नाही')}</span>
                  </label>
                );
              })}
            </div>
            {errors.hasExistingPolicy && <p className="text-xs text-rose-600">{errors.hasExistingPolicy}</p>}

            {hasExistingPolicy === 'Yes' && (
              <div className="pt-2 space-y-2.5 bg-[#FFF9F4] border border-[#FCD9BD] rounded-xl p-4">
                <label className="block text-xs sm:text-sm font-bold text-[#0A2240]">
                  {tr(
                    'What is your existing Health Insurance Coverage Amount?',
                    'आपकी मौजूदा हेल्थ इंश्योरेंस कवरेज राशि क्या है?',
                    'तुमची सध्याची हेल्थ इन्शुरन्स कव्हरेज रक्कम किती आहे?'
                  )}{' '}
                  <span className="text-[#F47B20]">*</span>
                </label>
                <div className="relative">
                  <select
                    value={coverageAmount}
                    onFocus={() => playFocusSound()}
                    onChange={(e) => {
                      playClickSound();
                      setCoverageAmount(e.target.value);
                      setErrors((p) => ({ ...p, coverageAmount: '', customCoverageAmount: '' }));
                    }}
                    className={`w-full appearance-none px-4 py-3 pr-10 rounded-xl border text-sm text-[#0A2240] bg-white focus:outline-none cursor-pointer ${
                      errors.coverageAmount ? 'border-rose-500' : 'border-[#E2E8F0] focus:border-[#F47B20]'
                    }`}
                  >
                    <option value="">{tr('Select coverage amount', 'कवरेज राशि चुनें', 'कव्हरेज रक्कम निवडा')}</option>
                    {COVERAGE_OPTIONS.map((cov) => (
                      <option key={cov} value={cov}>
                        {isHindi ? (COVERAGE_HI[cov] || cov) : isMarathi ? (COVERAGE_MR[cov] || cov) : cov}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#475569] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                </div>
                {errors.coverageAmount && <p className="text-xs text-rose-600">{errors.coverageAmount}</p>}

                {coverageAmount === 'Other (Enter Amount)' && (
                  <div>
                    <input
                      type="text"
                      value={customCoverageAmount}
                      onFocus={() => playFocusSound()}
                      onChange={(e) => {
                        setCustomCoverageAmount(e.target.value);
                        if (errors.customCoverageAmount) setErrors((p) => ({ ...p, customCoverageAmount: '' }));
                      }}
                      placeholder={tr(
                        'Enter existing coverage amount (e.g. ₹7.5 Lakh)',
                        'मौजूदा कवरेज राशि दर्ज करें (जैसे ₹7.5 लाख)',
                        'सध्याची कव्हरेज रक्कम टाका (उदा. ₹7.5 लाख)'
                      )}
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0A2240] bg-white focus:outline-none ${
                        errors.customCoverageAmount ? 'border-rose-500' : 'border-[#E2E8F0] focus:border-[#F47B20]'
                      }`}
                    />
                    {errors.customCoverageAmount && (
                      <p className="text-xs text-rose-600 mt-1">{errors.customCoverageAmount}</p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Navigation Footer */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              playNavigateSound();
              if (step === 1) onBack();
              else setStep((prev) => (prev - 1) as 1 | 2);
            }}
            className="px-5 py-3.5 rounded-xl border border-[#CBD5E1] hover:border-[#0A2240] text-[#0A2240] font-bold text-sm transition-colors cursor-pointer bg-white"
          >
            {step === 1 ? tr('Back', 'वापस जाएं', 'मागे जा') : tr('Previous', 'पिछला', 'मागील')}
          </button>

          {step < 3 ? (
            <button
              type="button"
              onClick={step === 1 ? handleStep1Next : handleStep2Next}
              className="px-7 py-3.5 rounded-xl bg-[#0A2240] hover:bg-[#F47B20] text-white font-bold text-sm flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
            >
              <span>{tr('Next', 'आगे बढ़ें', 'पुढे जा')}</span>
              <ArrowRight className="w-4 h-4 text-[#FFE8D6]" />
            </button>
          ) : (
            <button
              type="submit"
              className="flex-1 py-3.5 px-6 rounded-xl bg-[#F47B20] hover:bg-[#DC6812] text-white font-heading font-extrabold text-sm tracking-wide shadow-md transition-colors cursor-pointer"
            >
              {tr('GET FREE QUOTE', 'मुफ्त कोट प्राप्त करें', 'मोफत कोट मिळवा')}
            </button>
          )}
        </div>
      </div>
    </form>
  );
};
