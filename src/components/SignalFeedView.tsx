import { Activity, Sparkles } from 'lucide-react';
import type { CompetitorProfile, CompetitorSignal } from '../types/battlecard';

interface SignalFeedViewProps {
  competitor: CompetitorProfile;
  signals: CompetitorSignal[];
  onOpenEvidence: (evidenceId: string) => void;
}

const SECTION_LABEL: Record<string, string> = {
  quick_dismiss: 'Quick Dismiss',
  landmine_questions: 'Landmine Questions',
  why_we_win: 'Why We Win',
  pricing_deltas: 'Pricing Deltas',
  trap_objections: 'Trap Objections',
};

export function SignalFeedView({
  competitor,
  signals,
  onOpenEvidence,
}: SignalFeedViewProps) {
  if (signals.length === 0) {
    return (
      <div className="ledger-card flex flex-col items-center justify-center px-6 py-12 text-center">
        <Activity className="h-6 w-6 text-ink-muted" />
        <p className="type-h3 mt-3 text-ink-primary">No signals match your current filter</p>
        <p className="type-body mt-1 text-ink-secondary">
          Try switching the materiality filter to All or click Simulate Shift to inject a live alert.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {signals.map((signal) => {
        const isMaterial = signal.materialityScore >= 7;
        const isTactical = signal.materialityScore >= 4 && signal.materialityScore < 7;

        const scoreBadgeClass = isMaterial
          ? 'border-[#FDE68A] bg-[#FFFBEB] text-signal-material'
          : isTactical
            ? 'border-[#BAE6FD] bg-[#F0F9FF] text-signal-info'
            : 'border-border bg-subtle text-ink-muted';

        const categoryBadgeClass = isMaterial
          ? 'bg-[rgba(180,83,9,0.1)] text-signal-material'
          : isTactical
            ? 'bg-[rgba(3,105,161,0.09)] text-signal-info'
            : 'bg-subtle text-ink-muted';

        return (
          <article key={signal.id} className="ledger-card p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              {/* Tabular Materiality Score Box */}
              <div
                className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-control border ${scoreBadgeClass}`}
              >
                <span className="font-mono-num text-[17px] font-semibold leading-none">
                  {signal.materialityScore}
                </span>
                <span className="font-mono-num mt-0.5 text-[9px] font-medium uppercase opacity-75">
                  / 10
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-pill px-2 py-0.5 text-[11px] font-medium ${categoryBadgeClass}`}>
                    {signal.signalCategory}
                  </span>
                  {signal.isSimulated ? (
                    <span className="inline-flex items-center gap-1 rounded-pill bg-brand-tint px-2 py-0.5 text-[11px] font-medium text-brand">
                      <Sparkles className="h-3 w-3" />
                      Simulated Live Shift
                    </span>
                  ) : null}
                  <span className="font-mono-num text-[11px] text-ink-muted">
                    {signal.detectedAt}
                  </span>
                </div>

                <h3 className="type-h3 mt-2 text-[15px] text-ink-primary">{signal.title}</h3>
                <p className="type-body mt-1 text-ink-secondary">{signal.summary}</p>

                <div className="mt-3 rounded-control border border-border bg-canvas px-3.5 py-2.5">
                  <span className="type-caption font-semibold uppercase tracking-[0.05em] text-ink-muted">
                    Buyer Impact (So What):{' '}
                  </span>
                  <span className="text-[13px] text-ink-primary">{signal.soWhat}</span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="type-caption text-ink-muted">Evidence:</span>
                  {signal.sourceIds.map((sourceId) => {
                    const source = competitor.evidence.find((e) => e.id === sourceId);
                    return (
                      <button
                        key={sourceId}
                        type="button"
                        onClick={() => onOpenEvidence(sourceId)}
                        className="citation-chip"
                      >
                        {source?.chipLabel ?? sourceId}
                      </button>
                    );
                  })}

                  {signal.affectedSections.length > 0 ? (
                    <div className="ml-auto flex flex-wrap items-center gap-1.5">
                      <span className="type-caption text-ink-muted">Updated:</span>
                      {signal.affectedSections.map((sec) => (
                        <span
                          key={sec}
                          className="rounded-pill border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-ink-secondary"
                        >
                          {SECTION_LABEL[sec] ?? sec}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

