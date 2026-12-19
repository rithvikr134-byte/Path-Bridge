import { useEffect, useState } from 'react';
import { INITIAL_STATE } from '../data/seedData';
import {
  Goal,
  GoalCategory,
  PathBridgeState,
  Referral,
  ReferralStatus,
  SignalStatus,
  SupportRequest,
  UrgencyLevel,
  ViewMode,
} from '../types';

const STORAGE_KEY = 'pathbridge_state_v1';

const STATUS_PROGRESS_MAP: Record<ReferralStatus, number> = {
  Submitted: 15,
  'In Review': 35,
  Referred: 55,
  'In Progress': 75,
  Completed: 100,
};

function loadInitialState(): PathBridgeState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<PathBridgeState>;
    return {
      profile: { ...INITIAL_STATE.profile, ...(parsed.profile ?? {}) },
      goals: Array.isArray(parsed.goals) ? parsed.goals : INITIAL_STATE.goals,
      savedOpportunityIds: Array.isArray(parsed.savedOpportunityIds)
        ? parsed.savedOpportunityIds
        : INITIAL_STATE.savedOpportunityIds,
      appliedOpportunityIds: Array.isArray(parsed.appliedOpportunityIds)
        ? parsed.appliedOpportunityIds
        : INITIAL_STATE.appliedOpportunityIds,
      earlySignals: Array.isArray(parsed.earlySignals)
        ? parsed.earlySignals
        : INITIAL_STATE.earlySignals,
      supportRequests: Array.isArray(parsed.supportRequests)
        ? parsed.supportRequests
        : INITIAL_STATE.supportRequests,
      referrals: Array.isArray(parsed.referrals) ? parsed.referrals : INITIAL_STATE.referrals,
    };
  } catch {
    return INITIAL_STATE;
  }
}

export function getGoalProgress(goal: Goal): number {
  if (goal.milestones.length === 0) return 0;
  const completed = goal.milestones.filter((m) => m.done).length;
  return Math.round((completed / goal.milestones.length) * 100);
}

