/* D4.2 Stability and change — IB Biology (first assessment 2025). SL & HL (D4.2.1–11 SL; D4.2.12–15 AHL). */
(function () {
  var L = function (en, ja, zh) { return { en: en, ja: ja, zh: zh }; };

  function msyCurveSvg(lang) {
    var T = {
      aria: {
        en: "Sustainable yield curve plotting annual sustainable harvest rate against population size from 0 to carrying capacity K, peaking at maximum sustainable yield (MSY) at 0.5 K",
        ja: "個体群サイズ（0 から環境収容力 K）に対する持続可能漁獲・収穫量の曲線。0.5 K 付近で最大持続収量 (MSY) の頂点に達する",
        zh: "可持續產量曲線，顯示種群大小由 0 至環境承載力 K 對應的年可持續收穫率，在 0.5 K 附近達到最大可持續產量 (MSY) 峰值"
      },
      title: {
        en: "Maximum sustainable yield (MSY) vs population size",
        ja: "個体群サイズと最大持続収量 (MSY)",
        zh: "最大可持續產量 (MSY) 與種群大小的關係"
      },
      xAxis: { en: "Population size (fraction of carrying capacity K)", ja: "個体群サイズ（環境収容力 K に対する割合）", zh: "種群大小（佔環境承載力 K 的比例）" },
      yAxis: { en: "Annual regeneration / sustainable yield", ja: "年間再生産量・持続可能収量", zh: "每年再生長／可持續產量" },
      msy: { en: "MSY peak (~0.5 K)", ja: "MSY ピーク (約 0.5 K)", zh: "MSY 峰值 (約 0.5 K)" },
      over: { en: "Overharvested zone", ja: "過剰漁獲・過剰採取域", zh: "過度捕撈／採伐區" },
      over2: { en: "(high collapse risk)", ja: "（崩壊リスク大）", zh: "（崩潰風險高）" },
      under: { en: "Under-harvested zone", ja: "余裕のある安定域", zh: "穩定餘裕區" },
      under2: { en: "(safe buffer)", ja: "（安全域）", zh: "（安全緩衝）" }
    };
    var tx = function (k) { return T[k][lang] || T[k].en; };
    /* Quadratic surplus curve: n in [0..1], yield = 4*n*(1-n) -> [0..1]. x = 62 + n*420, y = 186 - yield*136 */
    var X = function (n) { return (62 + n * 420).toFixed(1); };
    var Y = function (yl) { return (186 - yl * 136).toFixed(1); };
    var pts = [];
    for (var i = 0; i <= 40; i++) {
      var n = i / 40;
      pts.push(X(n) + "," + Y(4 * n * (1 - n)));
    }
    var ticks = [
      { n: 0, lbl: "0" },
      { n: 0.25, lbl: "0.25 K" },
      { n: 0.5, lbl: "0.5 K" },
      { n: 0.75, lbl: "0.75 K" },
      { n: 1.0, lbl: "K" }
    ];
    var grid = "";
    ticks.forEach(function (t) {
      grid += '<line x1="' + X(t.n) + '" y1="36" x2="' + X(t.n) + '" y2="186" stroke="var(--line,#d3dae5)" stroke-width="0.8" stroke-dasharray="2 3"/>';
      grid += '<text x="' + X(t.n) + '" y="201" font-size="10" text-anchor="middle" fill="var(--ink,#101826)">' + t.lbl + '</text>';
    });
    return '<figure><svg viewBox="0 0 540 232" width="100%" role="img" aria-label="' + tx("aria") + '" style="max-width:540px;font-family:var(--font-body,sans-serif)">' +
      '<rect x="62" y="36" width="210" height="150" fill="var(--bad,#b93227)" fill-opacity="0.08"/>' +
      '<rect x="272" y="36" width="210" height="150" fill="var(--good,#14724a)" fill-opacity="0.08"/>' +
      grid +
      '<line x1="62" y1="186" x2="492" y2="186" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      '<line x1="62" y1="36" x2="62" y2="186" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      '<line x1="272" y1="50" x2="272" y2="186" stroke="var(--accent,#0a6c7d)" stroke-width="1.4" stroke-dasharray="4 3"/>' +
      '<polyline fill="none" stroke="var(--accent,#0a6c7d)" stroke-width="3" stroke-linejoin="round" points="' + pts.join(" ") + '"/>' +
      '<circle cx="272" cy="50" r="4.2" fill="var(--accent,#0a6c7d)"/>' +
      '<text x="272" y="39" font-size="10" font-weight="700" text-anchor="middle" fill="var(--accent-ink,#075363)">' + tx("msy") + '</text>' +
      '<text x="158" y="132" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--bad,#b93227)">' + tx("over") + '</text>' +
      '<text x="158" y="145" font-size="9" text-anchor="middle" fill="var(--bad,#b93227)">' + tx("over2") + '</text>' +
      '<text x="386" y="132" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--good,#14724a)">' + tx("under") + '</text>' +
      '<text x="386" y="145" font-size="9" text-anchor="middle" fill="var(--good,#14724a)">' + tx("under2") + '</text>' +
      '<text x="272" y="16" font-size="11.5" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">' + tx("title") + '</text>' +
      '<text x="272" y="220" font-size="10.5" text-anchor="middle" fill="var(--ink,#101826)">' + tx("xAxis") + '</text>' +
      '<text x="20" y="111" font-size="10.5" text-anchor="middle" fill="var(--ink,#101826)" transform="rotate(-90 20 111)">' + tx("yAxis") + '</text>' +
      '</svg><figcaption>' + tx("aria") + '.</figcaption></figure>';
  }

  function eutrophicationBodSvg(lang) {
    var T = {
      aria: {
        en: "Aligned graphs showing biochemical oxygen demand (BOD) surging and dissolved oxygen (DO) dropping into hypoxia downstream of fertiliser leaching into a river",
        ja: "肥料の溶脱流入地点より下流で生物化学的酸素要求量 (BOD) が急増し、溶存酸素 (DO) が急減して貧酸素状態になる様子を示す連動グラフ",
        zh: "上下對齊圖表顯示肥料淋溶流入河流下游後，生化需氧量 (BOD) 急升及溶解氧 (DO) 驟降進入缺氧狀態的變化"
      },
      title: {
        en: "River BOD and dissolved oxygen (DO) downstream of fertiliser leaching",
        ja: "肥料の溶脱流入点より下流の BOD と溶存酸素 (DO)",
        zh: "肥料淋溶流入後下游河段的 BOD 與溶解氧 (DO) 變化"
      },
      bodY: { en: "BOD / mg dm⁻³", ja: "BOD / mg dm⁻³", zh: "BOD / mg dm⁻³" },
      doY: { en: "Dissolved O₂ / mg dm⁻³", ja: "溶存酸素 / mg dm⁻³", zh: "溶解氧 / mg dm⁻³" },
      xAxis: { en: "Distance downstream from leaching entry / km", ja: "流入地点からの下流距離 / km", zh: "距淋溶流入點下游距離 / km" },
      entry: { en: "Nitrate & phosphate entry (0 km)", ja: "硝酸・リン酸塩流入 (0 km)", zh: "硝酸鹽與磷酸鹽流入 (0 km)" },
      hypoxia: { en: "Hypoxia zone (< 3 mg dm⁻³): fish die-off", ja: "貧酸素帯 (< 3 mg dm⁻³)：魚類死滅", zh: "缺氧帶 (< 3 mg dm⁻³)：魚類大量死亡" },
      recovery: { en: "Downstream recovery", ja: "下流での回復", zh: "下游逐漸恢復" }
    };
    var tx = function (k) { return T[k][lang] || T[k].en; };
    /* Distance d from -5 to 35 km (span 40 km): x = 68 + ((d+5)/40)*456 -> [68..524] */
    var X = function (d) { return (68 + ((d + 5) / 40) * 456).toFixed(1); };
    /* Top panel (BOD 0..30): y = 114 - (bod/30)*80 -> [34..114] */
    var Yb = function (b) { return (114 - (b / 30) * 80).toFixed(1); };
    /* Bottom panel (DO 0..10): y = 224 - (do/10)*84 -> [140..224] */
    var Yd = function (o) { return (224 - (o / 10) * 84).toFixed(1); };

    var bodPts = [[-5, 2], [0, 2], [2, 18], [5, 27], [10, 20], [15, 11], [20, 6], [25, 3.5], [30, 2.5], [35, 2]];
    var doPts = [[-5, 9.2], [0, 9.0], [2, 5.2], [5, 2.0], [10, 1.6], [15, 3.4], [20, 5.8], [25, 7.6], [30, 8.6], [35, 9.0]];
    var toStr = function (pts, yFn) { return pts.map(function (p) { return X(p[0]) + "," + yFn(p[1]); }).join(" "); };

    var grid = "";
    [-5, 0, 5, 10, 15, 20, 25, 30, 35].forEach(function (d) {
      grid += '<line x1="' + X(d) + '" y1="34" x2="' + X(d) + '" y2="224" stroke="var(--line,#d3dae5)" stroke-width="0.7" stroke-dasharray="2 3"/>';
      grid += '<text x="' + X(d) + '" y="238" font-size="9.5" text-anchor="middle" fill="var(--muted,#566376)">' + d + '</text>';
    });
    [0, 10, 20, 30].forEach(function (b) {
      grid += '<line x1="68" y1="' + Yb(b) + '" x2="524" y2="' + Yb(b) + '" stroke="var(--line,#d3dae5)" stroke-width="0.8"/>';
      grid += '<text x="61" y="' + (Number(Yb(b)) + 3.5) + '" font-size="9.5" text-anchor="end" fill="var(--muted,#566376)">' + b + '</text>';
    });
    [0, 3, 6, 9].forEach(function (o) {
      grid += '<line x1="68" y1="' + Yd(o) + '" x2="524" y2="' + Yd(o) + '" stroke="var(--line,#d3dae5)" stroke-width="0.8"/>';
      grid += '<text x="61" y="' + (Number(Yd(o)) + 3.5) + '" font-size="9.5" text-anchor="end" fill="var(--muted,#566376)">' + o + '</text>';
    });

    return '<figure><svg viewBox="0 0 560 264" width="100%" role="img" aria-label="' + tx("aria") + '" style="max-width:560px;font-family:var(--font-body,sans-serif)">' +
      '<rect x="68" y="34" width="456" height="80" fill="var(--surface-2,#edf1f6)" fill-opacity="0.4"/>' +
      '<rect x="68" y="140" width="456" height="84" fill="var(--surface-2,#edf1f6)" fill-opacity="0.4"/>' +
      '<rect x="68" y="' + Yd(3) + '" width="456" height="' + (224 - Number(Yd(3))).toFixed(1) + '" fill="var(--bad,#b93227)" fill-opacity="0.12"/>' +
      grid +
      '<line x1="' + X(0) + '" y1="34" x2="' + X(0) + '" y2="224" stroke="var(--warn,#8a5200)" stroke-width="1.6" stroke-dasharray="4 3"/>' +
      '<line x1="68" y1="114" x2="524" y2="114" stroke="var(--ink,#101826)" stroke-width="1.4"/>' +
      '<line x1="68" y1="34" x2="68" y2="114" stroke="var(--ink,#101826)" stroke-width="1.4"/>' +
      '<line x1="68" y1="224" x2="524" y2="224" stroke="var(--ink,#101826)" stroke-width="1.4"/>' +
      '<line x1="68" y1="140" x2="68" y2="224" stroke="var(--ink,#101826)" stroke-width="1.4"/>' +
      '<polyline fill="none" stroke="var(--theme-d,#9c4808)" stroke-width="2.6" stroke-linejoin="round" points="' + toStr(bodPts, Yb) + '"/>' +
      '<polyline fill="none" stroke="var(--accent,#0a6c7d)" stroke-width="2.6" stroke-linejoin="round" points="' + toStr(doPts, Yd) + '"/>' +
      '<text x="' + (Number(X(0)) + 6) + '" y="46" font-size="9" font-weight="700" fill="var(--warn,#8a5200)">' + tx("entry") + '</text>' +
      '<text x="' + X(24) + '" y="214" font-size="9" font-weight="700" text-anchor="middle" fill="var(--bad,#b93227)">' + tx("hypoxia") + '</text>' +
      '<text x="' + X(29) + '" y="160" font-size="9" font-weight="700" text-anchor="middle" fill="var(--good,#14724a)">' + tx("recovery") + '</text>' +
      '<text x="296" y="16" font-size="11.5" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">' + tx("title") + '</text>' +
      '<text x="296" y="255" font-size="10.5" text-anchor="middle" fill="var(--ink,#101826)">' + tx("xAxis") + '</text>' +
      '<text x="18" y="74" font-size="9.5" text-anchor="middle" fill="var(--theme-d,#9c4808)" font-weight="700" transform="rotate(-90 18 74)">' + tx("bodY") + '</text>' +
      '<text x="18" y="182" font-size="9.5" text-anchor="middle" fill="var(--accent-ink,#075363)" font-weight="700" transform="rotate(-90 18 182)">' + tx("doY") + '</text>' +
      '</svg><figcaption>' + tx("aria") + '.</figcaption></figure>';
  }

  IB.registerTopic({
    id: "D4.2",
    slug: "d4-2",
    theme: "D",
    level: 4,
    ahlOnly: false,
    title: L("Stability and change", "安定性と変化", "穩定性與變化"),
    guidingQuestions: [
      L("What features of ecosystems allow stability over unlimited time periods?",
        "生態系が際限のない長期間にわたって安定性を保つことができるのはどのような特徴によるか。",
        "生態系統的哪些特徵使其能夠在無限長的時間內保持穩定？"),
      L("What changes caused by humans threaten the stability of ecosystems?",
        "人間が引き起こすどのような変化が生態系の安定性を脅かしているか。",
        "人類引起的哪些變化威脅生態系統的穩定性？")
    ],
    summary: L(
      "Natural ecosystems can maintain stability over centuries when continuous energy enters, decomposers recycle nutrients efficiently, biodiversity provides complex food webs and abiotic conditions stay within tolerance limits. Human pressures—including Amazon deforestation past a rainfall tipping point, overharvesting above maximum sustainable yield, fertiliser-driven eutrophication, biomagnification of mercury and DDT, and ocean plastic pollution—can destabilise ecosystems, whereas rewilding restores self-sustaining processes. At Higher Level, you also examine biotic and abiotic triggers of ecological succession, five directional trends during primary succession, cyclical succession, and human-arrested plagioclimax communities.",
      "自然の生態系は、継続的なエネルギー供給、分解者による効率的な栄養塩の循環、高い生物多様性と複雑な食物網、そして耐性範囲内の非生物的環境がそろえば、何世紀にもわたり安定性を維持できます。一方、降雨の転換点を超えるアマゾン森林伐採、最大持続収量を超える乱獲、肥料による富栄養化、水銀や DDT の生物濃縮、海洋プラスチック汚染は安定性を脅かし、再野生化 (rewilding) は自律的な回復を促します。上級レベル (AHL) ではさらに、生態遷移の生物的・非生物的要因、一次遷移の5つの変化傾向、周期的遷移、そして人間活動による停止遷移相 (極相阻害) を学びます。",
      "當生態系統具備持續能量輸入、分解者高效循環養分、高生物多樣性與複雜食物網，以及處於耐受範圍內的非生物條件時，便可長時期保持穩定。然而，跨越降雨臨界點的亞馬遜毀林、超過最大可持續產量的過度採捕、肥料導致的富營養化、汞與 DDT 的生物放大作用及海洋塑膠污染均會破壞穩定性；相反，再野化則能重建自我維持的生態過程。在高級程度 (AHL)，同學還會學習生態演替的生物與非生物觸發因素、初生演替的五項趨勢、週期性演替，以及人類活動造成的偏途頂級群落。"
    ),

    sections: [
      {
        ref: "D4.2.1–2",
        ahl: false,
        heading: L("Ecosystem stability and its four requirements", "生態系の安定性とそれを支える4つの要件", "生態系統穩定性及其四項要件"),
        body: L(
          "<p><strong>Stability as a property of natural ecosystems (D4.2.1):</strong> undisturbed natural ecosystems—such as ancient tropical rainforests, boreal taiga or coral reefs—can persist in a self-regulating state over thousands of years. Ecological stability combines two complementary properties:</p>" +
          "<ul><li><strong>Resistance:</strong> the ability to withstand a disturbance (such as a storm, drought or pest outbreak) without shifting markedly away from its normal structure.</li>" +
          "<li><strong>Resilience:</strong> the ability to recover and return toward the original structure and function after a disturbance has occurred.</li></ul>" +
          "<p><strong>Requirements for ecosystem stability (D4.2.2):</strong> an ecosystem remains stable indefinitely only when four interdependent foundations are met:</p>" +
          "<ol><li><strong>Continuous energy supply:</strong> uninterrupted light energy from the Sun (or chemical energy in vents) captured by autotrophs to replace heat continuously lost through respiration.</li>" +
          "<li><strong>Efficient nutrient recycling:</strong> saprotrophs and detritivores mineralising dead organic matter and faeces so finite elements (C, N, P, K, Ca) remain available to producers.</li>" +
          "<li><strong>High genetic and species diversity and food-web complexity:</strong> diverse gene pools, varied producers and redundant trophic links buffer population fluctuations—if one prey or pollinator declines, alternative species fill the role.</li>" +
          "<li><strong>Abiotic and climatic conditions within tolerance ranges:</strong> temperature, rainfall, soil pH and salinity staying within the physiological tolerance limits of the community's keystone and dominant species.</li></ol>",
          "<p><strong>自然生態系の性質としての安定性 (D4.2.1)：</strong>原生熱帯雨林やタイガ・サンゴ礁のような自然生態系は、数千年もの長期間にわたり自己調節しながら存続できます。安定性は次の2つの性質からなります。</p>" +
          "<ul><li><strong>抵抗性 (resistance)：</strong>嵐・干ばつ・病害などの撹乱を受けても大きく崩れずに耐える力。</li>" +
          "<li><strong>回復力 (resilience)：</strong>撹乱を受けた後、もとの構造や機能へ戻る力。</li></ul>" +
          "<p><strong>生態系が安定性を保つ4つの要件 (D4.2.2)：</strong>生態系が際限のない長期間にわたり安定であり続けるには、次の4条件が満たされる必要があります。</p>" +
          "<ol><li><strong>継続的なエネルギー供給：</strong>呼吸で常に熱として失われるエネルギーを補うため、太陽光（熱水噴出孔では化学エネルギー）が独立栄養生物によって絶えず取り込まれること。</li>" +
          "<li><strong>効率的な栄養塩の循環：</strong>腐生生物やデトリタス食者が死骸や糞を無機物に分解し、有限の元素（C・N・P など）を生産者が再利用できること。</li>" +
          "<li><strong>高い遺伝的多様性・種多様性と複雑な食物網：</strong>多様な遺伝子と多くの種・代替の摂食経路があるため、ある種が減っても他の種が機能を補えること。</li>" +
          "<li><strong>耐性範囲内の非生物的・気候的条件：</strong>温度・降水量・pH・塩分濃度が主要種の生理的耐性範囲に収まっていること。</li></ol>",
          "<p><strong>生態系統作為自然系統的穩定性 (D4.2.1)：</strong>未受破壞的自然生態系統（例如古老熱帶雨林、北方針葉林或珊瑚礁）能維持自我調節狀態延續數千年。生態穩定性包含兩個互補特質：</p>" +
          "<ul><li><strong>抵抗力 (resistance)：</strong>面對乾旱、風暴或蟲害等干擾時仍能維持原有結構而不劇變的能力。</li>" +
          "<li><strong>恢復力 (resilience)：</strong>受干擾後能重新恢復至原有結構與功能的能力。</li></ul>" +
          "<p><strong>維持生態系統穩定的四項要件 (D4.2.2)：</strong>生態系統要長期保持穩定，必須具備以下四項基礎：</p>" +
          "<ol><li><strong>持續能量供應：</strong>陽光（或深海熱液的化學能）持續經自養生物進入系統，補充呼吸作用不斷散失的熱能。</li>" +
          "<li><strong>高效養分循環：</strong>腐生生物與食碎屑動物把死去有機物和糞便礦化，令有限的化學元素（C、N、P 等）不斷重返生產者。</li>" +
          "<li><strong>高遺傳與物種多樣性及複雜食物網：</strong>豐富的基因庫、物種與多重攝食路徑提供緩衝——當某獵物或傳粉者減少時，替代物種能填補其角色。</li>" +
          "<li><strong>處於耐受範圍內的非生物／氣候條件：</strong>溫度、降雨量、土壤 pH 與鹽度維持在關鍵及優勢物種的生理耐受限度之內。</li></ol>"
        )
      },

      {
        ref: "D4.2.3–4",
        ahl: false,
        deeperTitle: L("Go deeper: Tipping points & mesocosm experimental design", "もっと深く：転換点フィードバックとメソコスム実験設計", "深入探討：亞馬遜臨界點反饋與生態球實驗設計"),
        deeper: L(
          "<p><strong>1. Why the Amazon rainforest tipping point is self-reinforcing:</strong></p>" +
          "<ol><li>Healthy rainforest trees transpire enormous volumes of water vapour through leaf stomata, generating regional clouds and roughly half of the Amazon basin's own rainfall.</li>" +
          "<li>Clearing forest for cattle pasture and soya reduces canopy leaf area → transpiration drops → regional rainfall decreases and dry seasons lengthen.</li>" +
          "<li>Drier forest litter catches fire much more easily during droughts, killing thin-barked rainforest trees that are not fire-adapted.</li>" +
          "<li>Past a critical threshold (~20–25% basin deforestation combined with climate warming), positive feedback locks in drying and recurrent fires, flipping wet closed-canopy rainforest irreversibly into dry grassy <strong>savanna</strong>.</li></ol>" +
          "<p><strong>2. Checklist for designing a valid sealed mesocosm (D4.2.4):</strong></p>" +
          "<ul><li><strong>Must include:</strong> living autotrophs (mosses, ferns or aquatic <em>Elodea</em>), saprotrophic bacteria/fungi in soil or pond sediment, water, mineral nutrients, air space, and steady indirect light.</li>" +
          "<li><strong>Why sealed to matter but open to energy:</strong> light enters for photosynthesis and respiratory heat escapes, while carbon, water and oxygen recycle internally.</li>" +
          "<li><strong>Key limitation:</strong> small jar volume excludes large herbivores, apex predators and migrating species, so natural food-web complexity and long-distance nutrient/seed dispersal cannot be replicated.</li></ul>",
          "<p><strong>1. アマゾン熱帯雨林の転換点が自己増幅するしくみ：</strong></p>" +
          "<ol><li>健全な熱帯雨林は気孔からの蒸散によって大量の水蒸気を大気へ供給し、地域降雨の約半分を自ら生み出している。</li>" +
          "<li>牧場や農地への伐採で葉面積が減ると蒸散量が低下し、降水量が減って乾季が長引く。</li>" +
          "<li>乾燥した林床では山火事が起きやすくなり、耐火性のない熱帯雨林樹種が枯死する。</li>" +
          "<li>臨界値（伐採率約 20〜25% と温暖化の複合など）を超えると正のフィードバックが固定化し、湿潤な森林から乾燥した<strong>サバンナ</strong>へ不可逆的に移行する。</li></ol>" +
          "<p><strong>2. 密閉メソコスム設計のチェックリスト (D4.2.4)：</strong></p>" +
          "<ul><li><strong>必須要素：</strong>独立栄養生物（コケ・シダ・水草）、土壌や底泥中の腐生細菌・菌類、水、無機養分、空気層、安定した間接光。</li>" +
          "<li><strong>物質の閉鎖系・エネルギーの開放系：</strong>光が入り熱が出る一方、炭素・水・酸素は内部で循環する。</li>" +
          "<li><strong>主な限界：</strong>容器が小さいため大型草食動物・上位捕食者・移動性種を含められず、現実の食物網や広域分散は再現できない。</li></ul>",
          "<p><strong>1. 為何亞馬遜雨林臨界點具自我強化正反饋：</strong></p>" +
          "<ol><li>茂密雨林樹木透過氣孔蒸騰海量水氣，形成區域雲層並製造亞馬遜盆地約一半的降雨量。</li>" +
          "<li>砍伐森林改作牧場或農田令總葉面積大減，蒸騰隨之下降，導致降雨減少及旱季延長。</li>" +
          "<li>更乾燥的林下枯葉在旱季更易引發山火，燒死缺乏耐火樹皮的雨林喬木。</li>" +
          "<li>一旦跨越臨界閾值（約 20–25% 砍伐率加上氣候暖化），正反饋鎖定乾旱與頻繁火災，把鬱閉濕潤雨林不可逆轉地轉變為乾燥疏林<strong>草原 (savanna)</strong>。</li></ol>" +
          "<p><strong>2. 設計有效密封生態球 (mesocosm) 的核對清單 (D4.2.4)：</strong></p>" +
          "<ul><li><strong>必需組分：</strong>活的自養生物（苔蘚、蕨類或水草）、土壤或底泥中的腐生細菌／真菌、水分、礦物質、空氣空間及穩定散射光照。</li>" +
          "<li><strong>對物質封閉、對能量開放：</strong>光能進入供光合作用、呼吸熱能散出，而碳、水與氧在容器內不斷循環。</li>" +
          "<li><strong>關鍵局限：</strong>體積狹小無法容納大型草食動物、頂級捕食者或遷徙物種，不能完全重現野外複雜食物網。</li></ul>"
        ),
        heading: L("Tipping points (Amazon rainforest) and mesocosm models", "転換点（アマゾン熱帯雨林）とメソコスムによるモデル化", "生態臨界點（亞馬遜雨林）與生態球模型"),
        body: L(
          "<p><strong>Amazon rainforest deforestation as a tipping point (D4.2.3):</strong> an ecosystem <strong>tipping point</strong> is a critical threshold where further disturbance triggers self-reinforcing positive feedback, shifting the ecosystem rapidly—and often irreversibly—into a completely different stable state.</p>" +
          "<p>The Amazon rainforest generates roughly half of its own rainfall through <strong>transpiration</strong> from billions of tree leaves. Extensive deforestation for cattle ranching, logging and agriculture shrinks the forest canopy, decreasing transpiration and reducing regional rainfall. Longer dry seasons stress remaining trees and increase severe <strong>wildfires</strong>, killing still more forest. Once deforestation passes a tipping point, the closed wet rainforest risks collapsing irreversibly into dry, fire-prone <strong>savanna</strong>—releasing vast stores of carbon and accelerating global warming.</p>" +
          "<p><strong>Mesocosms as simplified ecosystem models (D4.2.4):</strong> a <strong>mesocosm</strong> is a small, sealed or semi-enclosed experimental model (such as a glass terrarium or sealed aquatic jar) used to investigate how changing variables (temperature, light intensity, added nutrients, or species removal) affect ecosystem stability without harming natural habitats.</p>" +
          "<ul><li><strong>Essential contents:</strong> autotrophs (oxygen and organic carbon production), saprotrophs (nutrient recycling), water, substrate/minerals and continuous light energy (closed to matter, open to energy).</li>" +
          "<li><strong>Strengths:</strong> tight variable control, ethical testing of pollutants or warming, and easy replication.</li>" +
          "<li><strong>Limitations:</strong> small spatial scale excludes large herbivores, apex predators and migratory organisms, simplifies food webs, and introduces artificial container wall effects.</li></ul>",
          "<p><strong>アマゾン熱帯雨林の森林伐採と転換点 (D4.2.3)：</strong>生態系の<strong>転換点 (tipping point)</strong> とは、一定の閾値を超えると自己増幅的な正のフィードバックが働き、生態系が急速かつしばしば不可逆的に別の安定状態へ移行してしまう臨界点のことです。</p>" +
          "<p>アマゾン熱帯雨林は、無数の葉からの<strong>蒸散 (transpiration)</strong> によって自らの降雨の約半分をつくり出しています。放牧地や農地開発・伐採による大規模な森林減少は蒸散を減らし、地域全体の降雨量を低下させます。乾燥化が進むと山火事が増え、さらに多くの樹木が失われます。この転換点を超えると、湿潤な熱帯雨林が乾燥した<strong>サバンナ</strong>へと不可逆的に変化し、莫大な炭素放出も招きます。</p>" +
          "<p><strong>メソコスムによるモデル化 (D4.2.4)：</strong><strong>メソコスム (mesocosm)</strong> とは、ガラス瓶や密閉水槽などの小規模な閉鎖・半閉鎖実験系であり、自然生態系を傷つけずに温度・光・栄養塩・種の有無などの変数が安定性に与える影響を調べるモデルです。</p>" +
          "<ul><li><strong>必要な構成要素：</strong>独立栄養生物、腐生生物（分解者）、水、無機基質、継続的な光エネルギー（物質は閉じ、エネルギーは開いている）。</li>" +
          "<li><strong>長所：</strong>変数の厳密な制御、倫理的な汚染実験、反復実験が可能。</li>" +
          "<li><strong>限界：</strong>小規模なため大型消費者や回遊・移動種を入れられず、食物網が単純化される。</li></ul>",
          "<p><strong>亞馬遜雨林毀林作為生態臨界點 (D4.2.3)：</strong><strong>臨界點 (tipping point)</strong> 是指超越某一關鍵閾值後，自我強化的正反饋迅速將生態系統推向截然不同且往往不可逆轉狀態的門檻。</p>" +
          "<p>亞馬遜雨林透過數十億片樹葉的<strong>蒸騰作用 (transpiration)</strong> 自行製造盆地約一半降雨量。大規模伐木及砍伐開墾牧場與農地減少了樹冠蒸騰，令區域降雨下降及旱季加長。林區變得更乾燥且頻繁爆發<strong>山火</strong>，進一步燒毀森林。一旦跨越臨界點，濕潤雨林便會不可逆轉地退化為乾燥多火的<strong>熱帶草原 (savanna)</strong>，同時釋放巨量碳儲量。</p>" +
          "<p><strong>利用生態球模型研究穩定性 (D4.2.4)：</strong><strong>生態球／微型受控生態系統 (mesocosm)</strong> 是密封或半封閉的小型實驗生態系統（例如密封玻璃生態瓶或水生實驗缸），用於在受控條件下測試溫度、光照、養分或物種變動對穩定性的影響。</p>" +
          "<ul><li><strong>必需成分：</strong>自養生物（固碳並釋氧）、腐生生物（循環養分）、水分、礦物基質及持續光能（對物質封閉、對能量開放）。</li>" +
          "<li><strong>優勢：</strong>容易控制單一變量、符合研究倫理且可多次重複。</li>" +
          "<li><strong>局限：</strong>空間極小，無法納入大型動物、頂級捕食者或遷徙物種，食物網大幅簡化且受容器邊壁效應影響。</li></ul>"
        )
      },

      {
        ref: "D4.2.5",
        ahl: false,
        heading: L("Keystone species and community stability", "キーストーン種と生態系の安定性", "關鍵物種與生態系統穩定性"),
        body: L(
          "<p>Not all species exert equal influence over ecosystem structure. A <strong>keystone species</strong> is a species that has a <strong>disproportionately large stabilising effect</strong> on community structure and biodiversity relative to its own abundance or total biomass.</p>" +
          "<p>Removing a keystone species often triggers a dramatic <strong>trophic cascade</strong> that collapses habitats:</p>" +
          "<ul><li><strong>Sea otters (<em>Enhydra lutris</em>) in North Pacific kelp forests:</strong> sea otters prey heavily on sea urchins. When otters are hunted out, sea urchin populations explode and overgraze giant kelp holdfasts, transforming rich three-dimensional kelp forests into barren rock deserts (\"urchin barrens\") devoid of fish and invertebrates.</li>" +
          "<li><strong>Grey wolves (<em>Canis lupus</em>) in Yellowstone:</strong> reintroducing wolves curtailed excessive elk browsing along riverbanks, allowing willows and aspens to regenerate, stabilising river channels and restoring habitats for beavers, songbirds and aquatic insects.</li></ul>",
          "<p>生態系内のすべての種が同じ強さの影響力をもつわけではありません。<strong>キーストーン種 (keystone species)</strong> とは、自身の個体数やバイオマスの少なさに対して<strong>不釣り合いなほど大きく</strong>、群集構造と多様性を安定させる働きをもつ種です。</p>" +
          "<p>キーストーン種が失われると、連鎖的な<strong>栄養カスケード (trophic cascade)</strong> によって生態系が崩壊することがあります。</p>" +
          "<ul><li><strong>北太平洋のケルプ（コンブ）林におけるラッコ (<em>Enhydra lutris</em>)：</strong>ラッコはウニを捕食して数を抑えています。ラッコが減少するとウニが爆発的に増えてコンブを食べ尽くし、豊かな海藻林が「磯焼け（ウニ焼け）」の荒地に変わります。</li>" +
          "<li><strong>イエローストーン国立公園のタイリクオオカミ：</strong>オオカミの再導入によりエルクの川辺での過剰な摂食が抑えられ、ヤナギやポプラが回復し、川岸の安定化とビーバーや鳥類の回復につながりました。</li></ul>",
          "<p>群落中並非每個物種對結構的影響力都相同。<strong>關鍵物種 (keystone species)</strong> 是指相對於其自身數量或總生物量而言，對維持群落結構與生物多樣性具有<strong>不成比例巨大穩定作用</strong>的物種。</p>" +
          "<p>一旦移除關鍵物種，往往引發劇烈的<strong>營養級聯效應</strong>，令整個生境崩潰：</p>" +
          "<ul><li><strong>北太平洋海藻林中的海獺 (<em>Enhydra lutris</em>)：</strong>海獺大量捕食海膽。若海獺被捕殺消失，海膽數量暴增並啃光巨藻附著基，令原本立體繁茂的海藻林退化成魚類和無脊椎動物稀少的「海膽荒漠」。</li>" +
          "<li><strong>黃石公園的灰狼 (<em>Canis lupus</em>)：</strong>重新引入灰狼後抑制了馬鹿在河岸過度啃食，使柳樹與山楊得以再生，穩定河岸並恢復河狸及鳴禽的棲息地。</li></ul>"
        ),
        examTip: L(
          "Never define a keystone species simply as \"an important or abundant predator\". Emphasise its disproportionately large stabilising role relative to its biomass/abundance, and name a specific example such as sea otters controlling sea urchins.",
          "キーストーン種を単に「重要な捕食者」と書くだけでは不十分です。「バイオマスや個体数の割合に比べて不釣り合いなほど大きな安定化作用をもつ」点を書き、ラッコとウニ・コンブ林の例を挙げましょう。",
          "切勿只寫關鍵物種是「重要或常見的捕食者」；必須強調其影響力「相對於自身數量或生物量不成比例地巨大」，並舉出海獺控制海膽以保護海藻林等具名例子。"
        )
      },

      {
        ref: "D4.2.6–7",
        ahl: false,
        heading: L("Sustainable harvesting (MSY) and agricultural threats", "持続可能な資源利用 (MSY) と農業の持続性への脅威", "資源可持續採捕 (MSY) 與不可持續農業的威脅"),
        body: L(
          "<p><strong>Sustainable resource harvesting (D4.2.6):</strong> harvesting a wild biological population is sustainable only if the <strong>rate of harvest is less than or equal to (≤) the rate of regeneration</strong> by growth and reproduction. The <strong>maximum sustainable yield (MSY)</strong> is the largest annual catch or yield that can be removed indefinitely without shrinking the stock—occurring where population growth rate is fastest, typically near <strong>half the carrying capacity (0.5 <em>K</em>)</strong>.</p>" +
          msyCurveSvg("en") +
          "<p>You must know one marine fish and one terrestrial plant example:</p>" +
          "<ul><li><strong>Marine fish — Atlantic cod (<em>Gadus morhua</em>):</strong> industrial bottom trawling off Newfoundland exceeded MSY for decades, driving population collapse and a fishing moratorium in 1992. Sustainable fisheries enforce catch quotas below MSY, minimum net mesh sizes to let juveniles breed, and protected spawning zones.</li>" +
          "<li><strong>Terrestrial plant — Brazil nut (<em>Bertholletia excelsa</em>) &amp; sustainable timber/bamboo:</strong> Brazil nuts are gathered sustainably from fallen fruits in intact Amazon forests without felling trees, leaving enough seeds for natural regeneration; similarly, selective rotational timber or bamboo harvesting removes only mature stems below regrowth rate while preserving roots and canopy structure.</li></ul>" +
          "<p><strong>Factors threatening agricultural sustainability (D4.2.7):</strong> modern intensive farming often degrades long-term ecosystem stability through five linked pressures:</p>" +
          "<ul><li><strong>Soil erosion:</strong> ploughing and leaving bare soil between harvests exposes fertile topsoil to wind and rain wash.</li>" +
          "<li><strong>Nutrient leaching:</strong> rainwater washes soluble nitrates and phosphates below crop roots into groundwater and rivers.</li>" +
          "<li><strong>Reliance on synthetic agrochemicals:</strong> heavy fertiliser, herbicide and pesticide use harms non-target pollinators, mycorrhizae and soil microbes.</li>" +
          "<li><strong>High fossil-fuel carbon footprint:</strong> industrial nitrogen fixation (Haber–Bosch), diesel machinery and transport emit large greenhouse gas totals.</li>" +
          "<li><strong>Monoculture vulnerability:</strong> planting genetically uniform single crops depletes specific minerals and invites catastrophic pest or disease outbreaks.</li></ul><p><strong>Soil conservation practices:</strong> contour ploughing, cover crops, crop rotation, reduced tillage and adding organic compost cut topsoil erosion and nutrient leaching.</p>",
          "<p><strong>持続可能な資源収穫と最大持続収量 (MSY, D4.2.6)：</strong>生物資源の利用が持続可能であるためには、<strong>収穫速度が成長・繁殖による再生産速度以下 (≤)</strong> でなければなりません。<strong>最大持続収量 (MSY)</strong> とは、資源量を減らさずに毎年取り続けられる最大の収穫量であり、一般に個体群成長速度が最大になる<strong>環境収容力の約半分 (0.5 <em>K</em>)</strong> の水準で得られます。</p>" +
          msyCurveSvg("ja") +
          "<p>海産魚類1種と陸上植物1種の例を押さえましょう。</p>" +
          "<ul><li><strong>海産魚類 — タイセイヨウダラ (Atlantic cod, <em>Gadus morhua</em>)：</strong>ニューファンドランド沖での底引き網漁が何十年も MSY を超えて続き、1992年に資源崩壊と禁漁措置を招きました。持続的管理には漁獲枠、幼魚を逃がす網目規制、産卵保護区が必要です。</li>" +
          "<li><strong>陸上植物 — ブラジルナッツ (<em>Bertholletia excelsa</em>) または持続的木材・竹の伐採：</strong>ブラジルナッツは木を伐らずに落下した果実から収穫し、次の実生用の種子を残すことで森林と収入を両立します。竹や選択的林業も成長速度以下の間伐によって森林構造を保ちます。</li></ul>" +
          "<p><strong>農業の持続可能性を脅かす要因 (D4.2.7)：</strong>集約的農業は次の5つの問題を通じて生態系の安定性を脅かします。</p>" +
          "<ul><li><strong>土壌浸食：</strong>耕起や裸地化により肥沃な表土が風雨で流出する。</li>" +
          "<li><strong>養分の溶脱 (leaching)：</strong>水溶性の硝酸塩やリン酸塩が雨で根域から河川へ流れ出す。</li>" +
          "<li><strong>合成農薬・化学肥料への依存：</strong>授粉昆虫・菌根菌・土壌微生物などの非標的生物を傷つける。</li>" +
          "<li><strong>高い炭素フットプリント：</strong>肥料製造や機械・輸送での大量の化石燃料消費。</li>" +
          "<li><strong>モノカルチャー（単一栽培）の脆弱性：</strong>遺伝的に均一な作物は特定の養分を枯渇させ、病害虫の大発生を招きやすい。</li></ul><p><strong>土壌保全の実践：</strong>等高線耕作・被覆作物・輪作・減耕起栽培・有機堆肥の投入は表土浸食と養分溶脱を抑えます。</p>",
          "<p><strong>可持續資源採捕與最大可持續產量 (MSY, D4.2.6)：</strong>野生生物資源只有當<strong>採捕速率少於或等於 (≤) 自然再生長與繁殖速率</strong>時才屬可持續。<strong>最大可持續產量 (MSY)</strong> 是指在不導致種群衰退前提下每年能永續獲取的最大產量，通常位於種群增長最快的位置——約<strong>環境承載力的一半 (0.5 <em>K</em>)</strong>。</p>" +
          msyCurveSvg("zh") +
          "<p>必須掌握一種海魚及一種陸生植物例子：</p>" +
          "<ul><li><strong>海魚 — 大西洋鱈魚 (<em>Gadus morhua</em>)：</strong>紐芬蘭漁場長期拖網捕撈超越 MSY，導致 1992 年魚群崩潰並全面禁漁。可持續漁業須設低於 MSY 的捕撈配額、放大網目放走幼魚並設立產卵保護區。</li>" +
          "<li><strong>陸生植物 — 巴西堅果 (<em>Bertholletia excelsa</em>) 與可持續竹材／林業：</strong>巴西堅果在完整亞馬遜雨林中收集天然落果而不砍伐母樹，並保留足夠種子作自然更新；同樣地，竹材或輪伐林業只按低於再生長的速率採伐成熟莖幹，保護根系與林冠。</li></ul>" +
          "<p><strong>威脅農業可持續性的因素 (D4.2.7)：</strong>集約化農業常透過以下五種途徑削弱生態系統穩定性：</p>" +
          "<ul><li><strong>土壤侵蝕：</strong>反覆耕翻及農地裸露令肥沃表土被風雨沖刷流失。</li>" +
          "<li><strong>養分淋溶 (leaching)：</strong>雨水把可溶性硝酸鹽與磷酸鹽沖離作物根區並帶入水體。</li>" +
          "<li><strong>過度依賴人工農化品：</strong>化肥、除草劑與殺蟲劑損害非目標傳粉昆蟲、菌根及土壤微生物。</li>" +
          "<li><strong>高化石燃料碳足跡：</strong>合成氨肥、農機燃料及長途運輸釋放大量溫室氣體。</li>" +
          "<li><strong>單一耕作 (monoculture) 脆弱性：</strong>遺傳單一作物耗盡特定礦物質，且在病蟲害爆發時極易全田受災。</li></ul><p><strong>水土保持實踐：</strong>等高耕作、覆蓋作物、輪作、少耕免耕及施用有機堆肥可顯著減少表土侵蝕與養分淋溶。</p>"
        )
      },

      {
        ref: "D4.2.8–10",
        ahl: false,
        widget: "ecosystem-stability",
        widgetOptions: { tab: 0 },
        deeperTitle: L("Go deeper: BOD–DO curves & quantitative biomagnification", "もっと深く：BOD–DO 曲線と生物濃縮の定量計算", "深入探討：BOD—DO 曲線與生物放大定量分析"),
        deeper: L(
          "<p><strong>1. Interpreting a river BOD–DO sag curve (D4.2.8):</strong></p>" +
          "<ul><li><strong>Biochemical oxygen demand (BOD)</strong> measures the mass of dissolved oxygen consumed by aerobic microorganisms decomposing organic matter in a water sample over a set period (typically 5 days at 20 °C).</li>" +
          "<li>When excess nitrates/phosphates trigger an algal bloom, the dead algae and dead submerged plants supply vast food for aerobic saprotrophic bacteria → <strong>BOD spikes sharply</strong> while <strong>dissolved oxygen (DO) plummets</strong> (an oxygen sag curve).</li>" +
          "<li>Further downstream, once dead organic matter is mineralised and water mixes with air, BOD falls and DO gradually recovers.</li></ul>" +
          "<p><strong>2. Why biomagnification multiplies toxin concentrations up food chains (D4.2.9):</strong></p>" +
          "<table><tr><th>Trophic level</th><th>Biomass required per step</th><th>Total persistent DDT retained</th><th>DDT concentration / ppm</th></tr>" +
          "<tr><td>1. Phytoplankton</td><td>1 000 kg</td><td>40 mg</td><td><strong>0.04 ppm</strong></td></tr>" +
          "<tr><td>2. Zooplankton</td><td>100 kg (10% retained)</td><td>~35 mg</td><td><strong>0.35 ppm</strong></td></tr>" +
          "<tr><td>3. Small fish</td><td>10 kg (10% retained)</td><td>~30 mg</td><td><strong>3.0 ppm</strong></td></tr>" +
          "<tr><td>4. Osprey (apex bird)</td><td>1 kg (10% retained)</td><td>~25 mg</td><td><strong>25.0 ppm</strong></td></tr></table>" +
          "<p>Because ~90% of biomass is respired away at each trophic transfer while lipid-soluble, non-biodegradable DDT stays locked in body fat, toxin mass gets concentrated into a 10× smaller biomass at each step—reaching toxic levels in apex predators.</p>",
          "<p><strong>1. 河川の BOD–DO（酸素垂下）曲線の読み取り (D4.2.8)：</strong></p>" +
          "<ul><li><strong>生物化学的酸素要求量 (BOD)</strong> とは、水中の有機物を好気性微生物が分解する際（通常 20 °C で 5 日間）に消費する溶存酸素の量である。</li>" +
          "<li>富栄養化で大量発生した藻類と枯れた沈水植物が腐生細菌の餌になると、<strong>BOD が急上昇</strong>し、<strong>溶存酸素 (DO) が急落</strong>して魚類が窒息死する。</li>" +
          "<li>さらに下流では有機物が分解し終わり空気との混合も進むため、BOD が下がり DO が回復する。</li></ul>" +
          "<p><strong>2. 食物連鎖の上位ほど生物濃縮で濃度が跳ね上がる理由 (D4.2.9)：</strong></p>" +
          "<table><tr><th>栄養段階</th><th>各段階のバイオマス</th><th>体内に残る難分解性 DDT 総量</th><th>DDT 濃度 / ppm</th></tr>" +
          "<tr><td>1. 植物プランクトン</td><td>1 000 kg</td><td>40 mg</td><td><strong>0.04 ppm</strong></td></tr>" +
          "<tr><td>2. 動物プランクトン</td><td>100 kg（約10%）</td><td>約 35 mg</td><td><strong>0.35 ppm</strong></td></tr>" +
          "<tr><td>3. 小型魚</td><td>10 kg（約10%）</td><td>約 30 mg</td><td><strong>3.0 ppm</strong></td></tr>" +
          "<tr><td>4. ミサゴ（上位捕食鳥）</td><td>1 kg（約10%）</td><td>約 25 mg</td><td><strong>25.0 ppm</strong></td></tr></table>" +
          "<p>各段階でバイオマスの約 90% は呼吸や排出で失われる一方、脂溶性で分解されにくい DDT は脂肪組織に残留するため、より少ない上位バイオマスに濃縮されて高濃度に達する。</p>",
          "<p><strong>1. 解讀河流 BOD–DO 下垂曲線 (D4.2.8)：</strong></p>" +
          "<ul><li><strong>生化需氧量 (BOD)</strong> 量度水樣中需氧微生物分解有機物（通常在 20 °C 下 5 天）所消耗的溶解氧質量。</li>" +
          "<li>當肥料淋溶引發藻華，死亡的藻類與水底植物為需氧腐生細菌提供大量食物 → <strong>BOD 急升</strong>，而<strong>溶解氧 (DO) 急劇下垂</strong>造成缺氧死魚。</li>" +
          "<li>到達更遠下游後，隨有機物耗盡及流水再充氧，BOD 回落而 DO 逐步恢復。</li></ul>" +
          "<p><strong>2. 為何難分解毒素沿食物鏈顯著生物放大 (D4.2.9)：</strong></p>" +
          "<table><tr><th>營養級</th><th>每級累積生物量</th><th>體內保留的持久性 DDT 總量</th><th>DDT 濃度 / ppm</th></tr>" +
          "<tr><td>1. 浮游植物</td><td>1 000 kg</td><td>40 mg</td><td><strong>0.04 ppm</strong></td></tr>" +
          "<tr><td>2. 浮游動物</td><td>100 kg（保留約 10%）</td><td>約 35 mg</td><td><strong>0.35 ppm</strong></td></tr>" +
          "<tr><td>3. 小型魚類</td><td>10 kg（保留約 10%）</td><td>約 30 mg</td><td><strong>3.0 ppm</strong></td></tr>" +
          "<tr><td>4. 鶚（頂級猛禽）</td><td>1 kg（保留約 10%）</td><td>約 25 mg</td><td><strong>25.0 ppm</strong></td></tr></table>" +
          "<p>由於每一營養級約 90% 生物量經呼吸與排泄散失，而脂溶性且無法生物降解的 DDT 則滯留於脂肪組織中，毒素總量被濃縮到越來越小的上位生物量裏，毒害頂級捕食者。</p>"
        ),
        heading: L("Eutrophication, biomagnification and marine plastic pollution", "富栄養化・生物濃縮・海洋プラスチック汚染", "富營養化、生物放大與海洋塑膠污染"),
        body: L(
          "<p><strong>Eutrophication due to leaching (D4.2.8):</strong> excess nitrate (NO<sub>3</sub><sup>−</sup>) and phosphate (PO<sub>4</sub><sup>3−</sup>) fertilisers leach from agricultural soils into freshwater lakes and coastal seas, triggering a damaging chain reaction:</p>" +
          "<ol><li><strong>Algal bloom:</strong> abundant nitrate and phosphate fuel explosive reproduction of surface algae, turning water turbid green.</li>" +
          "<li><strong>Light blocked:</strong> the dense surface algal mat blocks sunlight from reaching submerged aquatic plants (macrophytes), which die.</li>" +
          "<li><strong>Bacterial decomposition:</strong> algae also exhaust nutrients and die; saprotrophic aerobic bacteria multiply rapidly to decompose the massive load of dead organic matter.</li>" +
          "<li><strong>High BOD &amp; hypoxia:</strong> surging aerobic bacterial respiration drives <strong>biochemical oxygen demand (BOD)</strong> steeply upward, stripping dissolved oxygen (O<sub>2</sub>) from the water (<strong>hypoxia / anoxia</strong>) and suffocating fish and invertebrates.</li></ol>" +
          eutrophicationBodSvg("en") +
          "<p><strong>Biomagnification of mercury and DDT (D4.2.9):</strong> distinguish carefully between <strong>bioaccumulation</strong> (accumulation of a persistent pollutant inside a <em>single organism</em> over its lifetime faster than it can be broken down or excreted) and <strong>biomagnification</strong> (progressive increase in pollutant concentration per unit mass at <em>higher trophic levels</em> of a food chain).</p>" +
          "<ul><li><strong>Mercury (methylmercury):</strong> released from coal burning and industrial waste; converts in aquatic sediments to fat- and protein-binding methylmercury, magnifying from plankton → small fish → large predatory fish (e.g. tuna) → seabirds and humans, causing severe neurological damage.</li>" +
          "<li><strong>DDT:</strong> a persistent lipophilic insecticide stored in adipose tissue; magnifies up aquatic and terrestrial food chains into top predatory birds (e.g. ospreys, bald eagles, peregrine falcons), where high DDT levels disrupt calcium deposition in oviducts, causing <strong>thin, fragile eggshells</strong> that crack during incubation.</li></ul>" +
          "<p><strong>Macroplastic and microplastic pollution (D4.2.10):</strong> synthetic plastics resist bacterial biodegradation and persist in oceans for centuries:</p>" +
          "<ul><li><strong>Macroplastics</strong> (bags, bottles, discarded fishing nets): entangle seals, seabirds and sea turtles (causing drowning or limb injury) and cause starvation when ingested (e.g. turtles mistaking plastic bags for jellyfish, filling the stomach with indigestible plastic).</li>" +
          "<li><strong>Microplastics</strong> (&lt; 5 mm fragments from weathering of larger plastics, synthetic clothing fibres, and microbeads): ingested by filter-feeding mussels, barnacles and zooplankton, reducing nutrient absorption and transferring plastic particles—plus toxic hydrophobic pollutants adsorbed onto their surfaces—up marine food chains.</li></ul>" +
          "<p>Explore Tab 1 of the interactive simulator below to investigate tipping points, eutrophication, biomagnification and sustainable harvesting.</p>",
          "<p><strong>溶脱による富栄養化 (D4.2.8)：</strong>農地から余剰の硝酸塩 (NO<sub>3</sub><sup>−</sup>) やリン酸塩 (PO<sub>4</sub><sup>3−</sup>) が河川や湖・沿岸海域に流れ込むと、次の連鎖反応が起こります。</p>" +
          "<ol><li><strong>アオコ・赤潮（藻類の異常増殖）：</strong>過剰な栄養塩により表層の藻類が爆発的に増える。</li>" +
          "<li><strong>光の遮断：</strong>密な藻類の層が太陽光を遮り、水底の沈水植物が光合成できずに枯死する。</li>" +
          "<li><strong>好気性細菌による分解：</strong>栄養を使い果たして死んだ藻類や水草を、腐生性の好気性細菌が急速に増殖しながら分解する。</li>" +
          "<li><strong>BOD の急増と貧酸素化：</strong>細菌の好気呼吸で<strong>生物化学的酸素要求量 (BOD)</strong> が跳ね上がり、溶存酸素が欠乏（<strong>貧酸素状態／無酸素状態</strong>）して魚類や水生無脊椎動物が大量死する。</li></ol>" +
          eutrophicationBodSvg("ja") +
          "<p><strong>水銀と DDT の生物濃縮 (D4.2.9)：</strong><strong>生物蓄積 (bioaccumulation)</strong>（分解・排出より速く1個体の体内に汚染物質が蓄積すること）と<strong>生物濃縮 (biomagnification)</strong>（食物連鎖の栄養段階が上がるにつれて単位重量あたりの汚染物質濃度が急増すること）を区別しましょう。</p>" +
          "<ul><li><strong>水銀（メチル水銀）：</strong>石炭燃焼や工場排水から流入し、プランクトン → 小魚 → 大型捕食魚（マグロなど）→ 魚食鳥類・ヒトへと濃縮され、深刻な神経障害を起こします。</li>" +
          "<li><strong>DDT：</strong>脂溶性で分解されにくい殺虫剤で脂肪組織に蓄積し、ミサゴ・ハクトウワシ・ハヤブサなどの上位猛禽類で高濃度になってカルシウム沈着を阻害し、<strong>卵殻が薄く割れやすく</strong>なることで繁殖を失敗させました。</li></ul>" +
          "<p><strong>マクロプラスチックとマイクロプラスチック汚染 (D4.2.10)：</strong>プラスチックは微生物による生分解を受けにくく何世紀も海に残ります。</p>" +
          "<ul><li><strong>マクロプラスチック</strong>（レジ袋・ボトル・漁網）：アザラシや海鳥・ウミガメに絡まって溺死や負傷を招き、クラゲと誤食された袋は消化管を詰まらせて餓死させます。</li>" +
          "<li><strong>マイクロプラスチック</strong>（5 mm 未満の破片や合成繊維）：ろ過摂食動物や動物プランクトンに取り込まれて摂食効率を下げ、表面に吸着した疎水性有害化学物質ごと食物連鎖へ入り込みます。</li></ul>" +
          "<p>下のインタラクティブ（タブ1）で転換点・富栄養化・生物濃縮・MSY を比較して確認しましょう。</p>",
          "<p><strong>肥料淋溶導致的富營養化 (D4.2.8)：</strong>農田過量的硝酸鹽 (NO<sub>3</sub><sup>−</sup>) 與磷酸鹽 (PO<sub>4</sub><sup>3−</sup>) 隨雨水淋溶進入湖泊或沿岸海域後，引發連鎖生態災難：</p>" +
          "<ol><li><strong>藻華爆發：</strong>充足養分推動表層藻類呈幾何級數暴增，水體變渾濁。</li>" +
          "<li><strong>遮斷陽光：</strong>厚密藻層阻擋陽光射入水底，令沉水大型水生植物因無法光合作用而死亡。</li>" +
          "<li><strong>需氧細菌分解：</strong>藻類耗盡養分後亦大量死亡；腐生需氧細菌急速繁殖以分解大量死去有機物。</li>" +
          "<li><strong>BOD 飆升與缺氧：</strong>細菌劇烈的需氧呼吸令<strong>生化需氧量 (BOD)</strong> 大幅上升，耗盡水中溶解氧（引致<strong>低氧／缺氧</strong>），令魚類及無脊椎動物窒息死亡。</li></ol>" +
          eutrophicationBodSvg("zh") +
          "<p><strong>汞與 DDT 的生物放大 (D4.2.9)：</strong>須分清<strong>生物累積 (bioaccumulation)</strong>（難分解物質在<em>單一個體</em>一生中累積速率高於排出／分解速率）與<strong>生物放大 (biomagnification)</strong>（污染物濃度沿食物鏈<em>逐級攀升</em>）。</p>" +
          "<ul><li><strong>汞（甲基汞）：</strong>源自燃煤及工業排放，經浮游生物 → 小魚 → 大型掠食魚類（如吞拿魚）→ 猛禽與人類體內逐級濃縮，損害中樞神經系統。</li>" +
          "<li><strong>DDT：</strong>脂溶性持久殺蟲劑，積聚於脂肪組織並放大至鶚、白頭海雕與遊隼等頂級猛禽體內，干擾輸卵管鈣沉積，引致<strong>蛋殼變薄易碎</strong>而孵蛋失敗。</li></ul>" +
          "<p><strong>大型塑膠與微塑膠污染 (D4.2.10)：</strong>合成塑膠難以被微生物降解，可在海洋存留數百年：</p>" +
          "<ul><li><strong>大型塑膠</strong>（膠袋、膠樽、廢棄漁網）：纏繞海豹、海鳥與海龜導致淹死或受傷；海龜誤把膠袋當成水母吞食後堵塞消化道並因假飽足而餓死。</li>" +
          "<li><strong>微塑膠</strong>（小於 5 mm 的破碎塑膠及人造纖維）：被濾食性雙殼類及浮游動物吞入，阻礙養分攝取，並把表面吸附的疏水性毒物帶入海洋食物鏈。</li></ul>" +
          "<p>使用下方互動模擬器的第 1 個分頁，探索生態臨界點、富營養化、生物放大與可持續產量。</p>"
        )
      },

      {
        ref: "D4.2.11",
        ahl: false,
        heading: L("Ecosystem restoration by rewilding: Hinewai Reserve", "再野生化 (rewilding) による生態系再生：ヒネワイ保護区", "再野化生態修復：新西蘭希內懷保護區"),
        body: L(
          "<p><strong>Rewilding</strong> restores natural, self-sustaining ecosystem processes and biodiversity by stepping back from intensive human management—halting livestock grazing, burning and mowing, reconnecting fragmented habitats, and allowing natural regeneration or reintroducing missing native species (such as apex predators or seed dispersers).</p>" +
          "<p><strong>Required case study — Hinewai Reserve, Banks Peninsula (New Zealand):</strong></p>" +
          "<ul><li>In 1987, degraded sheep and cattle farmland on Banks Peninsula (mostly cleared of native forest and overrun with introduced European <strong>gorse</strong>, <em>Ulex europaeus</em>) was purchased for ecological restoration under manager Hugh Wilson.</li>" +
          "<li>Rather than clearing gorse with expensive herbicides and planting saplings manually, managers adopted <strong>minimal-interference rewilding</strong>: they removed sheep, cattle and feral goats and controlled invasive possums, then let nature take over.</li>" +
          "<li><strong>Gorse as a nurse canopy:</strong> fast-growing gorse stabilised eroded slopes, fixed soil nitrogen through root nodules, and sheltered shade-tolerant native seedlings (such as kanuka and southern beech) underneath from wind, frost and desiccation.</li>" +
          "<li>Within ~20–30 years, taller native forest trees grew straight through the gorse and <strong>shaded out the shade-intolerant gorse</strong>, restoring self-sustaining native broadleaf/podocarp rainforest, clear perennial streams, and native birds!</li></ul>",
          "<p><strong>再野生化 (rewilding)</strong> とは、放牧・火入れ・除草などの人為的管理を止め、分断された生息地をつなぎ、必要に応じて本来の頂点捕食者や種子散布者を再導入することで、生態系の自律的な回復力と生物多様性を取り戻す保全手法です。</p>" +
          "<p><strong>必須事例 — ニュージーランド・バンクス半島のヒネワイ保護区 (Hinewai Reserve)：</strong></p>" +
          "<ul><li>1987年、原生林が伐採されて荒廃した牧草地（外来種のハリエニシダ gorse <em>Ulex europaeus</em> が繁茂していた）を保護区として確保し、ヒュー・ウィルソンのもとで再生が始まりました。</li>" +
          "<li>除草剤でハリエニシダを刈り払って人手で植林するのではなく、ヒツジ・ウシ・野生化ヤギを排除して最小限の干渉で自然に任せる<strong>再野生化</strong>を選びました。</li>" +
          "<li><strong>保育樹冠 (nurse canopy) としてのハリエニシダ：</strong>成長の速いハリエニシダが土壌浸食を防ぎ、根粒で窒素を固定し、その下で風・霜・乾燥から耐陰性の在来樹種の実生を守りました。</li>" +
          "<li>20〜30年後、より背が高く育った在来樹木が上空を覆うと、<strong>陽樹であるハリエニシダは日陰になって自然に枯死・置換</strong>され、豊かな原生林・清流・在来鳥類が再生しました。</li></ul>",
          "<p><strong>再野化 (rewilding)</strong> 透過停止放牧、火燒或除草等高強度人為干預、重新連接破碎生境，並容許自然演替或重新引入流失的本地物種（如頂級捕食者或種子散播者），讓生態系統恢復自我維持的過程。</p>" +
          "<p><strong>必修個案研究 — 新西蘭班克斯半島希內懷保護區 (Hinewai Reserve)：</strong></p>" +
          "<ul><li>1987 年，由休·威爾遜管理的保護區購入一片原本被砍伐作牧羊及牧牛場、並長滿外來歐洲<strong>荊豆 (gorse, <em>Ulex europaeus</em>)</strong> 的退化土地。</li>" +
          "<li>管理方沒有噴灑除草劑剷除荊豆或人工栽種，而是採取<strong>低干預再野化</strong>：移除綿羊、牛隻和野山羊並控制外來負鼠，讓生態系統自行恢復。</li>" +
          "<li><strong>荊豆充當保育林冠 (nurse canopy)：</strong>耐旱速生的荊豆穩固了侵蝕山坡、經根瘤固氮肥沃土壤，並為下方耐蔭的本地樹苗（如卡努卡與南山毛櫸）遮擋強風、霜凍與乾旱。</li>" +
          "<li>約 20–30 年內，較高大的本地森林喬木穿透荊豆並遮蔽陽光，把<strong>喜陽不耐蔭的荊豆自然淘汰</strong>，成功重現自我維持的本地闊葉羅漢松雨林、清澈溪流與本地鳥類。</li></ul>"
        )
      },

      {
        ref: "D4.2.12–13",
        ahl: true,
        widget: "ecosystem-stability",
        widgetOptions: { tab: 1 },
        deeperTitle: L("Go deeper: Primary succession data & secondary succession", "もっと深く：一次遷移のデータ解析と二次遷移との比較", "深入探討：初生演替定量數據與次生演替對比"),
        deeper: L(
          "<p><strong>Comparing primary vs secondary succession:</strong></p>" +
          "<table><tr><th>Feature</th><th>Primary succession</th><th>Secondary succession</th></tr>" +
          "<tr><td>Starting surface</td><td>Bare rock, cooled lava, glacial moraine or bare sand—<strong>no soil or seed bank</strong></td><td>Pre-existing soil and dormant roots/seeds after wildfire, storm blowdown or abandoned farmland</td></tr>" +
          "<tr><td>First colonisers</td><td>Pioneer lichens, cyanobacteria and mosses</td><td>Fast-growing annual weeds, grasses and pioneer shrubs</td></tr>" +
          "<tr><td>Timescale to climax</td><td>Very slow (hundreds to thousands of years)</td><td>Much faster (decades to ~150 years)</td></tr></table>" +
          "<p><strong>Illustrative primary succession dataset across a retreating glacier moraine:</strong></p>" +
          "<table><tr><th>Stage (years since ice retreat)</th><th>Soil depth / cm</th><th>Species richness</th><th>Primary production / g m<sup>−2</sup> yr<sup>−1</sup></th><th>Dominant vegetation</th></tr>" +
          "<tr><td>Pioneer (10 yr)</td><td>1</td><td>6</td><td>45</td><td>Lichens, mosses</td></tr>" +
          "<tr><td>Early shrub (40 yr)</td><td>7</td><td>18</td><td>290</td><td>Nitrogen-fixing <em>Dryas</em> &amp; alder shrubs</td></tr>" +
          "<tr><td>Young woodland (100 yr)</td><td>18</td><td>34</td><td>780</td><td>Spruce &amp; willow saplings</td></tr>" +
          "<tr><td>Climax forest (250 yr)</td><td>35</td><td>48</td><td>1 150</td><td>Mature spruce–hemlock forest</td></tr></table>" +
          "<p>Notice all five syllabus trends moving left to right: plant height/size rises, primary production rises 25-fold, species richness rises 8-fold, food-web complexity expands as woody strata form, and soil humus drives tighter internal nutrient cycling.</p>",
          "<p><strong>一次遷移と二次遷移の比較：</strong></p>" +
          "<table><tr><th>特徴</th><th>一次遷移 (primary succession)</th><th>二次遷移 (secondary succession)</th></tr>" +
          "<tr><td>開始時の状態</td><td>裸岩・溶岩・氷河モレーン・砂丘など—<strong>土壌も埋土種子もない</strong></td><td>山火事や耕作放棄後の<strong>既存の土壌と種子・根が残る場所</strong></td></tr>" +
          "<tr><td>最初の定着者</td><td>地衣類・シアノバクテリア・コケ類</td><td>一年草・イネ科植物・陽性低木</td></tr>" +
          "<tr><td>極相までの時間</td><td>非常に遅い（数百年〜数千年）</td><td>はるかに速い（数十年〜約150年）</td></tr></table>" +
          "<p><strong>後退する氷河モレーンにおける一次遷移のデータ例：</strong></p>" +
          "<table><tr><th>段階（氷河後退後の年数）</th><th>土壌厚 / cm</th><th>種数</th><th>一次生産 / g m<sup>−2</sup> yr<sup>−1</sup></th><th>優占植生</th></tr>" +
          "<tr><td>先駆期 (10年)</td><td>1</td><td>6</td><td>45</td><td>地衣類・コケ</td></tr>" +
          "<tr><td>初期低木期 (40年)</td><td>7</td><td>18</td><td>290</td><td>窒素固定植物・ハンノキ低木</td></tr>" +
          "<tr><td>若齢林期 (100年)</td><td>18</td><td>34</td><td>780</td><td>トウヒ・ヤナギの若木</td></tr>" +
          "<tr><td>極相林 (250年)</td><td>35</td><td>48</td><td>1 150</td><td>成熟した針葉樹林</td></tr></table>" +
          "<p>遷移が進むにつれ、植物の大きさ・一次生産・種の多様性・食物網の複雑さ・栄養塩循環のすべてが増大することが読み取れます。</p>",
          "<p><strong>比較初生演替與次生演替：</strong></p>" +
          "<table><tr><th>特徵</th><th>初生演替 (primary succession)</th><th>次生演替 (secondary succession)</th></tr>" +
          "<tr><td>起始表面</td><td>裸岩、冷卻熔岩、冰川冰磧或沙丘——<strong>沒有土壤及種子庫</strong></td><td>山火、風倒或棄耕後仍<strong>保留原有土壤、根系與休眠種子庫</strong></td></tr>" +
          "<tr><td>先驅定殖者</td><td>地衣、藍菌與苔蘚</td><td>速生一年生草本、禾草及先驅灌木</td></tr>" +
          "<tr><td>達頂級群落需時</td><td>極慢（數百年至數千年）</td><td>快得多（數十年至約 150 年）</td></tr></table>" +
          "<p><strong>退縮冰川冰磧上的初生演替數據例子：</strong></p>" +
          "<table><tr><th>階段（冰退後年數）</th><th>土層深度 / cm</th><th>物種豐富度</th><th>初級生產力 / g m<sup>−2</sup> yr<sup>−1</sup></th><th>優勢植被</th></tr>" +
          "<tr><td>先驅期 (10 年)</td><td>1</td><td>6</td><td>45</td><td>地衣、苔蘚</td></tr>" +
          "<tr><td>早期灌木期 (40 年)</td><td>7</td><td>18</td><td>290</td><td>固氮仙女木與榿木灌木</td></tr>" +
          "<tr><td>幼林期 (100 年)</td><td>18</td><td>34</td><td>780</td><td>雲杉與柳樹幼苗</td></tr>" +
          "<tr><td>頂級森林 (250 年)</td><td>35</td><td>48</td><td>1 150</td><td>成熟雲杉—鐵杉林</td></tr></table>" +
          "<p>五項課程趨勢清晰可見：植物體型增大、初級生產力升 25 倍、物種豐富度升 8 倍、隨多層林冠形成令食物網更複雜，且腐殖質增加帶動緊密的養分循環。</p>"
        ),
        heading: L("Ecological succession and primary succession trends (AHL)", "生態遷移と一次遷移における5つの変化傾向 (AHL)", "生態演替與初生演替趨勢 (AHL)"),
        body: L(
          "<p><strong>Ecological succession and its causes (D4.2.12):</strong> <strong>ecological succession</strong> is the directional change in species composition and community structure in an ecosystem over time. It is driven by continuous reciprocal interactions between <strong>abiotic</strong> and <strong>biotic</strong> factors:</p>" +
          "<ul><li><strong>Abiotic triggers</strong> initiate succession on newly exposed or disturbed surfaces—such as a cooled volcanic <strong>lava flow</strong>, a <strong>retreating glacier moraine</strong>, coastal sand dunes, a landslide, or a severe wildfire.</li>" +
          "<li><strong>Biotic modification</strong> drives species replacement: pioneer <strong>lichens and mosses</strong> secrete weak organic acids that weather bare rock into thin mineral soil, trap dust, and add dead organic humus; nitrogen-fixing shrubs (such as alder) enrich soil nitrate; taller plants cast shade that kills light-demanding pioneers while letting shade-tolerant saplings establish.</li></ul>" +
          "<p><strong>Five progressive changes during primary succession (D4.2.13):</strong> as a community progresses from barren substrate through pioneer and intermediate stages toward a mature woodland:</p>" +
          "<ol><li><strong>Size of plants increases:</strong> microscopic algae and crustose lichens give way to mosses → grasses/herbs → shrubs → tall multi-layered canopy trees.</li>" +
          "<li><strong>Primary production increases:</strong> greater total leaf area, soil moisture and mineral supply allow higher annual carbon fixation (g m<sup>−2</sup> yr<sup>−1</sup>).</li>" +
          "<li><strong>Species diversity increases:</strong> taller multi-layered canopies and deeper soils create many new niches for plants, fungi, invertebrates, birds and mammals.</li>" +
          "<li><strong>Complexity of food webs increases:</strong> short pioneer food chains expand into dense, interconnected food webs with specialists and abundant decomposers.</li>" +
          "<li><strong>Amount of nutrient cycling increases:</strong> thick soil humus, deep root networks and active mycorrhizal/saprotroph communities retain and recycle mineral ions tightly inside the ecosystem rather than losing them to runoff.</li></ol>" +
          "<p>Use Tab 2 of the interactive tool below to step through primary succession, cyclical succession and arrested plagioclimax communities.</p>",
          "<p><strong>生態遷移とその要因 (D4.2.12)：</strong><strong>生態遷移 (ecological succession)</strong> とは、時間とともに群集の種組成や構造が方向性をもって変化していく現象です。生物的要因と非生物的要因の相互作用によって進みます。</p>" +
          "<ul><li><strong>非生物的トリガー：</strong>冷却した火山の<strong>溶岩流</strong>、<strong>氷河の後退跡</strong>、砂丘、山崩れ、激しい山火事などが新たな遷移の起点をつくります。</li>" +
          "<li><strong>生物による環境形成作用：</strong>先駆種の<strong>地衣類・コケ類</strong>が弱酸で岩石を風化させて薄い土壌と腐植をつくり、窒素固定植物が窒素を増やし、やがて背の高い植物が日陰をつくって陽性の先駆種を陰性の後続種に置き換えます。</li></ul>" +
          "<p><strong>一次遷移でみられる5つの変化傾向 (D4.2.13)：</strong>裸地から極相へ向かうにつれて次の5項目が一貫して増加します。</p>" +
          "<ol><li><strong>植物の大きさの増大：</strong>地衣類・コケ → 草本 → 低木 → 高木層へと立体構造が発達する。</li>" +
          "<li><strong>一次生産の増大：</strong>葉面積と土壌養分の増加により光合成生産量が高まる。</li>" +
          "<li><strong>種多様性の増大：</strong>階層構造と土壌の発達により多様なニッチが生まれる。</li>" +
          "<li><strong>食物網の複雑化の増大：</strong>単純な連鎖から多くの消費者・分解者を含む網へ発達する。</li>" +
          "<li><strong>栄養塩循環量の増大：</strong>腐植・根系・菌根菌・分解者の増加により養分が系内で効率よく循環・保持される。</li></ol>" +
          "<p>下のインタラクティブ（タブ2）で、一次遷移・周期的遷移・人為的な停止遷移相を操作して確かめましょう。</p>",
          "<p><strong>生態演替及其成因 (D4.2.12)：</strong><strong>生態演替 (ecological succession)</strong> 是群落物種組成與結構隨時間呈方向性改變的過程，由<strong>非生物</strong>與<strong>生物</strong>因素互相反饋推動：</p>" +
          "<ul><li><strong>非生物觸發因素：</strong>冷卻的火山<strong>熔岩流</strong>、<strong>退縮冰川冰磧</strong>、海岸沙丘、山泥傾瀉或嚴重山火提供全新或經擾動的基質。</li>" +
          "<li><strong>生物改造作用：</strong>先驅<strong>地衣與苔蘚</strong>分泌弱有機酸風化裸岩形成薄土並累積腐殖質；固氮灌木（如榿木）增加土壤硝酸鹽；較高大植物投下陰影淘汰喜陽先驅種，為耐蔭喬木創造發芽條件。</li></ul>" +
          "<p><strong>初生演替期間的五項遞增趨勢 (D4.2.13)：</strong>當群落從裸岩逐步演替至成熟森林時，以下五項特徵持續上升：</p>" +
          "<ol><li><strong>植物體型增大：</strong>由微細地衣與苔蘚 → 草本 → 灌木 → 多層高大喬木。</li>" +
          "<li><strong>初級生產力增加：</strong>葉面積、土壤水分與礦物質提升，促進更高的年固碳量。</li>" +
          "<li><strong>物種多樣性增加：</strong>立體林冠分層與深厚土壤創造更多生態位。</li>" +
          "<li><strong>食物網複雜度增加：</strong>簡單食物鏈發展成高度互連、多專化食性與豐富分解者的食物網。</li>" +
          "<li><strong>養分循環總量增加：</strong>深厚腐殖質、龐大根系與活躍菌根／腐生生物緊密保留並循環礦物離子，減少流失。</li></ol>" +
          "<p>使用下方互動工具的第 2 個分頁，逐步觀察初生演替、週期性演替與偏途頂級群落。</p>"
        )
      },

      {
        ref: "D4.2.14–15",
        ahl: true,
        heading: L("Cyclical succession, climax communities and plagioclimax (AHL)", "周期的遷移・極相群集と人為的停止遷移相 (AHL)", "週期性演替、頂級群落與受阻演替／偏途頂級群落 (AHL)"),
        body: L(
          "<p><strong>Cyclical succession (D4.2.14):</strong> ecosystems do not always march linearly toward one unchanging static endpoint. In <strong>cyclical succession</strong>, recurring natural disturbances reset patches repeatedly through a predictable sequence of species:</p>" +
          "<ul><li><strong>Canopy treefall gaps:</strong> when an old canopy tree falls in a mature forest, sunlight floods the forest floor; fast-growing pioneer herbs and light-demanding saplings (e.g. birch or cecropia) colonise the gap, followed by intermediate trees, until shade-tolerant climax trees eventually re-close the canopy.</li>" +
          "<li><strong>Heathland heather cycle:</strong> heather (<em>Calluna</em>) bushes pass repeatedly from pioneer seedlings → dense building phase → mature dome → open degenerate phase where moss/grass colonise before new heather germinates (or periodic lightning fires reset the cycle).</li></ul>" +
          "<p><strong>Climax communities and arrested succession / plagioclimax (D4.2.15):</strong> a <strong>climax community</strong> is the relatively stable, self-perpetuating final stage of succession in balance with local climate and soil (such as temperate oak woodland). However, continuous human intervention or persistent disturbance halts succession before the natural climax is reached, creating an <strong>arrested succession (plagioclimax)</strong>. You must know two required examples:</p>" +
          "<table><tr><th>Plagioclimax driver</th><th>Mechanism arresting succession</th><th>Resulting community maintained</th></tr>" +
          "<tr><td><strong>1. Livestock grazing</strong> (e.g. sheep/cattle on chalk grassland or moorland)</td><td>Grazing animals selectively nibble off tree and shrub seedlings before saplings can grow above the turf, preventing woodland canopy closure.</td><td>Species-rich chalk grassland or open heather moorland (reverting to scrub and woodland if grazing stops).</td></tr>" +
          "<tr><td><strong>2. Wetland drainage</strong> (ditches/pumps lowering the water table in fens or bogs)</td><td>Draining waterlogged anaerobic soils introduces air, stops normal aquatic hydrosere/peat-moss progression, and dries out wetland plants.</td><td>Managed dry pasture, arable farmland or dry scrub instead of natural peatland / carr woodland climax.</td></tr></table><p><em>Note:</em> periodic <strong>controlled burning (prescribed fire)</strong> or regular mowing can similarly arrest succession and maintain open grassland or heather moorland alongside livestock grazing and wetland drainage.</p>",
          "<p><strong>周期的遷移 (cyclical succession, D4.2.14)：</strong>遷移は常に単一の固定した終点へ向かうわけではありません。自然の定期的な撹乱により、同じ種の交代サイクルが繰り返される現象を<strong>周期的遷移</strong>といいます。</p>" +
          "<ul><li><strong>林冠ギャップの更新：</strong>極相林の老木が倒れると林床に光が差し込み、陽性の草本・先駆樹が定着し、やがて再び耐陰性の極相樹が林冠を閉じます。</li>" +
          "<li><strong>ヒースランド（ギョリュウモドキ）のサイクル：</strong>先駆期 → 成長期 → 成熟期 → 衰退期（コケ・草が侵入）→ 自然火災や更新を経て再び先駆期へと循環します。</li></ul>" +
          "<p><strong>極相群集 (climax community) と停止遷移／偏向極相 (plagioclimax, D4.2.15)：</strong>地域の気候や土壌とつり合った安定した終段階を<strong>極相群集</strong>といいます。しかし人間の継続的な介入があると本来の極相への進行が止められ、<strong>停止遷移 (偏向極相、plagioclimax)</strong> が維持されます。必須の2例を押さえましょう。</p>" +
          "<table><tr><th>偏向極相の要因</th><th>遷移を止めるしくみ</th><th>維持される群集</th></tr>" +
          "<tr><td><strong>1. 家畜の放牧</strong>（ヒツジ・ウシによる草地やムーアランド）</td><td>放牧された草食動物が樹木や低木の芽生えをすべて食べてしまい、森林への遷移を阻止する。</td><td>種多様性の高い石灰岩草地やヒース原野（放牧を止めると低木林・森林へ遷移する）。</td></tr>" +
          "<tr><td><strong>2. 湿地の排水</strong>（排水溝で湿原や泥炭地の地下水位を下げる）</td><td>冠水した嫌気土壌から水を抜くことで、本来の水生・湿生遷移（泥炭形成など）の進行を止め乾燥化する。</td><td>本来の湿原極相ではなく、乾燥した牧草地・農地・乾性低木地。</td></tr></table><p><em>補足：</em>家畜放牧と湿地排水に加え、定期的な<strong>管理火入れ（野焼き）</strong>や刈取りによっても草原やヒース原野の偏向極相が維持されます。</p>",
          "<p><strong>週期性演替 (cyclical succession, D4.2.14)：</strong>演替並非永遠單線走向永恆不變的終點。在<strong>週期性演替</strong>中，規律性的自然干擾反覆重置局部生境，使物種按可預測次序循環交替：</p>" +
          "<ul><li><strong>林冠倒木林窗：</strong>成熟森林老樹倒下後陽光照射林底，喜陽先驅草本與速生樹種先佔領空隙，接著被中期樹種取代，最後耐蔭頂級喬木重新閉合林冠。</li>" +
          "<li><strong>歐石楠荒原週期：</strong>石楠經歷先驅期 → 繁盛建群期 → 成熟期 → 衰老開裂期（苔蘚／禾草介入）→ 天然火燒或更新再回到先驅期。</li></ul>" +
          "<p><strong>頂級群落與受阻演替／偏途頂級群落 (plagioclimax, D4.2.15)：</strong><strong>頂級群落 (climax community)</strong> 是與當地氣候和土壤平衡、能自我維持的演替終點（如溫帶橡樹林）。但持續的人類干預會阻停演替向自然頂級群落發展，維持人工的<strong>偏途頂級群落 (plagioclimax)</strong>。必修兩個例子：</p>" +
          "<table><tr><th>偏途頂級驅動因素</th><th>阻停演替的機制</th><th>維持的群落類型</th></tr>" +
          "<tr><td><strong>1. 牲畜放牧</strong>（綿羊／牛群在白堊草地或荒原放牧）</td><td>啃食牲畜不斷吃掉喬木與灌木幼苗，阻止木本樹冠建立與遮蔭。</td><td>維持物種豐富的白堊草地或石楠荒原（一旦停止放牧即演替為灌叢和森林）。</td></tr>" +
          "<tr><td><strong>2. 濕地排水</strong>（開挖排水溝降低沼澤與泥炭地地下水位）</td><td>排走積水令厭氧泥炭停止正常水生演替進程，令喜濕植物乾死。</td><td>人工乾燥牧草地、農田或乾性灌叢，而非自然泥炭濕地或沼澤森林頂級。</td></tr></table><p><em>註：</em>除牲畜放牧與濕地排水兩項必修例子外，定期<strong>受控火燒（計劃燒除）</strong>或割草亦能阻停演替，維持草地或荒原的偏途頂級群落。</p>"
        ),
        examTip: L(
          "Always distinguish the two human examples of arrested succession (plagioclimax): livestock grazing (removes tree seedlings) and wetland drainage (halts aquatic/peatland hydrosere). If the human pressure stops, succession resumes toward the natural climax.",
          "偏向極相 (plagioclimax) の2つの必須例「家畜の放牧（樹木の芽生えを食べる）」と「湿地の排水（湿生遷移を止める）」を正確に覚えましょう。人為圧力を止めれば遷移は本来の極相へ再開します。",
          "務必記熟兩個受阻演替 (plagioclimax) 必修例子：牲畜放牧（啃除樹苗）及濕地排水（阻停水生演替）。一旦人為干預停止，演替便會恢復並朝自然頂級群落推進。"
        )
      }
    ],

    natureOfScience: [
      L(
        "<strong>Ethical use of simplified models (mesocosms):</strong> Sealed mesocosms allow ecologists to manipulate pollution, warming or nutrient loading under controlled, replicated conditions without harming wild habitats, while acknowledging limits of scale and excluded large consumers.",
        "<strong>単純化モデルの倫理的活用 (メソコスム)：</strong>密閉メソコスムは自然生態系を傷つけることなく汚染・温暖化・栄養負荷の影響を反復実験で検証できる反面、規模の小ささや大型動物欠如という限界を認識する必要がある。",
        "<strong>合乎倫理地運用簡化模型（生態球）：</strong>密封生態球讓生態學家在無須破壞野外生境下，於受控與可重複條件中測試污染、暖化或養分負荷的影響，同時須明白體積狹小與缺少大型消費者的局限。"
      ),
      L(
        "<strong>Scientific uncertainty vs tipping-point risk:</strong> Because Amazon transpiration–rainfall feedbacks involve non-linear interactions, scientists cannot pinpoint the exact deforestation percentage triggering collapse; however, uncertainty is no reason to ignore irreversible tipping-point risk.",
        "<strong>科学的不確実性と転換点リスク：</strong>アマゾンの蒸散–降雨フィードバックは非線形であるため正確な崩壊閾値（伐採率）の特定には不確実性が伴うが、不確実性は不可逆的な転換点リスクを軽視する理由にはならない。",
        "<strong>科學不確定性與臨界點風險：</strong>由於亞馬遜蒸騰與降雨反饋屬非線性系統，科學家無法精確算出觸發崩潰的單一砍伐百分比；然而不確定性並不代表可忽視不可逆臨界點的風險。"
      )
    ],

    keyTerms: [
      {
        ahl: false,
        term: L("ecosystem stability", "生態系の安定性", "生態系統穩定性"),
        def: L("The capacity of an ecosystem to resist disturbance (resistance) and recover afterward (resilience) so its structure persists over long periods.", "撹乱に耐える抵抗性と撹乱から戻る回復力を備え、生態系が長期間存続する性質。", "生態系統抵抗干擾（抵抗力）並在受干擾後復原（恢復力），從而長時期維持結構與功能的特性。")
      },
      {
        ahl: false,
        term: L("tipping point", "転換点 (ティッピング・ポイント)", "臨界點"),
        def: L("A critical threshold beyond which self-reinforcing positive feedback rapidly shifts an ecosystem into a new, often irreversible state.", "閾値を超えると正のフィードバックが働き、生態系を別の状態へ急速かつ不可逆的に移行させる臨界点。", "超越某一閾值後，自我強化正反饋把生態系統迅速且往往不可逆地推向另一狀態的關鍵門檻。")
      },
      {
        ahl: false,
        term: L("mesocosm", "メソコスム", "生態球"),
        def: L("A small, sealed or semi-enclosed experimental ecosystem (containing autotrophs, saprotrophs, water and light) used to model variables safely.", "独立栄養生物・腐生生物・水・光を含み、変数の影響を安全に検証する小型の密閉または半閉鎖実験系。", "包含自養生物、腐生生物、水及光照的小型密封或半封閉實驗生態系統模型。")
      },
      {
        ahl: false,
        term: L("keystone species", "キーストーン種", "關鍵物種"),
        def: L("A species with a disproportionately large stabilising impact on community structure relative to its abundance or biomass (e.g. sea otters, wolves).", "個体数やバイオマスの割合に比べて、群集の安定性と構造に極めて大きな影響を与える種（例：ラッコ、オオカミ）。", "相對於其數量或生物量而言，對維持群落結構與多樣性起不成比例巨大穩定作用的物種（如海獺、灰狼）。")
      },
      {
        ahl: false,
        term: L("maximum sustainable yield (MSY)", "最大持続収量 (MSY)", "最大可持續產量 (MSY)"),
        def: L("The largest harvest rate that can be taken indefinitely without depleting a population, typically near 50% of carrying capacity (0.5 K).", "資源量を枯渇させずに永続的に収穫できる最大量。一般に環境収容力の約半分 (0.5 K) 付近で最大になる。", "在不耗盡種群的前提下可無限期維持的最大採捕率，通常在約環境承載力一半 (0.5 K) 達到峰值。")
      },
      {
        ahl: false,
        term: L("eutrophication", "富栄養化", "富營養化"),
        def: L("Nutrient enrichment (from leached nitrate/phosphate) causing an algal bloom, light block, dead macrophyte decay by aerobic bacteria, high BOD and hypoxia.", "硝酸塩・リン酸塩の流入による藻類の異常増殖、遮光、好気性細菌の分解に伴う BOD 急増と貧酸素化の一連の現象。", "過量硝酸鹽／磷酸鹽淋溶入水體引發藻華、遮光、水生植物死亡並由需氧細菌分解導致高 BOD 與缺氧的過程。")
      },
      {
        ahl: false,
        term: L("biochemical oxygen demand (BOD)", "生物化学的酸素要求量 (BOD)", "生化需氧量 (BOD)"),
        def: L("The amount of dissolved oxygen consumed by aerobic microbes decomposing organic matter in a water sample.", "水中の有機物を好気性微生物が分解するときに消費される溶存酸素の量。", "水中需氧微生物分解有機物時所消耗的溶解氧數量。")
      },
      {
        ahl: false,
        term: L("bioaccumulation", "生物蓄積", "生物累積"),
        def: L("The build-up of a persistent, non-biodegradable substance inside an individual organism over its lifetime faster than excretion.", "分解されにくい物質が、排出速度を上回って1個体の体内に生涯にわたって蓄積すること。", "持久且難以生物降解的物質在單一個體一生中於體內積聚（吸收快於排出或分解）。")
      },
      {
        ahl: false,
        term: L("biomagnification", "生物濃縮", "生物放大"),
        def: L("The progressive increase in concentration of a persistent pollutant (such as mercury or DDT) per unit mass at higher trophic levels.", "水銀や DDT のような難分解性汚染物質の単位重量あたり濃度が、食物連鎖の上位の栄養段階ほど急増すること。", "持久性污染物（如汞或 DDT）每單位質量的濃度沿食物鏈向較高營養級逐級遞增的現象。")
      },
      {
        ahl: false,
        term: L("microplastics", "マイクロプラスチック", "微塑膠"),
        def: L("Non-biodegradable plastic fragments and synthetic fibres smaller than 5 mm that are ingested by marine filter feeders and zooplankton.", "生分解されにくい 5 mm 未満のプラスチック片や合成繊維で、海洋のろ過摂食者や動物プランクトンに取り込まれる。", "直徑小於 5 mm、不可生物降解的塑膠碎片與人造纖維，易被海洋濾食動物與浮游動物吞食並進入食物網。")
      },
      {
        ahl: false,
        term: L("rewilding", "再野生化 (リワイルディング)", "再野化"),
        def: L("Restoring self-sustaining natural processes by halting intensive management, reconnecting habitats and enabling natural regeneration (e.g. Hinewai Reserve).", "人為的管理を止めて生息地をつなぎ、自然再生や本来の種の回復を促す生態系再生法（例：ヒネワイ保護区）。", "停止高強度人為管理、連通生境並讓自然演替或重新引入物種以恢復自我維持生態的修復方式（如希內懷保護區）。")
      },
      {
        ahl: true,
        term: L("ecological succession", "生態遷移", "生態演替"),
        def: L("Directional change in community species composition over time driven by reciprocal biotic and abiotic modifications.", "生物的・非生物的要因が互いに環境を変化させながら、時間とともに群集の種組成が移り変わること。", "隨時間推移，由生物與非生物因素互相改造推動的群落物種組成方向性演變。")
      },
      {
        ahl: true,
        term: L("pioneer species", "先駆種", "先驅物種"),
        def: L("Hardy early colonisers (such as lichens and mosses) that tolerate harsh abiotic conditions and initiate soil formation on bare rock.", "裸岩などの過酷な環境へ最初に定着し、風化と腐植形成によって土壌づくりを始める地衣類やコケ類などの種。", "最早定殖裸岩等嚴苛生境並開始風化造土的耐逆物種（例如地衣與苔蘚）。")
      },
      {
        ahl: true,
        term: L("primary succession", "一次遷移", "初生演替"),
        def: L("Succession starting on completely lifeless, soil-free substrates (lava, moraine), progressively increasing plant size, productivity, diversity, food-web complexity and nutrient cycling.", "土壌や生物のない裸地（溶岩・氷河跡など）から始まり、植物サイズ・生産力・多様性・食物網・養分循環が段階的に増大する遷移。", "在完全無土、無生命基質（熔岩、冰磧）上展開的演替，植物體型、生產力、多樣性、食物網複雜度及養分循環均逐步遞增。")
      },
      {
        ahl: true,
        term: L("cyclical succession", "周期的遷移", "週期性演替"),
        def: L("Repeated, recurring cycles of species replacement driven by regular natural disturbances (e.g. forest treefall gaps or heather cycles).", "倒木ギャップや定期的な火災などの自然撹乱によって、決まった種の交代サイクルが何度も繰り返される遷移。", "由規律性自然干擾（如林冠倒木林窗或石楠週期）推動的反覆循環物種替代過程。")
      },
      {
        ahl: true,
        term: L("climax community", "極相群集", "頂級群落"),
        def: L("A relatively stable, self-perpetuating final stage of succession in dynamic equilibrium with local climate and soil.", "地域の気候や土壌とつり合いを保ち、自己維持しながら安定して存続する遷移の最終段階の群集。", "與當地氣候及土壤達至動態平衡、能長期自我維持的演替最終穩定階段。")
      },
      {
        ahl: true,
        term: L("plagioclimax (arrested succession)", "偏向極相（停止遷移）", "偏途頂級群落（受阻演替）"),
        def: L("An intermediate community held indefinitely below the natural climax by ongoing human disturbance such as livestock grazing or wetland drainage.", "家畜の放牧や湿地の排水などの継続的な人間活動によって本来の極相への進行が止められた人工的な安定群集。", "因牲畜放牧或濕地排水等持續人類干預而停滯於自然頂級群落之前的人工穩定群落。")
      }
    ],

    misconceptions: [
      {
        ahl: false,
        wrong: L(
          "Bioaccumulation and biomagnification are identical terms meaning toxins build up in predators.",
          "生物蓄積 (bioaccumulation) と生物濃縮 (biomagnification) はどちらも捕食者に毒が溜まる同じ現象を指す。",
          "生物累積與生物放大意思相同，都是指毒素在捕食者體內積聚。"
        ),
        right: L(
          "Bioaccumulation occurs within ONE organism over its lifetime; biomagnification is the rising concentration per kg up successive trophic levels across a food chain.",
          "生物蓄積は1個体の生涯における体内蓄積であり、生物濃縮は食物連鎖の上位の栄養段階へ進むにつれて単位重量あたり濃度が上昇する現象である。",
          "生物累積指單一個體一生中的體內積聚；生物放大指沿食物鏈上升至較高營養級時，每單位質量的毒素濃度逐級遞增。"
        )
      },
      {
        ahl: false,
        wrong: L(
          "During eutrophication, nitrate and phosphate fertilisers directly poison fish and invertebrates.",
          "富栄養化では、肥料の硝酸塩やリン酸塩が直接魚や無脊椎動物を毒殺する。",
          "在富營養化中，肥料的硝酸鹽與磷酸鹽直接毒死魚類與無脊椎動物。"
        ),
        right: L(
          "Nitrates and phosphates stimulate algal blooms that shade out bottom plants; fish suffocate from hypoxia caused by aerobic bacterial decomposition driving up BOD.",
          "栄養塩は藻類の異常増殖を引き起こして水底植物を枯らし、それらを好気性細菌が大量に分解して BOD を急上昇させることで溶存酸素が欠乏（貧酸素化）して魚が窒息死する。",
          "硝酸鹽與磷酸鹽促發藻華並遮死水底植物；大量需氧細菌分解死去藻類與水草令 BOD 飆升、耗盡溶解氧（缺氧），導致魚類窒息死亡。"
        )
      },
      {
        ahl: false,
        wrong: L(
          "Maximum sustainable yield (MSY) means keeping a fish stock at 100% of carrying capacity K or harvesting all mature adults.",
          "最大持続収量 (MSY) とは個体数を環境収容力 K の 100% に保つか、成魚をすべて獲り尽くすことである。",
          "最大可持續產量 (MSY) 指把魚群維持在 100% 環境承載力 K 或捕盡所有成年魚。"
        ),
        right: L(
          "At K net growth is near zero; MSY occurs near ~50% of carrying capacity (0.5 K) where population regeneration rate is fastest, and harvesting faster than MSY collapses the fishery.",
          "K 付近では純成長がほぼゼロになる。MSY は個体群の増加速度が最も速い約 0.5 K 付近にあり、それ以上の漁獲は資源崩壊を招く。",
          "在 K 附近種群淨增長近乎零；MSY 出現在增長速率最快的約 0.5 K，採捕率超過 MSY 會引致魚群崩潰。"
        )
      },
      {
        ahl: false,
        wrong: L(
          "A sealed mesocosm requires no external inputs at all once closed.",
          "密閉したメソコスムは一度閉じれば外部からの入力を一切必要としない。",
          "密封生態球一旦封口，便完全不需要任何外部輸入。"
        ),
        right: L(
          "Mesocosms are closed to matter (no gas, water or nutrient exchange) but remain open to energy—they need continuous light input for photosynthesis and radiate heat out.",
          "メソコスムは物質については閉鎖系だがエネルギーについては開放系であり、光合成のための光エネルギーの流入と熱の流出が不可欠である。",
          "生態球只對物質封閉，對能量依然開放——必須持續有光能進入供光合作用，並讓呼吸熱能散出。"
        )
      },
      {
        ahl: true,
        wrong: L(
          "Every natural ecosystem always progresses steadily in one direction to a single permanent, unchanging climax forest.",
          "どの自然生態系も常に一方向に進み、一度できた極相林は二度と変化しない。",
          "每個自然生態系統總是單向演替至一個永恆不變的頂級森林。"
        ),
        right: L(
          "Natural treefall gaps and fire regimes drive repeated cyclical succession, while ongoing livestock grazing or wetland drainage maintains an arrested plagioclimax.",
          "倒木ギャップや自然火災は周期的遷移を繰り返し起こし、家畜放牧や湿地排水は人為的な偏向極相 (停止遷移) を維持する。",
          "倒木林窗與天然火燒推動反覆的週期性演替，而持續放牧或濕地排水則把群落停滯在偏途頂級群落。"
        )
      },
      {
        ahl: true,
        wrong: L(
          "Primary succession only changes which plant species live on rock while nutrient cycling and primary production remain unchanged.",
          "一次遷移で変わるのは植物の種名だけで、栄養塩循環や一次生産量はあまり変わらない。",
          "初生演替只改變岩石上的植物種類，養分循環與初級生產力維持不變。"
        ),
        right: L(
          "Biotic–abiotic interactions during primary succession build deep organic soil and humus, progressively increasing plant size, primary production, species diversity, food-web complexity and nutrient cycling.",
          "一次遷移の進行とともに土壌と腐植が発達し、植物サイズ・一次生産・種多様性・食物網の複雑さ・栄養塩循環のすべてが一貫して増大する。",
          "初生演替中的生物—非生物互動建立深厚土壤與腐殖質，令植物體型、初級生產力、物種多樣性、食物網複雜度及養分循環持續遞增。"
        )
      }
    ],

    beyondSyllabus: [
      L(
        "Mathematical Schaefer surplus-production equations for calculating exact MSY curves are NOT required.",
        "MSY 曲線を厳密に解くシェーファー余剰生産数理モデルの方程式は不要です。",
        "不需要計算最大可持續產量 (MSY) 的謝弗爾剩餘產量數學微分方程。"
      ),
      L(
        "Chemical redox equations for the Winkler titration method used to measure dissolved oxygen and BOD are NOT required.",
        "溶存酸素や BOD を測定するウィンクラー滴定法の化学酸化還元式は求められません。",
        "不需要記憶測定溶解氧與 BOD 的溫克勒滴定法化學氧化還原方程式。"
      ),
      L(
        "Formal seral stage classifications such as xerosere, lithosere, psammosere and halosere nomenclature are NOT required.",
        "乾生遷移 (xerosere)・岩上遷移 (lithosere)・砂丘遷移 (psammosere)・塩生遷移 (halosere) などの専門分類名は不要です。",
        "乾生演替 (xerosere)、岩生演替 (lithosere)、沙生演替與鹽生演替等專門演替系列術語不在考核範圍。"
      ),
      L(
        "Calculating Simpson's reciprocal diversity index (<em>D</em>) belongs to Topic A3.1 / A4.2 and is not tested as a calculation inside D4.2.",
        "シンプソンの多様度指数 (<em>D</em>) の計算は A3.1 / A4.2 の範囲であり、D4.2 の計算としては出題されません。",
        "辛普森多樣性倒數指數 (<em>D</em>) 的計算屬於 A3.1 / A4.2，不會在 D4.2 中作為計算題考核。"
      ),
      L(
        "Detailed chemical pathways of persistent organic pollutants such as PCBs and dioxins are beyond the syllabus (know mercury and DDT).",
        "PCB やダイオキシンなど水銀・DDT 以外の難分解性有機汚染物質の詳細な化学経路は範囲外です。",
        "除汞與 DDT 外，多氯聯苯 (PCB) 及二噁英等持久性有機污染物的詳細化學途徑超出課程範圍。"
      ),
      L(
        "Engineering stages of municipal sewage treatment (primary settling, activated sludge, tertiary phosphate stripping) are NOT required.",
        "下水処理場の工学的な処理工程（一次沈殿・活性汚泥法・高度リン除去など）は不要です。",
        "市政污水處理廠的工程處理步驟（初沉、活性污泥法或三級除磷工藝）不在課程範圍內。"
      )
    ],

    links: [
      {
        to: "A4.2",
        why: L(
          "Conservation strategies and rewilding directly counteract anthropogenic biodiversity loss and ecosystem degradation.",
          "保全戦略と再野生化は、人間による生物多様性の損失と生態系劣化に直接対抗する手段です。",
          "保育策略與再野化直接扭轉人類引致的生物多樣性喪失與生態退化。"
        )
      },
      {
        to: "C4.1",
        why: L(
          "Carrying capacity (K), top-down keystone cascades and invasive species competition govern community stability.",
          "環境収容力 (K)・キーストーン種によるトップダウン制御・外来種競争が群集の安定性を左右します。",
          "環境承載力 (K)、關鍵物種由上而下營養級聯與入侵種競爭共同支配群落穩定性。"
        )
      },
      {
        to: "C4.2",
        why: L(
          "Continuous sunlight energy input, ~90% biomass loss per trophic step (driving biomagnification) and saprotrophic decomposition underpin D4.2.",
          "継続的な太陽エネルギー流入、各段階での約90%のバイオマス減少（生物濃縮の原因）、腐生分解が D4.2 の基盤です。",
          "持續陽光能量輸入、每級約 90% 生物量散失（驅動生物放大）及腐生分解均為 D4.2 的核心基礎。"
        )
      },
      {
        to: "B4.1",
        why: L(
          "Ecosystems remain stable only when abiotic variables stay within dominant and keystone species' tolerance ranges.",
          "非生物的要因が主要種やキーストーン種の耐性範囲に収まっているときにのみ生態系は安定します。",
          "只有當非生物變數維持在優勢及關鍵物種的耐受範圍內，生態系統才得以保持穩定。"
        )
      },
      {
        to: "D4.1",
        why: L(
          "Overharvesting, agrochemicals and pollution impose strong artificial or anthropogenic selection pressures on populations.",
          "過剰漁獲・農薬・汚染物質は個体群に強い選択圧を与え、形質や遺伝子頻度を変化させます。",
          "過度採捕、農化品與污染物對種群施加強烈選擇壓力，促使性狀或等位基因頻率改變。"
        )
      },
      {
        to: "D4.3",
        why: L(
          "Climate warming interacts with deforestation to push ecosystems like the Amazon and boreal forests past tipping points.",
          "気候温暖化は森林伐採と相乗的に作用し、アマゾンや亜寒帯林を転換点へと押しやります。",
          "氣候暖化與毀林雙重夾擊，把亞馬遜雨林及北方針葉林推向不可逆臨界點。"
        )
      }
    ],

    questions: [
      {
        id: "d4-2-q01",
        type: "multi",
        ahl: false,
        difficulty: 1,
        ref: "D4.2.2",
        paper: "1A",
        stem: L(
          "Which conditions are essential for a natural terrestrial ecosystem to remain stable over centuries? Select ALL that apply.",
          "自然の陸上生態系が何世紀にもわたって安定性を維持するために不可欠な条件をすべて選べ。",
          "一個自然陸生生態系統要數百年保持穩定，必須具備下列哪些條件？(選出所有適用者)"
        ),
        options: [
          L("A continuous external supply of energy (e.g. sunlight captured by autotrophs)", "外部からの継続的なエネルギー供給（例：独立栄養生物による太陽光利用）", "持續的外部能量供應（例如自養生物捕獲陽光）"),
          L("Efficient recycling of mineral nutrients by saprotrophs and detritivores", "腐生生物やデトリタス食者による無機養分の効率的な循環", "腐生生物與食碎屑動物高效循環礦物質養分"),
          L("High genetic and species diversity and interconnected food webs providing functional redundancy", "高い遺伝的多様性・種多様性と機能的冗長性を生む複雑な食物網", "高遺傳與物種多樣性及具功能緩衝的複雜食物網"),
          L("Complete absence of all predators and herbivores", "すべての捕食者と草食動物がまったくいないこと", "完全沒有任何捕食者與草食動物")
        ],
        answer: [0, 1, 2],
        explanation: L(
          "Stability requires continuous energy supply (A), nutrient recycling (B), high genetic and species diversity with complex food webs (C), and suitable abiotic conditions. Removing predators and herbivores (D) collapses trophic regulation.",
          "安定性には継続的エネルギー供給 (A)・栄養塩循環 (B)・高い遺伝的・種多様性と複雑な食物網 (C)・適切な非生物的環境が必要です。捕食者や草食動物をなくす (D) と調節が崩れます。",
          "穩定性依賴持續能量輸入 (A)、養分循環 (B)、高遺傳與物種多樣性及複雜食物網 (C) 及合適非生物條件；移除所有捕食者與草食動物 (D) 反會破壞食物網調控。"
        )
      },

      {
        id: "d4-2-q02",
        type: "order",
        ahl: false,
        difficulty: 2,
        ref: "D4.2.3",
        paper: "1A",
        stem: L(
          "Place the stages in order to show how deforestation can push the Amazon rainforest past a tipping point toward dry savanna.",
          "アマゾン熱帯雨林の伐採が転換点を超えて乾燥サバンナ化へ向かう因果の順序を正しく並べよ。",
          "按正確因果順序排列亞馬遜雨林毀林如何跨過臨界點轉變為乾燥草原的步驟。"
        ),
        items: [
          L("Large areas of rainforest canopy are cleared for cattle pasture and agriculture.", "熱帯雨林の林冠が大規模に伐採されて牧草地や農地に変えられる。", "大片雨林樹冠被砍伐改作牧場與農田。"),
          L("Total transpiration from tree leaves drops sharply, reducing regional atmospheric water vapour.", "樹葉からの総蒸散量が急減し、地域の大気中水蒸気量が低下する。", "樹葉總蒸騰量大幅下降，減少區域大氣水氣。"),
          L("Regional rainfall declines and the dry season becomes hotter and longer.", "地域の降水量が減り、乾季がより高温で長期化する。", "區域降雨減少，旱季變得更炎熱及漫長。"),
          L("Severe wildfires spread through drying forest litter, killing fire-sensitive rainforest trees.", "乾燥した林床に激しい山火事が広がり、火に弱い熱帯雨林樹木が枯死する。", "嚴重山火蔓延乾燥林床，燒死不耐火的雨林樹木。"),
          L("Positive feedback locks in progressive drying, shifting closed wet rainforest into grassy savanna.", "正のフィードバックが乾燥を固定化し、湿潤な熱帯雨林が乾燥サバンナへ不可逆的に移行する。", "正反饋鎖定持續乾旱，把鬱閉濕潤雨林轉變為乾燥疏林草原。")
        ],
        explanation: L(
          "Clearing trees reduces transpiration, reducing locally recycled rainfall; longer dry seasons increase wildfire mortality, creating a self-reinforcing positive feedback toward savanna.",
          "伐採で蒸散が減ると地域降雨が減り、乾燥化が山火事を招いてさらに森林を減らす正のフィードバックがサバンナ化を引き起こします。",
          "砍伐林木降低蒸騰，減少本地降雨循環；更長旱季加劇山火燒死樹木，形成推動草原化的自我強化正反饋。"
        )
      },

      {
        id: "d4-2-q03",
        type: "mcq",
        ahl: false,
        difficulty: 1,
        ref: "D4.2.4",
        paper: "1A",
        stem: L(
          "A student builds a sealed glass jar mesocosm containing moist soil, mosses, small ferns and soil decomposers, then places it in a dark cupboard. After three weeks all plants die. Why did this mesocosm fail?",
          "ある生徒が湿った土・コケ・小型のシダ・土壌分解者を入れた密閉ガラス瓶メソコスムをつくり、暗い戸棚の中に入れた。3週間後すべての植物が枯れたのはなぜか。",
          "學生製作了一個內含濕潤泥土、苔蘚、小蕨類與土壤分解者的密封玻璃瓶生態球，然後放進黑暗櫃子中。三星期後所有植物死亡，原因為何？"
        ),
        options: [
          L("Mesocosms are closed to matter AND closed to energy, so respiration stopped immediately.", "メソコスムは物質もエネルギーも完全に閉じるべきなので呼吸がすぐ止まった。", "生態球對物質與能量都必須封閉，故呼吸作用立即停止。"),
          L("Even a sealed mesocosm requires continuous external light energy to drive photosynthesis and offset respiration.", "密閉メソコスムであっても、呼吸による消費を補う光合成を駆動するため継続的な光エネルギーが必要だから。", "即使密封生態球也必須有持續外部光能輸入，才能進行光合作用並補充呼吸消耗。"),
          L("Soil decomposers consumed all mineral nutrients permanently.", "土壌分解者がすべての無機養分を永久に消費し尽くしたから。", "土壤分解者永久耗盡所有礦物質養分。"),
          L("Large apex predators were missing from the glass jar.", "ガラス瓶の中に大型の上位捕食者がいなかったから。", "玻璃瓶內缺少大型頂級捕食者。")
        ],
        answer: 1,
        explanation: L(
          "B is correct: a sealed mesocosm is closed to matter (elements recycle inside), but must remain open to energy (continuous light for photosynthesis).",
          "B が正解です。密閉メソコスムは物質については閉鎖系ですが、光合成を動かす光エネルギーの流入が不可欠です。",
          "B 正確：密封生態球對物質封閉（元素在內循環），但對能量開放，必須有持續光照供光合作用。"
        )
      },

      {
        id: "d4-2-q04",
        type: "mcq",
        ahl: false,
        difficulty: 2,
        ref: "D4.2.5",
        paper: "1A",
        stem: L(
          "Along parts of the Pacific coast where sea otters (<em>Enhydra lutris</em>) were hunted to local extinction, giant kelp forests disappeared and were replaced by barren rocky reefs covered in sea urchins. Which term best describes the sea otter's ecological role?",
          "ラッコ (<em>Enhydra lutris</em>) が地域絶滅まで乱獲された太平洋沿岸では、ジャイアントケルプの森が消失しウニだらけの荒れた岩礁に変わった。ラッコの生態的役割を最もよく表す用語はどれか。",
          "在太平洋沿岸某些海獺 (<em>Enhydra lutris</em>) 被捕獵至局部滅絕的地區，巨藻林消失並變成佈滿海膽的荒蕪岩礁。哪個詞彙最準確描述海獺的生態角色？"
        ),
        options: [
          L("Primary producer", "一次生産者", "初級生產者"),
          L("Keystone species", "キーストーン種", "關鍵物種"),
          L("Saprotrophic decomposer", "腐生性分解者", "腐生分解者"),
          L("Pioneer species", "先駆種", "先驅物種")
        ],
        answer: 1,
        explanation: L(
          "Sea otters exert a disproportionately large top-down stabilising effect on kelp forest diversity relative to their relatively low total biomass by keeping sea urchin grazing in check—the hallmark of a keystone species.",
          "ラッコは自身の総バイオマスに比べて不釣り合いなほど大きなトップダウン制御でウニの食害を抑え、ケルプ林の多様性を保つキーストーン種です。",
          "海獺雖自身生物量相對不大，卻透過捕食海膽防止過度啃食，對維持海藻林多樣性發揮不成比例的巨大穩定作用，正是關鍵物種。"
        )
      },

      {
        id: "d4-2-q05",
        type: "short",
        ahl: false,
        difficulty: 3,
        ref: "D4.2.6",
        paper: "2",
        commandTerm: "Explain",
        marks: 4,
        stem: L(
          "Explain what maximum sustainable yield (MSY) means in resource management, and outline how sustainable harvesting works in ONE named marine fish and ONE named terrestrial plant.",
          "資源管理における最大持続収量 (MSY) の意味を説明し、海産魚類1種と陸上植物1種の具体名を挙げて持続可能な収穫のしくみを概説せよ。",
          "解釋資源管理中最大可持續產量 (MSY) 的意義，並概述一種具名海魚及一種具名陸生植物的可持續採捕方法。"
        ),
        markscheme: [
          L("MSY is the largest harvest/catch rate that can be removed indefinitely without reducing stock size (harvest rate ≤ regeneration rate)", "MSY とは資源量を減らさずに永続的に収穫できる最大量である（収穫速度 ≤ 再生産速度）", "MSY 是在不減少種群數量下可無限期採捕的最大速率（採捕率 ≤ 再生長率）"),
          L("Typically occurs near ~50% of carrying capacity (0.5 K) where population growth rate is maximal", "通常は個体群増加率が最大となる環境収容力の約半分 (0.5 K) 付近で得られる", "通常出現在種群增長最快的約一半環境承載力 (0.5 K) 處"),
          L("Marine fish example (e.g. Atlantic cod): setting quotas below MSY, using larger net mesh sizes to let juveniles breed, and protecting spawning areas (contrasted with 1992 collapse from overfishing)", "海産魚類の例（タイセイヨウダラなど）：MSY 以下の漁獲枠、幼魚を逃がす網目拡大、産卵保護区の設定（1992年の崩壊と対比）", "海魚例子（如大西洋鱈魚）：設定低於 MSY 的配額、擴大網目放走幼魚及設立產卵保護區（對比 1992 年過度捕撈崩潰）"),
          L("Terrestrial plant example (e.g. Brazil nut or bamboo/selective timber): gathering fallen Brazil nuts without felling trees and leaving seeds for regeneration (or harvesting only mature bamboo/timber below regrowth rate)", "陸上植物の例（ブラジルナッツや竹・択伐林業）：木を伐らず落下した果実を収穫し実生用の種を残す（または成長速度以下で成熟株のみ伐採する）", "陸生植物例子（如巴西堅果或竹材／選擇性伐木）：在不砍樹下採收天然落果並留種再生（或以低於再生速率僅採伐成熟竹／林木）")
        ],
        modelAnswer: L(
          "Maximum sustainable yield (MSY) is the highest annual harvest that can be taken indefinitely without depleting the population, occurring where net population growth is fastest—around 50% of carrying capacity (0.5 K)—so harvest rate does not exceed regeneration rate. In marine fisheries such as Atlantic cod (which collapsed in 1992 after exceeding MSY), sustainable management enforces catch quotas below MSY, minimum mesh sizes to spare juveniles, and closed spawning reserves. For terrestrial plants, harvesting wild Brazil nuts gathers fallen fruits without felling canopy trees and leaves enough seeds for regeneration (or selective bamboo/timber harvesting removes only mature stems slower than regrowth).",
          "最大持続収量 (MSY) とは資源を減らさずに永続的に取り続けられる最大収穫量で、増加速度が最大の約 0.5 K 付近にあり、収穫速度が再生産速度を超えないようにする指標です。乱獲で1992年に崩壊したタイセイヨウダラでは、MSY 未満の漁獲枠・幼魚を逃がす網目規制・産卵禁漁区が持続的利用に必要です。陸上植物では、ブラジルナッツのように木を伐らず落下果実を収穫して発芽用種子を残す方法（または竹や択伐林業で成長速度以下に成熟幹のみ切る方法）が持続的です。",
          "最大可持續產量 (MSY) 指在不耗損種群下能無限期維持的最大年採捕量，出現在增長最快的約一半環境承載力 (0.5 K)，確保採捕率不超過再生長率。在大西洋鱈魚漁業中（1992 年曾因超越 MSY 崩潰），可持續管理需訂立低於 MSY 的配額、規定較大網目放走幼魚及保護產卵區。在陸生植物方面，巴西堅果只採集跌落果實而不砍伐母樹並留足更新種子（或竹材與擇伐林業只按低於再生速率採伐成熟莖幹）。"
        )
      },

      {
        id: "d4-2-q06",
        type: "short",
        ahl: false,
        difficulty: 3,
        ref: "D4.2.8",
        paper: "1B",
        commandTerm: "Explain",
        marks: 5,
        data: L(
          eutrophicationBodSvg("en"),
          eutrophicationBodSvg("ja"),
          eutrophicationBodSvg("zh")
        ),
        stem: L(
          "The aligned graphs show biochemical oxygen demand (BOD) and dissolved oxygen (DO) concentrations along a river where excess agricultural fertiliser enters at 0 km. (a) Describe the changes in BOD and DO between 0 km and 10 km downstream, quoting values from the graphs (2 marks). (b) Explain the biological sequence causing dissolved oxygen to fall into the hypoxia zone between 5 km and 10 km (3 marks).",
          "グラフは農地からの過剰肥料が 0 km 地点で流入した河川の下流における生物化学的酸素要求量 (BOD) と溶存酸素 (DO) 濃度の変化を示している。(a) グラフの数値を引用して、0 km から 10 km までの BOD と DO の変化を述べよ (2点)。(b) 5 km から 10 km の間で溶存酸素が貧酸素帯へ低下する生物学的過程を説明せよ (3点)。",
          "上下對齊圖表顯示過量農業肥料在 0 km 處流入河流後，沿下游河段的生化需氧量 (BOD) 與溶解氧 (DO) 濃度變化。(a) 引用圖表數值，描述 0 km 至 10 km 之間 BOD 與 DO 的變化（2 分）。(b) 解釋 5 km 至 10 km 間溶解氧跌入缺氧帶的生物學過程（3 分）。"
        ),
        markscheme: [
          L("(a) BOD rises sharply from 2 mg dm⁻³ at 0 km to a peak of 27 mg dm⁻³ at 5 km (then falls slightly to 20 mg dm⁻³ at 10 km)", "(a) BOD は 0 km の 2 mg dm⁻³ から 5 km でピークの 27 mg dm⁻³ へ急上昇し、10 km では 20 mg dm⁻³ となる", "(a) BOD 由 0 km 的 2 mg dm⁻³ 急升至 5 km 的峰值 27 mg dm⁻³（10 km 為 20 mg dm⁻³）"),
          L("(a) Dissolved oxygen drops steeply from 9.0 mg dm⁻³ at 0 km down to 2.0 mg dm⁻³ at 5 km and reaches a minimum of 1.6 mg dm⁻³ (hypoxia < 3 mg dm⁻³) at 10 km", "(a) 溶存酸素は 0 km の 9.0 mg dm⁻³ から 5 km で 2.0 mg dm⁻³、10 km で最低 1.6 mg dm⁻³（貧酸素帯）まで急減する", "(a) 溶解氧由 0 km 的 9.0 mg dm⁻³ 驟降至 5 km 的 2.0 mg dm⁻³，並於 10 km 達最低點 1.6 mg dm⁻³（缺氧帶 < 3 mg dm⁻³）"),
          L("(b) Leached nitrates and phosphates fuel a dense surface algal bloom", "(b) 溶脱した硝酸塩とリン酸塩が表層で藻類の異常増殖（アオコ）を引き起こす", "(b) 淋溶流入的硝酸鹽與磷酸鹽引發表層藻類爆發（藻華）"),
          L("(b) Surface algae block sunlight, killing submerged aquatic plants (and algae later die too)", "(b) 藻類の層が太陽光を遮り水底の沈水植物が枯死し、藻類自体も死滅して大量の有機物が生じる", "(b) 表層藻類遮擋陽光導致沉水植物死亡（隨後藻類亦大量死亡）"),
          L("(b) Aerobic saprotrophic bacteria multiply rapidly and decompose the dead organic matter by aerobic cell respiration, surging BOD and depleting dissolved O₂", "(b) 大量の死骸を分解するため好気性腐生細菌が急増して好気呼吸で酸素を消費し、BOD が上がって溶存酸素が枯渇する", "(b) 需氧腐生細菌大量繁殖並透過需氧細胞呼吸分解死去有機物，使 BOD 飆升並耗盡水中溶解氧")
        ],
        modelAnswer: L(
          "(a) Between 0 km and 5 km, BOD surges from 2 to 27 mg dm⁻³ (remaining high at 20 mg dm⁻³ at 10 km), while dissolved oxygen plunges from 9.0 mg dm⁻³ at 0 km to 2.0 mg dm⁻³ at 5 km and 1.6 mg dm⁻³ at 10 km, well inside the hypoxia zone (< 3 mg dm⁻³). (b) Leached nitrate and phosphate fertilisers stimulate a rapid surface algal bloom that blocks light from reaching submerged plants, killing them. As algae and submerged plants die, aerobic saprotrophic bacteria multiply to decompose the dead organic matter via aerobic respiration, surging BOD and stripping dissolved O₂ from the water.",
          "(a) 0 km から 5 km にかけて BOD は 2 から 27 mg dm⁻³ へ急増し（10 km でも 20 mg dm⁻³）、溶存酸素は 0 km の 9.0 mg dm⁻³ から 5 km で 2.0 mg dm⁻³、10 km で貧酸素帯の 1.6 mg dm⁻³ まで急落する。(b) 溶脱した硝酸塩・リン酸塩が表層の藻類を異常増殖させて光を遮り沈水植物を枯らす。大量の死んだ藻類と植物を好気性腐生細菌が好気呼吸で分解するため BOD が急増し、溶存酸素が奪われて貧酸素状態になる。",
          "(a) 由 0 km 至 5 km，BOD 由 2 急升至 27 mg dm⁻³（10 km 仍高企於 20 mg dm⁻³），同時溶解氧由 0 km 的 9.0 mg dm⁻³ 驟降至 5 km 的 2.0 mg dm⁻³ 及 10 km 的最低值 1.6 mg dm⁻³（已深入低於 3 mg dm⁻³ 的缺氧帶）。(b) 淋溶入河的硝酸鹽與磷酸鹽引發藻華，阻擋陽光殺死沉水植物；大量死去的藻類與水草經需氧腐生細菌進行需氧呼吸分解，令 BOD 暴漲並耗盡水中溶解氧。"
        )
      },

      {
        id: "d4-2-q07",
        type: "multi",
        ahl: false,
        difficulty: 2,
        ref: "D4.2.7",
        paper: "1A",
        stem: L(
          "Which practices or outcomes directly threaten the long-term sustainability of intensive agriculture? Select ALL that apply.",
          "集約的農業の長期的な持続可能性を直接脅かす要因をすべて選べ。",
          "下列哪些做法或後果直接威脅集約化農業的長期可持續性？(選出所有適用者)"
        ),
        options: [
          L("Ploughing soils and leaving bare fields exposed to wind and rain erosion", "耕起して裸地を風雨による土壌浸食にさらすこと", "翻耕土地並讓農田裸露於風雨侵蝕下"),
          L("Heavy reliance on fossil-fuel energy for synthetic fertiliser manufacture and machinery", "化学肥料の製造と農業機械における化石燃料への高い依存", "高度依賴化石燃料生產人工肥料及驅動農機"),
          L("Planting vast uniform monocultures susceptible to rapid pest or pathogen spread", "害虫や病原体が急速に広がりやすい広大な単一栽培 (モノカルチャー)", "大面積種植易受病蟲害迅速蔓延的單一基因作物"),
          L("Excess soluble nitrate leaching below root zones into waterways", "余剰の硝酸塩が根域より下へ溶脱して河川へ流出すること", "過量可溶性硝酸鹽淋溶至根區以下並流入河道"),
          L("Rotating nitrogen-fixing legume cover crops to rebuild soil humus", "土壌腐植を増やすための窒素固定マメ科被覆作物の輪作", "輪作固氮豆科覆蓋作物以補充土壤腐殖質")
        ],
        answer: [0, 1, 2, 3],
        explanation: L(
          "Soil erosion (A), fossil-fuel carbon footprint (B), monoculture vulnerability (C) and nutrient leaching (D) are all listed agricultural threats in D4.2.7. Rotating legume cover crops (E) improves sustainability.",
          "土壌浸食 (A)・高い炭素フットプリント (B)・単一栽培の脆弱性 (C)・養分溶脱 (D) が D4.2.7 の持続性への脅威です。マメ科被覆作物の輪作 (E) は持続性を高める工夫です。",
          "土壤侵蝕 (A)、高化石燃料碳足跡 (B)、單一耕作脆弱性 (C) 及養分淋溶 (D) 均是 D4.2.7 指出的農業威脅；輪作固氮豆科覆蓋作物 (E) 則有助提升可持續性。"
        )
      },

      {
        id: "d4-2-q08",
        type: "short",
        ahl: false,
        difficulty: 3,
        ref: "D4.2.9",
        paper: "1B",
        commandTerm: "Calculate",
        marks: 5,
        data: L(
          "<p>Ecologists measured persistent mercury concentrations in muscle/lipid tissue across four trophic levels in a contaminated coastal bay (illustrative data).</p>" +
          "<table><tr><th>Organism (trophic level)</th><th>Mean mercury concentration / μg kg<sup>−1</sup></th></tr>" +
          "<tr><td>Phytoplankton (1)</td><td>12</td></tr>" +
          "<tr><td>Copepod zooplankton (2)</td><td>84</td></tr>" +
          "<tr><td>Herring (3)</td><td>630</td></tr>" +
          "<tr><td>Osprey (4)</td><td>5 040</td></tr></table>",
          "<p>汚染された沿岸湾において、4つの栄養段階の生物組織中の水銀濃度を測定した（説明用データ）。</p>" +
          "<table><tr><th>生物（栄養段階）</th><th>平均水銀濃度 / μg kg<sup>−1</sup></th></tr>" +
          "<tr><td>植物プランクトン (1)</td><td>12</td></tr>" +
          "<tr><td>カイアシ類動物プランクトン (2)</td><td>84</td></tr>" +
          "<tr><td>ニシン (3)</td><td>630</td></tr>" +
          "<tr><td>ミサゴ (4)</td><td>5 040</td></tr></table>",
          "<p>生態學家在受污染海灣測量四個營養級生物組織內的持久性汞濃度（示意數據）。</p>" +
          "<table><tr><th>生物（營養級）</th><th>平均汞濃度 / μg kg<sup>−1</sup></th></tr>" +
          "<tr><td>浮游植物 (1)</td><td>12</td></tr>" +
          "<tr><td>橈足類浮游動物 (2)</td><td>84</td></tr>" +
          "<tr><td>鯡魚 (3)</td><td>630</td></tr>" +
          "<tr><td>鶚 (4)</td><td>5 040</td></tr></table>"
        ),
        stem: L(
          "(a) Calculate the overall magnification factor of mercury from phytoplankton (trophic level 1) to ospreys (trophic level 4) (1 mark). (b) Distinguish between bioaccumulation and biomagnification (2 marks). (c) Explain why mercury reaches 5 040 μg kg<sup>−1</sup> in ospreys even though each predator eats prey containing far lower concentrations (2 marks).",
          "(a) 植物プランクトン (1) からミサゴ (4) までの水銀濃度の総濃縮倍率を計算せよ (1点)。(b) 生物蓄積と生物濃縮の違いを述べよ (2点)。(c) 餌の魚よりはるかに高い 5 040 μg kg<sup>−1</sup> がミサゴで生じる理由を説明せよ (2点)。",
          "(a) 計算汞濃度從浮游植物 (營養級 1) 至鶚 (營養級 4) 的總放大倍數（1 分）。(b) 區分生物累積與生物放大（2 分）。(c) 解釋為何雖然鶚捕食的魚類汞濃度低得多，鶚體內卻能達到 5 040 μg kg<sup>−1</sup>（2 分）。"
        ),
        markscheme: [
          L("(a) Magnification factor = 5 040 ÷ 12 = 420× (420-fold)", "(a) 総濃縮倍率 = 5 040 ÷ 12 = 420 倍", "(a) 總放大倍數 = 5 040 ÷ 12 = 420 倍"),
          L("(b) Bioaccumulation: build-up of a persistent toxin within one individual over its lifetime", "(b) 生物蓄積：1個体の生涯を通じて体内に難分解性物質が蓄積すること", "(b) 生物累積：持久性毒物在單一個體一生中於體內累積"),
          L("(b) Biomagnification: progressive increase in toxin concentration up successive trophic levels", "(b) 生物濃縮：食物連鎖の上位の栄養段階ほど単位質量あたりの濃度が増大すること", "(b) 生物放大：毒物濃度沿食物鏈向較高營養級逐級遞增"),
          L("(c) Mercury is non-biodegradable and binds strongly to tissues/lipids, so it is retained rather than excreted", "(c) 水銀は生分解されず組織や脂質に強く結合するため、排出されずに体内に残る", "(c) 汞無法生物降解並緊密結合於組織／脂質中，不會被排出而留在體內"),
          L("(c) ~90% of biomass/energy is lost as respiratory heat at each trophic transfer, so predators eat large masses of prey and concentrate persistent mercury into a much smaller predator biomass", "(c) 各段階でバイオマスの約90%は呼吸熱などで失われるため、上位捕食者は大量の餌を食べて水銀をより少ない自身のバイオマスへ濃縮する", "(c) 每個營養級約 90% 生物量隨呼吸熱散失，捕食者須攝食大量獵物並把持久汞濃縮到較小的自身生物量中")
        ],
        modelAnswer: L(
          "(a) 5 040 ÷ 12 = 420× higher in ospreys than in phytoplankton. (b) Bioaccumulation is the build-up of a persistent pollutant within a single organism over time, whereas biomagnification is the increasing concentration of that pollutant across higher trophic levels. (c) Mercury is non-biodegradable and binds tightly to body tissues, so it is not excreted. Because ~90% of prey biomass is lost at each trophic transfer (via respiration and egestion), an osprey eats large total quantities of fish over time and retains almost all their mercury within a much smaller total biomass.",
          "(a) 5 040 ÷ 12 = 420 倍。(b) 生物蓄積は1個体の体内に時間をかけて汚染物質が溜まること、生物濃縮は食物連鎖の上位ほど濃度が増すことである。(c) 水銀は分解されず組織に強く結合して排出されない一方、各栄養段階ではバイオマスの約90%が呼吸や排出で失われるため、ミサゴは大量の魚を食べてその中の水銀を自身の小さなバイオマスへ濃縮する。",
          "(a) 5 040 ÷ 12 = 420 倍。(b) 生物累積指單一個體一生中體內毒物累積，而生物放大指毒物濃度沿食物鏈逐級上升。(c) 汞無法生物降解並緊密結合於組織中難於排出；同時每一營養級約 90% 生物量經呼吸與排遺散失，故鶚長期大量進食魚類後，把獵物體內幾乎全部汞濃縮進自己較小的總生物量之中。"
        )
      },

      {
        id: "d4-2-q09",
        type: "mcq",
        ahl: false,
        difficulty: 2,
        ref: "D4.2.10",
        paper: "1A",
        stem: L(
          "How do microplastics (&lt; 5 mm) differ from macroplastics in the way they harm marine food webs?",
          "海洋の食物網に対する害の与え方において、マイクロプラスチック（5 mm 未満）はマクロプラスチックとどのように異なるか。",
          "在危害海洋食物網的方式上，微塑膠（&lt; 5 mm）與大型塑膠有何不同？"
        ),
        options: [
          L("Microplastics biodegrade completely within days, whereas macroplastics persist for months.", "マイクロプラスチックは数日で完全に生分解されるが、マクロプラスチックは数か月残る。", "微塑膠在數天內完全生物降解，大型塑膠則存留數個月。"),
          L("Microplastics are ingested by zooplankton and filter feeders, impairing nutrient intake and carrying adsorbed toxic chemicals up food chains, whereas macroplastics mainly entangle or block digestive tracts of larger animals.", "マイクロプラスチックは動物プランクトンやろ過摂食者に摂取され、栄養吸収を妨げ吸着した有害物質ごと食物連鎖を上昇するのに対し、マクロプラスチックは主に大型動物への絡まりや消化管閉塞を起こす。", "微塑膠被浮游動物與濾食動物吞食，阻礙養分攝取並把吸附的有毒化學物帶上食物鏈；大型塑膠主要纏繞大型動物或堵塞其消化道。"),
          L("Microplastics supply usable glucose to marine photoautotrophs.", "マイクロプラスチックは海洋の光独立栄養生物に利用可能なグルコースを供給する。", "微塑膠為海洋光能自養生物提供可用葡萄糖。"),
          L("Only macroplastics contain non-biodegradable carbon polymers.", "生分解されにくい炭素ポリマーを含むのはマクロプラスチックだけである。", "只有大型塑膠含有不可生物降解的碳聚合物。")
        ],
        answer: 1,
        explanation: L(
          "B is correct: both macroplastics and microplastics are non-biodegradable polymers, but tiny microplastics enter the base of marine food webs via filter feeders and zooplankton while carrying adsorbed toxins.",
          "B が正解です。どちらも生分解されませんが、マイクロプラスチックは動物プランクトンや二枚貝など食物網の下位から入り込み、吸着した有害物質も運びます。",
          "B 正確：兩者皆難以降解，但微塑膠會被浮游動物與濾食者吞食而進入食物網底層並攜帶吸附毒物。"
        )
      },

      {
        id: "d4-2-q10",
        type: "mcq",
        ahl: false,
        difficulty: 2,
        ref: "D4.2.11",
        paper: "1A",
        stem: L(
          "In Hinewai Reserve (New Zealand), why did managers leave introduced European gorse (<em>Ulex europaeus</em>) standing instead of clearing it with herbicides when rewilding former farmland?",
          "ニュージーランドのヒネワイ保護区では、かつての農地を再野生化する際、なぜ外来種のハリエニシダ (<em>Ulex europaeus</em>) を除草剤で刈り払わずに残したのか。",
          "在新西蘭希內懷保護區再野化舊農地時，管理員為何沒有用除草劑清除外來荊豆 (<em>Ulex europaeus</em>)，反而讓它留存？"
        ),
        options: [
          L("Gorse is a shade-tolerant climax tree that replaces all native forests.", "ハリエニシダは耐陰性の極相樹でありすべての在来林に置き換わるため。", "荊豆是耐蔭頂級喬木，能取代所有本地森林。"),
          L("Gorse acted as a nurse canopy—stabilising soil, fixing nitrogen and sheltering native seedlings—before taller native trees shaded the gorse out naturally.", "ハリエニシダが土壌を安定させ窒素固定し在来樹の実生を風や霜から守る保育樹冠として働き、やがて背の高い在来木に日陰で自然に置換されるため。", "荊豆充當保育林冠——穩固土壤、固氮並保護本地樹苗免受風霜吹襲——其後較高大的本地喬木自然把喜陽的荊豆遮蔭淘汰。"),
          L("Gorse prevented all saprotrophic fungi from decomposing leaf litter.", "ハリエニシダがすべての腐生菌による落葉分解を防ぐため。", "荊豆阻止所有腐生真菌分解落葉。"),
          L("Gorse encouraged feral goats and sheep to graze native shrubs.", "ハリエニシダが野生化ヤギやヒツジに在来低木を食べさせるため。", "荊豆吸引野山羊與綿羊啃食本地灌木。")
        ],
        answer: 1,
        explanation: L(
          "At Hinewai Reserve, once grazing livestock were removed, gorse served as an effective nurse canopy that fixed nitrogen and protected young native seedlings until regenerating native forest overtopped and shaded out the light-demanding gorse.",
          "ヒネワイ保護区では放牧家畜を排除した後、ハリエニシダが窒素固定と実生保護の保育樹冠として機能し、成長した在来林が上を覆うと陽性のハリエニシダは自然に消えました。",
          "在希內懷保護區移除牲畜後，荊豆充當保育林冠固氮並遮風擋霜保護本地幼苗，待本地喬木長高穿透後便遮光淘汰荊豆。"
        )
      },

      {
        id: "d4-2-q11",
        type: "short",
        ahl: false,
        difficulty: 2,
        ref: "D4.2.9–11",
        paper: "2",
        commandTerm: "Outline",
        marks: 4,
        stem: L(
          "Outline how DDT biomagnification harmed top predatory birds such as ospreys or peregrine falcons (2 marks), and outline two management actions typical of ecosystem rewilding (2 marks).",
          "DDT の生物濃縮がミサゴやハヤブサなどの上位猛禽類に与えた害を概説し (2点)、生態系の再野生化 (rewilding) に典型的な管理手法を2つ概説せよ (2点)。",
          "概述 DDT 生物放大如何損害鶚或遊隼等頂級猛禽（2 分），並概述兩項典型的生態再野化管理措施（2 分）。"
        ),
        markscheme: [
          L("DDT is non-biodegradable and lipid-soluble, magnifying up aquatic/terrestrial food chains to high concentrations in apex raptors", "DDT は難分解性で脂溶性のため、食物連鎖の上位の猛禽類で高濃度に濃縮される", "DDT 不可生物降解且具脂溶性，沿食物鏈放大至頂級猛禽達高濃度"),
          L("High DDT disrupts calcium metabolism/deposition in egg production, causing thin fragile eggshells that break during incubation and reduce breeding success", "高濃度の DDT がカルシウム沈着を阻害し、卵殻が薄く壊れやすくなって孵化失敗と個体数激減を招いた", "高濃度 DDT 干擾輸卵管鈣沉積，引致蛋殼變薄易碎而在孵化時破裂，降低繁殖成功"),
          L("Rewilding action 1: halting intensive human management such as livestock grazing, mowing or chemical spraying to permit natural regeneration", "再野生化 1：家畜放牧・刈り取り・農薬散布などの人為的管理を止め、自然再生を許す", "再野化措施 1：停止放牧、割草或噴灑農化品等高強度人為干預，讓植被自然再生"),
          L("Rewilding action 2: reconnecting fragmented habitats (wildlife corridors) and/or reintroducing missing keystone apex predators/seed dispersers (or controlling invasive species)", "再野生化 2：分断された生息地の連結（コリドー）、および／または失われたキーストーン捕食者・種子散布者の再導入（または外来種管理）", "再野化措施 2：連接破碎生境（生態走廊）及／或重新引入關鍵頂級捕食者或種子散播者（或控制外來入侵種）")
        ],
        modelAnswer: L(
          "Because DDT is lipophilic and non-biodegradable, it magnifies up food chains into top predatory birds, where it interferes with calcium deposition during eggshell formation—producing thin, brittle shells that crush under brooding adults. Typical rewilding actions include halting grazing, mowing and herbicide use to let native communities regenerate naturally (as at Hinewai Reserve), reconnecting fragmented habitats with wildlife corridors, and reintroducing missing keystone predators or seed dispersers.",
          "脂溶性で難分解性の DDT は食物連鎖を経て上位猛禽類に濃縮され、卵殻形成時のカルシウム沈着を阻害して殻を薄く脆くし、抱卵中に割れて繁殖を阻害しました。再野生化の代表的な手法は、ヒネワイ保護区のように家畜放牧や除草剤散布を止めて自然再生に委ねること、分断された生息地をつなぐこと、失われたキーストーン捕食者や種子散布者を再導入することです。",
          "由於 DDT 具脂溶性且無法生物降解，它沿食物鏈放大至頂級猛禽體內，干擾蛋殼形成時的鈣沉積，產生過薄易碎的蛋殼而在孵蛋時破裂。典型的再野化措施包括停止放牧、除草及施用除草劑以讓本地群落自然更新（如希內懷保護區），以生態走廊連接破碎生境，以及重新引入失去的關鍵捕食者或種子散播者。"
        )
      },

      {
        id: "d4-2-q12",
        type: "mcq",
        ahl: true,
        difficulty: 2,
        ref: "D4.2.12",
        paper: "1A",
        stem: L(
          "Which statement best illustrates a BIOTIC cause driving ecological succession on cooled volcanic rock?",
          "冷えた火山岩上で進む生態遷移において、生物的要因 (biotic cause) が遷移を駆動している例として最も適切なものはどれか。",
          "下列哪項陳述最準確說明「生物因素」如何推動冷卻火山岩上的生態演替？"
        ),
        options: [
          L("Lava cooling to form solid basalt rock after a volcanic eruption.", "噴火後に溶岩が冷えて硬い玄武岩になること。", "火山爆發後熔岩冷卻凝固成堅硬玄武岩。"),
          L("Pioneer lichens secreting weak acids to weather rock and adding organic humus so mosses and herbs can later root.", "先駆種の地衣類が弱酸を分泌して岩石を風化させ腐植を加えることで、後にコケや草本が根を下ろせるようにすること。", "先驅地衣分泌弱酸風化岩石並累積有機腐殖質，讓苔蘚和草本植物得以生根。"),
          L("Seasonal monsoon winds blowing salt spray across the bare cliff.", "季節風が裸の崖に塩水のしぶきを吹き付けること。", "季候風把海水鹽霧吹向光禿懸崖。"),
          L("A glacier melting backward to expose bare mineral gravel.", "氷河が後退して裸の砂礫を露出させること。", "冰川後退露出光禿礦物礫石。")
        ],
        answer: 1,
        explanation: L(
          "B describes living organisms (pioneer lichens) modifying abiotic substrate conditions (rock weathering and humus build-up), which is a biotic driver of succession. A, C and D are purely abiotic events.",
          "B は生きている生物（地衣類）が岩を風化し腐植をつくって次の種のための土壌条件を変える生物的要因です。A・C・D は非生物的現象です。",
          "B 描述生物（先驅地衣）透過風化岩石與累積腐殖質改變非生物環境條件，屬於推動演替的生物因素；A、C、D 均純屬非生物事件。"
        )
      },

      {
        id: "d4-2-q13",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "D4.2.13",
        paper: "1B",
        commandTerm: "Describe",
        marks: 5,
        data: L(
          "<p>Ecologists surveyed four stages along a primary succession chronosequence on newly exposed glacial moraine (illustrative data).</p>" +
          "<table><tr><th>Successional stage</th><th>Mean plant height / m</th><th>Primary production / g m<sup>−2</sup> yr<sup>−1</sup></th><th>Plant &amp; animal species richness</th><th>Food-web links per species</th><th>Soil nitrogen recycled / kg ha<sup>−1</sup> yr<sup>−1</sup></th></tr>" +
          "<tr><td>1. Pioneer lichens</td><td>0.03</td><td>40</td><td>8</td><td>1.4</td><td>3</td></tr>" +
          "<tr><td>2. Shrub thicket</td><td>1.8</td><td>310</td><td>24</td><td>2.6</td><td>28</td></tr>" +
          "<tr><td>3. Young woodland</td><td>9.5</td><td>790</td><td>41</td><td>4.1</td><td>64</td></tr>" +
          "<tr><td>4. Climax forest</td><td>26.0</td><td>1 160</td><td>56</td><td>5.8</td><td>98</td></tr></table>",
          "<p>新たに露出した氷河モレーン上の一次遷移における4段階を調査したデータ（説明用）。</p>" +
          "<table><tr><th>遷移段階</th><th>平均植物高 / m</th><th>一次生産 / g m<sup>−2</sup> yr<sup>−1</sup></th><th>動植物の種数</th><th>1種あたりの食物網リンク数</th><th>土壌窒素循環量 / kg ha<sup>−1</sup> yr<sup>−1</sup></th></tr>" +
          "<tr><td>1. 先駆地衣類</td><td>0.03</td><td>40</td><td>8</td><td>1.4</td><td>3</td></tr>" +
          "<tr><td>2. 低木林</td><td>1.8</td><td>310</td><td>24</td><td>2.6</td><td>28</td></tr>" +
          "<tr><td>3. 若齢林</td><td>9.5</td><td>790</td><td>41</td><td>4.1</td><td>64</td></tr>" +
          "<tr><td>4. 極相林</td><td>26.0</td><td>1 160</td><td>56</td><td>5.8</td><td>98</td></tr></table>",
          "<p>生態學家沿剛露出的冰川冰磧調查初生演替四個階段的變化（示意數據）。</p>" +
          "<table><tr><th>演替階段</th><th>平均植物高度 / m</th><th>初級生產力 / g m<sup>−2</sup> yr<sup>−1</sup></th><th>動植物物種豐富度</th><th>每種食物網連結數</th><th>土壤氮循環量 / kg ha<sup>−1</sup> yr<sup>−1</sup></th></tr>" +
          "<tr><td>1. 先驅地衣期</td><td>0.03</td><td>40</td><td>8</td><td>1.4</td><td>3</td></tr>" +
          "<tr><td>2. 灌木叢期</td><td>1.8</td><td>310</td><td>24</td><td>2.6</td><td>28</td></tr>" +
          "<tr><td>3. 幼林期</td><td>9.5</td><td>790</td><td>41</td><td>4.1</td><td>64</td></tr>" +
          "<tr><td>4. 頂級森林</td><td>26.0</td><td>1 160</td><td>56</td><td>5.8</td><td>98</td></tr></table>"
        ),
        stem: L(
          "(a) Identify and describe ALL FIVE primary succession trends shown in the table from Stage 1 to Stage 4, quoting figures to support two of the trends (3 marks). (b) Explain why nutrient cycling rises from 3 to 98 kg ha<sup>−1</sup> yr<sup>−1</sup> by Stage 4 (2 marks).",
          "(a) 段階1から段階4にかけて表に示された5つの一次遷移傾向をすべて挙げて記述し、そのうち2つについて表の数値を引用せよ (3点)。(b) 段階4までに土壌窒素循環量が 3 から 98 kg ha<sup>−1</sup> yr<sup>−1</sup> へ増加する理由を説明せよ (2点)。",
          "(a) 指出並描述表中由階段 1 至階段 4 所顯示的全部五項初生演替趨勢，並引用數據支持其中兩項趨勢（3 分）。(b) 解釋為何至階段 4 時土壤氮循環量由 3 升至 98 kg ha<sup>−1</sup> yr<sup>−1</sup>（2 分）。"
        ),
        markscheme: [
          L("(a) All five increase from Stage 1 to Stage 4: (1) plant size/height, (2) primary production, (3) species diversity/richness, (4) food-web complexity, and (5) amount of nutrient cycling", "(a) 段階1→4で5つすべてが増加する：①植物の大きさ（高さ）、②一次生産、③種多様性、④食物網の複雑さ、⑤栄養塩循環量", "(a) 五項均由階段 1 至 4 遞增：(1) 植物體型／高度、(2) 初級生產力、(3) 物種多樣性、(4) 食物網複雜度，以及 (5) 養分循環量"),
          L("(a) First quoted data trend supporting rise (e.g. mean plant height rises from 0.03 m to 26.0 m OR primary production increases 29-fold from 40 to 1 160 g m⁻² yr⁻¹)", "(a) 数値引用 1（例：平均植物高が 0.03 m → 26.0 m、または一次生産が 40 → 1 160 g m⁻² yr⁻¹）", "(a) 引述第一項趨勢數據（例如平均高度由 0.03 m 升至 26.0 m，或初級生產力由 40 升至 1 160 g m⁻² yr⁻¹）"),
          L("(a) Second distinct quoted data trend (e.g. species richness rises from 8 to 56 OR food-web links per species rise from 1.4 to 5.8)", "(a) 数値引用 2（例：動植物種数が 8 → 56、または食物網リンク数が 1.4 → 5.8）", "(a) 引述第二項趨勢數據（例如動植物物種數由 8 升至 56，或每種食物網連結數由 1.4 升至 5.8）"),
          L("(b) Accumulating leaf litter and roots build thick organic soil/humus and support abundant nitrogen-fixing organisms and decomposers (saprotrophs/detritivores)", "(b) 落葉・枯死根の蓄積により腐植土が発達し、窒素固定生物や分解者（腐生生物・デトリタス食者）が増えるため", "(b) 枯枝落葉與根系累積建立深厚腐殖質土壤，並供養大量固氮生物及分解者（腐生生物與食碎屑動物）"),
          L("(b) Deeper root networks and mycorrhizal fungi rapidly absorb mineralised nutrients back into plant biomass rather than losing them by leaching", "(b) 深い根系と菌根菌が無機化された養分を溶脱前に素早く再吸収し、系内で循環させるため", "(b) 深層根系與菌根真菌在養分淋溶前迅速重新吸收礦化離子回植物體內")
        ],
        modelAnswer: L(
          "(a) All five features increase steadily from pioneer lichens to climax forest: plant size (height rises from 0.03 m to 26.0 m), primary production (rises 29-fold from 40 to 1 160 g m⁻² yr⁻¹), species diversity (richness increases from 8 to 56), food-web complexity (links per species rise from 1.4 to 5.8), and nutrient cycling (nitrogen recycled climbs from 3 to 98 kg ha⁻¹ yr⁻¹). (b) Accumulating organic litter builds humus-rich soil supporting active saprotrophs, detritivores and nitrogen-fixing microbes that mineralise dead matter, while deep tree roots and mycorrhizae tightly recapture ions inside the forest rather than letting them wash away.",
          "(a) 段階1から4にかけて、①植物の大きさ (0.03 m → 26.0 m)、②一次生産 (40 → 1 160 g m⁻² yr⁻¹)、③種多様性 (8 → 56種)、④食物網の複雑さ (1種あたりリンク 1.4 → 5.8)、⑤栄養塩循環量 (3 → 98 kg ha⁻¹ yr⁻¹) の5つすべてが一貫して増加する。(b) 落ち葉などの有機物が厚い腐植土をつくり分解者や窒素固定菌が活発に無機化を進めるとともに、発達した深い根系と菌根菌が流亡を防いで養分を素早く再吸収するからである。",
          "(a) 由先驅期至頂級森林，五項指標持續上升：植物體型（高度由 0.03 m 升至 26.0 m）、初級生產力（由 40 升至 1 160 g m⁻² yr⁻¹）、物種豐富度（8 至 56 種）、食物網複雜度（每種連結由 1.4 升至 5.8）及養分循環量（3 至 98 kg ha⁻¹ yr⁻¹）。(b) 累積枯落物形成富含腐殖質的土壤，供養大量分解者與固氮微生物礦化有機物，而深根系與菌根在養分流失前迅速吸收離子，在林內緊密循環。"
        )
      },

      {
        id: "d4-2-q14",
        type: "mcq",
        ahl: true,
        difficulty: 2,
        ref: "D4.2.14",
        paper: "1A",
        stem: L(
          "In an ancient deciduous forest, a large mature beech tree blows down in a storm. Sun-loving herbs and birch saplings colonise the sunlit gap, followed by young oaks, and after 80 years shade-tolerant beech trees once again close the canopy. What process does this illustrate?",
          "古い落葉樹林で成熟したブナの巨木が嵐で倒れた。日の当たるギャップには陽性の草本とシラカバの幼木が入り、やがてナラに置き換わり、80年後には再び耐陰性のブナが林冠を閉じた。この過程は何を示すか。",
          "在古老落葉林中，一棵成熟山毛櫸大樹在風暴中倒下。喜陽草本與樺樹幼苗迅速佔據透光林窗，隨後被年輕橡樹取代，80 年後耐蔭山毛櫸再次閉合林冠。這過程說明了甚麼？"
        ),
        options: [
          L("Primary succession on sterile bedrock", "無菌の基盤岩上で起こる一次遷移", "無菌裸岩上的初生演替"),
          L("Cyclical succession", "周期的遷移", "週期性演替"),
          L("Plagioclimax caused by wetland drainage", "湿地排水による偏向極相", "濕地排水造成的偏途頂級群落"),
          L("Biomagnification across trophic levels", "栄養段階をまたぐ生物濃縮", "跨營養級生物放大")
        ],
        answer: 1,
        explanation: L(
          "Repeated treefall gaps reset small patches locally through pioneer → intermediate → shade-tolerant climax stages in an ongoing loop, illustrating cyclical succession.",
          "倒木ギャップによって局所的に先駆種→中間種→耐陰性極相樹のサイクルが何度も繰り返される現象は周期的遷移の代表例です。",
          "林冠倒木反覆在局部形成林窗，使群落經歷先驅→中期→耐蔭頂級的循環重置，正是週期性演替。"
        )
      },

      {
        id: "d4-2-q15",
        type: "match",
        ahl: true,
        difficulty: 2,
        ref: "D4.2.12–15",
        paper: "1A",
        stem: L(
          "Match each ecological succession concept with its accurate description or example.",
          "生態遷移に関する各概念を、正確な説明または具体例と結び付けよ。",
          "把每個生態演替概念與其準確描述或例子配對。"
        ),
        pairs: [
          {
            left: L("Primary succession", "一次遷移", "初生演替"),
            right: L("Colonisation of newly cooled basalt lava starting with lichens where no soil exists.", "土壌のない冷却溶岩上で地衣類から始まる定着と発達。", "在毫無土壤的冷卻熔岩上由地衣開始定殖與發展。")
          },
          {
            left: L("Cyclical succession", "周期的遷移", "週期性演替"),
            right: L("Heathland heather passing repeatedly through pioneer, mature and degenerate phases.", "ヒースのギョリュウモドキが先駆・成熟・衰退の段階を何度も繰り返す現象。", "石楠灌叢反覆經歷先驅、成熟與衰老階段的循環。")
          },
          {
            left: L("Plagioclimax via grazing", "放牧による偏向極相", "放牧造成的偏途頂級"),
            right: L("Sheep continually nibbling tree seedlings so chalk grassland never becomes woodland.", "ヒツジが樹木の芽生えを食べ続けることで草地が森林へ進まない状態。", "綿羊持續啃食樹苗使白堊草地無法演替為林地。")
          },
          {
            left: L("Plagioclimax via drainage", "排水による偏向極相", "排水造成的偏途頂級"),
            right: L("Ditches lowering the wetland water table and arresting aquatic peat-moss succession.", "排水溝で地下水位を下げ、湿生・泥炭苔の遷移を停止させること。", "排水溝降低濕地地下水位，阻停水生泥炭蘚演替。")
          }
        ],
        explanation: L(
          "Primary succession starts without soil; cyclical succession repeats natural disturbance cycles; livestock grazing and wetland drainage are the two required human mechanisms causing arrested succession (plagioclimax).",
          "一次遷移は土壌なしから始まり、周期的遷移は自然な更新を繰り返し、放牧と湿地排水は遷移を止める偏向極相の2つの代表要因です。",
          "初生演替從無土基質開始；週期性演替反覆經歷自然循環；放牧與濕地排水是形成受阻演替（偏途頂級）的兩大典型人為機制。"
        )
      },

      {
        id: "d4-2-q16",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "D4.2.15",
        paper: "2",
        commandTerm: "Explain",
        marks: 4,
        stem: L(
          "Explain how livestock grazing and wetland drainage both cause arrested succession (plagioclimax), and predict what would happen if both human interventions were halted permanently.",
          "家畜の放牧と湿地の排水がどちらもどのように停止遷移（偏向極相、plagioclimax）を引き起こすか説明し、これら2つの人為的介入を恒久的に止めた場合に何が起こるか予測せよ。",
          "解釋牲畜放牧與濕地排水如何同樣引致受阻演替（偏途頂級群落），並預測若永久停止這兩項人為干預會發生甚麼變化。"
        ),
        markscheme: [
          L("Plagioclimax occurs when ongoing human disturbance halts succession before the natural climax community is reached", "偏向極相とは、継続的な人間活動により本来の極相群集に達する前に遷移が止められた状態である", "偏途頂級群落是指持續人為干擾在達至自然頂級群落前阻停演替"),
          L("Livestock grazing: sheep/cattle continually eat tree and shrub seedlings, maintaining open grassland or moorland instead of forest", "家畜の放牧：ヒツジやウシが樹木・低木の芽生えを食べ続けるため森林にならず草地が保たれる", "牲畜放牧：綿羊／牛群持續啃食喬木及灌木幼苗，把生境維持在草地或荒原而非森林"),
          L("Wetland drainage: ditches/pumps lower the water table, drying anaerobic soils and halting aquatic hydrosere/peatland succession", "湿地の排水：地下水位を下げて土壌を乾燥させ、本来の水生・泥炭形成遷移の進行を止める", "濕地排水：排水溝降低地下水位令厭氧土壤乾燥，阻停原本的水生或泥炭演替進程"),
          L("Prediction if halted: succession resumes—shrubs and tree saplings re-establish on former pasture, while rewetted ditches allow wetland/peat-forming species (and later carr woodland) to regenerate toward the natural climatic climax", "介入停止後の予測：遷移が再開し、牧草地には低木・高木が育って森林へ向かい、排水溝が閉じられて再湿潤化した湿地では泥炭植物から本来の極相へ向かって回復する", "停止干預後的預測：演替恢復推進——牧場長出灌木與喬木樹苗朝森林演替；重新蓄水的濕地則恢復喜濕泥炭物種並邁向自然氣候頂級群落")
        ],
        modelAnswer: L(
          "Both interventions create an arrested succession (plagioclimax) by blocking natural community development before the climatic climax. Livestock grazing prevents woodland establishment because sheep and cattle eat young tree seedlings, holding the community as open grassland or heather moorland. Wetland drainage lowers the water table, aerating and drying peat soils so aquatic/bog plants cannot persist and natural hydrosere succession stops. If grazing were halted and drainage ditches blocked, ecological succession would resume—shrubs and canopy trees would colonise the former pasture, and re-flooded wetlands would rebuild peat-forming vegetation toward their natural climax communities.",
          "家畜放牧も湿地排水も、本来の極相に至る前の段階で遷移を人為的に止めるため偏向極相を生み出します。放牧では家畜が樹木の芽生えを食べ尽くすため森林にならず草地が維持され、湿地排水では地下水位の低下と乾燥によって湿生遷移・泥炭形成が止まります。これらの介入を恒久的に止めれば遷移が再開し、旧牧草地は低木林を経て極相林へ、排水路を閉じた湿地は再び泥炭湿原や湿生林の極相へと向かいます。",
          "兩項人為干預均在達至自然氣候頂級前阻停群落演變，從而形成偏途頂級群落。牲畜放牧透過啃食樹苗阻止林冠閉合，把生境停留在草地或荒原；濕地排水則降低地下水位令泥炭層乾燥透氣，阻斷水生／泥炭蘚演替。若永久停止放牧並封堵排水溝，演替便會重新啟動——舊牧草地將長出灌木與喬木演替成森林，而重新蓄水的濕地亦會重建泥炭植被並走向自然頂級群落。"
        )
      }
    ]
  });
})();
