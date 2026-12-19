import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Clock,
  MessageSquarePlus,
  Search,
  ShieldAlert,
  UserCheck,
  Users,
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
import { EarlySignalYouth, ReferralPrefill, RiskLevel, SignalStatus } from '../types';

interface EarlySignalPageProps {
  items: EarlySignalYouth[];
  onUpdateSignal: (
    id: string,
    updates: { status?: SignalStatus; notes?: string; lastAction?: string }
  ) => void;
  onCreateReferral: (prefill: ReferralPrefill) => void;
}

const RISK_STYLE: Record<RiskLevel, { badge: string; bar: string; color: string }> = {
  High: { badge: 'bg-rose-50 text-rose-700 border-rose-200', bar: 'bg-rose-500', color: '#f43f5e' },
  Medium: {
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
    bar: 'bg-orange-500',
    color: '#f97316',
  },
  Low: {
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    bar: 'bg-emerald-500',
    color: '#10b981',
  },
};

const STATUS_BADGE: Record<SignalStatus, string> = {
  'Needs Outreach': 'bg-rose-50 text-rose-700',
  Contacted: 'bg-sky-50 text-sky-700',
  'In Support': 'bg-orange-50 text-orange-700',
  Stable: 'bg-emerald-50 text-emerald-700',
};

