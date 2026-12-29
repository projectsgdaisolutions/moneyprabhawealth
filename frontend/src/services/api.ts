import type { AdvisorConfig } from '../config/advisorConfig';
import type { InsightArticle, LeadEnquiry } from '../types/advisory';

const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/+$/, '') ||
  'http://localhost:8000';

function getStoredAdminToken(fallbackPasscode?: string): string {
  if (typeof window !== 'undefined') {
    const token = window.sessionStorage.getItem('mp_admin_token');
    if (token) return token;
  }
  return fallbackPasscode || '';
}

async function requestJson<T>(
  path: string,
  options: RequestInit = {},
  adminPasscode?: string
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };
  if (adminPasscode) {
    headers['X-Admin-Passcode'] = adminPasscode;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || `HTTP ${res.status}`);
  }
  return data as T;
}

export async function loginAdminApi(passcode: string): Promise<{ authenticated: boolean; token: string }> {
  return requestJson('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ passcode }),
  });
}

export async function fetchConfigApi(): Promise<Partial<AdvisorConfig> | null> {
  const data = await requestJson<{ config: Partial<AdvisorConfig> | null }>('/api/config');
  return data.config;
}

export async function saveConfigApi(config: AdvisorConfig): Promise<void> {
  await requestJson(
    '/api/config',
    {
      method: 'PUT',
      body: JSON.stringify(config),
    },
    getStoredAdminToken(config.adminPasscode)
  );
}

export async function fetchEnquiriesApi(passcode: string): Promise<LeadEnquiry[]> {
  const data = await requestJson<{ enquiries: LeadEnquiry[] }>(
    '/api/enquiries',
    { method: 'GET' },
    getStoredAdminToken(passcode)
  );
  return data.enquiries || [];
}

export async function savePartialLeadApi(payload: {
  draftId?: string;
  source?: string;
  fullName?: string;
  countryCode?: string;
  mobile?: string;
  email?: string;
  serviceInterest: string;
  preferredLanguages?: string[];
  city?: string;
  notes?: string;
}): Promise<string | undefined> {
  const data = await requestJson<{ draftId?: string }>('/api/enquiries/partial', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return data.draftId;
}

export async function createEnquiryApi(payload: {
  draftId?: string;
  source: LeadEnquiry['source'];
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
}): Promise<{ id: string; status: string }> {
  return requestJson('/api/enquiries', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateEnquiryApi(
  id: string,
  patch: { status?: LeadEnquiry['status']; notes?: string },
  passcode: string
): Promise<void> {
  await requestJson(
    `/api/enquiries/${encodeURIComponent(id)}`,
    {
      method: 'PATCH',
      body: JSON.stringify(patch),
    },
    getStoredAdminToken(passcode)
  );
}

export async function deleteEnquiryApi(id: string, passcode: string): Promise<void> {
  await requestJson(
    `/api/enquiries/${encodeURIComponent(id)}`,
    { method: 'DELETE' },
    getStoredAdminToken(passcode)
  );
}

export async function fetchInsightsApi(): Promise<InsightArticle[]> {
  const data = await requestJson<{ insights: InsightArticle[] }>('/api/insights');
  return data.insights || [];
}

export async function createInsightApi(article: InsightArticle, passcode: string): Promise<void> {
  await requestJson(
    '/api/insights',
    {
      method: 'POST',
      body: JSON.stringify(article),
    },
    getStoredAdminToken(passcode)
  );
}

export async function subscribeNewsletterApi(email: string): Promise<void> {
  await requestJson('/api/newsletter/subscribe', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}
