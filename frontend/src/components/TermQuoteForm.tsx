import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
  Sparkles,
  Umbrella,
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

export interface TermQuoteSubmitPayload {
  fullName: string;
  mobile: string;
  email: string;
  city: string;
  occupation: string;
  maritalStatus: 'Married' | 'Unmarried';
  childrenCount: string;
  smokingStatus: 'Smoker' | 'Non-Smoker';
  consumesAlcohol: 'Yes' | 'No';
}

interface TermQuoteFormProps {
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
  onSubmitQuote: (payload: TermQuoteSubmitPayload) => string;
  onDone: () => void;
}

const OCCUPATION_HI: Record<string, string> = {
  'Salaried Person': 'नौकरीपेशा (Salaried)',
  'Business Owner': 'व्यवसाय मालिक (Business Owner)',
  'Self-Employed': 'स्व-रोजगार (Self-Employed)',
  Professional: 'पेशेवर (Professional)',
  Other: 'अन्य (Other)',
};

const OCCUPATION_OPTIONS = [
  'Salaried Person',
  'Business Owner',
  'Self-Employed',
  'Professional',
  'Other',
];
const CHILDREN_OPTIONS = ['0', '1', '2', '3', '4 or More'];

const OCCUPATION_MR: Record<string, string> = {
  'Salaried Person': 'नोकरीपेशा (Salaried)',
  'Business Owner': 'व्यवसाय मालक (Business Owner)',
  'Self-Employed': 'स्वयंरोजगार (Self-Employed)',
  Professional: 'व्यावसायिक (Professional)',
  Other: 'इतर (Other)',
};

