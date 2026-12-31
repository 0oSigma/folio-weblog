(() => {
  'use strict';

  /* ========================================================================
     1. Data Model (Illustrative benchmark dataset for hairline-web)
     ======================================================================== */
  const AGENTS = [
    {
      id: 'opus', name: 'Claude Opus 4.6', harness: '8h · 46 commits', colorVar: '--s3',
      speedup: 3.48, mfu: 79.4, efficiency: 2.18, cost: '$15.90', pass: '16 / 16', status: 'Verified',
      // [hour, speedup] monotonic best-so-far
      trace: [[0,1.0],[0.35,1.24],[0.85,1.66],[1.4,1.72],[2.1,2.34],[3.0,2.42],[4.2,3.06],[5.6,3.18],[6.7,3.41],[8.0,3.48]]
    },
    {
      id: 'gemini', name: 'Gemini 3.1 Pro', harness: '8h · 52 commits', colorVar: '--s1',
      speedup: 3.21, mfu: 74.8, efficiency: 2.94, cost: '$10.90', pass: '16 / 16', status: 'Verified',
      trace: [[0,1.0],[0.4,1.31],[1.1,1.78],[2.0,2.14],[2.9,2.52],[4.1,2.78],[5.4,3.04],[6.9,3.16],[8.0,3.21]]
    },
    {
      id: 'codex', name: 'GPT-5.3 Codex', harness: '8h · 39 commits', colorVar: '--s2',
      speedup: 2.96, mfu: 70.2, efficiency: 2.12, cost: '$13.95', pass: '15 / 16', status: 'Verified',
      trace: [[0,1.0],[0.5,1.28],[1.3,1.62],[2.3,1.98],[3.5,2.44],[4.8,2.68],[6.1,2.87],[7.3,2.96],[8.0,2.96]]
    },
    {
      id: 'deepseek', name: 'DeepSeek-R2', harness: '8h · 61 commits', colorVar: '--s4',
      speedup: 2.64, mfu: 63.5, efficiency: 3.88, cost: '$6.80', pass: '15 / 16', status: 'Verified',
      trace: [[0,1.0],[0.45,1.19],[1.4,1.52],[2.6,1.89],[3.9,2.21],[5.2,2.46],[6.8,2.61],[8.0,2.64]]
    },
    {
      id: 'qwen', name: 'Qwen3-Coder', harness: '8h · 48 commits', colorVar: '--s6',
      speedup: 2.38, mfu: 57.9, efficiency: 3.66, cost: '$6.50', pass: '14 / 16', status: 'Provisional',
      trace: [[0,1.0],[0.6,1.16],[1.6,1.44],[2.8,1.76],[4.4,2.08],[6.0,2.29],[7.4,2.38],[8.0,2.38]]
    },
    {
      id: 'stock', name: 'torch.compile (Stock)', harness: 'Inductor max-autotune', colorVar: '--s-base',
      speedup: 1.00, mfu: 34.2, efficiency: 0.00, cost: '$0.00', pass: '16 / 16', status: 'Baseline',
      trace: [[0,1.0],[8.0,1.0]]
    }
  ];

  const MILESTONES = [
    {
      idx: 1, t: 0.85, y: 1.66,
      title: 'Vectorized 128-bit loads & coalesced layout',
      desc: 'Replaced scalar FP16 element loads with float4 / uint4 vectorized memory transactions and aligned head-dimension strides to 128B cache lines, cutting global load replay stalls by 54%.',
      metrics: 'Elapsed: 0.85h · Speedup: 1.00× → 1.66× · L2 hit rate: 41% → 69%'
    },
    {
      idx: 2, t: 2.10, y: 2.34,
      title: 'Swizzled shared-memory tiling with cp.async double buffering',
      desc: 'Introduced XOR-swizzled SMEM tiles (eliminating 8-way bank conflicts) and overlapped K/V global prefetch with MMA instructions through a 3-stage asynchronous pipeline.',
      metrics: 'Elapsed: 2.10h · Speedup: 1.66× → 2.34× · Tensor MFU: 48.2% → 62.7%'
    },
    {
      idx: 3, t: 4.20, y: 3.06,
      title: 'Warp-specialized TMA producer / consumer split',
      desc: 'Dedicates 1 producer warp group exclusively to Blackwell TMA bulk tensor copies while 2 consumer warp groups sustain continuous wgmma / tcgen05 issue without barrier bubbles.',
      metrics: 'Elapsed: 4.20h · Speedup: 2.34× → 3.06× · Warp stall (short scoreboard): −68%'
    },
    {
      idx: 4, t: 6.70, y: 3.41,
      title: 'Fused online-softmax rescale & register pressure cap',
      desc: 'Fused log2-domain online softmax rescaling directly into MMA accumulators and tuned __launch_bounds__(256, 2) to eliminate local-memory register spills across all 16 shapes.',
      metrics: 'Elapsed: 6.70h · Speedup: 3.06× → 3.41× · Local spills: 148 B → 0 B'
    },
    {
      idx: 5, t: 8.00, y: 3.48,
      title: 'Persistent CTA scheduling & L2 swizzle tile order',
      desc: 'Switched to persistent thread blocks with Hilbert-order CTA swizzling to maximize L2 reuse across adjacent output tiles on ragged decode and MoE grouped GEMM shapes.',
      metrics: 'Elapsed: 8.00h · Final Geo-Mean: 3.48× · Peak MFU: 79.4%'
    }
  ];

  const WORKLOADS = [
    { name: 'FlashAttn-3 Decode (GQA)', shape: 'B=64, S=8192, H=32/8, D=128', cat: 'Attention', scores: [3.92, 3.64, 3.28, 2.88, 2.52], mfu: '81.2%', latency: '0.41 ms', diff: `// Split-KV persistent warp-specialized decode\n#pragma unroll\nfor (int stage = 0; stage < 3; ++stage) {\n  tma_load_async(smem_k[stage], gmem_k, bar[stage]);\n  tcgen05_mma_f16(acc, frag_q, smem_k[(stage + 2) % 3]);\n}` },
    { name: 'Sliding-Window Prefill', shape: 'B=8, S=16384, W=4096, D=128', cat: 'Attention', scores: [3.41, 3.55, 3.02, 2.61, 2.41], mfu: '78.6%', latency: '2.18 ms', diff: `// Skip masked diagonal blocks at CTA scheduler level\nconst int k_start = max(0, q_block - WINDOW_BLOCKS);\nif (k_idx < k_start) continue; // zero wasted TMA issue` },
    { name: 'MLA Compressed KV Attn', shape: 'B=32, S=4096, dc=512, dr=64', cat: 'Attention', scores: [4.18, 3.72, 3.31, 3.12, 2.69], mfu: '76.4%', latency: '0.67 ms', diff: `// Absorb W_UK projection into Q before attention score\nfloat4 q_abs = matvec_tile_smem(q_nope, w_uk_tile);\n// Cuts KV HBM traffic by 4.1x during decode` },
    { name: 'Sparse Block-TopK Attn', shape: 'B=16, S=32768, TopK=64', cat: 'Attention', scores: [3.15, 2.98, 2.84, 2.49, 2.28], mfu: '69.8%', latency: '1.34 ms', diff: `// Compact active block indices in shared memory\n__shared__ uint16_t active_idx[64];\n// Warp-level prefix scan eliminates branch divergence` },
    { name: 'Grouped MoE GEMM (FP8)', shape: 'E=64, Top2, M=4096, K=4096', cat: 'GEMM / MoE', scores: [3.84, 3.49, 3.22, 2.94, 2.62], mfu: '82.1%', latency: '0.88 ms', diff: `// Dynamic persistent tile scheduler across variable-M experts\nwhile (tile_id = atomicAdd(&sched_ctr, 1) < total_tiles) {\n  int expert = binary_search_prefix(expert_offsets, tile_id);\n  run_fp8_wgmma_tile(expert, tile_id);\n}` },
    { name: 'FP4 Block-Scaled GEMM', shape: 'M=8192, N=8192, K=8192', cat: 'GEMM / MoE', scores: [3.62, 3.44, 3.18, 2.71, 2.35], mfu: '84.0%', latency: '1.12 ms', diff: `// Fuse E4M3 micro-scaling factors inside MMA epilogue\n__nv_fp8_e4m3 scale = smem_scales[k_tile];\nacc = fma_scaled_nvfp4(a_frag, b_frag, scale, acc);` },
    { name: 'Fused SwiGLU + Quantize', shape: 'M=8192, H=14336, FP8 out', cat: 'GEMM / MoE', scores: [3.29, 3.05, 2.89, 2.54, 2.31], mfu: '73.5%', latency: '0.52 ms', diff: `// Single-pass gate*silu(up) + per-token absmax reduction\nfloat val = up * (gate / (1.0f + __expf(-gate)));\nfloat amax = warp_reduce_max(fabsf(val));` },
    { name: 'AllToAll Dispatch + Permute', shape: 'T=16384, E=64, D=4096', cat: 'GEMM / MoE', scores: [2.88, 2.74, 2.65, 2.42, 2.19], mfu: '64.2%', latency: '0.39 ms', diff: `// Coalesced 128B vectorized token scatter using warp ballot\nuint4 pkt = reinterpret_cast<const uint4*>(src)[tid];\nreinterpret_cast<uint4*>(dst_expert)[out_tid] = pkt;` },
    { name: 'PME Electrostatics Grid', shape: '128³ FFT grid, 94k atoms', cat: 'MD / Physics', scores: [4.26, 3.89, 3.45, 2.91, 2.54], mfu: '71.4%', latency: '0.61 ms', diff: `// Warp-aggregated B-spline charge spreading in SMEM\n// Reduces global atomicAdd contention by 11.4x\natomicAdd_block(&smem_grid[local_idx], q * w_xyz);` },
    { name: 'Nonbonded Neighbor-List', shape: '94k atoms, cutoff 1.2nm', cat: 'MD / Physics', scores: [3.74, 3.42, 3.16, 2.78, 2.48], mfu: '74.1%', latency: '0.73 ms', diff: `// 32x32 warp-tile interaction matrix using __shfl_sync\nfloat4 pos_j = __shfl_sync(0xffffffff, pos_i, lane_j);\nfloat r2 = dist2_pbc(pos_i, pos_j, box_inv);` },
    { name: 'RBFE Alchemical Softcore', shape: '68k atoms, λ-coupled', cat: 'MD / Physics', scores: [3.51, 3.18, 2.94, 2.62, 2.34], mfu: '68.9%', latency: '0.94 ms', diff: `// Branchless fast-math rsqrt + dual-topology register reuse\nfloat inv_r = __frsqrt_rn(r2 + alpha_softcore);\nforce += lj_coulomb_deriv(inv_r, lambda_elec);` },
    { name: '3D Stencil Jacobi (27-pt)', shape: '512×512×256 FP32', cat: 'MD / Physics', scores: [2.94, 3.08, 2.76, 2.44, 2.21], mfu: '77.8%', latency: '1.05 ms', diff: `// 2.5D Z-streaming register queue (prev, curr, next slices)\n// Cuts DRAM read amplification from 27x down to 1.08x` },
    { name: 'Mamba-2 SSD Chunk Scan', shape: 'B=16, L=8192, D=2048, N=128', cat: 'Scan / Norms', scores: [3.68, 3.31, 3.09, 2.74, 2.45], mfu: '75.2%', latency: '0.84 ms', diff: `// Chunkwise intra-block Tensor Core matmul + warp prefix scan\n// Eliminates intermediate HBM materialization of chunk states` },
    { name: 'Fused RMSNorm + RoPE + KV', shape: 'B=64, S=4096, D=128', cat: 'Scan / Norms', scores: [3.34, 3.19, 2.92, 2.68, 2.42], mfu: '70.5%', latency: '0.19 ms', diff: `// Single kernel reads hidden states once from GDDR7\n// Writes rotated K/V directly into paged KV-cache blocks` },
    { name: 'Fused Cross-Entropy Loss', shape: 'B=32768, V=128256', cat: 'Scan / Norms', scores: [3.22, 2.94, 2.81, 2.55, 2.30], mfu: '67.4%', latency: '1.62 ms', diff: `// Online chunked log-sum-exp over vocab without materializing logits\n// Peak memory reduced from 16.8 GB to 0.42 GB` },
    { name: 'Radix Top-P / Min-P Sample', shape: 'B=256, V=128256', cat: 'Scan / Norms', scores: [2.81, 2.66, 2.51, 2.26, 2.09], mfu: '61.0%', latency: '0.14 ms', diff: `// 2-pass 11-bit histogram in SMEM + early-exit cumulative pivot\n// Avoids full vocabulary sort on 99.4% of decoding steps` }
  ];

  const ROOFLINE_STAGES = [
    {
      name: '1. Unfused PyTorch', ai: 11, tflops: 19.2,
      caption: '<strong>Stage 1 (Unfused):</strong> Repeated HBM round-trips for QKᵀ, softmax, and dropout trap the kernel deep on the 1.79 TB/s memory slope (11 FLOP/B → 19.2 TFLOP/s, 9.2% MFU).'
    },
    {
      name: '2. Tiled SMEM', ai: 48, tflops: 84.0,
      caption: '<strong>Stage 2 (Swizzled SMEM Tiling):</strong> Keeping tiles resident in shared memory raises arithmetic intensity 4.4× to 48 FLOP/B, climbing smoothly up the memory roof (84.0 TFLOP/s).'
    },
    {
      name: '3. Async TMA', ai: 138, tflops: 146.5,
      caption: '<strong>Stage 3 (Async TMA Pipeline):</strong> Crossing the Blackwell ridge point (~116 FLOP/B) shifts the bottleneck from DRAM bandwidth to Tensor Core issue throughput (146.5 TFLOP/s, 70% MFU).'
    },
    {
      name: '4. Warp-Specialized', ai: 210, tflops: 166.2,
      caption: '<strong>Stage 4 (Warp-Specialized + Fused Epilogue):</strong> Eliminating register spills and producer/consumer barriers reaches 166.2 TFLOP/s — 79.4% of peak Blackwell FP16 Tensor Core ceiling.'
    }
  ];

  /* ========================================================================
     2. Bilingual Copy Dictionary (EN / 中文)
     ======================================================================== */
  const I18N = {
    en: {
      nav_overview: 'Overview', nav_leaderboard: 'Leaderboard', nav_trajectories: 'Trajectories',
      nav_explainer: 'Explainer', nav_matrix: 'Matrix', nav_reproduce: 'Reproduce',
      hero_eyebrow: 'TECHNICAL SHOWCASE · HAIRLINE-WEB SKILL DEMO',
      hero_question: 'Can autonomous coding agents saturate Blackwell Tensor Cores from scratch?',
      hero_dek: 'We benchmark six frontier coding agents on 16 real-world CUDA kernels under an 8-hour hardware-in-the-loop budget on a single RTX 5090 — measuring end-to-end speedup, Tensor Core MFU, and verification efficiency.',
      hero_authors: 'Systems & Kernel Optimization Group · Illustrative Benchmark Suite',
      hero_date: 'December 2026',
      cta_leaderboard: 'Explore Leaderboard', cta_trajectories: 'Inspect Trajectories',
      cta_explainer: 'Roofline Lab', cta_reproduce: 'Reproduce',
      kpi_speedup_label: 'Peak geo-mean speedup', kpi_mfu_label: 'Peak Tensor Core MFU',
      kpi_tasks_label: 'Verified CUDA workloads', kpi_budget_label: 'Wall-clock budget per agent',
      toc_title: 'Contents', toc_tldr: 'TL;DR', toc_leaderboard: 'Leaderboard',
      toc_trajectories: 'Agent Trajectories', toc_explainer: 'Roofline & Loop',
      toc_matrix: 'Workload Matrix', toc_reproduce: 'Reproduce & Cite',
      sec0_title: 'Why autonomous kernel engineering is an infra stress test',
      tldr_body: '<strong>Long-horizon coding agents already rival senior GPU engineers on isolated CUDA kernels — provided the verifier loop is fast and faithful.</strong> Across 16 held-out Blackwell workloads, the leading agent reaches a <strong>3.48×</strong> geometric-mean speedup (<strong>79.4%</strong> peak MFU) over PyTorch <code>torch.compile</code>, yet spends <strong>61%</strong> of its wall-clock budget waiting on compilation and profiling unless incremental verification is enabled.',
      intro_p1: 'Modern GPU optimization sits at the intersection of micro-architectural reasoning and relentless empirical search. Moving a fused attention or MoE dispatch kernel from 34% to 79% Tensor Core utilization requires coordinating register pressure, shared-memory bank conflicts, asynchronous TMA loads, and warp specialization — none of which can be verified from static source inspection alone.',
      intro_p2: 'Unlike one-shot code generation benchmarks, <strong>WarpCraft</strong> gives each agent a clean sandbox container, an isolated RTX 5090, Nsight Compute counters, and a strict 8-hour wall-clock budget. Every submitted patch must pass randomized FP16/BF16 numerical tolerances before timing is recorded.',
      pillar1_t: 'Hardware-in-the-Loop', pillar1_d: 'Agents compile with <code>nvcc</code>, inspect SASS &amp; stall counters, and iterate autonomously on real Blackwell silicon.',
      pillar2_t: 'Strict Numerical Oracles', pillar2_d: 'Hidden adversarial shapes, non-aligned strides, and deterministic bit-budget checks block silent precision drift.',
      pillar3_t: '8-Hour Open Horizon', pillar3_d: 'No hand-crafted search templates or prompt scaffolds — measuring genuine long-horizon systems reasoning.',
      sec1_title: 'Overall leaderboard', sec1_sub: 'Geometric-mean performance across all 16 held-out RTX 5090 workloads. Switch metric views to inspect compute saturation and API efficiency.',
      tab_speedup: 'Speedup (×)', tab_mfu: 'Peak MFU (%)', tab_efficiency: 'Gain / $10',
      lb_caption: '<strong>Figure 1.</strong> All agents run identically packaged Docker environments with zero internet access and locked clocks (RTX 5090 · CUDA 13.1). Hover any bar for full pass-rate and token-cost breakdown.',
      sec2_title: 'How agents discover speedups over 8 hours', sec2_sub: 'Toggle series to isolate agents, hover anywhere on the plot for synchronized timestamps, or click numbered pins to inspect breakthrough kernel commits.',
      btn_expand: 'Expand View',
      traj_caption: '<strong>Figure 2.</strong> Best-so-far geometric-mean speedup on the 16-workload suite plotted against elapsed wall-clock hours. Dotted plateaus indicate extended compilation, profiler triage, or failed correctness regressions.',
      sec3_title: 'Roofline climbing & the speed of verification',
      sec3_intro: 'Two bottlenecks govern whether an autonomous agent breaks past the 2× plateau: physically migrating the kernel up the Blackwell roofline, and shrinking verifier latency so more hypotheses survive per GPU-hour. Step through the kernel stages or drag the verification latency slider below.',
      slider_label: 'Verifier latency',
      finding_quote: '<strong>Key Finding — The loop runs at the speed of verification.</strong> Cutting per-candidate compile + check turnaround from 120s to 18s multiplies accepted kernel discoveries by <strong>4.6×</strong> without changing the underlying model weights.',
      sec4_title: 'Workload score matrix', sec4_sub: 'Click any workload row to open its kernel trace, roofline counters, and winning optimization diff.',
      ms_prev: '← Previous', ms_next: 'Next →',
      st_0: '1. Unfused PyTorch', st_1: '2. Tiled SMEM', st_2: '3. Async TMA', st_3: '4. Warp-Specialized',
      panel_a_k: 'Panel A · Blackwell Roofline', panel_a_t: 'Operating point climbs from memory-bound to Tensor Core ceiling',
      panel_b_k: 'Panel B · Verification Accounting', panel_b_t: 'Valid mutations discovered in an 8-hour window',
      cat_all: 'All', search_ph: 'Filter workloads...',
      sec5_title: 'Run the harness & cite',
      apx1_q: 'Appendix A · Hardware environment & clock locking protocol',
      apx2_q: 'Appendix B · Numerical verification & anti-cheating checks',
      footer_note: 'Illustrative demo generated to test the <code>hairline-web</code> skill',
      back_top: 'Back to top ↑'
    },
    zh: {
      nav_overview: '概览', nav_leaderboard: '总榜', nav_trajectories: '演化轨迹',
      nav_explainer: '原理交互', nav_matrix: '算子矩阵', nav_reproduce: '复现与引用',
      hero_eyebrow: '技术报告示例 · HAIRLINE-WEB SKILL 实测',
      hero_question: '自主编程智能体能否从零写满 Blackwell Tensor Core？',
      hero_dek: '我们在单张 RTX 5090 上对六大前沿 Coding Agent 开展 8 小时真实硬件闭环评测，覆盖 16 个生产级 CUDA 算子，系统度量端到端加速比、Tensor Core MFU 与验证闭环效率。',
      hero_authors: '系统与算子优化研究组 · 示例评测基准套件',
      hero_date: '2026 年 12 月',
      cta_leaderboard: '查看总榜', cta_trajectories: '探索优化轨迹',
      cta_explainer: 'Roofline 交互实验', cta_reproduce: '本地复现',
      kpi_speedup_label: '最高几何平均加速比', kpi_mfu_label: '峰值 Tensor Core MFU',
      kpi_tasks_label: '通过数值校验算子', kpi_budget_label: '单 Agent 墙钟预算',
      toc_title: '目录', toc_tldr: '核心摘要', toc_leaderboard: '综合总榜',
      toc_trajectories: '8 小时优化轨迹', toc_explainer: 'Roofline 与验证闭环',
      toc_matrix: '16 算子明细矩阵', toc_reproduce: '复现与引用',
      sec0_title: '为什么自主算子优化是对 AI 基础设施的终极压测',
      tldr_body: '<strong>长周期编程智能体在独立 CUDA 算子上已逼近资深 GPU 工程师水准——前提是验证闭环足够快且足够严谨。</strong>在 16 个 Blackwell 留出算子上，领先 Agent 相对 PyTorch <code>torch.compile</code> 取得 <strong>3.48×</strong> 几何平均加速（峰值 MFU <strong>79.4%</strong>）；但若未启用增量验证，其 <strong>61%</strong> 的墙钟时间都会消耗在编译与性能采集等待上。',
      intro_p1: '现代 GPU 算子优化位于微架构推理与高强度实证搜索的交汇点。将融合注意力或 MoE 分发算子从 34% 推升至 79% Tensor Core 利用率，必须协同处理寄存器压力、共享内存 Bank Conflict、异步 TMA 搬运与 Warp 特化——仅凭静态代码审查无法验证其中任何一步。',
      intro_p2: '与一次性代码生成榜单不同，<strong>WarpCraft</strong> 为每个智能体提供干净的隔离容器、独占 RTX 5090、Nsight Compute 硬件计数器与严格的 8 小时墙钟预算。每次提交都必须先通过随机 FP16/BF16 对抗精度校验，成绩才会被记入轨迹。',
      pillar1_t: '真实硬件闭环', pillar1_d: '智能体直接调用 <code>nvcc</code> 编译、解析 SASS 与停顿计数器，在真实 Blackwell 芯片上自主迭代。',
      pillar2_t: '严格数值预言机', pillar2_d: '隐藏非对齐张量形状、对抗分布与确定性误差上限，彻底拦截静默精度漂移。',
      pillar3_t: '8 小时开放视野', pillar3_d: '不预设搜索模板与脚手架约束，真实评估长程系统工程与性能调试能力。',
      sec1_title: '综合性能总榜', sec1_sub: '16 个 RTX 5090 留出算子的几何平均表现。点击分段控制器切换加速比、算力饱和度与单位成本收益视图。',
      tab_speedup: '加速比 (×)', tab_mfu: '峰值 MFU (%)', tab_efficiency: '每 $10 收益',
      lb_caption: '<strong>图 1.</strong> 所有智能体运行在完全一致的离线 Docker 环境中并锁定 GPU 频率（RTX 5090 · CUDA 13.1）。',
      sec2_title: '智能体如何在 8 小时内持续发掘加速', sec2_sub: '点击图例可开关或隔离单条曲线，悬停任意时刻查看同步对比，点击曲线上的编号锚点即可拆解关键优化提交。',
      btn_expand: '放大查看',
      traj_caption: '<strong>图 2.</strong> 16 个算子套件的迄今最佳几何平均加速比随墙钟时间变化曲线。平台期通常对应编译等待、Profiler 诊断或精度回退排查。',
      sec3_title: '爬升 Roofline 与验证闭环的速度极限',
      sec3_intro: '决定智能体能否突破 2× 平台期的两大核心瓶颈：一是物理层面沿 Blackwell Roofline 爬升至算力天花板，二是压缩单次验证延迟以提升单位 GPU 小时的有效假设吞吐。点击下方阶段按钮或拖动验证延迟滑块实时观察变化。',
      slider_label: '单次验证延迟',
      finding_quote: '<strong>核心发现 — 自我改进的速度由验证闭环决定。</strong>在不改动任何模型权重的前提下，将单次编译与校验耗时从 120s 压缩至 18s，8 小时内发现的有效算子优化数量跃升 <strong>4.6×</strong>。',
      sec4_title: '逐算子成绩矩阵', sec4_sub: '点击任意算子行即可打开模态追踪视图，查看 Roofline 指标与获胜 CUDA 优化片段。',
      ms_prev: '← 上一里程碑', ms_next: '下一里程碑 →',
      st_0: '1. 未融合基线', st_1: '2. SMEM 分块', st_2: '3. 异步 TMA', st_3: '4. Warp 特化',
      panel_a_k: '图 A · Blackwell Roofline 模型', panel_a_t: '工作点从访存受限爬升至 Tensor Core 算力天花板',
      panel_b_k: '图 B · 验证吞吐核算', panel_b_t: '8 小时墙钟窗口内发现的有效算子优化数',
      cat_all: '全部', search_ph: '搜索算子名称或维度…',
      sec5_title: '复现实验与引用',
      apx1_q: '附录 A · 硬件环境与锁频测试协议',
      apx2_q: '附录 B · 数值精度校验与防作弊机制',
      footer_note: '用于实测 <code>hairline-web</code> skill 视觉与交互效果的示例页面',
      back_top: '返回顶部 ↑'
    }
  };

  /* ========================================================================
     3. Helpers & State
     ======================================================================== */
  const state = {
    lang: 'en',
    metric: 'speedup',
    visibleAgents: new Set(AGENTS.map(a => a.id)),
    hoverAgent: null,
    activeMilestone: 0,
    roofStage: 0,
    verifSec: 24,
    category: 'all',
    search: ''
  };

  const cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  /* ========================================================================
     4. Top Chrome: Scroll Border, Preset Dots, Theme Toggle, Language Toggle
     ======================================================================== */
  const topNav = document.getElementById('top-nav');
  const syncNavScroll = () => topNav.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', syncNavScroll, { passive: true });
  syncNavScroll();

  document.querySelectorAll('[data-preset-btn]').forEach(btn => {
    btn.addEventListener('click', () => {
      const preset = btn.dataset.presetBtn;
      document.documentElement.setAttribute('data-preset', preset);
      document.querySelectorAll('[data-preset-btn]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      redrawVisuals();
    });
  });

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', 'dark');
    redrawVisuals();
  });

  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (!dict[key]) return;
      if (el.tagName === 'A' && el.querySelector('svg')) {
        const svg = el.querySelector('svg');
        el.textContent = dict[key] + ' ';
        el.appendChild(svg);
      } else {
        el.innerHTML = dict[key];
      }
    });
    document.querySelectorAll('[data-lang-btn]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.langBtn === lang)));
    const searchEl = document.getElementById('matrix-search');
    if (searchEl && dict.search_ph) searchEl.placeholder = dict.search_ph;
    renderLeaderboard();
    renderMatrix();
    renderVerifSVG();
  }

  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.langBtn));
  });

  /* ========================================================================
     5. Sticky TOC Scroll-Spy & Reveal Choreography
     ======================================================================== */
  const tocLinks = [...document.querySelectorAll('.ae-toc a[href^="#"]')];
  const tocTargets = tocLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const hash = `#${entry.target.id}`;
      tocLinks.forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === hash ? 'true' : 'false'));
    }
  }, { rootMargin: '-18% 0px -68% 0px' });
  tocTargets.forEach(el => spy.observe(el));

  const revealObs = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        revealObs.unobserve(entry.target);
      }
    }
  }, { rootMargin: '140px 0px 140px 0px', threshold: 0 });
  document.querySelectorAll('.ae-reveal').forEach(el => revealObs.observe(el));
  const revealHash = () => {
    if (!location.hash) return;
    const t = document.querySelector(location.hash);
    if (t) t.classList.add('is-in');
  };
  window.addEventListener('hashchange', revealHash);
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', () => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) t.classList.add('is-in');
  }));

  /* ========================================================================
     6. Chapter 01: Leaderboard Bars + Model Cards
     ======================================================================== */
  const METRIC_META = {
    speedup: {
      max: 4.0, ref: 1.0, refLabel: 'Baseline (1.00×)',
      axis: 'Geometric-mean speedup over PyTorch Eager + torch.compile (higher is better)',
      ticks: ['0×', '1×', '2×', '3×', '4×'],
      fmt: (v) => `${v.toFixed(2)}×`,
      unit: '×',
      sub: (a) => a.id === 'stock' ? 'baseline' : `+${((a.speedup - 1) * 100).toFixed(0)}%`
    },
    mfu: {
      max: 100, ref: 34.2, refLabel: 'Stock MFU (34.2%)',
      axis: 'Peak Blackwell FP16/FP8 Tensor Core Model FLOPs Utilization (higher is better)',
      ticks: ['0%', '25%', '50%', '75%', '100%'],
      fmt: (v) => `${v.toFixed(1)}%`,
      unit: '%',
      sub: (a) => `${a.speedup.toFixed(2)}× speed`
    },
    efficiency: {
      max: 4.5, ref: 0, refLabel: 'Zero-cost baseline',
      axis: 'Speedup gain achieved per $10 of agent API token spend (higher is better)',
      ticks: ['0', '1.1', '2.2', '3.4', '4.5'],
      fmt: (v) => v === 0 ? '—' : `${v.toFixed(2)}`,
      unit: '/$10',
      sub: (a) => a.cost
    }
  };

  function renderLeaderboard() {
    const m = METRIC_META[state.metric];
    const sorted = [...AGENTS].sort((a, b) => b[state.metric] - a[state.metric]);

    document.getElementById('lb-axis-label').textContent = m.axis;
    document.getElementById('lb-ref-label').textContent = m.refLabel;
    const refLine = document.getElementById('lb-ref-line');
    refLine.style.display = m.ref > 0 ? 'block' : 'none';
    refLine.style.left = `${(m.ref / m.max) * 100}%`;

    const barsEl = document.getElementById('lb-bars');
    barsEl.innerHTML = sorted.map((a, idx) => {
      const val = a[state.metric];
      const pct = Math.max(0, Math.min(100, (val / m.max) * 100));
      return `
        <li class="score-row ${idx === 0 ? 'is-top' : ''}" style="--series: var(${a.colorVar}); --pct: ${pct.toFixed(1)}%;">
          <div class="score-name">
            <span class="series-dot" aria-hidden="true"></span>
            <div><b>${a.name}</b><small>${a.harness}</small></div>
          </div>
          <div class="score-track">
            <div class="score-fill"></div>
            <span class="score-val">${m.fmt(val)}<small>${m.sub(a)}</small></span>
          </div>
        </li>`;
    }).join('');

    document.getElementById('lb-ticks').innerHTML = m.ticks.map((t, i) => {
      const pos = (i / (m.ticks.length - 1)) * 100;
      return `<span style="--t:${pos}%">${t}</span>`;
    }).join('');

    // Top 4 non-baseline cards (RSIBench pattern)
    const top4 = sorted.filter(a => a.id !== 'stock').slice(0, 4);
    const isZh = state.lang === 'zh';
    document.getElementById('model-cards').innerHTML = top4.map((a, idx) => {
      const mainVal = state.metric === 'speedup' ? a.speedup.toFixed(2)
                    : state.metric === 'mfu' ? a.mfu.toFixed(1)
                    : a.efficiency.toFixed(2);
      const statusLabel = isZh ? (a.status === 'Verified' ? '已校验' : '待复核') : a.status;
      return `
        <article class="model-card" style="--series: var(${a.colorVar});">
          <div class="mc-top">
            <span class="series-dot" aria-hidden="true"></span>
            <h3>${a.name}</h3>
            <span class="mc-rank">#${idx + 1}</span>
          </div>
          <div class="mc-vals">
            <strong class="mc-big">${mainVal}<small>${m.unit}</small></strong>
            <div class="mc-sec">${a.cost}<span>${isZh ? 'API 成本' : 'API spend'}</span></div>
          </div>
          <div class="mc-foot">
            <span>${isZh ? '通过' : 'Pass'} ${a.pass}</span>
            <span class="mc-status">${statusLabel}</span>
          </div>
        </article>`;
    }).join('');
  }

  document.querySelectorAll('[data-lb-metric]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.metric = btn.dataset.lbMetric;
      document.querySelectorAll('[data-lb-metric]').forEach(b => b.setAttribute('aria-selected', String(b === btn)));
      renderLeaderboard();
    });
  });

  /* ========================================================================
     7. Chapter 02: Interactive Retina HTML5 Canvas Trajectory + Milestone Pins
     ======================================================================== */
  const trajCanvas = document.getElementById('traj-canvas');
  const trajPlot = document.getElementById('traj-plot');
  const trajPins = document.getElementById('traj-pins');
  const trajTooltip = document.getElementById('traj-tooltip');
  const trajLegend = document.getElementById('traj-legend');
  let hoverHour = null;

  function evalStepSeries(trace, hour) {
    let val = trace[0][1];
    for (const [t, y] of trace) {
      if (t <= hour) val = y;
      else break;
    }
    return val;
  }

  function renderTrajLegend() {
    trajLegend.innerHTML = AGENTS.map(a => {
      const pressed = state.visibleAgents.has(a.id);
      const dimmed = state.hoverAgent && state.hoverAgent !== a.id;
      return `
        <li class="${dimmed ? 'is-dimmed' : ''}" style="--series: var(${a.colorVar});">
          <button type="button" data-agent-toggle="${a.id}" aria-pressed="${pressed}">
            <span class="tl-head"><span class="tl-dot"></span><span>${a.name.split(' ')[0]} ${a.name.split(' ')[1] || ''}</span></span>
            <span class="tl-val"><b>${a.speedup.toFixed(2)}×</b> · ${a.mfu.toFixed(0)}%</span>
          </button>
        </li>`;
    }).join('');

    trajLegend.querySelectorAll('[data-agent-toggle]').forEach(btn => {
      const id = btn.dataset.agentToggle;
      btn.addEventListener('click', () => {
        if (state.visibleAgents.has(id) && state.visibleAgents.size > 1) state.visibleAgents.delete(id);
        else state.visibleAgents.add(id);
        renderTrajLegend();
        drawTrajectory();
      });
      btn.addEventListener('mouseenter', () => {
        state.hoverAgent = id;
        trajLegend.querySelectorAll('li').forEach(li => {
          const b = li.querySelector('button');
          li.classList.toggle('is-dimmed', b.dataset.agentToggle !== id);
        });
        drawTrajectory();
      });
      btn.addEventListener('mouseleave', () => {
        state.hoverAgent = null;
        trajLegend.querySelectorAll('li').forEach(li => li.classList.remove('is-dimmed'));
        drawTrajectory();
      });
    });
  }

  function getPlotGeom(canvas) {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, rect.width);
    const h = Math.max(260, rect.height);
    const pad = { l: 46, r: 22, t: 28, b: 34 };
    const xMap = (hr) => pad.l + (hr / 8.0) * (w - pad.l - pad.r);
    const yMap = (sp) => pad.t + (1 - (sp - 0.8) / (3.95 - 0.8)) * (h - pad.t - pad.b);
    return { w, h, pad, xMap, yMap };
  }

  function drawTrajectory(targetCanvas = trajCanvas, withPins = true) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { w, h, pad, xMap, yMap } = getPlotGeom(targetCanvas);
    targetCanvas.width = Math.round(w * dpr);
    targetCanvas.height = Math.round(h * dpr);
    const ctx = targetCanvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const lineCol = cssVar('--line');
    const mutedCol = cssVar('--muted');
    const inkCol = cssVar('--ink');
    const surfaceCol = cssVar('--surface');
    const monoFont = cssVar('--font-mono');

    // Horizontal gridlines & Y ticks
    ctx.font = `400 11px ${monoFont}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (const yv of [1.0, 1.5, 2.0, 2.5, 3.0, 3.5]) {
      const py = Math.round(yMap(yv)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(pad.l, py);
      ctx.lineTo(w - pad.r, py);
      ctx.strokeStyle = yv === 1.0 ? cssVar('--line-2') : lineCol;
      ctx.setLineDash(yv === 1.0 ? [4, 4] : []);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = mutedCol;
      ctx.fillText(`${yv.toFixed(1)}×`, pad.l - 9, py);
    }

    // X ticks (0h .. 8h)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let hr = 0; hr <= 8; hr += 1) {
      const px = xMap(hr);
      ctx.fillStyle = mutedCol;
      ctx.fillText(`${hr}h`, px, h - pad.b + 10);
    }

    // Series curves (stepped best-so-far with crisp joins)
    for (const agent of AGENTS) {
      if (!state.visibleAgents.has(agent.id)) continue;
      const col = cssVar(agent.colorVar);
      const isDim = state.hoverAgent && state.hoverAgent !== agent.id;
      const isFocus = state.hoverAgent === agent.id || agent.id === 'opus';

      ctx.save();
      ctx.globalAlpha = isDim ? 0.18 : (agent.id === 'stock' ? 0.65 : 1);
      ctx.strokeStyle = col;
      ctx.lineWidth = agent.id === 'stock' ? 1.4 : (isFocus ? 2.6 : 1.9);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (agent.id === 'stock') ctx.setLineDash([5, 5]);

      ctx.beginPath();
      agent.trace.forEach(([t, y], i) => {
        const px = xMap(t);
        const py = yMap(y);
        if (i === 0) ctx.moveTo(px, py);
        else {
          // Smooth horizontal-then-vertical editorial step
          const prevY = yMap(agent.trace[i - 1][1]);
          ctx.lineTo(px, prevY);
          ctx.lineTo(px, py);
        }
      });
      ctx.stroke();
      ctx.setLineDash([]);

      // End node
      const last = agent.trace[agent.trace.length - 1];
      if (agent.id !== 'stock') {
        ctx.beginPath();
        ctx.arc(xMap(last[0]), yMap(last[1]), 3.5, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = surfaceCol;
        ctx.stroke();
      }
      ctx.restore();
    }

    // Hover crosshair
    if (withPins && hoverHour !== null) {
      const cx = xMap(hoverHour);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, pad.t);
      ctx.lineTo(cx, h - pad.b);
      ctx.strokeStyle = inkCol;
      ctx.globalAlpha = 0.25;
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      for (const agent of AGENTS) {
        if (!state.visibleAgents.has(agent.id) || agent.id === 'stock') continue;
        const val = evalStepSeries(agent.trace, hoverHour);
        ctx.beginPath();
        ctx.arc(cx, yMap(val), 4, 0, Math.PI * 2);
        ctx.fillStyle = cssVar(agent.colorVar);
        ctx.fill();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = surfaceCol;
        ctx.stroke();
      }
    }

    // Position accessible HTML milestone pins on leading curve
    if (withPins) {
      const showPins = state.visibleAgents.has('opus');
      trajPins.innerHTML = showPins ? MILESTONES.map((ms, i) => `
        <button type="button" class="traj-pin"
          style="left:${xMap(ms.t)}px; top:${yMap(ms.y)}px;"
          aria-pressed="${i === state.activeMilestone}"
          aria-label="Milestone ${ms.idx}: ${ms.title}"
          data-pin="${i}">
          <span>${ms.idx}</span>
        </button>`).join('') : '';

      trajPins.querySelectorAll('[data-pin]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.activeMilestone = Number(btn.dataset.pin);
          renderMilestoneCard();
          drawTrajectory();
        });
      });
    }
  }

  function renderMilestoneCard() {
    const ms = MILESTONES[state.activeMilestone];
    document.getElementById('ms-badge').textContent = `Milestone ${ms.idx} / ${MILESTONES.length} · Claude Opus 4.6`;
    document.getElementById('ms-title').textContent = ms.title;
    document.getElementById('ms-desc').textContent = ms.desc;
    document.getElementById('ms-metrics').innerHTML = ms.metrics
      .split(' · ')
      .map(part => {
        const [k, v] = part.split(': ');
        return `<span>${k}: <strong>${v}</strong></span>`;
      }).join('');
    document.getElementById('ms-prev').disabled = state.activeMilestone === 0;
    document.getElementById('ms-next').disabled = state.activeMilestone === MILESTONES.length - 1;
  }

  document.getElementById('ms-prev').addEventListener('click', () => {
    if (state.activeMilestone > 0) { state.activeMilestone--; renderMilestoneCard(); drawTrajectory(); }
  });
  document.getElementById('ms-next').addEventListener('click', () => {
    if (state.activeMilestone < MILESTONES.length - 1) { state.activeMilestone++; renderMilestoneCard(); drawTrajectory(); }
  });

  trajCanvas.addEventListener('mousemove', (e) => {
    const rect = trajCanvas.getBoundingClientRect();
    const { w, pad } = getPlotGeom(trajCanvas);
    const rx = e.clientX - rect.left;
    const hr = Math.max(0, Math.min(8, ((rx - pad.l) / (w - pad.l - pad.r)) * 8));
    hoverHour = hr;
    drawTrajectory();

    const rows = AGENTS.filter(a => state.visibleAgents.has(a.id) && a.id !== 'stock')
      .map(a => ({ a, v: evalStepSeries(a.trace, hr) }))
      .sort((x, y) => y.v - x.v);

    trajTooltip.innerHTML = `
      <div class="tt-time">Elapsed t = ${hr.toFixed(2)}h</div>
      ${rows.map(({ a, v }) => `
        <div class="tt-row">
          <span class="tl-dot" style="background:var(${a.colorVar})"></span>
          <span>${a.name}</span>
          <b>${v.toFixed(2)}×</b>
        </div>`).join('')}`;
    trajTooltip.hidden = false;
    const tipX = rx > w * 0.56 ? Math.max(12, rx - 216) : Math.min(w - 212, rx + 16);
    trajTooltip.style.left = `${tipX}px`;
  });

  trajCanvas.addEventListener('mouseleave', () => {
    hoverHour = null;
    trajTooltip.hidden = true;
    drawTrajectory();
  });

  /* ========================================================================
     8. Chapter 03: Borderless Interactive SVG Explainers (Roofline & Loop)
     ======================================================================== */
  function renderRooflineSVG() {
    const svg = document.getElementById('roofline-svg');
    const ink = cssVar('--ink');
    const muted = cssVar('--muted');
    const line = cssVar('--line');
    const line2 = cssVar('--line-2');
    const acc = cssVar('--accent');
    const accInk = cssVar('--accent-ink');
    const accSoft = cssVar('--accent-soft');
    const bg = cssVar('--bg');

    const pad = { l: 44, r: 22, t: 24, b: 34 };
    const W = 460, H = 270;
    // Log-scale X: 4 .. 512 FLOP/B ; Log-scale Y: 8 .. 260 TFLOP/s
    const mapX = (ai) => pad.l + ((Math.log2(ai) - Math.log2(4)) / (Math.log2(512) - Math.log2(4))) * (W - pad.l - pad.r);
    const mapY = (tf) => pad.t + (1 - (Math.log2(tf) - Math.log2(8)) / (Math.log2(260) - Math.log2(8))) * (H - pad.t - pad.b);

    // Blackwell ceiling: BW = 1.79 TB/s -> tf = 1.79 * ai; Peak FP16 TC = 209 TFLOP/s (ridge ~116.7 FLOP/B)
    const ridgeAI = 209 / 1.79;
    const roofPath = `M ${mapX(4).toFixed(1)} ${mapY(4 * 1.79).toFixed(1)} L ${mapX(ridgeAI).toFixed(1)} ${mapY(209).toFixed(1)} L ${mapX(512).toFixed(1)} ${mapY(209).toFixed(1)}`;

    const stage = ROOFLINE_STAGES[state.roofStage];
    const px = mapX(stage.ai), py = mapY(stage.tflops);

    // Trail up to active stage
    const trailPts = ROOFLINE_STAGES.slice(0, state.roofStage + 1).map(s => `${mapX(s.ai).toFixed(1)},${mapY(s.tflops).toFixed(1)}`).join(' ');

    const xTicks = [8, 32, 128, 512];
    const yTicks = [16, 64, 209];

    svg.innerHTML = `
      <!-- Subtle grid -->
      ${yTicks.map(v => `
        <line x1="${pad.l}" y1="${mapY(v)}" x2="${W - pad.r}" y2="${mapY(v)}" stroke="${line}" stroke-width="1"/>
        <text x="${pad.l - 8}" y="${mapY(v) + 4}" text-anchor="end" fill="${muted}" font-family="var(--font-mono)" font-size="10.5">${v}</text>
      `).join('')}
      ${xTicks.map(v => `
        <line x1="${mapX(v)}" y1="${pad.t}" x2="${mapX(v)}" y2="${H - pad.b}" stroke="${line}" stroke-width="1"/>
        <text x="${mapX(v)}" y="${H - pad.b + 16}" text-anchor="middle" fill="${muted}" font-family="var(--font-mono)" font-size="10.5">${v}</text>
      `).join('')}

      <!-- Axes -->
      <line x1="${pad.l}" y1="${H - pad.b}" x2="${W - pad.r}" y2="${H - pad.b}" stroke="${line2}" stroke-width="1"/>
      <line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${H - pad.b}" stroke="${line2}" stroke-width="1"/>
      <text x="${(pad.l + W - pad.r) / 2}" y="${H - 3}" text-anchor="middle" fill="${muted}" font-size="11">Arithmetic intensity (FLOP / Byte · log₂)</text>
      <text x="${pad.l}" y="${pad.t - 8}" fill="${muted}" font-size="10.5">TFLOP/s</text>

      <!-- Ridge vertical dashed guide -->
      <line x1="${mapX(ridgeAI)}" y1="${mapY(209)}" x2="${mapX(ridgeAI)}" y2="${H - pad.b}" stroke="${line2}" stroke-dasharray="3 3"/>
      <text x="${mapX(ridgeAI) + 6}" y="${H - pad.b - 7}" fill="${muted}" font-size="10" font-family="var(--font-mono)">Ridge 117 FLOP/B</text>

      <!-- Roofline envelope -->
      <path d="${roofPath}" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="${mapX(ridgeAI) + 8}" y="${mapY(209) - 8}" fill="${ink}" font-size="10.5" font-weight="600">209 TFLOP/s ceiling</text>
      <text x="${mapX(13)}" y="${mapY(38)}" fill="${muted}" font-size="10" transform="rotate(-31 ${mapX(13)} ${mapY(38)})">1.79 TB/s GDDR7</text>

      <!-- Trajectory trail -->
      ${state.roofStage > 0 ? `<polyline points="${trailPts}" fill="none" stroke="${acc}" stroke-width="2" stroke-dasharray="4 3"/>` : ''}

      <!-- Past nodes -->
      ${ROOFLINE_STAGES.map((s, i) => {
        const sx = mapX(s.ai), sy = mapY(s.tflops);
        if (i === state.roofStage) return '';
        const dim = i > state.roofStage ? 0.28 : 0.72;
        return `<circle cx="${sx}" cy="${sy}" r="4.2" fill="${i < state.roofStage ? acc : muted}" opacity="${dim}" stroke="${bg}" stroke-width="1.5"/>`;
      }).join('')}

      <!-- Active operating point + halo + collision-free callout -->
      ${(() => {
        const pillW = 134, pillH = 22;
        const placeBelow = py < pad.t + 68;
        const pillX = px > W - 170 ? Math.max(pad.l + 8, px - pillW - 12) : Math.min(px + 12, W - pillW - 6);
        const pillY = placeBelow ? Math.min(H - pad.b - pillH - 12, py + 14) : Math.max(pad.t + 6, py - 28);
        return `
          <line x1="${px}" y1="${py}" x2="${px}" y2="${H - pad.b}" stroke="${acc}" stroke-width="1" stroke-dasharray="2 3" opacity="0.7"/>
          <circle cx="${px}" cy="${py}" r="11" fill="${accSoft}"/>
          <circle cx="${px}" cy="${py}" r="5.5" fill="${acc}" stroke="${bg}" stroke-width="2"/>
          <rect x="${pillX}" y="${pillY}" width="${pillW}" height="${pillH}" rx="5" fill="${bg}" stroke="${acc}" stroke-width="1"/>
          <text x="${pillX + pillW / 2}" y="${pillY + 14.5}" text-anchor="middle" fill="${accInk}" font-family="var(--font-mono)" font-size="10.5" font-weight="600">${stage.tflops.toFixed(1)} TF/s · ${stage.ai} F/B</text>
        `;
      })()}
    `;

    document.getElementById('roof-caption').innerHTML = stage.caption;
  }

  function renderVerifSVG() {
    const svg = document.getElementById('verif-svg');
    const ink = cssVar('--ink');
    const muted = cssVar('--muted');
    const line = cssVar('--line');
    const line2 = cssVar('--line-2');
    const acc = cssVar('--accent');
    const accInk = cssVar('--accent-ink');
    const accSoft = cssVar('--accent-soft');
    const bg = cssVar('--bg');

    const pad = { l: 44, r: 22, t: 24, b: 34 };
    const W = 460, H = 270;
    const genSec = 18; // LLM code generation time per candidate
    const acceptRate = 0.24;

    // Discoveries over t hours given verifier latency vSec
    const calc = (hr, vSec) => {
      const cycles = (hr * 3600) / (genSec + vSec);
      return Math.round(cycles * acceptRate * Math.pow(0.97, hr));
    };

    const maxY = 140;
    const mapX = (hr) => pad.l + (hr / 8) * (W - pad.l - pad.r);
    const mapY = (n) => pad.t + (1 - Math.min(n, maxY) / maxY) * (H - pad.t - pad.b);

    const pts = (vSec) => {
      const arr = [];
      for (let hr = 0; hr <= 8; hr += 0.5) arr.push([mapX(hr), mapY(calc(hr, vSec))]);
      return arr;
    };

    const slowPts = pts(120);
    const curPts = pts(state.verifSec);
    const toPath = (arr) => arr.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
    const areaPath = `${toPath(curPts)} L ${slowPts[slowPts.length - 1][0].toFixed(1)} ${slowPts[slowPts.length - 1][1].toFixed(1)} ${[...slowPts].reverse().map(p => `L ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')} Z`;

    const endCur = calc(8, state.verifSec);
    const endSlow = calc(8, 120);
    const ratio = (endCur / Math.max(1, endSlow)).toFixed(1);
    const waitShare = Math.round((state.verifSec / (genSec + state.verifSec)) * 100);

    svg.innerHTML = `
      ${[0, 35, 70, 105, 140].map(v => `
        <line x1="${pad.l}" y1="${mapY(v)}" x2="${W - pad.r}" y2="${mapY(v)}" stroke="${line}" stroke-width="1"/>
        <text x="${pad.l - 8}" y="${mapY(v) + 4}" text-anchor="end" fill="${muted}" font-family="var(--font-mono)" font-size="10.5">${v}</text>
      `).join('')}
      ${[0, 2, 4, 6, 8].map(h => `
        <text x="${mapX(h)}" y="${H - pad.b + 16}" text-anchor="middle" fill="${muted}" font-family="var(--font-mono)" font-size="10.5">${h}h</text>
      `).join('')}

      <line x1="${pad.l}" y1="${H - pad.b}" x2="${W - pad.r}" y2="${H - pad.b}" stroke="${line2}" stroke-width="1"/>
      <line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${H - pad.b}" stroke="${line2}" stroke-width="1"/>
      <text x="${(pad.l + W - pad.r) / 2}" y="${H - 3}" text-anchor="middle" fill="${muted}" font-size="11">Elapsed wall-clock budget (hours)</text>
      <text x="${pad.l}" y="${pad.t - 8}" fill="${muted}" font-size="10.5">Verified commits</text>

      <!-- Shaded gain band -->
      ${endCur >= endSlow ? `<path d="${areaPath}" fill="${accSoft}" opacity="0.85"/>` : ''}

      <!-- Slow 120s reference curve (label anchored cleanly below dashed line) -->
      <path d="${toPath(slowPts)}" fill="none" stroke="${muted}" stroke-width="1.6" stroke-dasharray="4 4"/>
      <text x="${mapX(8) - 4}" y="${Math.min(H - pad.b - 6, mapY(endSlow) + 15)}" text-anchor="end" fill="${muted}" font-family="var(--font-mono)" font-size="10" style="paint-order:stroke;stroke:${bg};stroke-width:4px;stroke-linejoin:round;">120s full rebuild (${endSlow})</text>

      <!-- Current slider curve (collision-free placement above/below) -->
      <path d="${toPath(curPts)}" fill="none" stroke="${acc}" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="${mapX(8)}" cy="${mapY(endCur)}" r="4.8" fill="${acc}" stroke="${bg}" stroke-width="1.8"/>
      <text x="${mapX(8) - 8}" y="${endCur < endSlow ? Math.min(H - pad.b - 6, mapY(endCur) + 16) : Math.max(pad.t + 14, mapY(endCur) - 10)}" text-anchor="end" fill="${accInk}" font-family="var(--font-mono)" font-size="11" font-weight="700" style="paint-order:stroke;stroke:${bg};stroke-width:4px;stroke-linejoin:round;">${state.verifSec}s verifier → ${endCur} (${ratio}×)</text>
    `;

    document.getElementById('verif-caption').innerHTML = state.lang === 'zh'
      ? `单次验证耗时 <strong>${state.verifSec}s</strong>（配合 18s 模型生成）时，验证等待占据 <strong>${waitShare}%</strong> 墙钟时间，8 小时内产出 <strong>${endCur}</strong> 次有效内核改进（相对 120s 朴素全量编译提升 <strong>${ratio}×</strong>）。`
      : `At <strong>${state.verifSec}s</strong> per candidate check (with 18s agent generation), verification consumes <strong>${waitShare}%</strong> of wall-clock time, yielding <strong>${endCur}</strong> valid kernel improvements over 8 hours (<strong>${ratio}×</strong> vs. naive 120s rebuilds).`;
  }

  document.querySelectorAll('#roofline-steps .pill-step').forEach(btn => {
    btn.addEventListener('click', () => {
      state.roofStage = Number(btn.dataset.stage);
      document.querySelectorAll('#roofline-steps .pill-step').forEach(b => b.classList.toggle('is-active', b === btn));
      renderRooflineSVG();
    });
  });

  const verifSlider = document.getElementById('verif-slider');
  const verifOut = document.getElementById('verif-out');
  verifSlider.addEventListener('input', () => {
    state.verifSec = Number(verifSlider.value);
    verifOut.textContent = `${state.verifSec}s`;
    renderVerifSVG();
  });

  /* ========================================================================
     9. Chapter 04: Filterable Workload Matrix + Native <dialog> Inspector
     ======================================================================== */
  const dialog = document.getElementById('trace-dialog');

  function openWorkloadDialog(wk) {
    const best = Math.max(...wk.scores);
    const bestIdx = wk.scores.indexOf(best);
    const winner = AGENTS[bestIdx];

    document.getElementById('dlg-kicker').textContent = `KERNEL TRACE · ${wk.cat.toUpperCase()}`;
    document.getElementById('dlg-title').textContent = wk.name;
    document.getElementById('dlg-sub').textContent = `${wk.shape} · Winning agent: ${winner.name}`;
    document.getElementById('dlg-body').innerHTML = `
      <div class="dlg-kpis">
        <div class="dlg-kpi"><span>Best Speedup</span><strong>${best.toFixed(2)}×</strong></div>
        <div class="dlg-kpi"><span>Achieved Tensor MFU</span><strong>${wk.mfu}</strong></div>
        <div class="dlg-kpi"><span>Median Kernel Latency</span><strong>${wk.latency}</strong></div>
      </div>
      <pre class="dlg-code"><code>${wk.diff.replace(/</g, '&lt;')}</code></pre>
    `;
    dialog.showModal();
  }

  function renderMatrix() {
    const q = state.search.trim().toLowerCase();
    const filtered = WORKLOADS.filter(w => {
      const catOk = state.category === 'all' || w.cat === state.category;
      const qOk = !q || w.name.toLowerCase().includes(q) || w.shape.toLowerCase().includes(q) || w.cat.toLowerCase().includes(q);
      return catOk && qOk;
    });

    const body = document.getElementById('matrix-body');
    if (filtered.length === 0) {
      body.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:32px; color:var(--muted);">No workloads match “${q}”.</td></tr>`;
    } else {
      body.innerHTML = filtered.map((w, idx) => {
        const best = Math.max(...w.scores);
        return `
          <tr data-wk-idx="${WORKLOADS.indexOf(w)}" tabindex="0" title="Click to inspect kernel trace">
            <td><span class="wk-name">${w.name}</span><span class="wk-shape">${w.shape}</span></td>
            <td><span class="cat-tag">${w.cat}</span></td>
            ${w.scores.map(sc => {
              const isBest = sc === best;
              const heat = Math.round(Math.max(4, Math.min(26, ((sc - 1.8) / 2.6) * 24)));
              return `<td><span class="heat-cell ${isBest ? 'is-best' : ''}" style="--heat:${heat}%">${sc.toFixed(2)}×</span></td>`;
            }).join('')}
          </tr>`;
      }).join('');

      body.querySelectorAll('tr[data-wk-idx]').forEach(tr => {
        const open = () => openWorkloadDialog(WORKLOADS[Number(tr.dataset.wkIdx)]);
        tr.addEventListener('click', open);
        tr.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
      });
    }

    document.getElementById('matrix-count').textContent = state.lang === 'zh'
      ? `当前显示 ${filtered.length} / ${WORKLOADS.length} 个算子 · 点击任意行查看 CUDA 优化追踪与 Roofline 指标。`
      : `Showing ${filtered.length} of ${WORKLOADS.length} workloads · Click any row to inspect CUDA trace & roofline counters.`;
  }

  document.querySelectorAll('#cat-filter button').forEach(btn => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.cat;
      document.querySelectorAll('#cat-filter button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      renderMatrix();
    });
  });

  document.getElementById('matrix-search').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderMatrix();
  });

  // Expand trajectory button -> modal canvas
  document.getElementById('zoom-traj-btn').addEventListener('click', () => {
    document.getElementById('dlg-kicker').textContent = 'EXPANDED FIGURE · FIGURE 2';
    document.getElementById('dlg-title').textContent = '8-Hour Optimization Trajectories (RTX 5090)';
    document.getElementById('dlg-sub').textContent = 'High-DPI expanded canvas view of active agent trajectories.';
    document.getElementById('dlg-body').innerHTML = `<canvas id="modal-traj-canvas" style="width:100%; height:min(58vh, 480px); display:block;"></canvas>`;
    dialog.showModal();
    requestAnimationFrame(() => {
      const mc = document.getElementById('modal-traj-canvas');
      if (mc) drawTrajectory(mc, false);
    });
  });

  document.getElementById('dlg-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

  /* ========================================================================
     10. Copy Buttons (Command & BibTeX)
     ======================================================================== */
  document.querySelectorAll('[data-copy-target]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const el = document.getElementById(btn.dataset.copyTarget);
      if (!el) return;
      try {
        await navigator.clipboard.writeText(el.textContent);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = el.textContent;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      const orig = btn.textContent;
      btn.textContent = 'Copied ✓';
      setTimeout(() => { btn.textContent = orig; }, 1600);
    });
  });

  /* ========================================================================
     11. Initial Render & Responsive Redraw
     ======================================================================== */
  function redrawVisuals() {
    drawTrajectory();
    renderRooflineSVG();
    renderVerifSVG();
  }

  renderLeaderboard();
  renderTrajLegend();
  renderMilestoneCard();
  renderMatrix();
  redrawVisuals();

  const ro = new ResizeObserver(() => drawTrajectory());
  ro.observe(trajPlot);
})();
