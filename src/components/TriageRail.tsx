import { X } from 'lucide-react';
import type { CompetitorProfile, MaterialityFilter } from '../types/battlecard';

interface TriageRailProps {
  competitors: CompetitorProfile[];
  activeCompetitorId: string;
  materialityFilter: MaterialityFilter;
  mobileOpen: boolean;
  onSelectCompetitor: (id: string) => void;
  onFilterChange: (filter: MaterialityFilter) => void;
  onCloseMobile: () => void;
}

const FILTERS: Array<{ id: MaterialityFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'material_only', label: '7+ Shift' },
  { id: 'needs_review', label: 'Needs Review' },
];

export function TriageRail({
  competitors,
  activeCompetitorId,
  materialityFilter,
  mobileOpen,
  onSelectCompetitor,
  onFilterChange,
  onCloseMobile,
}: TriageRailProps) {
  const content = (
    <div className="flex h-full flex-col bg-subtle">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-4 py-3.5">
        <div>
          <p className="type-caption uppercase tracking-[0.06em] text-ink-muted">
            Materiality Triage
          </p>
          <p className="mt-0.5 text-[12px] text-ink-secondary">
            {competitors.length} tracked competitors
          </p>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          className="rounded-pill p-1 text-ink-muted hover:bg-surface hover:text-ink-primary lg:hidden"
          aria-label="Close rail"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Filter Pills */}
      <div className="border-b border-border px-4 py-3">
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((filter) => {
            const active = materialityFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => onFilterChange(filter.id)}
                className={`rounded-pill border px-2.5 py-1 text-[12px] font-medium transition ${
                  active
                    ? 'border-brand bg-brand-tint text-brand'
                    : 'border-border bg-surface text-ink-secondary hover:border-border-hover hover:text-ink-primary'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Competitor List */}
      <nav className="flex-1 overflow-y-auto py-2" aria-label="Tracked competitors">
        {competitors.map((comp) => {
          const isActive = comp.id === activeCompetitorId;
          const materialCount = comp.signals.filter((s) => s.materialityScore >= 7).length;
          const reviewCount = comp.battlecardItems.filter((b) => b.status !== 'verified').length;

          return (
            <button
              key={comp.id}
              type="button"
              onClick={() => {
                onSelectCompetitor(comp.id);
                onCloseMobile();
              }}
              className={`group relative flex w-full flex-col gap-1.5 border-b border-border/60 px-4 py-3.5 text-left transition ${
                isActive
                  ? 'bg-brand-tint'
                  : 'hover:bg-surface/80'
              }`}
            >
              {isActive ? (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 top-0 w-[3px] bg-brand"
                />
              ) : null}

              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[14px] font-semibold tracking-[-0.01em] ${
                    isActive ? 'text-brand' : 'text-ink-primary'
                  }`}
                >
                  {comp.name}
                </span>
                <span
                  className={`font-mono-num inline-flex items-center rounded-pill px-1.5 py-0.5 text-[11px] font-medium ${
                    comp.threatLevel === 'High'
                      ? 'bg-[rgba(185,28,28,0.09)] text-signal-quarantine'
                      : comp.threatLevel === 'Elevated'
                        ? 'bg-[rgba(180,83,9,0.1)] text-signal-material'
                        : 'bg-[rgba(3,105,161,0.09)] text-signal-info'
                  }`}
                >
                  {comp.winRateAgainst} win
                </span>
              </div>

              <p className="line-clamp-1 text-[12px] text-ink-secondary">{comp.tagline}</p>

              <div className="flex items-center gap-3 pt-0.5">
                <span className="font-mono-num flex items-center gap-1.5 text-[11px] font-medium text-ink-secondary">
                  <span className="h-1.5 w-1.5 rounded-full bg-signal-material" />
                  {materialCount} shift{materialCount === 1 ? '' : 's'}
                </span>
                {reviewCount > 0 ? (
                  <span className="font-mono-num flex items-center gap-1.5 text-[11px] font-medium text-signal-quarantine">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal-quarantine" />
                    {reviewCount} review
                  </span>
                ) : (
                  <span className="font-mono-num flex items-center gap-1.5 text-[11px] font-medium text-signal-verified">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal-verified" />
                    Verified
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </nav>

      {/* Footer note */}
      <div className="border-t border-border px-4 py-3">
        <p className="font-mono-num text-[11px] text-ink-muted">
          TIER 1 · LOCAL MOCK ENGINE
        </p>
        <p className="mt-0.5 text-[11px] text-ink-muted">
          All claims citation-locked. No unverified auto-promotion.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop rail */}
      <aside className="hidden w-[272px] shrink-0 border-r border-border lg:block">
        <div className="sticky top-[56px] h-[calc(100vh-56px)]">{content}</div>
      </aside>

      {/* Mobile slide-over rail */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="animate-fade-in fixed inset-0 bg-[#0F172A]/28"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-[280px] max-w-[85vw] border-r border-border bg-subtle shadow-drawer">
            {content}
          </aside>
        </div>
      ) : null}
    </>
  );
}

