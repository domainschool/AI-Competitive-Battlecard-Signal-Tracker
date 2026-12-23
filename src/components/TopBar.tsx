import { BookOpen, Copy, PanelLeft, Radar, Search, Zap } from 'lucide-react';
import type { RefObject } from 'react';
import type { CompetitorProfile, UserRole } from '../types/battlecard';

interface TopBarProps {
  activeCompetitor: CompetitorProfile;
  role: UserRole;
  searchQuery: string;
  searchInputRef: RefObject<HTMLInputElement>;
  showAbout: boolean;
  onSearchChange: (value: string) => void;
  onRoleChange: (role: UserRole) => void;
  onSimulateShift: () => void;
  onCopyBrief: () => void;
  onToggleAbout: () => void;
  onToggleRail: () => void;
  nextShiftLabel: string;
}

export function TopBar({
  activeCompetitor,
  role,
  searchQuery,
  searchInputRef,
  showAbout,
  onSearchChange,
  onRoleChange,
  onSimulateShift,
  onCopyBrief,
  onToggleAbout,
  onToggleRail,
  nextShiftLabel,
}: TopBarProps) {
  return (
    <header className="sticky-utility-bar sticky top-0 z-30 flex h-[56px] w-full items-center justify-between gap-3 px-4 lg:px-6">
      {/* Left: Brand & active competitor */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onToggleRail}
          className="inline-flex h-8 w-8 items-center justify-center rounded-control border border-border bg-surface text-ink-secondary transition hover:border-border-hover hover:text-ink-primary lg:hidden"
          aria-label="Toggle triage rail"
        >
          <PanelLeft className="h-4 w-4" />
        </button>

        <div className="flex min-w-0 items-center gap-2">
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-pill bg-ink-primary text-white">
            <Radar className="h-3.5 w-3.5" />
          </div>
          <span className="hidden truncate text-[13px] font-semibold tracking-[-0.01em] text-ink-primary sm:inline">
            AI Competitive Battlecard &amp; Signal Tracker
          </span>
          <span className="hidden text-ink-muted xl:inline">/</span>
          <span className="hidden truncate text-[13px] font-medium text-ink-secondary xl:inline">
            {activeCompetitor.name}
          </span>
        </div>
      </div>

      {/* Center: Search */}
      <div className="relative hidden max-w-sm flex-1 md:block">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
        <input
          ref={searchInputRef}
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search talk tracks, signals, reviews…"
          className="h-8 w-full rounded-control border border-border bg-subtle/70 pl-8 pr-12 text-[13px] text-ink-primary placeholder:text-ink-muted transition focus:border-brand focus:bg-surface focus:outline-none"
        />
        <kbd className="font-mono-num pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded-pill border border-border bg-surface px-1.5 py-0.5 text-[10px] font-medium text-ink-muted">
          ⌘K
        </kbd>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Role Segmented Switch */}
        <div
          className="hidden items-center rounded-control border border-border bg-subtle p-0.5 sm:flex"
          role="group"
          aria-label="Workspace role mode"
        >
          <button
            type="button"
            onClick={() => onRoleChange('rep')}
            className={`rounded-pill px-2.5 py-1 text-[12px] font-medium transition ${
              role === 'rep'
                ? 'bg-surface text-ink-primary shadow-card'
                : 'text-ink-muted hover:text-ink-primary'
            }`}
          >
            Rep
          </button>
          <button
            type="button"
            onClick={() => onRoleChange('pmm')}
            className={`rounded-pill px-2.5 py-1 text-[12px] font-medium transition ${
              role === 'pmm'
                ? 'bg-surface text-ink-primary shadow-card'
                : 'text-ink-muted hover:text-ink-primary'
            }`}
          >
            PMM
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleAbout}
          className={`inline-flex h-8 items-center gap-1.5 rounded-control border px-2.5 text-[12px] font-medium transition ${
            showAbout
              ? 'border-brand bg-brand-tint text-brand'
              : 'border-border bg-surface text-ink-secondary hover:border-border-hover hover:text-ink-primary'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">About</span>
        </button>

        <button
          type="button"
          onClick={onSimulateShift}
          title={`Trigger scripted event: ${nextShiftLabel}`}
          className="inline-flex h-8 items-center gap-1.5 rounded-control border border-[#FDE68A] bg-[#FFFBEB] px-2.5 text-[12px] font-medium text-signal-material transition hover:border-[#F59E0B] hover:bg-[#FEF3C7]"
        >
          <Zap className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Simulate Shift</span>
        </button>

        <button
          type="button"
          onClick={onCopyBrief}
          className="inline-flex h-8 items-center gap-1.5 rounded-control bg-brand px-3 text-[12px] font-medium text-white transition hover:bg-[#0055AA]"
        >
          <Copy className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Copy Call Brief</span>
        </button>
      </div>
    </header>
  );
}

