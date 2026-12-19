import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Calendar,
  CheckCircle2,
  Circle,
  Flame,
  LifeBuoy,
  Plus,
  Sparkles,
  Target,
  Trash2,
  X,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { OPPORTUNITIES, WEEKLY_ACTIVITY } from '../data/seedData';
import { getGoalProgress } from '../hooks/usePathBridgeStore';
import { Goal, GoalCategory, PageId, UserProfile } from '../types';

interface YouthDashboardPageProps {
  profile: UserProfile;
  goals: Goal[];
  savedOpportunityIds: string[];
  appliedOpportunityIds: string[];
  openRequestsCount: number;
  onToggleMilestone: (goalId: string, milestoneId: string) => void;
  onAddGoal: (payload: {
    title: string;
    category: GoalCategory;
    targetDate: string;
    steps: string[];
  }) => void;
  onDeleteGoal: (goalId: string) => void;
  onToggleSaveOpportunity: (id: string) => void;
  onNavigate: (page: PageId) => void;
}

const CATEGORY_COLORS: Record<GoalCategory, string> = {
  Education: '#0f172a',
  Skills: '#f97316',
  Employment: '#ea580c',
  Wellbeing: '#10b981',
};

const CATEGORY_BADGE: Record<GoalCategory, string> = {
  Education: 'bg-slate-100 text-slate-800',
  Skills: 'bg-orange-50 text-orange-700',
  Employment: 'bg-amber-50 text-amber-800',
  Wellbeing: 'bg-emerald-50 text-emerald-700',
};