export const TermQuoteForm: React.FC<TermQuoteFormProps> = ({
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

  // Step 2: Occupation, Marital Status, Children
  const [occupation, setOccupation] = useState('');
  const [maritalStatus, setMaritalStatus] = useState<'Married' | 'Unmarried' | ''>('');
  const [childrenCount, setChildrenCount] = useState('');

  // Step 3: Smoker & Alcohol
  const [smokingStatus, setSmokingStatus] = useState<'Smoker' | 'Non-Smoker' | ''>('');
  const [consumesAlcohol, setConsumesAlcohol] = useState<'Yes' | 'No' | ''>('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (submittedRef) return;
    const timer = window.setTimeout(() => {
      saveVisitorProfile({ fullName, mobile, email, city });
      if (!onPartialUpdate) return;
      const extras = [
        occupation ? `Occupation: ${occupation}` : '',
        maritalStatus ? `Marital: ${maritalStatus}` : '',
        childrenCount ? `Children: ${childrenCount}` : '',
      ]
        .filter(Boolean)
        .join(' | ');
      onPartialUpdate({
        fullName,
        mobile,
        email,
        city,
        notes: `Partial Lead (Term Quote • Step ${step} of 3${extras ? ` • ${extras}` : ''})`,
      });
    }, 600);
    return () => window.clearTimeout(timer);
  }, [onPartialUpdate, submittedRef, step, fullName, mobile, email, city, occupation, maritalStatus, childrenCount]);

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
    if (!occupation) nextErrors.occupation = 'Please select your occupation';
    if (!maritalStatus) nextErrors.maritalStatus = 'Please select your marital status';
    if (!childrenCount) nextErrors.childrenCount = 'Please select number of children';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      playErrorSound();
      return;
    }
    playSuccessSound();
    goToStep(3, 'Final Step — Lifestyle Details...');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!smokingStatus) nextErrors.smokingStatus = 'Please select Smoker or Non-Smoker';
    if (!consumesAlcohol) nextErrors.consumesAlcohol = 'Please select Yes or No';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      playErrorSound();
      return;
    }

    const refId = onSubmitQuote({
      fullName: fullName.trim(),
      mobile: mobile.replace(/\D/g, ''),
      email: email.trim(),
      city: city.trim(),
      occupation,
      maritalStatus: maritalStatus as 'Married' | 'Unmarried',
      childrenCount,
      smokingStatus: smokingStatus as 'Smoker' | 'Non-Smoker',
      consumesAlcohol: consumesAlcohol as 'Yes' | 'No',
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
        badgeLabel={tr('Term Quote Requested', 'टर्म कोट अनुरोध प्राप्त', 'टर्म कोट विनंती प्राप्त')}
        subtitle={tr(
          `Your Term Insurance quote request has been received. ${advisorName} will contact you shortly with clear, unbiased recommendations.`,
          `आपका टर्म इंश्योरेंस कोट अनुरोध प्राप्त हो गया है। ${advisorName} जल्द ही स्पष्ट और निष्पक्ष सुझावों के साथ आपसे संपर्क करेंगे।`,
          `तुमची टर्म इन्शुरन्स कोट विनंती प्राप्त झाली आहे. ${advisorName} लवकरच स्पष्ट आणि निष्पक्ष सल्ल्यासह तुमच्याशी संपर्क साधतील.`
        )}
        summaryItems={[
          {
            label: tr('Occupation:', 'व्यवसाय:', 'व्यवसाय:'),
            value: isMarathi ? OCCUPATION_MR[occupation] || occupation : occupation,
          },
          {
            label: tr('Marital Status:', 'वैवाहिक स्थिति:', 'वैवाहिक स्थिती:'),
            value:
              maritalStatus === 'Married'
                ? tr('Married', 'विवाहित', 'विवाहित')
                : tr('Unmarried', 'अविवाहित', 'अविवाहित'),
          },
          {
            label: tr('Children:', 'बच्चे:', 'मुले:'),
            value: childrenCount,
          },
          {
            label: tr('Smoking Status:', 'धूम्रपान स्थिति:', 'धूम्रपान स्थिती:'),
            value:
              smokingStatus === 'Smoker'
                ? tr('Smoker', 'धूम्रपान करने वाले', 'धूम्रपान करणारे')
                : tr('Non-Smoker', 'धूम्रपान न करने वाले', 'धूम्रपान न करणारे'),
          },
          {
            label: tr('Alcohol Consumption:', 'शराब का सेवन:', 'मद्यपान:'),
            value: consumesAlcohol === 'Yes' ? tr('Yes', 'हाँ', 'होय') : tr('No', 'नहीं', 'नाही'),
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
              `Step ${step} of 3 • Get Your Term Insurance Quote`,
              `चरण ${step} / 3 • अपना टर्म इंश्योरेंस कोट प्राप्त करें`,
              `टप्पा ${step} / 3 • तुमचा टर्म इन्शुरन्स कोट मिळवा`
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
              {tr('Term Insurance Enquiry', 'टर्म इंश्योरेंस पूछताछ', 'टर्म इन्शुरन्स चौकशी')}
            </p>
            <h2 id="beshak-booking-modal-title" className="font-heading text-lg sm:text-xl font-bold mt-0.5">
              {tr('Get Your Term Insurance Quote', 'अपना टर्म इंश्योरेंस कोट प्राप्त करें', 'तुमचा टर्म इन्शुरन्स कोट मिळवा')}
            </h2>
          </div>
          <Umbrella className="w-9 h-9 text-[#F47B20] shrink-0" />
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

        {/* STEP 2: Q1 OCCUPATION, Q2 MARITAL STATUS, Q3 CHILDREN */}
        {step === 2 && (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 space-y-5 shadow-2xs">
            <div>
              <label className="block text-sm font-bold text-[#0A2240] mb-1.5">
                {tr('Q1. What is your occupation?', 'प्र1. आपका व्यवसाय क्या है?', 'प्र.1. तुमचा व्यवसाय काय आहे?')} <span className="text-[#F47B20]">*</span>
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

            <div>
              <label className="block text-sm font-bold text-[#0A2240] mb-2">
                {tr('Q2. What is your marital status?', 'प्र2. आपकी वैवाहिक स्थिति क्या है?', 'प्र.2. तुमची वैवाहिक स्थिती काय आहे?')} <span className="text-[#F47B20]">*</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                {(['Married', 'Unmarried'] as const).map((opt) => {
                  const active = maritalStatus === opt;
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
                        name="term_marital_status"
                        value={opt}
                        checked={active}
                        onChange={() => {
                          setMaritalStatus(opt);
                          setErrors((p) => ({ ...p, maritalStatus: '' }));
                        }}
                        className="accent-[#F47B20]"
                      />
                      <span>{opt === 'Married' ? tr('Married', 'विवाहित', 'विवाहित') : tr('Unmarried', 'अविवाहित', 'अविवाहित')}</span>
                    </label>
                  );
                })}
              </div>
              {errors.maritalStatus && <p className="text-xs text-rose-600 mt-1">{errors.maritalStatus}</p>}
            </div>

            <div>
              <label className="block text-sm font-bold text-[#0A2240] mb-2">
                {tr('Q3. How many children do you have?', 'प्र3. आपके कितने बच्चे हैं?', 'प्र.3. तुम्हाला किती मुले आहेत?')} <span className="text-[#F47B20]">*</span>
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                {CHILDREN_OPTIONS.map((opt) => {
                  const active = childrenCount === opt;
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
                        name="term_children_count"
                        value={opt}
                        checked={active}
                        onChange={() => {
                          setChildrenCount(opt);
                          setErrors((p) => ({ ...p, childrenCount: '' }));
                        }}
                        className="sr-only"
                      />
                      <span>{opt === '4 or More' ? tr('4 or More', '4 या अधिक', '4 किंवा अधिक') : opt}</span>
                    </label>
                  );
                })}
              </div>
              {errors.childrenCount && <p className="text-xs text-rose-600 mt-1">{errors.childrenCount}</p>}
            </div>
          </div>
        )}

        {/* STEP 3: Q4 SMOKER/NON-SMOKER, Q5 ALCOHOL */}
        {step === 3 && (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 space-y-5 shadow-2xs">
            <div>
              <label className="block text-sm font-bold text-[#0A2240] mb-2">
                {tr('Q4. Are you a smoker or non-smoker?', 'प्र4. क्या आप धूम्रपान करते हैं?', 'प्र.4. तुम्ही धूम्रपान करता का?')} <span className="text-[#F47B20]">*</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                {(['Smoker', 'Non-Smoker'] as const).map((opt) => {
                  const active = smokingStatus === opt;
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
                        name="term_smoking_status"
                        value={opt}
                        checked={active}
                        onChange={() => {
                          setSmokingStatus(opt);
                          setErrors((p) => ({ ...p, smokingStatus: '' }));
                        }}
                        className="accent-[#F47B20]"
                      />
                      <span>
                        {opt === 'Smoker'
                          ? tr('Smoker', 'धूम्रपान करने वाले', 'धूम्रपान करणारे')
                          : tr('Non-Smoker', 'धूम्रपान नहीं करते', 'धूम्रपान करत नाही')}
                      </span>
                    </label>
                  );
                })}
              </div>
              {errors.smokingStatus && <p className="text-xs text-rose-600 mt-1">{errors.smokingStatus}</p>}
            </div>

            <div>
              <label className="block text-sm font-bold text-[#0A2240] mb-2">
                {tr('Q5. Do you consume alcohol?', 'प्र5. क्या आप शराब का सेवन करते हैं?', 'प्र.5. तुम्ही मद्यपान करता का?')} <span className="text-[#F47B20]">*</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                {(['Yes', 'No'] as const).map((opt) => {
                  const active = consumesAlcohol === opt;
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
                        name="term_alcohol"
                        value={opt}
                        checked={active}
                        onChange={() => {
                          setConsumesAlcohol(opt);
                          setErrors((p) => ({ ...p, consumesAlcohol: '' }));
                        }}
                        className="accent-[#F47B20]"
                      />
                      <span>{opt === 'Yes' ? tr('Yes', 'हाँ', 'होय') : tr('No', 'नहीं', 'नाही')}</span>
                    </label>
                  );
                })}
              </div>
              {errors.consumesAlcohol && <p className="text-xs text-rose-600 mt-1">{errors.consumesAlcohol}</p>}
            </div>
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
