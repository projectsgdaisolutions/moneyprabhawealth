export interface VisitorProfile {
  fullName: string;
  mobile: string;
  email: string;
  city: string;
}

const STORAGE_KEY = 'money_prabha_visitor_profile_v1';

export function loadVisitorProfile(): VisitorProfile {
  if (typeof window === 'undefined') {
    return { fullName: '', mobile: '', email: '', city: '' };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { fullName: '', mobile: '', email: '', city: '' };
    const parsed = JSON.parse(raw) as Partial<VisitorProfile>;
    return {
      fullName: typeof parsed.fullName === 'string' ? parsed.fullName : '',
      mobile: typeof parsed.mobile === 'string' ? parsed.mobile : '',
      email: typeof parsed.email === 'string' ? parsed.email : '',
      city: typeof parsed.city === 'string' ? parsed.city : '',
    };
  } catch {
    return { fullName: '', mobile: '', email: '', city: '' };
  }
}

export function saveVisitorProfile(partial: Partial<VisitorProfile>): void {
  if (typeof window === 'undefined') return;
  try {
    const current = loadVisitorProfile();
    const next: VisitorProfile = {
      fullName: partial.fullName !== undefined ? partial.fullName : current.fullName,
      mobile: partial.mobile !== undefined ? partial.mobile : current.mobile,
      email: partial.email !== undefined ? partial.email : current.email,
      city: partial.city !== undefined ? partial.city : current.city,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or private mode errors
  }
}
