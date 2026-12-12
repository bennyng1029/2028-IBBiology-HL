/* Widget: population-dynamics — IB Biology C4.1 (Populations and communities).
   Tab 0 (C4.1.4-C4.1.8): Sigmoid growth curve (Linear vs log10(N) scale, K & r sliders,
     exponential/transitional/plateau phases with density-dependent feedback around K)
     + compact Lincoln Index capture-mark-recapture sampler & 5 assumptions.
   Tab 1 (C4.1.15): Species association chi-squared (χ²) 2×2 contingency explorer,
     visual quadrat map, presets (positive / negative / no association), live O/E/(O-E)²/E
     breakdown, df=1 & 3.841 (p=0.05) threshold bar, and H₀ vs H₁ conclusion. */
(function () {
  "use strict";

  var L = function (en, ja, zh, ko) { return { en: en, ja: ja, zh: zh, ko: ko }; };
  var CSS_ID = "w-population-dynamics-css";

  var CSS = [
    ".w-population-dynamics{color:var(--ink);font-size:.94rem;line-height:1.45;max-width:100%;overflow-x:clip}",
    ".w-population-dynamics,.w-population-dynamics *{box-sizing:border-box}",
    ".w-population-dynamics [hidden]{display:none!important}",
    ".w-population-dynamics .wl-tabs button{min-height:2.5rem}",
    ".w-population-dynamics .wl-stage{display:grid;gap:.45rem;align-content:start;border-radius:var(--radius);padding:.4rem}",
    ".w-population-dynamics .wl-stage svg{display:block;width:100%;height:auto;max-height:var(--stage-max)}",
    ".w-population-dynamics .wl-stage svg text{fill:var(--ink)}",
    ".w-population-dynamics .wl-panel{gap:.55rem}",
    ".w-population-dynamics .pd-btn-row{display:flex;flex-wrap:wrap;gap:.4rem}",
    ".w-population-dynamics .pd-btn{font:inherit;font-size:.86rem;font-weight:700;min-height:2.5rem;padding:.35rem .75rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;line-height:1.2;flex:1 1 auto;text-align:center}",
    ".w-population-dynamics .pd-btn:hover{background:var(--surface-2);border-color:var(--ink)}",
    ".w-population-dynamics .pd-btn[aria-pressed='true']{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-population-dynamics .pd-btn:focus-visible,.w-population-dynamics input:focus-visible,.w-population-dynamics summary:focus-visible,.w-population-dynamics .wl-tabs button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
    ".w-population-dynamics .pd-sliders{display:grid;gap:.45rem}",
    ".w-population-dynamics .pd-slider{display:grid;grid-template-columns:1fr auto;gap:.15rem .5rem;align-items:center;font-size:.88rem;font-weight:600}",
    ".w-population-dynamics .pd-slider output{font-variant-numeric:tabular-nums;font-weight:700;color:var(--accent-ink);text-align:right;white-space:nowrap}",
    ".w-population-dynamics .pd-slider input[type='range']{grid-column:1/-1;width:100%;min-height:2.5rem;margin:0;accent-color:var(--accent);cursor:pointer}",
    ".w-population-dynamics .pd-card{background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);padding:.5rem .7rem;font-size:.88rem;line-height:1.45}",
    ".w-population-dynamics .pd-card--accent{background:var(--accent-soft);border-color:var(--accent);border-left:4px solid var(--accent)}",
    ".w-population-dynamics .pd-card--good{background:var(--good-soft);border-color:var(--good);border-left:4px solid var(--good)}",
    ".w-population-dynamics .pd-card--warn{background:var(--warn-soft);border-color:var(--warn);border-left:4px solid var(--warn)}",
    ".w-population-dynamics .pd-card--bad{background:var(--bad-soft);border-color:var(--bad);border-left:4px solid var(--bad)}",
    ".w-population-dynamics .pd-card--theme{background:var(--theme-c-soft);border-color:var(--theme-c);border-left:4px solid var(--theme-c)}",
    ".w-population-dynamics .pd-card p{margin:0}",
    ".w-population-dynamics .pd-card p+p{margin-top:.3rem}",
    ".w-population-dynamics .pd-details{border:1px solid var(--line-strong);border-radius:var(--radius);background:var(--surface)}",
    ".w-population-dynamics .pd-details>summary{cursor:pointer;font-weight:700;font-size:.88rem;min-height:2.5rem;padding:.4rem .7rem;display:flex;align-items:center;justify-content:space-between;gap:.4rem;color:var(--accent-ink)}",
    ".w-population-dynamics .pd-details[open]>summary{border-bottom:1px solid var(--line);background:var(--surface-2)}",
    ".w-population-dynamics .pd-details-body{padding:.55rem .7rem;display:grid;gap:.5rem}",
    ".w-population-dynamics .pd-formula{background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);padding:.45rem .65rem;font-size:.88rem;font-variant-numeric:tabular-nums}",
    ".w-population-dynamics .pd-assump{margin:0;padding-left:1.25rem;font-size:.82rem;color:var(--ink-2);display:grid;gap:.2rem}",
    ".w-population-dynamics .pd-assump li{margin:0}",
    ".w-population-dynamics .pd-cells{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.45rem}",
    ".w-population-dynamics .pd-cell{background:var(--surface);border:1.5px solid var(--line-strong);border-radius:var(--radius);padding:.4rem .45rem;display:grid;gap:.3rem;min-width:0}",
    ".w-population-dynamics .pd-cell--both{border-top:3px solid var(--accent);background:var(--accent-soft)}",
    ".w-population-dynamics .pd-cell--a{border-top:3px solid var(--theme-c);background:var(--theme-c-soft)}",
    ".w-population-dynamics .pd-cell--b{border-top:3px solid var(--ahl);background:var(--ahl-soft)}",
    ".w-population-dynamics .pd-cell--none{border-top:3px solid var(--line-strong);background:var(--surface-2)}",
    ".w-population-dynamics .pd-cell-lbl{font-size:.78rem;font-weight:700;line-height:1.2;color:var(--ink);display:flex;align-items:center;gap:.3rem;min-width:0}",
    ".w-population-dynamics .pd-cell-sym{flex:none;font-size:.85rem;line-height:1}",
    ".w-population-dynamics .pd-stepper{display:flex;align-items:stretch;gap:.25rem;min-width:0}",
    ".w-population-dynamics .pd-step-btn{font:inherit;font-size:1rem;font-weight:800;min-width:2.5rem;min-height:2.5rem;padding:0;border:1.5px solid var(--line-strong);border-radius:var(--radius);background:var(--surface);color:var(--ink);cursor:pointer;display:inline-grid;place-items:center;flex:none}",
    ".w-population-dynamics .pd-step-btn:hover:not(:disabled){background:var(--surface-2);border-color:var(--ink)}",
    ".w-population-dynamics .pd-step-btn:disabled{opacity:.45;cursor:not-allowed}",
    ".w-population-dynamics .pd-num{font:inherit;font-size:.92rem;font-weight:700;font-variant-numeric:tabular-nums;min-height:2.5rem;min-width:0;width:100%;flex:1 1 2.5rem;text-align:center;border:1.5px solid var(--line-strong);border-radius:var(--radius);background:var(--surface);color:var(--ink);padding:.2rem .15rem;-moz-appearance:textfield}",
    ".w-population-dynamics .pd-num::-webkit-outer-spin-button,.w-population-dynamics .pd-num::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}",
    ".w-population-dynamics .pd-totals{font-size:.8rem;color:var(--ink-2);display:flex;flex-wrap:wrap;gap:.2rem .7rem;font-variant-numeric:tabular-nums;padding:.25rem .45rem;background:var(--surface-2);border-radius:var(--radius);border:1px solid var(--line)}",
    ".w-population-dynamics .pd-table-wrap{overflow-x:auto;max-width:100%;border:1px solid var(--line-strong);border-radius:var(--radius);background:var(--surface)}",
    ".w-population-dynamics .pd-table{width:100%;border-collapse:collapse;font-size:.8rem;font-variant-numeric:tabular-nums;margin:0}",
    ".w-population-dynamics .pd-table th,.w-population-dynamics .pd-table td{padding:.3rem .4rem;border-bottom:1px solid var(--line);text-align:right;white-space:nowrap}",
    ".w-population-dynamics .pd-table th:first-child,.w-population-dynamics .pd-table td:first-child{text-align:left;white-space:normal}",
    ".w-population-dynamics .pd-table th{background:var(--surface-2);font-weight:700;color:var(--ink)}",
    ".w-population-dynamics .pd-table tr:last-child td{border-bottom:0;font-weight:800;background:var(--surface-2)}",
    ".w-population-dynamics .pd-stat-row{display:flex;flex-wrap:wrap;gap:.25rem .8rem;font-size:.84rem;font-variant-numeric:tabular-nums;align-items:baseline}",
    ".w-population-dynamics .pd-verdict{font-weight:700}",
    ".w-population-dynamics .wl-legend i.pd-sw-line{width:1.3rem;height:0;border-radius:0;border:0;border-top:3px solid var(--ink)}",
    ".w-population-dynamics .wl-legend i.pd-sw-dash{width:1.3rem;height:0;border-radius:0;border:0;border-top:2.5px dashed var(--ink)}",
    ".w-population-dynamics .wl-exam{border-radius:var(--radius);font-size:.86rem}",
    "@media (max-width:420px){.w-population-dynamics .pd-btn{padding:.35rem .5rem;font-size:.82rem}.w-population-dynamics .pd-table th,.w-population-dynamics .pd-table td{padding:.25rem .3rem;font-size:.76rem}}",
    "@media (prefers-reduced-motion:reduce){.w-population-dynamics *{transition:none!important;animation:none!important}}"
  ].join("\n");

  var T = {
    tab0: L("Growth curve & Lincoln index", "個体群成長とリンカーン指数", "種群增長與林肯指數", "개체군 생장과 링컨 지수"),
    tab1: L("Chi-squared (χ²) test", "カイ二乗検定 (χ²)", "卡方檢定 (χ²)", "카이제곱 검정 (χ²)"),
    /* Tab 0 */
    linearBtn: L("Linear y-axis (N)", "通常目盛 (N)", "線性縱軸 (N)", "선형 세로축 (N)"),
    logBtn: L("Logarithmic y-axis (log₁₀ N)", "対数目盛 (log₁₀ N)", "對數縱軸 (log₁₀ N)", "로그 세로축 (log₁₀ N)"),
    sliderK: L("Carrying capacity (K)", "環境収容力 (carrying capacity, K)", "環境承載力 (carrying capacity, K)", "환경 수용력 (carrying capacity, K)"),
    sliderR: L("Intrinsic growth rate (r)", "内的自然増加率 (intrinsic growth rate, r)", "內稟增長率 (intrinsic growth rate, r)", "내적 자연 증가율 (intrinsic growth rate, r)"),
    timeAxis: L("Time (t)", "時間 (t)", "時間 (t)", "시간 (t)"),
    popAxis: L("Population size (N)", "個体数 (N)", "種群大小 (N)", "개체군 크기 (N)"),
    logAxis: L("log₁₀(N)", "log₁₀(N)", "log₁₀(N)", "log₁₀(N)"),
    phaseExp: L("1. Exponential phase", "1. 指数増殖期 (exponential phase)", "1. 指數期 (exponential phase)", "1. 지수 생장기 (exponential phase)"),
    phaseTrans: L("2. Transitional phase", "2. 移行期 (transitional phase)", "2. 過渡期 (transitional phase)", "2. 전환기 (transitional phase)"),
    phasePlat: L("3. Plateau phase", "3. 定常期 (plateau phase)", "3. 穩定期 (plateau phase)", "3. 정지기 (plateau phase)"),
    phaseExpShort: L("Exp.", "指数期", "指數期", "지수기"),
    phaseTransShort: L("Trans.", "移行期", "過渡期", "전환기"),
    phasePlatShort: L("Plateau", "定常期", "穩定期", "정지기"),
    legK: L("Carrying capacity (K)", "環境収容力 (K)", "環境承載力 (K)", "환경 수용력 (K)"),
    legCurve: L("Population N(t)", "個体数 N(t)", "種群數量 N(t)", "개체 수 N(t)"),
    legExpRef: L("Pure exponential line", "指数成長の直線", "純指數增長直線", "순수 지수 생장 직선"),
    msgLinear: L(
      "<strong>Sigmoid (S-shaped) curve:</strong> growth accelerates in the <strong>exponential phase</strong>, slows as density-dependent limiting factors intensify in the <strong>transitional phase</strong>, and fluctuates around <strong>K</strong> in the <strong>plateau phase</strong> via negative feedback.",
      "<strong>S字（シグモイド）曲線：</strong><strong>指数増殖期</strong>に急増し、<strong>移行期</strong>では密度依存的な制限要因により減速し、<strong>定常期</strong>では負のフィードバックによって<strong>環境収容力 (K)</strong> の周りで変動します。",
      "<strong>S 形（Sigmoid）曲線：</strong>種群在<strong>指數期</strong>急速增長，在<strong>過渡期</strong>因密度依賴性限制因素加劇而減慢，並在<strong>穩定期</strong>透過負反饋在<strong>環境承載力 (K)</strong> 上下波動。",
      "<strong>S자형(시그모이드) 곡선:</strong> <strong>지수 생장기</strong>에 급증하다가 <strong>전환기</strong>에 밀도 의존적 제한 요인이 강해지며 둔화되고, <strong>정지기</strong>에는 음성 피드백을 통해 <strong>환경 수용력(K)</strong> 주변에서 오르내린다."
    ),
    msgLog: L(
      "<strong>Logarithmic scale test (C4.1.7):</strong> true exponential growth appears as a <strong>straight line</strong> on a log₁₀(N) plot. When the curve bends below the dashed line, environmental resistance has started slowing growth.",
      "<strong>対数目盛による検証 (C4.1.7)：</strong>真の指数増殖期は log₁₀(N) グラフ上で<strong>直線</strong>になります。曲線が破線より下に曲がり始めると、環境抵抗によって成長が減速しています。",
      "<strong>對數縱軸測試 (C4.1.7)：</strong>在 log₁₀(N) 圖上，真正的指數增長會呈現為<strong>直線</strong>。當曲線向下彎離虛線時，表示環境阻力已開始減慢增長。",
      "<strong>로그 척도 검증 (C4.1.7):</strong> 진정한 지수 생장기는 log₁₀(N) 그래프에서 <strong>직선</strong>으로 나타난다. 곡선이 점선 아래로 휘기 시작하면 환경 저항이 생장을 늦추고 있음을 뜻한다."
    ),
    lincolnSummary: L(
      "Lincoln index sampler (C4.1.4)",
      "リンカーン指数サンプラー (Lincoln index, C4.1.4)",
      "林肯指數採樣器 (Lincoln index, C4.1.4)",
      "링컨 지수 표본 추출기 (Lincoln index, C4.1.4)"
    ),
    lincolnM: L("M: Marked in 1st sample", "M: 第1回で標識した数", "M：第一次樣本標記數", "M: 1차 표본 표지 개체 수"),
    lincolnN: L("n: Total in 2nd sample", "n: 第2回の総捕獲数", "n：第二次樣本總數", "n: 2차 표본 전체 개체 수"),
    lincolnRecap: L("m: Marked recaptured", "m: 再捕獲された標識数", "m：第二次重捕已標記數", "m: 재포획된 표지 개체 수"),
    lincolnEst: L("Estimated population", "推定個体数", "估算種群大小", "추정 개체군 크기"),
    lincolnAssumpH: L("5 assumptions of capture–mark–release–recapture:", "標識再捕法 (capture–mark–release–recapture) の5つの仮定：", "捕捉—標記—釋放—重捕法的 5 項假設：", "포획-표지-방사-재포획법의 5가지 가정:"),
    lincolnAssumps: [
      L("Closed population (no births, deaths, immigration, or emigration).", "閉鎖個体群である（出生・死亡・移入・移出がない）。", "封閉種群（採樣期間沒有出生、死亡、遷入或遷出）。", "닫힌 개체군이다(출생, 사망, 이입, 이출이 없음)."),
      L("Marked individuals mix randomly back into the population.", "標識個体は個体群内に無作為に混ざる。", "已標記個體隨機均勻混回種群中。", "표지된 개체가 개체군 내에 무작위로 고르게 섞인다."),
      L("Marks persist and are not lost before recapture.", "標識は再捕獲まで消えたり外れたりしない。", "標記持久，在重捕前不會脫落或褪色。", "표지가 재포획 전까지 지워지거나 떨어지지 않는다."),
      L("Marks are harmless (no effect on survival or predation risk).", "標識は無害である（生存率や捕食されやすさに影響しない）。", "標記無害（不影響存活率或被捕食風險）。", "표지가 해롭지 않다(생존이나 포식 위험에 영향을 주지 않음)."),
      L("Equal catchability of marked and unmarked individuals.", "標識個体と未標識個体の捕獲されやすさは等しい。", "已標記與未標記個體被捕獲的機會均等。", "표지 개체와 미표지 개체가 포획될 확률이 같다.")
    ],
    exam0: L(
      "On a log₁₀(N) plot, the exponential phase is a straight line. Carrying capacity (K) is maintained by density-dependent negative feedback; Lincoln index N = (M × n) / m estimates motile populations (yeast/duckweed model sigmoid growth).",
      "log₁₀(N) グラフでは指数増殖期が直線になる。環境収容力 (K) は密度依存的な負のフィードバックで保たれる。移動性動物にはリンカーン指数 N = (M × n) / m を用いる（酵母やウキクサでS字成長をモデル化）。",
      "在 log₁₀(N) 圖上，指數期呈直線。環境承載力 (K) 由密度依賴性負反饋維持；林肯指數 N = (M × n) / m 用於估算可動動物種群（實驗可用酵母或浮萍模擬 S 形增長）。",
      "log₁₀(N) 그래프에서 지수 생장기는 직선으로 나타난다. 환경 수용력(K)은 밀도 의존적 음성 피드백으로 유지되며, 링컨 지수 N = (M × n) / m은 이동성 개체군 크기를 추정한다(효모/개구리밥으로 S자형 생장 모델링)."
    ),
    /* Tab 1 */
    presetPos: L("Positive association", "正の関連", "正相關", "양의 연관성"),
    presetNeg: L("Negative association", "負の関連", "負相關", "음의 연관성"),
    presetNone: L("No association", "関連なし", "無顯著關聯", "연관성 없음"),
    cellBoth: L("Both (A+ B+)", "両方あり (A+ B+)", "兩者皆有 (A+ B+)", "모두 있음 (A+ B+)"),
    cellA: L("A only (A+ B−)", "Aのみ (A+ B−)", "僅有 A (A+ B−)", "A만 있음 (A+ B−)"),
    cellB: L("B only (A− B+)", "Bのみ (A− B+)", "僅有 B (A− B+)", "B만 있음 (A− B+)"),
    cellNone: L("Neither (A− B−)", "両方なし (A− B−)", "兩者皆無 (A− B−)", "모두 없음 (A− B−)"),
    legBoth: L("Both A & B", "A・B両方", "A 與 B 共存", "A와 B 모두"),
    legA: L("Species A only", "種Aのみ", "僅物種 A", "종 A만"),
    legB: L("Species B only", "種Bのみ", "僅物種 B", "종 B만"),
    legNeither: L("Neither", "どちらもなし", "兩者皆無", "모두 없음"),
    svgQuadTitle: L("Quadrats (N = {n})", "コドラート (N = {n})", "樣方分佈圖 (N = {n})", "방형구 (N = {n})"),
    svgBarTitle: L("χ² vs critical (3.841)", "χ² と臨界値 (3.841)", "χ² 與臨界值 (3.841)", "χ² 대 임계값 (3.841)"),
    svgEmpty: L("Set at least 1 quadrat", "コドラート数を1以上に設定", "請設定至少 1 個樣方", "방형구를 1개 이상 설정하시오"),
    critLbl: L("Critical = 3.841", "臨界値 = 3.841", "臨界值 = 3.841", "임계값 = 3.841"),
    thCell: L("Cell", "区分", "類別", "항목"),
    thO: L("O", "O (観測)", "O (觀察)", "O (관측)"),
    thE: L("E", "E (期待)", "E (期望)", "E (기대)"),
    thContrib: L("(O−E)²/E", "(O−E)²/E", "(O−E)²/E", "(O−E)²/E"),
    totalRow: L("Total", "合計", "總計", "합계"),
    rowTotals: L("Totals: A+ = {ap}, A− = {am} · B+ = {bp}, B− = {bm} · N = {n}", "合計: A+ = {ap}, A− = {am} · B+ = {bp}, B− = {bm} · N = {n}", "總數：A+ = {ap}，A− = {am} · B+ = {bp}，B− = {bm} · N = {n}", "합계: A+ = {ap}, A− = {am} · B+ = {bp}, B− = {bm} · N = {n}"),
    statSummary: L("df = 1 · Critical value (p = 0.05) = 3.841", "自由度 df = 1 · 臨界値 (p = 0.05) = 3.841", "自由度 df = 1 · 臨界值 (p = 0.05) = 3.841", "자유도 df = 1 · 임계값 (p = 0.05) = 3.841"),
    verdictUndefined: L(
      "<strong>Test undefined:</strong> both Species A and Species B must each have at least one present and one absent quadrat (no zero row or column total).",
      "<strong>検定不可：</strong>種A・種Bともに「あり」と「なし」の両方が1以上必要です（行や列の合計が0だと期待度数 E = 0 になります）。",
      "<strong>無法進行檢定：</strong>物種 A 和物種 B 必須各自至少有一個出現及一個沒有出現的樣方（不可有行或列總和為 0）。",
      "<strong>검정 불가:</strong> 종 A와 종 B 모두 출현한 방형구와 출현하지 않은 방형구가 각각 1개 이상 있어야 한다(행 또는 열 합계가 0이면 계산 불가)."
    ),
    verdictPos: L(
      "<strong>Reject null hypothesis (H₀); support alternative hypothesis (H₁):</strong> χ² = {chi} ≥ 3.841 (p < 0.05). Significant <strong>positive association</strong> (observed co-occurrence {ob} > expected {eb}), e.g. shared microhabitat or mutualism.",
      "<strong>帰無仮説 (H₀) を棄却し、対立仮説 (H₁) を支持：</strong> χ² = {chi} ≥ 3.841 (p < 0.05)。有意な<strong>正の関連</strong>（両方ありの観測値 {ob} > 期待値 {eb}）。例：共通の微環境や相利共生。",
      "<strong>拒絕零假設 (H₀)，支持對立假設 (H₁)：</strong>χ² = {chi} ≥ 3.841 (p < 0.05)。顯示顯著<strong>正相關</strong>（共存觀察值 {ob} > 期望值 {eb}），例如共同偏好潮濕微生境或互利共生。",
      "<strong>귀무 가설(H₀) 기각, 대립 가설(H₁) 지지:</strong> χ² = {chi} ≥ 3.841 (p < 0.05). 유의한 <strong>양의 연관성</strong>(공존 관측값 {ob} > 기대값 {eb})이 있다(예: 같은 미세 서식지 선호 또는 상리 공생)."
    ),
    verdictNeg: L(
      "<strong>Reject null hypothesis (H₀); support alternative hypothesis (H₁):</strong> χ² = {chi} ≥ 3.841 (p < 0.05). Significant <strong>negative association</strong> (observed co-occurrence {ob} < expected {eb}), e.g. competitive exclusion or allelopathy.",
      "<strong>帰無仮説 (H₀) を棄却し、対立仮説 (H₁) を支持：</strong> χ² = {chi} ≥ 3.841 (p < 0.05)。有意な<strong>負の関連</strong>（両方ありの観測値 {ob} < 期待値 {eb}）。例：競争的排除やアレロパシー。",
      "<strong>拒絕零假設 (H₀)，支持對立假設 (H₁)：</strong>χ² = {chi} ≥ 3.841 (p < 0.05)。顯示顯著<strong>負相關</strong>（共存觀察值 {ob} < 期望值 {eb}），例如競爭排斥或他感作用 (allelopathy)。",
      "<strong>귀무 가설(H₀) 기각, 대립 가설(H₁) 지지:</strong> χ² = {chi} ≥ 3.841 (p < 0.05). 유의한 <strong>음의 연관성</strong>(공존 관측값 {ob} < 기대값 {eb})이 있다(예: 경쟁 배타 또는 타감 작용)."
    ),
    verdictNone: L(
      "<strong>Do not reject null hypothesis (H₀):</strong> χ² = {chi} < 3.841 (p > 0.05). <strong>No significant association</strong> between Species A and Species B — their distributions are consistent with chance.",
      "<strong>帰無仮説 (H₀) を棄却できない（受容）：</strong> χ² = {chi} < 3.841 (p > 0.05)。種Aと種Bの間に<strong>有意な関連はありません</strong>（独立に分布）。",
      "<strong>未能拒絕（接受）零假設 (H₀)：</strong>χ² = {chi} < 3.841 (p > 0.05)。物種 A 與物種 B 之間<strong>無顯著關聯</strong>，兩者分佈符合獨立隨機分佈。",
      "<strong>귀무 가설(H₀)을 기각할 수 없다:</strong> χ² = {chi} < 3.841 (p > 0.05). 종 A와 종 B 사이에 <strong>유의한 연관성이 없다</strong>(무작위 독립 분포)."
    ),
    smallExpWarn: L(
      "Note: At least one expected value E < 5 ({minE}); in field investigations, sample more quadrats so all E ≥ 5.",
      "注意：期待度数 E < 5 のセルがあります（最小 {minE}）。実際の調査ではすべての E ≥ 5 になるようコドラート数を増やします。",
      "注意：至少一個期望頻數 E < 5（最小為 {minE}）；野外調查時應增加樣方數目，使所有 E ≥ 5。",
      "참고: 기대 빈도 E < 5인 칸이 있다(최소 {minE}). 실제 조사에서는 모든 E ≥ 5가 되도록 방형구 수를 늘린다."
    ),
    chiDetailsH: L("Chi-squared steps & hypotheses", "計算式と仮説 (H₀ / H₁)", "卡方計算步驟與假設 (H₀ / H₁)", "카이제곱 계산 단계와 가설 (H₀ / H₁)"),
    chiDetailsBody: L(
      "<strong>H₀ (null hypothesis):</strong> no association between the two species. <strong>H₁ (alternative hypothesis):</strong> there is a significant association. Expected frequency <strong>E = (row total × col total) / grand total</strong>. Degrees of freedom <strong>df = (2 − 1)(2 − 1) = 1</strong>, giving critical value <strong>3.841</strong> at p = 0.05.",
      "<strong>帰無仮説 (H₀)：</strong>2種に関連はない。<strong>対立仮説 (H₁)：</strong>2種に有意な関連がある。期待度数 <strong>E = (行の合計 × 列の合計) ÷ 総計</strong>。自由度 <strong>df = (2 − 1)(2 − 1) = 1</strong>、p = 0.05 の臨界値は <strong>3.841</strong>。",
      "<strong>零假設 (H₀)：</strong>兩物種之間沒有關聯。<strong>對立假設 (H₁)：</strong>兩物種之間存在顯著關聯。期望頻數 <strong>E = (行總計 × 列總計) / 總數</strong>。自由度 <strong>df = (2 − 1)(2 − 1) = 1</strong>，在 p = 0.05 下的臨界值為 <strong>3.841</strong>。",
      "<strong>귀무 가설(H₀):</strong> 두 종 사이에 연관성이 없다. <strong>대립 가설(H₁):</strong> 두 종 사이에 유의한 연관성이 있다. 기대 빈도 <strong>E = (행 합계 × 열 합계) / 전체 합계</strong>. 자유도 <strong>df = (2 − 1)(2 − 1) = 1</strong>이며, p = 0.05에서 임계값은 <strong>3.841</strong>이다."
    ),
    exam1: L(
      "Always state H₀ (no association) and H₁ (significant association), calculate E = (row × col) / N, use df = (r−1)(c−1) = 1, and compare χ² against 3.841 (p = 0.05). Check O vs E to tell positive from negative association.",
      "必ず H₀（関連なし）と H₁（有意な関連あり）を明記し、E = (行合計×列合計)/N、自由度 df = 1、臨界値 3.841 (p = 0.05) と比較する。正・負の関連は「両方あり」の O と E の大小で判断する。",
      "作答時須寫明零假設 (H₀：無關聯) 與對立假設 (H₁：有顯著關聯)，以 E = (行×列)/總數計算期望值，自由度 df = 1，與臨界值 3.841 (p = 0.05) 比較，並比較 O 與 E 區分正相關或負相關。",
      "항상 H₀(연관성 없음)와 H₁(유의한 연관성 있음)을 서술하고, E = (행 합계 × 열 합계)/N과 자유도 df = 1을 구해 χ²를 임계값 3.841(p = 0.05)과 비교한다. 양/음의 연관성은 O와 E를 비교해 구분한다."
    ),
    examBadge: L("Exam", "試験", "考試", "시험"),
    decReject: L("χ² ≥ 3.841 · Reject H₀", "χ² ≥ 3.841 · H₀ 棄却", "χ² ≥ 3.841 · 拒絕 H₀", "χ² ≥ 3.841 · H₀ 기각"),
    decAccept: L("χ² < 3.841 · Do not reject H₀", "χ² < 3.841 · H₀ を棄却しない", "χ² < 3.841 · 不拒絕 H₀", "χ² < 3.841 · H₀ 기각 안 함")
  };

  var PRESETS = {
    pos: { both: 11, aOnly: 2, bOnly: 2, neither: 10 },
    neg: { both: 2, aOnly: 10, bOnly: 10, neither: 3 },
    none: { both: 8, aOnly: 5, bOnly: 5, neither: 7 }
  };

  var N0 = 15;
  var T_MAX = 50;

  function clamp(x, lo, hi) { return x < lo ? lo : (x > hi ? hi : x); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fmt(s, vars) {
    return String(s).replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] != null ? vars[k] : m; });
  }
  function mk(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* Logistic growth curve with density-dependent negative feedback oscillations around K */
  function logisticDet(tVal, K, r) {
    var ratio = (K - N0) / N0;
    return K / (1 + ratio * Math.exp(-r * tVal));
  }
  function popAt(tVal, K, r) {
    var det = logisticDet(tVal, K, r);
    var u = det / K;
    if (u <= 0.88) return det;
    var w = (u - 0.88) / 0.12;
    var osc = 0.05 * K * (w * w) * (0.65 * Math.sin(0.85 * tVal) + 0.35 * Math.sin(1.45 * tVal + 0.7));
    return Math.max(1, det + osc);
  }
  function phaseTimes(K, r) {
    var ratio = (K - N0) / N0;
    var t1 = Math.log(ratio * (0.18 / 0.82)) / r;
    var t2 = Math.log(ratio * (0.92 / 0.08)) / r;
    return {
      t1: clamp(t1, 0.5, T_MAX - 1),
      t2: clamp(t2, 1.0, T_MAX)
    };
  }

  /* Exact 2x2 Pearson Chi-squared calculation */
  function computeChi2(counts) {
    var o1 = Math.max(0, Math.round(counts.both));
    var o2 = Math.max(0, Math.round(counts.aOnly));
    var o3 = Math.max(0, Math.round(counts.bOnly));
    var o4 = Math.max(0, Math.round(counts.neither));
    var r1 = o1 + o2;
    var r2 = o3 + o4;
    var c1 = o1 + o3;
    var c2 = o2 + o4;
    var N = r1 + r2;
    if (N === 0 || r1 === 0 || r2 === 0 || c1 === 0 || c2 === 0) {
      return {
        valid: false,
        N: N,
        r1: r1, r2: r2, c1: c1, c2: c2,
        cells: [
          { O: o1, E: N ? (r1 * c1) / N : 0, contrib: 0 },
          { O: o2, E: N ? (r1 * c2) / N : 0, contrib: 0 },
          { O: o3, E: N ? (r2 * c1) / N : 0, contrib: 0 },
          { O: o4, E: N ? (r2 * c2) / N : 0, contrib: 0 }
        ],
        chi2: NaN,
        df: 1,
        critical: 3.841,
        minE: 0,
        direction: "undefined"
      };
    }
    var e1 = (r1 * c1) / N;
    var e2 = (r1 * c2) / N;
    var e3 = (r2 * c1) / N;
    var e4 = (r2 * c2) / N;
    var k1 = ((o1 - e1) * (o1 - e1)) / e1;
    var k2 = ((o2 - e2) * (o2 - e2)) / e2;
    var k3 = ((o3 - e3) * (o3 - e3)) / e3;
    var k4 = ((o4 - e4) * (o4 - e4)) / e4;
    var chi2 = k1 + k2 + k3 + k4;
    var minE = Math.min(e1, e2, e3, e4);
    var direction = "none";
    if (chi2 >= 3.841) {
      direction = o1 > e1 ? "pos" : "neg";
    }
    return {
      valid: true,
      N: N,
      r1: r1, r2: r2, c1: c1, c2: c2,
      cells: [
        { O: o1, E: e1, contrib: k1 },
        { O: o2, E: e2, contrib: k2 },
        { O: o3, E: e3, contrib: k3 },
        { O: o4, E: e4, contrib: k4 }
      ],
      chi2: chi2,
      df: 1,
      critical: 3.841,
      minE: minE,
      direction: direction
    };
  }

  /* Deterministic spatial permutation for quadrat map so cells stay visually stable on steppers */
  function quadratSequence(counts) {
    var items = [];
    var i;
    for (i = 0; i < counts.both; i++) items.push("both");
    for (i = 0; i < counts.aOnly; i++) items.push("a");
    for (i = 0; i < counts.bOnly; i++) items.push("b");
    for (i = 0; i < counts.neither; i++) items.push("none");
    var n = items.length;
    if (n <= 1) return items;
    var idx = [];
    for (i = 0; i < n; i++) {
      var hash = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
      idx.push({ i: i, h: hash - Math.floor(hash) });
    }
    idx.sort(function (u, v) { return u.h - v.h; });
    var out = new Array(n);
    for (i = 0; i < n; i++) out[idx[i].i] = items[i];
    return out;
  }

  function mount(el, ctx) {
    if (!document.getElementById(CSS_ID)) {
      var st = document.createElement("style");
      st.id = CSS_ID;
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    if (el.classList && !el.classList.contains("w-population-dynamics")) {
      el.classList.add("w-population-dynamics");
    }

    var lang = (ctx && ctx.lang) || "en";
    var t = (ctx && typeof ctx.t === "function")
      ? ctx.t
      : function (o) {
        if (o == null) return "";
        if (typeof o === "string") return o;
        return o[lang] || o.en || "";
      };

    var uid = "pd" + Math.random().toString(36).slice(2, 7);
    var tab = (ctx && ctx.options && typeof ctx.options.tab === "number")
      ? (ctx.options.tab === 1 ? 1 : 0)
      : 0;

    /* State for Tab 0 */
    var state0 = {
      K: 800,
      r: 0.32,
      scale: "linear", // "linear" | "log"
      M: 50,
      n: 60,
      m: 12
    };

    /* State for Tab 1 */
    var state1 = {
      both: PRESETS.pos.both,
      aOnly: PRESETS.pos.aOnly,
      bOnly: PRESETS.pos.bOnly,
      neither: PRESETS.pos.neither,
      preset: "pos"
    };

    var listeners = [];
    function on(target, type, fn, opts) {
      target.addEventListener(type, fn, opts);
      listeners.push(function () { target.removeEventListener(type, fn, opts); });
    }

    el.innerHTML = "";

    /* Tabs bar */
    var tabsBar = mk("div", "wl-tabs");
    tabsBar.setAttribute("role", "tablist");
    tabsBar.setAttribute("aria-label", t({ en: "Population dynamics modes", ja: "個体群動態モード", zh: "種群動態模式", ko: "개체군 동태 모드" }));

    var tabBtn0 = mk("button", "");
    tabBtn0.type = "button";
    tabBtn0.setAttribute("role", "tab");
    tabBtn0.id = uid + "-t0";
    tabBtn0.setAttribute("aria-controls", uid + "-p0");
    tabBtn0.textContent = t(T.tab0);

    var tabBtn1 = mk("button", "");
    tabBtn1.type = "button";
    tabBtn1.setAttribute("role", "tab");
    tabBtn1.id = uid + "-t1";
    tabBtn1.setAttribute("aria-controls", uid + "-p1");
    tabBtn1.textContent = t(T.tab1);

    tabsBar.appendChild(tabBtn0);
    tabsBar.appendChild(tabBtn1);
    el.appendChild(tabsBar);
    var tabBtns = [tabBtn0, tabBtn1];

    /* ================= TAB 0 VIEW ================= */
    var view0 = mk("div", "wl pd-view");
    view0.id = uid + "-p0";
    view0.setAttribute("role", "tabpanel");
    view0.setAttribute("aria-labelledby", tabBtn0.id);

    var stage0 = mk("div", "wl-stage");
    var svg0Host = mk("div", "");
    var leg0 = mk("ul", "wl-legend");
    stage0.appendChild(svg0Host);
    stage0.appendChild(leg0);

    var panel0 = mk("div", "wl-panel");

    /* Scale toggle */
    var scaleRow = mk("div", "pd-btn-row");
    scaleRow.setAttribute("role", "group");
    var btnLin = mk("button", "pd-btn", esc(t(T.linearBtn)));
    btnLin.type = "button";
    btnLin.setAttribute("data-pd-scale", "linear");
    var btnLog = mk("button", "pd-btn", esc(t(T.logBtn)));
    btnLog.type = "button";
    btnLog.setAttribute("data-pd-scale", "log");
    scaleRow.appendChild(btnLin);
    scaleRow.appendChild(btnLog);
    panel0.appendChild(scaleRow);

    /* K & r sliders */
    var sliders0 = mk("div", "pd-sliders");
    function makeRange(idSuffix, labelText, min, max, step, val, dataAttr) {
      var wrap = mk("label", "pd-slider");
      var sp = mk("span", "", esc(labelText));
      var out = mk("output", "mono", String(val));
      var inp = document.createElement("input");
      inp.type = "range";
      inp.id = uid + "-" + idSuffix;
      inp.min = String(min);
      inp.max = String(max);
      inp.step = String(step);
      inp.value = String(val);
      inp.setAttribute("aria-label", labelText);
      if (dataAttr) inp.setAttribute(dataAttr, "1");
      wrap.appendChild(sp);
      wrap.appendChild(out);
      wrap.appendChild(inp);
      return { wrap: wrap, inp: inp, out: out };
    }

    var sK = makeRange("k", t(T.sliderK), 200, 1200, 10, state0.K, "data-pd-k");
    var sR = makeRange("r", t(T.sliderR), 0.15, 0.80, 0.01, state0.r.toFixed(2), "data-pd-r");
    sliders0.appendChild(sK.wrap);
    sliders0.appendChild(sR.wrap);
    panel0.appendChild(sliders0);

    var msg0 = mk("div", "pd-card pd-card--theme");
    msg0.setAttribute("aria-live", "polite");
    panel0.appendChild(msg0);

    /* Lincoln Index Drawer */
    var lincolnDet = mk("details", "pd-details");
    var lincolnSum = mk("summary", "", esc(t(T.lincolnSummary)));
    var lincolnBody = mk("div", "pd-details-body");
    var sM = makeRange("m1", t(T.lincolnM), 10, 200, 1, state0.M, "data-pd-m");
    var sN2 = makeRange("n2", t(T.lincolnN), 10, 200, 1, state0.n, "data-pd-n");
    var sRec = makeRange("mr", t(T.lincolnRecap), 1, Math.min(state0.M, state0.n), 1, state0.m, "data-pd-recap");
    var lincolnCalc = mk("div", "pd-formula");
    lincolnCalc.setAttribute("aria-live", "polite");
    var lincolnAssumpTitle = mk("p", "", "<strong>" + esc(t(T.lincolnAssumpH)) + "</strong>");
    lincolnAssumpTitle.style.fontSize = ".82rem";
    lincolnAssumpTitle.style.margin = "0";
    var lincolnList = mk("ol", "pd-assump");
    T.lincolnAssumps.forEach(function (a) {
      var li = document.createElement("li");
      li.textContent = t(a);
      lincolnList.appendChild(li);
    });
    lincolnBody.appendChild(sM.wrap);
    lincolnBody.appendChild(sN2.wrap);
    lincolnBody.appendChild(sRec.wrap);
    lincolnBody.appendChild(lincolnCalc);
    lincolnBody.appendChild(lincolnAssumpTitle);
    lincolnBody.appendChild(lincolnList);
    lincolnDet.appendChild(lincolnSum);
    lincolnDet.appendChild(lincolnBody);
    panel0.appendChild(lincolnDet);

    var exam0 = mk("p", "wl-exam", "<strong>" + esc(t(T.examBadge)) + ":</strong> " + esc(t(T.exam0)));
    panel0.appendChild(exam0);

    view0.appendChild(stage0);
    view0.appendChild(panel0);
    el.appendChild(view0);

    /* ================= TAB 1 VIEW ================= */
    var view1 = mk("div", "wl pd-view");
    view1.id = uid + "-p1";
    view1.setAttribute("role", "tabpanel");
    view1.setAttribute("aria-labelledby", tabBtn1.id);

    var stage1 = mk("div", "wl-stage");
    var svg1Host = mk("div", "");
    var leg1 = mk("ul", "wl-legend");
    leg1.innerHTML =
      '<li><i style="background:var(--accent-soft);border-color:var(--accent)"></i>' + esc(t(T.legBoth)) + '</li>' +
      '<li><i style="background:var(--theme-c-soft);border-color:var(--theme-c)"></i>' + esc(t(T.legA)) + '</li>' +
      '<li><i style="background:var(--ahl-soft);border-color:var(--ahl)"></i>' + esc(t(T.legB)) + '</li>' +
      '<li><i style="background:var(--surface-2);border-color:var(--line-strong)"></i>' + esc(t(T.legNeither)) + '</li>';
    stage1.appendChild(svg1Host);
    stage1.appendChild(leg1);

    var panel1 = mk("div", "wl-panel");

    /* Presets */
    var presetRow = mk("div", "pd-btn-row");
    presetRow.setAttribute("role", "group");
    var presetBtns = {};
    [
      ["pos", T.presetPos],
      ["neg", T.presetNeg],
      ["none", T.presetNone]
    ].forEach(function (pair) {
      var b = mk("button", "pd-btn", esc(t(pair[1])));
      b.type = "button";
      b.setAttribute("data-pd-preset", pair[0]);
      presetBtns[pair[0]] = b;
      presetRow.appendChild(b);
    });
    panel1.appendChild(presetRow);

    /* 2x2 Cell Stepper Cards */
    var cellsGrid = mk("div", "pd-cells");
    var cellControls = {};
    [
      { key: "both", cls: "pd-cell--both", sym: "●◆", lbl: T.cellBoth },
      { key: "aOnly", cls: "pd-cell--a", sym: "●", lbl: T.cellA },
      { key: "bOnly", cls: "pd-cell--b", sym: "◆", lbl: T.cellB },
      { key: "neither", cls: "pd-cell--none", sym: "·", lbl: T.cellNone }
    ].forEach(function (cfg) {
      var box = mk("div", "pd-cell " + cfg.cls);
      var lbl = mk("div", "pd-cell-lbl",
        '<span class="pd-cell-sym" aria-hidden="true">' + cfg.sym + '</span><span>' + esc(t(cfg.lbl)) + '</span>'
      );
      var stepper = mk("div", "pd-stepper");
      var btnMinus = mk("button", "pd-step-btn", "−");
      btnMinus.type = "button";
      btnMinus.setAttribute("aria-label", t(cfg.lbl) + " −");
      btnMinus.setAttribute("data-pd-step", cfg.key + ":-1");

      var inp = document.createElement("input");
      inp.type = "number";
      inp.className = "pd-num";
      inp.min = "0";
      inp.max = "100";
      inp.step = "1";
      inp.value = String(state1[cfg.key]);
      inp.setAttribute("aria-label", t(cfg.lbl));
      inp.setAttribute("data-pd-cell", cfg.key);

      var btnPlus = mk("button", "pd-step-btn", "+");
      btnPlus.type = "button";
      btnPlus.setAttribute("aria-label", t(cfg.lbl) + " +");
      btnPlus.setAttribute("data-pd-step", cfg.key + ":1");

      stepper.appendChild(btnMinus);
      stepper.appendChild(inp);
      stepper.appendChild(btnPlus);
      box.appendChild(lbl);
      box.appendChild(stepper);
      cellsGrid.appendChild(box);
      cellControls[cfg.key] = { inp: inp, minus: btnMinus, plus: btnPlus };
    });
    panel1.appendChild(cellsGrid);

    var totalsBar = mk("div", "pd-totals");
    panel1.appendChild(totalsBar);

    /* Live O, E, (O-E)^2/E step-by-step table */
    var tableWrap = mk("div", "pd-table-wrap");
    var chiTable = mk("table", "pd-table");
    tableWrap.appendChild(chiTable);
    panel1.appendChild(tableWrap);

    var statInfo = mk("div", "pd-stat-row mono");
    statInfo.textContent = t(T.statSummary);
    panel1.appendChild(statInfo);

    var verdictBox = mk("div", "pd-card");
    verdictBox.setAttribute("aria-live", "polite");
    panel1.appendChild(verdictBox);

    var warnBox = mk("div", "pd-card pd-card--warn");
    warnBox.hidden = true;
    panel1.appendChild(warnBox);

    var chiDetails = mk("details", "pd-details");
    chiDetails.innerHTML = "<summary>" + esc(t(T.chiDetailsH)) + "</summary><div class='pd-details-body'><p style='margin:0;font-size:.84rem'>" + t(T.chiDetailsBody) + "</p></div>";
    panel1.appendChild(chiDetails);

    var exam1 = mk("p", "wl-exam", "<strong>" + esc(t(T.examBadge)) + ":</strong> " + esc(t(T.exam1)));
    panel1.appendChild(exam1);

    view1.appendChild(stage1);
    view1.appendChild(panel1);
    el.appendChild(view1);

    /* ================= RENDER TAB 0 ================= */
    function renderTab0() {
      var K = state0.K;
      var r = state0.r;
      var isLog = state0.scale === "log";

      btnLin.setAttribute("aria-pressed", isLog ? "false" : "true");
      btnLog.setAttribute("aria-pressed", isLog ? "true" : "false");

      sK.inp.value = String(K);
      sK.out.textContent = String(K);
      sR.inp.value = r.toFixed(2);
      sR.out.textContent = r.toFixed(2);

      var phases = phaseTimes(K, r);
      var W = 430, H = 268;
      var Lx = 68, Rx = 414, Ty = 28, By = 214;
      var plotW = Rx - Lx, plotH = By - Ty;

      function X(tv) { return Lx + (tv / T_MAX) * plotW; }
      var yMinLog = 1.0, yMaxLog = 3.18; // log10(10) to ~log10(1514)
      var yMaxLin = 1350;

      function Y(nVal) {
        if (isLog) {
          var lv = Math.log(Math.max(1, nVal)) / Math.LN10;
          return By - ((lv - yMinLog) / (yMaxLog - yMinLog)) * plotH;
        }
        return By - (nVal / yMaxLin) * plotH;
      }

      var x1 = X(phases.t1);
      var x2 = X(phases.t2);

      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(isLog ? T.logBtn : T.linearBtn)) + '">';

      /* Phase background bands */
      s += '<rect x="' + Lx + '" y="' + Ty + '" width="' + Math.max(0, x1 - Lx).toFixed(1) + '" height="' + plotH + '" fill="var(--theme-c-soft)" opacity="0.55"/>';
      s += '<rect x="' + x1.toFixed(1) + '" y="' + Ty + '" width="' + Math.max(0, x2 - x1).toFixed(1) + '" height="' + plotH + '" fill="var(--warn-soft)" opacity="0.55"/>';
      s += '<rect x="' + x2.toFixed(1) + '" y="' + Ty + '" width="' + Math.max(0, Rx - x2).toFixed(1) + '" height="' + plotH + '" fill="var(--accent-soft)" opacity="0.45"/>';

      /* Phase top strip bars & labels (above plot area to avoid colliding with K label) */
      s += '<rect x="' + Lx + '" y="' + (Ty - 6) + '" width="' + Math.max(0, x1 - Lx).toFixed(1) + '" height="4" fill="var(--theme-c)"/>';
      s += '<rect x="' + x1.toFixed(1) + '" y="' + (Ty - 6) + '" width="' + Math.max(0, x2 - x1).toFixed(1) + '" height="4" fill="var(--warn)"/>';
      s += '<rect x="' + x2.toFixed(1) + '" y="' + (Ty - 6) + '" width="' + Math.max(0, Rx - x2).toFixed(1) + '" height="4" fill="var(--accent)"/>';

      /* Phase dividers */
      s += '<line x1="' + x1.toFixed(1) + '" y1="' + Ty + '" x2="' + x1.toFixed(1) + '" y2="' + By + '" stroke="var(--line-strong)" stroke-width="1" stroke-dasharray="3 3"/>';
      if (x2 < Rx - 2) {
        s += '<line x1="' + x2.toFixed(1) + '" y1="' + Ty + '" x2="' + x2.toFixed(1) + '" y2="' + By + '" stroke="var(--line-strong)" stroke-width="1" stroke-dasharray="3 3"/>';
      }

      /* Gridlines & Y ticks */
      if (isLog) {
        var supPow = ["10", "10²", "10³"];
        [1, 2, 3].forEach(function (lv, idx) {
          var yy = By - ((lv - yMinLog) / (yMaxLog - yMinLog)) * plotH;
          s += '<line x1="' + Lx + '" y1="' + yy.toFixed(1) + '" x2="' + Rx + '" y2="' + yy.toFixed(1) + '" stroke="var(--line)" stroke-width="1"/>';
          s += '<text x="' + (Lx - 6) + '" y="' + (yy + 4).toFixed(1) + '" text-anchor="end" font-size="11.5" style="fill:var(--muted)">' + lv + ' (' + supPow[idx] + ')</text>';
        });
      } else {
        [0, 300, 600, 900, 1200].forEach(function (nv) {
          var yy = Y(nv);
          s += '<line x1="' + Lx + '" y1="' + yy.toFixed(1) + '" x2="' + Rx + '" y2="' + yy.toFixed(1) + '" stroke="var(--line)" stroke-width="1"/>';
          s += '<text x="' + (Lx - 6) + '" y="' + (yy + 4).toFixed(1) + '" text-anchor="end" font-size="12" style="fill:var(--muted)">' + nv + '</text>';
        });
      }

      /* X ticks */
      [0, 10, 20, 30, 40, 50].forEach(function (tv) {
        var xx = X(tv);
        s += '<line x1="' + xx.toFixed(1) + '" y1="' + By + '" x2="' + xx.toFixed(1) + '" y2="' + (By + 4) + '" stroke="var(--ink-2)" stroke-width="1.2"/>';
        s += '<text x="' + xx.toFixed(1) + '" y="' + (By + 18) + '" text-anchor="middle" font-size="12" style="fill:var(--muted)">' + tv + '</text>';
      });

      /* Axes */
      s += '<line x1="' + Lx + '" y1="' + Ty + '" x2="' + Lx + '" y2="' + By + '" stroke="var(--ink)" stroke-width="1.6"/>';
      s += '<line x1="' + Lx + '" y1="' + By + '" x2="' + Rx + '" y2="' + By + '" stroke="var(--ink)" stroke-width="1.6"/>';

      /* Carrying capacity dashed line K */
      var yK = Y(K);
      s += '<line x1="' + Lx + '" y1="' + yK.toFixed(1) + '" x2="' + Rx + '" y2="' + yK.toFixed(1) + '" stroke="var(--bad)" stroke-width="2" stroke-dasharray="6 4"/>';
      var kLabelY = yK < Ty + 18 ? yK + 14 : yK - 6;
      var kText = isLog ? ("log₁₀(K) = " + (Math.log(K) / Math.LN10).toFixed(2)) : ("K = " + K);
      s += '<text x="' + (Rx - 4) + '" y="' + kLabelY.toFixed(1) + '" text-anchor="end" font-size="12" font-weight="700" style="fill:var(--bad)">' + kText + '</text>';

      /* Pure exponential reference line on Log10 mode */
      if (isLog) {
        var logN0 = Math.log(N0) / Math.LN10;
        var slope = r / Math.LN10;
        var tEnd = Math.min(T_MAX, (yMaxLog - logN0) / slope);
        var logEnd = logN0 + slope * tEnd;
        var yRef0 = By - ((logN0 - yMinLog) / (yMaxLog - yMinLog)) * plotH;
        var yRef1 = By - ((logEnd - yMinLog) / (yMaxLog - yMinLog)) * plotH;
        s += '<line x1="' + X(0).toFixed(1) + '" y1="' + yRef0.toFixed(1) + '" x2="' + X(tEnd).toFixed(1) + '" y2="' + yRef1.toFixed(1) + '" stroke="var(--theme-c)" stroke-width="2" stroke-dasharray="4 4"/>';
      }

      /* Population curve polyline */
      var pts = [];
      var stepT = 0.25;
      for (var tv = 0; tv <= T_MAX + 0.001; tv += stepT) {
        var nVal = popAt(tv, K, r);
        var py = clamp(Y(nVal), Ty, By);
        pts.push(X(tv).toFixed(1) + "," + py.toFixed(1));
      }
      s += '<polyline fill="none" stroke="var(--accent)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" points="' + pts.join(" ") + '"/>';

      /* Phase labels in header strip */
      [
        { a: Lx, b: x1, num: "①", short: t(T.phaseExpShort), color: "var(--theme-c)" },
        { a: x1, b: x2, num: "②", short: t(T.phaseTransShort), color: "var(--warn)" },
        { a: x2, b: Rx, num: "③", short: t(T.phasePlatShort), color: "var(--accent-ink)" }
      ].forEach(function (ph) {
        var bw = ph.b - ph.a;
        if (bw < 13) return;
        var cx = (ph.a + ph.b) / 2;
        var lbl = bw >= 62 ? (ph.num + " " + ph.short) : ph.num;
        s += '<text x="' + cx.toFixed(1) + '" y="' + (Ty - 10) + '" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:' + ph.color + '">' + esc(lbl) + '</text>';
      });

      /* Axis titles */
      s += '<text x="' + ((Lx + Rx) / 2) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="13" font-weight="700">' + esc(t(T.timeAxis)) + '</text>';
      s += '<text x="13" y="' + ((Ty + By) / 2) + '" text-anchor="middle" font-size="13" font-weight="700" transform="rotate(-90 13 ' + ((Ty + By) / 2) + ')">' + esc(t(isLog ? T.logAxis : T.popAxis)) + '</text>';

      s += "</svg>";
      svg0Host.innerHTML = s;

      /* Legend */
      var legHtml =
        '<li><i class="pd-sw-line" style="border-top-color:var(--accent)"></i>' + esc(t(T.legCurve)) + '</li>' +
        '<li><i class="pd-sw-dash" style="border-top-color:var(--bad)"></i>' + esc(t(T.legK)) + '</li>';
      if (isLog) {
        legHtml += '<li><i class="pd-sw-dash" style="border-top-color:var(--theme-c)"></i>' + esc(t(T.legExpRef)) + '</li>';
      }
      legHtml +=
        '<li><i style="background:var(--theme-c-soft);border-color:var(--theme-c)"></i>' + esc(t(T.phaseExp)) + '</li>' +
        '<li><i style="background:var(--warn-soft);border-color:var(--warn)"></i>' + esc(t(T.phaseTrans)) + '</li>' +
        '<li><i style="background:var(--accent-soft);border-color:var(--accent)"></i>' + esc(t(T.phasePlat)) + '</li>';
      leg0.innerHTML = legHtml;

      msg0.innerHTML = "<p>" + t(isLog ? T.msgLog : T.msgLinear) + "</p>";
    }

    function renderLincoln() {
      var maxM = Math.min(state0.M, state0.n);
      if (state0.m > maxM) state0.m = maxM;
      if (state0.m < 1) state0.m = 1;
      sRec.inp.max = String(maxM);
      sM.inp.value = String(state0.M);
      sM.out.textContent = String(state0.M);
      sN2.inp.value = String(state0.n);
      sN2.out.textContent = String(state0.n);
      sRec.inp.value = String(state0.m);
      sRec.out.textContent = String(state0.m);

      var exact = (state0.M * state0.n) / state0.m;
      var estText = (state0.M * state0.n) % state0.m === 0
        ? String(exact)
        : exact.toFixed(1) + " ≈ " + Math.round(exact);
      lincolnCalc.innerHTML =
        "<strong>" + esc(t(T.lincolnEst)) + ":</strong> " +
        "<span class='mono'>N = (M × n) / m = (" + state0.M + " × " + state0.n + ") / " + state0.m + " = <strong>" + esc(estText) + "</strong></span>";
    }

    /* ================= RENDER TAB 1 ================= */
    function renderTab1() {
      ["pos", "neg", "none"].forEach(function (k) {
        presetBtns[k].setAttribute("aria-pressed", state1.preset === k ? "true" : "false");
      });

      ["both", "aOnly", "bOnly", "neither"].forEach(function (k) {
        var ctrl = cellControls[k];
        ctrl.inp.value = String(state1[k]);
        ctrl.minus.disabled = state1[k] <= 0;
        ctrl.plus.disabled = state1[k] >= 100;
      });

      var res = computeChi2(state1);
      totalsBar.textContent = fmt(t(T.rowTotals), {
        ap: res.r1, am: res.r2, bp: res.c1, bm: res.c2, n: res.N
      });

      /* Step-by-step O, E, (O-E)^2/E table */
      var rowLabels = [T.cellBoth, T.cellA, T.cellB, T.cellNone];
      var th = "<thead><tr><th>" + esc(t(T.thCell)) + "</th><th>" + esc(t(T.thO)) + "</th><th>" + esc(t(T.thE)) + "</th><th>" + esc(t(T.thContrib)) + "</th></tr></thead>";
      var tb = "<tbody>";
      for (var i = 0; i < 4; i++) {
        var c = res.cells[i];
        tb += "<tr><td>" + esc(t(rowLabels[i])) + "</td><td>" + c.O + "</td><td>" +
          (res.N > 0 ? c.E.toFixed(2) : "—") + "</td><td>" +
          (res.valid ? c.contrib.toFixed(3) : "—") + "</td></tr>";
      }
      tb += "<tr><td>" + esc(t(T.totalRow)) + "</td><td>" + res.N + "</td><td>" +
        (res.N > 0 ? res.N.toFixed(2) : "—") + "</td><td>χ² = " +
        (res.valid ? res.chi2.toFixed(3) : "—") + "</td></tr></tbody>";
      chiTable.innerHTML = th + tb;

      /* Conclusion & warnings */
      if (!res.valid) {
        verdictBox.className = "pd-card pd-card--warn";
        verdictBox.innerHTML = "<p>" + t(T.verdictUndefined) + "</p>";
        warnBox.hidden = true;
      } else {
        var chiStr = res.chi2.toFixed(3);
        var obStr = String(res.cells[0].O);
        var ebStr = res.cells[0].E.toFixed(2);
        if (res.direction === "pos") {
          verdictBox.className = "pd-card pd-card--accent";
          verdictBox.innerHTML = "<p>" + fmt(t(T.verdictPos), { chi: chiStr, ob: obStr, eb: ebStr }) + "</p>";
        } else if (res.direction === "neg") {
          verdictBox.className = "pd-card pd-card--bad";
          verdictBox.innerHTML = "<p>" + fmt(t(T.verdictNeg), { chi: chiStr, ob: obStr, eb: ebStr }) + "</p>";
        } else {
          verdictBox.className = "pd-card pd-card--good";
          verdictBox.innerHTML = "<p>" + fmt(t(T.verdictNone), { chi: chiStr }) + "</p>";
        }

        if (res.minE < 5) {
          warnBox.hidden = false;
          warnBox.innerHTML = "<p>" + esc(fmt(t(T.smallExpWarn), { minE: res.minE.toFixed(2) })) + "</p>";
        } else {
          warnBox.hidden = true;
        }
      }

      /* SVG: Quadrat Map + Chi-squared vs 3.841 Threshold Bar */
      var W = 430, H = 266;
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.tab1)) + '">';

      /* Left: Quadrat map */
      var qBoxX = 16, qBoxY = 30, qBoxSize = 204;
      s += '<text x="' + (qBoxX + qBoxSize / 2) + '" y="19" text-anchor="middle" font-size="13" font-weight="700">' + esc(fmt(t(T.svgQuadTitle), { n: res.N })) + '</text>';
      s += '<rect x="' + (qBoxX - 2) + '" y="' + (qBoxY - 2) + '" width="' + (qBoxSize + 4) + '" height="' + (qBoxSize + 4) + '" rx="4" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.2"/>';

      var seq = quadratSequence(state1);
      if (seq.length === 0) {
        s += '<text x="' + (qBoxX + qBoxSize / 2) + '" y="' + (qBoxY + qBoxSize / 2) + '" text-anchor="middle" font-size="12" style="fill:var(--muted)">' + esc(t(T.svgEmpty)) + '</text>';
      } else {
        var gridN = seq.length <= 25 ? 5 : Math.ceil(Math.sqrt(seq.length));
        var rowsN = seq.length <= 25 ? 5 : Math.ceil(seq.length / gridN);
        var colsN = gridN;
        var gap = colsN <= 6 ? 4 : (colsN <= 10 ? 2 : 1);
        var cellW = (qBoxSize - gap * (colsN - 1)) / colsN;
        var cellH = (qBoxSize - gap * (rowsN - 1)) / rowsN;
        var cellSide = Math.min(cellW, cellH);
        var gridW = colsN * cellSide + (colsN - 1) * gap;
        var gridH = rowsN * cellSide + (rowsN - 1) * gap;
        var startX = qBoxX + (qBoxSize - gridW) / 2;
        var startY = qBoxY + (qBoxSize - gridH) / 2;
        var totalSlots = seq.length <= 25 ? 25 : seq.length;

        for (var idx = 0; idx < totalSlots; idx++) {
          var col = idx % colsN;
          var row = Math.floor(idx / colsN);
          var cx = startX + col * (cellSide + gap);
          var cy = startY + row * (cellSide + gap);
          if (idx >= seq.length) {
            s += '<rect x="' + cx.toFixed(1) + '" y="' + cy.toFixed(1) + '" width="' + cellSide.toFixed(1) + '" height="' + cellSide.toFixed(1) + '" rx="2" fill="none" stroke="var(--line)" stroke-width="1" stroke-dasharray="2 2"/>';
            continue;
          }
          var kind = seq[idx];
          var fill = kind === "both" ? "var(--accent-soft)" : kind === "a" ? "var(--theme-c-soft)" : kind === "b" ? "var(--ahl-soft)" : "var(--surface)";
          var stroke = kind === "both" ? "var(--accent)" : kind === "a" ? "var(--theme-c)" : kind === "b" ? "var(--ahl)" : "var(--line-strong)";
          s += '<rect x="' + cx.toFixed(1) + '" y="' + cy.toFixed(1) + '" width="' + cellSide.toFixed(1) + '" height="' + cellSide.toFixed(1) + '" rx="2" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.2"/>';

          var midX = cx + cellSide / 2;
          var midY = cy + cellSide / 2;
          var rDot = Math.max(1.8, Math.min(6.2, cellSide * 0.16));
          if (kind === "both") {
            var dx = cellSide * 0.21;
            s += '<circle cx="' + (midX - dx).toFixed(1) + '" cy="' + midY.toFixed(1) + '" r="' + rDot.toFixed(1) + '" fill="var(--theme-c)"/>';
            var dm = rDot * 1.1;
            var bx = midX + dx;
            s += '<polygon points="' + bx.toFixed(1) + ',' + (midY - dm).toFixed(1) + ' ' + (bx + dm).toFixed(1) + ',' + midY.toFixed(1) + ' ' + bx.toFixed(1) + ',' + (midY + dm).toFixed(1) + ' ' + (bx - dm).toFixed(1) + ',' + midY.toFixed(1) + '" fill="var(--ahl)"/>';
          } else if (kind === "a") {
            s += '<circle cx="' + midX.toFixed(1) + '" cy="' + midY.toFixed(1) + '" r="' + rDot.toFixed(1) + '" fill="var(--theme-c)"/>';
          } else if (kind === "b") {
            var d = rDot * 1.15;
            s += '<polygon points="' + midX.toFixed(1) + ',' + (midY - d).toFixed(1) + ' ' + (midX + d).toFixed(1) + ',' + midY.toFixed(1) + ' ' + midX.toFixed(1) + ',' + (midY + d).toFixed(1) + ' ' + (midX - d).toFixed(1) + ',' + midY.toFixed(1) + '" fill="var(--ahl)"/>';
          } else if (cellSide >= 12) {
            s += '<circle cx="' + midX.toFixed(1) + '" cy="' + midY.toFixed(1) + '" r="1.3" fill="var(--muted)"/>';
          }
        }
      }
      s += '<text x="' + (qBoxX + qBoxSize / 2) + '" y="' + (qBoxY + qBoxSize + 19) + '" text-anchor="middle" font-size="11.5" style="fill:var(--muted)">● A  ·  ◆ B</text>';

      /* Right: Chi-squared vs 3.841 bar chart */
      var bL = 276, bR = 414, bT = 38, bB = 222;
      var bH = bB - bT;
      s += '<text x="' + ((bL + bR) / 2) + '" y="19" text-anchor="middle" font-size="13" font-weight="700">' + esc(t(T.svgBarTitle)) + '</text>';

      var chiVal = res.valid ? res.chi2 : 0;
      var yMax, yStep;
      if (chiVal <= 6) { yMax = 8; yStep = 2; }
      else if (chiVal <= 10) { yMax = 12; yStep = 3; }
      else if (chiVal <= 14) { yMax = 16; yStep = 4; }
      else if (chiVal <= 22) { yMax = 25; yStep = 5; }
      else {
        var target = chiVal * 1.18;
        yStep = Math.ceil(target / 4 / 5) * 5;
        yMax = yStep * 4;
      }

      function yBar(v) { return bB - (clamp(v, 0, yMax) / yMax) * bH; }

      for (var yv = 0; yv <= yMax; yv += yStep) {
        var yy = yBar(yv);
        s += '<line x1="' + bL + '" y1="' + yy.toFixed(1) + '" x2="' + bR + '" y2="' + yy.toFixed(1) + '" stroke="var(--line)" stroke-width="1"/>';
        s += '<text x="' + (bL - 5) + '" y="' + (yy + 4).toFixed(1) + '" text-anchor="end" font-size="11.5" style="fill:var(--muted)">' + yv + '</text>';
      }

      s += '<line x1="' + bL + '" y1="' + bT + '" x2="' + bL + '" y2="' + bB + '" stroke="var(--ink)" stroke-width="1.5"/>';
      s += '<line x1="' + bL + '" y1="' + bB + '" x2="' + bR + '" y2="' + bB + '" stroke="var(--ink)" stroke-width="1.5"/>';

      /* Bar for calculated χ² */
      var barX = 304, barW = 56;
      if (res.valid) {
        var barY = yBar(chiVal);
        var barFill = chiVal >= 3.841 ? (res.direction === "neg" ? "var(--bad)" : "var(--accent)") : "var(--good)";
        s += '<rect x="' + barX + '" y="' + barY.toFixed(1) + '" width="' + barW + '" height="' + Math.max(2, bB - barY).toFixed(1) + '" rx="2" fill="' + barFill + '" opacity="0.88"/>';
        var valY = barY < bT + 14 ? bT + 12 : barY - 6;
        s += '<text x="' + (barX + barW / 2) + '" y="' + valY.toFixed(1) + '" text-anchor="middle" font-size="12.5" font-weight="800">χ² = ' + chiVal.toFixed(2) + '</text>';
      } else {
        s += '<text x="' + (barX + barW / 2) + '" y="' + ((bT + bB) / 2) + '" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--muted)">—</text>';
      }

      /* Critical value 3.841 threshold line */
      var yCrit = yBar(3.841);
      s += '<line x1="' + bL + '" y1="' + yCrit.toFixed(1) + '" x2="' + bR + '" y2="' + yCrit.toFixed(1) + '" stroke="var(--warn)" stroke-width="2.2" stroke-dasharray="5 3"/>';
      var critTextY = (bB - yCrit < 18) ? yCrit - 5 : (Math.abs(yCrit - (res.valid ? yBar(chiVal) : 0)) < 14 ? yCrit + 13 : yCrit - 5);
      s += '<text x="' + (bR - 2) + '" y="' + critTextY.toFixed(1) + '" text-anchor="end" font-size="11.5" font-weight="700" style="fill:var(--warn)">' + esc(t(T.critLbl)) + '</text>';

      /* Decision label below bar */
      if (res.valid) {
        var decText = chiVal >= 3.841 ? t(T.decReject) : t(T.decAccept);
        var decColor = chiVal >= 3.841 ? (res.direction === "neg" ? "var(--bad)" : "var(--accent-ink)") : "var(--good)";
        s += '<text x="' + ((bL + bR) / 2) + '" y="' + (bB + 22) + '" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:' + decColor + '">' + esc(decText) + '</text>';
      }

      s += "</svg>";
      svg1Host.innerHTML = s;
    }

    /* ================= TAB SWITCHING ================= */
    function setTab(nextTab) {
      tab = nextTab === 1 ? 1 : 0;
      tabBtns.forEach(function (b, i) {
        b.setAttribute("aria-selected", i === tab ? "true" : "false");
      });
      view0.hidden = tab !== 0;
      view1.hidden = tab !== 1;
    }

    /* ================= EVENT BINDINGS ================= */
    on(tabBtn0, "click", function () { setTab(0); });
    on(tabBtn1, "click", function () { setTab(1); });
    on(tabsBar, "keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "Home" && e.key !== "End") return;
      e.preventDefault();
      var next = tab;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") next = (tab + 1) % 2;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = 1;
      setTab(next);
      if (tabBtns[next] && typeof tabBtns[next].focus === "function") tabBtns[next].focus();
    });

    on(btnLin, "click", function () { state0.scale = "linear"; renderTab0(); });
    on(btnLog, "click", function () { state0.scale = "log"; renderTab0(); });

    on(sK.inp, "input", function () {
      state0.K = clamp(parseInt(sK.inp.value, 10) || 800, 200, 1200);
      renderTab0();
    });
    on(sR.inp, "input", function () {
      state0.r = clamp(parseFloat(sR.inp.value) || 0.32, 0.15, 0.80);
      renderTab0();
    });

    on(sM.inp, "input", function () {
      state0.M = clamp(parseInt(sM.inp.value, 10) || 50, 10, 200);
      renderLincoln();
    });
    on(sN2.inp, "input", function () {
      state0.n = clamp(parseInt(sN2.inp.value, 10) || 60, 10, 200);
      renderLincoln();
    });
    on(sRec.inp, "input", function () {
      var maxM = Math.min(state0.M, state0.n);
      state0.m = clamp(parseInt(sRec.inp.value, 10) || 1, 1, maxM);
      renderLincoln();
    });

    Object.keys(presetBtns).forEach(function (k) {
      on(presetBtns[k], "click", function () {
        var p = PRESETS[k];
        state1.both = p.both;
        state1.aOnly = p.aOnly;
        state1.bOnly = p.bOnly;
        state1.neither = p.neither;
        state1.preset = k;
        renderTab1();
      });
    });

    ["both", "aOnly", "bOnly", "neither"].forEach(function (k) {
      var ctrl = cellControls[k];
      on(ctrl.minus, "click", function () {
        if (state1[k] <= 0) return;
        state1[k] = clamp(state1[k] - 1, 0, 100);
        state1.preset = null;
        renderTab1();
      });
      on(ctrl.plus, "click", function () {
        if (state1[k] >= 100) return;
        state1[k] = clamp(state1[k] + 1, 0, 100);
        state1.preset = null;
        renderTab1();
      });
      on(ctrl.inp, "input", function () {
        var v = parseInt(ctrl.inp.value, 10);
        if (isNaN(v)) return;
        state1[k] = clamp(v, 0, 100);
        state1.preset = null;
        renderTab1();
      });
      on(ctrl.inp, "change", function () {
        var v = parseInt(ctrl.inp.value, 10);
        state1[k] = isNaN(v) ? 0 : clamp(v, 0, 100);
        state1.preset = null;
        renderTab1();
      });
    });

    /* Initial render */
    renderTab0();
    renderLincoln();
    renderTab1();
    setTab(tab);

    return function cleanup() {
      var arr = listeners.slice();
      listeners = [];
      for (var i = 0; i < arr.length; i++) {
        try { arr[i](); } catch (e) { /* ignore */ }
      }
    };
  }

  IB.registerWidget("population-dynamics", {
    title: L("Population curves & χ² test", "個体群成長とカイ二乗検定", "種群增長與卡方檢定", "개체군 생장과 카이제곱 검정"),
    mount: mount
  });
})();
