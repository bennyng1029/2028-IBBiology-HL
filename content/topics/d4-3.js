/* D4.3 Climate change — IB Biology (first assessment 2025). SL & HL (D4.3.1–8 SL; D4.3.9–12 AHL). */
(function () {
  var L = function (en, ja, zh) { return { en: en, ja: ja, zh: zh }; };

  function feedbackLoopsSvg(lang) {
    var T = {
      aria: {
        en: "Diagram of five positive feedback loops amplifying global warming: melting ice lowers albedo, thawing permafrost releases methane and CO₂, wildfires release forest carbon, warmer oceans hold less dissolved CO₂, and warmer air holds more water vapour",
        ja: "地球温暖化を増幅する5つの正のフィードバックループの図：氷の融解によるアルベド低下、永久凍土融解によるCH₄・CO₂放出、山火事の炭素放出、海洋のCO₂溶解度低下、大気中水蒸気の増加",
        zh: "五個加劇全球暖化的正反饋循環圖：冰雪融化降低反照率、凍土融解釋出甲烷與 CO₂、山火釋出碳、海水變暖降低 CO₂ 溶解度，以及暖空氣容納更多水氣"
      },
      title: {
        en: "Five positive feedback cycles amplifying global warming",
        ja: "地球温暖化を増幅する5つの正のフィードバック",
        zh: "放大全球暖化的五個正反饋循環"
      },
      hub1: { en: "Global temperature", ja: "地球平均気温", zh: "全球平均氣溫" },
      hub2: { en: "rises (+ΔT)", ja: "上昇 (+ΔT)", zh: "上升 (+ΔT)" },
      b1a: { en: "1. Ice & snow melt", ja: "1. 氷雪の融解", zh: "1. 冰雪融化" },
      b1b: { en: "Lower albedo → more solar heat absorbed", ja: "アルベド低下 → 太陽熱吸収増", zh: "反照率下降 → 吸收更多太陽熱能" },
      b2a: { en: "2. Permafrost thaws", ja: "2. 永久凍土の融解", zh: "2. 永久凍土融解" },
      b2b: { en: "Microbes release CH₄ & CO₂", ja: "分解により CH₄ と CO₂ を放出", zh: "微生物分解釋出 CH₄ 與 CO₂" },
      b3a: { en: "3. Wildfires increase", ja: "3. 山火事の増加", zh: "3. 山火加劇" },
      b3b: { en: "Forest & peat carbon burned → CO₂", ja: "森林・泥炭の燃焼 → CO₂ 放出", zh: "森林與泥炭燃燒 → 釋出 CO₂" },
      b4a: { en: "4. Warmer oceans", ja: "4. 海水温の上昇", zh: "4. 海洋變暖" },
      b4b: { en: "Lower CO₂ solubility → more CO₂ in air", ja: "CO₂ 溶解度低下 → 大気中 CO₂ 増", zh: "CO₂ 溶解度降低 → 大氣 CO₂ 增加" },
      b5a: { en: "5. Warmer air", ja: "5. 気温の高い大気", zh: "5. 空氣變暖" },
      b5b: { en: "Holds more H₂O vapour (greenhouse gas)", ja: "水蒸気 (温室効果ガス) 保持量増", zh: "容納更多水氣（溫室氣體）" }
    };
    var tx = function (k) { return T[k][lang] || T[k].en; };
    var idPfx = "d43-fb-" + lang;
    return '<figure><svg viewBox="0 0 620 262" width="100%" role="img" aria-label="' + tx("aria") + '" style="max-width:620px;font-family:var(--font-body,sans-serif)">' +
      '<defs><marker id="' + idPfx + '-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--bad,#b93227)"/></marker></defs>' +
      '<text x="310" y="18" font-size="12" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">' + tx("title") + '</text>' +
      /* Central hub */
      '<rect x="230" y="108" width="160" height="52" rx="8" fill="var(--bad-soft,#fae5e2)" stroke="var(--bad,#b93227)" stroke-width="2"/>' +
      '<text x="310" y="130" font-size="11.5" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">' + tx("hub1") + '</text>' +
      '<text x="310" y="147" font-size="11" font-weight="700" text-anchor="middle" fill="var(--bad,#b93227)">' + tx("hub2") + '</text>' +
      /* Box 1 top-left */
      '<rect x="16" y="34" width="222" height="46" rx="5" fill="var(--surface-2,#edf1f6)" stroke="var(--line-strong,#9facbd)" stroke-width="1.3"/>' +
      '<text x="127" y="53" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">' + tx("b1a") + '</text>' +
      '<text x="127" y="69" font-size="9.2" text-anchor="middle" fill="var(--muted,#566376)">' + tx("b1b") + '</text>' +
      /* Box 2 top-right */
      '<rect x="382" y="34" width="222" height="46" rx="5" fill="var(--surface-2,#edf1f6)" stroke="var(--line-strong,#9facbd)" stroke-width="1.3"/>' +
      '<text x="493" y="53" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">' + tx("b2a") + '</text>' +
      '<text x="493" y="69" font-size="9.2" text-anchor="middle" fill="var(--muted,#566376)">' + tx("b2b") + '</text>' +
      /* Box 3 bottom-left */
      '<rect x="16" y="194" width="186" height="48" rx="5" fill="var(--surface-2,#edf1f6)" stroke="var(--line-strong,#9facbd)" stroke-width="1.3"/>' +
      '<text x="109" y="213" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">' + tx("b3a") + '</text>' +
      '<text x="109" y="229" font-size="9" text-anchor="middle" fill="var(--muted,#566376)">' + tx("b3b") + '</text>' +
      /* Box 4 bottom-center */
      '<rect x="217" y="194" width="186" height="48" rx="5" fill="var(--surface-2,#edf1f6)" stroke="var(--line-strong,#9facbd)" stroke-width="1.3"/>' +
      '<text x="310" y="213" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">' + tx("b4a") + '</text>' +
      '<text x="310" y="229" font-size="9" text-anchor="middle" fill="var(--muted,#566376)">' + tx("b4b") + '</text>' +
      /* Box 5 bottom-right */
      '<rect x="418" y="194" width="186" height="48" rx="5" fill="var(--surface-2,#edf1f6)" stroke="var(--line-strong,#9facbd)" stroke-width="1.3"/>' +
      '<text x="511" y="213" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">' + tx("b5a") + '</text>' +
      '<text x="511" y="229" font-size="9" text-anchor="middle" fill="var(--muted,#566376)">' + tx("b5b") + '</text>' +
      /* Bidirectional reinforcing feedback arrows */
      '<g stroke="var(--bad,#b93227)" stroke-width="1.5" fill="none">' +
      '<path d="M 244 108 L 194 82" marker-end="url(#' + idPfx + '-arr)"/>' +
      '<path d="M 164 80 L 230 120" stroke-dasharray="3 2" marker-end="url(#' + idPfx + '-arr)"/>' +
      '<path d="M 376 108 L 426 82" marker-end="url(#' + idPfx + '-arr)"/>' +
      '<path d="M 456 80 L 390 120" stroke-dasharray="3 2" marker-end="url(#' + idPfx + '-arr)"/>' +
      '<path d="M 244 160 L 168 193" marker-end="url(#' + idPfx + '-arr)"/>' +
      '<path d="M 134 194 L 230 148" stroke-dasharray="3 2" marker-end="url(#' + idPfx + '-arr)"/>' +
      '<path d="M 300 160 L 300 192" marker-end="url(#' + idPfx + '-arr)"/>' +
      '<path d="M 320 194 L 320 162" stroke-dasharray="3 2" marker-end="url(#' + idPfx + '-arr)"/>' +
      '<path d="M 376 160 L 452 193" marker-end="url(#' + idPfx + '-arr)"/>' +
      '<path d="M 486 194 L 390 148" stroke-dasharray="3 2" marker-end="url(#' + idPfx + '-arr)"/>' +
      '</g>' +
      '</svg><figcaption>' + tx("aria") + '.</figcaption></figure>';
  }

  function trophicMismatchSvg(lang) {
    var T = {
      aria: {
        en: "Two aligned seasonal graphs showing winter moth caterpillar food abundance and great tit chick food demand: in 1980 peaks were synchronised around day 138–140, whereas by 2020 earlier warm springs shifted the caterpillar peak 16 days earlier to day 122 while great tit chick demand shifted only 4 days to day 136, creating a 14-day trophic mismatch",
        ja: "ナミスジフユナミシャクの幼虫のピークとシジュウカラのヒナの餌需要ピークの比較図。1980年は138〜140日目に同調していたが、2020年には温暖化で幼虫ピークが122日目へ16日早まったのに対しヒナ需要は136日目へ4日しか早まらず、14日間の栄養段階ミスマッチが生じた",
        zh: "上下對比圖顯示冬尺蛾毛蟲食物量高峰與大山雀雛鳥食物需求高峰的變化：1980 年兩者在約第 138–140 日同步；至 2020 年春季暖化令毛蟲高峰提早 16 日至第 122 日，而雛鳥需求僅提早 4 日至第 136 日，形成 14 日的營養級錯配"
      },
      p1: { en: "1980s: Synchronised spring phenology", ja: "1980年代：同調していた春の季節現象", zh: "1980 年代：同步的春季物候" },
      p2: { en: "2020s (warmed): Trophic mismatch (+14 day gap)", ja: "2020年代 (温暖化後)：栄養段階ミスマッチ (14日のずれ)", zh: "2020 年代（暖化後）：營養級錯配（相差 14 日）" },
      cat: { en: "Caterpillar food peak", ja: "幼虫（餌）のピーク", zh: "毛蟲食物高峰" },
      tit: { en: "Great tit chick demand", ja: "シジュウカラのヒナ需要", zh: "大山雀雛鳥食物需求" },
      xAxis: { en: "Day of year (spring: day 110 = Apr 20, day 170 = Jun 19)", ja: "通日（110日目＝4月20日、170日目＝6月19日）", zh: "年日數（第 110 日 = 4 月 20 日，第 170 日 = 6 月 19 日）" },
      yAxis: { en: "Relative demand / abundance", ja: "相対的な量・需要", zh: "相對數量／需求" },
      sync: { en: "Peaks overlap (high survival)", ja: "ピークが一致（高い生存率）", zh: "高峰重疊（存活率高）" },
      gap: { en: "14-day mismatch gap", ja: "14日間のずれ", zh: "14 日錯配缺口" }
    };
    var tx = function (k) { return T[k][lang] || T[k].en; };
    var X = function (day) { return (62 + ((day - 105) / 65) * 468).toFixed(1); };
    /* Gaussian curve helper yBase: top panel baseline 102, height 68; bottom panel baseline 210, height 68 */
    function gaussPts(mu, sigma, yBase, amp) {
      var pts = [];
      for (var d = 105; d <= 170; d += 2) {
        var val = amp * Math.exp(-0.5 * Math.pow((d - mu) / sigma, 2));
        pts.push(X(d) + "," + (yBase - val).toFixed(1));
      }
      return pts.join(" ");
    }
    var grid = "";
    [110, 120, 130, 140, 150, 160, 170].forEach(function (d) {
      grid += '<line x1="' + X(d) + '" y1="30" x2="' + X(d) + '" y2="210" stroke="var(--line,#d3dae5)" stroke-width="0.7" stroke-dasharray="2 3"/>';
      grid += '<text x="' + X(d) + '" y="224" font-size="9.5" text-anchor="middle" fill="var(--muted,#566376)">' + d + '</text>';
    });
    return '<figure><svg viewBox="0 0 560 272" width="100%" role="img" aria-label="' + tx("aria") + '" style="max-width:560px;font-family:var(--font-body,sans-serif)">' +
      '<rect x="62" y="30" width="468" height="72" fill="var(--surface-2,#edf1f6)" fill-opacity="0.4"/>' +
      '<rect x="62" y="138" width="468" height="72" fill="var(--surface-2,#edf1f6)" fill-opacity="0.4"/>' +
      grid +
      /* Top panel: 1980 synchronised mu1=138, mu2=140 */
      '<line x1="62" y1="102" x2="530" y2="102" stroke="var(--ink,#101826)" stroke-width="1.3"/>' +
      '<line x1="62" y1="30" x2="62" y2="102" stroke="var(--ink,#101826)" stroke-width="1.3"/>' +
      '<polyline fill="none" stroke="var(--good,#14724a)" stroke-width="2.5" points="' + gaussPts(138, 7.5, 102, 62) + '"/>' +
      '<polyline fill="none" stroke="var(--accent,#0a6c7d)" stroke-width="2.5" stroke-dasharray="5 3" points="' + gaussPts(140, 8.5, 102, 58) + '"/>' +
      '<text x="72" y="23" font-size="10.5" font-weight="700" fill="var(--ink,#101826)">' + tx("p1") + '</text>' +
      '<text x="' + (Number(X(140)) + 26) + '" y="48" font-size="9" font-weight="700" fill="var(--good,#14724a)">' + tx("sync") + '</text>' +
      /* Bottom panel: 2020 mismatch mu1=122, mu2=136 */
      '<line x1="62" y1="210" x2="530" y2="210" stroke="var(--ink,#101826)" stroke-width="1.3"/>' +
      '<line x1="62" y1="138" x2="62" y2="210" stroke="var(--ink,#101826)" stroke-width="1.3"/>' +
      '<line x1="' + X(122) + '" y1="138" x2="' + X(122) + '" y2="210" stroke="var(--good,#14724a)" stroke-width="1.2" stroke-dasharray="2 2"/>' +
      '<line x1="' + X(136) + '" y1="138" x2="' + X(136) + '" y2="210" stroke="var(--bad,#b93227)" stroke-width="1.2" stroke-dasharray="2 2"/>' +
      '<line x1="' + X(122) + '" y1="146" x2="' + X(136) + '" y2="146" stroke="var(--bad,#b93227)" stroke-width="2"/>' +
      '<polyline fill="none" stroke="var(--good,#14724a)" stroke-width="2.5" points="' + gaussPts(122, 7.5, 210, 62) + '"/>' +
      '<polyline fill="none" stroke="var(--bad,#b93227)" stroke-width="2.5" stroke-dasharray="5 3" points="' + gaussPts(136, 8.5, 210, 58) + '"/>' +
      '<text x="72" y="131" font-size="10.5" font-weight="700" fill="var(--ink,#101826)">' + tx("p2") + '</text>' +
      '<text x="' + ((Number(X(122)) + Number(X(136))) / 2).toFixed(1) + '" y="142" font-size="8.8" font-weight="700" text-anchor="middle" fill="var(--bad,#b93227)">' + tx("gap") + '</text>' +
      '<text x="296" y="242" font-size="10" text-anchor="middle" fill="var(--ink,#101826)">' + tx("xAxis") + '</text>' +
      '<text x="18" y="120" font-size="10" text-anchor="middle" fill="var(--ink,#101826)" transform="rotate(-90 18 120)">' + tx("yAxis") + '</text>' +
      /* Legend cleanly below x-axis */
      '<line x1="112" y1="257" x2="136" y2="257" stroke="var(--good,#14724a)" stroke-width="2.5"/>' +
      '<text x="142" y="260" font-size="9.2" fill="var(--ink,#101826)">' + tx("cat") + '</text>' +
      '<line x1="306" y1="257" x2="330" y2="257" stroke="var(--bad,#b93227)" stroke-width="2.5" stroke-dasharray="5 3"/>' +
      '<text x="336" y="260" font-size="9.2" fill="var(--ink,#101826)">' + tx("tit") + '</text>' +
      '</svg><figcaption>' + tx("aria") + '.</figcaption></figure>';
  }

  function tawnyOwlSvg(lang) {
    var T = {
      aria: {
        en: "Line graph of Finnish tawny owl (Strix aluco) brown morph percentage rising from 28% in 1980 to 56% in 2010 as mean winter snow depth declined from 46 cm to 20 cm",
        ja: "フィンランドのモリフクロウ (Strix aluco) における冬の平均積雪深が1980年の 46 cm から2010年の 20 cm へ減少するにつれ、褐色型の割合が 28% から 56% へ上昇したことを示す折れ線グラフ",
        zh: "折線圖顯示芬蘭灰林鴞 (Strix aluco) 在 1980 至 2010 年間隨冬季平均積雪深度由 46 cm 降至 20 cm，棕色型比例由 28% 升至 56%"
      },
      title: {
        en: "Tawny owl brown morph frequency vs winter snow depth (Finland, illustrative)",
        ja: "モリフクロウ褐色型頻度と冬の積雪深の変化（フィンランド・説明用データ）",
        zh: "灰林鴞棕色型頻率與冬季積雪深度變化（芬蘭，示意數據）"
      },
      yLeft: { en: "Brown morph owls / %", ja: "褐色型個体の割合 / %", zh: "棕色型比例 / %" },
      yRight: { en: "Mean winter snow depth / cm", ja: "冬の平均積雪深 / cm", zh: "冬季平均積雪深 / cm" },
      xAxis: { en: "Year", ja: "年", zh: "年份" },
      brownLbl: { en: "Brown morph (%)", ja: "褐色型 (%)", zh: "棕色型 (%)" },
      snowLbl: { en: "Snow depth (cm)", ja: "積雪深 (cm)", zh: "積雪深 (cm)" }
    };
    var tx = function (k) { return T[k][lang] || T[k].en; };
    /* Years 1980..2010 -> x = 66 + ((yr-1980)/30)*408 -> [66..474] */
    var X = function (yr) { return (66 + ((yr - 1980) / 30) * 408).toFixed(1); };
    /* Both scales mapped cleanly 0..70 onto y=184..34 -> 150px / 70 = 2.1429 px per unit */
    var Y = function (v) { return (184 - (v / 70) * 150).toFixed(1); };
    var brownPts = [[1980, 28], [1985, 30], [1990, 36], [1995, 40], [2000, 45], [2005, 51], [2010, 56]];
    var snowPts = [[1980, 46], [1985, 43], [1990, 35], [1995, 31], [2000, 27], [2005, 22], [2010, 20]];
    var toStr = function (pts) { return pts.map(function (p) { return X(p[0]) + "," + Y(p[1]); }).join(" "); };
    var grid = "";
    [0, 10, 20, 30, 40, 50, 60, 70].forEach(function (v) {
      grid += '<line x1="66" y1="' + Y(v) + '" x2="474" y2="' + Y(v) + '" stroke="var(--line,#d3dae5)" stroke-width="0.8"/>';
      grid += '<text x="58" y="' + (Number(Y(v)) + 3.5) + '" font-size="9.5" text-anchor="end" fill="var(--theme-d,#9c4808)">' + v + '</text>';
      grid += '<text x="482" y="' + (Number(Y(v)) + 3.5) + '" font-size="9.5" text-anchor="start" fill="var(--accent-ink,#075363)">' + v + '</text>';
    });
    [1980, 1985, 1990, 1995, 2000, 2005, 2010].forEach(function (yr) {
      grid += '<text x="' + X(yr) + '" y="200" font-size="9.5" text-anchor="middle" fill="var(--muted,#566376)">' + yr + '</text>';
    });
    return '<figure><svg viewBox="0 0 540 236" width="100%" role="img" aria-label="' + tx("aria") + '" style="max-width:540px;font-family:var(--font-body,sans-serif)">' +
      '<rect x="66" y="34" width="408" height="150" fill="var(--surface-2,#edf1f6)" fill-opacity="0.4"/>' +
      grid +
      '<line x1="66" y1="184" x2="474" y2="184" stroke="var(--ink,#101826)" stroke-width="1.4"/>' +
      '<line x1="66" y1="34" x2="66" y2="184" stroke="var(--theme-d,#9c4808)" stroke-width="1.4"/>' +
      '<line x1="474" y1="34" x2="474" y2="184" stroke="var(--accent,#0a6c7d)" stroke-width="1.4"/>' +
      '<polyline fill="none" stroke="var(--theme-d,#9c4808)" stroke-width="2.6" points="' + toStr(brownPts) + '"/>' +
      '<polyline fill="none" stroke="var(--accent,#0a6c7d)" stroke-width="2.6" stroke-dasharray="5 3" points="' + toStr(snowPts) + '"/>' +
      brownPts.map(function (p) { return '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="3" fill="var(--theme-d,#9c4808)"/>'; }).join("") +
      snowPts.map(function (p) { return '<rect x="' + (Number(X(p[0])) - 2.6).toFixed(1) + '" y="' + (Number(Y(p[1])) - 2.6).toFixed(1) + '" width="5.2" height="5.2" fill="var(--accent,#0a6c7d)"/>'; }).join("") +
      '<line x1="120" y1="222" x2="146" y2="222" stroke="var(--theme-d,#9c4808)" stroke-width="2.6"/>' +
      '<text x="152" y="226" font-size="9.5" fill="var(--ink,#101826)">' + tx("brownLbl") + '</text>' +
      '<line x1="294" y1="222" x2="320" y2="222" stroke="var(--accent,#0a6c7d)" stroke-width="2.6" stroke-dasharray="5 3"/>' +
      '<text x="326" y="226" font-size="9.5" fill="var(--ink,#101826)">' + tx("snowLbl") + '</text>' +
      '<text x="270" y="18" font-size="11" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">' + tx("title") + '</text>' +
      '<text x="270" y="213" font-size="10" text-anchor="middle" fill="var(--ink,#101826)">' + tx("xAxis") + '</text>' +
      '<text x="18" y="109" font-size="10" text-anchor="middle" fill="var(--theme-d,#9c4808)" font-weight="700" transform="rotate(-90 18 109)">' + tx("yLeft") + '</text>' +
      '<text x="524" y="109" font-size="10" text-anchor="middle" fill="var(--accent-ink,#075363)" font-weight="700" transform="rotate(-90 524 109)">' + tx("yRight") + '</text>' +
      '</svg></figure>';
  }

  IB.registerTopic({
    id: "D4.3",
    slug: "d4-3",
    theme: "D",
    level: 4,
    ahlOnly: false,
    title: L("Climate change", "気候変動", "氣候變化"),
    guidingQuestions: [
      L("What are the drivers of climate change?",
        "気候変動を引き起こす要因は何か。",
        "推動氣候變化的因素是甚麼？"),
      L("What are the impacts of climate change on ecosystems?",
        "気候変動は生態系にどのような影響を与えているか。",
        "氣候變化對生態系統造成甚麼影響？")
    ],
    summary: L(
      "Human combustion of fossil fuels, deforestation and agriculture increase atmospheric CO₂ and CH₄ (which is later oxidised to CO₂), intensifying the greenhouse effect. Five positive feedback cycles amplify warming and can push ecosystems such as boreal forests across tipping points, while melting polar ice, ocean stratification, upslope range shifts and coral reef collapse threaten global biodiversity. At Higher Level, warming shifts temperature-cued phenology faster than photoperiod-cued migration or breeding—causing trophic mismatch—accelerates insect voltinism in spruce bark beetles, and drives natural selection such as changing colour morphs in Finnish tawny owls.",
      "化石燃料の燃焼、森林伐採、農業は大気中の CO₂ と CH₄（後に大気中で CO₂ へ酸化される）を増やし、温室効果を増幅しています。5つの正のフィードバックが温暖化を加速して亜寒帯林などを転換点へ押しやり、極地の氷の融解、海洋の成層化、高標高への分布移動、サンゴ礁の崩壊が生態系を脅かします。上級レベル (AHL) ではさらに、温度依存のフェノロジーが光周期依存の移動・繁殖より早く進むことによる栄養段階ミスマッチ、トウヒキクイムシの世代数増加、フィンランドのモリフクロウにおける気候駆動の自然選択を学びます。",
      "人類燃燒化石燃料、毀林與農業活動增加了大氣中的 CO₂ 與 CH₄（後者在空氣中會被氧化成 CO₂），強化溫室效應。五個正反饋循環放大暖化並可能把北方針葉林等生態系統推過臨界點，同時極地冰川融化、海洋分層、物種向高緯及高海拔遷移和珊瑚礁崩潰正威脅生物多樣性。在高級程度 (AHL)，暖化令受溫度調控的物候較受光週期調控的遷徙或繁殖更早推進而引致營養級錯配，並增加雲杉樹皮甲蟲的年生活史代數，同時驅動如芬蘭灰林鴞羽色多態性的自然選擇演化。"
    ),

    sections: [
      {
        ref: "D4.3.1",
        ahl: false,
        deeperTitle: L("Go deeper: Correlation vs IR physics causation & methane oxidation", "もっと深く：氷床コアの相関と赤外吸収の因果・メタンの酸化", "深入探討：冰芯相關性與紅外線因果物理及甲烷氧化"),
        deeper: L(
          "<p><strong>1. Why correlation in ice cores alone is not enough (NOS):</strong></p>" +
          "<ul><li><strong>Antarctic ice cores</strong> (e.g. Vostok and EPICA) trap tiny air bubbles going back 800 000 years, showing a striking correlation between atmospheric CO<sub>2</sub> / CH<sub>4</sub> concentration and Antarctic temperature.</li>" +
          "<li>However, correlation alone does not prove which caused which (in natural glacial cycles, orbital changes triggered initial warming, which then released ocean CO<sub>2</sub> to amplify warming).</li>" +
          "<li><strong>Causal proof comes from physics:</strong> laboratory <strong>infrared (IR) spectroscopy</strong> demonstrates directly that CO<sub>2</sub>, CH<sub>4</sub> and H<sub>2</sub>O molecules vibrate and absorb outgoing long-wave IR radiation (4–100 μm) re-radiating energy back to Earth, while satellites observe less outgoing IR escaping at those exact greenhouse wavelengths today.</li></ul>" +
          "<p><strong>2. Atmospheric oxidation of methane (CH<sub>4</sub>):</strong></p>" +
          "<ul><li>Molecule for molecule, CH<sub>4</sub> traps ~28–30 times more heat than CO<sub>2</sub> over a 100-year horizon, even though its atmospheric concentration (~1.9 ppm) is much lower than CO<sub>2</sub> (~420+ ppm).</li>" +
          "<li>Over roughly 10–12 years, atmospheric hydroxyl radicals (•OH) react with methane and <strong>oxidise CH<sub>4</sub> to CO<sub>2</sub></strong> and water vapour—so CH<sub>4</sub> delivers a strong short-term spike followed by long-lived CO<sub>2</sub> warming.</li></ul>",
          "<p><strong>1. 氷床コアの相関だけでは不十分な理由 (NOS)：</strong></p>" +
          "<ul><li><strong>南極の氷床コア</strong>（ボストーク基地など）には過去約80万年の大気が閉じ込められており、CO<sub>2</sub>・CH<sub>4</sub> 濃度と気温の間に強い相関が見られる。</li>" +
          "<li>しかし相関だけでは因果を証明できない（過去の氷期・間氷期サイクルでは軌道変化が温暖化を引き起こし、海から出た CO<sub>2</sub> が増幅した）。</li>" +
          "<li><strong>因果関係の物理的証明：</strong>実験室での<strong>赤外線 (IR) 吸収分光</strong>により CO<sub>2</sub>・CH<sub>4</sub>・H<sub>2</sub>O が地球表面から放出される長波長赤外線を吸収して再放射することが直接証明されており、人工衛星からも該当波長の宇宙への放熱減少が観測されている。</li></ul>" +
          "<p><strong>2. 大気中におけるメタン (CH<sub>4</sub>) の酸化：</strong></p>" +
          "<ul><li>CH<sub>4</sub> は大気濃度が約 1.9 ppm と CO<sub>2</sub>（420 ppm 超）より低いものの、1分子あたりの温室効果は CO<sub>2</sub> よりはるかに強力である。</li>" +
          "<li>約10〜12年で大気中の酸化剤と反応して <strong>CH<sub>4</sub> は CO<sub>2</sub> と水蒸気に酸化される</strong>ため、短期的な強い温暖化のあとも CO<sub>2</sub> として長く温暖化に寄与し続ける。</li></ul>",
          "<p><strong>1. 為何單靠冰芯相關性並不足夠 (NOS)：</strong></p>" +
          "<ul><li><strong>南極冰芯</strong>（如沃斯托克與 EPICA）封存了過去 80 萬年的遠古氣泡，顯示大氣 CO<sub>2</sub>／CH<sub>4</sub> 濃度與氣溫呈現高度相關。</li>" +
          "<li>然而相關不等於因果（遠古冰期轉換常由軌道變化先觸發暖化，繼而促使海洋釋出 CO<sub>2</sub> 放大效應）。</li>" +
          "<li><strong>物理學因果證明：</strong>實驗室<strong>紅外線 (IR) 光譜實驗</strong>直接證實 CO<sub>2</sub>、CH<sub>4</sub> 與 H<sub>2</sub>O 分子吸收地表輻射的長波紅外線並向各方向再輻射；衛星亦實測到對應吸收波長向太空逃逸的紅外輻射減少。</li></ul>" +
          "<p><strong>2. 大氣中甲烷 (CH<sub>4</sub>) 的氧化去向：</strong></p>" +
          "<ul><li>雖然大氣 CH<sub>4</sub> 濃度 (~1.9 ppm) 遠低於 CO<sub>2</sub> (420+ ppm)，但單個甲烷分子捕獲熱能的能力比 CO<sub>2</sub> 高得多。</li>" +
          "<li>大約 10–12 年間，大氣中的羥基自由基把 <strong>CH<sub>4</sub> 氧化成 CO<sub>2</sub></strong> 與水氣——因此甲烷除帶來劇烈短期暖化外，氧化後仍轉化為持久留存的 CO<sub>2</sub>。</li></ul>"
        ),
        heading: L("Anthropogenic causes of climate change", "気候変動の人為的要因", "氣候變化的人為成因"),
        body: L(
          "<p>Earth's <strong>natural greenhouse effect</strong> keeps our planet habitable (~15 °C instead of −18 °C): incoming short-wave sunlight passes through the atmosphere and warms Earth's surface, which radiates <strong>long-wave infrared (IR)</strong> heat upward. Greenhouse gases absorb and re-radiate part of this IR radiation back toward the surface.</p>" +
          "<p><strong>Anthropogenic climate change</strong> stems from human activities amplifying this natural warming (the <strong>enhanced greenhouse effect</strong>) by increasing concentrations of two major greenhouse gases:</p>" +
          "<table><tr><th>Greenhouse gas</th><th>Main anthropogenic sources</th><th>Atmospheric fate &amp; potency</th></tr>" +
          "<tr><td><strong>Carbon dioxide (CO<sub>2</sub>)</strong></td><td>Combustion of fossil fuels (coal, oil, natural gas), deforestation/peat burning, and cement production</td><td>Very high concentration (&gt; 420 ppm) and persists for centuries to millennia across atmosphere and ocean pools.</td></tr>" +
          "<tr><td><strong>Methane (CH<sub>4</sub>)</strong></td><td>Enteric fermentation in ruminant livestock (cattle, sheep), anaerobic methanogens in flooded rice paddies and landfills, and leaks from fossil-fuel extraction/pipelines</td><td>Lower concentration (~1.9 ppm) but far stronger IR absorber per molecule; over ~10–12 years, <strong>methane is oxidised to CO<sub>2</sub></strong> (and water vapour) in the atmosphere.</td></tr></table>" +
          "<p><strong>Evidence distinction:</strong> Antarctic ice cores show long-term correlation between CO<sub>2</sub>, CH<sub>4</sub> and temperature, while physical laboratory IR spectroscopy confirms the causal warming mechanism.</p>",
          "<p>地球の<strong>自然な温室効果 (natural greenhouse effect)</strong> は地球を生命に適した約 15 °C に保っています。太陽からの短波長の光は大気を通り抜けて地表を温め、地表から宇宙へ放出される<strong>長波長の赤外線 (IR)</strong> の一部を温室効果ガスが吸収して地表側へ再放射するためです。</p>" +
          "<p><strong>人為的な気候変動</strong>は、人間の活動によって次の2つの主要な温室効果ガスが増え、<strong>温室効果の強化 (enhanced greenhouse effect)</strong> が生じることで起こります。</p>" +
          "<table><tr><th>温室効果ガス</th><th>主な人為的排出源</th><th>大気中での運命と強さ</th></tr>" +
          "<tr><td><strong>二酸化炭素 (CO<sub>2</sub>)</strong></td><td>化石燃料（石炭・石油・天然ガス）の燃焼、森林伐採・泥炭燃焼、セメント製造</td><td>濃度が非常に高く（420 ppm 超）、数百年〜数千年にわたり大気と海洋に影響を与え続ける。</td></tr>" +
          "<tr><td><strong>メタン (CH<sub>4</sub>)</strong></td><td>反芻家畜（ウシ・ヒツジ）の腸内発酵、水田や埋立地の嫌気性メタン生成菌、化石燃料採掘・輸送時の漏出</td><td>濃度は低い（約 1.9 ppm）が1分子あたりの赤外吸収が非常に強い。大気中では約10〜12年で <strong>CO<sub>2</sub> と水蒸気へ酸化される</strong>。</td></tr></table>" +
          "<p><strong>相関と因果：</strong>南極氷床コアが示す CO<sub>2</sub>・CH<sub>4</sub> と気温の長期的相関に加え、実験室の赤外線分光が温暖化の物理的因果関係を証明しています。</p>",
          "<p>地球的<strong>自然溫室效應</strong>使地表維持在適合生命的約 15 °C：來自太陽的短波輻射穿過大氣加熱地表，地表繼而向外發射<strong>長波紅外線 (IR)</strong>，大氣中的溫室氣體吸收部分紅外線並再輻射回地面。</p>" +
          "<p><strong>人為氣候變化</strong>源自人類活動大幅推高兩種主要溫室氣體的濃度，引起<strong>增強溫室效應 (enhanced greenhouse effect)</strong>：</p>" +
          "<table><tr><th>溫室氣體</th><th>主要人為排放源</th><th>大氣轉化去向與強度</th></tr>" +
          "<tr><td><strong>二氧化碳 (CO<sub>2</sub>)</strong></td><td>燃燒化石燃料（煤、石油、天然氣）、毀林／泥炭燃燒，以及水泥生產</td><td>濃度極高（逾 420 ppm），並在大氣與海洋碳庫存留數百至數千年。</td></tr>" +
          "<tr><td><strong>甲烷 (CH<sub>4</sub>)</strong></td><td>反芻牲畜（牛、羊）腸道發酵、水淹稻田及堆填區內的厭氧產甲烷菌，以及化石燃料開採與管道洩漏</td><td>濃度較低 (~1.9 ppm)，但單分子捕獲紅外線能力遠高於 CO<sub>2</sub>；在大氣中約 10–12 年內<strong>甲烷會被氧化成 CO<sub>2</sub></strong> 與水氣。</td></tr></table>" +
          "<p><strong>相關與因果區分：</strong>南極冰芯展示 CO<sub>2</sub>、CH<sub>4</sub> 與溫度的長期相關性，而物理紅外光譜實驗則證實其致暖因果機制。</p>"
        )
      },

      {
        ref: "D4.3.2–3",
        ahl: false,
        widget: "climate-ecosystems",
        widgetOptions: { tab: 0 },
        heading: L("Positive feedback cycles and the boreal forest tipping point", "温暖化の正のフィードバックと亜寒帯林の転換点", "全球暖化正反饋循環與北方針葉林臨界點"),
        body: L(
          "<p><strong>Positive feedback cycles in global warming (D4.3.2):</strong> unlike homeostatic negative feedback, a <strong>positive feedback cycle</strong> amplifies an initial warming trend, pushing climate further from balance. You must know five reinforcing mechanisms:</p>" +
          feedbackLoopsSvg("en") +
          "<ol><li><strong>Melting snow and ice reduces albedo:</strong> bright snow and sea ice reflect most sunlight (high <strong>albedo</strong>). As ice melts, dark ocean water or dark rock is exposed (low albedo), absorbing far more solar radiation and accelerating warming.</li>" +
          "<li><strong>Thawing permafrost releases CH<sub>4</sub> and CO<sub>2</sub>:</strong> rising Arctic temperatures thaw permanently frozen soils (<strong>permafrost</strong>), allowing microbes to decompose ancient peat—releasing CO<sub>2</sub> in drained soils and CH<sub>4</sub> in waterlogged anaerobic soils.</li>" +
          "<li><strong>Increased wildfires release stored carbon:</strong> hotter, drier summers trigger more frequent and intense wildfires across forests and peatlands, rapidly oxidising stored biomass carbon into atmospheric CO<sub>2</sub> (and depositing dark soot on ice).</li>" +
          "<li><strong>Warmer oceans dissolve less CO<sub>2</sub>:</strong> gas solubility decreases as water temperature rises, so warmer surface oceans absorb less atmospheric CO<sub>2</sub> (and outgas more CO<sub>2</sub>), leaving more CO<sub>2</sub> in the air.</li>" +
          "<li><strong>Warmer air holds more water vapour:</strong> higher temperatures increase evaporation and atmospheric moisture capacity; water vapour (H<sub>2</sub>O) is itself a potent greenhouse gas that traps additional IR radiation.</li></ol>" +
          "<p><strong>Boreal forests (taiga) as a tipping point (D4.3.3):</strong> northern conifer forests (spruce, pine, larch) and cold boreal peat soils historically acted as one of Earth's largest <strong>carbon sinks</strong> because cold temperatures slowed decomposition. Rising temperatures, severe summer droughts, devastating wildfires and bark beetle outbreaks now accelerate decomposition and combustion past photosynthesis—flipping parts of the boreal forest across a <strong>tipping point</strong> from a net <strong>carbon sink</strong> into a net <strong>carbon source</strong>.</p>" +
          "<p>Explore Tab 1 of the interactive simulator below to test positive feedback loops, polar ice loss, coral reef threats and carbon sequestration.</p>",
          "<p><strong>地球温暖化を加速する5つの正のフィードバック (D4.3.2)：</strong>恒常性を保つ負のフィードバックとは異なり、<strong>正のフィードバック</strong>は最初の温暖化をさらに増幅させます。必須の5つをすべて押さえましょう。</p>" +
          feedbackLoopsSvg("ja") +
          "<ol><li><strong>氷雪の融解によるアルベド低下：</strong>白い雪氷は太陽光を強く反射します（高い<strong>アルベド (albedo)</strong>）。融解により暗い海面や岩石が露出すると太陽光をより多く吸収し、さらに温暖化します。</li>" +
          "<li><strong>永久凍土の融解による CH<sub>4</sub>・CO<sub>2</sub> 放出：</strong>北極圏の温暖化で<strong>永久凍土 (permafrost)</strong> が融けると微生物が古い有機物を分解し、好気環境では CO<sub>2</sub>、冠水した嫌気環境では CH<sub>4</sub> を放出します。</li>" +
          "<li><strong>山火事の増加による炭素放出：</strong>高温・乾燥により森林・泥炭火災が多発し、蓄積していた炭素が一気に CO<sub>2</sub> として大気へ放出されます。</li>" +
          "<li><strong>海水温上昇による CO<sub>2</sub> 溶解度の低下：</strong>水温が上がると気体の溶解度が下がるため、暖かい海洋は CO<sub>2</sub> を吸収しにくくなり、大気中の CO<sub>2</sub> が増えます。</li>" +
          "<li><strong>暖かい大気による水蒸気増加：</strong>気温が上がると蒸発と飽和水蒸気量が増えます。水蒸気自体が強力な温室効果ガスであるため温暖化をさらに強めます。</li></ol>" +
          "<p><strong>亜寒帯林（タイガ）の転換点 (D4.3.3)：</strong>北方の針葉樹林と寒冷な泥炭土壌は低温で分解が遅いため巨大な<strong>炭素吸収源</strong>でした。しかし温暖化・乾燥・大規模山火事・キクイムシ被害により分解と燃焼の CO<sub>2</sub> 放出が光合成を上回り、純吸収源から純<strong>炭素排出源</strong>へ反転する<strong>転換点</strong>に近づいています。</p>" +
          "<p>下のインタラクティブ（タブ1）で、正のフィードバック・極地の氷・サンゴ礁・炭素隔離を確認してみましょう。</p>",
          "<p><strong>全球暖化的五個正反饋循環 (D4.3.2)：</strong>與維持體內穩定的負反饋不同，<strong>正反饋循環</strong>會把原本的暖化趨勢不斷放大。必修以下五種機制：</p>" +
          feedbackLoopsSvg("zh") +
          "<ol><li><strong>冰雪融化降低表面反照率 (albedo)：</strong>潔白冰雪把大部分陽光反射回太空（高反照率）；融化後露出深色海水或岩石（低反照率），吸收更多太陽熱能並加速升溫。</li>" +
          "<li><strong>永久凍土 (permafrost) 融解雪藏碳庫：</strong>高緯升溫解凍凍土，休眠微生物開始分解古老泥炭——乾燥處釋放 CO<sub>2</sub>，積水厭氧處釋放 CH<sub>4</sub>。</li>" +
          "<li><strong>山火頻發釋出封存碳：</strong>高溫乾旱引發更頻繁猛烈的森林及泥炭大火，迅速把長期儲存的生物量碳氧化成大氣 CO<sub>2</sub>。</li>" +
          "<li><strong>海水變暖減低 CO<sub>2</sub> 溶解度：</strong>水溫上升令氣體溶解度下降，變暖的海洋吸收較少大氣 CO<sub>2</sub>（甚至釋氣），令更多 CO<sub>2</sub> 留在大氣中。</li>" +
          "<li><strong>暖空氣容納更多水氣：</strong>高溫促進蒸發並提高飽和水氣容量；水氣本身也是強效溫室氣體，進一步吸收紅外線並加劇暖化。</li></ol>" +
          "<p><strong>北方針葉林 (taiga) 臨界點 (D4.3.3)：</strong>北方針葉林與寒冷泥炭土歷來因低溫減緩分解而成為全球重要<strong>碳匯</strong>；但暖化、乾旱、山火及樹皮甲蟲爆發正令分解與燃燒釋碳超過光合固碳，跨過<strong>臨界點</strong>由淨碳匯翻轉為淨<strong>碳源</strong>。</p>" +
          "<p>使用下方互動模擬器的第 1 個分頁，探索正反饋循環、極地冰層、珊瑚礁危機與固碳方法。</p>"
        )
      },

      {
        ref: "D4.3.4–5",
        ahl: false,
        heading: L("Melting polar ice and disrupted ocean upwelling", "極地の氷の融解と海洋湧昇の変化", "極地冰層融化與海洋湧升減弱"),
        body: L(
          "<p><strong>Melting landfast ice and sea ice (D4.3.4):</strong> polar ecosystems depend directly on two distinct types of ice that are both shrinking rapidly as polar regions warm faster than the global average:</p>" +
          "<table><tr><th>Ice type &amp; species</th><th>Ecological dependency</th><th>Consequence of warming &amp; melting</th></tr>" +
          "<tr><td><strong>Landfast ice — Antarctic emperor penguins</strong> (<em>Aptenodytes forsteri</em>)</td><td>Ice frozen firmly to Antarctic coastlines/ice shelves provides a stable platform from autumn to early summer for breeding colonies and chick rearing.</td><td>Early spring break-up of landfast ice occurs <em>before</em> chicks moult into waterproof adult plumage, causing drowning and catastrophic colony breeding failure.</td></tr>" +
          "<tr><td><strong>Sea ice — Arctic walruses</strong> (<em>Odobenus rosmarus</em>)</td><td>Drifting pack-ice floes over shallow continental shelves serve as resting platforms right above bivalve clam feeding grounds.</td><td>Retreating summer sea ice forces tens of thousands of walruses onto overcrowded rocky coastal haul-outs (risking fatal stampedes of calves) and exhausting long-distance swims to reach food.</td></tr></table>" +
          "<p><strong>Ocean stratification and reduced nutrient upwelling (D4.3.5):</strong> marine food webs depend on <strong>upwelling</strong>—wind- and current-driven rising of cold, deep water rich in <strong>nitrates and phosphates</strong> up into sunlit surface waters where phytoplankton photosynthesise.</p>" +
          "<ul><li>Surface ocean warming creates a warm, low-density top layer sitting sharply above cold, dense deep water—strengthening <strong>thermal stratification</strong>.</li>" +
          "<li>Stronger stratification and shifting wind/current patterns delay or weaken vertical mixing and nutrient upwelling.</li>" +
          "<li>With fewer mineral nutrients reaching the sunlit zone, marine phytoplankton <strong>primary production declines</strong>, starving zooplankton, fish, seabirds and marine mammals across oceanic food webs.</li></ul>",
          "<p><strong>定着氷と海氷の融解 (D4.3.4)：</strong>地球平均より速く温暖化が進む極地では、生態系が依存する2種類の氷が縮小しています。</p>" +
          "<table><tr><th>氷の種類と対象種</th><th>生態学的な依存関係</th><th>融解による影響</th></tr>" +
          "<tr><td><strong>定着氷 (landfast ice) — 南極コウテイペンギン</strong></td><td>海岸や棚氷に固定された氷上で、秋から初夏まで集団繁殖とヒナの育成を行う。</td><td>春先の定着氷の崩壊がヒナの防水羽毛への換羽より早く起きると、ヒナが海へ落ちて溺死し繁殖が壊滅的に失敗する。</td></tr>" +
          "<tr><td><strong>海氷 (sea ice) — 北極セイウチ</strong></td><td>浅い大陸棚上の流氷を、海底の二枚貝を採餌する合間の休息場として利用する。</td><td>夏の海氷後退により数万頭が狭い陸の岩場に密集（踏み潰しによる子獣の死亡増加）し、餌場まで長距離を泳いで体力を消耗する。</td></tr></table>" +
          "<p><strong>海洋の成層化と栄養塩湧昇の低下 (D4.3.5)：</strong>海の食物網は、硝酸塩・リン酸塩に富む冷たい深層水が光の届く表層へ上がる<strong>湧昇 (nutrient upwelling)</strong> によって支えられています。</p>" +
          "<ul><li>表層海水が温まると軽く温かい表層と冷たく重い深層の密度差が大きくなり、<strong>熱成層化 (ocean stratification)</strong> が強まります。</li>" +
          "<li>海流や風系の変化と強い成層化が深層との鉛直混合と栄養塩湧昇の時期・規模を弱めます。</li>" +
          "<li>表層の栄養塩が不足すると植物プランクトンの<strong>一次生産が低下</strong>し、魚類や海鳥など海の食物網全体が縮小します。</li></ul>",
          "<p><strong>陸連冰與海冰融化 (D4.3.4)：</strong>極地暖化速度高於全球平均，兩類截然不同的極地冰層正迅速消退：</p>" +
          "<table><tr><th>冰層類型與動物</th><th>生態依賴關係</th><th>暖化融冰造成的後果</th></tr>" +
          "<tr><td><strong>陸連冰 (landfast ice) — 南極皇帝企鵝</strong></td><td>牢固附著於南極海岸或冰架的冰層，由秋季至初夏為企鵝群落提供穩固的孵蛋與育雛平台。</td><td>若春季陸連冰提早崩解時雛鳥尚未換上防水羽毛，幼鳥落海溺斃導致集體繁殖慘敗。</td></tr>" +
          "<tr><td><strong>海冰 (sea ice) — 北極海象</strong></td><td>飄浮於淺海大陸架上方的浮冰為海象在潛水覓食雙殼貝之間提供休息平台。</td><td>夏季海冰退縮迫使數萬頭海象擠上狹窄岩岸（踩踏致幼崽死亡）並需長途游泳耗盡體力往返覓食區。</td></tr></table>" +
          "<p><strong>海洋熱分層與養分湧升減弱 (D4.3.5)：</strong>海洋食物網依賴<strong>養分湧升 (nutrient upwelling)</strong>，把富含<strong>硝酸鹽與磷酸鹽</strong>的寒冷深層水帶到陽光充足的表層供浮游植物進行光合作用。</p>" +
          "<ul><li>表層海水升溫形成輕暖表層與重冷深層的明顯分界，加劇<strong>海洋熱分層</strong>。</li>" +
          "<li>強烈的分層配合洋流及風場改變，延遲或削弱深層垂直混合與養分湧升。</li>" +
          "<li>透光帶缺乏礦物質養分，導致海洋浮游植物<strong>初級生產力下降</strong>，連帶餓死浮游動物、魚類、海鳥及海洋哺乳動物。</li></ul>"
        )
      },

      {
        ref: "D4.3.6–8",
        ahl: false,
        deeperTitle: L("Go deeper: Coral bleaching vs ocean acidification chemistry", "もっと深く：サンゴの白化と海洋酸性化の化学的違い", "深入探討：區分珊瑚白化與海洋酸化的化學機制"),
        deeper: L(
          "<p>Exam questions frequently test whether you can separate the <strong>two distinct threats</strong> destroying coral reefs (D4.3.7):</p>" +
          "<table><tr><th>Threat</th><th>Direct abiotic driver</th><th>Biological / chemical mechanism</th><th>Impact on reef</th></tr>" +
          "<tr><td><strong>1. Coral bleaching</strong></td><td>Elevated sea-surface <strong>temperature</strong> (+1–2 °C marine heatwaves)</td><td>Heat stress damages photosynthesis in endosymbiotic dinoflagellate algae (<em>Symbiodinium</em> / zooxanthellae), generating reactive oxygen species; coral polyps expel the algae, revealing white CaCO<sub>3</sub> skeleton.</td><td>Corals lose ~90% of their organic energy supply (glucose/amino acids) and starve unless temperatures drop quickly enough for re-colonisation.</td></tr>" +
          "<tr><td><strong>2. Ocean acidification</strong></td><td>Elevated dissolved atmospheric <strong>CO<sub>2</sub></strong> in seawater</td><td>CO<sub>2</sub> + H<sub>2</sub>O ⇌ H<sub>2</sub>CO<sub>3</sub> ⇌ H<sup>+</sup> + HCO<sub>3</sub><sup>−</sup>. Rising [H<sup>+</sup>] lowers seawater <strong>pH</strong> and reacts with carbonate ions: H<sup>+</sup> + CO<sub>3</sub><sup>2−</sup> ⇌ HCO<sub>3</sub><sup>−</sup>.</td><td>Depletion of <strong>CO<sub>3</sub><sup>2−</sup></strong> slows coral <strong>calcification</strong> (making CaCO<sub>3</sub> skeletons) and can dissolve existing reef structure—reducing 3-D habitat for ~25% of marine species.</td></tr></table>" +
          "<p><strong>Note on carbon sequestration trade-offs (D4.3.8):</strong> restoring drained peatlands locks carbon away anaerobically for millennia, whereas planting fast-growing non-native monoculture trees onto natural grasslands or intact peatlands can actually dry soils, harm native biodiversity and release more soil carbon than the trees absorb.</p>",
          "<p>試験ではサンゴ礁を崩壊させる<strong>2つの異なる要因</strong>を明確に区別できるかが問われます (D4.3.7)。</p>" +
          "<table><tr><th>脅威</th><th>直接の原因</th><th>生物学的・化学的機構</th><th>サンゴ礁への影響</th></tr>" +
          "<tr><td><strong>1. サンゴの白化 (coral bleaching)</strong></td><td>海面<strong>水温の上昇</strong>（+1〜2 °C 以上の熱波）</td><td>高温ストレスで共生藻類（褐虫藻）の光合成が障害を受け活性酸素が生じるため、サンゴ虫が褐虫藻を体外へ放出し白い CaCO<sub>3</sub> 骨格が透けて見える。</td><td>サンゴは光合成による栄養供給（約90%）を失って飢餓に陥り、水温が速やかに下がらなければ死滅する。</td></tr>" +
          "<tr><td><strong>2. 海洋酸性化 (ocean acidification)</strong></td><td>海水に溶け込む<strong>CO<sub>2</sub> の増加</strong></td><td>CO<sub>2</sub> + H<sub>2</sub>O ⇌ H<sub>2</sub>CO<sub>3</sub> ⇌ H<sup>+</sup> + HCO<sub>3</sub><sup>−</sup>。増えた H<sup>+</sup> が海水 <strong>pH を下げ</strong>、炭酸イオン (CO<sub>3</sub><sup>2−</sup>) と反応して HCO<sub>3</sub><sup>−</sup> に変える。</td><td>骨格形成に必要な <strong>CO<sub>3</sub><sup>2−</sup> が減少</strong>し CaCO<sub>3</sub> の石灰化が阻害され、既存の骨格も溶けやすくなり、立体的な生息場が失われる。</td></tr></table>" +
          "<p><strong>炭素隔離の注意点 (D4.3.8)：</strong>泥炭湿地の再湿潤化は数千年にわたり嫌気条件で炭素を固定できる一方、本来の草原や泥炭地に外来単一樹種を植林する誤った新規植林はかえって土壌炭素を失わせ生物多様性を損なうことがあります。</p>",
          "<p>考試經常考核同學能否分清摧毀珊瑚礁的<strong>兩大不同機制</strong> (D4.3.7)：</p>" +
          "<table><tr><th>威脅</th><th>直接非生物驅動因子</th><th>生物／化學機制</th><th>對珊瑚礁的衝擊</th></tr>" +
          "<tr><td><strong>1. 珊瑚白化 (coral bleaching)</strong></td><td>表層<strong>海水溫度上升</strong>（+1–2 °C 海洋熱浪）</td><td>熱逆境損害共生藻（蟲黃藻）的光合系統並產生活性氧，珊瑚蟲遂排走共生藻，露出白色 CaCO<sub>3</sub> 骨骼。</td><td>珊瑚失去約 90% 的有機能量供應（葡萄糖與氨基酸），若水溫未能迅速回落供共生藻重聚便會餓死。</td></tr>" +
          "<tr><td><strong>2. 海洋酸化 (ocean acidification)</strong></td><td>海水中溶解的大氣 <strong>CO<sub>2</sub> 上升</strong></td><td>CO<sub>2</sub> + H<sub>2</sub>O ⇌ H<sub>2</sub>CO<sub>3</sub> ⇌ H<sup>+</sup> + HCO<sub>3</sub><sup>−</sup>。增加的 H<sup>+</sup> 降低海水 <strong>pH</strong> 並與碳酸根結合：H<sup>+</sup> + CO<sub>3</sub><sup>2−</sup> ⇌ HCO<sub>3</sub><sup>−</sup>。</td><td><strong>CO<sub>3</sub><sup>2−</sup> 耗竭</strong>削弱珊瑚分泌 CaCO<sub>3</sub> 骨骼的<strong>鈣化作用</strong>並溶解現有礁體，令約四分之一海洋物種失去立體棲息結構。</td></tr></table>" +
          "<p><strong>固碳方案的生態考量 (D4.3.8)：</strong>復育排乾的泥炭濕地能以厭氧酸性條件封存碳達數千年；相反，若在天然草原或泥炭地上強行種植外來單一樹種，反會弄乾泥炭釋碳並損害本地生物多樣性。</p>"
        ),
        heading: L("Range shifts, coral reef collapse and carbon sequestration", "分布域の移動・サンゴ礁の崩壊と炭素隔離", "物種遷移、珊瑚礁崩潰與碳封存對策"),
        body: L(
          "<p><strong>Poleward and upslope range shifts (D4.3.6):</strong> as climate belts warm, mobile species shift their geographic ranges <strong>poleward</strong> (higher latitudes) or <strong>upslope</strong> (higher altitudes) to stay within their temperature tolerance limits. While many temperate species can track cooler climates across continuous lowlands, <strong>tropical montane species</strong> face severe extinction risk:</p>" +
          "<ul><li>Tropical mountains hold species adapted to narrow, stable thermal zones at specific elevations.</li>" +
          "<li>As warming pushes those zones higher, available mountain surface area shrinks rapidly until species reach the summit—an <strong>\"escalator to extinction\"</strong> with nowhere cooler left to move (and hot tropical lowlands blocking poleward dispersal).</li></ul>" +
          "<p><strong>Coral reefs as potential ecosystem collapse (D4.3.7):</strong> two separate consequences of greenhouse gas emissions strike reef-building corals simultaneously:</p>" +
          "<ul><li><strong>Ocean warming → coral bleaching:</strong> sustained heatwaves cause coral polyps to expel photosynthetic <strong>zooxanthellae</strong>, starving the polyps.</li>" +
          "<li><strong>Dissolved CO<sub>2</sub> → ocean acidification:</strong> seawater absorbs CO<sub>2</sub>, forming carbonic acid and H<sup>+</sup> ions that lower pH and bind carbonate ions (<strong>CO<sub>3</sub><sup>2−</sup></strong>), starving corals of carbonate needed to build calcium carbonate (CaCO<sub>3</sub>) skeletons. Losing living reef architecture triggers <strong>ecosystem collapse</strong> for thousands of reef species.</li></ul>" +
          "<p><strong>Biological approaches to carbon sequestration (D4.3.8):</strong> removing atmospheric CO<sub>2</sub> into long-term stores requires protecting and restoring ecosystems with native species:</p>" +
          "<ul><li><strong>Afforestation:</strong> establishing native woodland on land that was not recently forested (avoiding destruction of natural grasslands or peatlands).</li>" +
          "<li><strong>Forest regeneration:</strong> allowing cleared or degraded forests to regrow naturally, restoring multi-layer biomass and deep soil carbon.</li>" +
          "<li><strong>Restoration of peat-forming wetlands:</strong> blocking drainage ditches to raise water tables restores anaerobic, acidic conditions where incomplete decay of <em>Sphagnum</em> moss locks carbon away in peat for millennia.</li></ul>",
          "<p><strong>高緯度・高標高への分布移動 (D4.3.6)：</strong>温暖化に伴い、多くの温帯種は耐性温度を求めて<strong>高緯度側 (極方向)</strong> や<strong>高標高側 (山の斜面の上方)</strong> へ分布域を移動させています。しかし<strong>熱帯の山岳種</strong>は特に高い絶滅リスクに直面します。</p>" +
          "<ul><li>熱帯山地の生物は狭い温度範囲に適応しているため、温暖化で生息適域が山の上へ押し上げられると、山頂に近づくにつれて利用可能な面積が急減し、ついに逃げ場を失う<strong>「絶滅へのエスカレーター」</strong>に陥ります。</li></ul>" +
          "<p><strong>サンゴ礁の崩壊危機 (D4.3.7)：</strong>温暖化による海水温上昇が共生する<strong>褐虫藻の放出（サンゴの白化）</strong>を引き起こして栄養不足を招く一方、海水に溶けた CO<sub>2</sub> が<strong>海洋酸性化</strong>を起こし、pH を下げて炭酸イオン (CO<sub>3</sub><sup>2−</sup>) を減らすため炭酸カルシウム (CaCO<sub>3</sub>) 骨格の形成（石灰化）ができなくなります。立体構造の崩壊はサンゴ礁全体の<strong>生態系崩壊</strong>につながります。</p>" +
          "<p><strong>炭素隔離 (carbon sequestration) の手法 (D4.3.8)：</strong></p>" +
          "<ul><li><strong>新規植林 (afforestation)：</strong>本来森林でなかった適地に在来種を植林する（自然草原や泥炭地の破壊は避ける）。</li>" +
          "<li><strong>森林再生 (forest regeneration)：</strong>伐採・劣化した森林を自然に回復させ、樹木と土壌の両方に炭素を蓄える。</li>" +
          "<li><strong>泥炭形成湿地の復元：</strong>排水路を閉じて地下水位を戻し、ミズゴケなどの不完全分解が進む嫌気・酸性環境を回復することで泥炭として数千年単位で炭素を封じ込める。</li></ul>",
          "<p><strong>向高緯度及高海拔遷移 (D4.3.6)：</strong>隨著氣候變暖，可移動物種會把分佈區<strong>向兩極方向</strong>或<strong>向山上高海拔</strong>遷移以留在溫度耐受範圍內。許多溫帶物種可在連片低地北移或南移，但<strong>熱帶山地物種</strong>面對極高滅絕風險：</p>" +
          "<ul><li>熱帶山區物種適應狹窄穩定的溫度帶；暖化把其適溫區推向更高處，山峰愈高面積愈小，最終迫使物種走上「<strong>通往滅絕的扶手電梯</strong>」，在山頂無路可退（山腳炎熱低地亦阻礙向極地擴散）。</li></ul>" +
          "<p><strong>珊瑚礁面臨生態系統崩潰 (D4.3.7)：</strong>海洋暖化引發熱逆境令珊瑚蟲排出共生藻（<strong>珊瑚白化</strong>），失去光合養分；同時海水吸收 CO<sub>2</sub> 引起<strong>海洋酸化</strong>，降低 pH 並耗竭製造碳酸鈣 (CaCO<sub>3</sub>) 骨骼所需的碳酸根離子 (<strong>CO<sub>3</sub><sup>2−</sup></strong>)。失去立體珊瑚骨架導致龐大珊瑚礁生物群落發生<strong>生態系統崩潰</strong>。</p>" +
          "<p><strong>生物途徑固碳／碳封存 (carbon sequestration, D4.3.8)：</strong></p>" +
          "<ul><li><strong>植樹造林 (afforestation)：</strong>在過往並非林區的合適土地栽種本地樹種（避免破壞天然草原或泥炭地）。</li>" +
          "<li><strong>森林自然更新 (forest regeneration)：</strong>讓砍伐或退化林地自然復甦，重建多層生物量及深層土壤碳庫。</li>" +
          "<li><strong>復育泥炭形成濕地：</strong>封堵排水溝回升地下水位，重建厭氧酸性積水環境，透過泥炭蘚不完全分解將碳長期封存於泥炭層中。</li></ul>"
        )
      },

      {
        ref: "D4.3.9–10",
        ahl: true,
        widget: "climate-ecosystems",
        widgetOptions: { tab: 1 },
        deeperTitle: L("Go deeper: Analysing phenological mismatch shifts", "もっと深く：フェノロジーのずれ（栄養段階ミスマッチ）のデータ解析", "深入探討：分析物候錯配趨勢與數據計算"),
        deeper: L(
          "<p><strong>Why phenological cues diverge under warming:</strong></p>" +
          "<table><tr><th>Cue type</th><th>How it behaves over decades</th><th>Typical organisms / events</th></tr>" +
          "<tr><td><strong>Photoperiod (day length)</strong></td><td>Determined purely by Earth's axial tilt and orbit—<strong>unchanged</strong> at a given date and latitude despite climate warming.</td><td>Long-distance bird migration timing, caribou/reindeer spring migration, autumn leaf senescence initiation in many temperate trees.</td></tr>" +
          "<tr><td><strong>Temperature (thermal sum)</strong></td><td>Advances earlier in spring as mean temperatures rise across decades.</td><td>Plant budburst, flowering, snowmelt growth of Arctic plants, insect egg hatching and larval growth.</td></tr></table>" +
          "<p><strong>Quantifying trophic mismatch rates (illustrative exam calculation):</strong></p>" +
          "<ul><li>Suppose between 1980 and 2020 (40 years), peak oak caterpillar biomass shifts from Day 138 to Day 122 (−16 days = <strong>−4.0 days per decade</strong>), while great tit chick peak demand shifts from Day 140 to Day 136 (−4 days = <strong>−1.0 day per decade</strong>).</li>" +
          "<li>Because caterpillars advance 3.0 days per decade faster than great tits, a synchronised 2-day offset in 1980 widens into a <strong>14-day mismatch by 2020</strong>—starving nestlings even though overall food abundance across the year has not dropped.</li></ul>",
          "<p><strong>温暖化によって季節現象の手がかりが食い違う理由：</strong></p>" +
          "<table><tr><th>手がかりの種類</th><th>数十年単位での変化</th><th>主な生物・現象</th></tr>" +
          "<tr><td><strong>光周期（日長）</strong></td><td>地球の地軸の傾きと公転のみで決まるため、温暖化しても同じ日付・緯度では<strong>まったく変化しない</strong>。</td><td>長距離渡り鳥の移動開始、トナカイの春移動、多くの温帯樹木の秋の落葉開始など。</td></tr>" +
          "<tr><td><strong>気温（積算温度）</strong></td><td>温暖化に伴い、春の気温上昇が毎年早まるにつれて時期が大きく前進する。</td><td>開芽・開花、雪解け後の植物成長、昆虫の孵化と幼虫の成長速度。</td></tr></table>" +
          "<p><strong>ミスマッチ速度の計算例：</strong></p>" +
          "<ul><li>1980年から2020年（40年間）で、幼虫のピークが138日目から122日目へ（−16日 ＝ <strong>10年あたり −4.0日</strong>）早まったのに対し、シジュウカラのヒナ需要ピークは140日目から136日目へ（−4日 ＝ <strong>10年あたり −1.0日</strong>）しか早まらなかったとする。</li>" +
          "<li>幼虫が10年あたり3.0日速く前進するため、1980年の2日差が2020年には<strong>14日間のミスマッチ</strong>に拡大し、年間の総餌量が減っていなくてもヒナの飢餓と巣立ち成功率低下を引き起こす。</li></ul>",
          "<p><strong>為何暖化下不同物種的季節線索出現分歧：</strong></p>" +
          "<table><tr><th>時間線索類型</th><th>數十年間的變化</th><th>典型生物與事件</th></tr>" +
          "<tr><td><strong>光週期 (photoperiod，日照長度)</strong></td><td>純粹取決於地球自轉軸傾角與公轉軌道——即使氣候暖化，同一緯度與日期的日長<strong>完全不變</strong>。</td><td>長途候鳥遷徙、馴鹿春季北遷、許多溫帶樹木秋季落葉啟動。</td></tr>" +
          "<tr><td><strong>溫度（積溫）</strong></td><td>隨氣候暖化逐十年提早升溫，春季發育進程大幅提前。</td><td>植物萌芽、開花、融雪後極地植物萌發、昆蟲孵化與幼蟲發育速率。</td></tr></table>" +
          "<p><strong>定量計算營養級錯配速率（考試例題示範）：</strong></p>" +
          "<ul><li>假設 1980 至 2020 年（40 年）間，橡樹毛蟲生物量高峰由第 138 日提前至第 122 日（提早 16 日 = <strong>每十年 −4.0 日</strong>），而大山雀雛鳥需求高峰僅由第 140 日提前至第 136 日（提早 4 日 = <strong>每十年 −1.0 日</strong>）。</li>" +
          "<li>由於毛蟲每十年比大山雀快 3.0 日，1980 年原本僅相差 2 日的同步狀態到 2020 年擴大成 <strong>14 日的錯配缺口</strong>——即使全年毛蟲總數未減，雛鳥仍因錯過食物高峰而餓死。</li></ul>"
        ),
        heading: L("Phenology and phenological desynchronisation (AHL)", "フェノロジーと栄養段階のミスマッチ (AHL)", "物候學與物候失調／營養級錯配 (AHL)"),
        body: L(
          "<p><strong>Phenology (D4.3.9):</strong> <strong>phenology</strong> is the study of the timing of recurring seasonal biological events in plants and animals, including <strong>budburst, flowering, bud set, bird migration and insect emergence</strong>. Organisms coordinate these events using environmental cues:</p>" +
          "<ul><li><strong>Photoperiod (day length):</strong> completely reliable across centuries because Earth's tilt and orbit do not change with climate warming.</li>" +
          "<li><strong>Temperature:</strong> directly accelerates enzyme activity, plant cell expansion and ectotherm development—so warmer springs advance temperature-cued events earlier each decade.</li></ul>" +
          "<p><strong>Phenological desynchronisation / trophic mismatch (D4.3.10):</strong> when predators or herbivores rely on different cues (such as photoperiod) from their food source (cued by temperature), climate warming pulls their seasonal peaks apart. You must know two required IB examples:</p>" +
          "<ol><li><strong>Arctic mouse-ear chickweed (<em>Cerastium arcticum</em>) and migrating reindeer (<em>Rangifer tarandus</em>):</strong> warming Arctic springs advance snowmelt and trigger earlier growth and flowering of nutritious chickweed and tundra sedges. Migrating reindeer still leave winter ranges largely by <strong>photoperiod</strong>, arriving at summer calving grounds <em>after</em> peak plant digestibility has passed—lowering milk production and calf survival.</li>" +
          "<li><strong>Great tit (<em>Parus major</em>) and winter moth caterpillars (<em>Operophtera brumata</em>) on oaks:</strong> warmer springs accelerate oak budburst and caterpillar hatching by ~2 weeks, whereas great tit egg-laying and hatching shift far more slowly. Peak caterpillar abundance passes before nestlings reach peak food demand, reducing fledging success.</li></ol>" +
          trophicMismatchSvg("en") +
          "<p>Use Tab 2 of the interactive tool below to simulate phenological mismatch, bark beetle voltinism and tawny owl natural selection.</p>",
          "<p><strong>フェノロジー（生物季節学, D4.3.9）：</strong><strong>フェノロジー (phenology)</strong> とは、植物の<strong>開芽・開花・冬芽形成</strong>、鳥類の<strong>渡り</strong>、昆虫の<strong>羽化・出現</strong>など、毎年繰り返される生物季節イベントのタイミングを研究する分野です。生物は主に次の2つの手がかりを利用します。</p>" +
          "<ul><li><strong>光周期 (photoperiod、日長)：</strong>地球の公転と地軸の傾きで決まるため、気候が変わっても毎年完全に一定。</li>" +
          "<li><strong>温度：</strong>酵素反応や変温動物の発育速度を直接左右するため、春の温暖化により大きく早まる。</li></ul>" +
          "<p><strong>フェノロジーの非同期化（栄養段階ミスマッチ, D4.3.10）：</strong>捕食者・草食動物と餌生物が異なる手がかりに依存したり温度感受性が異なったりすると、温暖化により両者のタイミングがずれてしまいます。必須の2例を押さえましょう。</p>" +
          "<ol><li><strong>北極のミミナグサ (<em>Cerastium arcticum</em>) と移動するトナカイ：</strong>温暖化による雪解けの早期化で植物の成長ピークが早まる一方、トナカイは主に<strong>光周期</strong>を頼りに春の移動を始めるため、繁殖地に着いたときには最も栄養価の高い若芽の時期を過ぎており、子トナカイの生存率が下がる。</li>" +
          "<li><strong>シジュウカラ (<em>Parus major</em>) とナラ上のシャクガ幼虫：</strong>暖春によりナラの開芽とイモムシの孵化が約2週間早まる一方、シジュウカラの産卵・孵化はそれほど早まらないため、ヒナの餌需要ピーク時に幼虫が減っており巣立ち成功率が低下する。</li></ol>" +
          trophicMismatchSvg("ja") +
          "<p>下のインタラクティブ（タブ2）で栄養段階ミスマッチ・キクイムシの世代増加・モリフクロウの選択を確かめましょう。</p>",
          "<p><strong>物候學 (phenology, D4.3.9)：</strong>研究動植物每年週期性生命活動的時間規律，包括植物<strong>萌芽、開花、結芽</strong>，以及動物<strong>鳥類遷徙與昆蟲羽化出現</strong>。生物主要依賴兩種環境線索：</p>" +
          "<ul><li><strong>光週期 (photoperiod，日照長度)：</strong>由地球軌道傾角決定，跨年代絕對恆定，不受暖化影響。</li>" +
          "<li><strong>溫度：</strong>直接加速酶促反應與植物及變溫動物發育速率，令受溫度控制的春季物候逐十年提前。</li></ul>" +
          "<p><strong>物候失調／營養級錯配 (trophic mismatch, D4.3.10)：</strong>當消費者與食物來源依賴不同線索（如光週期對溫度）或對暖化反應速度不同時，季節高峰便會錯開。必修兩個 IB 例子：</p>" +
          "<ol><li><strong>北極鼠耳卷耳草 (<em>Cerastium arcticum</em>) 與遷徙馴鹿 (<em>Rangifer tarandus</em>)：</strong>北極春季升溫提早融雪，促成卷耳草等苔原植物提早生長開花；然而遷徙馴鹿主要跟隨<strong>光週期</strong>北遷，抵達產犢地時早已錯過植物最富營養的嫩葉高峰，降低幼鹿存活率。</li>" +
          "<li><strong>大山雀 (<em>Parus major</em>) 與橡樹冬尺蛾毛蟲：</strong>暖春令橡樹萌芽與毛蟲孵化大幅提前約兩星期，而大山雀產卵與孵化移動慢得多；待雛鳥需要大量進食時毛蟲高峰已過，降低離巢成功率。</li></ol>" +
          trophicMismatchSvg("zh") +
          "<p>使用下方互動工具的第 2 個分頁，模擬物候錯配、樹皮甲蟲世代倍增與灰林鴞自然選擇。</p>"
        )
      },

      {
        ref: "D4.3.11–12",
        ahl: true,
        heading: L("Increased insect life cycles and climate-driven evolution (AHL)", "昆虫の年間世代数増加と気候変動による進化 (AHL)", "昆蟲年生活史代數增加與氣候驅動演化 (AHL)"),
        body: L(
          "<p><strong>More insect life cycles per year (D4.3.11):</strong> because insects are ectothermic, warmer spring and summer temperatures accelerate egg hatching, larval feeding and pupation, allowing extra generations within a single year (<strong>multivoltinism</strong>).</p>" +
          "<ul><li><strong>Required example — North American spruce bark beetle (<em>Dendroctonus rufipennis</em>):</strong> historically, cool boreal and montane summers permitted only one generation per year (or took two summers per generation). Warmer, longer summers now enable beetles to complete <strong>two or more generations per year</strong> and survive mild winters in huge numbers.</li>" +
          "<li>Exponentially larger beetle populations overwhelm spruce trees' resin defences, killing millions of hectares of forest and turning dying timber into dry wildfire fuel—amplifying boreal forest conversion from carbon sink to carbon source.</li></ul>" +
          "<p><strong>Evolution as a consequence of climate change (D4.3.12):</strong> rapid climate warming acts as a strong natural selection pressure altering heritable allele frequencies within decades.</p>" +
          "<ul><li><strong>Required example — Tawny owl (<em>Strix aluco</em>) in Finland:</strong> tawny owls exist as two heritable colour morphs: a pale <strong>grey morph</strong> (recessive) and a reddish-<strong>brown morph</strong> (dominant).</li>" +
          "<li>Historically, long winters with deep snow favoured pale grey owls (better camouflaged against snowy birch forests and well insulated), keeping brown owls uncommon (~28%).</li>" +
          "<li>Over recent decades, milder winters with much shallower snow cover reduced the survival advantage of grey owls (making them more conspicuous on dark snow-free bark) while increasing winter survival and breeding success of the <strong>brown morph</strong>—driving a measurable genetic rise in brown-morph frequency (&gt; 50%) across Finnish owl populations.</li></ul>",
          "<p><strong>昆虫の年間生活環数の増加 (D4.3.11)：</strong>変温動物である昆虫は気温が上がると発育が速まるため、温暖な夏が長くなると1年に完了できる世代数が増えます（多化性）。</p>" +
          "<ul><li><strong>必須事例 — 北米のトウヒキクイムシ (spruce bark beetle, <em>Dendroctonus rufipennis</em>)：</strong>かつて冷涼な夏のもとでは1年に1世代（または2年で1世代）でしたが、温暖化により<strong>1夏に2世代以上</strong>繁殖し暖冬でも生き残れるようになりました。</li>" +
          "<li>爆発的に増えた甲虫はトウヒの樹脂防御を圧倒して広大な森林を枯死させ、枯れ木が山火事の燃料となって亜寒帯林の炭素排出源化をさらに加速します。</li></ul>" +
          "<p><strong>気候変動の結果としての進化 (D4.3.12)：</strong>急激な気候変化は強い自然選択圧となり、数十年という短い期間で遺伝的形質の頻度を変えます。</p>" +
          "<ul><li><strong>必須事例 — フィンランドのモリフクロウ (tawny owl, <em>Strix aluco</em>)：</strong>モリフクロウには遺伝性の<strong>淡灰色モルフ</strong>（潜性）と<strong>褐色モルフ</strong>（顕性）があります。</li>" +
          "<li>かつて雪深い厳しい冬では雪景色に紛れやすい灰色型が生き残りやすく、褐色型は少数派（約 28%）でした。</li>" +
          "<li>近年の暖冬と積雪減少により、雪のない暗い樹皮の上で灰色型が目立つようになって生存率が下がった一方、<strong>褐色型の冬の生存・繁殖成功率が高まり</strong>、集団内で褐色型の対立遺伝子頻度が 50% 超へと上昇する進化的変化が観測されました。</li></ul>",
          "<p><strong>昆蟲年生活史代數增加 (D4.3.11)：</strong>昆蟲為變溫動物，暖和且延長的春夏加速卵孵化與幼蟲發育，使其在一年內能完成額外世代（<strong>多化性</strong>）。</p>" +
          "<ul><li><strong>必修例子 — 北美雲杉樹皮甲蟲 (<em>Dendroctonus rufipennis</em>)：</strong>過往涼爽夏季只能每年完成一代（甚至兩年一代），現今暖夏讓甲蟲在<strong>單一夏季完成兩代或以上</strong>並於暖冬大量越冬。</li>" +
          "<li>幾何級數增長的甲蟲壓倒雲杉樹脂防禦，造成大面積森林枯死並留下乾燥枯木助長山火，加劇北方針葉林由碳匯轉為碳源。</li></ul>" +
          "<p><strong>氣候變化引致的演化 (D4.3.12)：</strong>迅速氣候暖化充當強烈自然選擇壓力，在數十年間改變可遺傳等位基因頻率。</p>" +
          "<ul><li><strong>必修例子 — 芬蘭灰林鴞 (<em>Strix aluco</em>)：</strong>灰林鴞具兩種可遺傳體色型：淺<strong>灰色型</strong>（隱性）與紅<strong>棕色型</strong>（顯性）。</li>" +
          "<li>過往漫長厚雪的冬季有利灰色型在雪地偽裝與存活，使棕色型比例偏低（約 28%）。</li>" +
          "<li>近數十年暖冬令積雪顯著減少，灰色型在無雪深色樹幹上反而更顯眼而存活下降，同時<strong>棕色型的冬季存活率與繁殖成功大幅提高</strong>，令芬蘭種群中棕色型頻率明顯上升至逾 50%。</li></ul>"
        ),
        examTip: L(
          "In D4.3.12 (tawny owls), never write that individual grey owls turn brown when snow melts. Explain that feather colour is heritable and milder snow-free winters give genetically brown owls higher survival and reproductive fitness across generations.",
          "D4.3.12（モリフクロウ）では「雪が減ると灰色の個体が茶色く変色する」と絶対に書かないこと。羽色は遺伝性であり、雪の少ない暖冬によって遺伝的に褐色型の個体が生き残りやすく子を残しやすい（世代を超えた自然選択）と説明しましょう。",
          "回答 D4.3.12 灰林鴞題目時，切勿寫成「個別灰色貓頭鷹融雪後變成棕色」；必須說明羽色屬可遺傳性狀，暖冬無雪提高遺傳棕色型個體的存活與繁殖適應度，從而跨世代改變基因頻率。"
        )
      }
    ],

    natureOfScience: [
      L(
        "<strong>Distinguishing correlation from physical causation:</strong> Antarctic ice cores reveal strong historical correlation between greenhouse gas levels and temperature over 800 000 years, whereas infrared absorption spectroscopy and satellite radiative measurements establish the causal mechanism by which CO₂ and CH₄ trap heat.",
        "<strong>相関関係と物理的因果関係の区別：</strong>南極氷床コアは過去80万年の温室効果ガスと気温の強い相関を示し、赤外線吸収分光と衛星放射観測が CO₂・CH₄ による熱捕捉の因果機構を物理的に証明する。",
        "<strong>區分相關性與物理因果關係：</strong>南極冰芯揭示過去 80 萬年溫室氣體濃度與氣溫的高度相關，而紅外吸收光譜與衛星輻射觀測則從物理上確立 CO₂ 與 CH₄ 捕獲熱能的因果機制。"
      ),
      L(
        "<strong>Uncertainty in positive feedback modelling:</strong> Non-linear feedback loops (permafrost thaw, albedo drop, boreal forest shifts) create uncertainty in how quickly warming accelerates—underscoring why precautionary mitigation matters before irreversible tipping points are crossed.",
        "<strong>正のフィードバック予測における不確実性：</strong>永久凍土融解・アルベド低下・亜寒帯林転換などの非線形フィードバックは温暖化加速の速度に不確実性をもたらすため、不可逆な転換点を越える前の予防的緩和が重要である。",
        "<strong>正反饋模型中的不確定性：</strong>凍土融解、反照率下降與北方林翻轉等非線性反饋為升溫速率帶來預測不確定性，更突顯在跨越不可逆臨界點前採取減緩措施的重要性。"
      )
    ],

    keyTerms: [
      {
        ahl: false,
        term: L("enhanced greenhouse effect", "温室効果の強化", "增強溫室效應"),
        def: L("Amplification of Earth's natural heat-trapping greenhouse effect caused by human emissions of CO₂, CH₄ and other greenhouse gases.", "人間活動による CO₂・CH₄ などの排出増加により、地球本来の温室効果が強まって余分な赤外線が閉じ込められる現象。", "因人類活動排放過量 CO₂ 與 CH₄ 等溫室氣體，放大地球原有溫室效應並捕獲額外紅外輻射的現象。")
      },
      {
        ahl: false,
        term: L("methane oxidation", "メタンの酸化", "甲烷氧化"),
        def: L("Atmospheric chemical reaction converting methane (CH₄) into carbon dioxide (CO₂) and water vapour over ~10–12 years.", "大気中でメタン (CH₄) が約10〜12年かけて二酸化炭素 (CO₂) と水蒸気へ酸化される反応。", "大氣中的甲烷 (CH₄) 在約 10–12 年內經化學氧化轉化為二氧化碳 (CO₂) 與水氣的過程。")
      },
      {
        ahl: false,
        term: L("positive feedback cycle", "正のフィードバック", "正反饋循環"),
        def: L("A self-reinforcing loop in which an effect of warming (e.g. ice melt, permafrost thaw) triggers processes that cause even greater warming.", "温暖化の結果（氷の融解や永久凍土融解など）がさらなる温暖化を引き起こす自己増幅的な循環。", "暖化產生的結果（如融冰或凍土解凍）反過來進一步加劇暖化的自我強化循環。")
      },
      {
        ahl: false,
        term: L("albedo", "アルベド（反射能）", "反照率"),
        def: L("The fraction of incoming solar radiation reflected by a surface (high for bright white snow/ice; low for dark ocean water or rock).", "入射した太陽光のうち表面で反射される割合。白い雪氷は高く、暗い海面や岩石は低い。", "物體表面反射入射太陽輻射的比例；潔白冰雪反照率高，深色海水或岩石反照率低。")
      },
      {
        ahl: false,
        term: L("permafrost", "永久凍土", "永久凍土"),
        def: L("Soil, sediment or rock that remains frozen year-round in polar/subpolar regions, storing vast organic carbon that decomposes into CO₂ and CH₄ when thawed.", "極域・亜寒帯で通年凍結した土壌で、融解すると微生物分解により大量の CO₂ と CH₄ を放出する。", "極地與亞寒帶全年結冰的土壤層，蘊藏龐大有機碳，融化後經微生物分解會釋放 CO₂ 與 CH₄。")
      },
      {
        ahl: false,
        term: L("landfast ice", "定着氷", "陸連冰"),
        def: L("Sea ice anchored firmly to a coastline or ice shelf, relied upon by Antarctic emperor penguins for stable breeding colonies.", "海岸や棚氷に固定された海氷。南極コウテイペンギンが繁殖コロニーの足場として依存する。", "牢固附著於海岸或冰架的海冰，南極皇帝企鵝依賴其作為穩固繁殖地。")
      },
      {
        ahl: false,
        term: L("ocean stratification", "海洋の熱成層化", "海洋熱分層"),
        def: L("Warming of surface ocean waters creating a strong density barrier that suppresses vertical mixing and deep nutrient upwelling.", "表層海水の温暖化により密度の異なる層が分かれ、深層からの鉛直混合と栄養塩湧昇が抑えられる現象。", "表層海水暖化形成顯著密度分層，阻礙深水垂直混合並削弱深海養分湧升的現象。")
      },
      {
        ahl: false,
        term: L("nutrient upwelling", "栄養塩の湧昇", "養分湧升"),
        def: L("Rising of cold, nitrate- and phosphate-rich deep ocean water into sunlit surface waters, sustaining marine phytoplankton production.", "硝酸塩やリン酸塩に富む冷たい深層水が表層へ上昇し、植物プランクトンの一次生産を支える現象。", "富含硝酸鹽與磷酸鹽的寒冷深層海水上升至透光表層，支撐浮游植物初級生產的過程。")
      },
      {
        ahl: false,
        term: L("coral bleaching", "サンゴの白化", "珊瑚白化"),
        def: L("Heat-stress expulsion of mutualistic photosynthetic zooxanthellae by coral polyps, leaving the white CaCO₃ skeleton exposed.", "高温ストレスによりサンゴ虫が共生の褐虫藻を放出し、白い炭酸カルシウム骨格がむき出しになる現象。", "海水過熱導致珊瑚蟲排出共生的光合蟲黃藻，使白色碳酸鈣骨骼外露並令珊瑚餓死的現象。")
      },
      {
        ahl: false,
        term: L("ocean acidification", "海洋酸性化", "海洋酸化"),
        def: L("Lowering of seawater pH and depletion of carbonate ions (CO₃²⁻) as oceans absorb excess atmospheric CO₂, impairing CaCO₃ calcification.", "大気中の過剰な CO₂ が海水に溶けて pH が下がり炭酸イオン (CO₃²⁻) が減ることで、サンゴなどの石灰化が阻害される現象。", "海洋吸收過多 CO₂ 使海水 pH 下降並消耗碳酸根離子 (CO₃²⁻)，阻礙珊瑚等生物鈣化建造骨骼。")
      },
      {
        ahl: false,
        term: L("carbon sequestration", "炭素隔離", "碳封存"),
        def: L("Long-term capture and storage of atmospheric CO₂ in biological or geological carbon pools such as regenerating forests and peatlands.", "大気中の CO₂ を森林再生や泥炭湿地復元などの生物的・地質的プールへ長期的に固定・貯蔵すること。", "把大氣 CO₂ 長期捕獲並封存於再生森林及泥炭濕地等生物或地質碳庫的過程。")
      },
      {
        ahl: false,
        term: L("afforestation", "新規植林", "植樹造林"),
        def: L("Planting native trees on land that lacked recent forest cover to sequester carbon without damaging natural grasslands or peatlands.", "自然草原や泥炭地を損なわずに、近年森林でなかった土地へ在来樹種を植えて炭素を吸収させること。", "在不破壞天然草原或泥炭地的前提下，於過往無林覆蓋土地種植本地樹木以吸存碳。")
      },
      {
        ahl: false,
        term: L("peat-forming wetland", "泥炭形成湿地", "泥炭形成濕地"),
        def: L("Waterlogged anaerobic, acidic bog or fen (dominated by Sphagnum moss) where incomplete decay locks organic carbon into deep peat layers.", "冠水した嫌気・酸性環境でミズゴケなどの分解が不完全に進み、何千年も炭素を泥炭として蓄える湿地。", "積水厭氧且酸性的沼澤濕地（以泥炭蘚為主），不完全分解把有機碳長期鎖於深厚泥炭層。")
      },
      {
        ahl: true,
        term: L("phenology", "フェノロジー（生物季節学）", "物候學"),
        def: L("The study of the timing of recurring seasonal biological events such as budburst, flowering, bud set, migration and insect emergence.", "開芽・開花・冬芽形成・渡り・昆虫の羽化など、季節的な生物現象の時期を研究する分野。", "研究植物萌芽、開花、結芽、候鳥遷徙與昆蟲出現等週期性季節生命活動時間規律的學科。")
      },
      {
        ahl: true,
        term: L("photoperiod", "光周期（日長）", "光週期"),
        def: L("Day length at a given date and latitude; stays constant across years and serves as a reliable seasonal cue for migration or reproduction.", "特定の月日・緯度における昼の長さ。気候が温暖化しても毎年一定であり、移動や繁殖の季節の手がかりとなる。", "特定日期與緯度的日照長度，不受氣候暖化影響而跨年保持恆定，常作為遷徙或繁殖的時間線索。")
      },
      {
        ahl: true,
        term: L("phenological desynchronisation (trophic mismatch)", "栄養段階ミスマッチ（非同期化）", "物候失調（營養級錯配）"),
        def: L("Disruption of seasonal synchrony between consumers and their food supply when interacting species respond differently to warming vs photoperiod.", "捕食者・植食者と餌資源が温暖化と光周期に対して異なる反応を示し、季節的タイミングがずれてしまう現象。", "當消費者與食物來源對暖化和光週期的反應速度不同時，兩者季節高峰錯開而引致食物供應脫節。")
      },
      {
        ahl: true,
        term: L("multivoltinism", "多化性（年間世代数増加）", "多化性（年生活史代數增加）"),
        def: L("Completion of multiple insect generations within a single year as warmer summers accelerate ectotherm development (e.g. spruce bark beetles).", "温暖な夏の延長により変温動物の昆虫の発育が速まり、1年に2世代以上繁殖すること（例：トウヒキクイムシ）。", "暖和夏季延長加速變溫昆蟲發育，使其在單一年份內完成多個繁殖世代（例如雲杉樹皮甲蟲）。")
      }
    ],

    misconceptions: [
      {
        ahl: false,
        wrong: L(
          "The greenhouse effect is entirely caused by human pollution and would be better if eliminated completely.",
          "温室効果はすべて人間の汚染によるもので、完全になくなれば地球はもっと快適になる。",
          "溫室效應完全由人類污染造成，若能徹底消除對地球會更好。"
        ),
        right: L(
          "The natural greenhouse effect keeps Earth's average temperature around +15 °C instead of −18 °C; human emissions create the dangerous enhanced greenhouse effect.",
          "自然な温室効果のおかげで地球の平均気温は約 15 °C に保たれており（なければ −18 °C）、問題なのは人間が引き起こす「温室効果の強化」である。",
          "自然溫室效應把地球平均氣溫維持在約 +15 °C（否則只有 −18 °C）；危害生態的是人類排放引發的「增強溫室效應」。"
        )
      },
      {
        ahl: false,
        wrong: L(
          "Global warming happens because the ozone hole lets extra solar heat enter Earth's atmosphere.",
          "地球温暖化はオゾン層の穴から余分な太陽熱が入ってくるために起こる。",
          "全球暖化是因為臭氧層破洞讓過多太陽熱力進入大氣。"
        ),
        right: L(
          "Ozone depletion lets in more UV radiation; global warming is driven by greenhouse gases (CO₂, CH₄, H₂O) absorbing outgoing long-wave infrared radiation emitted by Earth.",
          "オゾン層破壊は紫外線を増やす現象であり、地球温暖化は CO₂・CH₄・水蒸気などの温室効果ガスが地表からの長波長赤外線を吸収・再放射することで起きる。",
          "臭氧耗損增加的是紫外線；全球暖化源於溫室氣體 (CO₂、CH₄、H₂O) 吸收地表向外發射的長波紅外線。"
        )
      },
      {
        ahl: false,
        wrong: L(
          "Once methane (CH₄) breaks down in the atmosphere after ~12 years, its carbon stops causing greenhouse warming.",
          "メタン (CH₄) は約12年で空気中で分解されると、それ以上温暖化に影響しなくなる。",
          "甲烷 (CH₄) 約 12 年在大氣中分解後，其碳便不再造成溫室暖化。"
        ),
        right: L(
          "Methane is oxidised to CO₂ and water vapour in the atmosphere, so its carbon continues driving long-term radiative warming for centuries afterward.",
          "大気中でメタンは CO₂ と水蒸気へ酸化されるため、その炭素は CO₂ として長期的な温暖化に寄与し続ける。",
          "大氣中的甲烷會被氧化成 CO₂ 與水氣，因此其碳原子隨後仍會以 CO₂ 形式持續造成數百年的暖化。"
        )
      },
      {
        ahl: false,
        wrong: L(
          "Coral bleaching happens because ocean acidification dissolves the zooxanthellae algae.",
          "サンゴの白化は海洋酸性化が褐虫藻を溶かすことで起こる。",
          "珊瑚白化是因為海洋酸化溶解了蟲黃藻所致。"
        ),
        right: L(
          "Coral bleaching is triggered primarily by elevated sea temperatures causing corals to expel zooxanthellae; ocean acidification is caused by dissolved CO₂ reducing carbonate ions (CO₃²⁻) for CaCO₃ calcification.",
          "サンゴの白化の主因は海水温の上昇による褐虫藻の放出であり、海洋酸性化は溶存 CO₂ が炭酸イオン (CO₃²⁻) を減らして骨格形成を妨げる別個の過程である。",
          "珊瑚白化主要由海水升溫迫使珊瑚排走蟲黃藻引起；海洋酸化則是溶解 CO₂ 耗竭碳酸根 (CO₃²⁻) 從而阻礙 CaCO₃ 骨骼鈣化。"
        )
      },
      {
        ahl: true,
        wrong: L(
          "As spring warms, predators and prey automatically shift their seasonal timing together so food chains stay synchronised.",
          "春が暖かくなると、捕食者と餌生物は自動的に同じだけ早まるため、食物連鎖のタイミングは保たれる。",
          "春季轉暖時，捕食者與獵物會自動同步提早季節節奏，維持食物鏈配合。"
        ),
        right: L(
          "Species cued by temperature (e.g. chickweed, oak caterpillars) advance much faster than species cued by constant photoperiod (e.g. migrating reindeer, great tits), creating trophic mismatch.",
          "温度を手がかりにする種（ミミナグサやシャクガ幼虫）は光周期に依存する種（トナカイやシジュウカラ）より大きく前進するため、栄養段階ミスマッチが生じる。",
          "依賴溫度線索的物種（卷耳草、毛蟲）比依賴恆定光週期的物種（遷徙馴鹿、大山雀）提早得多，造成營養級錯配。"
        )
      },
      {
        ahl: true,
        wrong: L(
          "Individual grey tawny owls change their feather colour to brown as Finnish winters become snow-free.",
          "フィンランドの冬に雪が減ると、個々の灰色のモリフクロウが羽の色を茶色に変化させる。",
          "隨着芬蘭冬季無雪，個別灰色灰林鴞會把羽毛變成棕色。"
        ),
        right: L(
          "Colour morph is genetically inherited; milder winters increase survival and reproductive success of genetically brown owls, raising the brown allele frequency across generations (natural selection).",
          "羽色は遺伝的に決まっており、雪の少ない暖冬では遺伝的に褐色のフクロウの生存率・繁殖成功率が高まり、世代を経て集団内の褐色型頻度が増える（自然選択）。",
          "羽色型屬可遺傳性狀；少雪暖冬提高遺傳棕色型貓頭鷹的存活與繁殖適應度，使棕色型頻率隨世代上升（自然選擇）。"
        )
      }
    ],

    beyondSyllabus: [
      L(
        "Logarithmic radiative forcing equations such as Δ<em>F</em> = 5.35 ln(<em>C</em>/<em>C</em><sub>0</sub>) are NOT required in D4.3.",
        "放射強制力の対数式 Δ<em>F</em> = 5.35 ln(<em>C</em>/<em>C</em><sub>0</sub>) の計算は不要です。",
        "輻射強迫對數方程式 Δ<em>F</em> = 5.35 ln(<em>C</em>/<em>C</em><sub>0</sub>) 不在 D4.3 考核範圍內。"
      ),
      L(
        "Detailed astronomical Milankovitch orbital eccentricity, axial tilt (obliquity) and precession calculations are NOT required.",
        "ミランコビッチ・サイクル（離心率・地軸傾角・歳差運動）の天文学的詳細は求められません。",
        "米蘭科維奇天文軌道偏心率、地軸傾角及歲差週期的詳細計算不在課程內。"
      ),
      L(
        "Memorising specific IPCC Shared Socioeconomic Pathway numbers (SSP1–SSP5) or treaty articles of Kyoto/Paris Agreements is NOT required.",
        "IPCC のシナリオ番号 (SSP1〜SSP5) や京都議定書・パリ協定の条文暗記は不要です。",
        "無須背誦 IPCC 共享社會經濟路徑編號 (SSP1–SSP5) 或京都議定書與巴黎協定條文。"
      ),
      L(
        "Quantitative marine carbonate dissociation constants (<em>K</em><sub>1</sub>, <em>K</em><sub>2</sub>) are beyond the biology syllabus (know CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ and H⁺ reducing CO₃²⁻).",
        "海水の炭酸平衡定数 (<em>K</em><sub>1</sub>, <em>K</em><sub>2</sub>) の定量計算は範囲外です（H⁺ 増加による pH 低下と CO₃²⁻ 減少のしくみを理解すれば十分です）。",
        "海水碳酸鹽解離平衡常數 (<em>K</em><sub>1</sub>, <em>K</em><sub>2</sub>) 超出生物課程範圍（只需掌握 H⁺ 升低 pH 並消耗 CO₃²⁻）。"
      ),
      L(
        "Mathematical growing degree-day (GDD) thermal-sum integrals used in entomology are NOT required.",
        "昆虫学で用いる有効積算温度 (GDD) の積分計算は求められません。",
        "昆蟲學中計算有效積溫 (GDD) 的積分數學模型不在課程範圍內。"
      ),
      L(
        "Geoengineering proposals such as stratospheric aerosol injection or ocean iron fertilisation are beyond D4.3 (focus on afforestation, forest regeneration and peat wetland restoration).",
        "成層圏エアロゾル散布や海洋鉄散布などの気候工学は範囲外です（新規植林・森林再生・泥炭湿地復元を学びます）。",
        "平流層氣溶膠注入或海洋施鐵等地球工程方案超出 D4.3 範圍（重點為植樹造林、森林更新與泥炭濕地復育）。"
      )
    ],

    links: [
      {
        to: "B4.1",
        why: L(
          "Coral reef abiotic conditions and biome tolerance ranges explain why warming and acidification trigger range shifts and bleaching.",
          "サンゴ礁の環境条件とバイオームの耐性範囲から、温暖化・酸性化による分布移動と白化が理解できます。",
          "珊瑚礁非生物條件與生物群系耐受範圍解釋了為何暖化及酸化引發遷移與白化。"
        )
      },
      {
        to: "C4.2",
        why: L(
          "Carbon cycle fluxes, fossil fuel combustion, the Keeling curve and net carbon sinks vs sources directly underpin climate drivers and tipping points.",
          "炭素循環のフラックス・化石燃料燃焼・キーリング曲線・炭素吸収源と排出源が気候変動の基盤です。",
          "碳循環通量、化石燃料燃燒、基林曲線與碳匯／碳源直接解釋氣候驅動因子與臨界點。"
        )
      },
      {
        to: "D4.1",
        why: L(
          "Climate change acts as a rapid selection pressure driving heritable evolutionary changes such as rising brown morph frequencies in Finnish tawny owls.",
          "気候変動は強い選択圧として働き、フィンランドのモリフクロウの体色モルフ頻度の進化を引き起こしています。",
          "氣候變化充當急速選擇壓力，推動芬蘭灰林鴞棕色型頻率上升等可遺傳演化。"
        )
      },
      {
        to: "D4.2",
        why: L(
          "Tipping points in boreal forests and Amazon moisture recycling interact with deforestation and agricultural footprints.",
          "亜寒帯林やアマゾンの転換点、再野生化・泥炭復元は生態系の安定性と密接につながっています。",
          "北方針葉林與亞馬遜雨林的臨界點、再野化及泥炭濕地復育均與生態穩定性息息相關。"
        )
      },
      {
        to: "A4.2",
        why: L(
          "Upslope mountaintop extinctions, coral reef collapse and peatland restoration tie climate change directly to global biodiversity conservation.",
          "山頂での絶滅リスク、サンゴ礁崩壊、湿地復元は生物多様性の保全と直結しています。",
          "山地物種山頂滅絕風險、珊瑚礁崩潰與泥炭濕地復育直接連繫全球生物多樣性保育。"
        )
      },
      {
        to: "C1.3",
        why: L(
          "Thermal stress damages photosystems in coral zooxanthellae during bleaching, while forest/peat photosynthesis drives biological carbon sequestration.",
          "白化時の褐虫藻の光合成障害や、森林・湿地の光合成による炭素固定は C1.3 と結び付きます。",
          "白化時熱逆境破壞蟲黃藻光合系統，而森林與濕地光合作用則驅動生物固碳。"
        )
      }
    ],

    questions: [
      {
        id: "d4-3-q01",
        type: "mcq",
        ahl: false,
        difficulty: 1,
        ref: "D4.3.1",
        paper: "1A",
        stem: L(
          "Which statement accurately compares the atmospheric behaviour of carbon dioxide (CO₂) and methane (CH₄)?",
          "大気中における二酸化炭素 (CO₂) とメタン (CH₄) のふるまいを正しく比較しているのはどれか。",
          "下列哪項陳述準確比較二氧化碳 (CO₂) 與甲烷 (CH₄) 在大氣中的行為？"
        ),
        options: [
          L("Both gases reflect incoming short-wave ultraviolet sunlight directly back into space.", "どちらも太陽からの短波長紫外線を直接宇宙へ反射する。", "兩種氣體均直接把入射短波紫外陽光反射回太空。"),
          L("Methane has a lower atmospheric concentration than CO₂, absorbs more IR energy per molecule, and is eventually oxidised to CO₂.", "メタンは CO₂ より大気濃度は低いが1分子あたりの赤外線吸収が強く、やがて大気中で CO₂ に酸化される。", "甲烷的大氣濃度低於 CO₂，但單分子吸收更多紅外能量，並最終在大氣中被氧化成 CO₂。"),
          L("CO₂ is produced only by ruminants and rice paddies, while CH₄ comes only from cement.", "CO₂ は反芻動物と水田だけから、CH₄ はセメント製造だけから排出される。", "CO₂ 只由反芻牲畜與稻田產生，CH₄ 僅來自水泥生產。"),
          L("Methane converts into harmless nitrogen gas within days without adding to atmospheric carbon.", "メタンは数日で無害な窒素ガスに変わり、大気炭素を増やさない。", "甲烷在數天內轉化為無害氮氣，不會增加大氣碳量。")
        ],
        answer: 1,
        explanation: L(
          "B is correct: methane (~1.9 ppm) is far less concentrated than CO₂ (>420 ppm) but traps far more IR energy per molecule, and over ~10–12 years atmospheric hydroxyl reactions oxidise CH₄ into CO₂ (and H₂O).",
          "B が正解です。CH₄ は CO₂ より濃度は低いですが1分子の温室効果が極めて大きく、大気中で約10〜12年かけて CO₂ に酸化されます。",
          "B 正確：甲烷濃度 (~1.9 ppm) 遠低於 CO₂ (>420 ppm)，但單分子吸熱力更強，並在約 10–12 年內被氧化為 CO₂ 與水氣。"
        )
      },

      {
        id: "d4-3-q02",
        type: "multi",
        ahl: false,
        difficulty: 2,
        ref: "D4.3.1",
        paper: "1A",
        stem: L(
          "Which statements correctly explain the scientific evidence linking rising greenhouse gases to global warming? Select ALL that apply.",
          "温室効果ガスの増加と地球温暖化を結ぶ科学的証拠について正しく述べているものをすべて選べ。",
          "下列哪些陳述正確解釋把溫室氣體上升與全球暖化連結起來的科學證據？(選出所有適用者)"
        ),
        options: [
          L("Antarctic ice cores show strong long-term correlation between atmospheric CO₂/CH₄ concentrations and temperature over hundreds of thousands of years.", "南極氷床コアは数十万年にわたる大気中 CO₂・CH₄ 濃度と気温の強い相関を示している。", "南極冰芯顯示過去數十萬年大氣 CO₂／CH₄ 濃度與氣溫呈現強烈相關。"),
          L("Laboratory infrared spectroscopy proves causally that CO₂ and CH₄ absorb outgoing long-wave IR radiation emitted by Earth.", "実験室での赤外線分光により、CO₂ や CH₄ が地表からの長波長赤外線を吸収する因果機構が証明されている。", "實驗室紅外光譜從因果上證明 CO₂ 與 CH₄ 會吸收地球向外輻射的長波紅外線。"),
          L("Ice-core correlation alone proves that CO₂ was the sole trigger of every past ice age without any physical radiation measurements.", "物理測定がなくても、氷床コアの相関だけで過去のすべての氷期の唯一の原因が CO₂ だと証明できる。", "無需任何物理輻射量度，單靠冰芯相關性已可證明 CO₂ 是每次冰期轉換的唯一成因。"),
          L("Greenhouse gases trap energy primarily by preventing oxygen photosynthesis in oceans.", "温室効果ガスは主に海洋での光合成による酸素発生を妨げることで地球を温める。", "溫室氣體主要透過阻止海洋光合作用釋氧來令地球升溫。")
        ],
        answer: [0, 1],
        explanation: L(
          "A and B capture the NOS distinction: ice cores provide historical correlation (not proof of initial causation on their own), while laboratory IR spectroscopy and satellite spectra prove the physical causal mechanism.",
          "A・B が正解です。氷床コアが示すのは相関であり、因果関係は赤外線吸収の物理測定によって証明されます。",
          "A 與 B 正確指出科學本質區分：冰芯提供歷史相關性，而紅外光譜實驗則確立吸熱升溫的物理因果機制。"
        )
      },

      {
        id: "d4-3-q03",
        type: "match",
        ahl: false,
        difficulty: 2,
        ref: "D4.3.2",
        paper: "1A",
        stem: L(
          "Match each positive feedback mechanism in global warming with how it further amplifies temperature rise.",
          "地球温暖化における各正のフィードバック機構と、それがさらに気温上昇を増幅するしくみを結び付けよ。",
          "把全球暖化中的每項正反饋機制與其進一步放大升溫的作用機制配對。"
        ),
        pairs: [
          {
            left: L("Melting snow and sea ice", "雪と海氷の融解", "冰雪與海冰融化"),
            right: L("Lowers surface albedo so dark ocean water and rock absorb more incoming solar energy.", "表面のアルベドを下げ、暗い海面や岩石がより多くの太陽エネルギーを吸収する。", "降低表面反照率，使深色海水與岩石吸收更多入射太陽能。")
          },
          {
            left: L("Thawing Arctic permafrost", "北極圏の永久凍土の融解", "北極永久凍土融解"),
            right: L("Activates microbial decomposition of frozen peat, releasing trapped CH₄ and CO₂.", "凍結していた泥炭の微生物分解を促し、閉じ込められていた CH₄ と CO₂ を放出する。", "激活微生物分解冰封泥炭，釋出積存的 CH₄ 與 CO₂。")
          },
          {
            left: L("Warmer ocean surface water", "表層海水温の上昇", "表層海水變暖"),
            right: L("Reduces CO₂ solubility so the ocean absorbs less atmospheric CO₂ (or outgasses CO₂).", "CO₂ の溶解度を下げ、海洋が大気から吸収できる CO₂ を減らす。", "降低 CO₂ 溶解度，使海洋吸收較少大氣 CO₂（甚至釋出 CO₂）。")
          },
          {
            left: L("Warmer atmospheric air", "大気温の上昇", "大氣升溫"),
            right: L("Increases evaporation and water-vapour holding capacity, adding a strong greenhouse gas.", "蒸発と水蒸気保持量を増やし、強力な温室効果ガスである水蒸気を増やす。", "增加蒸發並容納更多水氣，增添強效溫室氣體含量。")
          }
        ],
        explanation: L(
          "All four (plus increased wildfires releasing legacy biomass carbon) form positive feedback loops because warming triggers changes that trap even more heat.",
          "これら4つ（および山火事の増加）はすべて、温暖化がさらなる熱蓄積を呼ぶ正のフィードバックループです。",
          "這四項（加上山火加劇釋出生物量碳）全屬正反饋循環：升溫觸發進一步加劇暖化的連鎖反應。"
        )
      },

      {
        id: "d4-3-q04",
        type: "mcq",
        ahl: false,
        difficulty: 2,
        ref: "D4.3.3",
        paper: "1A",
        stem: L(
          "Why is the northern boreal forest (taiga) approaching a climate tipping point?",
          "北方の亜寒帯林（タイガ）が気候の転換点 (tipping point) に近づいている理由は何か。",
          "為何北方針葉林 (taiga) 正逼近氣候臨界點？"
        ),
        options: [
          L("Rising temperatures increase permafrost photosynthesis faster than decomposition.", "気温上昇により永久凍土の光合成が分解より速く進むため。", "氣溫上升令凍土光合作用增長快於分解。"),
          L("Warming, droughts, severe wildfires and beetle outbreaks raise carbon release above photosynthesis, flipping it from a net carbon sink to a net carbon source.", "温暖化・干ばつ・山火事・害虫発生により炭素放出が光合成を上回り、純炭素吸収源から純排出源へ反転するため。", "暖化、乾旱、嚴重山火與樹皮甲蟲爆發令釋碳超過光合吸碳，使其從淨碳匯翻轉為淨碳源。"),
          L("Boreal trees transpire all atmospheric methane directly into ocean water.", "亜寒帯樹がすべての大気メタンを直接海水へ蒸散するため。", "針葉樹把所有大氣甲烷直接蒸騰進海水中。"),
          L("Snowfall increases across the taiga, raising albedo to 100%.", "タイガで降雪が増えてアルベドが 100% に達するため。", "針葉林降雪增加令反照率升至 100%。")
        ],
        answer: 1,
        explanation: L(
          "B is correct: boreal forests and cold peat soils historically acted as massive carbon sinks; warming, drought fires and insect mortality accelerate respiration and combustion past photosynthesis, turning them into net carbon sources that reinforce warming.",
          "B が正解です。寒冷で分解が遅かったタイガと泥炭土が、温暖化・山火事・虫害によって純炭素排出源へと反転する転換点にあります。",
          "B 正確：北方針葉林與凍土泥炭歷來是巨型碳匯，但暖化、乾旱火災與蟲災令呼吸及燃燒釋碳超越光合作用，翻轉為淨碳源。"
        )
      },

      {
        id: "d4-3-q05",
        type: "short",
        ahl: false,
        difficulty: 2,
        ref: "D4.3.4",
        paper: "2",
        commandTerm: "Distinguish",
        marks: 4,
        stem: L(
          "Distinguish between the impacts of melting <strong>landfast ice</strong> on Antarctic emperor penguins and melting <strong>sea ice</strong> on Arctic walruses.",
          "<strong>定着氷 (landfast ice)</strong> の融解が南極のコウテイペンギンに与える影響と、<strong>海氷 (sea ice)</strong> の融解が北極のセイウチに与える影響を区別せよ。",
          "區分<strong>陸連冰 (landfast ice)</strong> 融化對南極皇帝企鵝與<strong>海冰 (sea ice)</strong> 融化對北極海象的影響。"
        ),
        markscheme: [
          L("Landfast ice is sea ice anchored to land/coast; emperor penguins depend on it as a stable winter–spring breeding platform", "定着氷は陸岸に固定された氷であり、コウテイペンギンが繁殖・育雛の安定した足場として依存する", "陸連冰是固定於海岸的冰層，皇帝企鵝依賴其作為秋冬至初夏穩固繁殖平台"),
          L("Early break-up of landfast ice drowns emperor penguin chicks before they moult into waterproof adult feathers", "定着氷が早く割れると防水羽毛へ換羽する前のヒナが海に落ちて溺死し繁殖失敗を招く", "陸連冰提早崩解令尚未換上防水羽毛的企鵝雛鳥落海溺斃"),
          L("Sea ice is drifting pack ice; walruses use ice floes over shallow shelves as resting platforms close to benthic clam beds", "海氷は漂流する流氷であり、セイウチが浅海貝類の餌場の上で休息する足場として利用する", "海冰是飄浮海上的浮冰，海象利用大陸架上方的浮冰作為覓食雙殼貝之間的休息平台"),
          L("Sea-ice retreat forces walruses into overcrowded coastal land haul-outs (causing fatal calf stampedes) and exhausting long swims to forage", "海氷が後退すると陸の狭い岩場へ過密上陸して子獣の圧死事故が増え、餌場までの長距離遊泳で体力を消耗する", "海冰退縮迫使海象擠上狹窄岩岸（踩踏致幼崽死亡）並需長途游泳耗力往返覓食")
        ],
        modelAnswer: L(
          "Emperor penguins rely on landfast ice—sea ice anchored firmly to the Antarctic coastline—as a stable platform from egg-laying until chicks grow waterproof feathers; early spring ice break-up drowns un-fledged chicks and causes breeding failure. By contrast, Arctic walruses rely on drifting sea-ice floes over shallow continental shelves as resting platforms right above clam feeding grounds; when summer sea ice retreats, tens of thousands of walruses crowd onto rocky shores (causing fatal stampedes of calves) and must swim exhausting distances to feed.",
          "コウテイペンギンは南極の海岸に固定された定着氷をヒナの防水羽毛が生えそろうまでの安定した繁殖場として使うため、春先に氷が早く割れるとヒナが溺死してしまいます。一方、北極のセイウチは浅海の貝類採餌場の上に浮かぶ海氷（流氷）を休息場として使うため、海氷が消えると狭い陸の岩場に密集して子獣が踏み潰されたり、餌場まで長距離を泳いで消耗したりします。",
          "皇帝企鵝依賴牢固連岸的南極陸連冰作為穩固繁殖育雛平台，直至雛鳥長出防水羽毛；春季冰層提早裂開會令幼雛溺死而繁殖失敗。相反，北極海象依賴飄浮在淺海大陸架貝類覓食區上方的海冰浮冰休息；夏季海冰退縮迫使數萬海象擠上岩岸（引發踩踏殺死幼崽）並消耗極大體力長途游泳覓食。"
        )
      },

      {
        id: "d4-3-q06",
        type: "short",
        ahl: false,
        difficulty: 3,
        ref: "D4.3.7",
        paper: "1B",
        commandTerm: "Explain",
        marks: 5,
        data: L(
          "<p>Marine scientists monitored a tropical coral reef across three decades as atmospheric CO<sub>2</sub> and summer sea-surface temperatures rose (illustrative data).</p>" +
          "<table><tr><th>Year</th><th>Mean summer sea temperature / °C</th><th>Mean seawater pH</th><th>Seawater [CO<sub>3</sub><sup>2−</sup>] / μmol kg<sup>−1</sup></th><th>Live hard coral cover / %</th></tr>" +
          "<tr><td>1990</td><td>27.6</td><td>8.14</td><td>228</td><td>54</td></tr>" +
          "<tr><td>2005</td><td>28.4</td><td>8.09</td><td>204</td><td>38</td></tr>" +
          "<tr><td>2020</td><td>29.5</td><td>8.03</td><td>176</td><td>16</td></tr></table>",
          "<p>海洋科学者が大気 CO<sub>2</sub> と夏の海面水温が上昇した30年間にわたり熱帯サンゴ礁を調査した（説明用データ）。</p>" +
          "<table><tr><th>年</th><th>夏期平均海面水温 / °C</th><th>平均海水 pH</th><th>炭酸イオン濃度 [CO<sub>3</sub><sup>2−</sup>] / μmol kg<sup>−1</sup></th><th>生きた造礁サンゴ被度 / %</th></tr>" +
          "<tr><td>1990</td><td>27.6</td><td>8.14</td><td>228</td><td>54</td></tr>" +
          "<tr><td>2005</td><td>28.4</td><td>8.09</td><td>204</td><td>38</td></tr>" +
          "<tr><td>2020</td><td>29.5</td><td>8.03</td><td>176</td><td>16</td></tr></table>",
          "<p>海洋科學家在大氣 CO<sub>2</sub> 與夏季表層海水升溫的三十年期間持續監測一個熱帶珊瑚礁（示意數據）。</p>" +
          "<table><tr><th>年份</th><th>夏季平均海溫 / °C</th><th>平均海水 pH</th><th>碳酸根濃度 [CO<sub>3</sub><sup>2−</sup>] / μmol kg<sup>−1</sup></th><th>活硬珊瑚覆蓋率 / %</th></tr>" +
          "<tr><td>1990</td><td>27.6</td><td>8.14</td><td>228</td><td>54</td></tr>" +
          "<tr><td>2005</td><td>28.4</td><td>8.09</td><td>204</td><td>38</td></tr>" +
          "<tr><td>2020</td><td>29.5</td><td>8.03</td><td>176</td><td>16</td></tr></table>"
        ),
        stem: L(
          "(a) Describe the changes across the four variables between 1990 and 2020, quoting values from the table (2 marks). (b) Explain the two separate mechanisms by which rising sea temperature and lower pH/carbonate caused live coral cover to collapse from 54% to 16% (3 marks).",
          "(a) 表の数値を引用して、1990年から2020年までの4つの変数の変化を述べよ (2点)。(b) 海水温上昇と pH・炭酸イオン低下という2つの異なる機構により、生きたサンゴ被度が 54% から 16% へ崩壊した理由を説明せよ (3点)。",
          "(a) 引用表中數值，描述 1990 年至 2020 年四項變數的變化（2 分）。(b) 解釋海溫上升與 pH／碳酸根下降如何透過兩種不同機制令活珊瑚覆蓋率由 54% 崩潰至 16%（3 分）。"
        ),
        markscheme: [
          L("(a) Summer sea temperature rose by 1.9 °C (27.6 → 29.5 °C) and seawater pH fell (8.14 → 8.03)", "(a) 夏期海面水温が 1.9 °C 上昇 (27.6 → 29.5 °C) し、海水 pH が低下 (8.14 → 8.03) した", "(a) 夏季海溫上升 1.9 °C（27.6 → 29.5 °C），海水 pH 下降（8.14 → 8.03）"),
          L("(a) Carbonate ion concentration [CO₃²⁻] declined from 228 to 176 μmol kg⁻¹, while live coral cover collapsed from 54% to 16%", "(a) 炭酸イオン濃度 [CO₃²⁻] が 228 から 176 μmol kg⁻¹ へ減少し、サンゴ被度は 54% から 16% へ激減した", "(a) 碳酸根離子 [CO₃²⁻] 由 228 降至 176 μmol kg⁻¹，活珊瑚覆蓋率則由 54% 跌至 16%"),
          L("(b) Warming mechanism (coral bleaching): higher temperatures stress polyps, causing expulsion of photosynthetic zooxanthellae so corals lose organic nutrients and starve", "(b) 温暖化（白化）：高温ストレスによりサンゴ虫が褐虫藻を放出し、光合成栄養が得られず飢餓・死滅する", "(b) 升溫機制（珊瑚白化）：高溫逆境迫使珊瑚蟲排走光合蟲黃藻，失去有機養分而餓死"),
          L("(b) Acidification mechanism: dissolved CO₂ forms carbonic acid/H⁺ ions (lowering pH), and H⁺ reacts with CO₃²⁻ to form HCO₃⁻, depleting carbonate ions", "(b) 海洋酸性化：溶存 CO₂ が H⁺ を増やして pH を下げ、H⁺ が CO₃²⁻ と反応して炭酸イオンが減少する", "(b) 海洋酸化機制：溶解 CO₂ 生成碳酸並釋放 H⁺ 降低 pH，且 H⁺ 與 CO₃²⁻ 結合耗竭碳酸根"),
          L("(b) Reduced [CO₃²⁻] slows calcification needed to build/repair CaCO₃ skeletons (weakening reef structure and biodiversity)", "(b) CO₃²⁻ 不足により CaCO₃ 骨格の石灰化が阻害され、サンゴ礁構造が脆弱化・崩壊する", "(b) [CO₃²⁻] 下降減弱 CaCO₃ 骨骼鈣化與修復能力，令礁體崩潰並失去物種棲息結構")
        ],
        modelAnswer: L(
          "(a) Between 1990 and 2020, summer sea temperature increased by 1.9 °C (from 27.6 to 29.5 °C), seawater pH fell from 8.14 to 8.03, [CO₃²⁻] dropped from 228 to 176 μmol kg⁻¹, and live coral cover plunged from 54% to 16%. (b) Rising temperatures trigger coral bleaching, in which stressed polyps expel mutualistic zooxanthellae and starve without photosynthetic sugars. Separately, absorbed CO₂ reacts with water to release H⁺ ions (ocean acidification), which bind free carbonate ions (CO₃²⁻), reducing calcification needed to build calcium carbonate skeletons and causing ecosystem collapse.",
          "(a) 1990〜2020年に夏期水温が 27.6 から 29.5 °C へ上がり、pH は 8.14 から 8.03 へ、炭酸イオンは 228 から 176 μmol kg⁻¹ へ下がり、生きたサンゴ被度は 54% から 16% へ低下した。(b) 水温上昇はサンゴの白化を引き起こし、サンゴ虫が褐虫藻を放出して栄養不足で死滅する。一方、溶けた CO₂ による海洋酸性化は H⁺ を増やして炭酸イオン (CO₃²⁻) を奪い、炭酸カルシウム骨格の石灰化を妨げてサンゴ礁崩壊を招く。",
          "(a) 1990 至 2020 年間，夏季海溫由 27.6 升至 29.5 °C（+1.9 °C）、pH 由 8.14 降至 8.03、[CO₃²⁻] 由 228 跌至 176 μmol kg⁻¹，活珊瑚覆蓋率由 54% 暴跌至 16%。(b) 海水升溫引發珊瑚白化，受熱壓力刺激的珊瑚蟲排走共生蟲黃藻，失去光合糖類而餓死；另一方面，海水吸收 CO₂ 釋放 H⁺ 引致海洋酸化，H⁺ 消耗游離碳酸根 (CO₃²⁻)，阻礙珊瑚鈣化建造 CaCO₃ 骨骼，最終引致生態系統崩潰。"
        )
      },

      {
        id: "d4-3-q07",
        type: "order",
        ahl: false,
        difficulty: 2,
        ref: "D4.3.5",
        paper: "1A",
        stem: L(
          "Order the steps to explain how ocean surface warming reduces primary production in marine food webs.",
          "海洋表層の温暖化が海洋食物網の一次生産を低下させる因果の順序を正しく並べよ。",
          "按正確順序排列海洋表層升溫如何降低海洋食物網初級生產力的步驟。"
        ),
        items: [
          L("Atmospheric warming heats the upper surface layer of the ocean more strongly than deep water.", "大気温暖化により深層水より海洋表層水が強く温められる。", "大氣暖化令海洋表層水升溫幅度大於深層冷水。"),
          L("Warm, less dense surface water resists mixing with cold, dense deep water (stronger thermal stratification).", "温かく低密度な表層水が冷たく高密度な深層水と混ざりにくくなる（熱成層化の強化）。", "溫暖低密度的表層水難以與寒冷高密度深層水混合（熱分層加劇）。"),
          L("Vertical nutrient upwelling of deep nitrate and phosphate into the sunlit euphotic zone decreases.", "深層から光の届く有光層への硝酸塩・リン酸塩の湧昇が減少する。", "深層硝酸鹽與磷酸鹽向上湧升至透光表層減少。"),
          L("Phytoplankton lack limiting mineral nutrients, reducing marine primary production and higher trophic populations.", "植物プランクトンが栄養塩不足となり、海の一次生産と上位栄養段階の生物量が低下する。", "浮游植物缺乏限制性礦物養分，海洋初級生產力及高營養級種群隨之下降。")
        ],
        explanation: L(
          "Surface heating sharpens the density barrier (stratification), blocking vertical mixing and upwelling of deep nitrates/phosphates and starving sunlit phytoplankton.",
          "表層の加熱により密度差の障壁（成層化）が強まり、深層からの硝酸塩・リン酸塩の湧昇が妨げられるため植物プランクトンの一次生産が低下します。",
          "表層升溫強化密度分層，阻礙深水硝酸鹽與磷酸鹽湧升至透光層，使浮游植物初級生產力受限。"
        )
      },

      {
        id: "d4-3-q08",
        type: "mcq",
        ahl: false,
        difficulty: 2,
        ref: "D4.3.6",
        paper: "1A",
        stem: L(
          "Why do tropical montane species face a higher risk of extinction under climate warming than many lowland temperate species?",
          "熱帯山地の種が多くの温帯低地種よりも気候温暖化による絶滅リスクが高い理由はどれか。",
          "為何在氣候暖化下，熱帶山地物種比許多低地溫帶物種面臨更高的滅絕風險？"
        ),
        options: [
          L("Tropical montane species thrive only when ocean stratification increases.", "熱帯山地種は海洋の成層化が強まるときだけ繁栄できるから。", "熱帶山地物種只在海洋分層加劇時才能繁殖。"),
          L("Adapted to narrow elevation temperature zones, they must shift upslope until they run out of cooler mountaintop habitat while hot lowlands block poleward migration.", "狭い標高温度帯に適応しているため高所へ移動せざるを得ないが、山頂に近づくと生息面積が尽き、高温の低地が高緯度への移動も阻むから。", "牠們適應狹窄海拔溫度帶，暖化迫使牠們不斷向山頂遷移直至冷涼生境耗盡，且炎熱低地阻斷向極地擴散。"),
          L("Tropical mountains cool down faster than polar latitudes.", "熱帯の山地は極域よりも速く寒冷化しているから。", "熱帶山區比兩極更快變冷。"),
          L("Tropical montane plants cannot perform photosynthesis above 500 m elevation.", "熱帯山地植物は標高 500 m 以上で光合成できないから。", "熱帶山地植物在海拔 500 m 以上無法進行光合作用。")
        ],
        answer: 1,
        explanation: L(
          "Tropical montane species occupy narrow thermal niches and face the \"escalator to extinction\"—shrinking mountain area as they shift upslope, with nowhere colder above the peak and hot tropical lowlands preventing poleward dispersal.",
          "熱帯山地種は狭い温度ニッチをもち、温暖化で上へ追い上げられると山頂で生息地がなくなり（「絶滅へのエスカレーター」）、暑い低地に阻まれて極方向へも逃げられません。",
          "熱帶山地物種適應狹窄溫度生態位，暖化迫使牠們隨「通往滅絕的扶手電梯」上移至山頂耗盡生境，而低地高溫又阻礙向兩極遷徙。"
        )
      },

      {
        id: "d4-3-q09",
        type: "multi",
        ahl: false,
        difficulty: 2,
        ref: "D4.3.8",
        paper: "1A",
        stem: L(
          "Which strategies are effective biological approaches to long-term carbon sequestration when planned with native ecosystems? Select ALL that apply.",
          "在来生態系に配慮して実施した場合、長期的な炭素隔離 (carbon sequestration) に有効な生物学的手法をすべて選べ。",
          "若配合本地生態系統規劃，下列哪些做法屬於有效的長期生物固碳途徑？(選出所有適用者)"
        ),
        options: [
          L("Rewetting drained peat-forming wetlands to restore anaerobic acidic conditions and halt peat oxidation", "排水された泥炭湿地を再湿潤化し、嫌気・酸性環境を戻して泥炭の酸化を止めること", "為已排水泥炭濕地回水復育，重建厭氧酸性條件並阻止泥炭氧化"),
          L("Allowing degraded former woodlands to undergo natural forest regeneration", "伐採・劣化した森林地で自然の森林再生を進めること", "讓退化舊林地進行自然森林更新"),
          L("Afforestation using diverse native tree species on suitable non-peatland deforested land", "泥炭地以外の適地において多様な在来樹種による新規植林を行うこと", "在非泥炭地的合適缺林土地上栽種多樣化本地樹種"),
          L("Draining Sphagnum bogs so saprotrophic bacteria rapidly oxidise peat into CO₂", "好気性細菌が泥炭を急速に酸化して CO₂ へ変えるようミズゴケ湿原を排水すること", "抽乾泥炭蘚沼澤讓腐生細菌迅速把泥炭氧化成 CO₂")
        ],
        answer: [0, 1, 2],
        explanation: L(
          "Peatland restoration (A), forest regeneration (B) and well-sited native afforestation (C) lock carbon into biomass and peat stores. Draining bogs (D) oxygenates peat and releases massive CO₂.",
          "泥炭湿地復元 (A)・森林再生 (B)・適切な在来樹種植林 (C) が有効な炭素隔離です。湿原の排水 (D) は酸素を入れて泥炭を分解させ CO₂ を大放出させます。",
          "復育泥炭濕地 (A)、森林更新 (B) 及合適選址的本地植樹造林 (C) 均能長期封存碳；抽乾泥炭沼澤 (D) 反而引入氧氣加速分解並大量釋放 CO₂。"
        )
      },

      {
        id: "d4-3-q10",
        type: "mcq",
        ahl: true,
        difficulty: 1,
        ref: "D4.3.9",
        paper: "1A",
        stem: L(
          "What does the biological field of <strong>phenology</strong> investigate?",
          "生物学における<strong>フェノロジー (phenology)</strong> は何を研究する分野か。",
          "生物學中的<strong>物候學 (phenology)</strong> 主要研究甚麼？"
        ),
        options: [
          L("The chemical composition of Antarctic ice bubbles.", "南極の氷床気泡の化学組成。", "南極冰芯氣泡的化學成分。"),
          L("The timing of recurring seasonal biological events such as budburst, flowering, bird migration and insect emergence.", "開芽・開花・鳥の渡り・昆虫の羽化など、季節的に繰り返される生物学的イベントの時期。", "植物萌芽、開花、候鳥遷徙與昆蟲出現等週期性季節生命活動的時間規律。"),
          L("The allele frequencies of isolated island mammals.", "孤立した島の哺乳類における対立遺伝子頻度。", "孤島哺乳動物種群的等位基因頻率。"),
          L("The rate of carbonate ion dissolution in deep-sea trenches.", "深海海溝における炭酸イオンの溶解速度。", "深海海溝中碳酸根離子的溶解速率。")
        ],
        answer: 1,
        explanation: L(
          "Phenology examines the seasonal timing of biological events—such as budburst, flowering, bud set, bird migration and insect emergence—and how they respond to cues like photoperiod and temperature.",
          "フェノロジーは開芽・開花・冬芽形成・渡り・昆虫出現など生物の季節的タイミングと、光周期や温度への応答を研究します。",
          "物候學研究生物季節事件的發生時間（萌芽、開花、結芽、遷徙、昆蟲羽化等）及其對光週期和溫度的反應。"
        )
      },

      {
        id: "d4-3-q11",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "D4.3.10",
        paper: "1B",
        commandTerm: "Explain",
        marks: 5,
        data: L(
          trophicMismatchSvg("en"),
          trophicMismatchSvg("ja"),
          trophicMismatchSvg("zh")
        ),
        stem: L(
          "The graphs compare the seasonal timing of oak winter moth caterpillar abundance and great tit (<em>Parus major</em>) chick food demand in the 1980s and 2020s. (a) Calculate the shift in days for both peaks between the 1980s and 2020s (2 marks). (b) Explain how differences in environmental cues cause this trophic mismatch and outline ONE other syllabus example of phenological desynchronisation (3 marks).",
          "図は1980年代と2020年代におけるナラ上のシャクガ幼虫量とシジュウカラのヒナの餌需要の時期を比較している。(a) 両者のピークがそれぞれ何日早まったか計算せよ (2点)。(b) 環境の手がかりの違いがどのように栄養段階ミスマッチを生むか説明し、シラバスにあるもう1つの例を概説せよ (3点)。",
          "圖表對比 1980 年代與 2020 年代冬尺蛾毛蟲數量與大山雀 (<em>Parus major</em>) 雛鳥食物需求的季節時間。(a) 計算兩者高峰期在 1980 年代至 2020 年代各自提早了多少日（2 分）。(b) 解釋環境線索的差異如何引致這項營養級錯配，並概述課程中另一個物候失調例子（3 分）。"
        ),
        markscheme: [
          L("(a) Caterpillar peak shifted earlier by 16 days (from Day 138 to Day 122)", "(a) 幼虫のピークは 16日早まった (138日目 → 122日目)", "(a) 毛蟲高峰期提早了 16 日（第 138 日 → 第 122 日）"),
          L("(a) Great tit chick demand peak shifted earlier by only 4 days (from Day 140 to Day 136), widening the gap from 2 days to 14 days", "(a) ヒナ需要ピークは 4日しか早まらず (140日目 → 136日目)、ずれが 2日から 14日に拡大した", "(a) 大山雀雛鳥需求高峰僅提早 4 日（第 140 日 → 第 136 日），錯配缺口由 2 日擴大至 14 日"),
          L("(b) Spring warming advances temperature-cued oak budburst and caterpillar hatching rapidly, while photoperiod-constrained bird breeding shifts far less, leaving chicks short of peak caterpillar food", "(b) 春の温暖化により温度依存の開芽・幼虫孵化は大きく早まるが、光周期の制約を受ける鳥の繁殖は遅れ、ヒナが餌不足になる", "(b) 春暖大幅提早受溫度調控的橡樹萌芽與毛蟲孵化，而受光週期制約的鳥類繁殖提前幅度小得多，令雛鳥錯過食物高峰"),
          L("(b) Second example: Arctic mouse-ear chickweed (Cerastium arcticum) and migrating reindeer (Rangifer tarandus)", "(b) もう1つの例：北極のミミナグサ (Cerastium arcticum) と移動するトナカイ (Rangifer tarandus)", "(b) 第二個例子：北極鼠耳卷耳草與遷徙馴鹿"),
          L("(b) Warmer springs advance chickweed growth, whereas photoperiod-cued reindeer arrive after peak plant nutrient quality, lowering calf survival", "(b) 温暖化で植物の成長ピークが早まる一方、光周期で移動するトナカイは遅れて到着し、子トナカイの生存率が低下する", "(b) 暖化使卷耳草提早生長，而按光週期遷徙的馴鹿錯過嫩葉營養高峰才抵達，降低幼鹿存活率")
        ],
        modelAnswer: L(
          "(a) Between the 1980s and 2020s, the caterpillar peak shifted 16 days earlier (Day 138 to Day 122), whereas great tit chick demand shifted only 4 days earlier (Day 140 to Day 136), creating a 14-day mismatch gap. (b) Oak budburst and caterpillar development respond strongly to rising spring temperature, whereas great tit egg-laying responds partly to constant photoperiod and warms too slowly, leaving chicks hatching after peak caterpillar food has passed. Similarly, in the Arctic, warming advances nutritious growth of Arctic mouse-ear chickweed, while migrating reindeer cued by constant photoperiod arrive too late for peak forage, lowering calf survival.",
          "(a) 1980年代から2020年代に幼虫ピークは16日早まり (138日→122日)、シジュウカラのヒナ需要は4日しか早まらなかった (140日→136日) ため14日のずれが生じた。(b) ナラの開芽と幼虫の発育は春の気温上昇に敏感に早まる一方、鳥の繁殖は不変の光周期などの制約を受け遅れるためヒナの餌が不足する。同様に北極でも、温暖化でミミナグサの成長が早まる一方、光周期を頼りに移動するトナカイが遅れて到着し、子トナカイの生存率が低下する。",
          "(a) 由 1980 年代至 2020 年代，毛蟲高峰期提早 16 日（第 138 至 122 日），大山雀雛鳥需求僅提早 4 日（第 140 至 136 日），使高峰差距由 2 日擴大至 14 日。(b) 橡樹萌芽與毛蟲孵化對春季氣溫上升敏感而大幅提早，而受光週期制約的鳥類繁殖調整較慢，導致雛鳥出殼後錯過食物高峰。同樣地，北極暖化令鼠耳卷耳草提早長出高營養嫩葉，而跟隨恆定光週期遷徙的馴鹿晚到錯過最佳牧草期，降低幼鹿存活率。"
        )
      },

      {
        id: "d4-3-q12",
        type: "mcq",
        ahl: true,
        difficulty: 2,
        ref: "D4.3.10",
        paper: "1A",
        stem: L(
          "Why has climate warming caused trophic mismatch between Arctic mouse-ear chickweed (<em>Cerastium arcticum</em>) and migrating reindeer (<em>Rangifer tarandus</em>)?",
          "温暖化によって北極のミミナグサとトナカイの間に栄養段階ミスマッチが生じたのはなぜか。",
          "為何氣候暖化會在北極鼠耳卷耳草與遷徙馴鹿之間造成營養級錯配？"
        ),
        options: [
          L("Day length (photoperiod) in the Arctic has shortened by three weeks since 1980.", "1980年以降、北極の日照時間（光周期）が3週間短くなったから。", "自 1980 年以來北極日照長度縮短了三個星期。"),
          L("Warmer spring temperatures trigger earlier chickweed growth, whereas reindeer migration still follows constant photoperiod cues and arrives too late.", "春の温暖化でミミナグサの成長が早まる一方、トナカイの移動は変わらない光周期を手がかりにするため到着が遅れるから。", "春暖觸發卷耳草提早生長，而馴鹿遷徙仍跟隨恆定的光週期線索而抵達太遲。"),
          L("Reindeer now feed exclusively on oak caterpillars during winter.", "トナカイが冬にナラのシャクガ幼虫だけを食べるようになったから。", "馴鹿現今只在冬季捕食橡樹毛蟲。"),
          L("Chickweed has evolved deep woody roots unreachable under snow.", "ミミナグサが雪の下に届く深い木質の根を進化させたから。", "卷耳草演化出雪下無法觸及的木質深根。")
        ],
        answer: 1,
        explanation: L(
          "B is correct: Arctic plants respond to earlier snowmelt and warmer temperatures, while reindeer migration depends on unchanging photoperiod, causing calves to be born after peak plant nutrition.",
          "B が正解です。植物が雪解けと温度上昇で早まる一方、トナカイは不変の光周期で移動を開始するためタイミングがずれます。",
          "B 正確：北極植物隨提早融雪與升溫提早生長，而馴鹿跟隨恆定光週期啟程，致使抵達時已過植物最高營養期。"
        )
      },

      {
        id: "d4-3-q13",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "D4.3.11",
        paper: "2",
        commandTerm: "Explain",
        marks: 4,
        stem: L(
          "Explain how climate change increases the number of annual life cycles in the North American spruce bark beetle (<em>Dendroctonus rufipennis</em>) and describe the consequence for boreal/montane forests.",
          "気候変動が北米のトウヒキクイムシ (<em>Dendroctonus rufipennis</em>) の年間世代数を増やすしくみを説明し、その結果森林に何が起こるか述べよ。",
          "解釋氣候變化如何增加北美雲杉樹皮甲蟲 (<em>Dendroctonus rufipennis</em>) 每年完成的生活史代數，並描述這對森林的影響。"
        ),
        markscheme: [
          L("Insects are ectothermic, so higher spring/summer temperatures increase metabolic and developmental rates", "昆虫は変温動物であり、春夏の高気温が代謝と発育速度を早める", "昆蟲屬變溫動物，較高的春夏溫度加速其代謝與發育速率"),
          L("Longer warm seasons enable spruce bark beetles to complete 2 (or more) life cycles/generations per year instead of 1 (and mild winters boost overwinter survival)", "温暖期の長期化により年1世代から年2世代以上を完了できるようになり、暖冬で越冬生存率も上がる", "更長暖季使雲杉樹皮甲蟲每年能完成 2 代或以上而非 1 代（且暖冬提高越冬存活率）"),
          L("Exponentially larger beetle numbers overwhelm spruce trees' natural resin defences, killing huge tracts of trees", "急増した甲虫がトウヒの樹脂による防御を突破し、広大な森林が枯死する", "激增的甲蟲數量壓倒雲杉的天然樹脂防禦，殺死大面積森林樹木"),
          L("Dead dry timber increases severe wildfires and reduces photosynthesis, shifting the forest from a carbon sink toward a carbon source", "大量の枯れ木が山火事を増やし光合成も減るため、森林が炭素吸収源から排出源へ傾く", "大量枯死乾木助長嚴重山火且削弱光合吸碳，加速森林由碳匯轉向碳源")
        ],
        modelAnswer: L(
          "Because insects are ectothermic, warmer springs and longer summers accelerate egg, larval and pupal development in the spruce bark beetle—allowing populations to complete two or more life cycles in a single year instead of one (alongside higher overwinter survival in milder winters). Surging beetle numbers overwhelm spruce trees' resin defences, causing widespread tree death across North American forests and leaving dry timber that fuels intense wildfires and carbon release.",
          "昆虫は変温動物であるため、暖かく長い夏が卵・幼虫・蛹の発育速度を速め、トウヒキクイムシが年1世代ではなく年2世代以上を完了できるようになります（暖冬による越冬率上昇も加わります）。大発生した甲虫はトウヒの樹脂防御を圧倒して広大な森林を枯らし、枯れ木が山火事の燃料となって炭素放出を増幅させます。",
          "由於昆蟲為變溫動物，較暖及延長的夏季加快雲杉樹皮甲蟲卵、幼蟲與蛹的發育速度，使其每年可完成兩代或以上（加上暖冬提高越冬存活）。暴增的甲蟲數量突破雲杉的樹脂防禦，造成北美大片森林樹木枯死，留下的乾燥枯木更助長猛烈山火與碳釋放。"
        )
      },

      {
        id: "d4-3-q14",
        type: "mcq",
        ahl: true,
        difficulty: 2,
        ref: "D4.3.12",
        paper: "1A",
        stem: L(
          "In Finland, the proportion of reddish-brown tawny owls (<em>Strix aluco</em>) increased significantly over recent decades compared with pale grey owls. Which evolutionary explanation accounts for this change?",
          "近年フィンランドで淡灰色のモリフクロウに比べて褐色型の割合が有意に増加した現象を最もよく説明する進化的理由はどれか。",
          "近數十年來芬蘭紅棕色灰林鴞 (<em>Strix aluco</em>) 的比例相比淺灰色型顯著上升，哪項演化解釋最準確？"
        ),
        options: [
          L("Milder, snow-free winters reduce camouflage of pale grey owls and raise survival and reproductive fitness of genetically brown owls.", "雪の少ない暖冬により灰色型の迷彩効果が薄れ、遺伝的に褐色型の個体の生存率と繁殖成功が高まったから。", "少雪暖冬削弱淺灰色型的偽裝優勢，並提高遺傳棕色型個體的存活與繁殖適應度。"),
          L("Warmer air causes individual adult grey owls to mutate their feather pigments into brown.", "暖かい空気が成鳥の灰色個体の色素を突然変異させて茶色に変えるから。", "暖空氣使成年灰色貓頭鷹羽毛色素直接突變為棕色。"),
          L("Brown owls migrate to the Arctic every summer to feed on reindeer calves.", "褐色型だけが毎夏北極へ渡ってトナカイの子を捕食するから。", "棕色型每逢夏季飛往北極捕食馴鹿幼鹿。"),
          L("Both morphs have identical survival, and the shift is solely an acquired behavioural preference.", "両型の生存率はまったく同じであり、後天的な行動変化にすぎないから。", "兩種體色型存活率完全相同，轉變純屬後天行為偏好。")
        ],
        answer: 0,
        explanation: L(
          "A is correct: feather colour morph is heritable. As climate warming reduces winter snow cover, pale grey owls lose their winter camouflage/thermoregulatory advantage while brown owls survive better and leave more offspring—raising brown morph frequency across generations.",
          "A が正解です。羽色は遺伝性形質であり、温暖化による積雪減少という選択圧のもとで褐色型が高い適応度を示し、世代を経て集団内の頻度が増えました。",
          "A 正確：羽色多態性屬可遺傳性狀；氣候暖化減少冬季積雪，使棕色型存活與繁殖適應度高於灰色型，跨世代推高棕色型等位基因頻率。"
        )
      },

      {
        id: "d4-3-q15",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "D4.3.12",
        paper: "1B",
        commandTerm: "Deduce",
        marks: 5,
        data: L(
          tawnyOwlSvg("en"),
          tawnyOwlSvg("ja"),
          tawnyOwlSvg("zh")
        ),
        stem: L(
          "The graph shows mean winter snow depth and the percentage of brown-morph tawny owls in a Finnish study population from 1980 to 2010. (a) State the relationship between winter snow depth and brown morph percentage, quoting values for 1980 and 2010 (2 marks). (b) Deduce how climate change acted as a selection pressure to alter gene-pool allele frequencies in this owl population (3 marks).",
          "グラフは1980〜2010年のフィンランドの調査個体群における冬の平均積雪深と褐色型モリフクロウの割合 (%) を示している。(a) 1980年と2010年の数値を引用して両者の関係を述べよ (2点)。(b) 気候変動がどのように選択圧として働き、このフクロウ個体群の遺伝子プール内対立遺伝子頻度を変えたか推論せよ (3点)。",
          "圖表顯示 1980 至 2010 年間芬蘭研究種群的冬季平均積雪深度與棕色型灰林鴞百分率。(a) 引用 1980 年與 2010 年數值，寫出冬季積雪深度與棕色型比例的關係（2 分）。(b) 推論氣候變化如何充當選擇壓力改變該貓頭鷹種群基因庫中的等位基因頻率（3 分）。"
        ),
        markscheme: [
          L("(a) Negative relationship/correlation: as mean winter snow depth falls, brown morph frequency increases", "(a) 負の相関関係：冬の平均積雪深が減少するにつれて褐色型の割合が増加する", "(a) 負相關關係：隨冬季平均積雪深度下降，棕色型比例上升"),
          L("(a) Accurate paired data quote: snow depth fell from 46 cm in 1980 to 20 cm in 2010 while brown morph frequency doubled from 28% to 56%", "(a) 数値の引用：積雪深は 46 cm（1980年）から 20 cm（2010年）へ減少し、褐色型割合は 28% から 56% へ倍増した", "(a) 引述對應數據：積雪深由 1980 年 46 cm 降至 2010 年 20 cm，同時棕色型比例由 28% 倍增至 56%"),
          L("(b) Feather colour morph is a heritable genetic trait (brown dominant, grey recessive)", "(b) 羽色は遺伝性の形質である（褐色型が顕性・灰色型が潜性）", "(b) 羽色型為可遺傳基因性狀（棕色顯性、灰色隱性）"),
          L("(b) Shallower snow / milder winters reduce survival of pale grey morphs (less snow camouflage / higher predation or lower winter fitness) and favour survival of brown morphs", "(b) 積雪減少と暖冬により灰色型の保護色優位が失われて生存率が下がり、褐色型の冬の生存・適応度が上がる", "(b) 較淺積雪與暖冬降低淺灰色型的存活（失去雪地偽裝優勢），並有利棕色型存活"),
          L("(b) Surviving brown owls reproduce more and pass brown alleles to offspring, increasing the brown allele frequency in the gene pool across generations (evolution by natural selection)", "(b) 生き残った褐色型が多く繁殖して対立遺伝子を子に伝え、世代を超えて遺伝子プールの褐色対立遺伝子頻度が上昇した", "(b) 存活的棕色型個體繁殖更多並把棕色等位基因傳給後代，跨世代提高基因庫中的棕色等位基因頻率")
        ],
        modelAnswer: L(
          "(a) There is a clear negative correlation: between 1980 and 2010, mean winter snow depth fell from 46 cm to 20 cm while the proportion of brown-morph owls doubled from 28% to 56%. (b) Because tawny owl colour morph is heritable (brown dominant over recessive grey), milder, less snowy winters acted as a directional selection pressure. With dark tree trunks and little snow background, grey owls lost their camouflage advantage while brown owls survived winter at higher rates and passed the brown allele to more offspring—shifting allele frequencies in the gene pool over generations.",
          "(a) 負の相関が見られ、1980年から2010年にかけて冬の平均積雪深が 46 cm から 20 cm へ下がったのに対し、褐色型の割合は 28% から 56% へ倍増した。(b) モリフクロウの体色は遺伝性であるため、少雪の暖冬は強い方向性選択圧として働いた。雪のない暗い林内では灰色型の保護色効果が失われる一方、褐色型が冬を生き延びてより多くの子を残し、世代を経て遺伝子プールの褐色対立遺伝子頻度が上昇した。",
          "(a) 兩者呈明顯負相關：1980 至 2010 年間冬季平均積雪深由 46 cm 降至 20 cm，而棕色型比例則由 28% 翻倍至 56%。(b) 由於灰林鴞體色屬可遺傳性狀（棕色對隱性灰色為顯性），少雪暖冬構成定向選擇壓力：在缺少白雪的深色森林樹幹背景下，灰色型失去偽裝優勢，棕色型有較高越冬存活率並產下更多後代，令基因庫中的棕色等位基因頻率跨世代上升。"
        )
      },

      {
        id: "d4-3-q16",
        type: "short",
        ahl: false,
        difficulty: 3,
        ref: "D4.3.2–8",
        paper: "2",
        commandTerm: "Discuss",
        marks: 6,
        stem: L(
          "Discuss how positive feedback cycles accelerate ecosystem disruption during global warming, and evaluate the strengths and limitations of afforestation and peatland restoration in slowing this trend.",
          "地球温暖化において正のフィードバック循環が生態系の崩壊をどのように加速するかを論じ、この傾向を抑える上で新規植林と泥炭湿地復元の長所と限界を評価せよ。",
          "討論全球暖化中正反饋循環如何加速生態系統崩潰，並評估植樹造林與泥炭濕地復育在減緩這趨勢上的優勢與局限。"
        ),
        markscheme: [
          L("Positive feedback amplifies initial warming (e.g. melting ice lowers albedo absorbing more solar heat; thawing permafrost releases CH₄ and CO₂; wildfires oxidise forest/peat carbon; warmer oceans dissolve less CO₂; warmer air holds more water vapour)", "正のフィードバックの例を2つ以上具体的に説明：氷融解によるアルベド低下、永久凍土からの CH₄・CO₂ 放出、山火事の炭素放出、海洋 CO₂ 溶解度低下、水蒸気増加", "具體說明至少兩項正反饋：融冰降低反照率吸熱、凍土釋放 CH₄／CO₂、山火釋碳、海洋 CO₂ 溶解度降、暖空氣含更多水氣"),
          L("Amplified warming pushes ecosystems past tipping points (e.g. boreal forest sink-to-source flip, coral bleaching/acidification collapse, polar ice loss)", "増幅された温暖化が亜寒帯林の排出源化、サンゴ礁白化・崩壊、極地氷喪失などの転換点を超えさせる", "放大暖化把生態系統推過臨界點（如北方林由碳匯翻為碳源、珊瑚白化／酸化崩潰、極地失冰）"),
          L("Afforestation strength: captures atmospheric CO₂ into growing wood biomass and soil when native species are planted on appropriate deforested land", "新規植林の長所：適地に在来樹種を植えれば木材と土壌へ CO₂ を固定できる", "植樹造林優勢：在合適無林地栽種本地樹種可把大氣 CO₂ 固定於木材與土壤中"),
          L("Afforestation limitation: monoculture exotics or planting on natural grasslands/peatlands destroys biodiversity and can release soil carbon; trees take decades to mature and remain vulnerable to wildfires", "新規植林の限界：外来単一植林や草原・泥炭地への植林は生物多様性と土壌炭素を損ない、成長に数十年かかり山火事で再放出される危険がある", "植樹造林局限：在天然草原或泥炭地栽種外來單一樹種會破壞多樣性並釋出土壤碳，且樹林需數十年成長又易受山火燒毀"),
          L("Peatland restoration strength: rewetting drained bogs restores anaerobic acidic conditions locking carbon away for millennia (far longer than tree lifespans)", "泥炭湿地復元の長所：再湿潤化で嫌気・酸性条件が戻り、樹木よりはるかに長い数千年単位で炭素を封じ込められる", "泥炭濕地復育優勢：回水重建厭氧酸性條件，能比樹木更持久（達數千年）地封存碳並阻止氧化釋碳"),
          L("Balanced conclusion: sequestration helps draw down CO₂ but cannot substitute for rapidly cutting fossil fuel combustion", "結論のバランス：炭素隔離は有効だが、化石燃料燃焼の削減そのものの代替にはならない", "均衡結論：生物固碳能輔助吸收大氣 CO₂，但不能替代大幅削減化石燃料燃燒")
        ],
        modelAnswer: L(
          "Positive feedback loops accelerate global warming exponentially: melting snow and sea ice lower surface albedo so more sunlight is absorbed; thawing permafrost emits CH₄ and CO₂; wildfires oxidise forest carbon; warmer oceans absorb less CO₂; and warmer air holds more water vapour. Together these push ecosystems like boreal taiga (sink to source) and coral reefs past tipping points. Native afforestation and forest regeneration recapture CO₂ into woody biomass, but take decades, fail if planted as monocultures on natural grasslands or peatlands, and remain vulnerable to wildfires. Restoring peat-forming wetlands by blocking drainage ditches restores anaerobic, acidic conditions that halt rapid peat oxidation and lock away carbon for millennia. However, biological sequestration alone has limited land area and cannot replace deep cuts in fossil fuel emissions.",
          "氷雪融解によるアルベド低下、永久凍土からの CH₄・CO₂ 放出、山火事、海洋の CO₂ 溶解度低下、水蒸気増加といった正のフィードバックは温暖化を加速させ、亜寒帯林の炭素排出源化やサンゴ礁崩壊などの転換点をもたらします。在来種による新規植林や森林再生は CO₂ を吸収しますが、成熟に時間がかかり、草原や泥炭地への誤った植林や山火事リスクという限界があります。泥炭湿地の再湿潤化は嫌気・酸性環境を取り戻し数千年規模で炭素を固定できる優れた手法ですが、化石燃料排出削減の代替にはならず、両者の併用が不可欠です。",
          "冰雪融化降低反照率、永久凍土釋放 CH₄ 與 CO₂、山火釋碳、海水吸碳減少及暖空氣容納更多水氣等正反饋循環不斷放大升溫，把北方針葉林（由匯轉源）和珊瑚礁推向崩潰臨界點。適當選址的本地植樹造林與森林更新能把大氣 CO₂ 固定於木材與土壤，但需數十年見效、面臨山火再釋碳風險，且若誤植於天然草原或泥炭地反而損害多樣性。復育泥炭濕地透過回水重建厭氧酸性環境，把碳封存達數千年且能阻止排乾泥炭氧化；但受土地面積限制，生物固碳必須配合大幅削減化石燃料排放方能有效減緩暖化。"
        )
      }
    ]
  });
})();
