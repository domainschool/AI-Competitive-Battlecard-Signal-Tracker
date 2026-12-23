# Agent Instructions: AI Competitive Battlecard & Signal Tracker

This file governs AI coding agents (Cursor, Claude, Lovable, Google Antigravity, etc.) building the **AI Competitive Battlecard & Signal Tracker** application. Follow every rule strictly.

---

## Step 1: Define the Project First (Mandatory Gate)

Before writing **any** application code or modifying repository source files, you MUST:

1. Create a file called `project_specs.md` in the project root.
2. Clearly define:
* **Inputs:** What the user can send as input (competitor names, SEC EDGAR tickers/CIKs, G2/Capterra CSV/JSON review uploads, changelog URLs/text, simulated market shift triggers, RBAC role actions).
* **Workflows:** Scheduled/async ingestion, semantic diffing, materiality scoring (1–10), citation-locked battlecard synthesis, PMM review/approval queue, rep talk-track copy, and revision rollback.
* **Tools & Integrations:** Vite, React, TypeScript, Tailwind CSS, `pnpm`, `gh-pages`, server/edge routes, Gemini/OpenAI APIs (Tier 2+), Supabase/Postgres + Auth + RLS (Tier 3+), Recharts (Tier 3+), plus optional webhook/Slack payload formatting.
* **Expected Outputs:** Structured battlecards (*Quick Dismiss*, *Landmine Questions*, *Why We Win*, *Pricing & Packaging Deltas*, *Trap-Setting Objections*, *Source Citations*), materiality signal feeds, diff highlights, CSV/Markdown exports, and audit logs.
* **Data Storage:** Tier 1 local mock arrays (`src/data/mockBattlecards.ts`), Tier 2 server-side ingestion caches & ephemeral buffers, Tier 3 Supabase/Postgres tables (`organizations`, `competitors`, `signals`, `evidence_items`, `battlecards`, `battlecard_revisions`, `audit_logs`).
* **Deployment Target:** GitHub Pages (`gh-pages` branch from `dist/`) for static/prototype builds, with separate server/edge and Supabase environments for Tier 2/3.
* **Definition of Done:** Type-safe build (`tsc --noEmit` + `pnpm run build`), verified local test pass, citation-locked UI states (no ungrounded auto-promoted claims), updated `explainer.md` and `Prompts.md`, and explicit user approval before any Git push or deploy.


3. Show `project_specs.md` to the user.
4. Wait for explicit approval.

**No code may be written before `project_specs.md` is approved.**

---

## Universal Coding Standards

* **Strict TypeScript:** All code must be written in TypeScript with strict mode enabled. Never use `any`. Define explicit interfaces/types for all API payloads, LLM JSON schemas, battlecard sections, evidence citations, component props, and state reducers.
* **Modularity:** Keep UI components small and presentation-focused. Extract ingestion adapters, diffing helpers, materiality classifiers, API clients, and state transitions into custom hooks (`src/hooks/`) and service modules (`src/services/`).
* **Environment Security:** Never hardcode API keys, service-role tokens, or secrets. Use `.env` / `.env.local` for local development (never commit secrets), provide `.env.example`, and isolate LLM/EDGAR calls on the server/edge layer in Tier 2+.
* **Incremental Development:** Build in three tiers (Tier 1 local mock & state logic → Tier 2 async ingestion, skeletons & LLM synthesis → Tier 3 Supabase/Postgres, RLS middleware, Recharts & Dark Mode). Verify each slice locally before moving forward.
* **Graceful Error Handling:** Implement loading skeletons, React Error Boundaries, retry actions, and explicit fallback states (including `Unverified / Needs PMM Review` badges when citation grounding fails or upstream APIs are rate-limited).
* **Package Manager:** ALWAYS use `pnpm` (never `npm` or `yarn`) for project scaffolding (`pnpm create vite`), dependency installs (`pnpm add`), scripts (`pnpm run dev`, `pnpm run build`), and verification.

---

## Battlecard & Signal Integrity Rules (Domain Guardrails)

* **No Uncited Auto-Promotion:** Every battlecard claim, pricing delta, or objection script generated or updated in Tier 2/3 must retain a `sourceId` citation. Unverified outputs must default to `Needs PMM Review`.
* **Materiality Discipline:** Preserve the 1–10 materiality score and tiering (`Noise`, `Tactical Shift`, `Material Market Shift`) so diff highlights remain scannable during live sales calls.
* **Auditability:** In Tier 3, record actor, timestamp, before/after snapshot, and action type in `audit_logs` and `battlecard_revisions` for every approval, edit, simulation, or rollback.

---

## Deployment Standards (GitHub Pages)

Follow these standards for Vite-based deployments to GitHub Pages:

### 1. Environment Configuration

In `vite.config.ts`, set `base` to match the GitHub repository name (including leading and trailing slashes) so assets resolve properly:

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/YOUR-REPOSITORY-NAME/',
});

```

### 2. Deployment Tooling

Install `gh-pages` as a dev dependency with `pnpm`:

```bash
pnpm add -D gh-pages

```

Add the deployment scripts to `package.json`:

```json
{
  "scripts": {
    "predeploy": "pnpm run build",
    "deploy": "gh-pages -d dist"
  }
}

```

### 3. Launch Workflow

Run this 3-step sequence **only after receiving explicit user confirmation** to push/deploy:

1. **Source Sync:** Stage, commit, and push all source changes to the `main` branch.
2. **Execution:** Run `pnpm run deploy` to build `dist/` and publish to the `gh-pages` branch.
3. **Activation:** Confirm in GitHub **Settings > Pages** that the source is set to the `gh-pages` branch.

### 4. Troubleshooting Checklist

* **Clean Build:** Resolve unused imports/variables and strict `tsc` errors before deploying.
* **Asset Errors:** On blank pages or 404s, verify `base` in `vite.config.ts` matches the exact repository name with trailing slash, and confirm SPA fallback behavior if client routing is used.

---

## Living Documentation & Approval Protocol

* **Living Documentation (`explainer.md`):** Maintain and update `explainer.md` to document architecture decisions, data flow, materiality scoring logic, citation rules, and current tier status.
* **Prompt Ledger (`Prompts.md`):** Append to `Prompts.md` whenever major changes, new features, schema migrations, or architectural pivots are introduced during development.
* **Mandatory Pre-GitHub Confirmation:** Ask for explicit confirmation **before every** Git commit/push to GitHub and **before every** production or `gh-pages` deployment so local testing always happens first. Never push or deploy autonomously.s