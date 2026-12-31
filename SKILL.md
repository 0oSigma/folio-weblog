---
name: hairline-web
description: >-
  Design and build refined, Apple-flavored ("apple果味") editorial websites
  across ANY domain — product showcases, interactive science/craft explainers,
  data journalism, design & architecture monographs, financial/macro reports,
  documentation portals, and AI/research benchmarks — featuring daylight-first
  paper surfaces, 1px hairline architecture, disciplined single-accent palettes,
  optical sans+serif typography with tabular-nums, frosted sticky chrome, Apple
  segmented controls, and zero-chartjunk interactive SVG/Canvas visualizations.
  Use whenever the user asks for an Apple-style / Cupertino-minimal / "果味" /
  high-taste editorial webpage, interactive explainer, product launch page,
  data story, portfolio report, or academic project site.
---

# Hairline Web (`hairline-web`)

Craft calm, authoritative, high-taste technical and editorial webpages inspired by Apple HIG restraint and modern frontier research publications (AccelerateMD, MIT HAN Lab PEAR, RSIBench, Infrathon, Efficient RSI).

The defining aesthetic is **daylight clarity + optical typography + hairline discipline + tactile micro-interactions** — never generic dark-neon "AI SaaS" templates.

---

## Core Design Pillars

1. **Daylight-First Paper & Hairlines**: Start on pure white (`#FFFFFF`), whisper-cool mist (`#F6F7F9`), or warm alabaster (`#F4F5F2`). Separate regions with crisp `1px` hairlines (`var(--line)`) rather than heavy borders or boxy drop shadows. Support an equally disciplined dark mode (`[data-theme="dark"]`) when requested.
2. **Ink Hierarchy + Single Accent Discipline**: Never use pure `#000000`. Use a 3-tier neutral ink scale (`--ink`, `--ink-2`, `--muted`) paired with **one** signature domain accent (`--accent` + soft tint `--accent-soft`). Reserve multi-hue palettes strictly for categorical data series inside charts.
3. **Optical Typography & `tabular-nums`**: Pair tight-tracked display sans (`-0.025em` to `-0.045em`) with classical editorial serif (`Source Serif 4`, `Iowan Old Style`, `Charter`, `Songti SC`) for thesis subtitles or prose, plus crisp monospace (`JetBrains Mono` / `SF Mono`) for metrics and code. Apply `font-variant-numeric: tabular-nums` to **every** number, table cell, KPI, rank, and chart tick. Use `text-wrap: balance` on headings and `text-wrap: pretty` on body copy.
4. **Restrained Frosted Chrome**: Apply `backdrop-filter: saturate(140%) blur(12px)` **only** to sticky navigation bars, floating badges over media, and modal backdrops — never on ordinary content cards.
5. **Dual-Measure Spatial Rhythm**: Keep prose comfortable to read (`680px–780px` max width) while allowing heroes, charts, and multi-panel figures to breathe wider (`1040px–1280px`). Use generous vertical chapter cadence (`64px–104px`).
6. **Zero-Chartjunk Interactive Data Viz**: Prefer crisp Retina-scaled HTML5 Canvas, bespoke inline SVG, or CSS bar tracks (`color-mix()` gradients + subtle gridlines) with direct value labels, Apple segmented controls, legend toggles (`aria-pressed`), floating hover tooltips, and `IntersectionObserver` reveal curves (`cubic-bezier(0.2, 0.7, 0.2, 1)`).

---

## Workflow

### Step 1: Choose Page Archetype & Theme Preset

Pick the **archetype** matching the user's content:

| Archetype | Best For | Signature Layout |
| :--- | :--- | :--- |
| **A. Flagship Showcase & Benchmark** | Model/system launches, benchmarks, project homes | Frosted topbar → Monumental centered Hero (eyebrow dot + giant H1 + serif question + pill CTAs + 3/4-col hairline KPI strip) → Sticky left TOC + interactive charts, model cards & filterable matrix |
| **B. Cinematic Research Blog** | Major research releases, technical storytelling | Frosted topbar → Rounded `22px` hero showcase stage with progress tabs → Centered `760px–880px` column with `192px` sticky left TOC rail → Borderless hairline-divided `.duo`/`.trio` figures → Collapsible appendices & BibTeX |
| **C. Sidebar Evaluation Hub** | Multi-section leaderboards, benchmark portals, docs | Fixed `280px` left sidebar with scroll-spy outline (collapses to sticky frosted topbar `<1100px`) → Framed hero card + 4-col stat strip + finding cards + segmented leaderboard & expandable task rows |
| **D. Explorable Technical Essay** | Deep-dive engineering essays, interactive explainers | Minimal topbar → Crisp editorial header + TL;DR left-bar box → Single-column prose (`720px–840px`) interleaved with interactive pill-stepper / slider SVG explorable diagrams |

Pick **one** curated theme preset from [design-tokens.md](./references/design-tokens.md) (or copy [base-tokens.css](./resources/base-tokens.css)):

