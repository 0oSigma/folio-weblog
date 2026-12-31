(() => {
  'use strict';

  /* ========================================================================
     1. Domain Data: Coffee Extraction Physics & Single-Origin Harvest Atlas
     ======================================================================== */
  const METHODS = {
    v60:       { nameEn: 'Conical Dripper', nameZh: '锥形手冲滤杯', ratio: 16.0, eyShift: 0.0,  clarityBias: +8, bodyBias: -5 },
    kalita:    { nameEn: 'Flat-Bottom',     nameZh: '平底滤杯',    ratio: 15.8, eyShift: +0.5, clarityBias: +3, bodyBias: +4 },
    aeropress: { nameEn: 'Pressure Press',  nameZh: '压力滤压器',   ratio: 14.5, eyShift: -0.3, clarityBias: -2, bodyBias: +9 },
    clever:    { nameEn: 'Full Immersion',  nameZh: '全浸泡滤杯',   ratio: 15.2, eyShift: +0.7, clarityBias: -4, bodyBias: +11 }
  };

  const POUR_RECIPES = [
    {
      id: 'pulse', nameEn: '3-Pulse Balanced', nameZh: '三段均衡注水', colorVar: '--s3', finalEY: 19.9, finalTDS: 1.36,
      trace: [[0,0],[15,4.2],[45,8.6],[75,13.4],[105,16.6],[135,18.7],[160,19.6],[180,19.9]]
    },
    {
      id: 'fourSix', nameEn: '4:6 Sweet Split', nameZh: '4:6 甜感分段', colorVar: '--s4', finalEY: 20.6, finalTDS: 1.41,
      trace: [[0,0],[20,3.8],[45,7.9],[85,12.8],[120,16.8],[150,19.3],[175,20.4],[180,20.6]]
    },
    {
      id: 'osmotic', nameEn: 'Single-Pour Osmotic', nameZh: '单段细流渗透', colorVar: '--s1', finalEY: 18.4, finalTDS: 1.27,
      trace: [[0,0],[18,4.0],[45,8.1],[75,11.9],[105,14.8],[135,16.9],[160,18.0],[180,18.4]]
    }
  ];

  const POUR_PHASES = [
    {
      idx: 1, t: 35, y: 7.4,
      titleEn: '0:00 – 0:45 · CO₂ Degassing Bloom', titleZh: '0:00 – 0:45 · 二氧化碳排气闷蒸',
      descEn: 'Wetting 15 g grounds with 3× mass (45 g) releases trapped roast CO₂ so water can penetrate cell walls uniformly. Rapidly soluble citric and malic acids begin dissolving first.',
      descZh: '以 3 倍粉重（45 g）润湿咖啡床，排出烘焙残留 CO₂ 以确保后续均匀浸润；高溶解度的柠檬酸与苹果酸在此阶段率先析出。',
      metricsEn: 'Water: 45 g · Cumulative EY: 7.4% · Slurry temp: 91.5°C',
      metricsZh: '累计注水: 45 g · 累计萃取率: 7.4% · 粉层温度: 91.5°C'
    },
    {
      idx: 2, t: 85, y: 14.6,
      titleEn: '0:45 – 1:30 · Primary Ramp & Thermal Lift', titleZh: '0:45 – 1:30 · 主注水与热能回升',
      descEn: 'A steady spiral pour restores slurry temperature to 92°C and gently lifts fine particles off the filter paper, accelerating sucrose and floral aromatic diffusion.',
      descZh: '稳定螺旋注水将粉水温度重新拉升至 92°C，轻柔扬起沉底细粉，推动蔗糖与花香萜烯快速扩散至滤液中。',
      metricsEn: 'Water: 145 g · Cumulative EY: 14.6% · Dominant phase: Sweetness',
      metricsZh: '累计注水: 145 g · 累计萃取率: 14.6% · 主导风味: 甜感构建'
    },
    {
      idx: 3, t: 135, y: 18.7,
      titleEn: '1:30 – 2:15 · Golden-Cup Sweet Spot', titleZh: '1:30 – 2:15 · 黄金杯平衡区间',
      descEn: 'Low-agitation center pour completes 240 g total weight while avoiding channeling. Instantaneous effluent TDS drops smoothly toward 0.7%, rounding cup clarity.',
      descZh: '低扰动中心细流补足 240 g 总水量并防止通道效应；瞬时滤液浓度平滑回落至 0.7%，显著拉升入口通透度。',
      metricsEn: 'Water: 240 g · Cumulative EY: 18.7% · Effluent TDS: 0.72%',
      metricsZh: '累计注水: 240 g · 累计萃取率: 18.7% · 瞬时浓度: 0.72%'
    },
    {
      idx: 4, t: 174, y: 19.8,
      titleEn: '2:15 – 2:55 · Clean Tail Cutoff', titleZh: '2:15 – 2:55 · 尾段收尾与截断',
      descEn: 'A single gentle swirl flattens the coffee bed for uniform drawdown. Ending before 3:00 prevents late-stage chlorogenic astringency from muddying the finish.',
      descZh: '轻晃滤杯平整粉床实现均匀滴滤，在 3:00 前完成收尾，避免后段绿原酸涩感破坏干净的余韵。',
      metricsEn: 'Total Time: 2:54 · Final EY: 19.9% · Final TDS: 1.36%',
      metricsZh: '总耗时: 2:54 · 最终萃取率: 19.9% · 最终 TDS: 1.36%'
    }
  ];

  const ORIGINS = [
    {
      lot: 'Ethiopia · Highland Washed A', lotZh: '埃塞俄比亚 · 高地水洗批次 A',
      region: 'Southern Highlands', varietal: 'Heirloom Landrace', proc: 'Washed',
      elev: '2,120 m', temp: '93°C', ratio: '1:16.5', score: 91.5,
      notesEn: 'White jasmine, bergamot zest, poached white peach, silky oolong finish',
      notesZh: '白茉莉花香、佛手柑皮、白桃果肉、乌龙茶般顺滑尾韵',
      tags: ['Jasmine', 'Bergamot', 'White Peach', 'Tea-like'],
      recipe: 'Conical Dripper · 15g / 248g · 93°C · 620 µm · 2:45 drawdown'
    },
    {
      lot: 'Central America · High-Altitude Gesha', lotZh: '中美洲 · 高海拔瑰夏微批次',
      region: 'Volcanic Ridge', varietal: 'Gesha', proc: 'Washed',
      elev: '1,820 m', temp: '92°C', ratio: '1:16.8', score: 93.2,
      notesEn: 'Orange blossom, honeysuckle nectar, Meyer lemon, crystalline sweetness',
      notesZh: '橙花、金银花蜜、梅尔柠檬、水晶般澄澈的甜感',
      tags: ['Orange Blossom', 'Honeysuckle', 'Crystalline'],
      recipe: 'Conical Dripper · 15g / 252g · 92°C · 650 µm · 2:40 drawdown'
    },
    {
      lot: 'East Africa · Central Highland AA', lotZh: '东非 · 中部高地 AA 水洗',
      region: 'Central Slopes', varietal: 'SL28 · SL34', proc: 'Washed',
      elev: '1,900 m', temp: '94°C', ratio: '1:16.0', score: 90.8,
      notesEn: 'Blackcurrant jam, pink grapefruit, hibiscus, electric malic sparkle',
      notesZh: '黑醋栗果酱、红西柚、洛神花、明亮饱满的苹果酸质',
      tags: ['Blackcurrant', 'Grapefruit', 'Hibiscus'],
      recipe: 'Flat-Bottom · 15g / 240g · 94°C · 660 µm · 2:55 drawdown'
    },
    {
      lot: 'Ethiopia · Highland Natural B', lotZh: '埃塞俄比亚 · 高地日晒批次 B',
      region: 'Eastern Highlands', varietal: 'Landrace', proc: 'Natural',
      elev: '2,240 m', temp: '90°C', ratio: '1:15.8', score: 90.4,
      notesEn: 'Wild strawberry compote, cacao nib, ripe mango, velvety cream body',
      notesZh: '野草莓果酱、可可碎、成熟芒果、丝绒奶油醇厚度',
      tags: ['Wild Strawberry', 'Mango', 'Velvet Body'],
      recipe: 'Conical Dripper · 15g / 237g · 90°C · 680 µm · 2:35 drawdown'
    },
    {
      lot: 'Central America · Highland Honey', lotZh: '中美洲 · 高地蜜处理',
      region: 'Mountain Valley', varietal: 'Red Catuai', proc: 'Honey',
      elev: '1,750 m', temp: '91°C', ratio: '1:15.5', score: 89.2,
      notesEn: 'Golden apricot, toasted almond, raw cane syrup, balanced round finish',
      notesZh: '金杏、烘烤杏仁、甘蔗糖浆、圆润均衡的焦糖余韵',
      tags: ['Apricot', 'Cane Syrup', 'Almond'],
      recipe: 'Flat-Bottom · 15g / 232g · 91°C · 640 µm · 2:50 drawdown'
    },
    {
      lot: 'Andes · Pink Bourbon Lot', lotZh: '安第斯山脉 · 粉波旁厌氧批次',
      region: 'Andean Slopes', varietal: 'Pink Bourbon', proc: 'Anaerobic',
      elev: '1,930 m', temp: '88°C', ratio: '1:16.2', score: 91.0,
      notesEn: 'Lychee, rosewater, passionfruit curd, silky sparkling acidity',
      notesZh: '荔枝、玫瑰花露、百香果凝乳、轻盈起泡感酸甜',
      tags: ['Lychee', 'Rosewater', 'Passionfruit'],
      recipe: 'Conical Dripper · 15g / 243g · 88°C · 710 µm · 2:25 drawdown'
    },
    {
      lot: 'Central Highland · Pacamara Honey', lotZh: '中部高地 · 帕卡玛拉蜜处理',
      region: 'Volcanic Slope', varietal: 'Pacamara', proc: 'Honey',
      elev: '1,680 m', temp: '91°C', ratio: '1:15.6', score: 89.6,
      notesEn: 'Yellow plum, hazelnut praline, honeyed chamomile, syrupy mouthfeel',
      notesZh: '黄李、榛果帕林糖、蜂蜜洋甘菊、糖浆般饱满口感',
      tags: ['Yellow Plum', 'Praline', 'Syrupy'],
      recipe: 'Pressure Press · 15g / 234g · 91°C · 600 µm · 2:10 press'
    },
    {
      lot: 'Arabian Highland · Natural Lot', lotZh: '阿拉伯半岛高地 · 日晒批次',
      region: 'Western Highlands', varietal: 'Heritage Arabica', proc: 'Natural',
      elev: '2,310 m', temp: '90°C', ratio: '1:15.5', score: 92.1,
      notesEn: 'Dried fig, cardamom spice, dark cherry, lingering bittersweet cocoa',
      notesZh: '无花果干、小豆蔻香料、黑樱桃、悠长微苦黑巧余韵',
      tags: ['Dried Fig', 'Cardamom', 'Dark Cherry'],
      recipe: 'Full Immersion · 15g / 232g · 90°C · 670 µm · 3:00 steep'
    }
  ];

  /* ========================================================================
     2. Bilingual Copy Dictionary (EN / 中文)
     ======================================================================== */
  const I18N = {
    en: {
      nav_thesis: '01 Extraction Thesis', nav_lab: '02 Extraction Lab', nav_curve: '03 Pour-Over Curve',
      nav_origins: '04 Single-Origin Atlas', nav_recipe: '05 Field Recipe',
      hero_eyebrow: 'SENSORY PHYSICS · MONOGRAPH',
      hero_question: 'Why a 2°C shift transforms a pour-over from bright citrus into velvet caramel.',
      hero_dek: 'An interactive field monograph on coffee extraction thermodynamics, particle-size distribution, and single-origin sensory clarity — mapping how water chemistry and percolation geometry shape every cup.',
      hero_authors: 'Illustrative Sensory Monograph · Demo Edition', hero_date: 'Winter Edition 2026',
      cta_lab: 'Open Extraction Lab', cta_curve: 'Pour-Over Curve', cta_origins: 'Origin Atlas',
      kpi_ey: 'Optimal Yield', kpi_tds: 'Filter Strength', kpi_temp: 'Slurry Window',
      toc_title: 'Chapters', toc_thesis: 'Extraction Thesis', toc_lab: 'Brewing Control Lab',
      toc_curve: 'Percolation Dynamics', toc_origins: 'Single-Origin Atlas', toc_recipe: 'Field Recipe & Water',
      sec1_title: 'Brewing is selective dissolution, not brute strength',
      note_kicker: 'EDITORIAL NOTE',
      tldr_body: '<strong>Flavor balance is governed by two independent axes: how much of the bean dissolves (Extraction Yield) and how concentrated the liquid sits in the cup (TDS).</strong> Organic fruit acids dissolve in the first 35 seconds, caramelized sugars peak mid-brew, and astringent dry tannins arrive last — meaning temperature and grind size act as precision chemical filters.',
      intro_p1: 'A roasted coffee bean is roughly 30% water-soluble by mass, yet <mark>extracting beyond 22% almost always pulls woody, dry polyphenols</mark> into the glass.<sup class="ae-sn-ref">1</sup> Conversely, stopping below 18% leaves sugars trapped inside the cellulose matrix, yielding a thin, sharply sour cup regardless of how expensive the harvest was.',
      intro_p2: 'In practice, a brewer steers three physical levers simultaneously: thermal energy (water temperature), exposed surface area (median particle micron size), and hydraulic contact time (pour cadence and bed geometry).<sup class="ae-sn-ref">2</sup> Organic fruit acids dissolve in the first 35 seconds, caramelized sugars peak mid-brew, and dry tannins arrive last.',
      sn_1: 'Flavor balance lives on two independent axes: <strong>Extraction Yield (EY%)</strong> measures how much bean dissolved, while <strong>TDS%</strong> measures cup concentration.',
      sn_2: 'Water alkalinity (KH) above 55 ppm silently neutralizes citric and malic acids, flattening bright East African lots regardless of roast quality.',
      sn_3: 'Try nudging water temperature from 91°C to 95°C or tightening grind below 560 µm to watch the dot cross the 22% over-extraction boundary.',
      phase1_t: 'Bright Organic Acids', phase1_d: 'Citric, malic, and phosphoric compounds dissolve almost instantly as CO₂ degasses during the bloom.',
      phase2_t: 'Maillard Sweetness', phase2_d: 'Sucrose derivatives, floral terpenes, and caramel aromatics build body and balanced syrupy roundness.',
      phase3_t: 'Bitter Phenolics', phase3_d: 'Heavy chlorogenic lactones and dry tannins emerge if fines stall drawdown or slurry runs too hot.',
      sec2_title: 'Brewing control plane & sensory balance',
      sec2_intro: 'Select a brewer geometry or adjust water temperature and grind fineness below. Watch the brew coordinate glide across the brewing control chart while the sensory balance bars recalculate in real time.',
      m_v60: 'Conical Dripper', m_kalita: 'Flat-Bottom', m_aero: 'Pressure Press', m_clever: 'Full Immersion',
      lbl_temp: 'Water temp', lbl_grind: 'Grind size',
      lab_a_k: 'Panel A · Brewing Control Chart', lab_a_t: 'Extraction Yield (%) vs. Dissolved Solids (TDS %)',
      lab_b_k: 'Panel B · Live Cup Profile', lab_b_t: 'Predicted sensory balance & cup diagnosis',
      finding_quote: '<strong>Sensory Insight — Clarity beats raw extraction.</strong> A flat-bottom dripper at 91°C and 660 µm trades 0.4% yield for noticeably lower fines migration, lifting perceived stone-fruit sweetness without dry aftertaste.',
      sec3_title: 'Instantaneous extraction across a 3-minute pour',
      sec3_sub: 'Toggle pour techniques to compare cumulative extraction yield over 180 seconds, hover for synchronized timestamps, or click numbered pour milestones.',
      ms_prev: '← Previous', ms_next: 'Next →',
      pour_caption: '<strong>Figure 2.</strong> Cumulative extraction yield (%) measured via inline refractometry for 15 g light-roast Washed Ethiopia brewed with 240 g soft mineral water (65 ppm GH, 25 ppm KH).',
      sec4_title: 'Single-origin harvest & roast atlas',
      sec4_sub: 'Filter by processing method or search tasting notes. Click any harvest row to inspect its bespoke brewing card.',
      cat_all: 'All', proc_washed: 'Washed', proc_natural: 'Natural', proc_honey: 'Honey', proc_anaerobic: 'Anaerobic',
      search_ph: 'Search origin or note...',
      th_lot: 'Harvest Lot', th_proc: 'Process', th_elev: 'Elevation', th_temp: 'Target Temp', th_ratio: 'Ratio', th_clarity: 'Cup Score',
      sec5_title: 'Reference 15 g / 240 g pour-over card',
      recipe_meta: 'Conical Dripper · 15g Coffee / 240g Water · 92°C · 640 µm',
      btn_copy: 'Copy Recipe',
      note1_q: 'Field Note A · Why water alkalinity buffers acidity',
      note1_a: 'Bicarbonate alkalinity (KH) above 55 ppm neutralizes delicate malic and citric acids, flattening bright Kenyan or Ethiopian coffees into chalky sweetness. Keeping KH near 20–30 ppm while supplying magnesium ions (Mg²⁺) enhances aromatic fruit extraction cleanly.',
      note2_q: 'Field Note B · Flat burrs vs. conical burrs in filter brewing',
      note2_a: 'Unimodal flat burrs tighten the particle-size distribution around 600–650 µm, allowing higher extraction yields (~21%) with crystal flavor separation. Conical burrs produce a mild bimodal fines tail that adds creamy body and tactile sweetness at slightly lower extraction yields.',
      footer_note: 'Cross-domain monograph built with the <code>folio-weblog</code> skill',
      back_top: 'Back to top ↑'
    },
    zh: {
      nav_thesis: '01 萃取原理', nav_lab: '02 控制图实验', nav_curve: '03 注水曲线',
      nav_origins: '04 产区风味谱', nav_recipe: '05 标准冲煮卡',
      hero_eyebrow: '感官物理学 · 专刊',
      hero_question: '为什么仅仅 2°C 水温差，就让手冲从明亮柑橘滑向丝绒焦糖？',
      hero_dek: '一部关于手冲咖啡萃取热力学、研磨粒径分布与单一产区风味通透度的交互式专刊——直观呈现水温、研磨度与滤杯几何如何共同雕刻每一杯风味。',
      hero_authors: '感官萃取示例专刊 · 演示版', hero_date: '2026 冬季刊',
      cta_lab: '进入萃取实验室', cta_curve: '观察注水动力学', cta_origins: '浏览产区图谱',
      kpi_ey: '黄金萃取率', kpi_tds: '滤泡浓度', kpi_temp: '粉水窗口',
      toc_title: '章节导航', toc_thesis: '萃取物理学', toc_lab: '金杯控制图实验',
      toc_curve: '3 分钟渗透曲线', toc_origins: '单一产区风味谱', toc_recipe: '标准冲煮卡与水质',
      sec1_title: '冲煮的本质是选择性溶解，而非盲目拉高浓度',
      note_kicker: '卷首提要',
      tldr_body: '<strong>风味平衡由两条独立坐标轴共同决定：咖啡粉溶解了多少（萃取率 EY%）与杯中液体有多浓（TDS%）。</strong>明亮果酸在前 35 秒迅速溶出，焦糖甜感在中段达到峰值，涩感单宁则在尾段浮现——水温与研磨度正是控制化学风味边界的精密旋钮。',
      intro_p1: '一颗烘焙完成的咖啡豆中约有 30% 为水溶性物质，但<mark>萃取率一旦超过 22%，木质与干涩的多酚类化合物几乎必然进入杯中</mark>。<sup class="ae-sn-ref">1</sup>反之若低于 18%，大量甜感糖类仍被锁在纤维素基质内，无论豆种多么昂贵，入口都只剩尖锐单薄的酸味。',
      intro_p2: '日常冲煮中，咖啡师实质上在协同调节三根物理杠杆：热能（水温）、比表面积（中位研磨粒径）与水力接触时间（注水节奏与滤杯几何）。<sup class="ae-sn-ref">2</sup>有机果酸在前 35 秒率先溶出，焦糖甜感在中段达到峰值，干涩单宁则出现在尾段。',
      sn_1: '风味平衡由两条独立坐标轴决定：<strong>萃取率（EY%）</strong>度量溶解了多少物质，<strong>TDS%</strong> 度量杯中浓度。',
      sn_2: '水质碱度（KH）超过 55 ppm 时会静默中和柠檬酸与苹果酸，令明亮的东非豆失去果香活力。',
      sn_3: '试试将水温拉高至 95°C 或将研磨缩紧至 560 µm 以下，观察红点越过 22% 过萃边界。',
      phase1_t: '明亮有机果酸', phase1_d: '柠檬酸、苹果酸与磷酸类物质在闷蒸排气瞬间极速溶解，奠定杯中活力。',
      phase2_t: '梅纳甜感峰值', phase2_d: '蔗糖衍生物、花香萜烯与焦糖芳香在中段释放，塑造圆润饱满的糖浆体感。',
      phase3_t: '尾段苦涩酚类', phase3_d: '若细粉堵塞滤纸导致滴滤过慢或水温过高，绿原酸内酯与干涩单宁将迅速拉低干净度。',
      sec2_title: '金杯控制平面与实时感官平衡',
      sec2_intro: '切换不同滤杯器型，或拖动水温与研磨粒径滑块，观察萃取坐标在金杯控制平面上的平滑迁移，同时实时预览五维感官风味变化。',
      m_v60: '锥形滤杯', m_kalita: '平底滤杯', m_aero: '压力萃取', m_clever: '全浸泡滤杯',
      lbl_temp: '注水水温', lbl_grind: '研磨粒径',
      lab_a_k: '图 A · 黄金杯控制图', lab_a_t: '萃取率 EY (%) 与总溶解固体 TDS (%) 关系平面',
      lab_b_k: '图 B · 实时杯测画像', lab_b_t: '预测感官五维平衡与杯型诊断',
      finding_quote: '<strong>感官洞察 — 通透度胜过盲目高萃。</strong>91°C 搭配 660 µm 的平底滤杯虽牺牲 0.4% 萃取率，却显著压低细粉迁移，令核果甜感更干净、收口无涩感。',
      sec3_title: '3 分钟注水过程中的瞬时萃取演化',
      sec3_sub: '点击图例开关不同冲煮流派曲线，悬停查看任意秒数同步对比，或点击编号阶段节点拆解水力与风味变化。',
      ms_prev: '← 上一阶段', ms_next: '下一阶段 →',
      pour_caption: '<strong>图 2.</strong> 15 g 浅烘水洗埃塞俄比亚配合 240 g 软矿泉水（GH 65 ppm / KH 25 ppm）在 180 秒内的累计萃取率演化曲线。',
      sec4_title: '单一产区微批次风味图谱',
      sec4_sub: '按处理法筛选或检索风味关键词，点击任意产区行即可弹出专属杯测与冲煮参数卡。',
      cat_all: '全部', proc_washed: '水洗', proc_natural: '日晒', proc_honey: '蜜处理', proc_anaerobic: '厌氧',
      search_ph: '搜索产区或风味词…',
      th_lot: '产区微批次', th_proc: '处理法', th_elev: '海拔', th_temp: '建议水温', th_ratio: '粉水比', th_clarity: '杯测评分',
      sec5_title: '标准 15 g / 240 g 手冲参考卡',
      recipe_meta: '锥形滤杯 · 15g 豆 / 240g 水 · 92°C · 640 µm',
      btn_copy: '复制配方',
      note1_q: '手记 A · 为什么水质碱度会悄悄抹平果酸？',
      note1_a: '碳酸氢盐碱度（KH）超过 55 ppm 时会大量中和精致的苹果酸与柠檬酸，让明亮的肯尼亚或埃塞俄比亚变得发闷寡淡。将 KH 维持在 20–30 ppm 并保留适量镁离子（Mg²⁺），能最大化析出果香与清晰甜感。',
      note2_q: '手记 B · 平刀与锥刀在滤泡冲煮中的风味差异',
      note2_a: '单峰平刀将粒径紧密集中在 600–650 µm，使 21% 左右的高萃取依然保持水晶般风味分离度；锥刀适度的双峰细粉尾分布则在略低萃取率下赋予更柔滑的奶油触感与绵长甜韵。',
      footer_note: '使用 <code>folio-weblog</code> skill 生成的跨领域感官专刊示例',
      back_top: '返回顶部 ↑'
    }
  };

  /* ========================================================================
     3. State & Helpers
     ======================================================================== */
  const state = {
    lang: 'en',
    method: 'v60',
    temp: 92,
    grind: 640,
    visiblePours: new Set(POUR_RECIPES.map(r => r.id)),
    hoverPour: null,
    activePhase: 0,
    proc: 'all',
    search: ''
  };

  const cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  /* ========================================================================
     4. Top Chrome: Scroll Border, Preset Dots, Dark Mode, Language Switch
     ======================================================================== */
  const topNav = document.getElementById('top-nav');
  const syncNav = () => topNav.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', syncNav, { passive: true });
  syncNav();

  document.querySelectorAll('[data-preset-btn]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.documentElement.setAttribute('data-preset', btn.dataset.presetBtn);
      document.querySelectorAll('[data-preset-btn]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      redrawAll();
    });
  });

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', 'dark');
    redrawAll();
  });

  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      if (!dict[k]) return;
      if (el.tagName === 'A' && el.querySelector('svg')) {
        const svg = el.querySelector('svg');
        el.textContent = dict[k] + ' ';
        el.appendChild(svg);
      } else {
        el.innerHTML = dict[k];
      }
    });
    document.querySelectorAll('[data-lang-btn]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.langBtn === lang)));
    const searchEl = document.getElementById('origin-search');
    if (searchEl) searchEl.placeholder = dict.search_ph;
    redrawAll();
    renderPourLegend();
    renderPhaseCard();
    renderOrigins();
  }

  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.langBtn));
  });

  /* ========================================================================
     5. TOC Scroll-Spy & Snappy Reveal
     ======================================================================== */
  const tocLinks = [...document.querySelectorAll('.ae-toc a[href^="#"]')];
  const tocTargets = tocLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const hash = `#${e.target.id}`;
      tocLinks.forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === hash ? 'true' : 'false'));
    }
  }, { rootMargin: '-18% 0px -68% 0px' });
  tocTargets.forEach(el => spy.observe(el));

  const revealObs = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); revealObs.unobserve(e.target); }
    }
  }, { rootMargin: '140px 0px 140px 0px', threshold: 0 });
  document.querySelectorAll('.ae-reveal').forEach(el => revealObs.observe(el));
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', () => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) t.classList.add('is-in');
  }));

  /* ========================================================================
     6. Chapter 02: Interactive Brewing Control Plane + Sensory Profile
     ======================================================================== */
  function computeBrew() {
    const m = METHODS[state.method];
    // Physically grounded linear-saturation extraction model
    // Base EY ~ 19.8% at 92°C and 640 µm; warmer & finer -> higher EY
    const tempDelta = (state.temp - 92) * 0.36;
    const grindDelta = ((640 - state.grind) / 100) * 1.18;
    const ey = Math.max(14.5, Math.min(25.2, 19.8 + m.eyShift + tempDelta + grindDelta));
    // TDS = EY / (ratio - 1.95) roughly accounting for water retained in grounds (~2x dose)
    const tds = Math.max(0.95, Math.min(1.82, ey / (m.ratio - 1.65)));

    // 5 sensory axes (0..100)
    const clamp = (v) => Math.round(Math.max(18, Math.min(96, v)));
    const underPen = Math.max(0, 18.2 - ey);
    const overPen = Math.max(0, ey - 21.8);
    const acidity   = clamp(76 + (19.6 - ey) * 5.2 + (state.method === 'v60' ? 6 : 0) - overPen * 9);
    const sweetness = clamp(90 - Math.abs(ey - 20.1) * 11.5 - Math.abs(tds - 1.36) * 18);
    const clarity   = clamp(84 + m.clarityBias - overPen * 12 - Math.max(0, 540 - state.grind) * 0.08);
    const body      = clamp(64 + m.bodyBias + (tds - 1.32) * 65);
    const finish    = clamp(88 - underPen * 11 - overPen * 15);

    let diagEn, diagZh;
    if (ey < 18.0) {
      diagEn = 'Under-Extracted · Sharp Citrus & Thin';
      diagZh = '萃取不足 · 酸质偏尖、体感单薄';
    } else if (ey > 22.0) {
      diagEn = 'Over-Extracted · Dry Tannins & Bitter';
      diagZh = '过度萃取 · 尾段干涩、苦感偏重';
    } else if (tds > 1.48) {
      diagEn = 'Ideal Yield · Rich & Syrupy Strong';
      diagZh = '萃取均衡 · 浓醇厚实、糖浆质感';
    } else if (tds < 1.18) {
      diagEn = 'Ideal Yield · Delicate & Tea-Like';
      diagZh = '萃取均衡 · 清雅茶感、轻盈通透';
    } else {
      diagEn = 'Golden-Cup Window · Sweet & Transparent';
      diagZh = '黄金杯区间 · 甜感均衡且通透';
    }

    return { ey, tds, m, acidity, sweetness, clarity, body, finish, diagEn, diagZh };
  }

  function renderSCALab() {
    const b = computeBrew();
    const isZh = state.lang === 'zh';
    const ink = cssVar('--ink');
    const muted = cssVar('--muted');
    const line = cssVar('--line');
    const line2 = cssVar('--line-2');
    const acc = cssVar('--accent');
    const accInk = cssVar('--accent-ink');
    const accSoft = cssVar('--accent-soft');
    const bg = cssVar('--bg');

    // Panel A: Brewing Control Chart (X: EY 14..26%, Y: TDS 0.90..1.80%)
    const svgA = document.getElementById('sca-svg');
    const W = 460, H = 280, pad = { l: 46, r: 22, t: 20, b: 36 };
    const mapX = (ey) => pad.l + ((ey - 14) / (26 - 14)) * (W - pad.l - pad.r);
    const mapY = (tds) => pad.t + (1 - (tds - 0.9) / (1.8 - 0.9)) * (H - pad.t - pad.b);

    // Golden Cup ideal box: EY 18..22%, TDS 1.15..1.45%
    const gx1 = mapX(18), gx2 = mapX(22), gy1 = mapY(1.45), gy2 = mapY(1.15);
    const px = mapX(b.ey), py = mapY(b.tds);

    // Collision-free callout pill
    const pillW = 138, pillH = 22;
    const pillX = px > W - 175 ? Math.max(pad.l + 6, px - pillW - 12) : Math.min(px + 12, W - pillW - 6);
    const pillY = py < pad.t + 50 ? py + 14 : py - 28;

    const halo = `paint-order:stroke;stroke:${bg};stroke-width:4px;stroke-linejoin:round;`;

    // Diagonal iso-ratio reference lines (1:14, 1:16, 1:18)
    const ratioLines = [14, 16, 18].map(r => {
      const ey1 = 14.5, tds1 = ey1 / (r - 1.65);
      const ey2 = 25.5, tds2 = ey2 / (r - 1.65);
      const clipPts = [];
      for (let e = 14; e <= 26; e += 0.5) {
        const t = e / (r - 1.65);
        if (t >= 0.9 && t <= 1.8) clipPts.push([e, t]);
      }
      if (clipPts.length < 2) return '';
      const p0 = clipPts[0], p1 = clipPts[clipPts.length - 1];
      return `<line x1="${mapX(p0[0]).toFixed(1)}" y1="${mapY(p0[1]).toFixed(1)}" x2="${mapX(p1[0]).toFixed(1)}" y2="${mapY(p1[1]).toFixed(1)}" stroke="${line2}" stroke-dasharray="3 3" opacity="0.65"/>
              <text x="${mapX(p1[0]) - 4}" y="${mapY(p1[1]) + 12}" text-anchor="end" fill="${muted}" font-family="var(--font-mono)" font-size="9.5" style="${halo}">1:${r}</text>`;
    }).join('');

    svgA.innerHTML = `
      <!-- Grid -->
      ${[1.0, 1.2, 1.4, 1.6, 1.8].map(v => `
        <line x1="${pad.l}" y1="${mapY(v)}" x2="${W - pad.r}" y2="${mapY(v)}" stroke="${line}" stroke-width="1"/>
        <text x="${pad.l - 8}" y="${mapY(v) + 4}" text-anchor="end" fill="${muted}" font-family="var(--font-mono)" font-size="10.5">${v.toFixed(1)}%</text>
      `).join('')}
      ${[14, 16, 18, 20, 22, 24, 26].map(v => `
        <line x1="${mapX(v)}" y1="${pad.t}" x2="${mapX(v)}" y2="${H - pad.b}" stroke="${line}" stroke-width="1"/>
        <text x="${mapX(v)}" y="${H - pad.b + 16}" text-anchor="middle" fill="${muted}" font-family="var(--font-mono)" font-size="10.5">${v}%</text>
      `).join('')}

      <!-- Iso-ratio diagonals -->
      ${ratioLines}

      <!-- Ideal Golden Cup Zone -->
      <rect x="${gx1}" y="${gy1}" width="${gx2 - gx1}" height="${gy2 - gy1}" rx="4" fill="${accSoft}" stroke="${acc}" stroke-width="1.2" stroke-dasharray="4 3"/>
      <text x="${(gx1 + gx2) / 2}" y="${gy2 - 7}" text-anchor="middle" fill="${accInk}" font-size="10" font-weight="600" style="${halo}">${isZh ? '黄金杯区' : 'Ideal Zone'}</text>

      <!-- Axes -->
      <line x1="${pad.l}" y1="${H - pad.b}" x2="${W - pad.r}" y2="${H - pad.b}" stroke="${line2}" stroke-width="1"/>
      <line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${H - pad.b}" stroke="${line2}" stroke-width="1"/>
      <text x="${(pad.l + W - pad.r) / 2}" y="${H - 4}" text-anchor="middle" fill="${muted}" font-size="11">${isZh ? '萃取率 Extraction Yield (%)' : 'Extraction Yield (%)'}</text>
      <text x="${pad.l}" y="${pad.t - 7}" fill="${muted}" font-size="10.5">TDS %</text>

      <!-- Active brew point + dashed drop lines -->
      <line x1="${px}" y1="${py}" x2="${px}" y2="${H - pad.b}" stroke="${acc}" stroke-width="1" stroke-dasharray="2 3" opacity="0.7"/>
      <line x1="${pad.l}" y1="${py}" x2="${px}" y2="${py}" stroke="${acc}" stroke-width="1" stroke-dasharray="2 3" opacity="0.7"/>
      <circle cx="${px}" cy="${py}" r="11" fill="${accSoft}"/>
      <circle cx="${px}" cy="${py}" r="5.5" fill="${acc}" stroke="${bg}" stroke-width="2"/>
      <rect x="${pillX}" y="${pillY}" width="${pillW}" height="${pillH}" rx="5" fill="${bg}" stroke="${acc}" stroke-width="1"/>
      <text x="${pillX + pillW / 2}" y="${pillY + 14.5}" text-anchor="middle" fill="${accInk}" font-family="var(--font-mono)" font-size="10.5" font-weight="600">${b.ey.toFixed(1)}% EY · ${b.tds.toFixed(2)}% TDS</text>
    `;

    document.getElementById('sca-caption').innerHTML = isZh
      ? `<strong>${b.m.nameZh}</strong>（粉水比 1:${b.m.ratio.toFixed(1)} · ${state.temp}°C · ${state.grind} µm）预计萃取率 <strong>${b.ey.toFixed(1)}%</strong>，杯中浓度 <strong>${b.tds.toFixed(2)}% TDS</strong>。`
      : `<strong>${b.m.nameEn}</strong> (1:${b.m.ratio.toFixed(1)} ratio · ${state.temp}°C · ${state.grind} µm) lands at <strong>${b.ey.toFixed(1)}% EY</strong> and <strong>${b.tds.toFixed(2)}% TDS</strong>.`;

    // Panel B: 5-Attribute Sensory Balance Horizontal Bars
    document.getElementById('cup-diagnosis').textContent = isZh ? b.diagZh : b.diagEn;

    const attrs = [
      { label: isZh ? '果酸活力 Acidity' : 'Bright Acidity',    val: b.acidity },
      { label: isZh ? '焦糖甜感 Sweetness' : 'Sweetness',       val: b.sweetness },
      { label: isZh ? '风味通透 Clarity' : 'Flavor Clarity',    val: b.clarity },
      { label: isZh ? '醇厚触感 Body' : 'Tactile Body',         val: b.body },
      { label: isZh ? '干净余韵 Finish' : 'Clean Finish',       val: b.finish }
    ];

    const svgB = document.getElementById('sensory-svg');
    const rowH = 42, labelW = 132, barX = labelW + 10, barMaxW = 266;
    const trackBg = cssVar('--surface-2');

    svgB.innerHTML = attrs.map((a, i) => {
      const y = 14 + i * rowH;
      const bw = (a.val / 100) * barMaxW;
      const isPeak = a.val >= 82;
      return `
        <text x="${labelW}" y="${y + 15}" text-anchor="end" fill="${ink}" font-size="12" font-weight="${isPeak ? '600' : '500'}">${a.label}</text>
        <rect x="${barX}" y="${y + 4}" width="${barMaxW}" height="14" rx="4" fill="${trackBg}"/>
        <rect x="${barX}" y="${y + 4}" width="${bw.toFixed(1)}" height="14" rx="4" fill="${isPeak ? acc : cssVar('--s1')}" opacity="${isPeak ? '0.92' : '0.68'}"/>
        <text x="${barX + barMaxW + 10}" y="${y + 15}" fill="${isPeak ? accInk : muted}" font-family="var(--font-mono)" font-size="12" font-weight="${isPeak ? '700' : '500'}">${a.val}</text>
      `;
    }).join('');

    document.getElementById('sensory-caption').innerHTML = isZh
      ? '评分 0–100 反映相对感官表现；当萃取落入 18–22% 黄金区时，甜感与干净余韵同步达到峰值。'
      : 'Relative sensory intensity (0–100). Sweetness and clean finish peak together when extraction holds inside the 18–22% Golden Cup window.';
  }

  document.querySelectorAll('#method-tabs button').forEach(btn => {
    btn.addEventListener('click', () => {
      state.method = btn.dataset.method;
      document.querySelectorAll('#method-tabs button').forEach(b => b.setAttribute('aria-selected', String(b === btn)));
      renderSCALab();
    });
  });

  const tempSlider = document.getElementById('temp-slider');
  const tempOut = document.getElementById('temp-out');
  tempSlider.addEventListener('input', () => {
    state.temp = Number(tempSlider.value);
    tempOut.textContent = `${state.temp}°C`;
    renderSCALab();
  });

  const grindSlider = document.getElementById('grind-slider');
  const grindOut = document.getElementById('grind-out');
  grindSlider.addEventListener('input', () => {
    state.grind = Number(grindSlider.value);
    grindOut.textContent = `${state.grind} µm`;
    renderSCALab();
  });

  /* ========================================================================
     7. Chapter 03: Retina Canvas Pour-Over Trajectory
     ======================================================================== */
  const pourCanvas = document.getElementById('pour-canvas');
  const pourPlot = document.getElementById('pour-plot');
  const pourPins = document.getElementById('pour-pins');
  const pourTooltip = document.getElementById('pour-tooltip');
  const pourLegend = document.getElementById('pour-legend');
  let hoverSec = null;

  function interpTrace(trace, sec) {
    for (let i = 1; i < trace.length; i++) {
      const [t0, y0] = trace[i - 1], [t1, y1] = trace[i];
      if (sec <= t1) {
        const u = (sec - t0) / Math.max(1e-6, t1 - t0);
        return y0 + (y1 - y0) * u;
      }
    }
    return trace[trace.length - 1][1];
  }

  function renderPourLegend() {
    const isZh = state.lang === 'zh';
    pourLegend.innerHTML = POUR_RECIPES.map(r => {
      const pressed = state.visiblePours.has(r.id);
      const dimmed = state.hoverPour && state.hoverPour !== r.id;
      return `
        <li class="${dimmed ? 'is-dimmed' : ''}" style="--series: var(${r.colorVar});">
          <button type="button" data-pour-toggle="${r.id}" aria-pressed="${pressed}">
            <span class="tl-head"><span class="tl-dot"></span><span>${isZh ? r.nameZh : r.nameEn}</span></span>
            <span class="tl-val"><b>${r.finalEY.toFixed(1)}% EY</b> · ${r.finalTDS.toFixed(2)}% TDS</span>
          </button>
        </li>`;
    }).join('');

    pourLegend.querySelectorAll('[data-pour-toggle]').forEach(btn => {
      const id = btn.dataset.pourToggle;
      btn.addEventListener('click', () => {
        if (state.visiblePours.has(id) && state.visiblePours.size > 1) state.visiblePours.delete(id);
        else state.visiblePours.add(id);
        renderPourLegend();
        drawPourCanvas();
      });
      btn.addEventListener('mouseenter', () => {
        state.hoverPour = id;
        pourLegend.querySelectorAll('li').forEach(li => li.classList.toggle('is-dimmed', li.querySelector('button').dataset.pourToggle !== id));
        drawPourCanvas();
      });
      btn.addEventListener('mouseleave', () => {
        state.hoverPour = null;
        pourLegend.querySelectorAll('li').forEach(li => li.classList.remove('is-dimmed'));
        drawPourCanvas();
      });
    });
  }

  function getPourGeom() {
    const rect = pourCanvas.getBoundingClientRect();
    const w = Math.max(300, rect.width);
    const h = Math.max(250, rect.height);
    const pad = { l: 48, r: 22, t: 28, b: 34 };
    const xMap = (s) => pad.l + (s / 180) * (w - pad.l - pad.r);
    const yMap = (ey) => pad.t + (1 - ey / 24) * (h - pad.t - pad.b);
    return { w, h, pad, xMap, yMap };
  }

  function drawPourCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { w, h, pad, xMap, yMap } = getPourGeom();
    pourCanvas.width = Math.round(w * dpr);
    pourCanvas.height = Math.round(h * dpr);
    const ctx = pourCanvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const line = cssVar('--line');
    const muted = cssVar('--muted');
    const ink = cssVar('--ink');
    const surface = cssVar('--surface');
    const accSoft = cssVar('--accent-soft');
    const mono = cssVar('--font-mono');

    // Ideal 18–22% EY horizontal target band
    ctx.fillStyle = accSoft;
    ctx.fillRect(pad.l, yMap(22), w - pad.l - pad.r, yMap(18) - yMap(22));

    // Grid & Y ticks
    ctx.font = `400 11px ${mono}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (const yv of [0, 6, 12, 18, 22]) {
      const py = Math.round(yMap(yv)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(pad.l, py);
      ctx.lineTo(w - pad.r, py);
      ctx.strokeStyle = yv === 18 || yv === 22 ? cssVar('--line-2') : line;
      ctx.setLineDash(yv === 18 || yv === 22 ? [4, 4] : []);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = muted;
      ctx.fillText(`${yv}%`, pad.l - 9, py);
    }

    // X ticks (0:00 .. 3:00)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (const s of [0, 30, 60, 90, 120, 150, 180]) {
      const mins = Math.floor(s / 60), secs = String(s % 60).padStart(2, '0');
      ctx.fillStyle = muted;
      ctx.fillText(`${mins}:${secs}`, xMap(s), h - pad.b + 10);
    }

    // Smooth curves
    for (const rec of POUR_RECIPES) {
      if (!state.visiblePours.has(rec.id)) continue;
      const col = cssVar(rec.colorVar);
      const isDim = state.hoverPour && state.hoverPour !== rec.id;
      ctx.save();
      ctx.globalAlpha = isDim ? 0.2 : 1;
      ctx.strokeStyle = col;
      ctx.lineWidth = rec.id === 'pulse' || state.hoverPour === rec.id ? 2.6 : 1.9;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      rec.trace.forEach(([t, y], i) => {
        const px = xMap(t), py = yMap(y);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      const last = rec.trace[rec.trace.length - 1];
      ctx.beginPath();
      ctx.arc(xMap(last[0]), yMap(last[1]), 3.5, 0, Math.PI * 2);
      ctx.fillStyle = col;
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = surface;
      ctx.stroke();
      ctx.restore();
    }

    // Hover crosshair
    if (hoverSec !== null) {
      const cx = xMap(hoverSec);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, pad.t);
      ctx.lineTo(cx, h - pad.b);
      ctx.strokeStyle = ink;
      ctx.globalAlpha = 0.25;
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.restore();

      for (const rec of POUR_RECIPES) {
        if (!state.visiblePours.has(rec.id)) continue;
        const val = interpTrace(rec.trace, hoverSec);
        ctx.beginPath();
        ctx.arc(cx, yMap(val), 4, 0, Math.PI * 2);
        ctx.fillStyle = cssVar(rec.colorVar);
        ctx.fill();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = surface;
        ctx.stroke();
      }
    }

    // Phase pins along default pulse curve
    const showPins = state.visiblePours.has('pulse');
    pourPins.innerHTML = showPins ? POUR_PHASES.map((ph, i) => `
      <button type="button" class="traj-pin"
        style="left:${xMap(ph.t)}px; top:${yMap(ph.y)}px;"
        aria-pressed="${i === state.activePhase}"
        aria-label="Phase ${ph.idx}"
        data-phase="${i}">
        <span>${ph.idx}</span>
      </button>`).join('') : '';

    pourPins.querySelectorAll('[data-phase]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activePhase = Number(btn.dataset.phase);
        renderPhaseCard();
        drawPourCanvas();
      });
    });
  }

  function renderPhaseCard() {
    const ph = POUR_PHASES[state.activePhase];
    const isZh = state.lang === 'zh';
    document.getElementById('pms-badge').textContent = isZh
      ? `阶段 ${ph.idx} / ${POUR_PHASES.length} · 三段均衡注水`
      : `Phase ${ph.idx} / ${POUR_PHASES.length} · 3-Pulse Balanced`;
    document.getElementById('pms-title').textContent = isZh ? ph.titleZh : ph.titleEn;
    document.getElementById('pms-desc').textContent = isZh ? ph.descZh : ph.descEn;
    const rawM = isZh ? ph.metricsZh : ph.metricsEn;
    document.getElementById('pms-metrics').innerHTML = rawM.split(' · ').map(p => {
      const [k, v] = p.split(': ');
      return `<span>${k}: <strong>${v}</strong></span>`;
    }).join('');
    document.getElementById('pms-prev').disabled = state.activePhase === 0;
    document.getElementById('pms-next').disabled = state.activePhase === POUR_PHASES.length - 1;
  }

  document.getElementById('pms-prev').addEventListener('click', () => {
    if (state.activePhase > 0) { state.activePhase--; renderPhaseCard(); drawPourCanvas(); }
  });
  document.getElementById('pms-next').addEventListener('click', () => {
    if (state.activePhase < POUR_PHASES.length - 1) { state.activePhase++; renderPhaseCard(); drawPourCanvas(); }
  });

  pourCanvas.addEventListener('mousemove', (e) => {
    const rect = pourCanvas.getBoundingClientRect();
    const { w, pad } = getPourGeom();
    const rx = e.clientX - rect.left;
    const sec = Math.max(0, Math.min(180, ((rx - pad.l) / (w - pad.l - pad.r)) * 180));
    hoverSec = sec;
    drawPourCanvas();

    const mins = Math.floor(sec / 60), rem = String(Math.round(sec % 60)).padStart(2, '0');
    const isZh = state.lang === 'zh';
    const rows = POUR_RECIPES.filter(r => state.visiblePours.has(r.id))
      .map(r => ({ r, v: interpTrace(r.trace, sec) }))
      .sort((a, b) => b.v - a.v);

    pourTooltip.innerHTML = `
      <div class="tt-time">${isZh ? '冲煮时刻' : 'Brew time'} ${mins}:${rem}</div>
      ${rows.map(({ r, v }) => `
        <div class="tt-row">
          <span class="tl-dot" style="background:var(${r.colorVar})"></span>
          <span>${isZh ? r.nameZh : r.nameEn}</span>
          <b>${v.toFixed(1)}% EY</b>
        </div>`).join('')}`;
    pourTooltip.hidden = false;
    const tipX = rx > w * 0.58 ? Math.max(12, rx - 210) : Math.min(w - 208, rx + 16);
    pourTooltip.style.left = `${tipX}px`;
  });

  pourCanvas.addEventListener('mouseleave', () => {
    hoverSec = null;
    pourTooltip.hidden = true;
    drawPourCanvas();
  });

  /* ========================================================================
     8. Chapter 04: Single-Origin Harvest Atlas + Tasting Card Modal
     ======================================================================== */
  const lotDialog = document.getElementById('lot-dialog');

  function openLotModal(item) {
    const isZh = state.lang === 'zh';
    document.getElementById('dlg-kicker').textContent = `${item.proc.toUpperCase()} · ${item.region.toUpperCase()}`;
    document.getElementById('dlg-title').textContent = isZh ? item.lotZh : item.lot;
    document.getElementById('dlg-sub').textContent = `${item.varietal} · ${item.elev}`;
    document.getElementById('dlg-body').innerHTML = `
      <div class="dlg-kpis">
        <div class="dlg-kpi"><span>${isZh ? '建议水温' : 'Target Temp'}</span><strong>${item.temp}</strong></div>
        <div class="dlg-kpi"><span>${isZh ? '建议粉水比' : 'Brew Ratio'}</span><strong>${item.ratio}</strong></div>
        <div class="dlg-kpi"><span>${isZh ? '杯测评分' : 'Cupping Score'}</span><strong>${item.score.toFixed(1)}</strong></div>
      </div>
      <p class="dlg-notes">${isZh ? item.notesZh : item.notesEn}</p>
      <div class="dlg-tags" style="margin-bottom:14px;">
        ${item.tags.map(t => `<span class="dlg-tag">${t}</span>`).join('')}
      </div>
      <div class="recipe-card" style="margin:0;">
        <div class="recipe-bar"><span class="mono">${isZh ? '推荐冲煮参数' : 'Recommended Spec'}</span></div>
        <pre><code>${item.recipe}</code></pre>
      </div>
    `;
    lotDialog.showModal();
  }

  function renderOrigins() {
    const isZh = state.lang === 'zh';
    const q = state.search.trim().toLowerCase();
    const procMapZh = { Washed: '水洗', Natural: '日晒', Honey: '蜜处理', Anaerobic: '厌氧' };
    const filtered = ORIGINS.filter(o => {
      const pOk = state.proc === 'all' || o.proc === state.proc;
      const hay = `${o.lot} ${o.lotZh} ${o.region} ${o.varietal} ${o.notesEn} ${o.notesZh} ${o.proc}`.toLowerCase();
      return pOk && (!q || hay.includes(q));
    });

    const body = document.getElementById('origin-body');
    if (filtered.length === 0) {
      body.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:28px; color:var(--muted);">${isZh ? '未找到匹配的产区微批次' : 'No matching harvests found.'}</td></tr>`;
    } else {
      body.innerHTML = filtered.map(o => {
        const heat = Math.round(Math.max(8, Math.min(26, ((o.score - 88.5) / 5.0) * 24)));
        return `
          <tr data-lot-idx="${ORIGINS.indexOf(o)}" tabindex="0">
            <td>
              <span class="lot-name">${isZh ? o.lotZh : o.lot}</span>
              <span class="lot-notes">${isZh ? o.notesZh : o.notesEn}</span>
            </td>
            <td><span class="cat-tag">${isZh ? procMapZh[o.proc] : o.proc}</span></td>
            <td class="mono">${o.elev}</td>
            <td class="mono">${o.temp}</td>
            <td class="mono">${o.ratio}</td>
            <td><span class="score-pill" style="--heat:${heat}%">${o.score.toFixed(1)}</span></td>
          </tr>`;
      }).join('');

      body.querySelectorAll('tr[data-lot-idx]').forEach(tr => {
        const open = () => openLotModal(ORIGINS[Number(tr.dataset.lotIdx)]);
        tr.addEventListener('click', open);
        tr.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
      });
    }

    document.getElementById('origin-count').textContent = isZh
      ? `当前显示 ${filtered.length} / ${ORIGINS.length} 支微批次 · 点击任意行打开专属杯测与冲煮参数卡。`
      : `Showing ${filtered.length} of ${ORIGINS.length} harvests · Click any row to open its tasting & recipe card.`;
  }

  document.querySelectorAll('#proc-filter button').forEach(btn => {
    btn.addEventListener('click', () => {
      state.proc = btn.dataset.proc;
      document.querySelectorAll('#proc-filter button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      renderOrigins();
    });
  });

  document.getElementById('origin-search').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderOrigins();
  });

  document.getElementById('dlg-close').addEventListener('click', () => lotDialog.close());
  lotDialog.addEventListener('click', (e) => { if (e.target === lotDialog) lotDialog.close(); });

  /* ========================================================================
     9. Copy Recipe Button
     ======================================================================== */
  document.querySelectorAll('[data-copy-target]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const el = document.getElementById(btn.dataset.copyTarget);
      if (!el) return;
      try { await navigator.clipboard.writeText(el.textContent); } catch {}
      const orig = btn.textContent;
      btn.textContent = state.lang === 'zh' ? '已复制 ✓' : 'Copied ✓';
      setTimeout(() => { btn.textContent = orig; }, 1600);
    });
  });

  /* ========================================================================
     10. Initial Render & Responsive Redraw
     ======================================================================== */
  function redrawAll() {
    renderSCALab();
    drawPourCanvas();
  }

  renderPourLegend();
  renderPhaseCard();
  renderOrigins();
  redrawAll();

  const ro = new ResizeObserver(() => drawPourCanvas());
  ro.observe(pourPlot);
})();
