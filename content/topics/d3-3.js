/* D3.3 Homeostasis — IB Biology (first assessment 2025). Original explanations; see docs/syllabus-d.md for the guide statements. */
(function () {
  var L = function (en, ja, zh) { return { en: en, ja: ja, zh: zh }; };

  function glucoseCurveSvg(lang) {
    var T = {
      aria: {
        en: "Graph of blood glucose concentration over 3 hours after a meal in a healthy person (showing negative feedback return to set point) versus an untreated diabetic person",
        ja: "食後3時間の血糖値変化を示すグラフ。健常者（負のフィードバックで基準値に戻る）と未治療の糖尿病患者を比較",
        zh: "餐後 3 小時血糖濃度變化圖表，比較健康人士（負反饋回復設定點）與未治療糖尿病患者"
      },
      xAxis: { en: "Time after meal / min", ja: "食後の時間 / 分", zh: "餐後時間 / 分鐘" },
      yAxis: { en: "Blood glucose / mmol dm⁻³", ja: "血糖値 / mmol dm⁻³", zh: "血糖濃度 / mmol dm⁻³" },
      meal: { en: "Meal", ja: "食事", zh: "進食" },
      setpt: { en: "Set point (~5 mmol dm⁻³)", ja: "基準値（約 5 mmol dm⁻³）", zh: "設定點（約 5 mmol dm⁻³）" },
      healthy: { en: "Healthy (insulin response)", ja: "健常者（インスリン応答）", zh: "健康人士（胰島素反應）" },
      diab: { en: "Untreated diabetes", ja: "未治療の糖尿病", zh: "未治療糖尿病" },
      cap: {
        en: "Negative feedback control of blood glucose: in a healthy person, rising glucose stimulates β cells to secrete insulin, restoring the ~5 mmol dm⁻³ set point within ~90–120 minutes.",
        ja: "血糖値の負のフィードバック調節：健常者では食後の血糖上昇によりβ細胞がインスリンを分泌し、90〜120分以内に約 5 mmol dm⁻³ の基準値へ戻ります。",
        zh: "血糖負反饋調節：健康人士餐後血糖上升刺激 β 細胞分泌胰島素，於約 90–120 分鐘內回復約 5 mmol dm⁻³ 的設定點。"
      }
    };
    var l = function (k) { return T[k][lang] || T[k].en; };
    /* x: 0 min = 56, 180 min = 434 (2.1 px/min). y: 0 = 190, 15 = 40 (10 px per mmol/dm3) */
    return '<figure><svg viewBox="0 0 470 245" width="100%" role="img" aria-label="' + l("aria") + '" style="max-width:530px;font-family:var(--font-body,sans-serif)">' +
      '<rect x="6" y="6" width="458" height="233" rx="4" fill="var(--surface-2,#edf1f6)" stroke="var(--line,#d3dae5)"/>' +
      '<g stroke="var(--line,#d3dae5)" stroke-width="0.9">' +
      '<line x1="56" y1="140" x2="434" y2="140"/><line x1="56" y1="90" x2="434" y2="90"/><line x1="56" y1="40" x2="434" y2="40"/>' +
      '</g>' +
      /* Set point line at 5 mmol/dm3 -> y=140 */
      '<line x1="56" y1="140" x2="434" y2="140" stroke="var(--good,#14724a)" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<text x="430" y="135" font-size="9.5" text-anchor="end" fill="var(--good,#14724a)" font-weight="700">' + l("setpt") + '</text>' +
      '<line x1="56" y1="190" x2="438" y2="190" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      '<line x1="56" y1="190" x2="56" y2="30" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      /* Healthy curve: 5.0 -> 7.6 at 45 min (x=150.5, y=114) -> 5.0 at 120 min (x=308, y=140) -> 4.8 at 180 min */
      '<path d="M 56 140 Q 108 114 150 114 Q 210 114 270 138 Q 340 144 434 141" fill="none" stroke="var(--accent,#0a6c7d)" stroke-width="2.5"/>' +
      /* Untreated diabetes: 7.4 (y=116) -> 13.8 at 75 min (x=213.5, y=52) -> 12.6 at 180 min (y=64) */
      '<path d="M 56 116 Q 130 56 214 52 Q 310 52 434 66" fill="none" stroke="var(--bad,#b93227)" stroke-width="2.3" stroke-dasharray="6 3"/>' +
      /* Meal marker at t=0 */
      '<text x="60" y="34" font-size="9.5" fill="var(--ink-2,#364254)" font-weight="700">↓ ' + l("meal") + '</text>' +
      '<g font-size="10" fill="var(--ink,#101826)" text-anchor="end">' +
      '<text x="50" y="194">0</text><text x="50" y="144">5</text><text x="50" y="94">10</text><text x="50" y="44">15</text>' +
      '</g>' +
      '<g font-size="10" fill="var(--ink,#101826)" text-anchor="middle">' +
      '<text x="56" y="204">0</text><text x="182" y="204">60</text><text x="308" y="204">120</text><text x="434" y="204">180</text>' +
      '<text x="245" y="219" font-size="10.5" font-weight="700">' + l("xAxis") + '</text>' +
      '</g>' +
      '<text x="16" y="112" font-size="10.5" text-anchor="middle" fill="var(--ink,#101826)" transform="rotate(-90 16 112)">' + l("yAxis") + '</text>' +
      '<g font-size="10" fill="var(--ink,#101826)">' +
      '<line x1="72" y1="232" x2="96" y2="232" stroke="var(--accent,#0a6c7d)" stroke-width="2.5"/><text x="101" y="235">' + l("healthy") + '</text>' +
      '<line x1="258" y1="232" x2="282" y2="232" stroke="var(--bad,#b93227)" stroke-width="2.3" stroke-dasharray="6 3"/><text x="287" y="235">' + l("diab") + '</text>' +
      '</g></svg><figcaption>' + l("cap") + '</figcaption></figure>';
  }

  function nephronSvg(lang) {
    var T = {
      aria: {
        en: "Labelled diagram of a kidney nephron across cortex and hypertonic medulla showing glomerulus, Bowman's capsule, PCT, descending and ascending loop of Henle, DCT and collecting duct with ADH action",
        ja: "腎臓のネフロンと皮質・高張髄質の模式図（糸球体・ボーマン嚢・近位尿細管・ヘンレループ下行脚と上行脚・遠位尿細管・ADHが働く集合管）",
        zh: "腎元橫跨皮質與高滲髓質的標註圖，顯示腎小球、鮑氏囊、近曲小管、亨利氏套降支與升支、遠曲小管及受 ADH 調控的集尿管"
      },
      cortex: { en: "Cortex (~300 mOsm L⁻¹)", ja: "皮質 (~300 mOsm L⁻¹)", zh: "皮質 (~300 mOsm L⁻¹)" },
      medulla: { en: "Medulla (300 → 1200 mOsm L⁻¹)", ja: "髄質 (300 → 1200 mOsm L⁻¹)", zh: "髓質 (300 → 1200 mOsm L⁻¹)" },
      glom1: { en: "Glomerulus + Bowman's", ja: "糸球体＋ボーマン嚢", zh: "腎小球＋鮑氏囊" },
      glom2: { en: "capsule (ultrafiltration)", ja: "（限外ろ過）", zh: "（超濾）" },
      pct1: { en: "PCT (100% glucose &", ja: "近位尿細管（糖・", zh: "近曲小管（100% 糖與" },
      pct2: { en: "amino acids reabsorbed)", ja: "アミノ酸 100% 再吸収）", zh: "氨基酸重吸收）" },
      desc1: { en: "Descending limb:", ja: "下行脚：", zh: "降支：" },
      desc2: { en: "H₂O out (osmosis)", ja: "H₂O 流出（浸透）", zh: "H₂O 滲透流出" },
      asc1: { en: "Ascending limb:", ja: "上行脚：", zh: "升支：" },
      asc2: { en: "Na⁺/Cl⁻ out (no H₂O)", ja: "Na⁺/Cl⁻ 輸送（水不透過）", zh: "主動泵 Na⁺/Cl⁻（不透水）" },
      dct: { en: "DCT", ja: "遠位尿細管", zh: "遠曲小管" },
      cd1: { en: "Collecting duct:", ja: "集合管：", zh: "集尿管：" },
      cd2: { en: "+ADH → aquaporins", ja: "ADH → アクアポリン", zh: "ADH → 水通道蛋白" },
      cd3: { en: "→ H₂O reabsorbed", ja: "→ H₂O 再吸収", zh: "→ 重吸收 H₂O" },
      urine: { en: "To renal pelvis / bladder", ja: "腎盂・膀胱へ", zh: "往腎盂／膀胱" },
      cap: {
        en: "Nephron function across cortex and medulla: ultrafiltration occurs in Bowman's capsule, selective reabsorption in the PCT, medullary Na⁺/Cl⁻ pumping in the ascending loop of Henle, and ADH-regulated aquaporin water reabsorption in the collecting duct.",
        ja: "ネフロンの働き：ボーマン嚢で限外ろ過、近位尿細管で選択的再吸収、ヘンレループ上行脚の塩類能動輸送で髄質に高張勾配を作り、集合管ではADHがアクアポリンを増やして水を再吸収します。",
        zh: "腎元跨皮質與髓質的功能：鮑氏囊進行超濾，近曲小管進行選擇性重吸收，亨利氏套升支主動泵出 Na⁺/Cl⁻ 建立高滲髓質梯度，集尿管則受 ADH 調控透過水通道蛋白重吸收水分。"
      }
    };
    var l = function (k) { return T[k][lang] || T[k].en; };
    var id = "d33-nep-" + lang;
    return '<figure><svg viewBox="0 0 560 315" width="100%" role="img" aria-label="' + l("aria") + '" style="max-width:580px;font-family:var(--font-body,sans-serif)">' +
      '<defs><marker id="' + id + '-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="var(--ink-2,#364254)"/></marker></defs>' +
      '<rect x="6" y="6" width="548" height="134" fill="var(--surface-2,#edf1f6)" stroke="var(--line,#d3dae5)"/>' +
      '<rect x="6" y="140" width="548" height="169" fill="var(--theme-d-soft,#fbecd8)" opacity="0.55" stroke="var(--line,#d3dae5)"/>' +
      '<line x1="6" y1="140" x2="554" y2="140" stroke="var(--theme-d,#9c4808)" stroke-width="1.3" stroke-dasharray="5 3"/>' +
      '<text x="16" y="23" font-size="10" font-weight="700" fill="var(--muted,#566376)">' + l("cortex") + '</text>' +
      '<text x="16" y="156" font-size="10" font-weight="700" fill="var(--theme-d,#9c4808)">' + l("medulla") + '</text>' +
      '<g font-size="9" fill="var(--theme-d,#9c4808)" font-weight="700">' +
      '<text x="16" y="188">600</text><text x="16" y="230">900</text><text x="16" y="272">1200 mOsm L⁻¹</text>' +
      '</g>' +
      '<path d="M 38 92 L 74 92 C 84 82 92 102 82 108 C 72 102 82 84 90 94" fill="none" stroke="var(--bad,#b93227)" stroke-width="4.2" stroke-linecap="round"/>' +
      '<path d="M 90 94 L 112 74" fill="none" stroke="var(--bad,#b93227)" stroke-width="2.1"/>' +
      '<path d="M 70 74 C 58 88 62 116 82 118 C 100 118 106 100 120 100" fill="none" stroke="var(--accent,#0a6c7d)" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M 70 74 C 58 88 62 116 82 118 C 100 118 106 100 120 100" fill="none" stroke="var(--surface,#ffffff)" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M 120 100 Q 142 82 164 100 T 212 100 L 212 260 C 212 280 256 280 256 260 L 256 96 Q 286 78 318 96 T 404 96 L 404 276" fill="none" stroke="var(--accent,#0a6c7d)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M 120 100 Q 142 82 164 100 T 212 100 L 212 260 C 212 280 256 280 256 260 L 256 96 Q 286 78 318 96 T 404 96 L 404 276" fill="none" stroke="var(--surface,#ffffff)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<line x1="256" y1="220" x2="256" y2="124" stroke="var(--ahl,#6238cc)" stroke-width="3.2"/>' +
      '<line x1="204" y1="190" x2="178" y2="190" stroke="var(--theme-a,#2650c2)" stroke-width="1.8" marker-end="url(#' + id + '-arr)"/>' +
      '<line x1="204" y1="230" x2="178" y2="230" stroke="var(--theme-a,#2650c2)" stroke-width="1.8" marker-end="url(#' + id + '-arr)"/>' +
      '<line x1="264" y1="184" x2="290" y2="184" stroke="var(--ahl,#6238cc)" stroke-width="1.8" marker-end="url(#' + id + '-arr)"/>' +
      '<line x1="264" y1="222" x2="290" y2="222" stroke="var(--ahl,#6238cc)" stroke-width="1.8" marker-end="url(#' + id + '-arr)"/>' +
      '<line x1="412" y1="194" x2="438" y2="194" stroke="var(--theme-a,#2650c2)" stroke-width="1.8" marker-end="url(#' + id + '-arr)"/>' +
      '<line x1="412" y1="236" x2="438" y2="236" stroke="var(--theme-a,#2650c2)" stroke-width="1.8" marker-end="url(#' + id + '-arr)"/>' +
      '<g font-size="9.5" fill="var(--ink,#101826)">' +
      '<text x="16" y="45" font-weight="700"><tspan x="16" dy="0">' + l("glom1") + '</tspan><tspan x="16" dy="11">' + l("glom2") + '</tspan></text>' +
      '<text x="155" y="45" font-weight="700"><tspan x="155" dy="0">' + l("pct1") + '</tspan><tspan x="155" dy="11">' + l("pct2") + '</tspan></text>' +
      '<text x="330" y="64" font-weight="700">' + l("dct") + '</text>' +
      '<text x="172" y="205" text-anchor="end" font-weight="700" fill="var(--theme-a,#2650c2)"><tspan x="172" dy="0">' + l("desc1") + '</tspan><tspan x="172" dy="11">' + l("desc2") + '</tspan></text>' +
      '<text x="294" y="198" font-weight="700" fill="var(--ahl,#6238cc)"><tspan x="294" dy="0">' + l("asc1") + '</tspan><tspan x="294" dy="11">' + l("asc2") + '</tspan></text>' +
      '<text x="444" y="202" font-weight="700"><tspan x="444" dy="0">' + l("cd1") + '</tspan><tspan x="444" dy="11">' + l("cd2") + '</tspan><tspan x="444" dy="11">' + l("cd3") + '</tspan></text>' +
      '<text x="404" y="295" text-anchor="middle" font-weight="700">' + l("urine") + '</text>' +
      '</g></svg><figcaption>' + l("cap") + '</figcaption></figure>';
  }
  function ogttQuizSvg(lang) {
    var T = {
      aria: {
        en: "Oral glucose tolerance test graph showing blood glucose over 180 minutes in Person X and Person Y",
        ja: "経口ブドウ糖負荷試験のグラフ。被験者Xと被験者Yの180分間の血糖値変化",
        zh: "口服葡萄糖耐量試驗圖表，顯示受試者 X 與受試者 Y 在 180 分鐘內的血糖變化"
      },
      xAxis: { en: "Time after glucose drink / min", ja: "糖負荷後の時間 / 分", zh: "飲用葡萄糖水後時間 / 分鐘" },
      yAxis: { en: "Blood glucose / mmol dm⁻³", ja: "血糖値 / mmol dm⁻³", zh: "血糖濃度 / mmol dm⁻³" },
      px: { en: "Person X", ja: "被験者 X", zh: "受試者 X" },
      py: { en: "Person Y", ja: "被験者 Y", zh: "受試者 Y" }
    };
    var l = function (k) { return T[k][lang] || T[k].en; };
    /* x: 0 = 56, 180 = 416 (2 px/min). y: 0 = 185, 16 = 25 (10 px per mmol/dm3) */
    return '<svg viewBox="0 0 455 235" width="100%" role="img" aria-label="' + l("aria") + '" style="max-width:480px;font-family:var(--font-body,sans-serif)">' +
      '<g stroke="var(--line,#d3dae5)" stroke-width="0.9">' +
      '<line x1="56" y1="145" x2="416" y2="145"/><line x1="56" y1="105" x2="416" y2="105"/>' +
      '<line x1="56" y1="65" x2="416" y2="65"/><line x1="56" y1="25" x2="416" y2="25"/>' +
      '</g>' +
      '<line x1="56" y1="185" x2="420" y2="185" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      '<line x1="56" y1="185" x2="56" y2="20" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      /* Person X: 4.8 (y=137), 30m=7.2(113), 60m=7.8(107), 90m=6.1(124), 120m=5.0(135), 180m=4.8(137) */
      '<polyline fill="none" stroke="var(--accent,#0a6c7d)" stroke-width="2.4" stroke-linejoin="round" points="56,137 116,113 176,107 236,124 296,135 416,137"/>' +
      /* Person Y: 7.5 (y=110), 30m=11.0(75), 60m=13.5(50), 90m=14.5(40), 120m=13.8(47), 180m=12.4(61) */
      '<polyline fill="none" stroke="var(--bad,#b93227)" stroke-width="2.4" stroke-dasharray="6 3" stroke-linejoin="round" points="56,110 116,75 176,50 236,40 296,47 416,61"/>' +
      '<g font-size="10" fill="var(--ink,#101826)" text-anchor="end">' +
      '<text x="50" y="189">0</text><text x="50" y="149">4</text><text x="50" y="109">8</text><text x="50" y="69">12</text><text x="50" y="29">16</text>' +
      '</g>' +
      '<g font-size="10" fill="var(--ink,#101826)" text-anchor="middle">' +
      '<text x="56" y="199">0</text><text x="116" y="199">30</text><text x="176" y="199">60</text><text x="236" y="199">90</text><text x="296" y="199">120</text><text x="416" y="199">180</text>' +
      '<text x="236" y="214" font-size="10.5">' + l("xAxis") + '</text>' +
      '</g>' +
      '<text x="15" y="105" font-size="10.5" text-anchor="middle" fill="var(--ink,#101826)" transform="rotate(-90 15 105)">' + l("yAxis") + '</text>' +
      '<g font-size="10" fill="var(--ink,#101826)">' +
      '<line x1="90" y1="227" x2="114" y2="227" stroke="var(--accent,#0a6c7d)" stroke-width="2.4"/><text x="119" y="230">' + l("px") + '</text>' +
      '<line x1="230" y1="227" x2="254" y2="227" stroke="var(--bad,#b93227)" stroke-width="2.4" stroke-dasharray="6 3"/><text x="259" y="230">' + l("py") + '</text>' +
      '</g></svg>';
  }

  function organFlowQuizSvg(lang) {
    var T = {
      aria: {
        en: "Scaled bar chart comparing absolute blood flow in mL per minute to brain, kidneys, gut and skeletal muscle at wakeful rest versus vigorous physical activity",
        ja: "覚醒安静時と激しい運動時における脳・腎臓・消化管・骨格筋への絶対血流量 (mL min⁻¹) を比較する棒グラフ",
        zh: "比較清醒靜息與劇烈體力活動時腦部、腎臟、腸道及骨骼肌絕對血流量 (mL min⁻¹) 的柱狀圖"
      },
      yAxis: { en: "Blood flow / mL min⁻¹", ja: "血流量 / mL min⁻¹", zh: "血流量 / mL min⁻¹" },
      brain: { en: "Brain", ja: "脳", zh: "腦" },
      kid: { en: "Kidneys", ja: "腎臓", zh: "腎臟" },
      gut: { en: "Gut", ja: "消化管", zh: "腸道" },
      mus: { en: "Skeletal muscle", ja: "骨格筋", zh: "骨骼肌" },
      rest: { en: "Wakeful rest (CO = 5000 mL min⁻¹)", ja: "安静時 (心拍出量 5000)", zh: "清醒靜息 (心輸出量 5000)" },
      ex: { en: "Vigorous activity (CO = 20 000 mL min⁻¹)", ja: "激しい運動時 (心拍出量 20 000)", zh: "劇烈活動 (心輸出量 20 000)" }
    };
    var l = function (k) { return T[k][lang] || T[k].en; };
    /* y: 0 = 185, 16000 = 25 -> 160px = 16000 mL/min -> 0.01 px per mL/min! */
    /* Brain: 750 -> 7.5px; 750 -> 7.5px. Kidneys: 1100 -> 11px; 600 -> 6px. Gut: 1350 -> 13.5px; 600 -> 6px. Muscle: 1000 -> 10px; 16000 -> 160px */
    return '<svg viewBox="0 0 490 238" width="100%" role="img" aria-label="' + l("aria") + '" style="max-width:480px;font-family:var(--font-body,sans-serif)">' +
      '<g stroke="var(--line,#d3dae5)" stroke-width="0.9">' +
      '<line x1="60" y1="145" x2="430" y2="145"/><line x1="60" y1="105" x2="430" y2="105"/>' +
      '<line x1="60" y1="65" x2="430" y2="65"/><line x1="60" y1="25" x2="430" y2="25"/>' +
      '</g>' +
      '<line x1="60" y1="185" x2="435" y2="185" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      '<line x1="60" y1="185" x2="60" y2="20" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      /* Bars */
      '<rect x="78" y="177.5" width="26" height="7.5" fill="var(--theme-a,#2650c2)"/><rect x="108" y="177.5" width="26" height="7.5" fill="var(--theme-d,#9c4808)"/>' +
      '<rect x="170" y="174" width="26" height="11" fill="var(--theme-a,#2650c2)"/><rect x="200" y="179" width="26" height="6" fill="var(--theme-d,#9c4808)"/>' +
      '<rect x="262" y="171.5" width="26" height="13.5" fill="var(--theme-a,#2650c2)"/><rect x="292" y="179" width="26" height="6" fill="var(--theme-d,#9c4808)"/>' +
      '<rect x="354" y="175" width="26" height="10" fill="var(--theme-a,#2650c2)"/><rect x="384" y="25" width="26" height="160" fill="var(--theme-d,#9c4808)"/>' +
      /* Value labels above small bars */
      '<g font-size="8.5" fill="var(--ink-2,#364254)" text-anchor="middle">' +
      '<text x="106" y="172">750 / 750</text><text x="198" y="168">1100 / 600</text><text x="290" y="166">1350 / 600</text>' +
      '<text x="367" y="170">1000</text><text x="397" y="20" font-weight="700">16 000</text>' +
      '</g>' +
      '<g font-size="10" fill="var(--ink,#101826)" text-anchor="end">' +
      '<text x="54" y="189">0</text><text x="54" y="149">4000</text><text x="54" y="109">8000</text><text x="54" y="69">12 000</text><text x="54" y="29">16 000</text>' +
      '</g>' +
      '<g font-size="10.5" fill="var(--ink,#101826)" text-anchor="middle" font-weight="700">' +
      '<text x="106" y="201">' + l("brain") + '</text><text x="198" y="201">' + l("kid") + '</text>' +
      '<text x="290" y="201">' + l("gut") + '</text><text x="382" y="201">' + l("mus") + '</text>' +
      '</g>' +
      '<text x="14" y="105" font-size="10" text-anchor="middle" fill="var(--ink,#101826)" transform="rotate(-90 14 105)">' + l("yAxis") + '</text>' +
      '<g font-size="9.5" fill="var(--ink,#101826)">' +
      '<rect x="26" y="216" width="12" height="10" fill="var(--theme-a,#2650c2)"/><text x="42" y="225">' + l("rest") + '</text>' +
      '<rect x="262" y="216" width="12" height="10" fill="var(--theme-d,#9c4808)"/><text x="278" y="225">' + l("ex") + '</text>' +
      '</g></svg>';
  }

  IB.registerTopic({
    id: "D3.3",
    slug: "d3-3",
    theme: "D",
    level: 3,
    ahlOnly: false,
    title: L("Homeostasis", "恒常性", "體內平衡"),
    guidingQuestions: [
      L("How are constant internal conditions maintained in humans?",
        "ヒトの体内環境はどのように一定に保たれているか。",
        "人體如何維持恆定的體內環境？"),
      L("What are the benefits to organisms of maintaining constant internal conditions?",
        "一定の体内環境を保つことは生物にどのような利点をもたらすか。",
        "維持恆定體內環境對生物有甚麼益處？")
    ],
    summary: L(
      "Homeostasis keeps internal variables such as core body temperature, blood glucose, blood pH and blood osmolarity within narrow preset limits around a set point via negative feedback loops—protecting enzyme activity, membrane integrity and cell survival. At SL you trace pancreatic insulin and glucagon regulation, Type 1 versus Type 2 diabetes, and hypothalamic–pituitary–thyroxin thermoregulation including vasoconstriction, vasodilation, sweating, shivering and brown adipose tissue. At HL you explore kidney ultrafiltration, PCT selective reabsorption, the loop of Henle's medullary osmotic gradient, ADH-regulated collecting ducts, and how vasoconstriction and vasodilation redistribute blood across skeletal muscle, gut, brain and kidneys during sleep, rest and vigorous activity.",
      "恒常性 (homeostasis) は、負のフィードバックによって深部体温・血糖値・血液pH・血液浸透圧を基準値の狭い範囲内に保ち、酵素活性や細胞膜の安定性、細胞の生存を守ります。SLでは膵臓のインスリンとグルカゴンによる血糖調節、1型と2型糖尿病、視床下部・脳下垂体・チロキシンおよび血管収縮・拡張・発汗・ふるえ・褐色脂肪組織を含む体温調節を学びます。HLではさらに、腎臓の限外ろ過、近位尿細管での選択的再吸収、ヘンレループの浸透圧勾配、ADHとアクアポリンによる集合管の浸透圧調節、睡眠・安静・激しい運動時における骨格筋・消化管・脳・腎臓への血流再配分を理解します。",
      "體內平衡 (homeostasis) 透過負反饋迴路，把核心體溫、血糖、血液 pH 與血液滲透壓維持在設定點附近的狹窄範圍內，保護酶活性、細胞膜完整性及器官存活。SL 涵蓋胰島素與胰高血糖素對血糖的調控、1 型與 2 型糖尿病，以及下丘腦–垂體–甲狀腺素體溫調節（包括血管收縮、舒張、出汗、顫抖與褐色脂肪組織）。HL 深入探究腎臟超濾、近曲小管選擇性重吸收、亨利氏套髓質滲透梯度、ADH 與水通道蛋白調控，以及睡眠、靜息與劇烈活動時骨骼肌、腸道、腦部與腎臟的血流重新分配。"
    ),

    sections: [
      {
        ref: "D3.3.1–2",
        ahl: false,
        heading: L("Homeostasis and negative feedback loops", "恒常性と負のフィードバック調節", "體內平衡與負反饋迴路"),
        body: L(
          "<p><strong>Homeostasis (D3.3.1)</strong> is the maintenance of the internal environment of an organism within narrow preset limits around a <strong>set point</strong>—even when external conditions or metabolic activity fluctuate sharply. Key human regulated variables include core body temperature (~37 °C), blood glucose (~4–6 mmol dm<sup>−3</sup>), blood pH (~7.35–7.45) and blood osmolarity (~285–300 mOsm L<sup>−1</sup>).</p>" +
          "<p><strong>Benefits of homeostasis:</strong> keeps enzymes near their optimal temperature and pH so metabolic pathways run reliably without protein denaturation (C1.1), prevents osmotic lysis or crenation of cells (D2.3), and guarantees uninterrupted ATP and glucose delivery to vital organs such as the brain.</p>" +
          "<p><strong>Negative feedback loops (D3.3.2):</strong> Homeostatic systems operate via <strong>negative feedback</strong>, in which any deviation from the set point triggers a corrective response that reverses the change:</p>" +
          "<ol>" +
          "<li><strong>Stimulus:</strong> a monitored internal variable rises above or falls below its set point.</li>" +
          "<li><strong>Receptor (sensor):</strong> specialised cells detect the deviation.</li>" +
          "<li><strong>Control centre:</strong> integrates signals (e.g. hypothalamus, pancreas, brainstem) and signals effectors via nerves or hormones.</li>" +
          "<li><strong>Effector &amp; response:</strong> muscles or glands counteract and reverse the deviation until the variable returns near the set point (and the corrective signal diminishes).</li>" +
          "</ol>" +
          "<p>By contrast, <strong>positive feedback</strong> amplifies a change further away from the starting state until an endpoint completes (for example, oxytocin in childbirth or ethylene in fruit ripening).</p>",
          "<p><strong>恒常性 (homeostasis, D3.3.1)</strong> とは、外部環境や運動量が変化しても、体内の内部環境を<strong>基準値 (set point)</strong> のまわりの狭い範囲内に保つ仕組みです。代表例は深部体温（約37 °C）、血糖値（約4〜6 mmol dm<sup>−3</sup>）、血液pH（7.35〜7.45）、血液浸透圧（285〜300 mOsm L<sup>−1</sup>）です。</p>" +
          "<p><strong>恒常性の利点：</strong>酵素を至適温度・至適pH付近に保って変性を防ぎ、細胞の浸透圧による破壊や収縮を防ぎ、脳などの重要器官へ安定したエネルギー供給を可能にします。</p>" +
          "<p><strong>負のフィードバック (negative feedback, D3.3.2)：</strong>基準値からのずれを感知すると、それを打ち消す方向（元に戻す方向）に反応が働く調節機構です（刺激 → 受容器 → 統合中枢 → 効果器 → 基準値への復帰）。一方、<strong>正のフィードバック</strong>は出産時のオキシトシンのように変化を増幅させて完結させます。</p>",
          "<p><strong>體內平衡 (homeostasis, D3.3.1)</strong> 是指即使外在環境或代謝活動劇烈波動，生物仍能將體內環境維持在<strong>設定點 (set point)</strong> 附近的狹窄預設範圍內。人體主要調節變量包括核心體溫（約 37 °C）、血糖（約 4–6 mmol dm<sup>−3</sup>）、血液 pH（約 7.35–7.45）及血液滲透壓（約 285–300 mOsm L<sup>−1</sup>）。</p>" +
          "<p><strong>益處：</strong>使酶維持在最適溫度與 pH 下催化反應並避免變性（C1.1）、防止細胞滲透裂解或皺縮（D2.3），並確保腦部等重要器官獲持續穩定的燃料供應。</p>" +
          "<p><strong>負反饋迴路 (negative feedback loops, D3.3.2)：</strong>當變量偏離設定點時，<strong>感受器</strong>偵測偏差並通知<strong>控制中心</strong>，後者經神經或激素驅動<strong>效應器</strong>作出逆轉偏差的反應，使條件回到設定點附近（此時矯正訊號隨之減弱）。相反，<strong>正反饋</strong>會把變化推離起點直至事件完成（如分娩時的催產素）。</p>"
        )
      },
      {
        ref: "D3.3.3–4",
        ahl: false,
        heading: L("Blood glucose regulation and Type 1 vs Type 2 diabetes", "血糖値の調節および1型・2型糖尿病", "血糖調節與 1 型及 2 型糖尿病"),
        body: L(
          "<p><strong>Hormonal regulation of blood glucose (D3.3.3):</strong> Endocrine clusters in the pancreas—the <strong>islets of Langerhans</strong>—monitor blood glucose directly and secrete two antagonistic protein hormones:</p>" +
          "<ul>" +
          "<li><strong>When blood glucose rises (after a meal):</strong> pancreatic <strong>β (beta) cells</strong> secrete <strong>insulin</strong> into the blood. Insulin binds receptors on liver, skeletal muscle and adipose cells, triggering vesicle fusion that inserts <strong>GLUT4</strong> glucose transporters into muscle/adipose membranes (C2.1.11) and activating enzymes for <strong>glycogenesis</strong> (converting glucose → stored glycogen) and increased cellular respiration. Blood glucose falls back to ~5 mmol dm<sup>−3</sup>.</li>" +
          "<li><strong>When blood glucose falls (fasting or exercise):</strong> pancreatic <strong>α (alpha) cells</strong> secrete <strong>glucagon</strong>. Glucagon binds liver cell (hepatocyte) receptors, stimulating <strong>glycogenolysis</strong> (breaking glycogen → glucose) and <strong>gluconeogenesis</strong> (making glucose from amino acids/glycerol), releasing glucose into blood so levels rise back toward ~5 mmol dm<sup>−3</sup>.</li>" +
          "</ul>" +
          glucoseCurveSvg("en") +
          "<p><strong>Type 1 vs Type 2 diabetes (D3.3.4):</strong> Both disorders cause chronic <strong>hyperglycaemia</strong> (high blood glucose), leading to <strong>glycosuria</strong> (glucose spilling into urine once kidney reabsorption is overwhelmed), osmotic water loss, excessive thirst and fatigue—but their physiological causes and treatments differ:</p>" +
          "<table>" +
          "<tr><th>Feature</th><th>Type 1 diabetes</th><th>Type 2 diabetes</th></tr>" +
          "<tr><td><strong>Physiological cause</strong></td><td><strong>Autoimmune destruction of pancreatic β cells</strong> → body produces little or no insulin</td><td><strong>Insulin resistance</strong> in target liver, muscle and adipose cells (often linked to obesity, inactivity and genetics; later β-cell fatigue)</td></tr>" +
          "<tr><td><strong>Typical onset</strong></td><td>Usually childhood or young adulthood</td><td>Typically adult onset (increasingly seen earlier)</td></tr>" +
          "<tr><td><strong>Management / treatment</strong></td><td>Regular <strong>insulin injections or insulin pump</strong> matched to diet and blood glucose monitoring</td><td><strong>Low-glycaemic diet</strong>, regular <strong>exercise</strong>, weight loss, and medications improving insulin sensitivity (insulin only if severe)</td></tr>" +
          "</table>",
          "<p><strong>血糖値のホルモン調節 (D3.3.3)：</strong>膵臓の<strong>ランゲルハンス島 (islets of Langerhans)</strong> が血糖値を直接感知し、互いに逆向きに働く2つのホルモンを分泌します。</p>" +
          "<ul>" +
          "<li><strong>血糖値が上昇したとき（食後など）：</strong><strong>β細胞</strong>が<strong>インスリン (insulin)</strong> を分泌します。インスリンは肝臓・骨格筋・脂肪細胞の受容体に結合し、筋・脂肪細胞膜への <strong>GLUT4</strong> 輸送体の挿入を促してグルコースの取り込みを増やし、さらに<strong>グリコーゲン合成 (glycogenesis)</strong> と細胞呼吸を促進して血糖値を約 5 mmol dm<sup>−3</sup> へ下げます。</li>" +
          "<li><strong>血糖値が低下したとき（空腹・運動時）：</strong><strong>α細胞</strong>が<strong>グルカゴン (glucagon)</strong> を分泌します。グルカゴンは主に肝細胞に働き、<strong>グリコーゲン分解 (glycogenolysis)</strong> と<strong>糖新生 (gluconeogenesis)</strong> を促して血中へグルコースを放出させ、血糖値を回復させます。</li>" +
          "</ul>" +
          glucoseCurveSvg("ja") +
          "<p><strong>1型糖尿病と2型糖尿病 (D3.3.4)：</strong>どちらも慢性の高血糖と尿糖・多尿・強い口渇・疲労を引き起こしますが、原因と治療が異なります。</p>" +
          "<table>" +
          "<tr><th>比較</th><th>1型糖尿病</th><th>2型糖尿病</th></tr>" +
          "<tr><td><strong>原因</strong></td><td>自己免疫による膵臓 <strong>β細胞の破壊</strong> → インスリン分泌の欠乏</td><td>標的細胞（筋・肝・脂肪）の <strong>インスリン抵抗性</strong>（受容体応答の低下；肥満・運動不足・遺伝が関与）</td></tr>" +
          "<tr><td><strong>主な管理・治療</strong></td><td>血糖測定に合わせた定期的な <strong>インスリン注射・ポンプ</strong></td><td><strong>食事療法・定期的運動・体重管理</strong>および経口薬等</td></tr>" +
          "</table>",
          "<p><strong>血糖的激素調控 (D3.3.3)：</strong>胰腺內的<strong>胰島 (islets of Langerhans)</strong> 直接監測血糖濃度，並分泌兩種作用相反的蛋白質激素：</p>" +
          "<ul>" +
          "<li><strong>血糖升高時（餐後）：</strong>胰腺 <strong>β 細胞</strong>分泌<strong>胰島素 (insulin)</strong>，結合肝臟、骨骼肌與脂肪細胞受體，促使肌肉與脂肪細胞膜嵌入更多 <strong>GLUT4</strong> 葡萄糖轉運體（C2.1.11），並激活<strong>糖原合成 (glycogenesis)</strong> 與細胞呼吸，使血糖回落至約 5 mmol dm<sup>−3</sup>。</li>" +
          "<li><strong>血糖下降時（禁食或運動時）：</strong>胰腺 <strong>α 細胞</strong>分泌<strong>胰高血糖素 (glucagon)</strong>，結合肝細胞受體，刺激<strong>糖原分解 (glycogenolysis)</strong> 及<strong>糖異生 (gluconeogenesis)</strong>，把葡萄糖釋放入血液回升血糖。</li>" +
          "</ul>" +
          glucoseCurveSvg("zh") +
          "<p><strong>1 型與 2 型糖尿病的比較 (D3.3.4)：</strong>兩者均引致長期高血糖及尿糖（超過腎小管重吸收極限）、口渴與疲倦，但病因與治療方法不同：</p>" +
          "<table>" +
          "<tr><th>特徵</th><th>1 型糖尿病</th><th>2 型糖尿病</th></tr>" +
          "<tr><td><strong>生理成因</strong></td><td><strong>自身免疫破壞胰腺 β 細胞</strong> → 幾乎無法分泌胰島素</td><td>靶細胞對胰島素產生<strong>胰島素抗性</strong>（常與肥胖、缺乏運動及遺傳有關）</td></tr>" +
          "<tr><td><strong>控制／治療方法</strong></td><td>配合飲食與血糖監測定期<strong>注射胰島素</strong>或使用胰島素泵</td><td>低升糖<strong>飲食調整</strong>、規律<strong>運動</strong>、減重及口服藥物（嚴重時才用胰島素）</td></tr>" +
          "</table>"
        )
      },
      {
        ref: "D3.3.5–6",
        ahl: false,
        heading: L("Thermoregulation and human cold vs heat mechanisms", "体温調節とヒトの寒冷・暑熱応答機構", "體溫調節與人體禦寒及散熱機制"),
        body: L(
          "<p>Birds and mammals are <strong>endotherms</strong> (thermoregulators) that generate internal metabolic heat and maintain stable core body temperature (~37 °C in humans) via negative feedback (<strong>D3.3.5</strong>):</p>" +
          "<ul>" +
          "<li><strong>Receptors:</strong> <strong>peripheral thermoreceptors</strong> in the skin detect external air/water temperature changes early; <strong>central thermoreceptors</strong> in the <strong>hypothalamus</strong> monitor core blood temperature directly.</li>" +
          "<li><strong>Control centre &amp; endocrine axis:</strong> the <strong>hypothalamus</strong> integrates input and directs autonomic nerves plus the <strong>anterior pituitary (TSH) → thyroid gland → thyroxin</strong>, which raises basal metabolic rate and heat output across tissues during prolonged cold.</li>" +
          "</ul>" +
          "<p><strong>Human responses to cold vs heat (D3.3.6):</strong></p>" +
          "<table>" +
          "<tr><th>Condition</th><th>Mechanism</th><th>How it restores ~37 °C core temperature</th></tr>" +
          "<tr><td rowspan=\"5\"><strong>Cold stress</strong></td><td><strong>Vasoconstriction</strong> of skin arterioles</td><td>Circular smooth muscle contracts, reducing blood flow through surface capillaries so less heat is lost by radiation/conduction</td></tr>" +
          "<tr><td><strong>Shivering</strong></td><td>Hypothalamus triggers rapid involuntary skeletal muscle contractions; ATP hydrolysis dissipates heat</td></tr>" +
          "<tr><td><strong>Uncoupled respiration</strong> in <strong>brown adipose tissue (BAT)</strong></td><td>Mitochondrial inner membrane proton leak bypasses ATP synthase so fatty acid oxidation energy is released directly as heat (non-shivering thermogenesis)</td></tr>" +
          "<tr><td><strong>Hair erection (piloerection)</strong></td><td>Arrector pili muscles contract; traps an insulating layer of warm air in furry mammals (vestigial goosebumps in humans)</td></tr>" +
          "<tr><td><strong>Behavioural</strong></td><td>Putting on insulating clothing, curling up (lowering exposed SA), moving into warm shelter</td></tr>" +
          "<tr><td rowspan=\"3\"><strong>Heat stress</strong></td><td><strong>Vasodilation</strong> of skin arterioles</td><td>Smooth muscle relaxes, bringing more warm blood near skin surface to increase heat loss by radiation and conduction</td></tr>" +
          "<tr><td><strong>Sweating</strong></td><td>Sweat glands secrete water onto skin; evaporation absorbs the <strong>latent heat of vaporisation</strong> from skin and blood</td></tr>" +
          "<tr><td><strong>Behavioural</strong></td><td>Seeking shade, removing extra clothing, spreading limbs, reducing vigorous muscle activity</td></tr>" +
          "</table>" +
          "<p>Use Tab 1 of the interactive below to test blood glucose meals/fasting, Type 1 vs Type 2 responses, and hypothalamic thermoregulation effectors.</p>",
          "<p>鳥類と哺乳類は体内代謝で熱を生む<strong>内温動物 (endotherms)</strong> であり、負のフィードバックで深部体温を一定（ヒトは約37 °C）に保ちます（<strong>D3.3.5</strong>）。</p>" +
          "<ul>" +
          "<li><strong>受容器と中枢：</strong>皮膚の<strong>末梢温度受容器</strong>が外気温の変化を、<strong>視床下部</strong>の<strong>中枢温度受容器</strong>が血液の深部体温を監視します。視床下部は自律神経に加え、脳下垂体前葉 (TSH) → 甲状腺 → <strong>チロキシン (thyroxin)</strong> を介して基礎代謝率と熱産生を高めます。</li>" +
          "</ul>" +
          "<p><strong>寒冷・暑熱に対するヒトの応答 (D3.3.6)：</strong></p>" +
          "<table>" +
          "<tr><th>環境</th><th>調節機構</th><th>体温回復の仕組み</th></tr>" +
          "<tr><td rowspan=\"5\"><strong>寒冷時</strong></td><td>皮膚細動脈の<strong>血管収縮 (vasoconstriction)</strong></td><td>皮膚表面の毛細血管への血流を減らし、放射・伝導による熱放散を抑える</td></tr>" +
          "<tr><td><strong>ふるえ (shivering)</strong></td><td>骨格筋の不随意で小刻みな収縮によりATP消費から熱を発生する</td></tr>" +
          "<tr><td><strong>褐色脂肪組織 (brown adipose tissue)</strong> での<strong>脱共役呼吸</strong></td><td>ミトコンドリア内膜のプロトン漏れによりATP合成をバイパスし、酸化エネルギーを直接熱として放出する</td></tr>" +
          "<tr><td><strong>立毛 (hair erection)</strong></td><td>立毛筋収縮により体毛の間に断熱空気層を作る（ヒトでは鳥肌として痕跡的）</td></tr>" +
          "<tr><td><strong>行動性体温調節</strong></td><td>着衣、体を丸める、暖かい場所への移動</td></tr>" +
          "<tr><td rowspan=\"3\"><strong>暑熱時</strong></td><td>皮膚細動脈の<strong>血管拡張 (vasodilation)</strong></td><td>皮膚表面へ多くの温かい血液を流し、放射・伝導による放熱を増やす</td></tr>" +
          "<tr><td><strong>発汗 (sweating)</strong></td><td>汗腺から出た汗が蒸発するとき皮膚から<strong>気化熱（蒸発潜熱）</strong>を奪う</td></tr>" +
          "<tr><td><strong>行動性体温調節</strong></td><td>日陰への移動、脱衣、活動の抑制</td></tr>" +
          "</table>" +
          "<p>下のインタラクティブ（タブ1）で食後・空腹の血糖調節や糖尿病、および体温調節の反応を試してみましょう。</p>",
          "<p>鳥類與哺乳動物為<strong>內溫動物 (endotherms)</strong>，透過負反饋把核心體溫維持恆定（人類約 37 °C）（<strong>D3.3.5</strong>）：皮膚的<strong>外周溫度感受器</strong>感應外界溫度，而<strong>下丘腦的中樞溫度感受器</strong>監測核心血溫；下丘腦整合訊號後透過自主神經及垂體前葉 (TSH) → 甲狀腺 → <strong>甲狀腺素 (thyroxin)</strong> 提高基礎代謝率與產熱。</p>" +
          "<p><strong>人類面對寒冷與炎熱的反應 (D3.3.6)：</strong></p>" +
          "<table>" +
          "<tr><th>情況</th><th>調節機制</th><th>如何恢復約 37 °C 核心體溫</th></tr>" +
          "<tr><td rowspan=\"5\"><strong>寒冷刺激</strong></td><td>皮膚小動脈<strong>血管收縮 (vasoconstriction)</strong></td><td>平滑肌收縮減少流經皮表微血管的血量，降低輻射與傳導散熱</td></tr>" +
          "<tr><td><strong>顫抖 (shivering)</strong></td><td>骨骼肌快速非隨意收縮，水解 ATP 產生大量熱能</td></tr>" +
          "<tr><td><strong>褐色脂肪組織 (BAT)</strong> 中的<strong>解偶聯呼吸</strong></td><td>線粒體內膜讓質子繞過 ATP 合酶漏回，把脂肪酸氧化的能量直接以熱能釋放</td></tr>" +
          "<tr><td><strong>豎毛反應 (hair erection)</strong></td><td>豎毛肌收縮在毛髮間困住絕熱空氣層（人類僅殘留雞皮疙瘩）</td></tr>" +
          "<tr><td><strong>行為調節</strong></td><td>增添衣物、蜷縮減少表面積、尋找溫暖遮蔽處</td></tr>" +
          "<tr><td rowspan=\"3\"><strong>炎熱刺激</strong></td><td>皮膚小動脈<strong>血管舒張 (vasodilation)</strong></td><td>更多血液流至皮表微血管，加快輻射與傳導散熱</td></tr>" +
          "<tr><td><strong>出汗 (sweating)</strong></td><td>汗液在皮表蒸發吸收<strong>汽化潛熱</strong>，有效降溫</td></tr>" +
          "<tr><td><strong>行為調節</strong></td><td>移往陰涼處、減少衣物、減少劇烈活動</td></tr>" +
          "</table>" +
          "<p>使用下方互動工具的分頁 1 模擬餐後與禁食血糖、1 型與 2 型糖尿病及體溫調節反應。</p>"
        ),
        widget: "homeostasis-control",
        widgetOptions: { tab: 0 },
        deeperTitle: L("Go deeper: uncoupled respiration in brown adipose tissue & feedback summary", "もっと深く: 褐色脂肪組織の脱共役呼吸とフィードバック一覧", "深入探討：褐色脂肪解偶聯呼吸與負反饋總結"),
        deeper: L(
          "<p><strong>How brown adipose tissue (BAT) generates heat without shivering:</strong> In ordinary mitochondria (C1.2), electron transport pumps H<sup>+</sup> ions across the inner membrane, and H<sup>+</sup> flows back through ATP synthase to phosphorylate ADP into ATP. In <strong>brown adipose tissue</strong> (abundant in human newborns and active in adults during cold exposure), specialised mitochondrial uncoupling channels allow H<sup>+</sup> to flow back down the electrochemical gradient <em>without passing through ATP synthase</em>. Instead of storing energy in ATP, all of the free energy from lipid oxidation is dissipated directly as <strong>thermal energy (heat)</strong>.</p>" +
          "<table>" +
          "<tr><th>Homeostatic system</th><th>Sensors</th><th>Control centre</th><th>Hormone / effector</th></tr>" +
          "<tr><td><strong>High blood glucose</strong></td><td>Pancreatic β cells</td><td>Islets of Langerhans</td><td>Insulin → GLUT4 uptake, glycogenesis</td></tr>" +
          "<tr><td><strong>Low blood glucose</strong></td><td>Pancreatic α cells</td><td>Islets of Langerhans</td><td>Glucagon → liver glycogenolysis, gluconeogenesis</td></tr>" +
          "<tr><td><strong>Low core temp</strong></td><td>Skin &amp; hypothalamic thermoreceptors</td><td>Hypothalamus</td><td>Vasoconstriction, shivering, BAT uncoupled respiration, thyroxin</td></tr>" +
          "<tr><td><strong>High core temp</strong></td><td>Skin &amp; hypothalamic thermoreceptors</td><td>Hypothalamus</td><td>Vasodilation, sweating (latent heat evaporation)</td></tr>" +
          "</table>",
          "<p><strong>褐色脂肪組織 (BAT) がふるえなしで熱を作る仕組み：</strong>通常のミトコンドリアでは電子伝達系がH<sup>+</sup>を膜間腔へ送り、ATP合成酵素を通る流れでATPが作られます。しかし新生児に多く成人にも存在する<strong>褐色脂肪組織</strong>では、内膜の特別な脱共役経路を通ってH<sup>+</sup>がATP合成酵素を迂回して戻るため、ATPを作らず脂質酸化のエネルギーが直接<strong>熱エネルギー</strong>として放出されます（非ふるえ熱産生）。</p>" +
          "<table>" +
          "<tr><th>恒常性システム</th><th>受容器</th><th>統合中枢</th><th>ホルモン・効果器</th></tr>" +
          "<tr><td><strong>高血糖</strong></td><td>膵臓 β細胞</td><td>ランゲルハンス島</td><td>インスリン → GLUT4増加・グリコーゲン合成</td></tr>" +
          "<tr><td><strong>低血糖</strong></td><td>膵臓 α細胞</td><td>ランゲルハンス島</td><td>グルカゴン → 肝グリコーゲン分解・糖新生</td></tr>" +
          "<tr><td><strong>体温低下</strong></td><td>皮膚・視床下部温度受容器</td><td>視床下部</td><td>血管収縮・ふるえ・BAT脱共役呼吸・チロキシン</td></tr>" +
          "<tr><td><strong>体温上昇</strong></td><td>皮膚・視床下部温度受容器</td><td>視床下部</td><td>血管拡張・発汗（気化熱）</td></tr>" +
          "</table>",
          "<p><strong>褐色脂肪組織 (BAT) 如何無須顫抖便產生熱量？</strong>在一般線粒體中，電子傳遞鏈泵出 H<sup>+</sup> 建立質子梯度並經 ATP 合酶驅動 ATP 合成 (C1.2)。但在嬰兒及受寒成人的<strong>褐色脂肪組織</strong>中，線粒體內膜含特殊解偶聯通道讓 H<sup>+</sup> 繞過 ATP 合酶直接流回基質，使脂肪酸氧化釋放的自由能全部直接轉化為<strong>熱能</strong>（非顫抖產熱）。</p>" +
          "<table>" +
          "<tr><th>平衡系統</th><th>感受器</th><th>控制中心</th><th>激素／效應器</th></tr>" +
          "<tr><td><strong>高血糖</strong></td><td>胰腺 β 細胞</td><td>胰島</td><td>胰島素 → GLUT4 攝取、糖原合成</td></tr>" +
          "<tr><td><strong>低血糖</strong></td><td>胰腺 α 細胞</td><td>胰島</td><td>胰高血糖素 → 肝糖原分解、糖異生</td></tr>" +
          "<tr><td><strong>低體溫</strong></td><td>皮膚與下丘腦溫度感受器</td><td>下丘腦</td><td>血管收縮、顫抖、BAT 解偶聯呼吸、甲狀腺素</td></tr>" +
          "<tr><td><strong>高體溫</strong></td><td>皮膚與下丘腦溫度感受器</td><td>下丘腦</td><td>血管舒張、出汗（蒸發汽化潛熱）</td></tr>" +
          "</table>"
        ),
        examTip: L(
          "Remember that skin arterioles—not capillaries—vasoconstrict and vasodilate using smooth muscle in their walls. Also explain that sweating cools because evaporation absorbs latent heat.",
          "血管収縮・拡張するのは毛細血管ではなく壁に平滑筋をもつ「皮膚の細動脈 (arterioles)」です。発汗による冷却では「気化熱の吸収」を必ず書きましょう。",
          "緊記是皮膚「小動脈 (arterioles)」平滑肌收縮或舒張，而非微血管！解釋出汗散熱時須指出蒸發吸收汽化潛熱。"
        )
      },
      {
        ref: "D3.3.7–8",
        ahl: true,
        heading: L("The kidney, ultrafiltration and PCT selective reabsorption", "腎臓の働き：限外ろ過と近位尿細管での選択的再吸収", "腎臟功能：超濾與近曲小管的選擇性重吸收"),
        body: L(
          "<p>The mammalian <strong>kidney</strong> carries out two essential functions (<strong>D3.3.7</strong>): <strong>excretion</strong> (removing nitrogenous wastes such as <strong>urea</strong> and metabolic toxins) and <strong>osmoregulation</strong> (maintaining blood solute concentration within ~285–300 <strong>mOsm L<sup>−1</sup></strong>, or ~0.30 <strong>Osm L<sup>−1</sup></strong>—measured in <strong>osmoles per litre</strong>). Each kidney contains ~1 million functional filtering units called <strong>nephrons</strong> (Bowman's capsule, proximal convoluted tubule [PCT], loop of Henle, distal convoluted tubule [DCT], and collecting duct).</p>" +
          "<p><strong>1. Ultrafiltration in the glomerulus &amp; Bowman's capsule (D3.3.8):</strong></p>" +
          "<ul>" +
          "<li>Blood enters the knotted capillary bed (<strong>glomerulus</strong>) via a <strong>wider afferent arteriole</strong> and exits via a <strong>narrower efferent arteriole</strong>, generating high hydrostatic pressure.</li>" +
          "<li>This pressure forces water and small dissolved molecules (glucose, amino acids, urea, Na<sup>+</sup>/Cl<sup>−</sup> ions) across three filter layers into <strong>Bowman's capsule</strong>: (1) <strong>fenestrated capillary endothelium</strong> (pores block blood cells), (2) the <strong>basement membrane</strong> (main molecular size/charge barrier), and (3) filtration slits between <strong>podocyte</strong> foot processes.</li>" +
          "<li><strong>Retained in blood:</strong> red and white blood cells, platelets and large <strong>plasma proteins</strong> (such as albumin) are too large to cross the basement membrane and stay in blood leaving via the efferent arteriole.</li>" +
          "</ul>" +
          "<p><strong>2. Selective reabsorption in the proximal convoluted tubule — PCT (D3.3.8):</strong></p>" +
          "<ul>" +
          "<li>PCT epithelial cells have dense apical <strong>microvilli</strong> (huge surface area) and numerous <strong>mitochondria</strong> supplying ATP.</li>" +
          "<li><strong>100% of glucose and amino acids</strong> are reabsorbed back into peritubular capillaries via <strong>active Na<sup>+</sup> co-transport</strong> (driven by basolateral Na<sup>+</sup>/K<sup>+</sup> pumps).</li>" +
          "<li>Active ion reabsorption lowers filtrate solute concentration, so most water follows passively out of the PCT by <strong>osmosis</strong>, leaving urea behind at rising concentration.</li>" +
          "</ul>" +
          nephronSvg("en"),
          "<p>哺乳類の<strong>腎臓 (kidney)</strong> は<strong>排出</strong>（尿素などの窒素老廃物の除去）と<strong>浸透圧調節 (osmoregulation)</strong>（血液浸透圧を約 285〜300 <strong>mOsm L<sup>−1</sup></strong>、すなわち 0.30 <strong>Osm L<sup>−1</sup></strong> に保つ；単位は<strong>オスモル毎リットル</strong>）を担い、約100万個の<strong>ネフロン</strong>からなります（<strong>D3.3.7</strong>）。</p>" +
          "<p><strong>1. 糸球体とボーマン嚢での限外ろ過 (ultrafiltration, D3.3.8)：</strong>太い輸入細動脈と細い輸出細動脈の径の差によって高いろ過圧が生じ、水・グルコース・アミノ酸・尿素・イオンなどの低分子が、有窓毛細血管・<strong>基底膜</strong>・<strong>タコ足細胞 (podocytes)</strong> のスリットを通ってボーマン嚢へ押し出されます。赤血球や大きな<strong>血漿タンパク質</strong>は血中に残ります。</p>" +
          "<p><strong>2. 近位尿細管 (PCT) での選択的再吸収 (selective reabsorption, D3.3.8)：</strong>微絨毛と豊富なミトコンドリアをもつPCT細胞は、ATPを使う <strong>Na<sup>+</sup>共輸送</strong>によって<strong>グルコースとアミノ酸を100%再吸収</strong>し、それに続いて浸透により多量の水も再吸収するため、尿素濃度は上昇します。</p>" +
          nephronSvg("ja"),
          "<p>哺乳類的<strong>腎臟 (kidney)</strong> 執行兩大功能（<strong>D3.3.7</strong>）：<strong>排泄</strong>（清除<strong>尿素</strong>及代謝毒素）及<strong>滲透調節</strong>（維持血液滲透壓約 285–300 <strong>mOsm L<sup>−1</sup></strong> 或 ~0.30 <strong>Osm L<sup>−1</sup></strong>，單位為<strong>滲透摩爾每升</strong>）。每個腎臟約有一百萬個功能單位——<strong>腎元 (nephron)</strong>。</p>" +
          "<p><strong>1. 腎小球與鮑氏囊的超濾 (ultrafiltration, D3.3.8)：</strong>入球小動脈比出球小動脈更寬，在腎小球形成高靜水壓，把水及小分子（葡萄糖、氨基酸、尿素、離子）推過有孔微血管內皮、<strong>基底膜</strong>（主要過濾屏障）與<strong>足細胞 (podocytes)</strong> 濾縫進入鮑氏囊；血細胞及大分子<strong>血漿蛋白</strong>則留在血液中。</p>" +
          "<p><strong>2. 近曲小管 (PCT) 的選擇性重吸收 (selective reabsorption, D3.3.8)：</strong>PCT 細胞具密集<strong>微絨毛</strong>與大量<strong>線粒體</strong>供應 ATP，藉<strong>主動 Na<sup>+</sup> 協同運輸</strong>重吸收 <strong>100% 葡萄糖與氨基酸</strong>及大部分離子，水分隨即藉<strong>滲透</strong>跟隨回流血液，令留下的尿素濃度升高。</p>" +
          nephronSvg("zh")
        )
      },
      {
        ref: "D3.3.9–10",
        ahl: true,
        heading: L("Loop of Henle, collecting ducts and ADH osmoregulation", "ヘンレループ・集合管とADHによる浸透圧調節", "亨利氏套、集尿管與 ADH 滲透調節"),
        body: L(
          "<p><strong>Role of the loop of Henle (D3.3.9):</strong> After the PCT, filtrate (~300 mOsm L<sup>−1</sup>, isotonic with blood) enters the hairpin <strong>loop of Henle</strong> dipping into the <strong>kidney medulla</strong>. Its two parallel limbs have opposite membrane properties that build a steep <strong>hypertonic solute gradient in the medulla</strong> (rising from ~300 mOsm L<sup>−1</sup> in the cortex to ~1200 mOsm L<sup>−1</sup> deep in the medulla):</p>" +
          "<ul>" +
          "<li><strong>Descending limb:</strong> <strong>permeable to water</strong>, impermeable to ions. As filtrate descends into the salty hypertonic medulla, water exits passively by <strong>osmosis</strong>, concentrating the filtrate up to ~1200 mOsm L<sup>−1</sup> at the bend.</li>" +
          "<li><strong>Ascending limb:</strong> <strong>impermeable to water</strong>; actively pumps <strong>Na<sup>+</sup> and Cl<sup>−</sup> ions out</strong> into the medullary tissue fluid. Pumping salt out without letting water follow both maintains the hypertonic medulla and leaves the filtrate dilute/hypotonic (~100 mOsm L<sup>−1</sup>) as it enters the DCT.</li>" +
          "</ul>" +
          "<p><strong>Osmoregulation in the collecting ducts &amp; ADH (D3.3.10):</strong> Final urine volume and concentration are controlled by negative feedback via <strong>antidiuretic hormone (ADH)</strong>:</p>" +
          "<ul>" +
          "<li><strong>When blood osmolarity rises (dehydration / sweating / salty meal):</strong> hypothalamic <strong>osmoreceptors</strong> detect higher solute concentration and stimulate the <strong>posterior pituitary</strong> to secrete <strong>ADH</strong> into the blood. ADH binds receptors on <strong>collecting duct</strong> (and late DCT) cells, causing vesicles carrying <strong>aquaporin</strong> water channels to fuse with the plasma membrane by <strong>exocytosis</strong>. Water flows passively by osmosis out of the collecting duct into the hypertonic medulla and back into blood—producing a <strong>small volume of concentrated (hypertonic) urine</strong> and lowering blood osmolarity back to ~300 mOsm L<sup>−1</sup>.</li>" +
          "<li><strong>When blood osmolarity falls (drinking excess water):</strong> osmoreceptors reduce ADH secretion; aquaporins are retrieved by endocytosis, leaving the collecting duct relatively impermeable to water—producing a <strong>large volume of dilute (hypotonic) urine</strong>.</li>" +
          "</ul>" +
          "<p>Use Tab 2 of the interactive below to vary hydration/ADH levels, inspect nephron osmolarity from cortex to medulla, and compare organ blood supply.</p>",
          "<p><strong>ヘンレループの役割 (D3.3.9)：</strong>血液と等張（約 300 mOsm L<sup>−1</sup>）のろ液が<strong>髄質</strong>へ深く潜る<strong>ヘンレループ</strong>に入ると、2つの脚の対照的な性質によって髄質組織液に急勾配の<strong>高張浸透圧勾配</strong>（皮質 ~300 → 髄質深部 ~1200 mOsm L<sup>−1</sup>）が作られます。</p>" +
          "<ul>" +
          "<li><strong>下行脚：</strong><strong>水を透し</strong>イオンを通さないため、高張な髄質へ浸透によって水が流出してろ液が濃縮されます。</li>" +
          "<li><strong>上行脚：</strong><strong>水を透さず</strong>、<strong>Na<sup>+</sup> と Cl<sup>−</sup> を能動的に髄質へ汲み出します</strong>。その結果、髄質は高張に保たれ、上行脚を出るろ液は低張（~100 mOsm L<sup>−1</sup>）になります。</li>" +
          "</ul>" +
          "<p><strong>集合管とADHによる浸透圧調節 (D3.3.10)：</strong>脱水や塩分摂取で血液浸透圧が上がると、視床下部の<strong>浸透圧受容器 (osmoreceptors)</strong> が感知し、<strong>脳下垂体後葉</strong>から<strong>抗利尿ホルモン (ADH)</strong> が分泌されます。ADHは<strong>集合管</strong>の細胞膜にエキソサイトーシスで<strong>アクアポリン (aquaporins)</strong>（水チャネル）を含む小胞を融合・挿入させ、高張な髄質へ水が浸透で再吸収されることで<strong>少量の濃い尿</strong>が作られます。水分過剰時はADH分泌が減り、アクアポリンが回収されて<strong>多量の薄い尿</strong>が排出されます。</p>" +
          "<p>下のインタラクティブ（タブ2）でADH濃度や水分状態を変え、ネフロン各部の浸透圧と尿の変化、および臓器血流の変化を操作してみましょう。</p>",
          "<p><strong>亨利氏套的作用 (D3.3.9)：</strong>離開近曲小管的濾液（約 300 mOsm L<sup>−1</sup>）進入深入<strong>腎髓質</strong>的<strong>亨利氏套</strong>。兩條平行的管支具備相反透性，共同在髓質建立陡峭的<strong>高滲溶質梯度</strong>（由皮質 ~300 遞增至髓質深處 ~1200 mOsm L<sup>−1</sup>）：</p>" +
          "<ul>" +
          "<li><strong>降支：</strong><strong>透水</strong>而不透離子；濾液向下進入高滲髓質時，水分藉<strong>滲透</strong>流出而使濾液濃縮。</li>" +
          "<li><strong>升支：</strong><strong>不透水</strong>，主動把 <strong>Na<sup>+</sup> 與 Cl<sup>−</sup> 泵出</strong>至髓質組織液，既維持髓質高滲梯度，亦令進入遠曲小管的濾液變為低滲（~100 mOsm L<sup>−1</sup>）。</li>" +
          "</ul>" +
          "<p><strong>集尿管與 ADH 滲透調節 (D3.3.10)：</strong>脫水令血液滲透壓上升時，下丘腦<strong>滲透壓感受器</strong>觸發<strong>垂體後葉</strong>分泌<strong>抗利尿激素 (ADH)</strong>，促使含<strong>水通道蛋白 (aquaporins)</strong> 的囊泡藉<strong>胞吐作用</strong>與<strong>集尿管</strong>細胞膜融合，水分順梯度滲透回高滲髓質與血液，排出<strong>少量高濃度尿液</strong>；飲水過多時 ADH 下降，水通道蛋白被內吞回收，排出<strong>大量稀釋尿液</strong>。</p>" +
          "<p>使用下方互動工具的分頁 2，調節 ADH 水平觀察腎元各段滲透壓變化及不同器官的血流分配。</p>"
        ),
        widget: "homeostasis-control",
        widgetOptions: { tab: 1 },
        deeperTitle: L("Go deeper: fluid composition & osmolarity along the nephron", "もっと深く: ネフロン各部位における体液成分と浸透圧の変化", "深入探討：腎元各段濾液成分與滲透壓變化"),
        deeper: L(
          "<table>" +
          "<tr><th>Location</th><th>Plasma proteins</th><th>Glucose / mmol dm<sup>−3</sup></th><th>Urea / mmol dm<sup>−3</sup></th><th>Osmolarity / mOsm L<sup>−1</sup></th></tr>" +
          "<tr><td><strong>Blood plasma (afferent arteriole)</strong></td><td>Present (~70 g dm<sup>−3</sup>)</td><td>5.0</td><td>5.0</td><td>300 (isotonic)</td></tr>" +
          "<tr><td><strong>Bowman's capsule (glomerular filtrate)</strong></td><td>Absent (0)</td><td>5.0</td><td>5.0</td><td>300</td></tr>" +
          "<tr><td><strong>End of PCT</strong></td><td>0</td><td>0 (100% reabsorbed)</td><td>~15 (water left)</td><td>300 (water followed solutes)</td></tr>" +
          "<tr><td><strong>Tip of loop of Henle</strong></td><td>0</td><td>0</td><td>High (~60+)</td><td>~1200 (hypertonic)</td></tr>" +
          "<tr><td><strong>End of ascending limb / DCT</strong></td><td>0</td><td>0</td><td>~60</td><td>~100 (hypotonic; Na<sup>+</sup>/Cl<sup>−</sup> pumped out)</td></tr>" +
          "<tr><td><strong>Collecting duct urine (high ADH)</strong></td><td>0</td><td>0</td><td>Very high (~300+)</td><td>Up to ~1200 (concentrated)</td></tr>" +
          "<tr><td><strong>Collecting duct urine (low ADH)</strong></td><td>0</td><td>0</td><td>Dilute (~30)</td><td>~60–100 (large dilute volume)</td></tr>" +
          "</table>",
          "<table>" +
          "<tr><th>部位</th><th>血漿タンパク質</th><th>グルコース / mmol dm<sup>−3</sup></th><th>尿素 / mmol dm<sup>−3</sup></th><th>浸透圧 / mOsm L<sup>−1</sup></th></tr>" +
          "<tr><td><strong>血漿（輸入細動脈）</strong></td><td>あり (~70 g dm<sup>−3</sup>)</td><td>5.0</td><td>5.0</td><td>300（等張）</td></tr>" +
          "<tr><td><strong>ボーマン嚢（原尿）</strong></td><td>なし (0)</td><td>5.0</td><td>5.0</td><td>300</td></tr>" +
          "<tr><td><strong>近位尿細管 (PCT) の終端</strong></td><td>0</td><td>0（100%再吸収）</td><td>約15（水の再吸収で濃縮）</td><td>300</td></tr>" +
          "<tr><td><strong>ヘンレループ最深部</strong></td><td>0</td><td>0</td><td>高い (~60+)</td><td>約1200（高張）</td></tr>" +
          "<tr><td><strong>上行脚終端・遠位尿細管</strong></td><td>0</td><td>0</td><td>約60</td><td>約100（低張：Na<sup>+</sup>/Cl<sup>−</sup> 排出）</td></tr>" +
          "<tr><td><strong>尿（高 ADH 時）</strong></td><td>0</td><td>0</td><td>極めて高い (~300+)</td><td>最大 ~1200（濃く少量）</td></tr>" +
          "<tr><td><strong>尿（低 ADH 時）</strong></td><td>0</td><td>0</td><td>薄い (~30)</td><td>約60〜100（薄く多量）</td></tr>" +
          "</table>",
          "<table>" +
          "<tr><th>位置</th><th>血漿蛋白</th><th>葡萄糖 / mmol dm<sup>−3</sup></th><th>尿素 / mmol dm<sup>−3</sup></th><th>滲透壓 / mOsm L<sup>−1</sup></th></tr>" +
          "<tr><td><strong>血漿（入球小動脈）</strong></td><td>存在 (~70 g dm<sup>−3</sup>)</td><td>5.0</td><td>5.0</td><td>300（等滲）</td></tr>" +
          "<tr><td><strong>鮑氏囊（腎小球濾液）</strong></td><td>缺乏 (0)</td><td>5.0</td><td>5.0</td><td>300</td></tr>" +
          "<tr><td><strong>近曲小管末端</strong></td><td>0</td><td>0（100% 重吸收）</td><td>~15（水分被吸收令尿素濃縮）</td><td>300</td></tr>" +
          "<tr><td><strong>亨利氏套底端轉折處</strong></td><td>0</td><td>0</td><td>高 (~60+)</td><td>~1200（高滲）</td></tr>" +
          "<tr><td><strong>升支末端／遠曲小管</strong></td><td>0</td><td>0</td><td>~60</td><td>~100（低滲：泵出 Na<sup>+</sup>/Cl<sup>−</sup>）</td></tr>" +
          "<tr><td><strong>終尿（高 ADH 脫水）</strong></td><td>0</td><td>0</td><td>極高 (~300+)</td><td>最高 ~1200（濃縮少量）</td></tr>" +
          "<tr><td><strong>終尿（低 ADH 水合過多）</strong></td><td>0</td><td>0</td><td>稀薄 (~30)</td><td>~60–100（稀釋大量）</td></tr>" +
          "</table>"
        ),
        examTip: L(
          "Always link ADH to insertion of aquaporin channels in collecting duct membranes and osmosis of water into the hypertonic medulla created by the loop of Henle.",
          "ADHの設問では「集合管細胞膜へのアクアポリン挿入」と「ヘンレループが作った高張髄質への浸透による水再吸収」を必ずセットで書きましょう。",
          "回答 ADH 題時，必須同時寫出「集尿管細胞膜嵌入水通道蛋白」及「水分藉滲透流入由亨利氏套建立的高滲髓質」。"
        )
      },
      {
        ref: "D3.3.11",
        ahl: true,
        heading: L("Changes in blood supply to organs across activity states", "活動状態に応じた各器官への血流配分の変化", "不同活動狀態下各器官的血液供應調節"),
        body: L(
          "<p>Total cardiac output (~5 L min<sup>−1</sup> at rest, rising up to ~20–25 L min<sup>−1</sup> during strenuous exercise) is dynamically redirected among organs by smooth muscle constriction (<strong>vasoconstriction</strong>) or relaxation (<strong>vasodilation</strong>) in organ <strong>arterioles</strong>. Compare blood distribution across four key organs during <strong>sleep</strong>, <strong>wakeful rest</strong> and <strong>vigorous physical activity</strong>:</p>" +
          "<ul>" +
          "<li><strong>Skeletal muscle:</strong> receives low blood flow during <strong>sleep</strong> (~15%) and <strong>wakeful rest</strong> (~20%, ~1000 mL min<sup>−1</sup>). During <strong>vigorous physical activity</strong>, local metabolic waste (CO<sub>2</sub>, adenosine, heat) and epinephrine cause dramatic <strong>vasodilation</strong> of muscle arterioles, surging blood flow up to ~75–85% of a much larger cardiac output (~16 000+ mL min<sup>−1</sup>) to supply O<sub>2</sub> and glucose and remove heat/lactate.</li>" +
          "<li><strong>Gut (digestive tract):</strong> receives abundant blood flow during <strong>sleep</strong> and <strong>wakeful rest</strong> (~25–30%, especially after meals for digestion and absorption). During <strong>vigorous activity</strong>, sympathetic stimulation causes arteriole <strong>vasoconstriction</strong>, diverting blood away from digestion to skeletal muscles.</li>" +
          "<li><strong>Kidneys:</strong> receive high steady flow during <strong>sleep</strong> and <strong>wakeful rest</strong> (~20–22%, ~1100 mL min<sup>−1</sup>) for continuous filtration. During <strong>vigorous activity</strong>, renal arteriole <strong>vasoconstriction</strong> reduces absolute blood flow (~600 mL min<sup>−1</sup>) to preserve arterial blood pressure and supply muscles.</li>" +
          "<li><strong>Brain:</strong> receives a <strong>remarkably constant absolute blood supply (~750 mL min<sup>−1</sup>)</strong> across <strong>sleep, wakeful rest and vigorous physical activity</strong>! Local autoregulation keeps neuronal O<sub>2</sub> and glucose supply uninterrupted—its <em>percentage</em> share only appears lower during exercise (~4% vs ~15% at rest) because total cardiac output quadruples.</li>" +
          "</ul>",
          "<p>心拍出量（安静時 約5 L min<sup>−1</sup>、激しい運動時は約20〜25 L min<sup>−1</sup>）は、各器官へ向かう<strong>細動脈 (arterioles)</strong> の<strong>血管収縮 (vasoconstriction)</strong> と<strong>血管拡張 (vasodilation)</strong> によって<strong>睡眠時・覚醒安静時・激しい身体活動時</strong>の需要に合わせて配分されます。</p>" +
          "<ul>" +
          "<li><strong>骨格筋：</strong>睡眠時・安静時は比較的少ない（約15〜20%）が、激しい活動時は局所の代謝産物とアドレナリンにより細動脈が大きく<strong>拡張</strong>し、総血流量の75〜85%（約16 000 mL min<sup>−1</sup>以上）が流れ込んで酸素とグルコースを供給します。</li>" +
          "<li><strong>消化管：</strong>睡眠時や安静時（特に食後）には消化・吸収のために豊富な血流があるが、激しい活動時は交感神経による<strong>血管収縮</strong>で血流が大きく減ります。</li>" +
          "<li><strong>腎臓：</strong>睡眠時・安静時はろ過のため高い血流（約1100 mL min<sup>−1</sup>）を保つが、激しい活動時は<strong>血管収縮</strong>によって一時的に血流を抑えます。</li>" +
          "<li><strong>脳：</strong><strong>睡眠時・安静時・激しい運動時のいずれでも絶対血流量（約750 mL min<sup>−1</sup>）が極めて一定</strong>に保たれます（運動時に割合%が下がって見えるのは、全体の心拍出量が約4倍に増えるためです）。</li>" +
          "</ul>",
          "<p>總心輸出量（靜息時約 5 L min<sup>−1</sup>，劇烈運動時升至約 20–25 L min<sup>−1</sup>）透過器官<strong>小動脈 (arterioles)</strong> 的<strong>血管收縮</strong>與<strong>血管舒張</strong>，在<strong>睡眠</strong>、<strong>清醒靜息</strong>及<strong>劇烈體力活動</strong>之間重新分配給四大重要器官：</p>" +
          "<ul>" +
          "<li><strong>骨骼肌：</strong>睡眠與靜息時供血較低（約 15–20%，~1000 mL min<sup>−1</sup>）；<strong>劇烈活動</strong>時，局部代謝產物與腎上腺素引發小動脈強烈<strong>血管舒張</strong>，血流急升至總心輸出量的約 75–85%（~16 000+ mL min<sup>−1</sup>）以供應 O<sub>2</sub> 與葡萄糖。</li>" +
          "<li><strong>腸道（消化道）：</strong>在<strong>睡眠</strong>與<strong>清醒靜息</strong>時供血充足（~25–30%，配合消化吸收）；<strong>劇烈活動</strong>時交感神經引起小動脈<strong>血管收縮</strong>，把血液調往肌肉。</li>" +
          "<li><strong>腎臟：</strong>在<strong>睡眠</strong>與<strong>清醒靜息</strong>時保持高而穩定的血流（~1100 mL min<sup>−1</sup>）以進行持續濾過；<strong>劇烈活動</strong>時小動脈<strong>血管收縮</strong>減少供血（~600 mL min<sup>−1</sup>）以維持血壓。</li>" +
          "<li><strong>腦部：</strong>在<strong>睡眠、清醒靜息及劇烈體力活動</strong>中，腦部獲得的<strong>絕對血流量保持高度恆定（約 750 mL min<sup>−1</sup>）</strong>！神經元必須無間斷獲得 O<sub>2</sub> 與葡萄糖（運動時佔總量百分比下降僅因總心輸出量大幅增加）。</li>" +
          "</ul>"
        ),
        deeperTitle: L("Go deeper: organ blood-flow comparison across sleep, rest & vigorous activity", "もっと深く: 睡眠・安静・運動時の器官別血流量の比較表", "深入探討：睡眠、靜息與劇烈活動下的器官血流比較表"),
        deeper: L(
          "<table>" +
          "<tr><th>Organ</th><th>Sleep (~4800 mL min<sup>−1</sup> total)</th><th>Wakeful rest (~5000 mL min<sup>−1</sup> total)</th><th>Vigorous activity (~20 000 mL min<sup>−1</sup> total)</th></tr>" +
          "<tr><td><strong>Brain</strong></td><td>~750 mL min<sup>−1</sup> (~16%)</td><td>~750 mL min<sup>−1</sup> (15%)</td><td><strong>~750 mL min<sup>−1</sup></strong> (~4%, absolute flow unchanged)</td></tr>" +
          "<tr><td><strong>Skeletal muscle</strong></td><td>~800 mL min<sup>−1</sup> (~17%)</td><td>~1000 mL min<sup>−1</sup> (20%)</td><td><strong>~16 000 mL min<sup>−1</sup></strong> (~80%, strong vasodilation)</td></tr>" +
          "<tr><td><strong>Gut</strong></td><td>~1400 mL min<sup>−1</sup> (~29%)</td><td>~1350 mL min<sup>−1</sup> (27%)</td><td><strong>~600 mL min<sup>−1</sup></strong> (~3%, vasoconstriction)</td></tr>" +
          "<tr><td><strong>Kidneys</strong></td><td>~1100 mL min<sup>−1</sup> (~23%)</td><td>~1100 mL min<sup>−1</sup> (22%)</td><td><strong>~600 mL min<sup>−1</sup></strong> (~3%, vasoconstriction)</td></tr>" +
          "<tr><td><strong>Heart, skin &amp; other</strong></td><td>~750 mL min<sup>−1</sup> (~15%)</td><td>~800 mL min<sup>−1</sup> (16%)</td><td>~2050 mL min<sup>−1</sup> (~10%, skin &amp; coronary vasodilation)</td></tr>" +
          "</table>" +
          "<div class=\"note\">Exam trap: students often write that brain blood flow drops during exercise because its <em>percentage</em> falls from 15% to ~4%. Always distinguish absolute flow (~750 mL min<sup>−1</sup> constant!) from % share of increased cardiac output.</div>",
          "<table>" +
          "<tr><th>器官</th><th>睡眠時 (計 ~4800 mL min<sup>−1</sup>)</th><th>覚醒安静時 (計 ~5000 mL min<sup>−1</sup>)</th><th>激しい活動時 (計 ~20 000 mL min<sup>−1</sup>)</th></tr>" +
          "<tr><td><strong>脳</strong></td><td>~750 mL min<sup>−1</sup> (~16%)</td><td>~750 mL min<sup>−1</sup> (15%)</td><td><strong>~750 mL min<sup>−1</sup></strong> (~4%、絶対量は不変)</td></tr>" +
          "<tr><td><strong>骨格筋</strong></td><td>~800 mL min<sup>−1</sup> (~17%)</td><td>~1000 mL min<sup>−1</sup> (20%)</td><td><strong>~16 000 mL min<sup>−1</sup></strong> (~80%、強い血管拡張)</td></tr>" +
          "<tr><td><strong>消化管</strong></td><td>~1400 mL min<sup>−1</sup> (~29%)</td><td>~1350 mL min<sup>−1</sup> (27%)</td><td><strong>~600 mL min<sup>−1</sup></strong> (~3%、血管収縮)</td></tr>" +
          "<tr><td><strong>腎臓</strong></td><td>~1100 mL min<sup>−1</sup> (~23%)</td><td>~1100 mL min<sup>−1</sup> (22%)</td><td><strong>~600 mL min<sup>−1</sup></strong> (~3%、血管収縮)</td></tr>" +
          "<tr><td><strong>心臓・皮膚・その他</strong></td><td>~750 mL min<sup>−1</sup> (~15%)</td><td>~800 mL min<sup>−1</sup> (16%)</td><td>~2050 mL min<sup>−1</sup> (~10%、皮膚・冠血管拡張)</td></tr>" +
          "</table>" +
          "<div class=\"note\">よくある落とし穴：運動時に割合 (%) が15%から約4%に下がるため「脳への血流が減る」と誤答しがちです。絶対量 (~750 mL min<sup>−1</sup>) は常に一定である点を区別しましょう。</div>",
          "<table>" +
          "<tr><th>器官</th><th>睡眠 (總計 ~4800 mL min<sup>−1</sup>)</th><th>清醒靜息 (總計 ~5000 mL min<sup>−1</sup>)</th><th>劇烈體力活動 (總計 ~20 000 mL min<sup>−1</sup>)</th></tr>" +
          "<tr><td><strong>腦部</strong></td><td>~750 mL min<sup>−1</sup> (~16%)</td><td>~750 mL min<sup>−1</sup> (15%)</td><td><strong>~750 mL min<sup>−1</sup></strong> (~4%，絕對流量恆定不變)</td></tr>" +
          "<tr><td><strong>骨骼肌</strong></td><td>~800 mL min<sup>−1</sup> (~17%)</td><td>~1000 mL min<sup>−1</sup> (20%)</td><td><strong>~16 000 mL min<sup>−1</sup></strong> (~80%，強烈血管舒張)</td></tr>" +
          "<tr><td><strong>腸道</strong></td><td>~1400 mL min<sup>−1</sup> (~29%)</td><td>~1350 mL min<sup>−1</sup> (27%)</td><td><strong>~600 mL min<sup>−1</sup></strong> (~3%，血管收縮)</td></tr>" +
          "<tr><td><strong>腎臟</strong></td><td>~1100 mL min<sup>−1</sup> (~23%)</td><td>~1100 mL min<sup>−1</sup> (22%)</td><td><strong>~600 mL min<sup>−1</sup></strong> (~3%，血管收縮)</td></tr>" +
          "<tr><td><strong>心臟、皮膚及其他</strong></td><td>~750 mL min<sup>−1</sup> (~15%)</td><td>~800 mL min<sup>−1</sup> (16%)</td><td>~2050 mL min<sup>−1</sup> (~10%，冠狀及皮表舒張)</td></tr>" +
          "</table>" +
          "<div class=\"note\">常見失分陷阱：學生常誤以為運動時腦部血流佔比由 15% 降至約 4% 代表腦部供血減少。務必區分「絕對血流量 (~750 mL min<sup>−1</sup> 保持恆定)」與「佔總心輸出量百分比」。</div>"
        )
      }
    ],

    natureOfScience: [
      L("<strong>Models of negative feedback loops:</strong> Physiological control models break complex regulation into receptor, control centre and effector steps, letting biologists predict how a failure at one step (such as β-cell loss vs receptor resistance) produces distinct disease phenotypes.",
        "<strong>負のフィードバックのモデル化：</strong>恒常性を受容器・統合中枢・効果器のモデルとして表すことで、どの段階の異常が1型・2型糖尿病などの疾患を生むかを予測できます。",
        "<strong>負反饋迴路模型：</strong>把複雜的生理調控拆解為感受器、控制中心與效應器模型，有助預測單一環節失靈（如 β 細胞受損對比受體抗性）如何引致不同病徵。"),
      L("<strong>Ethics of dialysis and kidney transplantation:</strong> End-stage kidney failure requires life-sustaining haemodialysis or donor organ transplantation, raising global ethical issues around fair allocation of scarce donor kidneys, informed consent and equitable access to dialysis.",
        "<strong>透析と腎移植の倫理：</strong>末期腎不全の治療である人工透析や腎臓移植では、限られたドナー臓器の公正な配分や治療への公平なアクセスといった倫理的判断が問われます。",
        "<strong>血液透析與腎臟移植的倫理考量：</strong>末期腎衰竭依賴血液透析或器官移植維持生命，引發稀缺捐贈腎臟的公平分配、知情同意及醫療資源平等獲取等倫理問題。")
    ],

    keyTerms: [
      { term: L("homeostasis", "恒常性 (ホメオスタシス)", "體內平衡"),
        def: L("Maintenance of the internal environment of an organism within narrow preset limits around a set point.", "生物の内部環境を基準値付近の狭い範囲内に一定に維持すること。", "把生物體內環境維持在設定點附近的狹窄預設範圍內。"),
        ahl: false },
      { term: L("negative feedback", "負のフィードバック", "負反饋"),
        def: L("Control mechanism where a deviation from a set point triggers a response that reverses the change back toward the set point.", "基準値からのずれを感知し、変化を逆転させて元の値へ戻す調節機構。", "偏離設定點時觸發逆轉變化的反應，使體內條件回復設定點的調控機制。"),
        ahl: false },
      { term: L("insulin", "インスリン", "胰島素"),
        def: L("Peptide hormone secreted by pancreatic β cells when blood glucose rises, increasing GLUT4 uptake and glycogenesis.", "血糖上昇時に膵臓β細胞から分泌され、GLUT4による取り込みとグリコーゲン合成を促すホルモン。", "血糖升高時由胰腺 β 細胞分泌的激素，促進 GLUT4 攝取葡萄糖與糖原合成。"),
        ahl: false },
      { term: L("glucagon", "グルカゴン", "胰高血糖素"),
        def: L("Peptide hormone secreted by pancreatic α cells when blood glucose falls, stimulating liver glycogenolysis and gluconeogenesis.", "血糖低下時に膵臓α細胞から分泌され、肝臓でのグリコーゲン分解と糖新生を促すホルモン。", "血糖下降時由胰腺 α 細胞分泌的激素，刺激肝臟進行糖原分解與糖異生。"),
        ahl: false },
      { term: L("type 1 and type 2 diabetes", "1型・2型糖尿病", "1 型與 2 型糖尿病"),
        def: L("Type 1 results from autoimmune destruction of β cells (insulin deficiency); Type 2 results from insulin resistance of target cells.", "1型は自己免疫によるβ細胞破壊（インスリン欠乏）、2型は標的細胞のインスリン抵抗性が原因。", "1 型源自自身免疫破壞 β 細胞（胰島素缺乏）；2 型源自靶細胞產生胰島素抗性。"),
        ahl: false },
      { term: L("thermoregulation", "体温調節", "體溫調節"),
        def: L("Negative feedback control of core body temperature via skin/hypothalamic thermoreceptors, pituitary/thyroxin, skin arterioles, sweat glands and muscle/BAT.", "皮膚・視床下部温度受容器、チロキシン、皮膚細動脈、汗腺・筋肉・褐色脂肪組織による深部体温の調節。", "透過皮膚與下丘腦溫度感受器、甲狀腺素、皮膚小動脈、汗腺及肌肉／褐色脂肪維持核心體溫恆定。"),
        ahl: false },
      { term: L("brown adipose tissue (BAT)", "褐色脂肪組織 (BAT)", "褐色脂肪組織 (BAT)"),
        def: L("Mitochondria-rich fat tissue that generates heat directly by uncoupled respiration (proton leak bypassing ATP synthase) during cold exposure.", "脱共役呼吸（ATP合成酵素を迂回するプロトン漏れ）によってふるえなしに熱を生む脂肪組織。", "富含線粒體的脂肪組織，受寒時藉解偶聯呼吸（質子繞過 ATP 合酶）直接產生熱能。"),
        ahl: false },
      { term: L("vasoconstriction and vasodilation", "血管収縮と血管拡張", "血管收縮與血管舒張"),
        def: L("Contraction or relaxation of smooth muscle in arteriole walls to adjust blood flow to skin (thermoregulation) or organs (activity states).", "細動脈壁の平滑筋の収縮・弛緩によって皮膚や各器官への血流量を調節すること。", "小動脈壁平滑肌收縮或舒張，以調節流向皮膚（散熱）或各器官（運動／休息）的血流量。"),
        ahl: false },
      { term: L("osmoregulation", "浸透圧調節", "滲透調節"),
        def: L("Homeostatic control of water balance and blood solute concentration, measured in osmoles per litre (Osm L⁻¹ or mOsm L⁻¹).", "体内の水分量と血液浸透圧（単位 Osm L⁻¹ または mOsm L⁻¹）を一定に保つ調節。", "維持體內水分平衡與血液溶質濃度（單位 Osm L⁻¹ 或 mOsm L⁻¹）的體內平衡機制。"),
        ahl: true },
      { term: L("ultrafiltration", "限外ろ過", "超濾"),
        def: L("Pressure-driven filtration of water and small solutes from glomerular capillaries across the basement membrane and podocytes into Bowman's capsule, retaining blood cells and plasma proteins.", "高いろ過圧により水と低分子が糸球体から基底膜・足細胞を経てボーマン嚢へ押し出される過程。", "在高靜水壓驅動下，水與小分子溶質從腎小球濾過基底膜與足細胞濾縫進入鮑氏囊，留下血細胞與血漿蛋白。"),
        ahl: true },
      { term: L("selective reabsorption", "選択的再吸収", "選擇性重吸收"),
        def: L("Active and osmotic recovery of 100% of glucose and amino acids, most ions and water from filtrate in the proximal convoluted tubule (PCT).", "近位尿細管 (PCT) においてグルコース・アミノ酸を100%、および水やイオンをろ液から血中へ取り戻す過程。", "在近曲小管 (PCT) 中藉主動運輸與滲透作用把 100% 葡萄糖與氨基酸、大部分離子及水分收回血液。"),
        ahl: true },
      { term: L("loop of Henle", "ヘンレループ", "亨利氏套"),
        def: L("Hairpin nephron tubule creating a hypertonic medullary osmotic gradient (ascending limb pumps Na⁺/Cl⁻ out while impermeable to water; descending limb loses water by osmosis).", "上行脚が水を通さず Na⁺/Cl⁻ を能動輸送し、下行脚から水が浸透流出することで腎髄質に高張勾配を作る構造。", "髮夾狀腎元管段，降支透水而升支不透水並主動泵出 Na⁺/Cl⁻，在腎髓質建立高滲梯度。"),
        ahl: true },
      { term: L("antidiuretic hormone (ADH)", "抗利尿ホルモン (ADH)", "抗利尿激素 (ADH)"),
        def: L("Hormone secreted by the posterior pituitary in response to hypothalamic osmoreceptors; stimulates aquaporin insertion in collecting ducts to conserve water.", "視床下部浸透圧受容器の信号で脳下垂体後葉から分泌され、集合管にアクアポリンを増やして水を再吸収させるホルモン。", "下丘腦滲透壓感受器偵測高滲透壓後由垂體後葉分泌的激素，促集尿管嵌入水通道蛋白以重吸收水分。"),
        ahl: true },
      { term: L("aquaporins", "アクアポリン", "水通道蛋白"),
        def: L("Transmembrane water channel proteins inserted into collecting duct membranes under ADH stimulation to increase water reabsorption by osmosis.", "ADHの作用で集合管細胞膜に挿入され、浸透による水透過性を高める水チャネルタンパク質。", "受 ADH 調控嵌入集尿管細胞膜的水通道蛋白，加快水分順滲透梯度重吸收。"),
        ahl: true },
      { term: L("organ blood supply redistribution", "器官別血流の再配分", "器官血流重新分配"),
        def: L("Arteriole vasoconstriction (gut, kidneys) and vasodilation (skeletal muscle) during vigorous exercise while brain absolute flow remains constant (~750 mL min⁻¹).", "激しい運動時に消化管や腎臓の細動脈が収縮し骨格筋が拡張する一方、脳の絶対血流量は一定に保たれる現象。", "劇烈運動時腸道與腎臟小動脈收縮而骨骼肌舒張，同時腦部絕對血流量維持恆定 (~750 mL min⁻¹)。"),
        ahl: true }
    ],

    misconceptions: [
      { wrong: L("Homeostasis means keeping internal variables fixed at one exact number without any fluctuation.",
          "恒常性とは、体内環境が一切の変動もなく完全に固定された数値に保たれることである。",
          "體內平衡是指體內指標固定在完全不動的單一數值，絕不會波動。"),
        right: L("Homeostasis maintains variables dynamically within narrow preset limits around a set point—small oscillations continuously trigger negative feedback corrections.",
          "恒常性は基準値のまわりの狭い範囲内に動的に保つものであり、わずかな上下動に反応して負のフィードバックが働き続けます。",
          "體內平衡是在設定點附近的狹窄預設範圍內作動態平衡，微小的波動正是觸發負反饋矯正的訊號。"),
        ahl: false },
      { wrong: L("Capillaries in the skin constrict or dilate using muscles in capillary walls during thermoregulation.",
          "体温調節のとき、皮膚の毛細血管の壁にある筋肉が収縮・拡張する。",
          "體溫調節時，皮膚微血管壁內的肌肉收縮或舒張。"),
        right: L("Capillaries are only one cell thick and have NO smooth muscle. It is the smooth muscle in skin arteriole walls that vasoconstricts or vasodilates to control capillary blood flow.",
          "毛細血管は1層の細胞からなり平滑筋をもちません。収縮・拡張して血流を変えるのは手前にある細動脈 (arterioles) の平滑筋です。",
          "微血管壁只有單層內皮細胞且沒有平滑肌；真正進行血管收縮或舒張的是上游小動脈壁的平滑肌。"),
        ahl: false },
      { wrong: L("Insulin converts glucose directly into glycogen inside the bloodstream.",
          "インスリンは血液の中で直接グルコースをグリコーゲンに変える酵素である。",
          "胰島素直接在血液中把葡萄糖轉化為糖原。"),
        right: L("Insulin is a signalling hormone, not a metabolic enzyme. It binds cell-surface receptors on liver, muscle and adipose cells to stimulate GLUT4 glucose uptake and intracellular glycogen synthesis.",
          "インスリンは酵素ではなくホルモンです。標的細胞の受容体に結合し、細胞内へのグルコース取り込みと細胞内でのグリコーゲン合成を指令します。",
          "胰島素是訊號激素而非催化酶；它結合肝、肌與脂肪細胞受體，刺激細胞攝取葡萄糖並在細胞內合成糖原。"),
        ahl: false },
      { wrong: L("The descending limb of the loop of Henle actively pumps water out into the kidney medulla.",
          "ヘンレループの下行脚はエネルギーを使って水を能動輸送で髄質へ送り出している。",
          "亨利氏套降支透過消耗 ATP 主動把水泵出至腎髓質。"),
        right: L("Water cannot be pumped actively; water moves passively by osmosis out of the water-permeable descending limb into the hypertonic medulla created by active Na⁺/Cl⁻ pumping from the ascending limb.",
          "水は能動輸送されません。上行脚が Na⁺/Cl⁻ を能動的に汲み出して作った高張髄質へ、下行脚から水が受動的に浸透流出します。",
          "水不能被主動運輸；是升支主動泵出 Na⁺/Cl⁻ 令髓質變為高滲後，降支中的水才順梯度被動滲透流出。"),
        ahl: true },
      { wrong: L("Absolute blood flow to the brain drops sharply during vigorous exercise because its share falls from ~15% to ~4%.",
          "激しい運動中は脳への血流割合が15%から約4%に下がるため、脳に届く血液量も大きく減る。",
          "劇烈運動時腦部血流佔比從 15% 降至約 4%，因此流經腦部的實際血量大幅減少。"),
        right: L("Total cardiac output quadruples from ~5 to ~20 L min⁻¹ during vigorous exercise, so absolute brain blood flow remains constant at ~750 mL min⁻¹ across sleep, rest and exercise.",
          "激しい運動では全体の心拍出量が約4倍（5→20 L min⁻¹）に増えるため、脳への絶対血流量（約750 mL min⁻¹）は睡眠・安静・運動を通じて一定に保たれます。",
          "劇烈運動時總心輸出量由 ~5 增至 ~20 L min⁻¹，所以腦部絕對血流量 (~750 mL min⁻¹) 在睡眠、靜息與運動時保持恆定。"),
        ahl: true }
    ],

    beyondSyllabus: [
      L("Countercurrent exchange mathematics of the vasa recta blood capillaries is not required.",
        "直血管（vasa recta）の対向流交換に関する数理的詳細は不要です。",
        "不要求學習直血管 (vasa recta) 逆流交換的詳細數學推導。"),
      L("The renin–angiotensin–aldosterone system (RAAS) cascade and specific NKCC2 ion transporter names are beyond the syllabus.",
        "レニン–アンジオテンシン–アルドステロン系 (RAAS) やNKCC2共輸送体の名称は範囲外です。",
        "腎素–血管緊張素–醛固酮系統 (RAAS) 及特定 NKCC2 轉運蛋白名稱不在課程要求內。"),
      L("Detailed UCP1 thermogenin genetics and intracellular insulin receptor kinase substrate proteins (IRS-1/Akt) are not required here.",
        "UCP1（サーモゲニン）の遺伝子詳細やIRS-1等の細胞内シグナル伝達分子名は不要です。",
        "此處不要求背誦 UCP1 基因細節或胰島素受體下游胞內蛋白名稱（IRS-1/Akt）。"),
      L("Detailed biochemical pathways of hepatic urea synthesis (ornithine/urea cycle enzymes) are beyond the syllabus.",
        "肝臓のオルニチン回路（尿素回路）の各酵素名は範囲外です。",
        "不要求背誦肝臟尿素循環中的具體酶促反應步驟與酶名稱。")
    ],

    links: [
      { to: "C2.1", why: L("Insulin acts via transmembrane receptor tyrosine kinases inserting GLUT4 transporters, and glucagon acts via GPCRs to stimulate glycogenolysis.", "インスリンは受容体型チロシンキナーゼを介してGLUT4を膜へ出し、グルカゴンはGPCRを介してグリコーゲン分解を促します。", "胰島素經受體酪氨酸激酶促使 GLUT4 嵌入細胞膜，胰高血糖素則透過 GPCR 觸發糖原分解。") },
      { to: "C3.1", why: L("Hypothalamic–pituitary coordination and autonomic arteriole vasoconstriction/vasodilation integrate homeostasis alongside heart rate and ventilation feedback.", "視床下部・脳下垂体の連係や細動脈の収縮・拡張は、心拍や換気の負のフィードバックと並ぶ全身統合機構です。", "下丘腦–垂體協調與小動脈收縮／舒張，跟心率及通氣負反饋一樣展現全身系統整合。") },
      { to: "D2.3", why: L("Blood osmolarity regulation prevents cell lysis or crenation; water moves passively by osmosis down water potential gradients in the PCT, loop of Henle and collecting duct.", "血液浸透圧の調節は細胞の溶血や収縮を防ぎ、ネフロンでの水移動も水ポテンシャル勾配に沿った受動的な浸透に基づきます。", "血液滲透壓調節防止細胞滲透裂解或皺縮，而近曲小管、亨利氏套與集尿管的水分移動亦遵循滲透原理。") },
      { to: "C1.1", why: L("Thermoregulation keeps enzymes near optimal 37 °C kinetic efficiency without thermal denaturation, and metabolic reactions release thermal energy.", "体温調節により酵素が変性せず至適温度付近で働き、代謝による発熱（褐色脂肪組織を含む）が体温を支えます。", "體溫調節確保酶維持於約 37 °C 的最適催化效率而不變性，而代謝產熱亦協助維持體溫。") },
      { to: "B3.2", why: L("Blood plasma transports glucose, hormones (insulin, glucagon, ADH, thyroxin), urea and thermal energy, while arterioles redistribute cardiac output across organs.", "血漿がグルコース・ホルモン・尿素・熱を運び、細動脈が心拍出量を各器官へ再配分します。", "血漿負責運送葡萄糖、激素、尿素與熱能，而小動脈把心輸出量重新分配給各器官。") }
    ],

    questions: [
      {
        id: "d3-3-q01", type: "mcq", ahl: false, difficulty: 1, ref: "D3.3.1–2", paper: "1A",
        stem: L("Which statement best defines negative feedback in human homeostasis?",
          "ヒトの恒常性における負のフィードバックを最もよく表している記述はどれか。",
          "下列哪項陳述最準確定義人體體內平衡中的負反饋？"),
        options: [
          L("A deviation from a set point is detected by receptors and triggers effectors that reverse the change back toward the set point.",
            "基準値からのずれが受容器に感知され、その変化を打ち消して基準値へ戻すように効果器が働くこと。",
            "感受器偵測到偏離設定點的變化後，觸發效應器作出逆轉該變化的反應，使其回復至設定點。"),
          L("A change in an internal variable stimulates effectors that amplify the change further away from the set point.",
            "体内環境の変化により、基準値からさらに遠ざかる方向へ変化を増幅させること。",
            "體內指標的變化刺激效應器將該變化進一步放大並遠離設定點。"),
          L("Internal variables are locked at an unchanging constant value with zero oscillation.",
            "体内環境が一切の上下動なしに完全に固定された数値にとどまること。",
            "體內指標被鎖定在完全沒有任何波動的一成不變數值。"),
          L("Hormones are secreted continuously at a constant rate regardless of receptor input.",
            "受容器からの入力とは無関係に、ホルモンが常に一定の速度で分泌されること。",
            "無論感受器輸入如何，激素均以固定速率持續分泌。")
        ],
        answer: 0,
        explanation: L(
          "A is correct: negative feedback reverses deviations back toward a set point within narrow preset limits. B describes positive feedback, C denies dynamic fluctuations, and D ignores receptor control.",
          "Aが正解です。負のフィードバックは基準値からのずれを元の方向へ戻す仕組みです。Bは正のフィードバックの説明です。",
          "A 正確：負反饋透過效應器逆轉偏離設定點的變化，將體內條件維持在狹窄預設範圍內。B 描述正反饋。"
        )
      },
      {
        id: "d3-3-q02", type: "match", ahl: false, difficulty: 1, ref: "D3.3.3–6", paper: "1A",
        stem: L("Match each homeostatic hormone or tissue with its direct role.",
          "恒常性に関わる各ホルモンまたは組織と、その直接の働きを組み合わせなさい。",
          "把各項體內平衡激素或組織與其直接作用配對。"),
        pairs: [
          { left: L("Insulin", "インスリン", "胰島素"),
            right: L("Secreted by β cells; stimulates GLUT4 glucose uptake and glycogenesis", "β細胞から分泌され、GLUT4による取り込みとグリコーゲン合成を促す", "由 β 細胞分泌，刺激 GLUT4 攝取葡萄糖與糖原合成") },
          { left: L("Glucagon", "グルカゴン", "胰高血糖素"),
            right: L("Secreted by α cells; stimulates liver glycogenolysis and gluconeogenesis", "α細胞から分泌され、肝臓のグリコーゲン分解と糖新生を促す", "由 α 細胞分泌，刺激肝臟糖原分解與糖異生") },
          { left: L("Thyroxin", "チロキシン", "甲狀腺素"),
            right: L("Secreted by thyroid gland under hypothalamus–pituitary control to raise basal metabolic heat", "視床下部–下垂体の指令で分泌され、基礎代謝と熱産生を高める", "受下丘腦–垂體調控由甲狀腺分泌，提高基礎代謝與產熱") },
          { left: L("Brown adipose tissue", "褐色脂肪組織", "褐色脂肪組織"),
            right: L("Generates heat directly in cold stress via uncoupled mitochondrial respiration", "寒冷時に脱共役呼吸によってATPを作らず直接熱を産生する", "受寒時藉線粒體解偶聯呼吸直接產生熱能") }
        ],
        explanation: L(
          "Insulin (β cells) lowers blood glucose; glucagon (α cells) raises blood glucose; thyroxin increases metabolic rate during sustained cold; and brown adipose tissue produces non-shivering heat via uncoupled respiration.",
          "インスリンはβ細胞、グルカゴンはα細胞、チロキシンは基礎代謝上昇、褐色脂肪組織は脱共役呼吸による熱産生を担います。",
          "胰島素（β 細胞）降血糖；胰高血糖素（α 細胞）升血糖；甲狀腺素提高基礎代謝產熱；褐色脂肪藉解偶聯呼吸直接生熱。"
        )
      },
      {
        id: "d3-3-q03", type: "multi", ahl: false, difficulty: 2, ref: "D3.3.3", paper: "1A",
        stem: L("After a carbohydrate-rich meal, pancreatic β cells secrete insulin. Which responses occur in target cells? Select all that apply.",
          "糖質を多く含む食事の後、膵臓のβ細胞がインスリンを分泌する。標的細胞で起こる反応はどれか。すべて選びなさい。",
          "進食高碳水化合物餐點後，胰腺 β 細胞分泌胰島素。靶細胞會發生哪些反應？選出所有適用者。"),
        options: [
          L("GLUT4 glucose transporter vesicles fuse with the plasma membrane in skeletal muscle and adipose cells.",
            "骨格筋細胞と脂肪細胞の細胞膜に GLUT4 グルコース輸送体の小胞が融合する。",
            "骨骼肌與脂肪細胞內的 GLUT4 葡萄糖轉運體囊泡與質膜融合。"),
          L("Liver and muscle cells convert glucose into stored glycogen (glycogenesis).",
            "肝細胞と筋細胞がグルコースをグリコーゲンへ合成・貯蔵する（グリコーゲン合成）。",
            "肝臟與肌肉細胞把葡萄糖轉化為糖原儲存（糖原合成）。"),
          L("Rate of cellular respiration of glucose increases in target tissues.",
            "標的組織でのグルコースを消費する細胞呼吸の速度が上がる。",
            "靶組織中消耗葡萄糖進行細胞呼吸的速率上升。"),
          L("Liver cells accelerate glycogenolysis and gluconeogenesis to raise blood glucose.",
            "肝細胞がグリコーゲン分解と糖新生を加速して血糖値を上げる。",
            "肝細胞加速糖原分解與糖異生以升高血糖。")
        ],
        answer: [0, 1, 2],
        explanation: L(
          "A, B and C all reduce blood glucose concentration in response to insulin. D describes the action of glucagon (secreted by α cells when blood glucose is low), not insulin.",
          "A・B・Cがインスリンの働きです。Dは低血糖時にα細胞が分泌するグルカゴンの働きです。",
          "A、B 和 C 皆為胰島素降低血糖的反應。D 描述的是胰高血糖素的作用。"
        )
      },
      {
        id: "d3-3-q04", type: "mcq", ahl: false, difficulty: 2, ref: "D3.3.4", paper: "1A",
        stem: L("How does the physiological basis of Type 1 diabetes differ from that of Type 2 diabetes?",
          "1型糖尿病と2型糖尿病の生理学的な違いはどれか。",
          "1 型糖尿病與 2 型糖尿病在生理成因上有何不同？"),
        options: [
          L("Type 1 results from autoimmune destruction of pancreatic β cells causing insulin deficiency, whereas Type 2 results from target cells developing insulin resistance.",
            "1型は自己免疫による膵臓β細胞の破壊でインスリンが欠乏し、2型は標的細胞がインスリン抵抗性を生じることで起こる。",
            "1 型由自身免疫破壞胰腺 β 細胞導致胰島素缺乏，而 2 型源自靶細胞對胰島素產生抗性。"),
          L("Type 1 is caused by excessive glucagon secretion by β cells, whereas Type 2 is caused by autoimmune destruction of α cells.",
            "1型はβ細胞からのグルカゴン過剰分泌、2型はα細胞の自己免疫破壊によって起こる。",
            "1 型由 β 細胞過量分泌胰高血糖素引起，2 型由自身免疫破壞 α 細胞引起。"),
          L("Type 1 can usually be managed by diet and exercise alone without insulin, whereas Type 2 always requires immediate lifelong insulin injections.",
            "1型は通常インスリンなしで食事と運動だけで管理でき、2型は常に生涯インスリン注射が必須である。",
            "1 型通常僅靠飲食與運動即可控制而無需胰島素，2 型則必須終生立即注射胰島素。"),
          L("Type 1 produces hypoglycaemia, whereas Type 2 produces hyperglycaemia.",
            "1型は低血糖を、2型は高血糖を引き起こす。",
            "1 型導致低血糖，而 2 型導致高血糖。")
        ],
        answer: 0,
        explanation: L(
          "A is correct: Type 1 is an autoimmune destruction of β cells requiring exogenous insulin; Type 2 is driven by target-cell insulin resistance typically managed first with diet, exercise and medications. Both cause untreated hyperglycaemia and glycosuria.",
          "Aが正解です。1型はβ細胞破壊によるインスリン欠乏、2型はインスリン抵抗性が原因であり、未治療ではどちらも高血糖を起こします。",
          "A 正確：1 型為自身免疫破壞 β 細胞（缺乏胰島素），2 型主要為靶細胞胰島素抗性，兩者未治療時皆引起高血糖。"
        )
      },
      {
        id: "d3-3-q05", type: "order", ahl: false, difficulty: 2, ref: "D3.3.5–6", paper: "1A",
        stem: L("Put the steps of human thermoregulatory negative feedback in the correct order after a person steps outside into freezing air.",
          "寒い屋外に出たときにヒトの体温を保つ負のフィードバックの段階を正しい順に並べなさい。",
          "某人走到嚴寒戶外後，把人體體溫負反饋調節的步驟按正確順序排列。"),
        items: [
          L("Peripheral skin thermoreceptors and central hypothalamic thermoreceptors detect cooling", "皮膚の末梢温度受容器と視床下部の中枢温度受容器が冷却を感知する", "皮膚外周溫度感受器與下丘腦中樞溫度感受器偵測降溫"),
          L("Hypothalamus integrates temperature signals and activates sympathetic nerves and pituitary TSH release", "視床下部が温度情報を統合し、交感神経と下垂体TSH分泌を活性化する", "下丘腦整合溫度訊號並激活交感神經及垂體 TSH 釋放"),
          L("Skin arteriole smooth muscle contracts (vasoconstriction), reducing heat loss at the skin surface", "皮膚細動脈の平滑筋が収縮（血管収縮）し、皮膚表面からの熱放散を減らす", "皮膚小動脈平滑肌收縮（血管收縮），減少皮表散熱"),
          L("Skeletal muscles shiver and brown adipose tissue increases uncoupled respiration (plus thyroxin raises basal metabolic rate)", "骨格筋がふるえ、褐色脂肪組織が脱共役呼吸を増やす（さらにチロキシンが基礎代謝を上げる）", "骨骼肌顫抖及褐色脂肪增加解偶聯呼吸（配合甲狀腺素提高基礎代謝率）"),
          L("Core body temperature rises back toward the ~37 °C set point", "深部体温が約 37 °C の基準値へ向かって回復する", "核心體溫回升至約 37 °C 的設定點")
        ],
        explanation: L(
          "Thermoreceptors detect the drop → hypothalamus coordinates nervous and hormonal outputs → skin vasoconstriction conserves heat while shivering, brown adipose tissue uncoupled respiration and thyroxin generate heat → core temperature returns toward 37 °C.",
          "温度受容器での感知 → 視床下部による統合 → 皮膚の血管収縮（放熱抑制）とふるえ・褐色脂肪組織の脱共役呼吸（産熱） → 37 °C へ復帰、の順に働きます。",
          "依序為：溫度感受器偵測 → 下丘腦整合並發出神經與激素指令 → 小動脈收縮保溫加上顫抖、BAT 解偶聯呼吸及甲狀腺素產熱 → 體溫回升至約 37 °C。"
        )
      },
      {
        id: "d3-3-q06", type: "short", ahl: false, difficulty: 3, ref: "D3.3.3–4", paper: "1B", commandTerm: "Explain", marks: 5,
        stem: L("Two volunteers (Person X and Person Y) drank an identical concentrated glucose solution after fasting overnight, and blood glucose was measured for 180 minutes. (a) Calculate the percentage increase in blood glucose in Person Y from t = 0 min to peak concentration at t = 90 min. (b) Explain how negative feedback brings Person X's blood glucose back to baseline by 120–180 min. (c) Deduce whether Person Y has diabetes and state two distinct underlying causes that could produce this curve.",
          "2人の被験者（XとY）が一晩絶食後に同じ高濃度グルコース溶液を飲み、180分間血糖値を測定した。(a) 被験者Yについて t = 0分からピークの t = 90分までの血糖値の増加率（%）を計算しなさい。(b) 被験者Xの血糖値が120〜180分で基準値に戻る負のフィードバックの仕組みを説明しなさい。(c) 被験者Yが糖尿病であるかを推論し、この曲線を生じ得る2つの異なる原因を挙げなさい。",
          "兩名禁食一晚的志願者（X 與 Y）飲用相同的濃葡萄糖溶液，並量度 180 分鐘內的血糖變化。(a) 計算受試者 Y 由 t = 0 分鐘至 t = 90 分鐘高峰時的血糖百分比升幅。(b) 解釋負反饋如何令受試者 X 的血糖在 120–180 分鐘回復基線水平。(c) 推斷受試者 Y 是否患有糖尿病，並指出兩種可能導致此曲線的不同成因。"),
        data: L(ogttQuizSvg("en"), ogttQuizSvg("ja"), ogttQuizSvg("zh")),
        markscheme: [
          L("(a) ((14.5 − 7.5) ÷ 7.5) × 100 = 93.3% (accept 93%)",
            "(a) ((14.5 − 7.5) ÷ 7.5) × 100 = 93.3%（93%も可）",
            "(a) ((14.5 − 7.5) ÷ 7.5) × 100 = 93.3%（接受 93%）"),
          L("(b) In Person X, rising glucose (4.8 to 7.8 mmol dm⁻³) stimulates pancreatic β cells (islets of Langerhans) to secrete insulin",
            "(b) 被験者Xでは血糖上昇（4.8→7.8）が膵臓のβ細胞を刺激してインスリンを分泌させる",
            "(b) 受試者 X 血糖上升（4.8 至 7.8 mmol dm⁻³）刺激胰腺 β 細胞分泌胰島素"),
          L("(b) Insulin stimulates GLUT4 glucose uptake into muscle/adipose cells and glycogenesis in liver/muscle, restoring ~4.8–5.0 mmol dm⁻³ (negative feedback)",
            "(b) インスリンが筋・脂肪細胞へのGLUT4取り込みと肝・筋でのグリコーゲン合成を促し、4.8〜5.0 mmol dm⁻³ へ戻す",
            "(b) 胰島素促進肌肉與脂肪細胞藉 GLUT4 攝取葡萄糖，以及肝／肌細胞合成糖原，使血糖回落至 4.8–5.0 mmol dm⁻³（負反饋）"),
          L("(c) Yes, Person Y shows diabetic hyperglycaemia: high fasting glucose (7.5 mmol dm⁻³), sharp surge to 14.5 mmol dm⁻³, and failure to return to normal by 180 min (12.4 mmol dm⁻³)",
            "(c) はい、糖尿病を示す（空腹時 7.5 と高く、14.5 まで急上昇し、180分後も 12.4 と正常に戻らない）",
            "(c) 是，受試者 Y 呈糖尿病性高血糖：空腹血糖偏高 (7.5)、急升至 14.5 且在 180 分鐘仍未回落正常 (12.4)"),
          L("(c) Either Type 1 (autoimmune β-cell destruction → lack of insulin) OR Type 2 (target-cell insulin resistance)",
            "(c) 1型（自己免疫によるβ細胞破壊でインスリン欠乏）または 2型（標的細胞のインスリン抵抗性）のいずれか",
            "(c) 成因可為 1 型（自身免疫破壞 β 細胞致胰島素缺乏）或 2 型（靶細胞對胰島素產生抗性）")
        ],
        modelAnswer: L(
          "(a) Person Y's blood glucose rises from 7.5 at t = 0 min to 14.5 mmol dm⁻³ at t = 90 min: ((14.5 − 7.5) ÷ 7.5) × 100 = 93.3%. (b) In Person X, the post-drink rise to 7.8 mmol dm⁻³ stimulates pancreatic β cells to secrete insulin, which increases GLUT4 glucose uptake in muscle and adipose cells and activates glycogenesis in liver and muscle, lowering glucose back to 4.8–5.0 mmol dm⁻³. (c) Person Y has diabetes because fasting glucose is elevated (7.5 mmol dm⁻³), peaks very high (14.5 mmol dm⁻³) and remains 12.4 mmol dm⁻³ after 3 hours; this could result from either Type 1 (autoimmune β-cell loss causing insulin deficiency) or Type 2 (target-cell insulin resistance).",
          "(a) 被験者Yの血糖値は 7.5 から 14.5 mmol dm⁻³ へ上がったため、(14.5 − 7.5) ÷ 7.5 × 100 = 93.3% 増加した。(b) 被験者Xでは糖負荷後の血糖上昇により膵臓β細胞がインスリンを分泌し、GLUT4を介した筋・脂肪細胞への取り込みと肝・筋でのグリコーゲン合成を促す負のフィードバックによって 4.8〜5.0 mmol dm⁻³ へ戻る。(c) 被験者Yは空腹時から高く（7.5）、14.5 まで上昇し180分後も 12.4 と高値が続くため糖尿病であり、1型（自己免疫によるβ細胞破壊）または2型（インスリン抵抗性）が考えられる。",
          "(a) 受試者 Y 血糖由 7.5 升至 14.5 mmol dm⁻³，升幅為 ((14.5 − 7.5) ÷ 7.5) × 100 = 93.3%。(b) 受試者 X 血糖升至 7.8 mmol dm⁻³ 後刺激胰腺 β 細胞分泌胰島素，促進肌肉與脂肪細胞經 GLUT4 攝取葡萄糖並在肝臟和肌肉進行糖原合成，經負反饋回落至 4.8–5.0 mmol dm⁻³。(c) 受試者 Y 患有糖尿病（空腹偏高 7.5、高峰達 14.5 且 3 小時後仍達 12.4），可能源自 1 型（自身免疫破壞 β 細胞缺胰島素）或 2 型（靶細胞胰島素抗性）。"
        )
      },
      {
        id: "d3-3-q07", type: "short", ahl: false, difficulty: 2, ref: "D3.3.6", paper: "2", commandTerm: "Explain", marks: 4,
        stem: L("Explain how sweating and vasodilation help prevent overheating when a human exercises in warm conditions.",
          "暖かい環境で運動するとき、発汗と血管拡張がどのように体温の上がり過ぎを防ぐか説明しなさい。",
          "解釋在溫暖環境運動時，出汗與血管舒張如何防止人體過熱。"),
        markscheme: [
          L("Hypothalamic thermoreceptors detect rising core blood temperature and signal skin effectors",
            "視床下部の温度受容器が深部体温の上昇を感知して皮膚の効果器へ指令を出す",
            "下丘腦溫度感受器偵測核心血溫上升並向皮膚效應器發出訊號"),
          L("Vasodilation: smooth muscle in skin arterioles relaxes, increasing warm blood flow near the skin surface",
            "血管拡張：皮膚の細動脈の平滑筋が弛緩し、皮膚表面近くの毛細血管を流れる温かい血液が増える",
            "血管舒張：皮膚小動脈平滑肌放鬆，增加流經皮表微血管的溫暖血量"),
          L("More thermal energy is lost to the surroundings by radiation and conduction",
            "放射と伝導によって周囲の環境へより多くの熱エネルギーが失われる",
            "更多熱能透過輻射與傳導散失至周圍環境"),
          L("Sweating: sweat glands secrete water onto skin; evaporation absorbs latent heat of vaporisation, cooling the skin and blood",
            "発汗：汗腺が皮膚表面に汗を分泌し、水が蒸発するときに気化熱（蒸発潜熱）を奪うことで皮膚と血液を冷やす",
            "出汗：汗腺把水分分泌至皮表，蒸發時吸收汽化潛熱，冷卻皮膚與血液")
        ],
        modelAnswer: L(
          "Central thermoreceptors in the hypothalamus detect the rise in core blood temperature and activate heat-loss responses. First, smooth muscle in skin arterioles relaxes (vasodilation), bringing more warm blood into superficial skin capillaries so thermal energy transfers out by radiation and conduction. Second, sweat glands secrete watery sweat onto the skin; as the water evaporates, it absorbs latent heat of vaporisation from the skin and underlying blood, lowering core temperature back toward ~37 °C.",
          "視床下部の中枢温度受容器が深部体温の上昇を感知すると、まず皮膚細動脈の平滑筋が弛緩して血管拡張が起こり、皮膚表層を流れる温かい血液が増えて放射・伝導による放熱が進みます。同時に汗腺から分泌された汗が蒸発するときに皮膚と血液から気化熱を奪うため、深部体温が約 37 °C へ下がります。",
          "下丘腦中樞溫度感受器偵測血溫上升後啟動散熱反應：首先皮膚小動脈平滑肌舒張（血管舒張），讓更多溫暖血液流經皮表微血管，加快輻射與傳導散熱；同時汗腺向皮表分泌汗液，水分蒸發時吸收汽化潛熱，使皮膚與血液降溫並回復約 37 °C。"
        )
      },
      {
        id: "d3-3-q08", type: "mcq", ahl: false, difficulty: 3, ref: "D3.3.6", paper: "1A",
        stem: L("How does brown adipose tissue (BAT) generate heat rapidly in cold-exposed humans without muscle shivering?",
          "寒冷にさらされたヒトの体内で、褐色脂肪組織 (BAT) が筋肉のふるえなしに素早く熱を生み出す仕組みはどれか。",
          "在受寒的人體內，褐色脂肪組織 (BAT) 如何在沒有肌肉顫抖的情況下快速產熱？"),
        options: [
          L("Uncoupled respiration lets H⁺ ions leak back across the inner mitochondrial membrane, bypassing ATP synthase so lipid oxidation energy is released directly as heat.",
            "脱共役呼吸によりミトコンドリア内膜でH⁺がATP合成酵素を通らずに漏れ戻り、脂質酸化のエネルギーが直接熱として放出されるため。",
            "解偶聯呼吸讓 H⁺ 離子繞過 ATP 合酶漏回線粒體內膜，使脂質氧化釋放的能量直接以熱能散失。"),
          L("BAT cells convert stored glycogen anaerobically into lactate to raise blood pH.",
            "褐色脂肪細胞が貯蔵グリコーゲンを嫌気的に乳酸へ分解して血液pHを上げるため。",
            "BAT 細胞把儲存的糖原無氧分解為乳酸以升高血液 pH。"),
          L("BAT arterioles undergo maximal vasodilation near the skin surface to absorb heat from cold air.",
            "褐色脂肪の細動脈が皮膚表面で最大限に拡張し、冷たい空気から熱を吸収するため。",
            "BAT 小動脈在皮表最大程度舒張，以從冷空氣中吸收熱量。"),
          L("Uncoupled respiration uses ATP hydrolysis in sarcomeres to generate heat via actin–myosin sliding.",
            "脱共役呼吸は筋節でのATP加水分解を用いてアクチンとミオシンの滑走で熱を生むため。",
            "解偶聯呼吸在肌節水解 ATP 並藉肌動蛋白與肌球蛋白滑動產熱。")
        ],
        answer: 0,
        explanation: L(
          "A is correct: brown adipose tissue contains abundant mitochondria with proton-leak channels that uncouple fatty acid oxidation from ATP synthesis, converting the proton gradient directly into heat. B, C and D confuse anaerobic respiration, skin vasodilation and shivering.",
          "Aが正解です。褐色脂肪組織のミトコンドリアはプロトン漏れによってATP合成と呼吸を脱共役し、直接熱を生み出します。Dはふるえ（骨格筋）の説明です。",
          "A 正確：褐色脂肪線粒體透過質子通道使呼吸與 ATP 合成解偶聯，直接把質子梯度能量轉化為熱能。D 描述的是骨骼肌顫抖。"
        )
      },
      {
        id: "d3-3-q09", type: "mcq", ahl: true, difficulty: 2, ref: "D3.3.8", paper: "1A",
        stem: L("Which row accurately compares substances in blood plasma entering the glomerulus with glomerular filtrate inside Bowman's capsule in a healthy human?",
          "健康なヒトにおける糸球体に入る血漿とボーマン嚢内のろ液の成分を正しく比較している組み合わせはどれか。",
          "哪一行準確比較健康人體內進入腎小球的血漿與鮑氏囊內腎小球濾液的成分？"),
        options: [
          L("Plasma proteins: retained in blood; Glucose: passes freely into filtrate (~5 mmol dm⁻³); Urea: passes freely into filtrate",
            "血漿タンパク質：血中に残る／グルコース：自由にろ液へ入る（約5 mmol dm⁻³）／尿素：自由にろ液へ入る",
            "血漿蛋白：留在血液中；葡萄糖：自由進入濾液 (~5 mmol dm⁻³)；尿素：自由進入濾液"),
          L("Plasma proteins: pass freely into filtrate; Glucose: retained in blood; Urea: retained in blood",
            "血漿タンパク質：自由にろ液へ入る／グルコース：血中に残る／尿素：血中に残る",
            "血漿蛋白：自由進入濾液；葡萄糖：留在血液中；尿素：留在血液中"),
          L("Plasma proteins: retained in blood; Glucose: retained in blood; Urea: passes freely into filtrate",
            "血漿タンパク質：血中に残る／グルコース：血中に残る／尿素：自由にろ液へ入る",
            "血漿蛋白：留在血液中；葡萄糖：留在血液中；尿素：自由進入濾液"),
          L("Plasma proteins: actively pumped into Bowman's capsule; Glucose: reabsorbed in glomerulus",
            "血漿タンパク質：ボーマン嚢へ能動輸送される／グルコース：糸球体で再吸収される",
            "血漿蛋白：主動泵入鮑氏囊；葡萄糖：在腎小球被重吸收")
        ],
        answer: 0,
        explanation: L(
          "A is correct: ultrafiltration across the fenestrated endothelium, basement membrane and podocyte slits blocks large plasma proteins and blood cells, whereas small solutes—water, glucose, amino acids, ions and urea—pass freely into Bowman's capsule at plasma concentration. Glucose is later selectively reabsorbed in the PCT, not blocked at the glomerulus.",
          "Aが正解です。基底膜などによる限外ろ過では血球や大きな血漿タンパク質は通らず、グルコースや尿素などの低分子がすべてボーマン嚢へろ過されます（グルコースの再吸収は近位尿細管で起こります）。",
          "A 正確：超濾屏障阻擋大分子血漿蛋白及血細胞，而葡萄糖、氨基酸、離子與尿素等小分子自由進入鮑氏囊（葡萄糖於隨後的近曲小管才被重吸收）。"
        )
      },
      {
        id: "d3-3-q10", type: "short", ahl: true, difficulty: 3, ref: "D3.3.8–9", paper: "1B", commandTerm: "Deduce", marks: 5,
        stem: L("The table shows concentrations of solutes in blood plasma and fluid sampled from three regions of a healthy kidney nephron (illustrative data). (a) Explain why plasma protein concentration drops to 0 g dm⁻³ in Bowman's capsule. (b) Explain how the proximal convoluted tubule (PCT) reduces glucose concentration from 5.0 to 0 mmol dm⁻³. (c) Deduce why urea concentration triples from 5.0 to 15.0 mmol dm⁻³ along the PCT even though no urea is secreted there.",
          "表は健康な腎臓ネフロンの3部位および血漿中の溶質濃度を示している（説明用データ）。(a) ボーマン嚢で血漿タンパク質が 0 g dm⁻³ になる理由を説明しなさい。(b) 近位尿細管 (PCT) でグルコース濃度が 5.0 から 0 mmol dm⁻³ に下がる仕組みを説明しなさい。(c) 尿素が分泌されていないにもかかわらず、PCT に沿って尿素濃度が 5.0 から 15.0 mmol dm⁻³ へ3倍になる理由を推論しなさい。",
          "下表顯示健康腎臟血漿及腎元三個部位液體的溶質濃度（示範數據）。(a) 解釋為何鮑氏囊中血漿蛋白濃度降至 0 g dm⁻³。(b) 解釋近曲小管 (PCT) 如何把葡萄糖濃度由 5.0 降至 0 mmol dm⁻³。(c) 即使 PCT 沒有分泌尿素，推斷為何沿 PCT 尿素濃度仍從 5.0 增至三倍達 15.0 mmol dm⁻³。"),
        data: L(
          "<table><tr><th>Fluid sampled</th><th>Plasma proteins / g dm<sup>−3</sup></th><th>Glucose / mmol dm<sup>−3</sup></th><th>Urea / mmol dm<sup>−3</sup></th><th>Osmolarity / mOsm L<sup>−1</sup></th></tr><tr><td>Blood plasma</td><td>72</td><td>5.0</td><td>5.0</td><td>300</td></tr><tr><td>Bowman's capsule</td><td>0</td><td>5.0</td><td>5.0</td><td>300</td></tr><tr><td>End of PCT</td><td>0</td><td>0.0</td><td>15.0</td><td>300</td></tr><tr><td>End of ascending loop of Henle</td><td>0</td><td>0.0</td><td>55.0</td><td>100</td></tr></table>",
          "<table><tr><th>採取部位</th><th>血漿タンパク質 / g dm<sup>−3</sup></th><th>グルコース / mmol dm<sup>−3</sup></th><th>尿素 / mmol dm<sup>−3</sup></th><th>浸透圧 / mOsm L<sup>−1</sup></th></tr><tr><td>血漿</td><td>72</td><td>5.0</td><td>5.0</td><td>300</td></tr><tr><td>ボーマン嚢</td><td>0</td><td>5.0</td><td>5.0</td><td>300</td></tr><tr><td>近位尿細管 (PCT) 終端</td><td>0</td><td>0.0</td><td>15.0</td><td>300</td></tr><tr><td>ヘンレループ上行脚終端</td><td>0</td><td>0.0</td><td>55.0</td><td>100</td></tr></table>",
          "<table><tr><th>採樣液體</th><th>血漿蛋白 / g dm<sup>−3</sup></th><th>葡萄糖 / mmol dm<sup>−3</sup></th><th>尿素 / mmol dm<sup>−3</sup></th><th>滲透壓 / mOsm L<sup>−1</sup></th></tr><tr><td>血漿</td><td>72</td><td>5.0</td><td>5.0</td><td>300</td></tr><tr><td>鮑氏囊</td><td>0</td><td>5.0</td><td>5.0</td><td>300</td></tr><tr><td>近曲小管 (PCT) 末端</td><td>0</td><td>0.0</td><td>15.0</td><td>300</td></tr><tr><td>亨利氏套升支末端</td><td>0</td><td>0.0</td><td>55.0</td><td>100</td></tr></table>"
        ),
        markscheme: [
          L("(a) Plasma proteins are too large to pass through the basement membrane / podocyte filtration slits during ultrafiltration and stay in blood",
            "(a) 血漿タンパク質は大きすぎて限外ろ過の際に基底膜や足細胞のスリットを通過できず、血液中に残る",
            "(a) 血漿蛋白分子太大，超濾時無法穿過基底膜與足細胞濾縫，故留在血液中"),
          L("(b) PCT selectively reabsorbs 100% of glucose back into blood via active Na⁺ co-transport",
            "(b) 近位尿細管が能動的な Na⁺ 共輸送によってグルコースを100%血中へ選択的再吸収する",
            "(b) PCT 藉主動 Na⁺ 協同運輸把 100% 葡萄糖選擇性重吸收回血液"),
          L("(b) Microvilli increase surface area and mitochondria supply ATP for active ion pumping",
            "(b) 微絨毛が表面積を増やし、ミトコンドリアが能動輸送のためのATPを供給する",
            "(b) 微絨毛增加表面積，大量線粒體提供主動運輸所需 ATP"),
          L("(c) As glucose, amino acids and ions are actively reabsorbed, most water (~2/3) follows out of the PCT by osmosis",
            "(c) グルコース・アミノ酸・イオンの再吸収に伴い、水（約2/3）が浸透によってPCTから流出する",
            "(c) 隨葡萄糖、氨基酸與離子被主動重吸收，大部分水分（約三分之二）藉滲透離開 PCT"),
          L("(c) Because urea remains in a ~3-fold smaller volume of water, its concentration triples (5.0 to 15.0 mmol dm⁻³)",
            "(c) 尿素はほとんど再吸収されないまま水の体積が約1/3に減るため、濃度が3倍（5.0→15.0）に上昇する",
            "(c) 尿素留在縮減至約三分之一的體積中，因此濃度升為三倍（5.0 至 15.0 mmol dm⁻³）")
        ],
        modelAnswer: L(
          "(a) Large plasma proteins (72 g dm⁻³ in blood) cannot cross the glomerular basement membrane and podocyte filtration slits during ultrafiltration, leaving 0 g dm⁻³ in Bowman's capsule. (b) In the PCT, epithelial cells with abundant microvilli and mitochondria selectively reabsorb 100% of filtered glucose via active Na⁺ co-transport, dropping filtrate glucose to 0.0 mmol dm⁻³. (c) Active reabsorption of glucose, amino acids and ions draws roughly two-thirds of the water out of the PCT by osmosis; because urea mostly stays behind in one-third of the original fluid volume, its concentration triples from 5.0 to 15.0 mmol dm⁻³.",
          "(a) 血漿タンパク質はサイズが大きいため限外ろ過の際に糸球体の基底膜や足細胞スリットを通過できず、ボーマン嚢のろ液では 0 g dm⁻³ になる。(b) 近位尿細管では微絨毛とミトコンドリアに富む細胞が Na⁺ 共輸送（能動輸送）でグルコースを100%選択的に再吸収するため 0.0 mmol dm⁻³ に下がる。(c) 溶質の能動再吸収に伴い元の水の約2/3が浸透で血中へ戻る一方、尿素はろ液にほぼ残るため、体積が約1/3になって濃度が 5.0 から 15.0 mmol dm⁻³ へ3倍に高まる。",
          "(a) 大分子血漿蛋白在超濾時無法通過基底膜與足細胞濾縫，故鮑氏囊內濃度為 0 g dm⁻³。(b) PCT 上皮細胞具豐富微絨毛與線粒體，透過主動 Na⁺ 協同運輸把 100% 葡萄糖重吸收回血液，令管液濃度降至 0.0 mmol dm⁻³。(c) 溶質被重吸收後，約三分之二的水分隨即藉滲透離開 PCT，而尿素主要留在僅餘三分之一的液體體積中，導致濃度由 5.0 升至 15.0 mmol dm⁻³（增至三倍）。"
        )
      },
      {
        id: "d3-3-q11", type: "order", ahl: true, difficulty: 2, ref: "D3.3.10", paper: "1A",
        stem: L("Arrange the osmoregulation steps in chronological order after a runner loses water by sweating and becomes mildly dehydrated.",
          "ランナーが発汗で水分を失い軽い脱水状態になった後の、浸透圧調節の段階を正しい順に並べなさい。",
          "跑手因出汗失水出現輕微脫水後，把滲透調節的步驟按時間先後排列。"),
        items: [
          L("Blood osmolarity rises above the ~300 mOsm L⁻¹ set point", "血液浸透圧が約 300 mOsm L⁻¹ の基準値より上昇する", "血液滲透壓升破約 300 mOsm L⁻¹ 的設定點"),
          L("Osmoreceptors in the hypothalamus detect the increased blood solute concentration", "視床下部の浸透圧受容器が血中溶質濃度の上昇を感知する", "下丘腦的滲透壓感受器偵測血液溶質濃度上升"),
          L("Posterior pituitary secretes more antidiuretic hormone (ADH) into the blood", "脳下垂体後葉が血液中へ抗利尿ホルモン (ADH) の分泌を増やす", "垂體後葉向血液分泌更多抗利尿激素 (ADH)"),
          L("ADH causes aquaporin water channels to be inserted into collecting duct membranes", "ADHの作用で集合管細胞膜にアクアポリン（水チャネル）が挿入される", "ADH 促使集尿管細胞膜嵌入更多水通道蛋白"),
          L("More water is reabsorbed by osmosis into the hypertonic medulla, producing a small volume of concentrated urine", "高張な髄質へ浸透によってより多くの水が再吸収され、少量の濃い尿が作られる", "更多水分藉滲透被吸回高滲髓質與血液，產生少量濃縮尿液")
        ],
        explanation: L(
          "Dehydration raises blood osmolarity → detected by hypothalamic osmoreceptors → posterior pituitary releases ADH → aquaporin insertion makes collecting ducts water-permeable → osmosis into hypertonic medulla conserves water and restores blood osmolarity.",
          "血液浸透圧上昇 → 視床下部の浸透圧受容器 → 下垂体後葉からのADH分泌 → 集合管膜へのアクアポリン挿入 → 高張髄質への水再吸収（少量の濃い尿）、の順で進みます。",
          "依序為：血液滲透壓升高 → 下丘腦滲透壓感受器偵測 → 垂體後葉分泌 ADH → 集尿管嵌入水通道蛋白 → 水滲透回高滲髓質，排出少量高濃度尿液。"
        )
      },
      {
        id: "d3-3-q12", type: "mcq", ahl: true, difficulty: 2, ref: "D3.3.9", paper: "1A",
        stem: L("Which difference between the descending and ascending limbs of the loop of Henle establishes the hypertonic medullary osmotic gradient?",
          "ヘンレループの下行脚と上行脚のどのような違いが、腎髄質に高張な浸透圧勾配を作り出すか。",
          "亨利氏套降支與升支之間哪項差異在腎髓質建立了高滲滲透梯度？"),
        options: [
          L("The descending limb is permeable to water (losing water by osmosis), whereas the ascending limb is impermeable to water and actively pumps Na⁺ and Cl⁻ ions into the medulla.",
            "下行脚は水を透して浸透で水を失うのに対し、上行脚は水を透さず Na⁺ と Cl⁻ を能動的に髄質へ汲み出す。",
            "降支透水（水分藉滲透流出），而升支不透水並主動把 Na⁺ 與 Cl⁻ 泵入髓質組織液。"),
          L("The descending limb actively pumps urea into the filtrate, whereas the ascending limb actively pumps water into the cortex.",
            "下行脚は尿素をろ液へ能動輸送し、上行脚は水を皮質へ能動輸送する。",
            "降支主動把尿素泵入濾液，升支主動把水泵入皮質。"),
          L("Both limbs are freely permeable to water, while only the descending limb pumps Na⁺ out.",
            "両脚とも水を自由に通し、下行脚だけが Na⁺ を外へ汲み出す。",
            "兩支皆自由透水，只有降支主動泵出 Na⁺。"),
          L("The ascending limb inserts aquaporins in response to ADH while the descending limb reabsorbs 100% of glucose.",
            "上行脚はADHに応じてアクアポリンを増やし、下行脚はグルコースを100%再吸収する。",
            "升支在 ADH 刺激下嵌入水通道蛋白，而降支重吸收 100% 葡萄糖。")
        ],
        answer: 0,
        explanation: L(
          "A is correct: the water-impermeable ascending limb actively pumps Na⁺/Cl⁻ out into the medullary interstitium, raising medullary osmolarity up to ~1200 mOsm L⁻¹ while drawing water osmotically out of the water-permeable descending limb.",
          "Aが正解です。水を透さない上行脚が Na⁺/Cl⁻ を能動輸送して髄質を高張にし、水を透す下行脚から浸透で水を引き出します。",
          "A 正確：不透水的升支主動泵出 Na⁺/Cl⁻ 提高髓質滲透壓，促使滲透性高的降支水分被動流出。"
        )
      },
      {
        id: "d3-3-q13", type: "multi", ahl: true, difficulty: 2, ref: "D3.3.7–10", paper: "1A",
        stem: L("Which statements accurately describe processes in the human kidney nephron? Select all that apply.",
          "ヒトの腎臓ネフロンにおける過程を正しく述べているものはどれか。すべて選びなさい。",
          "下列哪些陳述準確描述人類腎元的生理過程？選出所有適用者。"),
        options: [
          L("A wider afferent arteriole and narrower efferent arteriole create high hydrostatic pressure for ultrafiltration in the glomerulus.",
            "太い輸入細動脈と細い輸出細動脈の差により、糸球体で限外ろ過のための高いろ過圧が生じる。",
            "較寬的入球小動脈與較窄的出球小動脈在腎小球形成高靜水壓以推動超濾。"),
          L("Healthy proximal convoluted tubule cells actively reabsorb all filtered glucose and amino acids via Na⁺ co-transport.",
            "健康な近位尿細管細胞はろ過されたグルコースとアミノ酸をすべて Na⁺ 共輸送で能動的に再吸収する。",
            "健康的近曲小管細胞藉主動 Na⁺ 協同運輸重吸收全部濾出的葡萄糖與氨基酸。"),
          L("ADH increases insertion of aquaporin channels in the collecting duct, increasing water reabsorption into the hypertonic medulla.",
            "ADHは集合管へのアクアポリン挿入を増やし、高張な髄質への水再吸収を高める。",
            "ADH 增加集尿管的水通道蛋白嵌入，促進水分重吸收回高滲髓質。"),
          L("Osmolarity of filtrate reaches its highest level (~1200 mOsm L⁻¹) at the top of the ascending limb as it enters the DCT.",
            "ろ液の浸透圧は遠位尿細管へ入る上行脚の頂点で最大（約 1200 mOsm L⁻¹）になる。",
            "濾液滲透壓在升支頂端進入遠曲小管時達到最高（~1200 mOsm L⁻¹）。")
        ],
        answer: [0, 1, 2],
        explanation: L(
          "A, B and C are correct. D is false: osmolarity reaches ~1200 mOsm L⁻¹ at the bottom hairpin tip of the loop of Henle in the deep medulla, then drops to ~100 mOsm L⁻¹ (hypotonic) by the top of the ascending limb because Na⁺/Cl⁻ was pumped out while water could not leave.",
          "A・B・Cが正解です。Dは誤りで、浸透圧が最大 (~1200 mOsm L⁻¹) になるのは髄質深部の折り返し点であり、上行脚の出口では塩類が汲み出されて約 100 mOsm L⁻¹ の低張になります。",
          "A、B 和 C 正確。D 錯誤：滲透壓在髓質深處亨利氏套底端才達 ~1200 mOsm L⁻¹；升支末端因不斷泵出 Na⁺/Cl⁻ 且不透水，濾液反呈低滲 (~100 mOsm L⁻¹)。"
        )
      },
      {
        id: "d3-3-q14", type: "short", ahl: true, difficulty: 3, ref: "D3.3.9–10", paper: "2", commandTerm: "Explain", marks: 5,
        stem: L("Explain how the loop of Henle and the collecting duct work together to produce a small volume of hypertonic urine (~1100 mOsm L⁻¹) when a person is dehydrated.",
          "脱水状態にあるヒトが少量の高張尿（約 1100 mOsm L⁻¹）を作るために、ヘンレループと集合管がどのように協力して働くか説明しなさい。",
          "解釋當人處於脫水狀態時，亨利氏套與集尿管如何協同產生少量高滲尿液（約 1100 mOsm L⁻¹）。"),
        markscheme: [
          L("Ascending limb of loop of Henle is impermeable to water and actively pumps Na⁺ and Cl⁻ ions into the medulla tissue fluid",
            "ヘンレループの上行脚は水を透さず、Na⁺ と Cl⁻ を髄質組織液へ能動的に汲み出す",
            "亨利氏套升支不透水，並主動把 Na⁺ 與 Cl⁻ 泵入髓質組織液"),
          L("Descending limb loses water by osmosis, together establishing a steep hypertonic medullary gradient (up to ~1200 mOsm L⁻¹)",
            "下行脚からの水の浸透流出と相まって、髄質に急勾配の高張浸透圧勾配（最大約 1200 mOsm L⁻¹）を作る",
            "配合降支水分滲透流出，在髓質建立陡峭高滲梯度（高達 ~1200 mOsm L⁻¹）"),
          L("Dehydration raises blood osmolarity, detected by hypothalamic osmoreceptors, which trigger posterior pituitary ADH secretion",
            "脱水による血液浸透圧上昇を視床下部の浸透圧受容器が感知し、脳下垂体後葉から ADH が分泌される",
            "脫水令血液滲透壓升高，下丘腦滲透壓感受器刺激垂體後葉分泌 ADH"),
          L("ADH stimulates insertion of aquaporin channels into collecting duct cell membranes, making the duct permeable to water",
            "ADH が集合管細胞膜へのアクアポリン（水チャネル）の挿入を促し、水透過性を高める",
            "ADH 促使集尿管細胞膜嵌入水通道蛋白，提高對水的通透性"),
          L("Water exits the collecting duct by osmosis into the hypertonic medulla and blood, leaving concentrated hypertonic urine in small volume",
            "水が浸透によって集合管から高張な髄質および血中へ移動するため、少量の濃縮された高張尿が排出される",
            "水分順梯度藉滲透流出至高滲髓質與血液，留下少量且高度濃縮的高滲尿液")
        ],
        modelAnswer: L(
          "First, the loop of Henle builds a hypertonic medulla: the water-impermeable ascending limb actively pumps Na⁺ and Cl⁻ into the surrounding medullary fluid while the descending limb loses water by osmosis, creating a solute gradient up to ~1200 mOsm L⁻¹ deep in the medulla. Second, dehydration raises blood osmolarity, stimulating hypothalamic osmoreceptors and posterior pituitary secretion of ADH. ADH triggers insertion of aquaporin water channels into the collecting duct membranes; as filtrate passes down through the hypertonic medulla, water moves rapidly out by osmosis back into blood, yielding a small volume of concentrated urine (~1100 mOsm L⁻¹).",
          "まずヘンレループが髄質を高張にする：水を透さない上行脚が Na⁺/Cl⁻ を髄質へ能動輸送し、下行脚から水が浸透流出することで髄質深部に約 1200 mOsm L⁻¹ までの高張勾配が生じる。次に脱水で血液浸透圧が上がると視床下部の浸透圧受容器を介して脳下垂体後葉から ADH が分泌され、集合管細胞膜にアクアポリンが挿入される。ろ液が高張な髄質を通過する際、アクアポリンを通って水が浸透で血中へ回収されるため、少量の濃い高張尿（約 1100 mOsm L⁻¹）ができる。",
          "首先，亨利氏套建立高滲髓質：不透水的升支主動把 Na⁺ 與 Cl⁻ 泵入髓質組織液，配合降支滲透失水，使髓質深處形成高達 ~1200 mOsm L⁻¹ 的溶質梯度。其次，脫水令血液滲透壓上升，下丘腦滲透壓感受器觸發垂體後葉分泌 ADH，促使集尿管膜嵌入水通道蛋白；濾液下行穿過高滲髓質時，水分迅速順梯度滲透回血液，最終形成少量濃縮的高滲尿液（約 1100 mOsm L⁻¹）。"
        )
      },
      {
        id: "d3-3-q15", type: "short", ahl: true, difficulty: 3, ref: "D3.3.11", paper: "1B", commandTerm: "Explain", marks: 5,
        stem: L("The bar chart compares absolute blood flow to four organs during wakeful rest (total cardiac output = 5000 mL min⁻¹) and vigorous physical activity (total cardiac output = 20 000 mL min⁻¹). (a) Calculate the percentage of total cardiac output delivered to the brain at rest versus during vigorous activity. (b) Explain why the brain's percentage drops even though its physiological priority has not fallen. (c) Explain how arterioles change blood supply to skeletal muscle, gut and kidneys during vigorous physical activity.",
          "棒グラフは覚醒安静時（心拍出量 5000 mL min⁻¹）と激しい身体活動時（心拍出量 20 000 mL min⁻¹）における4器官への絶対血流量を示している。(a) 安静時と激しい活動時で、脳へ送られる血流が総心拍出量に占める割合（%）を計算しなさい。(b) 生理的重要性は低下していないのに脳の割合（%）が下がる理由を説明しなさい。(c) 激しい活動中に骨格筋・消化管・腎臓への血流が細動脈によってどのように調節されるか説明しなさい。",
          "柱狀圖比較清醒靜息（總心輸出量 5000 mL min⁻¹）與劇烈體力活動（總心輸出量 20 000 mL min⁻¹）期間流經四個器官的絕對血流量。(a) 計算靜息與劇烈活動時腦部血流佔總心輸出量的百分比。(b) 解釋為何腦部生理優先度未降，但其血流佔比卻下降。(c) 解釋劇烈活動期間小動脈如何改變流往骨骼肌、腸道與腎臟的血液供應。"),
        data: L(organFlowQuizSvg("en"), organFlowQuizSvg("ja"), organFlowQuizSvg("zh")),
        markscheme: [
          L("(a) At rest: (750 ÷ 5000) × 100 = 15.0%; During vigorous activity: (750 ÷ 20 000) × 100 = 3.75% (accept 3.8%)",
            "(a) 安静時：(750 ÷ 5000) × 100 = 15.0%；激しい活動時：(750 ÷ 20 000) × 100 = 3.75%（3.8%も可）",
            "(a) 靜息時：(750 ÷ 5000) × 100 = 15.0%；劇烈活動時：(750 ÷ 20 000) × 100 = 3.75%（接受 3.8%）"),
          L("(b) Absolute blood flow to the brain remains constant at 750 mL min⁻¹ to supply uninterrupted O₂ and glucose; the % falls only because total cardiac output quadruples (5000 to 20 000 mL min⁻¹)",
            "(b) 脳への絶対血流量は O₂ とグルコースの安定供給のため 750 mL min⁻¹ で一定であり、割合が下がるのは総心拍出量が4倍に増えるため",
            "(b) 腦部絕對血流量維持恆定在 750 mL min⁻¹ 以確保不間斷供應 O₂ 與葡萄糖；佔比下降只因總心輸出量增至四倍"),
          L("(c) Skeletal muscle arterioles vasodilate strongly (flow jumps 1000 to 16 000 mL min⁻¹) to deliver more O₂ and glucose for aerobic respiration and remove CO₂/heat",
            "(c) 骨格筋の細動脈が強く拡張し（1000→16 000）、有気呼吸のための O₂・グルコース供給と CO₂・熱の除去を増やす",
            "(c) 骨骼肌小動脈強烈舒張（流量由 1000 升至 16 000 mL min⁻¹），供應更多 O₂ 與葡萄糖供有氧呼吸並帶走 CO₂ 與熱量"),
          L("(c) Arterioles to the gut (1350 to 600 mL min⁻¹) and kidneys (1100 to 600 mL min⁻¹) vasoconstrict via sympathetic signals",
            "(c) 消化管（1350→600）と腎臓（1100→600）の細動脈は交感神経の信号により血管収縮を起こす",
            "(c) 通往腸道（1350 降至 600）及腎臟（1100 降至 600）的小動脈受交感訊號收縮"),
          L("(c) Vasoconstriction diverts blood away from digestion/filtration to maintain blood pressure and prioritise working skeletal muscles",
            "(c) 血管収縮により消化・ろ過への血流を減らし、血圧を保ちつつ働く骨格筋へ優先的に血液を配分する",
            "(c) 血管收縮把血液從消化和濾過轉調至活躍骨骼肌，並維持動脈血壓")
        ],
        modelAnswer: L(
          "(a) At rest, the brain receives (750 ÷ 5000) × 100 = 15.0% of cardiac output; during vigorous activity, (750 ÷ 20 000) × 100 = 3.75%. (b) Absolute brain blood flow stays strictly constant at 750 mL min⁻¹ across sleep, rest and exercise so neurons always receive O₂ and glucose; its percentage share falls only because total cardiac output quadruples to 20 000 mL min⁻¹. (c) During vigorous activity, arterioles supplying skeletal muscles vasodilate markedly (increasing flow 16-fold to 16 000 mL min⁻¹) to meet high respiration demand, while sympathetic vasoconstriction narrows arterioles to the gut (1350 → 600 mL min⁻¹) and kidneys (1100 → 600 mL min⁻¹), diverting blood toward active muscles.",
          "(a) 脳への割合は安静時 (750 ÷ 5000) × 100 = 15.0%、激しい運動時 (750 ÷ 20 000) × 100 = 3.75% である。(b) 脳への絶対血流量は常に 750 mL min⁻¹ で一定に保たれており、割合が下がったのは全体の心拍出量が4倍になったからである。(c) 運動時は骨格筋の細動脈が大きく血管拡張して血流を 16 000 mL min⁻¹ へ増やし呼吸需要を満たす一方、消化管（1350→600）や腎臓（1100→600）の細動脈が血管収縮して筋肉へ血液を優先配分する。",
          "(a) 靜息時腦部佔心輸出量的 (750 ÷ 5000) × 100 = 15.0%，劇烈活動時則為 (750 ÷ 20 000) × 100 = 3.75%。(b) 腦部絕對血流量始終恆定在 750 mL min⁻¹ 以維持神經元 O₂ 與葡萄糖供應，百分比下降僅因總心輸出量倍增四倍至 20 000 mL min⁻¹。(c) 劇烈活動時骨骼肌小動脈強烈舒張（血流量暴增 16 倍至 16 000 mL min⁻¹）以滿足呼吸需求，而通往腸道（1350 → 600）與腎臟（1100 → 600）的小動脈收縮，把血液重新分配給工作的骨骼肌。"
        )
      },
      {
        id: "d3-3-q16", type: "match", ahl: true, difficulty: 2, ref: "D3.3.7–11", paper: "1A",
        stem: L("Match each HL kidney or vascular structure with its specific physiological role.",
          "HLの腎臓または循環調節の各構造と、その具体的な働きを組み合わせなさい。",
          "把各項 HL 腎臟或血管結構與其特定生理功能配對。"),
        pairs: [
          { left: L("Podocytes & basement membrane", "足細胞と基底膜", "足細胞與基底膜"),
            right: L("Retain plasma proteins and blood cells during glomerular ultrafiltration", "限外ろ過の際に血漿タンパク質と血球を血中にとどめる", "在腎小球超濾時阻留血漿蛋白與血細胞") },
          { left: L("Proximal convoluted tubule (PCT)", "近位尿細管 (PCT)", "近曲小管 (PCT)"),
            right: L("Reabsorbs 100% of glucose and amino acids via active Na⁺ co-transport", "能動的な Na⁺ 共輸送でグルコースとアミノ酸を100%再吸収する", "藉主動 Na⁺ 協同運輸重吸收 100% 葡萄糖與氨基酸") },
          { left: L("Ascending limb of loop of Henle", "ヘンレループ上行脚", "亨利氏套升支"),
            right: L("Impermeable to water; pumps Na⁺/Cl⁻ out to build hypertonic medulla", "水を通さず Na⁺/Cl⁻ を汲み出して高張な髄質を作る", "不透水並主動泵出 Na⁺/Cl⁻ 建立高滲髓質") },
          { left: L("Cerebral arterioles", "脳の細動脈", "腦部小動脈"),
            right: L("Autoregulate to keep absolute brain blood flow ~750 mL min⁻¹ across rest and exercise", "自己調節により安静時・運動時を通じて脳の絶対血流を約 750 mL min⁻¹ に保つ", "藉自我調節在靜息與運動時維持腦部絕對血流量 ~750 mL min⁻¹") }
        ],
        explanation: L(
          "Glomerular basement membrane and podocytes block plasma proteins; PCT reabsorbs all glucose and amino acids; the water-impermeable ascending loop of Henle establishes the medullary gradient; and cerebral arterioles maintain constant brain blood flow.",
          "糸球体の基底膜と足細胞はタンパク質を遮断し、PCTはグルコース等を全量再吸収し、上行脚は髄質の高張勾配を作り、脳細動脈は一定の絶対血流量を保ちます。",
          "基底膜與足細胞阻留血漿蛋白；PCT 重吸收全部葡萄糖與氨基酸；升支建立高滲髓質梯度；腦部小動脈維持恆定腦血流量。"
        )
      }
    ]
  });
})();
