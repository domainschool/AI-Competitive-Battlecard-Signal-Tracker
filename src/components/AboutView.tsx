import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Compass,
  Copy,
  Database,
  DollarSign,
  Sparkles,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import {
  DATA_FLOW_STEPS,
  DATA_SOURCE_MAPPING,
  DOMAIN_GLOSSARY,
  ENHANCEMENTS,
  INTERVIEW_TALK_POINTS,
  RESUME_BULLETS,
  STAKEHOLDERS,
  VALUATION_TIERS,
  VIBE_CODING_PROMPTS,
} from '../data/aboutContent';
import { copyTextToClipboard } from '../services/exportService';

type SectionId =
  | 'problem'
  | 'domain'
  | 'architecture'
  | 'stakeholders'
  | 'valuations'
  | 'resume'
  | 'prompts'
  | 'enhancements';

interface AboutViewProps {
  onBackToApp: () => void;
  onNotify: (title: string, description?: string) => void;
}

const NAV_SECTIONS: Array<{ id: SectionId; number: string; label: string; icon: JSX.Element }> = [
  { id: 'problem', number: '1', label: 'Problem & Core Concept', icon: <Compass className="h-4 w-4 shrink-0" /> },
  { id: 'domain', number: '2', label: 'Required Domain Knowledge', icon: <Award className="h-4 w-4 shrink-0" /> },
  { id: 'architecture', number: '3', label: 'Data Flow & Architecture', icon: <Database className="h-4 w-4 shrink-0" /> },
  { id: 'stakeholders', number: '4', label: 'Stakeholders & Personas', icon: <Users className="h-4 w-4 shrink-0" /> },
  { id: 'valuations', number: '5', label: 'Commercial Valuations', icon: <DollarSign className="h-4 w-4 shrink-0" /> },
  { id: 'resume', number: '6', label: 'College & Resume Strategy', icon: <Briefcase className="h-4 w-4 shrink-0" /> },
  { id: 'prompts', number: '7', label: 'AI Vibe-Coding Prompts', icon: <Code2 className="h-4 w-4 shrink-0" /> },
  { id: 'enhancements', number: '8', label: 'Further Enhancements', icon: <Sparkles className="h-4 w-4 shrink-0" /> },
];

