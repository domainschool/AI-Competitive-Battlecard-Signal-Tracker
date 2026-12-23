export interface GlossaryTerm {
  term: string;
  category: 'GTM Strategy' | 'CI Framework' | 'AI Architecture' | 'Economics';
  definition: string;
  example: string;
}

export interface StakeholderPersona {
  role: string;
  badge: string;
  primaryGoal: string;
  painPoint: string;
  howTheyUseApp: string;
  keyMetric: string;
}

export interface PromptItem {
  id: string;
  tier: string;
  title: string;
  summary: string;
  prompt: string;
}

export interface ValuationTier {
  id: 'tier1' | 'tier2' | 'tier3';
  label: string;
  timeline: string;
  totalRange: string;
  summary: string;
  lineItems: Array<{
    phase: string;
    roles: string;
    weeks: string;
    cost: string;
  }>;
}

export interface EnhancementItem {
  horizon: 'Tier 2 · Near-Term' | 'Tier 3 · Enterprise' | 'Future · Autonomous GTM';
  title: string;
  description: string;
  impact: string;
}

export const DOMAIN_GLOSSARY: GlossaryTerm[] = [
  {
    term: 'Battlecard Taxonomy',
    category: 'CI Framework',
    definition:
      'A standardized sales format designed to be scanned in under 10 seconds during a live call, replacing multi-page slide decks with actionable talk tracks.',
    example:
      'Quick Dismiss · Landmine Questions · Why We Win · Pricing & Packaging Deltas · Trap-Setting Objections.',
  },
  {
    term: 'Landmine Question',
    category: 'GTM Strategy',
    definition:
      'A polite, high-IQ discovery question an Account Executive asks a prospect that organically exposes a competitor’s hidden architectural flaw or billing trap.',
    example:
      '“Did they confirm whether free SOC 2 reporting includes continuous auditor evidence sync, or just manual weekly CSV exports?”',
  },
  {
    term: 'Materiality Scoring (1–10)',
    category: 'CI Framework',
    definition:
      'A signal-triage rubric that stops alert fatigue by ranking incoming changes by revenue and deal-cycle impact instead of dumping every minor update into Slack.',
    example:
      '1–3 Noise (icon tweak) · 4–6 Tactical Shift (new integration) · 7–10 Material Market Shift (20% price cut, SOC 2 claim).',
  },
  {
    term: 'Total Cost of Ownership (TCO)',
    category: 'Economics',
    definition:
      'The true 12-to-36-month cost of a software contract beyond sticker seat price—accounting for mandatory onboarding fees, platform charges, SSO paywalls, and API overages.',
    example:
      'A $99/seat plan with an $18K platform fee + $12K Compliance Pack costs far more than a flat $89/seat plan.',
  },
  {
    term: 'Semantic Diffing',
    category: 'AI Architecture',
    definition:
      'Comparing a newly ingested snapshot (pricing page, filing, or release note) against the stored baseline to isolate meaningful meaning changes—not just whitespace or CSS edits.',
    example:
      'Detecting that “outbound webhooks” moved out of the Starter tier even if the page headline stayed identical.',
  },
  {
    term: 'Citation-Locked Grounding (RAG)',
    category: 'AI Architecture',
    definition:
      'Constraining an LLM so every generated claim must link directly to an ingested source record ID. Unverified claims are quarantined as “Needs PMM Review.”',
    example:
      'Every battlecard bullet renders an interactive chip like [G2 #418] or [10-K Risk] that opens the verbatim excerpt.',
  },
  {
    term: 'PMM Tax & Alert Fatigue',
    category: 'Economics',
    definition:
      'The 6–10 hours/week Product Marketing Managers spend manually checking competitor sites, coupled with reps ignoring uncurated alert channels (<25% portal adoption).',
    example:
      'Automated ingestion + human-in-the-loop approval flips PMMs from manual data entry to strategic review.',
  },
  {
    term: 'Win/Loss & Review Mining',
    category: 'GTM Strategy',
    definition:
      'Extracting recurring verified customer pain points (“hidden fees,” “slow support,” “API throttling”) from G2, Capterra, and closed-lost notes to create credible social proof.',
    example:
      'Clustering 28 verified reviews complaining about surprise onboarding fees into one CFO-ready objection script.',
  },
];

