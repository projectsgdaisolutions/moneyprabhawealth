export interface AdvisorStats {
  yearsExperience: string;
  consultations: string;
  googleRating: string;
  familyLegacyYears: string;
  familiesHelped: string;
  claimsProcessed: string;
}

export interface ConsultationPricingConfig {
  isPaid: boolean;
  feeInr: number;
  durationMinutes: number;
  currencySymbol: string;
  paymentProviderLabel: string;
}

export interface AdvisorCredential {
  id: string;
  label: string;
  detail: string;
}

export interface AdvisorConfig {
  advisorName: string;
  tagline: string;
  contactEmail: string;
  contactPhone: string;
  whatsappNumber: string;
  businessAddress: string;
  officeHours: string;
  qualificationsSummary: string;
  credentialsNote: string;
  credentials: AdvisorCredential[];
  adminPasscode: string;
  demoMode: boolean;
  stats: AdvisorStats;
  consultation: ConsultationPricingConfig;
}

export const INITIAL_ADVISOR_CONFIG: AdvisorConfig = {
  advisorName: 'Money Prabha',
  tagline: 'Helping Families Make Better Insurance Decisions.',
  contactEmail: 'advisory@moneyprabha.in',
  contactPhone: '+91 98200 45120',
  whatsappNumber: '919820045120',
  businessAddress: 'Mumbai, Maharashtra • Pan-India Virtual Consultations',
  officeHours: 'Mon – Sat, 10:00 AM – 7:00 PM IST',
  qualificationsSummary:
    '2nd-Generation Insurance Practitioner • 6+ Years Dedicated Advisory Experience • 15+ Years Family Insurance Legacy',
  credentialsNote:
    'Verified business registration & regulatory license numbers can be updated directly from the Admin Dashboard once approved.',
  credentials: [
    {
      id: 'cred-1',
      label: '15+ Years Family Legacy',
      detail: 'Multi-generational family commitment to ethical insurance guidance and client servicing.',
    },
    {
      id: 'cred-2',
      label: '1500+ Families Helped',
      detail: 'Personalised health, term life, and family protection planning across India.',
    },
    {
      id: 'cred-3',
      label: '500+ Claim Assistance',
      detail: 'Hands-on procedural & documentation support across cashless and reimbursement claims.',
    },
  ],
  adminPasscode: 'moneyprabha2026',
  demoMode: true,
  stats: {
    yearsExperience: '6+',
    consultations: '1000+',
    googleRating: '4.9',
    familyLegacyYears: '15+',
    familiesHelped: '1500+',
    claimsProcessed: '500+',
  },
  consultation: {
    isPaid: false,
    feeInr: 499,
    durationMinutes: 30,
    currencySymbol: '₹',
    paymentProviderLabel: 'Razorpay Secure Checkout',
  },
};
