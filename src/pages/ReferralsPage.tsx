import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  MessageSquare,
  Plus,
  Search,
  Send,
  X,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { SUPPORT_SERVICES } from '../data/seedData';
import {
  Referral,
  ReferralPrefill,
  ReferralStatus,
  SupportRequest,
  UrgencyLevel,
} from '../types';

interface ReferralsPageProps {
  referrals: Referral[];
  requests: SupportRequest[];
  prefill: ReferralPrefill | null;
  onClearPrefill: () => void;
  onAddReferral: (payload: {
    youngPersonName: string;
    serviceName: string;
    category: string;
    adviser: string;
    reason: string;
    priority: UrgencyLevel;
    nextFollowUp: string;
  }) => void;
  onUpdateStatus: (referralId: string, status: ReferralStatus) => void;
  onAddNote: (referralId: string, text: string) => void;
  onConvertRequest: (requestId: string) => void;
}

const ALL_STATUSES: ReferralStatus[] = [
  'Submitted',
  'In Review',
  'Referred',
  'In Progress',
  'Completed',
];

const STATUS_STYLE: Record<ReferralStatus, { badge: string; bar: string; color: string }> = {
  Submitted: { badge: 'bg-slate-100 text-slate-700', bar: 'bg-slate-500', color: '#64748b' },
  'In Review': { badge: 'bg-amber-50 text-amber-800', bar: 'bg-amber-500', color: '#f59e0b' },
  Referred: { badge: 'bg-sky-50 text-sky-700', bar: 'bg-sky-500', color: '#0ea5e9' },
  'In Progress': { badge: 'bg-orange-50 text-orange-700', bar: 'bg-orange-500', color: '#f97316' },
  Completed: { badge: 'bg-emerald-50 text-emerald-700', bar: 'bg-emerald-500', color: '#10b981' },
};

const PRIORITY_BADGE: Record<UrgencyLevel, string> = {
  Low: 'bg-slate-100 text-slate-600',
  Normal: 'bg-orange-50 text-orange-700',
  Urgent: 'bg-rose-50 text-rose-700',
};

