---
name: folio-weblog
description: >-
  Build clean, visually diverse interactive research blogs, academic project
  pages, and benchmark portals — plus high-taste monographs and interactive
  explainers across any domain — choosing deliberately among 6 distinct
  editorial architectures (tinted band + live stage, asymmetric split + Tufte
  sidenotes, cinematic visual frame, monumental benchmark, quiet monograph,
  sidebar portal), 5 distinct title treatments, and 6 calibrated light/dark
  palettes. Use whenever the user wants a research blog, paper project page,
  benchmark site, or restrained high-taste interactive webpage.
---

# Folio Weblog (`folio-weblog`)

Build calm, authoritative, **visually varied** interactive research blogs and project pages inspired by top research publications (`Latent Space Programming`, `MIT HAN Lab PEAR`, `Thinking Machines`, `Apple ML Research`, `Transformer Circuits / Distill`, `AccelerateMD`, `Efficient RSI`, `Infrathon`, `RSIBench`, `ciechanow.ski`).

**Core Rule Against Visual Sameness**: Good research blogs share *restraint, optical clarity, and crisp data craft* — **never** a single cookie-cutter hero template. Before writing a line of HTML, explicitly select an **Archetype**, a **Title Treatment**, a **Navigation Chrome**, a **Reading Spine**, and a **Theme Preset** tailored to the subject.

---

## Step 1: Pick a Distinct Visual Architecture (Avoid Template Cloning!)

Never default to a centered 2-color `WordWord` splash + pill eyebrow + 4-KPI strip on every project. Choose the archetype that fits the story best:

| Archetype | Inspired By | Hero & Title Structure | Navigation & Reading Spine | Best For |
| :--- | :--- | :--- | :--- | :--- |
| **1. `band-stage`** | *Latent Space Programming* | **No top navbar.** Full-width tinted top band (`#F1EEE6` / `#0B0B0D`), **left-aligned condensed bold sentence H1** + single circular theme button, horizontal `dt/dd` metadata ledger, directly above a **16:9 dark interactive showcase stage** (`border-radius: 14px`) with scenario controls. | Collapsible left TOC pill (`toc-off` toggle) starting *below* the band; `720px` prose with `1040px` breakout figures. | Visual/multimodal/generative AI papers, interactive simulations, robotics or physics demos |
| **2. `asymmetric-margin`** | *Apple ML Research*, *Thinking Machines*, *Distill* | **Asymmetric 12-col split header** (left 3 cols: category, venue, year, compact links; right 8–9 cols: **left-aligned serif or sans multi-line H1** + authors + `1px` rule). Zero centered splash, zero eyebrow pill. | **Tufte margin layout**: `680px` reading column paired with **right-hand margin sidenotes** aligned next to anchor paragraphs. | Theoretical/interpretability papers, long-form research blogs, sensory/scientific monographs |
| **3. `cinematic-frame`** | *MIT HAN Lab PEAR* | Frosted sticky topbar → **Full-width `22px` rounded dark media/canvas showcase frame** with H1 overlaid at bottom-left over a subtle dark gradient scrim + progress-underline switcher tabs + author/link bar underneath. | Sticky left TOC rail (`192px`) with accent active bar; **borderless `.ae-duo`/`.ae-trio` figures** split by `1px` vertical hairlines. | Flagship robotics/video/hardware releases, product stories with hero visual proof |
| **4. `monumental-benchmark`** | *AccelerateMD*, *RSIBench* | Frosted sticky topbar → **Centered monumental tight-tracked H1** + classical serif thesis question + pill CTAs + **3-or-4 column hairline KPI strip (`<dl>`)**. *(Use specifically for benchmarks & headline metric launches — not generic essays!)* | Dual-measure shell with sticky left TOC, Apple segmented metric tabs, `color-mix()` score bars, 2px top-accented model cards, filterable matrix. | Benchmarks, leaderboards, systems/GPU optimization evaluations |
| **5. `quiet-monograph`** | *Efficient RSI*, *Infrathon Blog*, *ciechanow.ski* | **Zero hero spectacle.** Minimal thin header (or `← Back` link) → **Left-aligned sentence-case H1** (`clamp(1.8rem, 3.6vw, 2.5rem)`) + muted subtitle + date + `1px` rule, diving straight into a TL;DR callout or prose above the fold. | Clean single-column reading canvas (`720px–820px`), zero sidebar, borderless inline SVG/Canvas explainers embedded seamlessly in text. | Deep-dive engineering essays, interactive textbooks, opinionated research notes |
| **6. `sidebar-portal`** | *Infrathon Home* | **Fixed `260px–280px` left sidebar** (nav + scroll-spy outline; collapses to frosted topbar `<1100px`) → Right content canvas on cool mist (`#F6F7F9`) with crisp framed hero card, partner strip, and expandable task/catalog rows. | Permanent workspace navigation for multi-section benchmark hubs, catalogs, or documentation sites. | Multi-view evaluation portals, living benchmarks, living specs |

### Title Treatment Variety Checklist

Pick **one** deliberate title voice — do not reuse the same formula across sibling pages:

1. **Condensed Left-Aligned Sentence Title** (`Inter Tight` 700, `-0.035em`, flush-left above a `dt/dd` ledger) → `band-stage`
2. **Stately Serif Editorial Title** (`Source Serif 4` / `Iowan Old Style` 400–500, flush-left inside an asymmetric split) → `asymmetric-margin`
3. **Quiet Humanist Essay Title** (`Hanken Grotesk` / `Inter` 650, compact left-aligned, immediate prose) → `quiet-monograph`
4. **Stage-Overlaid Geometric Title** (White light/medium display type over bottom-left scrim of a `22px` hero frame) → `cinematic-frame`
5. **Monumental Centered Wordmark + Serif Question** (Tight `-0.042em` display H1 + large serif thesis + KPI strip) → `monumental-benchmark` only

---

## Step 2: Pick One Curated Theme Preset

See [design-tokens.md](./references/design-tokens.md) and [base-tokens.css](./resources/base-tokens.css) for exact light/dark values:

- `sand-terracotta` — Warm cream `#FBFAF7` + Sand top band `#F1EEE6` + Burnt Sienna `#9A4A0C` / Stage Amber `#FFB846` (*Latent Space Programming*)
- `tufte-ink` — Pure museum white `#FFFFFF` + Deep Charcoal `#181A1F` + Cobalt `#0155BF` + Soft Highlight Yellow wash (*Thinking Machines / Apple MLR / Distill*)
- `paper-amber` — Warm alabaster `#F4F5F2` + Warm Amber `#D29B1C` (*PEAR*)
- `studio-cobalt` — Pure white / Cool mist `#F6F7F9` + Cobalt `#345CCE` (*RSIBench / Infrathon*)
- `editorial-teal` — Crisp white / Mist `#F3F6F5` + Forest Teal `#0A6F63` (*AccelerateMD / Efficient RSI*)
- `scholar-rose` — Pure white `#FFFFFF` + Editorial Rose `#BD3566` (*Infrathon Blog*)

---

## Step 3: Adapt Components & Domain Artifacts

Consult [component-patterns.md](./references/component-patterns.md) for HTML/CSS/JS recipes and [reference-anatomy.md](./references/reference-anatomy.md) for real-world comparisons.

Match closing artifacts naturally to the domain — never force BibTeX or leaderboards onto non-academic pages:
- **Research Blog / Paper**: Interactive live playground or trajectory canvas, methodology / roofline SVG, structured metadata ledger, CLI repro / BibTeX, right-hand sidenotes or collapsible appendices.
- **Benchmark Portal**: Segmented metric leaderboard, 2px-accented model cards, searchable heatmap matrix + `<dialog>` trace modal.
- **Cross-Domain Monograph / Product / Data Story**: Interactive physical/sensory/financial SVG & Canvas models, filterable catalog or regional scorecard + detail modal, copyable recipe / spec card / field notes.

---

## Step 4: Enforce Shared Craft & Anti-Slop Guardrails

Even across 6 totally different layouts, always keep these shared craft fundamentals:

- **Ink & Accent Restraint**: Never use pure `#000000` body ink or neon-purple/cyan gradients (`#6366f1 -> #a855f7`). Use a 3-tier neutral ink hierarchy + 1 signature accent; reserve multi-hue palettes strictly for chart series.
- **Hairlines Over Card-itis**: Prefer `1px` hairlines (`var(--line)`) and borderless `.ae-duo`/`.ae-trio` vertical dividers over wrapping every block in heavy shadowed boxes.
- **Optical Type & `tabular-nums`**: `-webkit-font-smoothing: antialiased`, `text-wrap: balance` on headings, `text-wrap: pretty` on prose, and `font-variant-numeric: tabular-nums` on every numeric readout, table cell, counter, and axis tick.
- **Restrained Frosted Chrome**: Only apply `backdrop-filter` to sticky navbars (when used), overlays inside dark media stages, tooltips, and modal backdrops. No-navbar pages (`band-stage`, `quiet-monograph`) may use zero `backdrop-filter` on page chrome.
- **Accessibility, Motion & Print**: Always include `:focus-visible`, `[id] { scroll-margin-top }`, `@media (prefers-reduced-motion: reduce)`, `@media print`, and clean responsive behavior down to `375px`.
- **Clean Placeholders in Demos**: When generating example/demo pages without user-supplied paper metadata, never invent personal author names, real commercial trademarks, or synthetic benchmark scores attributed to real third-party models/products — use clearly labeled synthetic placeholders instead.

---

## Step 5: Audit & Visually Verify

1. Run the built-in static quality auditor ([audit_page.py](./scripts/audit_page.py)):
   ```bash
   python3 <skill-dir>/scripts/audit_page.py <path/to/index.html>
   ```
   Resolve every `FAIL` and review `WARN` items.
2. Preview locally in a browser at desktop (`1440px`) and mobile (`390px`) widths:
   - Verify the chosen archetype looks unmistakably true to its layout (not a re-skinned clone of another archetype).
   - Exercise every interactive widget (stage switcher, sliders, segmented tabs, hover tooltips, modals, collapsible TOC, theme/language switches).
   - Confirm zero console errors, zero SVG label collisions, and zero horizontal overflow.