export function EarlySignalPage({
  items,
  onUpdateSignal,
  onCreateReferral,
}: EarlySignalPageProps) {
  const [riskFilter, setRiskFilter] = useState<'All' | RiskLevel>('All');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draftNote, setDraftNote] = useState('');

  const selectedYouth = useMemo(
    () => items.find((i) => i.id === selectedId) ?? null,
    [items, selectedId]
  );

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items
      .filter((item) => (riskFilter === 'All' ? true : item.riskLevel === riskFilter))
      .filter(
        (item) =>
          !q ||
          item.name.toLowerCase().includes(q) ||
          item.area.toLowerCase().includes(q) ||
          item.signals.some((s) => s.toLowerCase().includes(q))
      )
      .sort((a, b) => b.riskScore - a.riskScore);
  }, [items, riskFilter, search]);

  const highCount = items.filter((i) => i.riskLevel === 'High').length;
  const mediumCount = items.filter((i) => i.riskLevel === 'Medium').length;
  const lowCount = items.filter((i) => i.riskLevel === 'Low').length;
  const needsOutreachCount = items.filter((i) => i.status === 'Needs Outreach').length;

  const riskChartData = [
    { name: 'High Priority', value: highCount, color: '#f43f5e' },
    { name: 'Medium Watch', value: mediumCount, color: '#f97316' },
    { name: 'Low / Stable', value: lowCount, color: '#10b981' },
  ];

  const signalFactorData = useMemo(() => {
    const counts: Record<string, number> = {};
    items.forEach((item) => {
      item.signals.forEach((sig) => {
        counts[sig] = (counts[sig] ?? 0) + 1;
      });
    });
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [items]);

  const handleOpenDetail = (youth: EarlySignalYouth) => {
    setSelectedId(youth.id);
    setDraftNote(youth.notes);
  };

  const handleSaveOutreach = () => {
    if (!selectedYouth) return;
    onUpdateSignal(selectedYouth.id, {
      notes: draftNote,
      lastAction: 'Adviser logged a check-in note today',
      status: selectedYouth.status === 'Needs Outreach' ? 'Contacted' : selectedYouth.status,
    });
    setSelectedId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="rounded-3xl bg-slate-900 p-6 text-white shadow-lg sm:p-7">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/20 px-3 py-1 text-xs font-semibold text-orange-300">
              <ShieldAlert className="h-3.5 w-3.5" />
              Preventive Adviser View
            </div>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Early-Signal Support Monitor
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-slate-300">
              Spot early barriers like attendance dips, travel costs, or missed check-ins so youth
              advisers can offer supportive outreach before disengagement happens.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-rose-400/30 bg-rose-500/15 px-4 py-3 text-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400 animate-pulse-soft" />
            <div>
              <div className="font-bold text-white">{highCount} High Priority</div>
              <div className="text-[11px] text-rose-200">{needsOutreachCount} awaiting outreach</div>
            </div>
          </div>
        </div>
      </section>

      {/* KPI Row */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card-hover rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Youth Monitored
            </span>
            <Users className="h-4 w-4 text-slate-500" />
          </div>
          <div className="mt-3 text-3xl font-extrabold text-slate-900">{items.length}</div>
          <div className="mt-1 text-xs text-slate-500">Active prototype caseload</div>
        </div>
        <div className="card-hover rounded-2xl border border-rose-200/80 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-rose-600">
              High Priority
            </span>
            <AlertTriangle className="h-4 w-4 text-rose-500" />
          </div>
          <div className="mt-3 text-3xl font-extrabold text-rose-600">{highCount}</div>
          <div className="mt-1 text-xs text-slate-500">Recommend outreach within 48h</div>
        </div>
        <div className="card-hover rounded-2xl border border-orange-200/80 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-orange-600">
              Medium Watch
            </span>
            <Clock className="h-4 w-4 text-orange-500" />
          </div>
          <div className="mt-3 text-3xl font-extrabold text-orange-600">{mediumCount}</div>
          <div className="mt-1 text-xs text-slate-500">Weekly check-in recommended</div>
        </div>
        <div className="card-hover rounded-2xl border border-emerald-200/80 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-emerald-600">
              Low / Stable
            </span>
            <UserCheck className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-3 text-3xl font-extrabold text-emerald-600">{lowCount}</div>
          <div className="mt-1 text-xs text-slate-500">Positive engagement trend</div>
        </div>
      </section>

      {/* Simple Charts */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
          <h3 className="text-base font-bold text-slate-900">Support Priority Breakdown</h3>
          <p className="text-xs text-slate-500">Distribution of early-signal risk tiers</p>
          <div className="mt-3 h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskChartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={78}
                  paddingAngle={4}
                >
                  {riskChartData.map((entry) => (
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
          <div className="flex flex-wrap justify-center gap-4 text-xs">
            {riskChartData.map((d) => (
              <div key={d.name} className="flex items-center gap-1.5 text-slate-600">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                {d.name}: <strong>{d.value}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
          <h3 className="text-base font-bold text-slate-900">Most Common Early-Signal Factors</h3>
          <p className="text-xs text-slate-500">Helps prioritise community bursaries &amp; services</p>
          <div className="mt-3 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={signalFactorData}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis
                  dataKey="name"
                  type="category"
                  width={130}
                  tick={{ fontSize: 11, fill: '#334155' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: '#fff7ed' }}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" name="Young People" fill="#f97316" radius={[0, 6, 6, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Filter & Table */}
      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {(['All', 'High', 'Medium', 'Low'] as const).map((tier) => (
              <button
                key={tier}
                onClick={() => setRiskFilter(tier)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  riskFilter === tier
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-orange-50 hover:text-orange-700'
                }`}
              >
                {tier === 'All' ? `All (${items.length})` : tier}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, area, signal..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:border-orange-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Young Person</th>
                <th className="px-5 py-3.5">Priority</th>
                <th className="px-5 py-3.5">Attendance</th>
                <th className="px-5 py-3.5">Early Signals</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredItems.map((youth) => (
                <tr key={youth.id} className="transition hover:bg-orange-50/30">
                  <td className="px-5 py-4">
                    <div className="font-semibold text-slate-900">
                      {youth.name}, <span className="font-normal text-slate-500">{youth.age}</span>
                    </div>
                    <div className="text-xs text-slate-500">{youth.area} · {youth.assignedAdviser}</div>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                        RISK_STYLE[youth.riskLevel].badge
                      }`}
                    >
                      {youth.riskLevel === 'High' && (
                        <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse-soft" />
                      )}
                      {youth.riskLevel} ({youth.riskScore})
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-20 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${RISK_STYLE[youth.riskLevel].bar}`}
                          style={{ width: `${youth.attendanceRate}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-slate-700">
                        {youth.attendanceRate}%
                      </span>
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-400">
                      Last check-in: {youth.lastCheckInDays === 0 ? 'Today' : `${youth.lastCheckInDays}d ago`}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex max-w-[240px] flex-wrap gap-1">
                      {youth.signals.slice(0, 2).map((sig) => (
                        <span
                          key={sig}
                          className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                        >
                          {sig}
                        </span>
                      ))}
                      {youth.signals.length > 2 && (
                        <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-500">
                          +{youth.signals.length - 2}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_BADGE[youth.status]}`}>
                      {youth.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => handleOpenDetail(youth)}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-orange-600"
                    >
                      Review
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="divide-y divide-slate-100 md:hidden">
          {filteredItems.map((youth) => (
            <div key={youth.id} className="space-y-3 p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-bold text-slate-900">
                    {youth.name}, {youth.age}
                  </div>
                  <div className="text-xs text-slate-500">{youth.area} · {youth.currentPath}</div>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                    RISK_STYLE[youth.riskLevel].badge
                  }`}
                >
                  {youth.riskLevel}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {youth.signals.map((sig) => (
                  <span
                    key={sig}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                  >
                    {sig}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_BADGE[youth.status]}`}>
                  {youth.status}
                </span>
                <button
                  onClick={() => handleOpenDetail(youth)}
                  className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  Open Profile
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="p-10 text-center text-sm text-slate-500">
            No matching profiles found. Try adjusting your search or filter.
          </div>
        )}
      </section>

      {/* Detail Modal */}
      {selectedYouth && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-[2px] animate-fade-in">
          <div className="w-full max-w-lg animate-scale-in rounded-3xl bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                      RISK_STYLE[selectedYouth.riskLevel].badge
                    }`}
                  >
                    {selectedYouth.riskLevel} Priority · Score {selectedYouth.riskScore}
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-extrabold text-slate-900">
                  {selectedYouth.name} ({selectedYouth.age})
                </h3>
                <p className="text-xs text-slate-500">
                  {selectedYouth.area} · {selectedYouth.currentPath}
                </p>
              </div>
              <button
                onClick={() => setSelectedId(null)}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="text-[11px] font-semibold uppercase text-slate-500">Attendance</div>
                <div className="mt-1 text-lg font-extrabold text-slate-900">
                  {selectedYouth.attendanceRate}%
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="text-[11px] font-semibold uppercase text-slate-500">
                  Last Check-in
                </div>
                <div className="mt-1 text-lg font-extrabold text-slate-900">
                  {selectedYouth.lastCheckInDays === 0
                    ? 'Today'
                    : `${selectedYouth.lastCheckInDays} days ago`}
                </div>
              </div>
            </div>

            <div className="mt-4">
              <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Identified Signals
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {selectedYouth.signals.map((sig) => (
                  <span
                    key={sig}
                    className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700"
                  >
                    {sig}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-xs font-bold uppercase tracking-wide text-slate-500">
                Update Status
              </label>
              <select
                value={selectedYouth.status}
                onChange={(e) =>
                  onUpdateSignal(selectedYouth.id, { status: e.target.value as SignalStatus })
                }
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium focus:border-orange-500 focus:outline-none"
              >
                <option value="Needs Outreach">Needs Outreach</option>
                <option value="Contacted">Contacted</option>
                <option value="In Support">In Support</option>
                <option value="Stable">Stable</option>
              </select>
            </div>

            <div className="mt-4">
              <label className="block text-xs font-bold uppercase tracking-wide text-slate-500">
                Adviser Outreach Notes
              </label>
              <textarea
                rows={3}
                value={draftNote}
                onChange={(e) => setDraftNote(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
              <p className="mt-1 text-[11px] text-slate-400">
                Last action: {selectedYouth.lastAction}
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <button
                onClick={handleSaveOutreach}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <MessageSquarePlus className="h-4 w-4" />
                Save Check-in Note
              </button>
              <button
                onClick={() => {
                  onCreateReferral({
                    youngPersonName: selectedYouth.name,
                    reason: `Early-signal support for: ${selectedYouth.signals.join(', ')}`,
                    priority: selectedYouth.riskLevel === 'High' ? 'Urgent' : 'Normal',
                  });
                  setSelectedId(null);
                }}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Create Referral
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
