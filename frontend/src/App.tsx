import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useSpring, useScroll } from 'framer-motion';
import { CursorFollower } from './components/CursorFollower';
import { RevealSection } from './components/RevealSection';
import { UserAvatar } from './components/UserAvatar';
import {
  SPRING_NAV_PILL,
  SPRING_SMOOTH,
  SPRING_SNAPPY,
  SPRING_BOUNCY,
  SPRING_BUBBLE,
} from './motion/springs';
import {
  MEGA_MENUS,
  type MegaMenuKey,
  type MegaMenuLinkItem,
  type MegaMenuConfig,
} from './data/megaMenuData';
import {
  INITIAL_INSIGHTS,
  ADVISORY_SERVICES,
} from './data/insightsData';
import { AdminDashboard } from './components/AdminDashboard';
import type {
  EnquiryStatus,
  InsightArticle,
  LeadEnquiry,
  ServiceInterest,
} from './types/advisory';
import {
  ShieldCheck,
  HeartPulse,
  Umbrella,
  TrendingUp,
  CheckCircle2,
  XCircle,
  PhoneCall,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Search,
  Star,
  Award,
  Users,
  FileCheck2,
  AlertCircle,
  Hospital,
  Receipt,
  FileWarning,
  FolderCheck,
  Headphones,
  ArrowRight,
  Lock,
  Check,
  Settings,
  Mail,
  MapPin,
  SlidersHorizontal,
  MessageSquare,
  BookOpen,
  Phone,
  Building2,
  LayoutDashboard,
  Video,
  PlayCircle,
  Clock,
} from 'lucide-react';
import {
  INITIAL_ADVISOR_CONFIG,
  type AdvisorConfig,
  type AdvisorStats,
} from './config/advisorConfig';
import {
  BeshakBookingModal,
  type BeshakBookingPayload,
  type ConsultationCategory,
} from './components/BeshakBookingModal';
import { TopicDetailPage } from './components/TopicDetailPage';
import { BookACallPage } from './components/BookACallPage';
import { InsuranceGuidePage, type GuideType } from './components/InsuranceGuidePage';
import {
  TOPIC_PAGES,
  buildTopicPageFromMeta,
  type TopicPageContent,
} from './data/topicPagesData';
import {
  fetchConfigApi,
  saveConfigApi,
  fetchEnquiriesApi,
  savePartialLeadApi,
  createEnquiryApi,
  updateEnquiryApi,
  deleteEnquiryApi,
  fetchInsightsApi,
  createInsightApi,
  subscribeNewsletterApi,
} from './services/api';

interface ClaimFormData {
  fullName: string;
  mobile: string;
  email: string;
  insurer: string;
  claimType: string;
  description: string;
  consent: boolean;
}

interface Testimonial {
  id: string;
  name: string;
  profession: string;
  age?: number;
  feedback: string;
  initials: string;
  policyType: string;
}

const VERIFIED_TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Omkar Patil',
    profession: 'Software Engineer | Ghansoli',
    age: 31,
    feedback:
      'Vishwajeet Sir explained Health Insurance and Term Insurance in a very simple way. He understood my needs instead of just selling a policy. Great service by the MoneyPrabha team!',
    initials: 'OP',
    policyType: 'Health & Term Insurance',
  },
  {
    id: 't2',
    name: 'Priya Sharma',
    profession: 'HR Manager | Vashi',
    age: 33,
    feedback:
      'Very good experience with MoneyPrabha Insurance. Vishwajeet Sir explained everything clearly and helped me understand the right insurance options. Thank you for the support!',
    initials: 'PS',
    policyType: 'Insurance Advisory',
  },
  {
    id: 't3',
    name: 'Harsh Shah',
    profession: 'Business Owner | Koparkhairane',
    age: 36,
    feedback:
      'I had purchased health insurance online. Vishwajeet Sir reviewed my old policy and explained the coverage gaps. I decided to port my policy after understanding everything. Very helpful team!',
    initials: 'HS',
    policyType: 'Health Policy Porting',
  },
  {
    id: 't4',
    name: 'Sneha Kulkarni',
    profession: 'Doctor | Airoli',
    age: 34,
    feedback:
      'The MoneyPrabha team provided excellent support during my health insurance claim. Vishwajeet Sir guided me properly throughout the process. Really appreciate their help!',
    initials: 'SK',
    policyType: 'Claim Assistance',
  },
  {
    id: 't5',
    name: 'Dhruv Mehta',
    profession: 'Restaurant Owner | Sanpada',
    age: 35,
    feedback:
      'I started my SIP with Vishwajeet Sir. He understood my long-term financial goals and suggested suitable mutual fund options. Very happy with the guidance!',
    initials: 'DM',
    policyType: 'SIP & Mutual Funds',
  },
  {
    id: 't6',
    name: 'Rutuja Deshmukh',
    profession: 'IT Professional | Nerul',
    age: 30,
    feedback:
      'I liked their honest approach. They explained all the insurance details patiently and never forced me to purchase anything. Highly recommended!',
    initials: 'RD',
    policyType: 'Unbiased Advisory',
  },
  {
    id: 't7',
    name: 'Akash Gupta',
    profession: 'Government Employee | Ghansoli',
    age: 37,
    feedback:
      'Vishwajeet Sir explained Term Insurance and its importance for my family. The entire MoneyPrabha team was supportive and professional. Excellent experience!',
    initials: 'AG',
    policyType: 'Term Insurance',
  },
  {
    id: 't8',
    name: 'Mansi Joshi',
    profession: 'Business Consultant | Vashi',
    age: 34,
    feedback:
      'I received very good guidance about SIP and mutual fund investments. My long-term goals were understood properly. Thank you, Vishwajeet Sir and MoneyPrabha team!',
    initials: 'MJ',
    policyType: 'SIP & Mutual Funds',
  },
  {
    id: 't9',
    name: 'Meet Desai',
    profession: 'Entrepreneur | Koparkhairane',
    age: 35,
    feedback:
      'Unlike many online insurance agents, the MoneyPrabha team focuses on customer requirements first. Vishwajeet Sir explained everything in simple language. Great experience!',
    initials: 'MD',
    policyType: 'Personalised Advisory',
  },
  {
    id: 't10',
    name: 'Kavya Agarwal',
    profession: 'Marketing Manager | Airoli',
    age: 32,
    feedback:
      'Very smooth and helpful experience. From Health Insurance to financial planning, everything was explained clearly. Thank you, Vishwajeet Sir and the entire MoneyPrabha team!',
    initials: 'KA',
    policyType: 'Health & Financial Planning',
  },
];

const FAQ_ITEMS = [
  {
    question: 'Why should I consult an insurance advisor?',
    answer:
      'Insurance policies contain subtle clauses around waiting periods, room-rent limits, co-payments, and exclusions. An advisor evaluates your family structure, medical history, and financial responsibilities first, helping you shortlist suitable coverage rather than picking a generic plan.',
  },
  {
    question: 'What is the difference between health and term insurance?',
    answer:
      'Health insurance reimburses or pays directly for hospitalisation and medical treatment expenses, protecting your savings from sudden healthcare bills. Term insurance provides a lump-sum financial payout to your dependents if something happens to you during the policy term, replacing lost income.',
  },
  {
    question: 'Can I get advice if I already have an insurance policy?',
    answer:
      'Yes. Many families schedule a portfolio review to check whether their existing sum insured keeps pace with medical inflation, whether corporate cover alone is sufficient, or if hidden sub-limits exist in older policies.',
  },
  {
    question: "Can you help with parents' health insurance?",
    answer:
      'Yes. Senior citizen and parent policies require careful comparison of pre-existing disease waiting periods, co-payment percentages, daycare procedures, and network hospitals in your city.',
  },
  {
    question: 'Do you provide claim assistance?',
    answer:
      'Yes. Money Prabha guides policyholders and families through cashless pre-authorisation checklists, reimbursement paperwork, and insurer/TPA follow-ups. Please note that claim approval and settlement decisions rest solely with the insurance company under policy terms.',
  },
  {
    question: 'What happens if my insurance claim is rejected?',
    answer:
      'If a claim is queried or rejected, we help you review the insurer’s rejection letter, understand the exact policy clause cited, organise supporting medical records from your treating doctor, and follow the formal insurer grievance and escalation process.',
  },
  {
    question: 'How can I book a consultation?',
    answer:
      'Click any "Book a consultation. Free!" or "Book Call with Expert" button on this page to open the 3-step booking flow: (1) Preferences (choose Health, Term, or Investment/SIP and up to 2 preferred languages), (2) Register (enter your name, phone, and email), and (3) Date & Time (pick your convenient call slot).',
  },
  {
    question: 'Is the consultation free or paid?',
    answer:
      'Initial 1:1 discovery consultations are currently configured as complimentary (₹0) so you can discuss your requirements without obligation. If specialized paid advisory sessions are enabled in settings, the exact fee is transparently shown before confirmation.',
  },
  {
    question: 'What is SIP?',
    answer:
      'A Systematic Investment Plan (SIP) allows you to invest a fixed amount regularly (typically monthly) into mutual funds to build disciplined, long-term wealth alongside your core insurance protection.',
  },
  {
    question: 'How can I contact Money Prabha?',
    answer:
      'You can book a scheduled 1:1 call using the consultation modal on this website, submit a Claim Assistance request in the Claims section, or reach out via email at advisory@moneyprabha.in.',
  },
];

const INITIAL_CLAIM_FORM: ClaimFormData = {
  fullName: '',
  mobile: '',
  email: '',
  insurer: '',
  claimType: 'Cashless Hospitalisation',
  description: '',
  consent: false,
};

/**
 * NYVO-Inspired Rotating Scalloped Circular Seal Component
 * Positioned right at the top-right corner boundary of the card so half sits above the card
 * in the section background and half overlaps the card corner.
 */