export const DATA_FLOW_STEPS = [
  {
    step: '01',
    title: 'Ingest Signals',
    subtitle: 'Public & Synthetic Feeds',
    detail: 'Reads competitor changelogs, pricing snapshots, SEC EDGAR 10-K/10-Q filings, and G2/Capterra reviews (CSV/JSON or API).',
    color: 'info' as const,
  },
  {
    step: '02',
    title: 'Semantic Diff',
    subtitle: 'Isolate Real Changes',
    detail: 'Compares incoming records against the prior baseline snapshot to detect packaging, pricing, security, or sentiment shifts.',
    color: 'info' as const,
  },
  {
    step: '03',
    title: 'Score Materiality',
    subtitle: '1–10 Impact Filter',
    detail: 'Classifies changes into Noise (1–3), Tactical Shift (4–6), or Material Market Shift (7–10) to prevent rep alert fatigue.',
    color: 'material' as const,
  },
  {
    step: '04',
    title: 'Citation-Lock (RAG)',
    subtitle: 'Zero Hallucination Gate',
    detail: 'Updates only affected battlecard blocks while requiring a verifiable sourceId chip on every claim; flags gaps automatically.',
    color: 'quarantine' as const,
  },
  {
    step: '05',
    title: 'PMM Review & Approve',
    subtitle: 'Human-in-the-Loop',
    detail: 'Product Marketing inspects the inline before/after diff, opens the evidence drawer, edits if needed, and promotes to Sales-Ready.',
    color: 'verified' as const,
  },
  {
    step: '06',
    title: 'Live-Call Action',
    subtitle: '<5 Second Scan',
    detail: 'AEs copy verified talk tracks or export a quarantined-safe Call Brief right before discovery or procurement negotiations.',
    color: 'brand' as const,
  },
];

export const DATA_SOURCE_MAPPING = [
  {
    signalType: 'Customer Reviews',
    prototype: 'Kaggle G2 / Capterra CSV & JSON snapshots (free)',
    enterprise: 'G2 Buyer Intent API, TrustRadius API, internal Zendesk tags',
  },
  {
    signalType: 'Executive Strategy & Risk',
    prototype: 'SEC EDGAR REST API (data.sec.gov/submissions/, free w/ User-Agent)',
    enterprise: 'Automated 10-K/10-Q/8-K parsers, earnings call transcripts',
  },
  {
    signalType: 'Pricing & Changelogs',
    prototype: 'Synthetic 90-day timeline + scripted “Simulate Shift” triggers',
    enterprise: 'Klue, Crayon, Visualping, or Firecrawl headless page monitors',
  },
  {
    signalType: 'Deal & Call Context',
    prototype: 'Local mock battlecard state + win-rate metadata',
    enterprise: 'Salesforce / HubSpot Closed-Lost reasons, Gong / Chorus call transcripts',
  },
];

