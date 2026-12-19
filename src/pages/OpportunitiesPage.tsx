import { useMemo, useState } from 'react';
import {
  Bookmark,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  MapPin,
  Search,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { OPPORTUNITIES } from '../data/seedData';
import { Opportunity, OpportunityCategory, OpportunityMode } from '../types';

interface OpportunitiesPageProps {
  savedIds: string[];
  appliedIds: string[];
  onToggleSave: (id: string) => void;
  onToggleApply: (id: string) => void;
}

type CategoryFilter = 'All' | OpportunityCategory | 'Saved' | 'Applied';

const CATEGORY_META: Record<
  OpportunityCategory,
  { badge: string; icon: typeof Briefcase }
> = {
  Education: { badge: 'bg-slate-900 text-white', icon: GraduationCap },
  'Skill Training': { badge: 'bg-orange-500 text-white', icon: Wrench },
  Internship: { badge: 'bg-amber-100 text-amber-900', icon: Sparkles },
  Job: { badge: 'bg-emerald-100 text-emerald-800', icon: Briefcase },
};

export function OpportunitiesPage({
  savedIds,
  appliedIds,
  onToggleSave,
  onToggleApply,
}: OpportunitiesPageProps) {
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [mode, setMode] = useState<'All' | OpportunityMode>('All');
  const [search, setSearch] = useState('');
  const [selectedOpp, setSelectedOpp] = useState<Opportunity | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return OPPORTUNITIES.filter((opp) => {
      if (category === 'Saved') return savedIds.includes(opp.id);
      if (category === 'Applied') return appliedIds.includes(opp.id);
      if (category !== 'All') return opp.category === category;
      return true;
    })
      .filter((opp) => (mode === 'All' ? true : opp.mode === mode))
      .filter(
        (opp) =>
          !q ||
          opp.title.toLowerCase().includes(q) ||
          opp.organisation.toLowerCase().includes(q) ||
          opp.tags.some((t) => t.toLowerCase().includes(q))
      )
      .sort((a, b) => b.matchScore - a.matchScore);
  }, [category, mode, search, savedIds, appliedIds]);

  const filterOptions: CategoryFilter[] = [
    'All',
    'Education',
    'Skill Training',
    'Internship',
    'Job',
    'Saved',
    'Applied',
  ];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <section className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-orange-950 p-6 text-white shadow-lg sm:p-7">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/20 px-3 py-1 text-xs font-semibold text-orange-300">
              <Sparkles className="h-3.5 w-3.5" />
              Curated Youth Pathways
            </span>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Opportunities Hub
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-slate-300">
              Discover funded courses, beginner-friendly training bootcamps, paid internships, and
              entry-level jobs. Save favourites or track applications locally.
            </p>
          </div>
          <div className="flex gap-3 text-center">
            <div className="rounded-2xl bg-slate-800/80 px-4 py-2.5">
              <div className="text-xl font-extrabold text-orange-400">{savedIds.length}</div>
              <div className="text-[11px] text-slate-300">Saved</div>
            </div>
            <div className="rounded-2xl bg-slate-800/80 px-4 py-2.5">
              <div className="text-xl font-extrabold text-emerald-400">{appliedIds.length}</div>
              <div className="text-[11px] text-slate-300">Applied</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by role, skill, or organisation..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm focus:border-orange-500 focus:bg-white focus:outline-none"
            />
          </div>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as 'All' | OpportunityMode)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-700 focus:border-orange-500 focus:bg-white focus:outline-none"
          >
            <option value="All">All Modes</option>
            <option value="Online">Online</option>
            <option value="Hybrid">Hybrid</option>
            <option value="In-person">In-person</option>
          </select>
        </div>

        <div className="flex flex-wrap gap-2">
          {filterOptions.map((opt) => {
            const count =
              opt === 'Saved'
                ? savedIds.length
                : opt === 'Applied'
                  ? appliedIds.length
                  : undefined;
            return (
              <button
                key={opt}
                onClick={() => setCategory(opt)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  category === opt
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-orange-50 hover:text-orange-700'
                }`}
              >
                {opt}
                {count !== undefined ? ` (${count})` : ''}
              </button>
            );
          })}
        </div>
      </section>

      {/* Cards Grid */}
      <section className="grid gap-4 md:grid-cols-2">
        {filtered.map((opp) => {
          const isSaved = savedIds.includes(opp.id);
          const isApplied = appliedIds.includes(opp.id);
          const meta = CATEGORY_META[opp.category];
          const Icon = meta.icon;

          return (
            <div
              key={opp.id}
              className="card-hover flex flex-col rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${meta.badge}`}
                  >
                    <Icon className="h-3 w-3" />
                    {opp.category}
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                    {opp.matchScore}% match
                  </span>
                </div>
                <button
                  onClick={() => onToggleSave(opp.id)}
                  className={`rounded-lg border p-2 transition ${
                    isSaved
                      ? 'border-orange-300 bg-orange-50 text-orange-600'
                      : 'border-slate-200 text-slate-400 hover:border-orange-200 hover:text-orange-600'
                  }`}
                  aria-label={isSaved ? 'Unsave opportunity' : 'Save opportunity'}
                >
                  <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                </button>
              </div>

              <h3 className="mt-3 text-lg font-bold text-slate-900">{opp.title}</h3>
              <div className="mt-0.5 text-sm font-medium text-orange-600">{opp.organisation}</div>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600">{opp.description}</p>

              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  {opp.mode} · {opp.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-slate-400" />
                  {opp.duration}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  Due {opp.deadline}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {opp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <div className="text-xs font-bold text-slate-800">{opp.compensation}</div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedOpp(opp)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    Details
                  </button>
                  <button
                    onClick={() => onToggleApply(opp.id)}
                    className={`inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-xs font-semibold transition active:scale-[0.98] ${
                      isApplied
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-900 text-white hover:bg-orange-500'
                    }`}
                  >
                    {isApplied ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Applied
                      </>
                    ) : (
                      'Apply Now'
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          No opportunities match your current filters. Try clearing the search box or switching to{' '}
          <button
            onClick={() => {
              setCategory('All');
              setMode('All');
              setSearch('');
            }}
            className="font-semibold text-orange-600 hover:underline"
          >
            All Opportunities
          </button>
          .
        </div>
      )}

      {/* Detail Modal */}
      {selectedOpp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-[2px] animate-fade-in">
          <div className="w-full max-w-lg animate-scale-in rounded-3xl bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    CATEGORY_META[selectedOpp.category].badge
                  }`}
                >
                  {selectedOpp.category}
                </span>
                <h3 className="mt-2 text-xl font-extrabold text-slate-900">{selectedOpp.title}</h3>
                <p className="text-sm font-medium text-orange-600">{selectedOpp.organisation}</p>
              </div>
              <button
                onClick={() => setSelectedOpp(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">{selectedOpp.description}</p>

            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="text-slate-500">Mode &amp; Location</div>
                <div className="mt-0.5 font-semibold text-slate-900">
                  {selectedOpp.mode} · {selectedOpp.location}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="text-slate-500">Support / Pay</div>
                <div className="mt-0.5 font-semibold text-slate-900">
                  {selectedOpp.compensation}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="text-slate-500">Duration</div>
                <div className="mt-0.5 font-semibold text-slate-900">{selectedOpp.duration}</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="text-slate-500">Deadline</div>
                <div className="mt-0.5 font-semibold text-slate-900">{selectedOpp.deadline}</div>
              </div>
            </div>

            <div className="mt-4">
              <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Who can apply
              </div>
              <ul className="mt-2 space-y-1.5">
                {selectedOpp.requirements.map((req) => (
                  <li key={req} className="flex items-center gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                    {req}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => onToggleSave(selectedOpp.id)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <Bookmark
                  className={`h-4 w-4 ${
                    savedIds.includes(selectedOpp.id) ? 'fill-orange-500 text-orange-500' : ''
                  }`}
                />
                {savedIds.includes(selectedOpp.id) ? 'Saved' : 'Save'}
              </button>
              <button
                onClick={() => {
                  onToggleApply(selectedOpp.id);
                  setSelectedOpp(null);
                }}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition ${
                  appliedIds.includes(selectedOpp.id)
                    ? 'bg-emerald-600 hover:bg-emerald-700'
                    : 'bg-orange-500 hover:bg-orange-600'
                }`}
              >
                {appliedIds.includes(selectedOpp.id) ? 'Applied ✓' : 'Submit Application'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
