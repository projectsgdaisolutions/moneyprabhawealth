import React, { useState, useEffect } from 'react';
import { loginAdminApi } from '../services/api';
import {
  Users,
  Settings,
  Lock,
  LogOut,
  Search,
  Trash2,
  Plus,
  ArrowLeft,
  SlidersHorizontal,
  BookOpen,
  MessageSquare,
  Download,
  Award,
  BarChart3,
  PieChart,
  TrendingUp,
  CheckCircle2,
  Table as TableIcon,
  ShieldAlert,
  CalendarCheck,
  ArrowRightLeft,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Check,
  X,
  Menu,
  Sun,
  Moon,
  Bell,
  Activity,
  FileText,
  LayoutGrid,
  Globe,
  ChevronDown,
  RefreshCw,
} from 'lucide-react';
import {
  ActivityTrendChart,
  UserManagementPanel,
  MonitoringLogsPanel,
  ReportsExportPanel,
  NotificationsSettingsCard,
  AdminEmptyState,
  AdminDashboardSkeleton,
  INITIAL_ADMIN_USERS,
  INITIAL_MONITORING_LOGS,
  type AdminManagedUser,
  type NotificationSettingsState,
} from './AdminAdvancedPanels';
import type { AdvisorConfig, AdvisorStats } from '../config/advisorConfig';
import type {
  EnquiryStatus,
  InsightArticle,
  LeadEnquiry,
} from '../types/advisory';

interface AdminDashboardProps {
  config: AdvisorConfig;
  onUpdateConfig: (next: AdvisorConfig) => void;
  onResetConfig: () => void;
  enquiries: LeadEnquiry[];
  onUpdateEnquiryStatus: (id: string, status: EnquiryStatus) => void;
  onAddEnquiry?: (entry: LeadEnquiry) => void;
  onUpdateEnquiry?: (id: string, patch: Partial<LeadEnquiry>) => void;
  onDeleteEnquiry: (id: string) => void;
  insights: InsightArticle[];
  onAddInsight: (article: InsightArticle) => void;
  onDeleteInsight: (id: string) => void;
  onExitAdmin: () => void;
}