export const STAKEHOLDERS: StakeholderPersona[] = [
  {
    role: 'Account Executive (AE)',
    badge: 'Primary User',
    primaryGoal: 'Defend deal margin and handle last-minute competitive objections live on calls.',
    painPoint: 'Finds out 2 minutes before an executive demo that a rival cut entry pricing by 20%.',
    howTheyUseApp: 'Scans the Battlecard tab in <10 seconds, clicks Copy Talk Track, and verifies claims via the Evidence Drawer.',
    keyMetric: 'Reduced unnecessary discounting & higher competitive win rate.',
  },
  {
    role: 'Product Marketing Manager (PMM)',
    badge: 'Governance Owner',
    primaryGoal: 'Keep competitive assets accurate without spending 8+ hours/week manually checking websites.',
    painPoint: 'Static Google Slides rot in 30–45 days and <25% of reps check the enablement portal.',
    howTheyUseApp: 'Reviews Material Market Shift alerts, inspects inline diffs in PMM mode, edits copy, and approves claims to Sales-Ready.',
    keyMetric: 'Time-to-update battlecards & rep adoption rate.',
  },
  {
    role: 'VP of Sales / Revenue Leader',
    badge: 'Executive Sponsor',
    primaryGoal: 'Forecast win rates accurately and stop preventable ARR loss to competitor pricing plays.',
    painPoint: 'No visibility into which competitor claims are actually costing deals this quarter.',
    howTheyUseApp: 'Monitors high-materiality shifts, win-rate KPIs, and Comparison Matrix TCO gaps during pipeline reviews.',
    keyMetric: 'Net retention, competitive win rate, and deal-cycle velocity.',
  },
  {
    role: 'Legal / InfoSec / Procurement',
    badge: 'Risk Stakeholder',
    primaryGoal: 'Ensure reps never quote fabricated competitor prices or unverified security claims.',
    painPoint: 'AI hallucinations create reputational, compliance, and contract liability.',
    howTheyUseApp: 'Audits provenance chips (SEC filings, dated pricing snapshots) and enforces Needs PMM Review quarantine gates.',
    keyMetric: 'Zero uncited or non-compliant competitive claims in customer emails.',
  },
  {
    role: 'Sales Enablement Manager',
    badge: 'Rollout Partner',
    primaryGoal: 'Train new hires quickly on competitor positioning and objection handling.',
    painPoint: 'Onboarding decks contain outdated product comparisons and generic feature matrices.',
    howTheyUseApp: 'Uses Comparison Matrix + Landmine Questions for live mock-call roleplays and Call Brief exports.',
    keyMetric: 'AE ramp time & objection-handling certification pass rate.',
  },
];

export const VALUATION_TIERS: ValuationTier[] = [
  {
    id: 'tier1',
    label: 'Tier 1 · Interactive Prototype',
    timeline: '2–3 weeks',
    totalRange: '$18,000 – $32,000',
    summary: 'Zero-backend local prototype with custom design system, simulated market shifts, diffs, and citation drawers.',
    lineItems: [
      { phase: 'Domain Discovery & UX Spec', roles: 'PM + Lead Designer', weeks: '1 wk', cost: '$6K – $10K' },
      { phase: 'Design System & Core UI Shell', roles: 'Frontend Engineer', weeks: '1 wk', cost: '$7K – $12K' },
      { phase: 'State Engine, Mock Shifts & QA', roles: 'Frontend Engineer + QA', weeks: '1 wk', cost: '$5K – $10K' },
    ],
  },
  {
    id: 'tier2',
    label: 'Tier 2 · Live AI & Ingestion MVP',
    timeline: '6–8 weeks',
    totalRange: '$55,000 – $95,000',
    summary: 'Adds server-side ingestion (SEC EDGAR, G2 CSV/JSON, changelog polling), semantic diff engine, and citation-locked LLM synthesis.',
    lineItems: [
      { phase: 'Backend Ingestion Adapters', roles: 'Backend Engineer', weeks: '2–3 wks', cost: '$18K – $30K' },
      { phase: 'Two-Stage LLM Pipeline & Grounding', roles: 'AI / ML Engineer', weeks: '2 wks', cost: '$20K – $35K' },
      { phase: 'Streaming UI, Skeletons & Error Handling', roles: 'Full-Stack Engineer', weeks: '2 wks', cost: '$12K – $20K' },
      { phase: 'Security Review & Eval Testing', roles: 'Security / QA', weeks: '1 wk', cost: '$5K – $10K' },
    ],
  },
  {
    id: 'tier3',
    label: 'Tier 3 · Enterprise Production',
    timeline: '12–16 weeks',
    totalRange: '$130,000 – $220,000',
    summary: 'Full multi-tenant SaaS with Supabase/Postgres + RLS, RBAC, immutable audit logs, Recharts analytics, Slack alerts, and CRM sync.',
    lineItems: [
      { phase: 'Database Schema, Auth & RLS', roles: 'Backend + DevOps', weeks: '3–4 wks', cost: '$35K – $55K' },
      { phase: 'Audit Logs, Versioning & Rollbacks', roles: 'Full-Stack Engineer', weeks: '3 wks', cost: '$28K – $45K' },
      { phase: 'Analytics, Exports & Slack Webhooks', roles: 'Frontend + Backend', weeks: '3 wks', cost: '$25K – $45K' },
      { phase: 'Enterprise QA, SSO, SOC 2 Readiness', roles: 'Security + QA Lead', weeks: '3–4 wks', cost: '$30K – $50K' },
      { phase: 'Rollout, Training & Runbooks', roles: 'PM + Enablement', weeks: '2 wks', cost: '$12K – $25K' },
    ],
  },
];

