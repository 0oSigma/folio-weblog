# hairline-web

An Agent Skill for building clean, interactive **research blogs** and **project pages** (also works well for other domains).

一个用来做干净、高质感**科研 Blog / 项目主页**的 Agent Skill，同样适用于其他领域的交互式长文与专题展示页。

---

## Live Demos · 在线效果

### 1. Research Blog & Benchmark Showcase — [WarpCraft](https://0osigma.github.io/hairline-web/warpcraft/) (`paper-amber`)

<p align="center">
  <a href="https://0osigma.github.io/hairline-web/warpcraft/">
    <img src="assets/warpcraft-hero.png" alt="WarpCraft Hero" width="100%">
  </a>
</p>

<table>
  <tr>
    <td width="50%">
      <a href="https://0osigma.github.io/hairline-web/warpcraft/#leaderboard">
        <img src="assets/warpcraft-leaderboard.png" alt="WarpCraft Leaderboard" width="100%">
      </a>
    </td>
    <td width="50%">
      <a href="https://0osigma.github.io/hairline-web/warpcraft/#trajectories">
        <img src="assets/warpcraft-trajectories.png" alt="WarpCraft Trajectories" width="100%">
      </a>
    </td>
  </tr>
</table>

<p align="center">
  <a href="https://0osigma.github.io/hairline-web/warpcraft/#explainer">
    <img src="assets/warpcraft-explainer.png" alt="WarpCraft Interactive Roofline & Verification Explainer" width="88%">
  </a>
</p>

> Live demo: https://0osigma.github.io/hairline-web/warpcraft/ (supports 4 presets, Light/Dark mode, and EN/中文 toggle in the top bar)

---

### 2. Cross-Domain Example — [BrewAtlas](https://0osigma.github.io/hairline-web/brewatlas/) (`editorial-teal`)

To verify the skill isn't locked to AI/CS papers, here's a coffee extraction monograph generated with the same skill:

<table>
  <tr>
    <td width="50%">
      <a href="https://0osigma.github.io/hairline-web/brewatlas/">
        <img src="assets/brewatlas-hero.png" alt="BrewAtlas Hero" width="100%">
      </a>
    </td>
    <td width="50%">
      <a href="https://0osigma.github.io/hairline-web/brewatlas/#control-chart">
        <img src="assets/brewatlas-lab.png" alt="BrewAtlas Interactive Extraction Lab" width="100%">
      </a>
    </td>
  </tr>
</table>

> Live demo: https://0osigma.github.io/hairline-web/brewatlas/ · All demos hub: https://0osigma.github.io/hairline-web/

---

## Install · 安装

```bash
# Install via skills CLI (Antigravity / Claude Code / Codex / Cursor)
npx skills add 0oSigma/hairline-web
```

Or clone directly into your global skills directory:

```bash
git clone https://github.com/0oSigma/hairline-web.git ~/.agents/skills/hairline-web
```

Usage prompt example:

> "Build an interactive research blog for my paper using the `hairline-web` skill."
> 「用 `hairline-web` 给我的论文 / 项目做一个交互式科研 Blog 页面。」

---

## Presets & Tools · 主题预设与自检

Switch presets via `<html data-preset="...">` and dark mode via `<html data-theme="dark">`:

| Preset | Light Surface | Accent |
| :--- | :--- | :--- |
| `paper-amber` | `#F4F5F2` | `#D29B1C` |
| `studio-cobalt` | `#FFFFFF` | `#345CCE` |
| `editorial-teal` | `#FFFFFF` | `#0A6F63` |
| `scholar-rose` | `#FFFFFF` | `#BD3566` |

Run the included audit script on any generated HTML page:

```bash
python3 scripts/audit_page.py docs/warpcraft/index.html
```

---

## Structure

```text
hairline-web/
├── SKILL.md                       # Workflow, layout archetypes & guardrails
├── references/
│   ├── design-tokens.md           # Light/dark presets, typography & spacing
│   ├── component-patterns.md      # Reusable HTML/CSS/JS component recipes
│   └── reference-anatomy.md       # Notes on the 6 reference research pages
├── resources/
│   └── base-tokens.css            # Drop-in CSS foundation
├── scripts/
│   └── audit_page.py              # Static quality check script
└── docs/                          # GitHub Pages demos (warpcraft & brewatlas)
```

---

## License

[MIT](./LICENSE)