function RotatingTrustSeal({
  ringText = '15+ years legacy • money prabha • claim guidance • ',
  size = 148,
  variant = 'blue',
}: {
  ringText?: string;
  size?: number;
  variant?: 'blue' | 'emerald';
}) {
  const uniqueId = React.useId().replace(/:/g, '');
  const points = 24;
  const cx = 60;
  const cy = 60;
  const outerR = 57.5;
  const innerR = 53;

  const scallopPath =
    Array.from({ length: points * 2 })
      .map((_, idx) => {
        const angle = (idx * Math.PI) / points;
        const r = idx % 2 === 0 ? outerR : innerR;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`;
      })
      .join(' ') + ' Z';

  const outerFill = variant === 'emerald' ? '#0A2240' : '#F47B20';
  const strokeAccent = variant === 'emerald' ? '#F47B20' : '#FFD4B0';

  return (
    <div
      style={{ width: size, height: size }}
      className="relative select-none drop-shadow-xl"
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="w-full h-full animate-spin-slow">
        <defs>
          <path
            id={`seal-text-path-${uniqueId}`}
            d="M 60, 60 m -40.5, 0 a 40.5,40.5 0 1,1 81,0 a 40.5,40.5 0 1,1 -81,0"
          />
        </defs>

        <path
          d={scallopPath}
          fill={outerFill}
          stroke={strokeAccent}
          strokeWidth="1.2"
        />

        <circle
          cx="60"
          cy="60"
          r="48"
          fill="none"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="0.9"
        />

        <text
          fill="#FFFFFF"
          fontSize="7.4"
          fontWeight="700"
          letterSpacing="1.35"
          className="lowercase"
        >
          <textPath href={`#seal-text-path-${uniqueId}`} startOffset="0%">
            {ringText}
          </textPath>
        </text>
      </svg>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[46%] h-[46%] rounded-full bg-white shadow-inner flex items-center justify-center border border-slate-100">
          <svg
            viewBox="0 0 24 24"
            className="w-[58%] h-[58%] text-[#0A2240]"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/**
 * Continuously Running Dual-Layer Wave Backdrop for Cards
 */
function AnimatedCardWaves({
  primaryFill = '#34D399',
  secondaryFill = '#FFFFFF',
  heightClass = 'h-24 sm:h-28',
  opacityClass = 'opacity-25',
}: {
  primaryFill?: string;
  secondaryFill?: string;
  heightClass?: string;
  opacityClass?: string;
}) {
  return (
    <div
      className={`absolute inset-x-0 bottom-0 ${heightClass} overflow-hidden pointer-events-none select-none ${opacityClass}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 w-[200%] h-full flex animate-wave-slow">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-1/2 h-full shrink-0">
          <path
            d="M0,55 C150,105 300,5 450,55 C600,105 750,5 900,55 C1050,105 1125,30 1200,55 L1200,120 L0,120 Z"
            fill={primaryFill}
          />
        </svg>
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-1/2 h-full shrink-0">
          <path
            d="M0,55 C150,105 300,5 450,55 C600,105 750,5 900,55 C1050,105 1125,30 1200,55 L1200,120 L0,120 Z"
            fill={primaryFill}
          />
        </svg>
      </div>

      <div className="absolute inset-0 w-[200%] h-full flex animate-wave-reverse">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-1/2 h-full shrink-0">
          <path
            d="M0,78 C150,28 300,115 450,78 C600,28 750,115 900,78 C1050,28 1125,95 1200,78 L1200,120 L0,120 Z"
            fill={secondaryFill}
          />
        </svg>
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-1/2 h-full shrink-0">
          <path
            d="M0,78 C150,28 300,115 450,78 C600,28 750,115 900,78 C1050,28 1125,95 1200,78 L1200,120 L0,120 Z"
            fill={secondaryFill}
          />
        </svg>
      </div>
    </div>
  );
}

export default function App() {
  const [config, setConfig] = useState<AdvisorConfig>(() => {
    try {
      const saved = localStorage.getItem('mp_advisor_config_v3');
      return saved ? { ...INITIAL_ADVISOR_CONFIG, ...JSON.parse(saved) } : INITIAL_ADVISOR_CONFIG;
    } catch {
      return INITIAL_ADVISOR_CONFIG;
    }
  });
  const [showConfigDrawer, setShowConfigDrawer] = useState(false);

  // Separate Admin Dashboard view state (accessible via /admin, #admin, or ?admin=1)
  const [isAdminView, setIsAdminView] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const path = window.location.pathname.replace(/\/+$/, '');
    return (
      path === '/admin' ||
      window.location.hash === '#admin' ||
      new URLSearchParams(window.location.search).get('admin') === '1'
    );
  });

  const [bookCallPageOpen, setBookCallPageOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.location.hash === '#book-a-call';
  });

  useEffect(() => {
    const syncRoute = () => {
      const path = window.location.pathname.replace(/\/+$/, '');
      if (path === '/admin' || window.location.hash === '#admin' || new URLSearchParams(window.location.search).get('admin') === '1') {
        setIsAdminView(true);
      } else if (window.location.hash === '#book-a-call') {
        setIsAdminView(false);
        setBookCallPageOpen(true);
      } else {
        setIsAdminView(false);
        setBookCallPageOpen(false);
      }
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const exitAdminDashboard = () => {
    window.history.pushState(null, '', '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsAdminView(false);
  };

  // Shared Enquiries Store (Lead Form + Consultation Bookings + Claim Requests)
  const [enquiries, setEnquiries] = useState<LeadEnquiry[]>(() => {
    try {
      const saved = localStorage.getItem('mp_enquiries_v1');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return [
      {
        id: 'MP-2026-4812',
        source: 'Consultation Booking',
        fullName: 'Vikramaditya Kulkarni',
        mobile: '9820411290',
        email: 'vikram.k@example.com',
        serviceInterest: 'Health Insurance',
        city: 'Mumbai',
        preferredDate: '2026-12-06',
        preferredTimeSlot: '11:30 AM – 12:00 PM',
        notes: 'Looking for ₹15L family floater + parents senior citizen cover.',
        status: 'Scheduled',
        createdAt: '04 Dec 2026, 08:45 AM',
      },
      {
        id: 'LEAD-73910',
        source: 'Quick Lead Form',
        fullName: 'Sneha Joshi',
        mobile: '9819223401',
        email: 'sneha.joshi@example.com',
        serviceInterest: 'Term Insurance',
        notes: 'Requested callback regarding ₹2 Cr term cover calculation.',
        status: 'New',
        createdAt: '04 Dec 2026, 09:05 AM',
      },
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem('mp_enquiries_v1', JSON.stringify(enquiries));
    } catch {
      // ignore
    }
  }, [enquiries]);

  useEffect(() => {
    try {
      localStorage.setItem('mp_advisor_config_v3', JSON.stringify(config));
    } catch {
      // ignore
    }
  }, [config]);

  // Educational Insights / Blogs Store
  const [insights, setInsights] = useState<InsightArticle[]>(() => {
    try {
      const saved = localStorage.getItem('mp_insights_v1');
      return saved ? JSON.parse(saved) : INITIAL_INSIGHTS;
    } catch {
      return INITIAL_INSIGHTS;
    }
  });
  const [activeInsightArticle, setActiveInsightArticle] = useState<InsightArticle | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('mp_insights_v1', JSON.stringify(insights));
    } catch {
      // ignore
    }
  }, [insights]);

  // Real-time cross-tab sync so submissions on / immediately appear in /admin
  useEffect(() => {
    const handleStorageSync = (e: StorageEvent) => {
      if (!e.newValue) return;
      try {
        if (e.key === 'mp_enquiries_v1') {
          setEnquiries(JSON.parse(e.newValue));
        } else if (e.key === 'mp_advisor_config_v3') {
          setConfig(JSON.parse(e.newValue));
        } else if (e.key === 'mp_insights_v1') {
          setInsights(JSON.parse(e.newValue));
        }
      } catch {
        // ignore malformed storage updates
      }
    };
    window.addEventListener('storage', handleStorageSync);
    return () => window.removeEventListener('storage', handleStorageSync);
  }, []);

  // Hydrate config, insights, and admin enquiries from PHP backend when available
  useEffect(() => {
    let active = true;
    fetchConfigApi()
      .then((remoteConfig) => {
        if (active && remoteConfig) {
          setConfig((prev) => ({ ...prev, ...remoteConfig }));
        }
      })
      .catch(() => {
        // Offline / local fallback
      });

    fetchInsightsApi()
      .then((remoteInsights) => {
        if (active && remoteInsights.length > 0) {
          setInsights(remoteInsights);
        }
      })
      .catch(() => {
        // Offline / local fallback
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!isAdminView) return;
    let active = true;
    fetchEnquiriesApi(config.adminPasscode)
      .then((remoteEnquiries) => {
        if (active && Array.isArray(remoteEnquiries) && remoteEnquiries.length > 0) {
          setEnquiries(remoteEnquiries);
        }
      })
      .catch(() => {
        // Offline / local fallback
      });
    return () => {
      active = false;
    };
  }, [isAdminView, config.adminPasscode]);

  // Live "booked a call" social proof pill on public homepage
  const LIVE_CALL_BOOKINGS = [
    { name: 'Saurabh Pawar', city: 'Ghansoli' },
    { name: 'Riddhi Shah', city: 'Vashi' },
    { name: 'Prathamesh More', city: 'Koparkhairane' },
    { name: 'Niharika Verma', city: 'Airoli' },
    { name: 'Darshan Mehta', city: 'Sanpada' },
    { name: 'Mugdha Kulkarni', city: 'Mahape' },
    { name: 'Parth Trivedi', city: 'Ghansoli' },
    { name: 'Tanvi Gawde', city: 'Vashi' },
    { name: 'Chirag Patel', city: 'Koparkhairane' },
    { name: 'Aishwarya Nair', city: 'Airoli' },
    { name: 'Devang Joshi', city: 'Sanpada' },
    { name: 'Sayali Chavan', city: 'Mahape' },
    { name: 'Rachit Agarwal', city: 'Ghansoli' },
    { name: 'Janhavi Sawant', city: 'Vashi' },
    { name: 'Kunal Rathod', city: 'Koparkhairane' },
  ];
  const [liveBookingIdx, setLiveBookingIdx] = useState(0);
  const [showLiveBookingPill, setShowLiveBookingPill] = useState(false);
  const [showConsultPromoModal, setShowConsultPromoModal] = useState(false);
  const [promoDismissCount, setPromoDismissCount] = useState(0);

  useEffect(() => {
    let hideTimer: number | undefined;
    const initialTimer = window.setTimeout(() => {
      setShowLiveBookingPill(true);
      hideTimer = window.setTimeout(() => setShowLiveBookingPill(false), 6000);
    }, 2000);

    const interval = window.setInterval(() => {
      setLiveBookingIdx((prev) => (prev + 1) % LIVE_CALL_BOOKINGS.length);
      setShowLiveBookingPill(true);
      if (hideTimer) window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => setShowLiveBookingPill(false), 6000);
    }, 10500);

    return () => {
      window.clearTimeout(initialTimer);
      if (hideTimer) window.clearTimeout(hideTimer);
      window.clearInterval(interval);
    };
  }, []);

  // Quick Lead Generation Form State (Name, Mobile, Email, Service Interest)
  const [leadForm, setLeadForm] = useState<{
    fullName: string;
    mobile: string;
    email: string;
    serviceInterest: ServiceInterest;
  }>({
    fullName: '',
    mobile: '',
    email: '',
    serviceInterest: 'Health Insurance',
  });
  const [leadErrors, setLeadErrors] = useState<{
    fullName?: string;
    mobile?: string;
    email?: string;
  }>({});
  const [leadSubmittedId, setLeadSubmittedId] = useState<string | null>(null);
  const leadFormRef = useRef<HTMLDivElement | null>(null);

  const jumpToLeadFormWithService = (interest: ServiceInterest) => {
    setLeadForm((prev) => ({ ...prev, serviceInterest: interest }));
    setLeadSubmittedId(null);
    if (leadFormRef.current) {
      leadFormRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleQuickLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: { fullName?: string; mobile?: string; email?: string } = {};
    if (!leadForm.fullName.trim() || leadForm.fullName.trim().length < 2) {
      errs.fullName = 'Please enter your name.';
    }
    const cleanMob = leadForm.mobile.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanMob)) {
      errs.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(leadForm.email.trim())) {
      errs.email = 'Enter a valid email address.';
    }
    setLeadErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const newId = `LEAD-${Math.floor(10000 + Math.random() * 90000)}`;
    const newEntry: LeadEnquiry = {
      id: newId,
      source: 'Quick Lead Form',
      fullName: leadForm.fullName.trim(),
      mobile: cleanMob,
      email: leadForm.email.trim(),
      serviceInterest: leadForm.serviceInterest,
      status: 'New',
      createdAt: new Date().toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setEnquiries((prev) => [newEntry, ...prev]);
    void createEnquiryApi({
      source: 'Quick Lead Form',
      fullName: newEntry.fullName,
      mobile: newEntry.mobile,
      email: newEntry.email,
      serviceInterest: newEntry.serviceInterest,
    }).catch(() => {});
    setLeadSubmittedId(newId);
    setLeadForm({
      fullName: '',
      mobile: '',
      email: '',
      serviceInterest: leadForm.serviceInterest,
    });
  };

  // Initial loader exit -> fade app in (opacity 0.4s ease 0.1s)
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isAppReady, setIsAppReady] = useState(false);

  useEffect(() => {
    const loaderTimer = window.setTimeout(() => {
      setIsInitialLoading(false);
      requestAnimationFrame(() => setIsAppReady(true));
    }, 350);
    return () => window.clearTimeout(loaderTimer);
  }, []);

  // Navbar sliding pill state (height: 38px, Framer Motion useSpring stiffness: 360, damping: 28, mass: 1)
  const navItems: {
    key: string;
    label: string;
    sectionId: string;
    megaMenuKey?: MegaMenuKey;
  }[] = [
    { key: 'home', label: 'Home', sectionId: 'home' },
    { key: 'health', label: 'Health Insurance', sectionId: 'categories', megaMenuKey: 'health' },
    { key: 'term', label: 'Term Insurance', sectionId: 'categories', megaMenuKey: 'term' },
    { key: 'claims', label: 'Claims', sectionId: 'claims', megaMenuKey: 'claims' },
    { key: 'about', label: 'About Us', sectionId: 'about' },
    { key: 'contact', label: 'Contact Us', sectionId: 'contact-section' },
  ];
  const [activeNavKey, setActiveNavKey] = useState<string>('home');
  const [hoveredNavKey, setHoveredNavKey] = useState<string | null>(null);
  const [openMegaMenu, setOpenMegaMenu] = useState<MegaMenuKey | null>(null);
  const megaMenuTimeoutRef = useRef<number | null>(null);
  const [activeTopicPage, setActiveTopicPage] = useState<TopicPageContent | null>(null);
  const [selectedGuideTopic, setSelectedGuideTopic] = useState<{
    title: string;
    summary: string;
    highlights: string[];
    ctaMode: 'booking' | 'claim';
    category?: ConsultationCategory;
  } | null>(null);

  const handleOpenMegaMenu = (menuKey?: MegaMenuKey) => {
    if (megaMenuTimeoutRef.current) {
      window.clearTimeout(megaMenuTimeoutRef.current);
      megaMenuTimeoutRef.current = null;
    }
    setOpenMegaMenu(menuKey ?? null);
  };

  const handleScheduleCloseMegaMenu = () => {
    if (megaMenuTimeoutRef.current) {
      window.clearTimeout(megaMenuTimeoutRef.current);
    }
    megaMenuTimeoutRef.current = window.setTimeout(() => {
      setOpenMegaMenu(null);
      setHoveredNavKey(null);
    }, 150);
  };
  const navContainerRef = useRef<HTMLElement | null>(null);
  const navItemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const { scrollYProgress } = useScroll();
  const scrollScaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  const pillX = useSpring(0, { stiffness: 360, damping: 28, mass: 1 });
  const pillWidth = useSpring(0, { stiffness: 360, damping: 28, mass: 1 });
  const [pillReady, setPillReady] = useState(false);

  const syncNavPill = useCallback(
    (targetKey: string) => {
      const container = navContainerRef.current;
      const btn = navItemRefs.current[targetKey];
      if (!container || !btn) return;
      const cRect = container.getBoundingClientRect();
      const bRect = btn.getBoundingClientRect();
      pillX.set(bRect.left - cRect.left);
      pillWidth.set(bRect.width);
      if (!pillReady) setPillReady(true);
    },
    [pillReady, pillWidth, pillX]
  );

  useEffect(() => {
    const targetKey = hoveredNavKey ?? activeNavKey;
    syncNavPill(targetKey);
    const handleResize = () => syncNavPill(hoveredNavKey ?? activeNavKey);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeNavKey, hoveredNavKey, syncNavPill]);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [activeCategoryModal, setActiveCategoryModal] = useState<'Health' | 'Term' | null>(null);
  const [activeGuidePage, setActiveGuidePage] = useState<GuideType | null>(null);
  const [activeInfoModal, setActiveInfoModal] = useState<string | null>(null);

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [reviewBatchIdx, setReviewBatchIdx] = useState(0);

  const [claimModalOpen, setClaimModalOpen] = useState(false);
  const [claimForm, setClaimForm] = useState<ClaimFormData>(INITIAL_CLAIM_FORM);
  const [claimErrors, setClaimErrors] = useState<Partial<Record<keyof ClaimFormData, string>>>({});
  const [claimSubmittedRef, setClaimSubmittedRef] = useState<string | null>(null);

  // =========================================================================
  // BESHAK-STYLE 3-STEP CONSULTATION BOOKING MODAL + STICKY BAR
  // =========================================================================
  const [bookingOpen, setBookingOpen] = useState(false);
  const [calculatorBookingSummary, setCalculatorBookingSummary] = useState<string | undefined>(
    undefined
  );
  const [bookingPreselectedCategory, setBookingPreselectedCategory] =
    useState<ConsultationCategory | undefined>(undefined);
  const [showStickyBookingBar, setShowStickyBookingBar] = useState(false);
  const [stickyBarDismissed, setStickyBarDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowStickyBookingBar(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (bookingOpen || claimModalOpen || showConsultPromoModal) return;
    const delayMs = promoDismissCount === 0 ? 6000 : 35000;
    const timer = window.setTimeout(() => {
      setShowConsultPromoModal(true);
    }, delayMs);
    return () => window.clearTimeout(timer);
  }, [bookingOpen, claimModalOpen, showConsultPromoModal, promoDismissCount]);

  const openBookingModal = useCallback((preselectedCategory?: ConsultationCategory) => {
    setBookingPreselectedCategory(preselectedCategory);
    setBookingOpen(true);
  }, []);

  const openBookACallPage = useCallback(
    (preselectedCategory?: ConsultationCategory, summary?: string) => {
      setCalculatorBookingSummary(summary);
      setOpenMegaMenu(null);
      setMobileMenuOpen(false);
      openBookingModal(preselectedCategory);
    },
    [openBookingModal]
  );

  const closeBookingModal = useCallback(() => {
    setBookingOpen(false);
    setBookingPreselectedCategory(undefined);
  }, []);

  // Sync partial lead to PHP backend in background
  const syncPartialToBackend = useCallback(
    (payload: {
      draftId?: string;
      category: ConsultationCategory;
      preferredLanguages?: string[];
      fullName?: string;
      countryCode?: string;
      mobile?: string;
      email?: string;
      city?: string;
      notes?: string;
    }, id?: string) => {
      if (!id) return;
      const topicLabel =
        payload.category === 'SIP' ? 'Investment/SIP' : `${payload.category} Insurance`;
      void savePartialLeadApi({
        draftId: id,
        source: 'Consultation Booking',
        fullName: payload.fullName,
        countryCode: payload.countryCode,
        mobile: payload.mobile,
        email: payload.email,
        serviceInterest: topicLabel,
        preferredLanguages: payload.preferredLanguages,
        city: payload.city,
        notes: payload.notes,
      }).catch(() => {});
    },
    []
  );

  const handleSavePartialLead = useCallback(
    (payload: {
      draftId?: string;
      category: ConsultationCategory;
      preferredLanguages?: string[];
      fullName?: string;
      countryCode?: string;
      mobile?: string;
      email?: string;
      city?: string;
      notes?: string;
    }): string | undefined => {
      const cleanName = payload.fullName?.trim() || '';
      const cleanMobile = payload.mobile?.replace(/\D/g, '') || '';
      const cleanEmail = payload.email?.trim() || '';
      if (cleanName.length < 2 && cleanMobile.length < 6 && !cleanEmail.includes('@')) {
        return payload.draftId;
      }

      const id =
        payload.draftId ||
        `PARTIAL-${Math.floor(10000 + Math.random() * 90000)}`;
      const topicLabel =
        payload.category === 'SIP' ? 'Investment/SIP' : `${payload.category} Insurance`;
      const nowStr = new Date().toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });

      setEnquiries((prev) => {
        const existingIdx = prev.findIndex((item) => item.id === id);
        const entry: LeadEnquiry = {
          id,
          source: 'Consultation Booking',
          fullName: cleanName || 'Partial Visitor',
          countryCode: payload.countryCode || '+91',
          mobile: cleanMobile || 'Not entered yet',
          email: cleanEmail || 'Not entered yet',
          serviceInterest: topicLabel,
          preferredLanguages: payload.preferredLanguages,
          city: payload.city?.trim() || undefined,
          notes: payload.notes || 'Partial Lead (In Progress — user did not complete full booking)',
          status: 'New',
          createdAt: existingIdx >= 0 ? prev[existingIdx].createdAt : nowStr,
        };
        if (existingIdx >= 0) {
          const next = [...prev];
          next[existingIdx] = entry;
          return next;
        }
        return [entry, ...prev];
      });

      syncPartialToBackend(payload, id);
      return id;
    },
    [syncPartialToBackend]
  );

  const handleConfirmBeshakBooking = useCallback(
    (payload: BeshakBookingPayload): string => {
      const randomCode = Math.floor(1000 + Math.random() * 9000);
      const generatedRef = `MP-${new Date().getFullYear()}-${randomCode}`;
      const topicLabel =
        payload.category === 'SIP' ? 'Investment/SIP' : `${payload.category} Insurance`;
      const newEntry: LeadEnquiry = {
        id: generatedRef,
        source: 'Consultation Booking',
        fullName: payload.fullName,
        countryCode: payload.countryCode,
        mobile: payload.mobile,
        email: payload.email,
        serviceInterest: topicLabel,
        preferredLanguages: payload.preferredLanguages,
        city: payload.city || undefined,
        preferredDate: payload.preferredDate || undefined,
        preferredTimeSlot: payload.preferredTimeSlot || undefined,
        notes: payload.notes || undefined,
        status: payload.preferredDate ? 'Scheduled' : 'New',
        createdAt: new Date().toLocaleString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      setEnquiries((prev) => {
        const filtered = payload.draftId
          ? prev.filter((item) => item.id !== payload.draftId)
          : prev;
        return [newEntry, ...filtered];
      });
      void createEnquiryApi({
        draftId: payload.draftId,
        source: 'Consultation Booking',
        fullName: payload.fullName,
        countryCode: payload.countryCode,
        mobile: payload.mobile,
        email: payload.email,
        serviceInterest: topicLabel,
        preferredLanguages: payload.preferredLanguages,
        city: payload.city || undefined,
        preferredDate: payload.preferredDate || undefined,
        preferredTimeSlot: payload.preferredTimeSlot || undefined,
        notes: payload.notes || undefined,
      }).catch(() => {});
      return generatedRef;
    },
    []
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (bookingOpen) return;
        if (claimModalOpen) {
          setClaimModalOpen(false);
          return;
        }
        if (activeCategoryModal) {
          setActiveCategoryModal(null);
          return;
        }
        if (selectedGuideTopic) {
          setSelectedGuideTopic(null);
          return;
        }
        if (openMegaMenu) {
          setOpenMegaMenu(null);
          return;
        }
        if (activeInfoModal) {
          setActiveInfoModal(null);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCategoryModal, activeInfoModal, bookingOpen, claimModalOpen, openMegaMenu, selectedGuideTopic]);

  const handleClaimSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Partial<Record<keyof ClaimFormData, string>> = {};
    if (!claimForm.fullName.trim()) errors.fullName = 'Full name is required.';
    if (!/^[6-9]\d{9}$/.test(claimForm.mobile.replace(/\D/g, ''))) {
      errors.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(claimForm.email.trim())) {
      errors.email = 'Enter a valid email address.';
    }
    if (!claimForm.insurer.trim()) errors.insurer = 'Please enter your insurance company.';
    if (!claimForm.description.trim() || claimForm.description.trim().length < 10) {
      errors.description = 'Please briefly describe the claim or hospitalisation query.';
    }
    if (!claimForm.consent) {
      errors.consent = 'Please acknowledge the privacy & claim advisory disclaimer.';
    }
    setClaimErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const ref = `CLM-${Math.floor(10000 + Math.random() * 90000)}`;
    setClaimSubmittedRef(ref);
    setEnquiries((prev) => [
      {
        id: ref,
        source: 'Claim Assistance',
        fullName: claimForm.fullName.trim(),
        mobile: claimForm.mobile.replace(/\D/g, ''),
        email: claimForm.email.trim(),
        serviceInterest: claimForm.claimType,
        insurer: claimForm.insurer.trim(),
        notes: claimForm.description.trim(),
        status: 'New',
        createdAt: new Date().toLocaleString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
      ...prev,
    ]);
    void createEnquiryApi({
      source: 'Claim Assistance',
      fullName: claimForm.fullName.trim(),
      mobile: claimForm.mobile.replace(/\D/g, ''),
      email: claimForm.email.trim(),
      serviceInterest: claimForm.claimType,
      insurer: claimForm.insurer.trim(),
      notes: claimForm.description.trim(),
    }).catch(() => {});
  };

  const navigateHome = useCallback((sectionId?: string, navKey?: string) => {
    setActiveTopicPage(null);
    setActiveGuidePage(null);
    setMobileMenuOpen(false);
    setOpenMegaMenu(null);
    if (navKey) setActiveNavKey(navKey);
    if (window.location.hash.startsWith('#topic/')) {
      window.history.pushState(null, '', window.location.pathname);
    }
    if (!sectionId || sectionId === 'home') {
      setActiveNavKey('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  }, []);

  const openTopicBySlug = useCallback((slug: string) => {
    const found = TOPIC_PAGES[slug];
    if (!found) return;
    setActiveGuidePage(null);
    setOpenMegaMenu(null);
    setHoveredNavKey(null);
    setMobileMenuOpen(false);
    setActiveNavKey(found.navKey);
    setActiveTopicPage(found);
    window.history.pushState({ topicSlug: slug }, '', `#topic/${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#topic/')) {
        const slug = hash.replace('#topic/', '');
        if (TOPIC_PAGES[slug]) {
          setActiveTopicPage(TOPIC_PAGES[slug]);
          setActiveNavKey(TOPIC_PAGES[slug].navKey);
          return;
        }
      }
      if (!hash.startsWith('#topic/') && activeTopicPage) {
        setActiveTopicPage(null);
      }
    };
    window.addEventListener('popstate', syncFromHash);
    return () => window.removeEventListener('popstate', syncFromHash);
  }, [activeTopicPage]);

  const scrollToSection = (id: string, navKey?: string) => {
    if (navKey === 'health' && id === 'categories') {
      openTopicBySlug('why-health-insurance');
      return;
    }
    if (navKey === 'term' && id === 'categories') {
      openTopicBySlug('why-term-insurance');
      return;
    }
    if (navKey === 'claims' && id === 'claims') {
      openTopicBySlug('claims-hub');
      return;
    }
    if (activeTopicPage || activeGuidePage) {
      navigateHome(id, navKey);
      return;
    }
    setMobileMenuOpen(false);
    setOpenMegaMenu(null);
    if (navKey) setActiveNavKey(navKey);
    if (id === 'home') {
      setActiveNavKey('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleMegaMenuItemClick = (
    item: MegaMenuLinkItem | NonNullable<MegaMenuConfig['columns'][number]['ctaCard']>,
    menuContext?: MegaMenuKey
  ) => {
    setOpenMegaMenu(null);
    setHoveredNavKey(null);
    setMobileMenuOpen(false);

    if (item.label === 'Frequently Asked Questions') {
      navigateHome('faq', 'home');
      return;
    }

    const explicitSlugMap: Record<string, string> = {
      'Why Health Insurance?': 'why-health-insurance',
      'Health Insurance Guide': 'health-insurance-guide',
      'Coverage Calculator': 'health-coverage-calculator',
      'Best Health Plans 2026': 'shortlisting-health-plans-2026',
      'Waiting Periods': 'waiting-periods-explained',
      'Co-pay': 'co-pay-explained',
      'Porting': 'switching-insurer-porting',
      'All health articles →': 'health-insurance-guide',
      'Explore Health Insurance →': 'why-health-insurance',
      'Why Term Insurance?': 'why-term-insurance',
      'Term Insurance Guide': 'term-insurance-guide',
      'Find Your Life Cover': 'term-cover-calculator',
      'Best Term Plans 2026': 'shortlisting-term-plans-2026',
      'Best ₹1 Crore Term Plans': '1-crore-term-cover-planning',
      '₹1 Crore: What It Costs': 'term-cover-calculator',
      'Tenure': 'how-long-should-cover-run',
      'Riders': 'which-riders-are-worth-it',
      'Medical Test': 'do-i-need-a-medical-test',
      'Tax Benefits 80C': 'tax-benefits-80c-10-10d',
      '7 Types of Life Insurance': 'types-of-life-insurance',
      'Benefit Illustration': 'reading-a-benefit-illustration',
      'Guaranteed Plan Reviews': 'mwp-act-protection',
      'All term articles →': 'term-insurance-guide',
      'Explore Term Insurance →': 'why-term-insurance',
      'Cashless Pre-Auth Denied: 60-min Plan': 'emergency-hospitalisation-guide',
      'Claim Rejected? 7 Reasons & Fixes': 'claim-rejected-reasons-fixes',
      'Hospital Bill Audit': 'hospital-bill-deduction-review',
      'Insurance Ombudsman': 'insurance-ombudsman-step-by-step',
      'Health Claim Guide': 'claims-hub',
      'Health Claim Guide (Overview)': 'claims-hub',
      "Find Your Insurer's Guide": 'claim-documentation-assistance',
      'Health/Life Complaint Ratios': 'tpa-insurer-follow-up',
      'Grievance Letter Template': 'grievance-escalation-support',
      'All claims articles →': 'claims-hub',
      'View all 6 Claim Support Services →': 'claims-hub',
      'Claims Support': 'claims-hub',
      'Get Claim Assistance': 'claims-hub',
      '₹1 Crore+ Term Cover Planning': '1-crore-term-cover-planning',
    };

    const rawSlug =
      menuContext === 'term' && item.label === 'How Much Cover Do I Need'
        ? 'term-cover-calculator'
        : menuContext === 'term' && item.label === 'Know Your Policy'
        ? 'know-your-term-policy'
        : menuContext === 'term' && item.label === 'Renew'
        ? 'review-your-cover'
        : menuContext === 'health' && item.label === 'Renew'
        ? 'renew-your-policy'
        : explicitSlugMap[item.label] ??
          item.label
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');

    const navKey: 'health' | 'term' | 'claims' =
      menuContext ??
      (item.actionType === 'claim'
        ? 'claims'
        : item.targetCategory === 'Term'
        ? 'term'
        : 'health');

    const categoryLabel =
      navKey === 'claims'
        ? 'Claims'
        : navKey === 'term'
        ? 'Term Insurance'
        : 'Health Insurance';

    const pageData = buildTopicPageFromMeta(
      rawSlug,
      item.title || item.label,
      item.summary || `Explore detailed guidance on ${item.label}.`,
      item.highlights || [],
      {
        category: categoryLabel,
        navKey,
        bookingCategory: item.targetCategory ?? (navKey === 'term' ? 'Term' : 'Health'),
        eyebrow: categoryLabel.toUpperCase(),
      }
    );

    setActiveNavKey(navKey);
    setActiveTopicPage(pageData);
    window.history.pushState({ topicSlug: rawSlug }, '', `#topic/${rawSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickSearchTargets = [
    { label: 'Health Insurance Plans', sectionId: 'categories' },
    { label: 'Term Life Insurance', sectionId: 'categories' },
    { label: 'Emergency & Cashless Claim Support', sectionId: 'claims' },
    { label: 'Claim Rejection Guidance', sectionId: 'claims' },
    { label: 'Meet Vishwajit & Legacy', sectionId: 'about' },
    { label: 'Frequently Asked Questions', sectionId: 'faq' },
  ];

  const filteredSearchTargets = quickSearchTargets.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tomorrowIso = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const updateStat = (key: keyof AdvisorStats, value: string) => {
    setConfig((prev) => ({
      ...prev,
      stats: { ...prev.stats, [key]: value },
    }));
  };

  if (isAdminView) {
    return (
      <>
        <CursorFollower />
        <AdminDashboard
          config={config}
          onUpdateConfig={(nextConfig) => {
            setConfig(nextConfig);
            void saveConfigApi(nextConfig).catch(() => {});
          }}
          onResetConfig={() => {
            setConfig(INITIAL_ADVISOR_CONFIG);
            void saveConfigApi(INITIAL_ADVISOR_CONFIG).catch(() => {});
          }}
          enquiries={enquiries}
          onUpdateEnquiryStatus={(id, status) => {
            setEnquiries((prev) =>
              prev.map((item) => (item.id === id ? { ...item, status } : item))
            );
            void updateEnquiryApi(id, { status }, config.adminPasscode).catch(() => {});
          }}
          onAddEnquiry={(entry) => {
            setEnquiries((prev) => [entry, ...prev]);
            void createEnquiryApi({
              source: entry.source,
              fullName: entry.fullName,
              countryCode: entry.countryCode,
              mobile: entry.mobile,
              email: entry.email,
              serviceInterest: entry.serviceInterest,
              preferredLanguages: entry.preferredLanguages,
              city: entry.city,
              preferredDate: entry.preferredDate,
              preferredTimeSlot: entry.preferredTimeSlot,
              insurer: entry.insurer,
              notes: entry.notes,
            }).catch(() => {});
          }}
          onUpdateEnquiry={(id, patch) => {
            setEnquiries((prev) =>
              prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
            );
            void updateEnquiryApi(
              id,
              { status: patch.status, notes: patch.notes },
              config.adminPasscode
            ).catch(() => {});
          }}
          onDeleteEnquiry={(id) => {
            setEnquiries((prev) => prev.filter((item) => item.id !== id));
            void deleteEnquiryApi(id, config.adminPasscode).catch(() => {});
          }}
          insights={insights}
          onAddInsight={(article) => {
            setInsights((prev) => [article, ...prev]);
            void createInsightApi(article, config.adminPasscode).catch(() => {});
          }}
          onDeleteInsight={(id) =>
            setInsights((prev) => prev.filter((art) => art.id !== id))
          }
          onExitAdmin={exitAdminDashboard}
        />
      </>
    );
  }

  return (
    <>
      <CursorFollower />
      <motion.div
        style={{ scaleX: scrollScaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0A2240] via-[#F47B20] to-[#FB923C] origin-left z-[90] pointer-events-none"
        aria-hidden="true"
      />

      <AnimatePresence>
        {isInitialLoading && (
          <motion.div
            key="initial-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center gap-3"
          >
            <motion.img
              src="/moneyprabha-logo.jpg"
              alt="MoneyPrabha Insurance"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={SPRING_BOUNCY}
              className="h-16 w-auto object-contain"
            />
            <span className="font-heading font-bold text-sm text-[#0A2240] tracking-wide">
              {config.advisorName}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`app-fade-wrapper ${isAppReady ? 'is-ready' : ''} min-h-screen bg-white text-[#0A2240] flex flex-col`}>
      {/* TOP UTILITY BAR (MATCHING DESIGN SYSTEM) */}
      <div className="hidden md:block bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs text-[#475569]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-end gap-5">
          <a
            href={`tel:${config.contactPhone.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 hover:text-[#0A2240] transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#F47B20]" />
            <span>Call Support: <strong className="text-[#0A2240] font-semibold">{config.contactPhone}</strong></span>
          </a>
          <span className="h-3.5 w-px bg-[#CBD5E1]" aria-hidden="true" />
          <button
            onClick={() => setClaimModalOpen(true)}
            className="hover:text-[#F47B20] transition-colors font-medium cursor-pointer"
          >
            Claims Assistance
          </button>
          <span className="h-3.5 w-px bg-[#CBD5E1]" aria-hidden="true" />
          <button
            onClick={() => openBookACallPage()}
            className="hover:text-[#F47B20] transition-colors font-medium cursor-pointer"
          >
            Advisor Corner
          </button>
        </div>
      </div>

      {/* STICKY HEADER AND NAVIGATION */}
      <header
        onMouseLeave={handleScheduleCloseMegaMenu}
        className="sticky top-0 z-40 bg-white/95 mp-glass-surface border-b border-[#E2E8F0] mp-soft-card"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 py-2.5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="flex items-center gap-2.5 group shrink-0"
            >
              <img
                src="/moneyprabha-logo.jpg"
                alt="MoneyPrabha Insurance Logo"
                className="h-12 sm:h-13 w-auto object-contain mix-blend-multiply group-hover:scale-[1.02] transition-transform"
              />
            </a>

            <nav
              ref={navContainerRef}
              onMouseLeave={() => {
                if (!openMegaMenu) setHoveredNavKey(null);
              }}
              className="relative hidden lg:flex items-center gap-1 text-sm font-medium text-[#0A2240] bg-[#F8FAFC] p-1 rounded-full border border-[#E2E8F0]"
            >
              {/* Sliding Active/Hover Pill */}
              {pillReady && (
                <motion.div
                  style={{
                    x: pillX,
                    width: pillWidth,
                    height: 38,
                  }}
                  transition={SPRING_NAV_PILL}
                  className="pointer-events-none absolute top-1 left-0 rounded-full nyvo-pill-active border border-[#F47B20]/40"
                  aria-hidden="true"
                />
              )}

              {navItems.map((item) => {
                const isMenuOpenForThis = Boolean(item.megaMenuKey && openMegaMenu === item.megaMenuKey);
                const isHighlighted = (hoveredNavKey ?? activeNavKey) === item.key || isMenuOpenForThis;
                return (
                  <button
                    key={item.key}
                    ref={(el) => {
                      navItemRefs.current[item.key] = el;
                    }}
                    onMouseEnter={() => {
                      setHoveredNavKey(item.key);
                      handleOpenMegaMenu(item.megaMenuKey);
                    }}
                    onClick={() => scrollToSection(item.sectionId, item.key)}
                    aria-expanded={item.megaMenuKey ? isMenuOpenForThis : undefined}
                    className={`relative z-10 h-[38px] px-3.5 rounded-full inline-flex items-center justify-center gap-1.5 text-sm font-medium transition-colors cursor-pointer ${
                      isHighlighted ? 'text-[#0A2240] font-semibold' : 'text-[#475569] hover:text-[#0A2240]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.megaMenuKey && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isMenuOpenForThis ? 'rotate-180 text-[#F47B20]' : 'text-[#F47B20]'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="hidden md:flex items-center gap-2.5">
              <div className="relative">
                <motion.button
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  transition={SPRING_BUBBLE}
                  onClick={() => setSearchOpen((prev) => !prev)}
                  aria-label="Search topics"
                  className="p-2.5 rounded-xl border border-[#E2E8F0] text-[#0A2240] hover:bg-[#FFF5ED] hover:border-[#F47B20]/40 transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                </motion.button>
                <AnimatePresence>
                  {searchOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.96 }}
                      transition={SPRING_SNAPPY}
                      className="absolute right-0 mt-2 w-72 bg-white rounded-2xl border border-[#E2E8F0] shadow-xl p-3 z-50 origin-top-right"
                    >
                      <div className="flex items-center gap-2 border border-[#E2E8F0] rounded-xl px-3 py-2 bg-[#F8FAFC]">
                        <Search className="w-4 h-4 text-[#F47B20]" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search Health, Term, Claims..."
                          className="w-full text-sm bg-transparent text-[#0A2240] focus:outline-none"
                          autoFocus
                        />
                      </div>
                      <ul className="mt-2 divide-y divide-[#E2E8F0]">
                        {filteredSearchTargets.map((item) => (
                          <li key={item.label}>
                            <button
                              onClick={() => {
                                setSearchOpen(false);
                                setSearchQuery('');
                                scrollToSection(item.sectionId);
                              }}
                              className="w-full text-left py-2 px-2 text-xs font-medium text-[#0A2240] hover:bg-[#FFF5ED] hover:text-[#F47B20] rounded-lg transition-colors cursor-pointer"
                            >
                              {item.label}
                            </button>
                          </li>
                        ))}
                        {filteredSearchTargets.length === 0 && (
                          <li className="py-2 px-2 text-xs text-[#64748B]">No matching topics found.</li>
                        )}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_BUBBLE}
                onClick={() => openBookACallPage()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F47B20] hover:bg-[#DC6812] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
              >
                <PhoneCall className="w-4 h-4 text-white" />
                {config.consultation.isPaid ? 'Book a Call' : 'Book a Free Call'}
              </motion.button>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <motion.button
                whileTap={{ scale: 0.95 }}
                transition={SPRING_BUBBLE}
                onClick={() => openBookingModal()}
                className="px-3.5 py-2 rounded-xl bg-[#F47B20] text-white text-xs font-semibold cursor-pointer"
              >
                Book Call
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.92 }}
                transition={SPRING_SNAPPY}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle Menu"
                className="p-2 rounded-xl border border-[#E2E8F0] text-[#0A2240]"
              >
                <motion.div
                  key={mobileMenuOpen ? 'close' : 'open'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  transition={SPRING_BOUNCY}
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </motion.div>
              </motion.button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={SPRING_SMOOTH}
              className="md:hidden bg-white border-t border-[#E2E8F0] px-4 pt-3 pb-5 space-y-2 shadow-lg overflow-hidden"
            >
              {navItems.map((nav) => (
                <button
                  key={nav.label}
                  onClick={() => scrollToSection(nav.sectionId, nav.key)}
                  className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-[#0A2240] hover:bg-[#FFE8D6]"
                >
                  {nav.label}
                </button>
              ))}
              <div className="pt-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openBookingModal();
                  }}
                  className="w-full py-3 rounded-xl bg-[#F47B20] text-white text-sm font-semibold"
                >
                  {config.consultation.isPaid ? 'Book a Call' : 'Book a Free Call'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* NYVO-INSPIRED DESKTOP HOVER MEGA-MENU PANEL (Health Insurance, Term Insurance, Claims) */}
        <AnimatePresence>
          {openMegaMenu && (
            <motion.div
              key={openMegaMenu}
              initial={{ opacity: 0, y: -10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.985 }}
              transition={SPRING_SNAPPY}
              onMouseEnter={() => handleOpenMegaMenu(openMegaMenu)}
              onMouseLeave={handleScheduleCloseMegaMenu}
              className="hidden lg:block absolute left-0 right-0 top-full pt-2 px-4 sm:px-6 lg:px-8 z-50"
            >
              <div className="max-w-6xl mx-auto bg-white rounded-3xl border border-[#FCD9BD] mp-soft-card shadow-2xl overflow-hidden">
                {(() => {
                  const activeMenu = MEGA_MENUS[openMegaMenu];
                  const colGridClass =
                    activeMenu.columns.length === 4 ? 'grid-cols-4' : 'grid-cols-3';

                  return (
                    <>
                      <div className={`grid ${colGridClass} gap-8 p-8 lg:p-9`}>
                        {activeMenu.columns.map((col) => (
                          <div key={col.heading} className="space-y-4">
                            <h3 className="font-heading text-sm font-bold text-[#0A2240] tracking-tight">
                              {col.heading}
                            </h3>
                            <ul className="space-y-3">
                              {col.items.map((linkItem) => (
                                <li key={linkItem.label}>
                                  <button
                                    type="button"
                                    onClick={() => handleMegaMenuItemClick(linkItem, openMegaMenu)}
                                    className="text-left text-sm text-[#F47B20] hover:text-[#0A2240] hover:translate-x-0.5 font-medium transition-all cursor-pointer leading-snug"
                                  >
                                    {linkItem.label}
                                  </button>
                                </li>
                              ))}
                            </ul>

                            {col.ctaCard && (
                              <div className="pt-2">
                                <button
                                  type="button"
                                  onClick={() => handleMegaMenuItemClick(col.ctaCard!, openMegaMenu)}
                                  className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border border-[#FCD9BD]/70 bg-[#FFE8D6]/25 hover:bg-[#FFE8D6]/55 text-[#0A2240] text-sm font-semibold transition-all group cursor-pointer"
                                >
                                  <span>{col.ctaCard.label}</span>
                                  <ArrowRight className="w-4 h-4 text-[#0A2240] group-hover:translate-x-1 transition-transform" />
                                </button>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Bottom Bar (Matches NYVO Reference Screenshots) */}
                      <div className="bg-[#F8FAFC] border-t border-[#E2E8F0] px-8 lg:px-9 py-4 flex items-center justify-between gap-6">
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm">
                          {activeMenu.footer.prefixLabel && (
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#F47B20]">
                              {activeMenu.footer.prefixLabel}
                            </span>
                          )}
                          {activeMenu.footer.quickLinks.map((qLink) => (
                            <button
                              key={qLink.label}
                              type="button"
                              onClick={() => handleMegaMenuItemClick(qLink, openMegaMenu)}
                              className="font-semibold text-[#0A2240] hover:text-[#F47B20] transition-colors cursor-pointer"
                            >
                              {qLink.label}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => handleMegaMenuItemClick(activeMenu.footer.allArticlesLink, openMegaMenu)}
                            className="text-[#F47B20] hover:text-[#0A2240] font-medium transition-colors cursor-pointer"
                          >
                            {activeMenu.footer.allArticlesLink.label}
                          </button>
                        </div>

                        {activeMenu.footer.showExpertButton && (
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            transition={SPRING_BUBBLE}
                            onClick={() => {
                              const cat: ConsultationCategory =
                                openMegaMenu === 'term' ? 'Term' : 'Health';
                              setOpenMegaMenu(null);
                              openBookingModal(cat);
                            }}
                            className="shrink-0 px-5 py-2.5 rounded-full bg-[#0A2240] hover:bg-[#F47B20] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                          >
                            Get Expert Advice
                          </motion.button>
                        )}
                      </div>
                    </>
                  );
                })()}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        {bookCallPageOpen ? (
          <BookACallPage
            config={config}
            initialCategory={bookingPreselectedCategory ?? 'Health'}
            calculatorSummary={calculatorBookingSummary}
            onBack={() => {
              setBookCallPageOpen(false);
              setCalculatorBookingSummary(undefined);
              if (activeTopicPage) {
                window.history.pushState(null, '', `#topic/${activeTopicPage.slug}`);
              } else {
                window.history.pushState(null, '', window.location.pathname);
              }
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onConfirmBooking={handleConfirmBeshakBooking}
          />
        ) : activeGuidePage ? (
          <motion.div
            key={`guide-${activeGuidePage}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            <InsuranceGuidePage
              type={activeGuidePage}
              config={config}
              onBack={() => {
                setActiveGuidePage(null);
                window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
              }}
              onBookCall={(cat) => openBookingModal(cat)}
              onOpenQuoteForm={(cat) => openBookingModal(cat)}
            />
          </motion.div>
        ) : activeTopicPage ? (
          <TopicDetailPage
            page={activeTopicPage}
            config={config}
            onBackHome={() => navigateHome('home', 'home')}
            onNavigateTopic={(slug) => openTopicBySlug(slug)}
            onOpenBooking={(cat, summary) => openBookACallPage(cat, summary)}
            onOpenClaimModal={() => {
              setClaimSubmittedRef(null);
              setClaimErrors({});
              setClaimModalOpen(true);
            }}
          />
        ) : (
          <>
        {/* HERO SECTION — LOGO-MATCHED WHITE + NAVY (#0A2240) + ORANGE (#F47B20) DESIGN */}
        <section
          id="home"
          className="relative bg-white border-b border-[#E2E8F0]"
        >
          <div className="relative overflow-hidden bg-gradient-to-br from-white via-[#FFFDFB] to-[#FFF6EE]/70">
            {/* Subtle Editorial Dot Texture, Ambient Brand Orbs & Shield Watermark */}
            <div
              className="pointer-events-none absolute -top-20 -left-16 w-80 h-80 rounded-full bg-[#F47B20]/10 blur-3xl mp-ambient-orb"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute bottom-0 left-[28%] w-72 h-72 rounded-full bg-[#0A2240]/6 blur-3xl mp-ambient-orb"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.35]"
              style={{
                backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)',
                backgroundSize: '28px 28px',
                maskImage: 'linear-gradient(to right, rgba(0,0,0,0.45), transparent 60%)',
                WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,0.45), transparent 60%)',
              }}
              aria-hidden="true"
            />
            <div className="pointer-events-none absolute left-[37%] top-6 opacity-[0.045] hidden lg:block" aria-hidden="true">
              <ShieldCheck className="w-80 h-80 text-[#0A2240]" strokeWidth={1.2} />
            </div>

            {/* Right Diagonal Family Photo (Desktop) */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block absolute inset-y-0 right-0 w-[53%] pointer-events-none"
              style={{ clipPath: 'polygon(11% 0, 100% 0, 100% 100%, 0% 100%)' }}
            >
              {/* Navy + Orange Diagonal Brand Accent Stripes matching Logo */}
              <div
                className="absolute inset-y-0 left-0 w-2 bg-[#0A2240] z-20"
                style={{ transform: 'skewX(-10deg)', transformOrigin: 'top left' }}
              />
              <div
                className="absolute inset-y-0 left-2 w-2.5 bg-[#F47B20] z-10"
                style={{ transform: 'skewX(-10deg)', transformOrigin: 'top left' }}
              />
              <img
                src="/hero-family.jpg"
                alt="Indian family protected by Money Prabha Insurance Advisory"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white/15 via-transparent to-[#0A2240]/15" />
            </motion.div>

            {/* Floating Bottom-Right Trust Pill over Photo (Desktop) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="hidden lg:flex items-center gap-3 absolute right-8 bottom-7 z-20 bg-white/95 backdrop-blur-md border border-[#E2E8F0] rounded-2xl px-4 py-2.5 shadow-[0_12px_32px_rgba(10,34,64,0.14)] mp-float-slow"
            >
              <div className="w-9 h-9 rounded-xl bg-[#0A2240] text-white flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#F47B20]" />
              </div>
              <div className="text-xs">
                <p className="font-heading font-bold text-[#0A2240]">
                  {config.stats.familiesHelped} Families Helped
                </p>
                <p className="text-[#64748B]">
                  {config.stats.googleRating} ★ Google Rating • {config.stats.claimsProcessed} Claim Assistance
                </p>
              </div>
            </motion.div>

            {/* Hero Content Container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-22 relative z-10">
              <div className="lg:w-[47%] space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF5ED] border border-[#FCD9BD] text-[#0A2240] text-xs font-semibold shadow-2xs"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F47B20] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F47B20]" />
                  </span>
                  <ShieldCheck className="w-4 h-4 text-[#F47B20]" />
                  <span>{config.stats.familyLegacyYears} Years of Family Insurance Legacy</span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.06 }}
                  className="space-y-3.5"
                >
                  <h1 className="font-heading text-3xl sm:text-5xl lg:text-[48px] font-extrabold text-[#0A2240] leading-[1.14] tracking-tight">
                    Clear, Honest{' '}
                    <span className="italic font-serif font-semibold text-[#F47B20] pr-1">
                      Insurance
                    </span>
                    <br />
                    for Indian Families
                  </h1>
                  <div className="h-1.5 w-32 rounded-full bg-gradient-to-r from-[#F47B20] via-[#0A2240] to-transparent" />
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.12 }}
                  className="text-base sm:text-[17px] text-[#475569] leading-[1.7] max-w-md pt-1"
                >
                  Compare policies without jargon or sales pressure. Pick the right health, term, or
                  wealth cover today—and count on real support when claims happen.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.18 }}
                  className="flex flex-col items-stretch sm:items-start gap-3.5 pt-5 sm:pt-6"
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="flex -space-x-2 shrink-0">
                      {[
                        { id: 't1', name: 'Rahul Sharma', ini: 'RS' },
                        { id: 't2', name: 'Pooja Verma', ini: 'PV' },
                        { id: 't3', name: 'Akash Mishra', ini: 'AM' },
                        { id: 't4', name: 'Neha Agarwal', ini: 'NA' },
                      ].map((u) => (
                        <UserAvatar
                          key={u.id}
                          id={u.id}
                          name={u.name}
                          initials={u.ini}
                          sizeClass="w-7 h-7 sm:w-8 sm:h-8"
                          className="border-2 border-white shadow-xs"
                        />
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm text-[#475569] leading-snug">
                      <strong className="font-heading font-bold text-[#0A2240]">100+ calls</strong> booked in last 7 days
                    </p>
                  </div>

                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => openBookACallPage()}
                    className="mp-btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-xl bg-[#F47B20] hover:bg-[#DC6812] text-white font-heading font-semibold text-sm sm:text-base shadow-[0_8px_22px_rgba(244,123,32,0.28)] hover:shadow-[0_12px_28px_rgba(244,123,32,0.38)] transition-all cursor-pointer"
                  >
                    <PhoneCall className="w-4 h-4 text-white shrink-0" />
                    <span>Book a Free Call</span>
                  </motion.button>
                </motion.div>
              </div>

              {/* Mobile Hero Family Photo */}
              <div className="relative mt-8 lg:hidden rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-md">
                <img
                  src="/hero-family.jpg"
                  alt="Indian family protected by Money Prabha Insurance Advisory"
                  className="w-full h-56 sm:h-64 object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* TRUST STRIP BAR USING ORIGINAL CONFIG STATS */}
          <div className="bg-white border-t border-[#E2E8F0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-0 lg:divide-x lg:divide-[#E2E8F0] text-xs sm:text-sm">
                <div className="flex items-center justify-start sm:justify-center gap-2.5 sm:gap-3 px-1.5 sm:px-3">
                  <span className="w-8 h-8 rounded-lg bg-[#FFF5ED] border border-[#FCD9BD] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4 text-[#F47B20]" />
                  </span>
                  <span className="text-[#475569]">
                    <strong className="text-[#0A2240]">{config.stats.familyLegacyYears} Years</strong> Family Legacy
                  </span>
                </div>
                <div className="flex items-center justify-center gap-3 px-3">
                  <span className="w-8 h-8 rounded-lg bg-[#FFF5ED] border border-[#FCD9BD] flex items-center justify-center shrink-0">
                    <Users className="w-4 h-4 text-[#F47B20]" />
                  </span>
                  <span className="text-[#475569]">
                    <strong className="text-[#0A2240]">{config.stats.familiesHelped}</strong> Families Helped
                  </span>
                </div>
                <div className="flex items-center justify-center gap-3 px-3">
                  <span className="w-8 h-8 rounded-lg bg-[#FFF5ED] border border-[#FCD9BD] flex items-center justify-center shrink-0">
                    <Star className="w-4 h-4 text-[#F47B20]" />
                  </span>
                  <span className="text-[#475569]">
                    <strong className="text-[#0A2240]">{config.stats.googleRating} ★</strong> Google Rating
                  </span>
                </div>
                <div className="flex items-center justify-center gap-3 px-3">
                  <span className="w-8 h-8 rounded-lg bg-[#FFF5ED] border border-[#FCD9BD] flex items-center justify-center shrink-0">
                    <Headphones className="w-4 h-4 text-[#F47B20]" />
                  </span>
                  <span className="text-[#475569]">
                    <strong className="text-[#0A2240]">{config.stats.claimsProcessed}</strong> Claim Assistance
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: WHY WORK WITH US? WE KEEP IT REAL (Reference Layout + Website Theme) */}
        <RevealSection className="py-16 lg:py-20 nyvo-lavender-band border-y border-[#FCD9BD]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="space-y-6">
                <div>
                  <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0A2240] leading-tight">
                    Why work with us?
                    <span className="block text-[#F47B20] mt-1">We keep it real.</span>
                  </h2>
                  <p className="mt-4 text-sm sm:text-base text-[#475569] leading-relaxed">
                    With a {config.stats.familyLegacyYears} year family insurance legacy, {config.advisorName} continues that commitment — not as a pushy salesperson, but as an advisor who genuinely cares about getting your family’s protection right.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6 pt-2">
                  {[
                    {
                      icon: Clock,
                      title: `${config.consultation.durationMinutes}-minute consultation`,
                      desc: 'Not a quick sales call – a proper conversation to understand your situation.',
                    },
                    {
                      icon: MessageSquare,
                      title: 'Plain English / Hindi',
                      desc: 'No jargon, no pushy sales. Just honest answers to your real questions.',
                    },
                    {
                      icon: HeartPulse,
                      title: "Your family's advisor",
                      desc: 'Someone your spouse or parents can call if anything happens to you.',
                    },
                    {
                      icon: Phone,
                      title: 'Personal connection',
                      desc: 'When something happens, your family calls us – not an automated IVR.',
                    },
                  ].map((item) => {
                    const IconComp = item.icon;
                    return (
                      <div key={item.title} className="flex items-start gap-3.5">
                        <div className="w-12 h-12 rounded-xl bg-[#FFE8D6] border border-[#FCD9BD] text-[#F47B20] flex items-center justify-center shrink-0">
                          <IconComp className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-heading text-sm sm:text-base font-bold text-[#0A2240]">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs sm:text-sm text-[#475569] leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="relative pt-4">
                <div className="absolute -top-2 right-4 sm:-right-3 z-20 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-[#FCD9BD] shadow-lg text-xs font-bold text-[#0A2240]">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{config.stats.googleRating} on Google</span>
                </div>

                <div className="rounded-3xl bg-gradient-to-br from-[#0A2240] via-[#14365D] to-[#F47B20] text-white p-7 sm:p-9 shadow-2xl border border-[#FFE8D6]/20 space-y-6">
                  <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-[#FFE8D6]">
                    <MessageSquare className="w-5 h-5" />
                  </div>

                  <blockquote className="text-base sm:text-lg font-medium leading-relaxed text-slate-100">
                    “Vishwajeet Sir explained Health Insurance and Term Insurance in a very simple way. He understood my needs instead of just selling a policy. Great service by the MoneyPrabha team!”
                  </blockquote>

                  <div className="pt-4 border-t border-white/15 flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-[#FFE8D6] text-[#0A2240] font-heading font-extrabold text-sm flex items-center justify-center shrink-0">
                      O
                    </div>
                    <div>
                      <p className="font-heading font-bold text-sm text-white">Omkar Patil</p>
                      <p className="text-xs text-[#FFE8D6]">Software Engineer | Ghansoli</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* MEET JAYANT BHANDARI – PROFILE & FAMILY LEGACY SECTION */}
        <RevealSection id="about" className="py-16 lg:py-22 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="nyvo-card-clean mp-theme-shimmer rounded-3xl p-6 sm:p-10 lg:p-12">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-visible border border-[#E2E8F0] bg-gradient-to-b from-[#FFE8D6] to-[#FFE8D6]/50 aspect-[4/4.8] flex flex-col items-center justify-end p-2.5 sm:p-3">
                  <div className="w-full h-full mp-hero-image-frame rounded-xl bg-[#0A2240] relative overflow-hidden shadow-inner">
                    <img
                      src="/advisor-photo.jpg"
                      alt={config.advisorName}
                      className="w-full h-full object-cover object-[50%_14%]"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A2240] via-[#0A2240]/80 to-transparent pt-10 pb-4 px-5 text-white">
                      <h3 className="font-heading text-xl sm:text-2xl font-bold leading-tight">
                        {config.advisorName}
                      </h3>
                      <p className="text-xs text-[#FFE8D6] mt-0.5">
                        Insurance Advisor • 2nd Generation Legacy
                      </p>
                      <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-[11px] text-white border border-white/15">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FFE8D6]" />
                        <span>Trusted by {config.stats.familiesHelped} Families</span>
                      </div>
                    </div>
                  </div>

                  <a
                    href="https://www.instagram.com/moneyprabha.wealth?avpt=Zzg3emFpbmJoeHJu"
                    target="_blank"
                    rel="noreferrer"
                    className="absolute -bottom-3 right-4 md:bottom-4 md:right-6 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#FCD9BD] shadow-lg text-xs font-bold text-[#0A2240] hover:text-[#F47B20] transition-colors"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#F47B20]" />
                    @moneyprabha.wealth
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#FFE8D6]/70 text-[#0A2240] text-xs font-semibold mb-2">
                    Advisor Profile
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0A2240]">
                    Meet Vishwajit
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                    "My family has been helping families with insurance for generations. I am continuing that legacy
                    with a commitment to helping people understand insurance better and make informed decisions."
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0A2240] mb-3">
                    My Journey
                  </h3>
                  <div className="grid grid-cols-3 gap-3 sm:gap-4">
                    <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 text-center">
                      <p className="font-heading text-xl sm:text-2xl font-extrabold text-[#0A2240]">
                        {config.stats.yearsExperience}
                      </p>
                      <p className="text-xs text-[#475569] mt-1 font-medium">Years Experience</p>
                    </div>
                    <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 text-center">
                      <p className="font-heading text-xl sm:text-2xl font-extrabold text-[#0A2240]">
                        {config.stats.consultations}
                      </p>
                      <p className="text-xs text-[#475569] mt-1 font-medium">Consultations</p>
                    </div>
                    <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 text-center">
                      <p className="font-heading text-xl sm:text-2xl font-extrabold text-[#F47B20]">
                        {config.stats.googleRating} ★
                      </p>
                      <p className="text-xs text-[#475569] mt-1 font-medium">Google Rating</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#F47B20] mb-3">
                    Family Legacy
                  </h3>
                  <div className="grid grid-cols-3 gap-3 sm:gap-4">
                    <div className="rounded-2xl bg-[#FFE8D6] border border-[#FFE8D6] p-4 text-center">
                      <p className="font-heading text-xl sm:text-2xl font-extrabold text-[#F47B20]">
                        {config.stats.familyLegacyYears}
                      </p>
                      <p className="text-xs text-[#0A2240]/80 mt-1 font-medium">
                        Years Family Legacy
                      </p>
                    </div>
                    <div className="rounded-2xl bg-[#FFE8D6] border border-[#FFE8D6] p-4 text-center">
                      <p className="font-heading text-xl sm:text-2xl font-extrabold text-[#F47B20]">
                        {config.stats.familiesHelped}
                      </p>
                      <p className="text-xs text-[#0A2240]/80 mt-1 font-medium">Families Helped</p>
                    </div>
                    <div className="rounded-2xl bg-[#FFE8D6] border border-[#FFE8D6] p-4 text-center">
                      <p className="font-heading text-xl sm:text-2xl font-extrabold text-[#F47B20]">
                        {config.stats.claimsProcessed}
                      </p>
                      <p className="text-xs text-[#0A2240]/80 mt-1 font-medium">Claim Assistance</p>
                    </div>
                  </div>
                </div>

                {/* Experience, Qualifications & Approved Credentials */}
                <div className="pt-2 border-t border-[#E2E8F0] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#0A2240]">
                      Qualifications &amp; Approved Credentials
                    </h3>
                    <span className="text-[11px] font-medium text-[#F47B20]">
                      {config.qualificationsSummary}
                    </span>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {config.credentials.map((cred) => (
                      <div
                        key={cred.id}
                        className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5"
                      >
                        <p className="text-xs font-bold text-[#0A2240] flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#F47B20] shrink-0" />
                          <span>{cred.label}</span>
                        </p>
                        <p className="text-[11px] text-[#6F7688] mt-1 leading-relaxed">
                          {cred.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* SECTION 4: WHY MONEY PRABHA? – MODERN SIDE-BY-SIDE COMPARISON CARDS */}
        <RevealSection className="py-16 lg:py-22 bg-gradient-to-b from-white via-[#FFFDFB] to-white border-y border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF5ED] border border-[#FCD9BD] text-[#0A2240] text-xs font-semibold mb-3">
                <ShieldCheck className="w-3.5 h-3.5 text-[#F47B20]" />
                The Money Prabha Difference
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0A2240]">
                Why <span className="text-[#F47B20]">{config.advisorName}</span>?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#475569]">
                Not all insurance help is the same.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-7 max-w-5xl mx-auto">
              {[
                {
                  title: 'Advisor vs Agent',
                  rows: [
                    { attr: 'Approach', pos: 'You buy insurance', neg: "You're sold" },
                    { attr: 'Priority', pos: 'Your needs', neg: 'Commission' },
                    { attr: 'Relationship', pos: 'Long-term', neg: 'One-time' },
                    { attr: 'After sale support', pos: 'Always there', neg: 'Gone' },
                  ],
                },
                {
                  title: `${config.advisorName} vs. Policybazaar`,
                  rows: [
                    { attr: 'When you call', pos: 'Same dedicated advisor', neg: 'Random agent' },
                    { attr: 'Claims help', pos: 'We guide you step-by-step', neg: 'Press 1, Press 2 ...' },
                    { attr: 'Your family', pos: 'Calls us directly', neg: 'IVR / AI bots' },
                    { attr: 'Empathy', pos: 'Real person', neg: 'Scripted replies' },
                  ],
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="nyvo-card-clean rounded-3xl overflow-hidden flex flex-col bg-white border border-[#E2E8F0] shadow-sm"
                >
                  <div className="bg-[#FFF5ED] border-b border-[#FCD9BD]/70 px-6 py-4 text-center">
                    <h3 className="font-heading font-extrabold text-base sm:text-lg text-[#0A2240]">
                      {card.title}
                    </h3>
                  </div>

                  <div className="px-6 py-2 divide-y divide-[#E2E8F0]/80">
                    {card.rows.map((row) => (
                      <div key={row.attr} className="py-3.5 space-y-1.5">
                        <p className="text-xs sm:text-sm font-bold text-[#0A2240]">
                          {row.attr}
                        </p>
                        <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                          <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
                            <span>✓</span>
                            <span>{row.pos}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-[#64748B] text-right">
                            <span>✗</span>
                            <span>{row.neg}</span>
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="max-w-3xl mx-auto rounded-2xl bg-gradient-to-r from-[#0A2240] to-[#14365D] px-6 py-5 text-center shadow-md border border-[#0A2240]">
              <p className="italic text-sm sm:text-base text-white/95 leading-relaxed">
                “When something happens to you, what do you want your family to go through? An IVR, or a real person who cares?”
              </p>
            </div>
          </div>
        </RevealSection>

        {/* INSURANCE CATEGORIES (Core Protection Pillars — right after Why Money Prabha?) */}
        <RevealSection id="categories" className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFE8D6]/70 text-[#0A2240] text-xs font-semibold mb-3">
              Core Protection Pillars
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0A2240]">
              Choose the Right Shield for Your Family
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#F47B20]">
              Explore structured health and term life coverage options tailored to your life stage and responsibilities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              data-cursor-card="true"
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="nyvo-card-clean mp-theme-shimmer rounded-3xl p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-[#FFE8D6] border border-[#FFE8D6] flex items-center justify-center text-[#F47B20]">
                    <HeartPulse className="w-7 h-7" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#FFE8D6] text-[#F47B20] text-xs font-semibold border border-[#FFE8D6]">
                    Medical Protection
                  </span>
                </div>

                <h3 className="font-heading text-2xl font-bold text-[#0A2240]">Health Insurance</h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
                  Protect yourself and your family against unexpected medical expenses with suitable health insurance coverage.
                </p>

                <ul className="mt-6 space-y-3">
                  {[
                    'Family Health Insurance',
                    "Parents' Health Insurance",
                    'Senior Citizen Health Insurance',
                    'Individual Health Insurance',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-[#0A2240]">
                      <CheckCircle2 className="w-4 h-4 text-[#F47B20] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                <button
                  onClick={() => {
                    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
                    setActiveGuidePage('health');
                  }}
                  className="w-full sm:w-auto sm:flex-1 py-3 px-4 rounded-xl bg-[#F47B20] hover:bg-[#DC6812] hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] text-white text-sm font-semibold transition-all duration-200 cursor-pointer shadow-xs"
                >
                  Explore Health Plans
                </button>
                <button
                  onClick={() => openBookingModal('Health')}
                  className="w-full sm:w-auto sm:flex-1 py-3 px-4 rounded-xl bg-[#0A2240] hover:bg-[#14365D] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Book a Free Call
                </button>
              </div>
            </motion.div>

            <motion.div
              data-cursor-card="true"
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="nyvo-card-clean mp-theme-shimmer rounded-3xl p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-[#FFE8D6]/60 border border-[#FCD9BD]/50 flex items-center justify-center text-[#0A2240]">
                    <Umbrella className="w-7 h-7" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#FFE8D6]/60 text-[#0A2240] text-xs font-semibold">
                    Income Replacement
                  </span>
                </div>

                <h3 className="font-heading text-2xl font-bold text-[#0A2240]">Term Insurance</h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
                  Secure your family's financial future with suitable life insurance protection.
                </p>

                <ul className="mt-6 space-y-3">
                  {[
                    'Term Insurance Planning',
                    'Life Cover Recommendations',
                    'Family Financial Protection',
                    'Policy Comparison',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-[#0A2240]">
                      <CheckCircle2 className="w-4 h-4 text-[#F47B20] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                <button
                  onClick={() => {
                    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
                    setActiveGuidePage('term');
                  }}
                  className="w-full sm:w-auto sm:flex-1 py-3 px-4 rounded-xl bg-[#F47B20] hover:bg-[#DC6812] hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] text-white text-sm font-semibold transition-all duration-200 cursor-pointer shadow-xs"
                >
                  Explore Term Plans
                </button>
                <button
                  onClick={() => openBookingModal('Term')}
                  className="w-full sm:w-auto sm:flex-1 py-3 px-4 rounded-xl bg-[#0A2240] hover:bg-[#14365D] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Book a Free Call
                </button>
              </div>
            </motion.div>
          </div>
        </RevealSection>

        {/* SECTION 5: REAL PEOPLE. REAL STORIES – 3+2 TESTIMONIALS GRID */}
        <RevealSection className="py-16 lg:py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFE8D6]/75 text-[#0A2240] text-xs font-semibold mb-3">
              Client Experiences
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0A2240]">
              Real people. <span className="text-[#F47B20]">Real stories.</span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#475569]">
              {config.stats.familiesHelped} families trust our guidance. Here’s what some of them say.
            </p>
          </div>

          <div className="hidden md:block space-y-6">
            {(() => {
              const batchStart = reviewBatchIdx * 5;
              const batchItems = VERIFIED_TESTIMONIALS.slice(batchStart, batchStart + 5);
              return (
                <>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {batchItems.slice(0, 3).map((t) => (
                      <div
                        key={t.id}
                        className="nyvo-card-clean mp-theme-shimmer rounded-3xl p-7 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-1 text-amber-500">
                              {[...Array(5)].map((_, idx) => (
                                <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                              ))}
                            </div>
                            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FFE8D6]/60 text-[#0A2240]">
                              {t.policyType}
                            </span>
                          </div>
                          <p className="text-sm text-[#0A2240]/90 leading-relaxed">“{t.feedback}”</p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center gap-3">
                          <UserAvatar id={t.id} name={t.name} initials={t.initials} sizeClass="w-10 h-10" />
                          <div>
                            <p className="text-sm font-bold text-[#0A2240]">
                              {t.name}
                              {t.age ? `, ${t.age}` : ''}
                            </p>
                            <p className="text-xs text-[#475569]">{t.profession}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {batchItems.length > 3 && (
                    <div className="grid lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
                      {batchItems.slice(3, 5).map((t) => (
                        <div
                          key={t.id}
                          className="nyvo-card-clean mp-theme-shimmer rounded-3xl p-7 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center gap-1 text-amber-500">
                                {[...Array(5)].map((_, idx) => (
                                  <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                                ))}
                              </div>
                              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FFE8D6]/60 text-[#0A2240]">
                                {t.policyType}
                              </span>
                            </div>
                            <p className="text-sm text-[#0A2240]/90 leading-relaxed">“{t.feedback}”</p>
                          </div>

                          <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center gap-3">
                            <UserAvatar id={t.id} name={t.name} initials={t.initials} sizeClass="w-10 h-10" />
                            <div>
                              <p className="text-sm font-bold text-[#0A2240]">
                                {t.name}
                                {t.age ? `, ${t.age}` : ''}
                              </p>
                              <p className="text-xs text-[#475569]">{t.profession}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-center gap-2 pt-4">
                    {[0, 1, 2, 3].map((idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setReviewBatchIdx(idx)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                          reviewBatchIdx === idx
                            ? 'bg-[#0A2240] text-white'
                            : 'bg-white border border-[#E2E8F0] text-[#475569] hover:border-[#F47B20]'
                        }`}
                      >
                        {idx * 5 + 1}–{idx * 5 + 5}
                      </button>
                    ))}
                  </div>
                </>
              );
            })()}
          </div>

          <div className="md:hidden">
            {(() => {
              const t = VERIFIED_TESTIMONIALS[activeTestimonialIdx % VERIFIED_TESTIMONIALS.length];
              return (
                <div className="nyvo-card-clean mp-theme-shimmer rounded-3xl p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FFE8D6]/60 text-[#0A2240]">
                      {t.policyType}
                    </span>
                  </div>
                  <p className="text-sm text-[#0A2240]/90 leading-relaxed">“{t.feedback}”</p>
                  <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <UserAvatar id={t.id} name={t.name} initials={t.initials} sizeClass="w-10 h-10" />
                      <div>
                        <p className="text-sm font-bold text-[#0A2240]">
                          {t.name}
                          {t.age ? `, ${t.age}` : ''}
                        </p>
                        <p className="text-xs text-[#475569]">{t.profession}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() =>
                          setActiveTestimonialIdx((prev) =>
                            prev === 0 ? VERIFIED_TESTIMONIALS.length - 1 : prev - 1
                          )
                        }
                        aria-label="Previous testimonial"
                        className="p-2 rounded-xl border border-[#E2E8F0] text-[#0A2240]"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          setActiveTestimonialIdx((prev) =>
                            prev === VERIFIED_TESTIMONIALS.length - 1 ? 0 : prev + 1
                          )
                        }
                        aria-label="Next testimonial"
                        className="p-2 rounded-xl border border-[#E2E8F0] text-[#0A2240]"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </RevealSection>

        {/* INDIVIDUAL ADVISORY SERVICES + DIRECT LEAD GENERATION FORM */}
        <RevealSection id="services" className="py-16 bg-white border-y border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-block px-3 py-1 rounded-full bg-[#FFE8D6]/75 text-[#0A2240] text-xs font-semibold mb-3">
                Advisory Services
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0A2240]">
                Dedicated Insurance &amp; Protection Services
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#F47B20]">
                Explore individual advisory services with direct enquiry and 1:1 consultation links.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ADVISORY_SERVICES.map((srv) => (
                <motion.div
                  key={srv.id}
                  data-cursor-card="true"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="rounded-3xl bg-gradient-to-br from-[#EAF4FF] via-[#C8DFF7]/70 to-[#CBD5E1]/75 border border-[#CBD5E1]/80 p-6 sm:p-7 flex flex-col justify-between hover:shadow-lg transition-all duration-300"
                >
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#FFE8D6]/70 text-[#0A2240] text-[11px] font-bold mb-3">
                      {srv.badge}
                    </span>
                    <h3 className="font-heading text-lg font-bold text-[#0A2240]">
                      {srv.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {srv.description}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {srv.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-start gap-2 text-xs font-medium text-[#0A2240]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#F47B20] shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => jumpToLeadFormWithService(srv.enquiryInterest)}
                      className="text-xs font-bold text-[#F47B20] hover:text-[#0A2240] underline underline-offset-2 cursor-pointer"
                    >
                      Quick Enquiry →
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (srv.enquiryInterest === 'Claim Assistance') {
                          setClaimSubmittedRef(null);
                          setClaimErrors({});
                          setClaimModalOpen(true);
                        } else {
                          openBookingModal(srv.bookingCategory);
                        }
                      }}
                      className="px-3.5 py-2 rounded-xl bg-[#0A2240] hover:bg-[#F47B20] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Book 1:1 Call
                    </button>
                  </div>
                </motion.div>
              ))}

              {/* Dedicated Lead Generation Form Card (Name, Mobile, Email, Service Interest) */}
              <div
                ref={leadFormRef}
                id="lead-form"
                className="nyvo-card-clean rounded-3xl bg-white border border-[#FCD9BD] text-[#0A2240] p-6 sm:p-7 shadow-[0_14px_38px_rgba(10,34,64,0.08)] flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#FFF5ED] border border-[#FCD9BD] text-[#F47B20] text-[11px] font-bold mb-2.5">
                    Request Callback
                  </span>
                  <h3 className="font-heading text-xl font-extrabold text-[#0A2240]">
                    Quick Advisory Enquiry
                  </h3>
                  <p className="text-xs text-[#475569] mt-1">
                    Leave your details and {config.advisorName}’s desk will reach out to assist you.
                  </p>

                  {!leadSubmittedId ? (
                    <form onSubmit={handleQuickLeadSubmit} className="mt-4 space-y-3" noValidate>
                      <div>
                        <input
                          type="text"
                          value={leadForm.fullName}
                          onChange={(e) =>
                            setLeadForm({ ...leadForm, fullName: e.target.value })
                          }
                          placeholder="Full Name *"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm text-[#0A2240] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#F47B20]"
                        />
                        {leadErrors.fullName && (
                          <p className="text-[11px] text-rose-600 mt-1">{leadErrors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <div className="flex">
                          <span className="inline-flex items-center px-3 rounded-l-xl bg-[#FFF5ED] border border-r-0 border-[#E2E8F0] text-xs font-bold text-[#0A2240]">
                            +91
                          </span>
                          <input
                            type="tel"
                            maxLength={10}
                            value={leadForm.mobile}
                            onChange={(e) =>
                              setLeadForm({
                                ...leadForm,
                                mobile: e.target.value.replace(/\D/g, ''),
                              })
                            }
                            placeholder="Mobile Number *"
                            className="w-full px-3.5 py-2.5 rounded-r-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm text-[#0A2240] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#F47B20]"
                          />
                        </div>
                        {leadErrors.mobile && (
                          <p className="text-[11px] text-rose-600 mt-1">{leadErrors.mobile}</p>
                        )}
                      </div>

                      <div>
                        <input
                          type="email"
                          value={leadForm.email}
                          onChange={(e) =>
                            setLeadForm({ ...leadForm, email: e.target.value })
                          }
                          placeholder="Email Address *"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm text-[#0A2240] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#F47B20]"
                        />
                        {leadErrors.email && (
                          <p className="text-[11px] text-rose-600 mt-1">{leadErrors.email}</p>
                        )}
                      </div>

                      <div>
                        <select
                          value={leadForm.serviceInterest}
                          onChange={(e) =>
                            setLeadForm({
                              ...leadForm,
                              serviceInterest: e.target.value as ServiceInterest,
                            })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm font-medium text-[#0A2240] focus:outline-none focus:border-[#F47B20]"
                        >
                          <option value="Health Insurance">Health Insurance</option>
                          <option value="Term Insurance">Term Insurance</option>
                          <option value="Claim Assistance">Claim Assistance</option>
                          <option value="Policy Review">Existing Policy Review</option>
                          <option value="SIP Financial Planning">SIP Financial Planning</option>
                        </select>
                      </div>

                      <button
                        type="submit"
                        className="mp-btn-shine w-full py-3 rounded-xl bg-[#F47B20] hover:bg-[#DC6812] text-white font-bold text-sm transition-colors cursor-pointer shadow-sm"
                      >
                        Submit Enquiry
                      </button>
                    </form>
                  ) : (
                    <div className="mt-5 rounded-2xl bg-[#FFF9F4] border border-[#FCD9BD] p-4 space-y-2.5 text-center">
                      <CheckCircle2 className="w-8 h-8 text-[#F47B20] mx-auto" />
                      <p className="text-xs font-bold text-[#0A2240]">
                        Enquiry Logged: {leadSubmittedId}
                      </p>
                      <p className="text-xs text-[#475569]">
                        Thank you! Your request for <strong className="text-[#0A2240]">{leadForm.serviceInterest}</strong> has been saved to our advisory desk.
                      </p>
                      <button
                        type="button"
                        onClick={() => setLeadSubmittedId(null)}
                        className="text-xs font-semibold text-[#F47B20] underline cursor-pointer"
                      >
                        Send another enquiry
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* =====================================================================
            9. CLAIM SUPPORT SECTION (CLEAN WHITE + NAVY #0A2240 + ORANGE #F47B20)
        ===================================================================== */}
        <RevealSection
          id="claims"
          className="py-16 lg:py-22 nyvo-lavender-band border-y border-[#FCD9BD]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl bg-white border border-[#FCD9BD] p-7 sm:p-10 lg:p-12 shadow-[0_14px_40px_rgba(10,34,64,0.06)] overflow-hidden">
              <div
                className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#F47B20]/8 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF5ED] border border-[#FCD9BD] text-[#0A2240] text-xs font-semibold tracking-wider uppercase mb-4">
                    <ShieldCheck className="w-4 h-4 text-[#F47B20]" />
                    <span>Dedicated Claim Assistance</span>
                  </div>
                  <h2 className="font-heading text-2xl sm:text-4xl lg:text-[40px] font-extrabold leading-[1.16] text-[#0A2240]">
                    Insurance Doesn&apos;t End When You Buy a Policy.{' '}
                    <span className="text-[#F47B20]">We&apos;re Here When You Need Us.</span>
                  </h2>
                  <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#475569] leading-relaxed">
                    Understanding the claims process can be difficult during stressful situations.{' '}
                    <strong className="text-[#0A2240] font-semibold">
                      Get step-by-step guidance and documentation assistance from {config.advisorName} throughout the claim journey.
                    </strong>
                  </p>
                </div>

                {/* Theme-Aligned Claim Support Highlight Box */}
                <div className="lg:col-span-4">
                  <div className="rounded-2xl bg-[#FFF9F4] border border-[#FCD9BD] p-5 sm:p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#0A2240] text-white flex items-center justify-center shrink-0 shadow-xs">
                        <Headphones className="w-5 h-5 text-[#F47B20]" />
                      </div>
                      <div>
                        <p className="font-heading font-bold text-base text-[#0A2240]">
                          End-to-End Claim Guidance
                        </p>
                        <p className="text-xs text-[#F47B20] font-semibold">
                          Cashless • Reimbursement • Escalations
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#FCD9BD]/70 text-center">
                      <div className="rounded-xl bg-white border border-[#E2E8F0] p-3">
                        <p className="font-heading font-extrabold text-lg text-[#F47B20]">
                          {config.stats.claimsProcessed}
                        </p>
                        <p className="text-[11px] text-[#475569]">Claim Assistance</p>
                      </div>
                      <div className="rounded-xl bg-white border border-[#E2E8F0] p-3">
                        <p className="font-heading font-extrabold text-lg text-[#0A2240]">
                          6 Steps
                        </p>
                        <p className="text-[11px] text-[#475569]">Structured Support</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 6 Claim Support Services Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
              {[
                {
                  icon: Hospital,
                  title: '1. Emergency Hospitalisation',
                  bullets: [
                    'Guidance on understanding the cashless claim process.',
                    'Information about pre-authorisation.',
                  ],
                },
                {
                  icon: ShieldCheck,
                  title: '2. Cashless Claims',
                  bullets: [
                    'Assistance with understanding required documents.',
                    'Guidance on communicating with the hospital and insurer.',
                  ],
                },
                {
                  icon: Receipt,
                  title: '3. Reimbursement Claims',
                  bullets: [
                    'Guidance on documentation.',
                    'Assistance in understanding reimbursement procedures.',
                  ],
                },
                {
                  icon: FileWarning,
                  title: '4. Claim Rejection Assistance',
                  bullets: [
                    'Understand the reasons for claim rejection.',
                    'Guidance on grievance and escalation procedures.',
                  ],
                },
                {
                  icon: FolderCheck,
                  title: '5. Claim Documentation',
                  bullets: [
                    'Help customers understand the necessary documents and paperwork.',
                  ],
                },
                {
                  icon: Headphones,
                  title: '6. Claim Follow-up',
                  bullets: [
                    'Guidance on following up with the insurer or TPA.',
                  ],
                },
              ].map((service) => {
                const IconComp = service.icon;
                return (
                  <motion.div
                    key={service.title}
                    data-cursor-card="true"
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="nyvo-card-clean rounded-2xl p-6"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#FFF5ED] border border-[#FCD9BD] text-[#F47B20] flex items-center justify-center mb-4">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#0A2240]">{service.title}</h3>
                    <ul className="mt-3 space-y-2">
                      {service.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-xs sm:text-sm text-[#475569]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F47B20] mt-2 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-10 rounded-2xl bg-white border border-[#FCD9BD] p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xs">
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-sm font-bold text-[#0A2240]">
                  Need guidance with an active or upcoming insurance claim?
                </p>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Note: {config.advisorName} provides procedural guidance and documentation assistance. Final claim
                  approval and settlement decisions are made solely by the respective insurance company in accordance
                  with policy terms and conditions.
                </p>
              </div>
              <button
                onClick={() => {
                  setClaimSubmittedRef(null);
                  setClaimErrors({});
                  setClaimModalOpen(true);
                }}
                className="mp-btn-shine shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F47B20] hover:bg-[#DC6812] text-white font-bold text-sm shadow-sm transition-all cursor-pointer"
              >
                Get Claim Assistance
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </RevealSection>

        {/* FAQ SECTION */}
        <RevealSection id="faq" className="py-16 lg:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFE8D6]/70 text-[#0A2240] text-xs font-semibold mb-3">
              Clear Answers
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0A2240]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="nyvo-card-clean rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left font-heading font-bold text-sm sm:text-base text-[#0A2240] hover:bg-[#F8FAFC] cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#0A2240] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-sm text-[#475569] leading-relaxed border-t border-[#E2E8F0]/70">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </RevealSection>

        {/* SECTION 6: CLARITY CTA CARD (Redesigned Fintech Hero CTA) */}
        <RevealSection className="pb-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-[#102743] via-[#173860] to-[#F47A20] text-white p-7 sm:p-11 lg:p-12 shadow-[0_24px_60px_rgba(16,39,67,0.22)] border border-white/15 overflow-hidden">
            {/* Subtle Radial Lighting & Decorative Orbs */}
            <div className="pointer-events-none absolute -top-24 -right-20 w-72 h-72 rounded-full bg-[#F47A20]/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-white/10 blur-3xl" />

            <div className="relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold tracking-wide text-[#FFE8D6]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#F47A20]" />
                  Unbiased Family Protection Guidance
                </span>

                <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.15] tracking-tight">
                  Your family deserves clarity,{' '}
                  <span className="text-[#FFE8D6]">not confusion.</span>
                </h2>

                <p className="text-sm sm:text-base text-slate-200 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  {config.consultation.durationMinutes} minutes. That’s all it takes to finally understand what you need and why. No sales pitch – just honest guidance.
                </p>

                <div className="pt-1 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <button
                    type="button"
                    onClick={() => openBookingModal()}
                    className="group inline-flex items-center gap-3 px-7 py-4 rounded-2xl bg-white hover:bg-[#FFE8D6] text-[#102743] font-heading font-extrabold text-sm sm:text-base shadow-xl hover:shadow-2xl hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer"
                  >
                    <PhoneCall className="w-4 h-4 text-[#F47A20]" />
                    <span>
                      {config.consultation.isPaid
                        ? `Book Your Call – ${config.consultation.currencySymbol}${config.consultation.feeInr}`
                        : 'Book Your Free Call'}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#F47A20] transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>

                <div className="flex items-center justify-center lg:justify-start gap-2 text-xs text-[#FFE8D6] font-medium pt-1">
                  <CheckCircle2 className="w-4 h-4 text-[#F47A20] shrink-0" />
                  <span>Join {config.stats.familiesHelped} families who found clarity</span>
                </div>
              </div>

              {/* Tasteful Family Protection & Financial Planning Illustration */}
              <div className="lg:col-span-5 hidden sm:block">
                <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-6 shadow-inner">
                  <svg viewBox="0 0 320 210" className="w-full h-auto" fill="none" aria-hidden="true">
                    <rect x="12" y="14" width="296" height="182" rx="18" fill="rgba(16,39,67,0.45)" stroke="rgba(255,255,255,0.16)" />
                    {/* Shield Emblem */}
                    <path d="M160 36l42 16v34c0 28-18 51-42 60-24-9-42-32-42-60V52l42-16z" fill="#F47A20" fillOpacity="0.18" stroke="#FFE8D6" strokeWidth="2.2" />
                    <path d="M146 88l10 10 20-22" stroke="#FFE8D6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    {/* Protection Pillars */}
                    <rect x="34" y="154" width="76" height="24" rx="8" fill="rgba(255,255,255,0.12)" />
                    <text x="72" y="170" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="Inter, sans-serif">Health Cover</text>
                    <rect x="122" y="154" width="76" height="24" rx="8" fill="rgba(244,122,32,0.32)" stroke="rgba(255,232,214,0.4)" />
                    <text x="160" y="170" textAnchor="middle" fill="#FFE8D6" fontSize="10" fontWeight="700" fontFamily="Inter, sans-serif">Term Plan</text>
                    <rect x="210" y="154" width="76" height="24" rx="8" fill="rgba(255,255,255,0.12)" />
                    <text x="248" y="170" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="Inter, sans-serif">Claim Support</text>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* DEDICATED CONTACT US SECTION (Redesigned 2-Column Fintech Layout + Map Preview) */}
        <RevealSection id="contact-section" className="py-12 sm:py-20 bg-[#F8FAFC] border-t border-slate-200/80 overflow-x-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
              {/* Left Column: Heading, Direct Actions & Location Map Preview */}
              <div className="lg:col-span-5 min-w-0 rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-9 shadow-[0_6px_24px_rgba(16,39,67,0.05)] flex flex-col justify-between gap-6 overflow-hidden">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF5ED] border border-[#F47A20]/25 text-[#F47A20] text-xs font-bold">
                    Get in Touch
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#172B46] tracking-tight">
                    Contact {config.advisorName}
                  </h2>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    Reach out directly via phone, WhatsApp, or email, or schedule a 1:1 consultation at your convenience.
                  </p>

                  <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                    <a
                      href={`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
                        `Hello ${config.advisorName}, I would like to enquire about insurance guidance.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#F47A20] hover:bg-[#DC6812] text-white text-sm font-semibold shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                    >
                      <MessageSquare className="w-4 h-4 shrink-0" />
                      <span>Chat on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => openBookingModal()}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#102743] hover:bg-[#1A3B63] text-white text-sm font-semibold shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
                    >
                      <Calendar className="w-4 h-4 text-[#FFE8D6] shrink-0" />
                      <span>Book 1:1 Call</span>
                    </button>
                  </div>
                </div>

                {/* Tasteful Location / Map Preview */}
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(config.businessAddress)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative rounded-2xl bg-[#F8FAFC] border border-slate-200/80 hover:border-[#F47A20]/50 p-4 overflow-hidden transition-all"
                >
                  <div className="flex items-center justify-between gap-3 relative z-10">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-10 h-10 rounded-xl bg-[#102743] text-white flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4 text-[#F47A20]" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#F47A20]">
                          Office Location
                        </p>
                        <p className="text-xs font-bold text-[#172B46] truncate">
                          {config.businessAddress}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#102743] group-hover:text-[#F47A20] inline-flex items-center gap-1 shrink-0 transition-colors">
                      Map
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </a>
              </div>

              {/* Right Column: 4 Premium Contact Cards */}
              <div className="lg:col-span-7 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={`tel:${config.contactPhone.replace(/\s+/g, '')}`}
                  className="group rounded-2xl bg-white border border-slate-200/80 hover:border-[#F47A20]/50 p-6 shadow-[0_2px_10px_rgba(16,39,67,0.04)] hover:shadow-[0_12px_28px_rgba(16,39,67,0.08)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between gap-4"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#FFF5ED] border border-[#F47A20]/20 text-[#F47A20] flex items-center justify-center group-hover:bg-[#F47A20] group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#F47A20]">
                      Phone
                    </p>
                    <p className="font-heading font-bold text-base text-[#172B46] mt-1">
                      {config.contactPhone}
                    </p>
                    <p className="text-xs text-[#64748B] mt-1">{config.officeHours}</p>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${config.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-2xl bg-white border border-slate-200/80 hover:border-[#F47A20]/50 p-6 shadow-[0_2px_10px_rgba(16,39,67,0.04)] hover:shadow-[0_12px_28px_rgba(16,39,67,0.08)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between gap-4"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#F47A20]/10 border border-[#F47A20]/20 text-[#F47A20] flex items-center justify-center group-hover:bg-[#F47A20] group-hover:text-white transition-colors">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#F47A20]">
                      WhatsApp Direct
                    </p>
                    <p className="font-heading font-bold text-base text-[#172B46] mt-1">
                      +{config.whatsappNumber}
                    </p>
                    <p className="text-xs text-[#64748B] mt-1">
                      Instant policy &amp; claim queries
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${config.contactEmail}`}
                  className="group rounded-2xl bg-white border border-slate-200/80 hover:border-[#F47A20]/50 p-6 shadow-[0_2px_10px_rgba(16,39,67,0.04)] hover:shadow-[0_12px_28px_rgba(16,39,67,0.08)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between gap-4"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#102743]/10 border border-[#102743]/15 text-[#102743] flex items-center justify-center group-hover:bg-[#102743] group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#F47A20]">
                      Email Address
                    </p>
                    <p className="font-heading font-bold text-sm sm:text-base text-[#172B46] mt-1 break-all">
                      {config.contactEmail}
                    </p>
                    <p className="text-xs text-[#64748B] mt-1">
                      Share existing policies for review
                    </p>
                  </div>
                </a>

                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(config.businessAddress)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-2xl bg-white border border-slate-200/80 hover:border-[#F47A20]/50 p-6 shadow-[0_2px_10px_rgba(16,39,67,0.04)] hover:shadow-[0_12px_28px_rgba(16,39,67,0.08)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between gap-4"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#102743] text-white flex items-center justify-center group-hover:bg-[#F47A20] transition-colors">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#F47A20]">
                      Business Location
                    </p>
                    <p className="font-heading font-bold text-sm sm:text-base text-[#172B46] mt-1">
                      {config.businessAddress}
                    </p>
                    <p className="text-xs text-[#64748B] mt-1">
                      In-person &amp; video consultations
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </RevealSection>
          </>
        )}
      </main>

      {/* PREMIUM DARK NAVY FOOTER */}
      <footer id="contact" className="bg-[#102743] border-t-2 border-[#F47A20]/60 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 items-start">
            {/* Brand Identity & Social */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src="/moneyprabha-logo.jpg"
                  alt="Money Prabha Logo"
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#F47A20]/60 bg-white shadow-md"
                />
                <div>
                  <span className="font-heading font-extrabold text-xl text-white block leading-tight">
                    {config.advisorName}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#FDBA74]">
                    Insurance &amp; Wealth Advisory
                  </span>
                </div>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{config.tagline}</p>
              <div className="space-y-2 text-xs text-slate-300">
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#F47A20] shrink-0" />
                  <a href={`mailto:${config.contactEmail}`} className="hover:text-[#F47A20] transition-colors">
                    {config.contactEmail}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#F47A20] shrink-0" />
                  <span>{config.businessAddress}</span>
                </p>
              </div>
              <div className="flex items-center gap-2.5 pt-2">
                {[
                  {
                    label: 'Instagram',
                    href: 'https://www.instagram.com/moneyprabha.wealth?avpt=Zzg3emFpbmJoeHJu',
                    icon: (
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                    ),
                  },
                  {
                    label: 'LinkedIn',
                    href: 'https://linkedin.com',
                    icon: (
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                        <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                      </svg>
                    ),
                  },
                  {
                    label: 'YouTube',
                    href: 'https://youtube.com',
                    icon: (
                      <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="currentColor">
                        <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.54 12 3.54 12 3.54s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.54 15.57V8.43L15.82 12l-6.28 3.57z" />
                      </svg>
                    ),
                  },
                  {
                    label: 'Facebook',
                    href: 'https://facebook.com',
                    icon: (
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                      </svg>
                    ),
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-slate-200 hover:bg-[#F47A20] hover:border-[#F47A20] hover:text-white hover:-translate-y-0.5 transition-all"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Research & Guides */}
            <div>
              <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-white mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F47A20]" />
                Research &amp; Guides
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <button
                    onClick={() => openBookingModal()}
                    className="hover:text-[#F47A20] transition-colors cursor-pointer text-left"
                  >
                    1:1 Consultation with Advisor
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => openBookingModal()}
                    className="hover:text-[#F47A20] transition-colors cursor-pointer text-left"
                  >
                    Ask an Expert
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveCategoryModal('Health')}
                    className="hover:text-[#F47A20] transition-colors cursor-pointer text-left"
                  >
                    Health Insurance Guides
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveCategoryModal('Term')}
                    className="hover:text-[#F47A20] transition-colors cursor-pointer text-left"
                  >
                    Term Insurance Guides
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('claims')}
                    className="hover:text-[#F47A20] transition-colors cursor-pointer text-left"
                  >
                    Claim Assistance
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Tools & Company */}
            <div>
              <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-white mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F47A20]" />
                Advisory Tools
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <button
                    onClick={() => openBookingModal('Health')}
                    className="hover:text-[#F47A20] transition-colors cursor-pointer text-left"
                  >
                    Health Insurance
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => openBookingModal('Term')}
                    className="hover:text-[#F47A20] transition-colors cursor-pointer text-left"
                  >
                    Term Insurance
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => openBookingModal('SIP')}
                    className="hover:text-[#F47A20] transition-colors cursor-pointer text-left"
                  >
                    SIP
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('about')}
                    className="hover:text-[#F47A20] transition-colors cursor-pointer text-left"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => openBookingModal()}
                    className="hover:text-[#F47A20] transition-colors cursor-pointer text-left"
                  >
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Advisory Digest / Newsletter UI */}
            <div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-5 space-y-3">
                <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-white flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F47A20]" />
                  Policy &amp; Claim Insights
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Request our latest unbiased insurance checklists directly from the Money Prabha desk.
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const form = e.currentTarget;
                    const emailInput = form.elements.namedItem('footerEmail') as HTMLInputElement | null;
                    const userEmail = emailInput?.value.trim() || '';
                    if (!userEmail) return;
                    void subscribeNewsletterApi(userEmail).catch(() => {});
                    window.location.href = `mailto:${config.contactEmail}?subject=${encodeURIComponent(
                      'Subscribe to Money Prabha Policy Insights'
                    )}&body=${encodeURIComponent(
                      `Please send Money Prabha insurance guides and updates to: ${userEmail}`
                    )}`;
                    form.reset();
                  }}
                  className="space-y-2"
                >
                  <input
                    name="footerEmail"
                    type="email"
                    required
                    placeholder="Enter your email"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-[#F47A20]"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-[#F47A20] hover:bg-[#DC6812] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Subscribe via Email
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Bottom Legal & Copyright Bar */}
          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} <span className="text-white font-semibold">{config.advisorName}</span>. All Rights Reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => setActiveInfoModal('Privacy Policy')}
                className="hover:text-[#F47A20] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <span className="text-[#F47A20]">•</span>
              <button
                onClick={() => setActiveInfoModal('Terms & Conditions')}
                className="hover:text-[#F47A20] transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              <span className="text-[#F47A20]">•</span>
              <button
                onClick={() => setActiveInfoModal('Refunds & Cancellations')}
                className="hover:text-[#F47A20] transition-colors cursor-pointer"
              >
                Refunds &amp; Cancellations
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* LIVE WEBSITE ACTIVITY PILL (Soft light-surface notification rising naturally with website theme) */}
      <AnimatePresence mode="wait">
        {showLiveBookingPill && !bookingOpen && !claimModalOpen && !showConsultPromoModal && (
          <motion.button
            key={`global-live-pill-${liveBookingIdx}`}
            type="button"
            onClick={() => openBookingModal()}
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed left-1/2 -translate-x-1/2 z-40 inline-flex items-center gap-2.5 rounded-full bg-white/95 backdrop-blur-md border border-[#FCD9BD] hover:border-[#F47B20] shadow-[0_8px_24px_rgba(10,34,64,0.10)] px-3.5 sm:px-4 py-2 cursor-pointer transition-colors max-w-[calc(100vw-1.5rem)] ${
              showStickyBookingBar && !stickyBarDismissed ? 'bottom-32 lg:bottom-20' : 'bottom-32 lg:bottom-6'
            }`}
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-[11px] sm:text-xs text-[#475569] truncate">
              <strong className="font-heading font-bold text-[#0A2240]">
                {LIVE_CALL_BOOKINGS[liveBookingIdx].name} from {LIVE_CALL_BOOKINGS[liveBookingIdx].city}
              </strong>{' '}
              booked a call
              <span className="hidden sm:inline text-[#94A3B8]"> • Just now</span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* CENTERED "BOOK A CONSULTATION" PROMO POPUP MODAL */}
      <AnimatePresence>
        {showConsultPromoModal && !bookingOpen && !claimModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2240]/60 backdrop-blur-xs p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="consult-promo-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-[#FCD9BD] overflow-hidden"
            >
              {/* Navy Top Banner */}
              <div className="relative bg-gradient-to-br from-[#0A2240] via-[#102E54] to-[#173E6E] px-6 pt-6 pb-5 text-white">
                <button
                  type="button"
                  onClick={() => {
                    setShowConsultPromoModal(false);
                    setPromoDismissCount((c) => c + 1);
                  }}
                  aria-label="Close consultation popup"
                  className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-3 pr-8">
                  <img
                    src="/moneyprabha-logo.jpg"
                    alt={config.advisorName}
                    className="w-11 h-11 rounded-full object-cover border-2 border-[#FCD9BD] bg-white shrink-0"
                  />
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#FDBA74]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#F47B20]" />
                      100% Unbiased • Zero Spam
                    </span>
                    <h3 id="consult-promo-title" className="font-heading text-lg sm:text-xl font-extrabold leading-tight mt-0.5">
                      Book a Free 1:1 Consultation
                    </h3>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 space-y-5">
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Confused about choosing the right <strong className="text-[#0A2240]">Health</strong>,{' '}
                  <strong className="text-[#0A2240]">Term</strong>, or{' '}
                  <strong className="text-[#0A2240]">SIP</strong> plan? Get clear guidance from{' '}
                  <strong className="text-[#0A2240]">{config.advisorName}</strong> — no sales pressure, plus lifetime claim support.
                </p>

                {/* Quick Topic Selectors */}
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Health', cat: 'Health' as ConsultationCategory, icon: HeartPulse },
                    { label: 'Term Life', cat: 'Term' as ConsultationCategory, icon: Umbrella },
                    { label: 'SIP / Wealth', cat: 'SIP' as ConsultationCategory, icon: TrendingUp },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.cat}
                        type="button"
                        onClick={() => {
                          setShowConsultPromoModal(false);
                          openBookingModal(item.cat);
                        }}
                        className="flex flex-col items-center gap-1.5 p-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#F47B20] hover:bg-[#FFF5ED] text-[#0A2240] transition-all cursor-pointer"
                      >
                        <Icon className="w-4 h-4 text-[#F47B20]" />
                        <span className="text-[11px] font-bold">{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setShowConsultPromoModal(false);
                      openBookingModal();
                    }}
                    className="w-full py-3.5 rounded-xl bg-[#F47B20] hover:bg-[#DC6812] text-white font-heading font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Book Your Free Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowConsultPromoModal(false);
                      setPromoDismissCount((c) => c + 1);
                    }}
                    className="w-full py-1.5 text-xs font-semibold text-[#64748B] hover:text-[#0A2240] transition-colors cursor-pointer"
                  >
                    Maybe later
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MOBILE FIXED BOTTOM CTA BAR (4 Avatars + 100+ calls booked in last 7 days + Book a Free Call) */}
      {!bookingOpen && !claimModalOpen && !showConsultPromoModal && (
        <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-[#FCD9BD] shadow-[0_-8px_28px_rgba(10,34,64,0.12)] px-4 py-2.5 space-y-2">
          <div className="flex items-center justify-center gap-2">
            <div className="flex -space-x-2 shrink-0">
              {[
                { id: 't1', name: 'Rahul Sharma', ini: 'RS' },
                { id: 't2', name: 'Pooja Verma', ini: 'PV' },
                { id: 't3', name: 'Akash Mishra', ini: 'AM' },
                { id: 't4', name: 'Neha Agarwal', ini: 'NA' },
              ].map((u) => (
                <UserAvatar
                  key={u.id}
                  id={u.id}
                  name={u.name}
                  initials={u.ini}
                  sizeClass="w-6 h-6"
                  className="border-2 border-white shadow-2xs"
                />
              ))}
            </div>
            <p className="text-[11px] text-[#475569] leading-tight">
              <strong className="font-heading font-bold text-[#0A2240]">100+</strong> calls booked in last{' '}
              <strong className="font-heading font-bold text-[#0A2240]">7 days</strong>
            </p>
          </div>

          <button
            type="button"
            onClick={() => openBookACallPage()}
            className="w-full py-3 rounded-xl bg-[#F47B20] hover:bg-[#DC6812] text-white font-heading font-bold text-sm shadow-[0_6px_18px_rgba(244,123,32,0.3)] flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <PhoneCall className="w-4 h-4 text-white shrink-0" />
            <span>Book a Free Call</span>
          </button>
        </div>
      )}

      {/* BESHAK-STYLE STICKY BOTTOM CONSULTATION BAR (Desktop) */}
      {showStickyBookingBar && !stickyBarDismissed && !bookingOpen && !claimModalOpen && (
        <div className="hidden lg:block fixed bottom-0 inset-x-0 z-40 bg-gradient-to-r from-[#0A2240] via-[#14365D] to-[#F47B20] text-white shadow-2xl border-t border-[#FFE8D6]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="hidden sm:flex w-10 h-10 rounded-full bg-[#FFE8D6] text-[#0A2240] font-heading font-extrabold text-sm items-center justify-center shrink-0 shadow-xs">
                MP
              </div>
              <p className="text-xs sm:text-sm font-semibold leading-snug">
                Experienced Insurance Advisors ({config.stats.familyLegacyYears} yrs family legacy) help you from purchase to claims.
              </p>
            </div>

            <div className="flex items-center gap-2.5 ml-auto">
              <button
                type="button"
                onClick={() => openBookingModal()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white hover:bg-[#FFE8D6] text-[#0A2240] font-bold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer"
              >
                <Video className="w-4 h-4 text-[#F47B20]" />
                <span>{config.consultation.isPaid ? 'Book a Call' : 'Book a FREE call'}</span>
              </button>

              <a
                href={`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
                  `Hello ${config.advisorName}, I would like to chat about insurance guidance.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/75 hover:bg-white/10 text-white font-bold text-xs sm:text-sm transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat with Us</span>
              </a>

              <button
                type="button"
                onClick={() => setStickyBarDismissed(true)}
                aria-label="Dismiss consultation bar"
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BESHAK-STYLE 3-STEP CONSULTATION BOOKING MODAL */}
      <BeshakBookingModal
        isOpen={bookingOpen}
        initialCategory={bookingPreselectedCategory}
        config={config}
        testimonials={VERIFIED_TESTIMONIALS}
        onClose={closeBookingModal}
        onConfirmBooking={handleConfirmBeshakBooking}
        onSavePartialLead={handleSavePartialLead}
        onOpenInfoModal={(title) => setActiveInfoModal(title)}
      />

      {/* CLAIM ASSISTANCE MODAL */}
      {claimModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2240]/65 backdrop-blur-xs p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg bg-white rounded-3xl border border-[#FCD9BD] mp-soft-card p-6 sm:p-8 shadow-2xl my-auto">
            <button
              onClick={() => setClaimModalOpen(false)}
              aria-label="Close claim assistance form"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#0A2240] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {!claimSubmittedRef ? (
              <>
                <span className="inline-block px-3 py-1 rounded-full bg-[#FFE8D6]/75 text-[#0A2240] text-xs font-semibold mb-2">
                  Claim Guidance Desk
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0A2240]">
                  Request Claim Assistance
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] mt-1">
                  Share your claim details so {config.advisorName} can guide you on documentation and insurer follow-up.
                </p>

                <form onSubmit={handleClaimSubmit} className="mt-5 space-y-3.5" noValidate>
                  <div>
                    <label className="block text-xs font-semibold text-[#0A2240] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={claimForm.fullName}
                      onChange={(e) => setClaimForm({ ...claimForm, fullName: e.target.value })}
                      placeholder="Policyholder or Patient Name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0A2240]"
                    />
                    {claimErrors.fullName && (
                      <p className="text-[11px] text-rose-600 mt-1">{claimErrors.fullName}</p>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-[#0A2240] mb-1">
                        Mobile Number *
                      </label>
                      <div className="flex">
                        <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold text-[#0A2240]">
                          +91
                        </span>
                        <input
                          type="tel"
                          maxLength={10}
                          value={claimForm.mobile}
                          onChange={(e) =>
                            setClaimForm({
                              ...claimForm,
                              mobile: e.target.value.replace(/\D/g, ''),
                            })
                          }
                          placeholder="9876543210"
                          className="w-full px-3.5 py-2.5 rounded-r-xl border border-[#E2E8F0] text-sm text-[#0A2240]"
                        />
                      </div>
                      {claimErrors.mobile && (
                        <p className="text-[11px] text-rose-600 mt-1">{claimErrors.mobile}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#0A2240] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={claimForm.email}
                        onChange={(e) => setClaimForm({ ...claimForm, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0A2240]"
                      />
                      {claimErrors.email && (
                        <p className="text-[11px] text-rose-600 mt-1">{claimErrors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-[#0A2240] mb-1">
                        Insurance Company *
                      </label>
                      <input
                        type="text"
                        value={claimForm.insurer}
                        onChange={(e) => setClaimForm({ ...claimForm, insurer: e.target.value })}
                        placeholder="e.g., HDFC ERGO, Niva Bupa, Star"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0A2240]"
                      />
                      {claimErrors.insurer && (
                        <p className="text-[11px] text-rose-600 mt-1">{claimErrors.insurer}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#0A2240] mb-1">
                        Claim Type *
                      </label>
                      <select
                        value={claimForm.claimType}
                        onChange={(e) => setClaimForm({ ...claimForm, claimType: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0A2240] bg-white"
                      >
                        <option>Emergency Hospitalisation</option>
                        <option>Cashless Hospitalisation</option>
                        <option>Reimbursement Claim</option>
                        <option>Claim Rejection / Query</option>
                        <option>Documentation &amp; Follow-up</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0A2240] mb-1">
                      Description of the Issue *
                    </label>
                    <textarea
                      rows={3}
                      value={claimForm.description}
                      onChange={(e) => setClaimForm({ ...claimForm, description: e.target.value })}
                      placeholder="Briefly describe the hospitalisation date, TPA query, or assistance needed..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0A2240]"
                    />
                    {claimErrors.description && (
                      <p className="text-[11px] text-rose-600 mt-1">{claimErrors.description}</p>
                    )}
                  </div>

                  <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3 text-[11px] text-[#6F7688] space-y-1">
                    <p className="font-semibold text-[#0A2240] flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-[#F47B20]" />
                      Privacy &amp; Advisory Notice
                    </p>
                    <p>
                      Your information is kept strictly confidential and used solely to provide claim process
                      guidance. Claim approval and settlement decisions are made exclusively by the insurer per policy
                      terms.
                    </p>
                  </div>

                  <label className="flex items-start gap-2 text-xs text-[#475569] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={claimForm.consent}
                      onChange={(e) => setClaimForm({ ...claimForm, consent: e.target.checked })}
                      className="mt-0.5"
                    />
                    <span>I have read and understood the privacy notice and claim guidance scope.</span>
                  </label>
                  {claimErrors.consent && (
                    <p className="text-[11px] text-rose-600">{claimErrors.consent}</p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-[#0A2240] hover:bg-[#F47B20] text-white font-semibold text-sm cursor-pointer"
                  >
                    Submit Claim Assistance Request
                  </button>
                </form>
              </>
            ) : (
              <div className="py-6 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#FFE8D6]/75 text-[#F47B20] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#FFE8D6] text-[#0A2240] text-xs font-bold">
                  Enquiry ID: {claimSubmittedRef}
                </span>
                <h3 className="font-heading text-xl font-bold text-[#0A2240]">
                  Claim Assistance Request Logged
                </h3>
                <p className="text-sm text-[#F47B20]">
                  We have recorded your <strong>{claimForm.claimType}</strong> enquiry for{' '}
                  <strong>{claimForm.insurer}</strong>. {config.advisorName}’s desk will reach out on{' '}
                  <strong>+91 {claimForm.mobile}</strong>.
                </p>
                <button
                  onClick={() => {
                    setClaimForm(INITIAL_CLAIM_FORM);
                    setClaimModalOpen(false);
                  }}
                  className="w-full py-3 rounded-xl bg-[#0A2240] text-white text-sm font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}



      {/* EDUCATIONAL INSIGHT / BLOG ARTICLE READER MODAL */}
      {activeInsightArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2240]/65 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={SPRING_SNAPPY}
            className="relative w-full max-w-2xl bg-white rounded-3xl border border-[#FCD9BD] mp-soft-card p-6 sm:p-8 shadow-2xl"
          >
            <button
              onClick={() => setActiveInsightArticle(null)}
              aria-label="Close article"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#0A2240] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-xs mb-2">
              <span className="px-3 py-1 rounded-full bg-[#FFE8D6]/70 text-[#0A2240] font-semibold">
                {activeInsightArticle.category}
              </span>
              <span className="text-[#F47B20]">
                {activeInsightArticle.readTime} • {activeInsightArticle.publishedDate}
              </span>
            </div>

            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0A2240] pr-6">
              {activeInsightArticle.title}
            </h3>
            <p className="mt-3 text-sm text-[#475569] leading-relaxed">
              {activeInsightArticle.summary}
            </p>

            <div className="mt-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0A2240]">
                Key Takeaways from {config.advisorName}
              </p>
              <ul className="space-y-2">
                {activeInsightArticle.keyTakeaways.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0A2240]">
                    <CheckCircle2 className="w-4 h-4 text-[#F47B20] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                onClick={() => {
                  const cat: ConsultationCategory =
                    activeInsightArticle.category === 'Term Insurance'
                      ? 'Term'
                      : activeInsightArticle.category === 'SIP & Planning'
                      ? 'SIP'
                      : 'Health';
                  setActiveInsightArticle(null);
                  openBookingModal(cat);
                }}
                className="flex-1 py-3 rounded-xl bg-[#0A2240] text-white text-sm font-semibold hover:bg-[#F47B20] cursor-pointer"
              >
                Discuss This With {config.advisorName}
              </button>
              <button
                onClick={() => setActiveInsightArticle(null)}
                className="px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm font-semibold text-[#F47B20] cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* MEGA-MENU GUIDE / TOPIC DETAIL MODAL */}
      {selectedGuideTopic && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2240]/65 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={SPRING_SNAPPY}
            className="relative w-full max-w-xl bg-white rounded-3xl border border-[#FCD9BD] mp-soft-card p-6 sm:p-8 shadow-2xl"
          >
            <button
              onClick={() => setSelectedGuideTopic(null)}
              aria-label="Close topic guide"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#0A2240] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="inline-block px-3 py-1 rounded-full bg-[#FFE8D6]/70 text-[#0A2240] text-xs font-semibold mb-2">
              {config.advisorName} Advisory Note
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0A2240] pr-6">
              {selectedGuideTopic.title}
            </h3>
            <p className="mt-3 text-sm text-[#475569] leading-relaxed">
              {selectedGuideTopic.summary}
            </p>

            {selectedGuideTopic.highlights.length > 0 && (
              <ul className="mt-4 space-y-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-4">
                {selectedGuideTopic.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0A2240]">
                    <CheckCircle2 className="w-4 h-4 text-[#F47B20] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {selectedGuideTopic.ctaMode === 'claim' ? (
                <button
                  onClick={() => {
                    setSelectedGuideTopic(null);
                    setClaimSubmittedRef(null);
                    setClaimErrors({});
                    setClaimModalOpen(true);
                  }}
                  className="flex-1 py-3 px-5 rounded-xl bg-[#0A2240] hover:bg-[#F47B20] text-white text-sm font-semibold cursor-pointer"
                >
                  Request Claim Assistance
                </button>
              ) : (
                <button
                  onClick={() => {
                    const cat = selectedGuideTopic.category;
                    setSelectedGuideTopic(null);
                    openBookingModal(cat);
                  }}
                  className="flex-1 py-3 px-5 rounded-xl bg-[#0A2240] hover:bg-[#F47B20] text-white text-sm font-semibold cursor-pointer"
                >
                  Book a 1:1 Consultation
                </button>
              )}
              <button
                onClick={() => setSelectedGuideTopic(null)}
                className="px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm font-semibold text-[#F47B20] cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* INSURANCE CATEGORY GUIDE MODAL */}
      {activeCategoryModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2240]/65 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-xl bg-white rounded-3xl border border-[#FCD9BD] mp-soft-card p-6 sm:p-8 shadow-2xl">
            <button
              onClick={() => setActiveCategoryModal(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#0A2240] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="inline-block px-3 py-1 rounded-full bg-[#FFE8D6]/75 text-[#0A2240] text-xs font-semibold mb-2">
              {activeCategoryModal} Insurance Guide
            </span>
            <h3 className="font-heading text-2xl font-bold text-[#0A2240]">
              {activeCategoryModal === 'Health'
                ? 'What We Evaluate in Health Insurance'
                : 'What We Evaluate in Term Insurance'}
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-[#F47B20]">
              {(activeCategoryModal === 'Health'
                ? [
                    'Room-rent restrictions & proportionate deduction rules',
                    'Pre-existing disease (PED) waiting periods & specific illness clauses',
                    'Restoration benefits, no-claim bonuses, and consumables coverage',
                    'Dedicated policy structuring for parents & senior citizens',
                  ]
                : [
                    'Right life cover calculation based on income, liabilities & dependents',
                    'Optimal policy duration without unnecessary return-of-premium markups',
                    'Relevant riders such as Critical Illness & Accidental Disability',
                    'Accurate medical & lifestyle disclosure to safeguard future claims',
                  ]
              ).map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-[#0A2240]">
                  <CheckCircle2 className="w-4 h-4 text-[#F47B20] shrink-0 mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <button
                onClick={() => {
                  const cat = activeCategoryModal;
                  setActiveCategoryModal(null);
                  openBookingModal(cat);
                }}
                className="flex-1 py-3 rounded-xl bg-[#0A2240] text-white text-sm font-semibold hover:bg-[#F47B20] cursor-pointer"
              >
                Book {activeCategoryModal} Consultation
              </button>
              <button
                onClick={() => setActiveCategoryModal(null)}
                className="px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm font-semibold text-[#F47B20] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER POLICY / LEGAL INFO MODAL */}
      {activeInfoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2240]/65 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg bg-white rounded-3xl border border-[#FCD9BD] mp-soft-card p-6 sm:p-8 shadow-2xl">
            <button
              onClick={() => setActiveInfoModal(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#0A2240] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="font-heading text-xl font-bold text-[#0A2240]">{activeInfoModal}</h3>
            <p className="mt-3 text-sm text-[#475569] leading-relaxed">
              {activeInfoModal === 'Privacy Policy' &&
                `${config.advisorName} respects your privacy. Personal details shared during consultation bookings or claim assistance enquiries are used strictly to schedule advisory calls and provide policy/claim guidance. Your data is never sold to third-party telemarketers.`}
              {activeInfoModal === 'Terms & Conditions' &&
                `Information presented on this website is intended for educational and insurance advisory awareness. Final policy issuance, underwriting, and claim settlement decisions rest solely with the respective insurer under applicable policy terms.`}
              {activeInfoModal === 'Refunds & Cancellations' &&
                `Complimentary consultations carry no fee and may be rescheduled anytime. If paid consultation sessions are enabled, cancellations requested at least 12 hours prior to the scheduled slot are eligible for a full refund or free rescheduling.`}
            </p>
            <button
              onClick={() => setActiveInfoModal(null)}
              className="mt-6 w-full py-2.5 rounded-xl bg-[#0A2240] text-white text-sm font-semibold cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

      </div>
    </>
  );
}
