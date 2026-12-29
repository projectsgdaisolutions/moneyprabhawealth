import React, { useState, useMemo } from 'react';
import {
  Activity,
  AlertTriangle,
  Bell,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  FileSpreadsheet,
  FileText,
  History,
  Lock,
  Pencil,
  Plus,
  Search,
  Shield,
  Trash2,
  UserCheck,
  UserX,
  Inbox,
  X,
} from 'lucide-react';
import type { LeadEnquiry } from '../types/advisory';

// =========================================================================
// SHARED SAAS UI PRIMITIVES: EMPTY STATE & SKELETON LOADER
// =========================================================================
export const AdminEmptyState: React.FC<{
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  darkMode?: boolean;
}> = ({ title, description, actionLabel, onAction, darkMode = false }) => (
  <div
    className={`rounded-2xl border border-dashed py-12 px-6 text-center flex flex-col items-center justify-center transition-all ${
      darkMode
        ? 'bg-[#0F233D]/50 border-white/15 text-white'
        : 'bg-[#F6F8FC] border-[#E5EAF1] text-[#112440]'
    }`}
  >
    {/* Minimal Fintech SVG Illustration */}
    <svg viewBox="0 0 120 84" className="w-24 h-16 mb-3" fill="none" aria-hidden="true">
      <rect x="14" y="14" width="92" height="58" rx="12" fill={darkMode ? '#183559' : '#FFFFFF'} stroke={darkMode ? '#2C4D75' : '#E5EAF1'} strokeWidth="2" />
      <rect x="26" y="26" width="40" height="7" rx="3.5" fill={darkMode ? '#2C4D75' : '#E5EAF1'} />
      <rect x="26" y="39" width="68" height="6" rx="3" fill={darkMode ? '#244166' : '#F1F5F9'} />
      <rect x="26" y="50" width="48" height="6" rx="3" fill={darkMode ? '#244166' : '#F1F5F9'} />
      <circle cx="92" cy="24" r="14" fill="#F47A20" fillOpacity="0.16" />
      <circle cx="92" cy="24" r="8" fill="#F47A20" />
      <path d="M89 24l2 2 4-4" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <h4 className="font-heading font-bold text-sm">{title}</h4>
    <p className={`text-xs mt-1 max-w-sm ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>
      {description}
    </p>
    {actionLabel && onAction && (
      <button
        type="button"
        onClick={onAction}
        className="mt-4 px-4 py-2 rounded-[10px] bg-[#112440] hover:bg-[#F47A20] active:scale-[0.98] text-white text-xs font-semibold transition-all cursor-pointer"
      >
        {actionLabel}
      </button>
    )}
  </div>
);

export const AdminDashboardSkeleton: React.FC<{ darkMode?: boolean }> = ({ darkMode = false }) => {
  const pulse = darkMode ? 'bg-white/10' : 'bg-slate-200/70';
  const card = darkMode ? 'bg-[#0F233D] border-white/10' : 'bg-white border-slate-200/80';
  return (
    <div className="space-y-6 animate-pulse">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className={`rounded-2xl border p-5 space-y-3 ${card}`}>
            <div className={`h-3 w-24 rounded-md ${pulse}`} />
            <div className={`h-7 w-16 rounded-lg ${pulse}`} />
            <div className={`h-2.5 w-28 rounded-md ${pulse}`} />
          </div>
        ))}
      </div>
      <div className={`rounded-2xl border p-6 space-y-4 ${card}`}>
        <div className="flex justify-between items-center">
          <div className={`h-4 w-48 rounded-md ${pulse}`} />
          <div className={`h-7 w-28 rounded-xl ${pulse}`} />
        </div>
        <div className="grid grid-cols-7 gap-3 items-end h-36 pt-4">
          {[45, 70, 55, 85, 95, 65, 80].map((h, i) => (
            <div key={i} className={`w-full rounded-t-lg ${pulse}`} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
};

export type AdminUserRole = 'Admin' | 'Senior Advisor' | 'Claim Specialist' | 'Client';

export interface AdminManagedUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: AdminUserRole;
  permissions: string[];
  status: 'Active' | 'Blocked';
  lastActive: string;
  activityLog: { time: string; action: string }[];
}

export interface MonitoringLogEntry {
  id: string;
  timestamp: string;
  endpoint: string;
  agent: string;
  status: 'Success' | 'Failed';
  statusCode: number;
  executionMs: number;
  errorMessage?: string;
}

export interface NotificationSettingsState {
  failedApiAlerts: boolean;
  newUserNotifications: boolean;
  systemHealthAlerts: boolean;
  reportSchedule: 'Off' | 'Daily' | 'Weekly' | 'Monthly';
  scheduleEmail: string;
}

const ALL_PERMISSIONS = [
  'View Enquiries',
  'Edit Leads',
  'Manage Claims',
  'Export Reports',
  'Manage Users',
  'System Settings',
];

const ROLE_DEFAULT_PERMS: Record<AdminUserRole, string[]> = {
  Admin: ALL_PERMISSIONS,
  'Senior Advisor': ['View Enquiries', 'Edit Leads', 'Export Reports'],
  'Claim Specialist': ['View Enquiries', 'Manage Claims', 'Export Reports'],
  Client: ['View Enquiries'],
};

export const INITIAL_ADMIN_USERS: AdminManagedUser[] = [
  {
    id: 'USR-101',
    fullName: 'Vishwajit',
    email: 'advisory@moneyprabha.in',
    phone: '+91 98200 45120',
    role: 'Admin',
    permissions: ALL_PERMISSIONS,
    status: 'Active',
    lastActive: 'Just now',
    activityLog: [
      { time: 'Today, 06:00 AM', action: 'Signed in to Admin Portal' },
      { time: 'Yesterday, 05:40 PM', action: 'Updated Claim Desk status for CLM-41627' },
    ],
  },
  {
    id: 'USR-102',
    fullName: 'Rahul Sharma',
    email: 'rahul.sharma@example.in',
    phone: '+91 98201 11223',
    role: 'Client',
    permissions: ['View Enquiries'],
    status: 'Active',
    lastActive: '2 hrs ago',
    activityLog: [
      { time: 'Today, 04:10 AM', action: 'Submitted Health Insurance Quote' },
      { time: '3 days ago', action: 'Viewed Family Health Plan Guide' },
    ],
  },
  {
    id: 'USR-103',
    fullName: 'Pooja Verma',
    email: 'pooja.verma@example.in',
    phone: '+91 98202 33445',
    role: 'Senior Advisor',
    permissions: ['View Enquiries', 'Edit Leads', 'Export Reports'],
    status: 'Active',
    lastActive: '5 hrs ago',
    activityLog: [
      { time: 'Yesterday, 07:15 PM', action: 'Scheduled 1:1 Term Consultation' },
    ],
  },
  {
    id: 'USR-104',
    fullName: 'Akash Mishra',
    email: 'akash.mishra@example.in',
    phone: '+91 98203 55667',
    role: 'Claim Specialist',
    permissions: ['View Enquiries', 'Manage Claims', 'Export Reports'],
    status: 'Active',
    lastActive: '1 day ago',
    activityLog: [
      { time: '2 days ago', action: 'Reviewed Cashless Pre-auth Documents' },
    ],
  },
];

export const INITIAL_MONITORING_LOGS: MonitoringLogEntry[] = [
  {
    id: 'LOG-901',
    timestamp: '06:08:14 AM',
    endpoint: 'POST /api/quotes/health',
    agent: 'Health Quote Engine',
    status: 'Success',
    statusCode: 200,
    executionMs: 118,
  },
  {
    id: 'LOG-902',
    timestamp: '05:54:02 AM',
    endpoint: 'POST /api/quotes/term',
    agent: 'Term Quote Engine',
    status: 'Success',
    statusCode: 200,
    executionMs: 142,
  },
  {
    id: 'LOG-903',
    timestamp: '05:41:29 AM',
    endpoint: 'POST /api/crm/sync-lead',
    agent: 'CRM Sync Worker',
    status: 'Failed',
    statusCode: 504,
    executionMs: 2840,
    errorMessage: 'Gateway timeout while syncing external webhook (retried & queued locally)',
  },
  {
    id: 'LOG-904',
    timestamp: '05:22:10 AM',
    endpoint: 'POST /api/claims/assist',
    agent: 'Claim Desk Agent',
    status: 'Success',
    statusCode: 200,
    executionMs: 96,
  },
  {
    id: 'LOG-905',
    timestamp: '04:58:45 AM',
    endpoint: 'POST /api/sip/assessment',
    agent: 'SIP Risk Profiler',
    status: 'Success',
    statusCode: 200,
    executionMs: 164,
  },
  {
    id: 'LOG-906',
    timestamp: '04:12:33 AM',
    endpoint: 'GET /api/insurers/policy-wording',
    agent: 'Policy Checker',
    status: 'Failed',
    statusCode: 404,
    executionMs: 310,
    errorMessage: 'Policy PDF metadata not found for legacy rider code R-09',
  },
];

// =========================================================================
// 1. DAILY / WEEKLY ACTIVITY GRAPH
// =========================================================================
export const ActivityTrendChart: React.FC<{
  enquiries: LeadEnquiry[];
  darkMode: boolean;
}> = ({ enquiries, darkMode }) => {
  const [period, setPeriod] = useState<'daily' | 'weekly'>('daily');
  const [chartType, setChartType] = useState<'line' | 'bar'>('line');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const bars = useMemo(() => {
    if (period === 'daily') {
      return [
        { label: 'Mon', requests: 12, success: 11 },
        { label: 'Tue', requests: 18, success: 17 },
        { label: 'Wed', requests: 15, success: 15 },
        { label: 'Thu', requests: 22, success: 21 },
        { label: 'Fri', requests: 26, success: 25 },
        { label: 'Sat', requests: 19, success: 18 },
        { label: 'Today', requests: Math.max(8, enquiries.length * 2 + 6), success: Math.max(8, enquiries.length * 2 + 5) },
      ];
    }
    return [
      { label: 'Week 1', requests: 64, success: 61 },
      { label: 'Week 2', requests: 78, success: 75 },
      { label: 'Week 3', requests: 92, success: 89 },
      { label: 'Week 4', requests: Math.max(85, 80 + enquiries.length * 3), success: Math.max(82, 78 + enquiries.length * 3) },
    ];
  }, [period, enquiries.length]);

  const maxVal = Math.max(...bars.map((b) => b.requests), 1);
  const totalReq = bars.reduce((acc, b) => acc + b.requests, 0);
  const totalSuc = bars.reduce((acc, b) => acc + b.success, 0);
  const successRate = Math.round((totalSuc / Math.max(1, totalReq)) * 100);

  // Smooth SVG path coordinates for Line + Gradient Area chart
  const svgW = 560;
  const svgH = 140;
  const padX = 24;
  const padY = 18;
  const ptsReq = bars.map((b, i) => {
    const x = padX + (i * (svgW - padX * 2)) / Math.max(1, bars.length - 1);
    const y = svgH - padY - ((b.requests / maxVal) * (svgH - padY * 2));
    return { x, y, ...b };
  });
  const ptsSuc = bars.map((b, i) => {
    const x = padX + (i * (svgW - padX * 2)) / Math.max(1, bars.length - 1);
    const y = svgH - padY - ((b.success / maxVal) * (svgH - padY * 2));
    return { x, y, ...b };
  });

  const buildSmoothPath = (pts: { x: number; y: number }[]) => {
    if (pts.length === 0) return '';
    return pts.reduce((acc, pt, idx, arr) => {
      if (idx === 0) return `M ${pt.x} ${pt.y}`;
      const prev = arr[idx - 1];
      const cx = (prev.x + pt.x) / 2;
      return `${acc} C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
    }, '');
  };

  const reqLine = buildSmoothPath(ptsReq);
  const sucLine = buildSmoothPath(ptsSuc);
  const reqArea = `${reqLine} L ${ptsReq[ptsReq.length - 1].x} ${svgH - padY} L ${ptsReq[0].x} ${svgH - padY} Z`;

  return (
    <div
      className={`rounded-2xl border p-5 sm:p-6 transition-all duration-200 space-y-5 ${
        darkMode
          ? 'bg-[#0F233D] border-white/10 text-white'
          : 'bg-white border-[#E5EAF1] text-[#112440] shadow-[0_2px_8px_rgba(17,36,64,0.04)] hover:shadow-[0_8px_24px_rgba(17,36,64,0.07)]'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#F47A20]/20 to-[#F47A20]/5 text-[#F47A20] flex items-center justify-center">
              <Activity className="w-4 h-4" />
            </span>
            <h3 className="font-heading font-bold text-sm sm:text-base tracking-tight">
              Daily / Weekly Request Activity
            </h3>
            <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70 text-[11px] font-semibold">
              ↑ {successRate}% SLA Success
            </span>
          </div>
          <p className={`text-xs mt-1 ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>
            Switch between smooth gradient line and rounded bar views with live hover tooltips.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div
            className={`inline-flex rounded-[10px] p-1 border text-xs font-semibold ${
              darkMode ? 'bg-[#071526] border-white/10' : 'bg-[#F6F8FC] border-[#E5EAF1]'
            }`}
          >
            {(['line', 'bar'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setChartType(t)}
                className={`px-2.5 py-1 rounded-lg capitalize cursor-pointer transition-all ${
                  chartType === t
                    ? 'bg-[#F47A20] text-white shadow-xs'
                    : darkMode
                    ? 'text-slate-300 hover:text-white'
                    : 'text-slate-600 hover:text-[#112440]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div
            className={`inline-flex rounded-[10px] p-1 border text-xs font-semibold ${
              darkMode ? 'bg-[#071526] border-white/10' : 'bg-[#F6F8FC] border-[#E5EAF1]'
            }`}
          >
            {(['daily', 'weekly'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className={`px-3 py-1 rounded-lg capitalize cursor-pointer transition-all ${
                  period === p
                    ? 'bg-[#112440] text-white shadow-xs'
                    : darkMode
                    ? 'text-slate-300 hover:text-white'
                    : 'text-slate-600 hover:text-[#112440]'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {chartType === 'line' ? (
        <div className="relative pt-2">
          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-44 overflow-visible">
            <defs>
              <linearGradient id="mpAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F47A20" stopOpacity="0.26" />
                <stop offset="100%" stopColor="#F47A20" stopOpacity="0.01" />
              </linearGradient>
            </defs>
            {[0.2, 0.5, 0.8].map((ratio, idx) => (
              <line
                key={idx}
                x1={padX}
                x2={svgW - padX}
                y1={svgH * ratio}
                y2={svgH * ratio}
                stroke={darkMode ? 'rgba(255,255,255,0.08)' : '#E5EAF1'}
                strokeDasharray="4 4"
              />
            ))}
            <path d={reqArea} fill="url(#mpAreaGrad)" />
            <path
              d={reqLine}
              fill="none"
              stroke={darkMode ? '#60A5FA' : '#112440'}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d={sucLine}
              fill="none"
              stroke="#F47A20"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {ptsReq.map((pt, idx) => {
              const isHov = hoveredIdx === idx;
              return (
                <g
                  key={pt.label}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="cursor-pointer"
                >
                  <circle cx={pt.x} cy={pt.y} r={isHov ? 6 : 4} fill={darkMode ? '#60A5FA' : '#112440'} stroke="#FFFFFF" strokeWidth="2" />
                  <circle cx={ptsSuc[idx].x} cy={ptsSuc[idx].y} r={isHov ? 6 : 4} fill="#F47A20" stroke="#FFFFFF" strokeWidth="2" />
                </g>
              );
            })}
          </svg>

          {hoveredIdx !== null && bars[hoveredIdx] && (
            <div className="absolute top-1 right-2 rounded-xl bg-[#112440] text-white px-3 py-1.5 text-[11px] shadow-lg pointer-events-none">
              <span className="font-bold text-[#FDBA74]">{bars[hoveredIdx].label}:</span>{' '}
              {bars[hoveredIdx].requests} requests • {bars[hoveredIdx].success} completed
            </div>
          )}

          <div className={`grid ${period === 'weekly' ? 'grid-cols-4' : 'grid-cols-7'} text-center mt-1`}>
            {bars.map((b, idx) => (
              <span
                key={b.label}
                className={`text-[11px] font-semibold transition-colors ${
                  hoveredIdx === idx ? 'text-[#F47A20]' : darkMode ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                {b.label}
              </span>
            ))}
          </div>
        </div>
      ) : (
      <div className="relative pt-6">
        <div className="absolute inset-x-0 top-6 bottom-7 flex flex-col justify-between pointer-events-none">
          {[0, 1, 2].map((line) => (
            <div
              key={line}
              className={`border-b border-dashed w-full ${
                darkMode ? 'border-white/10' : 'border-[#E5EAF1]'
              }`}
            />
          ))}
        </div>

        <div className={`relative grid ${period === 'weekly' ? 'grid-cols-4' : 'grid-cols-7'} gap-2 sm:gap-4 items-end h-44`}>
          {bars.map((b, idx) => {
            const reqH = Math.round((b.requests / maxVal) * 100);
            const sucH = Math.round((b.success / maxVal) * 100);
            const isHovered = hoveredIdx === idx;
            const rate = Math.round((b.success / Math.max(1, b.requests)) * 100);
            return (
              <div
                key={b.label}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="relative flex flex-col items-center justify-end h-full gap-1.5 group cursor-pointer"
              >
                {isHovered && (
                  <div className="absolute -top-11 z-20 whitespace-nowrap rounded-xl bg-[#112440] text-white px-2.5 py-1.5 text-[10px] shadow-lg pointer-events-none">
                    <p className="font-bold text-[#FDBA74]">{b.label} • {rate}%</p>
                    <p>Req: {b.requests} | Done: {b.success}</p>
                  </div>
                )}

                <span className={`text-[10px] font-bold transition-colors ${isHovered ? 'text-[#F47A20]' : darkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                  {b.requests}
                </span>
                <div className="w-full max-w-[42px] flex items-end justify-center gap-1.5 h-32">
                  <div
                    className="w-3.5 sm:w-4 rounded-t-lg transition-all duration-500 ease-out group-hover:opacity-90"
                    style={{
                      height: `${Math.max(12, reqH)}%`,
                      background: darkMode ? 'linear-gradient(to top, #3B82F6, #60A5FA)' : 'linear-gradient(to top, #112440, #234578)',
                    }}
                  />
                  <div
                    className="w-3.5 sm:w-4 rounded-t-lg transition-all duration-500 ease-out group-hover:brightness-110"
                    style={{
                      height: `${Math.max(10, sucH)}%`,
                      background: 'linear-gradient(to top, #EA580C, #F47A20)',
                    }}
                  />
                </div>
                <span className={`text-[11px] font-semibold ${isHovered ? 'text-[#F47A20]' : darkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                  {b.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      )}

      <div className={`flex flex-wrap items-center justify-between gap-3 text-[11px] pt-3 border-t ${darkMode ? 'border-white/10' : 'border-slate-100'}`}>
        <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>
          Total in view: <strong className={darkMode ? 'text-white' : 'text-[#112440]'}>{totalReq} requests</strong>
        </span>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 font-medium">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: darkMode ? '#60A5FA' : '#112440' }}
            />
            Total Requests
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F47A20]" />
            Successful Executions
          </span>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 2. USER MANAGEMENT PANEL
// =========================================================================
export const UserManagementPanel: React.FC<{
  users: AdminManagedUser[];
  onChangeUsers: (next: AdminManagedUser[]) => void;
  darkMode: boolean;
  activeSubView?: 'all' | 'roles' | 'activity';
}> = ({ users, onChangeUsers, darkMode, activeSubView = 'all' }) => {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'All' | AdminUserRole>('All');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<AdminUserRole>('Client');
  const [perms, setPerms] = useState<string[]>(ROLE_DEFAULT_PERMS.Client);
  const [historyUser, setHistoryUser] = useState<AdminManagedUser | null>(null);

  const filtered = users.filter((u) => {
    const matchRole = roleFilter === 'All' || u.role === roleFilter;
    const q = search.trim().toLowerCase();
    const matchQ =
      !q ||
      u.fullName.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.phone.includes(q);
    return matchRole && matchQ;
  });

  const openAdd = () => {
    setEditingId(null);
    setName('');
    setEmail('');
    setPhone('');
    setRole('Client');
    setPerms(ROLE_DEFAULT_PERMS.Client);
    setShowForm(true);
  };

  const openEdit = (u: AdminManagedUser) => {
    setEditingId(u.id);
    setName(u.fullName);
    setEmail(u.email);
    setPhone(u.phone);
    setRole(u.role);
    setPerms(u.permissions);
    setShowForm(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    if (editingId) {
      onChangeUsers(
        users.map((u) =>
          u.id === editingId
            ? {
                ...u,
                fullName: name.trim(),
                email: email.trim(),
                phone: phone.trim() || u.phone,
                role,
                permissions: perms,
                activityLog: [
                  { time: 'Just now', action: `Profile & permissions updated (${role})` },
                  ...u.activityLog,
                ],
              }
            : u
        )
      );
    } else {
      const newUser: AdminManagedUser = {
        id: `USR-${Math.floor(200 + Math.random() * 799)}`,
        fullName: name.trim(),
        email: email.trim(),
        phone: phone.trim() || '+91 98000 00000',
        role,
        permissions: perms,
        status: 'Active',
        lastActive: 'Just now',
        activityLog: [{ time: 'Just now', action: `Account created with role ${role}` }],
      };
      onChangeUsers([newUser, ...users]);
    }
    setShowForm(false);
  };

  const toggleBlock = (id: string) => {
    onChangeUsers(
      users.map((u) =>
        u.id === id
          ? {
              ...u,
              status: u.status === 'Active' ? 'Blocked' : 'Active',
              activityLog: [
                {
                  time: 'Just now',
                  action: u.status === 'Active' ? 'User blocked by Admin' : 'User unblocked by Admin',
                },
                ...u.activityLog,
              ],
            }
          : u
      )
    );
  };

  const handleExportUsers = () => {
    const headers = ['ID', 'Name', 'Email', 'Phone', 'Role', 'Status', 'Permissions', 'Last Active'];
    const rows = filtered.map((u) => [
      u.id,
      u.fullName,
      u.email,
      u.phone,
      u.role,
      u.status,
      u.permissions.join('; '),
      u.lastActive,
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `money-prabha-users-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const cardBg = darkMode
    ? 'bg-[#0F233D] border-white/10 text-white shadow-xs'
    : 'bg-white border-slate-200/80 text-[#112440] shadow-[0_1px_3px_rgba(17,36,64,0.04)]';

  return (
    <div className="space-y-6">
      {activeSubView === 'all' && (
      <div className={`rounded-2xl border p-5 sm:p-6 space-y-5 transition-all ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-xl font-bold">User Management &amp; Permissions</h2>
            <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-300' : 'text-[#475569]'}`}>
              Add, edit, block/unblock users, assign roles &amp; permissions, and inspect activity history.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportUsers}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-xs font-semibold hover:border-[#F47B20] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#F47B20]" />
              Export Users CSV
            </button>
            <button
              type="button"
              onClick={openAdd}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F47B20] hover:bg-[#DC6812] text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add User
            </button>
          </div>
        </div>

        {/* Add / Edit User Form */}
        {showForm && (
          <form
            onSubmit={handleSave}
            className={`rounded-2xl border p-4 space-y-3 ${
              darkMode ? 'bg-[#07182E] border-white/15' : 'bg-[#F8FAFC] border-[#FCD9BD]'
            }`}
          >
            <div className="flex items-center justify-between">
              <p className="font-heading font-bold text-sm">
                {editingId ? 'Edit User & Permissions' : 'Create New User'}
              </p>
              <button type="button" onClick={() => setShowForm(false)} className="cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name *"
                className="px-3 py-2 rounded-xl border border-[#E2E8F0] bg-white text-xs text-[#0A2240]"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address *"
                className="px-3 py-2 rounded-xl border border-[#E2E8F0] bg-white text-xs text-[#0A2240]"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number"
                className="px-3 py-2 rounded-xl border border-[#E2E8F0] bg-white text-xs text-[#0A2240]"
              />
              <select
                value={role}
                onChange={(e) => {
                  const r = e.target.value as AdminUserRole;
                  setRole(r);
                  setPerms(ROLE_DEFAULT_PERMS[r]);
                }}
                className="px-3 py-2 rounded-xl border border-[#E2E8F0] bg-white text-xs font-semibold text-[#0A2240]"
              >
                <option value="Admin">Admin</option>
                <option value="Senior Advisor">Senior Advisor</option>
                <option value="Claim Specialist">Claim Specialist</option>
                <option value="Client">Client</option>
              </select>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {ALL_PERMISSIONS.map((p) => {
                const checked = perms.includes(p);
                return (
                  <label
                    key={p}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer ${
                      checked
                        ? 'bg-[#FFF5ED] border-[#F47B20] text-[#0A2240]'
                        : 'bg-white border-[#E2E8F0] text-[#475569]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setPerms((prev) =>
                          prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
                        )
                      }
                      className="accent-[#F47B20]"
                    />
                    {p}
                  </label>
                );
              })}
            </div>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#0A2240] hover:bg-[#F47B20] text-white text-xs font-bold cursor-pointer"
            >
              {editingId ? 'Save Changes' : 'Create User'}
            </button>
          </form>
        )}

        {/* Filter Bar */}
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="flex items-center gap-2 bg-white border border-[#E2E8F0] rounded-xl px-3 py-2">
            <Search className="w-4 h-4 text-[#F47B20]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search user name, email or phone..."
              className="w-full text-xs text-[#0A2240] focus:outline-none"
            />
          </div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as 'All' | AdminUserRole)}
            className="bg-white border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs font-semibold text-[#0A2240]"
          >
            <option value="All">All Roles ({users.length})</option>
            <option value="Admin">Admin</option>
            <option value="Senior Advisor">Senior Advisor</option>
            <option value="Claim Specialist">Claim Specialist</option>
            <option value="Client">Client</option>
          </select>
        </div>

        {/* Users Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] text-[11px] uppercase text-[#64748B]">
                <th className="py-3 px-3">User</th>
                <th className="py-3 px-3">Role &amp; Permissions</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Last Active</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]/60">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8">
                    <AdminEmptyState
                      title="No matching users"
                      description="Try clearing your search query or switching the role filter."
                      actionLabel="Reset Filters"
                      onAction={() => {
                        setSearch('');
                        setRoleFilter('All');
                      }}
                      darkMode={darkMode}
                    />
                  </td>
                </tr>
              ) : filtered.map((u) => (
                <tr key={u.id} className={darkMode ? 'hover:bg-white/5 transition-colors' : 'hover:bg-[#F6F8FC] transition-colors'}>
                  <td className="py-3 px-3">
                    <p className="font-bold">{u.fullName}</p>
                    <p className={`text-[11px] ${darkMode ? 'text-slate-300' : 'text-[#64748B]'}`}>
                      {u.email} • {u.phone}
                    </p>
                  </td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FFF5ED] text-[#0A2240] text-[11px] font-bold">
                      <Shield className="w-3 h-3 text-[#F47B20]" />
                      {u.role}
                    </span>
                    <p className={`text-[10px] mt-1 ${darkMode ? 'text-slate-300' : 'text-[#64748B]'}`}>
                      {u.permissions.slice(0, 3).join(', ')}
                      {u.permissions.length > 3 ? ` +${u.permissions.length - 3}` : ''}
                    </p>
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        u.status === 'Active'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-rose-100 text-rose-700'
                      }`}
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-xs">{u.lastActive}</td>
                  <td className="py-3 px-3">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => setHistoryUser(u)}
                        title="Activity History"
                        className="p-1.5 rounded-lg border border-[#E2E8F0] bg-white text-[#0A2240] hover:border-[#F47B20] cursor-pointer"
                      >
                        <History className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openEdit(u)}
                        title="Edit User"
                        className="p-1.5 rounded-lg border border-[#E2E8F0] bg-white text-[#0A2240] hover:border-[#F47B20] cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleBlock(u.id)}
                        title={u.status === 'Active' ? 'Block User' : 'Unblock User'}
                        className="p-1.5 rounded-lg border border-[#E2E8F0] bg-white text-[#F47B20] hover:bg-[#FFF5ED] cursor-pointer"
                      >
                        {u.status === 'Active' ? (
                          <UserX className="w-3.5 h-3.5" />
                        ) : (
                          <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => onChangeUsers(users.filter((x) => x.id !== u.id))}
                        title="Delete User"
                        className="p-1.5 rounded-lg border border-[#E2E8F0] bg-white text-rose-600 hover:bg-rose-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      )}

      {activeSubView === 'roles' && (
        <div className={`rounded-3xl border p-6 space-y-5 ${cardBg}`}>
          <div>
            <h2 className="font-heading text-xl font-bold">Roles &amp; Permissions Matrix</h2>
            <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-300' : 'text-[#475569]'}`}>
              Review default permissions and active team members assigned to each access role.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {(['Admin', 'Senior Advisor', 'Claim Specialist', 'Client'] as AdminUserRole[]).map((roleName) => {
              const roleUsers = users.filter((u) => u.role === roleName);
              return (
                <div
                  key={roleName}
                  className={`rounded-2xl border p-4 space-y-3 ${
                    darkMode ? 'bg-[#07182E] border-white/10' : 'bg-[#F8FAFC] border-[#E2E8F0]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-[#F47B20]" />
                      <h3 className="font-heading font-bold text-sm">{roleName}</h3>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FFF5ED] text-[#0A2240] border border-[#FCD9BD] text-[11px] font-bold">
                      {roleUsers.length} {roleUsers.length === 1 ? 'member' : 'members'}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {ROLE_DEFAULT_PERMS[roleName].map((perm) => (
                      <span
                        key={perm}
                        className="px-2 py-0.5 rounded-md bg-white border border-[#E2E8F0] text-[11px] font-semibold text-[#0A2240]"
                      >
                        {perm}
                      </span>
                    ))}
                  </div>
                  <div className={`pt-2 border-t text-[11px] ${darkMode ? 'border-white/10 text-slate-300' : 'border-[#E2E8F0] text-[#475569]'}`}>
                    Assigned:{' '}
                    {roleUsers.length > 0
                      ? roleUsers.map((u) => u.fullName).join(', ')
                      : 'No users assigned'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeSubView === 'activity' && (
        <div className={`rounded-3xl border p-6 space-y-5 ${cardBg}`}>
          <div>
            <h2 className="font-heading text-xl font-bold">User Activity &amp; Audit History</h2>
            <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-300' : 'text-[#475569]'}`}>
              Chronological audit trail of logins, profile updates, role changes, and account actions.
            </p>
          </div>
          <div className="space-y-2.5">
            {users.flatMap((u) =>
              u.activityLog.map((act, idx) => ({
                id: `${u.id}-${idx}`,
                userName: u.fullName,
                role: u.role,
                status: u.status,
                action: act.action,
                time: act.time,
              }))
            ).map((entry) => (
              <div
                key={entry.id}
                className={`rounded-2xl border p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs ${
                  darkMode ? 'bg-[#07182E] border-white/10' : 'bg-[#F8FAFC] border-[#E2E8F0]'
                }`}
              >
                <div>
                  <p className="font-bold">
                    {entry.userName}{' '}
                    <span className="font-normal text-[#F47B20] ml-1">({entry.role})</span>
                  </p>
                  <p className={`mt-0.5 ${darkMode ? 'text-slate-300' : 'text-[#475569]'}`}>
                    {entry.action}
                  </p>
                </div>
                <span className={`text-[11px] font-semibold ${darkMode ? 'text-slate-400' : 'text-[#64748B]'}`}>
                  {entry.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* User Activity History Modal */}
      {historyUser && (
        <div className="fixed inset-0 z-50 bg-[#0A2240]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-3xl border border-[#E2E8F0] p-6 shadow-2xl space-y-4 text-[#0A2240]">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-heading font-bold text-lg">{historyUser.fullName}</h3>
                <p className="text-xs text-[#64748B]">Activity History • {historyUser.role}</p>
              </div>
              <button
                type="button"
                onClick={() => setHistoryUser(null)}
                className="p-1.5 rounded-full bg-[#F8FAFC] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2.5 max-h-64 overflow-y-auto">
              {historyUser.activityLog.map((act, idx) => (
                <div key={idx} className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3 text-xs">
                  <p className="font-semibold text-[#0A2240]">{act.action}</p>
                  <p className="text-[11px] text-[#64748B] mt-0.5">{act.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 3. MONITORING & LOGS PANEL
// =========================================================================
export const MonitoringLogsPanel: React.FC<{
  logs: MonitoringLogEntry[];
  darkMode: boolean;
}> = ({ logs, darkMode }) => {
  const [filter, setFilter] = useState<'All' | 'Success' | 'Failed'>('All');
  const filtered = logs.filter((l) => filter === 'All' || l.status === filter);
  const failedCount = logs.filter((l) => l.status === 'Failed').length;
  const avgMs = Math.round(logs.reduce((acc, l) => acc + l.executionMs, 0) / Math.max(1, logs.length));

  const cardBg = darkMode
    ? 'bg-[#0F233D] border-white/10 text-white shadow-xs'
    : 'bg-white border-slate-200/80 text-[#112440] shadow-[0_1px_3px_rgba(17,36,64,0.04)]';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className={`rounded-2xl border p-5 transition-all hover:shadow-md ${cardBg}`}>
          <p className="text-xs text-slate-500 font-semibold">Total API Requests</p>
          <p className="font-heading text-2xl font-extrabold mt-1">{logs.length}</p>
        </div>
        <div className={`rounded-2xl border p-5 transition-all hover:shadow-md ${cardBg}`}>
          <p className="text-xs text-slate-500 font-semibold">Failed Executions</p>
          <p className="font-heading text-2xl font-extrabold text-rose-500 mt-1">{failedCount}</p>
        </div>
        <div className={`rounded-2xl border p-5 transition-all hover:shadow-md ${cardBg}`}>
          <p className="text-xs text-slate-500 font-semibold">Avg Execution Time</p>
          <p className="font-heading text-2xl font-extrabold text-[#F47A20] mt-1">{avgMs} ms</p>
        </div>
        <div className={`rounded-2xl border p-5 transition-all hover:shadow-md ${cardBg}`}>
          <p className="text-xs text-slate-500 font-semibold">Agent SLA Health</p>
          <p className="font-heading text-2xl font-extrabold text-emerald-500 mt-1">
            {Math.round(((logs.length - failedCount) / Math.max(1, logs.length)) * 100)}%
          </p>
        </div>
      </div>

      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-xl font-bold">API Request Logs &amp; Agent Performance</h2>
            <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-300' : 'text-[#475569]'}`}>
              Monitor form submissions, failed executions, error messages, and response latency.
            </p>
          </div>
          <div className="flex gap-1.5">
            {(['All', 'Success', 'Failed'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  filter === f
                    ? 'bg-[#F47B20] text-white'
                    : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#0A2240]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          {filtered.map((log) => (
            <div
              key={log.id}
              className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                darkMode ? 'bg-[#07182E] border-white/10' : 'bg-[#F8FAFC] border-[#E2E8F0]'
              }`}
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      log.status === 'Success'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {log.status === 'Success' ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : (
                      <AlertTriangle className="w-3 h-3" />
                    )}
                    {log.statusCode} {log.status}
                  </span>
                  <code className="text-xs font-bold">{log.endpoint}</code>
                  <span className="text-[11px] text-[#F47B20] font-semibold">• {log.agent}</span>
                </div>
                {log.errorMessage && (
                  <p className="text-xs text-rose-500 font-medium">{log.errorMessage}</p>
                )}
              </div>
              <div className="flex items-center gap-4 text-xs shrink-0">
                <span className="inline-flex items-center gap-1 font-semibold">
                  <Clock className="w-3.5 h-3.5 text-[#F47B20]" />
                  {log.executionMs} ms
                </span>
                <span className={darkMode ? 'text-slate-400' : 'text-[#64748B]'}>
                  {log.timestamp}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 4. REPORTS & EXPORT PANEL
// =========================================================================
export const ReportsExportPanel: React.FC<{
  enquiries: LeadEnquiry[];
  schedule: NotificationSettingsState['reportSchedule'];
  scheduleEmail: string;
  onUpdateSchedule: (
    schedule: NotificationSettingsState['reportSchedule'],
    email: string
  ) => void;
  onExportCsv: () => void;
  darkMode: boolean;
  activeSubView?: 'all' | 'export' | 'pdf' | 'scheduled';
}> = ({ enquiries, schedule, scheduleEmail, onUpdateSchedule, onExportCsv, darkMode, activeSubView = 'all' }) => {
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [savedMsg, setSavedMsg] = useState(false);

  const exportExcel = () => {
    const headers = ['Ref ID', 'Source', 'Client', 'Mobile', 'Email', 'Service', 'City', 'Status', 'Created'];
    const rows = enquiries.map((e) => [
      e.id,
      e.source,
      e.fullName,
      e.mobile,
      e.email,
      e.serviceInterest,
      e.city ?? '',
      e.status,
      e.createdAt,
    ]);
    const tsv = [headers, ...rows].map((r) => r.join('\t')).join('\n');
    const blob = new Blob([tsv], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `money-prabha-report-${new Date().toISOString().slice(0, 10)}.xls`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const cardBg = darkMode
    ? 'bg-[#0F233D] border-white/10 text-white shadow-xs'
    : 'bg-white border-slate-200/80 text-[#112440] shadow-[0_1px_3px_rgba(17,36,64,0.04)]';

  return (
    <div className="space-y-6">
      {(activeSubView === 'all' || activeSubView === 'export') && (
      <div className={`rounded-2xl border p-6 space-y-5 ${cardBg}`}>
        <div>
          <h2 className="font-heading text-xl font-bold">CSV / Excel Data Export</h2>
          <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-300' : 'text-[#475569]'}`}>
            Filter reports by date range and download CSV or Excel (.xls) spreadsheets.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold mb-1">From Date</label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-xs text-[#0A2240]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">To Date</label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-xs text-[#0A2240]"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 pt-1">
          <button
            type="button"
            onClick={onExportCsv}
            className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#0A2240] hover:bg-[#14365D] text-white text-xs font-bold cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#F47B20]" />
            Download CSV
          </button>
          <button
            type="button"
            onClick={exportExcel}
            className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#F47B20] hover:bg-[#DC6812] text-white text-xs font-bold cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4" />
            Download Excel (.xls)
          </button>
        </div>
      </div>
      )}

      {(activeSubView === 'all' || activeSubView === 'pdf') && (
      <div className={`rounded-3xl border p-6 space-y-4 ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-xl font-bold">Printable PDF Executive Summary</h2>
            <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-300' : 'text-[#475569]'}`}>
              Generate a clean PDF summary of enquiry volume, status distribution, and service mix.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 py-2.5 px-4 rounded-xl bg-[#0A2240] hover:bg-[#F47B20] text-white text-xs font-bold cursor-pointer transition-colors"
          >
            <FileText className="w-4 h-4 text-[#F47B20]" />
            Generate PDF Report
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1 text-xs">
          <div className={`rounded-2xl border p-3.5 ${darkMode ? 'bg-[#07182E] border-white/10' : 'bg-[#F8FAFC] border-[#E2E8F0]'}`}>
            <p className="text-[#64748B] font-semibold">Total Records</p>
            <p className="font-heading text-xl font-extrabold mt-1">{enquiries.length}</p>
          </div>
          <div className={`rounded-2xl border p-3.5 ${darkMode ? 'bg-[#07182E] border-white/10' : 'bg-[#F8FAFC] border-[#E2E8F0]'}`}>
            <p className="text-[#64748B] font-semibold">Health Insurance</p>
            <p className="font-heading text-xl font-extrabold mt-1">
              {enquiries.filter((e) => e.serviceInterest.toLowerCase().includes('health')).length}
            </p>
          </div>
          <div className={`rounded-2xl border p-3.5 ${darkMode ? 'bg-[#07182E] border-white/10' : 'bg-[#F8FAFC] border-[#E2E8F0]'}`}>
            <p className="text-[#64748B] font-semibold">Term Insurance</p>
            <p className="font-heading text-xl font-extrabold mt-1">
              {enquiries.filter((e) => e.serviceInterest.toLowerCase().includes('term')).length}
            </p>
          </div>
          <div className={`rounded-2xl border p-3.5 ${darkMode ? 'bg-[#07182E] border-white/10' : 'bg-[#F8FAFC] border-[#E2E8F0]'}`}>
            <p className="text-[#64748B] font-semibold">Closed / Resolved</p>
            <p className="font-heading text-xl font-extrabold mt-1 text-emerald-600">
              {enquiries.filter((e) => e.status === 'Closed').length}
            </p>
          </div>
        </div>
      </div>
      )}

      {/* Schedule Automated Reports */}
      {(activeSubView === 'all' || activeSubView === 'scheduled') && (
      <div className={`rounded-3xl border p-6 space-y-4 ${cardBg}`}>
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#F47B20]" />
          <h3 className="font-heading font-bold text-base">Schedule Automated Reports</h3>
        </div>
        <div className="grid sm:grid-cols-3 gap-3 items-end">
          <div>
            <label className="block text-xs font-bold mb-1">Frequency</label>
            <select
              value={schedule}
              onChange={(e) => {
                onUpdateSchedule(
                  e.target.value as NotificationSettingsState['reportSchedule'],
                  scheduleEmail
                );
                setSavedMsg(true);
                window.setTimeout(() => setSavedMsg(false), 2000);
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-xs font-semibold text-[#0A2240]"
            >
              <option value="Off">Off (Manual Only)</option>
              <option value="Daily">Daily Summary (9:00 AM)</option>
              <option value="Weekly">Weekly Digest (Monday)</option>
              <option value="Monthly">Monthly Report (1st)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Recipient Email</label>
            <input
              type="email"
              value={scheduleEmail}
              onChange={(e) => onUpdateSchedule(schedule, e.target.value)}
              placeholder="advisory@moneyprabha.in"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-xs text-[#0A2240]"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-emerald-500">
              {savedMsg ? 'Schedule saved!' : `Active: ${schedule}`}
            </span>
          </div>
        </div>
      </div>
      )}
    </div>
  );
};

// =========================================================================
// 5. NOTIFICATIONS & SECURITY SETTINGS SECTION
// =========================================================================
export const NotificationsSettingsCard: React.FC<{
  settings: NotificationSettingsState;
  onChange: (next: NotificationSettingsState) => void;
  adminPasscode: string;
  onChangePasscode: (newPasscode: string) => void;
  darkMode: boolean;
  activeSubView?: 'all' | 'alerts' | 'security';
}> = ({ settings, onChange, adminPasscode, onChangePasscode, darkMode, activeSubView = 'all' }) => {
  const [passDraft, setPassDraft] = useState(adminPasscode);
  const [passSaved, setPassSaved] = useState(false);

  const cardBg = darkMode
    ? 'bg-[#0F233D] border-white/10 text-white shadow-xs'
    : 'bg-white border-slate-200/80 text-[#112440] shadow-[0_1px_3px_rgba(17,36,64,0.04)]';

  return (
    <div className={`grid gap-6 ${activeSubView === 'all' ? 'lg:grid-cols-2' : 'max-w-2xl'}`}>
      {(activeSubView === 'all' || activeSubView === 'alerts') && (
      <div className={`rounded-2xl border p-6 space-y-4 ${cardBg}`}>
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-[#F47B20]" />
          <h3 className="font-heading font-bold text-base">Alert &amp; Notification Preferences</h3>
        </div>
        <div className="space-y-3 text-xs sm:text-sm">
          {[
            {
              key: 'failedApiAlerts' as const,
              title: 'Failed API & Webhook Alerts',
              desc: 'Instant warning when CRM sync or quote endpoints fail.',
            },
            {
              key: 'newUserNotifications' as const,
              title: 'New User & Quote Notifications',
              desc: 'Notify desk immediately on Health, Term, or SIP submissions.',
            },
            {
              key: 'systemHealthAlerts' as const,
              title: 'System Health & SLA Alerts',
              desc: 'Alert if response latency exceeds 1,500 ms.',
            },
          ].map((item) => (
            <label
              key={item.key}
              className={`flex items-center justify-between gap-3 p-3.5 rounded-2xl border cursor-pointer ${
                darkMode ? 'bg-[#07182E] border-white/10' : 'bg-[#F8FAFC] border-[#E2E8F0]'
              }`}
            >
              <div>
                <p className="font-bold">{item.title}</p>
                <p className={`text-[11px] ${darkMode ? 'text-slate-300' : 'text-[#64748B]'}`}>
                  {item.desc}
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings[item.key]}
                onChange={(e) => onChange({ ...settings, [item.key]: e.target.checked })}
                className="w-4 h-4 accent-[#F47B20]"
              />
            </label>
          ))}
        </div>
      </div>
      )}

      {(activeSubView === 'all' || activeSubView === 'security') && (
      <div className={`rounded-3xl border p-6 space-y-4 ${cardBg}`}>
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 text-[#F47B20]" />
          <h3 className="font-heading font-bold text-base">Admin Passcode &amp; Security</h3>
        </div>
        <p className={`text-xs ${darkMode ? 'text-slate-300' : 'text-[#475569]'}`}>
          Update the sign-in passcode required to access `/admin`.
        </p>
        <div className="flex gap-2">
          <input
            type="text"
            value={passDraft}
            onChange={(e) => setPassDraft(e.target.value)}
            placeholder="New Admin Passcode"
            className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-xs text-[#0A2240]"
          />
          <button
            type="button"
            onClick={() => {
              if (passDraft.trim().length >= 4) {
                onChangePasscode(passDraft.trim());
                setPassSaved(true);
                window.setTimeout(() => setPassSaved(false), 2000);
              }
            }}
            className="px-4 py-2.5 rounded-xl bg-[#F47B20] hover:bg-[#DC6812] text-white text-xs font-bold cursor-pointer"
          >
            {passSaved ? 'Updated!' : 'Update Passcode'}
          </button>
        </div>
      </div>
      )}
    </div>
  );
};
