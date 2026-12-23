import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Flag,
  Lock,
  Pencil,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { useState } from 'react';
import type {
  BattlecardItem,
  BattlecardSectionKey,
  CompetitorProfile,
  UserRole,
  VerificationStatus,
} from '../types/battlecard';

interface BattlecardViewProps {
  competitor: CompetitorProfile;
  items: BattlecardItem[];
  role: UserRole;
  onOpenEvidence: (evidenceId: string) => void;
  onCopyTalkTrack: (item: BattlecardItem) => void;
  onUpdateStatus: (itemId: string, status: VerificationStatus, clearDiff?: boolean) => void;
  onEditItem: (itemId: string, title: string, body: string, talkTrack: string) => void;
  onDismissDiff: (itemId: string) => void;
}

const SECTION_META: Array<{
  key: BattlecardSectionKey;
  title: string;
  subtitle: string;
}> = [
  {
    key: 'quick_dismiss',
    title: 'Quick Dismiss',
    subtitle: 'Frame the rival’s core architectural weakness in under 10 seconds.',
  },
  {
    key: 'landmine_questions',
    title: 'Landmine Questions',
    subtitle: 'High-IQ discovery prompts that expose hidden limitations.',
  },
  {
    key: 'why_we_win',
    title: 'Why We Win',
    subtitle: 'Differentiated strengths grounded in verified buyer outcomes.',
  },
  {
    key: 'pricing_deltas',
    title: 'Pricing & Packaging Deltas',
    subtitle: 'Total cost of ownership gaps, add-on traps, and metering risks.',
  },
  {
    key: 'trap_objections',
    title: 'Trap-Setting Objections',
    subtitle: 'Ready-to-read responses for late-stage procurement pushback.',
  },
];

