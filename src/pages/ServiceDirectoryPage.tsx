import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Clock,
  Compass,
  Globe,
  GraduationCap,
  HeartHandshake,
  Home,
  Laptop,
  Mail,
  MapPin,
  Phone,
  Search,
  Wallet,
} from 'lucide-react';
import { SUPPORT_SERVICES } from '../data/seedData';
import { ReferralPrefill, ServiceCategory, SupportPrefill } from '../types';

interface ServiceDirectoryPageProps {
  onRequestHelpForService: (prefill: SupportPrefill) => void;
  onReferToService: (prefill: ReferralPrefill) => void;
}

const CATEGORY_ICON: Record<ServiceCategory, typeof Compass> = {
  'Career Guidance': Compass,
  'Mental Health': HeartHandshake,
  'Financial Aid': Wallet,
  'Education Access': GraduationCap,
  'Digital Skills': Laptop,
  'Housing & Basics': Home,
};

export function ServiceDirectoryPage({
  onRequestHelpForService,
  onReferToService,
}: ServiceDirectoryPageProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | ServiceCategory>('All');

  const categories: ('All' | ServiceCategory)[] = [
    'All',
    'Career Guidance',
    'Mental Health',
    'Financial Aid',
    'Education Access',
    'Digital Skills',
    'Housing & Basics',
  ];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SUPPORT_SERVICES.filter((srv) =>
      category === 'All' ? true : srv.category === category
    ).filter(
      (srv) =>
        !q ||
        srv.name.toLowerCase().includes(q) ||
        srv.description.toLowerCase().includes(q) ||
        srv.category.toLowerCase().includes(q)
    );
  }, [search, category]);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="rounded-3xl bg-slate-900 p-6 text-white shadow-lg sm:p-7">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/20 px-3 py-1 text-xs font-semibold text-orange-300">
              <Building2 className="h-3.5 w-3.5" />
              Trusted Local Network
            </span>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Support Service Directory
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-slate-300">
              Free, confidential organisations offering career advice, wellbeing care, travel
              bursaries, education access, loaner laptops, and housing guidance.
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-3 text-center">
            <div className="text-xl font-extrabold text-emerald-300">
              {SUPPORT_SERVICES.length}
            </div>
            <div className="text-[11px] font-medium text-emerald-100">Free Partner Hubs</div>
          </div>
        </div>
      </section>

      {/* Search & Category Filters */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search support services (e.g. CV, bus pass, laptop, wellbeing)..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm focus:border-orange-500 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-orange-50 hover:text-orange-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Directory Grid */}
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((srv) => {
          const Icon = CATEGORY_ICON[srv.category];
          return (
            <div
              key={srv.id}
              className="card-hover flex flex-col rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                  <Icon className="h-5 w-5" />
                </div>
                {srv.freeService && (
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                    Free Service
                  </span>
                )}
              </div>

              <div className="mt-4">
                <span className="text-[11px] font-bold uppercase tracking-wide text-orange-600">
                  {srv.category}
                </span>
                <h3 className="mt-0.5 text-base font-bold text-slate-900">{srv.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{srv.description}</p>
              </div>

              <div className="mt-4 space-y-2 border-t border-slate-100 pt-3.5 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span>{srv.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span>{srv.hours}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span className="font-medium text-slate-800">{srv.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <a
                    href={`mailto:${srv.email}`}
                    className="truncate text-orange-600 hover:underline"
                  >
                    {srv.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span>{srv.languages.join(', ')}</span>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-2 pt-2 sm:flex-row">
                <button
                  onClick={() =>
                    onRequestHelpForService({
                      preferredService: srv.name,
                      message: `I would like to connect with ${srv.name} regarding ${srv.category.toLowerCase()}.`,
                    })
                  }
                  className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-orange-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-orange-600"
                >
                  Request Help
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() =>
                    onReferToService({
                      serviceName: srv.name,
                      category: srv.category,
                      reason: `Direct referral to ${srv.name}`,
                    })
                  }
                  className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Log Referral
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          No support services matched your search. Try another keyword or clear the filter.
        </div>
      )}
    </div>
  );
}
