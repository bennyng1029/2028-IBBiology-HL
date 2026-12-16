/* D2.3 Water potential — IB Biology (first assessment 2025). Original explanations; see docs/syllabus-d.md for the guide statements. */
(function () {
  var L = function (en, ja, zh) { return { en: en, ja: ja, zh: zh }; };

  /* ---- Scaled inline SVG 1: Potato-core % change in mass vs sucrose concentration (D2.3.4) ---- */
  function potatoGraphSvg(lang) {
    var T = {
      aria: {
        en: "Line graph showing percentage change in mass of potato tissue cylinders against sucrose concentration, crossing zero percent change at 0.35 mol dm⁻³",
        ja: "スクロース濃度に対するジャガイモ組織片の質量変化率（％）のグラフ。0.35 mol dm⁻³ で変化率 0% を横切る",
        zh: "馬鈴薯組織圓柱體的質量百分比變化對蔗糖濃度曲線圖，於 0.35 mol dm⁻³ 處穿過 0% 變化"
      },
      yLbl: { en: "Change in mass (%)", ja: "質量変化率 (%)", zh: "質量變化 (%)" },
      xLbl: { en: "Sucrose concentration (mol dm⁻³)", ja: "スクロース濃度 (mol dm⁻³)", zh: "蔗糖濃度 (mol dm⁻³)" },
      iso: { en: "Isotonic (0.35 mol dm⁻³)", ja: "等張 (0.35 mol dm⁻³)", zh: "等滲點 (0.35 mol dm⁻³)" },
      hypo: { en: "Hypotonic (water enters)", ja: "低張（水が流入）", zh: "低滲（水進入）" },
      hyper: { en: "Hypertonic (water leaves)", ja: "高張（水が流出）", zh: "高滲（水流出）" }
    };
    /* x: 56..416 (45 px per 0.1 mol dm-3, 0.0..0.8); y: 34 (+20%) to 186 (-20%), 3.8 px per 1%, 0% at y=110 */
    /* Points: (0.0, +16)->y=49.2, (0.2, +7)->y=83.4, (0.35, 0)->y=110, (0.4, -2.5)->y=119.5, (0.6, -11)->y=151.8, (0.8, -17.5)->y=176.5 */
    return '<figure><svg viewBox="0 0 450 235" width="100%" style="max-width:530px;height:auto;font-family:var(--font-body,sans-serif)" role="img" aria-label="' + T.aria[lang] + '">' +
      '<rect x="56" y="34" width="360" height="76" fill="var(--good-soft,#ddf2e6)" opacity="0.45"/>' +
      '<rect x="56" y="110" width="360" height="76" fill="var(--bad-soft,#fae5e2)" opacity="0.45"/>' +
      '<g stroke="var(--line,#d3dae5)" stroke-width="0.9">' +
      '<line x1="56" y1="34" x2="416" y2="34"/><line x1="56" y1="72" x2="416" y2="72"/><line x1="56" y1="148" x2="416" y2="148"/><line x1="56" y1="186" x2="416" y2="186"/>' +
      '<line x1="146" y1="34" x2="146" y2="186"/><line x1="236" y1="34" x2="236" y2="186"/><line x1="326" y1="34" x2="326" y2="186"/><line x1="416" y1="34" x2="416" y2="186"/>' +
      '</g>' +
      /* Axes */
      '<line x1="56" y1="30" x2="56" y2="186" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      '<line x1="56" y1="110" x2="420" y2="110" stroke="var(--ink,#101826)" stroke-width="1.6"/>' +
      /* Line of best fit */
      '<polyline fill="none" stroke="var(--accent,#0a6c7d)" stroke-width="2.6" points="56,49.2 146,83.4 236,119.5 326,151.8 416,176.5"/>' +
      '<g fill="var(--accent,#0a6c7d)">' +
      '<circle cx="56" cy="49.2" r="3.6"/><circle cx="146" cy="83.4" r="3.6"/><circle cx="236" cy="119.5" r="3.6"/><circle cx="326" cy="151.8" r="3.6"/><circle cx="416" cy="176.5" r="3.6"/>' +
      '</g>' +
      /* Isotonic intercept marker at x=213.5, y=110 */
      '<circle cx="213.5" cy="110" r="5" fill="var(--surface,#ffffff)" stroke="var(--theme-d,#9c4808)" stroke-width="2.2"/>' +
      '<line x1="213.5" y1="110" x2="213.5" y2="186" stroke="var(--theme-d,#9c4808)" stroke-width="1.3" stroke-dasharray="4 3"/>' +
      '<text x="220" y="102" font-size="9.5" font-weight="700" fill="var(--theme-d,#9c4808)">' + T.iso[lang] + '</text>' +
      '<text x="410" y="48" font-size="9.5" font-weight="600" text-anchor="end" fill="var(--good,#14724a)">' + T.hypo[lang] + '</text>' +
      '<text x="410" y="178" font-size="9.5" font-weight="600" text-anchor="end" fill="var(--bad,#b93227)">' + T.hyper[lang] + '</text>' +
      '<g font-size="10" fill="var(--ink,#101826)" text-anchor="end">' +
      '<text x="50" y="38">+20</text><text x="50" y="76">+10</text><text x="50" y="114">0</text><text x="50" y="152">−10</text><text x="50" y="190">−20</text>' +
      '</g>' +
      '<g font-size="10" fill="var(--ink,#101826)" text-anchor="middle">' +
      '<text x="56" y="201">0.0</text><text x="146" y="201">0.2</text><text x="236" y="201">0.4</text><text x="326" y="201">0.6</text><text x="416" y="201">0.8</text>' +
      '<text x="236" y="220" font-size="10.5" font-weight="600">' + T.xLbl[lang] + '</text>' +
      '</g>' +
      '<text x="15" y="110" font-size="10.5" font-weight="600" text-anchor="middle" fill="var(--ink,#101826)" transform="rotate(-90 15 110)">' + T.yLbl[lang] + '</text>' +
      '</svg><figcaption>' + {
        en: "The sucrose concentration where the line of best fit crosses 0% change in mass (0.35 mol dm⁻³) equals the internal osmolarity of the potato tissue (dynamic equilibrium).",
        ja: "近似曲線が質量変化率 0% を横切るスクロース濃度 (0.35 mol dm⁻³) が、ジャガイモ組織の内部浸透圧濃度（動的平衡）に等しい。",
        zh: "擬合線穿過質量變化 0% 處的蔗糖濃度 (0.35 mol dm⁻³) 即等同馬鈴薯組織內部的滲透濃度（動態平衡點）。"
      }[lang] + '</figcaption></figure>';
  }

  /* ---- Scaled inline SVG 2: Animal vs Plant cells across tonicities (D2.3.5–6) ---- */
  function osmoticCellsSvg(lang) {
    var T = {
      aria: {
        en: "Comparison of wall-less animal red blood cells and walled plant cells in hypotonic, isotonic and hypertonic solutions",
        ja: "低張・等張・高張溶液における細胞壁のない動物赤血球と細胞壁のある植物細胞の比較図",
        zh: "無細胞壁的動物紅血球與具細胞壁的植物細胞在低滲、等滲及高滲溶液中的狀態比較圖"
      },
      anim: { en: "Animal (no wall)", ja: "動物（壁なし）", zh: "動物（無壁）" },
      plnt: { en: "Plant (cell wall)", ja: "植物（細胞壁あり）", zh: "植物（有細胞壁）" },
      hypo: { en: "Hypotonic", ja: "低張液", zh: "低滲液" },
      iso: { en: "Isotonic", ja: "等張液", zh: "等滲液" },
      hyper: { en: "Hypertonic", ja: "高張液", zh: "高滲液" },
      lysis: { en: "Lysis (bursts)", ja: "溶血（破裂）", zh: "溶胞（爆裂）" },
      norm: { en: "Normal (equilibrium)", ja: "正常（動的平衡）", zh: "正常（動態平衡）" },
      cren: { en: "Crenation (shrinks)", ja: "しわ縮み（収縮）", zh: "皺縮" },
      turg: { en: "Turgid (turgor)", ja: "膨圧・膨潤", zh: "膨脹（具膨壓）" },
      flac: { en: "Flaccid", ja: "弛緩（原形質分離直前）", zh: "軟萎" },
      plas: { en: "Plasmolysis", ja: "原形質分離", zh: "質壁分離" }
    };
    var mk = "d23-arr-" + lang;
    return '<figure><svg viewBox="0 0 470 235" width="100%" style="max-width:550px;height:auto;font-family:var(--font-body,sans-serif)" role="img" aria-label="' + T.aria[lang] + '">' +
      '<defs><marker id="' + mk + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent,#0a6c7d)"/></marker></defs>' +
      /* Column headers */
      '<g font-size="11" font-weight="700" fill="var(--ink,#101826)" text-anchor="middle">' +
      '<text x="155" y="18">' + T.hypo[lang] + '</text>' +
      '<text x="280" y="18">' + T.iso[lang] + '</text>' +
      '<text x="405" y="18">' + T.hyper[lang] + '</text>' +
      '</g>' +
      /* Row headers */
      '<text x="12" y="76" font-size="10.5" font-weight="700" fill="var(--bad,#b93227)">' + T.anim[lang] + '</text>' +
      '<text x="12" y="176" font-size="10.5" font-weight="700" fill="var(--good,#14724a)">' + T.plnt[lang] + '</text>' +
      /* Grid boxes */
      '<g fill="var(--surface-2,#edf1f6)" stroke="var(--line,#d3dae5)">' +
      '<rect x="100" y="28" width="110" height="92" rx="5"/><rect x="225" y="28" width="110" height="92" rx="5"/><rect x="350" y="28" width="110" height="92" rx="5"/>' +
      '<rect x="100" y="130" width="110" height="94" rx="5"/><rect x="225" y="130" width="110" height="94" rx="5"/><rect x="350" y="130" width="110" height="94" rx="5"/>' +
      '</g>' +
      /* Animal Hypotonic: Lysed bursting cell */
      '<path d="M134 52 A24 24 0 1 1 132 82 M138 46 L128 38 M174 48 L184 40 M176 86 L186 92" fill="var(--bad-soft,#fae5e2)" stroke="var(--bad,#b93227)" stroke-width="2" stroke-dasharray="4 2"/>' +
      '<line x1="115" y1="68" x2="132" y2="68" stroke="var(--accent,#0a6c7d)" stroke-width="1.6" marker-end="url(#' + mk + ')"/>' +
      '<text x="155" y="112" font-size="9.5" font-weight="600" text-anchor="middle" fill="var(--bad,#b93227)">' + T.lysis[lang] + '</text>' +
      /* Animal Isotonic: Normal biconcave */
      '<ellipse cx="280" cy="68" rx="22" ry="16" fill="var(--bad-soft,#fae5e2)" stroke="var(--bad,#b93227)" stroke-width="1.8"/>' +
      '<ellipse cx="280" cy="68" rx="10" ry="6" fill="none" stroke="var(--bad,#b93227)" stroke-width="1.1"/>' +
      '<line x1="248" y1="64" x2="257" y2="64" stroke="var(--accent,#0a6c7d)" stroke-width="1.4" marker-end="url(#' + mk + ')"/><line x1="257" y1="73" x2="248" y2="73" stroke="var(--accent,#0a6c7d)" stroke-width="1.4" marker-end="url(#' + mk + ')"/>' +
      '<text x="280" y="112" font-size="9.5" font-weight="600" text-anchor="middle" fill="var(--ink,#101826)">' + T.norm[lang] + '</text>' +
      /* Animal Hypertonic: Crenated spiked cell */
      '<polygon points="405,51 412,57 421,54 418,64 426,70 417,76 420,85 410,81 405,88 399,81 390,85 393,76 384,70 392,64 389,54 398,57" fill="var(--bad-soft,#fae5e2)" stroke="var(--bad,#b93227)" stroke-width="1.6"/>' +
      '<line x1="423" y1="68" x2="443" y2="68" stroke="var(--accent,#0a6c7d)" stroke-width="1.6" marker-end="url(#' + mk + ')"/>' +
      '<text x="405" y="112" font-size="9.5" font-weight="600" text-anchor="middle" fill="var(--bad,#b93227)">' + T.cren[lang] + '</text>' +

      /* Plant Hypotonic: Turgid */
      '<rect x="122" y="140" width="66" height="56" rx="6" fill="var(--good-soft,#ddf2e6)" stroke="var(--good,#14724a)" stroke-width="3"/>' +
      '<rect x="125" y="143" width="60" height="50" rx="5" fill="none" stroke="var(--accent,#0a6c7d)" stroke-width="1.4"/>' +
      '<ellipse cx="155" cy="168" rx="22" ry="17" fill="var(--accent-soft,#dceff2)" stroke="var(--accent,#0a6c7d)" stroke-width="1.3"/>' +
      '<line x1="106" y1="168" x2="125" y2="168" stroke="var(--accent,#0a6c7d)" stroke-width="1.6" marker-end="url(#' + mk + ')"/>' +
      '<text x="155" y="214" font-size="9.5" font-weight="600" text-anchor="middle" fill="var(--good,#14724a)">' + T.turg[lang] + '</text>' +
      /* Plant Isotonic: Flaccid */
      '<rect x="247" y="140" width="66" height="56" rx="6" fill="var(--surface,#ffffff)" stroke="var(--good,#14724a)" stroke-width="3"/>' +
      '<rect x="251" y="144" width="58" height="48" rx="5" fill="none" stroke="var(--accent,#0a6c7d)" stroke-width="1.4"/>' +
      '<ellipse cx="280" cy="168" rx="17" ry="12" fill="var(--accent-soft,#dceff2)" stroke="var(--accent,#0a6c7d)" stroke-width="1.2"/>' +
      '<line x1="234" y1="164" x2="244" y2="164" stroke="var(--accent,#0a6c7d)" stroke-width="1.4" marker-end="url(#' + mk + ')"/><line x1="244" y1="173" x2="234" y2="173" stroke="var(--accent,#0a6c7d)" stroke-width="1.4" marker-end="url(#' + mk + ')"/>' +
      '<text x="280" y="214" font-size="9.5" font-weight="600" text-anchor="middle" fill="var(--ink,#101826)">' + T.flac[lang] + '</text>' +
      /* Plant Hypertonic: Plasmolysed */
      '<rect x="372" y="140" width="66" height="56" rx="6" fill="var(--surface,#ffffff)" stroke="var(--good,#14724a)" stroke-width="3"/>' +
      '<path d="M385 153 Q405 147 425 153 Q431 168 425 183 Q405 189 385 183 Q379 168 385 153 Z" fill="var(--warn-soft,#fdf0d5)" stroke="var(--bad,#b93227)" stroke-width="1.6"/>' +
      '<ellipse cx="405" cy="168" rx="10" ry="7" fill="var(--accent-soft,#dceff2)" stroke="var(--accent,#0a6c7d)" stroke-width="1.2"/>' +
      '<line x1="422" y1="168" x2="448" y2="168" stroke="var(--accent,#0a6c7d)" stroke-width="1.6" marker-end="url(#' + mk + ')"/>' +
      '<text x="405" y="214" font-size="9.5" font-weight="600" text-anchor="middle" fill="var(--bad,#b93227)">' + T.plas[lang] + '</text>' +
      '</svg><figcaption>' + {
        en: "Without a cell wall, animal cells burst (lysis) in hypotonic solutions and shrink (crenation) in hypertonic solutions. Walled plant cells resist bursting by developing positive turgor pressure in hypotonic solutions, and undergo plasmolysis (plasma membrane pulls away from the cell wall) in hypertonic solutions.",
        ja: "細胞壁のない動物細胞は低張液で破裂（溶血）し、高張液で収縮（しわ縮み）する。細胞壁をもつ植物細胞は低張液で正の膨圧を生じて膨潤状態を保ち、高張液では原形質分離（細胞膜が細胞壁から離れる）を起こす。",
        zh: "缺乏細胞壁的動物細胞在低滲液中會爆裂（溶胞），在高滲液中會皺縮。具有細胞壁的植物細胞在低滲液中藉建立正膨壓維持膨脹而不爆裂，在高滲液中則發生質壁分離（質膜與細胞壁脫離）。"
      }[lang] + '</figcaption></figure>';
  }

  /* ---- Scaled inline SVG 3: Paper 1B Q08 Two Plant Tissues % Mass Change Graph ---- */
  function q08TissuesSvg(lang) {
    var T = {
      aria: {
        en: "Graph comparing percentage change in mass of Tissue A (sweet potato) and Tissue B (carrot) across sucrose concentrations from 0.0 to 0.7 mol dm⁻³",
        ja: "スクロース濃度 0.0〜0.7 mol dm⁻³ における組織 A（サツマイモ）と組織 B（ニンジン）の質量変化率（％）を比較するグラフ",
        zh: "比較組織 A（番薯）與組織 B（紅蘿蔔）在 0.0 至 0.7 mol dm⁻³ 蔗糖溶液中的質量百分比變化圖表"
      },
      yLbl: { en: "Mean change in mass (%)", ja: "平均質量変化率 (%)", zh: "平均質量變化 (%)" },
      xLbl: { en: "Sucrose concentration (mol dm⁻³)", ja: "スクロース濃度 (mol dm⁻³)", zh: "蔗糖濃度 (mol dm⁻³)" },
      tA: { en: "Tissue A", ja: "組織 A", zh: "組織 A" },
      tB: { en: "Tissue B", ja: "組織 B", zh: "組織 B" },
      cap: {
        en: "Cylinders of Tissue A and Tissue B were bathed for 90 min at 22 °C (mean of 5 replicates; illustrative data).",
        ja: "組織 A と組織 B の円柱切片を 22 °C で 90分間浸漬した測定結果（5反復の平均、説明用データ）。",
        zh: "將組織 A 與組織 B 圓柱切片於 22 °C 浸泡 90 分鐘後的結果（5 次重複平均值；示意數據）。"
      }
    };
    /* x: 56..406 (50 px per 0.1 mol dm-3, 0.0..0.7); y: 30 (+25%) to 180 (-25%), 3 px per %, 0% at y=105 */
    /* Tissue A: (0.0, +21)->y=42, (0.1, +16)->y=57, (0.2, +11)->y=72, (0.3, +6)->y=87, (0.4, +1)->y=102, (0.42, 0)->x=266, (0.5, -4)->y=117, (0.6, -9)->y=132, (0.7, -14)->y=147 */
    /* Tissue B: (0.0, +15)->y=60, (0.1, +9)->y=78, (0.2, +3)->y=96, (0.25, 0)->x=181, (0.3, -3)->y=114, (0.4, -9)->y=132, (0.5, -15)->y=150, (0.6, -21)->y=168, (0.7, -24)->y=177 */
    return '<figure><svg viewBox="0 0 440 240" width="100%" style="max-width:520px;height:auto;font-family:var(--font-body,sans-serif)" role="img" aria-label="' + T.aria[lang] + '">' +
      '<g stroke="var(--line,#d3dae5)" stroke-width="0.9">' +
      '<line x1="56" y1="30" x2="406" y2="30"/><line x1="56" y1="60" x2="406" y2="60"/><line x1="56" y1="90" x2="406" y2="90"/><line x1="56" y1="120" x2="406" y2="120"/><line x1="56" y1="150" x2="406" y2="150"/><line x1="56" y1="180" x2="406" y2="180"/>' +
      '<line x1="106" y1="30" x2="106" y2="180"/><line x1="156" y1="30" x2="156" y2="180"/><line x1="206" y1="30" x2="206" y2="180"/><line x1="256" y1="30" x2="256" y2="180"/><line x1="306" y1="30" x2="306" y2="180"/><line x1="356" y1="30" x2="356" y2="180"/><line x1="406" y1="30" x2="406" y2="180"/>' +
      '</g>' +
      '<line x1="56" y1="26" x2="56" y2="182" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      '<line x1="56" y1="105" x2="412" y2="105" stroke="var(--ink,#101826)" stroke-width="1.6"/>' +
      '<polyline fill="none" stroke="var(--accent,#0a6c7d)" stroke-width="2.5" points="56,42 106,57 156,72 206,87 256,102 306,117 356,132 406,147"/>' +
      '<polyline fill="none" stroke="var(--theme-d,#9c4808)" stroke-width="2.5" stroke-dasharray="6 3" points="56,60 106,78 156,96 206,114 256,132 306,150 356,168 406,177"/>' +
      '<g fill="var(--accent,#0a6c7d)">' +
      '<circle cx="56" cy="42" r="3"/><circle cx="106" cy="57" r="3"/><circle cx="156" cy="72" r="3"/><circle cx="206" cy="87" r="3"/><circle cx="256" cy="102" r="3"/><circle cx="306" cy="117" r="3"/><circle cx="356" cy="132" r="3"/><circle cx="406" cy="147" r="3"/>' +
      '</g>' +
      '<g fill="var(--theme-d,#9c4808)">' +
      '<rect x="53" y="57" width="6" height="6"/><rect x="103" y="75" width="6" height="6"/><rect x="153" y="93" width="6" height="6"/><rect x="203" y="111" width="6" height="6"/><rect x="253" y="129" width="6" height="6"/><rect x="303" y="147" width="6" height="6"/><rect x="353" y="165" width="6" height="6"/><rect x="403" y="174" width="6" height="6"/>' +
      '</g>' +
      '<g font-size="9.5" fill="var(--ink,#101826)" text-anchor="end">' +
      '<text x="50" y="34">+25</text><text x="50" y="64">+15</text><text x="50" y="94">+5</text><text x="50" y="109">0</text><text x="50" y="124">−5</text><text x="50" y="154">−15</text><text x="50" y="184">−25</text>' +
      '</g>' +
      '<g font-size="10" fill="var(--ink,#101826)" text-anchor="middle">' +
      '<text x="56" y="198">0.0</text><text x="106" y="198">0.1</text><text x="156" y="198">0.2</text><text x="206" y="198">0.3</text><text x="256" y="198">0.4</text><text x="306" y="198">0.5</text><text x="356" y="198">0.6</text><text x="406" y="198">0.7</text>' +
      '<text x="231" y="218" font-size="10.5" font-weight="600">' + T.xLbl[lang] + '</text>' +
      '</g>' +
      '<text x="14" y="105" font-size="10.5" font-weight="600" text-anchor="middle" fill="var(--ink,#101826)" transform="rotate(-90 14 105)">' + T.yLbl[lang] + '</text>' +
      '<g font-size="10" font-weight="600" fill="var(--ink,#101826)">' +
      '<line x1="76" y1="14" x2="98" y2="14" stroke="var(--accent,#0a6c7d)" stroke-width="2.5"/><circle cx="87" cy="14" r="3" fill="var(--accent,#0a6c7d)"/><text x="103" y="18">' + T.tA[lang] + '</text>' +
      '<line x1="196" y1="14" x2="218" y2="14" stroke="var(--theme-d,#9c4808)" stroke-width="2.5" stroke-dasharray="6 3"/><rect x="204" y="11" width="6" height="6" fill="var(--theme-d,#9c4808)"/><text x="223" y="18">' + T.tB[lang] + '</text>' +
      '</g>' +
      '</svg><figcaption>' + T.cap[lang] + '</figcaption></figure>';
  }

  IB.registerTopic({
    id: "D2.3",
    slug: "d2-3",
    theme: "D",
    level: 2,
    ahlOnly: false,
    title: L("Water potential", "水ポテンシャル", "水勢"),
    guidingQuestions: [
      L(
        "What factors affect the movement of water into or out of cells?",
        "細胞内外への水の移動にはどのような要因が影響するのか。",
        "甚麼因素影響水分進出細胞的移動？"
      ),
      L(
        "How do plant and animal cells differ in their regulation of water movement?",
        "植物細胞と動物細胞では、水の移動の調節はどのように異なるのか。",
        "植物細胞與動物細胞在調節水分移動方面有何不同？"
      )
    ],
    summary: L(
      "Water's polarity forms hydration shells around hydrophilic solutes, lowering free water movement so osmosis moves water passively across partially permeable membranes from lower to higher osmolarity until dynamic equilibrium is reached. Wall-less animal cells risk lysis or crenation and require isotonic fluids (such as normal saline) or contractile vacuoles, whereas walled plant cells build positive turgor pressure or undergo plasmolysis. At HL, water potential (Ψ = Ψₛ + Ψₚ, in kPa) quantifies how both solutes and physical pressure or xylem tension drive water flow.",
      "水の極性は親水性溶質の周囲に水和殻を形成して自由な水分子の動きを制限するため、半透膜を介した浸透は溶質濃度（浸透圧濃度）の低い側から高い側へ動的平衡に達するまで受動的に進む。細胞壁のない動物細胞は溶血や収縮を防ぐため等張液（生理食塩水など）や収縮胞を必要とし、細胞壁のある植物細胞は正の膨圧を生じるか原形質分離を起こす。HL では水ポテンシャル (Ψ = Ψₛ + Ψₚ, kPa) を用いて溶質と圧力（道管の張力を含む）の影響を定量的に扱う。",
      "水的極性會在親水溶質周圍形成水合殼，減低自由水分子的活動能力，使滲透作用被動地把水從滲透濃度較低處經半透膜移往較高處，直至達至動態平衡。無細胞壁的動物細胞會發生溶胞或皺縮，需依賴等滲環境（如生理鹽水）或伸縮泡；具細胞壁的植物細胞則會產生膨壓或發生質壁分離。在 HL 部分，水勢 (Ψ = Ψₛ + Ψₚ，單位 kPa) 定量描述溶質與壓力或木質部張力如何驅動水流。"
    ),
    sections: [
      /* D2.3.1 */
      {
        ref: "D2.3.1",
        ahl: false,
        heading: L(
          "Solvation with water as a solvent",
          "溶媒としての水による溶媒和（水和）",
          "以水作為溶劑的溶劑化作用"
        ),
        body: L(
          `<p>Because oxygen is strongly electronegative compared with hydrogen, water is a <strong>polar molecule</strong> with a partial negative charge (δ<sup>−</sup>) on oxygen and partial positive charges (δ<sup>+</sup>) on the two hydrogens (link to A1.1).</p>
<ul>
<li><strong><span class="term">Solvation</span> (hydration shells):</strong> when ionic or polar solutes dissolve in water, water molecules orient around each solute particle and form electrostatic attractions or hydrogen bonds, creating a surrounding <span class="term">hydration shell</span>:
  <ul>
  <li>The <strong>δ<sup>−</sup> oxygen</strong> of water faces positively charged cations (such as Na<sup>+</sup>) or δ<sup>+</sup> regions of polar molecules.</li>
  <li>The <strong>δ<sup>+</sup> hydrogens</strong> of water face negatively charged anions (such as Cl<sup>−</sup>) or δ<sup>−</sup> regions (such as –OH groups on glucose).</li>
  </ul>
</li>
<li><strong>Hydrophilic vs hydrophobic solutes:</strong> <span class="term">hydrophilic</span> substances (ions, glucose, amino acids, polar proteins) attract water and dissolve; <span class="term">hydrophobic</span> substances (non-polar hydrocarbons, triglycerides) cannot form hydrogen bonds with water and clump away from it.</li>
<li><strong>Why solvation drives osmosis:</strong> water molecules bound inside hydration shells have restricted kinetic freedom compared with unbound "free" water molecules — so adding hydrophilic solutes lowers the effective concentration of free water able to cross a membrane.</li>
</ul>`,
          `<p>酸素は水素より電気陰性度が強いため、水は酸素側に部分負電荷 (δ<sup>−</sup>)、2つの水素側に部分正電荷 (δ<sup>+</sup>) を帯びた<strong>極性分子</strong>です（A1.1 参照）。</p>
<ul>
<li><strong><span class="term">溶媒和／水和 (solvation / hydration shells)</span>：</strong>イオンや極性分子が水に溶けると、水分子が各溶質粒子を取り囲み静電引力や水素結合によって<span class="term">水和殻 (hydration shell)</span> をつくります：
  <ul>
  <li>水分子の <strong>δ<sup>−</sup> の酸素側</strong>は陽イオン（Na<sup>+</sup> など）や極性分子の δ<sup>+</sup> 側を向く。</li>
  <li>水分子の <strong>δ<sup>+</sup> の水素側</strong>は陰イオン（Cl<sup>−</sup> など）や極性基（グルコースの –OH 基など）の δ<sup>−</sup> 側を向く。</li>
  </ul>
</li>
<li><strong>親水性と疎水性：</strong><span class="term">親水性 (hydrophilic)</span> 物質（イオン・グルコース・アミノ酸など）は水と引き合いよく溶けますが、<span class="term">疎水性 (hydrophobic)</span> 物質（無極性の炭化水素や中性脂肪）は水と水素結合をつくれず水からはじかれます。</li>
<li><strong>水和が浸透を生む理由：</strong>水和殻に束縛された水分子は「自由水」よりも動きが制限されるため、親水性溶質が増えるほど膜を通過できる自由水の割合が低下します。</li>
</ul>`,
          `<p>由於氧原子的電負度遠高於氫原子，水分子呈<strong>極性</strong>：氧端帶部分負電荷 (δ<sup>−</sup>)，兩個氫端帶部分正電荷 (δ<sup>+</sup>)（連結 A1.1）。</p>
<ul>
<li><strong><span class="term">溶劑化作用／水合殼 (solvation / hydration shells)</span>：</strong>當離子或極性溶質溶於水時，水分子會圍繞每個溶質粒子定向排列，藉靜電吸引或氫鍵形成<span class="term">水合殼</span>：
  <ul>
  <li>水分子的 <strong>δ<sup>−</sup> 氧端</strong>朝向陽離子（如 Na<sup>+</sup>）或極性分子的 δ<sup>+</sup> 區。</li>
  <li>水分子的 <strong>δ<sup>+</sup> 氫端</strong>朝向陰離子（如 Cl<sup>−</sup>）或極性基團的 δ<sup>−</sup> 區（如葡萄糖的 –OH 基）。</li>
  </ul>
</li>
<li><strong>親水與疏水物質：</strong><span class="term">親水 (hydrophilic)</span> 物質（離子、葡萄糖、氨基酸、極性蛋白）與水互相吸引而溶解；<span class="term">疏水 (hydrophobic)</span> 物質（非極性烴類、甘油三酯）無法與水形成氫鍵而聚集遠離水。</li>
<li><strong>溶劑化如何推動滲透：</strong>被束縛在水合殼中的水分子活動自由度低於未結合的「自由水」，故增加親水溶質會降低能自由穿膜的水分子比例。</li>
</ul>`
        )
      },

      /* D2.3.2–3 */
      {
        ref: "D2.3.2–3",
        ahl: false,
        heading: L(
          "Osmolarity, tonicity and osmosis across partially permeable membranes",
          "浸透圧濃度・張性と半透膜を介した浸透",
          "滲透濃度、張力與跨越半透膜的滲透作用"
        ),
        body: L(
          `<p><span class="term">Osmolarity</span> is the total concentration of osmotically active dissolved solute particles per unit volume of solution, expressed in <strong>mol dm<sup>−3</sup></strong> or <strong>osmoles dm<sup>−3</sup> (Osm L<sup>−1</sup> / mOsm L<sup>−1</sup>)</strong>. Note that 1 mol dm<sup>−3</sup> NaCl dissociates into Na<sup>+</sup> and Cl<sup>−</sup> ions, giving ~2 Osm dm<sup>−3</sup>, whereas 1 mol dm<sup>−3</sup> sucrose stays undissociated at 1 Osm dm<sup>−3</sup>.</p>
<p><span class="term">Osmosis</span> is the <strong>passive net movement of water molecules</strong> across a <strong>partially permeable membrane</strong> (slowly through the phospholipid bilayer and rapidly through aquaporin protein channels; link to B2.1) from a region of lower solute concentration (higher free water) to a region of higher solute concentration (lower free water).</p>
<table>
<tr><th>External solution vs cell</th><th>Relative solute concentration</th><th>Net direction of water movement</th></tr>
<tr><td><strong><span class="term">Hypotonic</span></strong></td><td>External solution has <strong>lower</strong> osmolarity than cell cytoplasm</td><td>Net water movement <strong>into</strong> the cell</td></tr>
<tr><td><strong><span class="term">Isotonic</span></strong></td><td>External solution has <strong>equal</strong> osmolarity to cell cytoplasm</td><td>Zero <em>net</em> water movement — <span class="term">dynamic equilibrium</span> (water still crosses equally in both directions)</td></tr>
<tr><td><strong><span class="term">Hypertonic</span></strong></td><td>External solution has <strong>higher</strong> osmolarity than cell cytoplasm</td><td>Net water movement <strong>out of</strong> the cell</td></tr>
</table>`,
          `<p><span class="term">浸透圧濃度 (osmolarity)</span> は溶液の単位体積あたりに溶けている浸透圧的に活性な溶質粒子の総濃度で、<strong>mol dm<sup>−3</sup></strong> または <strong>Osm dm<sup>−3</sup>（Osm L<sup>−1</sup> / mOsm L<sup>−1</sup>）</strong> で表します。1 mol dm<sup>−3</sup> の NaCl は Na<sup>+</sup> と Cl<sup>−</sup> に電離するため約 2 Osm dm<sup>−3</sup> となり、電離しない 1 mol dm<sup>−3</sup> スクロースの 1 Osm dm<sup>−3</sup> の2倍になります。</p>
<p><span class="term">浸透 (osmosis)</span> とは、<strong>半透膜（選択的透過性膜）</strong>（リン脂質二重層をゆっくり、アクアポリンを通って速く；B2.1 参照）を通過して、溶質濃度の低い側（自由水が多い側）から溶質濃度の高い側（自由水が少ない側）へ向かう<strong>水分子の受動的な正味の移動</strong>です。</p>
<table>
<tr><th>細胞外液の性質</th><th>細胞質との溶質濃度の比較</th><th>水の正味の移動方向</th></tr>
<tr><td><strong><span class="term">低張 (hypotonic)</span></strong></td><td>外液の浸透圧濃度が細胞質より<strong>低い</strong></td><td>正味の水は細胞<strong>内へ流入</strong></td></tr>
<tr><td><strong><span class="term">等張 (isotonic)</span></strong></td><td>外液の浸透圧濃度が細胞質と<strong>等しい</strong></td><td>正味の移動はゼロ — <span class="term">動的平衡 (dynamic equilibrium)</span>（両方向に等速度で通過し続ける）</td></tr>
<tr><td><strong><span class="term">高張 (hypertonic)</span></strong></td><td>外液の浸透圧濃度が細胞質より<strong>高い</strong></td><td>正味の水は細胞<strong>外へ流出</strong></td></tr>
</table>`,
          `<p><span class="term">滲透濃度 (osmolarity)</span> 是每單位體積溶液中具滲透活性的溶解溶質微粒總濃度，單位為 <strong>mol dm<sup>−3</sup></strong> 或 <strong>osmoles dm<sup>−3</sup> (Osm L<sup>−1</sup> / mOsm L<sup>−1</sup>)</strong>。注意 1 mol dm<sup>−3</sup> NaCl 解離為 Na<sup>+</sup> 與 Cl<sup>−</sup> 兩種離子（約 2 Osm dm<sup>−3</sup>），是同摩爾濃度不解離蔗糖 (1 Osm dm<sup>−3</sup>) 的兩倍。</p>
<p><span class="term">滲透作用 (osmosis)</span> 是水分子穿過<strong>半透膜</strong>（緩慢穿過磷脂雙層及快速經水通道蛋白；連結 B2.1），從溶質濃度較低區（較多自由水）被動地<strong>淨移動</strong>往溶質濃度較高區（較少自由水）的過程。</p>
<table>
<tr><th>外液與細胞比較</th><th>相對溶質濃度</th><th>水的淨移動方向</th></tr>
<tr><td><strong><span class="term">低滲 (hypotonic)</span></strong></td><td>外液滲透濃度<strong>低於</strong>細胞質</td><td>水淨移動<strong>進入</strong>細胞</td></tr>
<tr><td><strong><span class="term">等滲 (isotonic)</span></strong></td><td>外液滲透濃度<strong>等於</strong>細胞質</td><td>零<em>淨</em>移動——<span class="term">動態平衡 (dynamic equilibrium)</span>（水仍以相等速率雙向穿膜）</td></tr>
<tr><td><strong><span class="term">高滲 (hypertonic)</span></strong></td><td>外液滲透濃度<strong>高於</strong>細胞質</td><td>水淨移動<strong>離開</strong>細胞</td></tr>
</table>`
        ),
        examTip: L(
          "At isotonic equilibrium, never write that water stops moving. Write: water moves across the membrane <strong>at equal rates in both directions</strong>, so there is <strong>no net movement</strong> (dynamic equilibrium).",
          "等張のとき「水の移動が止まる」と書いてはいけません。<strong>「水は両方向に等しい速さで出入りし続け、正味の移動がない（動的平衡）」</strong>と書きます。",
          "在等滲平衡時切勿寫「水停止移動」，必須寫明水分子<strong>以相等速率雙向進出細胞膜</strong>，因此<strong>沒有淨移動（動態平衡）</strong>。"
        )
      },

      /* D2.3.4 */
      {
        ref: "D2.3.4",
        ahl: false,
        widget: "water-potential",
        widgetOptions: { tab: 0 },
        heading: L(
          "Investigating osmosis in plant tissue (potato core experiments)",
          "植物組織における浸透の実験（ジャガイモ切片実験）",
          "探究植物組織中的滲透作用（馬鈴薯條實驗）"
        ),
        body: L(
          `<p>Students investigate water movement quantitatively by immersing uniform cylinders (cores) of plant tissue — such as potato tuber or carrot — in a range of sucrose or NaCl concentrations for a fixed period (e.g. 60–90 minutes).</p>
<ul>
<li>Before and after immersion, cores are gently blotted dry with tissue paper to remove excess surface water and weighed on a digital balance (or measured for length).</li>
<li>Because individual cores differ slightly in starting mass, results are normalised as <strong>percentage change in mass</strong>:<br><strong>% change in mass = [(final mass − initial mass) ÷ initial mass] × 100</strong>.</li>
<li>In <strong>hypotonic</strong> solutions, cores gain mass (+% change) as water enters by osmosis; in <strong>hypertonic</strong> solutions, cores lose mass (−% change) as water leaves.</li>
<li>Plotting % change in mass against bathing concentration yields a line of best fit that crosses the horizontal axis (<strong>0% change</strong>) at the solution concentration <strong>isotonic</strong> to the tissue cells (0.35 mol dm<sup>−3</sup> in the graph below).</li>
</ul>` + potatoGraphSvg("en") + `<p>Use Tab 1 of the interactive water-potential simulation below to test potato cores in hypotonic, isotonic and hypertonic baths.</p>`,
          `<p>ジャガイモ塊茎やニンジンなどから切り出した均一な円柱状の植物組織片を、段階的な濃度のスクロースまたは NaCl 水溶液に一定時間（例：60〜90分）浸すことで、水の移動を定量的に調べられます。</p>
<ul>
<li>浸漬の前後には、表面の余分な水分をろ紙で軽く吸い取ってから電子天秤で質量（または長さ）を測定します。</li>
<li>切片ごとの初期質量のわずかな違いを補正するため、<strong>質量変化率（％）</strong>を計算して正規化します：<br><strong>質量変化率 (%) = [(最終質量 − 初期質量) ÷ 初期質量] × 100</strong>。</li>
<li><strong>低張液</strong>では水が流入して質量が増え（正の変化率）、<strong>高張液</strong>では水が流出して質量が減ります（負の変化率）。</li>
<li>溶液濃度に対して質量変化率をグラフ化し近似直線を引くと、横軸（<strong>変化率 0%</strong>）を横切る濃度が組織細胞と<strong>等張な浸透圧濃度</strong>（下図では 0.35 mol dm<sup>−3</sup>）として求まります。</li>
</ul>` + potatoGraphSvg("ja") + `<p>下のインタラクティブのタブ 1 で、さまざまな濃度の溶液に浸したジャガイモ切片の質量変化と浸透圧平衡を試してみましょう。</p>`,
          `<p>學生可把形狀大小一致的植物組織圓柱體（如馬鈴薯塊莖或紅蘿蔔條）浸泡在不同濃度的蔗糖或 NaCl 溶液中一段固定時間（例如 60–90 分鐘），以定量探究水分移動。</p>
<ul>
<li>浸泡前後先用吸水紙輕輕吸乾表面多餘水分，再以電子天平量度質量（或量度長度）。</li>
<li>由於各組織條的初始質量略有差異，須以<strong>質量百分比變化</strong>進行標準化：<br><strong>質量百分比變化 (%) = [(最終質量 − 初始質量) ÷ 初始質量] × 100</strong>。</li>
<li>在<strong>低滲液</strong>中水進入組織令質量上升（正變化）；在<strong>高滲液</strong>中水離開組織令質量下降（負變化）。</li>
<li>以質量百分比變化對外液濃度作圖並繪出擬合線，曲線穿過橫軸（<strong>0% 變化</strong>）處的濃度即等同組織細胞的<strong>等滲濃度</strong>（下圖為 0.35 mol dm<sup>−3</sup>）。</li>
</ul>` + potatoGraphSvg("zh") + `<p>使用下方互動模擬器的第 1 分頁，測試馬鈴薯組織在低滲、等滲及高滲溶液中的變化。</p>`
        ),
        deeper: L(
          `<p><strong>Practical design &amp; evaluation points for Paper 1B / IA:</strong></p>
<ul>
<li><strong>Why calculate % change instead of raw mass change (g)?</strong> Initial masses vary slightly even when cut with the same cork borer; dividing by initial mass normalises results so samples can be compared fairly.</li>
<li><strong>Controlled variables:</strong> tissue source (same potato tuber so cell osmolarity is uniform), cylinder dimensions (identical surface-area-to-volume ratio), immersion duration, temperature (water bath, since kinetic energy affects osmosis rate), and consistent blotting technique.</li>
<li><strong>Key sources of random/systematic error:</strong> failing to remove potato skin (waxy periderm blocks water), inconsistent blotting pressure squeezing water out of cells, evaporation from unsealed beakers raising concentration, and using too few replicates (need ≥ 5 repeats per concentration to calculate means and SD/error bars).</li>
</ul>`,
          `<p><strong>Paper 1B・IA 対策：実験設計と評価の要点：</strong></p>
<ul>
<li><strong>なぜ質量差 (g) ではなく変化率 (%) を使うのか？</strong> 同じコルクボーラーで切り出しても初期質量にわずかな差が出るため、初期質量で割って正規化することで公正に比較できます。</li>
<li><strong>統制変数：</strong>組織の個体（同じジャガイモ塊茎を使い細胞濃度を揃える）、切片の寸法（表面積対体積比を統一）、浸漬時間、温度（恒温水槽）、一定の水分拭き取り法。</li>
<li><strong>主な誤差要因：</strong>皮（コルク層）の取り残しによる水の遮断、強い拭き取りによる細胞液の押し出し、ふたなし容器からの蒸発による濃度上昇、反復数不足（平均と標準偏差のため各濃度5反復以上が望ましい）。</li>
</ul>`,
          `<p><strong>Paper 1B 與實驗評估要點：</strong></p>
<ul>
<li><strong>為何計算百分比變化而非直接用質量差 (g)？</strong> 即使使用同一打孔器切條，初始質量仍有輕微差異；除以初始質量能標準化數據，方便公平比較。</li>
<li><strong>控制變量：</strong>植物來源（使用同一塊馬鈴薯以確保細胞滲透濃度一致）、組織條尺寸（維持相同表面積體積比）、浸泡時間、溫度（水浴控制，因溫度影響分子動能與速率）及一致的吸乾手法。</li>
<li><strong>常見誤差來源：</strong>未削去防水表皮、吸乾時用力過度擠出細胞液、燒杯未加蓋導致水分蒸發使濃度升高、以及重複次數不足（每濃度宜至少 5 次重複以計算平均值和誤差棒）。</li>
</ul>`
        )
      },

      /* D2.3.5–6 */
      {
        ref: "D2.3.5–6",
        ahl: false,
        heading: L(
          "Osmosis in wall-less cells versus walled plant cells",
          "細胞壁のない細胞と細胞壁をもつ植物細胞への浸透の影響",
          "無細胞壁細胞與具細胞壁植物細胞的滲透效應"
        ),
        body: L(
          `<p>Whether a cell bursts or stays intact in hypotonic surroundings depends on whether it is surrounded by a strong cell wall:</p>
<ul>
<li><strong>Cells WITHOUT a cell wall (animal cells and wall-less protists):</strong> the plasma membrane is flexible and fragile.
  <ul>
  <li>In a <strong>hypotonic</strong> solution, water enters by osmosis until the membrane stretches past breaking point and bursts — <span class="term">lysis</span> (e.g. haemolysis of red blood cells).</li>
  <li>In a <strong>hypertonic</strong> solution, water leaves and the cell shrivels into a wrinkled shape — <span class="term">crenation</span>.</li>
  <li>Multicellular animals therefore bathe cells in <strong>isotonic</strong> blood plasma and tissue fluid. Freshwater unicellular organisms lacking a cell wall, such as <strong><em>Paramecium</em></strong>, live in a permanently hypotonic pond and survive by expelling excess incoming water using ATP-powered <span class="term">contractile vacuoles</span>.</li>
  </ul>
</li>
<li><strong>Cells WITH a cell wall (plants, fungi, algae):</strong> surrounded by a strong, <strong>freely permeable</strong> cellulose (or chitin) cell wall.
  <ul>
  <li>In a <strong>hypotonic</strong> solution, water enters the cytoplasm and central vacuole; the swollen cell pushes outward against the rigid cell wall, generating internal <span class="term">turgor pressure</span>. The wall pushes back equally and prevents bursting, keeping the tissue firm and <span class="term">turgid</span> (supporting leaves and non-woody stems).</li>
  <li>In an <strong>isotonic</strong> solution, there is no net water gain and the cell is soft (<span class="term">flaccid</span>).</li>
  <li>In a <strong>hypertonic</strong> solution, water exits the vacuole and cytoplasm; the cell shrinks and the plasma membrane pulls away from the cell wall — <span class="term">plasmolysis</span> (the space between membrane and wall fills with the external solution, which crosses the freely permeable wall).</li>
  </ul>
</li>
</ul>` + osmoticCellsSvg("en"),
          `<p>低張環境で細胞が破裂するか保たれるかは、丈夫な細胞壁の有無で決まります。</p>
<ul>
<li><strong>細胞壁のない細胞（動物細胞および壁のない原生生物）：</strong>細胞膜は柔軟ですが張力に弱い構造です。
  <ul>
  <li><strong>低張液</strong>では水が浸透流入して膨らみ、耐えきれず破裂します — <span class="term">溶血／細胞溶解 (lysis)</span>。</li>
  <li><strong>高張液</strong>では水が流出し、細胞がしわくちゃに縮みます — <span class="term">収縮／しわ縮み (crenation)</span>。</li>
  <li>そのため多細胞動物は体内の血漿や組織液を<strong>等張</strong>に保ちます。細胞壁をもたず常に低張の淡水に棲む単細胞生物（<strong>ゾウリムシ <em>Paramecium</em></strong> など）は、ATP を使って絶えず水を汲み出す<span class="term">収縮胞 (contractile vacuole)</span> によって破裂を防ぎます。</li>
  </ul>
</li>
<li><strong>細胞壁をもつ細胞（植物・菌類・藻類）：</strong>丈夫で<strong>自由透過性</strong>のセルロース（またはキチン）の細胞壁に囲まれています。
  <ul>
  <li><strong>低張液</strong>では細胞質と液胞に水が入り細胞壁を押し広げ、内部に<span class="term">膨圧 (turgor pressure)</span> が生じます。細胞壁が反発してそれ以上の膨張を止めるため破裂せず、細胞は張り詰めた<span class="term">膨潤 (turgid)</span> 状態になり、草本植物の茎や葉を支えます。</li>
  <li><strong>等張液</strong>では正味の水流入がなく、細胞は張りを失った<span class="term">弛緩 (flaccid)</span> 状態になります。</li>
  <li><strong>高張液</strong>では液胞と細胞質から水が抜けて収縮し、細胞膜が細胞壁から剥がれます — <span class="term">原形質分離 (plasmolysis)</span>（細胞壁は自由透過性のため、隙間は外液で満たされます）。</li>
  </ul>
</li>
</ul>` + osmoticCellsSvg("ja"),
          `<p>細胞在低滲環境中會否爆裂，取決於它外圍是否具有堅固的細胞壁：</p>
<ul>
<li><strong>無細胞壁的細胞（動物細胞與無壁原生生物）：</strong>質膜柔韌但無法承受高內壓。
  <ul>
  <li>置於<strong>低滲液</strong>中，水分藉滲透大量進入使細胞膨脹至破裂——<span class="term">溶胞 (lysis)</span>（如紅血球溶血）。</li>
  <li>置於<strong>高滲液</strong>中，水分流失使細胞萎縮起皺——<span class="term">皺縮 (crenation)</span>。</li>
  <li>因此多細胞動物必須維持血漿與組織液呈<strong>等滲</strong>。生活在永久低滲淡水中的無壁單細胞生物（例如<strong>草履蟲 <em>Paramecium</em></strong>）則依靠消耗 ATP 的<span class="term">伸縮泡 (contractile vacuole)</span> 定時把多餘水分泵出細胞外以防爆裂。</li>
  </ul>
</li>
<li><strong>具細胞壁的細胞（植物、真菌與藻類）：</strong>外層包有堅固且<strong>全透（自由透過）</strong>的纖維素（或幾丁質）細胞壁。
  <ul>
  <li>置於<strong>低滲液</strong>中，水進入細胞質與中央液胞，膨脹的原生質體向外頂壓堅韌的細胞壁，建立起<span class="term">膨壓 (turgor pressure)</span>；細胞壁反作用抵擋過度擴張，防止爆裂，令植物組織堅挺<span class="term">膨脹 (turgid)</span>（支撐葉片與非木質莖）。</li>
  <li>置於<strong>等滲液</strong>中，無淨水流進入，細胞呈<span class="term">軟萎 (flaccid)</span> 狀態。</li>
  <li>置於<strong>高滲液</strong>中，水從液胞與細胞質流出，體積縮小令質膜從細胞壁脫離——<span class="term">質壁分離 (plasmolysis)</span>（全透的細胞壁與質膜之間的空隙填滿外界溶液）。</li>
  </ul>
</li>
</ul>` + osmoticCellsSvg("zh")
        )
      },

      /* D2.3.7 */
      {
        ref: "D2.3.7",
        ahl: false,
        heading: L(
          "Medical applications of isotonic solutions",
          "医療における等張液の応用",
          "等滲溶液的醫學應用"
        ),
        body: L(
          `<p>Because human cells lack cell walls, medical treatments that contact blood, tissues or excised organs must strictly match normal blood plasma osmolarity (~300 mOsm L<sup>−1</sup>) using sterile isotonic solutions such as <span class="term">normal saline</span> (<strong>0.9% NaCl</strong> mass/volume):</p>
<ul>
<li><strong>Intravenous (IV) drips and infusions:</strong> fluids delivered into veins to restore blood volume or administer medicines must be isotonic with red blood cells; infusing pure water would cause rapid osmotic lysis (haemolysis) of erythrocytes, whereas hypertonic saline would crenate cells and dehydrate tissues.</li>
<li><strong>Bathing donor organs for transplantation:</strong> kidneys, hearts, corneas and livers removed for transplant are stored in chilled, oxygenated isotonic buffer solutions so cells neither swell and burst nor shrink while awaiting surgery.</li>
<li><strong>Wound irrigation and eye drops:</strong> rinsing open wounds, burns or eyes with sterile isotonic saline cleans debris without damaging exposed cells or causing painful osmotic irritation.</li>
</ul>`,
          `<p>ヒトの細胞には細胞壁がないため、血液や組織・摘出臓器に触れる医療処置では、滅菌した<span class="term">生理食塩水 (normal saline)</span>（<strong>0.9% NaCl</strong>、約 300 mOsm L<sup>−1</sup>）など、血漿と同じ浸透圧濃度の等張液を用いる必要があります。</p>
<ul>
<li><strong>点滴（静脈内輸液）：</strong>血液量の回復や薬剤投与のための点滴液は赤血球と等張でなければなりません。純水を点滴すると赤血球が急速に浸透圧溶解（溶血）を起こし、高張食塩水では細胞が収縮・脱水します。</li>
<li><strong>移植用ドナー臓器の保存・洗浄：</strong>移植のために摘出した腎臓・心臓・角膜・肝臓は、手術まで細胞が膨張破裂したり収縮したりしないよう冷却した等張緩衝液に浸して保管します。</li>
<li><strong>創傷洗浄と点眼液：</strong>開放創・熱傷部位や眼の洗浄に滅菌等張生理食塩水を使うことで、露出した細胞を傷めたり浸透圧による刺激痛を起こしたりせずに異物を洗い流せます。</li>
</ul>`,
          `<p>由於人體細胞沒有細胞壁，接觸血液、組織或移植器官的醫療液體必須嚴格匹配血漿滲透濃度（約 300 mOsm L<sup>−1</sup>），通常採用無菌的<span class="term">生理鹽水 (normal saline)</span>（<strong>0.9% NaCl</strong> 質量體積比）：</p>
<ul>
<li><strong>靜脈注射與輸液（靜脈點滴輸注生理鹽水）：</strong>靜脈輸入體液以補充血容量或給藥時必須與紅血球等滲；若誤輸純水會令紅血球迅速滲透溶血破裂，過高滲鹽水則引致細胞皺縮脫水。</li>
<li><strong>浸泡及保存待移植器官：</strong>準備移植的腎臟、心臟、角膜或肝臟須置於冰冷含氧的等滲緩衝液中保存，避免細胞在手術前脹破或萎縮受損。</li>
<li><strong>清洗傷口與眼藥水：</strong>用無菌等滲生理鹽水沖洗開放性傷口、燒傷處或眼睛，可清除雜質而不會造成細胞滲透損傷或刺痛。</li>
</ul>`
        )
      },

      /* D2.3.8–9 (AHL) */
      {
        ref: "D2.3.8–9",
        ahl: true,
        heading: L(
          "Water potential (Ψ) and direction of water flow (AHL)",
          "水ポテンシャル (Ψ) と水の移動方向 (AHL)",
          "水勢 (Ψ) 與水流方向 (AHL)"
        ),
        body: L(
          `<p>Osmolarity alone cannot explain water movement when rigid cell walls push back with physical pressure or when xylem sap is pulled under tension. To unify solute and pressure effects, plant physiologists measure <span class="term">water potential (Ψ)</span> — the potential energy of water per unit volume relative to pure water, measured in <strong>kilopascals (kPa)</strong>.</p>
<ul>
<li><strong>Reference standard:</strong> by international convention, <strong>pure distilled water at 20 °C and standard atmospheric pressure (100 kPa / 1 atm) has Ψ = 0 kPa</strong>.</li>
<li><strong>Direction of movement:</strong> water always moves passively by osmosis from a region of <strong>higher (less negative) water potential</strong> to a region of <strong>lower (more negative) water potential</strong> down the water potential gradient, until water potentials equalise (dynamic equilibrium).</li>
<li>For example, water flows from Ψ = −150 kPa into a cell at Ψ = −450 kPa (because −150 &gt; −450), and from pure water (0 kPa) into a solution at −200 kPa.</li>
</ul>`,
          `<p>硬い細胞壁が押し返す圧力や道管液にかかる張力が働く場合には、浸透圧濃度だけでは水の動きを説明できません。溶質と圧力の両方の効果を統一して表すのが<span class="term">水ポテンシャル (water potential, Ψ)</span> であり、純水を基準とした単位体積あたりの水のポテンシャルエネルギーを <strong>キロパスカル (kPa)</strong> で表します。</p>
<ul>
<li><strong>基準値：</strong>国際的な規約により、<strong>20 °C・標準大気圧 (100 kPa / 1 atm) における純水の水ポテンシャルは Ψ = 0 kPa</strong> と定義されます。</li>
<li><strong>水の移動方向：</strong>水は常に、<strong>より高い（負が小さい）水ポテンシャル</strong>の領域から<strong>より低い（負が大きい）水ポテンシャル</strong>の領域へ、勾配を下って受動的に移動し、両者の Ψ が等しくなったところで動的平衡に達します。</li>
<li>例えば、水は Ψ = −150 kPa の領域から Ψ = −450 kPa の細胞内へ移動し（−150 ＞ −450 のため）、純水 (0 kPa) からは −200 kPa の溶液へ移動します。</li>
</ul>`,
          `<p>當堅韌的細胞壁施加機械反壓力，或木質部導管液處於拉力張力下時，單靠滲透濃度不足以預測水流方向。為整合溶質與壓力效應，我們使用<span class="term">水勢 (water potential, Ψ)</span>——即單位體積水相對於純水的勢能，單位為<strong>千帕斯卡 (kPa)</strong>。</p>
<ul>
<li><strong>國際標準參照：</strong>按約定，在 <strong>20 °C 及標準大氣壓 (100 kPa / 1 atm) 下的純蒸餾水定為 Ψ = 0 kPa</strong>。</li>
<li><strong>移動方向：</strong>水總是沿水勢梯度被動地由<strong>較高（負值較小）的水勢</strong>移向<strong>較低（負值較大）的水勢</strong>，直至兩者水勢相等達至動態平衡。</li>
<li>例如：水會從 Ψ = −150 kPa 流向 Ψ = −450 kPa 的細胞（因 −150 &gt; −450），或從純水 (0 kPa) 流向 −200 kPa 的溶液。</li>
</ul>`
        )
      },

      /* D2.3.10 (AHL) */
      {
        ref: "D2.3.10",
        ahl: true,
        widget: "water-potential",
        widgetOptions: { tab: 1 },
        heading: L(
          "Solute potential (Ψₛ) and pressure potential (Ψₚ) (AHL)",
          "浸透ポテンシャル (Ψₛ) と圧ポテンシャル (Ψₚ) (AHL)",
          "溶質勢 (Ψₛ) 與壓力勢 (Ψₚ) (AHL)"
        ),
        body: L(
          `<p>In walled plant cells and vascular tissues, total water potential equals the sum of two components:</p>
<p><strong>Ψ = Ψ<sub>s</sub> + Ψ<sub>p</sub></strong></p>
<ul>
<li><strong><span class="term">Solute potential (Ψ<sub>s</sub>)</span>:</strong> the reduction in water potential caused by dissolved solutes forming hydration shells. Adding solutes always lowers free water energy relative to pure water, so <strong>Ψ<sub>s</sub> is always ≤ 0 kPa</strong> (0 kPa for pure water; negative for all solutions; more concentrated = more negative).</li>
<li><strong><span class="term">Pressure potential (Ψ<sub>p</sub>)</span>:</strong> the physical hydrostatic pressure acting on water:
  <ul>
  <li>In an open beaker solution, there is no confining wall pressure, so <strong>Ψ<sub>p</sub> = 0 kPa</strong> and Ψ = Ψ<sub>s</sub>.</li>
  <li>Inside a <strong>turgid plant cell</strong>, the protoplast presses against the stretched cell wall, producing a <strong>positive pressure potential (Ψ<sub>p</sub> &gt; 0 kPa)</strong> that raises total Ψ towards equilibrium with the surroundings.</li>
  <li>At <strong>incipient plasmolysis</strong> (when the membrane just begins to pull away from the wall), wall pressure vanishes so <strong>Ψ<sub>p</sub> = 0 kPa</strong> and Ψ = Ψ<sub>s</sub>.</li>
  <li>Inside <strong>xylem vessels</strong> during transpiration pull (link to B3.2), cohesive water columns are pulled upward under suction tension, making <strong>Ψ<sub>p</sub> negative (Ψ<sub>p</sub> &lt; 0 kPa)</strong> and lowering total Ψ sharply so water flows from leaf cells into xylem and from soil into roots.</li>
  </ul>
</li>
</ul>` + `<p>Switch to Tab 2 of the interactive simulation below to adjust Ψ<sub>s</sub> and Ψ<sub>p</sub> and watch water potential equilibrium in real time.</p>`,
          `<p>細胞壁をもつ植物細胞や維管束組織では、全体の水ポテンシャルは次の2成分の和で表されます：</p>
<p><strong>Ψ = Ψ<sub>s</sub> + Ψ<sub>p</sub></strong></p>
<ul>
<li><strong><span class="term">浸透ポテンシャル／溶質ポテンシャル (solute potential, Ψ<sub>s</sub>)</span>：</strong>溶質が水和殻を形成することで自由水のエネルギーが下がる寄与です。溶質を加えると必ず純水よりエネルギーが下がるため、<strong>Ψ<sub>s</sub> は常に ≤ 0 kPa</strong> です（純水で 0 kPa、すべての溶液で負の値、濃いほど負が大きい）。</li>
<li><strong><span class="term">圧ポテンシャル (pressure potential, Ψ<sub>p</sub>)</span>：</strong>水にかかる物理的な静水圧による寄与です：
  <ul>
  <li>開放ビーカーの溶液では壁からの圧力がないため <strong>Ψ<sub>p</sub> = 0 kPa</strong>、よって Ψ = Ψ<sub>s</sub> です。</li>
  <li><strong>膨潤した植物細胞</strong>内では、原形質が引き伸ばされた細胞壁を押し返すため<strong>正の圧ポテンシャル (Ψ<sub>p</sub> &gt; 0 kPa)</strong> が生じ、総 Ψ を高めて周囲と平衡に達します。</li>
  <li><strong>限界原形質分離（初期原形質分離）</strong>の瞬間には細胞壁の圧力がゼロになり、<strong>Ψ<sub>p</sub> = 0 kPa</strong>（Ψ = Ψ<sub>s</sub>）となります。</li>
  <li>蒸散流が生じる<strong>道管 (xylem vessels)</strong> 内では、凝集力でつながった水柱が引っ張り張力を受けるため <strong>Ψ<sub>p</sub> が負 (Ψ<sub>p</sub> &lt; 0 kPa)</strong> となり、総 Ψ が大きく低下して根から葉への吸水・上昇を駆動します（B3.2 参照）。</li>
  </ul>
</li>
</ul>` + `<p>下のインタラクティブのタブ 2 に切り替え、Ψ<sub>s</sub> と Ψ<sub>p</sub> を調整して水ポテンシャル平衡がどのように成り立つか確認しましょう。</p>`,
          `<p>在具細胞壁的植物細胞及維管組織中，總水勢等於兩個分量之和：</p>
<p><strong>Ψ = Ψ<sub>s</sub> + Ψ<sub>p</sub></strong></p>
<ul>
<li><strong><span class="term">溶質勢 (solute potential, Ψ<sub>s</sub>)</span>：</strong>溶解溶質形成水合殼令自由水勢能下降的效應。加入溶質必定降低水勢，因此 <strong>Ψ<sub>s</sub> 恆 ≤ 0 kPa</strong>（純水為 0 kPa，所有溶液皆為負值，越濃則負值越大）。</li>
<li><strong><span class="term">壓力勢 (pressure potential, Ψ<sub>p</sub>)</span>：</strong>作用於水上的物理靜水壓力：
  <ul>
  <li>在開放燒杯的外界溶液中沒有壁壓，因此 <strong>Ψ<sub>p</sub> = 0 kPa</strong>，即 Ψ = Ψ<sub>s</sub>。</li>
  <li>在<strong>膨脹植物細胞</strong>內，細胞壁緊箍原生質體產生向內的膨壓，使 <strong>Ψ<sub>p</sub> &gt; 0 kPa</strong>（正值），提高總 Ψ 直至與外界平衡。</li>
  <li>在<strong>初始質壁分離 (incipient plasmolysis)</strong> 一刻，質膜剛開始脫離細胞壁，壁壓消失故 <strong>Ψ<sub>p</sub> = 0 kPa</strong>（Ψ = Ψ<sub>s</sub>）。</li>
  <li>在蒸騰拉力作用下的<strong>木質部導管 (xylem vessels)</strong> 內（連結 B3.2），內聚水柱承受負壓張力，故 <strong>Ψ<sub>p</sub> 為負值 (Ψ<sub>p</sub> &lt; 0 kPa)</strong>，大幅拉低總 Ψ 以把水分由土壤經根部拉上葉片。</li>
  </ul>
</li>
</ul>` + `<p>切換至下方互動模擬器的第 2 分頁，調整 Ψ<sub>s</sub> 與 Ψ<sub>p</sub> 觀察水勢平衡變化。</p>`
        ),
        deeper: L(
          `<p><strong>Quick reference for signs of Ψ, Ψ<sub>s</sub> and Ψ<sub>p</sub>:</strong></p>
<table>
<tr><th>System / state</th><th>Ψ<sub>s</sub> (kPa)</th><th>Ψ<sub>p</sub> (kPa)</th><th>Total Ψ = Ψ<sub>s</sub> + Ψ<sub>p</sub></th></tr>
<tr><td>Pure water (20 °C, 1 atm, open beaker)</td><td>0</td><td>0</td><td><strong>0 kPa</strong></td></tr>
<tr><td>Open sucrose / NaCl bathing solution</td><td>&lt; 0 (negative)</td><td>0</td><td><strong>= Ψ<sub>s</sub> (&lt; 0 kPa)</strong></td></tr>
<tr><td>Turgid plant cell (e.g. in hypotonic bath)</td><td>&lt; 0</td><td>&gt; 0 (positive turgor)</td><td>Less negative than Ψ<sub>s</sub>; up to 0 kPa in pure water</td></tr>
<tr><td>Cell at incipient plasmolysis (just flaccid)</td><td>&lt; 0</td><td><strong>0</strong></td><td><strong>= Ψ<sub>s</sub></strong> (plasmolysed cells also have Ψ<sub>p</sub> = 0)</td></tr>
<tr><td>Xylem vessel during active transpiration</td><td>Slightly &lt; 0 (dilute minerals)</td><td><strong>&lt; 0 (negative tension)</strong></td><td>Strongly negative (driven mainly by negative Ψ<sub>p</sub>)</td></tr>
</table>`,
          `<p><strong>Ψ・Ψ<sub>s</sub>・Ψ<sub>p</sub> の符号早見表：</strong></p>
<table>
<tr><th>系・状態</th><th>Ψ<sub>s</sub> (kPa)</th><th>Ψ<sub>p</sub> (kPa)</th><th>総水ポテンシャル Ψ = Ψ<sub>s</sub> + Ψ<sub>p</sub></th></tr>
<tr><td>純水（20 °C・1 atm・開放容器）</td><td>0</td><td>0</td><td><strong>0 kPa</strong></td></tr>
<tr><td>開放容器のスクロース／NaCl 外液</td><td>&lt; 0（負）</td><td>0</td><td><strong>= Ψ<sub>s</sub>（&lt; 0 kPa）</strong></td></tr>
<tr><td>膨潤した植物細胞（低張液中など）</td><td>&lt; 0</td><td>&gt; 0（正の膨圧）</td><td>Ψ<sub>s</sub> より高い（純水中では最大 0 kPa）</td></tr>
<tr><td>限界原形質分離状態の細胞</td><td>&lt; 0</td><td><strong>0</strong></td><td><strong>= Ψ<sub>s</sub></strong>（原形質分離した細胞も Ψ<sub>p</sub> = 0）</td></tr>
<tr><td>活発な蒸散中の道管内</td><td>わずかに &lt; 0（希薄な無機塩）</td><td><strong>&lt; 0（負の張力）</strong></td><td>強い負の値（主に負の Ψ<sub>p</sub> による）</td></tr>
</table>`,
          `<p><strong>Ψ、Ψ<sub>s</sub> 與 Ψ<sub>p</sub> 正負號速查表：</strong></p>
<table>
<tr><th>系統／狀態</th><th>Ψ<sub>s</sub> (kPa)</th><th>Ψ<sub>p</sub> (kPa)</th><th>總水勢 Ψ = Ψ<sub>s</sub> + Ψ<sub>p</sub></th></tr>
<tr><td>純水（20 °C、1 atm、開放容器）</td><td>0</td><td>0</td><td><strong>0 kPa</strong></td></tr>
<tr><td>開放容器中的蔗糖／NaCl 溶液</td><td>&lt; 0（負）</td><td>0</td><td><strong>= Ψ<sub>s</sub>（&lt; 0 kPa）</strong></td></tr>
<tr><td>膨脹植物細胞（置於低滲液）</td><td>&lt; 0</td><td>&gt; 0（正膨壓）</td><td>比 Ψ<sub>s</sub> 高（於純水中可達 0 kPa）</td></tr>
<tr><td>初始質壁分離細胞（剛好軟萎）</td><td>&lt; 0</td><td><strong>0</strong></td><td><strong>= Ψ<sub>s</sub></strong>（已質壁分離細胞同樣 Ψ<sub>p</sub> = 0）</td></tr>
<tr><td>蒸騰中的木質部導管</td><td>微負（稀礦物溶液）</td><td><strong>&lt; 0（負張力）</strong></td><td>顯著負值（主要由負 Ψ<sub>p</sub> 驅動）</td></tr>
</table>`
        )
      },

      /* D2.3.11 (AHL) */
      {
        ref: "D2.3.11",
        ahl: true,
        heading: L(
          "Quantitative water potential changes in plant tissue immersion (AHL)",
          "植物組織を溶液に浸した際の定量的な水ポテンシャル変化 (AHL)",
          "植物組織浸泡時水勢的定量變化 (AHL)"
        ),
        body: L(
          `<p>When a walled plant tissue (placed in a large volume of open bathing solution whose Ψ stays effectively constant) reaches equilibrium, the final water potential of the cells equals that of the bath (<strong>Ψ<sub>cell</sub> = Ψ<sub>bath</sub></strong>), achieved through coordinated shifts in Ψ<sub>s</sub> and Ψ<sub>p</sub>:</p>
<ul>
<li><strong>Immersed in a hypotonic solution (Ψ<sub>bath</sub> &gt; Ψ<sub>cell</sub>):</strong> water moves into the cell. As water enters, the cell swells slightly against the rigid cellulose wall: vacuolar solutes dilute slightly (making Ψ<sub>s</sub> slightly less negative), while <strong>pressure potential (Ψ<sub>p</sub>) increases sharply</strong> until Ψ<sub>s</sub> + Ψ<sub>p</sub> = Ψ<sub>bath</sub>.</li>
<li><strong>Immersed in a hypertonic solution (Ψ<sub>bath</sub> &lt; Ψ<sub>cell</sub>):</strong> water moves out of the cell. As cell volume shrinks, wall tension relaxes so <strong>Ψ<sub>p</sub> drops to 0 kPa</strong> at <span class="term">incipient plasmolysis</span>. Water continues leaving until loss of volume concentrates cell solutes enough that Ψ<sub>s</sub> falls to equal Ψ<sub>bath</sub> (giving Ψ<sub>cell</sub> = Ψ<sub>s</sub> + 0 = Ψ<sub>bath</sub>).</li>
<li><strong>Finding tissue Ψ<sub>s</sub> experimentally:</strong> when 50% of cells in a tissue sample show early plasmolysis under a microscope, the average cell is at incipient plasmolysis (Ψ<sub>p</sub> = 0 kPa), so the tissue's solute potential equals the external solution's water potential.</li>
</ul>`,
          `<p>植物組織を十分量の開放外液（外液の Ψ はほぼ一定とみなせる）に浸すと、平衡時には細胞の Ψ が外液と等しくなります (<strong>Ψ<sub>cell</sub> = Ψ<sub>bath</sub></strong>)。このとき細胞内の Ψ<sub>s</sub> と Ψ<sub>p</sub> は次のように変化します。</p>
<ul>
<li><strong>低張液に浸したとき (Ψ<sub>bath</sub> ＞ Ψ<sub>cell</sub>)：</strong>水が細胞内へ流入します。硬い細胞壁に押し戻されながらわずかに膨張するため、液胞の溶質はわずかに薄まり（Ψ<sub>s</sub> の負がわずかに小さくなる）、同時に <strong>圧ポテンシャル (Ψ<sub>p</sub>) が大きく上昇</strong>して Ψ<sub>s</sub> + Ψ<sub>p</sub> = Ψ<sub>bath</sub> で釣り合います。</li>
<li><strong>高張液に浸したとき (Ψ<sub>bath</sub> ＜ Ψ<sub>cell</sub>)：</strong>水が細胞外へ流出します。細胞壁の張りが緩んで<span class="term">限界原形質分離 (incipient plasmolysis)</span> で <strong>Ψ<sub>p</sub> = 0 kPa</strong> に落ち、その後も水が抜けて溶質が濃縮されることで Ψ<sub>s</sub> が低下し、Ψ<sub>cell</sub> = Ψ<sub>s</sub> + 0 = Ψ<sub>bath</sub> で平衡に達します。</li>
<li><strong>組織の Ψ<sub>s</sub> の実験的測定：</strong>顕微鏡下で組織中の約 50% の細胞に初期の原形質分離が見られる外液濃度は平均的な限界原形質分離点（Ψ<sub>p</sub> = 0）にあたるため、その外液の水ポテンシャルから細胞の Ψ<sub>s</sub> を求められます。</li>
</ul>`,
          `<p>把具細胞壁的植物組織放進大量開放外液（可視為外液 Ψ 維持不變）後，達至平衡時細胞水勢等於外液水勢 (<strong>Ψ<sub>cell</sub> = Ψ<sub>bath</sub></strong>)，這由 Ψ<sub>s</sub> 與 Ψ<sub>p</sub> 的協同變化達成：</p>
<ul>
<li><strong>浸泡在低滲液中 (Ψ<sub>bath</sub> &gt; Ψ<sub>cell</sub>)：</strong>水流入細胞。原生質體頂向堅硬細胞壁微幅膨脹，液胞溶質略為稀釋（Ψ<sub>s</sub> 負值微減），同時<strong>壓力勢 (Ψ<sub>p</sub>) 顯著上升</strong>，直至 Ψ<sub>s</sub> + Ψ<sub>p</sub> = Ψ<sub>bath</sub>。</li>
<li><strong>浸泡在高滲液中 (Ψ<sub>bath</sub> &lt; Ψ<sub>cell</sub>)：</strong>水流出細胞。壁壓消失並於<span class="term">初始質壁分離</span>處降至 <strong>Ψ<sub>p</sub> = 0 kPa</strong>；水分繼續流失使液胞溶質濃縮、Ψ<sub>s</sub> 變得更負，直至 Ψ<sub>cell</sub> = Ψ<sub>s</sub> + 0 = Ψ<sub>bath</sub>。</li>
<li><strong>實驗測定組織 Ψ<sub>s</sub>：</strong>顯微鏡下觀察到樣本中 50% 細胞剛出現質壁分離時，平均細胞正處於初始質壁分離點（Ψ<sub>p</sub> = 0 kPa），此時外液的水勢即等於組織的溶質勢。</li>
</ul>`
        ),
        deeper: L(
          `<p><strong>Worked numerical problem using Ψ = Ψ<sub>s</sub> + Ψ<sub>p</sub>:</strong> A potato cell initially has Ψ<sub>s</sub> = −650 kPa and Ψ<sub>p</sub> = +250 kPa.</p>
<ol>
<li><strong>Initial total water potential:</strong> Ψ<sub>cell</sub> = −650 + 250 = <strong>−400 kPa</strong>.</li>
<li><strong>Placed in pure water (Ψ<sub>bath</sub> = 0 kPa):</strong> since 0 &gt; −400, water enters. The cell wall limits volume increase so Ψ<sub>s</sub> dilutes only slightly (e.g. to −600 kPa) while Ψ<sub>p</sub> rises to <strong>+600 kPa</strong>, reaching equilibrium at Ψ<sub>cell</sub> = −600 + 600 = <strong>0 kPa</strong>.</li>
<li><strong>Placed in hypertonic sucrose (Ψ<sub>s</sub> = −900 kPa, Ψ<sub>p</sub> = 0 kPa → Ψ<sub>bath</sub> = −900 kPa):</strong> since −400 &gt; −900, water leaves. Ψ<sub>p</sub> falls to 0 kPa and water keeps leaving until cell solutes concentrate so Ψ<sub>s</sub> = <strong>−900 kPa</strong>, giving equilibrium Ψ<sub>cell</sub> = −900 + 0 = <strong>−900 kPa</strong> (plasmolysed).</li>
</ol>`,
          `<p><strong>Ψ = Ψ<sub>s</sub> + Ψ<sub>p</sub> を使った計算例：</strong>あるジャガイモ細胞の初期状態が Ψ<sub>s</sub> = −650 kPa、Ψ<sub>p</sub> = +250 kPa とする。</p>
<ol>
<li><strong>初期の総水ポテンシャル：</strong>Ψ<sub>cell</sub> = −650 + 250 = <strong>−400 kPa</strong>。</li>
<li><strong>純水（Ψ<sub>bath</sub> = 0 kPa）に入れた場合：</strong>0 ＞ −400 なので水が流入する。細胞壁により体積増はわずかなため Ψ<sub>s</sub> は少し薄まる程度（例：−600 kPa）だが Ψ<sub>p</sub> は <strong>+600 kPa</strong> まで上昇し、Ψ<sub>cell</sub> = −600 + 600 = <strong>0 kPa</strong> で平衡となる。</li>
<li><strong>高張スクロース液（Ψ<sub>s</sub> = −900 kPa、Ψ<sub>p</sub> = 0 → Ψ<sub>bath</sub> = −900 kPa）に入れた場合：</strong>−400 ＞ −900 なので水が流出する。Ψ<sub>p</sub> は 0 kPa に下がり（原形質分離）、さらに濃縮が進んで Ψ<sub>s</sub> = <strong>−900 kPa</strong> に達したとき Ψ<sub>cell</sub> = −900 + 0 = <strong>−900 kPa</strong> で平衡となる。</li>
</ol>`,
          `<p><strong>運用 Ψ = Ψ<sub>s</sub> + Ψ<sub>p</sub> 計算示範：</strong>假設某馬鈴薯細胞初始為 Ψ<sub>s</sub> = −650 kPa、Ψ<sub>p</sub> = +250 kPa。</p>
<ol>
<li><strong>初始總水勢：</strong>Ψ<sub>cell</sub> = −650 + 250 = <strong>−400 kPa</strong>。</li>
<li><strong>置於純水 (Ψ<sub>bath</sub> = 0 kPa)：</strong>因 0 &gt; −400，水進入細胞。堅韌細胞壁限制體積大幅膨脹，故 Ψ<sub>s</sub> 僅略微稀釋（例如升至 −600 kPa），而 Ψ<sub>p</sub> 急升至 <strong>+600 kPa</strong>，最終於 Ψ<sub>cell</sub> = −600 + 600 = <strong>0 kPa</strong> 達平衡。</li>
<li><strong>置於高滲蔗糖溶液 (Ψ<sub>s</sub> = −900 kPa，Ψ<sub>p</sub> = 0 kPa → Ψ<sub>bath</sub> = −900 kPa)：</strong>因 −400 &gt; −900，水流出細胞。Ψ<sub>p</sub> 降至 0 kPa 並發生質壁分離，水分繼續流出令溶質濃縮至 Ψ<sub>s</sub> = <strong>−900 kPa</strong>，最終於 Ψ<sub>cell</sub> = −900 + 0 = <strong>−900 kPa</strong> 達平衡。</li>
</ol>`
        ),
        examTip: L(
          "Remember that for any open bathing solution in a beaker, <strong>Ψ<sub>p</sub> = 0 kPa</strong>, so the bath's total water potential equals its solute potential (Ψ = Ψ<sub>s</sub>). Inside a walled cell, however, you must include Ψ<sub>p</sub>.",
          "ビーカー内の開放外液では <strong>Ψ<sub>p</sub> = 0 kPa</strong> なので Ψ = Ψ<sub>s</sub> となりますが、細胞壁のある細胞内では必ず Ψ<sub>p</sub> を足すのを忘れないでください。",
          "緊記在開放燒杯溶液中 <strong>Ψ<sub>p</sub> = 0 kPa</strong>，故外液水勢即等於其溶質勢 (Ψ = Ψ<sub>s</sub>)；但在具細胞壁的植物細胞內必須加上 Ψ<sub>p</sub>。"
        )
      }
    ],

    natureOfScience: [
      L(
        "<strong>Quantitative precision and error analysis in osmosis investigations:</strong> Plotting percentage change in mass against bathing concentration, drawing a line of best fit to interpolate the 0% isotonic point, and displaying standard deviation or range error bars across replicate potato cores allow students to evaluate random error and experimental uncertainty objectively.",
        "<strong>浸透実験における定量精度と誤差評価：</strong>浸漬濃度に対する質量変化率をプロットし、近似線から 0% の等張点を内挿し、反復切片の標準偏差や範囲のエラーバーを示すことで、偶然誤差や測定の不確かさを客観的に評価できます。",
        "<strong>滲透實驗中的定量準確度與誤差分析：</strong>把質量百分比變化對溶液濃度作圖、繪出最佳擬合線內插求取 0% 等滲點，並以多個重複組織條的標準差或全距繪製誤差棒，能客觀評估隨機誤差與實驗不確定度。"
      ),
      L(
        "<strong>Standardised reference conventions in biophysics:</strong> Defining pure distilled water at 20 °C and 100 kPa (1 atm) as Ψ = 0 kPa creates an internationally agreed reference scale in kilopascals so water potentials across laboratories, soil–plant systems and medical fluids can be compared consistently.",
        "<strong>生物物理学における標準基準の規約：</strong>20 °C・100 kPa (1 atm) の純水を Ψ = 0 kPa と定義することで、研究室や土壌–植物系、医療用溶液の間で水ポテンシャルを一貫して比較できる国際基準が確立されています。",
        "<strong>生物物理學中的國際標準參照約定：</strong>將 20 °C 及 100 kPa（1 atm）下的純蒸餾水定義為 Ψ = 0 kPa，建立以千帕斯卡為單位的國際統一尺度，使全球實驗室、土壤–植物系統與醫學液體的水勢數據皆可一致比較。"
      )
    ],

    keyTerms: [
      {
        term: L("solvation", "溶媒和", "溶劑化"),
        def: L(
          "Interaction of solvent molecules (such as polar water) around dissolved solute ions or molecules to form a stabilising shell.",
          "溶解したイオンや極性分子の周囲を溶媒分子（極性をもつ水など）が取り囲んで安定な層をつくる相互作用。",
          "溶劑分子（如極性水分子）圍繞溶解的離子或分子並與之相互作用形成穩定外殼的過程。"
        ),
        ahl: false
      },
      {
        term: L("hydration shell", "水和殻", "水合殼"),
        def: L(
          "Layer of oriented polar water molecules surrounding a dissolved ion or polar molecule via electrostatic attractions or hydrogen bonds.",
          "溶けたイオンや極性分子を静電引力や水素結合によって一定の向きで取り囲む水分子の層。",
          "藉靜電吸引或氫鍵定向包圍溶解離子或極性分子的水分子外層。"
        ),
        ahl: false
      },
      {
        term: L("osmolarity", "浸透圧濃度", "滲透濃度"),
        def: L(
          "Total concentration of osmotically active dissolved solute particles per unit volume of solution (mol dm⁻³ or Osm dm⁻³).",
          "溶液の単位体積あたりに含まれる浸透圧的に活性な溶質粒子の総濃度（mol dm⁻³ または Osm dm⁻³）。",
          "每單位體積溶液中具滲透活性的溶解溶質微粒總濃度（mol dm⁻³ 或 Osm dm⁻³）。"
        ),
        ahl: false
      },
      {
        term: L("osmosis", "浸透", "滲透作用"),
        def: L(
          "Passive net movement of water molecules across a partially permeable membrane from a region of lower solute concentration to higher solute concentration.",
          "半透膜を介して、溶質濃度の低い側から高い側へ向かう水分子の受動的な正味の移動。",
          "水分子穿過半透膜，從溶質濃度較低區被動淨移向溶質濃度較高區的過程。"
        ),
        ahl: false
      },
      {
        term: L("hypotonic", "低張", "低滲"),
        def: L(
          "Describing a solution with a lower solute concentration (osmolarity) than the inside of a cell, causing net water entry.",
          "細胞内より溶質濃度（浸透圧濃度）が低く、細胞内へ正味の水流入を引き起こす溶液。",
          "溶質濃度（滲透濃度）低於細胞內部的溶液，導致水淨進入細胞。"
        ),
        ahl: false
      },
      {
        term: L("isotonic", "等張", "等滲"),
        def: L(
          "Describing a solution with the same osmolarity as the inside of a cell, producing dynamic equilibrium with zero net water movement.",
          "細胞内と同じ浸透圧濃度をもち、正味の水移動がゼロの動的平衡状態をもたらす溶液。",
          "滲透濃度與細胞內部相等的溶液，令水呈零淨移動的動態平衡。"
        ),
        ahl: false
      },
      {
        term: L("hypertonic", "高張", "高滲"),
        def: L(
          "Describing a solution with a higher solute concentration (osmolarity) than the inside of a cell, causing net water loss.",
          "細胞内より溶質濃度（浸透圧濃度）が高く、細胞外へ正味の水流出を引き起こす溶液。",
          "溶質濃度（滲透濃度）高於細胞內部的溶液，導致水淨流出細胞。"
        ),
        ahl: false
      },
      {
        term: L("dynamic equilibrium", "動的平衡", "動態平衡"),
        def: L(
          "State in an isotonic system where water molecules cross the membrane at equal rates in both directions, giving zero net change.",
          "等張状態で水分子が膜の両方向へ等しい速度で通過し続け、正味の変化がゼロとなる状態。",
          "在等滲系統中水分子以相等速率雙向穿膜而使淨變化為零的狀態。"
        ),
        ahl: false
      },
      {
        term: L("lysis", "溶血（細胞溶解）", "溶胞"),
        def: L(
          "Bursting of a wall-less cell (such as a red blood cell) caused by excessive osmotic water entry in a hypotonic solution.",
          "低張液中で過剰な水が流入することによって、細胞壁のない細胞（赤血球など）が破裂すること。",
          "無細胞壁細胞（如紅血球）在低滲液中因水分過量滲入而脹破的現象。"
        ),
        ahl: false
      },
      {
        term: L("crenation", "収縮（しわ縮み）", "皺縮"),
        def: L(
          "Shrivelling of a wall-less animal cell into a notched/wrinkled shape due to osmotic water loss in a hypertonic solution.",
          "高張液中で水が失われることにより、細胞壁のない動物細胞がしわ状に縮むこと。",
          "無細胞壁動物細胞在高滲液中因失水而萎縮起皺的現象。"
        ),
        ahl: false
      },
      {
        term: L("contractile vacuole", "収縮胞", "伸縮泡"),
        def: L(
          "ATP-powered organelle in freshwater protists lacking cell walls (e.g. Paramecium) that collects and expels excess incoming water to prevent lysis.",
          "細胞壁のない淡水性原生生物（ゾウリムシなど）が、浸透流入した余分な水を ATP を使って排出し破裂を防ぐ細胞小器官。",
          "無細胞壁淡水原生生物（如草履蟲）中藉 ATP 收集並排出過多滲入水分以防爆裂的細胞器。"
        ),
        ahl: false
      },
      {
        term: L("turgor pressure", "膨圧", "膨壓"),
        def: L(
          "Hydrostatic pressure generated inside a walled cell as water enters by osmosis and pushes the protoplast against the strong cell wall.",
          "細胞壁をもつ細胞に水が浸透して原形質が細胞壁を押し広げるときに生じる内部の静水圧。",
          "水分滲入具細胞壁的細胞後，原生質體向外頂壓堅韌細胞壁所產生的靜水壓力。"
        ),
        ahl: false
      },
      {
        term: L("plasmolysis", "原形質分離", "質壁分離"),
        def: L(
          "Retraction of a walled plant cell's plasma membrane away from the cell wall when water leaves the cell in a hypertonic solution.",
          "高張液中で細胞から水が失われ、植物細胞の細胞膜が細胞壁から引き剥がれる現象。",
          "植物細胞在高滲液中失水縮小，導致質膜從細胞壁內側脫離縮開的現象。"
        ),
        ahl: false
      },
      {
        term: L("normal saline", "生理食塩水", "生理鹽水"),
        def: L(
          "Sterile ~0.9% NaCl (~300 mOsm L⁻¹) solution isotonic to human blood plasma, used for IV drips, organ preservation and wound/eye rinsing.",
          "ヒト血漿と等張な滅菌約 0.9% NaCl（約 300 mOsm L⁻¹）水溶液。点滴、移植臓器保存、洗浄に用いられる。",
          "與人類血漿等滲的無菌約 0.9% NaCl（約 300 mOsm L⁻¹）溶液，用於靜脈輸液、保存器官及清洗傷口或眼睛。"
        ),
        ahl: false
      },
      {
        term: L("water potential (Ψ)", "水ポテンシャル (Ψ)", "水勢 (Ψ)"),
        def: L(
          "Potential energy of water per unit volume (kPa) relative to pure water at 20 °C and 1 atm (0 kPa); water flows from higher to lower Ψ.",
          "20 °C・1 atm の純水 (0 kPa) を基準とした単位体積あたりの水のエネルギー (kPa)。水は高い Ψ から低い Ψ へ流れる。",
          "相對於 20 °C 與 1 atm 純水 (0 kPa) 的單位體積水勢能 (kPa)；水從高 Ψ 流向低 Ψ。"
        ),
        ahl: true
      },
      {
        term: L("solute potential (Ψₛ)", "浸透ポテンシャル (Ψₛ)", "溶質勢 (Ψₛ)"),
        def: L(
          "Component of water potential due to dissolved solutes; always ≤ 0 kPa because solutes reduce free water potential energy.",
          "溶質による水ポテンシャルへの寄与。溶質は自由水のエネルギーを下げるため常に ≤ 0 kPa である。",
          "由溶解溶質引起的水勢分量；因溶質降低自由水勢能，故恆 ≤ 0 kPa。"
        ),
        ahl: true
      },
      {
        term: L("pressure potential (Ψₚ)", "圧ポテンシャル (Ψₚ)", "壓力勢 (Ψₚ)"),
        def: L(
          "Component of water potential due to physical pressure; positive in turgid walled cells and negative (tension) in xylem vessels.",
          "物理的圧力による水ポテンシャルへの寄与。膨潤植物細胞では正、蒸散中の道管では負（張力）となる。",
          "由物理壓力引起的水勢分量；於膨脹有壁細胞中為正值，於木質部導管中呈負值（張力）。"
        ),
        ahl: true
      },
      {
        term: L("incipient plasmolysis", "限界原形質分離", "初始質壁分離"),
        def: L(
          "Point at which a walled plant cell loses all turgor pressure (Ψₚ = 0 kPa) and the plasma membrane is just about to pull away from the cell wall.",
          "植物細胞が膨圧を完全に失い (Ψₚ = 0 kPa)、細胞膜が細胞壁から離れ始める臨界状態。",
          "有壁植物細胞剛好失去全部膨壓 (Ψₚ = 0 kPa)、質膜即將從細胞壁脫離的臨界狀態。"
        ),
        ahl: true
      }
    ],

    misconceptions: [
      {
        wrong: L(
          "At isotonic equilibrium, water molecules completely stop crossing the plasma membrane.",
          "等張平衡に達すると、水分子は細胞膜をまったく通過しなくなる。",
          "達到等滲平衡時，水分子會完全停止穿過質膜。"
        ),
        right: L(
          "Osmosis reaches <strong>dynamic equilibrium</strong>: water molecules keep diffusing across the membrane in both directions at equal rates, so the <em>net</em> movement is zero.",
          "浸透は<strong>動的平衡</strong>に達します。水分子は両方向へ同じ速度で通過し続けており、<em>正味の</em>移動がゼロになるだけです。",
          "滲透達到的是<strong>動態平衡</strong>：水分子仍以相等速率雙向穿過質膜，只是<em>淨移動</em>為零。"
        ),
        ahl: false
      },
      {
        wrong: L(
          "Plant cell walls are partially permeable and act as the osmotic barrier that keeps solutes out.",
          "植物の細胞壁は半透性であり、溶質の通過を止める浸透障壁として働く。",
          "植物細胞壁是半透膜，能阻擋溶質進入細胞。"
        ),
        right: L(
          "The cellulose cell wall is <strong>freely permeable</strong> to water and small solutes; it is the <strong>plasma membrane</strong> (and tonoplast) inside the wall that is partially permeable.",
          "セルロース細胞壁は水や低分子溶質を自由に通過させる<strong>自由透過性</strong>です。半透性をもつのはその内側にある<strong>細胞膜</strong>（および液胞膜）です。",
          "纖維素細胞壁對水和細小溶質是<strong>全透（自由透過）</strong>的；真正作為半透屏障的是細胞壁內側的<strong>質膜</strong>（及液胞膜）。"
        ),
        ahl: false
      },
      {
        wrong: L(
          "Red blood cells undergo plasmolysis when placed in a concentrated salt solution.",
          "赤血球を濃い食塩水に入れると原形質分離を起こす。",
          "紅血球放入濃鹽水中會發生質壁分離。"
        ),
        right: L(
          "Only cells with a <strong>cell wall</strong> (plants, fungi, algae) undergo plasmolysis. Wall-less animal cells shrink into wrinkled shapes called <strong>crenation</strong>.",
          "原形質分離が起こるのは<strong>細胞壁をもつ細胞</strong>だけです。細胞壁のない動物細胞は全体が縮む<strong>収縮（しわ縮み, crenation）</strong>を起こします。",
          "只有具<strong>細胞壁</strong>的細胞才能發生質壁分離（質膜脫離細胞壁）；無細胞壁的動物細胞在濃鹽水中發生的是<strong>皺縮 (crenation)</strong>。"
        ),
        ahl: false
      },
      {
        wrong: L(
          "Water moves from −600 kPa to −200 kPa because 600 is a bigger number than 200.",
          "600 は 200 より数値が大きいので、水は −600 kPa から −200 kPa へ移動する。",
          "水會從 −600 kPa 流向 −200 kPa，因為 600 比 200 大。"
        ),
        right: L(
          "Remember the negative signs: −200 kPa is <strong>higher (less negative)</strong> than −600 kPa, so water flows from <strong>−200 kPa → −600 kPa</strong>.",
          "負号に注意しましょう。−200 kPa は −600 kPa より<strong>高い（負が小さい）</strong>ため、水は <strong>−200 kPa → −600 kPa</strong> へ移動します。",
          "切勿忽略負號：−200 kPa 比 −600 kPa <strong>高（負值較小）</strong>，所以水會由 <strong>−200 kPa 流向 −600 kPa</strong>。"
        ),
        ahl: true
      },
      {
        wrong: L(
          "Pressure potential (Ψₚ) is always zero or positive inside plant cells and tissues.",
          "植物の細胞や組織において、圧ポテンシャル (Ψₚ) は常に 0 以上である。",
          "在植物細胞和組織內，壓力勢 (Ψₚ) 總是零或正值。"
        ),
        right: L(
          "While Ψₚ is positive in turgid walled cells and zero at incipient plasmolysis, during transpiration <strong>xylem vessels experience pulling tension</strong>, giving a <strong>negative pressure potential (Ψₚ &lt; 0 kPa)</strong>.",
          "膨潤細胞では正、限界原形質分離では 0 ですが、蒸散時の<strong>道管内では負の張力</strong>が働くため<strong>負の圧ポテンシャル (Ψₚ &lt; 0 kPa)</strong> になります。",
          "膨脹細胞內 Ψₚ 為正值、初始質壁分離時為零，但蒸騰作用時<strong>木質部導管內承受拉力張力</strong>，會出現<strong>負壓力勢 (Ψₚ &lt; 0 kPa)</strong>。"
        ),
        ahl: true
      }
    ],

    beyondSyllabus: [
      L(
        "You do not need to calculate solute potential using the thermodynamic equation Ψ<sub>s</sub> = −<em>iCRT</em> or convert water potential into osmotic pressure in atmospheres or bars.",
        "熱力学式 Ψ<sub>s</sub> = −<em>iCRT</em> を用いた浸透ポテンシャルの計算や、気圧・バール単位への換算は不要です。",
        "你不需要使用熱力學公式 Ψ<sub>s</sub> = −<em>iCRT</em> 計算溶質勢，也不用把水勢換算成大氣壓或巴 (bars)。"
      ),
      L(
        "You do not need to include matric potential (Ψ<sub>m</sub>) in the water potential equation — IB Biology uses only Ψ = Ψ<sub>s</sub> + Ψ<sub>p</sub>.",
        "マトリックポテンシャル (Ψ<sub>m</sub>) を式に含める必要はありません。IB 生物では Ψ = Ψ<sub>s</sub> + Ψ<sub>p</sub> のみを用います。",
        "你不需要在水勢方程中加入襯質勢 (Ψ<sub>m</sub>)——IB 生物只使用 Ψ = Ψ<sub>s</sub> + Ψ<sub>p</sub>。"
      ),
      L(
        "You do not need to memorise the amino-acid selectivity filter structure (NPA motifs) of aquaporin channels beyond knowing aquaporins accelerate passive osmosis.",
        "アクアポリンの選択性フィルターのアミノ酸モチーフ (NPA) の詳細は不要です（受動的な浸透を速めるチャネルであることを押さえれば十分です）。",
        "除了知道水通道蛋白能加快被動滲透外，你不需要背誦其孔道胺基酸選擇性結構（如 NPA 基序）。"
      ),
      L(
        "You do not need to learn the detailed molecular structure of cell-wall pectin/hemicellulose cross-links or osmometer instrumentation beyond standard tissue immersion investigations.",
        "細胞壁ペクチン等の詳細な化学架橋構造や専門的な浸透圧計の装置構造は範囲外です。",
        "除標準植物組織浸泡實驗外，你不需要學習細胞壁果膠交聯細節或專用滲壓計的構造。"
      ),
      L(
        "You do not need to memorise exact osmolarities of kidney medulla zones under D2.3 (covered quantitatively as needed under D3.3 Homeostasis).",
        "腎髄質各領域の正確な浸透圧濃度値の暗記は D2.3 の範囲外です（D3.3 恒常性で扱います）。",
        "你不需要在 D2.3 記誦腎髓質各區的確切滲透濃度（相關調節見 D3.3 體內平衡）。"
      )
    ],

    links: [
      {
        to: "A1.1",
        why: L(
          "Polarity of water molecules and hydrogen bonding explain how hydration shells form around hydrophilic ions and polar molecules during solvation.",
          "水分子の極性と水素結合が、親水性イオンや極性分子の周囲に水和殻が形成される溶媒和の仕組みを説明する。",
          "水分子的極性與氫鍵解釋了溶劑化過程中親水離子與極性分子周圍如何形成水合殼。"
        )
      },
      {
        to: "B2.1",
        why: L(
          "The partially permeable plasma membrane and aquaporin channels regulate passive osmosis without ATP.",
          "半透性の細胞膜とアクアポリンチャネルが、ATP を使わない受動的な浸透を可能にする。",
          "半透質膜與水通道蛋白在不消耗 ATP 下促成被動滲透作用。"
        )
      },
      {
        to: "B2.2",
        why: L(
          "The central vacuole in plant cells stores solutes that set Ψₛ and expand during turgor, while contractile vacuoles in freshwater protists expel excess osmotic water.",
          "植物細胞の中央液胞は Ψₛ を決める溶質を蓄えて膨圧発生に関わり、淡水原生生物の収縮胞は浸透流入した水を排出する。",
          "植物中央液胞儲存決定 Ψₛ 的溶質並於膨脹時擴張，而淡水原生生物的伸縮泡則負責排出多餘滲入水分。"
        )
      },
      {
        to: "B3.2",
        why: L(
          "Cohesion–tension transpiration pull generates negative pressure potential (Ψₚ < 0 kPa) in xylem vessels, lowering xylem water potential to draw water from soil to leaves.",
          "凝集力–張力説による蒸散流が道管内に負の圧ポテンシャル (Ψₚ < 0 kPa) を生み、土壌から葉への吸水・上昇を駆動する。",
          "內聚力–張力蒸騰拉力在木質部導管內產生負壓力勢 (Ψₚ < 0 kPa)，拉低導管水勢以把水分從土壤吸升至葉片。"
        )
      },
      {
        to: "D3.3",
        why: L(
          "Human kidneys and ADH-regulated aquaporins control blood osmolarity (~300 mOsm L⁻¹) so red blood cells and tissue cells avoid osmotic lysis or crenation.",
          "ヒトの腎臓と ADH によるアクアポリン調節が血液浸透圧濃度（約 300 mOsm L⁻¹）を保ち、赤血球や組織細胞の溶血・収縮を防いでいる。",
          "人類腎臟與抗利尿激素調節的水通道蛋白維持血液滲透濃度（約 300 mOsm L⁻¹），保護紅血球與組織細胞免受溶胞或皺縮。"
        )
      }
    ],

    questions: [
      /* Q01: SL MCQ (diff 1) */
      {
        id: "d2-3-q01",
        type: "mcq",
        ahl: false,
        difficulty: 1,
        ref: "D2.3.1",
        paper: "1A",
        stem: L(
          "When sodium chloride (NaCl) dissolves in water, how do water molecules arrange around a chloride anion (Cl⁻)?",
          "塩化ナトリウム (NaCl) が水に溶けるとき、塩化物イオン (Cl⁻) の周りに水分子はどのように配列するか。",
          "當氯化鈉 (NaCl) 溶於水時，水分子如何圍繞氯陰離子 (Cl⁻) 排列？"
        ),
        options: [
          L(
            "Partial positive (δ⁺) hydrogen atoms of water face inward towards the Cl⁻ ion to form a hydration shell.",
            "水分子の部分正電荷 (δ⁺) を帯びた水素原子が Cl⁻ イオン側を向いて水和殻をつくる。",
            "水分子帶部分正電荷 (δ⁺) 的氫原子朝內面向 Cl⁻ 離子形成水合殼。"
          ),
          L(
            "Partial negative (δ⁻) oxygen atoms of water face inward towards the Cl⁻ ion.",
            "水分子の部分負電荷 (δ⁻) を帯びた酸素原子が Cl⁻ イオン側を向く。",
            "水分子帶部分負電荷 (δ⁻) 的氧原子朝內面向 Cl⁻ 離子。"
          ),
          L(
            "Water molecules form covalent peptide bonds with Cl⁻ ions to neutralise charge.",
            "水分子は Cl⁻ イオンと共有結合（ペプチド結合）をつくって電荷を中和する。",
            "水分子與 Cl⁻ 離子形成共價肽鍵以中和電荷。"
          ),
          L(
            "Chloride ions are hydrophobic and repel water molecules so no hydration shell forms.",
            "塩化物イオンは疎水性であるため水分子をはじき、水和殻は形成されない。",
            "氯離子屬疏水性，會排斥水分子而不會形成水合殼。"
          )
        ],
        answer: 0,
        explanation: L(
          "Opposite charges attract: the δ⁺ hydrogens of polar water molecules orient towards negatively charged Cl⁻ anions, whereas δ⁻ oxygens orient towards Na⁺ cations, creating hydration shells that lower free water freedom. B reverses the poles; C and D are factually wrong.",
          "異符号の電荷どうしが引き合うため、陰イオンである Cl⁻ には水分子の δ⁺ 水素原子が向き合い水和殻を形成します（Na⁺ には δ⁻ 酸素原子が向きます）。B は向きが逆、C・D は誤りです。",
          "異性電荷相吸：極性水分子帶 δ⁺ 的氫原子會朝向帶負電的 Cl⁻ 陰離子（帶 δ⁻ 的氧原子則朝向 Na⁺ 陽離子），形成水合殼。B 把極性顛倒，C 與 D 均誤。"
        )
      },

      /* Q02: SL MCQ (diff 1) */
      {
        id: "d2-3-q02",
        type: "mcq",
        ahl: false,
        difficulty: 1,
        ref: "D2.3.3",
        paper: "1A",
        stem: L(
          "Which statement accurately describes water movement when a plant tissue cylinder is placed in an isotonic sucrose solution?",
          "植物組織片を等張のスクロース溶液に浸したときの水の移動を正しく述べているのはどれか。",
          "下列哪項準確描述植物組織條置於等滲蔗糖溶液時的水分移動？"
        ),
        options: [
          L(
            "Water molecules continue to cross the plasma membranes in both directions at equal rates, resulting in zero net movement.",
            "水分子は細胞膜を両方向へ等しい速さで通過し続け、正味の移動はゼロになる。",
            "水分子繼續以相等速率雙向穿過質膜，淨移動為零。"
          ),
          L(
            "All movement of water across the plasma membranes stops completely.",
            "細胞膜を通過する水の移動は完全に停止する。",
            "水分子穿過質膜的一切移動完全停止。"
          ),
          L(
            "Sucrose molecules are actively pumped into the vacuole until the cell bursts.",
            "細胞が破裂するまでスクロース分子が液胞へ能動輸送される。",
            "蔗糖分子被主動泵入液胞直至細胞爆裂。"
          ),
          L(
            "Water moves only outward from the vacuole because the cell wall is impermeable to sucrose.",
            "細胞壁がスクロースを通さないため、水は液胞から外側へのみ移動する。",
            "由於細胞壁不透蔗糖，水只會從液胞向外流出。"
          )
        ],
        answer: 0,
        explanation: L(
          "Isotonic equilibrium is a dynamic equilibrium: random kinetic motion causes water molecules to cross the partially permeable membrane equally in both directions, giving zero net change in mass or volume. B is a classic misconception; C and D are incorrect (the cell wall is freely permeable).",
          "等張平衡は動的平衡であり、ランダムな熱運動により水分子は半透膜を両方向へ等速度で出入りし続けるため正味の変化がゼロになります。B は典型的な誤解、C・D も誤りです。",
          "等滲平衡屬動態平衡：水分子仍隨機以相等速率雙向穿過半透膜，使淨移動為零。B 是常見誤解；C 和 D 均不正確（細胞壁為全透）。"
        )
      },

      /* Q03: SL MULTI (diff 2) */
      {
        id: "d2-3-q03",
        type: "multi",
        ahl: false,
        difficulty: 2,
        ref: "D2.3.5–7",
        paper: "1A",
        stem: L(
          "Select ALL statements that correctly describe the osmotic behaviour of animal cells, freshwater protists, and walled plant cells.",
          "動物細胞・淡水原生生物・細胞壁をもつ植物細胞の浸透挙動について正しい記述をすべて選べ。",
          "選出所有正確描述動物細胞、淡水原生生物及具細胞壁植物細胞滲透行為的陳述。"
        ),
        options: [
          L(
            "Red blood cells placed in distilled water undergo lysis because they lack a cell wall to resist internal pressure.",
            "蒸留水に入れた赤血球は、内圧に抗する細胞壁がないため溶血（破裂）を起こす。",
            "置於蒸餾水中的紅血球因缺乏抵擋內壓的細胞壁而發生溶胞破裂。"
          ),
          L(
            "Paramecium survives in hypotonic pond water by using contractile vacuoles to expel excess water.",
            "ゾウリムシ (Paramecium) は低張な池の水の中で、収縮胞を使って過剰な水を排出し生存する。",
            "草履蟲 (Paramecium) 在低滲池水中藉伸縮泡排出多餘水分以存活。"
          ),
          L(
            "Plant cells placed in distilled water burst rapidly once their central vacuole fills.",
            "蒸留水に入れた植物細胞は中央液胞が満たされるとすぐに破裂する。",
            "置於蒸餾水中的植物細胞在中央液胞充滿後會迅速爆裂。"
          ),
          L(
            "In a hypertonic solution, a plant cell's plasma membrane pulls away from its freely permeable cell wall during plasmolysis.",
            "高張液中では、植物細胞の細胞膜が自由透過性の細胞壁から離れる原形質分離が起こる。",
            "在高滲液中，植物細胞發生質壁分離，質膜從全透的細胞壁脫離。"
          ),
          L(
            "Sterile normal saline (~0.9% NaCl) is used in intravenous infusions because it is isotonic with blood plasma.",
            "滅菌生理食塩水（約 0.9% NaCl）は血漿と等張であるため静脈点滴に用いられる。",
            "無菌生理鹽水（約 0.9% NaCl）因與血漿等滲而用於靜脈輸液。"
          )
        ],
        answer: [0, 1, 3, 4],
        explanation: L(
          "A, B, D and E are all correct. C is false because the strong cellulose cell wall pushes inward (turgor pressure), preventing plant cells from bursting in hypotonic solutions.",
          "A・B・D・E が正解。C は植物細胞の丈夫なセルロース細胞壁が膨圧を受け止めて破裂を防ぐため誤りです。",
          "A、B、D 和 E 皆正確。C 錯誤：植物堅固的纖維素細胞壁會產生膨壓並阻止細胞在低滲液中爆裂。"
        )
      },

      /* Q04: SL MATCH (diff 1) */
      {
        id: "d2-3-q04",
        type: "match",
        ahl: false,
        difficulty: 1,
        ref: "D2.3.5–7",
        paper: "1A",
        stem: L(
          "Match each cell type or treatment to its osmotic state or physiological mechanism.",
          "各細胞または処置を、対応する浸透状態または生理機構と結びつけよ。",
          "把每種細胞或處理與對應的滲透狀態或生理機制配對。"
        ),
        pairs: [
          {
            left: L("Red blood cell in 2.0% NaCl", "2.0% NaCl 水溶液中の赤血球", "置於 2.0% NaCl 中的紅血球"),
            right: L(
              "Crenation: shrivelling as water leaves by osmosis",
              "しわ縮み (crenation)：浸透による水の流出で縮む",
              "皺縮：水分藉滲透流出而萎縮"
            )
          },
          {
            left: L("Plant leaf cell in pure water", "純水中の植物の葉の細胞", "置於純水中的植物葉片細胞"),
            right: L(
              "Turgid: positive turgor pressure supported by cell wall",
              "膨潤 (turgid)：細胞壁に支えられた正の膨圧",
              "膨脹：細胞壁支撐起正膨壓"
            )
          },
          {
            left: L("Freshwater Paramecium", "淡水性ゾウリムシ", "淡水草履蟲"),
            right: L(
              "Contractile vacuole pumping excess incoming water out",
              "収縮胞が過剰に流入する水を汲み出す",
              "伸縮泡把多餘滲入水分泵出"
            )
          },
          {
            left: L("Donor kidney stored in 0.9% saline", "0.9% 生理食塩水中の移植用腎臓", "保存在 0.9% 生理鹽水的捐贈腎臟"),
            right: L(
              "Isotonic preservation preventing both lysis and crenation",
              "溶血と収縮の双方を防ぐ等張保存",
              "等滲保存以避免溶胞及皺縮"
            )
          }
        ],
        explanation: L(
          "2.0% NaCl is hypertonic to RBCs (0.9%), causing crenation; pure water makes walled plant cells turgid; Paramecium uses contractile vacuoles; 0.9% normal saline is isotonic to human cells.",
          "2.0% NaCl は赤血球に対して高張なため収縮、純水は植物細胞を膨潤、ゾウリムシは収縮胞、0.9% 生理食塩水は等張保存に対応します。",
          "2.0% NaCl 對紅血球呈高滲引致皺縮；純水使植物細胞膨脹；草履蟲用伸縮泡排水；0.9% 生理鹽水為人體細胞提供等滲保存。"
        )
      },

      /* Q05: SL MCQ (diff 2) */
      {
        id: "d2-3-q05",
        type: "mcq",
        ahl: false,
        difficulty: 2,
        ref: "D2.3.2–3",
        paper: "1A",
        stem: L(
          "A plant tissue has an internal osmolarity equivalent to 0.30 mol dm⁻³ sucrose. Which bathing solution would cause the FASTEST net rate of water loss from the tissue by osmosis?",
          "ある植物組織の内部浸透圧濃度は 0.30 mol dm⁻³ スクロースに相当する。浸透によって組織から最も速く水が流出する外液はどれか。",
          "某植物組織的內部滲透濃度相當於 0.30 mol dm⁻³ 蔗糖。下列哪種浸泡溶液會使該組織以最快的淨速率藉滲透失水？"
        ),
        options: [
          L("0.40 mol dm⁻³ NaCl (dissociated into Na⁺ and Cl⁻)", "0.40 mol dm⁻³ NaCl（Na⁺ と Cl⁻ に電離）", "0.40 mol dm⁻³ NaCl（解離為 Na⁺ 與 Cl⁻）"),
          L("0.50 mol dm⁻³ sucrose", "0.50 mol dm⁻³ スクロース", "0.50 mol dm⁻³ 蔗糖"),
          L("0.30 mol dm⁻³ sucrose", "0.30 mol dm⁻³ スクロース", "0.30 mol dm⁻³ 蔗糖"),
          L("0.15 mol dm⁻³ NaCl (dissociated into Na⁺ and Cl⁻)", "0.15 mol dm⁻³ NaCl（Na⁺ と Cl⁻ に電離）", "0.15 mol dm⁻³ NaCl（解離為 Na⁺ 與 Cl⁻）")
        ],
        answer: 0,
        explanation: L(
          "0.40 mol dm⁻³ NaCl dissociates into Na⁺ and Cl⁻ ions, giving an osmolarity of approximately 0.80 Osm dm⁻³ — far more hypertonic than 0.50 mol dm⁻³ sucrose (0.50 Osm dm⁻³). 0.30 mol dm⁻³ sucrose and 0.15 mol dm⁻³ NaCl (~0.30 Osm dm⁻³) are both isotonic to the tissue.",
          "0.40 mol dm⁻³ の NaCl は Na⁺ と Cl⁻ に電離するため約 0.80 Osm dm⁻³ となり、0.50 mol dm⁻³ スクロース（0.50 Osm dm⁻³）よりも強い高張液です。0.30 mol dm⁻³ スクロースと 0.15 mol dm⁻³ NaCl（約 0.30 Osm dm⁻³）はどちらも等張です。",
          "0.40 mol dm⁻³ NaCl 解離為 Na⁺ 與 Cl⁻ 離子後滲透濃度約為 0.80 Osm dm⁻³，遠高於 0.50 mol dm⁻³ 蔗糖（0.50 Osm dm⁻³）；而 0.30 mol dm⁻³ 蔗糖與 0.15 mol dm⁻³ NaCl（約 0.30 Osm dm⁻³）均與該組織等滲。"
        )
      },

      /* Q06: SL ORDER (diff 2) */
      {
        id: "d2-3-q06",
        type: "order",
        ahl: false,
        difficulty: 2,
        ref: "D2.3.6",
        paper: "1A",
        stem: L(
          "Order the events chronologically when a fully turgid epidermal cell from an onion bulb is transferred from pure water into a 0.80 mol dm⁻³ sucrose solution.",
          "完全に膨潤したタマネギ表皮細胞を純水から 0.80 mol dm⁻³ スクロース溶液へ移したときに起こる変化を時間順に並べよ。",
          "把處於完全膨脹狀態的洋蔥表皮細胞從純水移入 0.80 mol dm⁻³ 蔗糖溶液後，把發生的變化按先後次序排列。"
        ),
        items: [
          L(
            "External sucrose solution has a higher osmolarity than the vacuolar sap (hypertonic).",
            "外側のスクロース溶液が液胞液より高い浸透圧濃度（高張）をもつ。",
            "外界蔗糖溶液的滲透濃度高於液胞液（高滲）。"
          ),
          L(
            "Water leaves the vacuole and cytoplasm by osmosis across the tonoplast and plasma membrane.",
            "水が液胞膜と細胞膜を通って浸透により液胞と細胞質から流出する。",
            "水藉滲透作用穿過液胞膜與質膜從液胞和細胞質流出。"
          ),
          L(
            "Protoplast volume shrinks until turgor pressure drops to zero (flaccid / incipient plasmolysis).",
            "原形質の体積が縮み、膨圧がゼロ（弛緩・限界原形質分離）になる。",
            "原生質體體積縮小直至膨壓降至零（軟萎／初始質壁分離）。"
          ),
          L(
            "Continued water loss causes the plasma membrane to pull away from the cell wall (plasmolysis), while sucrose solution fills the gap.",
            "さらに水が抜けると細胞膜が細胞壁から離れ（原形質分離）、隙間にスクロース溶液が入り込む。",
            "繼續失水使質膜脫離細胞壁（質壁分離），蔗糖溶液填滿兩者間空隙。"
          )
        ],
        explanation: L(
          "Moving into a hypertonic bath drives net water efflux, first relaxing turgor pressure to zero (flaccid) and then pulling the plasma membrane away from the freely permeable cell wall (plasmolysis).",
          "高張液へ移すと水が流出してまず膨圧がゼロになり、さらに水を失うことで自由透過性の細胞壁から細胞膜が剥がれる原形質分離が起こります。",
          "放入高滲液後水分淨流出，先令膨壓降至零（軟萎），隨後進一步失水使質膜脫離全透的細胞壁而發生質壁分離。"
        )
      },

      /* Q07: SL SHORT Paper 2 (diff 2) */
      {
        id: "d2-3-q07",
        type: "short",
        ahl: false,
        difficulty: 2,
        ref: "D2.3.5, D2.3.7",
        paper: "2",
        commandTerm: "Explain",
        marks: 4,
        stem: L(
          "Explain why hospital patients receive intravenous drips in sterile normal saline (0.9% NaCl) rather than distilled water or 3.0% NaCl.",
          "病院の静脈点滴において、蒸留水や 3.0% NaCl ではなく滅菌生理食塩水 (0.9% NaCl) が用いられる理由を説明せよ。",
          "解釋為何醫院靜脈輸液必須使用無菌生理鹽水 (0.9% NaCl)，而非蒸餾水或 3.0% NaCl。"
        ),
        markscheme: [
          L(
            "Human blood plasma and red blood cells have an osmolarity equivalent to ~0.9% NaCl (~300 mOsm L⁻¹), so normal saline is isotonic",
            "ヒトの血漿と赤血球は 約 0.9% NaCl（約 300 mOsm L⁻¹）に相当する浸透圧濃度をもつため、生理食塩水は等張である",
            "人類血漿與紅血球的滲透濃度相當於約 0.9% NaCl（約 300 mOsm L⁻¹），故生理鹽水呈等滲"
          ),
          L(
            "Isotonic normal saline establishes dynamic equilibrium across red blood cell membranes with zero net water movement",
            "等張な生理食塩水は赤血球膜の両側で動的平衡を保ち、正味の水移動を生じない",
            "等滲生理鹽水使紅血球膜兩側維持動態平衡，水分子零淨移動"
          ),
          L(
            "Distilled water is hypotonic to red blood cells, causing rapid net water entry by osmosis and bursting (lysis / haemolysis) because animal cells lack cell walls",
            "蒸留水は赤血球に対し低張であり、動物細胞には細胞壁がないため急激な水流入で破裂（溶血）を起こす",
            "蒸餾水對紅血球呈低滲，因動物細胞無細胞壁，水分急劇滲入會導致紅血球爆裂（溶血）"
          ),
          L(
            "3.0% NaCl is hypertonic to red blood cells, causing net water loss by osmosis and shrinking/wrinkling (crenation)",
            "3.0% NaCl は赤血球に対し高張であり、浸透による水流出で細胞が収縮（しわ縮み）を起こす",
            "3.0% NaCl 對紅血球呈高滲，水分藉滲透流出導致細胞皺縮"
          )
        ],
        modelAnswer: L(
          "Sterile 0.9% NaCl (normal saline, ~300 mOsm L⁻¹) is isotonic to human blood plasma and red blood cells, maintaining dynamic equilibrium with zero net movement of water across plasma membranes. Distilled water is strongly hypotonic, so water would enter wall-less erythrocytes by osmosis until they swell and burst (haemolysis). Conversely, 3.0% NaCl is hypertonic, drawing water out of erythrocytes by osmosis and causing them to shrink (crenation).",
          "滅菌 0.9% NaCl（生理食塩水、約 300 mOsm L⁻¹）はヒトの血漿および赤血球と等張であり、細胞膜を介した正味の水移動がない動的平衡を保ちます。蒸留水は強い低張液であるため細胞壁のない赤血球に水が急速に流入して破裂（溶血）させてしまいます。反対に 3.0% NaCl は高張液であるため赤血球から水を奪い、収縮（しわ縮み）を引き起こします。",
          "無菌 0.9% NaCl（生理鹽水，約 300 mOsm L⁻¹）與人體血漿及紅血球等滲，能維持動態平衡使質膜兩側無淨水流。蒸餾水屬強低滲液，會令無細胞壁的紅血球大量吸水脹破（溶血）；相反，3.0% NaCl 屬高滲液，會抽走紅血球內的水分導致皺縮。"
        )
      },

      /* Q08: SL SHORT Paper 1B DATA SVG GRAPH (diff 2) */
      {
        id: "d2-3-q08",
        type: "short",
        ahl: false,
        difficulty: 2,
        ref: "D2.3.4",
        paper: "1B",
        commandTerm: "Deduce",
        marks: 4,
        data: L(q08TissuesSvg("en"), q08TissuesSvg("ja"), q08TissuesSvg("zh")),
        stem: L(
          "Cylinders of Tissue A and Tissue B were bathed in sucrose solutions from 0.0 to 0.7 mol dm⁻³. (a) Determine the isotonic sucrose concentration for Tissue A and for Tissue B. [2] (b) Deduce which tissue has the higher internal osmolarity and explain why Tissue B lost mass in 0.30 mol dm⁻³ sucrose whereas Tissue A gained mass. [2]",
          "組織 A と組織 B の円柱切片を 0.0〜0.7 mol dm⁻³ のスクロース溶液に浸した。(a) 組織 A と組織 B の等張スクロース濃度をそれぞれ求めよ。[2] (b) どちらの組織の内部浸透圧濃度が高いか推論し、0.30 mol dm⁻³ スクロース中で組織 B は質量が減り組織 A は質量が増えた理由を説明せよ。[2]",
          "將組織 A 與組織 B 圓柱切片浸泡在 0.0 至 0.7 mol dm⁻³ 的蔗糖溶液中。(a) 確定組織 A 與組織 B 的等滲蔗糖濃度。[2] (b) 推斷哪種組織的內部滲透濃度較高，並解釋為何在 0.30 mol dm⁻³ 蔗糖中組織 B 質量下降而組織 A 質量上升。[2]"
        ),
        markscheme: [
          L(
            "(a) Tissue A = 0.42 mol dm⁻³ (read at 0% change in mass)",
            "(a) 組織 A = 0.42 mol dm⁻³（質量変化率 0% の点を読む）",
            "(a) 組織 A = 0.42 mol dm⁻³（讀取 0% 質量變化處）"
          ),
          L(
            "(a) Tissue B = 0.25 mol dm⁻³ (read at 0% change in mass)",
            "(a) 組織 B = 0.25 mol dm⁻³（質量変化率 0% の点を読む）",
            "(a) 組織 B = 0.25 mol dm⁻³（讀取 0% 質量變化處）"
          ),
          L(
            "(b) Tissue A has the higher internal osmolarity (0.42 vs 0.25 mol dm⁻³)",
            "(b) 組織 A の方が内部浸透圧濃度が高い（0.42 対 0.25 mol dm⁻³）",
            "(b) 組織 A 的內部滲透濃度較高（0.42 對 0.25 mol dm⁻³）"
          ),
          L(
            "(b) At 0.30 mol dm⁻³ sucrose, the bath is hypotonic to Tissue A (0.30 < 0.42) so water enters Tissue A (+6% mass) and hypertonic to Tissue B (0.30 > 0.25) so water leaves Tissue B (−3% mass) by osmosis",
            "(b) 0.30 mol dm⁻³ の外液は組織 A に対して低張 (0.30 < 0.42) なので浸透により水が流入し (+6%)、組織 B に対しては高張 (0.30 > 0.25) なので水が流出した (−3%)",
            "(b) 0.30 mol dm⁻³ 蔗糖溶液對組織 A 屬低滲（0.30 < 0.42），水分滲入使其增重 (+6%)；對組織 B 屬高滲（0.30 > 0.25），水分滲出使其減重 (−3%)"
          )
        ],
        modelAnswer: L(
          "(a) Reading where each line crosses 0% mass change gives isotonic concentrations of 0.42 mol dm⁻³ for Tissue A and 0.25 mol dm⁻³ for Tissue B. (b) Tissue A has the higher internal osmolarity. In 0.30 mol dm⁻³ sucrose, the solution is hypotonic relative to Tissue A (0.30 < 0.42), so water enters Tissue A by osmosis (+6% mass gain), whereas the same solution is hypertonic relative to Tissue B (0.30 > 0.25), so water leaves Tissue B by osmosis (−3% mass loss).",
          "(a) 質量変化率 0% を横切る値から、組織 A は 0.42 mol dm⁻³、組織 B は 0.25 mol dm⁻³ と求まります。(b) 組織 A の方が高い内部浸透圧濃度をもちます。0.30 mol dm⁻³ スクロースは組織 A より低張 (0.30 < 0.42) なので水が流入して質量が増え (+6%)、組織 B より高張 (0.30 > 0.25) なので水が流出して質量が減りました (−3%)。",
          "(a) 曲線穿過 0% 質量變化處分別為組織 A 的 0.42 mol dm⁻³ 及組織 B 的 0.25 mol dm⁻³。(b) 組織 A 具有較高的內部滲透濃度。在 0.30 mol dm⁻³ 蔗糖中，外液相對於組織 A 為低滲（0.30 < 0.42），水藉滲透進入細胞令質量增加 (+6%)；但對組織 B 則屬高滲（0.30 > 0.25），水藉滲透流出令質量減少 (−3%)。"
        )
      },

      /* Q09: SL SHORT Paper 1B DATA TABLE (diff 3) */
      {
        id: "d2-3-q09",
        type: "short",
        ahl: false,
        difficulty: 3,
        ref: "D2.3.5, D2.3.7",
        paper: "1B",
        commandTerm: "Deduce",
        marks: 4,
        data: L(
          `<table><tr><th>NaCl concentration (% w/v)</th><th>Red blood cells lysed (%)</th><th>Microscopic appearance</th></tr><tr><td>0.0 (distilled water)</td><td>100</td><td>No intact cells; red haemoglobin released into solution</td></tr><tr><td>0.45</td><td>64</td><td>Remaining cells swollen and spherical</td></tr><tr><td>0.90</td><td>0</td><td>Normal biconcave discs</td></tr><tr><td>1.50</td><td>0</td><td>Spiky, shrunken cells</td></tr></table><p><em>(illustrative haematology data)</em></p>`,
          `<table><tr><th>NaCl 濃度 (% w/v)</th><th>溶血した赤血球 (%)</th><th>顕微鏡観察像</th></tr><tr><td>0.0（蒸留水）</td><td>100</td><td>無傷の細胞なし；溶液中へ赤いヘモグロビンが溶出</td></tr><tr><td>0.45</td><td>64</td><td>残存細胞が膨張し球状に丸くなっている</td></tr><tr><td>0.90</td><td>0</td><td>正常な両凹円盤状</td></tr><tr><td>1.50</td><td>0</td><td>とげ状に萎縮した細胞</td></tr></table><p><em>（説明用の血液学データ）</em></p>`,
          `<table><tr><th>NaCl 濃度 (% w/v)</th><th>發生溶血的紅血球 (%)</th><th>顯微鏡下形態</th></tr><tr><td>0.0（蒸餾水）</td><td>100</td><td>無完整細胞；紅色血紅蛋白釋出至溶液</td></tr><tr><td>0.45</td><td>64</td><td>餘下細胞膨脹成球形</td></tr><tr><td>0.90</td><td>0</td><td>正常雙凹圓盤狀</td></tr><tr><td>1.50</td><td>0</td><td>帶刺、萎縮的細胞</td></tr></table><p><em>（示意血液學數據）</em></p>`
        ),
        stem: L(
          "Human red blood cells were incubated for 30 min in four NaCl solutions. (a) Identify the isotonic and hypertonic solutions from the table. [1] (b) Explain the difference between the red blood cells at 0.0% NaCl and at 1.50% NaCl. [2] (c) Suggest why 36% of cells survived (without bursting) in 0.45% NaCl whereas 0% survived in distilled water. [1]",
          "ヒト赤血球を4種類の NaCl 水溶液で 30分間培養した。(a) 表から等張液と高張液を特定せよ。[1] (b) 0.0% NaCl と 1.50% NaCl における赤血球の違いを説明せよ。[2] (c) 蒸留水では 0% だったのに対し、0.45% NaCl で 36% の細胞が破裂せず残った理由を示唆せよ。[1]",
          "將人類紅血球在四種不同濃度的 NaCl 溶液中培養 30 分鐘。(a) 從表中指出等滲及高滲溶液。[1] (b) 解釋 0.0% NaCl 與 1.50% NaCl 中紅血球的差異。[2] (c) 提出為何在 0.45% NaCl 中有 36% 細胞未破裂存活，而蒸餾水中為 0% 的原因。[1]"
        ),
        markscheme: [
          L(
            "(a) Isotonic = 0.90% NaCl; Hypertonic = 1.50% NaCl",
            "(a) 等張 = 0.90% NaCl、高張 = 1.50% NaCl",
            "(a) 等滲 = 0.90% NaCl；高滲 = 1.50% NaCl"
          ),
          L(
            "(b) At 0.0% NaCl (strongly hypotonic), net osmotic water entry swells wall-less RBCs past membrane rupture, causing 100% lysis and haemoglobin release",
            "(b) 0.0% NaCl（強い低張液）では浸透により水が流入し細胞壁のない赤血球が膨張して膜が破れ、100% 溶血してヘモグロビンが流出する",
            "(b) 在 0.0% NaCl（強低滲）中，水藉滲透大量進入令無細胞壁紅血球脹破，引致 100% 溶血並釋出血紅蛋白"
          ),
          L(
            "(b) At 1.50% NaCl (hypertonic), net osmotic water exit causes RBCs to shrink into spiky shapes (crenation, 0% lysis)",
            "(b) 1.50% NaCl（高張液）では浸透による水流出により赤血球がとげ状に縮む（しわ縮み, crenation、溶血 0%）",
            "(b) 在 1.50% NaCl（高滲）中，水藉滲透流出使紅血球萎縮呈帶刺形狀（皺縮，溶血 0%）"
          ),
          L(
            "(c) 0.45% NaCl has a smaller osmotic gradient than 0.0% (and cells vary slightly in membrane surface-to-volume/age), so less water enters and younger/more elastic cells swell to spheres without reaching rupture point",
            "(c) 0.45% NaCl は 0.0% より浸透勾配が小さく（また細胞間で膜弾性・表面積体積比や細胞齢にばらつきがあるため）、流入水量が少なく破裂限界に達しない細胞が球状で耐える",
            "(c) 0.45% NaCl 的滲透梯度較 0.0% 小（且紅血球細胞年齡、膜彈性或表面積體積比略有差異），進水量較少使部分細胞膨脹成球形而未達破裂極限"
          )
        ],
        modelAnswer: L(
          "(a) 0.90% NaCl is isotonic (normal biconcave shape, 0% lysis) and 1.50% NaCl is hypertonic. (b) In 0.0% NaCl, water rushes into wall-less erythrocytes by osmosis, rupturing every plasma membrane (100% lysis) and releasing haemoglobin. In 1.50% NaCl, water leaves by osmosis, causing the cells to shrivel into spiky crenated discs without bursting. (c) 0.45% NaCl produces a gentler osmotic gradient than distilled water; variation among red blood cells (such as cell age and membrane flexibility) allows 36% of cells to swell into spheres without reaching their lysis threshold.",
          "(a) 0.90% NaCl が等張、1.50% NaCl が高張です。(b) 0.0% NaCl では細胞壁のない赤血球に水が急速に流入して全細胞が溶血破裂しヘモグロビンが放出されます。1.50% NaCl では水が流出してとげ状の収縮（しわ縮み）を起こし破裂はしません。(c) 0.45% NaCl は蒸留水より浸透勾配が緩やかであり、赤血球間の細胞齢や膜の柔軟性の違いによって 36% の細胞は球状に膨らんでも破裂閾値に達せず生き残りました。",
          "(a) 0.90% NaCl 為等滲（正常雙凹形態、0% 溶血），1.50% NaCl 為高滲。(b) 在 0.0% NaCl 中，水分藉滲透急劇湧入無細胞壁的紅血球使其全數脹破（100% 溶血）並釋出血紅蛋白；在 1.50% NaCl 中水滲出細胞，使之萎縮成帶刺的皺縮形態而不爆裂。(c) 0.45% NaCl 的滲透梯度比蒸餾水溫和，加上紅血球在細胞年齡與膜彈性上存在個體差異，使 36% 細胞膨脹成球形後未達破裂臨界點。"
        )
      },

      /* Q10: SL MCQ (diff 3) */
      {
        id: "d2-3-q10",
        type: "mcq",
        ahl: false,
        difficulty: 3,
        ref: "D2.3.4, D2.3.6",
        paper: "1A",
        stem: L(
          "Why does a potato strip placed in 0.0 mol dm⁻³ (distilled water) for 2 hours gain only +15% mass without bursting, whereas red blood cells lyse completely in distilled water?",
          "ジャガイモ切片を 0.0 mol dm⁻³（蒸留水）に 2時間浸しても +15% しか質量が増えず破裂しないのに、赤血球は蒸留水で完全に溶血するのはなぜか。",
          "馬鈴薯條置於 0.0 mol dm⁻³（蒸餾水）2 小時僅增重 +15% 而不爆裂，紅血球在蒸餾水中卻完全溶胞破裂，原因為何？"
        ),
        options: [
          L(
            "As water enters potato cells, the strong cellulose cell wall resists expansion and generates turgor pressure that stops further net water entry.",
            "ジャガイモ細胞に水が入ると、丈夫なセルロース細胞壁が膨張に抵抗して膨圧を生じさせ、さらなる正味の水流入を止めるため。",
            "水分進入馬鈴薯細胞時，堅固的纖維素細胞壁抵擋擴張並建立膨壓，阻止水分繼續淨進入。"
          ),
          L(
            "Potato plasma membranes lack aquaporins, preventing water from entering during 2 hours.",
            "ジャガイモの細胞膜にはアクアポリンがないため 2時間では水が入れないため。",
            "馬鈴薯質膜缺乏水通道蛋白，2 小時內水無法進入。"
          ),
          L(
            "Potato cells possess contractile vacuoles that pump distilled water out using ATP.",
            "ジャガイモ細胞は ATP を使って蒸留水を汲み出す収縮胞をもっているため。",
            "馬鈴薯細胞具有利用 ATP 泵出蒸餾水的伸縮泡。"
          ),
          L(
            "Cellulose cell walls are impermeable to water once the vacuole expands by 15%.",
            "液胞が 15% 膨張するとセルロース細胞壁が水を通さなくなるため。",
            "液胞膨脹 15% 後纖維素細胞壁會變得不透水。"
          )
        ],
        answer: 0,
        explanation: L(
          "A is correct: the rigid cellulose cell wall builds inward turgor pressure as the protoplast swells, halting net water entry at equilibrium before the membrane ruptures. B, C and D are false (plant cells have aquaporins, lack contractile vacuoles, and keep freely permeable cell walls).",
          "A が正解。丈夫なセルロース細胞壁が原形質の膨張を押し止めて膨圧を発生させるため、破裂する前に平衡に達します。B・C・D は誤りです。",
          "A 正確：堅固的纖維素細胞壁在原生質體膨脹時建立向內膨壓，在細胞膜破裂前即阻止水分繼續淨進入而達平衡。B、C 和 D 皆錯。"
        )
      },

      /* Q11: AHL MCQ (diff 1) */
      {
        id: "d2-3-q11",
        type: "mcq",
        ahl: true,
        difficulty: 1,
        ref: "D2.3.8–9",
        paper: "1A",
        stem: L(
          "Four adjacent plant cells (W, X, Y and Z) have the following total water potentials: Cell W = −220 kPa, Cell X = −450 kPa, Cell Y = −180 kPa, Cell Z = −610 kPa. Between which two cells would water flow directly by osmosis?",
          "隣接する4つの植物細胞 W (−220 kPa)、X (−450 kPa)、Y (−180 kPa)、Z (−610 kPa) がある。浸透によって水はどの方向に移動するか。",
          "四個相鄰植物細胞的水勢分別為：W = −220 kPa、X = −450 kPa、Y = −180 kPa、Z = −610 kPa。水分將藉滲透直接流向哪個方向？"
        ),
        options: [
          L("From Cell Y (−180 kPa) into Cell W (−220 kPa)", "細胞 Y (−180 kPa) から細胞 W (−220 kPa) へ", "從細胞 Y (−180 kPa) 流向細胞 W (−220 kPa)"),
          L("From Cell Z (−610 kPa) into Cell X (−450 kPa)", "細胞 Z (−610 kPa) から細胞 X (−450 kPa) へ", "從細胞 Z (−610 kPa) 流向細胞 X (−450 kPa)"),
          L("From Cell X (−450 kPa) into Cell W (−220 kPa)", "細胞 X (−450 kPa) から細胞 W (−220 kPa) へ", "從細胞 X (−450 kPa) 流向細胞 W (−220 kPa)"),
          L("From Cell W (−220 kPa) into Cell Y (−180 kPa)", "細胞 W (−220 kPa) から細胞 Y (−180 kPa) へ", "從細胞 W (−220 kPa) 流向細胞 Y (−180 kPa)")
        ],
        answer: 0,
        explanation: L(
          "Water moves passively from higher (less negative) to lower (more negative) water potential. Since −180 kPa > −220 kPa > −450 kPa > −610 kPa, water flows Y → W → X → Z. Options B, C and D all reverse the water potential gradient.",
          "水は高い（負が小さい）水ポテンシャルから低い（負が大きい）水ポテンシャルへ移動します。−180 ＞ −220 ＞ −450 ＞ −610 kPa の順なので、Y → W → X → Z に流れます。B・C・D は逆向きです。",
          "水由較高（負值較小）水勢移向較低（負值較大）水勢。因為 −180 > −220 > −450 > −610 kPa，水勢梯度方向為 Y → W → X → Z。其餘選項均逆轉梯度方向。"
        )
      },

      /* Q12: AHL MCQ (diff 2) */
      {
        id: "d2-3-q12",
        type: "mcq",
        ahl: true,
        difficulty: 2,
        ref: "D2.3.10",
        paper: "1A",
        stem: L(
          "A leaf mesophyll cell has a solute potential (Ψₛ) of −1200 kPa and a pressure potential (Ψₚ) of +360 kPa. It sits next to a xylem vessel where Ψₛ = −90 kPa and Ψₚ = −720 kPa. What is the total water potential of each and in which direction will water move?",
          "葉肉細胞の浸透ポテンシャル Ψₛ = −1200 kPa、圧ポテンシャル Ψₚ = +360 kPa であり、隣接する道管は Ψₛ = −90 kPa、Ψₚ = −720 kPa である。それぞれの総水ポテンシャルと水の移動方向はどれか。",
          "某葉肉細胞的溶質勢 Ψₛ = −1200 kPa、壓力勢 Ψₚ = +360 kPa；相鄰木質部導管的 Ψₛ = −90 kPa、Ψₚ = −720 kPa。兩者的總水勢及水流方向為何？"
        ),
        options: [
          L(
            "Mesophyll Ψ = −840 kPa; Xylem Ψ = −810 kPa; water moves from xylem into mesophyll",
            "葉肉 Ψ = −840 kPa、道管 Ψ = −810 kPa；道管から葉肉へ移動する",
            "葉肉 Ψ = −840 kPa；導管 Ψ = −810 kPa；水由導管流向葉肉"
          ),
          L(
            "Mesophyll Ψ = −840 kPa; Xylem Ψ = −810 kPa; water moves from mesophyll into xylem",
            "葉肉 Ψ = −840 kPa、道管 Ψ = −810 kPa；葉肉から道管へ移動する",
            "葉肉 Ψ = −840 kPa；導管 Ψ = −810 kPa；水由葉肉流向導管"
          ),
          L(
            "Mesophyll Ψ = −1560 kPa; Xylem Ψ = −630 kPa; water moves from xylem into mesophyll",
            "葉肉 Ψ = −1560 kPa、道管 Ψ = −630 kPa；道管から葉肉へ移動する",
            "葉肉 Ψ = −1560 kPa；導管 Ψ = −630 kPa；水由導管流向葉肉"
          ),
          L(
            "Mesophyll Ψ = −840 kPa; Xylem Ψ = +630 kPa; water moves from mesophyll into xylem",
            "葉肉 Ψ = −840 kPa、道管 Ψ = +630 kPa；葉肉から道管へ移動する",
            "葉肉 Ψ = −840 kPa；導管 Ψ = +630 kPa；水由葉肉流向導管"
          )
        ],
        answer: 0,
        explanation: L(
          "Using Ψ = Ψₛ + Ψₚ: Mesophyll Ψ = −1200 + (+360) = −840 kPa; Xylem Ψ = −90 + (−720) = −810 kPa. Since xylem (−810 kPa) has a higher (less negative) water potential than mesophyll (−840 kPa), water moves passively from the xylem into the leaf mesophyll cell down the transpiration gradient.",
          "Ψ = Ψₛ + Ψₚ より、葉肉 Ψ = −1200 + 360 = −840 kPa、道管 Ψ = −90 + (−720) = −810 kPa。−810 ＞ −840 なので、水は水ポテンシャルの高い道管から低い葉肉細胞へ受動的に移動します。",
          "運用 Ψ = Ψₛ + Ψₚ：葉肉 Ψ = −1200 + 360 = −840 kPa；導管 Ψ = −90 + (−720) = −810 kPa。因 −810 > −840，水由水勢較高的木質部導管被動流向水勢較低的葉肉細胞。"
        )
      },

      /* Q13: AHL MULTI (diff 3) */
      {
        id: "d2-3-q13",
        type: "multi",
        ahl: true,
        difficulty: 3,
        ref: "D2.3.8–11",
        paper: "1A",
        stem: L(
          "Select ALL statements that are ALWAYS true for water potential components in open solutions, walled plant cells, and xylem vessels.",
          "開放溶液・細胞壁をもつ植物細胞・道管における水ポテンシャル成分について「常に正しい」記述をすべて選べ。",
          "選出所有對開放溶液、有壁植物細胞及木質部導管水勢分量「恆成立」的陳述。"
        ),
        options: [
          L(
            "Pure distilled water at 20 °C and standard atmospheric pressure has a water potential of 0 kPa.",
            "20 °C・標準大気圧下の純粋な蒸留水の水ポテンシャルは 0 kPa である。",
            "20 °C 與標準大氣壓下純蒸餾水的水勢為 0 kPa。"
          ),
          L(
            "Solute potential (Ψₛ) is always less than or equal to 0 kPa.",
            "浸透ポテンシャル (Ψₛ) は常に 0 kPa 以下である。",
            "溶質勢 (Ψₛ) 恆小於或等於 0 kPa。"
          ),
          L(
            "In a cell at incipient plasmolysis, pressure potential (Ψₚ) equals 0 kPa so total Ψ equals Ψₛ.",
            "限界原形質分離にある細胞では圧ポテンシャル (Ψₚ) が 0 kPa となるため総 Ψ は Ψₛ に等しい。",
            "處於初始質壁分離的細胞中壓力勢 (Ψₚ) 等於 0 kPa，故總 Ψ 等於 Ψₛ。"
          ),
          L(
            "Pressure potential (Ψₚ) is negative inside actively transpiring xylem vessels.",
            "活発に蒸散している道管内の圧ポテンシャル (Ψₚ) は負の値である。",
            "正在活躍蒸騰的木質部導管內壓力勢 (Ψₚ) 為負值。"
          ),
          L(
            "A turgid plant cell placed in pure water reaches equilibrium when Ψₛ rises to 0 kPa.",
            "純水に入れた植物細胞は Ψₛ が 0 kPa まで上がったときに平衡に達する。",
            "植物細胞置於純水中時，須待 Ψₛ 升至 0 kPa 方達平衡。"
          )
        ],
        answer: [0, 1, 2, 3],
        explanation: L(
          "A, B, C and D are all fundamental rules of water potential. E is false: a turgid cell in pure water reaches equilibrium (Ψ = 0 kPa) because positive pressure potential (Ψₚ) rises to equal −Ψₛ, NOT because solutes disappear (Ψₛ stays negative).",
          "A・B・C・D が正解です。E は純水中で平衡になるのは溶質が消えて Ψₛ = 0 になるからではなく、正の圧ポテンシャル Ψₚ が −Ψₛ に等しくなるまで上昇するためなので誤りです。",
          "A、B、C 和 D 皆為水勢基本規律。E 錯：純水中的膨脹細胞達至 Ψ = 0 kPa 平衡是因為正壓力勢 Ψₚ 升至抵消負的 Ψₛ，而非溶質消失令 Ψₛ 變成 0 kPa。"
        )
      },

      /* Q14: AHL MATCH (diff 2) */
      {
        id: "d2-3-q14",
        type: "match",
        ahl: true,
        difficulty: 2,
        ref: "D2.3.8–11",
        paper: "1A",
        stem: L(
          "Match each plant physiological state or compartment to its water potential profile (Ψ = Ψₛ + Ψₚ).",
          "植物の生理状態または部位と、対応する水ポテンシャルの特徴 (Ψ = Ψₛ + Ψₚ) を対応させよ。",
          "把每個植物生理狀態或部位與其水勢特徵 (Ψ = Ψₛ + Ψₚ) 配對。"
        ),
        pairs: [
          {
            left: L("Pure water at 20 °C, 1 atm", "20 °C・1 atm の純水", "20 °C、1 atm 的純水"),
            right: L(
              "Ψₛ = 0 kPa and Ψₚ = 0 kPa, so Ψ = 0 kPa",
              "Ψₛ = 0 kPa かつ Ψₚ = 0 kPa、よって Ψ = 0 kPa",
              "Ψₛ = 0 kPa 且 Ψₚ = 0 kPa，故 Ψ = 0 kPa"
            )
          },
          {
            left: L("Fully turgid cell in pure water", "純水中で完全に膨潤した細胞", "純水中完全膨脹的細胞"),
            right: L(
              "Ψₛ < 0 kPa balanced by equal positive Ψₚ > 0 kPa (Ψ = 0 kPa)",
              "負の Ψₛ と等しい大きさの正の Ψₚ が釣り合い Ψ = 0 kPa",
              "負 Ψₛ 與相等大小的正 Ψₚ 抵消使 Ψ = 0 kPa"
            )
          },
          {
            left: L("Cell at incipient plasmolysis", "限界原形質分離の細胞", "初始質壁分離的細胞"),
            right: L(
              "Turgor lost so Ψₚ = 0 kPa and Ψ = Ψₛ",
              "膨圧が失われ Ψₚ = 0 kPa、よって Ψ = Ψₛ",
              "失去膨壓故 Ψₚ = 0 kPa 且 Ψ = Ψₛ"
            )
          },
          {
            left: L("Xylem vessel during transpiration", "蒸散中の道管", "蒸騰中的木質部導管"),
            right: L(
              "Negative Ψₚ (tension) drives strongly negative total Ψ",
              "負の Ψₚ（張力）により総 Ψ が大きく負になる",
              "負 Ψₚ（張力）驅使總 Ψ 呈顯著負值"
            )
          }
        ],
        explanation: L(
          "Pure water has Ψ = 0; full turgor in pure water balances negative Ψₛ with positive Ψₚ; incipient plasmolysis has Ψₚ = 0; transpiring xylem carries negative Ψₚ (tension).",
          "純水は Ψ = 0、純水中の最大膨潤は負の Ψₛ と正の Ψₚ が相殺、限界原形質分離は Ψₚ = 0、道管は負の Ψₚ（張力）を示します。",
          "純水 Ψ = 0；純水中完全膨脹由正 Ψₚ 抵消負 Ψₛ；初始質壁分離 Ψₚ = 0；蒸騰木質部帶負 Ψₚ（張力）。"
        )
      },

      /* Q15: AHL SHORT Paper 1B DATA TABLE (diff 3) */
      {
        id: "d2-3-q15",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "D2.3.10–11",
        paper: "1B",
        commandTerm: "Deduce",
        marks: 4,
        data: L(
          `<table><tr><th>Bathing sucrose Ψ<sub>bath</sub> (kPa)</th><th>Equilibrium cell Ψ<sub>s</sub> (kPa)</th><th>Equilibrium cell Ψ<sub>p</sub> (kPa)</th><th>Cells plasmolysed (%)</th></tr><tr><td>0 (pure water)</td><td>−520</td><td>+520</td><td>0</td></tr><tr><td>−300</td><td>−560</td><td>+260</td><td>0</td></tr><tr><td>−600</td><td>−600</td><td>0</td><td>50</td></tr><tr><td>−900</td><td>−900</td><td>0</td><td>100</td></tr></table><p><em>(illustrative beetroot parenchyma data at equilibrium)</em></p>`,
          `<table><tr><th>スクロース外液 Ψ<sub>bath</sub> (kPa)</th><th>平衡時の細胞 Ψ<sub>s</sub> (kPa)</th><th>平衡時の細胞 Ψ<sub>p</sub> (kPa)</th><th>原形質分離した細胞 (%)</th></tr><tr><td>0（純水）</td><td>−520</td><td>+520</td><td>0</td></tr><tr><td>−300</td><td>−560</td><td>+260</td><td>0</td></tr><tr><td>−600</td><td>−600</td><td>0</td><td>50</td></tr><tr><td>−900</td><td>−900</td><td>0</td><td>100</td></tr></table><p><em>（平衡時のビートルート柔組織データ例）</em></p>`,
          `<table><tr><th>蔗糖外液 Ψ<sub>bath</sub> (kPa)</th><th>平衡時細胞 Ψ<sub>s</sub> (kPa)</th><th>平衡時細胞 Ψ<sub>p</sub> (kPa)</th><th>發生質壁分離細胞 (%)</th></tr><tr><td>0（純水）</td><td>−520</td><td>+520</td><td>0</td></tr><tr><td>−300</td><td>−560</td><td>+260</td><td>0</td></tr><tr><td>−600</td><td>−600</td><td>0</td><td>50</td></tr><tr><td>−900</td><td>−900</td><td>0</td><td>100</td></tr></table><p><em>（紅菜頭薄壁組織平衡時示意數據）</em></p>`
        ),
        stem: L(
          "Beetroot parenchyma samples were bathed in four sucrose solutions until osmotic equilibrium was reached. (a) Calculate the total equilibrium water potential (Ψ) of the beetroot cells in the −300 kPa bath and in the −900 kPa bath. [1] (b) Deduce the average solute potential at incipient plasmolysis for this tissue, giving your evidence from the table. [2] (c) Explain why cell Ψₛ became more negative from −520 kPa (at 0 kPa bath) to −900 kPa (at −900 kPa bath). [1]",
          "ビートルート柔組織片を4種類のスクロース溶液に平衡に達するまで浸した。(a) −300 kPa 溶液および −900 kPa 溶液における細胞の平衡時総水ポテンシャル (Ψ) を計算せよ。[1] (b) 表の根拠を挙げて、この組織の限界原形質分離時の平均浸透ポテンシャル (Ψₛ) を推論せよ。[2] (c) 0 kPa 溶液の −520 kPa から −900 kPa 溶液の −900 kPa へと細胞の Ψₛ がより負になった理由を説明せよ。[1]",
          "將紅菜頭薄壁組織樣本浸泡在四種蔗糖溶液中直至達至滲透平衡。(a) 計算細胞在 −300 kPa 外液與 −900 kPa 外液中的平衡總水勢 (Ψ)。[1] (b) 利用表中證據，推斷該組織在初始質壁分離時的平均溶質勢 (Ψₛ)。[2] (c) 解釋為何細胞的 Ψₛ 從 0 kPa 外液時的 −520 kPa 變得更負至 −900 kPa 外液時的 −900 kPa。[1]"
        ),
        markscheme: [
          L(
            "(a) In −300 kPa bath: Ψ = −560 + 260 = −300 kPa; in −900 kPa bath: Ψ = −900 + 0 = −900 kPa",
            "(a) −300 kPa 溶液：Ψ = −560 + 260 = −300 kPa、−900 kPa 溶液：Ψ = −900 + 0 = −900 kPa",
            "(a) 於 −300 kPa 外液：Ψ = −560 + 260 = −300 kPa；於 −900 kPa 外液：Ψ = −900 + 0 = −900 kPa"
          ),
          L(
            "(b) −600 kPa",
            "(b) −600 kPa",
            "(b) −600 kPa"
          ),
          L(
            "(b) Evidence: at −600 kPa, 50% of cells show plasmolysis (average cell is at incipient plasmolysis where Ψₚ = 0 kPa, so Ψ = Ψₛ = −600 kPa)",
            "(b) 根拠：−600 kPa で 50% の細胞が原形質分離を起こしており（平均的な細胞が Ψₚ = 0 kPa の限界原形質分離にある）、Ψ = Ψₛ = −600 kPa となる",
            "(b) 證據：在 −600 kPa 時有 50% 細胞出現質壁分離（平均細胞處於 Ψₚ = 0 kPa 的初始質壁分離點），故 Ψ = Ψₛ = −600 kPa"
          ),
          L(
            "(c) Water left the cells by osmosis into the hypertonic bath, reducing vacuolar/cytoplasmic water volume and concentrating the solutes inside",
            "(c) 高張な外液へ水が浸透流出したことで細胞内（液胞）の水量が減り、内部の溶質が濃縮されたため",
            "(c) 水藉滲透流入高滲外液，減少細胞與液胞水分體積並使內部溶質濃縮"
          )
        ],
        modelAnswer: L(
          "(a) Using Ψ = Ψₛ + Ψₚ: at −300 kPa bath, Ψ = −560 + 260 = −300 kPa; at −900 kPa bath, Ψ = −900 + 0 = −900 kPa (each equals its bath at equilibrium). (b) The average solute potential at incipient plasmolysis is −600 kPa, because at Ψ_bath = −600 kPa exactly 50% of cells are plasmolysed and mean Ψₚ has just reached 0 kPa (so Ψ_cell = Ψₛ = −600 kPa). (c) As cells lose water by osmosis in progressively more hypertonic solutions, cell/vacuole volume decreases and internal solutes become more concentrated, lowering Ψₛ.",
          "(a) Ψ = Ψₛ + Ψₚ より、−300 kPa 溶液では −560 + 260 = −300 kPa、−900 kPa 溶液では −900 + 0 = −900 kPa（平衡時は外液と一致）。(b) 限界原形質分離時の平均 Ψₛ は −600 kPa です。−600 kPa の外液でちょうど 50% の細胞が原形質分離し、平均の Ψₚ が 0 kPa に達しているため Ψ = Ψₛ = −600 kPa となるからです。(c) より負（高張）な外液に移るほど細胞から水が抜けて液胞体積が減り、内部の溶質が濃縮されるため Ψₛ が下がります。",
          "(a) 根據 Ψ = Ψₛ + Ψₚ：在 −300 kPa 外液中 Ψ = −560 + 260 = −300 kPa；在 −900 kPa 外液中 Ψ = −900 + 0 = −900 kPa（平衡時與外液相等）。(b) 初始質壁分離時的平均溶質勢為 −600 kPa，因在 Ψ_bath = −600 kPa 時恰好有 50% 細胞發生質壁分離且平均 Ψₚ 剛降至 0 kPa，故 Ψ_cell = Ψₛ = −600 kPa。(c) 在更高滲的外液中細胞藉滲透失水令液胞體積縮減，內部溶質濃縮，因此 Ψₛ 變得更負。"
        )
      },

      /* Q16: AHL SHORT Paper 2 (diff 3) */
      {
        id: "d2-3-q16",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "D2.3.8–11",
        paper: "2",
        commandTerm: "Explain",
        marks: 5,
        stem: L(
          "A plant cell with initial Ψₛ = −700 kPa and Ψₚ = +100 kPa is placed into pure distilled water at 20 °C and 1 atm. Explain, using water potential values and the roles of Ψₛ and Ψₚ, how the cell reaches equilibrium and why xylem vessels under active transpiration have negative Ψₚ instead of positive Ψₚ.",
          "初期状態が Ψₛ = −700 kPa、Ψₚ = +100 kPa の植物細胞を 20 °C・1 atm の純水に入れた。(1) 水ポテンシャルの数値と Ψₛ・Ψₚ の役割を用いて平衡に達するまでの変化を説明し、(2) 蒸散中の道管が正ではなく負の Ψₚ をもつ理由を説明せよ。",
          "某植物細胞初始為 Ψₛ = −700 kPa 及 Ψₚ = +100 kPa，現將其放入 20 °C 及 1 atm 的純蒸餾水中。利用水勢數值及 Ψₛ 與 Ψₚ 的作用解釋該細胞如何達至平衡，並解釋為何活躍蒸騰中的木質部導管呈現負 Ψₚ 而非正 Ψₚ。"
        ),
        markscheme: [
          L(
            "Pure distilled water at 20 °C and 1 atm has Ψ = 0 kPa; initial cell Ψ = −700 + 100 = −600 kPa",
            "20 °C・1 atm の純水は Ψ = 0 kPa であり、細胞の初期値は Ψ = −700 + 100 = −600 kPa である",
            "20 °C 與 1 atm 下純蒸餾水的 Ψ = 0 kPa；細胞初始水勢 Ψ = −700 + 100 = −600 kPa"
          ),
          L(
            "Water moves passively by osmosis from higher Ψ (0 kPa) into the cell (−600 kPa)",
            "水はより高い Ψ (0 kPa) から低い Ψ (−600 kPa) の細胞内へ浸透によって受動的に流入する",
            "水藉滲透從較高 Ψ (0 kPa) 被動流向較低 Ψ (−600 kPa) 的細胞內"
          ),
          L(
            "As water enters, the rigid cellulose cell wall resists expansion so pressure potential (Ψₚ) rises steeply (while Ψₛ rises only slightly by dilution)",
            "水が入るにつれ硬いセルロース細胞壁が膨張に抵抗するため圧ポテンシャル (Ψₚ) が大きく上昇する（Ψₛ は希釈によりわずかに上がる）",
            "水分進入時堅硬纖維素細胞壁抵擋膨脹，使壓力勢 (Ψₚ) 急劇上升（Ψₛ 因稀釋僅微幅上升）"
          ),
          L(
            "Dynamic equilibrium is reached when Ψₚ increases to match −Ψₛ so total Ψ_cell = Ψ_s + Ψ_p = 0 kPa (turgid, no further net water entry)",
            "Ψₚ が −Ψₛ と釣り合うまで上昇し、Ψ_cell = Ψ_s + Ψ_p = 0 kPa となったときに動的平衡に達する（膨潤状態で正味の流入停止）",
            "當 Ψₚ 升至抵消 −Ψₛ 使總 Ψ_cell = Ψ_s + Ψ_p = 0 kPa 時達動態平衡（細胞膨脹並停止淨吸水）"
          ),
          L(
            "In transpiring xylem vessels, evaporation from leaves pulls the cohesive water column upward under tension (suction), creating negative hydrostatic pressure (Ψₚ < 0 kPa) rather than positive outward wall turgor",
            "蒸散中の道管では葉からの蒸発が凝集した水柱を上方へ引く張力（負圧）を生じるため、正の膨圧ではなく負の圧ポテンシャル (Ψₚ < 0 kPa) となる",
            "在蒸騰中的木質部導管內，葉片蒸發產生的拉力牽引具內聚力的水柱向上，造成負靜水壓力即張力（Ψₚ < 0 kPa），而非正膨壓"
          )
        ],
        modelAnswer: L(
          "Pure water at 20 °C and 1 atm has a water potential of 0 kPa, whereas the cell starts at Ψ = −700 + 100 = −600 kPa. Water moves passively by osmosis down the gradient from 0 kPa into the cell (−600 kPa). As water enters, the vacuole swells against the strong cellulose cell wall, diluting Ψₛ slightly while causing positive pressure potential (Ψₚ) to rise rapidly until Ψₚ balances −Ψₛ and total Ψ_cell = 0 kPa (dynamic equilibrium in a turgid state). By contrast, in actively transpiring xylem vessels, water evaporates from leaf cell walls and pulls the cohesive column of xylem sap upward under tension, creating a negative pressure potential (Ψₚ < 0 kPa) that keeps xylem water potential low enough to draw water from roots.",
          "20 °C・1 atm の純水の Ψ は 0 kPa、細胞の初期値は Ψ = −700 + 100 = −600 kPa であるため、水は勾配に従って 0 kPa から −600 kPa の細胞内へ受動的に流入します。水が入って原形質が硬い細胞壁を押すと、Ψₛ がわずかに薄まるとともに正の圧ポテンシャル (Ψₚ) が急上昇し、Ψₚ = −Ψₛ となって総 Ψ_cell = 0 kPa に達したところで膨潤状態のまま動的平衡になります。一方、蒸散中の道管では葉での蒸発が凝集力でつながった水柱を上向きに引っ張る（張力）ため、膨圧とは逆の負の圧ポテンシャル (Ψₚ < 0 kPa) が生じ、根から水を吸い上げる低い水ポテンシャルが維持されます。",
          "20 °C 與 1 atm 純水的 Ψ = 0 kPa，而細胞初始為 Ψ = −700 + 100 = −600 kPa，因此水藉滲透順梯度由 0 kPa 流向 −600 kPa 的細胞內。吸水後原生質體頂壓堅硬的纖維素細胞壁，使 Ψₛ 僅略微稀釋而正壓力勢 (Ψₚ) 迅速上升，直至 Ψₚ 抵消 −Ψₛ 使總 Ψ_cell = 0 kPa，細胞在膨脹狀態下達至動態平衡。反之，正在蒸騰的木質部導管中，葉片水分蒸發向上牽引內聚水柱產生拉力（張力），形成負壓力勢 (Ψₚ < 0 kPa)，保持低導管水勢以不斷從根部吸水。"
        )
      }
    ]
  });
})();