export function YouthDashboardPage({
  profile,
  goals,
  savedOpportunityIds,
  appliedOpportunityIds,
  openRequestsCount,
  onToggleMilestone,
  onAddGoal,
  onDeleteGoal,
  onToggleSaveOpportunity,
  onNavigate,
}: YouthDashboardPageProps) {
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<GoalCategory>('Skills');
  const [newDate, setNewDate] = useState('2027-02-05');
  const [newStepsText, setNewStepsText] = useState('');

  const { totalMilestones, completedMilestones, overallProgress } = useMemo(() => {
    const total = goals.reduce((acc, g) => acc + g.milestones.length, 0);
    const done = goals.reduce(
      (acc, g) => acc + g.milestones.filter((m) => m.done).length,
      0
    );
    return {
      totalMilestones: total,
      completedMilestones: done,
      overallProgress: total === 0 ? 0 : Math.round((done / total) * 100),
    };
  }, [goals]);

  const categoryBreakdown = useMemo(() => {
    const map: Record<GoalCategory, number> = {
      Education: 0,
      Skills: 0,
      Employment: 0,
      Wellbeing: 0,
    };
    goals.forEach((goal) => {
      map[goal.category] += 1;
    });
    return (Object.keys(map) as GoalCategory[])
      .filter((k) => map[k] > 0)
      .map((name) => ({ name, value: map[name], color: CATEGORY_COLORS[name] }));
  }, [goals]);

  const topRecommended = useMemo(
    () =>
      OPPORTUNITIES.filter((opp) => !appliedOpportunityIds.includes(opp.id))
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, 3),
    [appliedOpportunityIds]
  );

  const nextIncompleteGoal = useMemo(
    () => goals.find((g) => getGoalProgress(g) < 100),
    [goals]
  );

  const handleSubmitGoal = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const steps = newStepsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    onAddGoal({
      title: newTitle,
      category: newCategory,
      targetDate: newDate,
      steps: steps.length > 0 ? steps : ['Research options', 'Take first action step'],
    });
    setNewTitle('');
    setNewStepsText('');
    setShowAddGoal(false);
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 p-6 text-white shadow-lg sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/20 px-3 py-1 text-xs font-semibold text-orange-300">
              <Flame className="h-3.5 w-3.5" />
              {profile.streakDays}-day momentum streak
            </div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Welcome back, {profile.name.split(' ')[0]} 👋
            </h2>
            <p className="text-sm text-slate-300">
              {profile.stage} · {profile.location} · Adviser:{' '}
              <span className="font-semibold text-white">{profile.adviserName}</span>
            </p>
          </div>

          <div className="w-full max-w-sm rounded-2xl border border-slate-700 bg-slate-800/80 p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-300">Pathway Readiness</span>
              <span className="text-base font-extrabold text-orange-400">{overallProgress}%</span>
            </div>
            <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-slate-700">
              <div
                className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-700 ease-out"
                style={{ width: `${overallProgress}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
              <span>
                {completedMilestones} of {totalMilestones} goal steps done
              </span>
              <span className="font-medium text-emerald-400">
                {overallProgress >= 75 ? 'Great momentum!' : 'Keep going'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* KPI Row */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: 'Active Goals',
            value: goals.length,
            sub: `${goals.filter((g) => getGoalProgress(g) === 100).length} completed`,
            accent: 'text-slate-900',
            chip: 'bg-orange-50 text-orange-600',
            icon: Target,
          },
          {
            label: 'Saved Opportunities',
            value: savedOpportunityIds.length,
            sub: 'Bookmarked to review',
            accent: 'text-orange-600',
            chip: 'bg-orange-50 text-orange-600',
            icon: Bookmark,
          },
          {
            label: 'Applications Sent',
            value: appliedOpportunityIds.length,
            sub: 'Across courses & jobs',
            accent: 'text-emerald-600',
            chip: 'bg-emerald-50 text-emerald-600',
            icon: CheckCircle2,
          },
          {
            label: 'Support Requests',
            value: openRequestsCount,
            sub: 'Active with adviser',
            accent: 'text-slate-900',
            chip: 'bg-slate-100 text-slate-700',
            icon: LifeBuoy,
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="card-hover rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {kpi.label}
                </span>
                <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${kpi.chip}`}>
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <div className={`mt-3 text-3xl font-extrabold ${kpi.accent}`}>{kpi.value}</div>
              <div className="mt-1 text-xs text-slate-500">{kpi.sub}</div>
            </div>
          );
        })}
      </section>

      {/* Main Grid: Goals + Next Steps */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Personal Goals */}
        <section className="space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Personal Goals</h3>
              <p className="text-xs text-slate-500">
                Tick off steps below — your progress saves automatically.
              </p>
            </div>
            <button
              onClick={() => setShowAddGoal((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-orange-600"
            >
              {showAddGoal ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              {showAddGoal ? 'Cancel' : 'Add Goal'}
            </button>
          </div>

          {showAddGoal && (
            <form
              onSubmit={handleSubmitGoal}
              className="animate-scale-in rounded-2xl border border-orange-200 bg-orange-50/60 p-5 space-y-3"
            >
              <div className="text-sm font-bold text-slate-900">Create a new pathway goal</div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Goal Title
                  </label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Finish Python Basics Course"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Category
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as GoalCategory)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-orange-500 focus:outline-none"
                  >
                    <option value="Education">Education</option>
                    <option value="Skills">Skills</option>
                    <option value="Employment">Employment</option>
                    <option value="Wellbeing">Wellbeing</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Target Date
                  </label>
                  <input
                    type="date"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-orange-500 focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Action Steps (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={newStepsText}
                    onChange={(e) => setNewStepsText(e.target.value)}
                    placeholder={'Sign up for free module\nComplete lesson 1 & 2\nShare certificate with adviser'}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="submit"
                  className="rounded-xl bg-orange-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-orange-600"
                >
                  Save Goal
                </button>
              </div>
            </form>
          )}

          <div className="space-y-4">
            {goals.map((goal) => {
              const progress = getGoalProgress(goal);
              const done = progress === 100;
              return (
                <div
                  key={goal.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-orange-200"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${CATEGORY_BADGE[goal.category]}`}
                        >
                          {goal.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                          <Calendar className="h-3 w-3" />
                          Target: {goal.targetDate}
                        </span>
                      </div>
                      <h4 className="mt-2 text-base font-bold text-slate-900">{goal.title}</h4>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-sm font-extrabold ${
                          done ? 'text-emerald-600' : 'text-orange-600'
                        }`}
                      >
                        {progress}%
                      </span>
                      <button
                        onClick={() => onDeleteGoal(goal.id)}
                        className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                        title="Remove goal"
                        aria-label={`Delete ${goal.title}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ease-out ${
                        done ? 'bg-emerald-500' : 'bg-orange-500'
                      }`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  {/* Interactive Milestones */}
                  <ul className="mt-4 space-y-2">
                    {goal.milestones.map((m) => (
                      <li key={m.id}>
                        <button
                          onClick={() => onToggleMilestone(goal.id, m.id)}
                          className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-sm transition ${
                            m.done
                              ? 'bg-emerald-50/70 text-slate-500 line-through'
                              : 'bg-slate-50 text-slate-700 hover:bg-orange-50/70'
                          }`}
                        >
                          {m.done ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                          ) : (
                            <Circle className="h-4 w-4 shrink-0 text-slate-400" />
                          )}
                          <span>{m.label}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
            {goals.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
                No goals added yet. Click <strong>Add Goal</strong> above to start planning your
                next steps.
              </div>
            )}
          </div>
        </section>

        {/* Right Column: Recommended Next Steps + Goal Breakdown */}
        <section className="space-y-6 lg:col-span-5">
          {/* Smart Next Steps */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Recommended Next Steps</h3>
                <p className="text-xs text-slate-500">Personalised from your current progress</p>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {nextIncompleteGoal && (
                <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-3.5">
                  <div className="text-[11px] font-bold uppercase tracking-wide text-orange-700">
                    Focus Goal
                  </div>
                  <div className="mt-1 text-sm font-semibold text-slate-900">
                    {nextIncompleteGoal.title}
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    Next step:{' '}
                    {nextIncompleteGoal.milestones.find((m) => !m.done)?.label ??
                      'Mark as finished'}
                  </p>
                </div>
              )}

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  Quick Check-in
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-900">
                  Share an update with {profile.adviserName}
                </div>
                <button
                  onClick={() => onNavigate('support-request')}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-orange-600 hover:text-orange-700"
                >
                  Open Support Request
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="pt-1">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Top Matches For You
                  </span>
                  <button
                    onClick={() => onNavigate('opportunities')}
                    className="text-xs font-semibold text-orange-600 hover:underline"
                  >
                    View all
                  </button>
                </div>
                <div className="space-y-2.5">
                  {topRecommended.map((opp) => {
                    const saved = savedOpportunityIds.includes(opp.id);
                    return (
                      <div
                        key={opp.id}
                        className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-orange-200 hover:bg-orange-50/30"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                              {opp.matchScore}% match
                            </span>
                            <span className="text-[10px] font-medium text-slate-500">
                              {opp.category}
                            </span>
                          </div>
                          <div className="mt-1 truncate text-sm font-semibold text-slate-900">
                            {opp.title}
                          </div>
                          <div className="text-xs text-slate-500">
                            {opp.organisation} · {opp.mode}
                          </div>
                        </div>
                        <button
                          onClick={() => onToggleSaveOpportunity(opp.id)}
                          className={`shrink-0 rounded-lg border p-2 transition ${
                            saved
                              ? 'border-orange-300 bg-orange-50 text-orange-600'
                              : 'border-slate-200 text-slate-400 hover:border-orange-300 hover:text-orange-600'
                          }`}
                          title={saved ? 'Remove bookmark' : 'Save opportunity'}
                        >
                          <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Goal Categories Donut */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-bold text-slate-900">Goals by Focus Area</h3>
            <p className="text-xs text-slate-500">Balance across your active milestones</p>
            <div className="mt-3 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryBreakdown}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={74}
                    paddingAngle={4}
                  >
                    {categoryBreakdown.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #e2e8f0',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              {categoryBreakdown.map((entry) => (
                <div key={entry.name} className="flex items-center gap-1.5 text-xs text-slate-600">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span>
                    {entry.name} ({entry.value})
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Weekly Activity Chart */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-base font-bold text-slate-900">Weekly Pathway Activity</h3>
            <p className="text-xs text-slate-500">
              Hours spent learning skills vs. opportunities applied
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-slate-600">
              <span className="h-2.5 w-2.5 rounded-sm bg-orange-500" />
              Learning (hrs)
            </span>
            <span className="flex items-center gap-1.5 text-slate-600">
              <span className="h-2.5 w-2.5 rounded-sm bg-slate-900" />
              Applications
            </span>
          </div>
        </div>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={WEEKLY_ACTIVITY} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip
                cursor={{ fill: '#fff7ed' }}
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="learning" name="Learning Hours" fill="#f97316" radius={[6, 6, 0, 0]} maxBarSize={32} />
              <Bar dataKey="applications" name="Applications" fill="#0f172a" radius={[6, 6, 0, 0]} maxBarSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
