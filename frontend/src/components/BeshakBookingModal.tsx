import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ChevronLeft,
  HelpCircle,
  X,
  Check,
  CheckCircle2,
  ShieldCheck,
  HeartPulse,
  Umbrella,
  PiggyBank,
  MessageSquare,
  Zap,
  ArrowRight,
  ChevronDown,
  Search,
  Calendar,
  Clock,
  Star,
  Quote,
  Volume2,
  VolumeX,
  Briefcase,
  Target,
  TrendingUp,
  Award,
  Sparkles,
} from 'lucide-react';
import type { AdvisorConfig } from '../config/advisorConfig';
import { UserAvatar } from './UserAvatar';
import { HealthQuoteForm, type HealthQuoteSubmitPayload } from './HealthQuoteForm';
import { TermQuoteForm, type TermQuoteSubmitPayload } from './TermQuoteForm';
import { BookingThankYouCard } from './BookingThankYouCard';
import { loadVisitorProfile, saveVisitorProfile } from '../utils/visitorProfile';
import {
  playClickSound,
  playFocusSound,
  playErrorSound,
  playSuccessSound,
  playCompleteSound,
  playNavigateSound,
  setSoundEnabled,
} from '../utils/soundEffects';

export type ConsultationCategory = 'Health' | 'Term' | 'SIP';

export interface BeshakBookingPayload {
  draftId?: string;
  category: ConsultationCategory;
  preferredLanguages: string[];
  fullName: string;
  countryCode: string;
  mobile: string;
  email: string;
  city: string;
  preferredDate: string;
  preferredTimeSlot: string;
  notes?: string;
}

export interface PartialLeadPayload {
  draftId?: string;
  category: ConsultationCategory;
  preferredLanguages?: string[];
  fullName?: string;
  countryCode?: string;
  mobile?: string;
  email?: string;
  city?: string;
  notes?: string;
}

export interface BookingTestimonial {
  id: string;
  name: string;
  profession: string;
  feedback: string;
  policyType: string;
}

interface CountryCodeOption {
  code: string;
  name: string;
  flag: string;
}

const COUNTRY_CODES: CountryCodeOption[] = [
  { code: '+91', name: 'India', flag: '🇮🇳' },
  { code: '+971', name: 'United Arab Emirates', flag: '🇦🇪' },
  { code: '+1', name: 'United States / Canada', flag: '🇺🇸' },
  { code: '+44', name: 'United Kingdom', flag: '🇬🇧' },
  { code: '+65', name: 'Singapore', flag: '🇸🇬' },
  { code: '+61', name: 'Australia', flag: '🇦🇺' },
  { code: '+852', name: 'Hong Kong', flag: '🇭🇰' },
  { code: '+49', name: 'Germany', flag: '🇩🇪' },
  { code: '+966', name: 'Saudi Arabia', flag: '🇸🇦' },
  { code: '+974', name: 'Qatar', flag: '🇶🇦' },
];

const LANGUAGES_BY_CATEGORY: Record<ConsultationCategory, string[]> = {
  Health: ['Marathi', 'Hindi', 'English'],
  Term: ['Marathi', 'Hindi', 'English'],
  SIP: ['Marathi', 'Hindi', 'English'],
};

const TIME_SLOTS = [
  '10:00 AM – 10:30 AM',
  '11:30 AM – 12:00 PM',
  '02:30 PM – 03:00 PM',
  '04:30 PM – 05:00 PM',
  '06:30 PM – 07:00 PM',
];

const INCOME_RANGES = [
  'Under ₹25,000',
  '₹25,000 - ₹50,000',
  '₹50,000 - ₹1,00,000',
  '₹1,00,000 - ₹1,50,000',
  '₹1,50,000 - ₹2,00,000',
  'Above ₹2,00,000',
  'Above ₹3,00,000',
  'Above ₹4,00,000',
  'Above ₹5,00,000',
];

const BROKER_OPTIONS = [
  'None / New Investor',
  'Angel',
  'Groww',
  'Zerodha',
  'Upstox',
  'Dhan',
  'ICICI Direct',
  'HDFC',
  'Motilal',
  'Sharekhan',
  'Kotak',
  'Lemon',
  'Other',
];

interface BeshakBookingModalProps {
  isOpen: boolean;
  initialCategory?: ConsultationCategory;
  config: AdvisorConfig;
  testimonials: BookingTestimonial[];
  onClose: () => void;
  onConfirmBooking: (payload: BeshakBookingPayload) => string;
  onSavePartialLead?: (payload: PartialLeadPayload) => string | undefined;
  onOpenInfoModal: (title: string) => void;
}

function getNext7DateOptions(): { iso: string; day: string; dateNum: string; month: string }[] {
  const options: { iso: string; day: string; dateNum: string; month: string }[] = [];
  const base = new Date();
  for (let i = 1; i <= 7; i += 1) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    options.push({
      iso: `${yyyy}-${mm}-${dd}`,
      day: d.toLocaleDateString('en-IN', { weekday: 'short' }),
      dateNum: dd,
      month: d.toLocaleDateString('en-IN', { month: 'short' }),
    });
  }
  return options;
}

const ASSESSMENT_BANNERS: Record<number, { tag: string; headline: string }> = {
  2: {
    tag: 'Step 1 of 6 • Basic Details',
    headline: 'We provide CRM Driven Active Client Support',
  },
  3: {
    tag: 'Step 2 of 6 • Profession',
    headline: '15+ Years Family Legacy • Trusted Advisory',
  },
  4: {
    tag: 'Step 3 of 6 • Financial Goal',
    headline: 'We Also Provide Support For Equity & Protection',
  },
  5: {
    tag: 'Step 4 of 6 • Asset Classes',
    headline: 'Structured Planning With Zero Pushy Sales',
  },
  6: {
    tag: 'Step 5 of 6 • Stock & Schedule',
    headline: 'Accelerate Growth With Expert Strategies',
  },
  7: {
    tag: 'Step 6 of 6 • Risk Profile',
    headline: 'Manage Your Risk With The Help Of Our Advisor',
  },
};