function StatusBadge({ status }: { status: VerificationStatus }) {
  if (status === 'verified') {
    return (
      <span className="inline-flex items-center gap-1 rounded-pill bg-[rgba(21,128,61,0.09)] px-2 py-0.5 text-[11px] font-medium text-signal-verified">
        <CheckCircle2 className="h-3 w-3" />
        Sales-Ready
      </span>
    );
  }
  if (status === 'pending_approval') {
    return (
      <span className="inline-flex items-center gap-1 rounded-pill bg-[rgba(180,83,9,0.1)] px-2 py-0.5 text-[11px] font-medium text-signal-material">
        <Sparkles className="h-3 w-3" />
        Diff Pending Review
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-pill bg-[rgba(185,28,28,0.09)] px-2 py-0.5 text-[11px] font-medium text-signal-quarantine">
      <Lock className="h-3 w-3" />
      Needs PMM Review
    </span>
  );
}

function MaterialityPill({ score }: { score: number }) {
  const styles =
    score >= 7
      ? 'bg-[rgba(180,83,9,0.1)] text-signal-material'
      : score >= 4
        ? 'bg-[rgba(3,105,161,0.09)] text-signal-info'
        : 'bg-subtle text-ink-muted';

  return (
    <span className={`font-mono-num inline-flex items-center gap-1 rounded-pill px-2 py-0.5 text-[11px] font-medium ${styles}`}>
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          score >= 7
            ? 'bg-signal-material'
            : score >= 4
              ? 'bg-signal-info'
              : 'bg-ink-muted'
        }`}
      />
      {score}/10
    </span>
  );
}

export function BattlecardView({
  competitor,
  items,
  role,
  onOpenEvidence,
  onCopyTalkTrack,
  onUpdateStatus,
  onEditItem,
  onDismissDiff,
}: BattlecardViewProps) {
  const [expandedDiffs, setExpandedDiffs] = useState<Record<string, boolean>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftBody, setDraftBody] = useState('');
  const [draftTalkTrack, setDraftTalkTrack] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const toggleDiff = (itemId: string) => {
    setExpandedDiffs((prev) => ({ ...prev, [itemId]: !(prev[itemId] ?? true) }));
  };

  const startEditing = (item: BattlecardItem) => {
    setEditingId(item.id);
    setDraftTitle(item.title);
    setDraftBody(item.body);
    setDraftTalkTrack(item.talkTrack);
  };

  const cancelEditing = () => {
    setEditingId(null);
  };

  const saveEditing = (itemId: string) => {
    onEditItem(itemId, draftTitle.trim(), draftBody.trim(), draftTalkTrack.trim());
    setEditingId(null);
  };

  const handleCopy = (item: BattlecardItem) => {
    onCopyTalkTrack(item);
    setCopiedId(item.id);
    window.setTimeout(() => setCopiedId((curr) => (curr === item.id ? null : curr)), 1800);
  };

  if (items.length === 0) {
    return (
      <div className="ledger-card flex flex-col items-center justify-center px-6 py-12 text-center">
        <ShieldAlert className="h-6 w-6 text-ink-muted" />
        <p className="type-h3 mt-3 text-ink-primary">No battlecard blocks match your filters</p>
        <p className="type-body mt-1 max-w-sm text-ink-secondary">
          Clear the search query or switch the materiality filter back to All to view every claim.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {SECTION_META.map((section) => {
        const sectionItems = items.filter((item) => item.section === section.key);
        if (sectionItems.length === 0) return null;

        return (
          <section key={section.key} aria-labelledby={`section-${section.key}`}>
            <div className="mb-3 flex items-baseline justify-between gap-4 border-b border-border pb-2">
              <div>
                <h2 id={`section-${section.key}`} className="type-h2 text-ink-primary">
                  {section.title}
                </h2>
                <p className="type-caption mt-0.5 text-ink-muted">{section.subtitle}</p>
              </div>
              <span className="font-mono-num text-[11px] font-medium text-ink-muted">
                {sectionItems.length} {sectionItems.length === 1 ? 'card' : 'cards'}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {sectionItems.map((item) => {
                const hasDiff = Boolean(item.diff);
                const diffExpanded = expandedDiffs[item.id] ?? true;
                const isQuarantined = item.status === 'needs_review';
                const isEditing = editingId === item.id;

                const accentClass = hasDiff
                  ? 'border-l-[3px] border-l-signal-material'
                  : isQuarantined
                    ? 'border-l-[3px] border-l-signal-quarantine'
                    : '';

                return (
                  <article
                    key={item.id}
                    className={`ledger-card group relative p-5 ${accentClass}`}
                  >
                    {/* Header Row */}
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <StatusBadge status={item.status} />
                          <MaterialityPill score={item.materialityScore} />
                          <span className="font-mono-num text-[11px] text-ink-muted">
                            Updated {item.updatedAt}
                          </span>
                        </div>
                        {!isEditing ? (
                          <h3 className="type-h3 mt-2.5 text-[15px] text-ink-primary">
                            {item.title}
                          </h3>
                        ) : null}
                      </div>

                      {/* Primary Action Bar */}
                      {!isEditing ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleCopy(item)}
                            className="inline-flex h-8 items-center gap-1.5 rounded-control border border-border bg-surface px-2.5 text-[12px] font-medium text-ink-primary transition hover:border-brand hover:bg-brand-tint hover:text-brand"
                          >
                            {copiedId === item.id ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-signal-verified" />
                                <span className="text-signal-verified">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                <span>Copy Talk Track</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => startEditing(item)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-control border border-transparent text-ink-muted transition hover:border-border hover:bg-subtle hover:text-ink-primary"
                            title="Edit block inline"
                            aria-label="Edit block inline"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>

                          {item.status !== 'verified' && role === 'pmm' ? (
                            <button
                              type="button"
                              onClick={() => onUpdateStatus(item.id, 'verified', true)}
                              className="inline-flex h-8 items-center gap-1 rounded-control bg-brand px-2.5 text-[12px] font-medium text-white transition hover:bg-[#0055AA]"
                            >
                              <Check className="h-3.5 w-3.5" />
                              Approve
                            </button>
                          ) : item.status === 'verified' ? (
                            <button
                              type="button"
                              onClick={() => onUpdateStatus(item.id, 'needs_review')}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-control border border-transparent text-ink-muted transition hover:border-[#FECACA] hover:bg-[rgba(185,28,28,0.06)] hover:text-signal-quarantine"
                              title="Flag for PMM Review"
                              aria-label="Flag for PMM Review"
                            >
                              <Flag className="h-3.5 w-3.5" />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onUpdateStatus(item.id, 'verified', true)}
                              className="inline-flex h-8 items-center gap-1 rounded-control border border-[#BBF7D0] bg-[rgba(21,128,61,0.06)] px-2.5 text-[12px] font-medium text-signal-verified transition hover:bg-[rgba(21,128,61,0.12)]"
                              title="Verify and promote to Sales-Ready"
                            >
                              <Check className="h-3.5 w-3.5" />
                              Verify
                            </button>
                          )}
                        </div>
                      ) : null}
                    </div>

                    {/* Inline Edit Mode */}
                    {isEditing ? (
                      <div className="mt-3 space-y-3 rounded-control border border-border bg-canvas p-3.5">
                        <div>
                          <label className="type-caption mb-1 block text-ink-muted">
                            Headline
                          </label>
                          <input
                            type="text"
                            value={draftTitle}
                            onChange={(e) => setDraftTitle(e.target.value)}
                            className="w-full rounded-control border border-border bg-surface px-3 py-1.5 text-[13px] font-medium text-ink-primary focus:border-brand focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="type-caption mb-1 block text-ink-muted">
                            Context Summary
                          </label>
                          <textarea
                            rows={2}
                            value={draftBody}
                            onChange={(e) => setDraftBody(e.target.value)}
                            className="w-full rounded-control border border-border bg-surface px-3 py-1.5 text-[13px] text-ink-primary focus:border-brand focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="type-caption mb-1 block text-ink-muted">
                            Live-Call Talk Track
                          </label>
                          <textarea
                            rows={3}
                            value={draftTalkTrack}
                            onChange={(e) => setDraftTalkTrack(e.target.value)}
                            className="w-full rounded-control border border-border bg-surface px-3 py-1.5 text-[13px] text-ink-primary focus:border-brand focus:outline-none"
                          />
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-1">
                          <span className="type-caption text-ink-muted">
                            {role === 'pmm'
                              ? 'Saving as PMM preserves verification status.'
                              : 'Saving as Rep tags block as Needs PMM Review.'}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={cancelEditing}
                              className="inline-flex h-8 items-center gap-1 rounded-control border border-border bg-surface px-2.5 text-[12px] font-medium text-ink-secondary hover:bg-subtle"
                            >
                              <X className="h-3.5 w-3.5" />
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={() => saveEditing(item.id)}
                              className="inline-flex h-8 items-center gap-1 rounded-control bg-brand px-3 text-[12px] font-medium text-white hover:bg-[#0055AA]"
                            >
                              Save Changes
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <>
                        {/* Summary Context */}
                        <p className="type-body mt-1.5 text-ink-secondary">{item.body}</p>

                        {/* Talk Track Callout */}
                        <div
                          className={`mt-3 rounded-control border p-3.5 ${
                            isQuarantined
                              ? 'border-[#FECACA] bg-[#FEF2F2]/60'
                              : 'border-border bg-canvas'
                          }`}
                        >
                          <p className="type-caption mb-1 uppercase tracking-[0.06em] text-ink-muted">
                            Say Next (Live Call)
                          </p>
                          <p className="text-[14px] leading-[1.55] text-ink-primary">
                            {item.talkTrack}
                          </p>
                          {item.buyerImpact ? (
                            <p className="mt-2 border-t border-border/70 pt-2 text-[12px] text-ink-secondary">
                              <span className="font-medium text-ink-primary">Buyer impact: </span>
                              {item.buyerImpact}
                            </p>
                          ) : null}
                        </div>

                        {/* Collapsible Inline Semantic Diff */}
                        {hasDiff && item.diff ? (
                          <div className="mt-3 overflow-hidden rounded-control border border-[#FDE68A] bg-[#FFFBEB]/60">
                            <div className="flex items-center justify-between gap-2 px-3 py-2">
                              <button
                                type="button"
                                onClick={() => toggleDiff(item.id)}
                                className="flex min-w-0 flex-1 items-center gap-2 text-left text-[12px] font-medium text-signal-material"
                              >
                                {diffExpanded ? (
                                  <ChevronUp className="h-3.5 w-3.5 shrink-0" />
                                ) : (
                                  <ChevronDown className="h-3.5 w-3.5 shrink-0" />
                                )}
                                <span className="truncate">
                                  Semantic Diff · {item.diff.reason}
                                </span>
                              </button>
                              <div className="flex items-center gap-2">
                                <span className="font-mono-num hidden text-[11px] text-signal-material/80 sm:inline">
                                  {item.diff.detectedAt}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onDismissDiff(item.id)}
                                  className="rounded-pill px-1.5 py-0.5 text-[11px] font-medium text-ink-secondary hover:bg-surface hover:text-ink-primary"
                                >
                                  Dismiss
                                </button>
                              </div>
                            </div>

                            {diffExpanded ? (
                              <div className="grid grid-cols-1 gap-2 border-t border-[#FDE68A] bg-surface p-3 md:grid-cols-2">
                                <div className="rounded-control border border-[#FECACA] bg-[#FEF2F2]/70 p-2.5">
                                  <p className="font-mono-num text-[10px] font-semibold uppercase tracking-wide text-signal-quarantine">
                                    − Previous Talk Track
                                  </p>
                                  <p className="mt-1 text-[12px] leading-[1.5] text-ink-secondary line-through">
                                    {item.diff.previousText}
                                  </p>
                                </div>
                                <div className="rounded-control border border-[#BBF7D0] bg-[#F0FDF4]/80 p-2.5">
                                  <p className="font-mono-num text-[10px] font-semibold uppercase tracking-wide text-signal-verified">
                                    + Updated (Citation-Locked)
                                  </p>
                                  <p className="mt-1 text-[12px] leading-[1.5] text-ink-primary">
                                    {item.diff.nextText}
                                  </p>
                                </div>
                              </div>
                            ) : null}
                          </div>
                        ) : null}

                        {/* Citation Chips Row */}
                        <div className="mt-3.5 flex flex-wrap items-center gap-2">
                          <span className="type-caption text-ink-muted">Sources:</span>
                          {item.sourceIds.map((sourceId) => {
                            const source = competitor.evidence.find((e) => e.id === sourceId);
                            const label = source?.chipLabel ?? sourceId;
                            return (
                              <button
                                key={sourceId}
                                type="button"
                                onClick={() => onOpenEvidence(sourceId)}
                                className="citation-chip"
                              >
                                {label}
                              </button>
                            );
                          })}
                          {isQuarantined ? (
                            <span className="ml-auto text-[11px] font-medium text-signal-quarantine">
                              Excluded from Call Brief export until verified
                            </span>
                          ) : null}
                        </div>
                      </>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

