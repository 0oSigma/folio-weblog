# hairline-web

An Agent Skill for designing and building calm, high-taste editorial websites — featuring daylight-first paper surfaces, `1px` hairline architecture, disciplined single-accent palettes, optical sans+serif typography with `tabular-nums`, frosted sticky chrome, Apple-inspired segmented controls, and zero-chartjunk interactive SVG/Canvas visualizations.

一套面向 AI Agent 的通用网页美学 Skill，提炼出**日光纸面基底 + `1px` 极细发丝线 + 单主色纪律 + 衬线/无衬线光学排版（全站 `tabular-nums`）+ 克制毛玻璃顶栏 + 零冗余交互图表**的设计体系，适用于产品发布页、跨领域专题/感官专刊、数据新闻、宏观报告与科研评测主页。

---

## Live Demos · 在线示例

- **Showcase Hub**: https://0osigma.github.io/hairline-web/
- **Cross-Domain Demo · BrewAtlas** (*Specialty Coffee Extraction Physics & Single-Origin Monograph* · `editorial-teal`): https://0osigma.github.io/hairline-web/brewatlas/
- **Technical Benchmark Demo · WarpCraft** (*Blackwell CUDA Kernel Optimization Showcase* · `paper-amber`): https://0osigma.github.io/hairline-web/warpcraft/

Both demos include live **4-preset color dot switching**, **Light / Dark mode**, **EN / 中文 bilingual toggle**, Retina Canvas trajectories, interactive SVG models, searchable matrices, and native `<dialog>` modals.

---

## Installation · 安装使用

### Option 1: Install via `skills` CLI (Antigravity / Claude Code / Codex / Cursor)

```bash
npx skills add 0oSigma/hairline-web
```

### Option 2: Clone directly into your global skills directory

```bash
git clone https://github.com/0oSigma/hairline-web.git ~/.agents/skills/hairline-web
```

Once installed, simply prompt your agent:

> "Build an interactive webpage about \<your topic\> using the `hairline-web` skill."
> 「用 `hairline-web` 风格做一个关于 \<你的主题\> 的交互式专题网页。」

---

## What's Inside · 目录结构

```text
hairline-web/
├── SKILL.md                       # Core workflow, cross-domain mapping & anti-slop guardrails
├── references/
│   ├── design-tokens.md           # 4 curated light/dark presets, typography scale, motion & shadows
│   ├── component-patterns.md      # 12 HTML/CSS/JS recipes (frosted nav, KPI strip, segmented controls, etc.)
│   └── reference-anatomy.md       # Design breakdown of the 6 inspiration sites
├── resources/
│   └── base-tokens.css            # Drop-in CSS foundation (presets, dark mode, a11y, print)
├── scripts/
│   └── audit_page.py              # Static quality & anti-slop craft auditor
└── docs/                          # GitHub Pages live showcase & two interactive demos
    ├── index.html
    ├── warpcraft/                 # AI Infra / CUDA benchmark demo
    └── brewatlas/                 # Specialty coffee physics monograph demo
```

---

## 4 Curated Presets · 四套主题预设

| Preset | Light Canvas | Signature Accent | Ideal Domains |
| :--- | :--- | :--- | :--- |
| `paper-amber` | Warm Alabaster `#F4F5F2` | Amber `#D29B1C` | Flagship research narratives, design monographs, product stories |
| `studio-cobalt` | Pure White `#FFFFFF` | Cobalt `#345CCE` | Benchmarks, product launches, documentation portals |
| `editorial-teal` | Crisp Mist `#FFFFFF` / `#F3F6F5` | Forest Teal `#0A6F63` | Systems essays, sensory/science explainers, bilingual reports |
| `scholar-rose` | Pure White `#FFFFFF` | Editorial Rose `#BD3566` | Long-form serif monographs, scholarly publications |

Switch presets cleanly via `<html data-preset="paper-amber|studio-cobalt|editorial-teal|scholar-rose">` and dark mode via `<html data-theme="dark">`.

---

## Static Craft Auditor · 工艺自检脚本

Validate any generated page against the `hairline-web` checklist (`tabular-nums`, fluid `clamp()`, semantic landmarks, `:focus-visible`, `prefers-reduced-motion`, `@media print`, restrained `backdrop-filter`, and anti-neon-slop checks):

```bash
python3 scripts/audit_page.py docs/brewatlas/index.html
python3 scripts/audit_page.py docs/warpcraft/index.html
```

---

## License

[MIT](./LICENSE)
