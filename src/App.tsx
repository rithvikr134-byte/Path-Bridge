import { useCallback, useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { Toast, ToastMessage } from './components/Toast';
import { OPPORTUNITIES, SUPPORT_SERVICES } from './data/seedData';
import { usePathBridgeStore } from './hooks/usePathBridgeStore';
import { EarlySignalPage } from './pages/EarlySignalPage';
import { HomePage } from './pages/HomePage';
import { OpportunitiesPage } from './pages/OpportunitiesPage';
import { ReferralsPage } from './pages/ReferralsPage';
import { ServiceDirectoryPage } from './pages/ServiceDirectoryPage';
import { SupportRequestPage } from './pages/SupportRequestPage';
import { YouthDashboardPage } from './pages/YouthDashboardPage';
import { PageId, ReferralPrefill, SupportPrefill } from './types';

export default function App() {
  const {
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
  } = usePathBridgeStore();

  const [activePage, setActivePage] = useState<PageId>('home');
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [referralPrefill, setReferralPrefill] = useState<ReferralPrefill | null>(null);
  const [supportPrefill, setSupportPrefill] = useState<SupportPrefill | null>(null);

  const showToast = useCallback((text: string, tone: 'success' | 'info' = 'success') => {
    setToast({ id: Date.now(), text, tone });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const highRiskCount = state.earlySignals.filter((s) => s.riskLevel === 'High').length;
  const newRequestsCount = state.supportRequests.filter(
    (r) => r.status !== 'Converted to Referral'
  ).length;

  const handleOpenReferralPrefill = (prefill: ReferralPrefill) => {
    setReferralPrefill(prefill);
    setActivePage('referrals');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSupportPrefill = (prefill: SupportPrefill) => {
    setSupportPrefill(prefill);
    setActivePage('support-request');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearReferralPrefill = useCallback(() => setReferralPrefill(null), []);
  const clearSupportPrefill = useCallback(() => setSupportPrefill(null), []);

  return (
    <>
      <Layout
        activePage={activePage}
        onNavigate={setActivePage}
        viewMode={state.profile.viewMode}
        onToggleViewMode={(mode) => {
          setViewMode(mode);
          showToast(
            mode === 'youth' ? 'Switched to Young Person view' : 'Switched to Adviser view',
            'info'
          );
          if (mode === 'adviser' && activePage === 'youth-dashboard') {
            setActivePage('early-signal');
          } else if (mode === 'youth' && activePage === 'early-signal') {
            setActivePage('youth-dashboard');
          }
        }}
        userName={state.profile.name}
        adviserName={state.profile.adviserName}
        highRiskCount={highRiskCount}
        newRequestsCount={newRequestsCount}
        onResetDemo={() => {
          resetDemoData();
          showToast('Demo data reset to defaults', 'info');
        }}
      >
        {activePage === 'home' && (
          <HomePage
            onNavigate={setActivePage}
            opportunitiesCount={OPPORTUNITIES.length}
            servicesCount={SUPPORT_SERVICES.length}
            activeReferralsCount={state.referrals.length}
            monitoredCount={state.earlySignals.length}
          />
        )}

        {activePage === 'youth-dashboard' && (
          <YouthDashboardPage
            profile={state.profile}
            goals={state.goals}
            savedOpportunityIds={state.savedOpportunityIds}
            appliedOpportunityIds={state.appliedOpportunityIds}
            openRequestsCount={
              state.referrals.filter((r) => r.status !== 'Completed').length
            }
            onToggleMilestone={(goalId, milestoneId) => {
              toggleMilestone(goalId, milestoneId);
              showToast('Goal progress saved');
            }}
            onAddGoal={(payload) => {
              addGoal(payload);
              showToast(`Added goal: ${payload.title}`);
            }}
            onDeleteGoal={(goalId) => {
              deleteGoal(goalId);
              showToast('Goal removed', 'info');
            }}
            onToggleSaveOpportunity={(id) => {
              const added = toggleSaveOpportunity(id);
              showToast(added ? 'Opportunity saved' : 'Removed from saved', 'info');
            }}
            onNavigate={setActivePage}
          />
        )}

        {activePage === 'early-signal' && (
          <EarlySignalPage
            items={state.earlySignals}
            onUpdateSignal={(id, updates) => {
              updateEarlySignal(id, updates);
              showToast('Check-in & status updated');
            }}
            onCreateReferral={handleOpenReferralPrefill}
          />
        )}

        {activePage === 'opportunities' && (
          <OpportunitiesPage
            savedIds={state.savedOpportunityIds}
            appliedIds={state.appliedOpportunityIds}
            onToggleSave={(id) => {
              const added = toggleSaveOpportunity(id);
              showToast(added ? 'Saved to your shortlist' : 'Removed from saved', 'info');
            }}
            onToggleApply={(id) => {
              const applied = toggleApplyOpportunity(id);
              showToast(
                applied ? 'Application recorded locally!' : 'Application withdrawn',
                applied ? 'success' : 'info'
              );
            }}
          />
        )}

        {activePage === 'services' && (
          <ServiceDirectoryPage
            onRequestHelpForService={handleOpenSupportPrefill}
            onReferToService={handleOpenReferralPrefill}
          />
        )}

        {activePage === 'support-request' && (
          <SupportRequestPage
            defaultName={state.profile.name}
            requests={state.supportRequests}
            prefill={supportPrefill}
            onClearPrefill={clearSupportPrefill}
            onSubmit={(payload, createReferralEntry) => {
              submitSupportRequest(payload, createReferralEntry);
              showToast(
                createReferralEntry
                  ? 'Support request sent & referral created'
                  : 'Support request submitted!'
              );
            }}
            onNavigate={setActivePage}
          />
        )}

        {activePage === 'referrals' && (
          <ReferralsPage
            referrals={state.referrals}
            requests={state.supportRequests}
            prefill={referralPrefill}
            onClearPrefill={clearReferralPrefill}
            onAddReferral={(payload) => {
              addReferral(payload);
              showToast(`Referral created for ${payload.youngPersonName}`);
            }}
            onUpdateStatus={(id, status) => {
              updateReferralStatus(id, status);
              showToast(`Status updated to ${status}`);
            }}
            onAddNote={(id, text) => {
              addReferralNote(id, text);
              showToast('Follow-up note added');
            }}
            onConvertRequest={(id) => {
              convertRequestToReferral(id);
              showToast('Request converted to tracked referral');
            }}
          />
        )}
      </Layout>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}