const BOARD_COLUMNS: { status: EnquiryStatus; label: string; badgeClass: string }[] = [
  { status: 'New', label: 'New', badgeClass: 'bg-amber-100 text-amber-900 border-amber-200' },
  { status: 'Contacted', label: 'In Progress', badgeClass: 'bg-blue-100 text-blue-900 border-blue-200' },
  { status: 'Scheduled', label: 'Scheduled', badgeClass: 'bg-[#FFE8D6]/75 text-[#10233E] border-[#FFE8D6]' },
  { status: 'Closed', label: 'Closed', badgeClass: 'bg-slate-200 text-slate-800 border-slate-300' },
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  config,
  onUpdateConfig,
  onResetConfig,
  enquiries,
  onUpdateEnquiryStatus,
  onAddEnquiry,
  onUpdateEnquiry,
  onDeleteEnquiry,
  insights,
  onAddInsight,
  onDeleteInsight,
  onExitAdmin,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<
    'enquiries' | 'users' | 'monitoring' | 'reports' | 'insights' | 'profile' | 'settings'
  >('enquiries');

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('mp_admin_theme_v1') === 'dark';
    } catch {
      return false;
    }
  });
  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('mp_admin_theme_v1', next ? 'dark' : 'light');
      } catch {
        // ignore
      }
      return next;
    });
  };

  const [managedUsers, setManagedUsers] = useState<AdminManagedUser[]>(() => {
    try {
      const saved = localStorage.getItem('mp_admin_users_v1');
      return saved ? JSON.parse(saved) : INITIAL_ADMIN_USERS;
    } catch {
      return INITIAL_ADMIN_USERS;
    }
  });
  const updateManagedUsers = (next: AdminManagedUser[]) => {
    setManagedUsers(next);
    try {
      localStorage.setItem('mp_admin_users_v1', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const [monitoringLogs] = useState(INITIAL_MONITORING_LOGS);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [notifSettings, setNotifSettings] = useState<NotificationSettingsState>(() => {
    try {
      const saved = localStorage.getItem('mp_admin_notifs_v1');
      return saved
        ? JSON.parse(saved)
        : {
            failedApiAlerts: true,
            newUserNotifications: true,
            systemHealthAlerts: true,
            reportSchedule: 'Weekly',
            scheduleEmail: 'advisory@moneyprabha.in',
          };
    } catch {
      return {
        failedApiAlerts: true,
        newUserNotifications: true,
        systemHealthAlerts: true,
        reportSchedule: 'Weekly',
        scheduleEmail: 'advisory@moneyprabha.in',
      };
    }
  });
  const updateNotifSettings = (next: NotificationSettingsState) => {
    setNotifSettings(next);
    try {
      localStorage.setItem('mp_admin_notifs_v1', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  // Single Board Focus vs Unified Table view inside Enquiries
  const [viewMode, setViewMode] = useState<'advisory-only' | 'claims-only' | 'table'>('table');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarSearch, setSidebarSearch] = useState('');
  const [openSubmenus, setOpenSubmenus] = useState<Record<'users' | 'reports' | 'settings', boolean>>({
    users: false,
    reports: false,
    settings: false,
  });
  const [activeNavKey, setActiveNavKey] = useState<string>('dashboard');
  const [usersSubView, setUsersSubView] = useState<'all' | 'roles' | 'activity'>('all');
  const [reportsSubView, setReportsSubView] = useState<'all' | 'export' | 'pdf' | 'scheduled'>('export');
  const [settingsSubView, setSettingsSubView] = useState<'all' | 'alerts' | 'security' | 'stats'>('alerts');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(true);

  useEffect(() => {
    const t = window.setTimeout(() => setIsRefreshing(false), 260);
    return () => window.clearTimeout(t);
  }, []);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 2800);
  };

  const triggerRefresh = () => {
    setIsRefreshing(true);
    window.setTimeout(() => {
      setIsRefreshing(false);
      triggerToast('Dashboard data refreshed');
    }, 320);
  };
  const [selectedEnquiryId, setSelectedEnquiryId] = useState<string | null>(null);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverKey, setDragOverKey] = useState<string | null>(null);

  // Quick Add Entry Modal / Panel
  const [showAddEntry, setShowAddEntry] = useState(false);
  const [newEntryBoard, setNewEntryBoard] = useState<'advisory' | 'claim'>('advisory');
  const [newEntryName, setNewEntryName] = useState('');
  const [newEntryMobile, setNewEntryMobile] = useState('');
  const [newEntryEmail, setNewEntryEmail] = useState('');
  const [newEntryService, setNewEntryService] = useState('Health Insurance');
  const [newEntryNotes, setNewEntryNotes] = useState('');

  // Inline Note Editing
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editingNoteDraft, setEditingNoteDraft] = useState('');

  // Filters
  const [statusFilter, setStatusFilter] = useState<'All' | EnquiryStatus>('All');
  const [sourceFilter, setSourceFilter] = useState<string>('All');
  const [serviceFilter, setServiceFilter] = useState<string>('All');
  const [priorityFilter, setPriorityFilter] = useState<'All' | 'High' | 'Medium' | 'Standard'>('All');
  const [cityFilter, setCityFilter] = useState<string>('All');
  const [dateFromFilter, setDateFromFilter] = useState<string>('');
  const [dateToFilter, setDateToFilter] = useState<string>('');
  const [notesFilter, setNotesFilter] = useState<'All' | 'WithNotes' | 'NeedsNotes'>('All');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'name' | 'priority'>('newest');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAnalytics, setShowAnalytics] = useState(true);
  const [hoveredDonutStatus, setHoveredDonutStatus] = useState<EnquiryStatus | null>(null);

  const resetAllFilters = () => {
    setStatusFilter('All');
    setSourceFilter('All');
    setServiceFilter('All');
    setPriorityFilter('All');
    setCityFilter('All');
    setDateFromFilter('');
    setDateToFilter('');
    setNotesFilter('All');
    setSortBy('newest');
    setSearchTerm('');
  };

  // New Insight Form
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] =
    useState<InsightArticle['category']>('Health Insurance');
  const [newReadTime, setNewReadTime] = useState('4 min read');
  const [newSummary, setNewSummary] = useState('');
  const [newTakeaway1, setNewTakeaway1] = useState('');
  const [newTakeaway2, setNewTakeaway2] = useState('');
  const [insightSavedNotice, setInsightSavedNotice] = useState(false);

  // New Credential item
  const [newCredLabel, setNewCredLabel] = useState('');
  const [newCredDetail, setNewCredDetail] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const entered = passcodeInput.trim();
    try {
      const res = await loginAdminApi(entered);
      if (res.authenticated) {
        window.sessionStorage.setItem('mp_admin_token', res.token);
        setIsAuthenticated(true);
        setAuthError('');
        return;
      }
    } catch {
      // Fallback to local passcode check if PHP server is offline
      if (entered === config.adminPasscode) {
        window.sessionStorage.setItem('mp_admin_token', entered);
        setIsAuthenticated(true);
        setAuthError('');
        return;
      }
    }
    setAuthError('Invalid admin passcode. Use the demo passcode shown below.');
  };

  const handleCreateInsight = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSummary.trim()) return;
    const takeaways = [newTakeaway1, newTakeaway2]
      .map((t) => t.trim())
      .filter(Boolean);
    onAddInsight({
      id: `blog-${Date.now()}`,
      title: newTitle.trim(),
      category: newCategory,
      readTime: newReadTime.trim() || '4 min read',
      publishedDate: 'December 2026',
      summary: newSummary.trim(),
      keyTakeaways:
        takeaways.length > 0
          ? takeaways
          : ['Review policy clauses carefully with Money Prabha before committing.'],
    });
    setNewTitle('');
    setNewSummary('');
    setNewTakeaway1('');
    setNewTakeaway2('');
    setInsightSavedNotice(true);
    setTimeout(() => setInsightSavedNotice(false), 3000);
  };

  const handleExportCsv = () => {
    const headers = [
      'ID',
      'Board',
      'Source',
      'Full Name',
      'Mobile',
      'Email',
      'Service Interest',
      'Languages',
      'City',
      'Preferred Date',
      'Time Slot',
      'Status',
      'Created At',
    ];
    const rows = enquiries.map((e) => [
      e.id,
      e.source === 'Claim Assistance' ? 'Claims Board' : 'Advisory Board',
      e.source,
      `"${e.fullName.replace(/"/g, '""')}"`,
      `${e.countryCode || '+91'} ${e.mobile}`,
      e.email,
      `"${e.serviceInterest}"`,
      `"${(e.preferredLanguages || []).join(', ')}"`,
      `"${e.city || ''}"`,
      e.preferredDate || '',
      `"${e.preferredTimeSlot || ''}"`,
      e.status,
      e.createdAt,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `money-prabha-enquiries-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getEnquiryPriority = (item: LeadEnquiry): 'High' | 'Medium' | 'Standard' => {
    if (item.source === 'Claim Assistance' || item.status === 'New') return 'High';
    if (item.status === 'Scheduled') return 'Medium';
    return 'Standard';
  };

  const uniqueCities = Array.from(
    new Set(enquiries.map((e) => (e.city ?? '').trim()).filter(Boolean))
  ).sort();

  const matchesSearchAndStatus = (item: LeadEnquiry) => {
    const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
    const matchesService =
      serviceFilter === 'All' ||
      item.serviceInterest.toLowerCase().includes(serviceFilter.toLowerCase());
    const matchesPriority =
      priorityFilter === 'All' || getEnquiryPriority(item) === priorityFilter;
    const matchesCity =
      cityFilter === 'All' || (item.city ?? '').trim().toLowerCase() === cityFilter.toLowerCase();
    const matchesNotes =
      notesFilter === 'All' ||
      (notesFilter === 'WithNotes' ? Boolean(item.notes?.trim()) : !item.notes?.trim());
    const itemDate = (item.preferredDate || item.createdAt || '').slice(0, 10);
    const matchesDateFrom = !dateFromFilter || !itemDate || itemDate >= dateFromFilter;
    const matchesDateTo = !dateToFilter || !itemDate || itemDate <= dateToFilter;
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.fullName.toLowerCase().includes(q) ||
      item.mobile.includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.serviceInterest.toLowerCase().includes(q) ||
      (item.city ?? '').toLowerCase().includes(q) ||
      (item.notes ?? '').toLowerCase().includes(q) ||
      item.id.toLowerCase().includes(q);
    return (
      matchesStatus &&
      matchesService &&
      matchesPriority &&
      matchesCity &&
      matchesNotes &&
      matchesDateFrom &&
      matchesDateTo &&
      matchesSearch
    );
  };

  const sortEnquiries = (list: LeadEnquiry[]) => {
    const copy = [...list];
    if (sortBy === 'name') {
      return copy.sort((a, b) => a.fullName.localeCompare(b.fullName));
    }
    if (sortBy === 'priority') {
      const rank = { High: 0, Medium: 1, Standard: 2 };
      return copy.sort((a, b) => rank[getEnquiryPriority(a)] - rank[getEnquiryPriority(b)]);
    }
    if (sortBy === 'oldest') {
      return copy.reverse();
    }
    return copy;
  };

  // Live Analytics Computations
  const closedCount = enquiries.filter((e) => e.status === 'Closed').length;
  const contactedCount = enquiries.filter((e) => e.status === 'Contacted').length;
  const newStatusCount = enquiries.filter((e) => e.status === 'New').length;
  const scheduledStatusCount = enquiries.filter((e) => e.status === 'Scheduled').length;
  const conversionPct = enquiries.length > 0 ? Math.round((closedCount / enquiries.length) * 100) : 0;

  const serviceBuckets = [
    { key: 'Health Insurance', label: 'Health Insurance', color: '#F47B20' },
    { key: 'Term Insurance', label: 'Term Insurance', color: '#0A2240' },
    { key: 'Investment/SIP', label: 'Investment / SIP', color: '#FB923C' },
    { key: 'Claim Assistance', label: 'Claim Assistance', color: '#E11D48' },
    { key: 'Policy Review', label: 'Policy Review', color: '#14365D' },
  ].map((b) => {
    const count = enquiries.filter((e) =>
      e.serviceInterest.toLowerCase().includes(b.key.toLowerCase()) ||
      (b.key === 'Investment/SIP' && e.serviceInterest.toLowerCase().includes('sip'))
    ).length;
    return { ...b, count };
  });
  const maxServiceCount = Math.max(1, ...serviceBuckets.map((b) => b.count));

  const statusBuckets: { status: EnquiryStatus; label: string; count: number; color: string }[] = [
    { status: 'New', label: 'New', count: newStatusCount, color: '#F47B20' },
    { status: 'Contacted', label: 'In Progress', count: contactedCount, color: '#F59E0B' },
    { status: 'Scheduled', label: 'Scheduled', count: scheduledStatusCount, color: '#0A2240' },
    { status: 'Closed', label: 'Closed', count: closedCount, color: '#10B981' },
  ];
  const totalForDonut = Math.max(1, enquiries.length);

  const advisoryBoardItems = sortEnquiries(
    enquiries.filter(
      (item) =>
        item.source !== 'Claim Assistance' &&
        (sourceFilter === 'All' || item.source === sourceFilter) &&
        matchesSearchAndStatus(item)
    )
  );
  const claimsBoardItems = sortEnquiries(
    enquiries.filter(
      (item) =>
        item.source === 'Claim Assistance' &&
        (sourceFilter === 'All' || item.source === sourceFilter) &&
        matchesSearchAndStatus(item)
    )
  );

  const filteredTableEnquiries = sortEnquiries(
    enquiries.filter(
      (item) =>
        (sourceFilter === 'All' || item.source === sourceFilter) &&
        matchesSearchAndStatus(item)
    )
  );

  const updateStat = (key: keyof AdvisorStats, val: string) => {
    onUpdateConfig({
      ...config,
      stats: { ...config.stats, [key]: val },
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl border border-[#E2E8F0] p-8 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <button
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:text-[#10233E] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Website
            </button>
            <span className="px-2.5 py-1 rounded-full bg-[#FFE8D6]/70 text-[#10233E] text-[11px] font-bold">
              Advisor Admin Portal
            </span>
          </div>

          <div className="text-center space-y-2 pt-2">
            <div className="w-14 h-14 rounded-2xl bg-[#10233E] text-white flex items-center justify-center mx-auto shadow-md">
              <Lock className="w-6 h-6 text-[#FFE8D6]" />
            </div>
            <h1 className="font-heading text-2xl font-bold text-[#10233E]">
              {config.advisorName} — Admin Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-[#475569]">
              Dual-board management for advisory leads, 1:1 consultations, claim requests, credentials, and insights.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#10233E] mb-1.5">
                Admin Access Passcode
              </label>
              <input
                type="password"
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder="Enter admin passcode"
                className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-[#10233E] focus:outline-none focus:border-[#10233E]"
                autoFocus
              />
              {authError && (
                <p className="text-xs text-rose-600 mt-1.5">{authError}</p>
              )}
            </div>

            <div className="rounded-xl bg-[#FFE8D6] border border-[#FFE8D6] px-3.5 py-2.5 flex items-center justify-between text-xs">
              <span className="text-[#10233E]">
                Demo Passcode: <strong className="font-mono">{config.adminPasscode}</strong>
              </span>
              <button
                type="button"
                onClick={() => setPasscodeInput(config.adminPasscode)}
                className="text-[#1D4ED8] font-bold underline cursor-pointer"
              >
                Auto-fill
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#10233E] hover:bg-[#1D4ED8] text-white font-semibold text-sm shadow-md transition-colors cursor-pointer"
            >
              Sign In to Admin Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  const newCount = enquiries.filter((e) => e.status === 'New').length;
  const scheduledCount = enquiries.filter((e) => e.status === 'Scheduled').length;
  const claimCount = enquiries.filter((e) => e.source === 'Claim Assistance').length;
  const advisoryCount = enquiries.filter((e) => e.source !== 'Claim Assistance').length;

  const STATUS_ORDER: EnquiryStatus[] = ['New', 'Contacted', 'Scheduled', 'Closed'];

  const handleCreateManualEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEntryName.trim() || !newEntryMobile.trim() || !onAddEnquiry) return;
    const isClaim = newEntryBoard === 'claim';
    const refId = isClaim
      ? `CLM-${Math.floor(10000 + Math.random() * 90000)}`
      : `MP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    onAddEnquiry({
      id: refId,
      source: isClaim ? 'Claim Assistance' : 'Consultation Booking',
      fullName: newEntryName.trim(),
      countryCode: '+91',
      mobile: newEntryMobile.replace(/\D/g, ''),
      email: newEntryEmail.trim() || 'client@example.com',
      serviceInterest: newEntryService,
      notes: newEntryNotes.trim() || undefined,
      status: 'New',
      createdAt: new Date().toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
    setNewEntryName('');
    setNewEntryMobile('');
    setNewEntryEmail('');
    setNewEntryNotes('');
    setShowAddEntry(false);
  };

  const renderEnquiryCard = (enq: LeadEnquiry, isClaimCard: boolean) => {
    const statusIdx = STATUS_ORDER.indexOf(enq.status);
    const prevStatus = statusIdx > 0 ? STATUS_ORDER[statusIdx - 1] : null;
    const nextStatus = statusIdx < STATUS_ORDER.length - 1 ? STATUS_ORDER[statusIdx + 1] : null;
    const isEditingThisNote = editingNoteId === enq.id;

    return (
      <div
        key={enq.id}
        id={`enq-card-${enq.id}`}
        draggable
        onDragStart={() => setDraggedId(enq.id)}
        onDragEnd={() => {
          setDraggedId(null);
          setDragOverKey(null);
        }}
        className={`rounded-2xl border p-4 shadow-2xs transition-all space-y-2.5 cursor-grab active:cursor-grabbing ${
          draggedId === enq.id ? 'opacity-50 scale-[0.98]' : ''
        } ${
          selectedEnquiryId === enq.id ? 'ring-2 ring-[#F47B20] border-[#F47B20]' : ''
        } ${
          isClaimCard
            ? 'bg-white border-rose-200/80 hover:border-rose-300'
            : 'bg-white border-[#E2E8F0] hover:border-[#93C5FD]'
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] font-bold text-[#10233E]">{enq.id}</span>
            <span
              className={`ml-2 inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                isClaimCard
                  ? 'bg-rose-100 text-rose-800'
                  : enq.source === 'Consultation Booking'
                  ? 'bg-[#FFE8D6] text-[#10233E]'
                  : 'bg-[#FFE8D6]/75 text-[#10233E]'
              }`}
            >
              {enq.source}
            </span>
          </div>
          <div className="flex items-center gap-1">
            {onUpdateEnquiry && (
              <button
                type="button"
                onClick={() =>
                  onUpdateEnquiry(enq.id, {
                    source: isClaimCard ? 'Consultation Booking' : 'Claim Assistance',
                  })
                }
                title={isClaimCard ? 'Move to Board 1 (Advisory)' : 'Move to Board 2 (Claim Desk)'}
                className="p-1.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#10233E] hover:bg-[#FFE8D6] transition-colors cursor-pointer"
              >
                <ArrowRightLeft className="w-3.5 h-3.5" />
              </button>
            )}
            <a
              href={`https://wa.me/91${enq.mobile}?text=${encodeURIComponent(
                `Hello ${enq.fullName}, this is Money Prabha's Insurance Advisory regarding your ${enq.serviceInterest} enquiry (${enq.id}).`
              )}`}
              target="_blank"
              rel="noreferrer"
              title="Reply on WhatsApp"
              className="p-1.5 rounded-lg bg-[#FFE8D6] text-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => onDeleteEnquiry(enq.id)}
              title="Delete item"
              className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#112440] to-[#264673] text-white text-[11px] font-bold flex items-center justify-center shrink-0 shadow-xs">
            {enq.fullName
              .split(' ')
              .map((w) => w[0])
              .slice(0, 2)
              .join('')
              .toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <p className="font-heading font-bold text-sm text-[#112440] truncate">{enq.fullName}</p>
              <span
                className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold shrink-0 ${
                  isClaimCard || enq.status === 'New'
                    ? 'bg-rose-50 text-rose-700 border border-rose-200/70'
                    : enq.status === 'Scheduled'
                    ? 'bg-amber-50 text-amber-700 border border-amber-200/70'
                    : 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isClaimCard || enq.status === 'New'
                      ? 'bg-rose-500'
                      : enq.status === 'Scheduled'
                      ? 'bg-amber-500'
                      : 'bg-emerald-500'
                  }`}
                />
                {isClaimCard || enq.status === 'New' ? 'High' : enq.status === 'Scheduled' ? 'Medium' : 'Standard'}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 truncate">
              {enq.countryCode || '+91'} {enq.mobile} • {enq.email}
            </p>
          </div>
        </div>

        <div className="text-xs">
          <span className="font-semibold text-[#10233E]">{enq.serviceInterest}</span>
          {enq.preferredLanguages && enq.preferredLanguages.length > 0 && (
            <span className="text-[#475569]"> • {enq.preferredLanguages.join(', ')}</span>
          )}
          {enq.city && <span className="text-[#1D4ED8]"> • {enq.city}</span>}
          {enq.insurer && (
            <p className="text-[11px] font-medium text-rose-700 mt-0.5">
              Insurer: {enq.insurer}
            </p>
          )}
        </div>

        {enq.preferredDate && (
          <p className="text-[11px] font-semibold text-[#1D4ED8] bg-[#FFE8D6] border border-[#FFE8D6] rounded-lg px-2.5 py-1">
            {enq.preferredDate} • {enq.preferredTimeSlot}
          </p>
        )}

        {isEditingThisNote ? (
          <div className="space-y-1.5">
            <textarea
              rows={2}
              value={editingNoteDraft}
              onChange={(e) => setEditingNoteDraft(e.target.value)}
              placeholder="Add internal advisor note..."
              className="w-full text-[11px] text-[#10233E] bg-[#F8FAFC] border border-[#F47B20] rounded-lg p-2 focus:outline-none"
            />
            <div className="flex items-center justify-end gap-1.5">
              <button
                type="button"
                onClick={() => setEditingNoteId(null)}
                className="px-2 py-1 rounded-md border border-[#E2E8F0] text-[10px] font-semibold text-[#475569] cursor-pointer"
              >
                <X className="w-3 h-3 inline" /> Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onUpdateEnquiry?.(enq.id, { notes: editingNoteDraft.trim() || undefined });
                  setEditingNoteId(null);
                }}
                className="px-2 py-1 rounded-md bg-[#10233E] text-white text-[10px] font-semibold cursor-pointer"
              >
                <Check className="w-3 h-3 inline" /> Save
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-start justify-between gap-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-2">
            <p className="text-[11px] text-[#6F7688] line-clamp-2">
              {enq.notes || 'No advisor notes yet.'}
            </p>
            {onUpdateEnquiry && (
              <button
                type="button"
                onClick={() => {
                  setEditingNoteId(enq.id);
                  setEditingNoteDraft(enq.notes || '');
                }}
                title="Edit note"
                className="p-1 rounded text-[#1D4ED8] hover:bg-[#FFE8D6] shrink-0 cursor-pointer"
              >
                <Pencil className="w-3 h-3" />
              </button>
            )}
          </div>
        )}

        <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={!prevStatus}
              onClick={() => prevStatus && onUpdateEnquiryStatus(enq.id, prevStatus)}
              title={prevStatus ? `Move back to ${prevStatus}` : 'First stage'}
              className="p-1 rounded-md border border-[#E2E8F0] text-[#10233E] disabled:opacity-35 hover:bg-[#FFE8D6] cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              disabled={!nextStatus}
              onClick={() => nextStatus && onUpdateEnquiryStatus(enq.id, nextStatus)}
              title={nextStatus ? `Advance to ${nextStatus}` : 'Final stage'}
              className="p-1 rounded-md border border-[#E2E8F0] text-[#10233E] disabled:opacity-35 hover:bg-[#FFE8D6] cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <select
            value={enq.status}
            onChange={(e) => onUpdateEnquiryStatus(enq.id, e.target.value as EnquiryStatus)}
            className="px-2 py-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-bold text-[#10233E] cursor-pointer"
          >
            <option value="New">New</option>
            <option value="Contacted">In Progress</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#F6F8FC] text-[#112440] flex flex-col lg:flex-row">
      {/* Mobile Sidebar Backdrop */}
      {mobileSidebarOpen && (
        <div
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-[#112440]/50 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* LEFT SIDEBAR: COLLAPSIBLE NAVIGATION + GLOBAL SEARCH + SUBMENUS + STICKY FOOTER */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-[#112440] text-white border-r border-white/10 flex flex-col transition-all duration-200 lg:static lg:translate-x-0 lg:h-full lg:shrink-0 ${
          sidebarCollapsed ? 'lg:w-20 w-72' : 'w-72'
        } ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* Sidebar Brand Header + Collapse Toggle */}
        <div className="shrink-0 px-4 py-3.5 border-b border-white/10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/moneyprabha-logo.jpg"
              alt="Money Prabha"
              className="w-8 h-8 rounded-full object-cover border border-[#FFE8D6] bg-white shrink-0"
            />
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <p className="font-heading font-bold text-sm text-white truncate">
                  {config.advisorName}
                </p>
                <p className="text-[10px] text-[#FDBA74] truncate">
                  Admin Portal
                </p>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => setSidebarCollapsed((p) => !p)}
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden lg:inline-flex p-1.5 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:bg-white/10 cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Primary Action: + Add New Entry */}
        {onAddEnquiry && (
          <div className="shrink-0 px-3 pt-3 pb-2">
            <button
              type="button"
              onClick={() => {
                setActiveTab('enquiries');
                setActiveNavKey('enquiries');
                setShowAddEntry(true);
                setMobileSidebarOpen(false);
              }}
              title="Add New Entry"
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-[#F47B20] hover:bg-[#DC6812] text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
            >
              <Plus className="w-4 h-4 shrink-0" />
              {!sidebarCollapsed && <span>Add New Entry</span>}
            </button>
          </div>
        )}

        {/* Global Search inside Sidebar */}
        {!sidebarCollapsed && (
          <div className="shrink-0 px-3 pb-2">
            <div className="flex items-center gap-2 rounded-xl bg-white/10 border border-white/10 px-3 py-2 focus-within:border-[#F47B20]">
              <Search className="w-3.5 h-3.5 text-[#FDBA74] shrink-0" />
              <input
                type="text"
                value={sidebarSearch}
                onChange={(e) => {
                  const val = e.target.value;
                  setSidebarSearch(val);
                  setSearchTerm(val);
                }}
                placeholder="Global search..."
                className="w-full bg-transparent text-xs text-white placeholder:text-slate-400 focus:outline-none"
              />
              {sidebarSearch && (
                <button
                  type="button"
                  onClick={() => {
                    setSidebarSearch('');
                    setSearchTerm('');
                  }}
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Sidebar Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-2.5 py-2 space-y-5">
          {/* SECTION 1: MAIN MENU */}
          <div className="space-y-1">
            {!sidebarCollapsed && (
              <p className="px-2.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Main Menu
              </p>
            )}
            {[
              {
                navKey: 'dashboard',
                label: 'Dashboard',
                icon: LayoutGrid,
                count: undefined,
                onClick: () => {
                  setActiveTab('enquiries');
                  setViewMode('table');
                  setShowAnalytics(true);
                  setActiveNavKey('dashboard');
                  setMobileSidebarOpen(false);
                },
              },
              {
                navKey: 'enquiries',
                label: 'All Enquiries',
                icon: TableIcon,
                count: enquiries.length,
                onClick: () => {
                  setActiveTab('enquiries');
                  setViewMode('table');
                  setActiveNavKey('enquiries');
                  setMobileSidebarOpen(false);
                },
              },
              {
                navKey: 'advisory',
                label: 'Advisory Board',
                icon: CalendarCheck,
                count: advisoryCount,
                onClick: () => {
                  setActiveTab('enquiries');
                  setViewMode('advisory-only');
                  setActiveNavKey('advisory');
                  setMobileSidebarOpen(false);
                },
              },
              {
                navKey: 'claims',
                label: 'Claim Desk',
                icon: ShieldAlert,
                count: claimCount,
                onClick: () => {
                  setActiveTab('enquiries');
                  setViewMode('claims-only');
                  setActiveNavKey('claims');
                  setMobileSidebarOpen(false);
                },
              },
            ]
              .filter(
                (i) =>
                  !sidebarSearch.trim() ||
                  i.label.toLowerCase().includes(sidebarSearch.trim().toLowerCase())
              )
              .map((item) => {
                const IconComp = item.icon;
                const isActive = activeNavKey === item.navKey;
                return (
                  <button
                    key={item.navKey}
                    type="button"
                    title={item.label}
                    onClick={item.onClick}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs transition-all cursor-pointer border-l-[3px] ${
                      isActive
                        ? 'border-[#F47B20] bg-white/15 text-white font-semibold'
                        : 'border-transparent text-slate-300 hover:bg-white/10 hover:text-white font-medium'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <IconComp className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#F47B20]' : 'text-[#FFE8D6]'}`} />
                      {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                    </span>
                    {!sidebarCollapsed && item.count !== undefined && (
                      <span className="px-1.5 py-0.5 rounded-md bg-white/10 text-[10px] font-bold text-[#FFE8D6]">
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
          </div>

          {/* SECTION 2: MANAGEMENT */}
          <div className="space-y-1">
            {!sidebarCollapsed && (
              <p className="px-2.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Management
              </p>
            )}

            {/* User Management with Submenu */}
            <div>
              <button
                type="button"
                title="User Management"
                onClick={() => {
                  setActiveTab('users');
                  setActiveNavKey('users');
                  if (!sidebarCollapsed) {
                    setOpenSubmenus((p) => ({ ...p, users: !p.users }));
                  }
                  setMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs transition-all cursor-pointer border-l-[3px] ${
                  activeTab === 'users'
                    ? 'border-[#F47B20] bg-white/15 text-white font-semibold'
                    : 'border-transparent text-slate-300 hover:bg-white/10 hover:text-white font-medium'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Users className={`w-4 h-4 shrink-0 ${activeTab === 'users' ? 'text-[#F47B20]' : 'text-[#FFE8D6]'}`} />
                  {!sidebarCollapsed && <span className="truncate">User Management</span>}
                </span>
                {!sidebarCollapsed && (
                  <span className="flex items-center gap-1.5">
                    <span className="px-1.5 py-0.5 rounded-md bg-white/10 text-[10px] font-bold text-[#FFE8D6]">
                      {managedUsers.length}
                    </span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openSubmenus.users ? 'rotate-180' : ''}`} />
                  </span>
                )}
              </button>
              {!sidebarCollapsed && openSubmenus.users && (
                <div className="ml-6 mt-1 space-y-0.5 border-l border-white/15 pl-2.5">
                  {[
                    { key: 'all' as const, label: 'All Users' },
                    { key: 'roles' as const, label: 'Roles & Permissions' },
                    { key: 'activity' as const, label: 'Activity History' },
                  ].map((sub) => {
                    const isSubActive = activeTab === 'users' && usersSubView === sub.key;
                    return (
                      <button
                        key={sub.key}
                        type="button"
                        onClick={() => {
                          setActiveTab('users');
                          setActiveNavKey('users');
                          setUsersSubView(sub.key);
                          setMobileSidebarOpen(false);
                        }}
                        className={`block w-full text-left px-2 py-1.5 rounded-lg text-[11px] cursor-pointer transition-colors ${
                          isSubActive
                            ? 'bg-white/10 text-[#F47B20] font-semibold'
                            : 'text-slate-300 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {sub.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              title="Advisor Management"
              onClick={() => {
                setActiveTab('profile');
                setActiveNavKey('profile');
                setMobileSidebarOpen(false);
              }}
              className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs transition-all cursor-pointer border-l-[3px] ${
                activeTab === 'profile'
                  ? 'border-[#F47B20] bg-white/15 text-white font-semibold'
                  : 'border-transparent text-slate-300 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <span className="flex items-center gap-2.5 truncate">
                <Award className={`w-4 h-4 shrink-0 ${activeTab === 'profile' ? 'text-[#F47B20]' : 'text-[#FFE8D6]'}`} />
                {!sidebarCollapsed && <span className="truncate">Advisor Management</span>}
              </span>
            </button>

            <button
              type="button"
              title="Notifications"
              onClick={() => {
                setActiveTab('settings');
                setActiveNavKey('notifications');
                setMobileSidebarOpen(false);
              }}
              className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs transition-all cursor-pointer border-l-[3px] ${
                activeNavKey === 'notifications'
                  ? 'border-[#F47B20] bg-white/15 text-white font-semibold'
                  : 'border-transparent text-slate-300 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <span className="flex items-center gap-2.5 truncate">
                <Bell className={`w-4 h-4 shrink-0 ${activeNavKey === 'notifications' ? 'text-[#F47B20]' : 'text-[#FFE8D6]'}`} />
                {!sidebarCollapsed && <span className="truncate">Notifications</span>}
              </span>
              {!sidebarCollapsed && (
                <span className="px-1.5 py-0.5 rounded-md bg-white/10 text-[10px] font-bold text-[#FFE8D6]">
                  {newCount + monitoringLogs.filter((l) => l.status === 'Failed').length}
                </span>
              )}
            </button>
          </div>

          {/* SECTION 3: SYSTEM & CONTENT */}
          <div className="space-y-1">
            {!sidebarCollapsed && (
              <p className="px-2.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                System &amp; Content
              </p>
            )}

            <button
              type="button"
              title="Monitoring & Logs"
              onClick={() => {
                setActiveTab('monitoring');
                setActiveNavKey('monitoring');
                setMobileSidebarOpen(false);
              }}
              className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs transition-all cursor-pointer border-l-[3px] ${
                activeTab === 'monitoring'
                  ? 'border-[#F47B20] bg-white/15 text-white font-semibold'
                  : 'border-transparent text-slate-300 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <span className="flex items-center gap-2.5 truncate">
                <Activity className={`w-4 h-4 shrink-0 ${activeTab === 'monitoring' ? 'text-[#F47B20]' : 'text-[#FFE8D6]'}`} />
                {!sidebarCollapsed && <span className="truncate">Monitoring &amp; Logs</span>}
              </span>
            </button>

            {/* Reports & Export with Submenu */}
            <div>
              <button
                type="button"
                title="Reports & Export"
                onClick={() => {
                  setActiveTab('reports');
                  setActiveNavKey('reports');
                  if (!sidebarCollapsed) {
                    setOpenSubmenus((p) => ({ ...p, reports: !p.reports }));
                  }
                  setMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs transition-all cursor-pointer border-l-[3px] ${
                  activeTab === 'reports'
                    ? 'border-[#F47B20] bg-white/15 text-white font-semibold'
                    : 'border-transparent text-slate-300 hover:bg-white/10 hover:text-white font-medium'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <FileText className={`w-4 h-4 shrink-0 ${activeTab === 'reports' ? 'text-[#F47B20]' : 'text-[#FFE8D6]'}`} />
                  {!sidebarCollapsed && <span className="truncate">Reports &amp; Export</span>}
                </span>
                {!sidebarCollapsed && (
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openSubmenus.reports ? 'rotate-180' : ''}`} />
                )}
              </button>
              {!sidebarCollapsed && openSubmenus.reports && (
                <div className="ml-6 mt-1 space-y-0.5 border-l border-white/15 pl-2.5">
                  {[
                    { key: 'export' as const, label: 'CSV / Excel Export' },
                    { key: 'pdf' as const, label: 'PDF Summary' },
                    { key: 'scheduled' as const, label: 'Scheduled Reports' },
                  ].map((sub) => {
                    const isSubActive = activeTab === 'reports' && reportsSubView === sub.key;
                    return (
                      <button
                        key={sub.key}
                        type="button"
                        onClick={() => {
                          setActiveTab('reports');
                          setActiveNavKey('reports');
                          setReportsSubView(sub.key);
                          setMobileSidebarOpen(false);
                        }}
                        className={`block w-full text-left px-2 py-1.5 rounded-lg text-[11px] cursor-pointer transition-colors ${
                          isSubActive
                            ? 'bg-white/10 text-[#F47B20] font-semibold'
                            : 'text-slate-300 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {sub.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              title="Insights & Blogs"
              onClick={() => {
                setActiveTab('insights');
                setActiveNavKey('insights');
                setMobileSidebarOpen(false);
              }}
              className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs transition-all cursor-pointer border-l-[3px] ${
                activeTab === 'insights'
                  ? 'border-[#F47B20] bg-white/15 text-white font-semibold'
                  : 'border-transparent text-slate-300 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <span className="flex items-center gap-2.5 truncate">
                <BookOpen className={`w-4 h-4 shrink-0 ${activeTab === 'insights' ? 'text-[#F47B20]' : 'text-[#FFE8D6]'}`} />
                {!sidebarCollapsed && <span className="truncate">Insights &amp; Blogs</span>}
              </span>
            </button>

            {/* Settings with Submenu */}
            <div>
              <button
                type="button"
                title="Settings"
                onClick={() => {
                  setActiveTab('settings');
                  setActiveNavKey('settings');
                  if (!sidebarCollapsed) {
                    setOpenSubmenus((p) => ({ ...p, settings: !p.settings }));
                  }
                  setMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs transition-all cursor-pointer border-l-[3px] ${
                  activeTab === 'settings' && activeNavKey === 'settings'
                    ? 'border-[#F47B20] bg-white/15 text-white font-semibold'
                    : 'border-transparent text-slate-300 hover:bg-white/10 hover:text-white font-medium'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Settings className={`w-4 h-4 shrink-0 ${activeTab === 'settings' && activeNavKey === 'settings' ? 'text-[#F47B20]' : 'text-[#FFE8D6]'}`} />
                  {!sidebarCollapsed && <span className="truncate">Settings</span>}
                </span>
                {!sidebarCollapsed && (
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openSubmenus.settings ? 'rotate-180' : ''}`} />
                )}
              </button>
              {!sidebarCollapsed && openSubmenus.settings && (
                <div className="ml-6 mt-1 space-y-0.5 border-l border-white/15 pl-2.5">
                  {[
                    { key: 'alerts' as const, label: 'Alert Preferences' },
                    { key: 'security' as const, label: 'Passcode & Security' },
                    { key: 'stats' as const, label: 'Stats & Fee Config' },
                  ].map((sub) => {
                    const isSubActive = activeTab === 'settings' && settingsSubView === sub.key;
                    return (
                      <button
                        key={sub.key}
                        type="button"
                        onClick={() => {
                          setActiveTab('settings');
                          setActiveNavKey('settings');
                          setSettingsSubView(sub.key);
                          setMobileSidebarOpen(false);
                        }}
                        className={`block w-full text-left px-2 py-1.5 rounded-lg text-[11px] cursor-pointer transition-colors ${
                          isSubActive
                            ? 'bg-white/10 text-[#F47B20] font-semibold'
                            : 'text-slate-300 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {sub.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sticky Bottom Actions */}
        <div className="sticky bottom-0 shrink-0 p-3 border-t border-white/10 bg-[#0A2240] space-y-1.5">
          <button
            onClick={onExitAdmin}
            title="View Live Website"
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 shrink-0" />
            {!sidebarCollapsed && <span>View Live Website</span>}
          </button>
          <button
            onClick={() => setIsAuthenticated(false)}
            title="Logout"
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 text-xs font-semibold transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5 shrink-0" />
            {!sidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* RIGHT MAIN WORKSPACE: INDEPENDENTLY SCROLLABLE CONTENT */}
      <div className="flex-1 flex flex-col min-w-0 lg:h-full overflow-hidden">
        {/* Top Sticky Workspace Bar */}
        <header className="shrink-0 bg-white border-b border-[#E2E8F0] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-[#E2E8F0] text-[#10233E] hover:bg-[#F8FAFC] cursor-pointer"
              aria-label="Open sidebar"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-heading font-bold text-base sm:text-lg text-[#0A2240] truncate">
                  {activeTab === 'enquiries'
                    ? activeNavKey === 'advisory'
                      ? 'Advisory Board'
                      : activeNavKey === 'claims'
                      ? 'Claim Desk'
                      : activeNavKey === 'enquiries'
                      ? 'All Enquiries'
                      : 'Dashboard Overview'
                    : activeTab === 'users'
                    ? usersSubView === 'roles'
                      ? 'Roles & Permissions'
                      : usersSubView === 'activity'
                      ? 'User Activity History'
                      : 'All Users'
                    : activeTab === 'monitoring'
                    ? 'Monitoring & Logs'
                    : activeTab === 'reports'
                    ? reportsSubView === 'pdf'
                      ? 'PDF Executive Summary'
                      : reportsSubView === 'scheduled'
                      ? 'Scheduled Reports'
                      : 'CSV / Excel Export'
                    : activeTab === 'insights'
                    ? 'Insights & Blogs'
                    : activeTab === 'profile'
                    ? 'Advisor Profile & Contact Details'
                    : settingsSubView === 'security'
                    ? 'Passcode & Security'
                    : settingsSubView === 'stats'
                    ? 'Stats & Fee Configuration'
                    : 'Alert Preferences'}
                </h1>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-[#FFE8D6]/60 text-[#0A2240] text-[10px] font-semibold">
                  Admin Active
                </span>
              </div>
              <p className="text-[11px] text-[#475569] truncate">
                Advisory ({advisoryCount}) • Claims ({claimCount}) • Users ({managedUsers.length})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 relative">
            <button
              type="button"
              onClick={triggerRefresh}
              title="Refresh dashboard"
              className="p-2 rounded-xl border border-slate-200/80 bg-white text-[#112440] hover:border-[#F47A20] hover:text-[#F47A20] transition-all cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-[#F47A20]' : ''}`} />
            </button>

            <button
              type="button"
              onClick={toggleDarkMode}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="p-2 rounded-xl border border-slate-200/80 bg-white text-[#112440] hover:border-[#F47A20] transition-all cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4 text-[#F47A20]" /> : <Moon className="w-4 h-4" />}
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifDropdownOpen((p) => !p)}
                title="Alerts & Notifications"
                className="relative p-2 rounded-xl border border-slate-200/80 bg-white text-[#112440] hover:border-[#F47A20] transition-all cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#F47A20] text-white text-[9px] font-bold flex items-center justify-center">
                  {newCount + monitoringLogs.filter((l) => l.status === 'Failed').length}
                </span>
              </button>

              {notifDropdownOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl border border-slate-200/80 shadow-xl p-3.5 z-50 space-y-2.5 text-left">
                  <p className="text-xs font-bold text-[#112440]">Recent System &amp; Lead Alerts</p>
                  {notifSettings.failedApiAlerts &&
                    monitoringLogs
                      .filter((l) => l.status === 'Failed')
                      .slice(0, 2)
                      .map((l) => (
                        <div key={l.id} className="rounded-xl bg-rose-50 border border-rose-200 p-2.5 text-[11px]">
                          <p className="font-bold text-rose-700">Failed: {l.endpoint}</p>
                          <p className="text-rose-600 mt-0.5">{l.errorMessage}</p>
                        </div>
                      ))}
                  {notifSettings.newUserNotifications && (
                    <div className="rounded-xl bg-[#FFF5ED] border border-[#FCD9BD] p-2.5 text-[11px]">
                      <p className="font-bold text-[#112440]">{newCount} New Unread Enquiries</p>
                      <p className="text-slate-600 mt-0.5">Ready for advisor review.</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              onClick={() => {
                handleExportCsv();
                triggerToast('Enquiries CSV exported');
              }}
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl bg-[#112440] hover:bg-[#F47A20] text-white text-xs font-semibold cursor-pointer transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Export CSV</span>
              <span className="sm:hidden">CSV</span>
            </button>
          </div>
        </header>

        {/* Scrollable Right Main Pane */}
        <main className={`flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 ${darkMode ? 'bg-[#071526] text-white' : 'bg-[#F6F8FC] text-[#112440]'}`}>
          {isRefreshing ? (
            <AdminDashboardSkeleton darkMode={darkMode} />
          ) : (
          <>
          {/* Top KPI Summary Cards (Dashboard Overview only) */}
          {activeTab === 'enquiries' && activeNavKey === 'dashboard' && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className={`rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 flex items-start justify-between gap-3 ${darkMode ? 'bg-[#0F233D] border-white/10' : 'bg-gradient-to-br from-white via-white to-[#F6F8FC] border-[#E5EAF1] shadow-[0_2px_8px_rgba(17,36,64,0.04)] hover:shadow-[0_8px_20px_rgba(17,36,64,0.07)]'}`}>
              <div>
                <p className={`text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>Total Enquiries</p>
                <div className="flex items-baseline gap-2 mt-1.5">
                  <p className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight">
                    {enquiries.length}
                  </p>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70 text-[10px] font-bold">
                    ↑ 14.2%
                  </span>
                </div>
                <p className={`text-[11px] mt-1.5 font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  {advisoryCount} Advisory • {claimCount} Claims
                </p>
              </div>
              <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F47A20]/20 to-[#F47A20]/5 border border-[#F47A20]/20 text-[#F47A20] flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </span>
            </div>

            <div className={`rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 flex items-start justify-between gap-3 ${darkMode ? 'bg-[#0F233D] border-white/10' : 'bg-gradient-to-br from-white via-white to-[#FFF7F0] border-[#E5EAF1] shadow-[0_2px_8px_rgba(17,36,64,0.04)] hover:shadow-[0_8px_20px_rgba(17,36,64,0.07)]'}`}>
              <div>
                <p className={`text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>New / Unread</p>
                <div className="flex items-baseline gap-2 mt-1.5">
                  <p className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F47A20]">
                    {newCount}
                  </p>
                  <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200/70 text-[10px] font-bold">
                    SLA &lt; 2h
                  </span>
                </div>
                <p className={`text-[11px] mt-1.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Needs first response</p>
              </div>
              <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-500/20 to-amber-500/5 border border-amber-300/40 text-[#F47A20] flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </span>
            </div>

            <div className={`rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 flex items-start justify-between gap-3 ${darkMode ? 'bg-[#0F233D] border-white/10' : 'bg-gradient-to-br from-white via-white to-[#F2F6FC] border-[#E5EAF1] shadow-[0_2px_8px_rgba(17,36,64,0.04)] hover:shadow-[0_8px_20px_rgba(17,36,64,0.07)]'}`}>
              <div>
                <p className={`text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>Scheduled Calls</p>
                <div className="flex items-baseline gap-2 mt-1.5">
                  <p className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight">
                    {scheduledCount}
                  </p>
                  <span className="px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200/70 text-[10px] font-bold">
                    ↑ 9.4%
                  </span>
                </div>
                <p className={`text-[11px] mt-1.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Confirmed time slots</p>
              </div>
              <span className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${darkMode ? 'bg-white/10 border-white/10 text-white' : 'bg-gradient-to-br from-[#112440]/10 to-[#112440]/5 border-[#E5EAF1] text-[#112440]'}`}>
                <CalendarCheck className="w-5 h-5" />
              </span>
            </div>

            <div className={`rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 flex items-start justify-between gap-3 ${darkMode ? 'bg-[#0F233D] border-white/10' : 'bg-gradient-to-br from-white via-white to-emerald-50/40 border-[#E5EAF1] shadow-[0_2px_8px_rgba(17,36,64,0.04)] hover:shadow-[0_8px_20px_rgba(17,36,64,0.07)]'}`}>
              <div>
                <p className={`text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>Resolved / Closed</p>
                <div className="flex items-baseline gap-2 mt-1.5">
                  <p className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-emerald-600">
                    {closedCount}
                  </p>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70 text-[10px] font-bold">
                    ↑ {conversionPct}%
                  </span>
                </div>
                <p className={`text-[11px] mt-1.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Pipeline completion rate</p>
              </div>
              <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border border-emerald-200/80 text-emerald-600 flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5" />
              </span>
            </div>
          </div>
          )}

          {/* INTERACTIVE ANALYTICS & GRAPHS (Dashboard Overview only) */}
          {activeTab === 'enquiries' && activeNavKey === 'dashboard' && (
            <div className="space-y-6">
              <ActivityTrendChart enquiries={enquiries} darkMode={darkMode} />
              <div className="grid lg:grid-cols-12 gap-5">
              {/* Chart 1: Service & Product Mix Bar Chart */}
              <div className={`lg:col-span-7 rounded-2xl border p-5 sm:p-6 space-y-4 transition-all ${darkMode ? 'bg-[#0F233D] border-white/10 text-white' : 'bg-white border-[#E5EAF1] text-[#112440] shadow-[0_2px_8px_rgba(17,36,64,0.04)]'}`}>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-xl bg-[#F47A20]/10 text-[#F47A20] flex items-center justify-center">
                      <BarChart3 className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="font-heading font-bold text-sm sm:text-base tracking-tight">
                        Enquiries by Product / Service
                      </h3>
                      <p className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        Distribution across advisory &amp; claim lines
                      </p>
                    </div>
                  </div>
                  <span className={`text-[11px] font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Click bar to filter
                  </span>
                </div>

                <div className="space-y-2.5">
                  {serviceBuckets.map((bucket) => {
                    const pct = Math.round((bucket.count / maxServiceCount) * 100);
                    const sharePct = enquiries.length > 0 ? Math.round((bucket.count / enquiries.length) * 100) : 0;
                    const isSelected = serviceFilter === bucket.key;
                    const barColor =
                      bucket.key === 'Health Insurance'
                        ? '#F47A20'
                        : bucket.key === 'Term Insurance'
                        ? '#112440'
                        : bucket.key === 'Investment/SIP'
                        ? '#0EA5E9'
                        : bucket.key === 'Claim Assistance'
                        ? '#E11D48'
                        : '#10B981';
                    return (
                      <button
                        key={bucket.key}
                        type="button"
                        onClick={() => {
                          setServiceFilter(isSelected ? 'All' : bucket.key);
                          setActiveNavKey('enquiries');
                        }}
                        className={`w-full text-left px-3 py-2.5 rounded-xl transition-all duration-200 cursor-pointer group ${
                          isSelected
                            ? 'bg-[#FFF5ED] ring-1 ring-[#F47A20]'
                            : darkMode
                            ? 'hover:bg-white/5'
                            : 'hover:bg-[#F6F8FC]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                          <span className="flex items-center gap-2">
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{ backgroundColor: barColor }}
                            />
                            <span className={darkMode ? 'text-white' : 'text-[#112440]'}>
                              {bucket.label}
                            </span>
                          </span>
                          <span className="flex items-center gap-2 tabular-nums">
                            <strong className={darkMode ? 'text-white' : 'text-[#112440]'}>
                              {bucket.count}
                            </strong>
                            <span
                              className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                                darkMode ? 'bg-white/10 text-slate-200' : 'bg-[#F6F8FC] text-slate-600'
                              }`}
                            >
                              {sharePct}%
                            </span>
                          </span>
                        </div>
                        <div className={`h-2.5 w-full rounded-full overflow-hidden ${darkMode ? 'bg-white/10' : 'bg-[#EEF2F7]'}`}>
                          <div
                            className="h-full rounded-full transition-all duration-500 ease-out group-hover:brightness-110"
                            style={{
                              width: `${bucket.count === 0 ? 0 : Math.max(5, pct)}%`,
                              backgroundColor: barColor,
                            }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Chart 2: Pipeline Status Donut Chart */}
              <div className={`lg:col-span-5 rounded-2xl border p-5 sm:p-6 flex flex-col gap-5 transition-all ${darkMode ? 'bg-[#0F233D] border-white/10 text-white' : 'bg-white border-[#E5EAF1] text-[#112440] shadow-[0_2px_8px_rgba(17,36,64,0.04)]'}`}>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-xl bg-[#F47A20]/10 text-[#F47A20] flex items-center justify-center shrink-0">
                      <PieChart className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="font-heading font-bold text-sm sm:text-base tracking-tight">
                        Pipeline Status Breakdown
                      </h3>
                      <p className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        Hover or click a stage to filter
                      </p>
                    </div>
                  </div>
                </div>

                {(() => {
                  const hoveredBucket = hoveredDonutStatus
                    ? statusBuckets.find((s) => s.status === hoveredDonutStatus)
                    : null;
                  const hoveredPct = hoveredBucket
                    ? Math.round((hoveredBucket.count / totalForDonut) * 100)
                    : null;

                  return (
                    <div className="flex-1 flex flex-col items-center justify-center gap-5 my-auto">
                      {/* SVG Donut Chart */}
                      <div className="relative w-36 h-36 shrink-0">
                        <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90 overflow-visible">
                          <circle
                            cx="60"
                            cy="60"
                            r="45"
                            fill="none"
                            stroke={darkMode ? 'rgba(255,255,255,0.08)' : '#EEF2F7'}
                            strokeWidth="14"
                          />
                          {(() => {
                            const circumference = 2 * Math.PI * 45;
                            let cumulative = 0;
                            return statusBuckets.map((sb) => {
                              if (sb.count === 0) return null;
                              const segLen = (sb.count / totalForDonut) * circumference;
                              const dashOffset = -cumulative;
                              cumulative += segLen;
                              const isHov = hoveredDonutStatus === sb.status;
                              return (
                                <circle
                                  key={sb.status}
                                  cx="60"
                                  cy="60"
                                  r="45"
                                  fill="none"
                                  stroke={sb.color}
                                  strokeWidth={isHov ? 17 : 14}
                                  strokeDasharray={`${segLen} ${circumference}`}
                                  strokeDashoffset={dashOffset}
                                  className="transition-all duration-300 cursor-pointer"
                                  onMouseEnter={() => setHoveredDonutStatus(sb.status)}
                                  onMouseLeave={() => setHoveredDonutStatus(null)}
                                  onClick={() => {
                                    setStatusFilter(statusFilter === sb.status ? 'All' : sb.status);
                                    setActiveNavKey('enquiries');
                                  }}
                                />
                              );
                            });
                          })()}
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-2">
                          <span className="font-heading text-2xl font-extrabold leading-none">
                            {hoveredBucket ? hoveredBucket.count : enquiries.length}
                          </span>
                          <span className={`text-[10px] font-semibold uppercase tracking-wider mt-1 ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                            {hoveredBucket ? `${hoveredBucket.label} (${hoveredPct}%)` : 'Total Leads'}
                          </span>
                        </div>
                      </div>

                      {/* Clickable 2x2 Legend Grid with Counts & Percentages */}
                      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {statusBuckets.map((sb) => {
                          const active = statusFilter === sb.status;
                          const isHov = hoveredDonutStatus === sb.status;
                          const pct = enquiries.length > 0 ? Math.round((sb.count / enquiries.length) * 100) : 0;
                          return (
                            <button
                              key={sb.status}
                              type="button"
                              onMouseEnter={() => setHoveredDonutStatus(sb.status)}
                              onMouseLeave={() => setHoveredDonutStatus(null)}
                              onClick={() => {
                                setStatusFilter(active ? 'All' : sb.status);
                                setActiveNavKey('enquiries');
                              }}
                              className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer overflow-hidden ${
                                active || isHov
                                  ? 'border-[#F47A20] bg-[#FFF5ED] text-[#112440]'
                                  : darkMode
                                  ? 'border-white/10 bg-white/5 text-slate-200 hover:border-[#F47A20]'
                                  : 'border-[#E5EAF1] bg-[#F6F8FC] text-slate-600 hover:border-[#CBD5E1]'
                              }`}
                            >
                              <span className="flex items-center gap-2 min-w-0">
                                <span
                                  className="w-2.5 h-2.5 rounded-full shrink-0"
                                  style={{ backgroundColor: sb.color }}
                                />
                                <span className="truncate">{sb.label}</span>
                              </span>
                              <span className="flex items-center gap-1.5 tabular-nums shrink-0">
                                <strong className={active || isHov || !darkMode ? 'text-[#112440]' : 'text-white'}>
                                  {sb.count}
                                </strong>
                                <span className="text-[10px] font-bold text-slate-400">
                                  ({pct}%)
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()}

                <div className={`pt-3 border-t flex items-center justify-between text-[11px] ${darkMode ? 'border-white/10 text-slate-400' : 'border-[#E5EAF1] text-slate-500'}`}>
                  <span>Active Pipeline: <strong className={darkMode ? 'text-white' : 'text-[#112440]'}>{enquiries.length - closedCount} open</strong></span>
                  <span>Completion: <strong className="text-emerald-600">{conversionPct}%</strong></span>
                </div>
              </div>
            </div>

              {/* Recent Enquiries Snapshot on Dashboard */}
              <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${darkMode ? 'bg-[#0F233D] border-white/10 text-white' : 'bg-white border-[#E5EAF1] text-[#112440] shadow-[0_2px_8px_rgba(17,36,64,0.04)]'}`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-heading font-bold text-sm sm:text-base text-[#0A2240]">
                      Recent Enquiries &amp; Quick Navigation
                    </h3>
                    <p className="text-xs text-[#64748B]">
                      Latest incoming leads across advisory &amp; claims
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setViewMode('table');
                        setActiveNavKey('enquiries');
                      }}
                      className="px-3 py-1.5 rounded-xl bg-[#0A2240] hover:bg-[#F47B20] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      View All Enquiries ({enquiries.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setViewMode('advisory-only');
                        setActiveNavKey('advisory');
                      }}
                      className="px-3 py-1.5 rounded-xl border border-[#E2E8F0] hover:border-[#F47B20] text-[#0A2240] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Open Advisory Board ({advisoryCount})
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setViewMode('claims-only');
                        setActiveNavKey('claims');
                      }}
                      className="px-3 py-1.5 rounded-xl border border-[#E2E8F0] hover:border-[#F47B20] text-[#0A2240] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Open Claim Desk ({claimCount})
                    </button>
                  </div>
                </div>

                <div className="divide-y divide-[#E2E8F0]">
                  {enquiries.slice(0, 5).map((enq) => (
                    <div key={enq.id} className="py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <div className="min-w-0">
                        <p className="font-bold text-[#0A2240] truncate">
                          {enq.fullName} <span className="font-mono text-[11px] text-[#64748B] ml-1.5">{enq.id}</span>
                        </p>
                        <p className="text-[#475569] mt-0.5">
                          {enq.serviceInterest} • {enq.source} • {enq.createdAt}
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FFF5ED] text-[#0A2240] border border-[#FCD9BD]">
                        {enq.status === 'Contacted' ? 'In Progress' : enq.status}
                      </span>
                    </div>
                  ))}
                  {enquiries.length === 0 && (
                    <p className="text-xs text-[#64748B] py-4 text-center">No enquiries recorded yet.</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 1: DEDICATED ENQUIRIES / ADVISORY BOARD / CLAIM DESK PAGE */}
          {activeTab === 'enquiries' && activeNavKey !== 'dashboard' && (
          <div className="space-y-6">
            {/* Toolbar: Search, Filters, View Switcher, Export */}
            <div className="bg-white rounded-3xl border border-[#E2E8F0] p-5 shadow-xs space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="font-heading text-xl font-bold text-[#0A2240]">
                    {activeNavKey === 'advisory'
                      ? 'Advisory & Consultation Pipeline'
                      : activeNavKey === 'claims'
                      ? 'Claim Assistance Desk'
                      : 'All Enquiries Directory'}
                  </h2>
                  <p className="text-xs text-[#475569] mt-0.5">
                    {activeNavKey === 'advisory'
                      ? 'Drag and drop advisory leads across pipeline stages or update consultation schedules.'
                      : activeNavKey === 'claims'
                      ? 'Track cashless, reimbursement, and claim escalation cases across stages.'
                      : 'Search, filter, update status, and export all incoming client enquiries.'}
                  </p>
                </div>
              </div>

              {showAddEntry && onAddEnquiry && (
                <form
                  onSubmit={handleCreateManualEntry}
                  className="rounded-2xl bg-[#F8FAFC] border border-[#FFE8D6] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-heading text-xs font-bold uppercase tracking-wider text-[#10233E]">
                      Add New Board Entry
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowAddEntry(false)}
                      className="text-xs font-semibold text-[#475569] hover:text-[#10233E] cursor-pointer"
                    >
                      Close ✕
                    </button>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                    <select
                      value={newEntryBoard}
                      onChange={(e) => setNewEntryBoard(e.target.value as 'advisory' | 'claim')}
                      className="bg-white border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs font-semibold text-[#10233E]"
                    >
                      <option value="advisory">Board 1: Advisory</option>
                      <option value="claim">Board 2: Claim Desk</option>
                    </select>
                    <input
                      type="text"
                      required
                      value={newEntryName}
                      onChange={(e) => setNewEntryName(e.target.value)}
                      placeholder="Client Name *"
                      className="bg-white border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs text-[#10233E]"
                    />
                    <input
                      type="tel"
                      required
                      value={newEntryMobile}
                      onChange={(e) => setNewEntryMobile(e.target.value)}
                      placeholder="Mobile *"
                      className="bg-white border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs text-[#10233E]"
                    />
                    <input
                      type="text"
                      value={newEntryService}
                      onChange={(e) => setNewEntryService(e.target.value)}
                      placeholder="Topic / Claim Type"
                      className="bg-white border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs text-[#10233E]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#10233E] text-white text-xs font-bold cursor-pointer"
                    >
                      Save to Board
                    </button>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    <input
                      type="email"
                      value={newEntryEmail}
                      onChange={(e) => setNewEntryEmail(e.target.value)}
                      placeholder="Email (optional)"
                      className="bg-white border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs text-[#10233E]"
                    />
                    <input
                      type="text"
                      value={newEntryNotes}
                      onChange={(e) => setNewEntryNotes(e.target.value)}
                      placeholder="Initial advisor note (optional)"
                      className="bg-white border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs text-[#10233E]"
                    />
                  </div>
                </form>
              )}

              {/* THEMED ADVANCED FILTER STUDIO */}
              {(() => {
                const activeAdvCount =
                  (priorityFilter !== 'All' ? 1 : 0) +
                  (cityFilter !== 'All' ? 1 : 0) +
                  (dateFromFilter ? 1 : 0) +
                  (dateToFilter ? 1 : 0) +
                  (notesFilter !== 'All' ? 1 : 0);
                const hasAnyFilter =
                  statusFilter !== 'All' ||
                  sourceFilter !== 'All' ||
                  serviceFilter !== 'All' ||
                  activeAdvCount > 0 ||
                  Boolean(searchTerm.trim()) ||
                  sortBy !== 'newest';
                const currentResultCount =
                  activeNavKey === 'advisory'
                    ? advisoryBoardItems.length
                    : activeNavKey === 'claims'
                    ? claimsBoardItems.length
                    : filteredTableEnquiries.length;

                return (
                  <div className="space-y-3.5">
                    {/* Quick Preset Pills + Result Counter */}
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {[
                          {
                            label: 'All Leads',
                            active: !hasAnyFilter,
                            onClick: resetAllFilters,
                          },
                          {
                            label: 'High Priority',
                            active: priorityFilter === 'High',
                            onClick: () =>
                              setPriorityFilter(priorityFilter === 'High' ? 'All' : 'High'),
                          },
                          {
                            label: 'Health Insurance',
                            active: serviceFilter === 'Health Insurance',
                            onClick: () =>
                              setServiceFilter(
                                serviceFilter === 'Health Insurance' ? 'All' : 'Health Insurance'
                              ),
                          },
                          {
                            label: 'Term Insurance',
                            active: serviceFilter === 'Term Insurance',
                            onClick: () =>
                              setServiceFilter(
                                serviceFilter === 'Term Insurance' ? 'All' : 'Term Insurance'
                              ),
                          },
                          {
                            label: 'Scheduled',
                            active: statusFilter === 'Scheduled',
                            onClick: () =>
                              setStatusFilter(statusFilter === 'Scheduled' ? 'All' : 'Scheduled'),
                          },
                        ].map((preset) => (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={preset.onClick}
                            className={`px-3 py-1.5 rounded-[10px] text-xs font-semibold transition-all cursor-pointer active:scale-[0.98] ${
                              preset.active
                                ? 'bg-[#112440] text-white shadow-xs'
                                : 'bg-[#F6F8FC] border border-[#E5EAF1] text-slate-600 hover:border-[#F47A20] hover:text-[#112440]'
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-lg bg-[#F6F8FC] border border-[#E5EAF1] text-[11px] font-semibold text-slate-600">
                          Showing <strong className="text-[#112440]">{currentResultCount}</strong> of{' '}
                          {enquiries.length}
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowAdvancedFilters((p) => !p)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] text-xs font-semibold border transition-all cursor-pointer ${
                            showAdvancedFilters || activeAdvCount > 0
                              ? 'bg-[#FFF5ED] border-[#F47A20] text-[#112440]'
                              : 'bg-white border-[#E5EAF1] text-[#112440] hover:border-[#F47A20]'
                          }`}
                        >
                          <SlidersHorizontal className="w-3.5 h-3.5 text-[#F47A20]" />
                          Advanced Filters
                          {activeAdvCount > 0 && (
                            <span className="w-4 h-4 rounded-full bg-[#F47A20] text-white text-[10px] font-bold flex items-center justify-center">
                              {activeAdvCount}
                            </span>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Primary Search & Dropdown Row */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2.5 bg-[#F6F8FC] p-3 rounded-2xl border border-[#E5EAF1]">
                      <div className="lg:col-span-2 flex items-center gap-2 bg-white border border-[#E5EAF1] focus-within:border-[#F47A20] rounded-xl px-3 py-2 transition-colors">
                        <Search className="w-4 h-4 text-[#F47A20] shrink-0" />
                        <input
                          type="text"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          placeholder="Search name, mobile, email, city, ref..."
                          className="w-full text-xs text-[#112440] placeholder:text-slate-400 focus:outline-none"
                        />
                        {searchTerm && (
                          <button
                            type="button"
                            onClick={() => setSearchTerm('')}
                            className="text-slate-400 hover:text-[#112440] cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      <select
                        value={sourceFilter}
                        onChange={(e) => setSourceFilter(e.target.value)}
                        className="bg-white border border-[#E5EAF1] focus:border-[#F47A20] rounded-xl px-3 py-2 text-xs font-semibold text-[#112440] focus:outline-none cursor-pointer"
                      >
                        <option value="All">All Sources</option>
                        <option value="Quick Lead Form">Quick Lead Form</option>
                        <option value="Consultation Booking">Consultation Booking</option>
                        <option value="Claim Assistance">Claim Assistance</option>
                      </select>

                      <select
                        value={serviceFilter}
                        onChange={(e) => setServiceFilter(e.target.value)}
                        className="bg-white border border-[#E5EAF1] focus:border-[#F47A20] rounded-xl px-3 py-2 text-xs font-semibold text-[#112440] focus:outline-none cursor-pointer"
                      >
                        <option value="All">All Services</option>
                        <option value="Health Insurance">Health Insurance</option>
                        <option value="Term Insurance">Term Insurance</option>
                        <option value="Investment/SIP">Investment / SIP</option>
                        <option value="Claim Assistance">Claim Assistance</option>
                        <option value="Policy Review">Policy Review</option>
                      </select>

                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                        className="bg-white border border-[#E5EAF1] focus:border-[#F47A20] rounded-xl px-3 py-2 text-xs font-semibold text-[#112440] focus:outline-none cursor-pointer"
                      >
                        <option value="newest">Sort: Newest First</option>
                        <option value="oldest">Sort: Oldest First</option>
                        <option value="priority">Sort: Priority (High → Low)</option>
                        <option value="name">Sort: Client Name (A–Z)</option>
                      </select>
                    </div>

                    {/* Expandable Advanced Filter Drawer */}
                    {showAdvancedFilters && (
                      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 bg-gradient-to-br from-[#FFF7F0]/70 via-[#F6F8FC] to-white p-3.5 rounded-2xl border border-[#F47A20]/25">
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                            Status Stage
                          </label>
                          <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value as 'All' | EnquiryStatus)}
                            className="w-full bg-white border border-[#E5EAF1] rounded-xl px-3 py-2 text-xs font-semibold text-[#112440]"
                          >
                            <option value="All">All Statuses</option>
                            <option value="New">New</option>
                            <option value="Contacted">In Progress</option>
                            <option value="Scheduled">Scheduled</option>
                            <option value="Closed">Closed</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                            Priority Level
                          </label>
                          <select
                            value={priorityFilter}
                            onChange={(e) => setPriorityFilter(e.target.value as typeof priorityFilter)}
                            className="w-full bg-white border border-[#E5EAF1] rounded-xl px-3 py-2 text-xs font-semibold text-[#112440]"
                          >
                            <option value="All">All Priorities</option>
                            <option value="High">High Priority</option>
                            <option value="Medium">Medium Priority</option>
                            <option value="Standard">Standard</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                            City / Location
                          </label>
                          <select
                            value={cityFilter}
                            onChange={(e) => setCityFilter(e.target.value)}
                            className="w-full bg-white border border-[#E5EAF1] rounded-xl px-3 py-2 text-xs font-semibold text-[#112440]"
                          >
                            <option value="All">All Cities ({uniqueCities.length})</option>
                            {uniqueCities.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                            From Date
                          </label>
                          <input
                            type="date"
                            value={dateFromFilter}
                            onChange={(e) => setDateFromFilter(e.target.value)}
                            className="w-full bg-white border border-[#E5EAF1] rounded-xl px-3 py-1.5 text-xs font-semibold text-[#112440]"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                            Advisor Notes
                          </label>
                          <select
                            value={notesFilter}
                            onChange={(e) => setNotesFilter(e.target.value as typeof notesFilter)}
                            className="w-full bg-white border border-[#E5EAF1] rounded-xl px-3 py-2 text-xs font-semibold text-[#112440]"
                          >
                            <option value="All">Any Notes</option>
                            <option value="WithNotes">Has Advisor Notes</option>
                            <option value="NeedsNotes">Needs Notes</option>
                          </select>
                        </div>
                      </div>
                    )}

                    {/* Active Filter Chips */}
                    {hasAnyFilter && (
                      <div className="flex flex-wrap items-center gap-2 pt-0.5">
                        <span className="text-[11px] font-semibold text-slate-500">Active:</span>
                        {statusFilter !== 'All' && (
                          <button
                            type="button"
                            onClick={() => setStatusFilter('All')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFF5ED] border border-[#F47A20]/30 text-[11px] font-semibold text-[#112440] cursor-pointer"
                          >
                            Status: {statusFilter === 'Contacted' ? 'In Progress' : statusFilter}
                            <X className="w-3 h-3 text-[#F47A20]" />
                          </button>
                        )}
                        {priorityFilter !== 'All' && (
                          <button
                            type="button"
                            onClick={() => setPriorityFilter('All')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFF5ED] border border-[#F47A20]/30 text-[11px] font-semibold text-[#112440] cursor-pointer"
                          >
                            Priority: {priorityFilter}
                            <X className="w-3 h-3 text-[#F47A20]" />
                          </button>
                        )}
                        {serviceFilter !== 'All' && (
                          <button
                            type="button"
                            onClick={() => setServiceFilter('All')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFF5ED] border border-[#F47A20]/30 text-[11px] font-semibold text-[#112440] cursor-pointer"
                          >
                            Service: {serviceFilter}
                            <X className="w-3 h-3 text-[#F47A20]" />
                          </button>
                        )}
                        {sourceFilter !== 'All' && (
                          <button
                            type="button"
                            onClick={() => setSourceFilter('All')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFF5ED] border border-[#F47A20]/30 text-[11px] font-semibold text-[#112440] cursor-pointer"
                          >
                            Source: {sourceFilter}
                            <X className="w-3 h-3 text-[#F47A20]" />
                          </button>
                        )}
                        {cityFilter !== 'All' && (
                          <button
                            type="button"
                            onClick={() => setCityFilter('All')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFF5ED] border border-[#F47A20]/30 text-[11px] font-semibold text-[#112440] cursor-pointer"
                          >
                            City: {cityFilter}
                            <X className="w-3 h-3 text-[#F47A20]" />
                          </button>
                        )}
                        {notesFilter !== 'All' && (
                          <button
                            type="button"
                            onClick={() => setNotesFilter('All')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFF5ED] border border-[#F47A20]/30 text-[11px] font-semibold text-[#112440] cursor-pointer"
                          >
                            Notes: {notesFilter === 'WithNotes' ? 'Has Notes' : 'Needs Notes'}
                            <X className="w-3 h-3 text-[#F47A20]" />
                          </button>
                        )}
                        {dateFromFilter && (
                          <button
                            type="button"
                            onClick={() => setDateFromFilter('')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFF5ED] border border-[#F47A20]/30 text-[11px] font-semibold text-[#112440] cursor-pointer"
                          >
                            From: {dateFromFilter}
                            <X className="w-3 h-3 text-[#F47A20]" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={resetAllFilters}
                          className="text-[11px] font-bold text-[#F47A20] hover:underline ml-1 cursor-pointer"
                        >
                          Clear All
                        </button>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>

            {(() => {
              const activeItems =
                activeNavKey === 'advisory'
                  ? advisoryBoardItems
                  : activeNavKey === 'claims'
                  ? claimsBoardItems
                  : filteredTableEnquiries;

              const baseScopeItems =
                activeNavKey === 'advisory'
                  ? enquiries.filter((e) => e.source !== 'Claim Assistance')
                  : activeNavKey === 'claims'
                  ? enquiries.filter((e) => e.source === 'Claim Assistance')
                  : enquiries;

              return (
                <div className="space-y-5">
                  {/* Soft-Tinted Status Summary Cards with Percentage & Progress */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {BOARD_COLUMNS.map((col) => {
                      const stageCount = baseScopeItems.filter((i) => i.status === col.status).length;
                      const stagePct =
                        baseScopeItems.length > 0
                          ? Math.round((stageCount / baseScopeItems.length) * 100)
                          : 0;
                      const isStageActive = statusFilter === col.status;

                      const stageStyle =
                        col.status === 'New'
                          ? {
                              tint: 'bg-amber-50/75 border-amber-200/80',
                              iconBg: 'bg-amber-100 text-amber-700',
                              bar: 'bg-amber-500',
                              Icon: ShieldAlert,
                            }
                          : col.status === 'Contacted'
                          ? {
                              tint: 'bg-sky-50/75 border-sky-200/80',
                              iconBg: 'bg-sky-100 text-sky-700',
                              bar: 'bg-sky-500',
                              Icon: Activity,
                            }
                          : col.status === 'Scheduled'
                          ? {
                              tint: 'bg-[#FFF5ED] border-[#F47A20]/25',
                              iconBg: 'bg-[#F47A20]/15 text-[#F47A20]',
                              bar: 'bg-[#F47A20]',
                              Icon: CalendarCheck,
                            }
                          : {
                              tint: 'bg-emerald-50/75 border-emerald-200/80',
                              iconBg: 'bg-emerald-100 text-emerald-700',
                              bar: 'bg-emerald-500',
                              Icon: CheckCircle2,
                            };

                      const StageIcon = stageStyle.Icon;

                      return (
                        <button
                          key={col.status}
                          type="button"
                          onClick={() =>
                            setStatusFilter(isStageActive ? 'All' : col.status)
                          }
                          className={`rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3 ${
                            isStageActive
                              ? 'bg-[#112440] text-white border-[#112440] shadow-md'
                              : darkMode
                              ? 'bg-[#0F233D] border-white/10 text-white hover:border-[#F47A20]'
                              : `${stageStyle.tint} text-[#112440] shadow-[0_1px_3px_rgba(17,36,64,0.03)] hover:border-[#F47A20] hover:-translate-y-0.5`
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2 w-full">
                            <div>
                              <span
                                className={`text-xs font-semibold ${
                                  isStageActive
                                    ? 'text-slate-200'
                                    : darkMode
                                    ? 'text-slate-300'
                                    : 'text-slate-600'
                                }`}
                              >
                                {col.label}
                              </span>
                              <div className="flex items-baseline gap-2 mt-1">
                                <span className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight tabular-nums">
                                  {stageCount}
                                </span>
                                <span
                                  className={`text-[11px] font-bold ${
                                    isStageActive
                                      ? 'text-[#FDBA74]'
                                      : darkMode
                                      ? 'text-slate-300'
                                      : 'text-slate-500'
                                  }`}
                                >
                                  {stagePct}%
                                </span>
                              </div>
                            </div>
                            <span
                              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                                isStageActive ? 'bg-white/15 text-[#F47A20]' : stageStyle.iconBg
                              }`}
                            >
                              <StageIcon className="w-4 h-4" />
                            </span>
                          </div>

                          {/* Subtle stage progress bar */}
                          <div className={`h-1.5 w-full rounded-full overflow-hidden ${isStageActive ? 'bg-white/15' : 'bg-white/80'}`}>
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${isStageActive ? 'bg-[#F47A20]' : stageStyle.bar}`}
                              style={{ width: `${stageCount === 0 ? 0 : Math.max(8, stagePct)}%` }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Standard Full-Width SaaS Data Table */}
                  <div
                    className={`rounded-2xl border p-5 sm:p-6 overflow-x-auto ${
                      darkMode
                        ? 'bg-[#0F233D] border-white/10'
                        : 'bg-white border-[#E5EAF1] shadow-[0_2px_8px_rgba(17,36,64,0.04)]'
                    }`}
                  >
                    {activeItems.length === 0 ? (
                      <AdminEmptyState
                        title={
                          activeNavKey === 'claims'
                            ? 'No claim cases found'
                            : activeNavKey === 'advisory'
                            ? 'No advisory enquiries match your filters'
                            : 'No enquiries match your filters'
                        }
                        description={
                          activeNavKey === 'claims' && baseScopeItems.length === 0
                            ? 'There are currently zero claim assistance cases. Add a new claim case or switch views.'
                            : 'Try clearing your active filters or search query to view all records.'
                        }
                        actionLabel={
                          activeNavKey === 'claims' && baseScopeItems.length === 0 && onAddEnquiry
                            ? '+ Add Claim Case'
                            : 'Reset All Filters'
                        }
                        onAction={() => {
                          if (activeNavKey === 'claims' && baseScopeItems.length === 0 && onAddEnquiry) {
                            setNewEntryBoard('claim');
                            setShowAddEntry(true);
                          } else {
                            resetAllFilters();
                          }
                        }}
                        darkMode={darkMode}
                      />
                    ) : (
                      <>
                      {/* Mobile Stacked Card List (< md) */}
                      <div className="md:hidden space-y-3">
                        {activeItems.map((enq) => {
                          const priority = getEnquiryPriority(enq);
                          const isClaim = enq.source === 'Claim Assistance';
                          return (
                            <div
                              key={enq.id}
                              className={`rounded-2xl border p-4 space-y-3 ${
                                darkMode ? 'bg-[#071526] border-white/10' : 'bg-[#F6F8FC] border-[#E5EAF1]'
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <div className="w-9 h-9 rounded-full bg-[#112440] text-white text-xs font-bold flex items-center justify-center shrink-0">
                                    {enq.fullName.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()}
                                  </div>
                                  <div className="min-w-0">
                                    <p className={`font-bold text-sm truncate ${darkMode ? 'text-white' : 'text-[#112440]'}`}>
                                      {enq.fullName}
                                    </p>
                                    <p className="text-[11px] text-slate-500 truncate">
                                      {enq.id} • {enq.serviceInterest}
                                    </p>
                                  </div>
                                </div>
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                                    priority === 'High'
                                      ? 'bg-rose-50 text-rose-700 border border-rose-200'
                                      : priority === 'Medium'
                                      ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                      : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  }`}
                                >
                                  {priority}
                                </span>
                              </div>

                              <div className="text-xs text-slate-600 space-y-1">
                                <p>{enq.countryCode || '+91'} {enq.mobile} • {enq.email}</p>
                                {enq.preferredDate && (
                                  <p className="font-semibold text-[#112440]">
                                    {enq.preferredDate} • {enq.preferredTimeSlot}
                                  </p>
                                )}
                              </div>

                              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E5EAF1]">
                                <select
                                  value={enq.status}
                                  onChange={(e) => {
                                    onUpdateEnquiryStatus(enq.id, e.target.value as EnquiryStatus);
                                    triggerToast(`Updated ${enq.id} status`);
                                  }}
                                  className="px-2.5 py-1.5 rounded-xl text-xs font-bold border border-[#E5EAF1] bg-white text-[#112440]"
                                >
                                  <option value="New">New</option>
                                  <option value="Contacted">In Progress</option>
                                  <option value="Scheduled">Scheduled</option>
                                  <option value="Closed">Closed</option>
                                </select>
                                <div className="flex items-center gap-1.5">
                                  <a
                                    href={`https://wa.me/91${enq.mobile}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="p-2 rounded-xl bg-[#FFF5ED] text-[#F47A20]"
                                    aria-label="WhatsApp"
                                  >
                                    <MessageSquare className="w-3.5 h-3.5" />
                                  </a>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onDeleteEnquiry(enq.id);
                                      triggerToast(`Deleted enquiry ${enq.id}`);
                                    }}
                                    className="p-2 rounded-xl bg-rose-50 text-rose-600"
                                    aria-label="Delete"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Desktop / Tablet Full Table (md+) */}
                      <div className="hidden md:block overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[820px]">
                        <thead className="sticky top-0 z-10">
                          <tr
                            className={`border-b text-[11px] font-semibold uppercase tracking-wider ${
                              darkMode
                                ? 'border-white/10 bg-[#071526] text-slate-300'
                                : 'border-[#E5EAF1] bg-[#F6F8FC] text-slate-500'
                            }`}
                          >
                            <th className="py-3.5 px-3.5 rounded-l-xl">Ref &amp; Source</th>
                            <th className="py-3.5 px-3.5">Client</th>
                            <th className="py-3.5 px-3.5">Service &amp; City</th>
                            <th className="py-3.5 px-3.5">Priority</th>
                            <th className="py-3.5 px-3.5">Schedule &amp; Notes</th>
                            <th className="py-3.5 px-3.5">Status</th>
                            <th className="py-3.5 px-3.5 text-right rounded-r-xl">Actions</th>
                          </tr>
                        </thead>
                        <tbody
                          className={`divide-y text-xs ${
                            darkMode ? 'divide-white/10' : 'divide-[#E5EAF1]/70'
                          }`}
                        >
                          {activeItems.map((enq) => {
                            const priority = getEnquiryPriority(enq);
                            const isClaim = enq.source === 'Claim Assistance';
                            const isEditingThisNote = editingNoteId === enq.id;
                            return (
                              <tr
                                key={enq.id}
                                className={
                                  darkMode
                                    ? 'even:bg-white/[0.02] hover:bg-white/5 transition-colors'
                                    : 'even:bg-[#F6F8FC]/60 hover:bg-[#FFF7F0]/60 transition-colors'
                                }
                              >
                                <td className="py-2.5 px-3 align-middle whitespace-nowrap">
                                  <span
                                    className={`font-mono font-bold text-xs block ${
                                      darkMode ? 'text-white' : 'text-[#112440]'
                                    }`}
                                  >
                                    {enq.id}
                                  </span>
                                  <span
                                    className={`inline-block mt-0.5 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                                      isClaim
                                        ? 'bg-rose-50 text-rose-700 border border-rose-200/70'
                                        : 'bg-[#FFF5ED] text-[#112440] border border-[#F47A20]/25'
                                    }`}
                                  >
                                    {enq.source}
                                  </span>
                                </td>

                                <td className="py-2.5 px-3 align-middle">
                                  <div className="flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-full bg-[#112440] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                                      {enq.fullName
                                        .split(' ')
                                        .map((w) => w[0])
                                        .slice(0, 2)
                                        .join('')
                                        .toUpperCase()}
                                    </div>
                                    <div className="min-w-0">
                                      <p
                                        className={`font-bold text-xs sm:text-[13px] truncate ${
                                          darkMode ? 'text-white' : 'text-[#112440]'
                                        }`}
                                      >
                                        {enq.fullName}
                                      </p>
                                      <p className="text-[11px] text-slate-500 truncate">
                                        {enq.countryCode || '+91'} {enq.mobile} • {enq.email}
                                      </p>
                                    </div>
                                  </div>
                                </td>

                                <td className="py-2.5 px-3 align-middle">
                                  <span
                                    className={`font-semibold text-xs block ${
                                      darkMode ? 'text-white' : 'text-[#112440]'
                                    }`}
                                  >
                                    {enq.serviceInterest}
                                  </span>
                                  <span className="text-[11px] text-slate-500">
                                    {enq.city ? enq.city : enq.insurer ? `Insurer: ${enq.insurer}` : enq.createdAt}
                                  </span>
                                </td>

                                <td className="py-2.5 px-3 align-middle whitespace-nowrap">
                                  <span
                                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                                      priority === 'High'
                                        ? 'bg-rose-50 text-rose-700 border-rose-200/70'
                                        : priority === 'Medium'
                                        ? 'bg-amber-50 text-amber-700 border-amber-200/70'
                                        : 'bg-emerald-50 text-emerald-700 border-emerald-200/70'
                                    }`}
                                  >
                                    <span
                                      className={`w-1.5 h-1.5 rounded-full ${
                                        priority === 'High'
                                          ? 'bg-rose-500'
                                          : priority === 'Medium'
                                          ? 'bg-amber-500'
                                          : 'bg-emerald-500'
                                      }`}
                                    />
                                    {priority}
                                  </span>
                                </td>

                                <td className="py-2.5 px-3 align-middle max-w-[230px]">
                                  {enq.preferredDate && (
                                    <p className="font-semibold text-[#112440] bg-[#FFF5ED] border border-[#F47A20]/25 rounded-md px-2 py-0.5 text-[10px] inline-block mb-1">
                                      {enq.preferredDate} • {enq.preferredTimeSlot}
                                    </p>
                                  )}
                                  {isEditingThisNote ? (
                                    <div className="space-y-1">
                                      <textarea
                                        rows={2}
                                        value={editingNoteDraft}
                                        onChange={(e) => setEditingNoteDraft(e.target.value)}
                                        className="w-full text-[11px] text-[#112440] bg-white border border-[#F47A20] rounded-lg p-1.5 focus:outline-none"
                                      />
                                      <div className="flex gap-1.5">
                                        <button
                                          type="button"
                                          onClick={() => {
                                            onUpdateEnquiry?.(enq.id, {
                                              notes: editingNoteDraft.trim() || undefined,
                                            });
                                            setEditingNoteId(null);
                                            triggerToast('Advisor note saved');
                                          }}
                                          className="px-2 py-0.5 rounded-md bg-[#112440] text-white text-[10px] font-semibold cursor-pointer"
                                        >
                                          Save
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => setEditingNoteId(null)}
                                          className="px-2 py-0.5 rounded-md border border-[#E5EAF1] text-[10px] font-semibold cursor-pointer"
                                        >
                                          Cancel
                                        </button>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="flex items-center justify-between gap-1.5">
                                      <span className="text-[11px] text-slate-500 truncate">
                                        {enq.notes || 'No notes yet'}
                                      </span>
                                      {onUpdateEnquiry && (
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setEditingNoteId(enq.id);
                                            setEditingNoteDraft(enq.notes || '');
                                          }}
                                          title="Edit advisor note"
                                          className="p-1 rounded-md text-slate-400 hover:text-[#F47A20] hover:bg-[#FFF5ED] shrink-0 cursor-pointer"
                                        >
                                          <Pencil className="w-3 h-3" />
                                        </button>
                                      )}
                                    </div>
                                  )}
                                </td>

                                <td className="py-2.5 px-3 align-middle whitespace-nowrap">
                                  <select
                                    value={enq.status}
                                    onChange={(e) => {
                                      onUpdateEnquiryStatus(enq.id, e.target.value as EnquiryStatus);
                                      triggerToast(`Updated ${enq.id} status`);
                                    }}
                                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold border cursor-pointer focus:outline-none ${
                                      enq.status === 'New'
                                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                                        : enq.status === 'Contacted'
                                        ? 'bg-sky-50 text-sky-800 border-sky-200'
                                        : enq.status === 'Scheduled'
                                        ? 'bg-[#FFF5ED] text-[#112440] border-[#F47A20]/30'
                                        : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                    }`}
                                  >
                                    <option value="New">New</option>
                                    <option value="Contacted">In Progress</option>
                                    <option value="Scheduled">Scheduled</option>
                                    <option value="Closed">Closed</option>
                                  </select>
                                </td>

                                <td className="py-2.5 px-3 align-middle text-right whitespace-nowrap">
                                  <div className="inline-flex items-center gap-1">
                                    {onUpdateEnquiry && (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          onUpdateEnquiry(enq.id, {
                                            source: isClaim ? 'Consultation Booking' : 'Claim Assistance',
                                          });
                                          triggerToast(
                                            isClaim ? 'Moved to Advisory' : 'Moved to Claim Desk'
                                          );
                                        }}
                                        title={isClaim ? 'Move to Advisory' : 'Move to Claim Desk'}
                                        className="p-1.5 rounded-lg bg-[#F6F8FC] border border-[#E5EAF1] text-[#112440] hover:border-[#F47A20] hover:text-[#F47A20] transition-colors cursor-pointer"
                                      >
                                        <ArrowRightLeft className="w-3.5 h-3.5" />
                                      </button>
                                    )}
                                    <a
                                      href={`https://wa.me/91${enq.mobile}?text=${encodeURIComponent(
                                        `Hello ${enq.fullName}, this is Money Prabha's Insurance Advisory regarding your ${enq.serviceInterest} enquiry (${enq.id}).`
                                      )}`}
                                      target="_blank"
                                      rel="noreferrer"
                                      title="WhatsApp Client"
                                      className="p-2 rounded-xl bg-[#FFF5ED] text-[#F47A20] hover:bg-[#F47A20] hover:text-white transition-colors"
                                    >
                                      <MessageSquare className="w-3.5 h-3.5" />
                                    </a>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        onDeleteEnquiry(enq.id);
                                        triggerToast(`Deleted enquiry ${enq.id}`);
                                      }}
                                      title="Delete enquiry"
                                      className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                      </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* TAB 2: MANAGE EDUCATIONAL INSIGHTS / BLOGS */}
        {activeTab === 'insights' && (
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-white rounded-3xl border border-[#E2E8F0] p-6 shadow-xs space-y-4 h-fit">
              <h2 className="font-heading text-lg font-bold text-[#10233E]">
                Publish New Insight / Guide
              </h2>
              <p className="text-xs text-[#475569]">
                Articles published here appear immediately in the Educational Insights section on the homepage.
              </p>

              <form onSubmit={handleCreateInsight} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#10233E] mb-1">
                    Article Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g., How Restoration Benefit Works in Family Floaters"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#10233E]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#10233E] mb-1">
                      Category
                    </label>
                    <select
                      value={newCategory}
                      onChange={(e) =>
                        setNewCategory(e.target.value as InsightArticle['category'])
                      }
                      className="w-full px-3 py-2.5 rounded-xl border border-[#E2E8F0] text-xs font-semibold text-[#10233E] bg-white"
                    >
                      <option value="Health Insurance">Health Insurance</option>
                      <option value="Term Insurance">Term Insurance</option>
                      <option value="Claims">Claims</option>
                      <option value="SIP & Planning">SIP &amp; Planning</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#10233E] mb-1">
                      Read Time
                    </label>
                    <input
                      type="text"
                      value={newReadTime}
                      onChange={(e) => setNewReadTime(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#E2E8F0] text-xs text-[#10233E]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#10233E] mb-1">
                    Summary *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={newSummary}
                    onChange={(e) => setNewSummary(e.target.value)}
                    placeholder="Concise, practical takeaway for Indian families..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#10233E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#10233E] mb-1">
                    Key Bullet 1
                  </label>
                  <input
                    type="text"
                    value={newTakeaway1}
                    onChange={(e) => setNewTakeaway1(e.target.value)}
                    placeholder="First key point for readers"
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E2E8F0] text-xs text-[#10233E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#10233E] mb-1">
                    Key Bullet 2
                  </label>
                  <input
                    type="text"
                    value={newTakeaway2}
                    onChange={(e) => setNewTakeaway2(e.target.value)}
                    placeholder="Second key point for readers"
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E2E8F0] text-xs text-[#10233E]"
                  />
                </div>

                {insightSavedNotice && (
                  <p className="text-xs font-semibold text-[#1D4ED8] bg-[#FFE8D6] border border-[#FFE8D6] rounded-xl p-2.5">
                    Article published to homepage Insights!
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#10233E] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Publish Insight
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {insights.map((art) => (
                <div
                  key={art.id}
                  className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-2xs flex items-start justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FFE8D6]/70 text-[#10233E] font-semibold">
                        {art.category}
                      </span>
                      <span className="text-[#1D4ED8]">{art.readTime}</span>
                      <span className="text-[#1D4ED8]">• {art.publishedDate}</span>
                    </div>
                    <h3 className="font-heading font-bold text-base text-[#10233E] mt-2">
                      {art.title}
                    </h3>
                    <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                      {art.summary}
                    </p>
                  </div>
                  <button
                    onClick={() => onDeleteInsight(art.id)}
                    title="Remove article"
                    className="p-2 rounded-xl border border-[#E2E8F0] text-rose-600 hover:bg-rose-50 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: ADVISOR PROFILE, CREDENTIALS & CONTACT DETAILS */}
        {activeTab === 'profile' && (
          <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 shadow-xs space-y-6">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#10233E]">
                Business Contact Details &amp; Approved Credentials
              </h2>
              <p className="text-xs text-[#475569] mt-1">
                Update phone, WhatsApp, business address, qualifications, and verified credentials shown on the Contact &amp; About sections.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#10233E] mb-1">
                  Display Phone Number
                </label>
                <input
                  type="text"
                  value={config.contactPhone}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, contactPhone: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#10233E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#10233E] mb-1">
                  WhatsApp Number (digits with country code, e.g., 919820045120)
                </label>
                <input
                  type="text"
                  value={config.whatsappNumber}
                  onChange={(e) =>
                    onUpdateConfig({
                      ...config,
                      whatsappNumber: e.target.value.replace(/\D/g, ''),
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#10233E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#10233E] mb-1">
                  Advisory Email Address
                </label>
                <input
                  type="email"
                  value={config.contactEmail}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, contactEmail: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#10233E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#10233E] mb-1">
                  Office Hours
                </label>
                <input
                  type="text"
                  value={config.officeHours}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, officeHours: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#10233E]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#10233E] mb-1">
                  Business Location / Office Address
                </label>
                <input
                  type="text"
                  value={config.businessAddress}
                  onChange={(e) =>
                    onUpdateConfig({
                      ...config,
                      businessAddress: e.target.value,
                      officeCity: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#10233E]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#10233E] mb-1">
                  Qualifications &amp; Legacy Summary
                </label>
                <input
                  type="text"
                  value={config.qualificationsSummary}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, qualificationsSummary: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#10233E]"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] space-y-3">
              <h3 className="font-heading text-sm font-bold text-[#10233E]">
                Approved Credentials &amp; Registrations
              </h3>
              <div className="grid sm:grid-cols-3 gap-3">
                {config.credentials.map((cred) => (
                  <div
                    key={cred.id}
                    className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 flex flex-col justify-between gap-2"
                  >
                    <div>
                      <p className="font-bold text-xs text-[#10233E]">{cred.label}</p>
                      <p className="text-[11px] text-[#6F7688] mt-1">{cred.detail}</p>
                    </div>
                    <button
                      onClick={() =>
                        onUpdateConfig({
                          ...config,
                          credentials: config.credentials.filter((c) => c.id !== cred.id),
                        })
                      }
                      className="text-[11px] text-rose-600 font-semibold self-start hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <div className="grid sm:grid-cols-3 gap-3 pt-2">
                <input
                  type="text"
                  value={newCredLabel}
                  onChange={(e) => setNewCredLabel(e.target.value)}
                  placeholder="Credential Title (when approved)"
                  className="px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs text-[#10233E]"
                />
                <input
                  type="text"
                  value={newCredDetail}
                  onChange={(e) => setNewCredDetail(e.target.value)}
                  placeholder="Description or verified registration detail"
                  className="px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs text-[#10233E]"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newCredLabel.trim()) return;
                    onUpdateConfig({
                      ...config,
                      credentials: [
                        ...config.credentials,
                        {
                          id: `cred-${Date.now()}`,
                          label: newCredLabel.trim(),
                          detail: newCredDetail.trim() || 'Verified advisory credential.',
                        },
                      ],
                    });
                    setNewCredLabel('');
                    setNewCredDetail('');
                  }}
                  className="px-4 py-2 rounded-xl bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
                >
                  + Add Approved Credential
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: EDITABLE STATS & CONSULTATION FEE SETTINGS */}
        {/* TAB: USER MANAGEMENT */}
        {activeTab === 'users' && (
          <UserManagementPanel
            users={managedUsers}
            onChangeUsers={updateManagedUsers}
            darkMode={darkMode}
            activeSubView={usersSubView}
          />
        )}

        {/* TAB: MONITORING & LOGS */}
        {activeTab === 'monitoring' && (
          <MonitoringLogsPanel logs={monitoringLogs} darkMode={darkMode} />
        )}

        {/* TAB: REPORTS & EXPORT */}
        {activeTab === 'reports' && (
          <ReportsExportPanel
            enquiries={enquiries}
            schedule={notifSettings.reportSchedule}
            scheduleEmail={notifSettings.scheduleEmail}
            onUpdateSchedule={(reportSchedule, scheduleEmail) =>
              updateNotifSettings({ ...notifSettings, reportSchedule, scheduleEmail })
            }
            onExportCsv={handleExportCsv}
            darkMode={darkMode}
            activeSubView={reportsSubView}
          />
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            {(settingsSubView === 'alerts' || settingsSubView === 'security' || settingsSubView === 'all') && (
              <NotificationsSettingsCard
                settings={notifSettings}
                onChange={updateNotifSettings}
                adminPasscode={config.adminPasscode}
                onChangePasscode={(newPass) => onUpdateConfig({ ...config, adminPasscode: newPass })}
                darkMode={darkMode}
                activeSubView={settingsSubView === 'stats' ? 'all' : settingsSubView}
              />
            )}
            {(settingsSubView === 'stats' || settingsSubView === 'all') && (
          <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 shadow-xs space-y-6 max-w-2xl">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#10233E]">
                Central Statistics &amp; Consultation Fee Settings
              </h2>
              <p className="text-xs text-[#475569] mt-1">
                Changes reflect immediately across the public homepage and booking modal.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#10233E] mb-1">
                  Years Experience
                </label>
                <input
                  type="text"
                  value={config.stats.yearsExperience}
                  onChange={(e) => updateStat('yearsExperience', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-sm text-[#10233E]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#10233E] mb-1">
                  Consultations
                </label>
                <input
                  type="text"
                  value={config.stats.consultations}
                  onChange={(e) => updateStat('consultations', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-sm text-[#10233E]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#10233E] mb-1">
                  Google Rating
                </label>
                <input
                  type="text"
                  value={config.stats.googleRating}
                  onChange={(e) => updateStat('googleRating', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-sm text-[#10233E]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#10233E] mb-1">
                  Family Legacy (Years)
                </label>
                <input
                  type="text"
                  value={config.stats.familyLegacyYears}
                  onChange={(e) => updateStat('familyLegacyYears', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-sm text-[#10233E]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#10233E] mb-1">
                  Families Helped
                </label>
                <input
                  type="text"
                  value={config.stats.familiesHelped}
                  onChange={(e) => updateStat('familiesHelped', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-sm text-[#10233E]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#10233E] mb-1">
                  Claim Assistance
                </label>
                <input
                  type="text"
                  value={config.stats.claimsProcessed}
                  onChange={(e) => updateStat('claimsProcessed', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-sm text-[#10233E]"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] space-y-3">
              <label className="flex items-center justify-between p-3.5 rounded-xl border border-[#E2E8F0] cursor-pointer">
                <div>
                  <span className="block text-sm font-semibold text-[#10233E]">
                    Enable Paid Consultation Mode
                  </span>
                  <span className="text-xs text-[#475569]">
                    Toggle between Complimentary (₹0) and Paid 1:1 advisory sessions
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={config.consultation.isPaid}
                  onChange={(e) =>
                    onUpdateConfig({
                      ...config,
                      consultation: { ...config.consultation, isPaid: e.target.checked },
                    })
                  }
                />
              </label>

              {config.consultation.isPaid && (
                <div>
                  <label className="block text-xs font-semibold text-[#1D4ED8] mb-1">
                    Consultation Fee (INR)
                  </label>
                  <input
                    type="number"
                    value={config.consultation.feeInr}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...config,
                        consultation: {
                          ...config.consultation,
                          feeInr: Number(e.target.value) || 0,
                        },
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#10233E]"
                  />
                </div>
              )}
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={onResetConfig}
                className="px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-xs font-semibold text-[#1D4ED8] hover:bg-slate-100 cursor-pointer"
              >
                Reset All Defaults
              </button>
            </div>
          </div>
            )}
          </div>
        )}
          </>
          )}
        </main>
      </div>

      {/* SaaS Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl bg-[#112440] text-white px-4 py-3 text-xs font-semibold shadow-2xl border border-white/15 transition-all duration-300 animate-bounce">
          <span className="w-6 h-6 rounded-full bg-[#F47A20]/20 text-[#F47A20] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-4 h-4" />
          </span>
          <span>{toastMsg}</span>
          <button
            type="button"
            onClick={() => setToastMsg(null)}
            className="text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
