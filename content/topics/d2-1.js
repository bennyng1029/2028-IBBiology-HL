/* D2.1 Cell and nuclear division — IB Biology (first assessment 2025). Original explanations; see docs/syllabus-d.md for the guide statements. */
(function () {
  var L = function (en, ja, zh) { return { en: en, ja: ja, zh: zh }; };

  /* ---- Scaled inline SVG 1: Mitosis vs Meiosis I & II comparison (2n = 4) ---- */
  function divisionComparisonSvg(lang) {
    var T = {
      aria: {
        en: "Diagram comparing mitosis and meiosis starting from a diploid parent cell with 2n = 4 chromosomes",
        ja: "2n = 4 の二倍体親細胞から始まる体細胞分裂（有糸分裂）と減数分裂の比較図",
        zh: "比較由二倍體親細胞 (2n = 4) 開始的有絲分裂與減數分裂示意圖"
      },
      mitTitle: { en: "Mitosis (2n = 4 → 2n = 4)", ja: "体細胞分裂 (2n = 4 → 2n = 4)", zh: "有絲分裂 (2n = 4 → 2n = 4)" },
      meiTitle: { en: "Meiosis (2n = 4 → n = 2)", ja: "減数分裂 (2n = 4 → n = 2)", zh: "減數分裂 (2n = 4 → n = 2)" },
      parent: { en: "Diploid (2n = 4)", ja: "二倍体 (2n = 4)", zh: "二倍體 (2n = 4)" },
      sPhase: { en: "After S phase", ja: "S期複製後", zh: "S期複製後" },
      mitDiv: { en: "1 nuclear division", ja: "核分裂 1回", zh: "1 次核分裂" },
      sisSep: { en: "Sister chromatids separate", ja: "姉妹染色分体が分離", zh: "姊妹染色單體分離" },
      mei1: { en: "Meiosis I (2n → n)", ja: "減数第一分裂 (2n → n)", zh: "減數分裂 I (2n → n)" },
      homSep: { en: "Homologous pairs separate", ja: "相同染色体が分離", zh: "同源染色體分離" },
      mei2: { en: "Meiosis II", ja: "減数第二分裂", zh: "減數分裂 II" },
      identical: { en: "2 identical 2n cells", ja: "同一な 2n 細胞 ×2", zh: "2 個相同 2n 細胞" },
      varied: { en: "4 varied haploid (n = 2) cells", ja: "多様な半数体 (n = 2) ×4", zh: "4 個多樣單倍體 (n = 2) 細胞" }
    };
    var mk = "d21-arr-" + lang;
    return '<figure><svg viewBox="0 0 480 270" width="100%" style="max-width:560px;height:auto;font-family:var(--font-body,sans-serif)" role="img" aria-label="' + T.aria[lang] + '">' +
      '<defs><marker id="' + mk + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-2,#364254)"/></marker></defs>' +
      /* Left & Right background cards */
      '<rect x="6" y="6" width="222" height="258" rx="6" fill="var(--surface-2,#edf1f6)" stroke="var(--line,#d3dae5)"/>' +
      '<rect x="238" y="6" width="236" height="258" rx="6" fill="var(--surface-2,#edf1f6)" stroke="var(--line,#d3dae5)"/>' +
      '<text x="117" y="25" font-size="11.5" font-weight="700" text-anchor="middle" fill="var(--accent-ink,#075363)">' + T.mitTitle[lang] + '</text>' +
      '<text x="356" y="25" font-size="11.5" font-weight="700" text-anchor="middle" fill="var(--theme-d,#9c4808)">' + T.meiTitle[lang] + '</text>' +

      /* MITOSIS SIDE */
      '<circle cx="117" cy="66" r="26" fill="var(--surface,#ffffff)" stroke="var(--accent,#0a6c7d)" stroke-width="1.8"/>' +
      /* 4 replicated X chromosomes inside parent */
      '<g stroke-width="2.2" stroke-linecap="round">' +
      '<path d="M101 55 L107 71 M107 55 L101 71" stroke="var(--accent,#0a6c7d)"/>' +
      '<path d="M111 55 L117 71 M117 55 L111 71" stroke="var(--theme-d,#9c4808)"/>' +
      '<path d="M122 61 L126 73 M126 61 L122 73" stroke="var(--accent,#0a6c7d)"/>' +
      '<path d="M130 61 L134 73 M134 61 L130 73" stroke="var(--theme-d,#9c4808)"/>' +
      '</g>' +
      '<text x="117" y="47" font-size="9" text-anchor="middle" fill="var(--muted,#566376)">' + T.parent[lang] + ' · ' + T.sPhase[lang] + '</text>' +
      '<line x1="117" y1="94" x2="82" y2="174" stroke="var(--ink-2,#364254)" stroke-width="1.5" marker-end="url(#' + mk + ')"/>' +
      '<line x1="117" y1="94" x2="152" y2="174" stroke="var(--ink-2,#364254)" stroke-width="1.5" marker-end="url(#' + mk + ')"/>' +
      '<rect x="47" y="118" width="140" height="32" rx="4" fill="var(--surface,#ffffff)" stroke="var(--line,#d3dae5)"/>' +
      '<text x="117" y="132" font-size="9.5" font-weight="600" text-anchor="middle" fill="var(--ink,#101826)">' + T.mitDiv[lang] + '</text>' +
      '<text x="117" y="144" font-size="9" text-anchor="middle" fill="var(--muted,#566376)">' + T.sisSep[lang] + '</text>' +
      /* Two diploid daughter cells */
      '<circle cx="76" cy="206" r="24" fill="var(--surface,#ffffff)" stroke="var(--accent,#0a6c7d)" stroke-width="1.8"/>' +
      '<circle cx="158" cy="206" r="24" fill="var(--surface,#ffffff)" stroke="var(--accent,#0a6c7d)" stroke-width="1.8"/>' +
      '<g stroke-width="2.2" stroke-linecap="round">' +
      '<line x1="64" y1="196" x2="64" y2="213" stroke="var(--accent,#0a6c7d)"/>' +
      '<line x1="72" y1="196" x2="72" y2="213" stroke="var(--theme-d,#9c4808)"/>' +
      '<line x1="80" y1="201" x2="80" y2="213" stroke="var(--accent,#0a6c7d)"/>' +
      '<line x1="88" y1="201" x2="88" y2="213" stroke="var(--theme-d,#9c4808)"/>' +
      '<line x1="146" y1="196" x2="146" y2="213" stroke="var(--accent,#0a6c7d)"/>' +
      '<line x1="154" y1="196" x2="154" y2="213" stroke="var(--theme-d,#9c4808)"/>' +
      '<line x1="162" y1="201" x2="162" y2="213" stroke="var(--accent,#0a6c7d)"/>' +
      '<line x1="170" y1="201" x2="170" y2="213" stroke="var(--theme-d,#9c4808)"/>' +
      '</g>' +
      '<text x="117" y="248" font-size="10" font-weight="600" text-anchor="middle" fill="var(--accent-ink,#075363)">' + T.identical[lang] + '</text>' +

      /* MEIOSIS SIDE */
      '<circle cx="356" cy="64" r="25" fill="var(--surface,#ffffff)" stroke="var(--theme-d,#9c4808)" stroke-width="1.8"/>' +
      /* Bivalent with chiasma/crossing over */
      '<g stroke-width="2.1" stroke-linecap="round">' +
      '<path d="M341 54 L347 71 M347 54 L341 71" stroke="var(--accent,#0a6c7d)"/>' +
      '<path d="M350 54 L356 71 M356 54 L350 71" stroke="var(--theme-d,#9c4808)"/>' +
      '<circle cx="348.5" cy="67" r="2.2" fill="var(--bad,#b93227)" stroke="none"/>' +
      '<path d="M362 60 L366 72 M366 60 L362 72" stroke="var(--accent,#0a6c7d)"/>' +
      '<path d="M369 60 L373 72 M373 60 L369 72" stroke="var(--theme-d,#9c4808)"/>' +
      '</g>' +
      /* Meiosis I arrows */
      '<line x1="342" y1="88" x2="308" y2="118" stroke="var(--ink-2,#364254)" stroke-width="1.4" marker-end="url(#' + mk + ')"/>' +
      '<line x1="370" y1="88" x2="404" y2="118" stroke="var(--ink-2,#364254)" stroke-width="1.4" marker-end="url(#' + mk + ')"/>' +
      '<text x="356" y="102" font-size="9" font-weight="700" text-anchor="middle" fill="var(--theme-d,#9c4808)">' + T.mei1[lang] + '</text>' +
      '<text x="356" y="113" font-size="8.5" text-anchor="middle" fill="var(--muted,#566376)">' + T.homSep[lang] + '</text>' +
      /* Two haploid intermediate cells (n = 2, replicated chromatids with recombinant tips) */
      '<circle cx="300" cy="140" r="20" fill="var(--surface,#ffffff)" stroke="var(--theme-d,#9c4808)" stroke-width="1.6"/>' +
      '<circle cx="412" cy="140" r="20" fill="var(--surface,#ffffff)" stroke="var(--theme-d,#9c4808)" stroke-width="1.6"/>' +
      '<g stroke-width="2" stroke-linecap="round">' +
      '<path d="M290 131 L296 147 M296 131 L290 147" stroke="var(--accent,#0a6c7d)"/>' +
      '<line x1="294" y1="143" x2="296" y2="147" stroke="var(--theme-d,#9c4808)"/>' +
      '<path d="M304 136 L308 148 M308 136 L304 148" stroke="var(--theme-d,#9c4808)"/>' +
      '<path d="M402 131 L408 147 M408 131 L402 147" stroke="var(--theme-d,#9c4808)"/>' +
      '<line x1="402" y1="143" x2="404" y2="147" stroke="var(--accent,#0a6c7d)"/>' +
      '<path d="M416 136 L420 148 M420 136 L416 148" stroke="var(--accent,#0a6c7d)"/>' +
      '</g>' +
      /* Meiosis II arrows */
      '<line x1="292" y1="160" x2="274" y2="190" stroke="var(--ink-2,#364254)" stroke-width="1.3" marker-end="url(#' + mk + ')"/>' +
      '<line x1="308" y1="160" x2="326" y2="190" stroke="var(--ink-2,#364254)" stroke-width="1.3" marker-end="url(#' + mk + ')"/>' +
      '<line x1="404" y1="160" x2="386" y2="190" stroke="var(--ink-2,#364254)" stroke-width="1.3" marker-end="url(#' + mk + ')"/>' +
      '<line x1="420" y1="160" x2="438" y2="190" stroke="var(--ink-2,#364254)" stroke-width="1.3" marker-end="url(#' + mk + ')"/>' +
      '<text x="356" y="177" font-size="9" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">' + T.mei2[lang] + '</text>' +
      /* Four haploid gametes (n = 2, unreplicated) */
      '<circle cx="272" cy="212" r="17" fill="var(--surface,#ffffff)" stroke="var(--good,#14724a)" stroke-width="1.6"/>' +
      '<circle cx="328" cy="212" r="17" fill="var(--surface,#ffffff)" stroke="var(--good,#14724a)" stroke-width="1.6"/>' +
      '<circle cx="384" cy="212" r="17" fill="var(--surface,#ffffff)" stroke="var(--good,#14724a)" stroke-width="1.6"/>' +
      '<circle cx="440" cy="212" r="17" fill="var(--surface,#ffffff)" stroke="var(--good,#14724a)" stroke-width="1.6"/>' +
      '<g stroke-width="2" stroke-linecap="round">' +
      '<line x1="268" y1="203" x2="268" y2="219" stroke="var(--accent,#0a6c7d)"/><line x1="276" y1="208" x2="276" y2="219" stroke="var(--theme-d,#9c4808)"/>' +
      '<line x1="324" y1="203" x2="324" y2="215" stroke="var(--accent,#0a6c7d)"/><line x1="324" y1="215" x2="324" y2="219" stroke="var(--theme-d,#9c4808)"/><line x1="332" y1="208" x2="332" y2="219" stroke="var(--theme-d,#9c4808)"/>' +
      '<line x1="380" y1="203" x2="380" y2="215" stroke="var(--theme-d,#9c4808)"/><line x1="380" y1="215" x2="380" y2="219" stroke="var(--accent,#0a6c7d)"/><line x1="388" y1="208" x2="388" y2="219" stroke="var(--accent,#0a6c7d)"/>' +
      '<line x1="436" y1="203" x2="436" y2="219" stroke="var(--theme-d,#9c4808)"/><line x1="444" y1="208" x2="444" y2="219" stroke="var(--accent,#0a6c7d)"/>' +
      '</g>' +
      '<text x="356" y="248" font-size="10" font-weight="600" text-anchor="middle" fill="var(--good,#14724a)">' + T.varied[lang] + '</text>' +
      '</svg>' +
      '<figcaption>' + {
        en: "Mitosis separates sister chromatids in a single division to preserve diploid number (2n = 4). Meiosis halves chromosome number in meiosis I (reduction division, 2n → n) and separates sister chromatids in meiosis II, combining crossing over and random orientation to produce four genetically distinct haploid cells.",
        ja: "体細胞分裂は1回の分裂で姉妹染色分体を分離し二倍体 (2n = 4) を保つ。減数分裂は減数第一分裂で染色体数を半減させ (2n → n)、減数第二分裂で姉妹染色分体を分離して、乗換えとランダム配向により4つの多様な半数体細胞を生じる。",
        zh: "有絲分裂透過一次分裂分離姊妹染色單體以維持二倍體數目 (2n = 4)。減數分裂在減數分裂 I 令染色體數目減半（減數階段，2n → n），並在減數分裂 II 分離姊妹染色單體，結合互換與隨機排列產生四個遺傳多樣的單倍體細胞。"
      }[lang] + '</figcaption></figure>';
  }

  /* ---- Scaled inline SVG 2: Cyclin concentration curves across the cell cycle (AHL D2.1.15) ---- */
  function cyclinCurvesSvg(lang) {
    var T = {
      aria: {
        en: "Graph showing relative concentrations of cyclins D, E, A and B across the G1, S, G2 and M phases of the cell cycle, with G1, G2 and M checkpoints",
        ja: "細胞周期の G1・S・G2・M 期におけるサイクリン D・E・A・B の相対濃度の推移と G1・G2・M チェックポイントを示すグラフ",
        zh: "顯示細胞週期 G1、S、G2 及 M 期中細胞週期蛋白 D、E、A 和 B 相對濃度變化及 G1、G2、M 檢查點的圖表"
      },
      yLbl: { en: "Relative cyclin concentration (a.u.)", ja: "サイクリン相対濃度 (任意単位)", zh: "細胞週期蛋白相對濃度 (任意單位)" },
      xLbl: { en: "Cell cycle phase", ja: "細胞周期の時期", zh: "細胞週期階段" },
      cp1: { en: "G₁ checkpoint", ja: "G₁ チェックポイント", zh: "G₁ 檢查點" },
      cp2: { en: "G₂ checkpoint", ja: "G₂ チェックポイント", zh: "G₂ 檢查點" },
      cp3: { en: "M checkpoint", ja: "M チェックポイント", zh: "M 檢查點" },
      cycD: { en: "Cyclin D", ja: "サイクリン D", zh: "細胞週期蛋白 D" },
      cycE: { en: "Cyclin E", ja: "サイクリン E", zh: "細胞週期蛋白 E" },
      cycA: { en: "Cyclin A", ja: "サイクリン A", zh: "細胞週期蛋白 A" },
      cycB: { en: "Cyclin B", ja: "サイクリン B", zh: "細胞週期蛋白 B" }
    };
    /* Plot x: 56..426 (width 370). G1: 56..182, S: 182..282, G2: 282..358, M: 358..426. y: 34..186 */
    return '<figure><svg viewBox="0 0 460 250" width="100%" style="max-width:540px;height:auto;font-family:var(--font-body,sans-serif)" role="img" aria-label="' + T.aria[lang] + '">' +
      '<rect x="56" y="34" width="126" height="152" fill="var(--surface-2,#edf1f6)" opacity="0.55"/>' +
      '<rect x="182" y="34" width="100" height="152" fill="var(--accent-soft,#dceff2)" opacity="0.35"/>' +
      '<rect x="282" y="34" width="76" height="152" fill="var(--surface-2,#edf1f6)" opacity="0.55"/>' +
      '<rect x="358" y="34" width="68" height="152" fill="var(--ahl-soft,#eee9fb)" opacity="0.55"/>' +
      /* Grid lines */
      '<g stroke="var(--line,#d3dae5)" stroke-width="0.9">' +
      '<line x1="56" y1="148" x2="426" y2="148"/><line x1="56" y1="110" x2="426" y2="110"/><line x1="56" y1="72" x2="426" y2="72"/><line x1="56" y1="34" x2="426" y2="34"/>' +
      '<line x1="182" y1="34" x2="182" y2="186" stroke-dasharray="4 3"/>' +
      '<line x1="282" y1="34" x2="282" y2="186" stroke-dasharray="4 3"/>' +
      '<line x1="358" y1="34" x2="358" y2="186" stroke-dasharray="4 3"/>' +
      '</g>' +
      /* Axes */
      '<path d="M56 30 V186 H430" fill="none" stroke="var(--ink,#101826)" stroke-width="1.6"/>' +
      /* Checkpoint vertical markers */
      '<g stroke="var(--warn,#8a5200)" stroke-width="1.4" stroke-dasharray="2 3">' +
      '<line x1="168" y1="34" x2="168" y2="186"/>' +
      '<line x1="344" y1="34" x2="344" y2="186"/>' +
      '<line x1="392" y1="34" x2="392" y2="186"/>' +
      '</g>' +
      /* Cyclin D */
      '<path d="M56 184 C82 140, 122 118, 175 114 L334 116 C368 120, 392 166, 418 184" fill="none" stroke="var(--theme-d,#9c4808)" stroke-width="2.4"/>' +
      /* Cyclin E */
      '<path d="M56 185 L120 183 C148 178, 166 84, 182 84 C198 84, 214 170, 256 184 L426 185" fill="none" stroke="var(--good,#14724a)" stroke-width="2.4"/>' +
      /* Cyclin A */
      '<path d="M56 185 L178 184 C216 176, 256 64, 314 60 C344 60, 360 122, 378 184 L426 185" fill="none" stroke="var(--accent,#0a6c7d)" stroke-width="2.5"/>' +
      /* Cyclin B */
      '<path d="M56 185 L268 184 C308 180, 344 42, 372 40 C385 40, 391 154, 405 184 L426 185" fill="none" stroke="var(--ahl,#6238cc)" stroke-width="2.6"/>' +
      /* Phase labels */
      '<g font-size="11.5" font-weight="700" fill="var(--ink,#101826)" text-anchor="middle">' +
      '<text x="119" y="203">G₁</text><text x="232" y="203">S</text><text x="320" y="203">G₂</text><text x="392" y="203">M</text>' +
      '</g>' +
      '<text x="241" y="222" font-size="11" font-weight="600" text-anchor="middle" fill="var(--ink,#101826)">' + T.xLbl[lang] + '</text>' +
      '<text x="16" y="110" font-size="10.5" font-weight="600" text-anchor="middle" fill="var(--ink,#101826)" transform="rotate(-90 16 110)">' + T.yLbl[lang] + '</text>' +
      /* Y ticks */
      '<g font-size="9.5" fill="var(--muted,#566376)" text-anchor="end">' +
      '<text x="50" y="189">0</text><text x="50" y="114">50</text><text x="50" y="38">100</text>' +
      '</g>' +
      /* Checkpoint labels */
      '<g font-size="8.5" font-weight="700" fill="var(--warn,#8a5200)" text-anchor="middle">' +
      '<text x="148" y="46">' + T.cp1[lang] + '</text>' +
      '<text x="324" y="46">' + T.cp2[lang] + '</text>' +
      '<text x="410" y="57">' + T.cp3[lang] + '</text>' +
      '</g>' +
      /* Legend top */
      '<g font-size="10" font-weight="600" fill="var(--ink,#101826)">' +
      '<line x1="60" y1="15" x2="78" y2="15" stroke="var(--theme-d,#9c4808)" stroke-width="2.5"/><text x="82" y="18">' + T.cycD[lang] + '</text>' +
      '<line x1="154" y1="15" x2="172" y2="15" stroke="var(--good,#14724a)" stroke-width="2.5"/><text x="176" y="18">' + T.cycE[lang] + '</text>' +
      '<line x1="248" y1="15" x2="266" y2="15" stroke="var(--accent,#0a6c7d)" stroke-width="2.5"/><text x="270" y="18">' + T.cycA[lang] + '</text>' +
      '<line x1="342" y1="15" x2="360" y2="15" stroke="var(--ahl,#6238cc)" stroke-width="2.5"/><text x="364" y="18">' + T.cycB[lang] + '</text>' +
      '</g>' +
      '</svg><figcaption>' + {
        en: "Oscillating levels of cyclins D, E, A and B activate cyclin-dependent kinases (CDKs) to coordinate progression past the G₁, G₂ and M checkpoints.",
        ja: "サイクリン D・E・A・B の濃度が周期的に増減してサイクリン依存性キナーゼ (CDK) を活性化し、G₁・G₂・M チェックポイントの通過を制御する。",
        zh: "細胞週期蛋白 D、E、A 和 B 的濃度週期性升降，激活細胞週期蛋白依賴性激酶 (CDK)，協調細胞通過 G₁、G₂ 及 M 檢查點。"
      }[lang] + '</figcaption></figure>';
  }

  /* ---- Scaled inline SVG 3: Paper 1B Cyclin Q14 Data Graph ---- */
  function q14CyclinDataSvg(lang) {
    var T = {
      aria: {
        en: "Experimental graph showing concentrations of two cyclins (X and Y) over 24 hours in synchronised dividing mammalian cells",
        ja: "同調培養した哺乳類分裂細胞における24時間のサイクリン X と Y の濃度変化グラフ",
        zh: "同步分裂哺乳類細胞在 24 小時內兩種細胞週期蛋白（X 與 Y）濃度變化的實驗圖表"
      },
      yLbl: { en: "Cyclin concentration (ng cm⁻³)", ja: "サイクリン濃度 (ng cm⁻³)", zh: "細胞週期蛋白濃度 (ng cm⁻³)" },
      xLbl: { en: "Time after cell-cycle release (h)", ja: "同調解除後の時間 (h)", zh: "解除同步後時間 (h)" },
      cX: { en: "Cyclin X", ja: "サイクリン X", zh: "細胞週期蛋白 X" },
      cY: { en: "Cyclin Y", ja: "サイクリン Y", zh: "細胞週期蛋白 Y" },
      mit: { en: "Mitosis observed", ja: "有糸分裂を観察", zh: "觀察到有絲分裂" },
      cap: {
        en: "Synchronised cells enter S phase at 8 h, G₂ at 14 h, and mitosis (shaded band) between 18 h and 21 h (illustrative data).",
        ja: "同調細胞は 8 h で S 期、14 h で G₂ 期に入り、18〜21 h（網掛け帯）に有糸分裂を行う（説明用データ）。",
        zh: "同步化細胞於 8 小時進入 S 期、14 小時進入 G₂ 期，並於 18 至 21 小時（陰影區間）進行有絲分裂（示意數據）。"
      }
    };
    /* x: 54..414 (15 px per hour, 0..24 h); y: 180 (0) to 30 (100), 1.5 px per unit */
    return '<figure><svg viewBox="0 0 440 235" width="100%" style="max-width:520px;height:auto;font-family:var(--font-body,sans-serif)" role="img" aria-label="' + T.aria[lang] + '">' +
      /* Mitosis shaded band 18h (x=324) to 21h (x=369) */
      '<rect x="324" y="30" width="45" height="150" fill="var(--ahl-soft,#eee9fb)" opacity="0.8"/>' +
      '<text x="346.5" y="42" font-size="8.5" font-weight="700" text-anchor="middle" fill="var(--ahl,#6238cc)">' + T.mit[lang] + '</text>' +
      '<g stroke="var(--line,#d3dae5)" stroke-width="0.9">' +
      '<line x1="54" y1="150" x2="414" y2="150"/><line x1="54" y1="120" x2="414" y2="120"/><line x1="54" y1="90" x2="414" y2="90"/><line x1="54" y1="60" x2="414" y2="60"/><line x1="54" y1="30" x2="414" y2="30"/>' +
      '<line x1="114" y1="30" x2="114" y2="180"/><line x1="174" y1="30" x2="174" y2="180"/><line x1="234" y1="30" x2="234" y2="180"/><line x1="294" y1="30" x2="294" y2="180"/><line x1="354" y1="30" x2="354" y2="180"/><line x1="414" y1="30" x2="414" y2="180"/>' +
      '</g>' +
      '<path d="M54 26 V180 H420" fill="none" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      /* Cyclin X (like Cyclin E: peaks at 8h=174, conc 68 -> y=78) */
      '<polyline fill="none" stroke="var(--good,#14724a)" stroke-width="2.4" points="54,174 84,168 114,150 144,114 174,78 204,114 234,159 264,174 414,177"/>' +
      /* Cyclin Y (like Cyclin B: rises 14h=264, peaks 19h=339 at 90 -> y=45, drops sharply by 20h=354 -> y=165) */
      '<polyline fill="none" stroke="var(--ahl,#6238cc)" stroke-width="2.5" stroke-dasharray="6 3" points="54,177 234,177 264,162 294,120 324,54 339,45 354,165 384,174 414,177"/>' +
      '<g font-size="10" fill="var(--ink,#101826)" text-anchor="end">' +
      '<text x="48" y="184">0</text><text x="48" y="154">20</text><text x="48" y="124">40</text><text x="48" y="94">60</text><text x="48" y="64">80</text><text x="48" y="34">100</text>' +
      '</g>' +
      '<g font-size="10" fill="var(--ink,#101826)" text-anchor="middle">' +
      '<text x="54" y="196">0</text><text x="114" y="196">4</text><text x="174" y="196">8</text><text x="234" y="196">12</text><text x="294" y="196">16</text><text x="354" y="196">20</text><text x="414" y="196">24</text>' +
      '<text x="234" y="216" font-size="10.5" font-weight="600">' + T.xLbl[lang] + '</text>' +
      '</g>' +
      '<text x="15" y="105" font-size="10.5" font-weight="600" text-anchor="middle" fill="var(--ink,#101826)" transform="rotate(-90 15 105)">' + T.yLbl[lang] + '</text>' +
      '<g font-size="10" font-weight="600" fill="var(--ink,#101826)">' +
      '<line x1="72" y1="14" x2="94" y2="14" stroke="var(--good,#14724a)" stroke-width="2.4"/><text x="99" y="18">' + T.cX[lang] + '</text>' +
      '<line x1="204" y1="14" x2="226" y2="14" stroke="var(--ahl,#6238cc)" stroke-width="2.5" stroke-dasharray="6 3"/><text x="231" y="18">' + T.cY[lang] + '</text>' +
      '</g>' +
      '</svg><figcaption>' + T.cap[lang] + '</figcaption></figure>';
  }

  function q17MitosisSvg(lang) {
    var T = {
      aria: {
        en: "Diagram of four dividing plant root-tip cells: Cell W (prophase, condensed chromosomes inside fragmenting nuclear envelope), Cell X (metaphase, chromosomes aligned singly at equator), Cell Y (anaphase, separated sister chromatids pulled as V-shaped sets toward opposite poles), and Cell Z (telophase, two chromatin clusters at poles with forming cell plate)",
        ja: "分裂中の植物根端細胞4つ（W: 前期、X: 中期、Y: 後期、Z: 終期）を示す図",
        zh: "顯示四個正在分裂的植物根尖細胞之示意圖（W：前期；X：中期；Y：後期；Z：末期）"
      },
      w: { en: "Cell W", ja: "細胞 W", zh: "細胞 W" },
      x: { en: "Cell X", ja: "細胞 X", zh: "細胞 X" },
      y: { en: "Cell Y", ja: "細胞 Y", zh: "細胞 Y" },
      z: { en: "Cell Z", ja: "細胞 Z", zh: "細胞 Z" },
      cap: {
        en: "Four dividing plant root-tip cells viewed along one root axis (representative diagram for Paper 1A/1B phase identification).",
        ja: "植物根端の4つの分裂細胞（段階識別用の模式図）。",
        zh: "沿根尖縱軸觀察到的四個植物分裂細胞（階段辨識示意圖）。"
      }
    };
    return `<figure><svg viewBox="0 0 540 168" width="100%" style="max-width:560px;height:auto;font-family:var(--font-body,sans-serif)" role="img" aria-label="${T.aria[lang]}">` +
      `<rect x="14" y="16" width="116" height="122" rx="8" fill="var(--surface-2,#edf1f6)" stroke="var(--ink,#101826)" stroke-width="2"/>` +
      `<circle cx="72" cy="77" r="34" fill="none" stroke="var(--muted,#566376)" stroke-width="1.5" stroke-dasharray="5 4"/>` +
      `<path d="M56 62 L66 74 M66 62 L56 74 M78 58 L88 70 M88 58 L78 70 M62 84 L72 96 M72 84 L62 96 M80 82 L88 94 M88 82 L80 94" stroke="var(--accent,#0a6c7d)" stroke-width="2.6" stroke-linecap="round"/>` +
      `<text x="72" y="156" font-size="11" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">${T.w[lang]}</text>` +
      `<rect x="146" y="16" width="116" height="122" rx="8" fill="var(--surface-2,#edf1f6)" stroke="var(--ink,#101826)" stroke-width="2"/>` +
      `<g stroke="var(--line-strong,#b4bfcc)" stroke-width="0.9"><line x1="204" y1="24" x2="176" y2="77"/><line x1="204" y1="24" x2="195" y2="77"/><line x1="204" y1="24" x2="213" y2="77"/><line x1="204" y1="24" x2="232" y2="77"/><line x1="204" y1="130" x2="176" y2="77"/><line x1="204" y1="130" x2="195" y2="77"/><line x1="204" y1="130" x2="213" y2="77"/><line x1="204" y1="130" x2="232" y2="77"/></g>` +
      `<g stroke="var(--theme-d,#9c4808)" stroke-width="2.6" stroke-linecap="round"><path d="M172 69 L180 85 M180 69 L172 85"/><path d="M191 69 L199 85 M199 69 L191 85"/><path d="M209 69 L217 85 M217 69 L209 85"/><path d="M228 69 L236 85 M236 69 L228 85"/></g>` +
      `<text x="204" y="156" font-size="11" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">${T.x[lang]}</text>` +
      `<rect x="278" y="16" width="116" height="122" rx="8" fill="var(--surface-2,#edf1f6)" stroke="var(--ink,#101826)" stroke-width="2"/>` +
      `<g stroke="var(--line-strong,#b4bfcc)" stroke-width="0.9"><line x1="336" y1="24" x2="310" y2="44"/><line x1="336" y1="24" x2="328" y2="44"/><line x1="336" y1="24" x2="346" y2="44"/><line x1="336" y1="24" x2="362" y2="44"/><line x1="336" y1="130" x2="310" y2="110"/><line x1="336" y1="130" x2="328" y2="110"/><line x1="336" y1="130" x2="346" y2="110"/><line x1="336" y1="130" x2="362" y2="110"/></g>` +
      `<g fill="none" stroke="var(--good,#14724a)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="305,58 310,44 315,58"/><polyline points="323,58 328,44 333,58"/><polyline points="341,58 346,44 351,58"/><polyline points="357,58 362,44 367,58"/><polyline points="305,96 310,110 315,96"/><polyline points="323,96 328,110 333,96"/><polyline points="341,96 346,110 351,96"/><polyline points="357,96 362,110 367,96"/></g>` +
      `<text x="336" y="156" font-size="11" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">${T.y[lang]}</text>` +
      `<rect x="410" y="16" width="116" height="122" rx="8" fill="var(--surface-2,#edf1f6)" stroke="var(--ink,#101826)" stroke-width="2"/>` +
      `<ellipse cx="468" cy="44" rx="28" ry="16" fill="var(--accent-soft,#d5eff5)" stroke="var(--muted,#566376)" stroke-width="1.5"/>` +
      `<path d="M450 44 Q460 36 468 44 T486 44 M454 48 Q468 40 482 48" fill="none" stroke="var(--accent,#0a6c7d)" stroke-width="1.6"/>` +
      `<ellipse cx="468" cy="110" rx="28" ry="16" fill="var(--accent-soft,#d5eff5)" stroke="var(--muted,#566376)" stroke-width="1.5"/>` +
      `<path d="M450 110 Q460 102 468 110 T486 110 M454 114 Q468 106 482 114" fill="none" stroke="var(--accent,#0a6c7d)" stroke-width="1.6"/>` +
      `<line x1="416" y1="77" x2="520" y2="77" stroke="var(--good,#14724a)" stroke-width="2.2" stroke-dasharray="4 3"/>` +
      `<text x="468" y="156" font-size="11" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">${T.z[lang]}</text>` +
      `</svg><figcaption>${T.cap[lang]}</figcaption></figure>`;
  }

  IB.registerTopic({
    id: "D2.1",
    slug: "d2-1",
    theme: "D",
    level: 2,
    ahlOnly: false,
    title: L("Cell and nuclear division", "細胞分裂と核分裂", "細胞與核分裂"),
    guidingQuestions: [
      L(
        "How can large numbers of genetically identical cells be produced?",
        "どのようにして遺伝的に同一な多数の細胞がつくられるのか。",
        "如何產生大量遺傳上完全相同的細胞？"
      ),
      L(
        "How do eukaryotes produce genetically varied cells that can develop into gametes?",
        "真核生物はどのようにして配偶子へと発達しうる遺伝的に多様な細胞をつくるのか。",
        "真核生物如何產生遺傳多樣、並可發育為配子的細胞？"
      )
    ],
    summary: L(
      "All new cells arise from pre-existing cells through coordinated nuclear division and cytokinesis, following S-phase DNA replication. Mitosis produces genetically identical cells for growth and repair, whereas meiosis halves the chromosome number in meiosis I and generates variation via crossing over and random orientation. At HL, you examine cell proliferation, active interphase growth, cyclin-regulated checkpoints, oncogenes and tumour suppressor genes, metastasis and mitotic index.",
      "すべての新しい細胞は、S期の DNA 複製に続く核分裂と細胞質分裂の協調によって既存の細胞から生じる。体細胞分裂（有糸分裂）は成長や修復のために遺伝的に同一な細胞をつくり、減数分裂は減数第一分裂で染色体数を半減させ、乗換えとランダム配向により遺伝的多様性を生み出す。HL ではさらに細胞増殖、活発な間期の成長、サイクリンによるチェックポイント制御、がん遺伝子とがん抑制遺伝子、転移、分裂指数を学ぶ。",
      "所有新細胞都由已存在的細胞在 S 期 DNA 複製後，透過協調的核分裂與胞質分裂產生。有絲分裂產生遺傳相同的細胞以供生長及修復；減數分裂則在減數分裂 I 使染色體數目減半，並藉互換與隨機排列產生遺傳變異。在 HL 部分，還會學習細胞增殖、活躍的間期生長、細胞週期蛋白調控的檢查點、原癌基因與腫瘤抑制基因、轉移及有絲分裂指數。"
    ),
    sections: [
      /* D2.1.1 */
      {
        ref: "D2.1.1",
        ahl: false,
        heading: L(
          "Generation of new cells from pre-existing cells",
          "既存の細胞からの新しい細胞の生成",
          "從已存在的細胞產生新細胞"
        ),
        body: L(
          `<p>One of the central principles of cell theory (link to A2.1 and A2.2) is that <strong>all living cells arise only by the division of pre-existing cells</strong> — cells do not form spontaneously from non-living matter.</p>
<ul>
<li>During cell division, a parent cell copies its genetic material and partitions both DNA and essential cytoplasmic components into daughter cells, maintaining <strong>continuity of the genome</strong> across cell generations.</li>
<li>Because organelles such as mitochondria and plastids (chloroplasts) carry their own circular DNA and cannot be constructed from scratch, pre-existing organelles must also be inherited by daughter cells.</li>
</ul>`,
          `<p>細胞説（A2.1・A2.2 参照）の中心原則の一つは、<strong>すべての生きた細胞は既存の細胞が分裂することによってのみ生じる</strong>という点です（無生物から自然発生することはありません）。</p>
<ul>
<li>細胞分裂では、親細胞が遺伝物質を複製し、DNA と必須の細胞質成分を娘細胞へ分配することで、細胞世代を通じた<strong>ゲノムの連続性 (continuity)</strong> を保ちます。</li>
<li>ミトコンドリアや色素体（葉緑体など）は独自の環状 DNA をもちゼロから新造できないため、既存の細胞小器官も娘細胞へ受け継がれる必要があります。</li>
</ul>`,
          `<p>細胞學說（連結 A2.1 及 A2.2）的核心原則之一是：<strong>所有活細胞只能由已存在的細胞分裂產生</strong>，不會從無生命物質自發形成。</p>
<ul>
<li>細胞分裂時，親細胞先複製遺傳物質，再把 DNA 與必需的細胞質成分分配給子細胞，從而維持跨世代的<strong>基因組連續性 (continuity)</strong>。</li>
<li>由於線粒體與質體（如葉綠體）擁有自身的環狀 DNA，不能從零重新組裝，子細胞亦必須繼承親細胞原有的細胞器。</li>
</ul>`
        )
      },

      /* D2.1.2 */
      {
        ref: "D2.1.2",
        ahl: false,
        heading: L(
          "Cytokinesis in animal and plant cells",
          "動物細胞と植物細胞における細胞質分裂",
          "動物細胞與植物細胞的胞質分裂"
        ),
        body: L(
          `<p><strong>Nuclear division</strong> (mitosis or meiosis) divides the nucleus, whereas <span class="term">cytokinesis</span> is the physical splitting of the cytoplasm and plasma membrane of a parent cell to form separate daughter cells. Although cytokinesis normally begins during late anaphase or telophase, it is a distinct process.</p>
<table>
<tr><th>Feature</th><th>Animal cells (no cell wall)</th><th>Plant cells (rigid cellulose cell wall)</th></tr>
<tr><td><strong>Mechanism</strong></td><td>A contractile ring of <strong>actin microfilaments and myosin</strong> motor proteins assembles just beneath the plasma membrane at the equator and tightens inward.</td><td><strong>Golgi apparatus vesicles</strong> carrying cell-wall polysaccharides move along microtubules to the cell equator and fuse together.</td></tr>
<tr><td><strong>Structure formed</strong></td><td>A deepening <span class="term">cleavage furrow</span> pinches the parent cell inward from the outside until the membrane seals into two cells.</td><td>Fusing vesicles build a <span class="term">cell plate</span> outward from the centre; cellulose is deposited to form a new <strong>cell wall</strong> and plasma membranes between daughters.</td></tr>
</table>`,
          `<p><strong>核分裂</strong>（有糸分裂または減数分裂）は細胞核を分ける過程であり、<span class="term">細胞質分裂 (cytokinesis)</span> は親細胞の細胞質と細胞膜を物理的に分割して独立した娘細胞をつくる過程です。通常は後期後半から終期に始まりますが、核分裂とは区別される過程です。</p>
<table>
<tr><th>特徴</th><th>動物細胞（細胞壁なし）</th><th>植物細胞（硬いセルロース細胞壁あり）</th></tr>
<tr><td><strong>仕組み</strong></td><td>赤道面の細胞膜直下に<strong>アクチンフィラメントとミオシン</strong>の収縮環が形成され、内側へ締めつける。</td><td>細胞壁多糖を含む<strong>ゴルジ体由来の小胞</strong>が微小管に沿って赤道面へ運ばれ、融合する。</td></tr>
<tr><td><strong>形成される構造</strong></td><td>外側から内側へくびれ込む<span class="term">分裂溝 (cleavage furrow)</span> が深まり、膜が閉じて2細胞になる。</td><td>小胞の融合により中心から外側へ<span class="term">細胞板 (cell plate)</span> が広がり、セルロースが沈着して新しい<strong>細胞壁</strong>と細胞膜ができる。</td></tr>
</table>`,
          `<p><strong>核分裂</strong>（有絲分裂或減數分裂）負責分配細胞核，而<span class="term">胞質分裂 (cytokinesis)</span> 則是親細胞的細胞質與質膜實質分割成獨立子細胞的過程。胞質分裂通常在後期尾段或末期開始，但屬於獨立於核分裂的過程。</p>
<table>
<tr><th>特徵</th><th>動物細胞（無細胞壁）</th><th>植物細胞（具堅硬纖維素細胞壁）</th></tr>
<tr><td><strong>機制</strong></td><td>由<strong>肌動蛋白 (actin) 與肌球蛋白 (myosin)</strong> 組成的收縮環在赤道面質膜下方組裝並向內收縮。</td><td>來自<strong>高爾基體的囊泡</strong>攜帶細胞壁多糖，沿微管移至細胞赤道面並互相融合。</td></tr>
<tr><td><strong>形成的結構</strong></td><td>細胞膜從外向內凹陷形成不斷加深的<span class="term">卵裂溝／分裂溝 (cleavage furrow)</span>，最終切分為兩個細胞。</td><td>融合囊泡從中央向外形成<span class="term">細胞板 (cell plate)</span>，再沉積纖維素構成新的<strong>細胞壁</strong>與兩層質膜。</td></tr>
</table>`
        ),
        examTip: L(
          "Animal cytokinesis pinches <em>inward</em> using an actin–myosin cleavage furrow; plant cytokinesis builds <em>outward</em> from the centre using Golgi vesicles forming a cell plate.",
          "動物はアクチンとミオシンによる分裂溝で<em>外から内へ</em>くびれ、植物はゴルジ体小胞が中心に集まって細胞板をつくり<em>内から外へ</em>仕切る、と対比して覚えましょう。",
          "作答時要明確對比：動物藉肌動蛋白–肌球蛋白分裂溝「由外向內」收縮；植物藉高爾基體囊泡形成細胞板「由內向外」建成新細胞壁。"
        )
      },

      /* D2.1.3 */
      {
        ref: "D2.1.3",
        ahl: false,
        heading: L(
          "Equal and unequal cytokinesis",
          "均等な細胞質分裂と不均等な細胞質分裂",
          "均等與不均等的胞質分裂"
        ),
        body: L(
          `<p>Regardless of whether cytoplasmic splitting is equal or unequal, <strong>every viable daughter cell must receive at least one mitochondrion</strong> and, in plants or algae, <strong>at least one plastid (such as a chloroplast)</strong>, alongside a nucleus.</p>
<ul>
<li><strong>Equal cytokinesis:</strong> most mitotic divisions (such as root-tip meristems or skin stem cells) cleave down the midline to yield two daughter cells of roughly equal volume and organelle share.</li>
<li><strong>Unequal cytokinesis:</strong> sometimes a parent cell intentionally concentrates nearly all cytoplasm, nutrient reserves and organelles into one daughter cell while giving the other only a tiny pocket of cytoplasm:
  <ul>
  <li><strong>Budding in yeast (<em>Saccharomyces</em>):</strong> mitosis produces two identical nuclei, one of which migrates into a small surface outgrowth (bud) that pinches off, leaving a large mother cell and a small daughter bud.</li>
  <li><strong>Oogenesis in humans:</strong> during meiosis I and meiosis II of an oocyte, unequal cytokinesis preserves almost all cytoplasm, mitochondria and yolk proteins inside one large <strong>secondary oocyte / ovum</strong> to nourish the future embryo, while producing tiny <strong>polar bodies</strong> that degenerate.</li>
  </ul>
</li>
</ul>`,
          `<p>細胞質分裂が均等であっても不均等であっても、<strong>生存可能な各娘細胞は核に加えて少なくとも1つのミトコンドリア</strong>を受け取る必要があり、植物や藻類では<strong>少なくとも1つの色素体（葉緑体など）</strong>も受け取る必要があります。</p>
<ul>
<li><strong>均等な細胞質分裂：</strong>根端分裂組織や皮膚幹細胞などの多くの体細胞分裂では、細胞の中央で分裂し、体積と細胞小器官の割合がほぼ等しい2つの娘細胞が生じます。</li>
<li><strong>不均等な細胞質分裂：</strong>親細胞がほぼすべての細胞質・栄養貯蔵物質・細胞小器官を一方の娘細胞に集中させ、もう一方にはごくわずかな細胞質しか与えない場合があります。
  <ul>
  <li><strong>酵母 (<em>Saccharomyces</em>) の出芽 (budding)：</strong>体細胞分裂で2つの同一な核ができ、一方だけが細胞表面の小さな突起（芽）へ移動してくびれ切れるため、大きな母細胞と小さな娘細胞（芽）が生じます。</li>
  <li><strong>ヒトの卵形成 (oogenesis)：</strong>減数第一分裂・第二分裂での不均等な細胞質分裂により、ほぼすべての細胞質・ミトコンドリア・栄養物質が1つの大きな<strong>二次卵母細胞／卵細胞</strong>に蓄えられて将来の胚を養い、小さな<strong>極体 (polar body)</strong> は退化します。</li>
  </ul>
</li>
</ul>`,
          `<p>不論胞質分裂均等與否，<strong>每個能存活的子細胞除獲得細胞核外，必須至少獲得一個線粒體</strong>；在植物或藻類中，亦必須<strong>至少獲得一個質體（例如葉綠體）</strong>。</p>
<ul>
<li><strong>均等胞質分裂：</strong>大多數有絲分裂（例如植物根尖分生組織或皮膚幹細胞）沿中線均分，產生體積與細胞器數量大致相等的兩個子細胞。</li>
<li><strong>不均等胞質分裂：</strong>有時細胞刻意把幾乎全部細胞質、養分儲備及細胞器保留在一個子細胞內，另一個僅得極少細胞質：
  <ul>
  <li><strong>酵母菌出芽生殖 (budding)：</strong>有絲分裂產生兩個相同的細胞核，其中一個移入細胞表面長出的小芽並脫離，形成一大（母細胞）一小（芽）兩個細胞。</li>
  <li><strong>人類卵子發生 (oogenesis)：</strong>在減數分裂 I 與 II 期間，不均等胞質分裂把幾乎所有細胞質、線粒體及養分保留在一個大型<strong>次級卵母細胞／卵細胞</strong>內以滋養未來胚胎，而產生的微小<strong>極體 (polar body)</strong> 則會退化。</li>
  </ul>
</li>
</ul>`
        )
      },

      /* D2.1.4 */
      {
        ref: "D2.1.4",
        ahl: false,
        heading: L(
          "Roles of mitosis and meiosis, and cells without a nucleus",
          "有糸分裂と減数分裂の役割、および無核細胞",
          "有絲分裂與減數分裂的角色及無核細胞"
        ),
        body: L(
          `<p>Eukaryotes rely on two distinct types of nuclear division for opposite biological needs:</p>
<ul>
<li><strong>Mitosis:</strong> produces two nuclei genetically identical to the parent nucleus, maintaining the chromosome number (e.g. 2n → 2n or n → n). Essential for multicellular growth, replacing damaged/worn-out cells, and <strong>asexual reproduction</strong>.</li>
<li><strong>Meiosis:</strong> halves the chromosome number from diploid to haploid (2n → n) and creates new combinations of alleles. Essential for producing <strong>haploid gametes</strong> (or spores in plants/fungi) in <strong>sexual reproduction</strong>, so fertilisation restores the diploid number rather than doubling it every generation.</li>
<li><strong>Cells without a nucleus cannot divide:</strong> nuclear division requires chromosomes inside a nucleus. Specialised <strong>anucleate cells</strong> — specifically <strong>mature mammalian red blood cells (erythrocytes)</strong> (packed with haemoglobin) and <strong>phloem sieve tube elements</strong> (adapted for low-resistance sap flow) — lose their nuclei during differentiation and can no longer undergo mitosis or meiosis. They must be replaced by division of stem or precursor cells.</li>
</ul>`,
          `<p>真核生物は、正反対の生物学的目的に応じて2種類の核分裂を使い分けます。</p>
<ul>
<li><strong>有糸分裂（体細胞分裂, mitosis）：</strong>親核と遺伝的に同一の2つの核をつくり、染色体数を維持します（例：2n → 2n、または n → n）。多細胞生物の成長、損傷・老朽細胞の置換、<strong>無性生殖</strong>に不可欠です。</li>
<li><strong>減数分裂 (meiosis)：</strong>染色体数を二倍体から半数体へ半減させ（2n → n）、対立遺伝子の新しい組み合わせを生み出します。<strong>有性生殖</strong>において<strong>半数体の配偶子</strong>（または植物・菌類の胞子）をつくるために不可欠であり、受精によって世代ごとに染色体数が倍増するのを防ぎます。</li>
<li><strong>核をもたない細胞は分裂できない：</strong>核分裂には核内の染色体が必要です。分化した<strong>無核細胞 (anucleate cells)</strong> — 具体的には<strong>成熟した哺乳類の赤血球</strong>（ヘモグロビンを大量に含む）と<strong>師管要素 (phloem sieve tube elements)</strong>（師管液輸送に適応）— は分化の過程で核を失うため、もはや分裂できず、幹細胞などの分裂によって補充されます。</li>
</ul>`,
          `<p>真核生物依賴兩種截然不同的核分裂應付相反的生物學需求：</p>
<ul>
<li><strong>有絲分裂 (mitosis)：</strong>產生兩個與親核遺傳完全相同的細胞核，維持染色體數目不變（如 2n → 2n 或 n → n），用於多細胞生長、替換受損或老化細胞，以及<strong>無性生殖</strong>。</li>
<li><strong>減數分裂 (meiosis)：</strong>使染色體數目由二倍體減半為單倍體（2n → n）並產生新的等位基因組合，用於<strong>有性生殖</strong>中產生<strong>單倍體配子</strong>（或植物與真菌的孢子），確保受精後恢復二倍體而非逐代倍增。</li>
<li><strong>無核細胞不能分裂：</strong>核分裂需要細胞核內的染色體。高度特化的<strong>無核細胞 (anucleate cells)</strong>——例如<strong>成熟的哺乳類紅血球</strong>（裝滿血紅蛋白）及<strong>韌皮部篩管分子 (phloem sieve tube elements)</strong>（便於樹液暢通運輸）——在分化時失去細胞核，無法再進行有絲分裂或減數分裂，必須靠幹細胞或前體細胞分裂補充。</li>
</ul>`
        )
      },

      /* D2.1.5 */
      {
        ref: "D2.1.5",
        ahl: false,
        heading: L(
          "DNA replication as a prerequisite for nuclear division",
          "核分裂の前提条件としての DNA 複製",
          "DNA 複製作為核分裂的前提條件"
        ),
        body: L(
          `<p>Before either mitosis or meiosis can begin, the cell must duplicate every chromosome during the <strong>S (synthesis) phase</strong> of interphase (link to D1.1).</p>
<ul>
<li>Before S phase, each chromosome consists of a single unreplicated DNA double helix (one chromatid).</li>
<li>After semi-conservative replication in S phase, each chromosome consists of two genetically identical DNA molecules called <span class="term">sister chromatids</span> (ignoring any rare replication error or subsequent crossing over).</li>
<li>The two sister chromatids are held together along their arms and most tightly at a constricted region called the <span class="term">centromere</span> by ring-shaped protein complexes called <span class="term">cohesin</span>.</li>
<li>Until sister chromatids separate in anaphase (or anaphase II), the pair of sister chromatids joined at one centromere counts as <strong>one replicated chromosome</strong>.</li>
</ul>`,
          `<p>有糸分裂と減数分裂のどちらが始まる前にも、細胞は間期の <strong>S期（合成期）</strong> においてすべての染色体を複製しなければなりません（D1.1 参照）。</p>
<ul>
<li>S期の前は、各染色体は複製されていない1本の DNA 二重らせん（1本の染色分体）からなります。</li>
<li>S期での半保存的複製の後、各染色体は<span class="term">姉妹染色分体 (sister chromatids)</span> と呼ばれる2本の遺伝的に同一な DNA 分子からなります（まれな複製エラーや後の乗換えを除く）。</li>
<li>2本の姉妹染色分体は、腕全体および特にくびれた<span class="term">動原体／セントロメア (centromere)</span> の位置で、<span class="term">コヒーシン (cohesin)</span> と呼ばれる環状タンパク質複合体によって結びつけられています。</li>
<li>後期（または減数第二分裂後期）で分離するまでは、1つの動原体でつながった2本の姉妹染色分体をまとめて<strong>1本の複製された染色体</strong>と数えます。</li>
</ul>`,
          `<p>在有絲分裂或減數分裂開始前，細胞必須先在間期的 <strong>S 期（合成期）</strong>複製所有染色體（連結 D1.1）。</p>
<ul>
<li>在 S 期之前，每條染色體由單一條未複製的 DNA 雙螺旋（一條染色單體）組成。</li>
<li>經 S 期半保留複製後，每條染色體包含兩條遺傳完全相同的 DNA 分子，稱為<span class="term">姊妹染色單體 (sister chromatids)</span>（不計極罕見複製錯誤或其後的互換）。</li>
<li>兩條姊妹染色單體沿臂部並特別在收縮處<span class="term">著絲粒 (centromere)</span>，由環狀蛋白質複合物<span class="term">黏連蛋白 (cohesin)</span> 緊扣在一起。</li>
<li>在後期（或減數分裂 II 後期）分離之前，由同一個著絲粒相連的一對姊妹染色單體仍算作<strong>一條已複製的染色體</strong>。</li>
</ul>`
        )
      },

      /* D2.1.6 */
      {
        ref: "D2.1.6",
        ahl: false,
        heading: L(
          "Chromosome condensation and movement",
          "染色体の凝縮と移動",
          "染色體的濃縮與移動"
        ),
        body: L(
          `<p>In interphase, eukaryotic DNA exists as long, diffuse threads of chromatin so transcription and replication enzymes can access genes. Moving metre-long strands during nuclear division without snapping or tangling them requires two shared mechanical systems in both mitosis and meiosis:</p>
<ul>
<li><strong>Supercoiling and condensation:</strong> DNA wraps tightly around positively charged <span class="term">histone</span> proteins to form nucleosomes, then coils repeatedly (<strong>supercoiling</strong>) into compact, rod-like chromosomes thousands of times shorter than the extended DNA molecule.</li>
<li><strong>Microtubules and kinetochore motors:</strong> protein filaments called <span class="term">microtubules</span> grow from microtubule-organising centres (centrosomes in animal cells) to build the <strong>mitotic/meiotic spindle</strong>. Spindle microtubules attach to specialised protein structures called <span class="term">kinetochores</span> assembled at each centromere. Powered by ATP, <strong>motor proteins</strong> walk chromosomes along microtubules as the spindle fibres shorten, pulling chromatids or chromosomes reliably to opposite poles.</li>
</ul>`,
          `<p>間期における真核生物の DNA は、転写や複製の酵素がアクセスできるよう細長いクロマチン糸として広がっています。核分裂中に非常に長い DNA 鎖が絡まったり切れたりせずに移動するため、有糸分裂と減数分裂の双方で次の2つの仕組みが共通して働きます。</p>
<ul>
<li><strong>超らせん化と凝縮 (condensation)：</strong>DNA は正電荷をもつ<span class="term">ヒストン (histone)</span> タンパク質に巻き付いてヌクレオソームをつくり、さらに何重にも折りたたまれて（<strong>超らせん化, supercoiling</strong>）元の長さの数千分の一の棒状染色体になります。</li>
<li><strong>微小管と動原体モーター：</strong>微小管形成中心（動物細胞では中心体）から<span class="term">微小管 (microtubules)</span> が伸びて<strong>紡錘体</strong>をつくります。紡錘糸は各セントロメアにある<span class="term">キネトコア／動原体 (kinetochore)</span> に結合し、ATP を使う<strong>モータータンパク質</strong>が短縮する微小管に沿って染色体を運び、反対側の極へ正確に引き寄せます。</li>
</ul>`,
          `<p>在間期，真核生物的 DNA 以鬆散細長的染色質絲形式存在，方便轉錄與複製酶接觸基因。為了在核分裂時安全移動極長的 DNA 而不致纏結或斷裂，有絲分裂與減數分裂均共用以下兩套機械系統：</p>
<ul>
<li><strong>超螺旋與濃縮 (condensation)：</strong>DNA 緊密纏繞帶正電的<span class="term">組蛋白 (histones)</span> 形成核小體，並反覆盤繞摺疊（<strong>超螺旋化, supercoiling</strong>），濃縮成比原本短數千倍的棒狀染色體。</li>
<li><strong>微管與動粒馬達蛋白：</strong>由微管組織中心（動物細胞為中心體）長出的<span class="term">微管 (microtubules)</span> 組成<strong>紡錘體</strong>，並附著於著絲粒上的<span class="term">動粒 (kinetochore)</span> 蛋白結構。依賴 ATP 的<strong>馬達蛋白</strong>沿縮短的微管牽引染色體，準確移向細胞兩極。</li>
</ul>`
        )
      },

      /* D2.1.7–8 */
      {
        ref: "D2.1.7–8",
        ahl: false,
        widget: "cell-division",
        widgetOptions: { tab: 0 },
        heading: L(
          "Phases of mitosis and identifying them in micrographs",
          "有糸分裂の各段階と顕微鏡写真での識別",
          "有絲分裂的階段與顯微圖像辨識"
        ),
        body: L(
          `<p>Mitosis proceeds continuously through four named phases (remember <strong>PMAT</strong>), followed by cytokinesis:</p>
<table>
<tr><th>Phase</th><th>Key molecular &amp; structural events</th><th>Appearance in root-tip micrographs</th></tr>
<tr><td><strong>1. Prophase</strong></td><td>Chromatin supercoils into visible chromosomes (each with 2 sister chromatids); nucleolus disappears; nuclear envelope breaks down; spindle microtubules grow from opposite poles.</td><td>Tangled, dark-staining thread loops filling the nuclear region with no neat equatorial line.</td></tr>
<tr><td><strong>2. Metaphase</strong></td><td>Kinetochore microtubules from opposite poles attach to each centromere and align individual chromosomes singly along the <strong>cell equator</strong> (metaphase plate).</td><td>Thick, condensed chromosomes form a tight dark band across the middle of the cell.</td></tr>
<tr><td><strong>3. Anaphase</strong></td><td><strong>Cohesin</strong> rings cleave; centromeres split; motor proteins and shortening microtubules pull <strong>sister chromatids</strong> (now individual daughter chromosomes) to opposite poles.</td><td>Two V-shaped groups of chromatids (arms trailing behind centromeres) clearly separated and moving apart towards opposite ends.</td></tr>
<tr><td><strong>4. Telophase</strong></td><td>Daughter chromosomes reach the poles and uncoil back into chromatin; new <strong>nuclear envelopes</strong> reform around each set; nucleoli reappear; spindle disassembles.</td><td>Two dense dark chromatin clusters at opposite poles, often with a faint line (developing cell plate in plants) forming between them.</td></tr>
</table>
<p>Step through mitosis, meiosis I/II and chromosome counting interactively in the simulation below.</p>`,
          `<p>有糸分裂は4つの段階（頭文字で <strong>PMAT</strong>）を連続的に進み、その後に細胞質分裂が起こります。</p>
<table>
<tr><th>段階</th><th>主な分子・構造変化</th><th>根端の顕微鏡写真での見え方</th></tr>
<tr><td><strong>1. 前期 (Prophase)</strong></td><td>クロマチンが超らせん化して染色体（各2本の姉妹染色分体）として見えるようになり、核小体が消え、核膜が崩壊し、両極から紡錘糸が形成される。</td><td>核の領域に濃く染まった糸の絡まりが見えるが、赤道面には並んでいない。</td></tr>
<tr><td><strong>2. 中期 (Metaphase)</strong></td><td>両極からの紡錘糸が各セントロメアのキネトコアに結合し、染色体が1列に<strong>赤道面</strong>（中期板）に整列する。</td><td>凝縮した太い染色体が細胞の中央を横切る濃い帯状に揃う。</td></tr>
<tr><td><strong>3. 後期 (Anaphase)</strong></td><td><strong>コヒーシン</strong>が切断されてセントロメアが分かれ、モータータンパク質と微小管の短縮により<strong>姉妹染色分体</strong>（独立した娘染色体）が反対側の極へ引かれる。</td><td>V字型の染色分体群（動原体が先頭で腕が後ろに引かれる）が2群に分かれて両極へ移動中。</td></tr>
<tr><td><strong>4. 終期 (Telophase)</strong></td><td>両極に達した染色体がほどけてクロマチンに戻り、それぞれの周囲に新しい<strong>核膜</strong>と核小体が再形成され、紡錘体が消失する。</td><td>両極に2つの濃い塊ができ、植物ではその間に薄い細胞板が見え始めることが多い。</td></tr>
</table>
<p>下のインタラクティブモデルで、有糸分裂・減数分裂の進行と染色体数の変化を確認しましょう。</p>`,
          `<p>有絲分裂連續經歷四個命名階段（口訣 <strong>PMAT</strong>），隨後進行胞質分裂：</p>
<table>
<tr><th>階段</th><th>主要分子與結構事件</th><th>根尖顯微圖像外觀</th></tr>
<tr><td><strong>1. 前期 (Prophase)</strong></td><td>染色質超螺旋濃縮成可見染色體（各含兩條姊妹染色單體）；核仁消失；核膜瓦解；紡錘體微管從兩極伸出。</td><td>核區內可見深染、糾纏的線狀染色體，但尚未排成整齊中線。</td></tr>
<tr><td><strong>2. 中期 (Metaphase)</strong></td><td>來自兩極的動粒微管連上每個著絲粒，把染色體逐條排列在<strong>細胞赤道面</strong>（中期板）上。</td><td>粗短濃縮的染色體在細胞正中排成一條緊密的深色帶。</td></tr>
<tr><td><strong>3. 後期 (Anaphase)</strong></td><td><strong>黏連蛋白</strong>被切斷、著絲粒分開，馬達蛋白與縮短的微管把<strong>姊妹染色單體</strong>（現為獨立子染色體）拉向相反兩極。</td><td>兩組呈 V 形的染色單體（著絲粒領先、染色體臂在後拖曳）明顯分離並移向兩端。</td></tr>
<tr><td><strong>4. 末期 (Telophase)</strong></td><td>子染色體抵達兩極並解旋回染色質；兩組周圍重組新<strong>核膜</strong>與核仁；紡錘體解體。</td><td>兩極出現兩團緻密深染的染色質，植物細胞中央常隱約出現正在形成的細胞板。</td></tr>
</table>
<p>使用下方的互動模型逐步觀察有絲分裂、減數分裂過程及染色體數目變化。</p>`
        ),
        deeper: L(
          `<p><strong>Counting chromosomes vs chromatids (human cell, 2n = 46):</strong> Students frequently lose marks by thinking chromosome number doubles in S phase. Remember the IB rule: <strong>count centromeres to count chromosomes</strong>!</p>
<table>
<tr><th>Stage (human somatic cell)</th><th>Number of chromosomes</th><th>Number of chromatids / DNA molecules</th><th>Ploidy</th></tr>
<tr><td>G₁ (before S phase)</td><td>46</td><td>46 (unreplicated)</td><td>2n</td></tr>
<tr><td>G₂, prophase, metaphase of mitosis</td><td>46</td><td>92 (46 pairs of sister chromatids)</td><td>2n</td></tr>
<tr><td>Anaphase / telophase (before cytokinesis)</td><td>92 (inside one parent cell)</td><td>92</td><td>—</td></tr>
<tr><td>Each daughter cell after mitosis</td><td>46</td><td>46</td><td>2n</td></tr>
<tr><td>After meiosis I (each daughter cell)</td><td><strong>23</strong></td><td>46 (23 replicated chromosomes)</td><td><strong>n</strong></td></tr>
<tr><td>After meiosis II (each gamete)</td><td><strong>23</strong></td><td><strong>23</strong> (unreplicated)</td><td><strong>n</strong></td></tr>
</table>
<div class="note">Mark-scheme check: after S phase, DNA content doubles (46 → 92 chromatids), while chromosome number stays 46 because sister chromatids share one centromere.</div>`,
          `<p><strong>染色体数と染色分体数の数え方（ヒト細胞 2n = 46）：</strong>S期に染色体数が倍になると誤解して失点することがよくあります。IB の鉄則は<strong>「セントロメアの数を数えれば染色体数になる」</strong>です。</p>
<table>
<tr><th>段階（ヒト体細胞）</th><th>染色体数</th><th>染色分体（DNA分子）数</th><th>倍数性</th></tr>
<tr><td>G₁期（S期前）</td><td>46</td><td>46（未複製）</td><td>2n</td></tr>
<tr><td>G₂期・体細胞分裂 前期・中期</td><td>46</td><td>92（姉妹染色分体46対）</td><td>2n</td></tr>
<tr><td>後期・終期（細胞質分裂前）</td><td>92（1つの親細胞内）</td><td>92</td><td>—</td></tr>
<tr><td>体細胞分裂後の各娘細胞</td><td>46</td><td>46</td><td>2n</td></tr>
<tr><td>減数第一分裂後の各娘細胞</td><td><strong>23</strong></td><td>46（複製済み染色体23本）</td><td><strong>n</strong></td></tr>
<tr><td>減数第二分裂後の各配偶子</td><td><strong>23</strong></td><td><strong>23</strong>（未複製）</td><td><strong>n</strong></td></tr>
</table>
<div class="note">採点の要点：S期後は DNA 量（染色分体数 46 → 92）は倍増しますが、姉妹染色分体が1つのセントロメアを共有しているため染色体数は 46 のままです。</div>`,
          `<p><strong>點算染色體與染色單體數目（人類細胞 2n = 46）：</strong>學生常誤以為 S 期後染色體數目會倍增。緊記 IB 原則：<strong>點算著絲粒數目即為染色體數目！</strong></p>
<table>
<tr><th>時期（人類體細胞）</th><th>染色體數目</th><th>染色單體／DNA 分子數目</th><th>倍性</th></tr>
<tr><td>G₁ 期（S 期前）</td><td>46</td><td>46（未複製）</td><td>2n</td></tr>
<tr><td>G₂ 期、有絲分裂前期與中期</td><td>46</td><td>92（46 對姊妹染色單體）</td><td>2n</td></tr>
<tr><td>後期／末期（胞質分裂前）</td><td>92（在同一親細胞內）</td><td>92</td><td>—</td></tr>
<tr><td>有絲分裂後的每個子細胞</td><td>46</td><td>46</td><td>2n</td></tr>
<tr><td>減數分裂 I 後的每個子細胞</td><td><strong>23</strong></td><td>46（23 條已複製染色體）</td><td><strong>n</strong></td></tr>
<tr><td>減數分裂 II 後的每個配子</td><td><strong>23</strong></td><td><strong>23</strong>（未複製）</td><td><strong>n</strong></td></tr>
</table>
<div class="note">評分要點：S 期後 DNA 含量倍增（46 → 92 條染色單體），但因姊妹染色單體共用一個著絲粒，染色體數目仍為 46。</div>`
        )
      },

      /* D2.1.9 */
      {
        ref: "D2.1.9",
        ahl: false,
        heading: L(
          "Meiosis as a reduction division",
          "還元分裂としての減数分裂",
          "作為減數階段的減數分裂"
        ),
        body: L(
          `<p>Diploid (<strong>2n</strong>) eukaryotic cells carry two sets of chromosomes — <strong>homologous pairs</strong> (one maternal and one paternal chromosome carrying the same genes at the same loci, though often different alleles). In humans, <strong>2n = 46</strong> (23 homologous pairs) and haploid gametes have <strong>n = 23</strong>.</p>
<ul>
<li><strong>Meiosis I — the reduction division (2n → n):</strong> homologous chromosomes pair up in prophase I, align as pairs at metaphase I, and <strong>separate to opposite poles in anaphase I</strong>. Each resulting nucleus receives only one chromosome from each homologous pair (so it is already <strong>haploid, n</strong>), even though each chromosome still consists of two sister chromatids.</li>
<li><strong>Meiosis II (n → n):</strong> without any further DNA replication between divisions, sister chromatids separate in anaphase II (mechanically similar to mitosis), producing four haploid cells each with single-chromatid chromosomes.</li>
</ul>` + divisionComparisonSvg("en"),
          `<p>二倍体 (<strong>2n</strong>) の真核細胞は、2組の染色体セット — すなわち同じ遺伝子座に同じ遺伝子をもつ（ただし対立遺伝子は異なりうる）母方・父方由来の<strong>相同染色体 (homologous chromosomes)</strong> の対 — をもちます。ヒトでは <strong>2n = 46</strong>（23対）、半数体の配偶子は <strong>n = 23</strong> です。</p>
<ul>
<li><strong>減数第一分裂 — 染色体数を減らす分裂 (2n → n)：</strong>前期 I で相同染色体が対合し、中期 I で対として赤道面に並び、<strong>後期 I で相同染色体が両極へ分離</strong>します。そのため、各染色体はまだ2本の姉妹染色分体からなっていても、生じた娘核は各対から1本ずつしか受け取らず、この時点で<strong>半数体 (n)</strong> になります。</li>
<li><strong>減数第二分裂 (n → n)：</strong>間に DNA 複製をはさまず、後期 II で姉妹染色分体が分離し（機構は有糸分裂と類似）、1本鎖染色分体をもつ4つの半数体細胞が生じます。</li>
</ul>` + divisionComparisonSvg("ja"),
          `<p>二倍體 (<strong>2n</strong>) 真核細胞含有兩套染色體——即一對對<strong>同源染色體 (homologous chromosomes)</strong>（一條來自母方、一條來自父方，在相同基因座攜帶相同基因，但等位基因可能不同）。人類細胞為 <strong>2n = 46</strong>（23 對），單倍體配子為 <strong>n = 23</strong>。</p>
<ul>
<li><strong>減數分裂 I —— 減數階段 (reduction division, 2n → n)：</strong>同源染色體在前期 I 配對、在中期 I 成對排列，並在<strong>後期 I 分離移向兩極</strong>。此時雖然每條染色體仍包含兩條姊妹染色單體，但每個子細胞核只獲得每對同源染色體中的一條，因此已經屬於<strong>單倍體 (n)</strong>。</li>
<li><strong>減數分裂 II (n → n)：</strong>兩次分裂之間不再進行 DNA 複製；在後期 II 中姊妹染色單體分離（機械過程與有絲分裂相似），最終產生四個各含單條染色單體染色體的單倍體細胞。</li>
</ul>` + divisionComparisonSvg("zh")
        ),
        examTip: L(
          "If asked which division reduces chromosome number from 2n to n, answer <strong>meiosis I</strong> (separation of homologous chromosomes), NOT meiosis II.",
          "「染色体数を 2n から n に減らすのはどの分裂か」と問われたら、減数第二分裂ではなく<strong>減数第一分裂</strong>（相同染色体の分離）と答えます。",
          "若題目問哪一次分裂使染色體數目由 2n 減至 n，答案是<strong>減數分裂 I</strong>（同源染色體分離），而非減數分裂 II。"
        )
      },

      /* D2.1.10 */
      {
        ref: "D2.1.10",
        ahl: false,
        heading: L(
          "Nondisjunction and Down syndrome",
          "染色体不分離とダウン症候群",
          "染色體不分離與唐氏綜合症"
        ),
        body: L(
          `<p>Occasionally, chromosomes fail to separate properly during meiosis. This error is called <span class="term">nondisjunction</span>.</p>
<ul>
<li><strong>Nondisjunction in anaphase I:</strong> a pair of homologous chromosomes fails to separate and both travel to the same pole, yielding two <em>n</em> + 1 gametes and two <em>n</em> − 1 gametes after meiosis II.</li>
<li><strong>Nondisjunction in anaphase II:</strong> sister chromatids of one chromosome fail to separate, yielding one <em>n</em> + 1 gamete, one <em>n</em> − 1 gamete, and two normal <em>n</em> gametes.</li>
<li><strong>Down syndrome (trisomy 21):</strong> if an abnormal gamete carrying an extra copy of chromosome 21 (<em>n</em> + 1 = 24 chromosomes) is fertilised by a normal gamete (<em>n</em> = 23), the zygote has <strong>47 chromosomes</strong> with three copies of chromosome 21 instead of two. All cells derived by mitosis from that zygote carry trisomy 21.</li>
<li>Incidence of nondisjunction in human oocytes rises significantly with increasing maternal age, partly because primary oocytes arrest in prophase I for decades before ovulation.</li>
</ul>`,
          `<p>減数分裂において、まれに染色体が正常に分離しないことがあり、これを<span class="term">不分離 (nondisjunction)</span> と呼びます。</p>
<ul>
<li><strong>減数第一分裂後期での不分離：</strong>相同染色体の1対が分離せず同じ極へ移動し、減数第二分裂後に <em>n</em> + 1 の配偶子が2つ、<em>n</em> − 1 の配偶子が2つ生じます。</li>
<li><strong>減数第二分裂後期での不分離：</strong>1本の染色体の姉妹染色分体が分離せず、<em>n</em> + 1 が1つ、<em>n</em> − 1 が1つ、正常な <em>n</em> が2つの配偶子が生じます。</li>
<li><strong>ダウン症候群（21トリソミー, trisomy 21）：</strong>21番染色体を余分にもつ配偶子（<em>n</em> + 1 = 24本）が正常な配偶子（<em>n</em> = 23本）と受精すると、受精卵は21番染色体を3本もつ<strong>合計47本</strong>となり、そこから体細胞分裂でつくられるすべての体細胞が21トリソミーになります。</li>
<li>ヒトの卵細胞における不分離の発生率は母親の年齢が上がるにつれて顕著に高まります（一次卵母細胞が排卵まで何十年も前期 I で停止しているためと考えられています）。</li>
</ul>`,
          `<p>減數分裂期間偶爾會發生染色體未能正常分離的錯誤，稱為<span class="term">不分離 (nondisjunction)</span>。</p>
<ul>
<li><strong>減數分裂 I 後期不分離：</strong>一對同源染色體未能分開並同時移向同一極，經減數分裂 II 後產生兩個 <em>n</em> + 1 配子和兩個 <em>n</em> − 1 配子。</li>
<li><strong>減數分裂 II 後期不分離：</strong>一條染色體的姊妹染色單體未能分開，產生一個 <em>n</em> + 1 配子、一個 <em>n</em> − 1 配子及兩個正常的 <em>n</em> 配子。</li>
<li><strong>唐氏綜合症（21 三體症, trisomy 21）：</strong>若攜帶額外一條第 21 號染色體的異常配子（<em>n</em> + 1 = 24 條）與正常配子（<em>n</em> = 23 條）受精，合子便共有 <strong>47 條染色體</strong>（第 21 號染色體有三條而非兩條），其後有絲分裂產生的所有體細胞皆呈 21 三體。</li>
<li>人類卵細胞發生不分離的機率隨母親年齡增加而顯著上升，部分原因是初級卵母細胞會在前期 I 停滯數十年直至排卵。</li>
</ul>`
        )
      },

      /* D2.1.11 */
      {
        ref: "D2.1.11",
        ahl: false,
        heading: L(
          "How meiosis generates genetic variation",
          "減数分裂が遺伝的変異を生み出す仕組み",
          "減數分裂如何產生遺傳變異"
        ),
        body: L(
          `<p>Meiosis produces genetically diverse gametes through two independent mechanisms:</p>
<ol>
<li><strong><span class="term">Crossing over</span> (prophase I):</strong> homologous chromosomes pair closely side by side to form a <span class="term">bivalent</span> (four chromatids). Equivalent sections of DNA break and swap between <strong>non-sister chromatids</strong> (one maternal, one paternal) at points called chiasmata. This creates <strong>recombinant chromatids</strong> carrying new combinations of alleles along a single chromosome.</li>
<li><strong><span class="term">Random orientation</span> (metaphase I):</strong> each bivalent aligns at the cell equator independently of every other bivalent — either the maternal or paternal homologue can face a given pole with equal probability. With <em>n</em> pairs of homologous chromosomes, random orientation alone creates <strong>2<sup><em>n</em></sup></strong> possible chromosome combinations (in humans, 2<sup>23</sup> ≈ 8.4 million combinations per parent, even before crossing over).</li>
</ol>`,
          `<p>減数分裂は次の2つの独立した仕組みによって遺伝的に多様な配偶子を生み出します。</p>
<ol>
<li><strong><span class="term">乗換え／交差 (crossing over)</span>（前期 I）：</strong>相同染色体が密に対合して<span class="term">二価染色体 (bivalent)</span>（4本の染色分体）をつくります。キアズマと呼ばれる部位で、<strong>非姉妹染色分体 (non-sister chromatids)</strong>（母方と父方）の対応する DNA 部分が切れて交換され、1本の染色体上に対立遺伝子の新しい組み合わせをもつ<strong>組換え染色分体</strong>が生じます。</li>
<li><strong><span class="term">ランダム配向 (random orientation)</span>（中期 I）：</strong>各二価染色体は他の二価染色体とは独立に赤道面に並び、母方と父方のどちらの相同染色体がどちらの極を向くかは等確率です。<em>n</em> 対の相同染色体がある場合、ランダム配向だけで <strong>2<sup><em>n</em></sup></strong> 通りの組み合わせが生じます（ヒトでは乗換えを含めなくても 2<sup>23</sup> ≈ 約840万通り）。</li>
</ol>`,
          `<p>減數分裂透過兩個獨立機制產生遺傳多樣的配子：</p>
<ol>
<li><strong><span class="term">互換 (crossing over)</span>（前期 I）：</strong>同源染色體緊密配對形成<span class="term">二價體／雙價體 (bivalent)</span>（共四條染色單體）。在交叉點上，<strong>非姊妹染色單體 (non-sister chromatids)</strong>（分別來自母方與父方）斷裂並交換對應的 DNA 片段，在單條染色體上產生攜帶新等位基因組合的<strong>重組染色單體</strong>。</li>
<li><strong><span class="term">隨機排列 (random orientation)</span>（中期 I）：</strong>每個二價體在赤道面上的朝向互相獨立——母方或父方的同源染色體各有同等機會面向某一極。若有 <em>n</em> 對同源染色體，單靠隨機排列就能產生 <strong>2<sup><em>n</em></sup></strong> 種染色體組合（人類 <em>n</em> = 23，即使未計互換已有 2<sup>23</sup> ≈ 840 萬種組合）。</li>
</ol>`
        ),
        deeper: L(
          `<p><strong>Avoiding the three biggest meiosis exam traps:</strong></p>
<table>
<tr><th>Process</th><th>Exact stage</th><th>Which structures interact?</th><th>Why does it create variation?</th></tr>
<tr><td><strong>Crossing over</strong></td><td>Prophase I</td><td><strong>Non-sister chromatids</strong> of a homologous pair (bivalent)</td><td>Exchanges segments between maternal and paternal homologues, recombining alleles on the same chromosome</td></tr>
<tr><td><strong>Random orientation</strong></td><td>Metaphase I</td><td>Independent orientation of bivalents across the equator</td><td>Shuffles which combination of maternal/paternal whole chromosomes enters each daughter cell (2<sup>n</sup> possibilities)</td></tr>
<tr><td><strong>Random fertilisation</strong></td><td>After meiosis</td><td>Any haploid sperm × any haploid ovum</td><td>Multiplies diversity further (2<sup>23</sup> × 2<sup>23</sup> &gt; 70 trillion zygote combinations without crossing over)</td></tr>
</table>
<div class="note">Never write that crossing over occurs between <em>sister</em> chromatids: sister chromatids are identical copies, so swapping them changes nothing! Always specify <strong>non-sister chromatids</strong>.</div>`,
          `<p><strong>減数分裂で最も多い3つの失点パターンを避ける：</strong></p>
<table>
<tr><th>過程</th><th>正確な時期</th><th>何が関わるか</th><th>変異が生じる理由</th></tr>
<tr><td><strong>乗換え (crossing over)</strong></td><td>前期 I</td><td>相同染色体対（二価染色体）の<strong>非姉妹染色分体</strong></td><td>母方と父方の相同染色体間で部分を交換し、同一染色体上の対立遺伝子を組み換える</td></tr>
<tr><td><strong>ランダム配向</strong></td><td>中期 I</td><td>赤道面における各二価染色体の独立した向き</td><td>どの母方・父方染色体の組み合わせが娘細胞に入るかが無作為に決まる（2<sup>n</sup> 通り）</td></tr>
<tr><td><strong>無作為受精</strong></td><td>減数分裂後</td><td>任意の半数体精子 × 任意の半数体卵</td><td>組み合わせがさらに掛け合わされる（乗換えなしでも 2<sup>23</sup> × 2<sup>23</sup> ＞ 70兆通り）</td></tr>
</table>
<div class="note">乗換えを「姉妹染色分体間」と書いてはいけません。姉妹染色分体は同一のコピーなので交換しても変化がないからです。必ず<strong>非姉妹染色分体 (non-sister chromatids)</strong> と明記します。</div>`,
          `<p><strong>避開減數分裂最常見的三個失分陷阱：</strong></p>
<table>
<tr><th>過程</th><th>準確時期</th><th>互動結構</th><th>產生變異的原因</th></tr>
<tr><td><strong>互換</strong></td><td>前期 I</td><td>同源染色體對（二價體）中的<strong>非姊妹染色單體</strong></td><td>在母方與父方同源染色體之間交換片段，重組同一條染色體上的等位基因</td></tr>
<tr><td><strong>隨機排列</strong></td><td>中期 I</td><td>各二價體在赤道面獨立決定朝向</td><td>混洗進入各子細胞的整條母方／父方染色體組合（2<sup>n</sup> 種可能）</td></tr>
<tr><td><strong>隨機受精</strong></td><td>減數分裂後</td><td>任意單倍體精子 × 任意單倍體卵子</td><td>進一步倍增受精卵組合（即使未計互換已達 2<sup>23</sup> × 2<sup>23</sup> ＞ 70 萬億種）</td></tr>
</table>
<div class="note">切勿寫成互換發生在<em>姊妹</em>染色單體之間：姊妹染色單體本就完全相同，交換並無意義！必須寫明<strong>非姊妹染色單體 (non-sister chromatids)</strong>。</div>`
        )
      },

      /* D2.1.12 (AHL) */
      {
        ref: "D2.1.12",
        ahl: true,
        heading: L(
          "Cell proliferation for growth, replacement and repair (AHL)",
          "成長・置換・修復のための細胞増殖 (AHL)",
          "用於生長、替換及修復的細胞增殖 (AHL)"
        ),
        body: L(
          `<p>In multicellular organisms, repeated rounds of mitotic <span class="term">cell proliferation</span> (increasing cell number by division) occur at specific locations and life stages:</p>
<ul>
<li><strong>Growth:</strong> <strong>plant meristems</strong> (apical meristems at shoot and root tips for primary lengthening; lateral meristems for thickening) divide continuously throughout life. In animals, <strong>early-stage embryos</strong> undergo rapid proliferation to increase cell numbers before differentiation.</li>
<li><strong>Cell replacement:</strong> tissues exposed to wear and tear — such as the basal layer of the <strong>skin epidermis</strong>, intestinal lining, and bone-marrow blood precursors — divide continuously to replace dead or sloughed-off cells.</li>
<li><strong>Tissue repair:</strong> when tissue is damaged (such as a skin cut or bone fracture), nearby cells re-enter division to restore structure and continuity.</li>
</ul>`,
          `<p>多細胞生物では、決まった場所や発生段階で有糸分裂による<span class="term">細胞増殖 (cell proliferation)</span> が活発に起こります。</p>
<ul>
<li><strong>成長：</strong><strong>植物の分裂組織 (meristems)</strong>（茎頂・根端の頂端分裂組織や側方分裂組織）は生涯を通じて分裂し続けます。動物では、<strong>初期胚</strong>が分化に先立って急速な増殖を行います。</li>
<li><strong>細胞の置換：</strong>摩耗や損傷を受けやすい組織 — たとえば<strong>皮膚表皮</strong>の基底層、腸管上皮、骨髄の造血幹細胞など — は死んだ細胞を補うために継続的に分裂します。</li>
<li><strong>組織の修復：</strong>皮膚の切り傷や骨折などで組織が損傷すると、周囲の細胞が再び分裂周期に入り構造を修復します。</li>
</ul>`,
          `<p>在多細胞生物體內，有絲分裂驅動的<span class="term">細胞增殖 (cell proliferation)</span> 會在特定部位和生命階段密集進行：</p>
<ul>
<li><strong>生長：</strong><strong>植物分生組織 (meristems)</strong>（莖尖與根尖的頂端分生組織負責伸長；側生分生組織負責加粗）終生持續分裂；在動物中，<strong>早期胚胎</strong>在細胞分化前會經歷極快速的增殖。</li>
<li><strong>細胞替換：</strong>經常磨損的組織——例如<strong>皮膚表皮</strong>基底層、腸道上皮及骨髓造血幹細胞——不斷分裂以替換死亡或脫落的細胞。</li>
<li><strong>組織修復：</strong>當組織受損（如皮膚割傷或骨折）時，鄰近細胞重新進入分裂以修復組織結構。</li>
</ul>`
        )
      },

      /* D2.1.13–14 (AHL) */
      {
        ref: "D2.1.13–14",
        ahl: true,
        heading: L(
          "Phases of the cell cycle and interphase growth (AHL)",
          "細胞周期の各段階と間期における活発な成長 (AHL)",
          "細胞週期階段與間期的活躍生長 (AHL)"
        ),
        body: L(
          `<p>The <span class="term">cell cycle</span> is the ordered sequence of events from the formation of a new cell by division until that cell divides again:</p>
<ul>
<li><strong>Interphase (G₁, S, G₂)</strong> occupies ~90% of a typical dividing cell's cycle. <strong>Interphase is NOT a resting phase</strong> — the cell is intensely active metabolically:
  <ul>
  <li><strong>G₁ (First gap / growth):</strong> cell grows in volume and mass; carries out aerobic respiration, transcription and translation to make enzymes and structural proteins; replicates organelles (mitochondria, chloroplasts, ER, centrosomes).</li>
  <li><strong>S (Synthesis):</strong> semi-conservative DNA replication duplicates every chromosome into two sister chromatids (plus histone protein synthesis).</li>
  <li><strong>G₂ (Second gap / growth):</strong> further growth, ATP accumulation, synthesis of spindle tubulin and proteins needed for mitosis, and checking replicated DNA for damage.</li>
  </ul>
</li>
<li><strong>M phase (Mitosis) + Cytokinesis:</strong> nuclear division followed by splitting of the cytoplasm into two daughter cells.</li>
<li><strong><span class="term">G₀ phase</span>:</strong> a non-dividing quiescent or terminally differentiated state entered from G₁. Some cells (e.g. liver cells) can re-enter G₁ to repair injury; others (e.g. mature neurons, cardiac muscle fibres) normally remain permanently in G₀.</li>
</ul>`,
          `<p><span class="term">細胞周期 (cell cycle)</span> とは、分裂によって生じた新しい細胞が成長し、次に分裂するまでの一連の規則正しい過程です。</p>
<ul>
<li><strong>間期 (interphase：G₁・S・G₂)</strong> は分裂中の細胞周期の約 90% を占めます。<strong>間期は決して「休止期」ではありません</strong>。代謝がきわめて活発な準備・成長期間です。
  <ul>
  <li><strong>G₁期（第一ギャップ／成長期）：</strong>細胞体積と質量が増え、細胞呼吸・転写・翻訳を行ってタンパク質や酵素をつくり、ミトコンドリアや葉緑体などの細胞小器官を複製します。</li>
  <li><strong>S期（DNA合成期）：</strong>DNA の半保存的複製により全染色体が2本の姉妹染色分体になり、ヒストンも合成されます。</li>
  <li><strong>G₂期（第二ギャップ／成長期）：</strong>さらなる成長、ATP 蓄積、紡錘体チューブリンなど分裂用タンパク質の合成、複製済み DNA の修復確認が行われます。</li>
  </ul>
</li>
<li><strong>M期（有糸分裂）＋細胞質分裂：</strong>核分裂に続いて細胞質が2つに分かれます。</li>
<li><strong><span class="term">G₀期</span>：</strong>G₁期から外れて分裂を休止または終末分化した状態です。肝細胞のように損傷時に G₁ へ戻れる細胞もあれば、成熟ニューロンや心筋細胞のように通常は永久に G₀ にとどまる細胞もあります。</li>
</ul>`,
          `<p><span class="term">細胞週期 (cell cycle)</span> 是指新細胞由分裂形成至再次分裂之間的一系列有序事件：</p>
<ul>
<li><strong>間期 (interphase：G₁、S、G₂)</strong> 佔典型分裂細胞週期約 90% 的時間。<strong>間期絕非「靜止期」</strong>，細胞正進行高度活躍的代謝活動：
  <ul>
  <li><strong>G₁ 期（第一間隙／生長期）：</strong>細胞體積與質量增大；進行細胞呼吸、轉錄與翻譯以合成蛋白質與酶；複製線粒體、葉綠體、中心體等細胞器。</li>
  <li><strong>S 期（合成期）：</strong>透過半保留 DNA 複製把每條染色體複製為兩條姊妹染色單體（並合成組蛋白）。</li>
  <li><strong>G₂ 期（第二間隙／生長期）：</strong>繼續生長、累積 ATP、合成紡錘體微管蛋白等分裂所需蛋白質，並檢查已複製的 DNA 有否受損。</li>
  </ul>
</li>
<li><strong>M 期（有絲分裂）＋ 胞質分裂：</strong>核分裂後隨即進行胞質分割，形成兩個子細胞。</li>
<li><strong><span class="term">G₀ 期</span>：</strong>細胞從 G₁ 期退出而進入的非分裂靜止或終末分化狀態。部分細胞（如肝細胞）在組織受損時可重新進入 G₁；成熟神經元及心肌細胞則通常永久停留於 G₀。</li>
</ul>`
        )
      },

      /* D2.1.15 (AHL) */
      {
        ref: "D2.1.15",
        ahl: true,
        widget: "cell-division",
        widgetOptions: { tab: 1 },
        heading: L(
          "Control of the cell cycle by cyclins and checkpoints (AHL)",
          "サイクリンとチェックポイントによる細胞周期の制御 (AHL)",
          "細胞週期蛋白與檢查點對細胞週期的調控 (AHL)"
        ),
        body: L(
          `<p>Progression through the cell cycle is tightly controlled by regulatory proteins called <span class="term">cyclins</span> (named <strong>cyclins D, E, A and B</strong> in mammals). Each cyclin rises and falls in a characteristic wave across the cycle.</p>
<ul>
<li>When a cyclin accumulates above a threshold concentration, it binds and activates a partner enzyme called a <strong>cyclin-dependent kinase (CDK)</strong>.</li>
<li>Activated cyclin–CDK complexes attach phosphate groups to target proteins, triggering the molecular events needed to cross three major <strong>checkpoints</strong>:
  <ul>
  <li><strong>G₁ checkpoint (Cyclins D &amp; E):</strong> checks cell size, nutrient supply, growth-factor signals and undamaged DNA before committing to S phase (otherwise cell exits to G₀).</li>
  <li><strong>G₂ checkpoint (Cyclins A &amp; B):</strong> verifies complete, accurate DNA replication and adequate cell size before triggering mitosis (M phase).</li>
  <li><strong>M (spindle) checkpoint (Cyclin B breakdown):</strong> verifies that every chromosome's kinetochore is properly attached to spindle microtubules before cohesin is cleaved for anaphase; rapid degradation of cyclin B ends mitosis.</li>
  </ul>
</li>
</ul>` + cyclinCurvesSvg("en") + `<p>Switch to the <strong>Cell cycle &amp; cyclins</strong> tab in the interactive model below to inspect cyclin concentrations, checkpoints and mitotic index calculations.</p>`,
          `<p>細胞周期の進行は、<span class="term">サイクリン (cyclins)</span> と呼ばれる調節タンパク質群（哺乳類では <strong>サイクリン D・E・A・B</strong>）によって厳密に制御されています。各サイクリンの濃度は細胞周期に沿って特徴的な波を描いて増減します。</p>
<ul>
<li>サイクリン濃度が閾値を超えると、パートナー酵素である<strong>サイクリン依存性キナーゼ (CDK)</strong> に結合して活性化します。</li>
<li>活性化したサイクリン–CDK 複合体が標的タンパク質をリン酸化することで、3つの主要な<strong>チェックポイント (checkpoints)</strong> を通過させます：
  <ul>
  <li><strong>G₁ チェックポイント（サイクリン D・E）：</strong>S期へ進む前に細胞の大きさ、栄養、成長因子シグナル、DNA 損傷の有無を確認します（不適なら G₀ へ移行）。</li>
  <li><strong>G₂ チェックポイント（サイクリン A・B）：</strong>M期に入る前に DNA 複製が完了して正確であることと十分な細胞成長を確認します。</li>
  <li><strong>M（紡錘体）チェックポイント（サイクリン B の分解）：</strong>後期へ進む前にすべての動原体が紡錘糸に正しく結合しているかを確認し、サイクリン B の急速な分解が有糸分裂を終了させます。</li>
  </ul>
</li>
</ul>` + cyclinCurvesSvg("ja") + `<p>下のインタラクティブの<strong>細胞周期とサイクリン</strong>タブで、サイクリン濃度の変化、チェックポイント、分裂指数の計算を操作してみましょう。</p>`,
          `<p>細胞週期的推進由一組名為<span class="term">細胞週期蛋白 (cyclins)</span> 的調控蛋白質（哺乳類為 <strong>D、E、A、B 四類</strong>）嚴格控制，每種蛋白在週期內呈週期性升降。</p>
<ul>
<li>當某種細胞週期蛋白累積至閾值濃度時，便會結合並激活對應的<strong>細胞週期蛋白依賴性激酶 (CDK)</strong>。</li>
<li>活化的 cyclin–CDK 複合物使靶蛋白磷酸化，啟動通過三個主要<strong>檢查點 (checkpoints)</strong> 的分子事件：
  <ul>
  <li><strong>G₁ 檢查點（細胞週期蛋白 D 與 E）：</strong>在進入 S 期前檢查細胞大小、養分、生長因子訊號及 DNA 是否完整（否則轉入 G₀ 期）。</li>
  <li><strong>G₂ 檢查點（細胞週期蛋白 A 與 B）：</strong>在觸發有絲分裂前確認 DNA 已完整準確複製且細胞足夠大。</li>
  <li><strong>M（紡錘體）檢查點（細胞週期蛋白 B 降解）：</strong>確認每條染色體的動粒均正確連接紡錘絲才切斷黏連蛋白進入後期；細胞週期蛋白 B 迅速降解標誌有絲分裂結束。</li>
  </ul>
</li>
</ul>` + cyclinCurvesSvg("zh") + `<p>切換至下方互動模型的<strong>細胞週期與週期蛋白</strong>分頁，探索週期蛋白濃度變化、檢查點及有絲分裂指數計算。</p>`
        )
      },

      /* D2.1.16 (AHL) */
      {
        ref: "D2.1.16",
        ahl: true,
        heading: L(
          "Mutations in genes controlling the cell cycle (AHL)",
          "細胞周期を制御する遺伝子の突然変異 (AHL)",
          "控制細胞週期基因的突變 (AHL)"
        ),
        body: L(
          `<p>Cancer develops when a clone of cells accumulates multiple mutations (caused by replication errors or mutagens such as UV radiation, X-rays or tobacco smoke chemicals) that disable cell-cycle checkpoints and allow uncontrolled mitosis. Two classes of regulatory genes are critical:</p>
<table>
<tr><th>Gene class</th><th>Normal function</th><th>Effect of mutation</th></tr>
<tr><td><strong><span class="term">Proto-oncogenes</span></strong></td><td>Encode proteins (e.g. growth-factor receptors, transcription factors, cyclins) that stimulate controlled division when signals are present.</td><td>A gain-of-function mutation turns a proto-oncogene into a permanently overactive <strong>oncogene</strong> ("jammed accelerator"), driving excess division even with one mutated allele.</td></tr>
<tr><td><strong><span class="term">Tumour suppressor genes</span></strong></td><td>Encode proteins that pause the cell cycle at checkpoints, trigger DNA repair, or initiate programmed cell death (apoptosis) if damage is unrepairable.</td><td>Loss-of-function mutations remove the "brakes", letting cells with damaged DNA keep dividing. Usually both alleles must be mutated before control fails.</td></tr>
</table>`,
          `<p>がんは、複製エラーや変異原（紫外線、X線、タバコの煙中の化学物質など）によって複数の突然変異が蓄積し、細胞周期チェックポイントが破綻して無制御な有糸分裂が起こることで発生します。特に次の2種類の遺伝子群が重要です。</p>
<table>
<tr><th>遺伝子群</th><th>正常な働き</th><th>突然変異による影響</th></tr>
<tr><td><strong><span class="term">がん原遺伝子／プロトオンコジーン (proto-oncogenes)</span></strong></td><td>シグナルに応答して適切な細胞分裂を促すタンパク質（成長因子受容体、転写因子、サイクリンなど）をコードする。</td><td>機能獲得型変異により常時活性化された<strong>がん遺伝子 (oncogene)</strong>（「踏みっぱなしのアクセル」）になり、対立遺伝子の片方だけの変異でも過剰分裂を引き起こす。</td></tr>
<tr><td><strong><span class="term">がん抑制遺伝子 (tumour suppressor genes)</span></strong></td><td>チェックポイントで細胞周期を停止させ、DNA 修復を促し、修復不能なら細胞死（アポトーシス）を誘導するタンパク質をコードする。</td><td>機能喪失型変異により「ブレーキ」が失われ、DNA 損傷を抱えたまま分裂を続ける。通常は両方の対立遺伝子が変異して初めて制御が失われる。</td></tr>
</table>`,
          `<p>當細胞系因複製錯誤或誘變劑（如紫外線、X 射線、煙草煙霧化學物）累積多重突變，令細胞週期檢查點失靈並引發不受控的有絲分裂時，便會發展成癌症。以下兩類調控基因最為關鍵：</p>
<table>
<tr><th>基因類別</th><th>正常功能</th><th>突變影響</th></tr>
<tr><td><strong><span class="term">原癌基因 (proto-oncogenes)</span></strong></td><td>編碼在有訊號時促進正常受控分裂的蛋白質（如生長因子受體、轉錄因子、細胞週期蛋白）。</td><td>獲得功能性突變使其變成持續過度活躍的<strong>癌基因 (oncogene)</strong>（「卡死的油門」），往往只需一個等位基因突變便足以驅動過度分裂。</td></tr>
<tr><td><strong><span class="term">腫瘤抑制基因 (tumour suppressor genes)</span></strong></td><td>編碼在檢查點暫停週期、啟動 DNA 修復或於無法修復時誘導細胞凋亡的蛋白質。</td><td>失去功能性突變會拆去「煞車」，讓 DNA 受損的細胞繼續分裂；通常須兩個等位基因均突變才會喪失控制。</td></tr>
</table>`
        )
      },

      /* D2.1.17 (AHL) */
      {
        ref: "D2.1.17",
        ahl: true,
        heading: L(
          "Tumour types, metastasis and mitotic index (AHL)",
          "腫瘍の種類・転移・分裂指数 (AHL)",
          "腫瘤類型、轉移與有絲分裂指數 (AHL)"
        ),
        body: L(
          `<p>Uncontrolled cell division produces an abnormal mass of cells called a <strong>tumour</strong>. Tumours differ greatly in division rate, invasiveness and clinical threat:</p>
<ul>
<li><strong>Benign tumours:</strong> divide relatively slowly, remain enclosed within a fibrous capsule, stay localised at their site of origin, and <strong>do not invade neighbouring tissues or spread</strong>.</li>
<li><strong>Malignant (cancerous) tumours:</strong> divide rapidly with defective checkpoints, lack a clear boundary, invade adjacent tissues, and undergo <span class="term">metastasis</span> — cancer cells detach from the <strong>primary tumour</strong>, enter blood capillaries or lymph vessels, travel through the body, and establish <span class="term">secondary tumours</span> in distant organs (e.g. lungs, liver, brain).</li>
<li><strong><span class="term">Mitotic index</span>:</strong> a quantitative measure of how rapidly cells in a tissue sample are dividing:<br><strong>Mitotic index = number of cells in mitosis ÷ total number of cells counted</strong>.<br>Clinicians calculate the mitotic index from stained tissue biopsies to diagnose cancer, assess tumour grade (aggressive vs slow-growing), and predict prognosis.</li>
</ul>`,
          `<p>無制御な細胞分裂によって生じる異常な細胞塊を<strong>腫瘍 (tumour)</strong> と呼びます。腫瘍は分裂速度、浸潤性、転移能によって大きく異なります。</p>
<ul>
<li><strong>良性腫瘍 (benign tumour)：</strong>比較的ゆっくり分裂し、線維性の被膜に包まれて発生部位にとどまり、<strong>周囲組織への浸潤や転移を起こしません</strong>。</li>
<li><strong>悪性腫瘍（がん, malignant tumour）：</strong>チェックポイント異常により急速に分裂し、境界が不明瞭で周囲組織へ浸潤するとともに、<span class="term">転移 (metastasis)</span> を起こします。すなわち、<strong>原発腫瘍 (primary tumour)</strong> から離れたがん細胞が血管やリンパ管に入り、体内の別器官へ運ばれて<span class="term">二次腫瘍／転移腫瘍 (secondary tumour)</span> を形成します。</li>
<li><strong><span class="term">分裂指数 (mitotic index)</span>：</strong>組織標本中でどれほど活発に細胞分裂が起きているかを示す定量指標です：<br><strong>分裂指数 = 有糸分裂中の細胞数 ÷ 観察した総細胞数</strong>。<br>生検標本の分裂指数を算出することで、悪性度の診断や予後予測に役立てられます。</li>
</ul>`,
          `<p>不受控的細胞分裂會形成異常細胞團，稱為<strong>腫瘤 (tumour)</strong>。不同腫瘤在分裂速率、侵襲力與臨床風險上差異顯著：</p>
<ul>
<li><strong>良性腫瘤 (benign tumour)：</strong>分裂較慢，通常被纖維囊包裹而局限於原位，<strong>不會入侵鄰近組織或擴散</strong>。</li>
<li><strong>惡性腫瘤（癌, malignant tumour）：</strong>因檢查點失靈而快速分裂、邊界不清、會侵襲鄰近組織並發生<span class="term">轉移 (metastasis)</span>——癌細胞從<strong>原發腫瘤 (primary tumour)</strong> 脫落，進入血管或淋巴管隨循環擴散至遠端器官形成<span class="term">繼發腫瘤 (secondary tumour)</span>。</li>
<li><strong><span class="term">有絲分裂指數 (mitotic index)</span>：</strong>量度組織樣本中細胞分裂活躍程度的定量指標：<br><strong>有絲分裂指數 = 處於有絲分裂的細胞數 ÷ 觀察到的細胞總數</strong>。<br>臨床上可計算活組織切片的有絲分裂指數，以協助診斷癌症、評估腫瘤惡性程度及預測預後。</li>
</ul>`
        ),
        deeper: L(
          `<p><strong>Worked mitotic index calculation:</strong> Suppose a stained root-tip or biopsy field contains <strong>200 cells</strong> in total: 164 in interphase, 18 in prophase, 7 in metaphase, 5 in anaphase, and 6 in telophase.</p>
<ol>
<li>Sum the cells visibly in mitosis (PMAT): 18 + 7 + 5 + 6 = <strong>36 cells</strong>.</li>
<li>Divide by the total cell count: 36 ÷ 200 = <strong>0.18</strong> (or <strong>18%</strong>).</li>
<li><strong>Interpretation:</strong> in a healthy mature tissue (where most cells sit in G₀ or interphase), the mitotic index is very low (e.g. &lt; 0.02); in rapidly growing meristems or malignant tumours, the mitotic index is elevated. Also, because the number of cells seen in each phase is proportional to that phase's duration, prophase (18/36 = half of mitosis) lasts longer than anaphase (5/36).</li>
</ol>
<div class="note">Do not include interphase cells in the numerator of the mitotic index, even though interphase is part of the cell cycle!</div>`,
          `<p><strong>分裂指数の計算例：</strong>染色した根端または生検の視野に<strong>合計 200個</strong>の細胞があり、間期 164個、前期 18個、中期 7個、後期 5個、終期 6個だったとします。</p>
<ol>
<li>有糸分裂中 (PMAT) の細胞数を合計する：18 + 7 + 5 + 6 = <strong>36個</strong>。</li>
<li>総細胞数で割る：36 ÷ 200 = <strong>0.18</strong>（または <strong>18%</strong>）。</li>
<li><strong>解釈：</strong>成熟した正常組織（多くが G₀ や間期）では分裂指数はきわめて低い（例：0.02 未満）のに対し、盛んに成長する分裂組織や悪性腫瘍では高くなります。また、各段階の細胞数はその段階の所要時間に比例するため、前期 (18/36) は後期 (5/36) より長いことが読み取れます。</li>
</ol>
<div class="note">間期は細胞周期の一部ですが、分裂指数の分子には入れないよう注意しましょう！</div>`,
          `<p><strong>有絲分裂指數計算示範：</strong>假設某染色根尖或活檢視野共有 <strong>200 個細胞</strong>，其中間期 164 個、前期 18 個、中期 7 個、後期 5 個、末期 6 個。</p>
<ol>
<li>計算處於有絲分裂 (PMAT) 的細胞總數：18 + 7 + 5 + 6 = <strong>36 個</strong>。</li>
<li>除以總細胞數：36 ÷ 200 = <strong>0.18</strong>（或 <strong>18%</strong>）。</li>
<li><strong>數據解讀：</strong>健康成熟組織（多數細胞處於 G₀ 或間期）的有絲分裂指數極低（如 &lt; 0.02）；正在生長的分生組織或惡性腫瘤則顯著偏高。此外，各時期細胞數比例正比於該時期持續時間，由此可見前期 (18/36) 較後期 (5/36) 歷時更長。</li>
</ol>
<div class="note">緊記：即使間期屬於細胞週期，也絕不能放進有絲分裂指數的分子中！</div>`
        ),
        examTip: L(
          "In mitotic index problems, always check whether the question gives the total cell count OR counts per phase (so you must add interphase + PMAT first for the denominator).",
          "分裂指数の問題では、問題文に総細胞数が直接書かれているか、各段階の細胞数から「間期＋PMAT」を足して分母を自分で求める必要があるかを必ず確認しましょう。",
          "計算有絲分裂指數時，務必留意題目是否已直接給出總細胞數，抑或需要自行把「間期＋PMAT」全部相加作為分母。"
        )
      }
    ],

    natureOfScience: [
      L(
        "<strong>Serendipity in scientific discovery:</strong> In 1982, Tim Hunt discovered cyclins unexpectedly while studying protein synthesis in fertilised sea urchin eggs — he noticed one prominent protein band repeatedly disappeared just before each cleavage division, revealing the oscillating cyclin-CDK control system of the eukaryotic cell cycle.",
        "<strong>科学的発見におけるセレンディピティ（偶然の発見）：</strong>1982年、ティム・ハントはウニ受精卵のタンパク質合成を研究中に、卵割のたびに消えては再び増える特徴的なタンパク質バンドに偶然気付き、細胞周期を制御するサイクリンを発見しました。",
        "<strong>科學探索中的偶然發現 (Serendipity)：</strong>1982 年，Tim Hunt 在研究海膽受精卵蛋白質合成時意外發現一條在每次卵裂前都會突然消失又重現的蛋白帶，從而揭示調控真核細胞週期的細胞週期蛋白。"
      ),
      L(
        "<strong>Correlation versus causation in cancer epidemiology:</strong> Epidemiological data show strong positive correlations between advancing age, mutagen exposure (such as UV light or cigarette smoke) and cancer incidence. Combining correlation data with experimental evidence on DNA mutation mechanisms in proto-oncogenes and tumour suppressor genes establishes causal links.",
        "<strong>がん疫学における相関と因果：</strong>年齢の上昇や変異原（紫外線・喫煙など）への曝露とがん発症率との間には強い正の相関が見られます。この相関データと、がん原遺伝子・がん抑制遺伝子における DNA 変異機構の実験的証拠を組み合わせることで因果関係が裏付けられます。",
        "<strong>癌症流行病學中的相關性與因果關係：</strong>流行病學數據顯示年齡增長、接觸誘變劑（如紫外線或香煙煙霧）與癌症發病率之間呈強烈正相關；把這些統計相關性與原癌基因和腫瘤抑制基因突變機制的實驗證據結合，方可確立因果關係。"
      )
    ],

    keyTerms: [
      {
        term: L("cytokinesis", "細胞質分裂", "胞質分裂"),
        def: L(
          "Splitting of the parent cell cytoplasm and plasma membrane to form separate daughter cells following nuclear division.",
          "核分裂に続いて、親細胞の細胞質と細胞膜が分かれ、独立した娘細胞が形成される過程。",
          "核分裂後親細胞的細胞質與質膜分裂開，形成獨立子細胞的過程。"
        ),
        ahl: false
      },
      {
        term: L("cleavage furrow", "分裂溝", "分裂溝"),
        def: L(
          "An inward pinching groove in the plasma membrane of a dividing animal cell formed by a contractile ring of actin and myosin.",
          "分裂中の動物細胞の細胞膜にアクチンとミオシンの収縮環によって生じる内側へのくびれ。",
          "動物細胞分裂時，由肌動蛋白與肌球蛋白收縮環在質膜赤道處向內收縮形成的凹溝。"
        ),
        ahl: false
      },
      {
        term: L("cell plate", "細胞板", "細胞板"),
        def: L(
          "A disc formed at the equator of a dividing plant cell by fusing Golgi vesicles, developing into a new cell wall and plasma membranes.",
          "分裂中の植物細胞の赤道面にゴルジ体小胞が融合してつくられる板状構造で、新しい細胞壁と細胞膜になる。",
          "植物細胞分裂時由高爾基體囊泡在赤道面融合而成的結構，最終發育為新細胞壁與兩層質膜。"
        ),
        ahl: false
      },
      {
        term: L("sister chromatids", "姉妹染色分体", "姊妹染色單體"),
        def: L(
          "Two identical DNA molecules formed by S-phase replication of one chromosome, joined at the centromere by cohesin.",
          "1本の染色体が S 期に複製して生じた2本の同一な DNA 分子で、動原体でコヒーシンにより結合している。",
          "單條染色體在 S 期複製後產生的兩條相同 DNA 分子，由黏連蛋白在著絲粒相連。"
        ),
        ahl: false
      },
      {
        term: L("centromere", "動原体（セントロメア）", "著絲粒"),
        def: L(
          "The constricted region of a replicated chromosome where sister chromatids are held most tightly together and kinetochores assemble.",
          "複製された染色体のくびれた領域で、姉妹染色分体が最も強く結びつき、キネトコアが形成される部位。",
          "已複製染色體上的收縮區段，姊妹染色單體在此處緊密相連並組裝動粒。"
        ),
        ahl: false
      },
      {
        term: L("cohesin", "コヒーシン", "黏連蛋白"),
        def: L(
          "Ring-shaped protein complexes holding sister chromatids together until cleaved at the onset of anaphase.",
          "後期開始時に切断されるまで姉妹染色分体どうしを束ねておく環状のタンパク質複合体。",
          "環狀蛋白質複合物，把姊妹染色單體扣緊直至後期開始時被切斷。"
        ),
        ahl: false
      },
      {
        term: L("histones", "ヒストン", "組蛋白"),
        def: L(
          "Proteins around which eukaryotic DNA wraps and supercoils during chromosome condensation.",
          "真核生物の DNA が巻き付き、染色体凝縮の際に超らせん化を支えるタンパク質。",
          "真核生物 DNA 纏繞的蛋白質，於染色體濃縮時協助 DNA 超螺旋化。"
        ),
        ahl: false
      },
      {
        term: L("kinetochore", "キネトコア", "動粒"),
        def: L(
          "Protein structure on a centromere where spindle microtubules attach to pull chromosomes during mitosis and meiosis.",
          "有糸分裂および減数分裂において紡錘体微小管が結合して染色体を移動させるセントロメア上のタンパク質構造。",
          "位於著絲粒上的蛋白質結構，供紡錘體微管附著並在分裂時牽引染色體。"
        ),
        ahl: false
      },
      {
        term: L("homologous chromosomes", "相同染色体", "同源染色體"),
        def: L(
          "A pair of chromosomes (one maternal, one paternal) of matching length and centromere position carrying the same genes at the same loci.",
          "同じ長さ・動原体位置をもち、同じ遺伝子座に同じ遺伝子を載せた母方・父方由来の1対の染色体。",
          "一對來自母方與父方、長度與著絲粒位置相同且在相同基因座攜帶相同基因的染色體。"
        ),
        ahl: false
      },
      {
        term: L("bivalent", "二価染色体", "二價體"),
        def: L(
          "A pair of synapsed homologous chromosomes (four chromatids) aligned together during prophase I and metaphase I of meiosis.",
          "減数第一分裂の前期 I・中期 I で対合した1対の相同染色体（4本の染色分体）。",
          "減數分裂前期 I 與中期 I 中配對聯會的一對同源染色體（共四條染色單體）。"
        ),
        ahl: false
      },
      {
        term: L("crossing over", "乗換え", "互換"),
        def: L(
          "Exchange of corresponding DNA segments between non-sister chromatids of a bivalent during prophase I, generating recombinant allele combinations.",
          "減数第一分裂前期 I において二価染色体の非姉妹染色分体間で対応する DNA 部分が交換され、新しい対立遺伝子の組み合わせを生じる現象。",
          "減數分裂前期 I 中，二價體的非姊妹染色單體之間交換對應 DNA 片段，產生重組等位基因組合。"
        ),
        ahl: false
      },
      {
        term: L("nondisjunction", "染色体不分離", "染色體不分離"),
        def: L(
          "Failure of homologous chromosomes (anaphase I) or sister chromatids (anaphase II) to separate, producing gametes with n + 1 or n − 1 chromosomes (e.g. trisomy 21).",
          "減数第一分裂後期での相同染色体、または減数第二分裂後期での姉妹染色分体が分離せず、n + 1 や n − 1 の配偶子を生じる現象（例：21トリソミー）。",
          "減數分裂後期 I 同源染色體或後期 II 姊妹染色單體未能分離，導致配子出現 n + 1 或 n − 1 條染色體（如 21 三體症）。"
        ),
        ahl: false
      },
      {
        term: L("interphase", "間期", "間期"),
        def: L(
          "The metabolically active phase of the cell cycle (G₁, S and G₂) during which a cell grows, replicates organelles and duplicates its DNA.",
          "細胞周期のうち細胞が成長し、細胞小器官と DNA を複製する代謝的に活発な時期（G₁・S・G₂期）。",
          "細胞週期中代謝活躍的時期（G₁、S 及 G₂ 期），細胞在此期間生長、複製細胞器及複製 DNA。"
        ),
        ahl: true
      },
      {
        term: L("cyclin", "サイクリン", "細胞週期蛋白"),
        def: L(
          "A regulatory protein whose concentration rises and falls across the cell cycle to activate CDKs and control progression past checkpoints.",
          "細胞周期に沿って濃度が周期的に増減し、CDK を活性化してチェックポイントの通過を制御する調節タンパク質。",
          "濃度隨細胞週期週期性升降的調控蛋白，用以激活 CDK 並控制細胞通過檢查點。"
        ),
        ahl: true
      },
      {
        term: L("proto-oncogene", "がん原遺伝子", "原癌基因"),
        def: L(
          "A normal cell-cycle gene promoting controlled division; mutation can convert it into an overactive oncogene.",
          "制御された細胞分裂を促す正常な遺伝子。突然変異により常時活性化されたがん遺伝子 (oncogene) になりうる。",
          "促進正常受控細胞分裂的基因；發生突變後可轉化為過度活躍的癌基因。"
        ),
        ahl: true
      },
      {
        term: L("tumour suppressor gene", "がん抑制遺伝子", "腫瘤抑制基因"),
        def: L(
          "A gene encoding proteins that halt the cell cycle at checkpoints, trigger DNA repair or induce apoptosis; loss-of-function mutations promote tumour growth.",
          "チェックポイントでの停止、DNA 修復、アポトーシス誘導を担うタンパク質をコードする遺伝子。機能喪失変異は腫瘍形成につながる。",
          "編碼暫停細胞週期、促進 DNA 修復或誘導細胞凋亡蛋白質的基因；功能喪失突變會促使腫瘤生長。"
        ),
        ahl: true
      },
      {
        term: L("metastasis", "転移", "轉移"),
        def: L(
          "Spread of malignant tumour cells from a primary tumour via blood or lymph to form secondary tumours in distant organs.",
          "悪性腫瘍細胞が原発腫瘍から血流やリンパ流に乗って離れ、別の器官に二次腫瘍を形成すること。",
          "惡性腫瘤細胞從原發腫瘤脫落，經血液或淋巴擴散至遠端器官形成繼發腫瘤的過程。"
        ),
        ahl: true
      },
      {
        term: L("mitotic index", "分裂指数", "有絲分裂指數"),
        def: L(
          "Ratio of the number of cells undergoing mitosis to the total number of cells observed in a tissue sample.",
          "組織標本中で観察された全細胞数に対する、有糸分裂中の細胞数の割合。",
          "組織樣本中正進行有絲分裂的細胞數目佔觀察細胞總數的比例。"
        ),
        ahl: true
      }
    ],

    misconceptions: [
      {
        wrong: L(
          "Meiosis II is the reduction division because that is when the cell splits into four.",
          "細胞が4つに分かれる減数第二分裂こそが染色体数を減らす還元分裂である。",
          "細胞分成四個的減數分裂 II 才是使染色體數目減半的階段。"
        ),
        right: L(
          "Meiosis I is the reduction division (2n → n) because homologous chromosomes separate into two daughter nuclei. Meiosis II separates sister chromatids and keeps each cell haploid (n → n).",
          "染色体数を 2n → n に減らすのは相同染色体が分離する減数第一分裂です。減数第二分裂は姉妹染色分体を分けるだけで半数体 (n → n) のままです。",
          "減數分裂 I 才是減數階段 (2n → n)，因為同源染色體在該階段分離；減數分裂 II 只分離姊妹染色單體，保持單倍體 (n → n)。"
        ),
        ahl: false
      },
      {
        wrong: L(
          "Crossing over swaps DNA segments between identical sister chromatids.",
          "乗換えでは同一な姉妹染色分体どうしの間で DNA が交換される。",
          "互換是在完全相同的姊妹染色單體之間交換 DNA 片段。"
        ),
        right: L(
          "Crossing over occurs between <strong>non-sister chromatids</strong> of homologous chromosomes in a bivalent during prophase I, recombining maternal and paternal alleles.",
          "乗換えは前期 I に二価染色体の<strong>非姉妹染色分体</strong>間で起こり、母方と父方の対立遺伝子を組み換えます。",
          "互換發生於前期 I 二價體的<strong>非姊妹染色單體</strong>之間，把母方與父方的等位基因重組。"
        ),
        ahl: false
      },
      {
        wrong: L(
          "Plant cells undergo cytokinesis by forming an inward-pinching cleavage furrow.",
          "植物細胞の細胞質分裂でも、細胞膜が外からくびれる分裂溝がつくられる。",
          "植物細胞亦透過向內收縮的分裂溝進行胞質分裂。"
        ),
        right: L(
          "Plant cells have a rigid cellulose cell wall that prevents pinching; instead, Golgi vesicles fuse at the equator to build a <strong>cell plate</strong> outward from the centre.",
          "植物細胞は硬い細胞壁があるためくびれることができず、赤道面にゴルジ体小胞が融合して中心から外側へ<strong>細胞板</strong>をつくります。",
          "植物細胞有堅硬細胞壁而不能向內收縮；高爾基體囊泡會於赤道面由中央向外融合形成<strong>細胞板</strong>與新細胞壁。"
        ),
        ahl: false
      },
      {
        wrong: L(
          "Mature red blood cells divide rapidly by mitosis to replace worn-out cells in the blood.",
          "成熟した赤血球は血液中で急速に有糸分裂して増える。",
          "成熟紅血球在血液中快速進行有絲分裂以補充細胞。"
        ),
        right: L(
          "Mature mammalian red blood cells (like phloem sieve tube elements) are <strong>anucleate</strong> and cannot divide; new red blood cells are produced by mitotic stem cells in bone marrow.",
          "成熟した哺乳類の赤血球（師管要素と同様）は核を失った<strong>無核細胞</strong>であるため分裂できず、骨髄の幹細胞の分裂によってつくられます。",
          "成熟哺乳類紅血球（與篩管分子一樣）是<strong>無核細胞</strong>，無法分裂；新紅血球由骨髓幹細胞經有絲分裂產生。"
        ),
        ahl: false
      },
      {
        wrong: L(
          "Interphase is a resting phase where the cell pauses between divisions.",
          "間期は細胞分裂の合間に細胞が活動を止めて休む「休止期」である。",
          "間期是細胞在兩次分裂之間暫停活動的「休止期」。"
        ),
        right: L(
          "Interphase (G₁, S, G₂) is metabolically intense: the cell grows, transcribes genes, synthesises proteins, replicates organelles and duplicates its DNA.",
          "間期（G₁・S・G₂）は代謝がきわめて活発な時期であり、細胞成長、転写・翻訳、細胞小器官の複製、DNA 複製が行われます。",
          "間期（G₁、S、G₂）代謝極度活躍：細胞進行生長、轉錄與翻譯、複製細胞器並複製 DNA。"
        ),
        ahl: true
      },
      {
        wrong: L(
          "All tumours spread to other organs by metastasis, and one mutation in a proto-oncogene alone causes full cancer.",
          "すべての腫瘍は転移を起こし、がん原遺伝子の1つの変異だけでただちにがんになる。",
          "所有腫瘤都會轉移擴散至其他器官，且原癌基因發生一次突變就足以引致癌症。"
        ),
        right: L(
          "Only <strong>malignant</strong> tumours invade and metastasise (benign tumours stay encapsulated and localised), and full malignancy typically requires multiple accumulated mutations in proto-oncogenes and tumour suppressor genes.",
          "浸潤と転移を起こすのは<strong>悪性腫瘍</strong>だけです（良性腫瘍は被膜に包まれ局在します）。また通常はがん原遺伝子とがん抑制遺伝子に複数の変異が蓄積してがん化します。",
          "只有<strong>惡性腫瘤</strong>會入侵及轉移（良性腫瘤局限在原處且有包膜），而癌變通常需要原癌基因與腫瘤抑制基因累積多重突變。"
        ),
        ahl: true
      }
    ],

    beyondSyllabus: [
      L(
        "You do not need to name the five sub-stages of prophase I (leptotene, zygotene, pachytene, diplotene, diakinesis) or protein names within the synaptonemal complex.",
        "減数第一分裂前期 I の5つの亜期（細糸期・合糸期・太糸期・複糸期・移動期）やシナプトネマ構造のタンパク質名は出題範囲外です。",
        "你不需要背誦減數分裂前期 I 的五個亞期（細線期、偶線期、粗線期、雙線期、終變期）或聯會複合體的蛋白質名稱。"
      ),
      L(
        "You do not need to learn detailed CDK phosphorylation target cascades such as Rb/E2F, p53/p21, or APC/C–separase signalling pathways.",
        "Rb/E2F、p53/p21、APC/C–セパレースなどの詳細な CDK リン酸化標的経路は不要です。",
        "你不需要學習詳細的 CDK 磷酸化靶蛋白路徑（如 Rb/E2F、p53/p21 或 APC/C–分離酶機制）。"
      ),
      L(
        "You do not need to memorise specific named oncogenes or tumour suppressor genes (such as <em>Ras</em>, <em>Myc</em>, or <em>BRCA1</em>) beyond the general distinction between proto-oncogenes and tumour suppressor genes.",
        "<em>Ras</em>、<em>Myc</em>、<em>BRCA1</em> といった個別のがん関連遺伝子名を暗記する必要はありません（がん原遺伝子とがん抑制遺伝子の区別が重要です）。",
        "除了掌握原癌基因與腫瘤抑制基因的區別外，你不需要背誦具體的癌症基因名稱（如 <em>Ras</em>、<em>Myc</em> 或 <em>BRCA1</em>）。"
      ),
      L(
        "You do not need to cover prokaryotic binary fission mechanics under D2.1 (covered separately in A2.2).",
        "原核生物の二分裂の詳細は D2.1 の範囲ではなく A2.2 で扱います。",
        "原核生物二分裂的詳細過程不屬 D2.1 範圍（見 A2.2）。"
      ),
      L(
        "You do not need to draw or name sub-phases such as prometaphase separately from prophase and metaphase.",
        "前中期 (prometaphase) を前期・中期から独立させて描いたり覚えたりする必要はありません。",
        "你不需要把前中期 (prometaphase) 獨立於前期和中期之外繪畫或記憶。"
      )
    ],

    links: [
      {
        to: "A1.2",
        why: L(
          "DNA supercoiling around histones into nucleosomes prepares chromatin for condensation and chromosome movement during nuclear division.",
          "ヒストンに巻き付くヌクレオソーム構造と超らせん化が、核分裂時の染色体凝縮と移動を可能にしている。",
          "DNA 纏繞組蛋白形成核小體與超螺旋結構，使染色體得以在核分裂時濃縮與移動。"
        )
      },
      {
        to: "B2.2",
        why: L(
          "Mitochondria and plastids contain their own DNA and must be distributed to every daughter cell during cytokinesis, while Golgi vesicles build the plant cell plate.",
          "ミトコンドリアと色素体は独自 DNA をもち細胞質分裂で各娘細胞へ分配される必要があり、植物ではゴルジ体小胞が細胞板を形成する。",
          "線粒體與質體含有自身 DNA 須在胞質分裂時分配給每個子細胞，而植物的高爾基體囊泡則負責建構細胞板。"
        )
      },
      {
        to: "B2.3",
        why: L(
          "Differentiated anucleate cells such as mature mammalian erythrocytes and phloem sieve tube elements lose their nuclei and can no longer divide.",
          "成熟哺乳類赤血球や師管要素などの分化した無核細胞は核を失うため、もはや細胞分裂できなくなる。",
          "高度分化的無核細胞（如成熟哺乳類紅血球和韌皮部篩管分子）失去細胞核後便不再具備分裂能力。"
        )
      },
      {
        to: "D1.1",
        why: L(
          "Semi-conservative DNA replication in S phase produces the identical sister chromatids required before mitosis or meiosis can proceed.",
          "S期における半保存的 DNA 複製が、有糸分裂・減数分裂に先立って姉妹染色分体をつくり出す。",
          "S 期半保留 DNA 複製產生完全相同的姊妹染色單體，是進行有絲分裂和減數分裂的必要前提。"
        )
      },
      {
        to: "D1.3",
        why: L(
          "Somatic mutations caused by mutagens or replication errors in proto-oncogenes and tumour suppressor genes can lead to uncontrolled proliferation and cancer.",
          "変異原や複製エラーによる体細胞突然変異ががん原遺伝子・がん抑制遺伝子に起こると、無制御な細胞増殖とがんにつながる。",
          "誘變劑或複製錯誤在原癌基因和腫瘤抑制基因引發的體細胞突變，可導致不受控細胞增殖和癌症。"
        )
      },
      {
        to: "D3.2",
        why: L(
          "Random orientation in metaphase I explains Mendel's independent assortment of unlinked genes, while crossing over in prophase I generates recombinant gametes for linked genes.",
          "中期 I のランダム配向は連鎖しない遺伝子の独立の法則を、前期 I の乗換えは連鎖遺伝子の組換え型配偶子の形成を説明する。",
          "中期 I 的隨機排列解釋了非連鎖基因的自由組合，而前期 I 的互換則為連鎖基因產生重組配子。"
        )
      }
    ],

    questions: [
      /* Q01: SL MCQ (diff 1) */
      {
        id: "d2-1-q01",
        type: "mcq",
        ahl: false,
        difficulty: 1,
        ref: "D2.1.2",
        paper: "1A",
        stem: L(
          "How does cytokinesis in a plant root cell differ from cytokinesis in a mammalian epithelial cell?",
          "植物の根端細胞における細胞質分裂は、哺乳類の上皮細胞における細胞質分裂とどのように異なるか。",
          "植物根尖細胞的胞質分裂與哺乳類上皮細胞的胞質分裂有何不同？"
        ),
        options: [
          L(
            "Golgi vesicles fuse at the cell equator to form a cell plate that grows outward into a new cell wall, rather than an actin–myosin cleavage furrow pinching inward.",
            "アクチン・ミオシンの分裂溝が内側に引き込まれるのではなく、ゴルジ体小胞が赤道面で融合して外側へ広がる細胞板と新しい細胞壁をつくる。",
            "植物藉高爾基體囊泡在赤道面融合形成向外擴展的細胞板及新細胞壁，而非由肌動蛋白與肌球蛋白分裂溝向內收縮。"
          ),
          L(
            "Plant cells replicate their mitochondria only after cytokinesis, whereas animal cells replicate them during telophase.",
            "植物細胞は細胞質分裂の後にのみミトコンドリアを複製し、動物細胞は終期に複製する。",
            "植物細胞在胞質分裂後才複製線粒體，動物細胞則在末期複製。"
          ),
          L(
            "Plant cells pinch inward using cellulose microfibrils instead of actin filaments.",
            "植物細胞はアクチンフィラメントの代わりにセルロース微繊維を使って内側に引き込まれる。",
            "植物細胞使用纖維素微纖絲而非肌動蛋白絲向內收縮。"
          ),
          L(
            "Plant cells do not undergo cytokinesis after mitosis, remaining multinucleated.",
            "植物細胞は有糸分裂後に細胞質分裂を行わず多核のままとなる。",
            "植物細胞在有絲分裂後不進行胞質分裂，維持多核狀態。"
          )
        ],
        answer: 0,
        explanation: L(
          "A is correct: plant cells have a rigid cell wall, so Golgi-derived vesicles fuse at the equator to build a cell plate outward into a new cell wall, whereas wall-less animal cells pinch inward via an actin–myosin contractile ring (cleavage furrow). B, C and D are biologically incorrect.",
          "A が正解。植物細胞には硬い細胞壁があるため、ゴルジ体由来の小胞が赤道面で融合して細胞板から新しい細胞壁をつくります。動物細胞はアクチン・ミオシン収縮環の分裂溝で内側にくびれます。B・C・D は誤りです。",
          "A 正確：植物細胞具堅硬細胞壁，須由高爾基體囊泡在赤道面融合形成向外生長的細胞板與新細胞壁；無細胞壁的動物細胞則以肌動蛋白–肌球蛋白收縮環向內形成分裂溝。其餘選項均誤。"
        )
      },

      /* Q02: SL MULTI (diff 2) */
      {
        id: "d2-1-q02",
        type: "multi",
        ahl: false,
        difficulty: 2,
        ref: "D2.1.3–4",
        paper: "1A",
        stem: L(
          "Select ALL statements that are true of cytokinesis and the capacity of eukaryotic cells to divide.",
          "細胞質分裂および真核細胞の分裂能力について正しい記述をすべて選べ。",
          "選出所有關於胞質分裂及真核細胞分裂能力的正確陳述。"
        ),
        options: [
          L(
            "Each daughter cell formed by cytokinesis must inherit at least one mitochondrion (and at least one plastid in photosynthetic plants).",
            "細胞質分裂で生じる各娘細胞は少なくとも1つのミトコンドリア（光合成植物では少なくとも1つの色素体も）を受け継ぐ必要がある。",
            "胞質分裂產生的每個子細胞必須至少繼承一個線粒體（光合植物亦須至少一個質體）。"
          ),
          L(
            "Yeast budding and human oogenesis are both examples of unequal cytokinesis.",
            "酵母の出芽とヒトの卵形成は、どちらも不均等な細胞質分裂の例である。",
            "酵母出芽與人類卵子發生均為不均等胞質分裂的例子。"
          ),
          L(
            "Mature mammalian red blood cells divide rapidly by mitosis to replenish oxygen-carrying capacity.",
            "成熟した哺乳類の赤血球は酸素運搬能力を補うため有糸分裂で急速に分裂する。",
            "成熟哺乳類紅血球會快速進行有絲分裂以補充攜氧能力。"
          ),
          L(
            "Phloem sieve tube elements lack a nucleus at maturity and therefore cannot divide.",
            "師管要素は成熟時に核を欠くため分裂できない。",
            "成熟韌皮部篩管分子缺乏細胞核，因此不能分裂。"
          ),
          L(
            "Unequal cytokinesis in human oogenesis distributes equal cytoplasm to the ovum and all polar bodies.",
            "ヒトの卵形成における不均等な細胞質分裂では、卵細胞とすべての極体に等量の細胞質が分配される。",
            "人類卵子發生的不均等胞質分裂把等量細胞質分給卵細胞和極體。"
          )
        ],
        answer: [0, 1, 3],
        explanation: L(
          "A, B and D are correct. C is wrong because mature mammalian erythrocytes are anucleate and cannot divide. E is wrong because unequal cytokinesis retains almost all cytoplasm in one oocyte/ovum while polar bodies receive minimal cytoplasm.",
          "A・B・D が正解。C は成熟赤血球が無核で分裂できないため誤り、E は不均等分裂でほとんどの細胞質が1つの卵母細胞／卵細胞に集まり極体にはほとんど残らないため誤りです。",
          "A、B 和 D 正確。C 錯因成熟紅血球無核不能分裂；E 錯因不均等胞質分裂把幾乎全部細胞質保留在卵母細胞／卵細胞內，極體只得極少細胞質。"
        )
      },

      /* Q03: SL ORDER (diff 1) */
      {
        id: "d2-1-q03",
        type: "order",
        ahl: false,
        difficulty: 1,
        ref: "D2.1.5–7",
        paper: "1A",
        stem: L(
          "Place the following events in the correct chronological sequence for a eukaryotic somatic cell preparing for and completing mitosis.",
          "真核生物の体細胞が有糸分裂を準備し完了するまでの出来事を正しい時間順に並べよ。",
          "把真核體細胞準備並完成有絲分裂的以下事件按正確先後次序排列。"
        ),
        items: [
          L(
            "Semi-conservative DNA replication during S phase produces sister chromatids joined by cohesin.",
            "S期の半保存的 DNA 複製により、コヒーシンで結ばれた姉妹染色分体が生じる。",
            "S 期半保留 DNA 複製產生由黏連蛋白連接的姊妹染色單體。"
          ),
          L(
            "Chromatin supercoils around histones and the nuclear envelope breaks down (prophase).",
            "クロマチンがヒストンの周りに超らせん化し、核膜が崩壊する（前期）。",
            "染色質繞組蛋白超螺旋濃縮且核膜瓦解（前期）。"
          ),
          L(
            "Spindle microtubules attach to kinetochores and align chromosomes singly at the cell equator (metaphase).",
            "紡錘体微小管がキネトコアに結合し、染色体が赤道面に1列に並ぶ（中期）。",
            "紡錘體微管連上動粒，把染色體單條排列在細胞赤道面（中期）。"
          ),
          L(
            "Cohesin breaks and sister chromatids are pulled to opposite poles as daughter chromosomes (anaphase).",
            "コヒーシンが切れ、姉妹染色分体が娘染色体として反対側の極へ引かれる（後期）。",
            "黏連蛋白斷裂，姊妹染色單體作為子染色體被拉向兩極（後期）。"
          ),
          L(
            "Nuclear envelopes reform around decondensing chromosomes and cytokinesis splits the cytoplasm (telophase).",
            "ほどけ始めた染色体の周囲に核膜が再形成され、細胞質分裂が細胞質を分ける（終期）。",
            "解旋染色體周圍重組核膜，胞質分裂把細胞質分開（末期）。"
          )
        ],
        explanation: L(
          "DNA must replicate in S phase before mitosis begins; mitosis then proceeds strictly in the order Prophase → Metaphase → Anaphase → Telophase (followed by cytokinesis).",
          "有糸分裂の前に S 期での DNA 複製が必須であり、その後は前期 → 中期 → 後期 → 終期（および細胞質分裂）の順に進みます。",
          "DNA 必須在有絲分裂開始前的 S 期完成複製，隨後嚴格按前期 → 中期 → 後期 → 末期（接續胞質分裂）進行。"
        )
      },

      /* Q04: SL MCQ (diff 2) */
      {
        id: "d2-1-q04",
        type: "mcq",
        ahl: false,
        difficulty: 2,
        ref: "D2.1.5, D2.1.9",
        paper: "1A",
        stem: L(
          "A diploid cell from a plant species has 2n = 16 chromosomes in G₁. How many chromosomes and how many chromatids are present in a single daughter cell immediately after meiosis I (before meiosis II)?",
          "2n = 16 の植物の二倍体細胞が G₁ 期にある。減数第一分裂の直後（減数第二分裂の前）の1つの娘細胞には、染色体と染色分体がそれぞれ何本あるか。",
          "某植物二倍體細胞在 G₁ 期有 2n = 16 條染色體。剛完成減數分裂 I 後（減數分裂 II 前）的單個子細胞內，共有多少條染色體及多少條染色單體？"
        ),
        options: [
          L("8 chromosomes and 16 chromatids", "染色体 8本、染色分体 16本", "8 條染色體與 16 條染色單體"),
          L("16 chromosomes and 16 chromatids", "染色体 16本、染色分体 16本", "16 條染色體與 16 條染色單體"),
          L("8 chromosomes and 8 chromatids", "染色体 8本、染色分体 8本", "8 條染色體與 8 條染色單體"),
          L("16 chromosomes and 32 chromatids", "染色体 16本、染色分体 32本", "16 條染色體與 32 條染色單體")
        ],
        answer: 0,
        explanation: L(
          "In S phase, the 16 chromosomes replicate to give 16 chromosomes consisting of 32 chromatids. Meiosis I separates homologous pairs (2n → n), so each daughter cell receives 8 replicated chromosomes, and each of those 8 chromosomes still has 2 sister chromatids (8 × 2 = 16 chromatids). Meiosis II will later yield 8 chromosomes and 8 chromatids.",
          "S期に複製されて16本（32染色分体）になった後、減数第一分裂で相同染色体が分離 (2n → n) するため、各娘細胞は8本の複製済み染色体（各2本の姉妹染色分体をもつため 8 × 2 = 16本の染色分体）を受け取ります。減数第二分裂後には8本・8本になります。",
          "S 期複製後共有 16 條染色體（32 條染色單體）。減數分裂 I 分離同源染色體 (2n → n)，因此每個子細胞獲得 8 條仍未分開姊妹染色單體的染色體（8 × 2 = 16 條染色單體）。減數分裂 II 後才會變成 8 條染色體與 8 條染色單體。"
        )
      },

      /* Q05: SL MATCH (diff 1) */
      {
        id: "d2-1-q05",
        type: "match",
        ahl: false,
        difficulty: 1,
        ref: "D2.1.5–7",
        paper: "1A",
        stem: L(
          "Match each structure involved in eukaryotic nuclear division to its specific role.",
          "真核生物の核分裂に関わる各構造を、その固有の役割と対応させよ。",
          "把參與真核細胞核分裂的每項結構與其具體功能配對。"
        ),
        pairs: [
          {
            left: L("Histones", "ヒストン", "組蛋白"),
            right: L(
              "Proteins around which DNA wraps and supercoils to condense chromosomes",
              "DNA が巻き付いて超らせん化し染色体を凝縮させるタンパク質",
              "DNA 纏繞並藉此超螺旋濃縮染色體的蛋白質"
            )
          },
          {
            left: L("Cohesin", "コヒーシン", "黏連蛋白"),
            right: L(
              "Protein rings holding identical sister chromatids together until anaphase",
              "後期まで姉妹染色分体どうしを結合させておく環状タンパク質",
              "把姊妹染色單體扣緊直至後期的環狀蛋白"
            )
          },
          {
            left: L("Kinetochore", "キネトコア", "動粒"),
            right: L(
              "Centromere protein complex where spindle microtubules attach",
              "紡錘体微小管が結合するセントロメア上のタンパク質複合体",
              "位於著絲粒上供紡錘體微管附著的蛋白複合物"
            )
          },
          {
            left: L("Microtubules", "微小管", "微管"),
            right: L(
              "Spindle filaments along which motor proteins pull chromosomes to opposite poles",
              "モータータンパク質が染色体を両極へ運ぶ紡錘体の繊維",
              "馬達蛋白沿其牽引染色體移向兩極的紡錘體絲狀結構"
            )
          }
        ],
        explanation: L(
          "Histones package DNA for supercoiling; cohesin holds sister chromatids together; kinetochores provide the microtubule attachment site at the centromere; microtubules form the spindle tracks for chromosome movement.",
          "ヒストンは DNA の超らせん凝縮、コヒーシンは姉妹染色分体の連結、キネトコアは微小管の結合部位、微小管は染色体移動の軌道となる紡錘糸を担います。",
          "組蛋白負責 DNA 包裝濃縮，黏連蛋白扣緊姊妹染色單體，動粒是微管在著絲粒的附著點，微管構成牽引染色體移動的紡錘體軌道。"
        )
      },

      /* Q06: SL MCQ (diff 2) */
      {
        id: "d2-1-q06",
        type: "mcq",
        ahl: false,
        difficulty: 2,
        ref: "D2.1.10",
        paper: "1A",
        stem: L(
          "Nondisjunction of chromosome 21 occurs during anaphase II in one secondary oocyte during human oogenesis. Assuming normal fertilisation by a haploid sperm (n = 23), what are the possible chromosome numbers of the resulting zygote if that secondary oocyte produces an ovum?",
          "ヒトの卵形成において、1つの二次卵母細胞の減数第二分裂後期で21番染色体の不分離が起こった。正常な半数体精子 (n = 23) と受精した場合、この二次卵母細胞から生じる卵子が形成する受精卵の染色体数としてあり得る組み合わせはどれか。",
          "人類卵子發生過程中，一個次級卵母細胞在減數分裂 II 後期發生第 21 號染色體不分離。若該次級卵母細胞生成的卵子與正常單倍體精子 (n = 23) 受精，所得合子的染色體數目可能是多少？"
        ),
        options: [
          L("45 or 47 chromosomes", "45本または47本", "45 或 47 條染色體"),
          L("46 or 47 chromosomes only", "46本または47本のみ", "僅為 46 或 47 條染色體"),
          L("44 or 48 chromosomes", "44本または48本", "44 或 48 條染色體"),
          L("22 or 24 chromosomes", "22本または24本", "22 或 24 條染色體")
        ],
        answer: 0,
        explanation: L(
          "When nondisjunction affects one chromosome pair in anaphase II of a single secondary oocyte, one resulting cell receives 24 chromosomes (n + 1, two copies of chromosome 21) and the other receives 22 chromosomes (n − 1, zero copies of chromosome 21). Fertilisation by a normal sperm (23) yields a zygote with either 24 + 23 = 47 (trisomy 21 / Down syndrome) or 22 + 23 = 45 chromosomes.",
          "減数第二分裂後期での不分離により、生じる細胞は 24本 (n + 1) または 22本 (n − 1) となります。正常精子 (23本) が受精すると、受精卵は 47本 (21トリソミー) または 45本になります。",
          "減數分裂 II 後期發生不分離時，產生的卵子或極體會帶有 24 條 (n + 1) 或 22 條 (n − 1) 染色體。與正常精子 (23 條) 受精後，合子將有 47 條（21 三體／唐氏綜合症）或 45 條染色體。"
        )
      },

      /* Q07: SL SHORT (diff 2) */
      {
        id: "d2-1-q07",
        type: "short",
        ahl: false,
        difficulty: 2,
        ref: "D2.1.11",
        paper: "2",
        commandTerm: "Explain",
        marks: 4,
        stem: L(
          "Explain how meiosis produces genetically different haploid gametes from a single diploid germ-line cell.",
          "1つの二倍体生殖細胞から、減数分裂によって遺伝的に異なる半数体配偶子がつくられる仕組みを説明せよ。",
          "解釋減數分裂如何從單一二倍體生殖系細胞產生遺傳上不同的單倍體配子。"
        ),
        markscheme: [
          L(
            "In prophase I, homologous chromosomes pair up to form a bivalent and undergo crossing over",
            "前期 I で相同染色体が対合して二価染色体を形成し、乗換えが起こる",
            "在前期 I，同源染色體配對形成二價體並發生互換"
          ),
          L(
            "Crossing over exchanges corresponding DNA segments between non-sister chromatids, creating new allele combinations on a chromosome",
            "乗換えにより非姉妹染色分体間で DNA 部分が交換され、同一染色体上に対立遺伝子の新しい組み合わせが生じる",
            "互換在非姊妹染色單體之間交換對應 DNA 片段，在染色體上形成新的等位基因組合"
          ),
          L(
            "In metaphase I, bivalents align at the equator with random orientation independently of one another",
            "中期 I で各二価染色体が互いに独立してランダム配向で赤道面に並ぶ",
            "在中期 I，各二價體在赤道面互相獨立地隨機排列"
          ),
          L(
            "Separation of homologous pairs in anaphase I produces 2ⁿ possible combinations of maternal and paternal chromosomes in haploid gametes",
            "後期 I での相同染色体分離により、半数体配偶子に 2ⁿ 通りの母方・父方染色体の組み合わせが生じる",
            "後期 I 同源染色體分離使單倍體配子產生 2ⁿ 種母方與父方染色體組合"
          )
        ],
        modelAnswer: L(
          "During prophase I, homologous chromosomes pair as bivalents and non-sister chromatids exchange corresponding DNA segments by crossing over, creating recombinant chromatids with new combinations of alleles. In metaphase I, each bivalent aligns with random orientation at the equator independently of other bivalents, so anaphase I assorts maternal and paternal chromosomes into 2ⁿ possible combinations in the resulting haploid gametes.",
          "前期 I において相同染色体が二価染色体として対合し、非姉妹染色分体間で乗換えによって対応する DNA 断片が交換され、対立遺伝子の新しい組み合わせをもつ組換え染色分体が生じる。さらに中期 I で各二価染色体が他の対とは独立にランダム配向で並ぶため、後期 I で母方と父方の染色体が 2ⁿ 通りの組み合わせで半数体配偶子へ分配される。",
          "在前期 I，同源染色體配對成二價體，非姊妹染色單體透過互換交換對應 DNA 片段，產生具新等位基因組合的重組染色單體。此外，在中期 I 各二價體互相獨立地隨機排列於赤道面，使後期 I 分離後在單倍體配子中形成 2ⁿ 種不同的母方與父方染色體組合。"
        )
      },

      /* Q08: SL SHORT Paper 1B DATA TABLE (diff 2) */
      {
        id: "d2-1-q08",
        type: "short",
        ahl: false,
        difficulty: 2,
        ref: "D2.1.9, D2.1.10",
        paper: "1B",
        commandTerm: "Calculate",
        marks: 4,
        data: L(
          `<table><tr><th>Maternal age (years)</th><th>Live births per 10 000 with trisomy 21</th></tr><tr><td>20</td><td>6</td></tr><tr><td>30</td><td>11</td></tr><tr><td>35</td><td>27</td></tr><tr><td>40</td><td>95</td></tr><tr><td>45</td><td>330</td></tr></table><p><em>(illustrative epidemiological data)</em></p>`,
          `<table><tr><th>母親の年齢（歳）</th><th>出生 10,000 人あたりの 21トリソミー発生数</th></tr><tr><td>20</td><td>6</td></tr><tr><td>30</td><td>11</td></tr><tr><td>35</td><td>27</td></tr><tr><td>40</td><td>95</td></tr><tr><td>45</td><td>330</td></tr></table><p><em>（説明用の疫学データ）</em></p>`,
          `<table><tr><th>母親年齡（歲）</th><th>每 10,000 名活產嬰兒中的 21 三體個案</th></tr><tr><td>20</td><td>6</td></tr><tr><td>30</td><td>11</td></tr><tr><td>35</td><td>27</td></tr><tr><td>40</td><td>95</td></tr><tr><td>45</td><td>330</td></tr></table><p><em>（示意流行病學數據）</em></p>`
        ),
        stem: L(
          "The table shows the incidence of trisomy 21 (Down syndrome) across maternal ages. (a) Calculate the percentage increase in trisomy 21 incidence between maternal age 30 and age 40. [2] (b) Explain the chromosomal error in meiosis that causes trisomy 21. [2]",
          "表は母親の年齢ごとの21トリソミー（ダウン症候群）の発生数を示している。(a) 30歳から40歳にかけての21トリソミー発生率の増加率（％）を計算せよ。[2] (b) 21トリソミーを引き起こす減数分裂での染色体異常を説明せよ。[2]",
          "上表顯示不同母親年齡的 21 三體症（唐氏綜合症）發病率。(a) 計算母親年齡由 30 歲升至 40 歲時 21 三體發病率的增加百分率。[2] (b) 解釋導致 21 三體症的減數分裂染色體錯誤。[2]"
        ),
        markscheme: [
          L(
            "(a) (95 − 11) ÷ 11 × 100 = 84 ÷ 11 × 100",
            "(a) (95 − 11) ÷ 11 × 100 = 84 ÷ 11 × 100",
            "(a) (95 − 11) ÷ 11 × 100 = 84 ÷ 11 × 100"
          ),
          L(
            "(a) = 764% (accept 763.6%)",
            "(a) = 764%（763.6% も可）",
            "(a) = 764%（接受 763.6%）"
          ),
          L(
            "(b) Nondisjunction of chromosome 21 during anaphase I (homologous pairs fail to separate) or anaphase II (sister chromatids fail to separate)",
            "(b) 減数第一分裂後期（相同染色体の不分離）または減数第二分裂後期（姉妹染色分体の不分離）における21番染色体の不分離",
            "(b) 第 21 號染色體在減數分裂後期 I（同源染色體未分離）或後期 II（姊妹染色單體未分離）發生不分離"
          ),
          L(
            "(b) Produces an n + 1 gamete (two copies of chromosome 21) that fuses with a normal n gamete to give a 47-chromosome zygote with three copies of chromosome 21",
            "(b) 21番染色体を2本もつ n + 1 配子が生じ、正常な n 配子と受精して21番を3本もつ47本の受精卵ができる",
            "(b) 產生含兩條第 21 號染色體的 n + 1 配子，與正常 n 配子結合後形成共有 47 條染色體（三條第 21 號染色體）的合子"
          )
        ],
        modelAnswer: L(
          "(a) Percentage increase = (95 − 11) ÷ 11 × 100 = 764%. (b) Trisomy 21 arises from nondisjunction, when either homologous chromosomes 21 fail to separate in anaphase I or sister chromatids fail to separate in anaphase II. This produces an (n + 1) gamete carrying two copies of chromosome 21, which upon fertilisation by a normal gamete gives a zygote with 47 chromosomes (three copies of chromosome 21).",
          "(a) 増加率 = (95 − 11) ÷ 11 × 100 = 764%。(b) 21トリソミーは、減数第一分裂後期で相同染色体、または第二分裂後期で姉妹染色分体が分離しない「不分離」によって生じる。これにより21番染色体を2本もつ n + 1 配子ができ、正常な配偶子と受精することで21番を3本もつ合計47本の受精卵となる。",
          "(a) 增加百分率 = (95 − 11) ÷ 11 × 100 = 764%。(b) 21 三體症源自不分離：第 21 號同源染色體在後期 I 或姊妹染色單體在後期 II 未能分開，產生攜帶兩條第 21 號染色體的 n + 1 配子，與正常配子受精後形成含 47 條染色體（三條第 21 號染色體）的合子。"
        )
      },

      /* Q09: SL SHORT Paper 2 Compare & Contrast (diff 3) */
      {
        id: "d2-1-q09",
        type: "short",
        ahl: false,
        difficulty: 3,
        ref: "D2.1.6, D2.1.9, D2.1.11",
        paper: "2",
        commandTerm: "Compare and contrast",
        marks: 5,
        stem: L(
          "Compare and contrast the behaviour of chromosomes during mitosis and meiosis I in a diploid eukaryotic cell.",
          "二倍体の真核細胞における有糸分裂と減数第一分裂での染色体のふるまいを比較対照せよ。",
          "比較及對比二倍體真核細胞在有絲分裂與減數分裂 I 期間染色體的行為。"
        ),
        markscheme: [
          L(
            "Similarity: both are preceded by S-phase DNA replication so each chromosome consists of two sister chromatids joined at a centromere",
            "類似点：どちらも S 期の DNA 複製が先行し、各染色体は動原体で結ばれた2本の姉妹染色分体からなる",
            "相同點：兩者前均經過 S 期 DNA 複製，使每條染色體由著絲粒相連的兩條姊妹染色單體組成"
          ),
          L(
            "Similarity: in both, chromatin condenses by supercoiling around histones and spindle microtubules attach at kinetochores to move chromosomes",
            "類似点：どちらもヒストン周囲への超らせん化で凝縮し、キネトコアに結合した微小管が染色体を移動させる",
            "相同點：兩者均繞組蛋白超螺旋濃縮染色質，並由連上動粒的紡錘體微管移動染色體"
          ),
          L(
            "Difference: homologous chromosomes pair into bivalents and undergo crossing over in prophase I of meiosis I, whereas they do not pair or cross over in mitosis",
            "相違点：減数第一分裂の前期 I では相同染色体が対合して二価染色体をつくり乗換えが起こるが、有糸分裂では対合も乗換えも起こらない",
            "相異點：減數分裂 I 前期 I 中同源染色體會配對成二價體並互換，而有絲分裂中不會配對或互換"
          ),
          L(
            "Difference: chromosomes align as bivalents (homologous pairs) with random orientation in metaphase I, whereas chromosomes align singly at the equator in mitotic metaphase",
            "相違点：減数第一分裂中期 I では二価染色体（相同染色体対）がランダム配向で赤道面に並ぶが、有糸分裂中期では各染色体が単独で1列に並ぶ",
            "相異點：減數分裂 I 中期 I 中二價體以隨機排列排在赤道面，有絲分裂中期則單條染色體逐一排成一列"
          ),
          L(
            "Difference: meiosis I separates homologous chromosomes (reducing 2n → n, sister chromatids stay joined), whereas mitotic anaphase splits centromeres/cohesin to separate sister chromatids (2n → 2n)",
            "相違点：減数第一分裂では相同染色体が分離して 2n → n となるが（姉妹染色分体は結合したまま）、有糸分裂後期では動原体が分かれて姉妹染色分体が分離し 2n が保たれる",
            "相異點：減數分裂 I 分離同源染色體（使 2n → n，姊妹染色單體仍相連），而有絲分裂後期切斷黏連蛋白分離姊妹染色單體（維持 2n → 2n）"
          )
        ],
        modelAnswer: L(
          "Both mitosis and meiosis I follow S-phase DNA replication, condense DNA by supercoiling around histones, and use spindle microtubules attached at kinetochores to move chromosomes. However, in meiosis I homologous chromosomes pair into bivalents and exchange DNA by crossing over in prophase I, align as pairs with random orientation in metaphase I, and separate as whole replicated homologues in anaphase I (reducing 2n to n while sister chromatids remain attached). In mitosis, homologues do not pair or cross over; chromosomes line up singly at metaphase and cohesin cleaves in anaphase to separate sister chromatids, keeping daughter cells diploid.",
          "有糸分裂と減数第一分裂は、どちらも S 期の DNA 複製後に行われ、ヒストン周囲での超らせん凝縮とキネトコアに結合する紡錘糸微小管による移動を共通して用いる。一方、減数第一分裂では前期 I で相同染色体が対合して二価染色体をつくり乗換えが起こり、中期 I で対としてランダム配向で並び、後期 I で姉妹染色分体を保ったまま相同染色体が分離して 2n から n へ半減する。これに対し有糸分裂では相同対合も乗換えもなく、中期に染色体が単独で並び、後期で姉妹染色分体が分離して二倍体が維持される。",
          "有絲分裂與減數分裂 I 皆在 S 期 DNA 複製後進行，同樣藉繞組蛋白超螺旋濃縮染色體，並利用連上動粒的紡錘體微管移動染色體。但減數分裂 I 在前期 I 會有同源染色體配對成二價體及互換，中期 I 成對隨機排列，後期 I 分離同源染色體（使 2n 減至 n 而姊妹染色單體仍相連）。反之，有絲分裂沒有同源配對或互換，中期染色體單條排列，後期切斷黏連蛋白分離姊妹染色單體以維持二倍體。"
        )
      },

      /* Q10: SL MCQ (diff 3) */
      {
        id: "d2-1-q10",
        type: "mcq",
        ahl: false,
        difficulty: 3,
        ref: "D2.1.11",
        paper: "1A",
        stem: L(
          "A diploid organism has a chromosome number of 2n = 14. Ignoring crossing over, how many genetically different chromosome combinations could be produced in its gametes solely through random orientation of bivalents at metaphase I?",
          "ある二倍体生物の染色体数は 2n = 14 である。乗換えを無視したとき、減数第一分裂中期 I における二価染色体のランダム配向のみによって配偶子に生じうる染色体の組み合わせは何通りか。",
          "某二倍體生物的染色體數為 2n = 14。若忽略互換，單靠減數分裂 I 中期 I 二價體的隨機排列，配子可產生多少種不同的染色體組合？"
        ),
        options: [
          L("128 (2⁷)", "128通り (2⁷)", "128 種 (2⁷)"),
          L("16 384 (2¹⁴)", "16,384通り (2¹⁴)", "16 384 種 (2¹⁴)"),
          L("49 (7²)", "49通り (7²)", "49 種 (7²)"),
          L("14 (2 × 7)", "14通り (2 × 7)", "14 種 (2 × 7)")
        ],
        answer: 0,
        explanation: L(
          "The number of combinations from random orientation is 2ⁿ, where n is the haploid number (the number of homologous pairs). Since 2n = 14, n = 7 pairs, giving 2⁷ = 128 possible combinations. Using 2¹⁴ wrongly treats 2n as n.",
          "ランダム配向による組み合わせ数は半数体数 n（相同染色体の対数）を用いて 2ⁿ で表されます。2n = 14 なので n = 7対となり、2⁷ = 128通りとなります。2¹⁴ は 2n をそのままべき乗した誤りです。",
          "隨機排列產生的組合數為 2ⁿ，其中 n 為單倍體數（同源染色體對數）。因 2n = 14，故 n = 7 對，可得 2⁷ = 128 種組合。2¹⁴ 錯誤地直接把 2n 當作 n。"
        )
      },

      /* Q11: AHL MCQ (diff 1) */
      {
        id: "d2-1-q11",
        type: "mcq",
        ahl: true,
        difficulty: 1,
        ref: "D2.1.12–14",
        paper: "1A",
        stem: L(
          "Which statement accurately describes the G₁, S and G₂ phases of interphase in a proliferating animal cell?",
          "増殖中の動物細胞における間期の G₁・S・G₂ 期を正しく説明しているものはどれか。",
          "下列哪項準確描述增殖中動物細胞於間期的 G₁、S 及 G₂ 期？"
        ),
        options: [
          L(
            "Interphase is a metabolically active period involving cell growth, transcription, translation, organelle replication (G₁/G₂) and DNA replication (S).",
            "間期は代謝が活発な時期であり、細胞の成長、転写・翻訳、細胞小器官の複製（G₁・G₂期）および DNA 複製（S期）が行われる。",
            "間期是代謝活躍的時期，包括細胞生長、轉錄與翻譯、細胞器複製（G₁/G₂ 期）及 DNA 複製（S 期）。"
          ),
          L(
            "Interphase is a resting phase in which metabolic reactions stop while the cell waits to divide.",
            "間期は細胞が分裂を待って代謝反応を停止する休止期である。",
            "間期是細胞暫停所有代謝反應以等待分裂的靜止期。"
          ),
          L(
            "DNA replication happens in G₂, while organelles replicate only during anaphase.",
            "DNA 複製は G₂ 期に起こり、細胞小器官の複製は後期にのみ起こる。",
            "DNA 複製發生在 G₂ 期，而細胞器只在後期複製。"
          ),
          L(
            "Cells in G₀ undergo twice as many rounds of S phase before entering prophase.",
            "G₀ 期の細胞は前期に入る前に S 期を2回繰り返す。",
            "處於 G₀ 期的細胞會在進入前期前經歷兩次 S 期。"
          )
        ],
        answer: 0,
        explanation: L(
          "Interphase is NOT a resting phase; cells grow, transcribe mRNA, synthesise proteins, carry out metabolic respiration, duplicate organelles and replicate DNA during G₁, S and G₂. B, C and D contain classic misconceptions.",
          "間期は休止期ではなく、G₁・S・G₂ 期を通じて細胞成長、転写、タンパク質合成、細胞小器官複製、DNA 複製を行う活発な時期です。B・C・D は典型的な誤解です。",
          "間期絕非靜止期，細胞在 G₁、S 和 G₂ 期進行生長、轉錄、蛋白質合成、細胞器複製及 DNA 複製。B、C、D 均為常見誤解。"
        )
      },

      /* Q12: AHL MATCH (diff 2) */
      {
        id: "d2-1-q12",
        type: "match",
        ahl: true,
        difficulty: 2,
        ref: "D2.1.13–17",
        paper: "1A",
        stem: L(
          "Match each cell-cycle or tumour term to its accurate biological description.",
          "細胞周期および腫瘍に関する各用語を、その正確な生物学的説明と対応させよ。",
          "把每個細胞週期或腫瘤術語與其準確生物學描述配對。"
        ),
        pairs: [
          {
            left: L("G₀ phase", "G₀期", "G₀ 期"),
            right: L(
              "Non-dividing state exited from G₁, typical of mature differentiated neurons",
              "G₁期から移行した非分裂状態で、成熟ニューロンなどにみられる",
              "從 G₁ 期退出後的非分裂狀態，常見於成熟分化神經元"
            )
          },
          {
            left: L("Cyclin", "サイクリン", "細胞週期蛋白"),
            right: L(
              "Protein whose fluctuating level activates CDKs to pass G₁, G₂ or M checkpoints",
              "濃度変動により CDK を活性化し、G₁・G₂・M チェックポイント通過を制御するタンパク質",
              "濃度升降並激活 CDK 以控制通過 G₁、G₂ 或 M 檢查點的蛋白質"
            )
          },
          {
            left: L("Tumour suppressor gene", "がん抑制遺伝子", "腫瘤抑制基因"),
            right: L(
              "Gene whose loss-of-function mutations remove braking control on damaged cells",
              "機能喪失変異によって損傷細胞の分裂ブレーキが外れる遺伝子",
              "失去功能性突變會移除對受損細胞分裂煞車控制的基因"
            )
          },
          {
            left: L("Metastasis", "転移", "轉移"),
            right: L(
              "Detachment and spread of malignant cells to form secondary tumours elsewhere",
              "悪性細胞が原発部位から離れて移動し、別の場所で二次腫瘍をつくること",
              "惡性細胞脫離原處並擴散至他處形成繼發腫瘤的過程"
            )
          }
        ],
        explanation: L(
          "Each term maps cleanly to its cell-cycle or cancer mechanism: G₀ is non-dividing quiescence/differentiation, cyclins regulate checkpoints via CDKs, tumour suppressors provide inhibitory checkpoints/DNA repair/apoptosis, and metastasis is spread to secondary sites.",
          "各用語はそれぞれ、G₀（非分裂状態）、サイクリン（CDK 活性化によるチェックポイント制御）、がん抑制遺伝子（ブレーキ役）、転移（二次腫瘍形成）と対応します。",
          "四組配對分別對應 G₀ 非分裂靜止期、週期蛋白經 CDK 控制檢查點、腫瘤抑制基因的煞車調控，以及惡性腫瘤擴散形成繼發腫瘤的轉移過程。"
        )
      },

      /* Q13: AHL MULTI (diff 2) */
      {
        id: "d2-1-q13",
        type: "multi",
        ahl: true,
        difficulty: 2,
        ref: "D2.1.16–17",
        paper: "1A",
        stem: L(
          "Select ALL statements that correctly distinguish malignant tumours from benign tumours.",
          "悪性腫瘍を良性腫瘍から正しく区別している記述をすべて選べ。",
          "選出所有正確區分惡性腫瘤與良性腫瘤的陳述。"
        ),
        options: [
          L(
            "Malignant tumours commonly show a higher mitotic index in tissue biopsies than benign tumours.",
            "悪性腫瘍は組織生検において良性腫瘍より高い分裂指数を示すことが多い。",
            "惡性腫瘤在組織活檢中通常顯示比良性腫瘤更高的有絲分裂指數。"
          ),
          L(
            "Malignant tumour cells can detach from the primary tumour and enter blood or lymph vessels to establish secondary tumours.",
            "悪性腫瘍細胞は原発腫瘍から離れ、血管やリンパ管を通って二次腫瘍を形成できる。",
            "惡性腫瘤細胞可從原發腫瘤脫落，經血管或淋巴管擴散建立繼發腫瘤。"
          ),
          L(
            "Malignant tumours remain enclosed inside a smooth fibrous capsule and never invade neighbouring tissues.",
            "悪性腫瘍は滑らかな線維性被膜に包まれたままであり、周囲組織へ浸潤することはない。",
            "惡性腫瘤被光滑纖維囊包裹，永不入侵鄰近組織。"
          ),
          L(
            "Malignant tumours arise solely from mutations in proto-oncogenes without any change in tumour suppressor genes.",
            "悪性腫瘍はがん抑制遺伝子の変化なしにがん原遺伝子の変異のみから生じる。",
            "惡性腫瘤僅由原癌基因突變引起，與腫瘤抑制基因無關。"
          ),
          L(
            "Malignant tumours invade surrounding tissues because cell adhesion and growth-arrest checkpoints are lost.",
            "悪性腫瘍は細胞接着や増殖停止チェックポイントが失われているため周囲組織へ浸潤する。",
            "惡性腫瘤因失去細胞黏附及生長煞停檢查點而侵襲周圍組織。"
          )
        ],
        answer: [0, 1, 4],
        explanation: L(
          "A, B and E accurately characterise malignant tumours (rapid division / higher mitotic index, invasion of adjacent tissues, and metastasis to secondary sites). C describes benign tumours, and D is false because malignancy typically accumulates mutations in both proto-oncogenes and tumour suppressor genes.",
          "A・B・E が悪性腫瘍の特徴（高分裂指数、浸潤、転移）です。C は良性腫瘍の説明であり、D はがん原遺伝子とがん抑制遺伝子の双方への変異蓄積が関わるため誤りです。",
          "A、B 和 E 準確描述惡性腫瘤（高有絲分裂指數、侵襲鄰近組織及轉移至繼發部位）。C 描述的是良性腫瘤；D 錯因癌變通常同時涉及原癌基因與腫瘤抑制基因的突變。"
        )
      },

      /* Q14: AHL SHORT Paper 1B DATA SVG GRAPH (diff 3) */
      {
        id: "d2-1-q14",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "D2.1.15",
        paper: "1B",
        commandTerm: "Deduce",
        marks: 4,
        data: L(q14CyclinDataSvg("en"), q14CyclinDataSvg("ja"), q14CyclinDataSvg("zh")),
        stem: L(
          "The graph tracks two cyclins (X and Y) in synchronised mammalian cells entering S phase at 8 h, G₂ at 14 h, and mitosis between 18 h and 21 h. (a) Identify the peak concentration and timing of Cyclin Y. [1] (b) Deduce which checkpoint is controlled by Cyclin X and which by Cyclin Y, using evidence from the graph. [2] (c) Predict what would happen if Cyclin Y could not be degraded at 19–20 h. [1]",
          "グラフは 8 h で S 期、14 h で G₂ 期、18〜21 h で M 期に入る同調培養細胞の2種類のサイクリン（X・Y）の濃度変化を示している。(a) サイクリン Y の最大濃度とその時刻を答えよ。[1] (b) グラフの証拠から、サイクリン X とサイクリン Y がそれぞれどのチェックポイントを制御しているか推論せよ。[2] (c) 19〜20 h でサイクリン Y が分解されなかった場合の結果を予測せよ。[1]",
          "上圖追蹤同步化哺乳類細胞於 8 h 進入 S 期、14 h 進入 G₂ 期及 18–21 h 進行有絲分裂時兩種細胞週期蛋白（X 與 Y）的濃度。(a) 指出細胞週期蛋白 Y 的最高濃度及其出現時間。[1] (b) 根據圖表證據，推斷細胞週期蛋白 X 與細胞週期蛋白 Y 分別調控哪個檢查點。[2] (c) 預測若細胞週期蛋白 Y 在 19–20 h 未能被降解會發生甚麼情況。[1]"
        ),
        markscheme: [
          L(
            "(a) 90 ng cm⁻³ at 19 h (accept 18.5–19 h)",
            "(a) 19 h に 90 ng cm⁻³（18.5〜19 h も可）",
            "(a) 於 19 h 達 90 ng cm⁻³（接受 18.5–19 h）"
          ),
          L(
            "(b) Cyclin X peaks at 8 h (G₁/S transition, 68 ng cm⁻³), so it activates CDKs for the G₁ checkpoint (entry into S phase)",
            "(b) サイクリン X は S 期開始の 8 h（68 ng cm⁻³）でピークとなるため、G₁ チェックポイント（S 期への移行）を制御する",
            "(b) 細胞週期蛋白 X 於 8 h（G₁/S 交界，68 ng cm⁻³）達峰，故調控進入 S 期的 G₁ 檢查點"
          ),
          L(
            "(b) Cyclin Y rises through G₂ (14–18 h) and peaks at the start of mitosis (18.5–19 h), so it controls the G₂ checkpoint (entry into M phase) and M-phase progression",
            "(b) サイクリン Y は G₂ 期（14〜18 h）に上昇し有糸分裂開始時（18.5〜19 h）にピークとなるため、G₂ チェックポイント（M 期への移行）および M 期進行を制御する",
            "(b) 細胞週期蛋白 Y 於 G₂ 期（14–18 h）上升並於有絲分裂初期達峰，故調控進入 M 期的 G₂ 檢查點及有絲分裂進程"
          ),
          L(
            "(c) Cells would arrest in mitosis (fail to exit mitosis / complete anaphase–telophase and cytokinesis)",
            "(c) 細胞は有糸分裂の途中で停止し、M 期を終了（後期・終期や細胞質分裂を完了）できなくなる",
            "(c) 細胞將停滯在有絲分裂中（無法完成後期／末期及退出有絲分裂）"
          )
        ],
        modelAnswer: L(
          "(a) Cyclin Y peaks at 90 ng cm⁻³ at 19 h (18.5–19 h). (b) Cyclin X peaks sharply at 8 h right as cells enter S phase, indicating it activates CDKs to drive passage past the G₁ checkpoint (Cyclin E-like role). Cyclin Y rises throughout G₂ (14–18 h) and peaks just as mitosis starts, indicating it controls the G₂ checkpoint (entry into M phase, Cyclin B-like role). (c) Failure to degrade Cyclin Y would keep CDK active and arrest the cells in mitosis, preventing exit to telophase and cytokinesis.",
          "(a) サイクリン Y は 19 h（18.5〜19 h）に 90 ng cm⁻³ で最大となる。(b) サイクリン X は S 期に入る 8 h で鋭くピークを迎えるため、G₁ チェックポイント（サイクリン E 様）を制御する。サイクリン Y は G₂ 期（14〜18 h）に上昇し M 期開始時にピークとなるため、G₂ チェックポイント（サイクリン B 様）を制御する。(c) サイクリン Y が分解されないと CDK が活性なままとなり、細胞は有糸分裂を終了できずに停止する。",
          "(a) 細胞週期蛋白 Y 於 19 h（18.5–19 h）達至最高濃度 90 ng cm⁻³。(b) 細胞週期蛋白 X 於細胞進入 S 期的 8 h 尖峰達頂，顯示它調控 G₁ 檢查點（類似細胞週期蛋白 E）。細胞週期蛋白 Y 於 G₂ 期（14–18 h）持續上升並於有絲分裂開始時達峰，顯示它調控進入 M 期的 G₂ 檢查點（類似細胞週期蛋白 B）。(c) 若細胞週期蛋白 Y 未能降解，CDK 會持續活躍，細胞將停滯在有絲分裂中而無法完成分裂與退出 M 期。"
        )
      },

      /* Q15: AHL SHORT Paper 1B DATA TABLE (diff 3) */
      {
        id: "d2-1-q15",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "D2.1.17",
        paper: "1B",
        commandTerm: "Evaluate",
        marks: 4,
        data: L(
          `<table><tr><th>Tissue sample</th><th>Interphase</th><th>Prophase</th><th>Metaphase</th><th>Anaphase</th><th>Telophase</th></tr><tr><td><strong>Healthy colon epithelium</strong></td><td>392</td><td>4</td><td>2</td><td>1</td><td>1</td></tr><tr><td><strong>Patient X tumour biopsy</strong></td><td>296</td><td>52</td><td>26</td><td>14</td><td>12</td></tr></table><p><em>(400 cells scored per sample; illustrative biopsy data)</em></p>`,
          `<table><tr><th>組織標本</th><th>間期</th><th>前期</th><th>中期</th><th>後期</th><th>終期</th></tr><tr><td><strong>正常大腸上皮</strong></td><td>392</td><td>4</td><td>2</td><td>1</td><td>1</td></tr><tr><td><strong>患者Xの腫瘍生検</strong></td><td>296</td><td>52</td><td>26</td><td>14</td><td>12</td></tr></table><p><em>（各標本 400細胞を計数、説明用生検データ）</em></p>`,
          `<table><tr><th>組織樣本</th><th>間期</th><th>前期</th><th>中期</th><th>後期</th><th>末期</th></tr><tr><td><strong>健康結腸上皮</strong></td><td>392</td><td>4</td><td>2</td><td>1</td><td>1</td></tr><tr><td><strong>病人 X 腫瘤活檢</strong></td><td>296</td><td>52</td><td>26</td><td>14</td><td>12</td></tr></table><p><em>（每樣本計數 400 個細胞；示意活檢數據）</em></p>`
        ),
        stem: L(
          "A pathologist scored 400 cells in a healthy colon sample and in a biopsy from Patient X's colon tumour. (a) Calculate the mitotic index for both samples. [2] (b) Evaluate whether the mitotic index supports a diagnosis of a rapidly proliferating malignant tumour, stating one limitation of relying on mitotic index alone. [2]",
          "病理医が正常大腸上皮と患者 X の大腸腫瘍生検から各 400細胞を計数した。(a) 両標本の分裂指数を計算せよ。[2] (b) 分裂指数から急速に増殖する悪性腫瘍と診断できるか評価し、分裂指数のみに頼る限界を1つ挙げよ。[2]",
          "病理學家在健康結腸上皮及病人 X 的結腸腫瘤活檢中各點算了 400 個細胞。(a) 計算兩個樣本的有絲分裂指數。[2] (b) 評估有絲分裂指數是否支持快速增殖惡性腫瘤的診斷，並指出單憑有絲分裂指數的一項局限。[2]"
        ),
        markscheme: [
          L(
            "(a) Healthy: (4 + 2 + 1 + 1) ÷ 400 = 8 ÷ 400 = 0.02 (2%)",
            "(a) 正常：(4 + 2 + 1 + 1) ÷ 400 = 8 ÷ 400 = 0.02（2%）",
            "(a) 健康樣本：(4 + 2 + 1 + 1) ÷ 400 = 8 ÷ 400 = 0.02（2%）"
          ),
          L(
            "(a) Patient X tumour: (52 + 26 + 14 + 12) ÷ 400 = 104 ÷ 400 = 0.26 (26%)",
            "(a) 患者 X：(52 + 26 + 14 + 12) ÷ 400 = 104 ÷ 400 = 0.26（26%）",
            "(a) 病人 X 腫瘤：(52 + 26 + 14 + 12) ÷ 400 = 104 ÷ 400 = 0.26（26%）"
          ),
          L(
            "(b) Support: tumour mitotic index is 13× higher (0.26 vs 0.02), showing rapid, uncontrolled cell proliferation consistent with malignancy",
            "(b) 支持理由：腫瘍の分裂指数は正常の13倍（0.26 対 0.02）であり、悪性腫瘍に典型的な急速で無制御な細胞増殖を示している",
            "(b) 支持點：腫瘤有絲分裂指數高出 13 倍（0.26 對 0.02），反映快速且不受控的細胞增殖，與惡性腫瘤一致"
          ),
          L(
            "(b) Limitation: mitotic index alone does not directly show tissue invasion or metastasis (or a benign/healing tissue could also divide quickly; biopsy sample may not represent the whole tumour)",
            "(b) 限界：分裂指数だけでは周囲組織への浸潤や転移の有無を直接判定できない（良性腫瘍や修復中組織でも上昇する可能性や、生検部位の偏りもある）",
            "(b) 局限：單憑有絲分裂指數無法直接證實有否組織侵襲或轉移（良性或修復中組織亦可能分裂較快，或活檢抽樣未必代表整個腫瘤）"
          )
        ],
        modelAnswer: L(
          "(a) Healthy colon mitotic index = 8 ÷ 400 = 0.02 (2%); Patient X tumour mitotic index = 104 ÷ 400 = 0.26 (26%). (b) The 13-fold higher mitotic index strongly supports rapid, uncontrolled proliferation typical of a malignant tumour. However, mitotic index alone cannot prove malignancy because it does not directly demonstrate invasion of adjacent tissues or metastasis to secondary sites (and actively regenerating tissue also raises the index).",
          "(a) 正常大腸上皮の分裂指数 = 8 ÷ 400 = 0.02（2%）、患者 X の腫瘍 = 104 ÷ 400 = 0.26（26%）。(b) 13倍高い分裂指数は悪性腫瘍にみられる急速で無制御な増殖を強く支持します。しかし、分裂指数だけでは周囲組織への浸潤や二次腫瘍への転移を直接確認できず、正常な修復組織でも高値になりうるため、単独で悪性を確定することはできません。",
          "(a) 健康結腸上皮有絲分裂指數 = 8 ÷ 400 = 0.02（2%）；病人 X 腫瘤 = 104 ÷ 400 = 0.26（26%）。(b) 高出 13 倍的有絲分裂指數支持該腫瘤正快速及不受控增殖，符合惡性腫瘤特徵。然而單憑有絲分裂指數不能確診惡性，因它無法直接顯示有否侵襲鄰近組織或發生轉移（且正在修復的正常組織指數亦會上升）。"
        )
      },

      /* Q16: AHL SHORT Paper 2 (diff 3) */
      {
        id: "d2-1-q16",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "D2.1.15–17",
        paper: "2",
        commandTerm: "Explain",
        marks: 5,
        stem: L(
          "Explain how mutations in proto-oncogenes and tumour suppressor genes can cause a normal cell to bypass cell-cycle checkpoints and form secondary tumours.",
          "がん原遺伝子とがん抑制遺伝子の突然変異によって、正常細胞が細胞周期チェックポイントをすり抜け、二次腫瘍を形成するに至る仕組みを説明せよ。",
          "解釋原癌基因與腫瘤抑制基因的突變如何使正常細胞繞過細胞週期檢查點並形成繼發腫瘤。"
        ),
        markscheme: [
          L(
            "Mutagens or DNA replication errors cause mutations in genes controlling the cell cycle",
            "変異原や DNA 複製エラーにより細胞周期を制御する遺伝子に突然変異が生じる",
            "誘變劑或 DNA 複製錯誤在調控細胞週期的基因引發突變"
          ),
          L(
            "Mutation converts a proto-oncogene into an overactive oncogene, permanently stimulating cyclin–CDK activity and division",
            "突然変異によりがん原遺伝子が常時活性型のがん遺伝子に変化し、サイクリン–CDK の働きと分裂が過剰に促進される",
            "突變把原癌基因轉變為過度活躍的癌基因，持續刺激 cyclin–CDK 活性與細胞分裂"
          ),
          L(
            "Loss-of-function mutations in both alleles of a tumour suppressor gene remove checkpoint arrest, DNA repair and apoptosis",
            "がん抑制遺伝子の両対立遺伝子での機能喪失変異により、チェックポイント停止・DNA 修復・アポトーシスが失われる",
            "腫瘤抑制基因兩個等位基因均發生失去功能突變，令檢查點煞停、DNA 修復及細胞凋亡機制失效"
          ),
          L(
            "Cells bypass G₁/G₂/M checkpoints and proliferate uncontrollably to form a malignant primary tumour",
            "細胞は G₁・G₂・M チェックポイントをすり抜けて無制御に増殖し、悪性の原発腫瘍を形成する",
            "細胞繞過 G₁、G₂ 及 M 檢查點並不受控增殖，形成惡性原發腫瘤"
          ),
          L(
            "Cells from the primary tumour invade nearby tissue and metastasise via blood or lymph vessels to form secondary tumours in other organs",
            "原発腫瘍の細胞が周囲組織へ浸潤し、血管やリンパ管を介して転移し、他器官に二次腫瘍を形成する",
            "癌細胞從原發腫瘤入侵鄰近組織，並藉血管或淋巴管轉移至其他器官建立繼發腫瘤"
          )
        ],
        modelAnswer: L(
          "Exposure to mutagens or DNA replication errors can mutate regulatory cell-cycle genes. A gain-of-function mutation converts a proto-oncogene into an oncogene that continuously drives cyclin–CDK progression, while loss-of-function mutations in both alleles of a tumour suppressor gene eliminate checkpoint arrest, DNA repair and apoptosis. As mutations accumulate, cells bypass G₁, G₂ and M checkpoints and divide uncontrollably to form a malignant primary tumour. Malignant cells then invade adjacent tissue, detach into blood or lymph vessels, and establish secondary tumours at distant sites by metastasis.",
          "変異原への曝露や DNA 複製エラーによって細胞周期制御遺伝子に変異が生じます。機能獲得変異はがん原遺伝子を常時活性型のがん遺伝子に変えてサイクリン–CDK による進行を過剰に促し、がん抑制遺伝子の両対立遺伝子の機能喪失変異はチェックポイント停止・DNA 修復・アポトーシスを失わせます。変異の蓄積により細胞は G₁・G₂・M チェックポイントを無視して無制御に分裂し、悪性の原発腫瘍を形成します。さらに周辺組織へ浸潤して血管やリンパ管に入り、転移によって他器官に二次腫瘍をつくります。",
          "接觸誘變劑或 DNA 複製錯誤可令細胞週期調控基因發生突變。獲得功能突變把原癌基因變為持續驅動 cyclin–CDK 推進的癌基因；腫瘤抑制基因兩個等位基因失去功能則取消了檢查點煞停、DNA 修復與凋亡。累積突變使細胞繞過 G₁、G₂ 及 M 檢查點而不受控分裂，形成惡性原發腫瘤。隨後癌細胞侵襲鄰近組織，進入血管或淋巴管並透過轉移在遠端器官形成繼發腫瘤。"
        )
      },

      /* Q17: SL MCQ (diff 2) — Mitosis phase SVG identification (D2.1.8) */
      {
        id: "d2-1-q17",
        type: "mcq",
        ahl: false,
        difficulty: 2,
        ref: "D2.1.8",
        paper: "1B",
        data: L(q17MitosisSvg("en"), q17MitosisSvg("ja"), q17MitosisSvg("zh")),
        stem: L(
          "The diagram shows four dividing plant root-tip cells (W, X, Y and Z). Which cell is in anaphase of mitosis, and what event is occurring in it?",
          "図は分裂中の4つの植物根端細胞（W, X, Y, Z）を示している。有糸分裂の後期（anaphase）にある細胞と、そこで起きている出来事の組合せはどれか。",
          "上圖顯示四個正在分裂的植物根尖細胞（W、X、Y 與 Z）。哪個細胞正處於有絲分裂後期 (anaphase)，且細胞內正在發生甚麼事件？"
        ),
        options: [
          L(
            "Cell Y — cohesin splits and shortening kinetochore microtubules pull separated sister chromatids towards opposite poles.",
            "細胞 Y — コヒーシンが切断され、短縮するキネトコア微小管が分離した姉妹染色分体を反対側の極へ引き寄せている。",
            "細胞 Y — 黏連蛋白被切斷，縮短的動粒微管正把分離後的姊妹染色單體拉向相反兩極。"
          ),
          L(
            "Cell X — homologous chromosomes pair as bivalents along the equator before separating.",
            "細胞 X — 相同染色体が二価染色体として対合し赤道面に並んでいる。",
            "細胞 X — 同源染色體配對形成二價體並排在赤道面上。"
          ),
          L(
            "Cell W — daughter chromosomes uncoil into chromatin inside newly formed nuclear envelopes.",
            "細胞 W — 娘染色体が新しく形成された核膜の内側でクロマチンへほどけている。",
            "細胞 W — 子染色體在新形成的核膜內解旋回染色質。"
          ),
          L(
            "Cell Z — chromosomes line up singly at the equator while the nuclear envelope starts breaking down.",
            "細胞 Z — 核膜が崩壊し始めるのと同時に染色体が赤道面に一列に並んでいる。",
            "細胞 Z — 核膜開始瓦解，同時染色體單獨排列在赤道面上。"
          )
        ],
        answer: 0,
        explanation: L(
          "Cell Y is in anaphase: sister chromatids have separated and are being pulled towards opposite poles with centromeres leading (forming characteristic V shapes). Cell W is prophase, Cell X is metaphase (individual chromosomes, not homologous bivalents, align at the mitotic equator), and Cell Z is telophase with a forming cell plate.",
          "細胞 Y が後期（anaphase）です。姉妹染色分体が分離し、動原体を先頭にした V 字型となって両極へ引き寄せられています。細胞 W は前期、細胞 X は中期（有糸分裂では二価染色体ではなく各染色体が単独で赤道面に並ぶ）、細胞 Z は細胞板が形成され始めた終期です。",
          "細胞 Y 正處於後期 (anaphase)：姊妹染色單體已分開，正以著絲粒領先呈 V 形被拉向相反兩極。細胞 W 為前期；細胞 X 為中期（有絲分裂中單條染色體排在赤道面，而非同源二價體）；細胞 Z 為正在形成細胞板的末期。"
        )
      }
    ]
  });
})();
