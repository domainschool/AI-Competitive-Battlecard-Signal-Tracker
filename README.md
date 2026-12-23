# AI Competitive Battlecard & Signal Tracker

A B2B SaaS competitive intelligence prototype designed as a **Frictionless Live-Call Ledger** — helping sales teams and product marketers replace stale battlecard slide decks with materiality-scored, citation-locked talk tracks.

## Features (Tier 1 MVP)

- **Materiality Triage Rail:** Filter competitors by materiality score (`All`, `7+ Shift`, `Needs Review`) with live delta counts.
- **Battlecard Workspace:** Structured into *Quick Dismiss*, *Landmine Questions*, *Why We Win*, *Pricing & Packaging Deltas*, and *Trap-Setting Objections*.
- **Simulate Market Shift:** Cycles through scripted events (20% entry-tier price cut, SOC 2 Type II bundling claim, 1-star onboarding review spike) and generates collapsible inline before/after semantic diffs.
- **Provenance Evidence Drawer:** Every claim renders an interactive citation pill (`G2 #418`, `10-K Risk`, `Pricing Diff`) opening a right-side slide-over with verbatim excerpts and grounding status (`Esc` to close).
- **Governance & Rep Actions:** Switch between **Rep** and **PMM** modes, edit blocks inline, approve/flag claims, copy single talk tracks, or export verified-only Call Briefs (quarantined claims excluded).
- **Comparison Matrix:** Side-by-side pricing tiers and recurring customer pain points clustered from verified review records.
- **About & Learning Guide:** Self-contained 8-module educational page covering the business problem, domain glossary, data flow, stakeholders, commercial valuations, resume bullets, exact vibe-coding prompts (with one-click copy), and roadmap.

## Local Development

```bash
pnpm install
pnpm run dev
```

## Type Check & Build

```bash
pnpm run typecheck
pnpm run build
```

## GitHub Pages Deployment

Configured with `base: '/AI-Competitive-Battlecard-Signal-Tracker/'` in `vite.config.ts` and `gh-pages`:

```bash
pnpm run deploy
```

Then in GitHub **Settings → Pages**, set the source branch to `gh-pages` and folder to `/ (root)`.