export function ReferralsPage({
  referrals,
  requests,
  prefill,
  onClearPrefill,
  onAddReferral,
  onUpdateStatus,
  onAddNote,
  onConvertRequest,
}: ReferralsPageProps) {
  const [statusFilter, setStatusFilter] = useState<'All' | ReferralStatus>('All');
  const [search, setSearch] = useState('');
  const [showNewModal, setShowNewModal] = useState(false);
  const [activeNoteRefId, setActiveNoteRefId] = useState<string | null>(null);
  const [noteInput, setNoteInput] = useState('');

  // New referral form fields
  const [youthName, setYouthName] = useState('');
  const [serviceName, setServiceName] = useState(SUPPORT_SERVICES[0].name);
  const [category, setCategory] = useState(SUPPORT_SERVICES[0].category as string);
  const [adviser, setAdviser] = useState('Jordan Lee');
  const [priority, setPriority] = useState<UrgencyLevel>('Normal');
  const [reason, setReason] = useState('');
  const [nextFollowUp, setNextFollowUp] = useState('2026-12-28');

  useEffect(() => {
    if (prefill) {
      setYouthName(prefill.youngPersonName ?? '');
      if (prefill.serviceName) setServiceName(prefill.serviceName);
      if (prefill.category) setCategory(prefill.category);
      if (prefill.reason) setReason(prefill.reason);
      if (prefill.priority) setPriority(prefill.priority);
      setShowNewModal(true);
      onClearPrefill();
    }
  }, [prefill, onClearPrefill]);

  const pendingRequests = useMemo(
    () => requests.filter((r) => r.status !== 'Converted to Referral'),
    [requests]
  );

  const filteredReferrals = useMemo(() => {
    const q = search.trim().toLowerCase();
    return referrals
      .filter((r) => (statusFilter === 'All' ? true : r.status === statusFilter))
      .filter(
        (r) =>
          !q ||
          r.youngPersonName.toLowerCase().includes(q) ||
          r.serviceName.toLowerCase().includes(q) ||
          r.reason.toLowerCase().includes(q)
      );
  }, [referrals, statusFilter, search]);

  const statusChartData = ALL_STATUSES.map((status) => ({
    status,
    count: referrals.filter((r) => r.status === status).length,
    color: STATUS_STYLE[status].color,
  }));

  const activeReferral = referrals.find((r) => r.id === activeNoteRefId) ?? null;

  const handleCreateReferral = (e: FormEvent) => {
    e.preventDefault();
    if (!youthName.trim() || !reason.trim()) return;
    onAddReferral({
      youngPersonName: youthName,
      serviceName,
      category,
      adviser,
      reason,
      priority,
      nextFollowUp,
    });
    setYouthName('');
    setReason('');
    setPriority('Normal');
    setShowNewModal(false);
  };

  const handleAddNote = (e: FormEvent) => {
    e.preventDefault();
    if (!activeReferral || !noteInput.trim()) return;
    onAddNote(activeReferral.id, noteInput);
    setNoteInput('');
  };

  const completedCount = referrals.filter((r) => r.status === 'Completed').length;
  const activeCount = referrals.length - completedCount;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="rounded-3xl bg-slate-900 p-6 text-white shadow-lg sm:p-7">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/20 px-3 py-1 text-xs font-semibold text-orange-300">
              <ClipboardCheck className="h-3.5 w-3.5" />
              Closed-Loop Tracking
            </span>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Referral &amp; Follow-up Tracker
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-slate-300">
              Track every support request and referral from first message to confirmed outcome,
              with live status updates and timestamped follow-up notes.
            </p>
          </div>
          <button
            onClick={() => setShowNewModal(true)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-500/25 transition hover:bg-orange-600"
          >
            <Plus className="h-4 w-4" />
            New Referral
          </button>
        </div>
      </section>

      {/* KPIs + Simple Bar Chart */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
          <div className="card-hover rounded-2xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Total Referrals
            </div>
            <div className="mt-2 text-3xl font-extrabold text-slate-900">{referrals.length}</div>
            <div className="mt-1 text-xs text-slate-500">Tracked locally</div>
          </div>
          <div className="card-hover rounded-2xl border border-orange-200/80 bg-white p-5">
            <div className="text-xs font-semibold uppercase tracking-wide text-orange-600">
              In Progress
            </div>
            <div className="mt-2 text-3xl font-extrabold text-orange-600">{activeCount}</div>
            <div className="mt-1 text-xs text-slate-500">Awaiting follow-up</div>
          </div>
          <div className="card-hover rounded-2xl border border-emerald-200/80 bg-white p-5">
            <div className="text-xs font-semibold uppercase tracking-wide text-emerald-600">
              Completed
            </div>
            <div className="mt-2 text-3xl font-extrabold text-emerald-600">{completedCount}</div>
            <div className="mt-1 text-xs text-slate-500">Positive outcomes</div>
          </div>
          <div className="card-hover rounded-2xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Unconverted Requests
            </div>
            <div className="mt-2 text-3xl font-extrabold text-slate-900">
              {pendingRequests.length}
            </div>
            <div className="mt-1 text-xs text-slate-500">Ready to assign</div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
          <h3 className="text-base font-bold text-slate-900">Referral Pipeline Overview</h3>
          <p className="text-xs text-slate-500">Number of cases at each support stage</p>
          <div className="mt-3 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusChartData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                  dataKey="status"
                  tick={{ fontSize: 11, fill: '#475569' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fontSize: 11, fill: '#64748b' }}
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
                <Bar dataKey="count" name="Referrals" radius={[6, 6, 0, 0]} maxBarSize={44}>
                  {statusChartData.map((entry) => (
                    <Cell key={entry.status} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Incoming Support Requests Ready to Convert */}
      {pendingRequests.length > 0 && (
        <section className="rounded-2xl border border-orange-200 bg-orange-50/70 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                New Support Requests Awaiting Referral ({pendingRequests.length})
              </h3>
              <p className="text-xs text-slate-600">
                Convert incoming help requests into tracked partner referrals with one click.
              </p>
            </div>
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {pendingRequests.map((req) => (
              <div
                key={req.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-orange-200 bg-white p-3.5 shadow-sm"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-sm font-bold text-slate-900">
                      {req.youngPersonName}
                    </span>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${PRIORITY_BADGE[req.urgency]}`}>
                      {req.urgency}
                    </span>
                  </div>
                  <div className="mt-0.5 truncate text-xs text-slate-500">
                    {req.topic} → {req.preferredService}
                  </div>
                </div>
                <button
                  onClick={() => onConvertRequest(req.id)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-orange-600"
                >
                  Convert
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Filter Toolbar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {(['All', ...ALL_STATUSES] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  statusFilter === st
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-orange-50 hover:text-orange-700'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search person or service..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:border-orange-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Referral Cards */}
      <section className="space-y-4">
        {filteredReferrals.map((ref) => {
          const style = STATUS_STYLE[ref.status];
          return (
            <div
              key={ref.id}
              className="card-hover rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                <div className="space-y-2 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-semibold text-slate-400">
                      #{ref.id}
                    </span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${style.badge}`}>
                      {ref.status}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        PRIORITY_BADGE[ref.priority]
                      }`}
                    >
                      {ref.priority}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                      {ref.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {ref.youngPersonName}{' '}
                      <span className="font-normal text-slate-400">→</span>{' '}
                      <span className="text-orange-600">{ref.serviceName}</span>
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{ref.reason}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span>Adviser: <strong>{ref.adviser}</strong></span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      Follow-up: {ref.nextFollowUp}
                    </span>
                    <span>Created: {ref.createdAt}</span>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex w-full flex-col gap-2.5 sm:flex-row lg:w-auto lg:flex-col lg:items-end">
                  <div className="w-full sm:w-48">
                    <label className="mb-1 block text-[10px] font-bold uppercase tracking-wide text-slate-400">
                      Update Status
                    </label>
                    <select
                      value={ref.status}
                      onChange={(e) =>
                        onUpdateStatus(ref.id, e.target.value as ReferralStatus)
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 focus:border-orange-500 focus:bg-white focus:outline-none"
                    >
                      {ALL_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    onClick={() => setActiveNoteRefId(ref.id)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    Follow-up Notes ({ref.notes.length})
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-4">
                <div className="mb-1 flex items-center justify-between text-[11px] font-semibold">
                  <span className="text-slate-500">Referral Progress</span>
                  <span className={ref.status === 'Completed' ? 'text-emerald-600' : 'text-orange-600'}>
                    {ref.progress}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ease-out ${style.bar}`}
                    style={{ width: `${ref.progress}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}

        {filteredReferrals.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
            No referrals match the selected status or search term.
          </div>
        )}
      </section>

      {/* New Referral Modal */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-[2px] animate-fade-in">
          <form
            onSubmit={handleCreateReferral}
            className="w-full max-w-lg animate-scale-in rounded-3xl bg-white p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900">Create New Referral</h3>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Young Person Name *
                </label>
                <input
                  type="text"
                  required
                  value={youthName}
                  onChange={(e) => setYouthName(e.target.value)}
                  placeholder="e.g. Marcus Reid"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-orange-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Partner Support Service
                </label>
                <select
                  value={serviceName}
                  onChange={(e) => {
                    const selected = SUPPORT_SERVICES.find((s) => s.name === e.target.value);
                    setServiceName(e.target.value);
                    if (selected) setCategory(selected.category);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-orange-500 focus:bg-white focus:outline-none"
                >
                  {SUPPORT_SERVICES.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name} ({s.category})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Assigned Adviser
                </label>
                <input
                  type="text"
                  value={adviser}
                  onChange={(e) => setAdviser(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-orange-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as UrgencyLevel)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-orange-500 focus:bg-white focus:outline-none"
                >
                  <option value="Low">Low</option>
                  <option value="Normal">Normal</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Next Follow-up Date
                </label>
                <input
                  type="date"
                  value={nextFollowUp}
                  onChange={(e) => setNextFollowUp(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-orange-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Reason / Support Goal *
                </label>
                <textarea
                  rows={3}
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Describe the support requested and any preferred contact timing..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-orange-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600"
              >
                Create Referral
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Follow-up Notes Modal */}
      {activeReferral && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-[2px] animate-fade-in">
          <div className="w-full max-w-lg animate-scale-in rounded-3xl bg-white p-6 shadow-2xl max-h-[90vh] flex flex-col">
            <div className="flex items-start justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wide text-orange-600">
                  Follow-up Timeline · #{activeReferral.id}
                </span>
                <h3 className="text-lg font-extrabold text-slate-900">
                  {activeReferral.youngPersonName} → {activeReferral.serviceName}
                </h3>
              </div>
              <button
                onClick={() => setActiveNoteRefId(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="my-4 flex-1 space-y-3 overflow-y-auto pr-1">
              {activeReferral.notes.map((note) => (
                <div
                  key={note.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm"
                >
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                      <CheckCircle2 className="h-3.5 w-3.5 text-orange-500" />
                      {note.author}
                    </span>
                    <span>{note.date}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-700">{note.text}</p>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddNote} className="flex gap-2 border-t border-slate-100 pt-4">
              <input
                type="text"
                required
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Add a follow-up update..."
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-orange-500 focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                <Send className="h-4 w-4" />
                Add
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
