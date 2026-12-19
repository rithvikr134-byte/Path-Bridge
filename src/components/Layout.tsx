import { ReactNode, useState } from 'react';
import {
  Activity,
  Briefcase,
  Building2,
  ClipboardCheck,
  GraduationCap,
  Home,
  LayoutDashboard,
  LifeBuoy,
  Menu,
  RotateCcw,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { PageId, ViewMode } from '../types';

interface LayoutProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  viewMode: ViewMode;
  onToggleViewMode: (mode: ViewMode) => void;
  userName: string;
  adviserName: string;
  highRiskCount: number;
  newRequestsCount: number;
  onResetDemo: () => void;
  children: ReactNode;
}

const NAV_ITEMS: {
  id: PageId;
  label: string;
  subtitle: string;
  icon: typeof Home;
  badgeType?: 'risk' | 'requests';
}[] = [
  {
    id: 'home',
    label: 'Home',
    subtitle: 'Overview, mission & UN SDG 8',
    icon: Home,
  },
  {
    id: 'youth-dashboard',
    label: 'Young Person',
    subtitle: 'Personal progress, goals & next steps',
    icon: LayoutDashboard,
  },
  {
    id: 'early-signal',
    label: 'Early-Signal',
    subtitle: 'Adviser dashboard for early support',
    icon: Activity,
    badgeType: 'risk',
  },
  {
    id: 'opportunities',
    label: 'Opportunities',
    subtitle: 'Education, training, internships & jobs',
    icon: Briefcase,
  },
  {
    id: 'services',
    label: 'Service Directory',
    subtitle: 'Local support organisations & hubs',
    icon: Building2,
  },
  {
    id: 'support-request',
    label: 'Support Request',
    subtitle: 'Contact an adviser or ask for help',
    icon: LifeBuoy,
  },
  {
    id: 'referrals',
    label: 'Referral & Follow-up',
    subtitle: 'Track requests, referrals & outcomes',
    icon: ClipboardCheck,
    badgeType: 'requests',
  },
];

function PathBridgeLogo() {
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 shadow-lg shadow-orange-500/25">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M3 16C5.5 9.5 18.5 9.5 21 16"
          stroke="white"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M2.5 16H21.5"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path d="M8 12.6V16M12 11.2V16M16 12.6V16" stroke="white" strokeWidth="1.9" strokeLinecap="round" />
        <circle cx="12" cy="6.2" r="2" fill="#fed7aa" />
      </svg>
    </div>
  );
}

export function Layout({
  activePage,
  onNavigate,
  viewMode,
  onToggleViewMode,
  userName,
  adviserName,
  highRiskCount,
  newRequestsCount,
  onResetDemo,
  children,
}: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentNav = NAV_ITEMS.find((item) => item.id === activePage) ?? NAV_ITEMS[0];

  const handleSelectPage = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col bg-slate-900 text-slate-100">
      {/* Brand */}
      <div className="flex items-center justify-between border-b border-slate-800 px-5 py-5">
        <button
          onClick={() => handleSelectPage('home')}
          className="flex items-center gap-3 text-left transition hover:opacity-90"
        >
          <PathBridgeLogo />
          <div>
            <div className="text-base font-bold tracking-tight text-white">
              Path<span className="text-orange-400">Bridge</span>
            </div>
            <div className="text-[11px] font-medium text-slate-400">Youth Pathways · SDG 8</div>
          </div>
        </button>
        <button
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white lg:hidden"
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* View Switcher */}
      <div className="px-4 pt-4">
        <div className="rounded-xl bg-slate-800/80 p-1">
          <div className="grid grid-cols-2 gap-1">
            <button
              onClick={() => onToggleViewMode('youth')}
              className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
                viewMode === 'youth'
                  ? 'bg-orange-500 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <GraduationCap className="h-3.5 w-3.5" />
              Youth
            </button>
            <button
              onClick={() => onToggleViewMode('adviser')}
              className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
                viewMode === 'adviser'
                  ? 'bg-orange-500 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              Adviser
            </button>
          </div>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="dark-scroll mt-4 flex-1 space-y-1 overflow-y-auto px-3 pb-4">
        <div className="px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
          Navigation
        </div>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          const badge =
            item.badgeType === 'risk'
              ? highRiskCount
              : item.badgeType === 'requests'
                ? newRequestsCount
                : 0;

          return (
            <button
              key={item.id}
              onClick={() => handleSelectPage(item.id)}
              className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-orange-500/15 text-orange-400'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              {isActive && (
                <span className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-orange-500" />
              )}
              <Icon
                className={`h-[18px] w-[18px] shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                  isActive ? 'text-orange-400' : 'text-slate-400 group-hover:text-slate-200'
                }`}
              />
              <span className="flex-1 truncate">{item.label}</span>
              {badge > 0 && (
                <span
                  className={`inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-bold ${
                    item.badgeType === 'risk'
                      ? 'bg-rose-500/20 text-rose-300'
                      : 'bg-orange-500/20 text-orange-300'
                  }`}
                >
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Active Profile Footer */}
      <div className="border-t border-slate-800 p-4">
        <div className="rounded-xl bg-slate-800/70 p-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-500/20 text-sm font-bold text-orange-300">
              {(viewMode === 'youth' ? userName : adviserName)
                .split(' ')
                .map((p) => p[0])
                .join('')}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs font-semibold text-white">
                {viewMode === 'youth' ? userName : adviserName}
              </div>
              <div className="flex items-center gap-1 text-[11px] text-slate-400">
                <UserCheck className="h-3 w-3 text-emerald-400" />
                {viewMode === 'youth' ? 'Young Person' : 'Youth Adviser'}
              </div>
            </div>
          </div>
          <button
            onClick={onResetDemo}
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/60 px-2.5 py-1.5 text-[11px] font-medium text-slate-300 transition hover:border-orange-500/50 hover:text-orange-300"
          >
            <RotateCcw className="h-3 w-3" />
            Reset Demo Data
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-[2px] animate-fade-in"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 w-72 max-w-[82vw] shadow-2xl">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-h-screen flex-1 flex-col lg:pl-64">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-lg border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-100 lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-base font-bold text-slate-900 sm:text-lg">
                {currentNav.label}
              </h1>
              <p className="hidden truncate text-xs text-slate-500 sm:block">
                {currentNav.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700 md:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              SDG 8 · Youth Inclusion
            </span>
            {activePage !== 'support-request' && (
              <button
                onClick={() => handleSelectPage('support-request')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-3.5 py-2 text-xs font-semibold text-white shadow-sm shadow-orange-500/20 transition hover:bg-orange-600 active:scale-[0.98] sm:text-sm"
              >
                <LifeBuoy className="h-4 w-4" />
                <span>Ask for Help</span>
              </button>
            )}
          </div>
        </header>

        {/* Page Container */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div key={activePage} className="animate-fade-up">
            {children}
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200/80 bg-white px-4 py-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
            <div>
              <span className="font-semibold text-slate-800">PathBridge</span> · Student prototype
              supporting <span className="font-medium text-orange-600">UN SDG 8</span> (Decent Work
              &amp; Economic Growth).
            </div>
            <div className="text-[11px] text-slate-400">
              Sample data &amp; user actions saved locally in your browser via LocalStorage.
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
