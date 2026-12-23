import { CheckCircle2, FileText, ShieldAlert, Star, X } from 'lucide-react';
import { useEffect } from 'react';
import type { EvidenceSource } from '../types/battlecard';

interface EvidenceDrawerProps {
  evidence: EvidenceSource | null;
  onClose: () => void;
}

const SOURCE_LABELS: Record<EvidenceSource['sourceType'], string> = {
  g2_review: 'G2 Verified Review',
  capterra_review: 'Capterra Review',
  sec_filing: 'SEC EDGAR Filing',
  pricing_page: 'Pricing Snapshot',
  changelog: 'Release Notes',
};

export function EvidenceDrawer({ evidence, onClose }: EvidenceDrawerProps) {
  useEffect(() => {
    if (!evidence) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [evidence, onClose]);

  if (!evidence) return null;

  const isGrounded = evidence.groundingStatus === 'grounded';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="evidence-drawer-title"
    >
      {/* Scrim */}
      <div
        className="animate-fade-in fixed inset-0"
        style={{ backgroundColor: 'rgba(15, 23, 42, 0.28)' }}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Sheet */}
      <div className="drawer-sheet animate-drawer-in relative z-10 flex h-full w-full max-w-[440px] flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-mono-num rounded-pill border border-border bg-subtle px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
                {evidence.chipLabel}
              </span>
              {isGrounded ? (
                <span className="inline-flex items-center gap-1 rounded-pill bg-[rgba(21,128,61,0.09)] px-2 py-0.5 text-[11px] font-medium text-signal-verified">
                  <CheckCircle2 className="h-3 w-3" />
                  Grounded Source
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-pill bg-[rgba(185,28,28,0.09)] px-2 py-0.5 text-[11px] font-medium text-signal-quarantine">
                  <ShieldAlert className="h-3 w-3" />
                  Unverified
                </span>
              )}
            </div>
            <h2 id="evidence-drawer-title" className="type-h2 mt-2 text-ink-primary">
              {evidence.sourceName}
            </h2>
            <p className="type-caption mt-0.5 text-ink-muted">
              {SOURCE_LABELS[evidence.sourceType]} · Dated {evidence.date}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-control border border-transparent p-1.5 text-ink-muted transition hover:border-border hover:bg-subtle hover:text-ink-primary"
            aria-label="Close evidence drawer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {/* Verbatim Excerpt */}
          <div>
            <p className="type-caption uppercase tracking-[0.06em] text-ink-muted">
              Verbatim Source Excerpt
            </p>
            <blockquote className="mt-2 rounded-control border border-border bg-canvas p-4 text-[14px] leading-[1.6] text-ink-primary">
              “{evidence.excerpt}”
            </blockquote>
          </div>

          {/* Review rating / metadata */}
          {(evidence.metadata.rating !== undefined || evidence.metadata.reviewerRole) && (
            <div className="mt-5 grid grid-cols-1 gap-3 rounded-control border border-border bg-surface p-4">
              {evidence.metadata.rating !== undefined ? (
                <div className="flex items-center justify-between">
                  <span className="type-caption text-ink-muted">Verified Rating</span>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`h-3.5 w-3.5 ${
                          idx < (evidence.metadata.rating ?? 0)
                            ? 'fill-signal-material text-signal-material'
                            : 'text-border-hover'
                        }`}
                      />
                    ))}
                    <span className="font-mono-num ml-1 text-[12px] font-medium text-ink-primary">
                      {evidence.metadata.rating}.0
                    </span>
                  </div>
                </div>
              ) : null}

              {evidence.metadata.reviewerRole ? (
                <div className="flex items-center justify-between gap-3">
                  <span className="type-caption text-ink-muted">Reviewer Profile</span>
                  <span className="text-right text-[12px] font-medium text-ink-primary">
                    {evidence.metadata.reviewerRole}
                  </span>
                </div>
              ) : null}

              {evidence.metadata.pros ? (
                <div className="border-t border-border pt-2.5">
                  <p className="type-caption text-signal-verified">What they liked</p>
                  <p className="mt-1 text-[13px] text-ink-secondary">{evidence.metadata.pros}</p>
                </div>
              ) : null}

              {evidence.metadata.cons ? (
                <div className="border-t border-border pt-2.5">
                  <p className="type-caption text-signal-quarantine">Reported friction</p>
                  <p className="mt-1 text-[13px] text-ink-secondary">{evidence.metadata.cons}</p>
                </div>
              ) : null}
            </div>
          )}

          {/* Provenance Metadata */}
          <div className="mt-5 space-y-2.5 rounded-control border border-border bg-subtle/50 p-4">
            <div className="flex items-center gap-2 text-ink-primary">
              <FileText className="h-3.5 w-3.5 text-ink-muted" />
              <span className="type-h3">Provenance Record</span>
            </div>
            <div className="flex items-center justify-between gap-2 text-[12px]">
              <span className="text-ink-muted">Source ID</span>
              <span className="font-mono-num text-ink-primary">{evidence.id}</span>
            </div>
            <div className="flex items-center justify-between gap-2 text-[12px]">
              <span className="text-ink-muted">Ingested At</span>
              <span className="font-mono-num text-ink-primary">{evidence.ingestedAt}</span>
            </div>
            {evidence.metadata.filingForm ? (
              <div className="flex items-center justify-between gap-2 text-[12px]">
                <span className="text-ink-muted">Filing</span>
                <span className="font-mono-num text-ink-primary">{evidence.metadata.filingForm}</span>
              </div>
            ) : null}
            {evidence.metadata.urlLabel ? (
              <div className="flex items-center justify-between gap-2 text-[12px]">
                <span className="text-ink-muted">Reference</span>
                <span className="font-mono-num truncate text-signal-info">
                  {evidence.metadata.urlLabel}
                </span>
              </div>
            ) : null}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border bg-subtle/40 px-5 py-3">
          <span className="type-caption text-ink-muted">Press Esc to close</span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-control border border-border bg-surface px-3 py-1.5 text-[12px] font-medium text-ink-primary transition hover:border-border-hover hover:bg-subtle"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

