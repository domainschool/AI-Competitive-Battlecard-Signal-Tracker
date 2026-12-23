# Design System Specification: AI Competitive Battlecard & Signal Tracker (`design.md`)

> **Target Product:** AI Competitive Battlecard & Signal Tracker
> **Visual Direction:** Crisp Apple-inspired light UI ("Lucent Editorial Precision")—calm, airy surfaces, razor-sharp 1px hairlines, restrained depth, and high-velocity sales actionability.

---

## 1. Design Concept & Philosophy

### Core Metaphor: **Frictionless Live-Call Ledger**

Sales enablement tools usually feel like bloated filing cabinets or noisy news tickers. This interface is designed as a **Frictionless Live-Call Ledger**—combining the editorial clarity of Apple’s human interface guidelines with the scannability of a trading-floor blotter. Every surface exists to answer three questions in under five seconds during a live deal: *What changed? Why does it matter? What do I say next?*

### UX Principles

1. **Signal Before Prose:** Surface materiality score, delta badge, and one-line talk tracks at the top of every card; defer full 10-K/review transcripts to progressive disclosure drawers.
2. **Verifiable Trust by Default:** Citations are not footnotes—they are interactive provenance pills (`G2 #418`, `10-K Risk`, `Pricing Diff`) that lock reps to real evidence and clearly quarantine unverified AI drafts.
3. **Zero-Friction Call Actions:** Primary actions (copy talk track, trigger landmine question, approve battlecard delta) are one click away with instant tactile confirmation and zero modal clutter.

---

## 2. Color System & Semantic Tokens

### Surfaces & Backgrounds

| Token | Hex | HSL | Usage Role |
| --- | --- | --- | --- |
| `--bg-canvas` | `#F7F8FA` | `220 20% 97%` | Base application canvas; soft cool neutral that prevents glare on long calls |
| `--bg-surface` | `#FFFFFF` | `0 0% 100%` | Primary battlecard sheets, drawers, and active comparison columns |
| `--bg-subtle` | `#F1F3F6` | `220 17% 95%` | Sidebar rail, segmented controls, and table headers |
| `--bg-overlay` | `rgba(15, 23, 42, 0.28)` | `222 47% 11% / 0.28` | Scrim behind evidence inspection drawers and confirmation sheets |

### Brand Primary & Secondary

| Token | Hex | HSL | Usage Role |
| --- | --- | --- | --- |
| `--brand-primary` | `#0066CC` | `210 100% 40%` | Primary actions (Copy Talk Track, Approve Delta), active tabs, focus rings |
| `--brand-primary-tint` | `#EBF4FF` | `212 100% 96%` | Selected row/competitor highlight and citation pill hover fill |
| `--brand-secondary` | `#334155` | `215 25% 27%` | Secondary actions (Export Markdown, Compare Mode), metadata anchors |

### Semantic Signals (Restrained, Non-Generic)

| Token | Hex | HSL | Usage Role |
| --- | --- | --- | --- |
| `--signal-verified` | `#15803D` | `142 72% 29%` | Verified / Sales-Ready battlecards, positive win-rate deltas |
| `--signal-material` | `#B45309` | `32 95% 37%` | Material Market Shift (score 7–10), pricing/packaging alerts |
| `--signal-quarantine` | `#B91C1C` | `0 72% 42%` | Unverified / Needs PMM Review, competitor regression spikes |
| `--signal-info` | `#0369A1` | `200 98% 39%` | Tactical shifts (score 4–6), SEC filing & changelog citations |

### Text Hierarchy

| Token | Hex | HSL | Usage Role |
| --- | --- | --- | --- |
| `--text-primary` | `#0F172A` | `222 47% 11%` | Headlines, objection talk tracks, active pricing figures |
| `--text-secondary` | `#475569` | `215 19% 35%` | Supporting context, buyer impact summaries, drawer copy |
| `--text-muted` | `#64748B` | `215 16% 47%` | Timestamps, source labels, secondary captions |
| `--text-inverse` | `#FFFFFF` | `0 0% 100%` | Text on `--brand-primary` and high-contrast status pills |

### Contrast & Accessibility Rationale

* All body text pairs (`--text-primary` on `--bg-surface` at ~16.5:1; `--text-secondary` on `--bg-surface` at ~7.2:1) exceed **WCAG 2.1 AA**, with primary headings and core talk tracks meeting **AAA**.
* Semantic badges pair tinted backgrounds (`8–12%` opacity) with dark saturated text rather than bright neon fills to preserve legibility and calm hierarchy.
* Keyboard focus uses a `2px` solid `--brand-primary` ring with `2px` offset (`focus-visible`).

---

## 3. Typography & Scale

### Font Families

* **Primary Interface & Display:** `Inter`, `-apple-system`, `BlinkMacSystemFont`, `"SF Pro Text"`, `sans-serif`
* **Monospace (Scores, Diffs, IDs, Pricing Deltas):** `"JetBrains Mono"`, `"SF Mono"`, `ui-monospace`, `monospace` (`font-variant-numeric: tabular-nums`)

### Type Scale Hierarchy

| Role | Size | Weight | Tracking | Line Height | Notes |
| --- | --- | --- | --- | --- | --- |
| Display | `28px` | `600` | `-0.025em` | `1.2` | Competitor overview title |
| H1 | `22px` | `600` | `-0.02em` | `1.25` | Workspace / Battlecard header |
| H2 | `17px` | `600` | `-0.015em` | `1.35` | Section titles (*Landmine Questions*, *Pricing Deltas*) |
| H3 | `14px` | `600` | `-0.01em` | `1.4` | Card subheaders & drawer groups |
| Body | `14px` | `400` | `-0.005em` | `1.55` | Objection scripts & evidence summaries |
| Caption / Meta | `12px` | `500` | `0.01em` | `1.4` | Timestamps, citation chips, materiality tags |

