export type ServiceInterest =
  | 'Health Insurance'
  | 'Term Insurance'
  | 'Claim Assistance'
  | 'SIP Financial Planning'
  | 'Policy Review';

export type EnquiryStatus = 'New' | 'Contacted' | 'Scheduled' | 'Closed';

export interface LeadEnquiry {
  id: string;
  source: 'Quick Lead Form' | 'Consultation Booking' | 'Claim Assistance';
  fullName: string;
  countryCode?: string;
  mobile: string;
  email: string;
  serviceInterest: string;
  preferredLanguages?: string[];
  city?: string;
  preferredDate?: string;
  preferredTimeSlot?: string;
  insurer?: string;
  notes?: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface InsightArticle {
  id: string;
  title: string;
  category: 'Health Insurance' | 'Term Insurance' | 'Claims' | 'SIP & Planning';
  readTime: string;
  publishedDate: string;
  summary: string;
  keyTakeaways: string[];
  featured?: boolean;
}

export interface AdvisorCredentialItem {
  id: string;
  title: string;
  subtitle: string;
  verifiedNote: string;
}
