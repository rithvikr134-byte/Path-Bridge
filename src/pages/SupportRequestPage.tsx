import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  LifeBuoy,
  PhoneCall,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { SUPPORT_SERVICES } from '../data/seedData';
import {
  PageId,
  RequestTopic,
  SupportPrefill,
  SupportRequest,
  UrgencyLevel,
} from '../types';

interface SupportRequestPageProps {
  defaultName: string;
  requests: SupportRequest[];
  prefill: SupportPrefill | null;
  onClearPrefill: () => void;
  onSubmit: (
    payload: Omit<SupportRequest, 'id' | 'submittedAt' | 'status'>,
    createReferralEntry: boolean
  ) => void;
  onNavigate: (page: PageId) => void;
}

export function SupportRequestPage({
  defaultName,
  requests,
  prefill,
  onClearPrefill,
  onSubmit,
  onNavigate,
}: SupportRequestPageProps) {
  const [name, setName] = useState(defaultName);
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState<RequestTopic>('Career Advice');
  const [urgency, setUrgency] = useState<UrgencyLevel>('Normal');
  const [channel, setChannel] = useState<SupportRequest['preferredChannel']>('Email');
  const [service, setService] = useState(SUPPORT_SERVICES[0].name);
  const [message, setMessage] = useState('');
  const [createReferral, setCreateReferral] = useState(true);
  const [submittedBanner, setSubmittedBanner] = useState(false);

  useEffect(() => {
    if (prefill) {
      if (prefill.preferredService) setService(prefill.preferredService);
      if (prefill.topic) setTopic(prefill.topic);
      if (prefill.message) setMessage(prefill.message);
      onClearPrefill();
    }
  }, [prefill, onClearPrefill]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;

    onSubmit(
      {
        youngPersonName: name.trim(),
        contact: contact.trim(),
        topic,
        urgency,
        preferredChannel: channel,
        preferredService: service,
        message: message.trim(),
      },
      createReferral
    );

    setContact('');
    setMessage('');
    setUrgency('Normal');
    setSubmittedBanner(true);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="rounded-3xl bg-slate-900 p-6 text-white shadow-lg sm:p-7">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/20 px-3 py-1 text-xs font-semibold text-orange-300">
          <LifeBuoy className="h-3.5 w-3.5" />
          Confidential Support Form
        </span>
        <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">Ask an Adviser for Help</h2>
        <p className="mt-1 max-w-2xl text-sm text-slate-300">
          Whether you need help picking a course, paying for travel to training, or just talking
          through your next step, reach out — a real adviser typically replies within 24–48 hours.
        </p>
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Form */}
        <section className="lg:col-span-7">
          {submittedBanner && (
            <div className="mb-4 animate-scale-in rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <div className="flex-1">
                  <div className="text-sm font-bold text-emerald-900">
                    Your support request has been sent!
                  </div>
                  <p className="mt-0.5 text-xs text-emerald-800">
                    Saved locally in your browser. You can track its progress anytime in Referral
                    &amp; Follow-up.
                  </p>
                  <button
                    onClick={() => onNavigate('referrals')}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline"
                  >
                    Track in Referral &amp; Follow-up
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h3 className="text-base font-bold text-slate-900">Tell us how we can help</h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Email or Phone *
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="you@example.com or 07700..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Support Topic
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value as RequestTopic)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-orange-500 focus:bg-white focus:outline-none"
                >
                  <option value="Career Advice">Career Advice</option>
                  <option value="Education & Courses">Education &amp; Courses</option>
                  <option value="Skills & Training">Skills &amp; Training</option>
                  <option value="Financial Support">Financial Support</option>
                  <option value="Mental Wellbeing">Mental Wellbeing</option>
                  <option value="General Help">General Help</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Preferred Contact Method
                </label>
                <select
                  value={channel}
                  onChange={(e) =>
                    setChannel(e.target.value as SupportRequest['preferredChannel'])
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-orange-500 focus:bg-white focus:outline-none"
                >
                  <option value="Email">Email</option>
                  <option value="Phone">Phone</option>
                  <option value="WhatsApp / SMS">WhatsApp / SMS</option>
                  <option value="In-person">In-person at hub</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Preferred Support Service (optional)
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-orange-500 focus:bg-white focus:outline-none"
                >
                  {SUPPORT_SERVICES.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name} ({s.category})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Urgency Level
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Low', 'Normal', 'Urgent'] as UrgencyLevel[]).map((level) => (
                  <button
                    type="button"
                    key={level}
                    onClick={() => setUrgency(level)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      urgency === level
                        ? level === 'Urgent'
                          ? 'border-rose-500 bg-rose-500 text-white'
                          : 'border-orange-500 bg-orange-500 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-orange-200'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                How can we support you? *
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a short note about what you need help with right now..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 rounded-xl bg-orange-50/70 px-3.5 py-2.5 text-xs text-slate-700">
              <input
                type="checkbox"
                checked={createReferral}
                onChange={(e) => setCreateReferral(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-orange-500 focus:ring-orange-500"
              />
              <span>
                Also add this automatically to <strong>Referral &amp; Follow-up</strong> so I can
                track updates.
              </span>
            </label>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-orange-500/20 transition hover:bg-orange-600 active:scale-[0.99]"
            >
              <Send className="h-4 w-4" />
              Submit Support Request
            </button>
          </form>
        </section>

        {/* Right Info + Submitted History */}
        <section className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl bg-slate-900 p-5 text-white shadow-sm">
            <h3 className="text-base font-bold">What happens next?</h3>
            <ul className="mt-3 space-y-3 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>Your note is treated privately and only shared with your assigned adviser.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
                <span>Urgent requests are prioritised same day; standard requests within 48 hours.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
                <span>
                  Need to talk immediately? Call the sample Youth Advice Line:{' '}
                  <strong className="text-white">0800 123 4510</strong>
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Recent Requests</h3>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700">
                {requests.length}
              </span>
            </div>

            <div className="mt-3 space-y-3">
              {requests.slice(0, 5).map((req) => (
                <div
                  key={req.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-900">{req.topic}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        req.status === 'Converted to Referral'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-orange-100 text-orange-700'
                      }`}
                    >
                      {req.status}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-slate-600">{req.message}</p>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                    <span>{req.youngPersonName} · {req.preferredChannel}</span>
                    <span>{req.submittedAt}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