---

## 4. Spatial System & Elevation

### Grid & Base Unit

* **Base Unit:** `4px` increment scale (`4, 8, 12, 16, 20, 24, 32, 48`).
* **Layout Grid:** 12-column responsive content grid inside an app shell with `24px` outer padding on desktop and `16px` on compact viewports.

### Component Spacing & Padding

* **Card Internal Padding:** `20px` standard (`16px` in compact comparison cells).
* **Stack Gaps:** `12px` between related items (citation pills, landmine bullets); `20px` between battlecard sections.
* **Column Gutters:** `16px` horizontal, `16px` vertical.

### Elevation & Depth

* **Border Radius:** `12px` for primary cards & drawers; `8px` for buttons, inputs, and diff blocks; `6px` for citation/status pills; `9999px` only for materiality score dots.
* **Borders (Primary Separation):** `1px solid #E2E8F0` hairline strokes (`1px solid #CBD5E1` on interactive hover).
* **Shadows & Blur:** Flat-first philosophy—avoid heavy drop shadows.
* `--shadow-card`: `0 1px 2px rgba(15, 23, 42, 0.04)`
* `--shadow-drawer`: `-8px 0 24px rgba(15, 23, 42, 0.08)`
* `--blur-bar`: `backdrop-filter: blur(12px)` strictly on sticky top/action bars.



---

## 5. Signature UI Components

### 1. Materiality Triage Rail

* **Anatomy:** Fixed vertical/collapsible strip (`260px`–`280px`) listing tracked competitors, materiality filter chips (`All`, `7+ Shift`, `Needs Review`), and live delta counters in tabular mono.
* **States:**
* *Default:* `--bg-subtle` background, `1px` right hairline.
* *Hover:* `--bg-surface` tint with subtle border highlight.
* *Active:* `--brand-primary-tint` fill + `3px` left `--brand-primary` indicator bar.
* *Disabled:* `45%` opacity, `pointer-events: none`.


* **Impact:** Eliminates Slack alert fatigue by grouping incoming competitor changes by revenue impact before reps open a card.

### 2. Inline Semantic Diff Battlecard Block

* **Anatomy:** Sectioned card (*Quick Dismiss*, *Landmine Questions*, *Pricing Deltas*) with a status header (verification badge + materiality pill), one-click **Copy Talk Track** button, citation chips, and a collapsible inline before/after diff strip when a signal updates the block.
* **States:**
* *Default:* `--bg-surface`, `1px solid #E2E8F0`, `12px` radius.
* *Hover:* `1px solid #CBD5E1`; reveals secondary **Edit** / **Flag** controls.
* *Active (Diff Highlighted):* Soft amber/blue left accent rule (`3px`) and subtle delta banner until PMM approves or dismisses.
* *Disabled / Quarantined:* Muted header with `Needs PMM Review` lock state preventing auto-promotion to call-ready export.


* **Impact:** Preserves rep scan speed during live calls while making AI rewrites auditable at the exact sentence level.

### 3. Provenance Evidence Drawer

* **Anatomy:** Right-side slide-over sheet (`440px` max width) triggered by clicking any citation chip; displays verbatim review quote or SEC filing excerpt, ingestion timestamp, confidence/grounding status, and a link to the raw source record.
* **States:**
* *Default:* Closed (unmounted or off-canvas).
* *Hover (Trigger Chip):* Underline + `--brand-primary-tint` fill.
* *Active (Open):* `--bg-surface` + `--shadow-drawer` over `--bg-overlay` scrim; `Esc` closes.
* *Disabled:* Shows explicit fallback message when raw snippet is unavailable.


* **Impact:** Builds executive trust and reduces hallucination risk by keeping proof one click away without leaving the active battlecard.

---

## 6. Layout Architecture & Screen Flow Blueprint

### Main Shell Structure

* **Top Utility Bar (`56px`, translucent `backdrop-blur`):** Active competitor selector, global search (`⌘K`), **Simulate Market Shift** trigger, role/mode indicator (`Rep` / `PMM`), and export/theme actions.
* **Left Triage Rail:** Competitor list, materiality filters, and pending review counts.
* **Primary Workspace:** Tabbed view (**Battlecard**, **Signal Feed**, **Comparison Matrix**, **Analytics** in Tier 3).
* **Contextual Evidence Drawer:** Slides over the right edge on citation inspection.

### Key Screen Walkthrough (Primary Workflow: Live Deal Prep)

1. Rep lands on **Battlecard** for the active competitor; the header immediately shows freshness timestamp, materiality summary, and **Copy Call Brief**.
2. A **Material Market Shift** banner appears at the top after a simulated or ingested pricing change, highlighting affected sections in the grid below.
3. Rep clicks a **Landmine Question** card’s **Copy** button for instant paste into call notes, then clicks its inline `G2 #418` citation pill.
4. The **Provenance Evidence Drawer** opens with the verbatim customer quote, letting the rep verify accuracy in seconds without losing place.

---

## 7. Strict Design Rules (Non-Negotiable)

* **Do NOT use default Shadcn styles** (no default zinc/slate boilerplate cards, unstyled Radix popovers, or generic SaaS marketing shadows).
* **Strictly enforce typography, borders, and depth:** Use `Inter` + `JetBrains Mono` (`tabular-nums`), `1px` hairline borders (`#E2E8F0`), `12px` card radii, and minimal elevation (`--shadow-card` / `--shadow-drawer`) across every component.