- `paper-amber` — Warm alabaster `#F4F5F2` + Amber `#D29B1C` (flagship research blogs, robotics/AI narratives)
- `studio-cobalt` — Pure white / `#F6F7F9` + Cupertino Cobalt `#345CCE` (benchmarks, leaderboards, product showcases)
- `editorial-teal` — Crisp white / `#F3F6F5` + Deep Teal `#0A6F63` (systems/GPU/HPC studies, bilingual essays)
- `scholar-rose` — Pure white + Editorial Rose `#BD3566` (long-form serif monographs, scholarly essays)

### Step 2: Adapt Components to the Target Domain

The aesthetic is **domain-agnostic** — never force academic/AI boilerplate (such as BibTeX, arXiv badges, or GPU leaderboards) onto non-academic sites. Map each editorial slot naturally to the user's subject:

| Domain | Hero Proof Slot | Interactive Visual Slot | Matrix / Catalog Slot | Closing Artifact |
| :--- | :--- | :--- | :--- | :--- |
| **Product / Hardware Launch** | 3–4 spec KPI strip or rounded `22px` showcase stage | Live spec / acoustics / battery curve explorer | Model & material comparison matrix | Spec sheet & collapsible FAQ |
| **Craft / Culinary / Lifestyle Monograph** | Serif thesis + golden-ratio KPI strip | Dual-slider physics / sensory balance SVG + process curve | Filterable origin / catalog atlas with tasting modal | Copyable recipe / field guide |
| **Data Journalism / Climate / Urban** | Headline thesis + verified metric strip | Interactive time-series Canvas + scenario slider | Searchable city / neighborhood scorecard | Methodology notes & data sources |
| **Finance / Macro / Strategy Report** | Executive summary + key macro KPIs | Interactive yield / sensitivity SVG + timeline milestones | Filterable sector / portfolio table | Risk disclosures & exportable summary |
| **AI / Research / Systems Benchmark** | Authors + pill CTAs + headline speedup KPIs | Multi-run Canvas trajectory + roofline/verifier explainer | Filterable workload heatmap + trace dialog | Repro CLI command & BibTeX |

Consult [component-patterns.md](./references/component-patterns.md) for exact HTML/CSS/JS patterns. Every complete page should include:

1. **Sticky Frosted Header**: Brand wordmark, restrained inline nav links, optional compact controls (Apple segmented CN/EN toggle, Light/Dark toggle, or primary action pill).
2. **Hero With Immediate Thesis & Proof**: Status eyebrow (with subtle `6px` dot), tight-tracked H1 (optional single accented phrase), serif subtitle or crisp dek, pill CTA buttons (solid primary ink + hairline secondary), and a hairline-divided KPI stat strip (`<dl>`) or cinematic rounded showcase stage.
3. **Orientation Chrome**: Sticky left TOC rail with scroll-spy active accent border on desktop (`>=1100px`), gracefully collapsing into a clean `<details>` collapsible outline on mobile.
4. **Interactive Visual Evidence**: Include at least 1–2 genuine interactive elements appropriate to the domain (e.g., segmented view switcher, clickable timeline milestones, live slider explorable diagram, filterable comparison table with hover tooltips, click-to-inspect `<dialog>` modal).
5. **Domain-Appropriate Finish**: Copyable structured artifact (recipe, spec summary, CLI command, or BibTeX), collapsible `<details>` notes/appendices, and a quiet hairline footer.

For design cross-checks against the six source references, see [reference-anatomy.md](./references/reference-anatomy.md).

### Step 3: Enforce Anti-Slop Guardrails

Before finalizing code, verify **none** of these common defects appear:

- **No neon-on-black / purple-blue gradient slop** (`#6366f1 -> #a855f7` hero glow, glowing neon borders).
- **No card-itis**: Do not wrap every paragraph or multi-panel figure in separate shadowed white boxes. Use borderless `.duo`/`.trio` layouts divided by `1px` vertical hairlines (`var(--line)`), reserving bordered cards for distinct data modules.
- **No frosted glass abuse**: Keep `backdrop-filter` strictly on sticky chrome, floating media pills, tooltips, and modal overlays.
- **No emoji bullets or icon-circle feature clichés**: Use clean typographic numerals, inline micro-bars, or subtle `1.5px`-stroke monochrome icons.
- **No unaligned numeric jitter**: Enforce `font-variant-numeric: tabular-nums` on all KPIs, tables, counters, and axes.
- **No broken accessibility or motion**: Always include `:focus-visible`, `scroll-margin-top`, `@media (prefers-reduced-motion: reduce)`, `@media print`, and clean responsive behavior down to `375px`.

### Step 4: Audit & Visually Verify

1. Run the built-in static quality auditor ([audit_page.py](./scripts/audit_page.py)) against the generated HTML/CSS directory:
   ```bash
   python3 <skill-dir>/scripts/audit_page.py <path/to/index.html>
   ```
   Fix every reported `FAIL` and address `WARN` items where applicable.
2. Serve locally (e.g., `python3 -m http.server`) and inspect the live page in a browser at **desktop (`1440px`)** and **mobile (`390px`)** viewports, verifying:
   - Hero above-the-fold composition, typography hierarchy, and contrast.
   - All interactive controls (segmented tabs, chart hover/click states, sliders, filters, copy buttons, light/dark or language toggles).
   - Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`), zero console errors, crisp Retina canvas/SVG rendering.