export function usePathBridgeStore() {
  const [state, setState] = useState<PathBridgeState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in restricted browsing modes
    }
  }, [state]);

  const setViewMode = (viewMode: ViewMode) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, viewMode },
    }));
  };

  const toggleMilestone = (goalId: string, milestoneId: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((goal) =>
        goal.id !== goalId
          ? goal
          : {
              ...goal,
              milestones: goal.milestones.map((m) =>
                m.id === milestoneId ? { ...m, done: !m.done } : m
              ),
            }
      ),
    }));
  };

  const addGoal = (payload: {
    title: string;
    category: GoalCategory;
    targetDate: string;
    steps: string[];
  }) => {
    const newGoal: Goal = {
      id: `goal-${Date.now()}`,
      title: payload.title.trim(),
      category: payload.category,
      targetDate: payload.targetDate || '2027-02-01',
      milestones: (payload.steps.length ? payload.steps : ['First starter step']).map(
        (label, idx) => ({
          id: `m-${Date.now()}-${idx}`,
          label: label.trim(),
          done: false,
        })
      ),
    };
    setState((prev) => ({ ...prev, goals: [newGoal, ...prev.goals] }));
  };

  const deleteGoal = (goalId: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.filter((g) => g.id !== goalId),
    }));
  };

  const toggleSaveOpportunity = (opportunityId: string): boolean => {
    const added = !state.savedOpportunityIds.includes(opportunityId);
    setState((prev) => ({
      ...prev,
      savedOpportunityIds: prev.savedOpportunityIds.includes(opportunityId)
        ? prev.savedOpportunityIds.filter((id) => id !== opportunityId)
        : [...prev.savedOpportunityIds, opportunityId],
    }));
    return added;
  };

  const toggleApplyOpportunity = (opportunityId: string): boolean => {
    const applied = !state.appliedOpportunityIds.includes(opportunityId);
    setState((prev) => ({
      ...prev,
      appliedOpportunityIds: prev.appliedOpportunityIds.includes(opportunityId)
        ? prev.appliedOpportunityIds.filter((id) => id !== opportunityId)
        : [...prev.appliedOpportunityIds, opportunityId],
    }));
    return applied;
  };

  const updateEarlySignal = (
    id: string,
    updates: { status?: SignalStatus; notes?: string; lastAction?: string }
  ) => {
    setState((prev) => ({
      ...prev,
      earlySignals: prev.earlySignals.map((item) =>
        item.id !== id
          ? item
          : {
              ...item,
              ...updates,
              lastCheckInDays: updates.lastAction ? 0 : item.lastCheckInDays,
            }
      ),
    }));
  };

  const submitSupportRequest = (
    payload: Omit<SupportRequest, 'id' | 'submittedAt' | 'status'>,
    createReferralEntry: boolean
  ) => {
    const today = new Date().toISOString().slice(0, 10);
    const reqId = `req-${Date.now().toString().slice(-5)}`;
    const newRequest: SupportRequest = {
      ...payload,
      id: reqId,
      submittedAt: today,
      status: createReferralEntry ? 'Converted to Referral' : 'New',
    };

    const nextFollowUpDate = new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10);
    const newReferral: Referral | null = createReferralEntry
      ? {
          id: `ref-${Date.now().toString().slice(-5)}`,
          youngPersonName: payload.youngPersonName,
          serviceName: payload.preferredService || 'NextStep Career Hub',
          category: payload.topic,
          adviser: state.profile.adviserName,
          reason: payload.message,
          priority: payload.urgency,
          status: 'Submitted',
          createdAt: today,
          nextFollowUp: nextFollowUpDate,
          progress: 15,
          notes: [
            {
              id: `note-${Date.now()}`,
              date: today,
              author: 'System',
              text: `Auto-created from Support Request (${reqId}) via ${payload.preferredChannel}.`,
            },
          ],
        }
      : null;

    setState((prev) => ({
      ...prev,
      supportRequests: [newRequest, ...prev.supportRequests],
      referrals: newReferral ? [newReferral, ...prev.referrals] : prev.referrals,
    }));
  };

  const convertRequestToReferral = (requestId: string) => {
    const req = state.supportRequests.find((r) => r.id === requestId);
    if (!req || req.status === 'Converted to Referral') return;
    const today = new Date().toISOString().slice(0, 10);
    const nextFollowUp = new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10);

    const newReferral: Referral = {
      id: `ref-${Date.now().toString().slice(-5)}`,
      youngPersonName: req.youngPersonName,
      serviceName: req.preferredService || 'NextStep Career Hub',
      category: req.topic,
      adviser: state.profile.adviserName,
      reason: req.message,
      priority: req.urgency,
      status: 'In Review',
      createdAt: today,
      nextFollowUp,
      progress: 35,
      notes: [
        {
          id: `note-${Date.now()}`,
          date: today,
          author: state.profile.adviserName,
          text: `Converted from support request ${req.id}.`,
        },
      ],
    };

    setState((prev) => ({
      ...prev,
      supportRequests: prev.supportRequests.map((item) =>
        item.id === requestId ? { ...item, status: 'Converted to Referral' } : item
      ),
      referrals: [newReferral, ...prev.referrals],
    }));
  };

  const addReferral = (payload: {
    youngPersonName: string;
    serviceName: string;
    category: string;
    adviser: string;
    reason: string;
    priority: UrgencyLevel;
    nextFollowUp: string;
  }) => {
    const today = new Date().toISOString().slice(0, 10);
    const newReferral: Referral = {
      id: `ref-${Date.now().toString().slice(-5)}`,
      youngPersonName: payload.youngPersonName.trim(),
      serviceName: payload.serviceName,
      category: payload.category,
      adviser: payload.adviser || state.profile.adviserName,
      reason: payload.reason.trim(),
      priority: payload.priority,
      status: 'Referred',
      createdAt: today,
      nextFollowUp: payload.nextFollowUp || today,
      progress: 55,
      notes: [
        {
          id: `note-${Date.now()}`,
          date: today,
          author: payload.adviser || state.profile.adviserName,
          text: 'Initial referral logged and partner organisation notified.',
        },
      ],
    };

    setState((prev) => ({
      ...prev,
      referrals: [newReferral, ...prev.referrals],
    }));
  };

  const updateReferralStatus = (referralId: string, status: ReferralStatus) => {
    setState((prev) => ({
      ...prev,
      referrals: prev.referrals.map((ref) =>
        ref.id !== referralId
          ? ref
          : { ...ref, status, progress: STATUS_PROGRESS_MAP[status] }
      ),
    }));
  };

  const addReferralNote = (referralId: string, text: string, author?: string) => {
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => ({
      ...prev,
      referrals: prev.referrals.map((ref) =>
        ref.id !== referralId
          ? ref
          : {
              ...ref,
              notes: [
                ...ref.notes,
                {
                  id: `note-${Date.now()}`,
                  date: today,
                  author: author || prev.profile.adviserName,
                  text: text.trim(),
                },
              ],
            }
      ),
    }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_STATE);
  };

  return {
    state,
    setViewMode,
    toggleMilestone,
    addGoal,
    deleteGoal,
    toggleSaveOpportunity,
    toggleApplyOpportunity,
    updateEarlySignal,
    submitSupportRequest,
    convertRequestToReferral,
    addReferral,
    updateReferralStatus,
    addReferralNote,
    resetDemoData,
  };
}
