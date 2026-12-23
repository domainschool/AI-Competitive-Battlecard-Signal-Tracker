# Three-Tier Vibe Coding Prompts: AI Competitive Battlecard & Signal Tracker

Below is an incremental, copy-pasteable prompt sequence designed for AI-assisted builders (Claude, Lovable, Cursor, Antigravity). Each tier builds directly on the previous one, keeping the battlecard taxonomy, materiality scoring, and source citations intact while maturing the stack from zero-config local state to live LLM enrichment and enterprise persistence.

---

## Tier 1: MVP 1 — Zero-Config Local Prototype (No APIs)

### Prompt 1.1: App Shell, Data Schema & Mock Battlecard State

```text
Build a single-page B2B SaaS web app called "AI Competitive Battlecard & Signal Tracker" using Vite, React, TypeScript, and Tailwind CSS with zero external API calls.

Create a strongly typed local mock dataset in `src/data/mockBattlecards.ts` representing 3 B2B competitors (e.g., RivalFlow, CloudPulse, MetricForge), each with:
- A 90-day timeline of synthetic changelog entries, pricing tier tables, and sample G2/Capterra review snippets (including review ID, rating, pros, cons, and date).
- Pre-populated battlecards structured into: Quick Dismiss, Landmine Questions, Why We Win, Pricing & Packaging Deltas, Trap-Setting Objections, and Source Citations.
- A `materialityScore` (1–10) and `signalCategory` ("Noise" | "Tactical Shift" | "Material Market Shift").

Layout:
- Left sidebar: Competitor switcher, materiality filter pills (All, 7+ Material Only), and search.
- Main workspace: Header with competitor name, "Last Updated" badge, "Simulate Market Shift" button, and tab switcher (Battlecard, Signal Feed, Pricing & Review Evidence).
- Ensure every battlecard claim renders an inline citation chip that opens a slide-over evidence drawer showing the raw review quote, filing/changelog date, and source label.

```

### Prompt 1.2: Immediate State Mutations & "Simulate Market Shift" Workflow

```text
Enhance the local state engine in `src/App.tsx` (or a dedicated reducer/context) so all interactions mutate UI state immediately with optimistic visual feedback:
- Clicking "Simulate Market Shift" cycles through 3 realistic scripted events (e.g., 20% entry-tier price cut, new SOC 2 Type II claim, or spike in 1-star onboarding reviews), appends a new signal to the Signal Feed, computes a semantic diff highlight on the affected battlecard section, and auto-updates the corresponding objection script and Landmine Question.
- Add inline editing and "Approve / Flag for PMM Review" toggles on every battlecard block, plus a "Copy Talk Track for Call" button with toast confirmation.
- Add a side-by-side Competitor Comparison view showing pricing tiers and top recurring customer complaints extracted from the mock review array.

```

---

## Tier 2: MVP 2 — Live Server Streams, SEC/Review Ingestion & LLM Synthesis

### Prompt 2.1: Server-Side Ingestion & Secure Environment Variables

```text
Upgrade the prototype from local-only mock data to a full-stack structure with a server/API layer (Node/Express, Next.js Route Handlers, or Vite/serverless edge functions) using environment variables (never hardcode keys in client code; document required keys in `.env.example` and support `.env` / `.env.local`—note: verify your runtime loader rather than relying on non-standard `.v` files).

Implement two asynchronous ingestion adapters with fallback to the Tier 1 mock dataset if offline or rate-limited:
1. SEC EDGAR adapter: Fetch public company submission metadata/recent filings from `data.sec.gov/submissions/` with a compliant `User-Agent` header and extract risk/competition excerpts.
2. Public Review & Changelog loader: Parse uploaded CSV/JSON files (matching Kaggle G2/Capterra review columns) and poll configurable changelog/RSS endpoints asynchronously.

Add React loading skeletons, error boundaries, retry controls, and per-source ingestion status badges (Timestamp, Record Count, Status).

```

### Prompt 2.2: LLM Materiality Scoring & Citation-Locked Battlecard Synthesis

```text
Integrate a server-side LLM synthesis service supporting Gemini or OpenAI via environment variables (`GEMINI_API_KEY` or `OPENAI_API_KEY`, selected via a server config flag).

When new changelog diffs, SEC filing excerpts, or review batches arrive:
- Run a two-stage pipeline:
  1. Materiality Classifier: Return strict JSON (`score` 1–10, `tier`, `rationale`, `affectedSections[]`).
  2. Citation-Locked Battlecard Updater: Rewrite only the affected battlecard sections (Quick Dismiss, Landmine Questions, Objections, Pricing Deltas), requiring every claim to reference a `sourceId` from the ingested payload.
- If the model cannot verify a claim against an ingested source, automatically tag the card `Unverified / Needs PMM Review` and block auto-promotion to "Sales-Ready."
- Stream progress states to the UI (Ingesting -> Diffing -> Scoring Materiality -> Grounding Citations -> Ready).

```

---

## Tier 3: Scaling for Enterprises — Persistence, Auth Guards, Recharts & Dark Mode

### Prompt 3.1: Persistent Database Layer (Supabase / Postgres) & Route Guards

```text
Migrate persistence and access control to Supabase (Postgres + Auth + Row-Level Security) with server-side middleware route guards:
- Create SQL migrations/schema for `organizations`, `competitors`, `signals`, `evidence_items`, `battlecards`, `battlecard_revisions`, and `audit_logs` (tracking who approved, edited, or simulated a shift and when).
- Implement middleware/route guards protecting `/api/*` ingestion and synthesis endpoints as well as workspace routes, enforcing role-based permissions (`rep` = read/copy/flag, `pmm` = edit/approve/publish, `admin` = manage sources & org settings).
- Add immutable revision history on battlecards so PMMs can inspect diffs between versions and roll back unverified updates.

```

### Prompt 3.2: Recharts Analytics, Signal Triage & Unified Dark Mode

```text
Add enterprise analytics and UX polish:
- Integrate Recharts visualizations in an Executive CI Overview panel:
  - Materiality Signal Velocity (stacked bar/area chart of Noise vs. Tactical vs. Material alerts over time).
  - Review Sentiment & Pain-Point Breakdown (horizontal bar/composed chart comparing recurring G2/Capterra complaint themes across competitors).
  - Battlecard Freshness & Review Queue SLA (aging distribution of unreviewed AI-drafted updates).
- Implement a unified Dark Mode toggle persisted in user preferences and synced with `prefers-color-scheme`, ensuring accessible contrast across battlecard diff highlights, citation drawers, tables, and Recharts tooltips/axes.
- Add CSV/Markdown export for battlecards and webhook/Slack-formatted payload previews for high-materiality (score 8+) alerts.

```