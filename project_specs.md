# Project Specifications: AI Competitive Battlecard & Signal Tracker

## 1. Overview & Product Vision

**AI Competitive Battlecard & Signal Tracker** is a B2B SaaS competitive intelligence workspace designed as a **Frictionless Live-Call Ledger**. It replaces stale slide decks and noisy alert channels with citation-locked, materiality-scored battlecards that answer three questions in under five seconds during a live deal: *What changed? Why does it matter? What do I say next?*

Visual design strictly follows `instructions/design.md` ("Lucent Editorial Precision"): calm light surfaces (`#F7F8FA` / `#FFFFFF` / `#F1F3F6`), razor-sharp `1px` `#E2E8F0` hairline borders, `Inter` + `JetBrains Mono` (`tabular-nums`), and minimal elevation (`--shadow-card`, `--shadow-drawer`).

---

## 2. Inputs

| Tier | Input Sources |
| --- | --- |
| **Tier 1 (MVP)** | Competitor selection, materiality filters (`All`, `7+ Shift`, `Needs Review`), global search (`⌘K`), **Simulate Market Shift** trigger, inline battlecard edits, PMM Approve/Flag actions, role switcher (`Rep` / `PMM`). |
| **Tier 2** | Public SEC EDGAR tickers/CIKs (`data.sec.gov/submissions/`), uploaded G2/Capterra CSV/JSON review datasets, configurable changelog/RSS URLs, LLM synthesis triggers. |
| **Tier 3** | Authenticated RBAC actions (`rep`, `pmm`, `admin`), org/source settings, Slack/webhook alert configuration, revision rollback commands. |

---

## 3. Workflows

1. **Triage & Scan:** Filter tracked competitors by materiality score (1–10) and verification status via the left Materiality Triage Rail.
2. **Simulate / Ingest Market Shift:** Detect competitor changes (pricing cuts, compliance claims, review regression spikes), append a scored signal to the Signal Feed, and compute inline before/after semantic diffs on affected battlecard blocks.
3. **Verify Provenance:** Click any inline citation pill (`G2 #418`, `10-K Risk`, `Pricing Diff`) to open the right-side **Provenance Evidence Drawer** with verbatim quotes, timestamps, and grounding status.
4. **Live-Call Action:** One-click **Copy Talk Track** per section or **Copy Call Brief** for the entire verified battlecard, with instant toast feedback. Quarantined (`Needs PMM Review`) claims are blocked from auto-promotion to call-ready exports.
5. **Governance (PMM):** Inline edit talk tracks, approve diffs, or flag claims for review.
6. **Compare:** Side-by-side Comparison Matrix showing pricing tiers and recurring customer complaints mined from review snippets.

---

## 4. Tools & Integrations

- **Core Stack (Tier 1):** Vite, React, TypeScript (strict mode, zero `any`), Tailwind CSS, `lucide-react`, `pnpm`.
- **AI & Live Ingestion (Tier 2+):** Server/edge API layer, Gemini or OpenAI APIs via environment variables (`GEMINI_API_KEY` / `OPENAI_API_KEY`), SEC EDGAR REST API (compliant `User-Agent`).
- **Persistence & Analytics (Tier 3+):** Supabase / Postgres + Auth + Row-Level Security (RLS), Recharts, webhook/Slack payload formatting.
- **Deployment Tooling:** `gh-pages` for static prototype publishing.

---

## 5. Expected Outputs

- Structured, scannable battlecards: *Quick Dismiss*, *Landmine Questions*, *Why We Win*, *Pricing & Packaging Deltas*, *Trap-Setting Objections*, and *Source Citations*.
- Materiality-scored Signal Feed (`1–3 Noise`, `4–6 Tactical Shift`, `7–10 Material Market Shift`).
- Inline before/after semantic diff highlights on updated battlecard sections.
- Side-by-side Competitor Comparison Matrix (pricing tiers + recurring pain-point themes).
- Clipboard-ready talk tracks & Markdown call brief exports (Tier 1), CSV/Slack payloads (Tier 3).
- Immutable revision history & audit logs (Tier 3).

---

## 6. Data Storage

- **Tier 1:** Strongly typed local mock dataset (`src/data/mockBattlecards.ts`) managed via React reducer state (`src/hooks/useBattlecardStore.ts`), with zero external API calls.
- **Tier 2:** Server-side ingestion caches and ephemeral synthesis buffers.
- **Tier 3:** Supabase / Postgres tables: `organizations`, `competitors`, `signals`, `evidence_items`, `battlecards`, `battlecard_revisions`, `audit_logs`.

---

## 7. Deployment Target

- **Local Development & Verification:** `pnpm run dev`, `tsc --noEmit`, `pnpm run build`.
- **Static Prototype:** GitHub Pages (`gh-pages` branch built from `dist/`, with `base` configured in `vite.config.ts`). Requires explicit user confirmation prior to any Git commit, push, or deploy.
- **Full-Stack / Enterprise:** Separate server/edge runtime and Supabase project for Tiers 2 and 3.

---

## 8. Definition of Done (Tier 1 MVP)

- Strict TypeScript compilation (`npx tsc --noEmit`) passes with zero errors and zero `any` usage.
- Production build (`pnpm run build`) succeeds cleanly.
- All UI strictly adheres to `instructions/design.md` typography, color tokens, hairline borders, radii, and elevation rules (no default component-library styles).
- Citation-locked UX enforced: every claim displays an interactive citation pill, and unverified/flagged claims show `Needs PMM Review` and are excluded from call-ready briefs.
- All interactive flows work locally with immediate optimistic feedback: competitor switching, materiality filtering, search (`⌘K`), Simulate Market Shift with semantic diffs, inline editing, Approve/Flag toggles, Evidence Drawer (`Esc` to close), Comparison Matrix, and Copy Talk Track / Call Brief.
- Local testing handoff ready; no Git push or deployment performed without explicit approval.