export const RESUME_BULLETS = [
  'Architected an AI Competitive Battlecard & Signal Tracker using React, TypeScript (strict mode), and Tailwind CSS to eliminate stale sales decks and reduce objection-response lookup time to under 5 seconds.',
  'Designed a 1–10 materiality scoring framework and inline semantic diff workflow that isolates pricing, compliance, and G2 review shifts while quarantining unverified claims pending PMM review.',
  'Implemented citation-locked provenance drawers linking every battlecard talk track directly to dated SEC EDGAR 10-K excerpts, pricing snapshots, and verified customer review quotes.',
  'Built a zero-dependency local state simulation engine supporting role-based workflows (AE vs. PMM), inline editing, keyboard-first search (⌘K), and Markdown Call Brief export.',
];

export const INTERVIEW_TALK_POINTS = [
  {
    title: 'Lead with the business problem, not the framework',
    detail:
      'Open with the “2:58 PM Panic” story: losing 2 deals a quarter across a 50-person team due to outdated PDFs costs hundreds of thousands in preventable discounting.',
  },
  {
    title: 'Highlight domain judgment over generic AI wrappers',
    detail:
      'Explain why you did NOT build a chatbot or raw RSS ticker—you designed a structured sales taxonomy (Landmine Questions, TCO deltas) plus a materiality filter to stop alert fatigue.',
  },
  {
    title: 'Demonstrate trust & hallucination defense',
    detail:
      'Show how every claim locks to a verifiable source chip and unverified drafts are quarantined from Call Brief exports—a real enterprise requirement.',
  },
  {
    title: 'Run the 60-second live demo',
    detail:
      'Click Simulate Shift → show the 9/10 banner → expand the before/after semantic diff → click a citation chip → copy the Call Brief. Memorable, concrete, and business-literate.',
  },
];

export const ENHANCEMENTS: EnhancementItem[] = [
  {
    horizon: 'Tier 2 · Near-Term',
    title: 'Live SEC EDGAR & G2/Capterra Ingestion',
    description:
      'Server-side adapters fetching public 10-K/10-Q Risk Factors from data.sec.gov/submissions/ plus drag-and-drop CSV/JSON review uploaders with offline fallback.',
    impact: 'Replaces synthetic datasets with live market disclosures.',
  },
  {
    horizon: 'Tier 2 · Near-Term',
    title: 'Two-Stage LLM Materiality & Synthesis Pipeline',
    description:
      'Gemini / OpenAI server route that first classifies strict JSON materiality scores, then rewrites only affected battlecard blocks with required sourceId grounding.',
    impact: 'Automates 80% of manual PMM drafting while preserving auditability.',
  },
  {
    horizon: 'Tier 3 · Enterprise',
    title: 'Supabase / Postgres, Auth, RLS & Immutable Revisions',
    description:
      'Multi-tenant persistence with RBAC guards (rep / pmm / admin), version diffs, one-click rollback, and complete audit_logs tracking actor and timestamp.',
    impact: 'Enterprise-grade governance ready for legal and InfoSec sign-off.',
  },
  {
    horizon: 'Tier 3 · Enterprise',
    title: 'Recharts Executive CI Overview & Dark Mode',
    description:
      'Signal Velocity stacked charts, Pain-Point sentiment comparisons, Review Queue SLA aging, CSV/Slack payload previews, and system-synced dark mode.',
    impact: 'Turns raw signals into board-ready competitive trend reporting.',
  },
  {
    horizon: 'Future · Autonomous GTM',
    title: 'CRM Closed-Lost & Call Transcript Loop',
    description:
      'Sync Salesforce/HubSpot opportunity losses and Gong/Chorus call snippets to automatically surface rising competitor objections directly from your own pipeline.',
    impact: 'Closes the loop between market rumors and actual revenue impact.',
  },
  {
    horizon: 'Future · Autonomous GTM',
    title: 'Slack & Pre-Call Calendar Briefings',
    description:
      'Auto-deliver a concise 3-bullet verified Call Brief via Slack 15 minutes before any prospect meeting where a competitor is tagged on the opportunity.',
    impact: 'Pushes rep adoption past 80% by meeting reps where they already work.',
  },
];