export const BeshakBookingModal: React.FC<BeshakBookingModalProps> = ({
  isOpen,
  initialCategory,
  config,
  testimonials,
  onClose,
  onConfirmBooking,
  onSavePartialLead,
  onOpenInfoModal,
}) => {
  const dateOptions = useMemo(() => getNext7DateOptions(), []);
  const draftIdRef = useRef<string | undefined>(undefined);

  // 1: Preferences, 2..7: 6-step SIP Assessment Flow, 8: Confirmed
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5 | 6 | 7 | 8>(1);
  const [quoteView, setQuoteView] = useState<'none' | 'health' | 'term'>('none');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionMessage, setTransitionMessage] = useState('');
  const [soundOn, setSoundOn] = useState(true);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [showHelpTip, setShowHelpTip] = useState(false);

  // Step 1: Preferences
  const [category, setCategory] = useState<ConsultationCategory>('Health');
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [step1Error, setStep1Error] = useState<string>('');
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  // Assessment Step 1 (step=2): Basic Details
  const [fullName, setFullName] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');
  const [mobile, setMobile] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');
  const [basicErrors, setBasicErrors] = useState<{
    fullName?: string;
    mobile?: string;
    age?: string;
    email?: string;
  }>({});

  // Assessment Step 2 (step=3): Profession
  const [employmentStatus, setEmploymentStatus] = useState('');
  const [monthlyIncome, setMonthlyIncome] = useState('');
  const [profErrors, setProfErrors] = useState<{
    employmentStatus?: string;
    monthlyIncome?: string;
  }>({});

  // Assessment Step 3 (step=4): Investment & Protection Goal
  const [primaryObjective, setPrimaryObjective] = useState('');
  const [investmentHorizon, setInvestmentHorizon] = useState('');
  const [goalErrors, setGoalErrors] = useState<{
    primaryObjective?: string;
    investmentHorizon?: string;
  }>({});

  // Assessment Step 4 (step=5): Interested Asset Classes
  const [investedInMfBefore, setInvestedInMfBefore] = useState<'Yes' | 'No' | ''>('');
  const [investStyle, setInvestStyle] = useState<'SIP' | 'Lumpsum' | 'Both' | ''>('');
  const [currentSipAmount, setCurrentSipAmount] = useState('');
  const [currentTotalMf, setCurrentTotalMf] = useState('');
  const [assetErrors, setAssetErrors] = useState<{
    investedInMfBefore?: string;
    investStyle?: string;
  }>({});

  // Assessment Step 5 (step=6): Stock Preference & Schedule
  const [marketRole, setMarketRole] = useState<'Investor' | 'Trader' | 'Both' | ''>('');
  const [existingBroker, setExistingBroker] = useState('');
  const [preferredDate, setPreferredDate] = useState(dateOptions[0]?.iso ?? '');
  const [preferredTimeSlot, setPreferredTimeSlot] = useState(TIME_SLOTS[0]);
  const [city, setCity] = useState('');
  const [stockErrors, setStockErrors] = useState<{
    marketRole?: string;
    existingBroker?: string;
    preferredDate?: string;
  }>({});

  // Assessment Step 6 (step=7): Risk Profile & Strategy
  const [canTolerateRisk, setCanTolerateRisk] = useState<'Yes' | 'No' | ''>('');
  const [riskCharacter, setRiskCharacter] = useState('');
  const [riskError, setRiskError] = useState('');

  // Step 8: Confirmed
  const [bookingRef, setBookingRef] = useState('');

  useEffect(() => {
    if (isOpen) {
      draftIdRef.current = undefined;
      setStep(1);
      setQuoteView(
        initialCategory === 'Health' ? 'health' : initialCategory === 'Term' ? 'term' : 'none'
      );
      setIsTransitioning(false);
      setTransitionMessage('');
      setShowExitConfirm(false);
      setShowHelpTip(false);
      setCategory(initialCategory ?? 'Health');
      setSelectedLanguages([]);
      setStep1Error('');
      const savedProfile = loadVisitorProfile();
      setFullName(savedProfile.fullName);
      setCountryCode('+91');
      setCountryDropdownOpen(false);
      setCountrySearch('');
      setMobile(savedProfile.mobile);
      setAge('');
      setEmail(savedProfile.email);
      setBasicErrors({});
      setEmploymentStatus('');
      setMonthlyIncome('');
      setProfErrors({});
      setPrimaryObjective('');
      setInvestmentHorizon('');
      setGoalErrors({});
      setInvestedInMfBefore('');
      setInvestStyle('');
      setCurrentSipAmount('');
      setCurrentTotalMf('');
      setAssetErrors({});
      setMarketRole('');
      setExistingBroker('');
      setPreferredDate(dateOptions[0]?.iso ?? '');
      setPreferredTimeSlot(TIME_SLOTS[0]);
      setCity(savedProfile.city);
      setStockErrors({});
      setCanTolerateRisk('');
      setRiskCharacter('');
      setRiskError('');
      setBookingRef('');
    }
  }, [isOpen, initialCategory, dateOptions]);

  useEffect(() => {
    setSoundEnabled(soundOn);
  }, [soundOn]);

  useEffect(() => {
    if (!isOpen || !onSavePartialLead || quoteView !== 'none' || step < 2 || step >= 8) return;
    const timer = window.setTimeout(() => {
      saveVisitorProfile({ fullName, mobile, email, city });
      const savedId = onSavePartialLead({
        draftId: draftIdRef.current,
        category,
        preferredLanguages: selectedLanguages.length > 0 ? selectedLanguages : ['English'],
        fullName,
        countryCode,
        mobile,
        email,
        city,
        notes: `Partial Lead (In Progress • Step ${step - 1} of 6${age ? ` • Age: ${age}` : ''})`,
      });
      if (savedId) draftIdRef.current = savedId;
    }, 600);
    return () => window.clearTimeout(timer);
  }, [isOpen, onSavePartialLead, quoteView, step, category, selectedLanguages, fullName, countryCode, mobile, email, city, age]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (countryDropdownOpen) {
          setCountryDropdownOpen(false);
          return;
        }
        if (showExitConfirm) {
          setShowExitConfirm(false);
          return;
        }
        if (step === 8) {
          onClose();
          return;
        }
        if (step > 1 || selectedLanguages.length > 0 || fullName.trim() || mobile.trim() || email.trim()) {
          setShowExitConfirm(true);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, countryDropdownOpen, showExitConfirm, step, selectedLanguages.length, fullName, mobile, email, onClose]);

  if (!isOpen) return null;

  const availableLanguages = LANGUAGES_BY_CATEGORY[category];
  // Keep all booking/quote forms in English while still recording the user's preferred call language
  const tr = (en: string, _hi?: string, _mr?: string) => en;

  const transitionToStep = (
    nextStep: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8,
    message: string,
    delayMs = 550
  ) => {
    setTransitionMessage(message);
    setIsTransitioning(true);
    window.setTimeout(() => {
      setStep(nextStep);
      setIsTransitioning(false);
    }, delayMs);
  };

  const handleSelectCategory = (nextCat: ConsultationCategory) => {
    playClickSound();
    setCategory(nextCat);
    const nextAllowed = LANGUAGES_BY_CATEGORY[nextCat];
    setSelectedLanguages((prev) => prev.filter((l) => nextAllowed.includes(l)));
    setStep1Error('');
  };

  const toggleLanguage = (lang: string) => {
    playClickSound();
    setStep1Error('');
    setSelectedLanguages((prev) => (prev.includes(lang) ? [] : [lang]));
  };

  const handleStep1Continue = () => {
    if (selectedLanguages.length === 0) {
      playErrorSound();
      setStep1Error('Please select at least one language');
      return;
    }
    playSuccessSound();
    setStep1Error('');
    if (category === 'Health') {
      setQuoteView('health');
      return;
    }
    if (category === 'Term') {
      setQuoteView('term');
      return;
    }
    transitionToStep(2, 'Preparing Your Personalised Investment Assessment...', 650);
  };

  const handleHealthQuoteSubmit = (p: HealthQuoteSubmitPayload): string => {
    const details = [
      `Age: ${p.age}`,
      `Family Members: ${p.familyMembers}`,
      `Occupation: ${p.occupation}`,
      `Existing Policy: ${p.hasExistingPolicy}${p.existingCoverageAmount ? ` (${p.existingCoverageAmount})` : ''}`,
    ].join(' | ');
    return onConfirmBooking({
      draftId: draftIdRef.current,
      category: 'Health',
      preferredLanguages: selectedLanguages.length > 0 ? selectedLanguages : ['English'],
      fullName: p.fullName,
      countryCode: '+91',
      mobile: p.mobile,
      email: p.email,
      city: p.city,
      preferredDate: '',
      preferredTimeSlot: '',
      notes: details,
    });
  };

  const handleTermQuoteSubmit = (p: TermQuoteSubmitPayload): string => {
    const details = [
      `Occupation: ${p.occupation}`,
      `Marital Status: ${p.maritalStatus}`,
      `Children: ${p.childrenCount}`,
      `Smoking: ${p.smokingStatus}`,
      `Alcohol: ${p.consumesAlcohol}`,
    ].join(' | ');
    return onConfirmBooking({
      draftId: draftIdRef.current,
      category: 'Term',
      preferredLanguages: selectedLanguages.length > 0 ? selectedLanguages : ['English'],
      fullName: p.fullName,
      countryCode: '+91',
      mobile: p.mobile,
      email: p.email,
      city: p.city,
      preferredDate: '',
      preferredTimeSlot: '',
      notes: details,
    });
  };

  const handleBasicNext = () => {
    const errs: { fullName?: string; mobile?: string; age?: string; email?: string } = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      errs.fullName = 'Full Name is required';
    }
    const digits = mobile.replace(/\D/g, '');
    if (countryCode === '+91') {
      if (!/^[6-9]\d{9}$/.test(digits)) {
        errs.mobile = 'Contact Number is required (10 digits)';
      }
    } else if (digits.length < 7 || digits.length > 15) {
      errs.mobile = 'Contact Number is required';
    }
    const ageNum = Number(age);
    if (!age.trim() || Number.isNaN(ageNum) || ageNum < 5 || ageNum > 99) {
      errs.age = 'Age is required (5–99)';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Email Address is required';
    }
    setBasicErrors(errs);
    if (Object.keys(errs).length > 0) {
      playErrorSound();
      return;
    }
    playSuccessSound();
    transitionToStep(3, 'Saving Basic Details...');
  };

  const handleProfessionNext = () => {
    const errs: { employmentStatus?: string; monthlyIncome?: string } = {};
    if (!employmentStatus) errs.employmentStatus = 'Please select Employment Status';
    if (!monthlyIncome) errs.monthlyIncome = 'Please select Income Per Month';
    setProfErrors(errs);
    if (Object.keys(errs).length > 0) {
      playErrorSound();
      return;
    }
    playSuccessSound();
    transitionToStep(4, 'Personalising Goal Options...');
  };

  const handleGoalNext = () => {
    const errs: { primaryObjective?: string; investmentHorizon?: string } = {};
    if (!primaryObjective) errs.primaryObjective = 'Please select Primary Objective';
    if (!investmentHorizon) errs.investmentHorizon = 'Please select Investment Horizon';
    setGoalErrors(errs);
    if (Object.keys(errs).length > 0) {
      playErrorSound();
      return;
    }
    playSuccessSound();
    transitionToStep(5, 'Loading Asset Class Preferences...');
  };

  const handleAssetNext = () => {
    const errs: { investedInMfBefore?: string; investStyle?: string } = {};
    if (!investedInMfBefore) errs.investedInMfBefore = 'Please select Yes or No';
    if (!investStyle) errs.investStyle = 'Please select how you would like to invest';
    setAssetErrors(errs);
    if (Object.keys(errs).length > 0) {
      playErrorSound();
      return;
    }
    playSuccessSound();
    transitionToStep(6, 'Preparing Schedule & Market Profile...');
  };

  const handleStockNext = () => {
    const errs: { marketRole?: string; existingBroker?: string; preferredDate?: string } = {};
    if (!marketRole) errs.marketRole = 'Please select who you are';
    if (!existingBroker) errs.existingBroker = 'Please select Existing Broker';
    if (!preferredDate) errs.preferredDate = 'Please select a preferred date';
    setStockErrors(errs);
    if (Object.keys(errs).length > 0) {
      playErrorSound();
      return;
    }
    playSuccessSound();
    transitionToStep(7, 'Final Step: Risk Profile & Strategy...');
  };

  const handleFinalSubmit = () => {
    if (!canTolerateRisk) {
      playErrorSound();
      setRiskError('Please select whether you can tolerate investment risk');
      return;
    }
    if (canTolerateRisk === 'Yes' && !riskCharacter) {
      playErrorSound();
      setRiskError('Please select your Risk Character');
      return;
    }
    setRiskError('');

    const refId = onConfirmBooking({
      draftId: draftIdRef.current,
      category,
      preferredLanguages: selectedLanguages,
      fullName: fullName.trim(),
      countryCode,
      mobile: mobile.replace(/\D/g, ''),
      email: email.trim(),
      city: city.trim(),
      preferredDate,
      preferredTimeSlot,
    });
    setBookingRef(refId);
    playCompleteSound();
    transitionToStep(8, 'Confirming Your Consultation...', 750);
  };

  const handlePrevStep = () => {
    playNavigateSound();
    if (step > 1 && step < 8) {
      setStep((prev) => (prev - 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7);
    }
  };

  const handleRequestClose = () => {
    if (step === 8) {
      onClose();
      return;
    }
    if (step > 1 || selectedLanguages.length > 0 || fullName.trim() || mobile.trim() || email.trim()) {
      setShowExitConfirm(true);
    } else {
      onClose();
    }
  };

  const selectedCountry = COUNTRY_CODES.find((c) => c.code === countryCode) ?? COUNTRY_CODES[0];
  const filteredCountries = COUNTRY_CODES.filter(
    (c) =>
      c.name.toLowerCase().includes(countrySearch.trim().toLowerCase()) ||
      c.code.includes(countrySearch.trim())
  );

  const modalTestimonials = testimonials.slice(0, 5);
  const activeTestimonial = modalTestimonials[testimonialIdx % modalTestimonials.length] ?? modalTestimonials[0];

  const whatsappHelpUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${config.advisorName}, I need help booking a 1:1 ${category} consultation.`
  )}`;

  const assessmentStepNum = step >= 2 && step <= 7 ? step - 1 : 0;
  const progressPct = assessmentStepNum > 0 ? Number(((assessmentStepNum / 6) * 100).toFixed(2)) : 0;
  const currentBanner = ASSESSMENT_BANNERS[step];

  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch sm:items-center justify-center bg-[#0A2240]/65 backdrop-blur-xs sm:p-4 overflow-hidden sm:overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="beshak-booking-modal-title"
    >
      <div className="relative w-full sm:max-w-3xl h-[100dvh] sm:h-auto sm:max-h-[92vh] bg-white sm:rounded-3xl shadow-2xl border border-[#FCD9BD] flex flex-col overflow-hidden">
        {/* TOP HEADER BAR */}
        <div className="shrink-0 bg-white border-b border-[#E2E8F0] px-4 sm:px-6 h-14 flex items-center justify-between relative z-20">
          <div className="w-20 flex items-center">
            {!showExitConfirm && !isTransitioning && (quoteView !== 'none' || (step >= 2 && step <= 7)) && (
              <button
                type="button"
                onClick={() => {
                  if (quoteView !== 'none') {
                    playNavigateSound();
                    setQuoteView('none');
                  } else {
                    handlePrevStep();
                  }
                }}
                aria-label="Go back"
                className="p-2 -ml-2 rounded-full text-[#0A2240] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <img
              src="/moneyprabha-logo.jpg"
              alt={config.advisorName}
              className="w-7 h-7 rounded-full object-cover border border-[#FCD9BD]"
            />
            <div className="text-left leading-tight">
              <span className="block font-heading font-extrabold text-sm sm:text-base tracking-tight text-[#0A2240]">
                {config.advisorName}
              </span>
              {assessmentStepNum > 0 && (
                <span className="block text-[9px] sm:text-[10px] font-bold tracking-wider text-[#F47B20] uppercase">
                  Risk &amp; Advisory Form
                </span>
              )}
            </div>
          </div>

          <div className="w-24 flex items-center justify-end gap-1 relative">
            <button
              type="button"
              onClick={() => {
                const next = !soundOn;
                setSoundOn(next);
                setSoundEnabled(next);
                if (next) playClickSound();
              }}
              aria-label={soundOn ? 'Mute form sounds' : 'Unmute form sounds'}
              title={soundOn ? 'Sound Effects: On' : 'Sound Effects: Off'}
              className="p-2 rounded-full text-[#475569] hover:text-[#F47B20] hover:bg-[#FFF5ED] transition-colors cursor-pointer"
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setShowHelpTip((prev) => !prev)}
              aria-label="Booking help"
              className="p-2 rounded-full text-[#475569] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleRequestClose}
              aria-label="Close consultation booking"
              className="p-2 -mr-2 rounded-full text-[#0A2240] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {showHelpTip && (
              <div className="absolute right-0 top-12 w-64 bg-white rounded-2xl border border-[#E2E8F0] shadow-xl p-3.5 text-left z-30">
                <p className="text-xs font-bold text-[#0A2240]">Need help booking?</p>
                <p className="text-[11px] text-[#475569] mt-1 leading-relaxed">
                  Quick 6-step assessment to match you with the right plan. Reach {config.advisorName} on WhatsApp anytime.
                </p>
                <a
                  href={whatsappHelpUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#F47B20] hover:underline"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  Chat on WhatsApp →
                </a>
              </div>
            )}
          </div>
        </div>

        {/* PERSISTENT ASSESSMENT PROGRESS BAR (SIP Steps 2–7) */}
        {!showExitConfirm && quoteView === 'none' && assessmentStepNum > 0 && (
          <div className="shrink-0 bg-[#FFF9F4] border-b border-[#FCD9BD] px-4 sm:px-7 py-2.5">
            <div className="flex items-center justify-between text-xs font-bold text-[#0A2240] mb-1.5">
              <span>
                {tr(
                  currentBanner?.tag ?? '',
                  `चरण ${assessmentStepNum} / 6`,
                  `टप्पा ${assessmentStepNum} / 6`
                )}
              </span>
              <span className="text-[#F47B20]">
                {progressPct}% {tr('Complete', 'पूर्ण', 'पूर्ण')}
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#FFE8D6] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#0A2240] via-[#F47B20] to-[#FB923C] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* BRIEF BRAND INTERSTITIAL OVERLAY */}
        {isTransitioning ? (
          <div className="flex-1 flex flex-col items-center justify-center bg-white px-6 py-16 text-center space-y-5">
            <div className="relative">
              <div className="w-20 h-20 rounded-full bg-[#FFF5ED] border-2 border-[#F47B20]/40 flex items-center justify-center animate-pulse">
                <img
                  src="/moneyprabha-logo.jpg"
                  alt={config.advisorName}
                  className="w-14 h-14 rounded-full object-contain"
                />
              </div>
              <Sparkles className="w-5 h-5 text-[#F47B20] absolute -top-1 -right-1 animate-bounce" />
            </div>
            <div className="space-y-1.5">
              <p className="font-heading font-extrabold text-lg text-[#0A2240]">
                {config.advisorName} Advisory
              </p>
              <p className="text-xs sm:text-sm font-medium text-[#475569]">
                {transitionMessage}
              </p>
            </div>
            <div className="w-52 h-1.5 rounded-full bg-[#FFE8D6] overflow-hidden">
              <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#0A2240] to-[#F47B20] animate-pulse" />
            </div>
          </div>
        ) : showExitConfirm ? (
          <div className="flex-1 flex flex-col justify-between bg-white overflow-y-auto">
            <div>
              <div className="bg-[#FFE8D6]/65 border-b border-[#FCD9BD] px-4 py-2.5 flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-[#0A2240]">
                <ShieldCheck className="w-4 h-4 text-[#F47B20] shrink-0" />
                <span>Your details are protected. No spam, no sales calls.</span>
              </div>

              <div className="px-6 py-10 sm:py-14 max-w-xl mx-auto text-center space-y-6">
                <div className="space-y-2">
                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0A2240]">
                    Are you sure you want to quit?
                  </h2>
                  <p className="text-sm text-[#475569]">
                    You are just a few steps away from completing your personalised assessment.
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-center gap-2 text-xs sm:text-sm text-[#475569]">
                  <MessageSquare className="w-4 h-4 text-[#F47B20]" />
                  <span>Still need help deciding?</span>
                  <a
                    href={whatsappHelpUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-[#F47B20] underline hover:text-[#0A2240]"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="shrink-0 border-t border-[#E2E8F0] bg-white px-5 py-4 grid grid-cols-2 gap-3.5">
              <button
                type="button"
                onClick={onClose}
                className="py-3.5 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#0A2240] font-bold text-sm transition-colors cursor-pointer"
              >
                Exit
              </button>
              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  setShowExitConfirm(false);
                }}
                className="py-3.5 rounded-xl bg-[#0A2240] hover:bg-[#F47B20] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
              >
                Continue
                <ArrowRight className="w-4 h-4 text-[#FFE8D6]" />
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* SCROLLABLE BODY */}
            <div className="flex-1 overflow-y-auto bg-[#F8FAFC]">
              {quoteView === 'health' && (
                <HealthQuoteForm
                  advisorName={config.advisorName}
                  language="English"
                  onBack={() => {
                    playNavigateSound();
                    setQuoteView('none');
                  }}
                  onPartialUpdate={(partial) => {
                    if (!onSavePartialLead) return;
                    const savedId = onSavePartialLead({
                      draftId: draftIdRef.current,
                      category: 'Health',
                      preferredLanguages: selectedLanguages.length > 0 ? selectedLanguages : ['English'],
                      fullName: partial.fullName,
                      countryCode: '+91',
                      mobile: partial.mobile,
                      email: partial.email,
                      city: partial.city,
                      notes: partial.notes || 'Partial Lead (Health Quote In Progress)',
                    });
                    if (savedId) draftIdRef.current = savedId;
                  }}
                  onSubmitQuote={handleHealthQuoteSubmit}
                  onDone={onClose}
                />
              )}

              {quoteView === 'term' && (
                <TermQuoteForm
                  advisorName={config.advisorName}
                  language="English"
                  onBack={() => {
                    playNavigateSound();
                    setQuoteView('none');
                  }}
                  onPartialUpdate={(partial) => {
                    if (!onSavePartialLead) return;
                    const savedId = onSavePartialLead({
                      draftId: draftIdRef.current,
                      category: 'Term',
                      preferredLanguages: selectedLanguages.length > 0 ? selectedLanguages : ['English'],
                      fullName: partial.fullName,
                      countryCode: '+91',
                      mobile: partial.mobile,
                      email: partial.email,
                      city: partial.city,
                      notes: partial.notes || 'Partial Lead (Term Quote In Progress)',
                    });
                    if (savedId) draftIdRef.current = savedId;
                  }}
                  onSubmitQuote={handleTermQuoteSubmit}
                  onDone={onClose}
                />
              )}

              {/* STEP 1: PREFERENCES (INITIAL SCREEN) */}
              {quoteView === 'none' && step === 1 && (
                <div>
                  <div className="bg-gradient-to-br from-[#FFE8D6] via-[#FFF6EE] to-[#F8FAFC] px-5 sm:px-8 pt-6 pb-16 text-center">
                    <h2
                      id="beshak-booking-modal-title"
                      className="font-heading text-xl sm:text-2xl font-extrabold text-[#0A2240]"
                    >
                      {config.consultation.isPaid
                        ? `Book a 1:1 consultation with an Insurance Expert (${config.consultation.currencySymbol}${config.consultation.feeInr})`
                        : 'Book a free 1:1 consultation with an Insurance Expert'}
                    </h2>

                    <div className="mt-4 inline-flex flex-col items-start gap-2 text-xs sm:text-sm text-[#0A2240] font-medium mx-auto">
                      <div className="flex items-center gap-2.5">
                        <MessageSquare className="w-4 h-4 text-[#F47B20] shrink-0" />
                        <span>
                          {config.consultation.isPaid
                            ? `${config.consultation.durationMinutes}-min professional consultation (${config.consultation.currencySymbol}${config.consultation.feeInr})`
                            : `Free ${config.consultation.durationMinutes}-min professional consultation`}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F47B20] shrink-0" />
                        <span>Shortlist plans using unbiased evaluation</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <ShieldCheck className="w-4 h-4 text-[#F47B20] shrink-0" />
                        <span>1:1 lifetime support from purchase to claims</span>
                      </div>
                    </div>
                  </div>

                  {/* Overlapping White Card */}
                  <div className="px-4 sm:px-8 -mt-10 pb-8 space-y-6">
                    <div className="bg-white rounded-2xl border border-[#FCD9BD] shadow-lg p-5 sm:p-7 space-y-6">
                      {/* Question 1: Insurance Type */}
                      <div className="space-y-3">
                        <p className="font-heading text-sm sm:text-base font-bold text-[#0A2240]">
                          Choose the Insurance you want to discuss
                        </p>
                        <div className="grid grid-cols-3 gap-2 sm:gap-3">
                          {[
                            {
                              id: 'Health' as ConsultationCategory,
                              label: 'Health',
                              icon: HeartPulse,
                            },
                            {
                              id: 'Term' as ConsultationCategory,
                              label: 'Term',
                              icon: Umbrella,
                            },
                            {
                              id: 'SIP' as ConsultationCategory,
                              label: 'Investment / SIP',
                              icon: PiggyBank,
                            },
                          ].map((opt) => {
                            const IconComp = opt.icon;
                            const isSelected = category === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => handleSelectCategory(opt.id)}
                                className={`min-w-0 rounded-xl py-3.5 sm:py-4 px-1.5 sm:px-4 border-2 transition-all flex flex-col items-center justify-center gap-2 cursor-pointer ${
                                  isSelected
                                    ? 'border-[#F47B20] bg-[#FFE8D6]/35 shadow-2xs'
                                    : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#F47B20]/50'
                                }`}
                              >
                                <div
                                  className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                                    isSelected
                                      ? 'bg-[#0A2240] text-white'
                                      : 'bg-white text-[#F47B20] border border-[#E2E8F0]'
                                  }`}
                                >
                                  <IconComp className="w-5 h-5" />
                                </div>
                                <span
                                  className={`text-[11px] sm:text-sm font-bold text-center leading-tight break-words w-full ${
                                    isSelected ? 'text-[#F47B20]' : 'text-[#0A2240]'
                                  }`}
                                >
                                  {opt.label}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Question 2: Preferred Language (Single Select) */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <p className="font-heading text-sm sm:text-base font-bold text-[#0A2240]">
                            Select your preferred language
                          </p>
                        </div>

                        <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                          {availableLanguages.map((lang) => {
                            const active = selectedLanguages.includes(lang);
                            return (
                              <button
                                key={lang}
                                type="button"
                                onClick={() => toggleLanguage(lang)}
                                className={`min-w-0 py-2.5 px-2 sm:px-4 rounded-full border text-xs sm:text-sm font-semibold text-center transition-all cursor-pointer ${
                                  active
                                    ? 'border-[#F47B20] bg-[#FFE8D6]/50 text-[#0A2240] shadow-2xs'
                                    : 'border-[#E2E8F0] bg-white text-[#0A2240] hover:border-[#F47B20]/50'
                                }`}
                              >
                                {lang}
                              </button>
                            );
                          })}
                        </div>

                        {step1Error && (
                          <p className="text-xs font-semibold text-rose-600">{step1Error}</p>
                        )}
                      </div>
                    </div>

                    {/* Trust Strip & Testimonial Carousel */}
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 py-1">
                        <div className="flex items-center gap-2.5">
                          <span className="w-7 h-7 rounded-full bg-white border border-[#E2E8F0] flex items-center justify-center font-heading font-extrabold text-sm text-[#F47B20] shadow-2xs">
                            G
                          </span>
                          <div>
                            <div className="flex items-center gap-1">
                              <span className="font-heading font-bold text-sm text-[#0A2240]">
                                {config.stats.googleRating}
                              </span>
                              <div className="flex items-center">
                                {[...Array(5)].map((_, idx) => (
                                  <Star
                                    key={idx}
                                    className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                                  />
                                ))}
                              </div>
                            </div>
                            <p className="text-[11px] text-[#475569]">Rating on Google</p>
                          </div>
                        </div>

                        <div className="h-8 w-[1px] bg-[#E2E8F0] hidden sm:block" />

                        <div className="flex items-center gap-2.5">
                          <div className="flex -space-x-2">
                            {[
                              { id: 't1', name: 'Rahul Sharma', ini: 'RS' },
                              { id: 't2', name: 'Pooja Verma', ini: 'PV' },
                              { id: 't3', name: 'Akash Mishra', ini: 'AM' },
                            ].map((u) => (
                              <UserAvatar
                                key={u.id}
                                id={u.id}
                                name={u.name}
                                initials={u.ini}
                                sizeClass="w-7 h-7"
                                className="border-2 border-white"
                              />
                            ))}
                          </div>
                          <div>
                            <p className="font-heading font-bold text-sm text-[#0A2240]">
                              {config.stats.familiesHelped}
                            </p>
                            <p className="text-[11px] text-[#475569]">Happy Families</p>
                          </div>
                        </div>
                      </div>

                      {activeTestimonial && (
                        <div className="rounded-2xl bg-white border border-[#FCD9BD] p-5 sm:p-6 space-y-3 shadow-2xs">
                          <Quote className="w-6 h-6 text-[#F47B20] fill-[#FFE8D6]" />
                          <p className="text-xs sm:text-sm text-[#0A2240]/90 leading-relaxed">
                            “{activeTestimonial.feedback}”
                          </p>
                          <div className="flex items-center justify-between pt-1">
                            <div>
                              <p className="text-xs sm:text-sm font-bold text-[#0A2240]">
                                {activeTestimonial.name}
                              </p>
                              <p className="text-[11px] text-[#475569]">
                                {activeTestimonial.profession} • {activeTestimonial.policyType}
                              </p>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              {modalTestimonials.map((t, idx) => (
                                <button
                                  key={t.id}
                                  type="button"
                                  aria-label={`View testimonial ${idx + 1}`}
                                  onClick={() => {
                                    playClickSound();
                                    setTestimonialIdx(idx);
                                  }}
                                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                                    testimonialIdx % modalTestimonials.length === idx
                                      ? 'w-5 bg-[#F47B20]'
                                      : 'w-2 bg-[#FFE8D6]'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* ASSESSMENT STEP 1 OF 6 (step=2): BASIC DETAILS */}
              {step === 2 && (
                <div className="p-5 sm:p-8 max-w-2xl mx-auto space-y-5">
                  <div className="rounded-2xl bg-gradient-to-r from-[#0A2240] to-[#14365D] p-4 sm:p-5 text-white flex items-center justify-between gap-4 shadow-sm">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#FDBA74] font-semibold">
                        {tr('Basic Details', 'बुनियादी विवरण', 'मूलभूत तपशील')}
                      </p>
                      <h2 id="beshak-booking-modal-title" className="font-heading text-lg sm:text-xl font-bold mt-0.5">
                        {tr(
                          currentBanner.headline,
                          'हम CRM आधारित सक्रिय ग्राहक सहायता प्रदान करते हैं',
                          'आम्ही CRM आधारित सक्रिय ग्राहक सेवा देतो'
                        )}
                      </h2>
                    </div>
                    <ShieldCheck className="w-9 h-9 text-[#F47B20] shrink-0" />
                  </div>

                  <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 space-y-4 shadow-2xs">
                    <div>
                      <label className="block text-xs font-bold text-[#0A2240] mb-1.5">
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
                          if (basicErrors.fullName) setBasicErrors((p) => ({ ...p, fullName: undefined }));
                        }}
                        placeholder={tr('Enter your full name', 'अपना पूरा नाम दर्ज करें', 'तुमचे पूर्ण नाव टाका')}
                        className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0A2240] bg-white focus:outline-none ${
                          basicErrors.fullName ? 'border-rose-500' : 'border-[#E2E8F0] focus:border-[#F47B20]'
                        }`}
                      />
                      {basicErrors.fullName && (
                        <p className="text-xs font-medium text-rose-600 mt-1">{basicErrors.fullName}</p>
                      )}
                    </div>

                    <div className="grid sm:grid-cols-12 gap-4">
                      <div className="sm:col-span-8 relative">
                        <label className="block text-xs font-bold text-[#0A2240] mb-1.5">
                          {tr('Contact Number', 'संपर्क नंबर', 'संपर्क क्रमांक')} <span className="text-[#F47B20]">*</span>
                        </label>
                        <div
                          className={`flex items-center rounded-xl border bg-white ${
                            basicErrors.mobile ? 'border-rose-500' : 'border-[#E2E8F0] focus-within:border-[#F47B20]'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              playClickSound();
                              setCountryDropdownOpen((prev) => !prev);
                            }}
                            className="flex items-center gap-1.5 px-3 py-3 border-r border-[#E2E8F0] text-sm font-semibold text-[#0A2240] hover:bg-[#F8FAFC] rounded-l-xl cursor-pointer shrink-0"
                          >
                            <span>{selectedCountry.flag}</span>
                            <span>{selectedCountry.code}</span>
                            <ChevronDown className="w-3.5 h-3.5 text-[#475569]" />
                          </button>

                          <input
                            type="tel"
                            name="tel"
                            autoComplete="tel"
                            maxLength={countryCode === '+91' ? 10 : 15}
                            value={mobile}
                            onFocus={() => playFocusSound()}
                            onChange={(e) => {
                              setMobile(e.target.value.replace(/\D/g, ''));
                              if (basicErrors.mobile) setBasicErrors((p) => ({ ...p, mobile: undefined }));
                            }}
                            placeholder="10-digit mobile number"
                            className="w-full px-3.5 py-3 rounded-r-xl text-sm text-[#0A2240] focus:outline-none"
                          />
                        </div>

                        {countryDropdownOpen && (
                          <div className="absolute left-0 top-full mt-1.5 w-72 bg-white rounded-xl border border-[#E2E8F0] shadow-xl z-30 p-2">
                            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] mb-1.5">
                              <Search className="w-3.5 h-3.5 text-[#F47B20]" />
                              <input
                                type="text"
                                value={countrySearch}
                                onChange={(e) => setCountrySearch(e.target.value)}
                                placeholder="Filter country or code"
                                className="w-full text-xs bg-transparent text-[#0A2240] focus:outline-none"
                              />
                            </div>
                            <ul className="max-h-44 overflow-y-auto divide-y divide-[#E2E8F0]/60">
                              {filteredCountries.map((c) => (
                                <li key={c.code}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      playClickSound();
                                      setCountryCode(c.code);
                                      setCountryDropdownOpen(false);
                                      setCountrySearch('');
                                    }}
                                    className="w-full text-left px-2.5 py-2 text-xs hover:bg-[#FFE8D6]/40 rounded-lg flex items-center justify-between cursor-pointer"
                                  >
                                    <span className="flex items-center gap-2 text-[#0A2240]">
                                      <span>{c.flag}</span>
                                      <span>{c.name}</span>
                                    </span>
                                    <span className="font-semibold text-[#475569]">{c.code}</span>
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {basicErrors.mobile && (
                          <p className="text-xs font-medium text-rose-600 mt-1">{basicErrors.mobile}</p>
                        )}
                      </div>

                      <div className="sm:col-span-4">
                        <label className="block text-xs font-bold text-[#0A2240] mb-1.5">
                          {tr('Age', 'उम्र', 'वय')} <span className="text-[#F47B20]">*</span>
                        </label>
                        <input
                          type="number"
                          min={5}
                          max={99}
                          value={age}
                          onFocus={() => playFocusSound()}
                          onChange={(e) => {
                            setAge(e.target.value);
                            if (basicErrors.age) setBasicErrors((p) => ({ ...p, age: undefined }));
                          }}
                          placeholder={tr('e.g. 32', 'जैसे 32', 'उदा. 32')}
                          className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0A2240] bg-white focus:outline-none ${
                            basicErrors.age ? 'border-rose-500' : 'border-[#E2E8F0] focus:border-[#F47B20]'
                          }`}
                        />
                        {basicErrors.age && (
                          <p className="text-xs font-medium text-rose-600 mt-1">{basicErrors.age}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0A2240] mb-1.5">
                        {tr('Email Address', 'ईमेल पता', 'ईमेल पत्ता')} <span className="text-[#F47B20]">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        autoComplete="email"
                        value={email}
                        onFocus={() => playFocusSound()}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (basicErrors.email) setBasicErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0A2240] bg-white focus:outline-none ${
                          basicErrors.email ? 'border-rose-500' : 'border-[#E2E8F0] focus:border-[#F47B20]'
                        }`}
                      />
                      {basicErrors.email && (
                        <p className="text-xs font-medium text-rose-600 mt-1">{basicErrors.email}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* ASSESSMENT STEP 2 OF 6 (step=3): PROFESSION */}
              {step === 3 && (
                <div className="p-5 sm:p-8 max-w-2xl mx-auto space-y-5">
                  <div className="rounded-2xl bg-gradient-to-r from-[#0A2240] to-[#14365D] p-4 sm:p-5 text-white flex items-center justify-between gap-4 shadow-sm">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#FDBA74] font-semibold">
                        {tr('Profession & Income', 'व्यवसाय और आय', 'व्यवसाय आणि उत्पन्न')}
                      </p>
                      <h2 id="beshak-booking-modal-title" className="font-heading text-lg sm:text-xl font-bold mt-0.5">
                        {tr(currentBanner.headline, '15+ वर्षों की पारिवारिक विरासत • विश्वसनीय सलाह', '15+ वर्षांचा कौटुंबिक वारसा • विश्वासार्ह सल्ला')}
                      </h2>
                    </div>
                    <Briefcase className="w-9 h-9 text-[#F47B20] shrink-0" />
                  </div>

                  <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 space-y-5 shadow-2xs">
                    <div className="space-y-2.5">
                      <label className="block text-sm font-bold text-[#0A2240]">
                        {tr('Employment Status', 'रोजगार स्थिति', 'रोजगार स्थिती')} <span className="text-[#F47B20]">*</span>
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { val: 'Salaried', hi: 'नौकरीपेशा (Salaried)', mr: 'नोकरीपेशा (Salaried)' },
                          { val: 'Businessman', hi: 'व्यवसाय (Businessman)', mr: 'व्यवसाय (Businessman)' },
                          { val: 'Govt Official', hi: 'सरकारी कर्मचारी', mr: 'सरकारी अधिकारी' },
                          { val: 'Retired', hi: 'सेवानिवृत्त (Retired)', mr: 'निवृत्त (Retired)' },
                        ].map((opt) => {
                          const active = employmentStatus === opt.val;
                          return (
                            <button
                              key={opt.val}
                              type="button"
                              onClick={() => {
                                playClickSound();
                                setEmploymentStatus(opt.val);
                                setProfErrors((p) => ({ ...p, employmentStatus: undefined }));
                              }}
                              className={`py-3.5 px-4 rounded-xl border-2 text-sm font-bold transition-all cursor-pointer ${
                                active
                                  ? 'border-[#F47B20] bg-[#FFE8D6]/40 text-[#0A2240]'
                                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#F47B20]/50'
                              }`}
                            >
                              {tr(opt.val, opt.hi, opt.mr)}
                            </button>
                          );
                        })}
                      </div>
                      {profErrors.employmentStatus && (
                        <p className="text-xs font-medium text-rose-600">{profErrors.employmentStatus}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-sm font-bold text-[#0A2240]">
                        {tr('Income Per Month', 'मासिक आय', 'मासिक उत्पन्न')} <span className="text-[#F47B20]">*</span>
                      </label>
                      <div className="relative">
                        <select
                          value={monthlyIncome}
                          onFocus={() => playFocusSound()}
                          onChange={(e) => {
                            playClickSound();
                            setMonthlyIncome(e.target.value);
                            setProfErrors((p) => ({ ...p, monthlyIncome: undefined }));
                          }}
                          className={`w-full appearance-none px-4 py-3.5 pr-10 rounded-xl border text-sm text-[#0A2240] bg-white focus:outline-none cursor-pointer ${
                            profErrors.monthlyIncome ? 'border-rose-500' : 'border-[#E2E8F0] focus:border-[#F47B20]'
                          }`}
                        >
                          <option value="">{tr('Select income range', 'आय सीमा चुनें', 'उत्पन्न मर्यादा निवडा')}</option>
                          {INCOME_RANGES.map((range) => (
                            <option key={range} value={range}>
                              {range}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-[#475569] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                      </div>
                      {profErrors.monthlyIncome && (
                        <p className="text-xs font-medium text-rose-600">{profErrors.monthlyIncome}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* ASSESSMENT STEP 3 OF 6 (step=4): INVESTMENT GOAL */}
              {step === 4 && (
                <div className="p-5 sm:p-8 max-w-2xl mx-auto space-y-5">
                  <div className="rounded-2xl bg-gradient-to-r from-[#0A2240] to-[#14365D] p-4 sm:p-5 text-white flex items-center justify-between gap-4 shadow-sm">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#FDBA74] font-semibold">
                        {tr('Protection & Investment Goal', 'सुरक्षा और निवेश लक्ष्य', 'संरक्षण आणि गुंतवणूक उद्दिष्ट')}
                      </p>
                      <h2 id="beshak-booking-modal-title" className="font-heading text-lg sm:text-xl font-bold mt-0.5">
                        {tr(currentBanner.headline, 'हम इक्विटी और सुरक्षा दोनों में सहायता करते हैं', 'आम्ही इक्विटी आणि संरक्षण दोन्हींसाठी मदत करतो')}
                      </h2>
                    </div>
                    <Target className="w-9 h-9 text-[#F47B20] shrink-0" />
                  </div>

                  <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 space-y-5 shadow-2xs">
                    <div className="space-y-2.5">
                      <label className="block text-sm font-bold text-[#0A2240]">
                        {tr('Select Primary Objective', 'मुख्य उद्देश्य चुनें', 'मुख्य उद्दिष्ट निवडा')} <span className="text-[#F47B20]">*</span>
                      </label>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {[
                          { val: 'Family Protection', hi: 'परिवार सुरक्षा', mr: 'कुटुंब संरक्षण' },
                          { val: 'Retirement Planning', hi: 'रिटायरमेंट प्लानिंग', mr: 'निवृत्ती नियोजन' },
                          { val: 'Child Education', hi: 'बच्चों की शिक्षा', mr: 'मुलांचे शिक्षण' },
                          { val: 'Marriage Planning', hi: 'विवाह योजना', mr: 'लग्न नियोजन' },
                          { val: 'All', hi: 'सभी', mr: 'सर्व' },
                        ].map((obj) => {
                            const active = primaryObjective === obj.val;
                            return (
                              <button
                                key={obj.val}
                                type="button"
                                onClick={() => {
                                  playClickSound();
                                  setPrimaryObjective(obj.val);
                                  setGoalErrors((p) => ({ ...p, primaryObjective: undefined }));
                                }}
                                className={`py-3 px-4 rounded-xl border-2 text-sm font-bold transition-all cursor-pointer ${
                                  active
                                    ? 'border-[#F47B20] bg-[#FFE8D6]/40 text-[#0A2240]'
                                    : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#F47B20]/50'
                                }`}
                              >
                                {tr(obj.val, obj.hi, obj.mr)}
                              </button>
                            );
                          }
                        )}
                      </div>
                      {goalErrors.primaryObjective && (
                        <p className="text-xs font-medium text-rose-600">{goalErrors.primaryObjective}</p>
                      )}
                    </div>

                    <div className="space-y-2.5">
                      <label className="block text-sm font-bold text-[#0A2240]">
                        {tr('Investment Horizon', 'निवेश अवधि', 'गुंतवणूक कालावधी')} <span className="text-[#F47B20]">*</span>
                      </label>
                      <div className="grid sm:grid-cols-3 gap-2.5">
                        {[
                          { val: 'Short Term (< 5 Years)', hi: 'कम अवधि (< 5 वर्ष)', mr: 'अल्प मुदत (< 5 वर्षे)' },
                          { val: 'Medium Term (5 - 10 Years)', hi: 'मध्यम अवधि (5 - 10 वर्ष)', mr: 'मध्यम मुदत (5 - 10 वर्षे)' },
                          { val: 'Long Term (10+ Years)', hi: 'लंबी अवधि (10+ वर्ष)', mr: 'दीर्घ मुदत (10+ वर्षे)' },
                        ].map((hor) => {
                          const active = investmentHorizon === hor.val;
                          return (
                            <button
                              key={hor.val}
                              type="button"
                              onClick={() => {
                                playClickSound();
                                setInvestmentHorizon(hor.val);
                                setGoalErrors((p) => ({ ...p, investmentHorizon: undefined }));
                              }}
                              className={`py-3 px-3 rounded-xl border-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                                active
                                  ? 'border-[#F47B20] bg-[#FFE8D6]/40 text-[#0A2240]'
                                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#F47B20]/50'
                              }`}
                            >
                              {tr(hor.val, hor.hi, hor.mr)}
                            </button>
                          );
                        })}
                      </div>
                      {goalErrors.investmentHorizon && (
                        <p className="text-xs font-medium text-rose-600">{goalErrors.investmentHorizon}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* ASSESSMENT STEP 4 OF 6 (step=5): INTERESTED ASSET CLASSES */}
              {step === 5 && (
                <div className="p-5 sm:p-8 max-w-2xl mx-auto space-y-5">
                  <div className="rounded-2xl bg-gradient-to-r from-[#0A2240] to-[#14365D] p-4 sm:p-5 text-white flex items-center justify-between gap-4 shadow-sm">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#FDBA74] font-semibold">
                        {tr('Interested Asset Classes', 'रुचि वाले निवेश विकल्प', 'गुंतवणूक पर्याय')}
                      </p>
                      <h2 id="beshak-booking-modal-title" className="font-heading text-lg sm:text-xl font-bold mt-0.5">
                        {tr(currentBanner.headline, 'बिना किसी दबाव के व्यवस्थित योजना', 'कोणत्याही दबावाशिवाय योग्य नियोजन')}
                      </h2>
                    </div>
                    <Award className="w-9 h-9 text-[#F47B20] shrink-0" />
                  </div>

                  <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 space-y-5 shadow-2xs">
                    <div className="space-y-2.5">
                      <label className="block text-sm font-bold text-[#0A2240]">
                        {tr('Have you invested in Mutual Funds before?', 'क्या आपने पहले म्यूचुअल फंड में निवेश किया है?', 'तुम्ही यापूर्वी म्युच्युअल फंडमध्ये गुंतवणूक केली आहे का?')} <span className="text-[#F47B20]">*</span>
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {(['Yes', 'No'] as const).map((ans) => {
                          const active = investedInMfBefore === ans;
                          return (
                            <button
                              key={ans}
                              type="button"
                              onClick={() => {
                                playClickSound();
                                setInvestedInMfBefore(ans);
                                setAssetErrors((p) => ({ ...p, investedInMfBefore: undefined }));
                              }}
                              className={`py-3 px-4 rounded-xl border-2 text-sm font-bold transition-all cursor-pointer ${
                                active
                                  ? 'border-[#F47B20] bg-[#FFE8D6]/40 text-[#0A2240]'
                                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#F47B20]/50'
                              }`}
                            >
                              {ans === 'Yes' ? tr('Yes', 'हाँ', 'होय') : tr('No', 'नहीं', 'नाही')}
                            </button>
                          );
                        })}
                      </div>
                      {assetErrors.investedInMfBefore && (
                        <p className="text-xs font-medium text-rose-600">{assetErrors.investedInMfBefore}</p>
                      )}
                    </div>

                    <div className="space-y-2.5">
                      <label className="block text-sm font-bold text-[#0A2240]">
                        {tr('How would you like to invest?', 'आप किस प्रकार निवेश करना चाहेंगे?', 'तुम्हाला कशी गुंतवणूक करायला आवडेल?')} <span className="text-[#F47B20]">*</span>
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {(['SIP', 'Lumpsum', 'Both'] as const).map((style) => {
                          const active = investStyle === style;
                          return (
                            <button
                              key={style}
                              type="button"
                              onClick={() => {
                                playClickSound();
                                setInvestStyle(style);
                                setAssetErrors((p) => ({ ...p, investStyle: undefined }));
                              }}
                              className={`py-3 px-3 rounded-xl border-2 text-sm font-bold transition-all cursor-pointer ${
                                active
                                  ? 'border-[#F47B20] bg-[#FFE8D6]/40 text-[#0A2240]'
                                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#F47B20]/50'
                              }`}
                            >
                              {style === 'Both' ? tr('Both', 'दोनों', 'दोन्ही') : style === 'Lumpsum' ? tr('Lumpsum', 'एकमुश्त (Lumpsum)', 'एकदम (Lumpsum)') : 'SIP'}
                            </button>
                          );
                        })}
                      </div>
                      {assetErrors.investStyle && (
                        <p className="text-xs font-medium text-rose-600">{assetErrors.investStyle}</p>
                      )}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 pt-1">
                      <div>
                        <label className="block text-xs font-bold text-[#0A2240] mb-1.5">
                          {tr('Current SIP Amount (₹)', 'वर्तमान SIP राशि (₹)', 'सध्याची SIP रक्कम (₹)')}{' '}
                          <span className="text-[#64748B] font-normal">({tr('Optional', 'वैकल्पिक', 'ऐच्छिक')})</span>
                        </label>
                        <input
                          type="number"
                          value={currentSipAmount}
                          onFocus={() => playFocusSound()}
                          onChange={(e) => setCurrentSipAmount(e.target.value)}
                          placeholder={tr('Enter monthly SIP amount', 'मासिक SIP राशि दर्ज करें', 'मासिक SIP रक्कम टाका')}
                          className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-[#0A2240] focus:outline-none focus:border-[#F47B20]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0A2240] mb-1.5">
                          {tr('Current Total Investment in MF (₹)', 'म्यूचुअल फंड में कुल निवेश (₹)', 'म्युच्युअल फंडमधील एकूण गुंतवणूक (₹)')}{' '}
                          <span className="text-[#64748B] font-normal">({tr('Optional', 'वैकल्पिक', 'ऐच्छिक')})</span>
                        </label>
                        <input
                          type="number"
                          value={currentTotalMf}
                          onFocus={() => playFocusSound()}
                          onChange={(e) => setCurrentTotalMf(e.target.value)}
                          placeholder={tr('Enter total MF investment', 'कुल MF निवेश दर्ज करें', 'एकूण MF गुंतवणूक टाका')}
                          className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-[#0A2240] focus:outline-none focus:border-[#F47B20]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ASSESSMENT STEP 5 OF 6 (step=6): STOCK PREFERENCE & SCHEDULE */}
              {step === 6 && (
                <div className="p-5 sm:p-8 max-w-2xl mx-auto space-y-5">
                  <div className="rounded-2xl bg-gradient-to-r from-[#0A2240] to-[#14365D] p-4 sm:p-5 text-white flex items-center justify-between gap-4 shadow-sm">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#FDBA74] font-semibold">
                        {tr('Market Profile & Call Slot', 'मार्केट प्रोफ़ाइल और कॉल स्लॉट', 'मार्केट प्रोफाइल आणि कॉल वेळ')}
                      </p>
                      <h2 id="beshak-booking-modal-title" className="font-heading text-lg sm:text-xl font-bold mt-0.5">
                        {tr(currentBanner.headline, 'विशेषज्ञ रणनीति के साथ निवेश बढ़ाएं', 'तज्ज्ञ धोरणासह गुंतवणूक वाढवा')}
                      </h2>
                    </div>
                    <TrendingUp className="w-9 h-9 text-[#F47B20] shrink-0" />
                  </div>

                  <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 space-y-5 shadow-2xs">
                    <div className="space-y-2.5">
                      <label className="block text-sm font-bold text-[#0A2240]">
                        {tr('Who you are?', 'आप क्या हैं?', 'तुम्ही कोण आहात?')} <span className="text-[#F47B20]">*</span>
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {(['Investor', 'Trader', 'Both'] as const).map((role) => {
                          const active = marketRole === role;
                          return (
                            <button
                              key={role}
                              type="button"
                              onClick={() => {
                                playClickSound();
                                setMarketRole(role);
                                setStockErrors((p) => ({ ...p, marketRole: undefined }));
                              }}
                              className={`py-3 px-3 rounded-xl border-2 text-sm font-bold transition-all cursor-pointer ${
                                active
                                  ? 'border-[#F47B20] bg-[#FFE8D6]/40 text-[#0A2240]'
                                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#F47B20]/50'
                              }`}
                            >
                              {role === 'Investor'
                                ? tr('Investor', 'निवेशक', 'गुंतवणूकदार')
                                : role === 'Trader'
                                ? tr('Trader', 'ट्रेडर', 'ट्रेडर')
                                : tr('Both', 'दोनों', 'दोन्ही')}
                            </button>
                          );
                        })}
                      </div>
                      {stockErrors.marketRole && (
                        <p className="text-xs font-medium text-rose-600">{stockErrors.marketRole}</p>
                      )}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-[#0A2240] mb-1.5">
                          {tr('Existing Broker', 'मौजूदा ब्रोकर', 'सध्याचा ब्रोकर')} <span className="text-[#F47B20]">*</span>
                        </label>
                        <div className="relative">
                          <select
                            value={existingBroker}
                            onFocus={() => playFocusSound()}
                            onChange={(e) => {
                              playClickSound();
                              setExistingBroker(e.target.value);
                              setStockErrors((p) => ({ ...p, existingBroker: undefined }));
                            }}
                            className={`w-full appearance-none px-4 py-3 pr-10 rounded-xl border text-sm text-[#0A2240] bg-white focus:outline-none cursor-pointer ${
                              stockErrors.existingBroker ? 'border-rose-500' : 'border-[#E2E8F0] focus:border-[#F47B20]'
                            }`}
                          >
                            <option value="">{tr('Select broker', 'ब्रोकर चुनें', 'ब्रोकर निवडा')}</option>
                            {BROKER_OPTIONS.map((b) => (
                              <option key={b} value={b}>
                                {b}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="w-4 h-4 text-[#475569] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                        </div>
                        {stockErrors.existingBroker && (
                          <p className="text-xs font-medium text-rose-600 mt-1">{stockErrors.existingBroker}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-[#0A2240] mb-1.5">
                          City <span className="text-[#64748B] font-normal">(Optional)</span>
                        </label>
                        <input
                          type="text"
                          name="city"
                          autoComplete="address-level2"
                          value={city}
                          onFocus={() => playFocusSound()}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="e.g. Mumbai, Pune"
                          className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-[#0A2240] focus:outline-none focus:border-[#F47B20]"
                        />
                      </div>
                    </div>

                    {/* Preferred Date & Time Slot */}
                    <div className="space-y-2.5 pt-1 border-t border-[#E2E8F0]">
                      <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#0A2240]">
                        <Calendar className="w-3.5 h-3.5 text-[#F47B20]" />
                        Preferred Callback Date &amp; Time
                      </label>
                      <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                        {dateOptions.map((d) => {
                          const active = preferredDate === d.iso;
                          return (
                            <button
                              key={d.iso}
                              type="button"
                              onClick={() => {
                                playClickSound();
                                setPreferredDate(d.iso);
                                setStockErrors((p) => ({ ...p, preferredDate: undefined }));
                              }}
                              className={`py-2 px-1 rounded-xl border text-center transition-all cursor-pointer ${
                                active
                                  ? 'border-[#F47B20] bg-[#0A2240] text-white'
                                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0A2240] hover:border-[#F47B20]/50'
                              }`}
                            >
                              <span className="block text-[10px] opacity-80">{d.day}</span>
                              <span className="block font-heading font-bold text-sm">{d.dateNum}</span>
                            </button>
                          );
                        })}
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                        {TIME_SLOTS.map((slot) => {
                          const active = preferredTimeSlot === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => {
                                playClickSound();
                                setPreferredTimeSlot(slot);
                              }}
                              className={`py-2 px-2.5 rounded-xl border text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                                active
                                  ? 'border-[#F47B20] bg-[#FFE8D6]/50 text-[#0A2240]'
                                  : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#F47B20]/50'
                              }`}
                            >
                              <Clock className="w-3 h-3 text-[#F47B20] shrink-0" />
                              <span>{slot}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ASSESSMENT STEP 6 OF 6 (step=7): RISK PROFILE & STRATEGY */}
              {step === 7 && (
                <div className="p-5 sm:p-8 max-w-2xl mx-auto space-y-5">
                  <div className="rounded-2xl bg-gradient-to-r from-[#0A2240] to-[#14365D] p-4 sm:p-5 text-white flex items-center justify-between gap-4 shadow-sm">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#FDBA74] font-semibold">
                        {tr('Risk Profile & Strategy', 'जोखिम प्रोफ़ाइल और रणनीति', 'जोखीम प्रोफाइल आणि धोरण')}
                      </p>
                      <h2 id="beshak-booking-modal-title" className="font-heading text-lg sm:text-xl font-bold mt-0.5">
                        {tr(currentBanner.headline, 'हमारे सलाहकार के साथ अपना जोखिम प्रबंधित करें', 'आमच्या सल्लागारासह तुमची जोखीम व्यवस्थापित करा')}
                      </h2>
                    </div>
                    <ShieldCheck className="w-9 h-9 text-[#F47B20] shrink-0" />
                  </div>

                  <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 space-y-5 shadow-2xs">
                    <div className="space-y-2.5">
                      <label className="block text-sm font-bold text-[#0A2240]">
                        {tr('Can you tolerate investment risk?', 'क्या आप निवेश जोखिम सहन कर सकते हैं?', 'तुम्ही गुंतवणूक जोखीम सहन करू शकता का?')} <span className="text-[#F47B20]">*</span>
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {(['Yes', 'No'] as const).map((ans) => {
                          const active = canTolerateRisk === ans;
                          return (
                            <button
                              key={ans}
                              type="button"
                              onClick={() => {
                                playClickSound();
                                setCanTolerateRisk(ans);
                                if (ans === 'No') setRiskCharacter('');
                                setRiskError('');
                              }}
                              className={`py-3.5 px-4 rounded-xl border-2 text-sm font-bold transition-all cursor-pointer ${
                                active
                                  ? 'border-[#F47B20] bg-[#FFE8D6]/40 text-[#0A2240]'
                                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#F47B20]/50'
                              }`}
                            >
                              {ans === 'Yes' ? tr('Yes', 'हाँ', 'होय') : tr('No', 'नहीं', 'नाही')}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {canTolerateRisk === 'Yes' && (
                      <div className="space-y-2.5 pt-2 border-t border-[#E2E8F0]">
                        <label className="block text-sm font-bold text-[#0A2240]">
                          {tr('Select Your Risk Character', 'अपना जोखिम स्तर चुनें', 'तुमचा जोखीम स्तर निवडा')} <span className="text-[#F47B20]">*</span>
                        </label>
                        <div className="space-y-2.5">
                          {[
                            { val: 'Low Risk Tolerance', hi: 'कम जोखिम सहनशीलता (Low)', mr: 'कमी जोखीम सहनशीलता (Low)' },
                            { val: 'Balanced / Moderate Risk Tolerance', hi: 'संतुलित / मध्यम जोखिम (Moderate)', mr: 'संतुलित / मध्यम जोखीम (Moderate)' },
                            { val: 'High Risk Tolerance', hi: 'उच्च जोखिम सहनशीलता (High)', mr: 'उच्च जोखीम सहनशीलता (High)' },
                          ].map((char) => {
                            const active = riskCharacter === char.val;
                            return (
                              <button
                                key={char.val}
                                type="button"
                                onClick={() => {
                                  playClickSound();
                                  setRiskCharacter(char.val);
                                  setRiskError('');
                                }}
                                className={`w-full text-left py-3.5 px-4 rounded-xl border-2 text-sm font-bold flex items-center justify-between transition-all cursor-pointer ${
                                  active
                                    ? 'border-[#F47B20] bg-[#FFE8D6]/40 text-[#0A2240]'
                                    : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#F47B20]/50'
                                }`}
                              >
                                <span>{tr(char.val, char.hi, char.mr)}</span>
                                {active && <CheckCircle2 className="w-4 h-4 text-[#F47B20]" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {riskError && (
                      <p className="text-xs font-medium text-rose-600">{riskError}</p>
                    )}
                  </div>
                </div>
              )}

              {/* STEP 8: CONFIRMED */}
              {step === 8 && (
                <BookingThankYouCard
                  advisorName={config.advisorName}
                  fullName={fullName}
                  referenceId={bookingRef}
                  language="English"
                  badgeLabel={tr('Consultation Confirmed', 'परामर्श बुकिंग कन्फर्म', 'सल्लामसलत निश्चित')}
                  subtitle={tr(
                    `Our ${config.advisorName} executive will call you soon on ${preferredDate} (${preferredTimeSlot}).`,
                    `हमारे ${config.advisorName} सलाहकार जल्द ही ${preferredDate} (${preferredTimeSlot}) को आपसे संपर्क करेंगे।`,
                    `आमचे ${config.advisorName} सल्लागार लवकरच ${preferredDate} (${preferredTimeSlot}) रोजी तुमच्याशी संपर्क साधतील.`
                  )}
                  summaryItems={[
                    {
                      label: tr('Discussion Topic:', 'चर्चा का विषय:', 'चर्चेचा विषय:'),
                      value: category === 'SIP' ? 'Investment/SIP' : `${category} Insurance`,
                    },
                    {
                      label: tr('Languages:', 'भाषा:', 'भाषा:'),
                      value: selectedLanguages.join(', '),
                    },
                    {
                      label: tr('Primary Goal:', 'मुख्य लक्ष्य:', 'मुख्य उद्दिष्ट:'),
                      value: `${primaryObjective} (${investmentHorizon})`,
                    },
                    {
                      label: tr('Profile:', 'प्रोफ़ाइल:', 'प्रोफाइल:'),
                      value: `${employmentStatus} • ${monthlyIncome}`,
                    },
                    {
                      label: tr('Risk Tolerance:', 'जोखिम सहनशीलता:', 'जोखीम सहनशीलता:'),
                      value: canTolerateRisk === 'Yes' ? riskCharacter : 'Conservative (No Risk)',
                      accent: true,
                    },
                  ]}
                  onDone={onClose}
                />
              )}
            </div>

            {/* STICKY FOOTER BAR */}
            {quoteView === 'none' && step === 1 && (
              <div className="shrink-0 bg-white border-t border-[#E2E8F0] px-4 sm:px-7 py-3.5 flex items-center justify-between gap-3">
                <p className="text-xs sm:text-sm font-semibold text-[#F47B20] flex items-center gap-1.5">
                  <Zap className="w-4 h-4 fill-[#F47B20] text-[#F47B20] shrink-0" />
                  <span>Takes less than 30 secs to complete</span>
                </p>
                <button
                  type="button"
                  onClick={handleStep1Continue}
                  className="px-5 sm:px-7 py-3 rounded-xl bg-[#0A2240] hover:bg-[#F47B20] text-white font-bold text-sm flex items-center gap-2 shadow-sm transition-colors cursor-pointer shrink-0"
                >
                  <span>Find My Expert</span>
                  <ArrowRight className="w-4 h-4 text-[#FFE8D6]" />
                </button>
              </div>
            )}

            {quoteView === 'none' && step >= 2 && step <= 7 && (
              <div className="shrink-0 bg-white border-t border-[#E2E8F0] px-4 sm:px-7 py-3.5 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="px-5 py-3 rounded-xl border border-[#CBD5E1] hover:border-[#0A2240] text-[#0A2240] font-bold text-sm transition-colors cursor-pointer"
                >
                  {tr('Previous', 'पिछला', 'मागील')}
                </button>

                {step < 7 ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (step === 2) handleBasicNext();
                      else if (step === 3) handleProfessionNext();
                      else if (step === 4) handleGoalNext();
                      else if (step === 5) handleAssetNext();
                      else if (step === 6) handleStockNext();
                    }}
                    className="px-7 py-3 rounded-xl bg-[#0A2240] hover:bg-[#F47B20] text-white font-bold text-sm flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
                  >
                    <span>{tr('Next', 'आगे बढ़ें', 'पुढे जा')}</span>
                    <ArrowRight className="w-4 h-4 text-[#FFE8D6]" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleFinalSubmit}
                    disabled={!canTolerateRisk || (canTolerateRisk === 'Yes' && !riskCharacter)}
                    className="px-7 py-3 rounded-xl bg-[#F47B20] hover:bg-[#DC6812] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
                  >
                    <span>{tr('Submit', 'सबमिट करें', 'सबमिट करा')}</span>
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
