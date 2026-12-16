/* D4.1 Natural selection — IB Biology (first assessment 2025). SL & HL (D4.1.1–8 SL; D4.1.9–15 AHL). */
(function () {
  var L = function (en, ja, zh) { return { en: en, ja: ja, zh: zh }; };

  function endlerGuppySvg(lang) {
    var T = {
      aria: {
        en: "Bar chart of John Endler's guppy pond experiment showing mean number of coloured spots per male guppy: 10.0 at baseline, increasing to 13.6 with no predator and 12.8 with weak killifish, and falling to 7.2 with dangerous pike-cichlids",
        ja: "ジョン・エンドラーのグッピー池実験の棒グラフ。オスの平均斑点数は開始時10.0から捕食者なしで13.6、弱いキリフィッシュで12.8に増え、危険なパイクシクリッドでは7.2に減った",
        zh: "約翰·恩德勒孔雀魚池塘實驗柱狀圖，顯示雄魚平均斑點數由基準 10.0 在無捕食者時升至 13.6、弱捕食者鱂魚時升至 12.8，而在危險梭鱸慈鯛存在下則降至 7.2"
      },
      title: {
        en: "Endler's greenhouse pond experiment (after ~15 generations)",
        ja: "エンドラーの温室池実験（約15世代後）",
        zh: "恩德勒溫室池塘實驗（約 15 代後）"
      },
      yAxis: {
        en: "Mean spots per male guppy",
        ja: "オス1匹あたりの平均斑点数",
        zh: "每條雄孔雀魚平均斑點數"
      },
      b0: { en: "Baseline", ja: "開始時", zh: "基準" },
      b0s: { en: "(initial stock)", ja: "(初期集団)", zh: "(起始種群)" },
      b1: { en: "No predator", ja: "捕食者なし", zh: "無捕食者" },
      b1s: { en: "(mate choice only)", ja: "(配偶者選択のみ)", zh: "(僅配偶選擇)" },
      b2: { en: "Killifish", ja: "キリフィッシュ", zh: "鱂魚" },
      b2s: { en: "(weak predator)", ja: "(弱い捕食者)", zh: "(弱捕食者)" },
      b3: { en: "Pike-cichlid", ja: "パイクシクリッド", zh: "梭鱸慈鯛" },
      b3s: { en: "(visual predator)", ja: "(強い視覚捕食者)", zh: "(強視覺捕食者)" },
      note1: {
        en: "Female choice favours bright spots",
        ja: "メスの選択が鮮やかな斑点を有利にする",
        zh: "雌魚選擇有利鮮豔斑點"
      },
      note2: {
        en: "Predation favours camouflage",
        ja: "捕食圧が保護色 (地味な体色) を有利にする",
        zh: "捕食壓力有利保護色偽裝"
      }
    };
    var tx = function (k) { return T[k][lang] || T[k].en; };
    /* Scale: y = 188 at 0, y = 28 at 16 -> 10 px per unit */
    var Y = function (v) { return (188 - v * 10).toFixed(1); };
    var H = function (v) { return (v * 10).toFixed(1); };
    var grid = "";
    [0, 4, 8, 12, 16].forEach(function (v) {
      grid += '<line x1="62" y1="' + Y(v) + '" x2="528" y2="' + Y(v) + '" stroke="var(--line,#d3dae5)" stroke-width="0.9"/>';
      grid += '<text x="54" y="' + (Number(Y(v)) + 4) + '" font-size="10" text-anchor="end" fill="var(--muted,#566376)">' + v + '</text>';
    });
    return '<figure><svg viewBox="0 0 560 236" width="100%" role="img" aria-label="' + tx("aria") + '" style="max-width:560px;font-family:var(--font-body,sans-serif)">' +
      '<rect x="62" y="28" width="466" height="160" fill="var(--surface-2,#edf1f6)" fill-opacity="0.45"/>' +
      grid +
      '<line x1="62" y1="88" x2="528" y2="88" stroke="var(--line-strong,#9facbd)" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<line x1="62" y1="188" x2="528" y2="188" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      '<line x1="62" y1="28" x2="62" y2="188" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      /* Bars: width 64, centres at 120, 236, 352, 468 */
      '<rect x="88" y="' + Y(10.0) + '" width="64" height="' + H(10.0) + '" fill="var(--muted,#566376)" fill-opacity="0.72" stroke="var(--ink-2,#364254)"/>' +
      '<rect x="204" y="' + Y(13.6) + '" width="64" height="' + H(13.6) + '" fill="var(--accent,#0a6c7d)" fill-opacity="0.85" stroke="var(--ink-2,#364254)"/>' +
      '<rect x="320" y="' + Y(12.8) + '" width="64" height="' + H(12.8) + '" fill="var(--good,#14724a)" fill-opacity="0.85" stroke="var(--ink-2,#364254)"/>' +
      '<rect x="436" y="' + Y(7.2) + '" width="64" height="' + H(7.2) + '" fill="var(--bad,#b93227)" fill-opacity="0.82" stroke="var(--ink-2,#364254)"/>' +
      /* Value labels */
      '<g font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">' +
      '<text x="120" y="' + (Number(Y(10.0)) - 6) + '">10.0</text>' +
      '<text x="236" y="' + (Number(Y(13.6)) - 6) + '">13.6</text>' +
      '<text x="352" y="' + (Number(Y(12.8)) - 6) + '">12.8</text>' +
      '<text x="468" y="' + (Number(Y(7.2)) - 6) + '">7.2</text>' +
      '</g>' +
      /* Annotations */
      '<text x="294" y="38" font-size="9" text-anchor="middle" fill="var(--accent-ink,#075363)" font-weight="700">' + tx("note1") + '</text>' +
      '<text x="468" y="96" font-size="9" text-anchor="middle" fill="var(--bad,#b93227)" font-weight="700">' + tx("note2") + '</text>' +
      /* X labels */
      '<g font-size="10" text-anchor="middle" fill="var(--ink,#101826)">' +
      '<text x="120" y="204" font-weight="700">' + tx("b0") + '</text><text x="120" y="217" font-size="9" fill="var(--muted,#566376)">' + tx("b0s") + '</text>' +
      '<text x="236" y="204" font-weight="700">' + tx("b1") + '</text><text x="236" y="217" font-size="9" fill="var(--muted,#566376)">' + tx("b1s") + '</text>' +
      '<text x="352" y="204" font-weight="700">' + tx("b2") + '</text><text x="352" y="217" font-size="9" fill="var(--muted,#566376)">' + tx("b2s") + '</text>' +
      '<text x="468" y="204" font-weight="700">' + tx("b3") + '</text><text x="468" y="217" font-size="9" fill="var(--muted,#566376)">' + tx("b3s") + '</text>' +
      '</g>' +
      '<text x="295" y="16" font-size="11.5" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">' + tx("title") + '</text>' +
      '<text x="18" y="108" font-size="10.5" text-anchor="middle" fill="var(--ink,#101826)" transform="rotate(-90 18 108)">' + tx("yAxis") + '</text>' +
      '</svg><figcaption>' + tx("title") + '.</figcaption></figure>';
  }

  function selectionModesSvg(lang) {
    var T = {
      aria: {
        en: "Three phenotype distribution graphs comparing directional selection (mean shifts toward one extreme), stabilising selection (distribution narrows around intermediate mean), and disruptive selection (bimodal peaks at both extremes)",
        ja: "方向性選択（平均が一端に偏る）、安定化選択（中間値付近に分布が狭まる）、分断選択（両端に2つのピークが生じる）を比較する表現型分布グラフ",
        zh: "比較定向選擇（平均值移向一端）、穩定選擇（分佈向中間平均值收窄）與分歧選擇（兩端出現雙峰）的三種表現型分佈圖"
      },
      h1: { en: "1. Directional selection", ja: "1. 方向性選択", zh: "1. 定向選擇" },
      h2: { en: "2. Stabilising selection", ja: "2. 安定化選択", zh: "2. 穩定選擇" },
      h3: { en: "3. Disruptive selection", ja: "3. 分断選択", zh: "3. 分歧選擇" },
      s1: { en: "Mean shifts →", ja: "平均が一端へ移動 →", zh: "平均值移向一端 →" },
      s2: { en: "Variance narrows", ja: "変異の幅が狭まる", zh: "變異範圍收窄" },
      s3: { en: "Both extremes favoured", ja: "両極端が有利になる", zh: "兩極端表現型均佔優" },
      ex1: { en: "e.g. antibiotic resistance", ja: "例：薬剤耐性菌", zh: "例：抗生素耐藥性" },
      ex2: { en: "e.g. human birth weight", ja: "例：ヒトの出生体重", zh: "例：人類出生體重" },
      ex3: { en: "e.g. seedcracker bill sizes", ja: "例：クチバシの二型", zh: "例：非洲黑腹裂籽雀喙大小" },
      orig: { en: "Original population", ja: "元の個体群", zh: "原有種群" },
      after: { en: "After selection", ja: "選択後", zh: "選擇後" },
      against: { en: "Selected against", ja: "不利な表現型", zh: "受負向選擇淘汰" },
      xAxis: { en: "Phenotype value →", ja: "表現型の値 →", zh: "表現型數值 →" }
    };
    var tx = function (k) { return T[k][lang] || T[k].en; };
    var idPfx = "d41-sm-" + lang;
    return '<figure><svg viewBox="0 0 660 236" width="100%" role="img" aria-label="' + tx("aria") + '" style="max-width:660px;font-family:var(--font-body,sans-serif)">' +
      '<defs><marker id="' + idPfx + '-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent,#0a6c7d)"/></marker></defs>' +
      /* Panel 1: Directional (x: 16..206) */
      '<rect x="16" y="28" width="190" height="148" fill="var(--surface-2,#edf1f6)" fill-opacity="0.45" stroke="var(--line,#d3dae5)"/>' +
      '<path d="M 28 174 C 55 174, 70 62, 98 62 C 126 62, 141 174, 168 174 Z" fill="var(--bad,#b93227)" fill-opacity="0.14"/>' +
      '<path d="M 28 174 C 55 174, 70 62, 98 62 C 126 62, 141 174, 168 174" fill="none" stroke="var(--muted,#566376)" stroke-width="1.8" stroke-dasharray="4 3"/>' +
      '<path d="M 62 174 C 89 174, 104 62, 132 62 C 160 62, 175 174, 200 174" fill="none" stroke="var(--accent,#0a6c7d)" stroke-width="2.6"/>' +
      '<line x1="98" y1="54" x2="98" y2="174" stroke="var(--muted,#566376)" stroke-width="1" stroke-dasharray="2 2"/>' +
      '<line x1="132" y1="54" x2="132" y2="174" stroke="var(--accent,#0a6c7d)" stroke-width="1.2" stroke-dasharray="2 2"/>' +
      '<line x1="100" y1="48" x2="128" y2="48" stroke="var(--accent,#0a6c7d)" stroke-width="1.8" marker-end="url(#' + idPfx + '-arr)"/>' +
      '<text x="111" y="18" font-size="11.5" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">' + tx("h1") + '</text>' +
      '<text x="111" y="191" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--accent-ink,#075363)">' + tx("s1") + '</text>' +
      '<text x="111" y="205" font-size="9" text-anchor="middle" fill="var(--muted,#566376)">' + tx("ex1") + '</text>' +

      /* Panel 2: Stabilising (x: 235..425) */
      '<rect x="235" y="28" width="190" height="148" fill="var(--surface-2,#edf1f6)" fill-opacity="0.45" stroke="var(--line,#d3dae5)"/>' +
      '<path d="M 244 174 C 276 174, 294 84, 330 84 C 366 84, 384 174, 416 174" fill="var(--bad,#b93227)" fill-opacity="0.14" stroke="var(--muted,#566376)" stroke-width="1.8" stroke-dasharray="4 3"/>' +
      '<path d="M 278 174 C 299 174, 311 46, 330 46 C 349 46, 361 174, 382 174" fill="var(--surface,#ffffff)" fill-opacity="0.55" stroke="var(--accent,#0a6c7d)" stroke-width="2.6"/>' +
      '<line x1="330" y1="38" x2="330" y2="174" stroke="var(--accent,#0a6c7d)" stroke-width="1.2" stroke-dasharray="2 2"/>' +
      '<text x="330" y="18" font-size="11.5" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">' + tx("h2") + '</text>' +
      '<text x="330" y="191" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--accent-ink,#075363)">' + tx("s2") + '</text>' +
      '<text x="330" y="205" font-size="9" text-anchor="middle" fill="var(--muted,#566376)">' + tx("ex2") + '</text>' +

      /* Panel 3: Disruptive (x: 454..644) */
      '<rect x="454" y="28" width="190" height="148" fill="var(--surface-2,#edf1f6)" fill-opacity="0.45" stroke="var(--line,#d3dae5)"/>' +
      '<path d="M 464 174 C 496 174, 514 84, 549 84 C 584 84, 602 174, 634 174" fill="none" stroke="var(--muted,#566376)" stroke-width="1.8" stroke-dasharray="4 3"/>' +
      '<path d="M 464 174 C 482 174, 491 74, 508 74 C 526 74, 534 152, 549 152 C 564 152, 572 74, 590 74 C 607 74, 616 174, 634 174" fill="none" stroke="var(--accent,#0a6c7d)" stroke-width="2.6"/>' +
      '<rect x="530" y="88" width="38" height="86" fill="var(--bad,#b93227)" fill-opacity="0.14"/>' +
      '<text x="549" y="18" font-size="11.5" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">' + tx("h3") + '</text>' +
      '<text x="549" y="191" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--accent-ink,#075363)">' + tx("s3") + '</text>' +
      '<text x="549" y="205" font-size="9" text-anchor="middle" fill="var(--muted,#566376)">' + tx("ex3") + '</text>' +

      /* Axes bottom lines */
      '<line x1="16" y1="176" x2="206" y2="176" stroke="var(--ink,#101826)" stroke-width="1.4"/>' +
      '<line x1="235" y1="176" x2="425" y2="176" stroke="var(--ink,#101826)" stroke-width="1.4"/>' +
      '<line x1="454" y1="176" x2="644" y2="176" stroke="var(--ink,#101826)" stroke-width="1.4"/>' +

      /* Legend */
      '<line x1="78" y1="224" x2="104" y2="224" stroke="var(--muted,#566376)" stroke-width="1.8" stroke-dasharray="4 3"/>' +
      '<text x="110" y="228" font-size="9.5" fill="var(--ink,#101826)">' + tx("orig") + '</text>' +
      '<line x1="250" y1="224" x2="276" y2="224" stroke="var(--accent,#0a6c7d)" stroke-width="2.6"/>' +
      '<text x="282" y="228" font-size="9.5" fill="var(--ink,#101826)">' + tx("after") + '</text>' +
      '<rect x="404" y="218" width="14" height="10" fill="var(--bad,#b93227)" fill-opacity="0.2" stroke="var(--bad,#b93227)" stroke-width="0.7"/>' +
      '<text x="424" y="228" font-size="9.5" fill="var(--ink,#101826)">' + tx("against") + '</text>' +
      '<text x="572" y="228" font-size="9.5" fill="var(--muted,#566376)">' + tx("xAxis") + '</text>' +
      '</svg><figcaption>' + tx("aria") + '.</figcaption></figure>';
  }

  function finchBeakSvg(lang) {
    var T = {
      aria: {
        en: "Histogram comparing beak depth distributions of medium ground finches before a severe drought (mean 9.5 mm) and among survivors after the drought (mean 10.2 mm), illustrating directional selection",
        ja: "干ばつ前（平均 9.5 mm）と干ばつ後の生存個体（平均 10.2 mm）におけるガラパゴスフィンチのクチバシの深さの分布を比較したヒストグラム（方向性選択）",
        zh: "嚴重乾旱前（平均 9.5 mm）與乾旱後存活個體（平均 10.2 mm）的中地雀喙深分佈直方圖對比，顯示定向選擇"
      },
      title: {
        en: "Medium ground finch beak depth before vs after severe drought",
        ja: "激しい干ばつ前後でのフィンチのクチバシの深さ",
        zh: "嚴重乾旱前後中地雀的喙深分佈"
      },
      xAxis: { en: "Beak depth / mm", ja: "クチバシの深さ / mm", zh: "喙深 / mm" },
      yAxis: { en: "Percentage of birds / %", ja: "個体の割合 / %", zh: "鳥類百分率 / %" },
      before: { en: "Before drought (mean 9.5 mm)", ja: "干ばつ前（平均 9.5 mm）", zh: "乾旱前（平均 9.5 mm）" },
      after: { en: "After drought (mean 10.2 mm)", ja: "干ばつ後（平均 10.2 mm）", zh: "乾旱後（平均 10.2 mm）" }
    };
    var tx = function (k) { return T[k][lang] || T[k].en; };
    /* Categories: 7.5, 8.5, 9.5, 10.5, 11.5 mm. y=180 at 0%, y=30 at 50% -> 3 px per % */
    var bins = [
      { lbl: "7.5", b: 6, a: 2 },
      { lbl: "8.5", b: 24, a: 8 },
      { lbl: "9.5", b: 40, a: 26 },
      { lbl: "10.5", b: 22, a: 42 },
      { lbl: "11.5", b: 8, a: 22 }
    ];
    var Y = function (v) { return (180 - v * 3).toFixed(1); };
    var bars = "";
    bins.forEach(function (d, i) {
      var x0 = 86 + i * 84;
      var hB = (d.b * 3).toFixed(1), hA = (d.a * 3).toFixed(1);
      bars += '<rect x="' + x0 + '" y="' + Y(d.b) + '" width="28" height="' + hB + '" fill="var(--muted,#566376)" fill-opacity="0.72"/>';
      bars += '<rect x="' + (x0 + 30) + '" y="' + Y(d.a) + '" width="28" height="' + hA + '" fill="var(--theme-d,#9c4808)" fill-opacity="0.85"/>';
      bars += '<text x="' + (x0 + 29) + '" y="196" font-size="10" text-anchor="middle" fill="var(--ink,#101826)">' + d.lbl + '</text>';
    });
    var grid = "";
    [0, 10, 20, 30, 40, 50].forEach(function (v) {
      grid += '<line x1="64" y1="' + Y(v) + '" x2="508" y2="' + Y(v) + '" stroke="var(--line,#d3dae5)" stroke-width="0.8"/>';
      grid += '<text x="56" y="' + (Number(Y(v)) + 4) + '" font-size="10" text-anchor="end" fill="var(--muted,#566376)">' + v + '</text>';
    });
    return '<figure><svg viewBox="0 0 540 232" width="100%" role="img" aria-label="' + tx("aria") + '" style="max-width:540px;font-family:var(--font-body,sans-serif)">' +
      grid +
      '<line x1="64" y1="180" x2="508" y2="180" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      '<line x1="64" y1="30" x2="64" y2="180" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      bars +
      '<rect x="74" y="213" width="12" height="10" fill="var(--muted,#566376)" fill-opacity="0.72"/>' +
      '<text x="90" y="222" font-size="9.5" fill="var(--ink,#101826)">' + tx("before") + '</text>' +
      '<rect x="284" y="213" width="12" height="10" fill="var(--theme-d,#9c4808)" fill-opacity="0.85"/>' +
      '<text x="300" y="222" font-size="9.5" fill="var(--ink,#101826)">' + tx("after") + '</text>' +
      '<text x="286" y="16" font-size="11" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">' + tx("title") + '</text>' +
      '<text x="286" y="209" font-size="10" text-anchor="middle" fill="var(--ink,#101826)">' + tx("xAxis") + '</text>' +
      '<text x="18" y="105" font-size="10" text-anchor="middle" fill="var(--ink,#101826)" transform="rotate(-90 18 105)">' + tx("yAxis") + '</text>' +
      '</svg></figure>';
  }

  IB.registerTopic({
    id: "D4.1",
    slug: "d4-1",
    theme: "D",
    level: 4,
    ahlOnly: false,
    title: L("Natural selection", "自然選択", "自然選擇"),
    guidingQuestions: [
      L("What processes can cause changes in allele frequencies within a population?",
        "個体群内の対立遺伝子頻度に変化をもたらす過程にはどのようなものがあるか。",
        "有哪些過程能導致種群內的等位基因頻率改變？"),
      L("What is the role of reproduction in the process of natural selection?",
        "自然選択の過程において、生殖はどのような役割を果たすか。",
        "繁殖在自然選擇過程中擔當甚麼角色？")
    ],
    summary: L(
      "Natural selection is the non-random process by which heritable traits that improve survival and reproductive fitness become more common across generations when populations overproduce offspring and face limited resources or selection pressures. Sexual selection can favour showy mate-attracting traits balanced against survival costs, as shown in John Endler's guppy experiments. At Higher Level, neo-Darwinism links natural selection to changes in gene-pool allele frequencies, distinguishes directional, stabilising and disruptive selection, applies the Hardy–Weinberg equations as a null model of equilibrium, and compares natural selection with artificial selection.",
      "自然選択とは、個体群が過剰な子をつくり限られた資源や選択圧に直面したとき、生存と繁殖の適応度を高める遺伝的形質が世代を経て多くなる非ランダムな過程です。性選択はジョン・エンドラーのグッピー実験のように捕食リスクとつり合う派手な形質を有利にすることがあります。上級レベル (AHL) では、ネオダーウィニズムとして自然選択を遺伝子プールの対立遺伝子頻度の変化と結び付け、方向性・安定性・分断選択を区別し、ハーディ＝ワインベルグの式を平衡の帰無モデルとして適用し、さらに人為選択と比較します。",
      "自然選擇是一種非隨機過程：當種群過度繁殖後代並面對有限資源或選擇壓力時，能提高存活與繁殖適應度的可遺傳性狀會在世代之間變得愈來愈普遍。正如約翰·恩德勒的孔雀魚實驗所示，性選擇能促進吸引配偶的鮮豔特徵並與捕食風險取得平衡。在高級程度 (AHL)，新達爾文主義把自然選擇與基因庫等位基因頻率的改變連結起來，區分定向、穩定與分歧選擇，運用哈代—溫伯格方程式作為平衡虛無模型，並比較自然選擇與人工選擇。"
    ),

    sections: [
      {
        ref: "D4.1.1",
        ahl: false,
        deeperTitle: L("Go deeper: Darwin–Wallace inductive reasoning vs Lamarckism", "もっと深く：ダーウィン＝ウォレスの帰納的推論とラマルク説", "深入探討：達爾文—華萊士歸納推理與拉馬克學說"),
        deeper: L(
          "<p><strong>How Darwin and Wallace built the theory by inductive reasoning:</strong></p>" +
          "<table><tr><th>Observation</th><th>Inference</th></tr>" +
          "<tr><td>1. Species have huge potential fertility and overproduce offspring, yet natural population sizes stay roughly stable over time.</td><td><strong>Struggle for existence:</strong> limited resources (food, water, light, space) mean most offspring die before reproducing.</td></tr>" +
          "<tr><td>2. Individuals in a population vary in traits, and much of that variation is heritable from parents to offspring.</td><td><strong>Differential survival &amp; reproduction:</strong> individuals with advantageous heritable traits survive better and leave more offspring.</td></tr>" +
          "<tr><td>3. Unequal reproductive success repeats every generation.</td><td><strong>Gradual adaptation:</strong> favourable heritable traits accumulate in the population over generations, driving evolutionary change.</td></tr></table>" +
          "<p><strong>Why this caused a paradigm shift (NOS):</strong> Lamarck proposed that individuals change purposefully during life through use and disuse and pass those <em>acquired</em> changes to offspring. Darwin–Wallace showed instead that random, pre-existing heritable variation is filtered by the environment—no goal-directed striving is involved.</p>",
          "<p><strong>ダーウィンとウォレスが帰納的推論で理論を築いた流れ：</strong></p>" +
          "<table><tr><th>観察</th><th>推論</th></tr>" +
          "<tr><td>1. 生物は膨大な繁殖能力をもち過剰な子をつくるが、自然の個体群サイズは長期的にほぼ一定に保たれている。</td><td><strong>生存競争：</strong>限られた資源（食物・水・光・空間）のため、多くの子は繁殖前に死ぬ。</td></tr>" +
          "<tr><td>2. 個体群内の個体には形質の変異があり、その多くは親から子へ遺伝する。</td><td><strong>生存と繁殖の差：</strong>有利な遺伝形質をもつ個体ほど生き残りやすく、多くの子を残す。</td></tr>" +
          "<tr><td>3. 繁殖成功の差が毎世代繰り返される。</td><td><strong>段階的な適応：</strong>有利な遺伝形質が世代を経て個体群に蓄積し、進化的な変化をもたらす。</td></tr></table>" +
          "<p><strong>なぜパラダイムシフトとなったか (NOS)：</strong>ラマルクは個体が一生の間に用不用で得た<em>獲得形質</em>が子に伝わると考えました。これに対しダーウィン＝ウォレスは、あらかじめ存在するランダムな遺伝的変異が環境によってふるいにかけられることを示し、目的志向の変化を否定しました。</p>",
          "<p><strong>達爾文與華萊士如何透過歸納推理建立學說：</strong></p>" +
          "<table><tr><th>觀察</th><th>推論</th></tr>" +
          "<tr><td>1. 物種繁殖潛力巨大並過度產生後代，但自然種群大小長期大致穩定。</td><td><strong>生存競爭：</strong>由於食物、水分、光照和空間等資源有限，大多數後代在繁殖前死亡。</td></tr>" +
          "<tr><td>2. 種群個體之間存在性狀變異，而且當中許多變異可由親代遺傳給後代。</td><td><strong>存活與繁殖差異：</strong>擁有有利可遺傳性狀的個體更易存活並留下較多後代。</td></tr>" +
          "<tr><td>3. 不均等的繁殖成功每代重複。</td><td><strong>漸進適應：</strong>有利的可遺傳性狀隨世代在種群中累積，推動演化改變。</td></tr></table>" +
          "<p><strong>為何引發科學典範轉移 (NOS)：</strong>拉馬克認為個體生前因「用進廢退」獲得的<em>後天性狀</em>會遺傳給後代；達爾文—華萊士則證明環境是篩選預先存在的可遺傳變異，不涉及生物刻意追求改變。</p>"
        ),
        heading: L("Natural selection as the mechanism driving evolutionary change", "進化的変化を駆動する機構としての自然選択", "自然選擇作為推動演化的機制"),
        body: L(
          "<p><strong>Natural selection</strong> is the primary mechanism that drives adaptive evolutionary change in populations. Developed independently by <strong>Charles Darwin</strong> and <strong>Alfred Russel Wallace</strong> through <strong>inductive reasoning</strong> from decades of biogeographical, fossil and breeding observations, natural selection has acted continuously over billions of years to generate Earth's vast biodiversity.</p>" +
          "<p>Natural selection is not random chance: although the underlying genetic variations arise randomly, which individuals survive and reproduce depends consistently on how well their inherited traits fit their environment.</p>" +
          "<p><strong>A scientific paradigm shift (NOS):</strong> before Darwin and Wallace, Jean-Baptiste Lamarck proposed that organisms acquire new traits during their lifetime by using or disusing organs and pass those acquired traits to offspring (Lamarckism). Evidence overwhelmingly falsified Lamarckism and shifted biology to the Darwin–Wallace paradigm: evolution occurs because <em>pre-existing heritable differences</em> lead to unequal survival and reproduction over generations.</p>",
          "<p><strong>自然選択 (natural selection)</strong> は、個体群における適応的な進化的変化を駆動する主要な機構です。<strong>チャールズ・ダーウィン</strong>と<strong>アルフレッド・ラッセル・ウォレス</strong>が生物地理学・化石・育種の膨大な観察から<strong>帰納的推論 (inductive reasoning)</strong> によって独立に導き出したこの機構は、数十億年にわたり絶えず働き、地球の豊かな生物多様性を生み出してきました。</p>" +
          "<p>自然選択は単なる偶然ではありません。もとになる遺伝的変異はランダムに生じますが、どの個体が生き残り繁殖するかは、受け継いだ形質が環境にどれだけ適しているかによって一貫して決まります。</p>" +
          "<p><strong>科学におけるパラダイムシフト (NOS)：</strong>ダーウィンとウォレス以前、ラマルクは生物が一生の間に器官の用不用によって得た形質を子に伝えるというラマルク説を唱えました。しかし証拠によってラマルク説は否定され、生物学は「<em>あらかじめ存在する遺伝的変異</em>が世代を超えた生存・繁殖の差を生んで進化が起こる」というダーウィン＝ウォレスのパラダイムへと転換しました。</p>",
          "<p><strong>自然選擇 (natural selection)</strong> 是推動種群產生適應性演化的主要機制。<strong>查爾斯·達爾文</strong>與<strong>阿爾弗雷德·羅素·華萊士</strong>根據多年生物地理學、化石及育種觀察，透過<strong>歸納推理 (inductive reasoning)</strong> 獨立提出這套機制；它在數十億年間持續運作，造就地球龐大的生物多樣性。</p>" +
          "<p>自然選擇並非純粹靠運氣：雖然底層的遺傳變異隨機產生，但哪些個體能存活和繁殖，始終取決於牠們繼承的性狀是否適合當時的環境。</p>" +
          "<p><strong>科學典範轉移 (NOS)：</strong>在達爾文與華萊士之前，拉馬克曾提出生物在一生中因器官用進廢退而獲得的性狀會遺傳給後代（拉馬克學說）。大量證據否證了拉馬克學說，使生物學轉向達爾文—華萊士典範：演化源於<em>預先存在的可遺傳差異</em>在世代間造成不均等的存活與繁殖。</p>"
        )
      },

      {
        ref: "D4.1.2",
        ahl: false,
        heading: L("Mutation and sexual reproduction generate variation", "突然変異と有性生殖が変異を生み出す役割", "突變與有性生殖產生變異的角色"),
        body: L(
          "<p>Natural selection cannot work if every individual in a population is genetically identical. Two biological processes generate the heritable genetic variation on which selection acts:</p>" +
          "<ul><li><strong>Mutation (the original source of new alleles):</strong> random changes in DNA base sequences (such as base substitutions, insertions or deletions in germ-line cells) create <strong>brand-new alleles</strong> that never existed before. Most mutations are neutral or harmful, but occasionally a new allele is beneficial in a given environment.</li>" +
          "<li><strong>Sexual reproduction (reshuffling existing alleles):</strong> does <em>not</em> create new alleles, but generates vast numbers of new combinations of alleles in every generation through three steps:<ul>" +
          "<li><strong>Crossing over</strong> between non-sister chromatids of homologous chromosomes during prophase I of meiosis;</li>" +
          "<li><strong>Random orientation</strong> of homologous chromosome pairs at metaphase I of meiosis (yielding 2<sup><em>n</em></sup> chromosome combinations per parent);</li>" +
          "<li><strong>Random fertilisation</strong> (fusion of any genetically unique male gamete with any genetically unique female gamete).</li></ul></li></ul>" +
          "<p>Strictly asexual organisms lack meiotic reshuffling and depend solely on mutations (plus horizontal gene transfer in bacteria) for new variation, so they adapt more slowly when environments change rapidly.</p>",
          "<p>個体群内のすべての個体が遺伝的に同一であれば、自然選択は働きません。選択の材料となる遺伝的変異は、次の2つの過程によって生み出されます。</p>" +
          "<ul><li><strong>突然変異 (mutation、新しい対立遺伝子の根源)：</strong>生殖細胞の DNA 塩基配列にランダムな変化（塩基置換・挿入・欠失など）が起こると、これまで存在しなかった<strong>まったく新しい対立遺伝子</strong>が生まれます。多くは中立または有害ですが、ある環境では有利になることがあります。</li>" +
          "<li><strong>有性生殖 (sexual reproduction、既存の対立遺伝子の組み替え)：</strong>新しい対立遺伝子は<em>つくりません</em>が、毎世代膨大な数の新しい対立遺伝子の組み合わせを生み出します。<ul>" +
          "<li>減数第一分裂前期における相同染色体の非姉妹染色分体間での<strong>乗換え (crossing over)</strong>；</li>" +
          "<li>減数第一分裂中期における相同染色体対の<strong>ランダムな配列 (random orientation)</strong>（1個体あたり 2<sup><em>n</em></sup> 通り）；</li>" +
          "<li><strong>ランダムな受精 (random fertilisation)</strong>（遺伝的に異なる配偶子どうしの合体）。</li></ul></li></ul>" +
          "<p>無性生殖のみを行う生物は減数分裂による組み替えがないため、新たな変異を突然変異（細菌では水平伝播も）だけに頼り、急激な環境変化への適応が遅くなりやすくなります。</p>",
          "<p>如果種群內每個個體的遺傳組成都完全相同，自然選擇便無法運作。自然選擇所作用的遺傳變異由兩個過程產生：</p>" +
          "<ul><li><strong>突變 (mutation，新等位基因的原始來源)：</strong>生殖細胞 DNA 鹼基序列的隨機改變（如鹼基替換、插入或缺失）會創造前所未有的<strong>全新等位基因</strong>。大多數突變屬中性或有害，但偶爾有新等位基因在特定環境下變得有利。</li>" +
          "<li><strong>有性生殖 (sexual reproduction，重新洗牌現有等位基因)：</strong>不會創造新等位基因，但透過三個步驟在每一代產生海量新等位基因組合：<ul>" +
          "<li>減數分裂前期 I 同源染色體非姊妹染色單體之間的<strong>互換 (crossing over)</strong>；</li>" +
          "<li>減數分裂中期 I 同源染色體對的<strong>隨機排列 (random orientation)</strong>（每個親本產生 2<sup><em>n</em></sup> 種組合）；</li>" +
          "<li><strong>隨機受精 (random fertilisation)</strong>（任何獨特雄配子與任何獨特雌配子隨機融合）。</li></ul></li></ul>" +
          "<p>純無性生殖生物沒有減數分裂洗牌，僅依賴突變（以及細菌的基因水平轉移）產生變異，因此在環境劇變時適應較慢。</p>"
        )
      },

      {
        ref: "D4.1.3–4",
        ahl: false,
        heading: L("Overproduction, competition and abiotic selection pressures", "過剰生産・資源競争と非生物的選択圧", "過度繁殖、資源競爭與非生物選擇壓力"),
        body: L(
          "<p><strong>Overproduction of offspring and competition (D4.1.3):</strong> most species produce far more seeds, eggs or offspring than the habitat's <strong>carrying capacity (<em>K</em>)</strong> can support. Because essential resources are limited, population growth stalls and individuals face intense <strong>intraspecific competition</strong>—either <strong>direct</strong> (fighting over territory or mates) or <strong>indirect</strong> (consuming limited food, water, soil nitrates or sunlight before rivals can).</p>" +
          "<p><strong>Selection pressures (D4.1.4):</strong> any environmental factor that alters which individuals survive and reproduce is a <strong>selection pressure</strong>. Selection pressures are grouped into two categories:</p>" +
          "<table><tr><th>Category</th><th>Examples</th><th>Effect on population</th></tr>" +
          "<tr><td><strong>Biotic selection pressures</strong></td><td>Predation, pathogens/disease, parasites, interspecific and intraspecific competition, mate choice</td><td>Often density-dependent; intensify as crowding increases.</td></tr>" +
          "<tr><td><strong>Abiotic selection pressures</strong></td><td>Temperature extremes (frost, heatwaves), drought/water availability, soil or water pH, salinity, light intensity</td><td>Often <strong>density-independent</strong>; shift survival towards individuals with physiological or structural tolerances matching the new abiotic conditions.</td></tr></table>" +
          "<p>For example, prolonged drought on a Galápagos island shifts available seeds from soft and small to large and hard, creating a strong abiotic-driven food selection pressure on finch beak size.</p>",
          "<p><strong>過剰生産と資源をめぐる競争 (D4.1.3)：</strong>ほとんどの種は、生息地の<strong>環境収容力 (<em>K</em>)</strong> が支えられる数をはるかに超える種子・卵・子をつくります。資源が限られているため個体数の増加には限界があり、個体は激しい<strong>種内競争 (intraspecific competition)</strong> にさらされます。競争には<strong>直接競争</strong>（縄張りや配偶相手をめぐる争い）と<strong>間接競争</strong>（他個体より先に限られた食物・水・無機養分・光を消費すること）があります。</p>" +
          "<p><strong>選択圧 (selection pressures, D4.1.4)：</strong>どの個体が生き残り繁殖するかに差を生じさせる環境要因はすべて選択圧と呼ばれ、次の2種類に分けられます。</p>" +
          "<table><tr><th>区分</th><th>例</th><th>個体群への働き</th></tr>" +
          "<tr><td><strong>生物的選択圧</strong></td><td>捕食、病原体・病気、寄生、種間・種内競争、配偶者選択</td><td>多くの場合、密度依存的であり、過密になるほど強まる。</td></tr>" +
          "<tr><td><strong>非生物的選択圧</strong></td><td>極端な温度（霜・熱波）、干ばつ・水分量、土壌・水の pH、塩分濃度、光量</td><td>多くの場合、<strong>密度非依存的</strong>であり、新しい非生物的環境への耐性をもつ個体を有利にする。</td></tr></table>" +
          "<p>たとえばガラパゴス諸島で干ばつが続くと、小粒で柔らかい種子が減って大きく硬い種子ばかりになり、フィンチのクチバシの大きさに対する強い選択圧が生じます。</p>",
          "<p><strong>過度繁殖與資源競爭 (D4.1.3)：</strong>大多數物種產生的種子、卵或後代遠超生境的<strong>環境承載力 (<em>K</em>)</strong>。由於必需資源有限，種群增長受阻，個體之間出現激烈的<strong>種內競爭</strong>——包括<strong>直接競爭</strong>（爭奪領地或配偶）與<strong>間接競爭</strong>（搶先消耗有限的食物、水分、土壤礦物或光照）。</p>" +
          "<p><strong>選擇壓力 (selection pressures, D4.1.4)：</strong>任何影響不同個體存活和繁殖機會的環境因素都稱為選擇壓力，可分為兩大類：</p>" +
          "<table><tr><th>類別</th><th>例子</th><th>對種群的作用</th></tr>" +
          "<tr><td><strong>生物選擇壓力</strong></td><td>捕食、病原體／疾病、寄生蟲、種間及種內競爭、配偶選擇</td><td>通常具密度依賴性，隨種群擁擠而加劇。</td></tr>" +
          "<tr><td><strong>非生物選擇壓力</strong></td><td>極端溫度（嚴霜、熱浪）、乾旱／水分供應、土壤或水體 pH、鹽度、光照強度</td><td>通常為<strong>密度無關</strong>，有利於生理或結構耐受範圍符合新環境的個體存活。</td></tr></table>" +
          "<p>例如加拉帕戈斯群島持續乾旱會令細軟種子消失、只剩大而堅硬的種子，從而對地雀喙的大小產生強烈的選擇壓力。</p>"
        )
      },

      {
        ref: "D4.1.5–6",
        ahl: false,
        heading: L("Differential fitness and the requirement for heritable traits", "適応度・生存・繁殖の差と形質の遺伝性", "適應度差異與可遺傳性狀的必要條件"),
        body: L(
          "<p><strong>Differential adaptation, survival and fitness (D4.1.5):</strong> individuals whose inherited traits better suit current selection pressures are better adapted. They have higher biological <strong>fitness</strong>—meaning they are more likely to survive to reproductive age, attract mates, and pass more copies of their alleles into the next generation.</p>" +
          "<p>Crucially, <strong>individual organisms do not evolve</strong> during their lifetime; an individual either lives or dies with the alleles it inherited. Rather, <strong>populations evolve over generations</strong> as the proportions of advantageous heritable traits rise.</p>" +
          "<p><strong>Why traits must be heritable (D4.1.6):</strong> natural selection can produce evolutionary change <em>only</em> if the favoured trait is <strong>heritable</strong> (encoded in genes transmitted via gametes). Traits developed during an organism's lifetime without changing DNA in germ cells are <strong>acquired characteristics</strong> and are <em>not</em> inherited:</p>" +
          "<table><tr><th>Trait example</th><th>Heritable?</th><th>Can natural selection act on it?</th></tr>" +
          "<tr><td>Dark melanin wing allele in peppered moths; antibiotic-resistance plasmid in bacteria</td><td><strong>Yes</strong> (genetic)</td><td><strong>Yes</strong> — passed to offspring, raising allele frequency across generations.</td></tr>" +
          "<tr><td>Enlarged leg muscles from running; sun-tanned skin; clipped tail or scar</td><td><strong>No</strong> (acquired)</td><td><strong>No</strong> — offspring inherit the parent's DNA sequence, not acquired body changes.</td></tr></table>",
          "<p><strong>適応・生存・繁殖の差と適応度 (D4.1.5)：</strong>現在の選択圧に適した遺伝的形質をもつ個体ほど適応度が高いといえます。生物学における<strong>適応度 (fitness)</strong> とは、繁殖年齢まで生き残り、より多くの子を残して次世代に自身の対立遺伝子のコピーを多く伝える相対的な能力を指します。</p>" +
          "<p>極めて重要な点として、<strong>個体は一生の間に進化しません</strong>。個体は生まれ持った対立遺伝子のまま生きるか死ぬかであり、世代を経て有利な遺伝的形質の割合が増えることで<strong>個体群が進化します</strong>。</p>" +
          "<p><strong>形質が遺伝性でなければならない理由 (D4.1.6)：</strong>自然選択が進化的な変化を起こすには、有利な形質が配偶子を通じて伝わる<strong>遺伝性 (heritable)</strong> のものでなければなりません。生殖細胞の DNA を変えずに一生の間に身についた<strong>獲得形質 (acquired characteristics)</strong> は次世代に伝わりません。</p>" +
          "<table><tr><th>形質の例</th><th>遺伝するか</th><th>自然選択で進化するか</th></tr>" +
          "<tr><td>オオシモフリエダシャクの黒色メラニン対立遺伝子／細菌の薬剤耐性プラスミド</td><td><strong>はい</strong>（遺伝的）</td><td><strong>はい</strong> — 子に伝わり世代を経て頻度が増える。</td></tr>" +
          "<tr><td>トレーニングで発達した脚の筋肉／日焼け／切り落とした尾や傷跡</td><td><strong>いいえ</strong>（獲得形質）</td><td><strong>いいえ</strong> — 子は親の DNA 配列を受け継ぎ、後天的変化は受け継がない。</td></tr></table>",
          "<p><strong>適應、存活與適應度差異 (D4.1.5)：</strong>擁有更符合當前選擇壓力的遺傳性狀的個體適應較佳，具有較高的生物學<strong>適應度 (fitness)</strong>——意即更有可能存活至繁殖年齡、成功交配並把更多等位基因複本傳給下一代。</p>" +
          "<p>關鍵原則：<strong>個體在一生中不會演化</strong>；個體只會帶着與生俱來的等位基因存活或死亡，真正隨世代改變性狀比例並發生演化的是<strong>種群</strong>。</p>" +
          "<p><strong>性狀必須可遺傳的原因 (D4.1.6)：</strong>自然選擇只有在有利性狀屬<strong>可遺傳 (heritable)</strong>（編碼於可經配子傳遞的基因中）時才能引致演化。在個體一生中形成、但沒有改變生殖細胞 DNA 的變化屬於<strong>獲得性狀 (acquired characteristics)</strong>，不會遺傳給後代：</p>" +
          "<table><tr><th>性狀例子</th><th>可遺傳？</th><th>能否被自然選擇推動演化？</th></tr>" +
          "<tr><td>樺尺蠖深色黑色素等位基因；細菌抗藥性質體</td><td><strong>是</strong>（遺傳性）</td><td><strong>能</strong> — 傳給後代，使等位基因頻率隨世代上升。</td></tr>" +
          "<tr><td>跑步訓練發達的腿部肌肉；曬黑皮膚；剪短的尾巴或疤痕</td><td><strong>否</strong>（獲得性狀）</td><td><strong>不能</strong> — 後代只繼承親代的 DNA 序列，不繼承後天身體改變。</td></tr></table>"
        ),
        examTip: L(
          "In IB answers, define biological fitness as survival AND reproductive contribution (leaving fertile offspring), never merely \"physical strength\"—and always state that populations evolve across generations, not individuals.",
          "IBの解答では、適応度 (fitness) を単なる「体力の強さ」ではなく「生存して生殖可能な子を残す貢献度」と定義し、「進化するのは個体ではなく世代を超えた個体群である」と明記しましょう。",
          "在 IB 考試作答中，把生物適應度 (fitness) 定義為「存活並繁殖可育後代的相對能力」，切忌寫成「體格強壯」；同時務必寫明演化發生在跨世代的種群而非單一個體。"
        )
      },

      {
        ref: "D4.1.7–8",
        ahl: false,
        widget: "natural-selection",
        widgetOptions: { tab: 0 },
        deeperTitle: L("Go deeper: Designing Endler's mesocosm pond experiment", "もっと深く：エンドラーのメソコスム池実験の設計と評価", "深入探討：分析恩德勒孔雀魚池塘模型的實驗設計"),
        deeper: L(
          "<p><strong>Why Endler used controlled greenhouse ponds instead of relying only on wild streams:</strong></p>" +
          "<ul><li>In wild Trinidad streams, upstream and downstream pools differ in light, water flow, temperature, gravel colour and predator species at the same time (confounding variables).</li>" +
          "<li>In the greenhouse, Endler set up <strong>10 identical ponds</strong> with identical water depth, gravel (fine or coarse), food, temperature and an identical diverse starting population of guppies, varying <strong>only</strong> the predator treatment:<ul>" +
          "<li><strong>No predator (control):</strong> isolates pure female mate choice.</li>" +
          "<li><strong>Killifish (<em>Rivulus hartii</em>):</strong> weak predator that mostly eats juveniles, leaving adult males free to display bright spots.</li>" +
          "<li><strong>Pike-cichlid (<em>Crenicichla alta</em>):</strong> dangerous visual predator targeting conspicuous adult males.</li></ul></li></ul>" +
          "<p><strong>Key experimental controls &amp; limitations:</strong></p>" +
          "<ul><li><strong>Strengths:</strong> isolates predation intensity as the independent variable; replication across multiple ponds confirms repeatability; rapid guppy generation time allows tracking evolution across ~15 generations within 2 years.</li>" +
          "<li><strong>Limitations:</strong> simplified ponds lack natural parasites, seasonal stream floods, and other competing fish present in wild Trinidadian rivers.</li></ul>",
          "<p><strong>エンドラーが野生の川だけでなく温室池のモデル実験を行った理由：</strong></p>" +
          "<ul><li>トリニダード島の野生の川では、上流と下流で捕食者の種類だけでなく光量・水流・水温・砂利の色なども同時に異なる（交絡変数）。</li>" +
          "<li>そこで温室内に水深・砂利・餌・水温をそろえた<strong>10個の同一な池</strong>をつくり、同じ多様なグッピー集団を入れた上で<strong>捕食者の有無・種類だけ</strong>を変えました。<ul>" +
          "<li><strong>捕食者なし（対照）：</strong>メスの配偶者選択だけの影響を分離。</li>" +
          "<li><strong>キリフィッシュ（弱い捕食者）：</strong>主に幼魚を食べるため、成魚オスの派手な斑点が有利のまま残る。</li>" +
          "<li><strong>パイクシクリッド（強い視覚捕食者）：</strong>目立つ成魚オスを優先的に狙う。</li></ul></li></ul>" +
          "<p><strong>実験モデルの長所と限界：</strong></p>" +
          "<ul><li><strong>長所：</strong>捕食圧を独立変数として分離でき、複数池での反復実験が可能。世代交代が速いため約2年で約15世代の進化を追跡できた。</li>" +
          "<li><strong>限界：</strong>単純化された池には野生の川の寄生虫・洪水・他の競争魚などが存在しない。</li></ul>",
          "<p><strong>為何恩德勒採用受控溫室池塘而不單靠野外溪流觀察：</strong></p>" +
          "<ul><li>在千里達野外溪流中，上游與下游水潭同時在光照、水流、水溫、礫石顏色及捕食者種類上存在差異（干擾變量）。</li>" +
          "<li>在溫室內，恩德勒設置 <strong>10 個條件相同的池塘</strong>（水深、礫石、食物、水溫與起始多樣孔雀魚種群完全一致），只改變<strong>捕食者處理</strong>：<ul>" +
          "<li><strong>無捕食者（對照組）：</strong>隔離純粹的雌魚配偶選擇效應。</li>" +
          "<li><strong>鱂魚（弱捕食者）：</strong>主要捕食幼魚，讓成年雄魚仍可保留鮮豔斑點吸引雌魚。</li>" +
          "<li><strong>梭鱸慈鯛（強視覺捕食者）：</strong>專門捕獵顯眼的成年雄魚。</li></ul></li></ul>" +
          "<p><strong>實驗模型的優勢與局限：</strong></p>" +
          "<ul><li><strong>優勢：</strong>成功把捕食強度隔離為獨立變量；多池重複驗證重現性；孔雀魚世代短，兩年內可追蹤約 15 代演化。</li>" +
          "<li><strong>局限：</strong>簡化的人工池缺乏野生溪流的寄生蟲、季節性洪水與其他競爭魚類。</li></ul>"
        ),
        heading: L("Sexual selection and John Endler's guppy experiments", "性選択とジョン・エンドラーのグッピー実験", "性選擇與約翰·恩德勒的孔雀魚實驗"),
        body: L(
          "<p><strong>Sexual selection (D4.1.7):</strong> a selection pressure arising from competition for mates rather than survival alone. It operates in two main ways:</p>" +
          "<ul><li><strong>Mate choice (intersexual selection):</strong> one sex (often females) chooses mates based on conspicuous traits—such as bright plumage in birds of paradise and peacocks, elaborate courtship dances, or colourful spots in male guppies—signalling health and good alleles.</li>" +
          "<li><strong>Intrasexual competition:</strong> members of one sex (often males) compete directly with rivals for access to mates using larger body size, horns, antlers (e.g. red deer stags) or territorial displays.</li></ul>" +
          "<p>Sexual selection often creates an evolutionary <strong>trade-off</strong>: bright colours or oversized ornaments attract mates (raising reproductive fitness) but also attract predators or cost energy (lowering survival).</p>" +
          "<p><strong>John Endler's guppy experiments (D4.1.8):</strong> in Trinidadian streams, male guppies (<em>Poecilia reticulata</em>) carry heritable blue, orange and black spots. Females prefer brightly spotted males, whereas visual predators eat conspicuous males. Endler modelled this balance in controlled greenhouse ponds stocked with an identical diverse guppy population:</p>" +
          "<ul><li><strong>No predator (control) &amp; weak predator (killifish, <em>Rivulus hartii</em>):</strong> adult males faced low predation risk, so female mate choice dominated—mean spot number, spot size and colour diversity <strong>increased</strong> strongly over ~15 generations.</li>" +
          "<li><strong>Dangerous visual predator (pike-cichlid, <em>Crenicichla alta</em>):</strong> predation outweighed female preference—conspicuous males were eaten before breeding, so mean spot number and size <strong>decreased</strong>, leaving duller males better camouflaged against the pond gravel.</li></ul>" +
          endlerGuppySvg("en") +
          "<p>Explore Tab 1 of the interactive simulator below to adjust predation pressure and female mate preference in Endler's guppy ponds.</p>",
          "<p><strong>性選択 (sexual selection, D4.1.7)：</strong>生存そのものではなく、配偶相手を獲得する競争から生じる選択圧です。主に次の2つの形で働きます。</p>" +
          "<ul><li><strong>配偶者選択 (性間選択)：</strong>一方の性（多くはメス）が、健康や優れた対立遺伝子を示す目立つ形質（極楽鳥（フウチョウ）やクジャクの飾り羽、求愛行動、オスのグッピーの鮮やかな斑点など）を基準に相手を選ぶ。</li>" +
          "<li><strong>性内競争：</strong>同性（多くはオス）が大きな体格、角や枝角（アカシカの雄など）、縄張り争いを通じて直接ライバルを退け、交配機会を奪い合う。</li></ul>" +
          "<p>性選択はしばしば<strong>トレードオフ (trade-off)</strong> を生みます。派手な体色や大きな装飾は配偶相手を引き付け繁殖成功を高める一方、捕食者に見つかりやすくなり生存率を下げます。</p>" +
          "<p><strong>ジョン・エンドラーのグッピー実験 (D4.1.8)：</strong>トリニダード島のグッピー (<em>Poecilia reticulata</em>) のオスは遺伝性の青・橙・黒の斑点をもちます。メスは鮮やかな斑点のオスを好みますが、視覚に頼る捕食者は目立つオスを狙います。エンドラーは温室内の対照池に同じ多様なグッピー集団を入れ、選択圧を実験的に制御しました。</p>" +
          "<ul><li><strong>捕食者なし (対照) および弱い捕食者 (キリフィッシュ)：</strong>成魚オスへの捕食圧が低いためメスの配偶者選択が優り、約15世代後にオスの平均斑点数・大きさ・色彩の多様性が大きく<strong>増加</strong>しました。</li>" +
          "<li><strong>危険な視覚捕食者 (パイクシクリッド)：</strong>捕食圧がメスの好みを上回り、目立つオスが繁殖前に食べられるため平均斑点数と大きさが<strong>減少</strong>し、砂利に紛れる地味な体色が有利になりました。</li></ul>" +
          endlerGuppySvg("ja") +
          "<p>下のインタラクティブ（タブ1）で、捕食圧とメスの選好性を変えてグッピー斑点数の変化を確かめましょう。</p>",
          "<p><strong>性選擇 (sexual selection, D4.1.7)：</strong>源於爭奪配偶而非單純存活的選擇壓力，主要透過兩種途徑運作：</p>" +
          "<ul><li><strong>配偶選擇 (intersexual selection)：</strong>其中一方性別（常為雌性）根據顯眼特徵（如極樂鳥與孔雀華麗羽毛、求偶舞或雄孔雀魚的鮮豔斑點）挑選健康及擁有優良基因的伴侶。</li>" +
          "<li><strong>同性內競爭 (intrasexual competition)：</strong>同性個體（常為雄性）憑藉較大體型、角（如雄紅鹿的鹿角）或領地爭奪直接擊敗對手以贏得交配權。</li></ul>" +
          "<p>性選擇往往帶來演化<strong>權衡 (trade-off)</strong>：鮮豔色彩或巨大裝飾雖吸引配偶並提高繁殖適應度，卻同時招來捕食者或消耗能量而降低存活率。</p>" +
          "<p><strong>約翰·恩德勒的孔雀魚實驗 (D4.1.8)：</strong>在千里達溪流中，雄孔雀魚 (<em>Poecilia reticulata</em>) 身上有可遺傳的藍、橙、黑斑點。雌魚偏好斑點鮮豔的雄魚，而視覺捕食者專挑顯眼個體獵食。恩德勒在溫室控制池塘放入完全相同的多樣化孔雀魚起始種群：</p>" +
          "<ul><li><strong>無捕食者（對照）與弱捕食者（鱂魚）：</strong>成年雄魚受捕食風險低，雌魚選擇佔主導，經過約 15 代後雄魚平均斑點數、斑點大小及色彩多樣性均顯著<strong>上升</strong>。</li>" +
          "<li><strong>危險視覺捕食者（梭鱸慈鯛）：</strong>捕食壓力壓過雌魚偏好，顯眼雄魚在繁殖前被吃掉，平均斑點數與大小因而<strong>下降</strong>，留下體色較暗啞、能融入池底礫石偽裝的雄魚。</li></ul>" +
          endlerGuppySvg("zh") +
          "<p>可使用下方互動模擬器的第 1 個分頁，調校捕食壓力與雌魚偏好以觀察斑點數變化。</p>"
        )
      },

      {
        ref: "D4.1.9–11",
        ahl: true,
        heading: L("Gene pools, allele frequencies and neo-Darwinism (AHL)", "遺伝子プール・対立遺伝子頻度とネオダーウィニズム (AHL)", "基因庫、等位基因頻率與新達爾文主義 (AHL)"),
        body: L(
          "<p><strong>The gene pool (D4.1.9):</strong> a <strong>gene pool</strong> is the complete collection of all alleles of all genes in a sexually reproducing population at a given time. If barriers restrict interbreeding only partially, occasional movement of individuals or gametes transfers alleles between populations—this is <strong>gene flow</strong>. When populations become completely geographically isolated, gene flow drops to zero.</p>" +
          "<p><strong>Allele frequencies in isolated populations (D4.1.10):</strong> the <strong>allele frequency</strong> is the proportion (between 0 and 1, or 0%–100%) of all copies of a gene in a population made up of a particular allele. For a diploid population of <em>N</em> individuals (carrying 2<em>N</em> gene copies):</p>" +
          "<p><strong>Frequency of allele <em>A</em> = (2 × count of <em>AA</em> + count of <em>Aa</em>) ÷ (2<em>N</em>)</strong></p>" +
          "<p>Geographically isolated populations frequently diverge in allele frequencies because each population experiences different local selection pressures, different random mutations, minimal gene flow, and chance fluctuations (genetic drift). You can inspect real human allele-frequency differences across geographic regions by querying genomic databases such as <strong>gnomAD</strong> or the <strong>1000 Genomes Project</strong> (for instance comparing lactase-persistence or sickle-cell allele frequencies across continents).</p>" +
          "<p><strong>Neo-Darwinism (D4.1.11):</strong> Darwin did not know about DNA, genes or Mendelian alleles. <strong>Neo-Darwinism</strong> (the Modern Synthesis) unites Darwin–Wallace natural selection with Mendelian and molecular genetics. It defines evolution quantitatively as a <strong>change in allele frequencies in a population's gene pool over generations</strong>. Natural selection is the main mechanism shifting allele frequencies directionally toward adaptation, alongside mutation, gene flow and random genetic drift.</p>",
          "<p><strong>遺伝子プール (gene pool, D4.1.9)：</strong>ある時点において、有性生殖を行う1つの個体群がもつすべての遺伝子のすべての対立遺伝子の総体を<strong>遺伝子プール</strong>といいます。集団間の障壁が完全でない場合、個体の移動や配偶子の運搬によって対立遺伝子が移動する<strong>遺伝子の流動 (gene flow)</strong> が起きます。地理的に完全に隔離されると遺伝子の流動はゼロになります。</p>" +
          "<p><strong>隔離された個体群の対立遺伝子頻度 (D4.1.10)：</strong><strong>対立遺伝子頻度 (allele frequency)</strong> とは、個体群内のその遺伝子の全コピーのうち特定の対立遺伝子が占める割合 (0〜1) です。二倍体の個体群 <em>N</em> 個体（対立遺伝子総数 2<em>N</em> 個）では次の式で計算します。</p>" +
          "<p><strong>対立遺伝子 <em>A</em> の頻度 ＝ (2 × <em>AA</em> 個体数 ＋ <em>Aa</em> 個体数) ÷ (2<em>N</em>)</strong></p>" +
          "<p>地理的に隔離された個体群どうしでは、地域ごとの選択圧の違い、別々に生じる突然変異、遺伝子の流動の欠如、および偶然の変動（遺伝的浮動）により対立遺伝子頻度が異なってきます。<strong>gnomAD</strong> や <strong>1000 Genomes Project</strong> などのゲノムデータベースを検索すると、地域集団間でのヒト対立遺伝子頻度（例：ラクターゼ持続性や鎌状赤血球対立遺伝子）の違いを実際に確認できます。</p>" +
          "<p><strong>ネオダーウィニズム (neo-Darwinism, D4.1.11)：</strong>ダーウィン自身は DNA やメンデルの対立遺伝子を知りませんでした。ネオダーウィニズム（現代総合説）は自然選択説とメンデル遺伝学・分子遺伝学を統合し、進化を「<strong>世代を超えた遺伝子プール内の対立遺伝子頻度の変化</strong>」として定量的に定義します。自然選択は適応に向けて対立遺伝子頻度を変える主役であり、突然変異・遺伝子流動・遺伝的浮動も頻度を変化させます。</p>",
          "<p><strong>基因庫 (gene pool, D4.1.9)：</strong>指在特定時間內，一個有性生殖種群所有基因的全部等位基因總和。若地理屏障只屬局部，個別個體遷徙或配子傳播仍可在種群間轉移等位基因，稱為<strong>基因流 (gene flow)</strong>；當種群完全地理隔離時，基因流便降至零。</p>" +
          "<p><strong>隔離種群的等位基因頻率 (D4.1.10)：</strong><strong>等位基因頻率 (allele frequency)</strong> 是種群中某特定等位基因佔該基因所有複本的比例（0 至 1 之間）。對於有 <em>N</em> 隻二倍體個體（共 2<em>N</em> 個基因複本）的種群：</p>" +
          "<p><strong>等位基因 <em>A</em> 頻率 = (2 × <em>AA</em> 個體數 + <em>Aa</em> 個體數) ÷ (2<em>N</em>)</strong></p>" +
          "<p>地理隔離的種群常因本地選擇壓力不同、各自發生隨機突變、缺乏基因流及隨機遺傳漂變，而在等位基因頻率上產生分歧。同學亦可在 <strong>gnomAD</strong> 或 <strong>1000 Genomes Project</strong> 等人類基因組數據庫查詢不同地區人類種群的等位基因頻率差異（例如乳糖酶持久性或鐮刀型貧血等位基因）。</p>" +
          "<p><strong>新達爾文主義 (neo-Darwinism, D4.1.11)：</strong>達爾文當年並不知曉 DNA 或孟德爾遺傳。<strong>新達爾文主義</strong>把達爾文—華萊士自然選擇學說與孟德爾及分子遺傳學結合，從定量角度把演化定義為<strong>種群基因庫中等位基因頻率隨世代的改變</strong>。自然選擇是推動適應性頻率變化的主要力量，同時突變、基因流與隨機遺傳漂變亦可改變頻率。</p>"
        )
      },

      {
        ref: "D4.1.12",
        ahl: true,
        widget: "natural-selection",
        widgetOptions: { tab: 1 },
        heading: L("Directional, stabilising and disruptive selection (AHL)", "方向性選択・安定性選択・分断選択 (AHL)", "定向選擇、穩定選擇與分歧選擇 (AHL)"),
        body: L(
          "<p>For traits showing continuous variation (controlled by multiple genes and environment), natural selection alters the bell-shaped phenotype distribution in three characteristic ways:</p>" +
          selectionModesSvg("en") +
          "<table><tr><th>Selection mode</th><th>Which phenotypes have highest fitness?</th><th>Effect on mean and variation</th><th>Required examples</th></tr>" +
          "<tr><td><strong>Directional selection</strong></td><td>One extreme phenotype</td><td>Mean shifts toward the favoured extreme</td><td>Evolution of <strong>antibiotic resistance</strong> in bacteria; increased beak depth in Galápagos medium ground finches during drought</td></tr>" +
          "<tr><td><strong>Stabilising selection</strong></td><td>Intermediate phenotype (both extremes selected against)</td><td>Mean stays unchanged; variance (spread) narrows</td><td><strong>Human birth weight</strong> (very low weight risks infection/hypothermia; very high weight risks birth complications)</td></tr>" +
          "<tr><td><strong>Disruptive selection</strong></td><td>Both extreme phenotypes (intermediates selected against)</td><td>Distribution becomes bimodal; maintains two morphs / may initiate sympatric divergence</td><td><strong>Black-bellied seedcracker finches</strong> (<em>Pyrenestes ostrinus</em>: small bills crack soft seeds, large bills crack hard seeds, intermediates struggle with both); <strong>marine vs benthic sticklebacks</strong></td></tr></table>" +
          "<p>Use Tab 2 of the interactive widget below to explore how selection mode shifts phenotype curves and allele frequencies across generations.</p>",
          "<p>複数の遺伝子と環境の影響を受ける連続変異の形質では、自然選択が表現型の鐘型分布を次の3通りのパターンで変化させます。</p>" +
          selectionModesSvg("ja") +
          "<table><tr><th>選択の型</th><th>最も適応度が高い表現型</th><th>平均とばらつきへの影響</th><th>代表例</th></tr>" +
          "<tr><td><strong>方向性選択 (directional selection)</strong></td><td>片方の極端な表現型</td><td>平均値が有利な端へ移動する</td><td>細菌における<strong>薬剤耐性</strong>の進化／干ばつ時にガラパゴスフィンチのクチバシが深くなる例</td></tr>" +
          "<tr><td><strong>安定性選択 (stabilising selection)</strong></td><td>中間の表現型（両極端が不利）</td><td>平均値は変わらず、変異の幅が狭まる</td><td><strong>ヒトの出生体重</strong>（軽すぎると感染症・低体温リスクが高く、重すぎると難産リスクが高い）</td></tr>" +
          "<tr><td><strong>分断選択 (disruptive selection)</strong></td><td>両方の極端な表現型（中間型が不利）</td><td>2つのピーク（二峰性）になり、同所的種分化のきっかけになることがある</td><td><strong>クロハラコメワリ</strong>（<em>Pyrenestes ostrinus</em>：小型クチバシは柔らかい種子、大型クチバシは硬い種子に適し、中間型はどちらにも不向き）／トゲウオの二型</td></tr></table>" +
          "<p>下のインタラクティブ（タブ2）で、各選択様式とハーディ＝ワインベルグ平衡の計算を操作してみましょう。</p>",
          "<p>對於呈連續變異（受多基因及環境影響）的性狀，自然選擇會以三種典型方式改變鐘形表現型分佈：</p>" +
          selectionModesSvg("zh") +
          "<table><tr><th>選擇模式</th><th>哪種表現型適應度最高？</th><th>對平均值與變異範圍的影響</th><th>典型例子</th></tr>" +
          "<tr><td><strong>定向選擇 (directional selection)</strong></td><td>單一極端表現型</td><td>平均值向有利的一端移動</td><td>細菌演化出<strong>抗生素耐藥性</strong>；乾旱期間加拉帕戈斯中地雀喙深增加</td></tr>" +
          "<tr><td><strong>穩定選擇 (stabilising selection)</strong></td><td>中間表現型（兩端均受淘汰）</td><td>平均值不變；變異範圍收窄</td><td><strong>人類出生體重</strong>（過輕易感染或失溫，過重易分娩併發症）</td></tr>" +
          "<tr><td><strong>分歧選擇 (disruptive selection)</strong></td><td>兩極端表現型（中間型受淘汰）</td><td>分佈變為雙峰，維持多態性並可引發同域分化</td><td><strong>黑腹裂籽雀</strong>（<em>Pyrenestes ostrinus</em>：小喙啄軟籽、大喙破硬籽，中間型兩頭不著岸）；海生與底棲刺魚</td></tr></table>" +
          "<p>使用下方互動工具的第 2 個分頁，探索不同選擇模式及哈代—溫伯格計算。</p>"
        )
      },

      {
        ref: "D4.1.13–14",
        ahl: true,
        deeperTitle: L("Go deeper: Worked Hardy–Weinberg calculations & the q² trap", "もっと深く：ハーディ＝ワインベルグ計算の手順と q² の落とし穴", "深入探討：哈代—溫伯格計算例題與 q² 常見陷阱"),
        deeper: L(
          "<p><strong>Worked Example 1 — Finding carrier frequency from recessive phenotype:</strong> In a population of 1 000 birds in Hardy–Weinberg equilibrium, 90 birds have white feathers caused by a homozygous recessive genotype (<em>bb</em>).</p>" +
          "<ol><li><strong>Always start from <em>q</em><sup>2</sup> (never from the dominant phenotype!):</strong><br><em>q</em><sup>2</sup> = 90 ÷ 1 000 = <strong>0.09</strong></li>" +
          "<li><strong>Take the square root to get recessive allele frequency <em>q</em>:</strong><br><em>q</em> = √0.09 = <strong>0.30</strong></li>" +
          "<li><strong>Find dominant allele frequency <em>p</em> using <em>p</em> + <em>q</em> = 1:</strong><br><em>p</em> = 1 − 0.30 = <strong>0.70</strong></li>" +
          "<li><strong>Calculate genotype frequencies using <em>p</em><sup>2</sup> + 2<em>pq</em> + <em>q</em><sup>2</sup> = 1:</strong><br>Homozygous dominant (<em>BB</em>) = <em>p</em><sup>2</sup> = 0.70<sup>2</sup> = <strong>0.49</strong> (490 birds)<br>Heterozygous carriers (<em>Bb</em>) = 2<em>pq</em> = 2 × 0.70 × 0.30 = <strong>0.42</strong> (420 birds)</li></ol>" +
          "<p><strong>Common trap:</strong> never set <em>q</em> = 0.09! 0.09 is the frequency of <em>bb</em> individuals (<em>q</em><sup>2</sup>), not the allele <em>b</em> (<em>q</em>).</p>" +
          "<p><strong>Worked Example 2 — Testing whether a population is in equilibrium:</strong> Suppose 500 butterflies are genotyped: 200 <em>AA</em>, 200 <em>Aa</em>, 100 <em>aa</em> (1 000 total alleles).</p>" +
          "<ul><li>Observed allele frequencies: <em>p</em> = (2 × 200 + 200) ÷ 1 000 = 0.60; <em>q</em> = 1 − 0.60 = 0.40.</li>" +
          "<li>Expected Hardy–Weinberg counts: <em>AA</em> = 0.60<sup>2</sup> × 500 = <strong>180</strong>; <em>Aa</em> = 2(0.60)(0.40) × 500 = <strong>240</strong>; <em>aa</em> = 0.40<sup>2</sup> × 500 = <strong>80</strong>.</li>" +
          "<li>Because observed heterozygotes (200) are lower than expected (240) and homozygotes are higher, at least one equilibrium condition (such as random mating or no selection) is likely violated.</li></ul>",
          "<p><strong>計算例 1 — 潜性形質の割合からヘテロ接合体の頻度を出す：</strong>ハーディ＝ワインベルグ平衡にある鳥1000羽の個体群で、90羽が潜性ホモ接合体 (<em>bb</em>) による白い羽毛をもつ。</p>" +
          "<ol><li><strong>必ず <em>q</em><sup>2</sup> から始める（顕性形質の数から始めてはいけない！）：</strong><br><em>q</em><sup>2</sup> ＝ 90 ÷ 1 000 ＝ <strong>0.09</strong></li>" +
          "<li><strong>平方根をとって潜性対立遺伝子頻度 <em>q</em> を求める：</strong><br><em>q</em> ＝ √0.09 ＝ <strong>0.30</strong></li>" +
          "<li><strong><em>p</em> + <em>q</em> = 1 から顕性対立遺伝子頻度 <em>p</em> を求める：</strong><br><em>p</em> ＝ 1 − 0.30 ＝ <strong>0.70</strong></li>" +
          "<li><strong><em>p</em><sup>2</sup> + 2<em>pq</em> + <em>q</em><sup>2</sup> = 1 で各遺伝子型頻度を出す：</strong><br>顕性ホモ接合体 (<em>BB</em>) ＝ <em>p</em><sup>2</sup> ＝ 0.70<sup>2</sup> ＝ <strong>0.49</strong>（490羽）<br>ヘテロ接合体 (<em>Bb</em>) ＝ 2<em>pq</em> ＝ 2 × 0.70 × 0.30 ＝ <strong>0.42</strong>（420羽）</li></ol>" +
          "<p><strong>よくある落とし穴：</strong><em>q</em> ＝ 0.09 としてはいけません。0.09 は <em>bb</em> 個体の割合 (<em>q</em><sup>2</sup>) であり、対立遺伝子 <em>b</em> の割合 (<em>q</em>) ではありません。</p>" +
          "<p><strong>計算例 2 — 平衡にあるかどうかを確かめる：</strong>チョウ500個体の遺伝子型が 200 <em>AA</em>、200 <em>Aa</em>、100 <em>aa</em>（対立遺伝子総数 1000 個）だったとする。</p>" +
          "<ul><li>観測された対立遺伝子頻度：<em>p</em> ＝ (2 × 200 ＋ 200) ÷ 1 000 ＝ 0.60、<em>q</em> ＝ 0.40。</li>" +
          "<li>平衡時の期待個体数：<em>AA</em> ＝ 0.60<sup>2</sup> × 500 ＝ <strong>180</strong>、<em>Aa</em> ＝ 2(0.60)(0.40) × 500 ＝ <strong>240</strong>、<em>aa</em> ＝ 0.40<sup>2</sup> × 500 ＝ <strong>80</strong>。</li>" +
          "<li>観測されたヘテロ接合体 (200) が期待値 (240) より少なくホモ接合体が多いため、任意交配や選択なしなどの平衡条件の少なくとも1つが破れていることが示唆される。</li></ul>",
          "<p><strong>計算例題 1 — 由隱性表現型求雜合子頻率：</strong>一個處於哈代—溫伯格平衡的 1 000 隻鳥種群中，有 90 隻因純合隱性基因型 (<em>bb</em>) 而呈現白羽。</p>" +
          "<ol><li><strong>必須從 <em>q</em><sup>2</sup> 入手（切勿直接從顯性表現型入手）：</strong><br><em>q</em><sup>2</sup> = 90 ÷ 1 000 = <strong>0.09</strong></li>" +
          "<li><strong>開平方根求出隱性等位基因頻率 <em>q</em>：</strong><br><em>q</em> = √0.09 = <strong>0.30</strong></li>" +
          "<li><strong>利用 <em>p</em> + <em>q</em> = 1 求出顯性等位基因頻率 <em>p</em>：</strong><br><em>p</em> = 1 − 0.30 = <strong>0.70</strong></li>" +
          "<li><strong>代入 <em>p</em><sup>2</sup> + 2<em>pq</em> + <em>q</em><sup>2</sup> = 1 計算各基因型頻率：</strong><br>純合顯性 (<em>BB</em>) = <em>p</em><sup>2</sup> = 0.70<sup>2</sup> = <strong>0.49</strong>（490 隻）<br>雜合子攜帶者 (<em>Bb</em>) = 2<em>pq</em> = 2 × 0.70 × 0.30 = <strong>0.42</strong>（420 隻）</li></ol>" +
          "<p><strong>常見陷阱：</strong>切勿把 0.09 當作 <em>q</em>！0.09 是 <em>bb</em> 個體的頻率 (<em>q</em><sup>2</sup>)，而非等位基因 <em>b</em> 的頻率 (<em>q</em>)。</p>" +
          "<p><strong>計算例題 2 — 檢驗種群是否處於平衡：</strong>檢驗 500 隻蝴蝶的基因型，結果為 200 <em>AA</em>、200 <em>Aa</em>、100 <em>aa</em>（共 1 000 個等位基因）。</p>" +
          "<ul><li>實際等位基因頻率：<em>p</em> = (2 × 200 + 200) ÷ 1 000 = 0.60；<em>q</em> = 0.40。</li>" +
          "<li>平衡狀態預期數量：<em>AA</em> = 0.60<sup>2</sup> × 500 = <strong>180</strong>；<em>Aa</em> = 2(0.60)(0.40) × 500 = <strong>240</strong>；<em>aa</em> = 0.40<sup>2</sup> × 500 = <strong>80</strong>。</li>" +
          "<li>由於觀察到的雜合子 (200) 少於預期 (240) 而純合子偏高，顯示至少有一項平衡條件（如隨機交配或無自然選擇）未獲滿足。</li></ul>"
        ),
        heading: L("The Hardy–Weinberg equation and equilibrium conditions (AHL)", "ハーディ＝ワインベルグの式と平衡条件 (AHL)", "哈代—溫伯格方程式與平衡條件 (AHL)"),
        body: L(
          "<p><strong>The Hardy–Weinberg principle (D4.1.13):</strong> for a gene with two alleles in a diploid, sexually reproducing population—let <strong><em>p</em></strong> be the frequency of the dominant allele (<em>A</em>) and <strong><em>q</em></strong> be the frequency of the recessive allele (<em>a</em>)—two equations relate allele and genotype frequencies at genetic equilibrium:</p>" +
          "<ul><li><strong>Allele frequency equation:</strong> &nbsp; <strong><em>p</em> + <em>q</em> = 1</strong></li>" +
          "<li><strong>Genotype frequency equation:</strong> &nbsp; <strong><em>p</em><sup>2</sup> + 2<em>pq</em> + <em>q</em><sup>2</sup> = 1</strong>" +
          "<ul><li><strong><em>p</em><sup>2</sup></strong> = frequency of homozygous dominant (<em>AA</em>)</li>" +
          "<li><strong>2<em>pq</em></strong> = frequency of heterozygous (<em>Aa</em>)</li>" +
          "<li><strong><em>q</em><sup>2</sup></strong> = frequency of homozygous recessive (<em>aa</em>)</li></ul></li></ul>" +
          "<p>Because <em>AA</em> and <em>Aa</em> share the same dominant phenotype under complete dominance, always calculate <em>q</em> from the homozygous recessive phenotype (<em>q</em><sup>2</sup>) first.</p>" +
          "<p><strong>Five conditions for Hardy–Weinberg equilibrium (D4.1.14):</strong> allele and genotype frequencies stay constant across generations (meaning <em>no evolution is occurring</em>) only when all five assumptions hold:</p>" +
          "<ol><li><strong>No mutations:</strong> no new alleles appear and existing alleles do not mutate.</li>" +
          "<li><strong>Random mating:</strong> individuals do not select mates based on genotype or phenotype (no sexual selection or inbreeding).</li>" +
          "<li><strong>No natural selection:</strong> every genotype has equal survival and reproductive fitness.</li>" +
          "<li><strong>Very large population size:</strong> so random fluctuations (genetic drift) are negligible.</li>" +
          "<li><strong>No migration (no gene flow):</strong> the population is closed, with no immigration or emigration of alleles.</li></ol>" +
          "<p>Real populations rarely satisfy all five conditions forever; therefore, Hardy–Weinberg serves as a quantitative <strong>null model</strong>. Comparing two populations or two time points against expected equilibrium frequencies reveals when evolutionary forces are acting.</p>",
          "<p><strong>ハーディ＝ワインベルグの法則 (D4.1.13)：</strong>有性生殖を行う二倍体個体群で2つの対立遺伝子がある場合、顕性対立遺伝子 (<em>A</em>) の頻度を <strong><em>p</em></strong>、潜性対立遺伝子 (<em>a</em>) の頻度を <strong><em>q</em></strong> とすると、遺伝的平衡状態では次の2つの式が成り立ちます。</p>" +
          "<ul><li><strong>対立遺伝子頻度の式：</strong> &nbsp; <strong><em>p</em> + <em>q</em> = 1</strong></li>" +
          "<li><strong>遺伝子型頻度の式：</strong> &nbsp; <strong><em>p</em><sup>2</sup> + 2<em>pq</em> + <em>q</em><sup>2</sup> = 1</strong>" +
          "<ul><li><strong><em>p</em><sup>2</sup></strong> ＝ 顕性ホモ接合体 (<em>AA</em>) の頻度</li>" +
          "<li><strong>2<em>pq</em></strong> ＝ ヘテロ接合体 (<em>Aa</em>) の頻度</li>" +
          "<li><strong><em>q</em><sup>2</sup></strong> ＝ 潜性ホモ接合体 (<em>aa</em>) の頻度</li></ul></li></ul>" +
          "<p>完全顕性 の場合、<em>AA</em> と <em>Aa</em> は同じ表現型に見えるため、必ず最初に潜性ホモ接合体の表現型頻度 (<em>q</em><sup>2</sup>) から <em>q</em> を求めます。</p>" +
          "<p><strong>ハーディ＝ワインベルグ平衡が成り立つ5つの条件 (D4.1.14)：</strong>世代を超えて対立遺伝子頻度と遺伝子型頻度が一定に保たれる（進化が起きていない）ためには、次の5条件をすべて満たす必要があります。</p>" +
          "<ol><li><strong>突然変異がない：</strong>新しい対立遺伝子が生じたり変換されたりしない。</li>" +
          "<li><strong>任意交配 (ランダム交配)：</strong>表現型や遺伝子型による配偶者選択や近親交配がない。</li>" +
          "<li><strong>自然選択が働かない：</strong>すべての遺伝子型が同じ生存率・繁殖成功率をもつ。</li>" +
          "<li><strong>個体群が極めて大きい：</strong>偶然による頻度変化（遺伝的浮動）が無視できる。</li>" +
          "<li><strong>移出入 (遺伝子の流動) がない：</strong>他個体群との間で個体の出入りがない。</li></ol>" +
          "<p>実際の個体群が5条件すべてをずっと満たすことはまれです。だからこそハーディ＝ワインベルグ平衡は<strong>帰無モデル (null model)</strong> として役立ち、2時点間や2集団間で実測値を期待値と比べることで進化が起きているかを検出できます。</p>",
          "<p><strong>哈代—溫伯格定律 (D4.1.13)：</strong>在進行有性生殖的二倍體種群中，設顯性等位基因 (<em>A</em>) 頻率為 <strong><em>p</em></strong>，隱性等位基因 (<em>a</em>) 頻率為 <strong><em>q</em></strong>，在遺傳平衡下有兩條基本方程式：</p>" +
          "<ul><li><strong>等位基因頻率方程式：</strong> &nbsp; <strong><em>p</em> + <em>q</em> = 1</strong></li>" +
          "<li><strong>基因型頻率方程式：</strong> &nbsp; <strong><em>p</em><sup>2</sup> + 2<em>pq</em> + <em>q</em><sup>2</sup> = 1</strong>" +
          "<ul><li><strong><em>p</em><sup>2</sup></strong> = 純合顯性 (<em>AA</em>) 頻率</li>" +
          "<li><strong>2<em>pq</em></strong> = 雜合子 (<em>Aa</em>) 頻率</li>" +
          "<li><strong><em>q</em><sup>2</sup></strong> = 純合隱性 (<em>aa</em>) 頻率</li></ul></li></ul>" +
          "<p>由於完全顯性下 <em>AA</em> 與 <em>Aa</em> 表現型相同，計算時務必先從純合隱性表現型頻率 (<em>q</em><sup>2</sup>) 入手求 <em>q</em>。</p>" +
          "<p><strong>哈代—溫伯格平衡的五項條件 (D4.1.14)：</strong>等位基因和基因型頻率在世代間維持不變（即沒有演化發生）必須滿足全部五項條件：</p>" +
          "<ol><li><strong>無突變：</strong>沒有新等位基因產生或互相轉變。</li>" +
          "<li><strong>隨機交配：</strong>不按基因型或表現型挑配偶（無性選擇或近交）。</li>" +
          "<li><strong>無自然選擇：</strong>所有基因型擁有完全相同的存活率與繁殖適應度。</li>" +
          "<li><strong>種群極大：</strong>使隨機波動（遺傳漂變）可忽略不計。</li>" +
          "<li><strong>無遷徙（無基因流）：</strong>種群封閉，沒有等位基因遷入或遷出。</li></ol>" +
          "<p>現實種群極少永久滿足所有五項條件，因此哈代—溫伯格平衡作為定量<strong>虛無模型</strong>：將實測基因型頻率或兩個時間點／兩個種群作比較，即可檢測演化力量是否正在運作。</p>"
        ),
        examTip: L(
          "Memorise all 5 Hardy–Weinberg conditions cleanly: No Mutation, Random Mating, No Selection, Large Population, No Migration. And always take √(q²) before solving for p or 2pq.",
          "平衡の5条件「突然変異なし・任意交配・自然選択なし・大集団・移出入なし」を正確に覚え、計算では必ず最初に √(q²) から q を求めましょう。",
          "熟記五項平衡條件：無突變、隨機交配、無選擇、極大種群、無遷徙；計算時永遠先開方 √(q²) 求 q，再算 p 與 2pq。"
        )
      },

      {
        ref: "D4.1.15",
        ahl: true,
        heading: L("Artificial selection of crops and domestic animals (AHL)", "作物や家畜における人為選択 (AHL)", "農作物與家畜的人工選擇 (AHL)"),
        body: L(
          "<p><strong>Artificial selection (selective breeding)</strong> occurs when humans deliberately choose individuals with desired heritable traits and breed them together across successive generations. Unlike natural selection, where environmental pressures determine fitness, human utility or preference decides which individuals reproduce.</p>" +
          "<ul><li><strong>Crop plants:</strong> selective breeding transformed wild teosinte grass into high-yielding <strong>maize</strong> with large cobs, and modified different organs of wild cabbage (<em>Brassica oleracea</em>) into kale, cabbage, Brussels sprouts, cauliflower and broccoli.</li>" +
          "<li><strong>Domestic animals:</strong> selective breeding produced specialised breeds of <strong>cattle</strong> (for high milk yield or lean beef), sheep (fine wool), and diverse <strong>dog breeds</strong> from wolf-like ancestors.</li></ul>" +
          "<p><strong>Rapid change vs risks:</strong> artificial selection shows how fast heritable traits can change over hundreds or thousands of years. However, breeding small numbers of closely related individuals narrows the gene pool, increases <strong>inbreeding depression</strong>, and can cause unintended harm—such as breathing difficulties in flat-faced dog breeds or vulnerability of genetically uniform monoculture crops to new diseases.</p>",
          "<p><strong>人為選択 (artificial selection、選択育種)</strong> とは、人間が望ましい遺伝的形質をもつ個体を意図的に選んで交配させ、何世代もかけて形質を強める過程です。環境が適応度を決める自然選択とは異なり、どの個体が繁殖するかを人間の目的や好みが決めます。</p>" +
          "<ul><li><strong>農作物：</strong>野生のテオシントから大粒の穂をもつ<strong>トウモロコシ</strong>が作出され、野生キャベツ (<em>Brassica oleracea</em>) からは選ぶ部位を変えることでケール・キャベツ・芽キャベツ・カリフラワー・ブロッコリーなど多様な野菜がつくられました。</li>" +
          "<li><strong>家畜：</strong>乳量や肉質を高めた<strong>ウシ</strong>、羊毛に優れたヒツジ、オオカミ様の祖先から分かれた多様な<strong>イヌの品種</strong>が選択育種で生み出されました。</li></ul>" +
          "<p><strong>速やかな変化と課題：</strong>人為選択は数百年〜数千年で劇的な進化が起こり得る証拠ですが、限られた近縁個体どうしで交配を重ねるため遺伝子プールが狭まり、<strong>近交弱勢</strong>や、短頭種犬の呼吸障害・均一な単一作物の病害への脆弱性といった意図しない弊害も生じます。</p>",
          "<p><strong>人工選擇 (artificial selection，選擇育種)</strong> 指人類刻意挑選具備理想可遺傳性狀的個體互相交配，歷經多代強化該性狀。與環境決定適應度的自然選擇不同，人工選擇由人類用途或偏好決定哪些個體繁殖。</p>" +
          "<ul><li><strong>農作物：</strong>選擇育種把野生類蜀黍培育成高產大穗<strong>玉米</strong>，亦從單一野生甘藍 (<em>Brassica oleracea</em>) 選育出羽衣甘藍、椰菜、抱子甘藍、椰菜花和西蘭花。</li>" +
          "<li><strong>家畜：</strong>選育出高產奶或產肉的<strong>牛隻</strong>品種、細毛綿羊，以及源自狼類祖先、體型與習性各異的<strong>犬隻品種</strong>。</li></ul>" +
          "<p><strong>迅速變化與潛在代價：</strong>人工選擇展示了可遺傳性狀在數百至數千年內可以改變多快；然而反覆挑選少數近親個體繁殖會縮窄基因庫、引致<strong>近交衰退</strong>，並帶來副作用——例如扁臉犬種呼吸困難，或基因單一的農作物容易在新型病害下全軍覆沒。</p>"
        )
      }
    ],

    natureOfScience: [
      L(
        "<strong>Inductive reasoning and paradigm shifts:</strong> Darwin and Wallace synthesised massive biogeographical, anatomical and breeding observations by inductive reasoning to propose natural selection—triggering a scientific paradigm shift that replaced Lamarckian inheritance of acquired characteristics.",
        "<strong>帰納的推論とパラダイムシフト：</strong>ダーウィンとウォレスは生物地理・解剖・育種の膨大な観察から帰納的推論により自然選択説を築き、獲得形質を主張するラマルク説を置き換えるパラダイムシフトを起こした。",
        "<strong>歸納推理與典範轉移：</strong>達爾文與華萊士透過歸納大量生物地理、解剖和育種觀察提出自然選擇學說，引發科學典範轉移，取代拉馬克後天獲得性狀遺傳的舊觀念。"
      ),
      L(
        "<strong>Scientific models and null baselines:</strong> John Endler's controlled greenhouse ponds isolated predation and sexual selection in ways impossible in complex wild rivers, while the Hardy–Weinberg equations serve as an idealised null model to detect when real populations are evolving.",
        "<strong>科学モデルと帰無基準：</strong>エンドラーの温室池は複雑な自然河川では不可能な変数分離を実現し、ハーディ＝ワインベルグの式は実際の個体群が進化しているかを検出する理想的な帰無モデルとなる。",
        "<strong>科學模型與虛無基準：</strong>恩德勒的溫室池塘模型成功隔離野外溪流難以分開的捕食與配偶選擇變量；而哈代—溫伯格方程式則充當理想虛無模型，以檢測真實種群是否正在演化。"
      )
    ],

    keyTerms: [
      {
        ahl: false,
        term: L("natural selection", "自然選択", "自然選擇"),
        def: L("The differential survival and reproduction of individuals with heritable traits better suited to selection pressures, causing populations to evolve over generations.", "選択圧により適した遺伝的形質をもつ個体が生き残り多く繁殖することで、世代を経て個体群が変化する過程。", "具備較適應選擇壓力的可遺傳性狀之個體有較高存活與繁殖率，導致種群隨世代演化的過程。")
      },
      {
        ahl: false,
        term: L("variation", "変異", "變異"),
        def: L("Differences in phenotypes and genotypes among individuals in a population, generated by random mutation and meiotic reshuffling plus random fertilisation.", "個体群内の個体間の表現型や遺伝子型の違い。突然変異と有性生殖（乗換え・ランダム配列・受精）によって生じる。", "種群個體之間在表現型與基因型上的差異，源自隨機突變及減數分裂重組和隨機受精。")
      },
      {
        ahl: false,
        term: L("selection pressure", "選択圧", "選擇壓力"),
        def: L("Any biotic factor (e.g. predation, disease, mate choice) or abiotic factor (e.g. temperature, drought, pH) affecting differential survival and reproduction.", "生存と繁殖の差を生じさせる生物的要因（捕食・病気・配偶者選択）または非生物的要因（温度・干ばつ・pH）。", "任何影響個體存活與繁殖差異的生物因素（如捕食、疾病、配偶選擇）或非生物因素（如溫度、乾旱、pH）。")
      },
      {
        ahl: false,
        term: L("fitness", "適応度", "適應度"),
        def: L("An individual's relative ability to survive and contribute fertile offspring (and alleles) to the next generation.", "個体が生き残り、生殖能力のある子（対立遺伝子）を次世代に残す相対的な能力。", "個體存活並向下一代貢獻可育後代（傳遞等位基因）的相對能力。")
      },
      {
        ahl: false,
        term: L("heritable trait", "遺伝的形質", "可遺傳性狀"),
        def: L("A characteristic encoded in DNA that can be transmitted from parents to offspring via gametes.", "配偶子を通じて親から子へ伝えることができる、DNA にコードされた形質。", "編碼於 DNA 內、可經由配子由親代傳遞給後代的性狀。")
      },
      {
        ahl: false,
        term: L("acquired characteristic", "獲得形質", "獲得性狀"),
        def: L("A non-genetic trait developed during an organism's lifetime (e.g. muscle hypertrophy or scars) that cannot be inherited by offspring.", "一生の間に生じた非遺伝的な変化（筋肉の発達や傷跡など）で、子には遺伝しない。", "生物在生命歷程中後天形成、並不改變生殖細胞 DNA 的非遺傳變化（如肌肉發達或疤痕），不能遺傳給後代。")
      },
      {
        ahl: false,
        term: L("sexual selection", "性選択", "性選擇"),
        def: L("Selection driven by mate choice or intrasexual competition for mates, favouring traits that increase mating success even at a survival cost.", "配偶者選択や配偶相手をめぐる性内競争によって働き、生存コストを伴ってでも交配成功を高める形質を有利にする選択。", "由配偶選擇或同性競爭驅動的選擇壓力，即使伴隨存活代價，亦有利於提高交配成功率的性狀。")
      },
      {
        ahl: false,
        term: L("intrasexual competition", "性内競争", "同性內競爭"),
        def: L("Competition among individuals of the same sex (e.g. males fighting with antlers) to win mating access to the opposite sex.", "交配機会を得るために同性の個体どうし（例：角で争うオス）が直接競争すること。", "同一性別個體之間（例如雄鹿用鹿角爭鬥）為爭奪與異性交配機會而進行的競爭。")
      },
      {
        ahl: true,
        term: L("gene pool", "遺伝子プール", "基因庫"),
        def: L("All alleles of all genes present in an interbreeding population at a given time.", "ある時点で交配可能な1つの個体群内に存在する、すべての遺伝子の全対立遺伝子の総体。", "在特定時間內，一個可互相交配種群中所有基因的全部等位基因總和。")
      },
      {
        ahl: true,
        term: L("allele frequency", "対立遺伝子頻度", "等位基因頻率"),
        def: L("The proportion (0 to 1) of all copies of a gene in a population that are a specific allele.", "個体群内の特定の遺伝子座における全対立遺伝子のうち、ある1種類の対立遺伝子が占める割合。", "種群中某基因座全部複本裏，特定等位基因所佔的比例（0 至 1）。")
      },
      {
        ahl: true,
        term: L("gene flow", "遺伝子の流動", "基因流"),
        def: L("The transfer of alleles between populations via movement of fertile individuals or gametes across incomplete barriers.", "不完全な障壁を越えた個体や配偶子の移動によって、個体群間で対立遺伝子がやり取りされること。", "可育個體或配子跨越不完全屏障遷徙時，在種群之間轉移等位基因的過程。")
      },
      {
        ahl: true,
        term: L("neo-Darwinism", "ネオダーウィニズム", "新達爾文主義"),
        def: L("The modern evolutionary synthesis uniting Darwin–Wallace natural selection with Mendelian genetics and DNA inheritance, defining evolution as allele-frequency change.", "ダーウィン＝ウォレスの自然選択とメンデル遺伝学・DNA を統合し、進化を対立遺伝子頻度の変化として説明する現代進化論。", "結合達爾文—華萊士自然選擇與孟德爾及分子遺傳學的現代理論，將演化定義為等位基因頻率的改變。")
      },
      {
        ahl: true,
        term: L("directional selection", "方向性選択", "定向選擇"),
        def: L("Natural selection favouring one extreme phenotype over the mean and other extreme, shifting the population mean across generations.", "一方の極端な表現型を有利にし、世代を経て個体群の平均値をその方向へ移動させる自然選択。", "有利於單一極端表現型的自然選擇，使種群平均值隨世代朝該極端方向移動。")
      },
      {
        ahl: true,
        term: L("stabilising selection", "安定性選択", "穩定選擇"),
        def: L("Natural selection favouring intermediate phenotypes and selecting against both extremes, keeping the mean steady while narrowing variation.", "中間的な表現型を有利にして両極端を不利にし、平均値を保ったまま変異の幅を狭める自然選択。", "有利於中間表現型並淘汰兩極端的自然選擇，使平均值穩定而變異幅度收窄。")
      },
      {
        ahl: true,
        term: L("disruptive selection", "分断選択", "分歧選擇"),
        def: L("Natural selection favouring both extreme phenotypes over intermediate phenotypes, producing a bimodal distribution.", "中間型よりも両方の極端な表現型を有利にし、二峰性の分布を生み出す自然選択。", "同時有利於兩極端表現型而淘汰中間型的自然選擇，形成雙峰分佈。")
      },
      {
        ahl: true,
        term: L("Hardy–Weinberg equilibrium", "ハーディ＝ワインベルグ平衡", "哈代—溫伯格平衡"),
        def: L("A theoretical state in which allele (p + q = 1) and genotype (p² + 2pq + q² = 1) frequencies stay constant across generations because no evolutionary forces act.", "進化要因が働かず、対立遺伝子頻度 (p + q = 1) と遺伝子型頻度 (p² + 2pq + q² = 1) が世代を超えて一定に保たれる理論上の平衡状態。", "沒有演化力量作用時，等位基因頻率 (p + q = 1) 與基因型頻率 (p² + 2pq + q² = 1) 隨世代維持不變的理論狀態。")
      },
      {
        ahl: true,
        term: L("artificial selection", "人為選択", "人工選擇"),
        def: L("Deliberate selective breeding by humans of crops or domestic animals carrying desired heritable traits.", "望ましい遺伝形質をもつ作物や家畜を人間が意図的に選んで交配させること。", "人類刻意挑選具有理想可遺傳性狀的農作物或家畜進行交配的選擇育種過程。")
      }
    ],

    misconceptions: [
      {
        ahl: false,
        wrong: L(
          "Individual organisms adapt and evolve during their lifetime when the environment changes.",
          "環境が変わると、1つの個体が生きている間に適応して進化する。",
          "當環境改變時，單一個體會在一生中自我適應並演化。"
        ),
        right: L(
          "Individuals survive or die with the alleles they inherited; only populations evolve over generations as advantageous heritable traits become more frequent.",
          "個体は受け継いだ対立遺伝子とともに生きるか死ぬかであり、世代を経て有利な遺伝形質の割合が増えることで個体群が進化する。",
          "個體只能帶着既有的等位基因存活或死亡；只有種群才會隨世代改變有利可遺傳性狀的比例而演化。"
        )
      },
      {
        ahl: false,
        wrong: L(
          "Antibiotics or environmental stress cause organisms to produce specific mutations needed to survive.",
          "抗生物質や環境ストレスが、生き残るために必要な特定の突然変異を生物に起こさせる。",
          "抗生素或環境壓力會誘使生物刻意產生所需的特定突變來求生。"
        ),
        right: L(
          "Mutations occur randomly regardless of need. Resistant alleles are already present (or arise by chance) before exposure, and selection simply favours those individuals.",
          "突然変異は必要性とは無関係にランダムに起こる。耐性対立遺伝子は曝露前から存在しており、選択圧がそれらをもつ個体を選び残すだけである。",
          "突變隨機發生，與生物需要無關；抗藥等位基因在接觸抗生素前早已隨機存在，選擇壓力只是篩選出較適應的個體。"
        )
      },
      {
        ahl: false,
        wrong: L(
          "Strong muscles gained from training or injuries acquired during life are passed on to children.",
          "運動で鍛えた筋肉や生後に負った傷跡も子孫に遺伝する。",
          "透過訓練增強的肌肉或後天受傷的疤痕都會遺傳給下一代。"
        ),
        right: L(
          "Acquired characteristics do not alter germ-line DNA and are not inherited (Lamarckism is falsified). Only heritable genetic traits contribute to evolution.",
          "獲得形質は生殖細胞の DNA を変えないため遺伝せず（ラマルク説は誤り）、遺伝する形質だけが進化に寄与する。",
          "後天獲得性狀不會改變生殖細胞 DNA，因而不會遺傳（拉馬克學說已被否證）；只有可遺傳性狀能推動演化。"
        )
      },
      {
        ahl: false,
        wrong: L(
          "Sexual selection always evolves traits that make individuals healthier and better at escaping predators.",
          "性選択は常に個体を健康にし、捕食者から逃げる能力も高める形質を進化させる。",
          "性選擇總是演化出令個體更健康、更易逃避捕食者的特徵。"
        ),
        right: L(
          "Sexual selection favours traits that increase mating success, often creating a trade-off with survival (e.g. bright guppy spots attract both females and pike-cichlids).",
          "性選択は交配成功を高める形質を有利にするため、生存とのトレードオフを生むことが多い（例：グッピーの鮮やかな斑点はメスを惹きつけるが捕食者にも狙われやすい）。",
          "性選擇促進提高交配成功率的性狀，常與存活率形成權衡（例如雄孔雀魚鮮豔斑點雖吸引雌魚，卻同時更易被梭鱸慈鯛捕食）。"
        )
      },
      {
        ahl: true,
        wrong: L(
          "In Hardy–Weinberg questions, if 9% of a population has a recessive trait, then q = 0.09.",
          "ハーディ＝ワインベルグの問題で潜性形質が 9% なら、q = 0.09 である。",
          "在哈代—溫伯格題目中，若 9% 個體有隱性性狀，則 q = 0.09。"
        ),
        right: L(
          "The recessive phenotype frequency is q² (0.09), not q. Always take the square root first: q = √0.09 = 0.30, so p = 0.70 and carrier frequency 2pq = 0.42.",
          "潜性表現型の割合は q ではなく q² (= 0.09) である。必ず最初に平方根をとり q = √0.09 = 0.30、p = 0.70、保因者 2pq = 0.42 と計算する。",
          "隱性表現型頻率是 q² (= 0.09) 而非 q。務必先開方：q = √0.09 = 0.30，故 p = 0.70，雜合子頻率 2pq = 0.42。"
        )
      },
      {
        ahl: true,
        wrong: L(
          "Dominant alleles always increase in frequency over time simply because they are dominant over recessive alleles.",
          "顕性対立遺伝子は潜性より優れているため、時間とともに必ず頻度が増える。",
          "顯性等位基因因為壓過隱性等位基因，所以隨時間必然愈來愈普遍。"
        ),
        right: L(
          "Dominance only determines heterozygote expression, not fitness. At Hardy–Weinberg equilibrium frequencies stay constant; an allele rises only if it confers higher fitness (or via drift/gene flow).",
          "顕性・潜性はヘテロ接合体での発現を決めるだけであり適応度とは無関係。平衡状態では頻度は変わらず、選択や浮動・流動がない限り顕性でも増えない。",
          "顯隱性只決定雜合子的表現，與適應度無關。在平衡下頻率不變；等位基因只有帶來較高適應度（或因漂變／基因流）才會上升。"
        )
      }
    ],

    beyondSyllabus: [
      L(
        "Calculating inbreeding coefficients (<em>F</em><sub>IS</sub>) or exact mathematical genetic drift variance across generations is NOT required.",
        "近交係数 (<em>F</em><sub>IS</sub>) や世代ごとの遺伝的浮動の分散を数式で厳密に計算することは不要です。",
        "不需要計算近交係數 (<em>F</em><sub>IS</sub>) 或跨世代遺傳漂變的精確數學方差。"
      ),
      L(
        "Quantitative selection coefficients (<em>s</em>) and relative fitness equations (<em>w</em> = 1 − <em>s</em>) are beyond the D4.1 syllabus.",
        "選択係数 (<em>s</em>) や相対適応度 (<em>w</em> = 1 − <em>s</em>) を使った定量的計算式は D4.1 の範囲外です。",
        "運用選擇係數 (<em>s</em>) 及相對適應度方程式 (<em>w</em> = 1 − <em>s</em>) 的定量計算超出 D4.1 課程範圍。"
      ),
      L(
        "Mathematical models of Fisherian runaway sexual selection and Zahavi's handicap principle are NOT required.",
        "フィッシャーのランナウェイ説やハンディキャップ理論の数理モデルは求められません。",
        "費雪失控性選擇數學模型及障礙原理的數學推導不在課程要求內。"
      ),
      L(
        "Three-allele Hardy–Weinberg expansions (such as ABO blood groups: <em>p</em> + <em>q</em> + <em>r</em> = 1) are NOT required; D4.1 tests only two-allele systems (<em>p</em> + <em>q</em> = 1).",
        "ABO式血液型のような3対立遺伝子版ハーディ＝ワインベルグ式 (<em>p</em> + <em>q</em> + <em>r</em> = 1) は不要で、2対立遺伝子 (<em>p</em> + <em>q</em> = 1) のみ扱います。",
        "三等位基因哈代—溫伯格展開式（如 ABO 血型 <em>p</em> + <em>q</em> + <em>r</em> = 1）不在範圍內；D4.1 只考核雙等位基因系統。"
      ),
      L(
        "Formal χ<sup>2</sup> goodness-of-fit tests on Hardy–Weinberg genotype counts with adjusted degrees of freedom (<em>df</em> = 1) are NOT required as a memorised test in D4.1 (though conceptual comparison of observed vs expected counts is expected).",
        "ハーディ＝ワインベルグ期待度数に対する χ<sup>2</sup> 適合度検定の自由度調整計算は必須ではありません（観測値と期待値の概念的比較は理解しておきましょう）。",
        "不需要記憶對哈代—溫伯格基因型計數進行自由度調整的 χ<sup>2</sup> 擬合優度檢定（但應懂得以觀察值與預期值比較來判斷是否偏離平衡）。"
      ),
      L(
        "Detailed history of pre-Darwinian naturalists (e.g. Buffon, Cuvier, Lyell's geology) is beyond the syllabus beyond comparing Darwin–Wallace with Lamarck.",
        "ビュフォンやキュヴィエなどダーウィン以前の博物学者の詳細な歴史は不要で、ダーウィン＝ウォレスとラマルク説の対比が分かれば十分です。",
        "除比較達爾文—華萊士與拉馬克學說外，無須熟記達爾文之前博物學家的詳細歷史。"
      )
    ],

    links: [
      {
        to: "A4.1",
        why: L(
          "Natural selection acting on reproductively isolated populations drives divergence and speciation.",
          "生殖的に隔離された個体群に自然選択が働くことで、形質の分岐と種分化が進みます。",
          "自然選擇作用於生殖隔離的種群，推動分化並最終導致物種形成。"
        )
      },
      {
        to: "C4.1",
        why: L(
          "Overproduction, carrying capacity (K) and intraspecific competition create the resource limits that drive differential survival.",
          "過剰生産、環境収容力 (K)、種内競争による資源の制限が、生存・繁殖の差を生みます。",
          "過度繁殖、環境承載力 (K) 與種內競爭帶來的資源限制，正正是推動存活差異的動力。"
        )
      },
      {
        to: "D1.3",
        why: L(
          "Random gene mutations generate the brand-new alleles on which natural selection acts.",
          "ランダムな遺伝子突然変異が、自然選択の材料となるまったく新しい対立遺伝子を生み出します。",
          "隨機基因突變產生全新的等位基因，為自然選擇提供原材料。"
        )
      },
      {
        to: "D2.1",
        why: L(
          "Meiosis (crossing over and random orientation) reshuffles alleles in every sexual generation to generate variation.",
          "減数分裂の乗換えとランダム配列が毎世代対立遺伝子を組み替え、変異を広げます。",
          "減數分裂中的互換與隨機排列在每個有性世代重新洗牌等位基因，增加變異。"
        )
      },
      {
        to: "D3.2",
        why: L(
          "Genotype–phenotype inheritance patterns explain why dominant vs recessive alleles behave differently in Hardy–Weinberg calculations.",
          "遺伝子型と表現型の遺伝様式は、ハーディ＝ワインベルグ計算で顕性・潜性を見分ける基盤となります。",
          "基因型與表現型遺傳規律解釋了為何在哈代—溫伯格計算中顯性與隱性等位基因須區分處理。"
        )
      },
      {
        to: "D4.3",
        why: L(
          "Anthropogenic climate change acts as a rapid selection pressure, shifting colour morph frequencies in populations such as Finnish tawny owls.",
          "人為的な気候変動は強い選択圧となり、フィンランドのモリフクロウの体色モルフ頻度などを変化させています。",
          "人為氣候變化成為強烈選擇壓力，改變芬蘭灰林鴞等種群的體色型等位基因頻率。"
        )
      }
    ],

    questions: [
      {
        id: "d4-1-q01",
        type: "mcq",
        ahl: false,
        difficulty: 1,
        ref: "D4.1.1",
        paper: "1A",
        stem: L(
          "How did the Darwin–Wallace theory of natural selection create a paradigm shift away from Lamarckism?",
          "ダーウィン＝ウォレスの自然選択説は、どのようにしてラマルク説からのパラダイムシフトを引き起こしたか。",
          "達爾文—華萊士的自然選擇學說如何引發科學典範轉移，取代拉馬克學說？"
        ),
        options: [
          L("It proposed that individuals intentionally mutate their DNA to adapt to harsh climates.", "個体が厳しい気候に適応するために意図的に DNA を変異させると提唱した。", "它提出個體會刻意突變 DNA 以適應嚴酷氣候。"),
          L("It explained evolution through differential survival and reproduction of pre-existing heritable variation rather than inheritance of acquired traits.", "獲得形質の遺伝ではなく、あらかじめ存在する遺伝的変異の生存・繁殖の差によって進化を説明した。", "它以預先存在的可遺傳變異所引起的存活和繁殖差異來解釋演化，而非後天獲得性狀的遺傳。"),
          L("It argued that all individuals in a species evolve simultaneously during a single lifetime.", "1つの種の全個体が1代のうちに同時に進化すると主張した。", "它主張物種內所有個體在單一生命中同時演化。"),
          L("It replaced genetic inheritance with environmental imprinting in somatic cells.", "遺伝的継承を体細胞への環境インプリンティングに置き換えた。", "它以體細胞的環境印記取代遺傳。")
        ],
        answer: 1,
        explanation: L(
          "B is correct: Lamarckism held that traits acquired by use and disuse during life are inherited, whereas Darwin–Wallace showed via inductive reasoning that unequal survival and reproduction of pre-existing heritable variants drives evolution across generations.",
          "Bが正解です。ラマルク説は一生の間の用不用による獲得形質が遺伝すると考えましたが、ダーウィン＝ウォレスは既存の遺伝的変異の生存・繁殖の差が世代を超えて進化を起こすことを示しました。",
          "B 正確：拉馬克學說認為生前用進廢退獲得的性狀可遺傳，而達爾文—華萊士證明預先存在的可遺傳變異經由存活與繁殖差異推動跨世代演化。"
        )
      },

      {
        id: "d4-1-q02",
        type: "multi",
        ahl: false,
        difficulty: 1,
        ref: "D4.1.2",
        paper: "1A",
        stem: L(
          "Which processes directly generate new combinations of existing alleles during sexual reproduction (without creating brand-new alleles)? Select ALL that apply.",
          "有性生殖において、まったく新しい対立遺伝子をつくることなく、既存の対立遺伝子の新しい組み合わせを直接生み出す過程をすべて選べ。",
          "在有性生殖中，下列哪些過程會直接產生現有等位基因的新組合（但不創造全新等位基因）？(選出所有適用者)"
        ),
        options: [
          L("Crossing over between non-sister chromatids during prophase I of meiosis", "減数第一分裂前期における非姉妹染色分体間の乗換え", "減數分裂前期 I 非姊妹染色單體之間的互換"),
          L("Random orientation of homologous pairs during metaphase I of meiosis", "減数第一分裂中期における相同染色体対のランダムな配列", "減數分裂中期 I 同源染色體對的隨機排列"),
          L("Random fertilisation of gametes from two parents", "両親からの配偶子のランダムな受精", "來自雙親的配子隨機受精"),
          L("Base substitution mutations in DNA polymerase proofreading", "DNA ポリメラーゼ校正における塩基置換突然変異", "DNA 聚合酶校對時的鹼基替換突變"),
          L("Mitotic division of somatic skin cells", "体細胞である皮膚細胞の体細胞分裂", "體細胞皮膚細胞的有絲分裂")
        ],
        answer: [0, 1, 2],
        explanation: L(
          "A, B and C reshuffle existing alleles into new combinations in every sexual generation. D creates brand-new alleles (mutation, not sexual recombination), and E produces genetically identical somatic clones.",
          "A・B・Cが既存の対立遺伝子を組み替える有性生殖の過程です。Dは新しい対立遺伝子をつくる突然変異、Eは同一クローンをつくる体細胞分裂です。",
          "A、B 和 C 在有性生殖中重組現有等位基因；D 是創造全新等位基因的突變；E 產生基因相同的體細胞複製體。"
        )
      },

      {
        id: "d4-1-q03",
        type: "order",
        ahl: false,
        difficulty: 2,
        ref: "D4.1.3–6",
        paper: "1A",
        stem: L(
          "Arrange the stages in the correct causal sequence to explain how penicillin resistance evolves in a population of bacteria by natural selection.",
          "細菌の個体群において、自然選択によってペニシリン耐性が進化する因果の順序を正しく並べよ。",
          "按正確因果順序排列下列步驟，說明細菌種群如何透過自然選擇演化出青黴素抗藥性。"
        ),
        items: [
          L("Random mutation in a bacterium creates an allele conferring resistance to penicillin (before antibiotic exposure).", "抗生物質にさらされる前に、細菌でランダムな突然変異によりペニシリン耐性対立遺伝子が生じる。", "在接觸抗生素前，細菌的隨機突變產生抗青黴素等位基因。"),
          L("Penicillin is introduced into the environment, acting as a strong selection pressure.", "環境中にペニシリンが加わり、強い選択圧として働く。", "環境中加入青黴素，形成強烈選擇壓力。"),
          L("Susceptible bacteria are killed while resistant bacteria have higher fitness and survive.", "感受性の細菌は死滅し、耐性をもつ細菌が高い適応度を示して生き残る。", "敏感細菌被殺死，而具抗藥性細菌適應度較高並存活下來。"),
          L("Surviving resistant bacteria divide and pass the heritable resistance allele to daughter cells.", "生き残った耐性菌が増殖し、遺伝性の耐性対立遺伝子を娘細胞へ伝える。", "存活的抗藥性細菌分裂繁殖，把可遺傳的抗藥等位基因傳給子細胞。"),
          L("Over many generations, the frequency of the resistance allele rises across the bacterial population.", "多くの世代を経て、細菌個体群全体で耐性対立遺伝子の頻度が上昇する。", "歷經多代後，抗藥性等位基因在整個細菌種群中的頻率上升。")
        ],
        explanation: L(
          "Random mutation creates variation BEFORE the selection pressure is applied; penicillin then selectively kills non-resistant cells, allowing surviving resistant variants to pass their heritable allele on and increase its frequency in the population.",
          "選択圧が加わる前にランダムな突然変異が変異をつくり、ペニシリンが耐性のない細菌を淘汰し、生き残った耐性菌が遺伝性対立遺伝子を伝えて個体群内の頻度が上昇します。",
          "隨機突變在接觸選擇壓力前已產生變異；青黴素淘汰不具抗藥性的個體後，存活者把可遺傳等位基因傳給後代，提高其在種群內的頻率。"
        )
      },

      {
        id: "d4-1-q04",
        type: "mcq",
        ahl: false,
        difficulty: 2,
        ref: "D4.1.4",
        paper: "1A",
        stem: L(
          "A coastal marsh experiences a severe storm surge that raises soil salinity across the entire habitat, killing most salt-sensitive plants regardless of plant density. How does this event act on the plant population?",
          "ある沿岸湿地で高潮が発生し、生息地全体の土壌塩分濃度が急上昇して、植物の密度に関係なく塩分に弱い個体の多くが枯死した。この出来事は植物個体群にどう作用したか。",
          "一場強烈風暴潮令整個沿岸沼澤的土壤鹽度急升，不論植物密度高低，大部分不耐鹽植株均告枯死。這事件如何作用於該植物種群？"
        ),
        options: [
          L("As a density-dependent biotic selection pressure favouring faster growth.", "速い成長を有利にする密度依存の生物的選択圧として。", "作為有利快速生長的密度依賴生物選擇壓力。"),
          L("As a density-independent abiotic selection pressure favouring heritable salt-tolerance alleles.", "遺伝性の耐塩性対立遺伝子を有利にする密度非依存の非生物的選択圧として。", "作為有利可遺傳耐鹽等位基因的密度無關非生物選擇壓力。"),
          L("By causing acquired salt tolerance to be passed directly to seeds without DNA changes.", "DNA を変えずに獲得した塩耐性を種子に直接伝えて。", "透過不改變 DNA 而直接把後天耐鹽能力傳給種子。"),
          L("By halting natural selection until carrying capacity recovers.", "環境収容力が回復するまで自然選択を停止させて。", "透過暫停自然選擇直至環境承載力恢復。")
        ],
        answer: 1,
        explanation: L(
          "Soil salinity is an abiotic factor whose impact does not depend on population density. It acts as an abiotic selection pressure selecting for individuals with heritable salt-tolerance traits.",
          "土壌塩分濃度は密度に依存しない非生物的要因であり、遺伝性の耐塩性をもつ個体を選ぶ非生物的選択圧として働きます。",
          "土壤鹽度屬於與種群密度無關的非生物因素，它作為非生物選擇壓力篩選出具備可遺傳耐鹽性狀的個體。"
        )
      },

      {
        id: "d4-1-q05",
        type: "mcq",
        ahl: false,
        difficulty: 1,
        ref: "D4.1.6",
        paper: "1A",
        stem: L(
          "A gardener clips the roots and branches of an oak sapling to keep it dwarf as a bonsai for 20 years. When acorns from this bonsai are planted in rich forest soil, the offspring grow into normal tall oak trees. What does this demonstrate?",
          "ある庭師がナラの幼木の根と枝を20年間剪定し続けて小さな盆栽として育てた。この盆栽のドングリを豊かな森の土に植えると、子は通常の大きなナラの木に育った。このことは何を示しているか。",
          "園丁連續 20 年修剪一棵橡樹幼苗的根和枝以製成矮小盆栽。當把這盆栽結出的橡實種在肥沃林地土壤時，後代長成正常高大的橡樹。這現象說明了甚麼？"
        ),
        options: [
          L("Only heritable genetic traits—not acquired physical modifications—are transmitted to offspring.", "後天的な体の改変ではなく、遺伝性の遺伝的形質だけが子孫に伝わる。", "只有可遺傳的基因性狀（而非後天身體修剪改變）會傳給後代。"),
          L("Bonsai trees lack DNA in their reproductive cells.", "盆栽の生殖細胞には DNA が含まれていない。", "盆栽的生殖細胞沒有 DNA。"),
          L("Natural selection reverses artificial selection within one generation.", "自然選択が1世代で人為選択を打ち消す。", "自然選擇在單一代內逆轉人工選擇。"),
          L("Forest soil causes mutations that restore tree height.", "森の土壌が樹高を戻す突然変異を引き起こす。", "森林土壤誘發突變使樹高恢復。")
        ],
        answer: 0,
        explanation: L(
          "Pruning alters the plant's phenotype during its lifetime (an acquired characteristic) without altering its alleles. Its acorns carry the normal tall-tree alleles, proving acquired traits are not inherited.",
          "剪定は生きている間に生じた獲得形質であり、対立遺伝子を変えません。ドングリには通常の高木になる対立遺伝子が受け継がれており、獲得形質が遺伝しないことを示しています。",
          "修剪只造成一生中的後天獲得改變，並無改變等位基因；橡實仍攜帶正常高大橡樹的基因，證明獲得性狀不會遺傳。"
        )
      },

      {
        id: "d4-1-q06",
        type: "match",
        ahl: false,
        difficulty: 2,
        ref: "D4.1.4–8",
        paper: "1A",
        stem: L(
          "Match each evolutionary mechanism or selection pressure with the best biological example.",
          "それぞれの進化機構または選択圧を、最も適切な生物学的具体例と結び付けよ。",
          "把每種演化機制或選擇壓力與最合適的生物學例子配對。"
        ),
        pairs: [
          {
            left: L("Intersexual selection (mate choice)", "配偶者選択（性間選択）", "配偶選擇（異性選擇）"),
            right: L("Female guppies preferentially mating with males displaying bright orange and blue spots.", "鮮やかな橙色や青色の斑点をもつオスを好んで選ぶメスのグッピー。", "雌孔雀魚偏好與擁有鮮豔橙色及藍色斑點的雄魚交配。")
          },
          {
            left: L("Intrasexual competition", "性内競争", "同性內競爭"),
            right: L("Male red deer stags locking antlers to win exclusive mating access to a herd of hinds.", "メスの群れとの交配権をかけて角を突き合わせて争うアカシカのオス。", "雄性紅鹿互相角鬥以爭奪與雌鹿群交配的機會。")
          },
          {
            left: L("Overproduction and intraspecific competition", "過剰繁殖と種内競争", "過剩繁殖與種內競爭"),
            right: L("Far more offspring are produced than limited food and breeding space can support.", "限られた食物や生息空間で支えられる以上の多数の子孫が生まれ競争が生じること。", "產生的後代遠多於有限食物與繁殖空間所能供養，引發競爭。")
          },
          {
            left: L("Natural selection (differential survival)", "自然選択（適者生存と繁殖）", "自然選擇（差異存活與繁殖）"),
            right: L("Duller male guppies surviving dangerous pike-cichlid predation to pass alleles to offspring.", "捕食者パイクシクリッドのいる池で目立たないオスが生存し子孫に遺伝子を残すこと。", "體色暗啞的雄孔雀魚在梭鱸慈鯛捕食下更易存活並繁殖後代。")
          }
        ],
        explanation: L(
          "Mate choice (intersexual selection) involves choosing ornamental traits in the opposite sex; intrasexual competition involves same-sex contests for mates; overproduction creates competition for limited resources; and natural selection favours heritable traits enhancing survival and reproduction.",
          "配偶者選択は異性の装飾形質を選ぶこと、性内競争は同性間の配偶争い、過剰繁殖は資源競争を生み、自然選択は生存・繁殖を高める遺伝形質を残します。",
          "配偶選擇由異性挑選裝飾特徵；同性內競爭是同性爭奪交配權；過剩繁殖造成資源競爭；自然選擇則保留有助存活與繁殖的可遺傳性狀。"
        )
      },

      {
        id: "d4-1-q07",
        type: "short",
        ahl: false,
        difficulty: 3,
        ref: "D4.1.8",
        paper: "1B",
        commandTerm: "Explain",
        marks: 5,
        data: L(
          endlerGuppySvg("en"),
          endlerGuppySvg("ja"),
          endlerGuppySvg("zh")
        ),
        stem: L(
          "The bar chart shows results from John Endler's controlled greenhouse pond experiment after ~15 generations of guppy evolution. (a) Describe the changes in mean spot number across the three treatments compared with the baseline (2 marks). (b) Explain how sexual selection and predation interacted to produce these opposing outcomes (3 marks).",
          "棒グラフはジョン・エンドラーの温室池実験における約15世代後の結果を示している。(a) 開始時と比べて3つの処理区で平均斑点数がどう変化したか述べよ (2点)。(b) 性選択と捕食圧がどのように相互作用してこの対照的な結果を生んだか説明せよ (3点)。",
          "柱狀圖顯示約翰·恩德勒溫室池塘實驗約 15 代後的結果。(a) 與基準相比，描述三種處理組平均斑點數的變化（2 分）。(b) 解釋性選擇與捕食壓力如何互相作用以產生這些相反結果（3 分）。"
        ),
        markscheme: [
          L("(a) Mean spot number increased in both the no-predator pond (10.0 → 13.6) and weak killifish pond (10.0 → 12.8)", "(a) 捕食者なし (10.0 → 13.6) とキリフィッシュ区 (10.0 → 12.8) で斑点数が増加した", "(a) 無捕食者池塘 (10.0 → 13.6) 與弱捕食者鱂魚池塘 (10.0 → 12.8) 的平均斑點數均上升"),
          L("(a) Mean spot number decreased sharply in the pike-cichlid pond (10.0 → 7.2)", "(a) パイクシクリッド区では斑点数が大きく減少した (10.0 → 7.2)", "(a) 梭鱸慈鯛池塘的平均斑點數顯著下降 (10.0 → 7.2)"),
          L("(b) Female guppies prefer brightly spotted males (sexual selection / mate choice increases fitness of high-spot alleles)", "(b) メスは鮮やかな斑点のオスを好むため、捕食リスクが低いと斑点が多い個体の適応度が上がる (性選択)", "(b) 雌孔雀魚偏好斑點鮮豔的雄魚（性選擇提高多斑點等位基因的繁殖適應度）"),
          L("(b) Killifish prey mainly on juveniles, so adult male spot display remains advantageous", "(b) キリフィッシュは主に幼魚を捕食するため、成魚オスの派手な斑点は不利になりにくい", "(b) 鱂魚主要捕食幼魚，故成年雄魚展示斑點仍具優勢"),
          L("(b) Dangerous pike-cichlids visually hunt conspicuous adult males, so predation outweighs mate choice and selects for duller camouflaged males", "(b) パイクシクリッドは目立つ成魚オスを視覚で狙うため、捕食による淘汰が配偶者選択を上回り地味な保護色が有利になる", "(b) 梭鱸慈鯛靠視覺獵殺顯眼成年雄魚，捕食選擇壓力壓過配偶選擇，有利於較暗啞偽裝的雄魚存活")
        ],
        modelAnswer: L(
          "(a) Compared with the 10.0 baseline, mean spots per male rose to 13.6 in the no-predator control and 12.8 in the weak killifish pond, whereas in the dangerous pike-cichlid pond mean spots dropped to 7.2. (b) Female guppies preferentially mate with brightly spotted males (sexual selection). Without predators or with killifish (which mostly eat juveniles), bright spots increased reproductive success. With visual pike-cichlids hunting conspicuous adults, natural selection against bright males outweighed sexual selection, favouring camouflaged males with fewer spots.",
          "(a) 開始時の 10.0 に比べ、捕食者なしで 13.6、弱いキリフィッシュ区で 12.8 に増えた一方、危険なパイクシクリッド区では 7.2 に減った。(b) メスは派手な斑点のオスを好む（性選択）。捕食者がいないか幼魚中心のキリフィッシュ下では派手なオスが多く子を残した。しかし視覚捕食者のパイクシクリッドがいると目立つ成魚オスが繁殖前に食べられ、保護色の地味なオスを選ぶ自然選択が性選択を上回った。",
          "(a) 與基準 10.0 相比，無捕食者組升至 13.6、弱捕食者鱂魚組升至 12.8，而危險的梭鱸慈鯛組則跌至 7.2。(b) 雌魚偏好與鮮豔雄魚交配（性選擇）。在無捕食者或主要捕食幼魚的鱂魚池中，多斑點雄魚繁殖成功更高；但當視覺捕食者梭鱸慈鯛專門獵殺顯眼成年雄魚時，淘汰鮮豔雄魚的自然選擇壓倒了性選擇，有利於斑點較少、具偽裝色的雄魚。"
        )
      },

      {
        id: "d4-1-q08",
        type: "short",
        ahl: false,
        difficulty: 2,
        ref: "D4.1.7",
        paper: "2",
        commandTerm: "Distinguish",
        marks: 4,
        stem: L(
          "Distinguish between intersexual selection (mate choice) and intrasexual competition, giving one named animal example of each and explaining the evolutionary trade-off involved.",
          "性間選択（配偶者選択）と性内競争の違いを述べ、それぞれに動物の具体例を1つずつ挙げた上で、そこに伴う進化的トレードオフを説明せよ。",
          "區分異性選擇（配偶選擇）與同性內競爭，各舉出一個具名動物例子，並解釋當中所涉及的演化權衡。"
        ),
        markscheme: [
          L("Intersexual selection: one sex (usually females) chooses mates based on attractive traits/displays (e.g. peacock tail feathers / male guppy bright spots)", "性間選択：一方の性（通常はメス）が魅力的な形質や行動で相手を選ぶ（例：クジャクの飾り羽、グッピーの斑点）", "異性選擇：一方性別（通常為雌性）按吸引特徵或求偶展示挑選伴侶（如孔雀尾羽／雄孔雀魚斑點）"),
          L("Intrasexual competition: individuals of the same sex compete directly for mates (e.g. male red deer / stags fighting with antlers)", "性内競争：同性の個体が配偶相手をめぐって直接争う（例：角で戦うアカシカのオス）", "同性內競爭：同性個體之間直接爭鬥以贏取交配權（如雄性紅鹿用角搏鬥）"),
          L("Conspicuous ornaments or weapons raise reproductive fitness (mating success)", "目立つ装飾や武器は繁殖成功率（交配機会）を高める", "顯眼裝飾或武器提高繁殖適應度（交配成功率）"),
          L("Trade-off: they also incur survival costs (higher predation visibility, injury risk, or high energy expenditure)", "トレードオフ：同時に捕食されやすさ・怪我・エネルギー消費など生存面でのコストも伴う", "演化權衡：同時帶來存活代價（更易被捕食者發現、打鬥受傷或能量消耗巨大）")
        ],
        modelAnswer: L(
          "In intersexual selection (mate choice), one sex selects mates displaying attractive signals—such as female peacocks preferring males with large colourful tail trains or female guppies choosing brightly spotted males. In intrasexual competition, individuals of the same sex fight or compete directly for mates—such as male red deer stags locking antlers. Both create an evolutionary trade-off because ornaments or weapons boost mating success (reproductive fitness) while imposing survival costs such as higher visibility to predators, energy expenditure, or fighting injuries.",
          "性間選択では、メスのクジャクが豪華な飾り羽をもつオスを選んだり、メスのグッピーが鮮やかな斑点のオスを選んだりするように、一方の性が配偶相手の特徴を選びます。性内競争では、アカシカのオスが角を突き合わせて争うように、同性どうしが交配権を直接奪い合います。どちらも交配成功を高める反面、捕食リスクやエネルギー消費・負傷などの生存コストを伴うためトレードオフが生じます。",
          "異性選擇（配偶選擇）指一方挑選具吸引訊號的伴侶，例如雌孔雀選擇尾羽華麗的雄孔雀；同性內競爭指同性直接競爭交配權，例如雄紅鹿用角爭鬥。兩者皆存在演化權衡：華麗裝飾或武器雖然提高繁殖成功，卻同時帶來更易被捕食者發現、打鬥受傷及高能量消耗等存活代價。"
        )
      },

      {
        id: "d4-1-q09",
        type: "mcq",
        ahl: true,
        difficulty: 2,
        ref: "D4.1.9–11",
        paper: "1A",
        stem: L(
          "According to neo-Darwinism, which statement gives the most accurate quantitative evidence that evolution is occurring in a wild population?",
          "ネオダーウィニズムによれば、野生の個体群で進化が起きていることを示す最も正確な定量的証拠はどれか。",
          "根據新達爾文主義，哪項陳述為野生種群正在發生演化提供最準確的定量證據？"
        ),
        options: [
          L("Total population size doubles after a rainy season.", "雨季の後に総個体数が2倍になったこと。", "雨季過後種群總數目翻倍。"),
          L("Allele frequencies in the population's gene pool change significantly over successive generations.", "世代を重ねるにつれて、個体群の遺伝子プール内の対立遺伝子頻度が有意に変化すること。", "種群基因庫中的等位基因頻率在連續世代間出現顯著改變。"),
          L("Individual animals grow thicker fur when moved to a cold laboratory.", "寒冷な実験室に移された個体の毛皮が厚くなったこと。", "移至寒冷實驗室的動物個體長出較厚毛皮。"),
          L("Two individuals share identical phenotypic plasticity under uniform light.", "均一な光のもとで2個体が同じ表現型可塑性を示したこと。", "兩個個體在均勻光照下展現相同的表現型可塑性。")
        ],
        answer: 1,
        explanation: L(
          "Neo-Darwinism unites natural selection with Mendelian genetics and defines evolution as a change in allele frequencies within a population's gene pool across generations. Population size fluctuations (A) or individual acclimation (C) are not changes in allele frequency.",
          "ネオダーウィニズムは進化を「世代を超えた遺伝子プール内の対立遺伝子頻度の変化」と定義します。個体数変動 (A) や個体レベルの順化 (C) は進化ではありません。",
          "新達爾文主義把演化定量定義為種群基因庫內等位基因頻率隨世代的改變。種群數量波動 (A) 或個體表型馴化 (C) 均非等位基因頻率改變。"
        )
      },

      {
        id: "d4-1-q10",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "D4.1.10",
        paper: "1B",
        commandTerm: "Calculate",
        marks: 5,
        data: L(
          "<p>Biologists sampled two geographically isolated alpine meadow populations of clover (<em>Trifolium</em>) for a flower-colour gene with codominant alleles <em>C<sup>R</sup></em> (red) and <em>C<sup>W</sup></em> (white) (illustrative data).</p>" +
          "<table><tr><th>Population</th><th><em>C<sup>R</sup>C<sup>R</sup></em> (red)</th><th><em>C<sup>R</sup>C<sup>W</sup></em> (pink)</th><th><em>C<sup>W</sup>C<sup>W</sup></em> (white)</th><th>Total plants (<em>N</em>)</th></tr>" +
          "<tr><td>Valley A</td><td>90</td><td>80</td><td>30</td><td>200</td></tr>" +
          "<tr><td>Valley B (high altitude)</td><td>15</td><td>50</td><td>135</td><td>200</td></tr></table>",
          "<p>生物学者がある高山草地で地理的に隔離された2つのシロツメクサ個体群を調べ、花色を決定する共顕性対立遺伝子 <em>C<sup>R</sup></em>（赤）と <em>C<sup>W</sup></em>（白）の遺伝子型数を記録した（説明用データ）。</p>" +
          "<table><tr><th>個体群</th><th><em>C<sup>R</sup>C<sup>R</sup></em>（赤）</th><th><em>C<sup>R</sup>C<sup>W</sup></em>（桃）</th><th><em>C<sup>W</sup>C<sup>W</sup></em>（白）</th><th>総個体数 (<em>N</em>)</th></tr>" +
          "<tr><td>谷 A</td><td>90</td><td>80</td><td>30</td><td>200</td></tr>" +
          "<tr><td>谷 B（高標高）</td><td>15</td><td>50</td><td>135</td><td>200</td></tr></table>",
          "<p>生物學家在兩個受地理隔離的高山草甸三葉草種群中，調查控制花色的等顯性等位基因 <em>C<sup>R</sup></em>（紅）與 <em>C<sup>W</sup></em>（白）的基因型分佈（示意數據）。</p>" +
          "<table><tr><th>種群</th><th><em>C<sup>R</sup>C<sup>R</sup></em>（紅）</th><th><em>C<sup>R</sup>C<sup>W</sup></em>（粉紅）</th><th><em>C<sup>W</sup>C<sup>W</sup></em>（白）</th><th>總株數 (<em>N</em>)</th></tr>" +
          "<tr><td>山谷 A</td><td>90</td><td>80</td><td>30</td><td>200</td></tr>" +
          "<tr><td>山谷 B（高海拔）</td><td>15</td><td>50</td><td>135</td><td>200</td></tr></table>"
        ),
        stem: L(
          "(a) Calculate the allele frequency of <em>C<sup>R</sup></em> and <em>C<sup>W</sup></em> in Valley A and Valley B (3 marks). (b) Suggest two evolutionary reasons why these two isolated populations have such different allele frequencies (2 marks).",
          "(a) 谷 A と谷 B それぞれについて、対立遺伝子 <em>C<sup>R</sup></em> と <em>C<sup>W</sup></em> の頻度を計算せよ (3点)。(b) 隔離された2つの個体群で対立遺伝子頻度がこれほど異なる進化的理由を2つ挙げよ (2点)。",
          "(a) 分別計算山谷 A 與山谷 B 中等位基因 <em>C<sup>R</sup></em> 和 <em>C<sup>W</sup></em> 的頻率（3 分）。(b) 提出兩項演化原因解釋為何這兩個隔離種群的等位基因頻率差異如此大（2 分）。"
        ),
        markscheme: [
          L("(a) Total alleles in each sample = 2 × 200 = 400", "(a) 各標本中の対立遺伝子総数 = 2 × 200 = 400", "(a) 每個樣本的總等位基因數 = 2 × 200 = 400"),
          L("(a) Valley A: C^R = (2×90 + 80) ÷ 400 = 260 ÷ 400 = 0.65; C^W = 1 − 0.65 = 0.35", "(a) 谷 A：C^R = (180+80)÷400 = 0.65、C^W = 0.35", "(a) 山谷 A：C^R = (180+80)÷400 = 0.65；C^W = 0.35"),
          L("(a) Valley B: C^R = (2×15 + 50) ÷ 400 = 80 ÷ 400 = 0.20; C^W = 1 − 0.20 = 0.80", "(a) 谷 B：C^R = (30+50)÷400 = 0.20、C^W = 0.80", "(a) 山谷 B：C^R = (30+50)÷400 = 0.20；C^W = 0.80"),
          L("(b) Geographic barrier stops gene flow (no pollen/seed exchange between valleys)", "(b) 地理的障壁により遺伝子の流動（花粉・種子の交換）が遮断されている", "(b) 地理屏障阻斷了兩個山谷之間的基因流（沒有花粉／種子交流）"),
          L("(b) Different local selection pressures (e.g. altitude temperature/pollinator preference favouring white flowers in Valley B) and/or genetic drift / independent mutations", "(b) 標高や訪花昆虫など異なる選択圧（谷 B で白花が有利）および／または遺伝的浮動・独立した突然変異", "(b) 兩地選擇壓力不同（例如高海拔溫度或傳粉昆蟲偏好有利於山谷 B 的白花），及／或遺傳漂變與各自突變")
        ],
        modelAnswer: L(
          "(a) Each sample of 200 diploid plants contains 400 alleles. In Valley A, freq(C^R) = (2 × 90 + 80) ÷ 400 = 260 ÷ 400 = 0.65, and freq(C^W) = 0.35. In Valley B, freq(C^R) = (2 × 15 + 50) ÷ 400 = 80 ÷ 400 = 0.20, and freq(C^W) = 0.80. (b) Geographic isolation blocks gene flow between the valleys, allowing different altitude selection pressures (such as pollinator differences or cold tolerance) and random genetic drift/mutations to drive allele frequencies apart.",
          "(a) 200個体の二倍体植物には計400個の対立遺伝子がある。谷 A では C^R = (180+80)÷400 = 0.65、C^W = 0.35。谷 B では C^R = (30+50)÷400 = 0.20、C^W = 0.80。(b) 地理的隔離により谷どうしの遺伝子流動が遮断された状態で、標高に応じた異なる選択圧（送粉者や耐寒性の違い）および遺伝的浮動や突然変異が別々に働いたため。",
          "(a) 每個樣本 200 株二倍體植物共含 400 個等位基因。山谷 A：C^R = (180+80)÷400 = 0.65，C^W = 0.35。山谷 B：C^R = (30+50)÷400 = 0.20，C^W = 0.80。(b) 地理隔離阻斷山谷之間的基因流，令不同海拔的選擇壓力（例如傳粉昆蟲偏好或耐寒性差異）以及隨機遺傳漂變／突變使兩地基因頻率分歧。"
        )
      },

      {
        id: "d4-1-q11",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "D4.1.12",
        paper: "1B",
        commandTerm: "Identify",
        marks: 4,
        data: L(
          finchBeakSvg("en"),
          finchBeakSvg("ja"),
          finchBeakSvg("zh")
        ),
        stem: L(
          "The histogram shows beak depth distributions in a population of Galápagos medium ground finches before and after a severe drought that killed plants producing soft small seeds, leaving mostly hard large seeds. (a) Identify the mode of natural selection shown, quoting values from the graph (2 marks). (b) Explain why this shift occurs across the next generation (2 marks).",
          "ヒストグラムは、小さく柔らかい種子をつくる植物が枯れて大きく硬い種子ばかりが残った激しい干ばつ前後での、ガラパゴスフィンチのクチバシの深さの分布を示している。(a) グラフの数値を引用して、示されている自然選択の型を特定せよ (2点)。(b) 次の世代にかけてなぜこのような変化が起きるのか説明せよ (2点)。",
          "直方圖顯示加拉帕戈斯中地雀在一場嚴重乾旱前後的喙深分佈（乾旱殺死了產生細軟種子的植物，只留下大而堅硬的種子）。(a) 引用圖表數值，指出所示的自然選擇模式（2 分）。(b) 解釋為何這種分佈轉移會在下一代出現（2 分）。"
        ),
        markscheme: [
          L("(a) Directional selection", "(a) 方向性選択", "(a) 定向選擇"),
          L("(a) Mean beak depth shifted upward from 9.5 mm before drought to 10.2 mm after drought (percentage of birds ≥10.5 mm rose from 30% to 64%)", "(a) 平均値が干ばつ前の 9.5 mm から干ばつ後の 10.2 mm へ移動した（10.5 mm 以上の個体が 30% から 64% へ増加）", "(a) 平均喙深由乾旱前 9.5 mm 上移至乾旱後 10.2 mm（喙深 ≥10.5 mm 的鳥類比例由 30% 升至 64%）"),
          L("(b) Deeper, stronger beaks can crack hard large seeds, giving those birds higher survival and reproductive fitness during drought", "(b) 深くて頑丈なクチバシをもつ個体だけが硬い種子を割れるため、干ばつ下で生き残りやすく多く繁殖する", "(b) 較深較強壯的喙能咬碎堅硬大種子，令該些鳥類在乾旱期間有較高存活與繁殖適應度"),
          L("(b) Beak depth is heritable, so surviving large-beaked birds pass alleles for deeper beaks to offspring, increasing their frequency", "(b) クチバシの深さは遺伝性であるため、生き残った個体が大クチバシの対立遺伝子を子に伝え頻度が高まる", "(b) 喙深屬可遺傳性狀，存活的大喙個體把深喙等位基因傳給後代，使其頻率在下一代上升")
        ],
        modelAnswer: L(
          "(a) Directional selection: the distribution shifted toward deeper beaks, raising the mean from 9.5 mm before the drought to 10.2 mm afterward (with birds ≥10.5 mm increasing from 30% to 64%). (b) Only birds with deeper beaks could crack the remaining hard seeds, giving them higher survival and reproductive fitness; because beak depth is heritable, survivors passed deeper-beak alleles to the next generation.",
          "(a) 方向性選択である。クチバシの深さの平均値が干ばつ前の 9.5 mm から後の 10.2 mm へと大きい方へ移動した（10.5 mm 以上の割合が 30% から 64% に増加）。(b) 深いクチバシの個体ほど残った硬い種子を割って食べられ生存・繁殖に有利であり、その形質が遺伝性であるため次世代でも深いクチバシの対立遺伝子が増えた。",
          "(a) 屬於定向選擇：分佈向深喙極端移動，平均值由乾旱前 9.5 mm 升至 10.2 mm（喙深 ≥10.5 mm 的個體比例由 30% 升至 64%）。(b) 只有深喙鳥類能破開僅存的堅硬種子，因此存活及繁殖適應度較高；由於喙深可遺傳，存活者把深喙等位基因傳給下一代。"
        )
      },

      {
        id: "d4-1-q12",
        type: "mcq",
        ahl: true,
        difficulty: 2,
        ref: "D4.1.13",
        paper: "1A",
        stem: L(
          "In a large snail population in Hardy–Weinberg equilibrium, 16% of snails have pale shells caused by a homozygous recessive genotype (<em>ss</em>). What percentage of the population are heterozygous carriers (<em>Ss</em>)?",
          "ハーディ＝ワインベルグ平衡にある大きなカタツムリ個体群で、潜性ホモ接合体 (<em>ss</em>) による淡色の殻をもつ個体が 16% いる。ヘテロ接合体の保因者 (<em>Ss</em>) は個体群の何%か。",
          "在一個處於哈代—溫伯格平衡的大型蝸牛種群中，16% 蝸牛因純合隱性基因型 (<em>ss</em>) 而具淺色殼。雜合子攜帶者 (<em>Ss</em>) 佔種群百分之幾？"
        ),
        options: [
          L("16%", "16%", "16%"),
          L("24%", "24%", "24%"),
          L("48%", "48%", "48%"),
          L("60%", "60%", "60%")
        ],
        answer: 2,
        explanation: L(
          "C is correct: q² = 0.16, so q = √0.16 = 0.40 and p = 1 − 0.40 = 0.60. Heterozygote frequency is 2pq = 2 × 0.60 × 0.40 = 0.48 (48%).",
          "C が正解です。q² = 0.16 より q = 0.40、p = 0.60。よってヘテロ接合体頻度は 2pq = 2 × 0.60 × 0.40 = 0.48 (48%) です。",
          "C 正確：q² = 0.16，故 q = √0.16 = 0.40，p = 1 − 0.40 = 0.60；雜合子頻率為 2pq = 2 × 0.60 × 0.40 = 0.48（48%）。"
        )
      },

      {
        id: "d4-1-q13",
        type: "multi",
        ahl: true,
        difficulty: 2,
        ref: "D4.1.14",
        paper: "1A",
        stem: L(
          "Which conditions MUST be met for a population to remain in Hardy–Weinberg genetic equilibrium across generations? Select ALL that apply.",
          "世代を超えて個体群がハーディ＝ワインベルグ平衡に保たれるために満たさなければならない条件をすべて選べ。",
          "一個種群要跨世代維持在哈代—溫伯格遺傳平衡，必須滿足下列哪些條件？(選出所有適用者)"
        ),
        options: [
          L("Mating occurs randomly without sexual selection or inbreeding.", "性選択や近親交配がなく、交配がランダムに起こること。", "隨機交配，沒有性選擇或近親繁殖。"),
          L("No net migration (gene flow) enters or leaves the population.", "個体群への移出入（遺伝子の流動）がないこと。", "沒有淨遷徙（基因流）進出種群。"),
          L("No new mutations alter existing alleles.", "新しい突然変異によって対立遺伝子が変化しないこと。", "沒有新突變改變現有等位基因。"),
          L("The population size is very large so genetic drift is negligible.", "遺伝的浮動を無視できるほど個体群サイズが極めて大きいこと。", "種群規模極大，使遺傳漂變可忽略不計。"),
          L("Directional selection strongly favours dominant phenotypes.", "方向性選択が顕性表現型を強く有利にすること。", "定向選擇強烈有利於顯性表現型。")
        ],
        answer: [0, 1, 2, 3],
        explanation: L(
          "Hardy–Weinberg equilibrium requires random mating (A), no migration/gene flow (B), no mutation (C), very large population size (D), and NO natural selection (making E false).",
          "平衡の5条件は、任意交配 (A)・移出入なし (B)・突然変異なし (C)・非常に大きな集団 (D)・自然選択なし (Eは誤り) です。",
          "哈代—溫伯格平衡需要隨機交配 (A)、無遷徙／基因流 (B)、無突變 (C)、極大種群 (D) 及無自然選擇（故 E 錯誤）。"
        )
      },

      {
        id: "d4-1-q14",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "D4.1.13–14",
        paper: "1B",
        commandTerm: "Calculate",
        marks: 5,
        data: L(
          "<p>A researcher sampled 500 moths in an isolated island population for a wing-pattern locus with alleles <em>W</em> and <em>w</em> (illustrative data).</p>" +
          "<table><tr><th>Genotype</th><th><em>WW</em></th><th><em>Ww</em></th><th><em>ww</em></th><th>Total moths</th></tr>" +
          "<tr><td>Observed count</td><td>200</td><td>200</td><td>100</td><td>500</td></tr></table>",
          "<p>研究者が孤島のガ個体群500匹について、翅の模様を決める遺伝子座の対立遺伝子 <em>W</em> と <em>w</em> の遺伝子型数を調べた（説明用データ）。</p>" +
          "<table><tr><th>遺伝子型</th><th><em>WW</em></th><th><em>Ww</em></th><th><em>ww</em></th><th>総個体数</th></tr>" +
          "<tr><td>観測個体数</td><td>200</td><td>200</td><td>100</td><td>500</td></tr></table>",
          "<p>研究人員在孤島種群中抽樣 500 隻飛蛾，記錄決定翅紋基因座上等位基因 <em>W</em> 與 <em>w</em> 的基因型數目（示意數據）。</p>" +
          "<table><tr><th>基因型</th><th><em>WW</em></th><th><em>Ww</em></th><th><em>ww</em></th><th>飛蛾總數</th></tr>" +
          "<tr><td>觀察數目</td><td>200</td><td>200</td><td>100</td><td>500</td></tr></table>"
        ),
        stem: L(
          "(a) Calculate the actual allele frequencies <em>p</em> (for <em>W</em>) and <em>q</em> (for <em>w</em>) from the observed genotype counts (2 marks). (b) Calculate the expected number of <em>WW</em>, <em>Ww</em> and <em>ww</em> moths if this population were in Hardy–Weinberg equilibrium (2 marks). (c) Suggest one condition that may have been violated to produce the observed counts (1 mark).",
          "(a) 観測された遺伝子型数から、実際の対立遺伝子頻度 <em>p</em> (<em>W</em>) と <em>q</em> (<em>w</em>) を計算せよ (2点)。(b) ハーディ＝ワインベルグ平衡にあるとした場合の <em>WW</em>・<em>Ww</em>・<em>ww</em> の期待個体数を計算せよ (2点)。(c) この観測結果が生じた原因として、どの平衡条件が破られたと考えられるか1つ挙げよ (1点)。",
          "(a) 根據觀察基因型數目，計算實際等位基因頻率 <em>p</em>（<em>W</em>）及 <em>q</em>（<em>w</em>）（2 分）。(b) 計算若該種群處於哈代—溫伯格平衡時 <em>WW</em>、<em>Ww</em> 和 <em>ww</em> 的預期個體數目（2 分）。(c) 指出一項可能被違反以致出現上述觀察數目的平衡條件（1 分）。"
        ),
        markscheme: [
          L("(a) p = (2×200 + 200) ÷ 1000 = 600 ÷ 1000 = 0.60", "(a) p = (2×200 + 200) ÷ 1000 = 0.60", "(a) p = (2×200 + 200) ÷ 1000 = 0.60"),
          L("(a) q = (2×100 + 200) ÷ 1000 = 0.40 (or 1 − 0.60 = 0.40)", "(a) q = 0.40", "(a) q = 0.40"),
          L("(b) Expected WW = p² × 500 = 0.36 × 500 = 180; expected ww = q² × 500 = 0.16 × 500 = 80", "(b) 期待数 WW = 0.36 × 500 = 180、ww = 0.16 × 500 = 80", "(b) 預期 WW = 0.36 × 500 = 180；預期 ww = 0.16 × 500 = 80"),
          L("(b) Expected Ww = 2pq × 500 = 2(0.60)(0.40) × 500 = 240", "(b) 期待数 Ww = 0.48 × 500 = 240", "(b) 預期 Ww = 0.48 × 500 = 240"),
          L("(c) Non-random mating (e.g. inbreeding or assortative mating) OR selection against heterozygotes reducing Ww from 240 to 200", "(c) 非任意交配（近親交配・同類交配）またはヘテロ接合体に不利な選択（Ww が 240 から 200 に減少）", "(c) 非隨機交配（如近交或同型交配），或針對雜合子的自然選擇（使 Ww 由 240 降至 200）")
        ],
        modelAnswer: L(
          "(a) Total alleles = 1000. p = (400 + 200) ÷ 1000 = 0.60; q = 1 − 0.60 = 0.40. (b) Under Hardy–Weinberg equilibrium: expected WW = 0.60² × 500 = 180, expected Ww = 2(0.60)(0.40) × 500 = 240, and expected ww = 0.40² × 500 = 80. (c) Observed heterozygotes (200) are lower than expected (240), suggesting non-random mating (inbreeding or assortative mating by wing pattern) or natural selection acting against heterozygotes.",
          "(a) 全対立遺伝子数は 1000。p = (400+200)÷1000 = 0.60、q = 0.40。(b) 平衡時の期待数は WW = 180、Ww = 240、ww = 80。(c) 実測のヘテロ接合体 (200) が期待値 (240) より少ないため、翅の模様による同類交配や近親交配（任意交配の破れ）、またはヘテロ接合体に不利な自然選択が働いた可能性がある。",
          "(a) 總等位基因數為 1000。p = (400 + 200) ÷ 1000 = 0.60；q = 0.40。(b) 哈代—溫伯格平衡預期數目：WW = 180、Ww = 240、ww = 80。(c) 觀察到的雜合子 (200) 低於預期 (240)，可能因為違反隨機交配（如近交或按翅紋同型交配）或針對雜合子的自然選擇。"
        )
      },

      {
        id: "d4-1-q15",
        type: "mcq",
        ahl: true,
        difficulty: 2,
        ref: "D4.1.15",
        paper: "1A",
        stem: L(
          "Which comparison accurately distinguishes artificial selection from natural selection?",
          "人為選択と自然選択を正しく区別している比較はどれか。",
          "下列哪項比較準確區分人工選擇與自然選擇？"
        ),
        options: [
          L("Artificial selection acts on acquired traits, whereas natural selection acts on DNA.", "人為選択は獲得形質に働き、自然選択は DNA に働く。", "人工選擇作用於獲得性狀，而自然選擇作用於 DNA。"),
          L("In artificial selection humans choose which individuals breed for useful or desired traits, often reducing genetic diversity, whereas in natural selection environmental pressures determine reproductive fitness.", "人為選択では人間が望む形質をもつ個体を選んで交配するため遺伝的多様性が低下しやすく、自然選択では環境圧が繁殖の適応度を決める。", "人工選擇由人類挑選具有理想性狀的個體繁殖（常降低遺傳多樣性），而自然選擇由環境選擇壓力決定繁殖適應度。"),
          L("Artificial selection cannot change allele frequencies in a gene pool.", "人為選択では遺伝子プールの対立遺伝子頻度を変えられない。", "人工選擇不能改變基因庫中的等位基因頻率。"),
          L("Natural selection always happens much faster than artificial selection.", "自然選択は常に人為選択よりはるかに速く進む。", "自然選擇總是比人工選擇快得多。")
        ],
        answer: 1,
        explanation: L(
          "B is correct: both rely on heritable genetic variation and shift allele frequencies, but humans act as the selective agent in artificial selection (e.g. breeding crops or cattle), often narrowing the gene pool and increasing inbreeding risks.",
          "B が正解です。どちらも遺伝的変異に基づき対立遺伝子頻度を変えますが、人為選択では人間が選択の主体となり、遺伝子プールが狭まりやすくなります。",
          "B 正確：兩者皆依賴可遺傳變異並改變等位基因頻率，但人工選擇由人類充當選擇力量（如選育作物或家畜），往往縮窄基因庫。"
        )
      },

      {
        id: "d4-1-q16",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "D4.1.12–15",
        paper: "2",
        commandTerm: "Discuss",
        marks: 6,
        stem: L(
          "Discuss how antibiotic misuse or selective crop breeding demonstrates rapid evolutionary change in gene pools, including one risk of reduced genetic diversity in artificially selected crops.",
          "抗生物質の誤用または作物の選択育種がどのように遺伝子プールの急速な進化的変化を示すかを論じ、人為選択された作物で遺伝的多様性が低下するリスクを1つ挙げよ。",
          "討論濫用抗生素或農作物選擇育種如何展示基因庫的快速演化改變，並舉出人工選擇農作物遺傳多樣性下降的一項風險。"
        ),
        markscheme: [
          L("Antibiotic use (or human selection) creates an intense directional selection pressure on existing heritable variation", "抗生物質や人為選択は、既存の遺伝的変異に対して強い方向性選択圧をかける", "使用抗生素（或人類選育）對現有可遺傳變異施加強烈定向選擇壓力"),
          L("Individuals with favourable alleles (e.g. resistance or desired crop yield) survive/are bred and leave more offspring", "有利な対立遺伝子をもつ個体（耐性菌や高収量作物）が生き残り、または選ばれて多く繁殖する", "擁有有利等位基因的個體（如抗藥或高產性狀）存活或獲選繁殖並留下較多後代"),
          L("Allele frequencies shift rapidly across generations (neo-Darwinian quantitative evolution)", "世代を経て遺伝子プールの対立遺伝子頻度が急速に変化する（ネオダーウィニズムの定量的進化）", "基因庫中的等位基因頻率在數代間迅速改變（新達爾文主義的定量演化）"),
          L("Selective breeding reduces genetic diversity by discarding unwanted alleles and breeding closely related stock (inbreeding)", "選択育種では不要な対立遺伝子が失われ近親交配が増えるため、遺伝的多様性が低下する", "選擇育種淘汰不需要的等位基因並反覆近交，令遺傳多樣性下降"),
          L("Risk: genetically uniform monoculture crops lack resistant alleles if a new pathogen or climate extreme arrives, risking widespread crop failure", "リスク：遺伝的に均一な単一作物は新しい病原体や異常気象に対する耐性対立遺伝子を欠くため、大規模な凶作の危険がある", "風險：基因單一的單種作物缺乏對新型病原體或極端氣候的抗性等位基因，一旦爆發疫病便可能大面積失收"),
          L("Balanced contrast: natural selection increases adaptation to environment, whereas artificial selection focuses on human traits that can impair survival in the wild", "対比：自然選択は環境適応を高めるが、人為選択は人間の目的に偏り野生での生存能力を損なうことがある", "對比：自然選擇提升對自然環境的適應，而人工選擇著重人類所需性狀，有時反而削弱生物在野外的存活能力")
        ],
        modelAnswer: L(
          "Both antibiotic misuse and selective crop breeding apply strong directional selection to heritable variation, rapidly shifting allele frequencies in a population's gene pool over relatively few generations—providing clear neo-Darwinian evidence of evolution. In antibiotic treatment, resistant mutants survive and multiply rapidly; in agriculture, humans deliberately breed high-yielding plants such as maize or Brassica varieties. However, discarding non-selected plants narrows the gene pool. A major risk is that genetically uniform monocultures lack alternative alleles for resistance, leaving the entire crop vulnerable to collapse if a new pathogen or abiotic stress emerges—and selected traits may reduce survival outside human care.",
          "抗生物質の誤用も作物の選択育種も、遺伝的変異に強い方向性選択圧を加えて遺伝子プールの対立遺伝子頻度を数世代〜短期間で大きく変化させるため、ネオダーウィニズムにおける進化の明確な実例となります。耐性菌が急速に増える一方、農業では高収量株だけを選び続けるため遺伝子プールが狭まります。遺伝的多様性が失われた単一作物は、新しい病原体や気候変動に対する抵抗性対立遺伝子を欠き、全滅する危険性が高まります。",
          "濫用抗生素與農作物選擇育種均對可遺傳變異施加強烈定向選擇壓力，在短短數代間迅速改變基因庫等位基因頻率，成為新達爾文主義演化的直接例證。選育作物時人類持續淘汰非目標性狀株，大幅縮窄基因庫；由此造成的重大風險是基因高度單一的作物缺乏抗逆或抗病等位基因，一旦遇上新病原體或極端氣候便容易大規模失收，且所選性狀在野外往往反而不利存活。"
        )
      }
    ]
  });
})();