export const VIBE_CODING_PROMPTS: PromptItem[] = [
  {
    id: '1.1',
    tier: 'Tier 1 · MVP',
    title: 'Prompt 1.1: App Shell, Data Schema & Mock Battlecard State',
    summary: 'Zero-config local prototype with 3 competitors, structured battlecard taxonomy, materiality filters, and citation drawers.',
    prompt: `Build a single-page B2B SaaS web app called "AI Competitive Battlecard & Signal Tracker" using Vite, React, TypeScript, and Tailwind CSS with zero external API calls.

Create a strongly typed local mock dataset in \`src/data/mockBattlecards.ts\` representing 3 B2B competitors (e.g., RivalFlow, CloudPulse, MetricForge), each with:
- A 90-day timeline of synthetic changelog entries, pricing tier tables, and sample G2/Capterra review snippets (including review ID, rating, pros, cons, and date).
- Pre-populated battlecards structured into: Quick Dismiss, Landmine Questions, Why We Win, Pricing & Packaging Deltas, Trap-Setting Objections, and Source Citations.
- A \`materialityScore\` (1–10) and \`signalCategory\` ("Noise" | "Tactical Shift" | "Material Market Shift").

Layout:
- Left sidebar: Competitor switcher, materiality filter pills (All, 7+ Material Only), and search.
- Main workspace: Header with competitor name, "Last Updated" badge, "Simulate Market Shift" button, and tab switcher (Battlecard, Signal Feed, Pricing & Review Evidence).
- Ensure every battlecard claim renders an inline citation chip that opens a slide-over evidence drawer showing the raw review quote, filing/changelog date, and source label.`,
  },
  {
    id: '1.2',
    tier: 'Tier 1 · MVP',
    title: 'Prompt 1.2: Immediate State Mutations & "Simulate Market Shift" Workflow',
    summary: 'Adds optimistic state engine, scripted market shift triggers with semantic diffs, inline editing, approval toggles, and comparison matrix.',
    prompt: `Enhance the local state engine in \`src/App.tsx\` (or a dedicated reducer/context) so all interactions mutate UI state immediately with optimistic visual feedback:
- Clicking "Simulate Market Shift" cycles through 3 realistic scripted events (e.g., 20% entry-tier price cut, new SOC 2 Type II claim, or spike in 1-star onboarding reviews), appends a new signal to the Signal Feed, computes a semantic diff highlight on the affected battlecard section, and auto-updates the corresponding objection script and Landmine Question.
- Add inline editing and "Approve / Flag for PMM Review" toggles on every battlecard block, plus a "Copy Talk Track for Call" button with toast confirmation.
- Add a side-by-side Competitor Comparison view showing pricing tiers and top recurring customer complaints extracted from the mock review array.`,
  },
  {
    id: '2.1',
    tier: 'Tier 2 · Live APIs',
    title: 'Prompt 2.1: Server-Side Ingestion & Secure Environment Variables',
    summary: 'Upgrades to a server/API layer with SEC EDGAR and G2/Capterra CSV/JSON ingestion adapters plus graceful offline fallbacks.',
    prompt: `Upgrade the prototype from local-only mock data to a full-stack structure with a server/API layer (Node/Express, Next.js Route Handlers, or Vite/serverless edge functions) using environment variables (never hardcode keys in client code; document required keys in \`.env.example\` and support \`.env\` / \`.env.local\`—note: verify your runtime loader rather than relying on non-standard \`.v\` files).

Implement two asynchronous ingestion adapters with fallback to the Tier 1 mock dataset if offline or rate-limited:
1. SEC EDGAR adapter: Fetch public company submission metadata/recent filings from \`data.sec.gov/submissions/\` with a compliant \`User-Agent\` header and extract risk/competition excerpts.
2. Public Review & Changelog loader: Parse uploaded CSV/JSON files (matching Kaggle G2/Capterra review columns) and poll configurable changelog/RSS endpoints asynchronously.

Add React loading skeletons, error boundaries, retry controls, and per-source ingestion status badges (Timestamp, Record Count, Status).`,
  },
  {
    id: '2.2',
    tier: 'Tier 2 · Live APIs',
    title: 'Prompt 2.2: LLM Materiality Scoring & Citation-Locked Battlecard Synthesis',
    summary: 'Integrates Gemini or OpenAI via two-stage strict JSON materiality classification and sourceId-locked battlecard updates.',
    prompt: `Integrate a server-side LLM synthesis service supporting Gemini or OpenAI via environment variables (\`GEMINI_API_KEY\` or \`OPENAI_API_KEY\`, selected via a server config flag).

When new changelog diffs, SEC filing excerpts, or review batches arrive:
- Run a two-stage pipeline:
  1. Materiality Classifier: Return strict JSON (\`score\` 1–10, \`tier\`, \`rationale\`, \`affectedSections[]\`).
  2. Citation-Locked Battlecard Updater: Rewrite only the affected battlecard sections (Quick Dismiss, Landmine Questions, Objections, Pricing Deltas), requiring every claim to reference a \`sourceId\` from the ingested payload.
- If the model cannot verify a claim against an ingested source, automatically tag the card \`Unverified / Needs PMM Review\` and block auto-promotion to "Sales-Ready."
- Stream progress states to the UI (Ingesting -> Diffing -> Scoring Materiality -> Grounding Citations -> Ready).`,
  },
  {
    id: '3.1',
    tier: 'Tier 3 · Enterprise',
    title: 'Prompt 3.1: Persistent Database Layer (Supabase / Postgres) & Route Guards',
    summary: 'Migrates to Supabase/Postgres with RLS, RBAC middleware, immutable battlecard revisions, and audit logs.',
    prompt: `Migrate persistence and access control to Supabase (Postgres + Auth + Row-Level Security) with server-side middleware route guards:
- Create SQL migrations/schema for \`organizations\`, \`competitors\`, \`signals\`, \`evidence_items\`, \`battlecards\`, \`battlecard_revisions\`, and \`audit_logs\` (tracking who approved, edited, or simulated a shift and when).
- Implement middleware/route guards protecting \`/api/*\` ingestion and synthesis endpoints as well as workspace routes, enforcing role-based permissions (\`rep\` = read/copy/flag, \`pmm\` = edit/approve/publish, \`admin\` = manage sources & org settings).
- Add immutable revision history on battlecards so PMMs can inspect diffs between versions and roll back unverified updates.`,
  },
  {
    id: '3.2',
    tier: 'Tier 3 · Enterprise',
    title: 'Prompt 3.2: Recharts Analytics, Signal Triage & Unified Dark Mode',
    summary: 'Adds executive CI Recharts dashboards, CSV/Markdown exports, Slack payload previews, and accessible dark mode.',
    prompt: `Add enterprise analytics and UX polish:
- Integrate Recharts visualizations in an Executive CI Overview panel:
  - Materiality Signal Velocity (stacked bar/area chart of Noise vs. Tactical vs. Material alerts over time).
  - Review Sentiment & Pain-Point Breakdown (horizontal bar/composed chart comparing recurring G2/Capterra complaint themes across competitors).
  - Battlecard Freshness & Review Queue SLA (aging distribution of unreviewed AI-drafted updates).
- Implement a unified Dark Mode toggle persisted in user preferences and synced with \`prefers-color-scheme\`, ensuring accessible contrast across battlecard diff highlights, citation drawers, tables, and Recharts tooltips/axes.
- Add CSV/Markdown export for battlecards and webhook/Slack-formatted payload previews for high-materiality (score 8+) alerts.`,
  },
];

