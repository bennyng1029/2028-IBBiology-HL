/* C1.3 Photosynthesis — IB Biology (first assessment 2025, SL & AHL). Original explanations; see docs/syllabus-c.md. */
(function () {
  "use strict";
  var L = function (en, ja, zh) { return { en: en, ja: ja, zh: zh }; };

  /* SVG 1: Absorption spectra (Chl a, Chl b, carotenoids) vs Action spectrum (400–700 nm) with colour axis */
  function spectraSvg(lang) {
    var T = {
      aria: {
        en: "Graph comparing absorption spectra of chlorophyll a, chlorophyll b and carotenoids with the overall action spectrum of photosynthesis from 400 to 700 nm",
        ja: "400〜700 nm におけるクロロフィルa・クロロフィルb・カロテノイドの吸収スペクトルと光合成全体の作用スペクトルを比較するグラフ",
        zh: "比較 400 至 700 nm 範圍內葉綠素 a、葉綠素 b 與類胡蘿蔔素的吸收光譜與整體光合作用作用光譜的圖表"
      },
      yLbl: { en: "Relative absorption / rate (%)", ja: "相対吸収率・光合成速度 (%)", zh: "相對吸收率／速率 (%)" },
      xLbl: { en: "Wavelength of light (nm)", ja: "光の波長 (nm)", zh: "光的波長 (nm)" },
      violet: { en: "Violet–blue", ja: "青紫", zh: "紫藍" },
      green: { en: "Green", ja: "緑", zh: "綠" },
      yellow: { en: "Yellow–orange", ja: "黄〜橙", zh: "黃橙" },
      red: { en: "Red", ja: "赤", zh: "紅" },
      act: { en: "Action spectrum (rate)", ja: "作用スペクトル (action spectrum)", zh: "作用光譜 (action spectrum)" },
      chla: { en: "Chlorophyll a", ja: "クロロフィルa (chlorophyll a)", zh: "葉綠素 a (chlorophyll a)" },
      chlb: { en: "Chlorophyll b", ja: "クロロフィルb (chlorophyll b)", zh: "葉綠素 b (chlorophyll b)" },
      caro: { en: "Carotenoids", ja: "カロテノイド (carotenoids)", zh: "類胡蘿蔔素 (carotenoids)" },
      cap: {
        en: "Comparison of pigment absorption spectra and the overall action spectrum across 400–700 nm (illustrative curves). Accessory pigments keep the action spectrum higher in the 470–550 nm region than chlorophyll a alone.",
        ja: "400〜700 nm にわたる色素の吸収スペクトルと光合成全体の作用スペクトルの比較 (模式図)。補助色素の働きにより、470〜550 nm 付近の作用スペクトルはクロロフィルa単独よりも高くなる。",
        zh: "400 至 700 nm 範圍內色素吸收光譜與整體作用光譜的比較 (示意曲線)。由於輔助色素吸收光能，470 至 550 nm 區間的作用光譜高於單獨的葉綠素 a。"
      }
    };
    var X = function (nm) { return 58 + ((nm - 400) / 300) * 342; };
    var Y = function (pct) { return 165 - (pct / 100) * 140; };
    var poly = function (pts) {
      return pts.map(function (p, i) {
        return (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1);
      }).join(" ");
    };
    var actPath = poly([[400, 74], [420, 88], [440, 94], [465, 84], [490, 68], [520, 44], [555, 30], [590, 40], [625, 58], [655, 78], [672, 84], [690, 26], [700, 8]]);
    var chlaPath = poly([[400, 60], [415, 76], [430, 86], [448, 40], [470, 12], [510, 4], [560, 5], [610, 16], [645, 42], [662, 70], [680, 18], [700, 3]]);
    var chlbPath = poly([[400, 28], [425, 45], [455, 82], [475, 48], [495, 16], [530, 6], [585, 10], [620, 24], [642, 46], [665, 14], [700, 2]]);
    var caroPath = poly([[400, 48], [425, 62], [450, 70], [482, 66], [505, 34], [525, 8], [550, 1], [700, 1]]);
    var band = function (a, b, fill) {
      return '<rect x="' + X(a).toFixed(1) + '" y="165" width="' + (X(b) - X(a)).toFixed(1) + '" height="14" fill="' + fill + '" fill-opacity="0.28"/>';
    };
    var ticks = [400, 450, 500, 550, 600, 650, 700].map(function (nm) {
      return '<text x="' + X(nm).toFixed(1) + '" y="191">' + nm + '</text>';
    }).join("");
    return '<figure><svg viewBox="0 0 430 245" width="100%" role="img" aria-label="' + (T.aria[lang] || T.aria.en) + '" style="max-width:560px;font-family:var(--font-body,sans-serif)">' +
      '<rect x="58" y="25" width="342" height="140" fill="var(--surface-2,#edf1f6)" stroke="var(--line-strong,#9facbd)"/>' +
      band(400, 495, "var(--theme-a,#2650C2)") +
      band(495, 570, "var(--good,#14724A)") +
      band(570, 620, "var(--warn-line,#D48806)") +
      band(620, 700, "var(--bad,#B93227)") +
      '<g font-size="8.5" fill="var(--ink,#101826)" text-anchor="middle">' +
      '<text x="' + X(447).toFixed(1) + '" y="175">' + (T.violet[lang] || T.violet.en) + '</text>' +
      '<text x="' + X(532).toFixed(1) + '" y="175">' + (T.green[lang] || T.green.en) + '</text>' +
      '<text x="' + X(595).toFixed(1) + '" y="175">' + (T.yellow[lang] || T.yellow.en) + '</text>' +
      '<text x="' + X(660).toFixed(1) + '" y="175">' + (T.red[lang] || T.red.en) + '</text>' +
      '</g>' +
      '<g fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="' + caroPath + '" stroke="var(--warn-line,#D48806)" stroke-width="2" stroke-dasharray="2 3"/>' +
      '<path d="' + chlbPath + '" stroke="var(--accent,#0A6C7D)" stroke-width="2" stroke-dasharray="5 3"/>' +
      '<path d="' + chlaPath + '" stroke="var(--theme-c,#117347)" stroke-width="2.2"/>' +
      '<path d="' + actPath + '" stroke="var(--theme-b,#B3254F)" stroke-width="2.8"/>' +
      '</g>' +
      '<g font-size="8.5" fill="var(--muted,#566376)" text-anchor="middle">' + ticks +
      '<text x="53" y="168" text-anchor="end">0</text><text x="53" y="98" text-anchor="end">50</text><text x="53" y="29" text-anchor="end">100</text>' +
      '</g>' +
      '<text x="229" y="207" font-size="9.5" text-anchor="middle" fill="var(--ink,#101826)">' + (T.xLbl[lang] || T.xLbl.en) + '</text>' +
      '<text transform="translate(15 95) rotate(-90)" font-size="9.5" text-anchor="middle" fill="var(--ink,#101826)">' + (T.yLbl[lang] || T.yLbl.en) + '</text>' +
      '<g font-size="8.5" fill="var(--ink,#101826)">' +
      '<line x1="64" y1="222" x2="82" y2="222" stroke="var(--theme-b,#B3254F)" stroke-width="2.8"/><text x="86" y="225">' + (T.act[lang] || T.act.en) + '</text>' +
      '<line x1="235" y1="222" x2="253" y2="222" stroke="var(--theme-c,#117347)" stroke-width="2.2"/><text x="257" y="225">' + (T.chla[lang] || T.chla.en) + '</text>' +
      '<line x1="64" y1="236" x2="82" y2="236" stroke="var(--accent,#0A6C7D)" stroke-width="2" stroke-dasharray="5 3"/><text x="86" y="239">' + (T.chlb[lang] || T.chlb.en) + '</text>' +
      '<line x1="235" y1="236" x2="253" y2="236" stroke="var(--warn-line,#D48806)" stroke-width="2" stroke-dasharray="2 3"/><text x="257" y="239">' + (T.caro[lang] || T.caro.en) + '</text>' +
      '</g>' +
      '</svg><figcaption>' + (T.cap[lang] || T.cap.en) + '</figcaption></figure>';
  }

  /* SVG 2 (Question q05): Limiting factors 1B graph */
  function limitingSvg(lang) {
    var T = {
      aria: {
        en: "Graph of photosynthesis rate against light intensity under three combinations of temperature and sodium hydrogencarbonate concentration",
        ja: "3つの温度と炭酸水素ナトリウム濃度の組み合わせにおける、光の強さに対する光合成速度のグラフ",
        zh: "三組不同溫度及碳酸氫鈉濃度條件下，光合作用速率隨光強度變化的圖表"
      },
      yLbl: { en: "Rate of O₂ release (arbitrary units)", ja: "O₂ 発生速度 (任意単位)", zh: "O₂ 釋放速率 (任意單位)" },
      xLbl: { en: "Light intensity (arbitrary units)", ja: "光の強さ (任意単位)", zh: "光強度 (任意單位)" },
      c1: { en: "25 °C, 2.0% NaHCO₃", ja: "25 °C, 2.0% NaHCO₃", zh: "25 °C, 2.0% NaHCO₃" },
      c2: { en: "25 °C, 0.5% NaHCO₃", ja: "25 °C, 0.5% NaHCO₃", zh: "25 °C, 0.5% NaHCO₃" },
      c3: { en: "15 °C, 0.5% NaHCO₃", ja: "15 °C, 0.5% NaHCO₃", zh: "15 °C, 0.5% NaHCO₃" },
      note: { en: "(illustrative data)", ja: "(説明用データ)", zh: "(示意數據)" }
    };
    var X = function (v) { return 55 + (v / 100) * 305; };
    var Y = function (v) { return 165 - (v / 60) * 140; };
    var curve = function (pts) {
      return pts.map(function (p, i) { return (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1); }).join(" ");
    };
    var pC = curve([[0, 0], [20, 24], [40, 43], [55, 51], [75, 52], [100, 52]]);
    var pB = curve([[0, 0], [20, 24], [35, 33], [50, 34], [100, 34]]);
    var pA = curve([[0, 0], [18, 20], [28, 22], [100, 22]]);
    return '<figure><svg viewBox="0 0 400 205" width="100%" role="img" aria-label="' + (T.aria[lang] || T.aria.en) + '" style="max-width:500px;font-family:var(--font-body,sans-serif)">' +
      '<rect x="55" y="25" width="305" height="140" fill="var(--surface-2,#edf1f6)" stroke="var(--line-strong,#9facbd)"/>' +
      '<g fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="' + pC + '" stroke="var(--theme-c,#117347)" stroke-width="2.5"/>' +
      '<path d="' + pB + '" stroke="var(--accent,#0A6C7D)" stroke-width="2.5" stroke-dasharray="6 3"/>' +
      '<path d="' + pA + '" stroke="var(--theme-b,#B3254F)" stroke-width="2.5" stroke-dasharray="2 3"/>' +
      '</g>' +
      '<g font-size="8.5" fill="var(--muted,#566376)" text-anchor="middle">' +
      [0, 20, 40, 60, 80, 100].map(function (x) { return '<text x="' + X(x).toFixed(1) + '" y="178">' + x + '</text>'; }).join("") +
      [0, 20, 40, 60].map(function (y) { return '<text x="49" y="' + (Y(y) + 3).toFixed(1) + '" text-anchor="end">' + y + '</text>'; }).join("") +
      '</g>' +
      '<g font-size="8.5" fill="var(--ink,#101826)" font-weight="bold">' +
      '<text x="' + X(64).toFixed(1) + '" y="' + (Y(52) - 5).toFixed(1) + '">' + (T.c1[lang] || T.c1.en) + '</text>' +
      '<text x="' + X(64).toFixed(1) + '" y="' + (Y(34) - 5).toFixed(1) + '">' + (T.c2[lang] || T.c2.en) + '</text>' +
      '<text x="' + X(64).toFixed(1) + '" y="' + (Y(22) - 5).toFixed(1) + '">' + (T.c3[lang] || T.c3.en) + '</text>' +
      '</g>' +
      '<text x="207" y="196" font-size="9.5" text-anchor="middle" fill="var(--ink,#101826)">' + (T.xLbl[lang] || T.xLbl.en) + '</text>' +
      '<text transform="translate(15 95) rotate(-90)" font-size="9.5" text-anchor="middle" fill="var(--ink,#101826)">' + (T.yLbl[lang] || T.yLbl.en) + '</text>' +
      '</svg><figcaption>' + (T.note[lang] || T.note.en) + '</figcaption></figure>';
  }

  /* SVG 3 (Question q15): Calvin cycle interdependence trace (RuBP vs GP when CO2 removed at 4 min) */
  function calvinTraceSvg(lang) {
    var T = {
      aria: {
        en: "Graph showing relative concentrations of two Calvin cycle intermediates before and after carbon dioxide supply is stopped at 4 minutes",
        ja: "4分時点で二酸化炭素の供給を止める前後の、カルビン回路の2種類の中間体の相対濃度の変化を示すグラフ",
        zh: "顯示在 4 分鐘停止供應二氧化碳前後，卡爾文循環兩種中間物相對濃度變化的圖表"
      },
      yLbl: { en: "Relative concentration (arbitrary units)", ja: "相対濃度 (任意単位)", zh: "相對濃度 (任意單位)" },
      xLbl: { en: "Time (minutes)", ja: "時間 (分)", zh: "時間 (分鐘)" },
      co2On: { en: "CO₂ present", ja: "CO₂ あり", zh: "有 CO₂" },
      co2Off: { en: "CO₂ removed", ja: "CO₂ 除去", zh: "移除 CO₂" },
      xCurve: { en: "Compound X", ja: "化合物 X", zh: "化合物 X" },
      yCurve: { en: "Compound Y", ja: "化合物 Y", zh: "化合物 Y" },
      note: { en: "Illuminated algal cells supplied with constant light (illustrative data).", ja: "一定の光を当てた藻類細胞 (説明用データ)。", zh: "在恆定光照下的藻類細胞 (示意數據)。" }
    };
    var X = function (m) { return 55 + (m / 8) * 305; };
    var Y = function (v) { return 165 - (v / 100) * 140; };
    var p = function (pts) {
      return pts.map(function (pt, i) { return (i ? "L" : "M") + X(pt[0]).toFixed(1) + " " + Y(pt[1]).toFixed(1); }).join(" ");
    };
    var xPath = p([[0, 50], [4, 50], [4.7, 78], [5.8, 86], [8, 86]]);
    var yPath = p([[0, 50], [4, 50], [4.7, 18], [5.8, 5], [8, 4]]);
    return '<figure><svg viewBox="0 0 400 205" width="100%" role="img" aria-label="' + (T.aria[lang] || T.aria.en) + '" style="max-width:500px;font-family:var(--font-body,sans-serif)">' +
      '<rect x="55" y="25" width="305" height="140" fill="var(--surface-2,#edf1f6)" stroke="var(--line-strong,#9facbd)"/>' +
      '<line x1="' + X(4).toFixed(1) + '" y1="25" x2="' + X(4).toFixed(1) + '" y2="165" stroke="var(--muted,#566376)" stroke-dasharray="4 3" stroke-width="1.5"/>' +
      '<g fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="' + xPath + '" stroke="var(--theme-c,#117347)" stroke-width="2.6"/>' +
      '<path d="' + yPath + '" stroke="var(--theme-b,#B3254F)" stroke-width="2.6" stroke-dasharray="5 3"/>' +
      '</g>' +
      '<g font-size="8.5" fill="var(--muted,#566376)" text-anchor="middle">' +
      [0, 2, 4, 6, 8].map(function (m) { return '<text x="' + X(m).toFixed(1) + '" y="178">' + m + '</text>'; }).join("") +
      [0, 50, 100].map(function (v) { return '<text x="49" y="' + (Y(v) + 3).toFixed(1) + '" text-anchor="end">' + v + '</text>'; }).join("") +
      '</g>' +
      '<g font-size="8.5" fill="var(--ink,#101826)" font-weight="bold">' +
      '<text x="' + X(2).toFixed(1) + '" y="38" text-anchor="middle">' + (T.co2On[lang] || T.co2On.en) + '</text>' +
      '<text x="' + X(6).toFixed(1) + '" y="38" text-anchor="middle">' + (T.co2Off[lang] || T.co2Off.en) + '</text>' +
      '<text x="' + X(6.3).toFixed(1) + '" y="' + (Y(86) - 5).toFixed(1) + '">' + (T.xCurve[lang] || T.xCurve.en) + '</text>' +
      '<text x="' + X(6.3).toFixed(1) + '" y="' + (Y(4) - 6).toFixed(1) + '">' + (T.yCurve[lang] || T.yCurve.en) + '</text>' +
      '</g>' +
      '<text x="207" y="196" font-size="9.5" text-anchor="middle" fill="var(--ink,#101826)">' + (T.xLbl[lang] || T.xLbl.en) + '</text>' +
      '<text transform="translate(15 95) rotate(-90)" font-size="9.5" text-anchor="middle" fill="var(--ink,#101826)">' + (T.yLbl[lang] || T.yLbl.en) + '</text>' +
      '</svg><figcaption>' + (T.note[lang] || T.note.en) + '</figcaption></figure>';
  }

  var SPECTRA = { en: spectraSvg("en"), ja: spectraSvg("ja"), zh: spectraSvg("zh") };
  var LIMITING = { en: limitingSvg("en"), ja: limitingSvg("ja"), zh: limitingSvg("zh") };
  var CALVIN_TRACE = { en: calvinTraceSvg("en"), ja: calvinTraceSvg("ja"), zh: calvinTraceSvg("zh") };

  IB.registerTopic({
    id: "C1.3",
    slug: "c1-3",
    theme: "C",
    level: 1,
    ahlOnly: false,
    title: L("Photosynthesis", "光合成", "光合作用"),
    guidingQuestions: [
      L("How is energy from sunlight absorbed and used in photosynthesis?",
        "太陽光からのエネルギーは、光合成でどのように吸収され、利用されるか。",
        "太陽光中的能量如何在光合作用中被吸收和利用？"),
      L("How do abiotic factors interact with photosynthesis?",
        "非生物的要因は光合成とどのように相互作用するか。",
        "非生物因素如何與光合作用相互作用？")
    ],
    summary: L(
      "Photosynthesis converts light energy into chemical energy stored in carbon compounds by reducing carbon dioxide with hydrogen split from water and releasing oxygen. Photosynthetic pigments absorb blue and red light most strongly, while abiotic factors such as light intensity, carbon dioxide concentration and temperature can limit the rate. At HL, you trace how photosystems, photolysis and chemiosmosis generate ATP and reduced NADP on thylakoid membranes to drive the Calvin cycle in the stroma.",
      "光合成は、水の分解から得た水素で二酸化炭素を還元し酸素を放出することで、光エネルギーを炭素化合物の化学エネルギーに変換する。光合成色素は青色光と赤色光を最も強く吸収し、光の強さ・二酸化炭素濃度・温度などの非生物的要因が反応速度を制限する。HLでは、チラコイド膜上の光化学系・水の光分解・化学浸透がどのようにATPと還元型NADPをつくり、ストロマのカルビン回路を動かすかを学ぶ。",
      "光合作用利用分解水所得的氫把二氧化碳還原成碳化合物並釋出氧氣，從而把光能轉化為化學能。光合色素主要吸收藍光和紅光，而光強度、二氧化碳濃度及溫度等非生物因素會限制反應速率。HL 更深入探討類囊體膜上的光系統、光解和化學滲透如何製造 ATP 與還原態 NADP，以推動基質中的卡爾文循環。"
    ),

    sections: [
      {
        ref: "C1.3.1",
        ahl: false,
        heading: L("Light energy to chemical energy", "光エネルギーから化学エネルギーへの変換", "光能轉化為化學能"),
        body: L(
          "<p><span class=\"term\">Photosynthesis</span> is the process by which plants, algae and photosynthetic bacteria transform <strong>light energy into chemical energy</strong> when they produce carbon compounds.</p>" +
          "<ul><li>Sunlight provides the energy input needed to assemble energy-rich organic molecules (such as glucose, starch, lipids and amino acids) from simple inorganic raw materials (carbon dioxide and water).</li>" +
          "<li>The captured energy is stored as chemical potential energy in covalent bonds (especially C–H and C–C bonds) inside those carbon compounds.</li>" +
          "<li>Because photoautotrophs lock light energy into carbon compounds, photosynthesis supplies the chemical energy that sustains almost all food chains and can later be released by cell respiration (C1.2).</li></ul>",
          "<p><span class=\"term\">光合成 (photosynthesis)</span> とは、植物・藻類・光合成細菌が炭素化合物をつくり出すときに、<strong>光エネルギーを化学エネルギーに変換する</strong>過程である。</p>" +
          "<ul><li>太陽光は、単純な無機物 (二酸化炭素と水) からエネルギーに富む有機物 (グルコース、デンプン、脂質、アミノ酸など) を合成するためのエネルギー源となる。</li>" +
          "<li>捉えられたエネルギーは、炭素化合物の共有結合 (特に C–H 結合や C–C 結合) に化学エネルギーとして蓄えられる。</li>" +
          "<li>光独立栄養生物 (photoautotroph) が光エネルギーを炭素化合物に固定するため、光合成はほぼすべての食物連鎖を支える化学エネルギーを供給し、そのエネルギーは後に細胞呼吸 (C1.2) で放出される。</li></ul>",
          "<p><span class=\"term\">光合作用 (photosynthesis)</span> 是植物、藻類和光合細菌製造碳化合物時，把<strong>光能轉化為化學能</strong>的過程。</p>" +
          "<ul><li>太陽光提供所需能量，把簡單的無機物 (二氧化碳和水) 合成富含能量的有機分子 (如葡萄糖、澱粉、脂質和氨基酸)。</li>" +
          "<li>捕獲的能量以化學能形式儲存在這些碳化合物的共價鍵 (特別是 C–H 鍵和 C–C 鍵) 中。</li>" +
          "<li>由於光自養生物 (photoautotroph) 把光能固定在碳化合物內，光合作用為幾乎所有食物鏈提供化學能，並可於之後在細胞呼吸 (C1.2) 中釋放。</li></ul>"
        )
      },
      {
        ref: "C1.3.2",
        ahl: false,
        heading: L("Converting carbon dioxide to glucose using hydrogen from water", "水の分解による水素を用いた CO₂ からグルコースへの変換", "利用分解水所得的氫把二氧化碳轉化為葡萄糖"),
        body: L(
          "<p>In photosynthesis, carbon dioxide is converted into glucose using <strong>hydrogen obtained by splitting water</strong>:</p>" +
          "<p><strong>Word equation:</strong> carbon dioxide + water → (light) → glucose + oxygen</p>" +
          "<p><strong>Balanced equation:</strong> 6 CO<sub>2</sub> + 6 H<sub>2</sub>O → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub></p>" +
          "<ul><li>Energy from absorbed light splits water molecules (H<sub>2</sub>O) into hydrogen and oxygen.</li>" +
          "<li>The <strong>hydrogen</strong> is used to reduce carbon dioxide (CO<sub>2</sub>) into carbohydrates such as glucose (C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>).</li>" +
          "<li>Crucially, the <strong>oxygen gas (O<sub>2</sub>) released comes from splitting water, not from carbon dioxide</strong>. Scientists confirmed this by tracing heavy oxygen isotopes (<sup>18</sup>O): when plants received H<sub>2</sub><sup>18</sup>O, the O<sub>2</sub> gas released contained <sup>18</sup>O; when they received C<sup>18</sup>O<sub>2</sub>, the O<sub>2</sub> released did not.</li></ul>",
          "<p>光合成では、<strong>水を分解して得た水素</strong>を用いて二酸化炭素をグルコースに変換する。</p>" +
          "<p><strong>語の反応式：</strong> 二酸化炭素 + 水 → (光) → グルコース + 酸素</p>" +
          "<p><strong>化学反応式：</strong> 6 CO<sub>2</sub> + 6 H<sub>2</sub>O → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub></p>" +
          "<ul><li>吸収された光のエネルギーが水分子 (H<sub>2</sub>O) を水素と酸素に分解する。</li>" +
          "<li>その<strong>水素</strong>が二酸化炭素 (CO<sub>2</sub>) を還元して、グルコース (C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>) などの炭水化物をつくるために使われる。</li>" +
          "<li>重要な点として、<strong>放出される酸素ガス (O<sub>2</sub>) は二酸化炭素からではなく、水の分解から生じる</strong>。これは酸素の安定同位体 (<sup>18</sup>O) の追跡で確かめられた。植物に H<sub>2</sub><sup>18</sup>O を与えると放出される O<sub>2</sub> に <sup>18</sup>O が含まれたが、C<sup>18</sup>O<sub>2</sub> を与えたときには放出される O<sub>2</sub> に含まれなかった。</li></ul>",
          "<p>在光合作用中，二氧化碳利用<strong>分解水所得的氫</strong>轉化為葡萄糖：</p>" +
          "<p><strong>文字方程式：</strong> 二氧化碳 + 水 → (光) → 葡萄糖 + 氧</p>" +
          "<p><strong>平衡化學方程式：</strong> 6 CO<sub>2</sub> + 6 H<sub>2</sub>O → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub></p>" +
          "<ul><li>吸收得來的光能把水分子 (H<sub>2</sub>O) 分解為氫和氧。</li>" +
          "<li>所得的<strong>氫</strong>用來把二氧化碳 (CO<sub>2</sub>) 還原成葡萄糖 (C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>) 等碳水化合物。</li>" +
          "<li>關鍵重點：<strong>釋出的氧氣 (O<sub>2</sub>) 來自水的分解，而不是來自二氧化碳</strong>。科學家以重氧同位素 (<sup>18</sup>O) 追蹤證實了這一點：供給植物 H<sub>2</sub><sup>18</sup>O 時，釋出的 O<sub>2</sub> 含有 <sup>18</sup>O；供給 C<sup>18</sup>O<sub>2</sub> 時則沒有。</li></ul>"
        ),
        examTip: L(
          "Always state that splitting water supplies the hydrogen used to convert carbon dioxide to glucose, and that the O₂ released comes from water — never from CO₂.",
          "「水を分解して得た水素が二酸化炭素をグルコースに変えるのに使われ、放出される O₂ は水由来であり、CO₂ 由来ではない」と明記しよう。",
          "作答時必須寫明：分解水提供氫以把二氧化碳轉化為葡萄糖，而釋出的 O₂ 來自水，絕不是來自 CO₂。"
        )
      },
      {
        ref: "C1.3.3",
        ahl: false,
        heading: L("Oxygen as a by-product and measuring the rate of photosynthesis", "副産物としての酸素と光合成速度の測定", "氧作為副產物及量度光合作用速率"),
        body: L(
          "<p>Oxygen (O<sub>2</sub>) is released as a metabolic <strong>by-product</strong> of photosynthesis in <strong>plants, algae and cyanobacteria</strong>. (Plants and algae are eukaryotes with chloroplasts; cyanobacteria are photosynthetic prokaryotes with infolded photosynthetic membranes.)</p>" +
          "<p>Because photosynthesis consumes CO<sub>2</sub> and releases O<sub>2</sub>, we can measure the <strong>rate of photosynthesis</strong> in two standard ways:</p>" +
          "<ul><li><strong>Rate of oxygen production:</strong> using an aquatic plant (such as <em>Elodea</em> or <em>Cabomba</em>) or immobilised algae, measure either the <strong>volume of O<sub>2</sub> gas collected</strong> over time in a microburette or gas syringe, the rise in <strong>dissolved O<sub>2</sub> concentration</strong> with an oxygen sensor/probe, or count bubbles per minute. (Measuring gas volume or dissolved O<sub>2</sub> is far more reliable than counting bubbles because bubble size varies.)</li>" +
          "<li><strong>Rate of carbon dioxide uptake:</strong> enclose a leaf or aquatic organism in a sealed chamber and measure the drop in CO<sub>2</sub> with an electronic <strong>CO<sub>2</sub> sensor</strong>, or record the <strong>pH increase</strong> of water / hydrogencarbonate indicator as dissolved CO<sub>2</sub> (an acidic gas) is removed.</li></ul>" +
          "<p><strong>Net versus gross rate:</strong> plant and algal cells also respire continuously (using O<sub>2</sub> and releasing CO<sub>2</sub>). Therefore, measured gas exchange shows the <em>net</em> rate of photosynthesis (gross photosynthesis minus cell respiration).</p>",
          "<p>酸素 (O<sub>2</sub>) は、<strong>植物・藻類・シアノバクテリア (cyanobacteria)</strong> における光合成の代謝上の<strong>副産物</strong>として放出される。(植物と藻類は葉緑体をもつ真核生物であり、シアノバクテリアは陥入した光合成膜をもつ光合成原核生物である。)</p>" +
          "<p>光合成は CO<sub>2</sub> を消費し O<sub>2</sub> を放出するため、<strong>光合成速度</strong>は次の2つの標準的な方法で測定できる。</p>" +
          "<ul><li><strong>酸素生成速度の測定：</strong>オオカナダモ (<em>Elodea</em>) やカボンバ (<em>Cabomba</em>) などの水生植物、あるいは固定化した藻類を用い、一定時間あたりに<strong>捕集した O<sub>2</sub> 気体の体積</strong>をミクロビュレットや気体シリンジで測るか、酸素センサー／プローブで<strong>溶存 O<sub>2</sub> 濃度</strong>の上昇を測る、あるいは1分あたりの気泡数を数える。(気泡の大きさは一定しないため、気体の体積や溶存 O<sub>2</sub> を測るほうがはるかに信頼性が高い。)</li>" +
          "<li><strong>二酸化炭素吸収速度の測定：</strong>葉や水生生物を密閉容器に入れ、電子式 <strong>CO<sub>2</sub> センサー</strong>で CO<sub>2</sub> 濃度の低下を測るか、溶存 CO<sub>2</sub> (酸性の気体) が除かれることによる水または炭酸水素塩指示薬の <strong>pH 上昇</strong>を記録する。</li></ul>" +
          "<p><strong>見かけの光合成速度と総光合成速度：</strong>植物や藻類の細胞は常に呼吸も行っている (O<sub>2</sub> を消費し CO<sub>2</sub> を放出する)。そのため、測定されるガス交換は<em>見かけの</em>光合成速度 (総光合成速度 − 細胞呼吸速度) を表す。</p>",
          "<p>氧氣 (O<sub>2</sub>) 是<strong>植物、藻類和藍細菌 (cyanobacteria)</strong> 進行光合作用時釋出的代謝<strong>副產物</strong>。(植物和藻類是有葉綠體的真核生物；藍細菌則是擁有內褶光合膜的光合原核生物。)</p>" +
          "<p>由於光合作用消耗 CO<sub>2</sub> 並釋出 O<sub>2</sub>，可用兩種標準方法量度<strong>光合作用速率</strong>：</p>" +
          "<ul><li><strong>量度產氧速率：</strong>使用水生植物 (例如水蘊草 <em>Elodea</em> 或葉輪藻 <em>Cabomba</em>) 或固定化藻球，在指定時間內以微量滴定管或氣體注射器量度<strong>收集到的 O<sub>2</sub> 體積</strong>、用溶氧感應器／探針記錄<strong>溶解 O<sub>2</sub> 濃度</strong>的上升，或計算每分鐘釋出的氣泡數目。(量度氣體體積或溶氧量遠比數氣泡可靠，因為氣泡大小不一。)</li>" +
          "<li><strong>量度二氧化碳吸收速率：</strong>把葉片或水生生物放在密閉容器內，用電子 <strong>CO<sub>2</sub> 感應器</strong>量度 CO<sub>2</sub> 濃度下降，或記錄因溶解 CO<sub>2</sub> (酸性氣體) 被移除而引起的水或碳酸氫鹽指示劑 <strong>pH 上升</strong>。</li></ul>" +
          "<p><strong>淨速率與總速率：</strong>植物和藻類細胞同時不斷進行呼吸作用 (消耗 O<sub>2</sub> 並釋出 CO<sub>2</sub>)。因此直接量度氣體交換得到的是<em>淨</em>光合作用速率 (總光合作用速率減去細胞呼吸速率)。</p>"
        )
      },
      {
        ref: "C1.3.4",
        ahl: false,
        heading: L("Separating photosynthetic pigments by chromatography", "クロマトグラフィーによる光合成色素の分離", "利用色層分析分離光合色素"),
        body: L(
          "<p>Leaves contain several <span class=\"term\">photosynthetic pigments</span> (such as chlorophyll a, chlorophyll b, carotene and xanthophyll). <span class=\"term\">Chromatography</span> — either <strong>paper chromatography</strong> or <strong>thin-layer chromatography (TLC)</strong> — separates these pigments cleanly.</p>" +
          "<p><strong>Why they separate:</strong> each pigment differs in its <strong>solubility</strong> in the moving organic solvent (mobile phase) and its <strong>adsorption</strong> (attraction) to the paper or silica layer (stationary phase). More soluble, less strongly adsorbed pigments travel further up the strip.</p>" +
          "<p><strong>Method outline:</strong></p>" +
          "<ol><li>Grind fresh leaves in an organic solvent (such as propanone) to extract the pigments.</li>" +
          "<li>Draw an <strong>origin line in pencil</strong> near the bottom of the chromatography paper or TLC plate (never ink, as ink dissolves and runs).</li>" +
          "<li>Spot the extract onto the origin repeatedly, drying between drops to make a small, concentrated dot.</li>" +
          "<li>Suspend the strip in a sealed container with a shallow layer of running solvent <strong>below</strong> the origin line.</li>" +
          "<li>Remove the strip before the solvent reaches the top and immediately mark the <strong>solvent front</strong> in pencil.</li></ol>" +
          "<p><strong>Calculating the <em>R</em><sub>f</sub> value:</strong></p>" +
          "<p><em>R</em><sub>f</sub> = distance moved by pigment ÷ distance moved by solvent front</p>" +
          "<p>Measure both distances from the origin line to the centre of the pigment spot (or to the solvent front) in the same units. Because units cancel, <em>R</em><sub>f</sub> is a dimensionless ratio between 0 and 1. Under fixed conditions (same solvent and stationary phase), each pigment has a characteristic <em>R</em><sub>f</sub> value that helps identify it.</p>" +
          "<table><tr><th>Typical pigment (plant leaf)</th><th>Colour</th><th>Relative mobility &amp; example <em>R</em><sub>f</sub></th></tr>" +
          "<tr><td>Carotene</td><td>Orange-yellow</td><td>Highest mobility (very non-polar); e.g. 0.95</td></tr>" +
          "<tr><td>Xanthophylls</td><td>Yellow</td><td>Intermediate mobility; e.g. 0.72</td></tr>" +
          "<tr><td>Chlorophyll a</td><td>Blue-green</td><td>Moderate mobility; e.g. 0.60</td></tr>" +
          "<tr><td>Chlorophyll b</td><td>Yellow-green</td><td>Lowest mobility (more polar); e.g. 0.45</td></tr></table>",
          "<p>葉には複数の<span class=\"term\">光合成色素 (photosynthetic pigment)</span> (クロロフィルa、クロロフィルb、カロテン、キサントフィルなど) が含まれる。<span class=\"term\">クロマトグラフィー (chromatography)</span> — <strong>ペーパークロマトグラフィー</strong>または<strong>薄層クロマトグラフィー (TLC)</strong> — によってこれらを分離できる。</p>" +
          "<p><strong>分離する仕組み：</strong>各色素は、上昇する有機溶媒 (移動相) への<strong>溶解度</strong>と、ろ紙やシリカゲル層 (固定相) への<strong>吸着の強さ</strong>が異なる。溶媒によく溶け、固定相に吸着されにくい色素ほど遠くまで移動する。</p>" +
          "<p><strong>手順の要点：</strong></p>" +
          "<ol><li>新鮮な葉をプロパノンなどの有機溶媒中で磨砕し、色素を抽出する。</li>" +
          "<li>ろ紙または TLC プレートの下端近くに<strong>鉛筆で原点線</strong>を引く (インクは溶媒に溶けて流れるため使わない)。</li>" +
          "<li>色素抽出液を原点に繰り返し点着し、1滴ごとに乾かして小さく濃いスポットをつくる。</li>" +
          "<li>展開溶媒を入れた密閉容器に、原点線が溶媒面より<strong>上</strong>になるようにろ紙やプレートを吊るす。</li>" +
          "<li>溶媒が上端に達する前に取り出し、すぐに<strong>溶媒前線 (solvent front)</strong> を鉛筆で印す。</li></ol>" +
          "<p><strong><em>R</em><sub>f</sub> 値 (retention factor) の計算：</strong></p>" +
          "<p><em>R</em><sub>f</sub> = 色素が移動した距離 ÷ 溶媒前線が移動した距離</p>" +
          "<p>どちらも原点線から色素スポットの中心 (または溶媒前線) までを同じ単位で測定する。単位が打ち消されるため、<em>R</em><sub>f</sub> は 0〜1 の間の無次元の値になる。同じ溶媒と固定相の条件下では、各色素に特有の <em>R</em><sub>f</sub> 値が定まり、同定の手がかりとなる。</p>" +
          "<table><tr><th>代表的な色素 (植物の葉)</th><th>色</th><th>移動しやすさと <em>R</em><sub>f</sub> の例</th></tr>" +
          "<tr><td>カロテン (carotene)</td><td>橙黄色</td><td>最も移動しやすい (極性が低い); 例 0.95</td></tr>" +
          "<tr><td>キサントフィル (xanthophyll)</td><td>黄色</td><td>中程度の移動度; 例 0.72</td></tr>" +
          "<tr><td>クロロフィルa (chlorophyll a)</td><td>青緑色</td><td>やや移動する; 例 0.60</td></tr>" +
          "<tr><td>クロロフィルb (chlorophyll b)</td><td>黄緑色</td><td>最も移動しにくい (極性がやや高い); 例 0.45</td></tr></table>",
          "<p>葉片含有多種<span class=\"term\">光合色素 (photosynthetic pigment)</span> (例如葉綠素 a、葉綠素 b、胡蘿蔔素及葉黃素)。<span class=\"term\">色層分析 (chromatography)</span> — <strong>紙色層分析</strong>或<strong>薄層色層分析 (TLC)</strong> — 可把這些色素分離。</p>" +
          "<p><strong>分離原理：</strong>不同色素在流動的有機溶劑 (流動相) 中的<strong>溶解度</strong>，以及對紙或矽膠層 (固定相) 的<strong>吸附程度</strong>各有不同。溶解度較高、較不易被固定相吸附的色素會移動得較遠。</p>" +
          "<p><strong>實驗步驟概要：</strong></p>" +
          "<ol><li>把新鮮葉片放入有機溶劑 (如丙酮) 中研磨，提取光合色素。</li>" +
          "<li>在層析紙或 TLC 板底部附近用<strong>鉛筆畫一條起點線</strong> (切勿用墨水，因墨水會溶解並隨溶劑移動)。</li>" +
          "<li>在起點重複點上色素提取液，每次點樣之間吹乾，形成細小而濃縮的色素點。</li>" +
          "<li>把層析紙或薄板垂直放入密封容器，確保淺層展開溶劑位於起點線<strong>之下</strong>。</li>" +
          "<li>在溶劑到達頂端前取出，並立即用鉛筆標示<strong>溶劑前沿 (solvent front)</strong>。</li></ol>" +
          "<p><strong>計算 <em>R</em><sub>f</sub> 值 (滯留因子)：</strong></p>" +
          "<p><em>R</em><sub>f</sub> = 色素移動距離 ÷ 溶劑前沿移動距離</p>" +
          "<p>兩個距離都必須由起點線量度至色素點的中心 (或至溶劑前沿)，並使用相同單位。因為單位會互相約去，<em>R</em><sub>f</sub> 是介乎 0 與 1 之間、沒有單位的比值。在相同溶劑與固定相條件下，每種色素都有特定的 <em>R</em><sub>f</sub> 值，可用作鑑定。</p>" +
          "<table><tr><th>常見植物葉片色素</th><th>顏色</th><th>相對移動速度與 <em>R</em><sub>f</sub> 例子</th></tr>" +
          "<tr><td>胡蘿蔔素 (carotene)</td><td>橙黃色</td><td>移動最快 (非極性最強)；例如 0.95</td></tr>" +
          "<tr><td>葉黃素 (xanthophyll)</td><td>黃色</td><td>移動速度中等；例如 0.72</td></tr>" +
          "<tr><td>葉綠素 a (chlorophyll a)</td><td>藍綠色</td><td>移動速度中偏慢；例如 0.60</td></tr>" +
          "<tr><td>葉綠素 b (chlorophyll b)</td><td>黃綠色</td><td>移動最慢 (極性較高)；例如 0.45</td></tr></table>"
        ),
        examTip: L(
          "Measure pigment distance from the pencil origin to the centre of the spot, keep the solvent level below the origin line, and never write units on an Rf value.",
          "色素の移動距離は鉛筆の原点線からスポットの中心まで測り、展開溶媒の液面は原点線より下に保ち、Rf 値には単位を書かないこと。",
          "量度色素移動距離時，應由鉛筆起點線量至色素點中心；溶劑液面須低於起點線；寫出 Rf 值時切勿加上單位。"
        )
      },
      {
        ref: "C1.3.5–6",
        ahl: false,
        widget: "photosynthesis",
        widgetOptions: { tab: 0 },
        heading: L("Absorption and action spectra of photosynthetic pigments", "光合成色素の吸収スペクトルと作用スペクトル", "光合色素的吸收光譜與作用光譜"),
        body: {
          en: "<p>Visible light spans wavelengths from <strong>400 to 700 nm</strong> (violet/blue ~400–500 nm, green ~500–570 nm, yellow/orange ~570–620 nm, red ~620–700 nm). When a pigment absorbs a photon of a specific wavelength, an <strong>electron is excited</strong> to a higher energy level. Unabsorbed wavelengths are <strong>reflected or transmitted</strong>.</p>" +
              "<ul><li><strong>Chlorophyll a and b</strong> absorb strongly in the <strong>blue-violet</strong> (~430–460 nm) and <strong>red</strong> (~640–680 nm) regions, and absorb very poorly in the <strong>green</strong> region (~500–580 nm) — which is why leaves reflect green light and look green.</li>" +
              "<li><strong>Carotenoids</strong> (accessory pigments) absorb mainly in the <strong>blue-green</strong> region (~400–520 nm), extending the wavelengths captured.</li></ul>" +
              "<p>An <span class=\"term\">absorption spectrum</span> plots the percentage of light absorbed by each isolated pigment across 400–700 nm. An <span class=\"term\">action spectrum</span> plots the overall <strong>rate of photosynthesis</strong> across the same 400–700 nm wavelengths.</p>" +
              SPECTRA.en +
              "<table><tr><th>Feature</th><th>Absorption spectrum</th><th>Action spectrum</th></tr>" +
              "<tr><td>What is measured</td><td>Light absorbed by individual extracted pigments</td><td>Overall rate of photosynthesis (e.g. O<sub>2</sub> release or CO<sub>2</sub> uptake)</td></tr>" +
              "<tr><td>Similarities</td><td colspan=\"2\">Both peak in the blue-violet (~430–460 nm) and red (~650–680 nm) regions and drop to a trough in the green region (~520–560 nm), showing that chlorophyll drives most photosynthesis.</td></tr>" +
              "<tr><td>Key difference</td><td>Chlorophyll a absorbs almost no light around 480–550 nm.</td><td>Relative photosynthesis rate remains noticeably higher around 480–550 nm because accessory pigments (chlorophyll b and carotenoids) absorb those wavelengths and pass energy to photosynthesis.</td></tr></table>",
          ja: "<p>可視光は波長 <strong>400〜700 nm</strong> の範囲にある (青紫 ~400–500 nm、緑 ~500–570 nm、黄〜橙 ~570–620 nm、赤 ~620–700 nm)。色素が特定の波長の光子を吸収すると、<strong>電子が励起</strong>されて高いエネルギー状態に移る。吸収されなかった波長は<strong>反射または透過</strong>される。</p>" +
              "<ul><li><strong>クロロフィルa・b</strong>は<strong>青紫色</strong> (~430–460 nm) と<strong>赤色</strong> (~640–680 nm) の光を強く吸収し、<strong>緑色</strong> (~500–580 nm) はほとんど吸収しない。そのため葉は緑の光を反射し、緑色に見える。</li>" +
              "<li><strong>カロテノイド</strong> (補助色素) は主に<strong>青緑色</strong> (~400–520 nm) の光を吸収し、利用できる波長の範囲を広げる。</li></ul>" +
              "<p><span class=\"term\">吸収スペクトル (absorption spectrum)</span> は単離した各色素が 400〜700 nm で吸収する光の割合を示す。<span class=\"term\">作用スペクトル (action spectrum)</span> は同じ 400〜700 nm における<strong>光合成全体の速度</strong>を示す。</p>" +
              SPECTRA.ja +
              "<table><tr><th>項目</th><th>吸収スペクトル (absorption spectrum)</th><th>作用スペクトル (action spectrum)</th></tr>" +
              "<tr><td>測定するもの</td><td>単離した各色素による光の吸収率</td><td>光合成全体の速度 (O<sub>2</sub> 発生速度や CO<sub>2</sub> 吸収速度など)</td></tr>" +
              "<tr><td>共通点</td><td colspan=\"2\">どちらも青紫 (~430–460 nm) と赤 (~650–680 nm) にピークがあり、緑 (~520–560 nm) で谷になる。このことからクロロフィルが光合成の主役であることがわかる。</td></tr>" +
              "<tr><td>主な違い</td><td>クロロフィルa単独では 480〜550 nm 付近をほとんど吸収しない。</td><td>480〜550 nm 付近でも光合成の相対速度がかなり高く保たれる。補助色素 (クロロフィルbやカロテノイド) がこの波長を吸収してエネルギーを渡すためである。</td></tr></table>",
          zh: "<p>可見光的波長範圍為 <strong>400 至 700 nm</strong> (紫藍光約 400–500 nm、綠光約 500–570 nm、黃橙光約 570–620 nm、紅光約 620–700 nm)。當色素吸收特定波長的光子時，其<strong>電子會被激發</strong>至較高能階；未被吸收的波長則會被<strong>反射或透射</strong>。</p>" +
              "<ul><li><strong>葉綠素 a 與葉綠素 b</strong> 強烈吸收<strong>藍紫光</strong> (約 430–460 nm) 和<strong>紅光</strong> (約 640–680 nm)，但極少吸收<strong>綠光</strong> (約 500–580 nm)——這正是葉片反射綠光而呈綠色的原因。</li>" +
              "<li><strong>類胡蘿蔔素</strong> (輔助色素) 主要吸收<strong>藍綠光</strong> (約 400–520 nm)，拓闊植物可捕捉的波長範圍。</li></ul>" +
              "<p><span class=\"term\">吸收光譜 (absorption spectrum)</span> 顯示個別分離色素在 400–700 nm 各波長吸收光的百分比。<span class=\"term\">作用光譜 (action spectrum)</span> 則顯示在相同 400–700 nm 波長下的整體<strong>光合作用速率</strong>。</p>" +
              SPECTRA.zh +
              "<table><tr><th>比較項目</th><th>吸收光譜 (absorption spectrum)</th><th>作用光譜 (action spectrum)</th></tr>" +
              "<tr><td>量度對象</td><td>個別提取色素對各波長光的吸收量</td><td>整體光合作用速率 (如 O<sub>2</sub> 釋放速率或 CO<sub>2</sub> 吸收速率)</td></tr>" +
              "<tr><td>相同點</td><td colspan=\"2\">兩者均在藍紫光 (約 430–460 nm) 和紅光 (約 650–680 nm) 出現峰值，並在綠光 (約 520–560 nm) 跌至低谷，顯示葉綠素驅動了大部分光合作用。</td></tr>" +
              "<tr><td>主要差異</td><td>單獨的葉綠素 a 在約 480–550 nm 幾乎不吸光。</td><td>在約 480–550 nm 區間，作用光譜仍維持較高的相對速率，因為輔助色素 (葉綠素 b 和類胡蘿蔔素) 能吸收該波段的光並把能量傳遞給光合作用。</td></tr></table>"
        },
        examTip: L(
          "When comparing absorption and action spectra, name BOTH similarities (peaks in blue-violet and red, trough in green) and the difference (higher relative photosynthesis in blue-green because accessory pigments transfer energy).",
          "吸収スペクトルと作用スペクトルを比較する際は、共通点 (青紫と赤にピーク、緑に谷) と違い (補助色素がエネルギーを渡すため青緑領域でも光合成速度が比較的高く保たれる) の両方を書こう。",
          "比較吸收光譜與作用光譜時，兩項都要寫：相同點 (藍紫與紅區見峰值，綠區見低谷) 及差異 (藍綠區相對光合速率較高，因輔助色素可傳遞光能)。"
        )
      },
      {
        ref: "C1.3.7",
        ahl: false,
        widget: "photosynthesis",
        widgetOptions: { tab: 1 },
        heading: L("Investigating limiting factors of photosynthesis", "光合成の制限要因を調べる実験", "探究光合作用的限制因子"),
        body: L(
          "<p>A <span class=\"term\">limiting factor</span> is the environmental factor nearest its minimum (or suboptimal) value that restricts the overall rate of photosynthesis. Increasing any other factor has no effect until the limiting factor itself is increased.</p>" +
          "<p>To test the three main abiotic limiting factors experimentally, vary <strong>one independent variable</strong> while keeping the other two constant at high (non-limiting) levels:</p>" +
          "<table><tr><th>Factor tested</th><th>How to vary it</th><th>Key controlled variables &amp; precautions</th><th>Expected curve</th></tr>" +
          "<tr><td><strong>Carbon dioxide concentration</strong></td><td>Use a series of sodium hydrogencarbonate (NaHCO<sub>3</sub>) solutions (e.g. 0.0% to 2.0%)</td><td>Keep lamp distance/intensity and water-bath temperature constant; boil and cool water first to remove prior dissolved CO<sub>2</sub></td><td>Rises linearly at first, then <strong>plateaus</strong> when light or temperature becomes limiting</td></tr>" +
          "<tr><td><strong>Light intensity</strong></td><td>Place an LED lamp at different distances <em>d</em> (intensity ∝ 1/<em>d</em><sup>2</sup>) or use neutral-density filters</td><td>Use an LED or water heat shield so lamp heat does not change temperature; keep NaHCO<sub>3</sub> concentration constant and in excess</td><td>Rises steeply at low light, then <strong>plateaus</strong> when CO<sub>2</sub> or temperature becomes limiting</td></tr>" +
          "<tr><td><strong>Temperature</strong></td><td>Immerse the vessel in a thermostatically controlled water bath (e.g. 10–45 °C)</td><td>Keep light intensity high (saturating) and NaHCO<sub>3</sub> in excess; allow equilibration time at each temperature</td><td>Rises to an <strong>optimum</strong> (more enzyme–substrate collisions), then <strong>drops sharply</strong> as enzymes denature</td></tr></table>" +
          "<p><strong>Reading a plateau graph:</strong> on the rising slope, the factor on the horizontal axis is limiting. Once the curve flattens into a plateau, a <em>different</em> factor is now limiting — you can identify it by testing whether raising another factor lifts the plateau higher.</p>",
          "<p><span class=\"term\">制限要因 (limiting factor)</span> とは、最適値から最も離れているために光合成全体の速度を抑えている環境要因のことである。制限要因そのものを増やさない限り、他の要因を増やしても速度は上がらない。</p>" +
          "<p>3つの主な非生物的制限要因を実験で調べるには、<strong>独立変数を1つだけ変化</strong>させ、残りの2つは十分高い (制限しない) 値に一定に保つ。</p>" +
          "<table><tr><th>調べる要因</th><th>変化させる方法</th><th>主な対照変数と注意点</th><th>予想される曲線</th></tr>" +
          "<tr><td><strong>二酸化炭素濃度</strong></td><td>異なる濃度の炭酸水素ナトリウム (NaHCO<sub>3</sub>) 水溶液 (例 0.0〜2.0%) を用いる</td><td>光源との距離・光の強さと恒温水槽の温度を一定に保つ。あらかじめ煮沸・冷却した水で溶存 CO<sub>2</sub> を除く</td><td>初めは比例して上がり、光や温度が制限要因になると<strong>頭打ち (plateau)</strong> になる</td></tr>" +
          "<tr><td><strong>光の強さ</strong></td><td>LED 光源を異なる距離 <em>d</em> に置く (強さ ∝ 1/<em>d</em><sup>2</sup>) か減光フィルターを使う</td><td>熱による温度変化を防ぐため LED や水槽の遮熱板を使う。NaHCO<sub>3</sub> 濃度を十分高く一定に保つ</td><td>弱い光では急上昇し、CO<sub>2</sub> や温度が制限要因になると<strong>頭打ち (plateau)</strong> になる</td></tr>" +
          "<tr><td><strong>温度</strong></td><td>反応容器を恒温水槽 (例 10〜45 °C) に入れる</td><td>光の強さと NaHCO<sub>3</sub> を十分高く一定に保ち、各温度で平衡に達するまで待つ</td><td>酵素と基質の衝突が増えて<strong>最適温度</strong>まで上昇し、高温では酵素の変性により<strong>急降下</strong>する</td></tr></table>" +
          "<p><strong>頭打ちグラフの読み取り方：</strong>曲線が上昇している傾き部分では横軸の要因が制限要因である。曲線が水平 (プラトー) になった範囲では、<em>別の</em>要因が制限要因になっている。他の要因を上げてプラトーの高さが上がるかを見れば、その制限要因を特定できる。</p>",
          "<p><span class=\"term\">限制因子 (limiting factor)</span> 是最接近最低值 (或最偏離最適值) 而限制光合作用整體速率的環境因素。在未提升該限制因子之前，增加其他任何因素都不會提高速率。</p>" +
          "<p>在實驗中探究三個主要非生物限制因子時，每次只改變<strong>一個自變量</strong>，並把其餘兩個控制在足夠高 (非限制) 的恆定水平：</p>" +
          "<table><tr><th>測試因素</th><th>改變自變量的方法</th><th>主要控制變量與注意事項</th><th>預期曲線形狀</th></tr>" +
          "<tr><td><strong>二氧化碳濃度</strong></td><td>配製一系列不同濃度的碳酸氫鈉 (NaHCO<sub>3</sub>) 溶液 (例如 0.0% 至 2.0%)</td><td>保持燈距／光強度及水浴溫度恆定；先將水煮沸並冷卻以除去原有溶解 CO<sub>2</sub></td><td>起初隨濃度線性上升，其後當光或溫度成為限制因子時趨向<strong>平台期 (plateau)</strong></td></tr>" +
          "<tr><td><strong>光強度</strong></td><td>改變 LED 燈與植物之間的距離 <em>d</em> (光強 ∝ 1/<em>d</em><sup>2</sup>) 或使用中性減光濾鏡</td><td>使用 LED 燈或隔熱水箱防止燈泡發熱改變水溫；保持過量且恆定的 NaHCO<sub>3</sub> 濃度</td><td>低光強時迅速上升，當 CO<sub>2</sub> 或溫度成為限制因子時出現<strong>平台期</strong></td></tr>" +
          "<tr><td><strong>溫度</strong></td><td>把實驗容器浸入恆溫水浴 (例如 10–45 °C)</td><td>保持高 (飽和) 光強度及過量 NaHCO<sub>3</sub>；於每個溫度預留時間讓系統達至熱平衡</td><td>上升至<strong>最適溫度</strong> (酶與底物碰撞更頻密)，高溫下因酶變性而<strong>急劇下降</strong></td></tr></table>" +
          "<p><strong>解讀平台曲線：</strong>在曲線上升段，橫軸的變量是限制因子；當曲線變得平坦進入平台期時，限制速率的已變為<em>另一個</em>因素——只要看改變哪個其他因素能令平台升高，便能找出它。</p>"
        ),
        examTip: L(
          "If light intensity is varied by moving a filament lamp closer, remember to mention a heat shield (water trough) or using an LED lamp so temperature is controlled.",
          "白熱電球を近づけて光の強さを変える実験では、温度を一定に保つために水槽の遮熱板や LED 光源を使うことを必ず挙げよう。",
          "若以移動燈泡距離改變光強度，緊記說明使用隔熱水箱或改用 LED 燈，以控制溫度不變。"
        )
      },
      {
        ref: "C1.3.8",
        ahl: false,
        heading: L("Carbon dioxide enrichment experiments: greenhouses vs FACE", "二酸化炭素濃度の増加実験：温室と開放系実験 (FACE)", "二氧化碳增濃實驗：溫室與開放式空氣增濃實驗 (FACE)"),
        body: L(
          "<p>Because atmospheric CO<sub>2</sub> concentration is rising, scientists run <strong>carbon dioxide enrichment experiments</strong> to predict future photosynthesis rates, crop yields and forest growth. Two contrasting approaches are used:</p>" +
          "<table><tr><th>Feature</th><th>Enclosed greenhouses / growth chambers</th><th>Outdoor <span class=\"term\">FACE</span> (Free-Air Carbon dioxide Enrichment)</th></tr>" +
          "<tr><td>Setup</td><td>Plants grown inside glass or plastic enclosures with injected CO<sub>2</sub></td><td>Rings of vertical pipes placed outdoors around intact crops, grasslands or forests releasing controlled CO<sub>2</sub> plumes guided by wind sensors</td></tr>" +
          "<tr><td>Variable control</td><td><strong>High:</strong> temperature, humidity, water, light and soil nutrients can be controlled precisely</td><td><strong>Low:</strong> weather, wind, temperature, rainfall, pests and soil heterogeneity vary naturally</td></tr>" +
          "<tr><td>Ecological validity</td><td><strong>Lower:</strong> glass alters light and humidity; shallow pots restrict roots; natural microbes and herbivores are often absent</td><td><strong>High:</strong> plants grow in natural soil with full root depth, real weather, mycorrhizae and herbivores</td></tr></table>" +
          "<p><strong>What FACE experiments show:</strong></p>" +
          "<ul><li>Elevated CO<sub>2</sub> boosts photosynthesis and growth at first, <em>but</em> the long-term increase in outdoor FACE plots is often <strong>smaller than predicted from greenhouses</strong>.</li>" +
          "<li>In natural ecosystems, other factors soon become limiting — especially <strong>soil mineral nutrients</strong> (such as nitrogen/nitrate and phosphorus), <strong>water availability</strong> during dry periods, and <strong>temperature</strong>.</li>" +
          "<li>Higher CO<sub>2</sub> also causes plants to partially close stomata, which reduces water loss by transpiration and can alter leaf temperature and water balance.</li></ul>",
          "<p>大気中の CO<sub>2</sub> 濃度が上昇しているため、将来の光合成速度、作物収量、森林成長を予測する目的で <strong>二酸化炭素濃度の増加実験</strong> が行われている。対照的な2つの手法がある。</p>" +
          "<table><tr><th>項目</th><th>閉鎖型温室・人工気象室</th><th>屋外 <span class=\"term\">FACE</span> (Free-Air Carbon dioxide Enrichment、開放系大気CO₂増加実験)</th></tr>" +
          "<tr><td>装置の仕組み</td><td>ガラスやプラスチックの囲いの中で CO<sub>2</sub> を注入して植物を育てる</td><td>自然の畑・草原・森林の周囲にパイプの輪を配置し、風向・風速センサーに応じて CO<sub>2</sub> を放出して囲いなしに高 CO<sub>2</sub> 環境をつくる</td></tr>" +
          "<tr><td>変数の制御</td><td><strong>高い：</strong>温度・湿度・水分・光・土壌養分を厳密に制御できる</td><td><strong>低い：</strong>天候・風・気温・降水量・病害虫・土壌のばらつきが自然のまま変動する</td></tr>" +
          "<tr><td>生態学的妥当性</td><td><strong>低い：</strong>囲いが光や湿度を変え、鉢植えでは根が制限され、自然の土壌微生物や草食動物が欠けやすい</td><td><strong>高い：</strong>実際の土壌・深い根・現実の天候・菌根菌や草食動物を含む自然な生態系で調べられる</td></tr></table>" +
          "<p><strong>FACE 実験からわかったこと：</strong></p>" +
          "<ul><li>高 CO<sub>2</sub> は当初光合成と成長を促進するが、屋外 FACE 区画での長期的な増加幅は<strong>温室での予測より小さくなることが多い</strong>。</li>" +
          "<li>自然の生態系ではすぐに他の要因が制限要因となる。特に<strong>土壌中の無機養分</strong> (窒素／硝酸塩やリンなど)、乾燥時の<strong>水不足</strong>、および<strong>温度</strong>が限界をつくる。</li>" +
          "<li>また、高 CO<sub>2</sub> 下では気孔がやや閉じる傾向があり、蒸散による水分損失が減るとともに葉温や水収支が変化する。</li></ul>",
          "<p>由於大氣中的 CO<sub>2</sub> 濃度正在上升，科學家進行<strong>二氧化碳增濃實驗</strong>，以預測未來的光合作用速率、農作物產量及植物生長。這類研究主要有兩種對比鮮明的方法：</p>" +
          "<table><tr><th>比較項目</th><th>密閉溫室／人工氣候室</th><th>戶外 <span class=\"term\">FACE</span> (開放式空氣二氧化碳增濃實驗)</th></tr>" +
          "<tr><td>裝置方式</td><td>在玻璃或塑膠密閉空間內注入 CO<sub>2</sub> 種植植物</td><td>在天然農田、草原或森林周圍設置直立輸氣管環，根據風速和風向感應器釋出可控的 CO<sub>2</sub> 氣流，無須任何圍封</td></tr>" +
          "<tr><td>變量控制</td><td><strong>高：</strong>可精確控制溫度、濕度、水分、光照和土壤養分</td><td><strong>低：</strong>天氣、風、氣溫、降雨、害蟲及土壤差異均隨自然環境變化</td></tr>" +
          "<tr><td>生態效度</td><td><strong>較低：</strong>玻璃改變光照和濕度；花盆限制根系生長；往往缺乏天然土壤微生物和草食動物</td><td><strong>高：</strong>植物在天然土壤中生長，擁有完整根深、真實天氣、菌根和草食動物互動</td></tr></table>" +
          "<p><strong>FACE 實驗的重要發現：</strong></p>" +
          "<ul><li>高濃度 CO<sub>2</sub> 起初能促進光合作用和生長，但戶外 FACE 樣地的長期增長往往<strong>小於溫室實驗的預測</strong>。</li>" +
          "<li>在自然生態系統中，其他因子很快會成為限制因子，特別是<strong>土壤礦物養分</strong> (如氮／硝酸鹽和磷)、乾旱期的<strong>水分供應</strong>及<strong>溫度</strong>。</li>" +
          "<li>較高的 CO<sub>2</sub> 亦會令氣孔部分關閉，減少蒸騰失水並改變葉片水分平衡。</li></ul>"
        ),
        examTip: L(
          "Contrast greenhouses (high variable control, lower ecological validity) with FACE (high ecological validity, uncontrolled weather and nutrient limits).",
          "温室 (変数制御は高いが生態学的妥当性は低い) と FACE (生態学的妥当性は高いが天候や養分の制約を制御できない) を明確に対比しよう。",
          "作答時須對比溫室 (變量控制高但生態效度較低) 與 FACE (生態效度高但無法控制天氣與土壤養分限制)。"
        )
      },
      {
        ref: "C1.3.9",
        ahl: true,
        heading: L("Photosystems: pigment arrays in thylakoid membranes", "光化学系：チラコイド膜にある色素の配列", "光系統：類囊體膜上的色素陣列"),
        body: L(
          "<p>At Higher Level, photosynthesis splits into two linked stages inside the chloroplast: the <strong>light-dependent reactions</strong> on the <strong>thylakoid membranes</strong> and the <strong>light-independent reactions</strong> in the <strong>stroma</strong>.</p>" +
          "<p>Embedded in the thylakoid membranes (and the photosynthetic membranes of cyanobacteria) are <span class=\"term\">photosystems</span> — large protein–pigment complexes called <strong>Photosystem II (PSII)</strong> and <strong>Photosystem I (PSI)</strong>. Each photosystem has two parts:</p>" +
          "<ul><li><strong>Antenna (light-harvesting) complex:</strong> hundreds of structured accessory pigment molecules (chlorophyll a, chlorophyll b and carotenoids) held in precise orientations by membrane proteins.</li>" +
          "<li><strong>Reaction centre:</strong> a special pair of chlorophyll a molecules sitting next to a primary electron acceptor.</li></ul>" +
          "<p>When an accessory pigment absorbs a photon, it transfers <strong>excitation energy</strong> (not an electron) from one pigment to the next until the energy reaches the reaction centre. There, a chlorophyll a molecule becomes excited enough to <strong>emit a high-energy electron</strong> to the electron acceptor, leaving the reaction centre temporarily oxidised.</p>",
          "<p>HL では、葉緑体内の光合成を連動する2つの段階に分けて学ぶ。<strong>チラコイド膜</strong>上で起こる<strong>光依存反応 (light-dependent reactions)</strong> と、<strong>ストロマ</strong>で起こる<strong>光非依存反応 (light-independent reactions)</strong> である。</p>" +
          "<p>チラコイド膜 (およびシアノバクテリアの光合成膜) に埋め込まれているのが<span class=\"term\">光化学系 (photosystem)</span> であり、<strong>光化学系 II (PSII)</strong> と<strong>光化学系 I (PSI)</strong> という大きなタンパク質–色素複合体である。各光化学系は次の2部からなる。</p>" +
          "<ul><li><strong>アンテナ (集光) 複合体：</strong>膜タンパク質によって精密な向きに配置された、数百個もの補助色素分子 (クロロフィルa、クロロフィルb、カロテノイド) の配列。</li>" +
          "<li><strong>反応中心 (reaction centre)：</strong>一次電子受容体の隣に位置する特別な1対のクロロフィルa分子。</li></ul>" +
          "<p>補助色素が光子を吸収すると、電子そのものではなく<strong>励起エネルギー</strong>を隣の色素へと次々に受け渡し、最終的に反応中心へ伝える。反応中心のクロロフィルaは十分に励起され、<strong>高エネルギー電子を電子受容体へ放出</strong>し、一時的に酸化された状態になる。</p>",
          "<p>在高級程度 (AHL)，光合作用分為葉綠體內兩個相連階段：在<strong>類囊體膜 (thylakoid membrane)</strong> 進行的<strong>光反應 (光依賴反應)</strong>，以及在<strong>基質 (stroma)</strong> 進行的<strong>暗反應 (不依賴光反應)</strong>。</p>" +
          "<p>鑲嵌在類囊體膜 (以及藍細菌光合膜) 上的是<span class=\"term\">光系統 (photosystem)</span> ——即稱為<strong>光系統 II (PSII)</strong> 與<strong>光系統 I (PSI)</strong> 的大型蛋白質–色素複合體。每個光系統由兩部分組成：</p>" +
          "<ul><li><strong>天線 (捕光) 複合體：</strong>數百個由膜蛋白精確排列的輔助色素分子 (葉綠素 a、葉綠素 b 及類胡蘿蔔素)。</li>" +
          "<li><strong>反應中心 (reaction centre)：</strong>位於初級電子受體旁的一對特殊葉綠素 a 分子。</li></ul>" +
          "<p>當輔助色素吸收光子時，它把<strong>激發能量</strong> (而非電子) 由一個色素分子傳遞至下一個，直到能量到達反應中心；反應中心的葉綠素 a 隨即<strong>釋出高能電子</strong>給電子受體，令反應中心暫時處於氧化狀態。</p>"
        )
      },
      {
        ref: "C1.3.10",
        ahl: true,
        heading: L("Advantages of a structured pigment array", "多様な色素が配列された光化学系の利点", "光系統中有序色素陣列的優勢"),
        body: L(
          "<p>Arranging hundreds of different pigment molecules into a single structured photosystem gives two clear advantages over isolated chlorophyll molecules:</p>" +
          "<ul><li><strong>Wider range of wavelengths absorbed:</strong> because chlorophyll a, chlorophyll b and carotenoids absorb at different peak wavelengths across 400–700 nm, combining them lets a single photosystem capture much more of the visible spectrum.</li>" +
          "<li><strong>Efficient funnelling of excitation energy:</strong> the large antenna array gathers light over a wide area and channels excitation energy reliably to <strong>one single reaction centre</strong>. This keeps electrons flowing rapidly along the electron transport chain even in dim light, without needing separate electron transport chains for every pigment molecule.</li></ul>",
          "<p>多数の異なる色素分子を1つの整然とした光化学系に配列することには、単独のクロロフィル分子に比べて明確な2つの利点がある。</p>" +
          "<ul><li><strong>より広い波長域を吸収できる：</strong>クロロフィルa・クロロフィルb・カロテノイドは 400〜700 nm 内で吸収ピークが異なるため、これらを組み合わせることで1つの光化学系が可視光スペクトルのはるかに広い部分を捉えられる。</li>" +
          "<li><strong>励起エネルギーを効率よく1か所に集約できる：</strong>広いアンテナ配列が集めた光エネルギーを<strong>ただ1つの反応中心</strong>へと確実に流し込む。これにより、すべての色素に個別の電子伝達系を備えなくても、弱い光の下でさえ反応中心から電子を継続的に送り出せる。</li></ul>",
          "<p>把數百個不同種類的色素分子組裝成有序的光系統陣列，相比單獨的葉綠素分子有兩大優勢：</p>" +
          "<ul><li><strong>吸收更寬廣的波長範圍：</strong>葉綠素 a、葉綠素 b 和類胡蘿蔔素在 400–700 nm 各有不同的吸收峰值，把它們組合在同一光系統內可捕捉更多可見光能量。</li>" +
          "<li><strong>高效匯聚激發能量至單一反應中心：</strong>面積龐大的天線陣列能收集大片光能，並可靠地把激發能量集中傳遞到<strong>單一反應中心</strong>。這使植物即使在微弱光線下也能維持高速電子傳遞，而無須為每個色素分子配備獨立的電子傳遞鏈。</li></ul>"
        )
      },
      {
        ref: "C1.3.11",
        ahl: true,
        heading: L("Photolysis of water in photosystem II", "光化学系IIにおける水の光分解", "光系統 II 中水的光解"),
        body: L(
          "<p>When Photosystem II emits excited electrons into the electron transport chain, its reaction centre needs replacement electrons. An enzyme complex on the <strong>thylakoid lumen side of PSII</strong> carries out <span class=\"term\">photolysis</span> — splitting water using light energy:</p>" +
          "<p><strong>2 H<sub>2</sub>O → 4 H<sup>+</sup> + 4 e<sup>−</sup> + O<sub>2</sub></strong></p>" +
          "<ul><li><strong>Electrons (e<sup>−</sup>):</strong> replace the excited electrons lost from the PSII reaction centre, keeping electron flow going.</li>" +
          "<li><strong>Protons (H<sup>+</sup>):</strong> remain inside the <strong>thylakoid lumen</strong>, directly increasing the H<sup>+</sup> concentration there for ATP synthesis by chemiosmosis.</li>" +
          "<li><strong>Oxygen (O<sub>2</sub>):</strong> diffuses out of the chloroplast and cell as a waste by-product.</li></ul>" +
          "<p><strong>Historical oxygenation of Earth's atmosphere:</strong> early cyanobacteria were the first organisms to evolve oxygenic photosynthesis with water splitting at PSII. At first, released O<sub>2</sub> reacted with dissolved iron (Fe<sup>2+</sup>) in the oceans, precipitating insoluble iron oxides that formed <strong>banded iron formations (BIFs)</strong> in ancient sedimentary rocks. Once ocean iron was oxidised, O<sub>2</sub> began accumulating in the atmosphere (the Great Oxidation Event), enabling aerobic respiration and forming the protective ozone layer.</p>",
          "<p>光化学系 II (PSII) が励起電子を電子伝達系へ放出すると、反応中心には失われた電子を補う必要がある。PSII の<strong>チラコイド内腔側</strong>にある酵素複合体が、光エネルギーを使って水を分解する<span class=\"term\">水の光分解 (photolysis)</span> を行う。</p>" +
          "<p><strong>2 H<sub>2</sub>O → 4 H<sup>+</sup> + 4 e<sup>−</sup> + O<sub>2</sub></strong></p>" +
          "<ul><li><strong>電子 (e<sup>−</sup>)：</strong>PSII の反応中心から失われた励起電子を補充し、電子の流れを止めずに維持する。</li>" +
          "<li><strong>水素イオン／プロトン (H<sup>+</sup>)：</strong><strong>チラコイド内腔</strong>にそのまま残って H<sup>+</sup> 濃度を高め、化学浸透による ATP 合成に直結する。</li>" +
          "<li><strong>酸素 (O<sub>2</sub>)：</strong>老廃物 (副産物) として葉緑体と細胞の外へ拡散する。</li></ul>" +
          "<p><strong>地球大気の酸素化の歴史：</strong>太古のシアノバクテリアが PSII で水を分解する酸素発生型光合成を最初に進化させた。当初、放出された O<sub>2</sub> は海水に溶けていた鉄イオン (Fe<sup>2+</sup>) を酸化し、不溶性の酸化鉄となって古代の堆積岩中に<strong>縞状鉄鉱層 (banded iron formation, BIF)</strong> をつくった。海洋の鉄が酸化され尽くすと、O<sub>2</sub> は大気中に蓄積し始め (大酸化イベント)、好気呼吸の進化とオゾン層の形成を可能にした。</p>",
          "<p>當光系統 II (PSII) 把激發電子釋出至電子傳遞鏈後，其反應中心需要補充電子。位於 <strong>PSII 類囊體內腔一側</strong>的酶複合體會利用光能進行<span class=\"term\">光解 (photolysis)</span>，把水分子分裂：</p>" +
          "<p><strong>2 H<sub>2</sub>O → 4 H<sup>+</sup> + 4 e<sup>−</sup> + O<sub>2</sub></strong></p>" +
          "<ul><li><strong>電子 (e<sup>−</sup>)：</strong>補充 PSII 反應中心失去的激發電子，維持電子持續流動。</li>" +
          "<li><strong>質子／氫離子 (H<sup>+</sup>)：</strong>留在<strong>類囊體內腔</strong>內，直接提高該處 H<sup>+</sup> 濃度，以供化學滲透製造 ATP。</li>" +
          "<li><strong>氧氣 (O<sub>2</sub>)：</strong>作為副產物擴散出葉綠體和細胞。</li></ul>" +
          "<p><strong>地球大氣歷史上的充氧過程：</strong>遠古藍細菌最早演化出在 PSII 分解水的產氧光合作用。最初釋出的 O<sub>2</sub> 先與海水中溶解的鐵離子反應，沉澱出不溶的氧化鐵，形成古代沉積岩中的<strong>帶狀鐵層 (banded iron formation)</strong>；待海洋中的鐵被氧化後，O<sub>2</sub> 才開始在大氣累積 (大氧化事件)，促成有氧呼吸與臭氧層的形成。</p>"
        ),
        examTip: L(
          "State the fate of all three photolysis products: electrons replace those lost by PSII, H⁺ builds the thylakoid lumen proton gradient, and O₂ is released as a by-product.",
          "光分解の3つの生成物の行方をすべて書こう。電子は PSII の電子補充、H⁺ はチラコイド内腔の勾配形成、O₂ は副産物として放出される。",
          "回答水的光解時須寫齊三種產物的去向：電子補充 PSII 所失電子、H⁺ 在類囊體內腔建立質子梯度，而 O₂ 作為副產物釋出。"
        )
      },
      {
        ref: "C1.3.12–17",
        ahl: true,
        widget: "photosynthesis",
        widgetOptions: { tab: 2 },
        heading: L("Light-dependent ATP & reduced NADP and the Calvin cycle", "光依存反応での ATP・還元型 NADP の産生とカルビン回路", "光反應產生 ATP 與還原態 NADP 及卡爾文循環"),
        body: L(
          "<p><strong>1. Chemiosmosis and photophosphorylation (C1.3.12)</strong></p>" +
          "<p>High-energy electrons emitted by PSII pass along an <strong>electron transport chain (ETC)</strong> of carrier proteins in the thylakoid membrane. As electrons lose energy along the ETC, that energy is used to <strong>pump protons (H<sup>+</sup>) from the stroma into the thylakoid lumen</strong>. Combined with H<sup>+</sup> released inside the lumen by photolysis, this builds a steep electrochemical proton gradient. H<sup>+</sup> ions diffuse back out into the stroma through <strong>ATP synthase</strong>, driving <span class=\"term\">chemiosmosis</span> and <span class=\"term\">photophosphorylation</span> (ADP + P<sub>i</sub> → ATP).</p>" +
          "<p><strong>2. Reduction of NADP and cyclic vs non-cyclic photophosphorylation (C1.3.13)</strong></p>" +
          "<ul><li><strong>Non-cyclic photophosphorylation:</strong> electrons arriving from the ETC enter <strong>Photosystem I (PSI)</strong> and are re-excited by light. Excited electrons and H<sup>+</sup> from the stroma are transferred to NADP<sup>+</sup> (catalysed by NADP reductase) to form <span class=\"term\">reduced NADP</span> (NADPH). Both <strong>ATP</strong> and <strong>reduced NADP</strong> pass into the stroma, and O<sub>2</sub> is released from PSII photolysis.</li>" +
          "<li><strong>Cyclic photophosphorylation:</strong> when cells need extra ATP relative to reduced NADP, excited electrons from <strong>PSI</strong> are <em>returned to the ETC</em> before PSI rather than going to NADP<sup>+</sup>. As they flow back to PSI, protons are pumped into the lumen to make <strong>extra ATP by chemiosmosis</strong> — with <strong>no reduced NADP</strong> and <strong>no O<sub>2</sub></strong> produced.</li></ul>" +
          "<table><tr><th>Feature</th><th>Non-cyclic photophosphorylation</th><th>Cyclic photophosphorylation</th></tr>" +
          "<tr><td>Photosystems used</td><td>PSII and PSI</td><td>PSI only</td></tr>" +
          "<tr><td>Photolysis of water &amp; O<sub>2</sub></td><td>Yes</td><td>No</td></tr>" +
          "<tr><td>Products</td><td>ATP and reduced NADP (plus O<sub>2</sub>)</td><td>ATP only</td></tr></table>" +
          "<p><strong>3. Thylakoids as integrated systems (C1.3.14)</strong></p>" +
          "<p>The chloroplast's thylakoid system integrates every step: stacked <strong>grana</strong> give a huge membrane surface area packed with photosystems, ETC carriers and ATP synthases; PSII photolysis faces the lumen; and the <strong>thylakoid lumen volume is very small</strong>, so pumping only modest numbers of H<sup>+</sup> builds a steep gradient quickly. ATP synthase projects into the <strong>stroma</strong>, releasing ATP right beside reduced NADP where the Calvin cycle runs.</p>" +
          "<p><strong>4. The Calvin cycle in the stroma (C1.3.15–17)</strong></p>" +
          "<p>The light-independent reactions (<span class=\"term\">Calvin cycle</span>) take place in the <strong>stroma</strong> in three steps:</p>" +
          "<table><tr><th>Stage</th><th>Key enzyme &amp; reactants</th><th>What happens</th></tr>" +
          "<tr><td><strong>1. Carbon fixation (C1.3.15)</strong></td><td><span class=\"term\">Rubisco</span> catalyses CO<sub>2</sub> (1C) + RuBP (5C)</td><td>Forms an unstable 6C intermediate that splits immediately into <strong>two 3C glycerate 3-phosphate (GP)</strong> molecules. Rubisco is the most abundant enzyme on Earth because it operates relatively slowly.</td></tr>" +
          "<tr><td><strong>2. Reduction to TP (C1.3.16)</strong></td><td>GP (3C) + <strong>ATP</strong> + <strong>reduced NADP</strong></td><td>Each 3C GP is reduced to <strong>triose phosphate (TP, 3C)</strong>, oxidising reduced NADP back to NADP<sup>+</sup> and hydrolysing ATP to ADP + P<sub>i</sub>.</td></tr>" +
          "<tr><td><strong>3. Regeneration of RuBP (C1.3.17)</strong></td><td>Most TP (5 out of 6) + <strong>ATP</strong></td><td>Only about <strong>1 in 6 TP</strong> molecules exits to build glucose and other carbon compounds; <strong>5 in 6 TP</strong> are rearranged using ATP to <strong>regenerate 5C RuBP</strong> so the cycle continues.</td></tr></table>",
          "<p><strong>1. 化学浸透と光リン酸化 (C1.3.12)</strong></p>" +
          "<p>PSII から放出された高エネルギー電子は、チラコイド膜上の<span class=\"term\">電子伝達系 (ETC)</span> を流れる。電子がエネルギーを失う際、そのエネルギーで<strong>水素イオン (H<sup>+</sup>) がストロマからチラコイド内腔へ汲み出される</strong>。水の光分解で内腔に生じた H<sup>+</sup> も加わり、急な電気化学的プロトン勾配ができる。H<sup>+</sup> は <strong>ATP 合成酵素 (ATP synthase)</strong> を通ってストロマへ拡散し、<span class=\"term\">化学浸透 (chemiosmosis)</span> による<span class=\"term\">光リン酸化 (photophosphorylation)</span> (ADP + P<sub>i</sub> → ATP) を駆動する。</p>" +
          "<p><strong>2. PSI による NADP の還元と非循環的・循環的光リン酸化 (C1.3.13)</strong></p>" +
          "<ul><li><strong>非循環的光リン酸化：</strong>ETC を経て <strong>光化学系 I (PSI)</strong> に届いた電子は光で再び励起され、ストロマの H<sup>+</sup> とともに NADP<sup>+</sup> に渡されて<span class=\"term\">還元型 NADP (reduced NADP)</span> (NADPH) を生じる (NADP レダクターゼによる)。<strong>ATP</strong> と<strong>還元型 NADP</strong> の両方がストロマへ供給され、PSII での光分解により O<sub>2</sub> が放出される。</li>" +
          "<li><strong>循環的光リン酸化：</strong>還元型 NADP に比べて多くの ATP が必要なとき、<strong>PSI</strong> の励起電子は NADP<sup>+</sup> に行かず<em>PSI より前の ETC へ戻る</em>。電子が PSI へ戻る間に H<sup>+</sup> が内腔へ汲み出され、化学浸透で<strong>追加の ATP のみ</strong>がつくられる (還元型 NADP も O<sub>2</sub> も生じない)。</li></ul>" +
          "<table><tr><th>項目</th><th>非循環的光リン酸化</th><th>循環的光リン酸化</th></tr>" +
          "<tr><td>関わる光化学系</td><td>PSII と PSI</td><td>PSI のみ</td></tr>" +
          "<tr><td>水の光分解と O<sub>2</sub> 発生</td><td>あり</td><td>なし</td></tr>" +
          "<tr><td>生成物</td><td>ATP と還元型 NADP (および O<sub>2</sub>)</td><td>ATP のみ</td></tr></table>" +
          "<p><strong>3. システムとしてのチラコイド (C1.3.14)</strong></p>" +
          "<p>チラコイドの構造は光依存反応のすべてを統合している。積み重なった<strong>グラナ</strong>は光化学系・ETC・ATP 合成酵素を並べる大きな膜表面積を与え、PSII の光分解は内腔側に向かい、<strong>チラコイド内腔の体積が非常に小さい</strong>ため少量の H<sup>+</sup> の移動で急な濃度勾配が素早く形成される。ATP 合成酵素は<strong>ストロマ</strong>側へ突き出しており、カルビン回路のすぐそばに ATP と還元型 NADP を放出する。</p>" +
          "<p><strong>4. ストロマでのカルビン回路 (C1.3.15–17)</strong></p>" +
          "<p>光非依存反応 (<span class=\"term\">カルビン回路 (Calvin cycle)</span>) は<strong>ストロマ</strong>で次の3段階で進む。</p>" +
          "<table><tr><th>段階</th><th>主な酵素と反応物</th><th>起こる反応</th></tr>" +
          "<tr><td><strong>1. 炭素固定 (C1.3.15)</strong></td><td><span class=\"term\">ルビスコ (Rubisco)</span> が CO<sub>2</sub> (1C) + RuBP (5C) を触媒</td><td>不安定な 6C 中間体を経て直ちに<strong>2分子の 3C グリセリン酸3-リン酸 (GP)</strong> に分かれる。ルビスコは反応速度が遅いため地球上で最も多量に存在する酵素である。</td></tr>" +
          "<tr><td><strong>2. TP への還元 (C1.3.16)</strong></td><td>GP (3C) + <strong>ATP</strong> + <strong>還元型 NADP</strong></td><td>各 GP が 3C の<strong>トリオースリン酸 (triose phosphate, TP)</strong> に還元され、還元型 NADP は NADP<sup>+</sup> へ、ATP は ADP + P<sub>i</sub> へと戻る。</td></tr>" +
          "<tr><td><strong>3. RuBP の再生 (C1.3.17)</strong></td><td>大部分の TP (6分の5) + <strong>ATP</strong></td><td>約 <strong>6分の1 の TP</strong> だけが回路を出てグルコースなどの有機物合成に使われ、残りの <strong>6分の5 の TP</strong> は ATP を使って再編成され、<strong>5C の RuBP を再生</strong>して回路を循環させる。</td></tr></table>",
          "<p><strong>1. 化學滲透與光合磷酸化 (C1.3.12)</strong></p>" +
          "<p>PSII 釋出的高能電子沿類囊體膜上的<strong>電子傳遞鏈 (ETC)</strong> 傳遞。電子釋出的能量用來把<strong>質子 (H<sup>+</sup>) 從基質泵入類囊體內腔</strong>。加上水的光解在內腔釋出的 H<sup>+</sup>，形成了陡峭的電化學質子梯度。H<sup>+</sup> 經由 <strong>ATP 合成酶 (ATP synthase)</strong> 擴散回基質，驅動<span class=\"term\">化學滲透 (chemiosmosis)</span> 及<span class=\"term\">光合磷酸化 (photophosphorylation)</span> (ADP + P<sub>i</sub> → ATP)。</p>" +
          "<p><strong>2. 光系統 I 還原 NADP 及非循環與循環光合磷酸化 (C1.3.13)</strong></p>" +
          "<ul><li><strong>非循環光合磷酸化：</strong>電子到達<strong>光系統 I (PSI)</strong> 後被光再次激發，與基質中的 H<sup>+</sup> 一併轉移給 NADP<sup>+</sup> (由 NADP 還原酶催化)，生成<span class=\"term\">還原態 NADP (reduced NADP)</span> (NADPH)。<strong>ATP</strong> 與<strong>還原態 NADP</strong> 均進入基質，同時 PSII 光解水釋出 O<sub>2</sub>。</li>" +
          "<li><strong>循環光合磷酸化：</strong>當細胞相對還原態 NADP 需要額外 ATP 時，<strong>PSI</strong> 激發的電子不轉交 NADP<sup>+</sup>，而是<em>返回 PSI 之前的 ETC</em>。電子回流期間把質子泵入內腔，透過化學滲透製造<strong>額外 ATP</strong>——<strong>不產生還原態 NADP</strong>，也<strong>不釋出 O<sub>2</sub></strong>。</li></ul>" +
          "<table><tr><th>比較項目</th><th>非循環光合磷酸化</th><th>循環光合磷酸化</th></tr>" +
          "<tr><td>參與的光系統</td><td>PSII 與 PSI</td><td>只有 PSI</td></tr>" +
          "<tr><td>水的光解與釋出 O<sub>2</sub></td><td>有</td><td>無</td></tr>" +
          "<tr><td>產物</td><td>ATP 與還原態 NADP (另有 O<sub>2</sub>)</td><td>只有 ATP</td></tr></table>" +
          "<p><strong>3. 類囊體作為整合系統 (C1.3.14)</strong></p>" +
          "<p>葉綠體類囊體在結構上整合所有光反應步驟：堆疊的<strong>基粒 (grana)</strong> 提供極大膜面積以容納大量光系統、ETC 載體和 ATP 合成酶；PSII 光解朝向內腔；而<strong>類囊體內腔體積非常細小</strong>，少量 H<sup>+</sup> 進入即可迅速建立陡峭梯度。ATP 合成酶伸向<strong>基質</strong>，把 ATP 直接釋放到還原態 NADP 及卡爾文循環酶所在之處。</p>" +
          "<p><strong>4. 基質中的卡爾文循環 (C1.3.15–17)</strong></p>" +
          "<p>暗反應 (<span class=\"term\">卡爾文循環 (Calvin cycle)</span>) 在<strong>基質</strong>以三個步驟進行：</p>" +
          "<table><tr><th>階段</th><th>關鍵酶與反應物</th><th>反應過程</th></tr>" +
          "<tr><td><strong>1. 碳固定 (C1.3.15)</strong></td><td><span class=\"term\">Rubisco</span> 催化 CO<sub>2</sub> (1C) + RuBP (5C)</td><td>生成不穩定的 6C 中間物，隨即裂解為<strong>兩個 3C 甘油酸 3-磷酸 (GP)</strong> 分子。Rubisco 催化較慢，是地球上含量最豐富的酶。</td></tr>" +
          "<tr><td><strong>2. 還原為 TP (C1.3.16)</strong></td><td>GP (3C) + <strong>ATP</strong> + <strong>還原態 NADP</strong></td><td>每個 3C GP 被還原為<strong>三碳糖磷酸 (triose phosphate, TP, 3C)</strong>；還原態 NADP 氧化回 NADP<sup>+</sup>，ATP 水解為 ADP + P<sub>i</sub>。</td></tr>" +
          "<tr><td><strong>3. 再生 RuBP (C1.3.17)</strong></td><td>大部分 TP (6 份之 5) + <strong>ATP</strong></td><td>只有約 <strong>6 份之 1 的 TP</strong> 離開循環用以合成葡萄糖等有機分子；其餘 <strong>6 份之 5 的 TP</strong> 消耗 ATP 重新排列，<strong>再生 5C 的 RuBP</strong> 令循環持續。</td></tr></table>"
        ),
        examTip: L(
          "Keep compartments and coenzymes clear: thylakoid membrane/lumen for light-dependent reactions using reduced NADP (NADPH — remember P for Photosynthesis), and stroma for the Calvin cycle.",
          "場所と補酵素を正確に区別しよう。光依存反応はチラコイド膜・内腔で還元型 NADP (NADPH：P は Photosynthesis の P)、カルビン回路はストロマで起こる。",
          "務必分清位置與輔酶：光反應在類囊體膜及內腔進行，產生還原態 NADP (NADPH — 記住 P 代表光合作用 Photosynthesis)；卡爾文循環則在基質進行。"
        )
      },
      {
        ref: "C1.3.18",
        ahl: true,
        heading: L("Synthesising carbohydrates, amino acids and other carbon compounds", "カルビン回路の産物からの有機化合物の合成", "由卡爾文循環產物合成碳水化合物、氨基酸及其他碳化合物"),
        body: L(
          "<p>The <span class=\"term\">triose phosphate (TP)</span> and glycerate 3-phosphate (GP) generated in the Calvin cycle are the carbon building blocks for every organic molecule a plant makes:</p>" +
          "<ul><li><strong>Carbohydrates:</strong> two 3-carbon TP molecules combine to form 6-carbon hexose sugars such as <strong>glucose</strong>. Glucose is then converted into <strong>sucrose</strong> (for transport in phloem), <strong>starch</strong> (insoluble energy storage in chloroplasts and roots), and <strong>cellulose</strong> (for plant cell walls, B1.1).</li>" +
          "<li><strong>Lipids:</strong> TP can be converted into <strong>glycerol</strong>, while GP derivatives form <strong>fatty acid</strong> chains, building triglycerides (oils in seeds) and phospholipids (for membranes).</li>" +
          "<li><strong>Amino acids and proteins:</strong> carbon skeletons from GP and TP combine with <strong>mineral nutrients</strong> absorbed by roots from the soil — specifically <strong>nitrates (NO<sub>3</sub><sup>−</sup>) or ammonium</strong> to supply nitrogen for amino groups (–NH<sub>2</sub>), and <strong>sulfates (SO<sub>4</sub><sup>2−</sup>)</strong> for sulfur-containing amino acids. Nitrogen and phosphorus from soil minerals are also required to build nucleic acids and chlorophyll.</li></ul>" +
          "<p>This explains why a plant receiving plenty of light and CO<sub>2</sub> can still suffer stunted growth if soil nitrate or sulfate is scarce: it can fix carbon into starch, but cannot build new enzymes and structural proteins.</p>",
          "<p>カルビン回路で生じた<span class=\"term\">トリオースリン酸 (triose phosphate, TP)</span> とグリセリン酸3-リン酸 (GP) は、植物がつくるあらゆる有機分子の炭素骨格となる。</p>" +
          "<ul><li><strong>炭水化物：</strong>2分子の 3C の TP が結合して 6C の六炭糖 (<strong>グルコース</strong>) になる。グルコースから、<strong>スクロース</strong> (師管での転流用)、<strong>デンプン</strong> (葉緑体や根での貯蔵用)、<strong>セルロース</strong> (細胞壁の成分、B1.1) がつくられる。</li>" +
          "<li><strong>脂質：</strong>TP は<strong>グリセロール</strong>に、GP 由来の経路は<strong>脂肪酸</strong>に変換され、トリグリセリド (種子の油など) やリン脂質 (生体膜の成分) が合成される。</li>" +
          "<li><strong>アミノ酸とタンパク質：</strong>GP や TP に由来する炭素骨格が、根から吸収された土壌の<strong>無機養分</strong>と結びつく。具体的には、アミノ基 (–NH<sub>2</sub>) の窒素源となる<strong>硝酸イオン (NO<sub>3</sub><sup>−</sup>) やアンモニウムイオン</strong>、含硫アミノ酸に必要な<strong>硫酸イオン (SO<sub>4</sub><sup>2−</sup>)</strong> が使われる。核酸やクロロフィルの合成にも窒素やリンなどの無機養分が不可欠である。</li></ul>" +
          "<p>光と CO<sub>2</sub> が十分にあっても、土壌の硝酸塩や硫酸塩が不足すると植物の成長が止まるのはこのためである (デンプンはつくれても、酵素や構造タンパク質を合成できない)。</p>",
          "<p>卡爾文循環產生的<span class=\"term\">三碳糖磷酸 (triose phosphate, TP)</span> 與甘油酸 3-磷酸 (GP) 是植物製造所有有機分子的碳骨架：</p>" +
          "<ul><li><strong>碳水化合物：</strong>兩個 3C 的 TP 結合生成 6C 己糖 (例如<strong>葡萄糖</strong>)，再轉化為<strong>蔗糖</strong> (於韌皮部運送)、<strong>澱粉</strong> (不溶於水的儲能物質) 及<strong>纖維素</strong> (細胞壁成分，B1.1)。</li>" +
          "<li><strong>脂質：</strong>TP 可轉化為<strong>甘油</strong>，GP 衍生物則構成<strong>脂肪酸</strong>鏈，用以合成三酸甘油酯 (種子中的油) 及磷脂 (細胞膜成分)。</li>" +
          "<li><strong>氨基酸與蛋白質：</strong>來自 GP 與 TP 的碳骨架必須結合植物根部從土壤吸收的<strong>礦物養分</strong>——特別是提供氨基 (–NH<sub>2</sub>) 氮原子的<strong>硝酸鹽 (NO<sub>3</sub><sup>−</sup>) 或銨離子</strong>，以及供含硫氨基酸使用的<strong>硫酸鹽 (SO<sub>4</sub><sup>2−</sup>)</strong>。核酸和葉綠素的合成亦需土壤提供的氮與磷等礦物質。</li></ul>" +
          "<p>這解釋了為何即使光和 CO<sub>2</sub> 充足，缺乏土壤硝酸鹽或硫酸鹽仍會阻礙植物生長：植物雖能把碳固定成澱粉，卻無法合成新的酶和結構蛋白。</p>"
        )
      },
      {
        ref: "C1.3.19",
        ahl: true,
        heading: L("Interdependence of the light-dependent and light-independent reactions", "光依存反応と光非依存反応の相互依存性", "光反應與暗反應的相互依存性"),
        body: L(
          "<p>Although only the light-dependent stage absorbs photons directly, <strong>neither stage can continue for long without the other</strong> because they continuously recycle shared carrier molecules between the thylakoids and the stroma.</p>" +
          "<ul><li><strong>Light-dependent → Light-independent:</strong> supplies <strong>ATP</strong> and <strong>reduced NADP</strong> needed to convert GP into TP and regenerate RuBP.</li>" +
          "<li><strong>Light-independent → Light-dependent:</strong> returns <strong>ADP + P<sub>i</sub></strong> and <strong>NADP<sup>+</sup></strong> needed as substrates for ATP synthase and terminal electron acceptors at PSI.</li></ul>" +
          "<table><tr><th>Condition change</th><th>ATP &amp; reduced NADP</th><th>GP &amp; RuBP concentrations</th><th>Effect on the other stage</th></tr>" +
          "<tr><td><strong>Sudden darkness</strong> (light off, CO<sub>2</sub> present)</td><td>Drop rapidly to zero</td><td><strong>GP rises</strong> (still made briefly from RuBP, cannot be reduced to TP); <strong>RuBP falls</strong> (consumed but not regenerated)</td><td><strong>Calvin cycle stops</strong> within seconds once ATP, reduced NADP and RuBP are exhausted</td></tr>" +
          "<tr><td><strong>Zero CO<sub>2</sub></strong> (light on, no CO<sub>2</sub>)</td><td>Remain high at first, then <strong>ADP and NADP<sup>+</sup> run out</strong></td><td><strong>RuBP rises</strong> (still regenerated from remaining TP, cannot react with CO<sub>2</sub>); <strong>GP falls</strong></td><td><strong>Light-dependent reactions slow and stall</strong> because NADP<sup>+</sup> (electron acceptor at PSI) and ADP + P<sub>i</sub> are not recycled</td></tr></table>",
          "<p>光子を直接吸収するのは光依存反応だけだが、チラコイドとストロマの間で共通のエネルギー・水素運搬分子を絶えず循環させているため、<strong>どちらの段階も他方なしには長く続かない</strong>。</p>" +
          "<ul><li><strong>光依存反応 → 光非依存反応：</strong>GP を TP に還元し RuBP を再生するのに必要な <strong>ATP</strong> と<strong>還元型 NADP</strong> を供給する。</li>" +
          "<li><strong>光非依存反応 → 光依存反応：</strong>ATP 合成酵素の基質となる <strong>ADP + P<sub>i</sub></strong> と、PSI の電子受容体となる <strong>NADP<sup>+</sup></strong> を送り返す。</li></ul>" +
          "<table><tr><th>条件の変化</th><th>ATP と還元型 NADP</th><th>GP と RuBP の濃度</th><th>もう一方の段階への影響</th></tr>" +
          "<tr><td><strong>突然の暗黒</strong> (光なし・CO<sub>2</sub> あり)</td><td>急速に枯渇する</td><td><strong>GP は上昇</strong> (残りの RuBP から少しの間つくられるが TP へ還元できない)、<strong>RuBP は低下</strong> (消費されるが再生されない)</td><td>ATP・還元型 NADP・RuBP が尽きると、<strong>カルビン回路は数秒で停止</strong>する</td></tr>" +
          "<tr><td><strong>CO<sub>2</sub> ゼロ</strong> (光あり・CO<sub>2</sub> なし)</td><td>初めは高く保たれるが、やがて <strong>ADP と NADP<sup>+</sup> が不足する</strong></td><td><strong>RuBP は上昇</strong> (残る TP から再生されるが CO<sub>2</sub> と反応できない)、<strong>GP は低下</strong></td><td>PSI の電子受容体 <strong>NADP<sup>+</sup></strong> と <strong>ADP + P<sub>i</sub></strong> が戻らないため、<strong>光依存反応も減速・停止</strong>する</td></tr></table>",
          "<p>雖然只有光反應直接吸收光子，但由於類囊體與基質之間不斷循環共用載體分子，<strong>兩個階段缺一不可，均無法單獨長期運作</strong>。</p>" +
          "<ul><li><strong>光反應 → 暗反應：</strong>提供把 GP 還原為 TP 及再生 RuBP 所需的 <strong>ATP</strong> 和<strong>還原態 NADP</strong>。</li>" +
          "<li><strong>暗反應 → 光反應：</strong>把 ATP 合成酶所需的 <strong>ADP + P<sub>i</sub></strong> 及 PSI 電子受體 <strong>NADP<sup>+</sup></strong> 歸還給類囊體。</li></ul>" +
          "<table><tr><th>條件改變</th><th>ATP 與還原態 NADP</th><th>GP 與 RuBP 濃度變化</th><th>對另一階段的影響</th></tr>" +
          "<tr><td><strong>突然黑暗</strong> (無光、有 CO<sub>2</sub>)</td><td>迅速耗盡至零</td><td><strong>GP 上升</strong> (短期內仍由餘下 RuBP 固定而成，但無法還原為 TP)；<strong>RuBP 下降</strong> (被消耗而未能再生)</td><td>當 ATP、還原態 NADP 和 RuBP 耗盡後，<strong>卡爾文循環在數秒內停止</strong></td></tr>" +
          "<tr><td><strong>缺乏 CO<sub>2</sub></strong> (有光、無 CO<sub>2</sub>)</td><td>起初維持高水平，隨後 <strong>ADP 與 NADP<sup>+</sup> 耗盡</strong></td><td><strong>RuBP 上升</strong> (仍由餘下 TP 再生，但無 CO<sub>2</sub> 可反應)；<strong>GP 下降</strong></td><td>因 <strong>NADP<sup>+</sup></strong> (PSI 電子受體) 和 <strong>ADP + P<sub>i</sub></strong> 未能回收，<strong>光反應減慢並停滯</strong></td></tr></table>"
        ),
        examTip: L(
          "Do not call the Calvin cycle a 'night reaction': it depends on light-dependent ATP and reduced NADP, and without CO₂ the lack of recycled NADP⁺ and ADP stalls the light-dependent stage too.",
          "カルビン回路を「夜だけの反応」と言わないこと。光依存反応の ATP と還元型 NADP に依存しており、CO₂ がないと NADP⁺ と ADP が戻らないため光依存反応も止まる。",
          "切勿把卡爾文循環說成「只在夜晚進行」：它依賴光反應提供的 ATP 與還原態 NADP；而在沒有 CO₂ 時，因缺少回收的 NADP⁺ 與 ADP，光反應亦會停滯。"
        )
      }
    ],

    natureOfScience: [
      L(
        "Controlled models versus ecological validity in CO₂ enrichment experiments: enclosed greenhouses allow tight control of light, temperature, water and nutrients, whereas outdoor FACE (Free-Air Carbon dioxide Enrichment) systems expose intact ecosystems to elevated CO₂ under real weather, root depth and soil nutrient limits — often yielding smaller growth increases than greenhouse predictions.",
        "二酸化炭素増加実験における変数の制御と生態学的妥当性：閉鎖型温室では光・温度・水・養分を厳密に制御できる一方、屋外の FACE (開放系大気CO₂増加実験) では実際の天候・深い根・土壌養分の制約のもとでそのままの生態系に高 CO₂ を与えるため、温室の予測より成長増加が小さいことが多い。",
        "二氧化碳增濃實驗中的變量控制與生態效度：密閉溫室能嚴密控制光照、溫度、水分與養分，而戶外的 FACE (開放式空氣二氧化碳增濃實驗) 則在真實天氣、完整根深及土壤養分限制下把完整生態系統暴露於高 CO₂ 中——結果往往顯示生長增幅小於溫室預測。"
      )
    ],

    keyTerms: [
      {
        term: L("photosynthesis", "光合成", "光合作用"),
        def: L("The transformation of light energy to chemical energy when carbon compounds are produced from carbon dioxide and water.", "二酸化炭素と水から炭素化合物をつくる際、光エネルギーを化学エネルギーへ変換する過程。", "利用光能把二氧化碳和水合成碳化合物，從而把光能轉化為化學能的過程。"),
        ahl: false
      },
      {
        term: L("photosynthetic pigment", "光合成色素", "光合色素"),
        def: L("A coloured molecule (such as chlorophyll a, chlorophyll b or a carotenoid) that absorbs specific wavelengths of light, exciting electrons.", "特定の波長の光を吸収して電子を励起する色素分子 (クロロフィルa、クロロフィルb、カロテノイドなど)。", "能吸收特定波長的光並激發電子的色素分子 (如葉綠素 a、葉綠素 b 或類胡蘿蔔素)。"),
        ahl: false
      },
      {
        term: L("chromatography", "クロマトグラフィー", "色層分析"),
        def: L("A separation technique in which pigments travel at different speeds depending on solubility in a moving solvent and adsorption to a stationary surface.", "移動する溶媒への溶解度と固定相への吸着の強さの違いによって、色素を異なる速度で移動させ分離する手法。", "根據色素在流動溶劑中的溶解度及對固定相吸附力的差異，以不同移動速度把它們分離的技術。"),
        ahl: false
      },
      {
        term: L("Rf value (retention factor)", "Rf値", "Rf 值 (滯留因子)"),
        def: L("The dimensionless ratio: distance moved by a pigment divided by distance moved by the solvent front from the same origin.", "同じ原点から測った、色素の移動距離を溶媒前線の移動距離で割った無次元の比。", "從同一原點量度，色素移動距離除以溶劑前沿移動距離所得的無單位比值。"),
        ahl: false
      },
      {
        term: L("absorption spectrum", "吸収スペクトル", "吸收光譜"),
        def: L("A graph showing the percentage of light absorbed by a pigment across wavelengths from 400 to 700 nm.", "波長 400〜700 nm にわたり、ある色素が光を吸収する割合を示したグラフ。", "顯示某色素在 400 至 700 nm 各波長吸收光百分比的圖表。"),
        ahl: false
      },
      {
        term: L("action spectrum", "作用スペクトル", "作用光譜"),
        def: L("A graph showing the overall rate of photosynthesis across wavelengths of light from 400 to 700 nm.", "波長 400〜700 nm の光に対する光合成全体の速度を示したグラフ。", "顯示在 400 至 700 nm 不同光波長下的整體光合作用速率圖表。"),
        ahl: false
      },
      {
        term: L("limiting factor", "制限要因", "限制因子"),
        def: L("The abiotic factor nearest its minimum (or suboptimal) level that restricts the rate of photosynthesis at a given moment.", "その時点で最適値から最も離れており、光合成速度を制限している非生物的要因。", "在某時刻最接近最低值 (或最偏離最適值) 而限制光合作用速率的非生物因子。"),
        ahl: false
      },
      {
        term: L("FACE (Free-Air Carbon dioxide Enrichment)", "FACE (開放系大気CO₂増加実験)", "FACE (開放式空氣二氧化碳增濃實驗)"),
        def: L("An outdoor experiment using rings of pipes to raise CO₂ around intact plants in natural soil and weather without enclosing them.", "囲いを設けず、パイプの輪から CO₂ を放出して自然の土壌・天候下で植物周囲の CO₂ 濃度を高める屋外実験。", "不加圍封，利用輸氣管環在天然土壤與天氣下提高完整植物周圍二氧化碳濃度的戶外實驗。"),
        ahl: false
      },
      {
        term: L("photosystem", "光化学系", "光系統"),
        def: L("A structured array of accessory pigments and proteins around a reaction centre chlorophyll in a thylakoid membrane that emits excited electrons.", "チラコイド膜にあり、反応中心クロロフィルの周囲に補助色素とタンパク質が配列され、励起電子を放出する複合体。", "位於類囊體膜上，由輔助色素與蛋白質圍繞反應中心葉綠素組成並可釋出激發電子的有序陣列。"),
        ahl: true
      },
      {
        term: L("photolysis", "水の光分解", "光解"),
        def: L("The light-driven splitting of water at photosystem II (2 H₂O → 4 H⁺ + 4 e⁻ + O₂), replacing lost electrons and releasing O₂ and H⁺.", "光化学系IIで光エネルギーにより水を分解し (2 H₂O → 4 H⁺ + 4 e⁻ + O₂)、電子を補うとともに O₂ と H⁺ を生じる反応。", "在光系統 II 中利用光能分解水 (2 H₂O → 4 H⁺ + 4 e⁻ + O₂)，補充電子並釋出 O₂ 和 H⁺ 的反應。"),
        ahl: true
      },
      {
        term: L("chemiosmosis", "化学浸透", "化學滲透"),
        def: L("ATP synthesis driven by H⁺ ions diffusing down an electrochemical gradient from the thylakoid lumen into the stroma through ATP synthase.", "H⁺ が電気化学的勾配に従ってチラコイド内腔から ATP 合成酵素を通ってストロマへ拡散することで駆動される ATP 合成。", "H⁺ 順電化學梯度由類囊體內腔經 ATP 合成酶擴散至基質所驅動的 ATP 合成過程。"),
        ahl: true
      },
      {
        term: L("photophosphorylation", "光リン酸化", "光合磷酸化"),
        def: L("Using light-driven electron flow and chemiosmosis to convert ADP + Pᵢ into ATP (non-cyclic uses PSII and PSI; cyclic uses PSI only).", "光による電子伝達と化学浸透で ADP + Pᵢ から ATP をつくる反応 (非循環的は PSII と PSI、循環的は PSI のみ)。", "利用光驅動電子傳遞與化學滲透把 ADP + Pᵢ 合成為 ATP (非循環式用 PSII 和 PSI；循環式只用 PSI)。"),
        ahl: true
      },
      {
        term: L("reduced NADP", "還元型 NADP", "還原態 NADP"),
        def: L("The hydrogen and electron carrier (NADPH) formed at photosystem I and used to reduce GP to TP in the Calvin cycle.", "光化学系Iで生成され、カルビン回路で GP を TP に還元するために使われる水素・電子運搬体 (NADPH)。", "在光系統 I 生成的氫與電子載體 (NADPH)，於卡爾文循環中把 GP 還原為 TP。"),
        ahl: true
      },
      {
        term: L("Calvin cycle", "カルビン回路", "卡爾文循環"),
        def: L("The cyclical light-independent reactions in the stroma that fix CO₂ into triose phosphate using ATP and reduced NADP and regenerate RuBP.", "ストロマで起こり、ATP と還元型 NADP を使って CO₂ をトリオースリン酸に固定し RuBP を再生する循環的な光非依存反応。", "在基質中進行的循環暗反應，利用 ATP 和還原態 NADP 把 CO₂ 固定為三碳糖磷酸並再生 RuBP。"),
        ahl: true
      },
      {
        term: L("Rubisco", "ルビスコ", "Rubisco (核酮糖二磷酸羧化酶／加氧酶)"),
        def: L("The stroma enzyme that catalyses carbon fixation, combining CO₂ with 5-carbon RuBP to form two molecules of 3-carbon GP.", "ストロマの酵素で、CO₂ と炭素数5の RuBP を結合させて炭素数3の GP を2分子つくる炭素固定を触媒する。", "位於基質中的酶，催化二氧化碳與五碳的 RuBP 結合形成兩個三碳的 GP 分子。"),
        ahl: true
      },
      {
        term: L("triose phosphate (TP)", "トリオースリン酸 (TP)", "三碳糖磷酸 (TP)"),
        def: L("The 3-carbon sugar formed when GP is reduced by ATP and reduced NADP; used to make carbohydrates, lipids, amino acids and regenerate RuBP.", "GP が ATP と還元型 NADP で還元されて生じる炭素数3の糖。炭水化物・脂質・アミノ酸の合成や RuBP の再生に使われる。", "GP 被 ATP 與還原態 NADP 還原後產生的三碳糖，用於合成碳水化合物、脂質、氨基酸及再生 RuBP。"),
        ahl: true
      }
    ],

    misconceptions: [
      {
        wrong: L(
          "The oxygen gas released by photosynthesis comes from carbon dioxide.",
          "光合成で放出される酸素ガスは、二酸化炭素に由来する。",
          "光合作用釋出的氧氣來自二氧化碳。"
        ),
        right: L(
          "Oxygen gas (O₂) comes from splitting water (H₂O) during photolysis; carbon dioxide supplies the carbon and oxygen atoms built into glucose.",
          "酸素ガス (O₂) は水の光分解によって水 (H₂O) から生じ、二酸化炭素はグルコースの炭素原子と酸素原子を供給します。",
          "氧氣 (O₂) 來自光解時分解水 (H₂O)；二氧化碳提供組成葡萄糖的碳和氧原子。"
        )
      },
      {
        wrong: L(
          "The light-independent reactions (Calvin cycle) happen only at night.",
          "光非依存反応 (カルビン回路) は夜だけ起こる。",
          "暗反應 (卡爾文循環) 只在夜晚進行。"
        ),
        right: L(
          "They do not absorb light directly, so they run mainly during daylight because they depend continuously on ATP and reduced NADP from the light-dependent stage.",
          "光を直接吸収しないというだけで、光依存反応が供給する ATP と還元型 NADP を常に必要とするため、実際には主に日中に進みます。",
          "它只是不直接吸收光，實際上主要在日間進行，因為它需要光反應持續供應 ATP 和還原態 NADP。"
        )
      },
      {
        wrong: L(
          "Plants photosynthesise during the day and switch to respiration only at night.",
          "植物は昼に光合成をして、夜だけ呼吸をする。",
          "植物在日間進行光合作用，只在夜晚才進行呼吸作用。"
        ),
        right: L(
          "Plant cells respire continuously day and night to make ATP; in bright light, photosynthesis is faster than respiration, giving net O₂ release and CO₂ uptake.",
          "植物細胞は昼も夜も常に呼吸して ATP をつくっています。明るいときは光合成速度が呼吸速度を上回るため、見かけ上 O₂ を放出し CO₂ を吸収します。",
          "植物細胞日夜都在進行呼吸作用以製造 ATP；在強光下光合作用快於呼吸作用，所以出現淨 O₂ 釋出和淨 CO₂ 吸收。"
        )
      },
      {
        wrong: L(
          "Leaves look green because chlorophyll absorbs green light.",
          "葉が緑色に見えるのは、クロロフィルが緑の光を吸収するからである。",
          "葉片呈綠色是因為葉綠素吸收了綠光。"
        ),
        right: L(
          "Chlorophyll absorbs blue-violet and red wavelengths strongly and reflects or transmits green wavelengths, so green light reaches our eyes.",
          "クロロフィルは青紫色と赤色の光を強く吸収し、緑色の光は吸収しにくく反射・透過するため、葉が緑に見えます。",
          "葉綠素強烈吸收藍紫光和紅光，而把綠光反射或透射出去，所以我們的眼睛看到綠色。"
        )
      },
      {
        wrong: L(
          "All pigment molecules in a photosystem emit excited electrons into the electron transport chain.",
          "光化学系のすべての色素分子が電子伝達系へ励起電子を放出する。",
          "光系統內所有色素分子都會向電子傳遞鏈釋出激發電子。"
        ),
        right: L(
          "Only the special chlorophyll a molecules in the reaction centre emit excited electrons; the surrounding accessory pigments funnel excitation energy to that centre.",
          "電子伝達系へ励起電子を放出するのは反応中心にある特別なクロロフィルaだけであり、周囲の補助色素は励起エネルギーだけを反応中心へ集めます。",
          "只有反應中心內的特殊葉綠素 a 分子會釋出激發電子；周圍的輔助色素只負責把激發能量匯聚傳遞給反應中心。"
        )
      }
    ],

    beyondSyllabus: [
      L(
        "C4 and CAM photosynthetic pathways (e.g. PEP carboxylase, Kranz anatomy, nocturnal malate storage in desert plants) are not required.",
        "C4 光合成や CAM 光合成の経路 (PEP カルボキシラーゼ、クランツ構造、夜間のリンゴ酸蓄積など) は不要です。",
        "你不需要學習 C4 和 CAM 光合作用途徑 (如 PEP 羧化酶、花環狀結構、夜間儲存蘋果酸等)。"
      ),
      L(
        "The detailed chemistry of photorespiration (Rubisco's oxygenase reaction forming phosphoglycolate and its salvage pathway) is beyond the syllabus.",
        "光呼吸の詳しい化学反応 (ルビスコのオキシゲナーゼ反応によるホスホグリコール酸の生成と回収経路) は範囲外です。",
        "光呼吸的詳細化學過程 (Rubisco 的加氧酶反應生成磷酸乙醇酸及其回收途徑) 超出課程範圍。"
      ),
      L(
        "Names of individual electron carriers in the thylakoid ETC (plastoquinone, cytochrome b₆f, plastocyanin, ferredoxin) are not required; knowing an ETC pumps H⁺ into the lumen between PSII and PSI is enough.",
        "チラコイド電子伝達系の個々の担体名 (プラストキノン、シトクロム b₆f、プラストシアニン、フェレドキシン) は覚える必要はありません。PSII と PSI の間で電子伝達系が H⁺ を内腔へ汲み出すことが分かれば十分です。",
        "你不需要背誦類囊體電子傳遞鏈中各載體的名稱 (質體醌、細胞色素 b₆f、質體藍素、鐵氧化還原蛋白)；只需知道 PSII 與 PSI 之間的電子傳遞鏈會把 H⁺ 泵入內腔。"
      ),
      L(
        "Wavelength labels P680 and P700 for the reaction centres, and redox potential values along the Z-scheme, are not required.",
        "反応中心の波長記号 (P680・P700) や Z スキームの酸化還元電位の数値は不要です。",
        "反應中心的波長標記 (P680 和 P700) 及 Z 型示意圖中的氧化還原電位數值並非考試要求。"
      ),
      L(
        "Details of Calvin's lollipop apparatus and intermediate sugar phosphates beyond RuBP, GP and TP (such as 1,3-bisphosphoglycerate) are not required.",
        "カルビンのロリポップ装置の実験詳細や、RuBP・GP・TP 以外の中間体名 (1,3-ビスホスホグリセリン酸など) は不要です。",
        "卡爾文棒棒糖實驗裝置的細節，以及 RuBP、GP 和 TP 以外的中間糖磷酸名稱 (如 1,3-二磷酸甘油酸) 均不需要。"
      )
    ],

    links: [
      {
        to: "B1.1",
        why: L(
          "Calvin cycle products (TP and GP) are used to build glucose, starch, cellulose and lipids.",
          "カルビン回路の産物 (TP と GP) からグルコース・デンプン・セルロース・脂質が合成される。",
          "卡爾文循環產物 (TP 與 GP) 用於合成葡萄糖、澱粉、纖維素及脂質。"
        )
      },
      {
        to: "B2.2",
        why: L(
          "Chloroplast compartments — stacked thylakoid membranes, small thylakoid lumen and stroma — adapt the organelle to photosynthesis.",
          "葉緑体の区画構造 (積み重なったチラコイド膜・狭い内腔・ストロマ) が光合成への適応になっている。",
          "葉綠體的區室結構 (堆疊的類囊體膜、細小的內腔及基質) 使其結構與光合作用功能高度配合。"
        )
      },
      {
        to: "C1.1",
        why: L(
          "Rubisco and ATP synthase are enzymes affected by temperature, and the Calvin cycle is a cyclical metabolic pathway regenerating RuBP.",
          "ルビスコや ATP 合成酵素は温度の影響を受ける酵素であり、カルビン回路は RuBP を再生する循環型の代謝経路である。",
          "Rubisco 與 ATP 合成酶都是受溫度影響的酶，而卡爾文循環屬於再生 RuBP 的循環代謝途徑。"
        )
      },
      {
        to: "C1.2",
        why: L(
          "Thylakoid chemiosmosis mirrors mitochondrial oxidative phosphorylation, and cell respiration oxidises the carbon compounds built by photosynthesis.",
          "チラコイドの化学浸透はミトコンドリアの酸化的リン酸化と共通し、細胞呼吸は光合成がつくった炭素化合物を酸化する。",
          "類囊體的化學滲透與線粒體氧化磷酸化原理相通，而細胞呼吸則氧化光合作用製造的碳化合物。"
        )
      },
      {
        to: "C4.2",
        why: L(
          "Photoautotrophs drive primary production, form carbon sinks, and create seasonal oscillations in the atmospheric Keeling curve.",
          "光独立栄養生物が一次生産・炭素吸収源を担い、大気中のキーリング曲線に見られる季節変動を生み出す。",
          "光自養生物推動初級生產、構成碳匯，並造成大氣基林曲線的季節性波動。"
        )
      },
      {
        to: "D4.3",
        why: L(
          "Rising atmospheric CO₂ and warming temperatures affect photosynthesis rates and carbon uptake in ecosystems tested by FACE studies.",
          "大気中の CO₂ 上昇と温暖化が光合成速度や生態系の炭素吸収に与える影響は、FACE 実験などを通じて気候変動と結びつく。",
          "大氣 CO₂ 上升與暖化如何影響光合作用速率及生態系統吸碳量，可透過 FACE 等研究連繫氣候變化。"
        )
      }
    ],

    questions: [
      {
        id: "c1-3-q01",
        type: "mcq",
        ahl: false,
        difficulty: 1,
        ref: "C1.3.2",
        paper: "1A",
        stem: L(
          "In photosynthesis, what is the immediate role of splitting water molecules?",
          "光合成において、水分子が分解されることの直接的な役割はどれか。",
          "在光合作用中，分解水分子的直接作用是甚麼？"
        ),
        options: [
          L("To supply carbon atoms for glucose synthesis", "グルコース合成のための炭素原子を供給する", "為合成葡萄糖提供碳原子"),
          L("To supply hydrogen for reducing carbon dioxide to glucose, releasing oxygen as a by-product", "二酸化炭素をグルコースに還元するための水素を供給し、副産物として酸素を放出する", "提供把二氧化碳還原成葡萄糖所需的氫，並釋出氧作為副產物"),
          L("To remove excess oxygen produced from carbon dioxide", "二酸化炭素から生じた過剰な酸素を取り除く", "移除由二氧化碳產生的過量氧氣"),
          L("To dissolve starch molecules inside the chloroplast", "葉緑体内でデンプン分子を溶かす", "溶解葉綠體內的澱粉分子")
        ],
        answer: 1,
        explanation: L(
          "B is correct: splitting water provides the hydrogen used to reduce CO₂ into glucose, and releases O₂ as a by-product. A is false because water contains no carbon. C reverses the origin of O₂ (O₂ comes from water, not CO₂). D is false because starch is insoluble.",
          "B が正解です。水の分解によって得られる水素が CO₂ をグルコースに還元するのに使われ、O₂ が副産物として放出されます。A は水に炭素が含まれないため誤り、C は O₂ が CO₂ 由来だと誤解しており逆、D はデンプンが不溶性であるため誤りです。",
          "答案是 B：分解水提供氫把 CO₂ 還原為葡萄糖，並釋出 O₂ 作為副產物。A 錯誤，因水不含碳；C 把氧的來源顛倒了 (O₂ 來自水而非 CO₂)；D 錯誤，澱粉不溶於水。"
        )
      },
      {
        id: "c1-3-q02",
        type: "multi",
        ahl: false,
        difficulty: 1,
        ref: "C1.3.3",
        paper: "1A",
        stem: L(
          "Which statements correctly describe oxygen production and rate measurements in photosynthesis? Select all that apply.",
          "光合成における酸素生成と速度測定について正しい記述をすべて選べ。",
          "下列哪些關於光合作用產氧與速率量度的敘述正確？(選出所有適用者)"
        ),
        options: [
          L("Oxygen is released as a by-product by plants, algae and cyanobacteria.", "植物、藻類、シアノバクテリアは副産物として酸素を放出する。", "植物、藻類和藍細菌均會釋出氧氣作為副產物。"),
          L("The rate of photosynthesis can be estimated by measuring O₂ gas volume produced per minute.", "1分あたりに発生する O₂ 気体の体積を測ることで光合成速度を推定できる。", "可透過量度每分鐘產生的 O₂ 氣體體積來估算光合作用速率。"),
          L("Tracking the drop in CO₂ concentration inside a sealed chamber measures photosynthetic uptake.", "密閉容器内の CO₂ 濃度の低下を追跡すると、光合成による吸収を測ることができる。", "追蹤密閉容器內 CO₂ 濃度的下降可量度光合作用的吸收速率。"),
          L("Fungi release oxygen as a by-product when decomposing dead leaves in sunlight.", "菌類は日光下で落ち葉を分解するとき、副産物として酸素を放出する。", "真菌在陽光下分解落葉時會釋出氧氣作為副產物。")
        ],
        answer: [0, 1, 2],
        explanation: L(
          "Plants, algae and cyanobacteria all carry out oxygenic photosynthesis (A), and both O₂ release (B) and CO₂ uptake (C) measure photosynthesis rate. Fungi (D) are heterotrophs and respire without photosynthesising.",
          "植物・藻類・シアノバクテリアは酸素発生型光合成を行い (A)、O₂ 放出 (B) と CO₂ 吸収 (C) はどちらも光合成速度の測定法です。菌類 (D) は従属栄養生物で光合成を行いません。",
          "植物、藻類和藍細菌都進行產氧光合作用 (A)，而量度 O₂ 釋放 (B) 與 CO₂ 吸收 (C) 都是測定光合速率的方法。真菌 (D) 屬異養生物，不會進行光合作用。"
        )
      },
      {
        id: "c1-3-q03",
        type: "short",
        ahl: false,
        difficulty: 2,
        ref: "C1.3.4",
        paper: "1B",
        commandTerm: "Calculate",
        marks: 3,
        data: L(
          "<p>A student separated leaf pigments using thin-layer chromatography (TLC). When the solvent front had moved <strong>120 mm</strong> from the pencil origin line, three pigment spots were measured from the origin line to their centres (illustrative data):</p>" +
          "<table><tr><th>Spot</th><th>Colour</th><th>Distance moved from origin (mm)</th></tr>" +
          "<tr><td>A</td><td>Orange-yellow</td><td>114</td></tr>" +
          "<tr><td>B</td><td>Blue-green</td><td>78</td></tr>" +
          "<tr><td>C</td><td>Yellow-green</td><td>54</td></tr></table>",
          "<p>ある生徒が薄層クロマトグラフィー (TLC) で葉の色素を分離した。溶媒前線が鉛筆の原点線から <strong>120 mm</strong> 移動した時点で、原点線から各色素スポットの中心までの距離を測定した (説明用データ)。</p>" +
          "<table><tr><th>スポット</th><th>色</th><th>原点からの移動距離 (mm)</th></tr>" +
          "<tr><td>A</td><td>橙黄色</td><td>114</td></tr>" +
          "<tr><td>B</td><td>青緑色</td><td>78</td></tr>" +
          "<tr><td>C</td><td>黄緑色</td><td>54</td></tr></table>",
          "<p>一名學生利用薄層色層分析 (TLC) 分離葉片色素。當溶劑前沿從鉛筆起點線移動了 <strong>120 mm</strong> 時，量度三個色素點中心與起點線的距離 (示意數據)：</p>" +
          "<table><tr><th>色素點</th><th>顏色</th><th>離起點移動距離 (mm)</th></tr>" +
          "<tr><td>A</td><td>橙黃色</td><td>114</td></tr>" +
          "<tr><td>B</td><td>青綠色</td><td>78</td></tr>" +
          "<tr><td>C</td><td>黃綠色</td><td>54</td></tr></table>"
        ),
        stem: L(
          "(a) Calculate the Rf value of pigment spot B, showing your working (2 marks). (b) Deduce which pigment (A, B or C) has the highest solubility in the mobile solvent and weakest adsorption to the stationary layer (1 mark).",
          "(a) 計算過程を示して、色素スポット B の Rf 値を計算せよ (2点)。(b) 移動相の溶媒への溶解度が最も高く、固定相への吸着が最も弱い色素 (A、B、C のどれか) を推論せよ (1点)。",
          "(a) 列出算式計算色素點 B 的 Rf 值 (2 分)。(b) 推斷哪種色素 (A、B 或 C) 在流動溶劑中溶解度最高且對固定相的吸附力最弱 (1 分)。"
        ),
        markscheme: [
          L("Rf = distance moved by pigment ÷ distance moved by solvent front = 78 ÷ 120", "Rf = 色素の移動距離 ÷ 溶媒前線の移動距離 = 78 ÷ 120", "Rf = 色素移動距離 ÷ 溶劑前沿移動距離 = 78 ÷ 120"),
          L("0.65 (no units; reject answers given with mm or %)", "0.65 (単位なし。mm や % が付いた解答は不可)", "0.65 (沒有單位；寫上 mm 或 % 者不給分)"),
          L("Spot A (Rf = 0.95), because it travelled furthest with the solvent front", "スポット A (Rf = 0.95)。溶媒前線とともに最も遠くまで移動したため", "色素點 A (Rf = 0.95)，因為它隨溶劑前沿移動得最遠")
        ],
        modelAnswer: L(
          "(a) Rf = 78 mm ÷ 120 mm = 0.65. (b) Pigment A, because it travelled furthest (114 mm, Rf = 0.95), indicating greatest solubility in the solvent and weakest attraction to the stationary layer.",
          "(a) Rf = 78 mm ÷ 120 mm = 0.65。(b) 色素 A。最も遠くまで移動した (114 mm、Rf = 0.95) ため、溶媒に最もよく溶け、固定相への吸着が最も弱いとわかる。",
          "(a) Rf = 78 mm ÷ 120 mm = 0.65。(b) 色素 A，因為它移動得最遠 (114 mm，Rf = 0.95)，顯示其在溶劑中溶解度最高且對固定相的吸引力最弱。"
        )
      },
      {
        id: "c1-3-q04",
        type: "mcq",
        ahl: false,
        difficulty: 2,
        ref: "C1.3.5–6",
        paper: "1A",
        stem: L(
          "Between 480 nm and 550 nm, the action spectrum of a leaf shows a higher relative rate of photosynthesis than the absorption spectrum of isolated chlorophyll a alone. What best explains this difference?",
          "波長 480〜550 nm の範囲では、葉の作用スペクトルが単離したクロロフィルaの吸収スペクトルより高い相対速度を示す。この違いを最もよく説明するものはどれか。",
          "在 480 至 550 nm 波長之間，葉片的作用光譜顯示出比單獨葉綠素 a 吸收光譜更高的相對速率。哪項最能解釋這差異？"
        ),
        options: [
          L("Green wavelengths carry more energy per photon than blue wavelengths.", "緑色光は青色光より光子1個あたりのエネルギーが大きいから。", "綠光每顆光子比藍光攜帶更多能量。"),
          L("Accessory pigments such as chlorophyll b and carotenoids absorb light in this region and pass excitation energy to photosynthesis.", "クロロフィルbやカロテノイドなどの補助色素がこの波長域の光を吸収し、励起エネルギーを光合成に渡すから。", "葉綠素 b 和類胡蘿蔔素等輔助色素吸收該區間的光，並把激發能量傳遞給光合作用。"),
          L("Chlorophyll a converts green light into red light before absorbing it.", "クロロフィルaは緑色光を吸収する前に赤色光へ変換するから。", "葉綠素 a 在吸收前會把綠光轉化為紅光。"),
          L("Respiration stops in green light, making net oxygen release appear higher.", "緑色光のもとでは呼吸が止まり、見かけの酸素放出量が増えるから。", "在綠光下呼吸作用會停止，使淨釋氧量看起來更高。")
        ],
        answer: 1,
        explanation: L(
          "B is correct: accessory pigments broaden light harvesting into the blue-green region and channel that energy to reaction centres. A is false (shorter wavelengths carry more energy per photon). C and D are biologically incorrect.",
          "B が正解です。補助色素が青緑領域の光を吸収し、そのエネルギーを反応中心へ渡すため作用スペクトルが高くなります。A は逆 (波長が短いほど光子エネルギーが大きい)、C と D は生物学的に誤りです。",
          "答案是 B：輔助色素把吸光範圍擴展至藍綠區，並將能量傳遞到反應中心。A 錯誤 (波長愈短光子能量愈高)；C 和 D 均不正確。"
        )
      },
      {
        id: "c1-3-q05",
        type: "short",
        ahl: false,
        difficulty: 2,
        ref: "C1.3.7",
        paper: "1B",
        commandTerm: "Explain",
        marks: 4,
        data: LIMITING,
        stem: L(
          "The graph shows the rate of oxygen release by an aquatic plant at different light intensities under three conditions. (a) Identify the factor limiting photosynthesis at a light intensity of 10 arbitrary units (1 mark). (b) Using the data, deduce what limits the rate at a light intensity of 80 arbitrary units when the plant is at 25 °C in 0.5% NaHCO₃ (2 marks). (c) State one precaution needed when changing light intensity with a lamp to keep temperature constant (1 mark).",
          "グラフは3つの条件下における水生植物の光の強さと酸素発生速度の関係を示す。(a) 光の強さが 10 任意単位のときの制限要因を答えよ (1点)。(b) データを用いて、25 °C・0.5% NaHCO₃ で光の強さが 80 任意単位のときに速度を制限している要因を推論せよ (2点)。(c) 光源を用いて光の強さを変える際、温度を一定に保つために必要な配慮を1つ挙げよ (1点)。",
          "下圖顯示在三種條件下水生植物於不同光強度的釋氧速率。(a) 指出在光強度為 10 任意單位時的限制因子 (1 分)。(b) 利用數據推斷在 25 °C、0.5% NaHCO₃ 及光強度 80 任意單位時限制速率的因子 (2 分)。(c) 指出用燈改變光強度時，保持溫度恆定所需的一項預防措施 (1 分)。"
        ),
        markscheme: [
          L("(a) Light intensity (all three curves rise together along the same slope)", "(a) 光の強さ (3本の曲線がすべて同じ傾きで上昇しているため)", "(a) 光強度 (三條曲線沿同一斜率一同上升)"),
          L("(b) Carbon dioxide concentration (or NaHCO₃ concentration)", "(b) 二酸化炭素濃度 (または NaHCO₃ 濃度)", "(b) 二氧化碳濃度 (或 NaHCO₃ 濃度)"),
          L("(b) Raising NaHCO₃ from 0.5% to 2.0% at 25 °C increases the plateau rate from 34 to 52 arbitrary units (whereas raising temperature from 15 °C to 25 °C at 0.5% only lifted it to 34)", "(b) 25 °C のまま NaHCO₃ を 0.5% から 2.0% に上げるとプラトーの速度が 34 から 52 に上がるため (15→25 °C では 34 止まり)", "(b) 在 25 °C 下把 NaHCO₃ 由 0.5% 增至 2.0%，平台速率由 34 升至 52 任意單位"),
          L("(c) Use an LED lamp / place a transparent water trough (heat shield) between the lamp and plant / monitor with a water bath", "(c) LED 光源を用いる／光源と植物の間に透明な水槽 (遮熱板) を置く／恒温水槽を使う", "(c) 使用 LED 燈／在燈與植物之間放置透明水箱 (隔熱屏障)／使用恆溫水浴監控")
        ],
        modelAnswer: L(
          "(a) Light intensity. (b) Carbon dioxide concentration: at 25 °C and 80 units of light, increasing NaHCO₃ from 0.5% to 2.0% raises the plateau rate from 34 to 52 arbitrary units, showing CO₂ was limiting. (c) Place a water-filled heat shield between the lamp and the plant (or use a cool LED lamp) in a thermostatically controlled water bath.",
          "(a) 光の強さ。(b) 二酸化炭素濃度。25 °C・光 80 のとき、NaHCO₃ を 0.5% から 2.0% に上げるとプラトー速度が 34 から 52 へ上昇するため、CO₂ が制限要因であったとわかる。(c) 光源と植物の間に水の入った遮熱槽を置く (または発熱の少ない LED 光源と恒温水槽を使う)。",
          "(a) 光強度。(b) 二氧化碳濃度：在 25 °C 和光強度 80 時，把 NaHCO₃ 由 0.5% 提高至 2.0% 會令平台速率由 34 升至 52 任意單位，證明 CO₂ 是當時的限制因子。(c) 在燈與植物之間放置盛水隔熱屏障 (或使用低發熱 LED 燈並配合恆溫水浴)。"
        )
      },
      {
        id: "c1-3-q06",
        type: "short",
        ahl: false,
        difficulty: 3,
        ref: "C1.3.8",
        paper: "1B",
        commandTerm: "Evaluate",
        marks: 4,
        data: L(
          "<p>Scientists compared the percentage increase in crop biomass when atmospheric CO<sub>2</sub> was raised from 400 to 580 ppm in three settings (illustrative data):</p>" +
          "<table><tr><th>Experimental system</th><th>Soil nitrogen &amp; water</th><th>Mean biomass increase (%)</th></tr>" +
          "<tr><td>Enclosed greenhouse</td><td>Fertilised and irrigated daily</td><td>+34</td></tr>" +
          "<tr><td>Outdoor FACE ring</td><td>Added nitrogen fertiliser</td><td>+18</td></tr>" +
          "<tr><td>Outdoor FACE ring</td><td>Natural unfertilised soil</td><td>+6</td></tr></table>",
          "<p>科学者たちが大気中の CO<sub>2</sub> を 400 ppm から 580 ppm に上げたときの作物のバイオマス増加率を3つの環境で比較した (説明用データ)。</p>" +
          "<table><tr><th>実験系</th><th>土壌の窒素と水分</th><th>平均バイオマス増加率 (%)</th></tr>" +
          "<tr><td>閉鎖型温室</td><td>毎日施肥・灌水</td><td>+34</td></tr>" +
          "<tr><td>屋外 FACE リング</td><td>窒素肥料を追加</td><td>+18</td></tr>" +
          "<tr><td>屋外 FACE リング</td><td>無施肥の自然土壌</td><td>+6</td></tr></table>",
          "<p>科學家比較把大氣 CO<sub>2</sub> 由 400 ppm 升至 580 ppm 時，三種實驗環境下作物生物量的增幅百分比 (示意數據)：</p>" +
          "<table><tr><th>實驗系統</th><th>土壤氮素與水分條件</th><th>平均生物量增幅 (%)</th></tr>" +
          "<tr><td>密閉溫室</td><td>每日施肥及灌溉</td><td>+34</td></tr>" +
          "<tr><td>戶外 FACE 氣環</td><td>額外施用氮肥</td><td>+18</td></tr>" +
          "<tr><td>戶外 FACE 氣環</td><td>天然未施肥土壤</td><td>+6</td></tr></table>"
        ),
        stem: L(
          "Evaluate the claim that rising atmospheric CO₂ will raise natural crop yields by over 30% worldwide, referring to the data and experimental methods.",
          "データと実験手法に言及しながら、「大気中 CO₂ の上昇により世界中の自然条件下での作物収量が 30% 以上増える」という主張を評価せよ。",
          "參考數據與實驗方法，評價「大氣二氧化碳上升將使全球天然農作物產量增加超過 30%」這個說法。"
        ),
        markscheme: [
          L("Supports/explains the claim partially: enclosed greenhouse showed +34% increase under elevated CO₂ when water and fertiliser were supplied", "主張を部分的に支持：水と肥料を十分に与えた閉鎖型温室では高 CO₂ で +34% の増加が見られた", "部分支持：在充足水分及施肥的密閉溫室中，高 CO₂ 確實帶來 +34% 的生物量增幅"),
          L("Refutes the 30% outdoor claim: outdoor FACE rings gave much smaller gains (+18% with added N, only +6% in natural soil)", "屋外で 30% 超という主張を否定：屋外 FACE では増加がずっと小さい (窒素追加で +18%、自然土壌では +6% のみ)", "反駁戶外增幅逾 30% 的說法：戶外 FACE 樣地的增幅小得多 (加氮肥為 +18%，天然土壤僅 +6%)"),
          L("Limiting factors outdoors: soil mineral nutrients (nitrogen) and water/temperature/herbivores restrict the CO₂ growth response (+18% vs +6% shows nitrogen limits growth)", "屋外の制限要因：土壌の窒素など無機養分・水・温度・草食動物などが成長を抑える (+18% と +6% の差は窒素制限を示す)", "戶外限制因子：土壤礦物養分 (氮素)、水分、溫度及草食動物均會限制對 CO₂ 的反應 (+18% 與 +6% 的差距顯示氮素構成限制)"),
          L("Methodological contrast: greenhouses control variables well but have lower ecological validity; FACE has high ecological validity in real field conditions", "手法の対比：温室は変数制御に優れるが生態学的妥当性が低く、FACE は現実の圃場条件で生態学的妥当性が高い", "方法對比：溫室變量控制嚴密但生態效度較低；FACE 在真實野外條件下進行，生態效度高")
        ],
        modelAnswer: L(
          "The claim is only supported in an enclosed greenhouse (+34%) where water and nutrients were supplied daily. In outdoor FACE experiments — which have much higher ecological validity — elevated CO₂ produced only +18% biomass gain with added nitrogen and just +6% in natural soil. Thus, the +30% claim overstates outdoor yields because soil nutrients (such as nitrogen), water availability and weather become limiting in real ecosystems.",
          "この主張は、水と肥料が毎日供給された閉鎖型温室 (+34%) にしか当てはまらない。生態学的妥当性がはるかに高い屋外 FACE 実験では、窒素を追加しても +18%、自然土壌では +6% しか増加しなかった。したがって 30% 以上という主張は屋外の収量を過大評価しており、実際の生態系では窒素などの土壌養分、水分、天候が制限要因となる。",
          "該說法僅在每日供應水分與養分的密閉溫室 (+34%) 中成立。在生態效度高得多的戶外 FACE 實驗中，額外施氮肥時生物量僅增加 +18%，在天然未施肥土壤中更只有 +6%。因此，超過 30% 的說法高估了戶外產量，因為在真實生態系統中，氮素等土壤養分、水分供應和天氣會成為限制因子。"
        )
      },
      {
        id: "c1-3-q07",
        type: "match",
        ahl: false,
        difficulty: 2,
        ref: "C1.3.1–8",
        paper: "1A",
        stem: L(
          "Match each experimental component in photosynthesis investigations with its specific purpose.",
          "光合成の実験における各要素を、その具体的な目的と対応させよ。",
          "把光合作用實驗中的每個項目與其特定用途配對。"
        ),
        pairs: [
          {
            left: L("Sodium hydrogencarbonate (NaHCO₃) solution", "炭酸水素ナトリウム (NaHCO₃) 水溶液", "碳酸氫鈉 (NaHCO₃) 溶液"),
            right: L("Supplies dissolved carbon dioxide at a controlled concentration", "一定濃度の溶存二酸化炭素を供給する", "以受控濃度提供溶解的二氧化碳")
          },
          {
            left: L("Water-filled heat shield in front of a filament lamp", "白熱電球の前に置いた水入りの遮熱槽", "放在白熾燈前方的盛水隔熱槽"),
            right: L("Prevents heat from changing water temperature when varying light intensity", "光の強さを変える際に熱で水温が変わるのを防ぐ", "改變光強度時防止熱量改變水溫")
          },
          {
            left: L("Pencil origin line and solvent front measurement", "鉛筆の原点線と溶媒前線の測定", "鉛筆起點線與溶劑前沿量度"),
            right: L("Calculates dimensionless Rf values to identify separated pigments", "分離した色素を同定する無次元の Rf 値を計算する", "計算無單位的 Rf 值以鑑定分離出的色素")
          },
          {
            left: L("Outdoor FACE pipe ring with wind sensors", "風向センサーを備えた屋外 FACE パイプリング", "配備風向感應器的戶外 FACE 氣環"),
            right: L("Tests elevated CO₂ with high ecological validity and natural soil limits", "高い生態学的妥当性と自然な土壌制限のもとで高 CO₂ の影響を調べる", "在具高生態效度與天然土壤限制的條件下測試高 CO₂")
          }
        ],
        explanation: L(
          "Each tool solves a core practical requirement in C1.3: NaHCO₃ controls CO₂, a heat shield isolates light from temperature, pencil/solvent front distances give Rf, and FACE rings test realistic field conditions.",
          "各要素は C1.3 の実験上の重要な役割に対応しています。NaHCO₃ は CO₂ 供給、遮熱槽は光と温度の分離、原点と溶媒前線は Rf の算出、FACE は自然条件下での検証です。",
          "每項工具均對應 C1.3 的實驗關鍵：NaHCO₃ 提供 CO₂、隔熱槽把光與溫度變量分開、起點線與溶劑前沿用於計算 Rf、FACE 氣環用於在真實野外環境測試。"
        )
      },
      {
        id: "c1-3-q08",
        type: "mcq",
        ahl: true,
        difficulty: 1,
        ref: "C1.3.9–10",
        paper: "1A",
        stem: L(
          "What is an advantage of arranging many different pigment molecules around a single reaction centre in a photosystem?",
          "光化学系において、多くの異なる色素分子を1つの反応中心の周囲に配列することの利点はどれか。",
          "在光系統中，把多種不同色素分子圍繞單一反應中心排列有何優勢？"
        ),
        options: [
          L("Every accessory pigment emits its own electrons directly to NADP⁺.", "すべての補助色素がそれぞれ直接 NADP⁺ へ電子を放出できる。", "每個輔助色素都能各自直接向 NADP⁺ 釋出電子。"),
          L("A wider range of wavelengths is absorbed and excitation energy is funnelled to one reaction centre.", "より広い波長の光を吸収し、励起エネルギーを1つの反応中心へ集約できる。", "能吸收更廣泛波長的光，並把激發能量匯聚到單一反應中心。"),
          L("Carotenoids split water molecules without needing light.", "カロテノイドが光なしで水分子を分解できるようになる。", "類胡蘿蔔素無須光照即可分解水分子。"),
          L("It prevents chlorophyll a from absorbing red wavelengths.", "クロロフィルaが赤色光を吸収するのを防ぐ。", "阻止葉綠素 a 吸收紅光波長。")
        ],
        answer: 1,
        explanation: L(
          "B is correct: combining chlorophyll a, chlorophyll b and carotenoids broadens wavelength capture and funnels excitation energy to one reaction centre. A is wrong because accessory pigments transfer energy, not electrons. C and D are false.",
          "B が正解です。複数種の色素を組み合わせることで吸収波長域を広げ、励起エネルギーを1つの反応中心に集められます。A は補助色素が電子ではなくエネルギーを渡すため誤り、C と D は事実に反します。",
          "答案是 B：結合多種色素可拓闊吸收光波長範圍，並把激發能量匯聚至單一反應中心。A 錯誤，因為輔助色素傳遞的是能量而非電子；C 和 D 均錯誤。"
        )
      },
      {
        id: "c1-3-q09",
        type: "short",
        ahl: true,
        difficulty: 2,
        ref: "C1.3.11",
        paper: "2",
        commandTerm: "Explain",
        marks: 3,
        stem: L(
          "Explain the process of photolysis in photosystem II and state how each product is used or released.",
          "光化学系IIにおける水の光分解の過程を説明し、各生成物がどのように使われるか、または放出されるかを述べよ。",
          "解釋光系統 II 中水的光解過程，並指出每種產物的去向或用途。"
        ),
        markscheme: [
          L("Light energy splits water molecules (2 H₂O → 4 H⁺ + 4 e⁻ + O₂) at photosystem II", "光化学系IIにおいて光エネルギーが水分子を分解する (2 H₂O → 4 H⁺ + 4 e⁻ + O₂)", "在光系統 II 中，光能把水分子分解 (2 H₂O → 4 H⁺ + 4 e⁻ + O₂)"),
          L("Electrons (e⁻) replace excited electrons lost by PSII reaction centre; H⁺ remain in the thylakoid lumen to build the proton gradient for chemiosmosis", "電子 (e⁻) は PSII 反応中心が失った励起電子を補い、H⁺ はチラコイド内腔にとどまって化学浸透のためのプロトン勾配をつくる", "電子 (e⁻) 補充 PSII 反應中心失去的激發電子；H⁺ 留在類囊體內腔建立供化學滲透用的質子梯度"),
          L("Oxygen (O₂) is released as a by-product (diffuses out of the chloroplast/cell)", "酸素 (O₂) は副産物として葉緑体・細胞の外へ放出される", "氧氣 (O₂) 作為副產物擴散出葉綠體／細胞")
        ],
        modelAnswer: L(
          "At photosystem II, light energy splits water into protons, electrons and oxygen (2 H₂O → 4 H⁺ + 4 e⁻ + O₂). The electrons replace those lost from the PSII reaction centre, the H⁺ ions build up inside the thylakoid lumen to drive chemiosmosis, and O₂ diffuses out as a by-product.",
          "光化学系IIで光エネルギーが水を分解し、プロトン・電子・酸素が生じる (2 H₂O → 4 H⁺ + 4 e⁻ + O₂)。電子は PSII の反応中心から失われた電子を補い、H⁺ はチラコイド内腔に蓄積して化学浸透を駆動し、O₂ は副産物として放出される。",
          "在光系統 II，光能把水分解為質子、電子和氧氣 (2 H₂O → 4 H⁺ + 4 e⁻ + O₂)。電子補充 PSII 反應中心失去的電子，H⁺ 積聚在類囊體內腔驅動化學滲透，而 O₂ 則作為副產物擴散釋出。"
        )
      },
      {
        id: "c1-3-q10",
        type: "order",
        ahl: true,
        difficulty: 2,
        ref: "C1.3.12–13",
        paper: "1A",
        stem: L(
          "Put these steps of non-cyclic photophosphorylation in the correct order from first to last.",
          "非循環的光リン酸化における次の過程を、最初から最後へ正しい順番に並べよ。",
          "把非循環光合磷酸化中的以下步驟按正確先後次序排列。"
        ),
        items: [
          L("Light excites electrons in photosystem II, and photolysis of water replaces them.", "光が光化学系IIの電子を励起し、水の光分解が失われた電子を補う。", "光激發光系統 II 的電子，水的光解補充失去的電子。"),
          L("Electrons pass along the thylakoid electron transport chain, pumping H⁺ into the lumen.", "電子がチラコイドの電子伝達系を流れ、H⁺ を内腔へ汲み出す。", "電子沿類囊體電子傳遞鏈移動，把 H⁺ 泵入內腔。"),
          L("H⁺ flows out through ATP synthase into the stroma to phosphorylate ADP into ATP.", "H⁺ が ATP 合成酵素を通ってストロマへ流出し、ADP を ATP へリン酸化する。", "H⁺ 經 ATP 合成酶流出至基質，把 ADP 磷酸化為 ATP。"),
          L("Light re-excites electrons at photosystem I, which reduce NADP⁺ to reduced NADP.", "光が光化学系Iで電子を再び励起し、NADP⁺ を還元型 NADP へ還元する。", "光在光系統 I 再次激發電子，把 NADP⁺ 還原為還原態 NADP。")
        ],
        explanation: L(
          "PSII excitation and photolysis feed electrons into the ETC, which builds the lumen H⁺ gradient for ATP synthase; electrons then reach PSI to be re-excited and reduce NADP⁺.",
          "PSII の励起と水の光分解が ETC へ電子を送り、内腔の H⁺ 勾配が ATP 合成を駆動し、その後 PSI に届いた電子が再励起されて NADP⁺ を還元します。",
          "PSII 激發與水光解把電子送入電子傳遞鏈，建立內腔 H⁺ 梯度驅動 ATP 合成；電子到達 PSI 後再被激發並還原 NADP⁺。"
        )
      },
      {
        id: "c1-3-q11",
        type: "multi",
        ahl: true,
        difficulty: 2,
        ref: "C1.3.12–13",
        paper: "1A",
        stem: L(
          "Which features apply to cyclic photophosphorylation? Select all that apply.",
          "循環的光リン酸化に当てはまる特徴をすべて選べ。",
          "下列哪些特徵適用於循環光合磷酸化？(選出所有適用者)"
        ),
        options: [
          L("Excited electrons come from photosystem I and return to the electron transport chain.", "励起電子は光化学系Iから放出され、電子伝達系へ戻る。", "激發電子來自光系統 I，並返回電子傳遞鏈。"),
          L("ATP is synthesised by chemiosmosis across the thylakoid membrane.", "チラコイド膜を横切る化学浸透によって ATP が合成される。", "透過跨類囊體膜的化學滲透合成 ATP。"),
          L("Reduced NADP is produced in equal amounts to ATP.", "ATP と同じ量だけ還元型 NADP が生成される。", "產生與 ATP 等量的還原態 NADP。"),
          L("Oxygen is released by photolysis of water at photosystem II.", "光化学系IIでの水の光分解により酸素が放出される。", "在光系統 II 經水的光解釋出氧氣。"),
          L("No photolysis of water occurs.", "水の光分解は起こらない。", "不會發生水的光解。")
        ],
        answer: [0, 1, 4],
        explanation: L(
          "Cyclic photophosphorylation uses PSI only: electrons return to the ETC to pump H⁺ for extra ATP by chemiosmosis, so no photolysis, no O₂ release and no reduced NADP occur.",
          "循環的光リン酸化では PSI のみが働き、電子が ETC に戻って化学浸透により追加の ATP をつくります。そのため水の光分解、O₂ 放出、還元型 NADP の生成はいずれも起こりません。",
          "循環光合磷酸化只涉及 PSI：電子返回電子傳遞鏈，經化學滲透製造額外 ATP；因此沒有水光解、沒有釋氧，也不產生還原態 NADP。"
        )
      },
      {
        id: "c1-3-q12",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "C1.3.14",
        paper: "2",
        commandTerm: "Explain",
        marks: 4,
        stem: L(
          "Explain how four structural features of chloroplast thylakoids adapt them as a system for the light-dependent reactions.",
          "葉緑体のチラコイドが光依存反応を行うシステムとしてどのように適応しているか、4つの構造的特徴を挙げて説明せよ。",
          "解釋葉綠體類囊體的四項結構特徵如何使其適應成為進行光反應的系統。"
        ),
        markscheme: [
          L("Stacked thylakoid membranes (grana) provide a large surface area for many photosystems, ETC carriers and ATP synthases", "積み重なったチラコイド膜 (グラナ) が、多くの光化学系・電子伝達系・ATP 合成酵素を収容する広い表面積を提供する", "堆疊的類囊體膜 (基粒) 提供極大表面積，容納大量光系統、ETC 載體與 ATP 合成酶"),
          L("Photosystems and ETC carriers sit adjacent in the membrane for rapid electron transfer and H⁺ pumping", "膜内に光化学系と電子伝達系が隣接して配置され、素早い電子伝達と H⁺ 輸送を可能にする", "光系統與 ETC 載體緊鄰鑲嵌在膜上，讓電子快速傳遞並泵送 H⁺"),
          L("Very small thylakoid lumen volume means pumping few H⁺ ions rapidly creates a steep electrochemical proton gradient", "チラコイド内腔の体積が非常に小さいため、少数の H⁺ の蓄積で急なプロトン勾配を素早く形成できる", "類囊體內腔體積非常小，只要泵入少量 H⁺ 即可迅速建立陡峭質子梯度"),
          L("Photolysis enzymes face the lumen (adding H⁺ inside) while ATP synthase / NADP reduction face the stroma, releasing ATP and reduced NADP directly beside Calvin cycle enzymes", "水の光分解酵素が内腔側を向き (内腔に H⁺ を供給)、ATP 合成酵素と NADP 還元はストロマ側を向くため、カルビン回路のすぐそばへ ATP と還元型 NADP を供給できる", "水光解酶朝向內腔 (增加腔內 H⁺)，而 ATP 合成酶與 NADP 還原面向基質，把 ATP 與還原態 NADP 直接釋放到卡爾文循環酶旁")
        ],
        modelAnswer: L(
          "Stacked grana give a large membrane surface area holding many photosystems and electron transport chains. The photosystems, ETC and ATP synthase are positioned side by side inside the membrane. Because the thylakoid lumen has a very small volume, H⁺ ions from the ETC and lumen-facing photolysis rapidly build a steep proton gradient. Finally, ATP synthase projects into the stroma, releasing ATP and reduced NADP directly where Calvin cycle enzymes operate.",
          "グラナに積み重なった膜は大きな表面積を与え、多数の光化学系や電子伝達系を配置できる。膜内で光化学系・ETC・ATP 合成酵素が隣接して配置され、内腔側を向く水の光分解と ETC の H⁺ 輸送によって、体積の小さいチラコイド内腔に急なプロトン勾配が素早く形成される。ATP 合成酵素はストロマ側に突き出ているため、カルビン回路のすぐそばに ATP と還元型 NADP を放出できる。",
          "堆疊的基粒提供廣闊膜面積以容納大量光系統與電子傳遞鏈。光系統、ETC 與 ATP 合成酶在膜內緊密相鄰排列。由於類囊體內腔體積非常小，來自 ETC 和朝向內腔的光解所產生的 H⁺ 能迅速建立陡峭質子梯度。此外，ATP 合成酶面向基質，把 ATP 和還原態 NADP 直接釋放到卡爾文循環運作的位置。"
        )
      },
      {
        id: "c1-3-q13",
        type: "mcq",
        ahl: true,
        difficulty: 2,
        ref: "C1.3.15–17",
        paper: "1A",
        stem: L(
          "During the Calvin cycle, what happens to most of the triose phosphate (TP) produced from glycerate 3-phosphate (GP)?",
          "カルビン回路において、グリセリン酸3-リン酸 (GP) から生じたトリオースリン酸 (TP) の大部分はどうなるか。",
          "在卡爾文循環中，由甘油酸 3-磷酸 (GP) 產生的大部分三碳糖磷酸 (TP) 會有甚麼去向？"
        ),
        options: [
          L("It is immediately oxidised in glycolysis inside the chloroplast stroma.", "葉緑体ストロマ内の解糖系で直ちに酸化される。", "立即在葉綠體基質的糖酵解中被氧化。"),
          L("It is converted back into RuBP using ATP so carbon fixation can continue.", "ATP を使って RuBP へ再生され、炭素固定を継続できるようにする。", "消耗 ATP 轉化回 RuBP，讓碳固定能持續進行。"),
          L("It is pumped into the thylakoid lumen to generate a proton gradient.", "プロトン勾配をつくるためチラコイド内腔へ汲み出される。", "被泵入類囊體內腔以建立質子梯度。"),
          L("It leaves the plant directly through the stomata as carbon dioxide.", "気孔から二酸化炭素として植物体外へ放出される。", "化作二氧化碳經氣孔直接離開植物體。")
        ],
        answer: 1,
        explanation: L(
          "B is correct: about 5 out of every 6 TP molecules are phosphorylated using ATP to regenerate 5C RuBP, keeping the cycle running; only ~1 in 6 exits to build glucose and other carbon compounds.",
          "B が正解です。生成した TP の約 6分の5 は ATP を消費して 5C の RuBP 再生に使われ、回路を循環させます。グルコースなどの合成に回るのは約 6分の1 です。",
          "答案是 B：約 6 份之 5 的 TP 分子消耗 ATP 重新生成五碳的 RuBP，維持循環運作；僅約 6 份之 1 離開循環以合成葡萄糖及其他碳化合物。"
        )
      },
      {
        id: "c1-3-q14",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "C1.3.18",
        paper: "2",
        commandTerm: "Explain",
        marks: 4,
        stem: L(
          "A plant grown in illuminated, CO₂-rich air but nitrogen- and sulfur-deficient soil continues to store starch in its leaves, yet stops producing new leaves and proteins. Explain why.",
          "光と CO₂ が十分な環境で育てても、窒素と硫黄が欠乏した土壌では、葉にデンプンを蓄積し続ける一方で新しい葉やタンパク質の合成が止まる。その理由を説明せよ。",
          "植物在光和 CO₂ 充足的環境下生長，但土壤缺乏氮和硫時，葉片仍能繼續儲存澱粉，卻停止製造新葉和蛋白質。試解釋原因。"
        ),
        markscheme: [
          L("Light-dependent reactions and Calvin cycle still run using CO₂ and H₂O, producing triose phosphate (TP) and glycerate 3-phosphate (GP)", "CO₂ と H₂O があるため光依存反応とカルビン回路は進み、TP や GP がつくられる", "因仍有 CO₂ 和 H₂O，光反應與卡爾文循環繼續產生三碳糖磷酸 (TP) 與 GP"),
          L("Carbohydrates (glucose and starch) contain only C, H and O, so TP can still be converted into glucose and starch without soil minerals", "炭水化物 (グルコースやデンプン) は C・H・O のみからなるため、土壌の無機養分なしでも TP から合成できる", "碳水化合物 (葡萄糖與澱粉) 只含 C、H 和 O，無須土壤礦物質即可由 TP 合成"),
          L("Amino acids and proteins require nitrogen (from soil nitrates/ammonium) for amino groups and sulfur (from soil sulfates) for sulfur-containing amino acids", "アミノ酸やタンパク質の合成には、アミノ基のための窒素 (土壌の硝酸塩・アンモニウム) と含硫アミノ酸のための硫黄 (土壌の硫酸塩) が必要", "合成氨基酸與蛋白質需要氮素 (來自土壤硝酸鹽／銨離子以形成氨基) 及硫 (來自土壤硫酸鹽以形成含硫氨基酸)"),
          L("Without nitrates and sulfates, Calvin cycle intermediates cannot be converted into amino acids/proteins (or chlorophyll/nucleic acids), halting new leaf growth", "硝酸塩と硫酸塩が欠乏するとカルビン回路の産物からアミノ酸・タンパク質 (やクロロフィル・核酸) を合成できず、新しい葉の成長が止まる", "缺乏硝酸鹽與硫酸鹽時，卡爾文循環產物無法轉化為氨基酸和蛋白質 (亦影響葉綠素與核酸合成)，令新葉生長停止")
        ],
        modelAnswer: L(
          "With light, water and CO₂ available, the Calvin cycle still generates triose phosphate (TP). Because carbohydrates such as glucose and starch contain only C, H and O, the plant continues converting TP into starch. However, synthesising amino acids and proteins from Calvin cycle intermediates requires mineral nutrients from the soil: nitrates (NO₃⁻) for nitrogen in amino groups and sulfates (SO₄²⁻) for sulfur-containing amino acids. Without them, new proteins and leaves cannot be built.",
          "光・水・CO₂ があるためカルビン回路は TP をつくり続ける。グルコースやデンプンなどの炭水化物は C・H・O だけから成るため、デンプンは引き続き合成される。しかし、カルビン回路の中間体からアミノ酸やタンパク質を合成するには、土壌から吸収する硝酸イオン (アミノ基の窒素源) と硫酸イオン (含硫アミノ酸の硫黄源) が必要であり、これらが不足すると新しいタンパク質や葉をつくれなくなる。",
          "在光、水及 CO₂ 充足下，卡爾文循環仍可製造 TP。由於葡萄糖和澱粉等碳水化合物只含 C、H、O 三種元素，植物仍能把 TP 轉化為澱粉。然而，利用卡爾文循環中間物合成氨基酸與蛋白質需要從土壤吸收礦物養分：硝酸鹽 (NO₃⁻) 提供氨基中的氮，硫酸鹽 (SO₄²⁻) 提供含硫氨基酸的硫；缺乏它們便無法製造新蛋白質和新葉。"
        )
      },
      {
        id: "c1-3-q15",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "C1.3.19",
        paper: "1B",
        commandTerm: "Deduce",
        marks: 4,
        data: CALVIN_TRACE,
        stem: L(
          "Algal cells were kept in constant bright light and supplied with CO₂ until 4 minutes, when CO₂ was removed. (a) Identify Compound X and Compound Y, giving a reason for each (2 marks). (b) Explain why the rate of O₂ release by the thylakoids also drops after several minutes without CO₂ (2 marks).",
          "藻類細胞に一定の強い光を当て、4分まで CO₂ を供給した後、CO₂ を取り除いた。(a) 化合物 X と化合物 Y をそれぞれ同定し、理由を述べよ (2点)。(b) CO₂ がない状態が数分続くと、チラコイドからの O₂ 放出速度も低下する理由を説明せよ (2点)。",
          "把藻類細胞置於恆定強光下並供應 CO₂ 直至第 4 分鐘，隨後移除 CO₂。(a) 辨認化合物 X 與化合物 Y，並各附理由 (2 分)。(b) 解釋為何在缺乏 CO₂ 數分鐘後，類囊體的釋氧速率亦會下降 (2 分)。"
        ),
        markscheme: [
          L("(a) Compound X is RuBP: it rises after CO₂ removal because it continues to be regenerated from TP while no CO₂ is available to react with it", "(a) 化合物 X は RuBP：CO₂ と反応して消費されなくなる一方、残る TP から再生が続くため上昇する", "(a) 化合物 X 是 RuBP：移除 CO₂ 後它不再與 CO₂ 反應被消耗，但仍由餘下 TP 繼續再生，故濃度上升"),
          L("(a) Compound Y is GP: it falls because no new CO₂ is fixed to form GP while existing GP continues to be reduced to TP", "(a) 化合物 Y は GP：新たな CO₂ 固定が起こらない一方、既存の GP が TP へ還元され続けるため低下する", "(a) 化合物 Y 是 GP：沒有新的 CO₂ 被固定成 GP，同時原有 GP 繼續被還原為 TP，故濃度下降"),
          L("(b) When the Calvin cycle stalls, ATP and reduced NADP are no longer consumed, so ADP + Pᵢ and NADP⁺ are not regenerated/returned to the thylakoids", "(b) カルビン回路が止まると ATP と還元型 NADP が消費されず、ADP + Pᵢ と NADP⁺ がチラコイドに戻らなくなる", "(b) 卡爾文循環停頓後，ATP 與還原態 NADP 不再被消耗，導致 ADP + Pᵢ 和 NADP⁺ 無法再生並送回類囊體"),
          L("(b) Without NADP⁺ to accept electrons from PSI (and ADP for ATP synthase), the ETC and PSII photolysis slow down, reducing O₂ release", "(b) PSI の電子受容体である NADP⁺ や ADP が不足すると ETC と PSII での水の光分解が滞り、O₂ 放出量が減少する", "(b) 缺乏 NADP⁺ 接收來自 PSI 的電子 (及缺乏 ADP 供 ATP 合成酶使用)，令 ETC 與 PSII 光解減慢，從而降低 O₂ 釋放速率")
        ],
        modelAnswer: L(
          "(a) Compound X is RuBP because once CO₂ is removed it cannot be consumed in carbon fixation, while remaining TP is still converted into RuBP, causing RuBP to accumulate. Compound Y is GP because no new GP is formed by carbon fixation, while existing GP continues being reduced to TP, causing GP to drop. (b) Once the Calvin cycle stops, ATP and reduced NADP are not used, so ADP + Pᵢ and NADP⁺ are not recycled back to the thylakoids. Without NADP⁺ to accept electrons from PSI, the light-dependent ETC and photolysis at PSII stall, lowering O₂ production.",
          "(a) 化合物 X は RuBP である。CO₂ がなくなると炭素固定で消費されなくなる一方、残った TP から再生され続けるため蓄積する。化合物 Y は GP である。炭素固定で新しくつくられなくなる一方、既存の GP が TP へ還元され続けるため減少する。(b) カルビン回路が止まると ATP と還元型 NADP が消費されず、ADP + Pᵢ と NADP⁺ がチラコイドへ戻らない。PSI の電子受容体となる NADP⁺ が不足するため電子伝達系と PSII の水の光分解が止まり、O₂ 発生が低下する。",
          "(a) 化合物 X 是 RuBP，因為移除 CO₂ 後碳固定無法消耗它，而餘下的 TP 仍繼續轉化為 RuBP，令其濃度上升；化合物 Y 是 GP，因為沒有新的 CO₂ 被固定生成 GP，但原有 GP 仍繼續還原為 TP，令其濃度下降。(b) 卡爾文循環停頓後，ATP 與還原態 NADP 不被消耗，使 ADP + Pᵢ 及 NADP⁺ 無法回收送回類囊體。缺乏 NADP⁺ 在 PSI 接收電子，光反應的電子傳遞鏈及 PSII 光解隨即停滯，令產氧速率下降。"
        )
      },
      {
        id: "c1-3-q16",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "C1.3.12–19",
        paper: "2",
        commandTerm: "Explain",
        marks: 6,
        stem: L(
          "Explain how the light-dependent reactions in the thylakoids and the Calvin cycle in the stroma work together to convert light energy and carbon dioxide into organic molecules.",
          "チラコイドでの光依存反応とストロマでのカルビン回路がどのように協調して、光エネルギーと二酸化炭素を有機分子へ変換するかを説明せよ。",
          "解釋類囊體中的光反應與基質中的卡爾文循環如何互相配合，把光能與二氧化碳轉化為有機分子。"
        ),
        markscheme: [
          L("In thylakoid membranes, light excites electrons in PSII and PSI; photolysis of water at PSII supplies replacement electrons, H⁺ to the lumen and O₂", "チラコイド膜で光が PSII と PSI の電子を励起し、PSII での水の光分解が電子・内腔への H⁺・O₂ を供給する", "在類囊體膜上，光激發 PSII 與 PSI 的電子；PSII 中水的光解提供補充電子、向內腔釋出 H⁺ 並放出 O₂"),
          L("Electron flow down the ETC pumps H⁺ into the small thylakoid lumen; H⁺ diffuses back through ATP synthase by chemiosmosis to make ATP", "電子伝達系が狭いチラコイド内腔へ H⁺ を汲み出し、化学浸透により ATP 合成酵素を通って戻る H⁺ が ATP を合成する", "電子沿 ETC 傳遞並把 H⁺ 泵入狹小的類囊體內腔；H⁺ 經 ATP 合成酶透過化學滲透回流以合成 ATP"),
          L("Excited electrons from PSI reduce NADP⁺ to reduced NADP; both ATP and reduced NADP pass into the stroma", "PSI の励起電子が NADP⁺ を還元型 NADP に還元し、ATP と還元型 NADP の両方がストロマへ供給される", "來自 PSI 的激發電子把 NADP⁺ 還原為還原態 NADP；ATP 與還原態 NADP 均進入基質"),
          L("In the stroma, Rubisco fixes CO₂ with 5C RuBP to form two 3C GP molecules", "ストロマでルビスコが CO₂ と 5C の RuBP を結合させ、2分子の 3C の GP をつくる", "在基質中，Rubisco 催化 CO₂ 與五碳 RuBP 結合生成兩個三碳 GP 分子"),
          L("GP is reduced to triose phosphate (TP) using ATP and reduced NADP; most TP regenerates RuBP using ATP while some builds glucose, lipids and amino acids (with mineral nitrates/sulfates)", "ATP と還元型 NADP を使って GP を TP へ還元し、大部分の TP は ATP で RuBP を再生し、残りはグルコース・脂質・アミノ酸 (硝酸塩や硫酸塩を含む) の合成に使われる", "消耗 ATP 與還原態 NADP 把 GP 還原為三碳糖磷酸 (TP)；大部分 TP 消耗 ATP 再生 RuBP，其餘合成葡萄糖、脂質和氨基酸 (配合礦物硝酸鹽與硫酸鹽)"),
          L("Interdependence: the Calvin cycle returns ADP + Pᵢ and NADP⁺ to the thylakoids, so neither stage can run continuously without the other", "相互依存性：カルビン回路が ADP + Pᵢ と NADP⁺ をチラコイドへ戻すため、どちらの段階も他方なしには持続できない", "相互依存：卡爾文循環把 ADP + Pᵢ 及 NADP⁺ 歸還類囊體，因此兩個階段缺一均無法持續運作")
        ],
        modelAnswer: L(
          "In the thylakoid membranes, photosystems II and I absorb light and emit excited electrons. Photolysis of water at PSII replaces lost electrons and releases O₂ and lumen H⁺. As electrons move down the ETC, H⁺ ions are pumped into the small thylakoid lumen, creating a steep gradient that drives ATP synthesis via ATP synthase (chemiosmosis), while PSI electrons reduce NADP⁺ to reduced NADP. Both ATP and reduced NADP diffuse into the stroma, where Rubisco fixes CO₂ with RuBP to form GP, and ATP plus reduced NADP reduce GP to triose phosphate (TP). Most TP uses ATP to regenerate RuBP, while the remainder synthesises glucose, lipids and (with soil nitrates and sulfates) amino acids. Returning ADP + Pᵢ and NADP⁺ to the thylakoids keeps the light-dependent stage running, making the two stages fully interdependent.",
          "チラコイド膜では光化学系 II と I が光を吸収して励起電子を放出する。PSII での水の光分解が電子を補充するとともに O₂ と内腔の H⁺ を生じる。電子伝達系を流れる電子のエネルギーで H⁺ が狭いチラコイド内腔へ汲み出され、急な勾配が化学浸透により ATP 合成酵素で ATP をつくり、PSI の電子は NADP⁺ を還元型 NADP に変える。ATP と還元型 NADP はストロマへ移り、そこでルビスコが CO₂ を RuBP に固定して GP をつくり、ATP と還元型 NADP が GP をトリオースリン酸 (TP) へ還元する。大部分の TP は ATP を使って RuBP を再生し、残りはグルコースや脂質、土壌の硝酸塩・硫酸塩とともにアミノ酸を合成する。この過程で生じる ADP + Pᵢ と NADP⁺ がチラコイドに戻ることで光依存反応も維持され、両段階は完全に相互依存している。",
          "在類囊體膜上，光系統 II 與 I 吸收光能並釋出激發電子。PSII 中水的光解補充電子並產生 O₂ 及內腔中的 H⁺。電子沿 ETC 傳遞時把 H⁺ 泵入細小的類囊體內腔，形成陡峭梯度驅動 ATP 合成酶透過化學滲透製造 ATP；同時 PSI 的電子把 NADP⁺ 還原為還原態 NADP。ATP 與還原態 NADP 擴散入基質，供 Rubisco 把 CO₂ 與 RuBP 固定成 GP，再以 ATP 與還原態 NADP 把 GP 還原為三碳糖磷酸 (TP)。大部分 TP 消耗 ATP 再生 RuBP，其餘用以合成葡萄糖、脂質，並配合土壤硝酸鹽與硫酸鹽合成氨基酸。過程中釋回的 ADP + Pᵢ 與 NADP⁺ 回到類囊體維持光反應運作，令兩階段緊密相互依存。"
        )
      }
    ]
  });
})();
