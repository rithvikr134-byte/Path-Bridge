import {
  Activity,
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Globe2,
  LayoutDashboard,
  LifeBuoy,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import { PageId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  opportunitiesCount: number;
  servicesCount: number;
  activeReferralsCount: number;
  monitoredCount: number;
}

export function HomePage({
  onNavigate,
  opportunitiesCount,
  servicesCount,
  activeReferralsCount,
  monitoredCount,
}: HomePageProps) {
  const quickSections: {
    id: PageId;
    title: string;
    description: string;
    icon: typeof LayoutDashboard;
    tag: string;
  }[] = [
    {
      id: 'youth-dashboard',
      title: 'Young Person Dashboard',
      description: 'Track personal goals, check off milestones, and see tailored next steps.',
      icon: LayoutDashboard,
      tag: 'For Youth',
    },
    {
      id: 'early-signal',
      title: 'Early-Signal Dashboard',
      description: 'Spot attendance drops and risk flags early so advisers can step in kindly.',
      icon: Activity,
      tag: 'For Advisers',
    },
    {
      id: 'opportunities',
      title: 'Opportunities Hub',
      description: 'Browse funded courses, skill bootcamps, paid internships, and entry-level jobs.',
      icon: Briefcase,
      tag: 'Pathways',
    },
    {
      id: 'services',
      title: 'Service Directory',
      description: 'Connect with career hubs, wellbeing care, bursary grants, and digital access labs.',
      icon: Building2,
      tag: 'Support',
    },
    {
      id: 'support-request',
      title: 'Support Request',
      description: 'Reach a friendly adviser directly with a quick, confidential help form.',
      icon: LifeBuoy,
      tag: 'Get Help',
    },
    {
      id: 'referrals',
      title: 'Referral & Follow-up',
      description: 'Follow every support request and referral from submission to completion.',
      icon: ClipboardCheck,
      tag: 'Tracking',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Notice Early Signals',
      description:
        'Advisers spot small signs like missed sessions, travel barriers, or uncertainty before a young person becomes disengaged.',
      icon: Compass,
    },
    {
      number: '02',
      title: 'Bridge to Real Pathways',
      description:
        'PathBridge matches each young person with accessible courses, skill training, paid internships, and local support services.',
      icon: Sparkles,
    },
    {
      number: '03',
      title: 'Track & Follow Through',
      description:
        'Every goal, support request, and referral stays visible with clear statuses and follow-up notes so no one slips through the cracks.',
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-10 text-white shadow-xl sm:px-10 sm:py-14">
        {/* Subtle decorative background accents */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl animate-float-slow" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-orange-600/15 blur-3xl" />

        <div className="relative grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/15 px-3.5 py-1.5 text-xs font-semibold text-orange-300">
              <Globe2 className="h-3.5 w-3.5" />
              Aligned with UN SDG 8 · Preventing NEET Outcomes
            </div>

            <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              Bridging young people to{' '}
              <span className="text-orange-400">education, skills &amp; decent work</span>
            </h2>

            <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              <strong className="text-white">PathBridge</strong> helps young people aged 16–24 stay
              connected to learning, training, employment, and trusted community support — and gives
              advisers early visibility before anyone falls into NEET (Not in Education, Employment,
              or Training).
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => onNavigate('youth-dashboard')}
                className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600 active:scale-[0.98]"
              >
                Open Youth Dashboard
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => onNavigate('opportunities')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-5 py-3 text-sm font-semibold text-white transition hover:border-orange-400/60 hover:bg-slate-800"
              >
                Explore Opportunities
              </button>
            </div>
          </div>

          {/* Right Highlight Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-700/80 bg-slate-800/75 p-5 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-orange-400">
                  Live Prototype Snapshot
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />
                  Active
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-900/70 p-3.5">
                  <div className="text-2xl font-extrabold text-white">{opportunitiesCount}</div>
                  <div className="mt-0.5 text-xs text-slate-400">Active Opportunities</div>
                </div>
                <div className="rounded-xl bg-slate-900/70 p-3.5">
                  <div className="text-2xl font-extrabold text-orange-400">{servicesCount}</div>
                  <div className="mt-0.5 text-xs text-slate-400">Partner Services</div>
                </div>
                <div className="rounded-xl bg-slate-900/70 p-3.5">
                  <div className="text-2xl font-extrabold text-white">{monitoredCount}</div>
                  <div className="mt-0.5 text-xs text-slate-400">Youth Supported</div>
                </div>
                <div className="rounded-xl bg-slate-900/70 p-3.5">
                  <div className="text-2xl font-extrabold text-emerald-400">
                    {activeReferralsCount}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-400">Tracked Referrals</div>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-slate-700/70 bg-slate-900/50 p-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-300">Target Transition Goal</span>
                  <span className="font-bold text-orange-400">78%</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-700">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-700"
                    style={{ width: '78%' }}
                  />
                </div>
                <p className="mt-2 text-[11px] text-slate-400">
                  Moving learners smoothly into study, apprenticeships, or entry-level jobs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why PathBridge & How it works */}
      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
              How It Works
            </span>
            <h3 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
              Three simple steps to keep every pathway open
            </h3>
          </div>
          <p className="max-w-md text-sm text-slate-500">
            Designed as a lightweight, practical hub that unites youth self-service tools with
            adviser care.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className={`card-hover rounded-2xl border border-slate-200 bg-white p-6 animate-fade-up stagger-${
                  index + 1
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-2xl font-extrabold text-slate-200">{step.number}</span>
                </div>
                <h4 className="mt-4 text-base font-bold text-slate-900">{step.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* UN SDG 8 Spotlight */}
      <section className="overflow-hidden rounded-3xl border border-orange-200/80 bg-gradient-to-br from-orange-50 via-white to-slate-50 p-6 sm:p-8">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-1 text-xs font-bold text-orange-400">
              <Target className="h-3.5 w-3.5" />
              UN SDG 8 · Target 8.6
            </div>
            <h3 className="mt-3 text-xl font-extrabold text-slate-900 sm:text-2xl">
              Decent Work and Economic Growth
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
              UN Sustainable Development Goal 8 calls for sustained, inclusive economic growth and
              decent work for all. Specifically, <strong>Target 8.6</strong> focuses on substantially
              reducing the proportion of youth not in employment, education, or training (NEET).
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                'Inclusive Education Access',
                'Practical Digital & Job Skills',
                'Paid Internships & First Jobs',
                'Early Wrap-Around Support',
              ].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm"
                >
                  <TrendingUp className="h-3.5 w-3.5 text-orange-500" />
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-slate-900 p-5 text-white shadow-md">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500 text-2xl font-black">
                  8
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-orange-300">
                    Global Focus
                  </div>
                  <div className="text-sm font-bold">Decent Work &amp; Growth</div>
                </div>
              </div>
              <div className="mt-4 space-y-2.5 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 shrink-0 text-orange-400" />
                  <span>Priority ages: 16–24 in key transition years</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>Actionable early support before withdrawal</span>
                </div>
              </div>
              <button
                onClick={() => onNavigate('early-signal')}
                className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-orange-600"
              >
                View Early-Signal Dashboard
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Explore All Sections */}
      <section className="space-y-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
            Explore Platform
          </span>
          <h3 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
            Every tool in the PathBridge prototype
          </h3>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickSections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => onNavigate(section.id)}
                className="card-hover group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-orange-400 transition group-hover:bg-orange-500 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                    {section.tag}
                  </span>
                </div>
                <h4 className="mt-4 text-base font-bold text-slate-900 group-hover:text-orange-600 transition">
                  {section.title}
                </h4>
                <p className="mt-1.5 flex-1 text-sm text-slate-600">{section.description}</p>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-orange-600">
                  Open section
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
