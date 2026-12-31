(() => {
  'use strict';

  /* ========================================================================
     1. Interactive Scenarios & Bilingual Copy
     ======================================================================== */
  const SCENES = [
    {
      id: 'acoustic',
      tagEn: 'DEMO 01 · ACOUSTIC WAVEFIELD', tagZh: '演示 01 · 声波聚焦求解',
      titleEn: 'Focus scattered waves onto a sub-wavelength target', titleZh: '将散射声波聚焦至亚波长目标区域',
      badgeEn: 'Frozen FNO-3D · 0 Grad Steps', badgeZh: '冻结神经算子 · 零权重更新',
      noteEn: 'Toggle Latent Steering to compare unsteered circular diffraction against coherent phase focusing onto the amber target.',
      noteZh: '切换「潜空间引导」开关，对比无引导时的自由衍射与开启潜空间相位编程后的能量聚焦。',
      onMetric: '91.4%', offMetric: '24.1%', onErr: '0.012', offErr: '0.008',
      metricLblEn: 'Energy on target', metricLblZh: '目标区能量占比'
    },
    {
      id: 'vortex',
      tagEn: 'DEMO 02 · WAKE FLOW CONTROL', tagZh: '演示 02 · 尾流涡街抑制',
      titleEn: 'Suppress Kármán vortex shedding behind an obstacle', titleZh: '在线抑制圆柱障碍物后方的卡门涡街',
      badgeEn: 'Re = 240 · Frozen Navier-Stokes', badgeZh: 'Re = 240 · 冻结流体代理模型',
      noteEn: 'Without steering, oscillating vortices amplify drag; latent modal damping restores smooth laminar wake recovery.',
      noteZh: '关闭引导时障碍物后方形成剧烈振荡涡街；开启潜空间模态阻尼后尾流迅速恢复层流状态。',
      onMetric: '−41.6%', offMetric: '0.0%', onErr: '0.014', offErr: '0.009',
      metricLblEn: 'Drag reduction', metricLblZh: '气动阻力降幅'
    },
    {
      id: 'thermal',
      tagEn: 'DEMO 03 · THERMAL PLUME ROUTING', tagZh: '演示 03 · 热羽流绕行保护',
      titleEn: 'Deflect heat diffusion cleanly around a protected core', titleZh: '引导高温热羽流绕开中心受保护器件区',
      badgeEn: '2D Advection-Diffusion · Real-time', badgeZh: '二维对流扩散 · 实时潜空间控制',
      noteEn: 'Latent divergence-free velocity shifts split the incoming thermal plume symmetrically around the keep-out core.',
      noteZh: '无散潜空间速度偏置将高温热流对称分流，使中心关键区域温度维持在安全阈值内。',
      onMetric: '93.2%', offMetric: '31.4%', onErr: '0.011', offErr: '0.007',
      metricLblEn: 'Core shielding', metricLblZh: '核心隔热达标率'
    }
  ];

  const I18N = {
    en: {
      title: 'Steering Physical Solvers in Latent Space',
      dek: 'Frozen neural PDE surrogates can be programmed directly in latent space to focus waves, suppress vortex shedding, and reroute thermal plumes — with zero weight updates.',
      m_authors_k: 'Project', m_authors_v: 'LatentField · Synthetic Demo',
      m_affil_k: 'Domain', m_affil_v: 'Neural PDE Control · Illustrative Data',
      m_pub_k: 'Published', m_pub_v: 'December 2026', m_res_k: 'Archetype',
      btn_steer: 'Latent steering', btn_pause: 'Pause', btn_play: 'Play',
      toc_btn: 'Contents', toc_1: 'Why latent steering', toc_2: 'Zero-shot latent operators',
      toc_3: 'Steering strength & stability', toc_4: 'Cross-domain benchmarks', toc_5: 'Citation',
      s1_h: 'Programming physics without retraining the solver',
      s1_p1: 'Neural surrogate solvers can roll out 2D and 3D fluid, wave, and thermal PDEs orders of magnitude faster than classical finite-element methods. Yet whenever a downstream engineer introduces a new objective — focusing an acoustic pulse around a scatterer, suppressing vortex shedding behind a strut, or shielding a thermal core — standard practice falls back on slow adjoint optimization or task-specific fine-tuning.',
      s1_p2: 'We observe that a pretrained spectral neural operator already organizes physical modes cleanly inside its intermediate latent channels. By composing lightweight, interpretable latent-space interventions generated on the fly, we steer a <strong>completely frozen</strong> surrogate toward novel boundary objectives in milliseconds.',
      s2_h: 'Three steps from task spec to latent program',
      s2_p1: 'Rather than backpropagating through 80 unrolled time steps, a small controller inspects the probe spectrum of the frozen encoder and emits a sparse spectral mask plus phase-shift operator applied once per rollout step.',
      p1_t: 'Encode Physical Field', p1_d: 'Project initial grid state u₀ into Fourier latent modes z₀ via the frozen surrogate encoder.',
      p2_t: 'Synthesize Latent Program', p2_d: 'Emit low-rank phase & damping operators targeting high-energy unstable modes while preserving mass conservation.',
      p3_t: 'Roll Out & Verify Conservation', p3_d: 'Decode controlled trajectories at 140 fps and verify PDE residual norms against ground-truth conservation laws.',
      s3_h: 'Balancing objective accuracy against physical fidelity',
      s3_p1: 'Every latent intervention trades off control authority against staying on the learned physical manifold. Drag the steering gain slider below to observe how target accuracy rises steeply up to <code>α = 0.65</code> before off-manifold artifacts trigger PDE residual growth.',
      d_ac: 'Acoustic Lens', d_vx: 'Vortex Wake', d_th: 'Thermal Plume', lbl_gain: 'Steering gain α',
      pa_k: 'Panel A · Objective vs. PDE Residual', pa_h: 'Sweet spot peaks cleanly before manifold drift',
      pb_k: 'Panel B · Rollout Trajectory Stability', pb_h: 'Energy error across 100 unrolled time steps',
      s4_h: 'Comparison against adjoint optimization and fine-tuning',
      s4_p1: 'Across four PDE control benchmarks, latent-space steering matches 96% of full adjoint optimization accuracy while running <strong>190× faster</strong> at inference time and preserving zero-shot transfer to unseen obstacle geometries.',
      tbl_note: 'Table 1. Illustrative benchmark metrics evaluated over 64 held-out boundary configurations per PDE family on a single desktop GPU.',
      s5_h: 'Cite this work'
    },
    zh: {
      title: '在潜空间中实时编程物理求解器',
      dek: '无需微调任何模型权重，直接对冻结的神经 PDE 代理求解器施加潜空间干预，即可在线实现声波聚焦、涡街抑制与热羽流绕行。',
      m_authors_k: '示例项目', m_authors_v: 'LatentField · 示意演示',
      m_affil_k: '领域', m_affil_v: '神经 PDE 控制 · 合成数据',
      m_pub_k: '发布日期', m_pub_v: '2026 年 12 月', m_res_k: '排版原型',
      btn_steer: '潜空间引导', btn_pause: '暂停', btn_play: '播放',
      toc_btn: '目录', toc_1: '为何选择潜空间引导', toc_2: '零样本潜空间算子',
      toc_3: '引导强度与物理保真度', toc_4: '跨物理域基准评测', toc_5: '引用',
      s1_h: '不重新训练求解器，直接编程物理场演化',
      s1_p1: '神经代理求解器能够比传统有限元快数个数量级推演流体、声波与传热偏微分方程。但一旦工程场景提出新的目标约束——例如让声波绕障聚焦、抑制尾流涡街或隔离高温热源——传统做法往往不得不退回昂贵的伴随优化或任务微调。',
      s1_p2: '我们发现，预训练谱神经算子的中间潜通道已经高度结构化地编码了物理模态。通过在推理期即时合成轻量、可解释的潜空间算子，我们在毫秒级时间内即可将<strong>完全冻结</strong>的求解器引导至全新物理目标。',
      s2_h: '从目标描述到潜空间程序的三个步骤',
      s2_p1: '无需沿 80 个时间步反向传播，轻量控制器仅需探测冻结编码器的频谱特征，即可输出每步可复用的稀疏谱掩码与相位偏置算子。',
      p1_t: '编码物理初场', p1_d: '通过冻结编码器将初始网格场 u₀ 投影至傅里叶潜模态 z₀。',
      p2_t: '合成潜空间程序', p2_d: '生成低秩相位与模态阻尼算子，精准作用于不稳定高能模态并保持质量守恒。',
      p3_t: '高速推演与守恒校验', p3_d: '以 140 fps 解码受控轨迹，并实时核算 PDE 残差与物理守恒律。',
      s3_h: '权衡控制目标精度与物理流形保真度',
      s3_p1: '潜空间干预强度越大，目标达成越快，但过度偏移会让特征脱离预训练物理流形。拖动下方引导增益滑块，观察 <code>α = 0.65</code> 附近的最优平衡区间。',
      d_ac: '声学透镜', d_vx: '尾流涡街', d_th: '热羽流绕行', lbl_gain: '引导增益 α',
      pa_k: '图 A · 控制精度 vs. PDE 残差', pa_h: '在流形漂移前抵达清晰最优甜点区',
      pb_k: '图 B · 100 步长程推演稳定性', pb_h: '长周期自回归 rollout 能量漂移曲线',
      s4_h: '与伴随优化及微调方案的横向对比',
      s4_p1: '在四类物理控制基准上，潜空间编程达到完整伴随优化 96% 的控制精度，同时推理速度提升 <strong>190×</strong>，并保持对未见障碍几何的零样本泛化能力。',
      tbl_note: '表 1. 每类物理方程在 64 组留出边界条件上的示例评测指标（单张桌面 GPU）。',
      s5_h: '引用本文'
    }
  };

  const state = {
    lang: 'en',
    sceneIdx: 0,
    steering: true,
    playing: true,
    domain: 'acoustic',
    alpha: 0.65,
    t: 0
  };

  const cssVar = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();

  /* ========================================================================
     2. Theme, Language & Collapsible TOC Controls
     ======================================================================== */
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', 'dark');
    renderExplainerSVGs();
  });

  function applyLang(lang) {
    state.lang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    const d = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      if (d[k]) el.innerHTML = d[k];
    });
    document.querySelectorAll('[data-lang-btn]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.langBtn === lang)));
    syncStageMeta();
    renderExplainerSVGs();
  }
  document.querySelectorAll('[data-lang-btn]').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.langBtn)));

  const tocBtn = document.getElementById('toc-toggle');
  tocBtn.addEventListener('click', () => {
    const off = document.body.classList.toggle('toc-off');
    tocBtn.setAttribute('aria-expanded', String(!off));
  });

  // TOC Scroll-Spy
  const tocLinks = [...document.querySelectorAll('.lsp-toc a[href^="#"]')];
  const spy = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const hash = `#${e.target.id}`;
      tocLinks.forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === hash ? 'true' : 'false'));
    }
  }, { rootMargin: '-18% 0px -68% 0px' });
  tocLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean).forEach(el => spy.observe(el));

  /* ========================================================================
     3. Live 16:9 Interactive Physics Canvas inside the Hero Band
     ======================================================================== */
  const simCanvas = document.getElementById('sim-canvas');
  const stageEl = document.getElementById('hc-stage');

  function syncStageMeta() {
    const sc = SCENES[state.sceneIdx];
    const zh = state.lang === 'zh';
    document.getElementById('stage-tag').textContent = zh ? sc.tagZh : sc.tagEn;
    document.getElementById('stage-title').textContent = zh ? sc.titleZh : sc.titleEn;
    document.getElementById('stage-badge').textContent = zh ? sc.badgeZh : sc.badgeEn;
    document.getElementById('stage-note').textContent = zh ? sc.noteZh : sc.noteEn;
    document.getElementById('scene-counter').textContent = `${state.sceneIdx + 1} / ${SCENES.length}`;
    document.getElementById('play-toggle').textContent = state.playing ? I18N[state.lang].btn_pause : I18N[state.lang].btn_play;
    document.getElementById('stage-readout').innerHTML = `
      <span>${zh ? sc.metricLblZh : sc.metricLblEn}: <strong>${state.steering ? sc.onMetric : sc.offMetric}</strong></span>
      <span>${zh ? 'PDE 残差' : 'PDE residual'}: <strong>${state.steering ? sc.onErr : sc.offErr}</strong></span>`;
  }

  function drawSimFrame() {
    const rect = simCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, rect.width);
    const h = Math.max(180, rect.height);
    if (simCanvas.width !== Math.round(w * dpr) || simCanvas.height !== Math.round(h * dpr)) {
      simCanvas.width = Math.round(w * dpr);
      simCanvas.height = Math.round(h * dpr);
    }
    const ctx = simCanvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Deep obsidian stage background with subtle technical grid
    ctx.fillStyle = '#090b0f';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,0.045)';
    ctx.lineWidth = 1;
    const step = 38;
    for (let x = step; x < w; x += step) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = step; y < h; y += step) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    const sc = SCENES[state.sceneIdx].id;
    const t = state.t;
    const steer = state.steering;

    if (sc === 'acoustic') {
      // Source on left, latent acoustic lens at x=0.44w, target focal spot at x=0.78w, y=0.52h
      const sx = w * 0.14, sy = h * 0.54;
      const fx = w * 0.77, fy = h * 0.52;
      const lx = w * 0.44;

      // Emitted wave arcs from left source
      for (let i = 0; i < 12; i++) {
        const r = ((i * 34 + t * 48) % (w * 0.34));
        const alpha = Math.max(0, 1 - r / (w * 0.34)) * 0.45;
        ctx.beginPath();
        ctx.arc(sx, sy, r, -0.95, 0.95);
        ctx.strokeStyle = `rgba(116, 198, 224, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Latent phase-lens strip
      ctx.save();
      ctx.strokeStyle = steer ? 'rgba(255, 184, 70, 0.72)' : 'rgba(255, 255, 255, 0.16)';
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(lx, h * 0.22); ctx.lineTo(lx, h * 0.84); ctx.stroke();
      ctx.restore();

      // Downstream field: coherent focusing onto target vs scattered diffraction
      if (steer) {
        for (let k = 0; k < 10; k++) {
          const prog = ((k * 0.1 + t * 0.22) % 1);
          const rad = (1 - prog) * (w * 0.33) + 8;
          ctx.beginPath();
          ctx.arc(fx, fy, rad, Math.PI - 0.75, Math.PI + 0.75);
          ctx.strokeStyle = `rgba(255, 184, 70, ${(prog * 0.65).toFixed(3)})`;
          ctx.lineWidth = 1.8;
          ctx.stroke();
        }
        const glow = ctx.createRadialGradient(fx, fy, 2, fx, fy, 58);
        glow.addColorStop(0, 'rgba(255, 184, 70, 0.85)');
        glow.addColorStop(0.4, 'rgba(255, 184, 70, 0.22)');
        glow.addColorStop(1, 'rgba(255, 184, 70, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(fx, fy, 58, 0, Math.PI * 2); ctx.fill();
      } else {
        for (let k = 0; k < 14; k++) {
          const r = ((k * 36 + t * 44) % (w * 0.56)) + 30;
          const a = Math.max(0, 1 - r / (w * 0.56)) * 0.28;
          ctx.beginPath();
          ctx.arc(lx, sy + Math.sin(k * 1.7) * 40, r, -1.1, 1.1);
          ctx.strokeStyle = `rgba(148, 168, 196, ${a.toFixed(3)})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
      }
      // Target crosshair ring
      ctx.strokeStyle = '#ffb846'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(fx, fy, 12, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#ffb846'; ctx.beginPath(); ctx.arc(fx, fy, 3, 0, Math.PI * 2); ctx.fill();
    } else if (sc === 'vortex') {
      // Cylinder obstacle & streamlines
      const cx = w * 0.27, cy = h * 0.54, R = Math.min(w, h) * 0.085;
      const lines = 15;
      for (let i = 0; i < lines; i++) {
        const y0 = h * (0.22 + (i / (lines - 1)) * 0.64);
        ctx.beginPath();
        for (let x = 0; x <= w; x += 6) {
          const dx = x - cx, dy = y0 - cy;
          const dist = Math.hypot(dx, dy);
          let y = y0;
          // Potential flow deflection around cylinder
          if (dist < R * 3.5) {
            const push = (R * R) / Math.max(dist, R * 0.85);
            y += Math.sign(dy || 1) * push * 0.65;
          }
          // Wake oscillation behind cylinder
          if (x > cx) {
            const wake = Math.exp(-Math.pow((y0 - cy) / (R * 2.1), 2));
            const decay = Math.min(1, (x - cx) / (w * 0.22));
            const amp = steer ? 5.5 : 34;
            y += Math.sin((x - cx) * 0.036 - t * 4.2 + i * 0.25) * amp * wake * decay;
          }
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const nearCenter = Math.abs(y0 - cy) < R * 1.9;
        ctx.strokeStyle = nearCenter
          ? (steer ? 'rgba(255, 184, 70, 0.78)' : 'rgba(232, 108, 92, 0.78)')
          : 'rgba(130, 178, 210, 0.34)';
        ctx.lineWidth = nearCenter ? 1.85 : 1.15;
        ctx.stroke();
      }
      // Obstacle cylinder
      ctx.fillStyle = '#1b1f28'; ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else {
      // Thermal plume routing around protected core
      const coreX = w * 0.56, coreY = h * 0.53, coreR = Math.min(w, h) * 0.11;
      const numParticles = 18;
      for (let i = 0; i < numParticles; i++) {
        const yBase = h * (0.34 + (i / (numParticles - 1)) * 0.38);
        ctx.beginPath();
        for (let x = w * 0.06; x <= w * 0.94; x += 6) {
          let y = yBase + Math.sin(x * 0.02 - t * 2.5 + i) * 6;
          if (steer) {
            const dx = x - coreX;
            const env = Math.exp(-(dx * dx) / (w * w * 0.032));
            const side = yBase < coreY ? -1 : 1;
            y += side * coreR * 1.65 * env;
          }
          if (x === w * 0.06) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = steer ? 'rgba(255, 184, 70, 0.58)' : 'rgba(238, 92, 74, 0.62)';
        ctx.lineWidth = 2.0;
        ctx.stroke();
      }
      // Protected core zone
      const coreGlow = ctx.createRadialGradient(coreX, coreY, 4, coreX, coreY, coreR * 1.45);
      coreGlow.addColorStop(0, steer ? 'rgba(74, 222, 128, 0.25)' : 'rgba(238, 92, 74, 0.35)');
      coreGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = coreGlow;
      ctx.beginPath(); ctx.arc(coreX, coreY, coreR * 1.45, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = steer ? '#4ade80' : '#ff6b5c';
      ctx.setLineDash([4, 4]); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(coreX, coreY, coreR, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  let rafId = null;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tick() {
    if (state.playing && !reducedMotion) state.t += 0.025;
    drawSimFrame();
    rafId = requestAnimationFrame(tick);
  }

  document.getElementById('steer-toggle').addEventListener('click', (e) => {
    state.steering = !state.steering;
    e.currentTarget.setAttribute('aria-pressed', String(state.steering));
    syncStageMeta();
  });
  document.getElementById('play-toggle').addEventListener('click', (e) => {
    state.playing = !state.playing;
    e.currentTarget.setAttribute('aria-pressed', String(!state.playing));
    syncStageMeta();
  });
  document.getElementById('scene-prev').addEventListener('click', () => {
    state.sceneIdx = (state.sceneIdx + SCENES.length - 1) % SCENES.length;
    syncStageMeta();
  });
  document.getElementById('scene-next').addEventListener('click', () => {
    state.sceneIdx = (state.sceneIdx + 1) % SCENES.length;
    syncStageMeta();
  });

  /* ========================================================================
     4. Section 3: Interactive Steering Gain SVG Explainers
     ======================================================================== */
  const DOM_CURVES = {
    acoustic: { peak: 92, optA: 0.65, driftScale: 1.0 },
    vortex:   { peak: 88, optA: 0.60, driftScale: 1.15 },
    thermal:  { peak: 94, optA: 0.70, driftScale: 0.9 }
  };

  function renderExplainerSVGs() {
    const dom = DOM_CURVES[state.domain];
    const a = state.alpha;
    const zh = state.lang === 'zh';
    const ink = cssVar('--ink'), muted = cssVar('--muted'), line = cssVar('--line'), line2 = cssVar('--line-2');
    const acc = cssVar('--accent'), accInk = cssVar('--accent-ink'), accSoft = cssVar('--accent-soft'), bg = cssVar('--bg');
    const halo = `paint-order:stroke;stroke:${bg};stroke-width:4px;stroke-linejoin:round;`;

    const evalObj = (x) => Math.min(97, 24 + (dom.peak - 24) * (1 - Math.exp(-4.2 * x)) - Math.max(0, x - 0.75) * 34);
    const evalRes = (x) => 8 + 12 * x + Math.pow(Math.max(0, x - 0.62), 2) * 290 * dom.driftScale;

    // Panel A: Objective (%) and Residual (x10^-3) vs alpha (0..1)
    const svgA = document.getElementById('tradeoff-svg');
    const W = 460, H = 265, pad = { l: 42, r: 22, t: 22, b: 34 };
    const mx = (x) => pad.l + x * (W - pad.l - pad.r);
    const my = (v) => pad.t + (1 - Math.min(100, v) / 100) * (H - pad.t - pad.b);

    const objPts = [], resPts = [];
    for (let x = 0; x <= 1.001; x += 0.05) {
      objPts.push(`${mx(x).toFixed(1)},${my(evalObj(x)).toFixed(1)}`);
      resPts.push(`${mx(x).toFixed(1)},${my(evalRes(x)).toFixed(1)}`);
    }
    const curObj = evalObj(a), curRes = evalRes(a);
    const cx = mx(a), cyObj = my(curObj), cyRes = my(curRes);

    svgA.innerHTML = `
      ${[0, 25, 50, 75, 100].map(v => `
        <line x1="${pad.l}" y1="${my(v)}" x2="${W - pad.r}" y2="${my(v)}" stroke="${line}" stroke-width="1"/>
        <text x="${pad.l - 7}" y="${my(v) + 4}" text-anchor="end" fill="${muted}" font-family="var(--font-mono)" font-size="10.5">${v}</text>
      `).join('')}
      ${[0, 0.25, 0.5, 0.75, 1.0].map(v => `
        <text x="${mx(v)}" y="${H - pad.b + 16}" text-anchor="middle" fill="${muted}" font-family="var(--font-mono)" font-size="10.5">${v.toFixed(2)}</text>
      `).join('')}
      <rect x="${mx(0.55)}" y="${pad.t}" width="${mx(0.75) - mx(0.55)}" height="${H - pad.t - pad.b}" fill="${accSoft}" opacity="0.7"/>
      <line x1="${pad.l}" y1="${H - pad.b}" x2="${W - pad.r}" y2="${H - pad.b}" stroke="${line2}"/>
      <line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${H - pad.b}" stroke="${line2}"/>
      <text x="${(pad.l + W - pad.r) / 2}" y="${H - 3}" text-anchor="middle" fill="${muted}" font-size="11">${zh ? '潜空间引导增益 α' : 'Latent steering gain α'}</text>

      <polyline points="${resPts.join(' ')}" fill="none" stroke="${muted}" stroke-width="1.6" stroke-dasharray="4 3"/>
      <polyline points="${objPts.join(' ')}" fill="none" stroke="${acc}" stroke-width="2.4" stroke-linecap="round"/>

      <line x1="${cx}" y1="${pad.t}" x2="${cx}" y2="${H - pad.b}" stroke="${ink}" stroke-dasharray="2 3" opacity="0.35"/>
      <circle cx="${cx}" cy="${cyObj}" r="5" fill="${acc}" stroke="${bg}" stroke-width="1.8"/>
      <circle cx="${cx}" cy="${cyRes}" r="4.2" fill="${muted}" stroke="${bg}" stroke-width="1.6"/>
      <text x="${a > 0.65 ? cx - 9 : cx + 9}" y="${Math.max(pad.t + 14, cyObj - 8)}" text-anchor="${a > 0.65 ? 'end' : 'start'}" fill="${accInk}" font-family="var(--font-mono)" font-size="11" font-weight="600" style="${halo}">${zh ? '达成度' : 'Score'} ${curObj.toFixed(1)}%</text>
      <text x="${a > 0.65 ? cx - 9 : cx + 9}" y="${Math.min(H - pad.b - 6, cyRes + 14)}" text-anchor="${a > 0.65 ? 'end' : 'start'}" fill="${muted}" font-family="var(--font-mono)" font-size="10.5" style="${halo}">${zh ? '残差' : 'Res'} ${(curRes / 1000).toFixed(3)}</text>
    `;

    document.getElementById('tradeoff-cap').innerHTML = zh
      ? `当前 <strong>α = ${a.toFixed(2)}</strong>：目标达成度 <strong>${curObj.toFixed(1)}%</strong>，PDE 残差 <strong>${(curRes / 1000).toFixed(3)}</strong>（阴影带为最佳平衡区间 0.55–0.75）。`
      : `At <strong>α = ${a.toFixed(2)}</strong>: target score reaches <strong>${curObj.toFixed(1)}%</strong> with PDE residual <strong>${(curRes / 1000).toFixed(3)}</strong> (shaded sweet spot: 0.55–0.75).`;

    // Panel B: 100-step rollout error comparison
    const svgB = document.getElementById('rollout-svg');
    const mxB = (s) => pad.l + (s / 100) * (W - pad.l - pad.r);
    const myB = (e) => pad.t + (1 - Math.min(0.4, e) / 0.4) * (H - pad.t - pad.b);
    const driftFactor = 1 + Math.pow(Math.max(0, a - 0.68), 2) * 18;
    const oursPts = [], naivePts = [];
    for (let s = 0; s <= 100; s += 5) {
      const eOurs = Math.min(0.39, (0.012 + 0.00055 * s) * driftFactor);
      const eNaive = Math.min(0.39, 0.02 + 0.0014 * s + 0.000018 * s * s);
      oursPts.push(`${mxB(s).toFixed(1)},${myB(eOurs).toFixed(1)}`);
      naivePts.push(`${mxB(s).toFixed(1)},${myB(eNaive).toFixed(1)}`);
    }
    const endOurs = Math.min(0.39, (0.012 + 0.055) * driftFactor);
    const endNaive = 0.34;
    const highDrift = endOurs > 0.30;
    const naiveLblY = highDrift ? myB(endNaive) + 17 : myB(endNaive) - 9;
    const oursLblY = highDrift
      ? (endOurs >= 0.36 ? myB(endOurs) + 15 : myB(endOurs) - 10)
      : (endOurs >= 0.10 ? myB(endOurs) + 17 : myB(endOurs) - 11);

    svgB.innerHTML = `
      ${[0, 0.1, 0.2, 0.3, 0.4].map(v => `
        <line x1="${pad.l}" y1="${myB(v)}" x2="${W - pad.r}" y2="${myB(v)}" stroke="${line}" stroke-width="1"/>
        <text x="${pad.l - 7}" y="${myB(v) + 4}" text-anchor="end" fill="${muted}" font-family="var(--font-mono)" font-size="10.5">${v.toFixed(1)}</text>
      `).join('')}
      ${[0, 25, 50, 75, 100].map(s => `
        <text x="${mxB(s)}" y="${H - pad.b + 16}" text-anchor="middle" fill="${muted}" font-family="var(--font-mono)" font-size="10.5">${s}</text>
      `).join('')}
      <line x1="${pad.l}" y1="${H - pad.b}" x2="${W - pad.r}" y2="${H - pad.b}" stroke="${line2}"/>
      <line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${H - pad.b}" stroke="${line2}"/>
      <text x="${(pad.l + W - pad.r) / 2}" y="${H - 3}" text-anchor="middle" fill="${muted}" font-size="11">${zh ? '自回归推演步数' : 'Autoregressive rollout step'}</text>

      <polyline points="${naivePts.join(' ')}" fill="none" stroke="${muted}" stroke-width="1.6" stroke-dasharray="4 3"/>
      <text x="${mxB(100) - 6}" y="${naiveLblY}" text-anchor="end" fill="${muted}" font-family="var(--font-mono)" font-size="10" style="${halo}">${zh ? '朴素像素引导' : 'Naive pixel steering'} (${endNaive.toFixed(2)})</text>

      <polyline points="${oursPts.join(' ')}" fill="none" stroke="${acc}" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="${mxB(100)}" cy="${myB(endOurs)}" r="4.8" fill="${acc}" stroke="${bg}" stroke-width="1.8"/>
      <text x="${mxB(100) - 8}" y="${oursLblY}" text-anchor="end" fill="${accInk}" font-family="var(--font-mono)" font-size="10.5" font-weight="600" style="${halo}">${zh ? '潜空间引导' : 'Latent steering'} (${endOurs.toFixed(2)})</text>
    `;

    document.getElementById('rollout-cap').innerHTML = zh
      ? `第 100 步累计能量误差 <strong>${endOurs.toFixed(3)}</strong>（朴素像素空间投影为 ${endNaive.toFixed(2)}）；当 α &gt; 0.80 时高阶模态开始发散。`
      : `Step-100 cumulative energy error holds at <strong>${endOurs.toFixed(3)}</strong> vs. ${endNaive.toFixed(2)} for pixel-space forcing; over-steering above α = 0.80 induces drift.`;
  }

  document.querySelectorAll('#domain-tabs button').forEach(btn => {
    btn.addEventListener('click', () => {
      state.domain = btn.dataset.dom;
      document.querySelectorAll('#domain-tabs button').forEach(b => b.setAttribute('aria-selected', String(b === btn)));
      renderExplainerSVGs();
    });
  });

  const alphaSlider = document.getElementById('alpha-slider');
  const alphaOut = document.getElementById('alpha-out');
  alphaSlider.addEventListener('input', () => {
    state.alpha = Number(alphaSlider.value) / 100;
    alphaOut.textContent = state.alpha.toFixed(2);
    renderExplainerSVGs();
  });

  document.getElementById('copy-bib').addEventListener('click', async (e) => {
    try { await navigator.clipboard.writeText(document.getElementById('bib-code').textContent); } catch {}
    const btn = e.currentTarget;
    btn.textContent = state.lang === 'zh' ? '已复制 ✓' : 'Copied ✓';
    setTimeout(() => { btn.textContent = 'Copy'; }, 1600);
  });

  syncStageMeta();
  renderExplainerSVGs();
  tick();
})();