export function AboutView({ onBackToApp, onNotify }: AboutViewProps) {
  const [activeSection, setActiveSection] = useState<SectionId>('problem');
  const [selectedTierId, setSelectedTierId] = useState<'tier1' | 'tier2' | 'tier3'>('tier2');
  const [expandedPrompts, setExpandedPrompts] = useState<Record<string, boolean>>({ '1.1': true });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [glossaryFilter, setGlossaryFilter] = useState<string>('All');

  const selectedTier = VALUATION_TIERS.find((t) => t.id === selectedTierId) ?? VALUATION_TIERS[1];

  const categories = ['All', 'CI Framework', 'GTM Strategy', 'AI Architecture', 'Economics'];
  const filteredGlossary =
    glossaryFilter === 'All'
      ? DOMAIN_GLOSSARY
      : DOMAIN_GLOSSARY.filter((item) => item.category === glossaryFilter);

  const handleCopy = async (id: string, text: string, label: string) => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedId(id);
      onNotify(`${label} copied`, 'Ready to paste into your AI coding tool or resume.');
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    }
  };

  const togglePrompt = (id: string) => {
    setExpandedPrompts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const flowBadgeStyles: Record<(typeof DATA_FLOW_STEPS)[number]['color'], string> = {
    info: 'border-[#BAE6FD] bg-[#F0F9FF] text-signal-info',
    material: 'border-[#FDE68A] bg-[#FFFBEB] text-signal-material',
    quarantine: 'border-[#FECACA] bg-[#FEF2F2] text-signal-quarantine',
    verified: 'border-[#BBF7D0] bg-[#F0FDF4] text-signal-verified',
    brand: 'border-[#BFDBFE] bg-brand-tint text-brand',
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6 lg:px-8">
      {/* Top Educational Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
        <div>
          <button
            type="button"
            onClick={onBackToApp}
            className="mb-2 inline-flex items-center gap-1.5 text-[12px] font-medium text-brand transition hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Live Workspace
          </button>
          <h1 className="type-display text-ink-primary">
            About &amp; Learning Guide
          </h1>
          <p className="type-body mt-1 max-w-2xl text-ink-secondary">
            A self-contained primer covering the business problem, B2B GTM domain knowledge, system architecture, commercial build costs, career positioning, and exact vibe-coding prompts behind the{' '}
            <strong className="font-medium text-ink-primary">
              AI Competitive Battlecard &amp; Signal Tracker
            </strong>.
          </p>
        </div>

        <span className="font-mono-num rounded-pill border border-border bg-surface px-2.5 py-1 text-[11px] font-medium text-ink-muted shadow-card">
          8 MODULES · TIER 1–3 GUIDE
        </span>
      </div>

      {/* Main Split: Left Vertical Section Nav + Right Content Sheet */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[264px_1fr]">
        {/* Left Navigation Pills */}
        <nav
          className="flex flex-row gap-2 overflow-x-auto pb-2 lg:sticky lg:top-[76px] lg:flex-col lg:self-start lg:overflow-visible lg:pb-0"
          aria-label="About page sections"
        >
          {NAV_SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActiveSection(sec.id)}
                className={`flex shrink-0 items-center gap-2.5 rounded-control border px-3.5 py-2.5 text-left text-[13px] font-medium transition ${
                  isActive
                    ? 'border-brand bg-brand text-white shadow-card'
                    : 'border-border bg-surface text-ink-secondary hover:border-border-hover hover:bg-subtle hover:text-ink-primary'
                }`}
              >
                <span className={isActive ? 'text-white' : 'text-ink-muted'}>{sec.icon}</span>
                <span className="whitespace-nowrap lg:whitespace-normal">
                  {sec.number}. {sec.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Right Educational Content Card */}
        <div className="ledger-card min-w-0 p-6 lg:p-8">
          {/* 1. Problem & Core Concept */}
          {activeSection === 'problem' && (
            <div className="space-y-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-control bg-brand-tint text-brand">
                  <Compass className="h-4 w-4" />
                </div>
                <h2 className="type-h1 text-ink-primary">
                  The Business Problem: Why Static Battlecards Fail
                </h2>
              </div>

              <p className="type-body text-ink-secondary">
                In B2B SaaS and enterprise sales, competitive intelligence breaks down at the exact moment of truth: the live discovery or negotiation call. Product Marketing Managers (PMMs) manually maintain static battlecards in Google Slides, Notion, or PDFs. Because competitors ship weekly updates, adjust packaging tiers, and change messaging constantly, static assets go stale within <strong className="font-semibold text-ink-primary">30 to 45 days</strong>.
              </p>

              {/* Problem Flow Diagram matching screenshot inspiration */}
              <div className="rounded-card border border-border bg-canvas p-5">
                <p className="type-caption mb-3 font-semibold uppercase tracking-[0.06em] text-ink-muted">
                  The Problem Flow (The “2:58 PM Panic”)
                </p>
                <div className="flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center">
                  <div className="flex-1 rounded-control border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-center text-[13px] font-semibold text-signal-quarantine">
                    Stale Battlecard Deck
                    <span className="mt-0.5 block text-[11px] font-normal opacity-85">
                      Last updated 6 months ago
                    </span>
                  </div>
                  <ArrowRight className="mx-auto h-4 w-4 shrink-0 rotate-90 text-ink-muted sm:rotate-0" />
                  <div className="flex-1 rounded-control border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3 text-center text-[13px] font-semibold text-signal-material">
                    Blindsided Rep on Call
                    <span className="mt-0.5 block text-[11px] font-normal opacity-85">
                      No cited counter or Landmine Q
                    </span>
                  </div>
                  <ArrowRight className="mx-auto h-4 w-4 shrink-0 rotate-90 text-ink-muted sm:rotate-0" />
                  <div className="flex-1 rounded-control border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-center text-[13px] font-semibold text-signal-quarantine">
                    Discounting &amp; Lost ARR
                    <span className="mt-0.5 block text-[11px] font-normal opacity-85">
                      15% panic discount / lost deal
                    </span>
                  </div>
                </div>
              </div>

              {/* Three Operational Failure Modes */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-control border border-border bg-surface p-4">
                  <p className="font-mono-num text-[20px] font-semibold text-signal-quarantine">
                    6–10 hrs
                  </p>
                  <h3 className="type-h3 mt-1 text-ink-primary">The “PMM Tax”</h3>
                  <p className="mt-1 text-[12.5px] leading-[1.5] text-ink-secondary">
                    Time spent every week manually checking competitor pricing pages, G2 reviews, and changelogs.
                  </p>
                </div>
                <div className="rounded-control border border-border bg-surface p-4">
                  <p className="font-mono-num text-[20px] font-semibold text-signal-material">
                    &lt; 25%
                  </p>
                  <h3 className="type-h3 mt-1 text-ink-primary">Portal Adoption</h3>
                  <p className="mt-1 text-[12.5px] leading-[1.5] text-ink-secondary">
                    Share of sales reps who actually open static enablement folders before a live executive call.
                  </p>
                </div>
                <div className="rounded-control border border-border bg-surface p-4">
                  <p className="font-mono-num text-[20px] font-semibold text-signal-info">
                    &lt; 5 sec
                  </p>
                  <h3 className="type-h3 mt-1 text-ink-primary">Live-Call Window</h3>
                  <p className="mt-1 text-[12.5px] leading-[1.5] text-ink-secondary">
                    Maximum scan time a rep has to verify a claim and answer: <em>What changed? What do I say?</em>
                  </p>
                </div>
              </div>

              <div className="rounded-control border border-[#BFDBFE] bg-brand-tint/60 p-4">
                <p className="text-[13px] font-semibold text-brand">The Solution</p>
                <p className="mt-1 text-[13.5px] leading-[1.55] text-ink-primary">
                  Instead of dumping raw news feeds into Slack, the <strong>AI Competitive Battlecard &amp; Signal Tracker</strong> turns incoming competitor shifts into a scannable, materiality-scored ledger—where every objection script is locked to a verifiable source citation and reviewed by PMM before reaching reps.
                </p>
              </div>
            </div>
          )}

          {/* 2. Required Domain Knowledge */}
          {activeSection === 'domain' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-control bg-brand-tint text-brand">
                    <Award className="h-4 w-4" />
                  </div>
                  <h2 className="type-h1 text-ink-primary">Required Domain Knowledge</h2>
                </div>
              </div>

              <p className="type-body text-ink-secondary">
                Anyone can prompt an AI to generate a generic dashboard table. Understanding the <strong>B2B Go-To-Market (GTM)</strong> and <strong>Enterprise AI Guardrail</strong> concepts below is what transforms this app from a news ticker into a high-trust revenue weapon.
              </p>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setGlossaryFilter(cat)}
                    className={`rounded-pill border px-2.5 py-1 text-[12px] font-medium transition ${
                      glossaryFilter === cat
                        ? 'border-brand bg-brand-tint text-brand'
                        : 'border-border bg-subtle text-ink-secondary hover:border-border-hover hover:text-ink-primary'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                {filteredGlossary.map((item) => (
                  <div key={item.term} className="rounded-control border border-border bg-canvas/60 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="type-h3 text-ink-primary">{item.term}</h3>
                      <span className="shrink-0 rounded-pill border border-border bg-surface px-2 py-0.5 text-[10px] font-medium text-ink-muted">
                        {item.category}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-ink-secondary">
                      {item.definition}
                    </p>
                    <p className="mt-2.5 border-t border-border pt-2 text-[12px] text-ink-primary">
                      <span className="font-semibold text-brand">Example: </span>
                      {item.example}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. Data Flow & Architecture */}
          {activeSection === 'architecture' && (
            <div className="space-y-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-control bg-brand-tint text-brand">
                  <Database className="h-4 w-4" />
                </div>
                <h2 className="type-h1 text-ink-primary">High-Level Data Flow &amp; Architecture</h2>
              </div>

              <p className="type-body text-ink-secondary">
                The app implements the battle-tested enterprise intelligence pattern: <strong>Scheduled Ingestion → Semantic Diff → Materiality Filter → Citation-Locked RAG → Human-in-the-Loop Action</strong>.
              </p>

              {/* 6-Stage Pipeline Grid */}
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
                {DATA_FLOW_STEPS.map((stage) => (
                  <div key={stage.step} className="rounded-control border border-border bg-surface p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-mono-num rounded-pill border px-2 py-0.5 text-[11px] font-semibold ${flowBadgeStyles[stage.color]}`}>
                        STEP {stage.step}
                      </span>
                      <span className="text-[11px] font-medium text-ink-muted">
                        {stage.subtitle}
                      </span>
                    </div>
                    <h3 className="type-h3 mt-2.5 text-ink-primary">{stage.title}</h3>
                    <p className="mt-1 text-[12.5px] leading-[1.5] text-ink-secondary">
                      {stage.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Prototype vs Enterprise Data Source Mapping */}
              <div>
                <h3 className="type-h2 mb-3 text-ink-primary">
                  Prototype Data vs. Enterprise Production Mapping
                </h3>
                <div className="overflow-x-auto rounded-control border border-border">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-border bg-subtle">
                        <th className="type-caption px-4 py-2.5 text-ink-muted">Signal Type</th>
                        <th className="type-caption px-4 py-2.5 text-ink-muted">Prototype (Zero Cost)</th>
                        <th className="type-caption px-4 py-2.5 text-ink-muted">Enterprise Production</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border bg-surface">
                      {DATA_SOURCE_MAPPING.map((row) => (
                        <tr key={row.signalType}>
                          <td className="px-4 py-3 font-medium text-ink-primary">{row.signalType}</td>
                          <td className="px-4 py-3 text-ink-secondary">{row.prototype}</td>
                          <td className="px-4 py-3 text-ink-secondary">{row.enterprise}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Three-Tier Evolution */}
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                <div className="rounded-control border border-brand bg-brand-tint/50 p-4">
                  <p className="font-mono-num text-[11px] font-semibold uppercase text-brand">
                    Tier 1 · Current Build
                  </p>
                  <p className="mt-1 text-[13px] font-semibold text-ink-primary">Local Mock Engine</p>
                  <p className="mt-1 text-[12px] text-ink-secondary">
                    Vite + React + TS strict + reducer state, scripted shifts, semantic diffs, provenance drawer, zero external APIs.
                  </p>
                </div>
                <div className="rounded-control border border-border bg-canvas p-4">
                  <p className="font-mono-num text-[11px] font-semibold uppercase text-ink-muted">
                    Tier 2 · Next Phase
                  </p>
                  <p className="mt-1 text-[13px] font-semibold text-ink-primary">Live APIs &amp; LLM Synthesis</p>
                  <p className="mt-1 text-[12px] text-ink-secondary">
                    Node/edge routes, SEC EDGAR + G2 CSV adapters, Gemini/OpenAI two-stage scoring, streaming progress &amp; retries.
                  </p>
                </div>
                <div className="rounded-control border border-border bg-canvas p-4">
                  <p className="font-mono-num text-[11px] font-semibold uppercase text-ink-muted">
                    Tier 3 · Enterprise
                  </p>
                  <p className="mt-1 text-[13px] font-semibold text-ink-primary">Persistence, RBAC &amp; Analytics</p>
                  <p className="mt-1 text-[12px] text-ink-secondary">
                    Supabase/Postgres + Auth + RLS, immutable revisions, audit_logs, Recharts overview, Slack alerts &amp; dark mode.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 4. Stakeholders & Personas */}
          {activeSection === 'stakeholders' && (
            <div className="space-y-5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-control bg-brand-tint text-brand">
                  <Users className="h-4 w-4" />
                </div>
                <h2 className="type-h1 text-ink-primary">Stakeholders &amp; User Personas</h2>
              </div>

              <p className="type-body text-ink-secondary">
                A real enterprise GTM product serves both the front-line rep under call pressure and the governance leaders protecting brand trust and contract accuracy.
              </p>

              <div className="grid grid-cols-1 gap-4">
                {STAKEHOLDERS.map((person) => (
                  <div key={person.role} className="rounded-control border border-border bg-canvas/50 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="type-h3 text-[15px] text-ink-primary">{person.role}</h3>
                      <span className="rounded-pill border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-brand">
                        {person.badge}
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-1 gap-3 text-[13px] md:grid-cols-3">
                      <div>
                        <p className="type-caption text-ink-muted">Pain Point</p>
                        <p className="mt-0.5 text-ink-secondary">{person.painPoint}</p>
                      </div>
                      <div>
                        <p className="type-caption text-ink-muted">How They Use This App</p>
                        <p className="mt-0.5 text-ink-primary">{person.howTheyUseApp}</p>
                      </div>
                      <div>
                        <p className="type-caption text-ink-muted">Success Metric</p>
                        <p className="mt-0.5 font-medium text-signal-verified">{person.keyMetric}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. Commercial Valuations */}
          {activeSection === 'valuations' && (
            <div className="space-y-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-control bg-brand-tint text-brand">
                  <DollarSign className="h-4 w-4" />
                </div>
                <h2 className="type-h1 text-ink-primary">
                  Commercial Valuation: External Consulting Estimate
                </h2>
              </div>

              <p className="type-body text-ink-secondary">
                What would a mid-market digital product or AI consulting firm charge to design, engineer, test, and deploy this platform? Select a delivery tier below to inspect the breakdown.
              </p>

              {/* Tier Selector */}
              <div className="inline-flex flex-wrap gap-1.5 rounded-control border border-border bg-subtle p-1">
                {VALUATION_TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTierId(tier.id)}
                    className={`rounded-pill px-3 py-1.5 text-[12px] font-medium transition ${
                      selectedTierId === tier.id
                        ? 'bg-surface text-ink-primary shadow-card'
                        : 'text-ink-secondary hover:text-ink-primary'
                    }`}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>

              {/* Selected Tier Highlight Card */}
              <div className="rounded-card border border-border bg-canvas p-5">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
                  <div>
                    <p className="type-caption uppercase tracking-[0.06em] text-ink-muted">
                      Estimated Consulting Budget
                    </p>
                    <p className="font-mono-num mt-1 text-[26px] font-semibold tracking-tight text-ink-primary">
                      {selectedTier.totalRange}
                    </p>
                    <p className="mt-1 text-[13px] text-ink-secondary">{selectedTier.summary}</p>
                  </div>
                  <div className="rounded-control border border-border bg-surface px-3.5 py-2 text-right">
                    <p className="type-caption text-ink-muted">Typical Timeline</p>
                    <p className="font-mono-num text-[15px] font-semibold text-brand">
                      {selectedTier.timeline}
                    </p>
                  </div>
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[520px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="type-caption pb-2 text-ink-muted">Delivery Phase</th>
                        <th className="type-caption pb-2 text-ink-muted">Roles Involved</th>
                        <th className="type-caption pb-2 text-ink-muted">Duration</th>
                        <th className="type-caption pb-2 text-right text-ink-muted">Estimate</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/70">
                      {selectedTier.lineItems.map((line) => (
                        <tr key={line.phase}>
                          <td className="py-2.5 font-medium text-ink-primary">{line.phase}</td>
                          <td className="py-2.5 text-ink-secondary">{line.roles}</td>
                          <td className="font-mono-num py-2.5 text-ink-secondary">{line.weeks}</td>
                          <td className="font-mono-num py-2.5 text-right font-medium text-ink-primary">
                            {line.cost}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-control border border-[#BBF7D0] bg-[#F0FDF4]/70 p-4">
                <p className="text-[13px] font-semibold text-signal-verified">
                  Why the ROI Makes Sense for Buyers
                </p>
                <p className="mt-1 text-[13px] text-ink-secondary">
                  For a 50-rep enterprise sales team, losing just <strong>two $60K deals per quarter</strong> to outdated competitive intel or unnecessary 15% discounting costs <strong>$480K+/year</strong>. Even a full Tier 3 build pays back inside 6 months—plus ongoing maintenance typically runs $1,500–$4,000/mo in cloud/LLM/monitoring costs.
                </p>
              </div>
            </div>
          )}

          {/* 6. College & Resume Strategy */}
          {activeSection === 'resume' && (
            <div className="space-y-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-control bg-brand-tint text-brand">
                  <Briefcase className="h-4 w-4" />
                </div>
                <h2 className="type-h1 text-ink-primary">
                  College Application &amp; Resume Strategy
                </h2>
              </div>

              <p className="type-body text-ink-secondary">
                Most student portfolios show generic to-do lists, movie clones, or thin ChatGPT wrappers. This project signals <strong>rare domain mastery</strong>: you understood an expensive enterprise workflow, engineered guardrails against AI hallucinations, and built a product with real human-in-the-loop governance.
              </p>

              {/* Copyable Resume Bullets */}
              <div>
                <h3 className="type-h2 mb-3 text-ink-primary">Copy-Ready Resume Bullets</h3>
                <div className="space-y-2.5">
                  {RESUME_BULLETS.map((bullet, idx) => {
                    const id = `bullet-${idx}`;
                    return (
                      <div
                        key={id}
                        className="flex items-start justify-between gap-3 rounded-control border border-border bg-canvas p-3.5"
                      >
                        <p className="text-[13px] leading-[1.55] text-ink-primary">• {bullet}</p>
                        <button
                          type="button"
                          onClick={() => handleCopy(id, bullet, 'Resume bullet')}
                          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-control border border-border bg-surface text-ink-muted transition hover:border-brand hover:text-brand"
                          title="Copy resume bullet"
                          aria-label="Copy resume bullet"
                        >
                          {copiedId === id ? (
                            <Check className="h-3.5 w-3.5 text-signal-verified" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Interview & Essay Positioning */}
              <div>
                <h3 className="type-h2 mb-3 text-ink-primary">
                  How to Stand Out in Essays &amp; Interviews
                </h3>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {INTERVIEW_TALK_POINTS.map((point) => (
                    <div key={point.title} className="rounded-control border border-border bg-surface p-4">
                      <h4 className="type-h3 text-ink-primary">{point.title}</h4>
                      <p className="mt-1.5 text-[12.5px] leading-[1.55] text-ink-secondary">
                        {point.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 7. AI Vibe-Coding Prompts */}
          {activeSection === 'prompts' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-control bg-brand-tint text-brand">
                  <Code2 className="h-4 w-4" />
                </div>
                <h2 className="type-h1 text-ink-primary">AI Vibe-Coding Prompt Runway</h2>
              </div>

              <p className="type-body text-ink-secondary">
                Click any prompt block below to inspect or copy the exact incremental prompts from <code className="font-mono-num rounded bg-subtle px-1.5 py-0.5 text-[12px]">instructions/prompts.md</code> used to architect this app from Tier 1 MVP to Tier 3 enterprise scale.
              </p>

              <div className="space-y-2.5">
                {VIBE_CODING_PROMPTS.map((item) => {
                  const isOpen = Boolean(expandedPrompts[item.id]);
                  const isCopied = copiedId === `prompt-${item.id}`;

                  return (
                    <div
                      key={item.id}
                      className="overflow-hidden rounded-control border border-border bg-surface"
                    >
                      <div className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-subtle/60">
                        <button
                          type="button"
                          onClick={() => togglePrompt(item.id)}
                          className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                        >
                          <span className="font-mono-num shrink-0 rounded-pill border border-[#BFDBFE] bg-brand-tint px-2 py-0.5 text-[11px] font-semibold text-brand">
                            {item.id}
                          </span>
                          <span className="truncate text-[13px] font-semibold text-ink-primary">
                            {item.title}
                          </span>
                          <span className="hidden shrink-0 rounded-pill bg-subtle px-2 py-0.5 text-[10px] font-medium text-ink-muted sm:inline">
                            {item.tier}
                          </span>
                        </button>

                        <div className="flex shrink-0 items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(`prompt-${item.id}`, item.prompt, `Prompt ${item.id}`)
                            }
                            className="inline-flex h-7 items-center gap-1 rounded-control border border-border bg-surface px-2 text-[11px] font-medium text-ink-secondary transition hover:border-brand hover:text-brand"
                            title={`Copy Prompt ${item.id}`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="h-3 w-3 text-signal-verified" />
                                <span className="text-signal-verified">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                <span className="hidden sm:inline">Copy</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => togglePrompt(item.id)}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-control text-ink-muted hover:bg-subtle hover:text-ink-primary"
                            aria-label={isOpen ? 'Collapse prompt' : 'Expand prompt'}
                          >
                            {isOpen ? (
                              <ChevronUp className="h-4 w-4" />
                            ) : (
                              <ChevronDown className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      {isOpen ? (
                        <div className="border-t border-border bg-canvas/50 p-4">
                          <p className="mb-2.5 text-[12px] text-ink-secondary">{item.summary}</p>
                          <pre className="overflow-x-auto rounded-control bg-ink-primary p-4 font-mono text-[12px] leading-[1.6] text-[#F1F5F9]">
                            <code>{item.prompt}</code>
                          </pre>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 8. Further Enhancements */}
          {activeSection === 'enhancements' && (
            <div className="space-y-5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-control bg-brand-tint text-brand">
                  <Sparkles className="h-4 w-4" />
                </div>
                <h2 className="type-h1 text-ink-primary">Further Enhancements Roadmap</h2>
              </div>

              <p className="type-body text-ink-secondary">
                Practical extensions to elevate this Tier 1 MVP into a fully autonomous, enterprise-deployed competitive intelligence system.
              </p>

              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                {ENHANCEMENTS.map((item) => {
                  const badgeClass = item.horizon.startsWith('Tier 2')
                    ? 'bg-[rgba(3,105,161,0.09)] text-signal-info'
                    : item.horizon.startsWith('Tier 3')
                      ? 'bg-[rgba(180,83,9,0.1)] text-signal-material'
                      : 'bg-brand-tint text-brand';

                  return (
                    <div key={item.title} className="rounded-control border border-border bg-surface p-4">
                      <span className={`font-mono-num inline-flex rounded-pill px-2 py-0.5 text-[10px] font-semibold uppercase ${badgeClass}`}>
                        {item.horizon}
                      </span>
                      <h3 className="type-h3 mt-2 text-ink-primary">{item.title}</h3>
                      <p className="mt-1 text-[12.5px] leading-[1.55] text-ink-secondary">
                        {item.description}
                      </p>
                      <p className="mt-2.5 border-t border-border pt-2 text-[12px] font-medium text-signal-verified">
                        Impact: {item.impact}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

