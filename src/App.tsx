import {
  AlertTriangle,
  Clock,
  FileText,
  Layers,
  LayoutGrid,
  Radio,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AboutView } from './components/AboutView';
import { BattlecardView } from './components/BattlecardView';
import { ComparisonMatrixView } from './components/ComparisonMatrixView';
import { EvidenceDrawer } from './components/EvidenceDrawer';
import { SignalFeedView } from './components/SignalFeedView';
import { ToastStack } from './components/Toast';
import { TopBar } from './components/TopBar';
import { TriageRail } from './components/TriageRail';
import { SIMULATED_SHIFTS } from './data/mockBattlecards';
import { useBattlecardStore } from './hooks/useBattlecardStore';
import {
  copyTextToClipboard,
  formatTalkTrackForCopy,
  formatVerifiedCallBrief,
} from './services/exportService';
import type { ActiveTab, BattlecardItem, VerificationStatus } from './types/battlecard';

export function App() {
  const { state, activeCompetitor, selectedEvidence, dispatch, pushToast, removeToast } =
    useBattlecardStore();
  const [mobileRailOpen, setMobileRailOpen] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Global Cmd/Ctrl+K shortcut to focus search
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredBattlecardItems = useMemo(() => {
    const q = state.searchQuery.trim().toLowerCase();
    return activeCompetitor.battlecardItems.filter((item) => {
      if (state.materialityFilter === 'material_only' && item.materialityScore < 7) {
        return false;
      }
      if (state.materialityFilter === 'needs_review' && item.status === 'verified') {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.body.toLowerCase().includes(q) ||
        item.talkTrack.toLowerCase().includes(q)
      );
    });
  }, [activeCompetitor, state.materialityFilter, state.searchQuery]);

  const filteredSignals = useMemo(() => {
    const q = state.searchQuery.trim().toLowerCase();
    return activeCompetitor.signals.filter((sig) => {
      if (state.materialityFilter === 'material_only' && sig.materialityScore < 7) {
        return false;
      }
      if (!q) return true;
      return (
        sig.title.toLowerCase().includes(q) ||
        sig.summary.toLowerCase().includes(q) ||
        sig.soWhat.toLowerCase().includes(q)
      );
    });
  }, [activeCompetitor, state.materialityFilter, state.searchQuery]);

  const nextShift = SIMULATED_SHIFTS[state.simulationCursor % SIMULATED_SHIFTS.length];

  const handleCopyTalkTrack = async (item: BattlecardItem) => {
    const text = formatTalkTrackForCopy(activeCompetitor, item);
    const ok = await copyTextToClipboard(text);
    if (ok) {
      pushToast({
        title: 'Talk track copied for call',
        description: `${activeCompetitor.name} · ${item.title}`,
        tone: 'success',
      });
    } else {
      pushToast({
        title: 'Clipboard access blocked',
        description: 'Select and copy the talk track manually.',
        tone: 'warning',
      });
    }
  };

  const handleCopyBrief = async () => {
    const { markdown, includedCount, quarantinedCount } =
      formatVerifiedCallBrief(activeCompetitor);
    const ok = await copyTextToClipboard(markdown);
    if (ok) {
      pushToast({
        title: 'Verified Call Brief copied',
        description: `${includedCount} Sales-Ready claims included${
          quarantinedCount > 0 ? ` · ${quarantinedCount} quarantined` : ''
        }.`,
        tone: 'success',
      });
    } else {
      pushToast({
        title: 'Could not copy Call Brief',
        tone: 'warning',
      });
    }
  };

  const handleUpdateStatus = (
    itemId: string,
    status: VerificationStatus,
    clearDiff?: boolean
  ) => {
    dispatch({
      type: 'UPDATE_CARD_STATUS',
      competitorId: activeCompetitor.id,
      itemId,
      status,
      clearDiff,
    });
    pushToast({
      title:
        status === 'verified'
          ? 'Approved & marked Sales-Ready'
          : 'Flagged for PMM Review',
      description:
        status === 'verified'
          ? 'Claim is now eligible for Call Brief export.'
          : 'Quarantined from call-ready briefs until reviewed.',
      tone: status === 'verified' ? 'success' : 'warning',
    });
  };

  const handleEditItem = (
    itemId: string,
    title: string,
    body: string,
    talkTrack: string
  ) => {
    dispatch({
      type: 'EDIT_CARD_CONTENT',
      competitorId: activeCompetitor.id,
      itemId,
      title,
      body,
      talkTrack,
    });
    pushToast({
      title: 'Battlecard block updated',
      description:
        state.role === 'pmm'
          ? 'Changes saved directly to ledger.'
          : 'Queued as Needs PMM Review.',
      tone: 'info',
    });
  };

  const pendingReviewCount = activeCompetitor.battlecardItems.filter(
    (b) => b.status !== 'verified'
  ).length;
  const materialSignalCount = activeCompetitor.signals.filter(
    (s) => s.materialityScore >= 7
  ).length;

  const tabs: Array<{ id: ActiveTab; label: string; icon: JSX.Element; count?: number }> = [
    {
      id: 'battlecard',
      label: 'Battlecard',
      icon: <FileText className="h-3.5 w-3.5" />,
      count: filteredBattlecardItems.length,
    },
    {
      id: 'signals',
      label: 'Signal Feed',
      icon: <Radio className="h-3.5 w-3.5" />,
      count: filteredSignals.length,
    },
    {
      id: 'comparison',
      label: 'Comparison Matrix',
      icon: <LayoutGrid className="h-3.5 w-3.5" />,
    },
  ];

  const showShiftBanner =
    state.activeShiftBanner &&
    state.activeShiftBanner.competitorId === activeCompetitor.id;

  return (
    <div className="min-h-screen bg-canvas text-ink-primary">
      <TopBar
        activeCompetitor={activeCompetitor}
        role={state.role}
        searchQuery={state.searchQuery}
        searchInputRef={searchInputRef}
        showAbout={showAbout}
        onSearchChange={(query) => dispatch({ type: 'SET_SEARCH', query })}
        onRoleChange={(role) => dispatch({ type: 'SET_ROLE', role })}
        onSimulateShift={() => {
          setShowAbout(false);
          dispatch({ type: 'SIMULATE_SHIFT' });
        }}
        onCopyBrief={handleCopyBrief}
        onToggleAbout={() => setShowAbout((prev) => !prev)}
        onToggleRail={() => setMobileRailOpen((prev) => !prev)}
        nextShiftLabel={nextShift.label}
      />

      {showAbout ? (
        <main className="min-h-[calc(100vh-56px)]">
          <AboutView
            onBackToApp={() => setShowAbout(false)}
            onNotify={(title, description) =>
              pushToast({ title, description, tone: 'success' })
            }
          />
        </main>
      ) : (
      <div className="flex min-h-[calc(100vh-56px)]">
        <TriageRail
          competitors={state.competitors}
          activeCompetitorId={activeCompetitor.id}
          materialityFilter={state.materialityFilter}
          mobileOpen={mobileRailOpen}
          onSelectCompetitor={(competitorId) =>
            dispatch({ type: 'SELECT_COMPETITOR', competitorId })
          }
          onFilterChange={(filter) => dispatch({ type: 'SET_FILTER', filter })}
          onCloseMobile={() => setMobileRailOpen(false)}
        />

        <main className="min-w-0 flex-1 px-4 py-6 lg:px-8">
          <div className="mx-auto max-w-[1040px]">
            {/* Competitor Overview Header */}
            <div className="flex flex-col gap-4 border-b border-border pb-5 md:flex-row md:items-end md:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-num rounded-pill border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
                    {activeCompetitor.publicTicker ?? 'PRIVATE'}
                  </span>
                  <span className="type-caption text-ink-muted">{activeCompetitor.hq}</span>
                  <span className="text-border-hover">·</span>
                  <span className="inline-flex items-center gap-1 text-[12px] text-ink-muted">
                    <Clock className="h-3.5 w-3.5" />
                    <span className="font-mono-num">{activeCompetitor.lastUpdated}</span>
                  </span>
                </div>

                <h1 className="type-display mt-2 text-ink-primary">{activeCompetitor.name}</h1>
                <p className="type-body mt-1 text-ink-secondary">{activeCompetitor.tagline}</p>
              </div>

              {/* Compact Tabular KPIs */}
              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                <div className="rounded-control border border-border bg-surface px-3 py-2 shadow-card">
                  <p className="type-caption text-ink-muted">Win Rate</p>
                  <p className="font-mono-num text-[16px] font-semibold text-signal-verified">
                    {activeCompetitor.winRateAgainst}
                  </p>
                </div>
                <div className="rounded-control border border-border bg-surface px-3 py-2 shadow-card">
                  <p className="type-caption text-ink-muted">Material Shifts</p>
                  <p className="font-mono-num text-[16px] font-semibold text-signal-material">
                    {materialSignalCount}
                  </p>
                </div>
                <div className="rounded-control border border-border bg-surface px-3 py-2 shadow-card">
                  <p className="type-caption text-ink-muted">Review Queue</p>
                  <p
                    className={`font-mono-num text-[16px] font-semibold ${
                      pendingReviewCount > 0 ? 'text-signal-quarantine' : 'text-ink-primary'
                    }`}
                  >
                    {pendingReviewCount}
                  </p>
                </div>
              </div>
            </div>

            {/* Active Market Shift Alert Banner */}
            {showShiftBanner && state.activeShiftBanner ? (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-card border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-signal-material" />
                  <div>
                    <p className="text-[13px] font-semibold text-ink-primary">
                      Material Market Shift ({state.activeShiftBanner.materialityScore}/10) —{' '}
                      {state.activeShiftBanner.title}
                    </p>
                    <p className="mt-0.5 text-[12px] text-ink-secondary">
                      {state.activeShiftBanner.affectedCount} battlecard{' '}
                      {state.activeShiftBanner.affectedCount === 1 ? 'section' : 'sections'}{' '}
                      updated with inline semantic diffs. Review citations before approving for reps.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => dispatch({ type: 'DISMISS_SHIFT_BANNER' })}
                  className="rounded-control p-1 text-ink-muted transition hover:bg-[#FEF3C7] hover:text-ink-primary"
                  aria-label="Dismiss shift banner"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : null}

            {/* Tab Switcher */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div
                className="inline-flex items-center rounded-control border border-border bg-subtle p-1"
                role="tablist"
                aria-label="Workspace views"
              >
                {tabs.map((tab) => {
                  const isActive = state.activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => dispatch({ type: 'SET_TAB', tab: tab.id })}
                      className={`inline-flex items-center gap-1.5 rounded-pill px-3 py-1.5 text-[13px] font-medium transition ${
                        isActive
                          ? 'bg-surface text-ink-primary shadow-card'
                          : 'text-ink-secondary hover:text-ink-primary'
                      }`}
                    >
                      {tab.icon}
                      <span>{tab.label}</span>
                      {tab.count !== undefined ? (
                        <span className="font-mono-num ml-0.5 rounded-pill bg-subtle px-1.5 py-0.5 text-[11px] font-medium text-ink-muted">
                          {tab.count}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 text-[12px] text-ink-muted">
                <Layers className="h-3.5 w-3.5" />
                <span>
                  Mode:{' '}
                  <strong className="font-medium text-ink-primary">
                    {state.role === 'pmm' ? 'PMM Editor' : 'AE Live Call'}
                  </strong>
                </span>
              </div>
            </div>

            {/* Active Workspace View */}
            <div className="mt-5 pb-12">
              {state.activeTab === 'battlecard' ? (
                <BattlecardView
                  competitor={activeCompetitor}
                  items={filteredBattlecardItems}
                  role={state.role}
                  onOpenEvidence={(evidenceId) =>
                    dispatch({ type: 'OPEN_EVIDENCE', evidenceId })
                  }
                  onCopyTalkTrack={handleCopyTalkTrack}
                  onUpdateStatus={handleUpdateStatus}
                  onEditItem={handleEditItem}
                  onDismissDiff={(itemId) =>
                    dispatch({
                      type: 'DISMISS_DIFF',
                      competitorId: activeCompetitor.id,
                      itemId,
                    })
                  }
                />
              ) : state.activeTab === 'signals' ? (
                <SignalFeedView
                  competitor={activeCompetitor}
                  signals={filteredSignals}
                  onOpenEvidence={(evidenceId) =>
                    dispatch({ type: 'OPEN_EVIDENCE', evidenceId })
                  }
                />
              ) : (
                <ComparisonMatrixView
                  competitors={state.competitors}
                  activeCompetitorId={activeCompetitor.id}
                  onOpenEvidence={(evidenceId) =>
                    dispatch({ type: 'OPEN_EVIDENCE', evidenceId })
                  }
                />
              )}
            </div>
          </div>
        </main>
      </div>
      )}

      {/* Right-side Provenance Evidence Drawer */}
      <EvidenceDrawer
        evidence={selectedEvidence}
        onClose={() => dispatch({ type: 'OPEN_EVIDENCE', evidenceId: null })}
      />

      {/* Toast Notifications */}
      <ToastStack toasts={state.toasts} onDismiss={removeToast} />
    </div>
  );
}

export default App;

