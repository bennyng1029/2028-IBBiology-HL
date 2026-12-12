/* Widget: enzyme-kinetics — factors affecting rate & activation energy (SL: C1.1.7–C1.1.10),
   enzyme inhibition (competitive, non-competitive, mechanism-based) and end-product feedback inhibition (AHL: C1.1.14–C1.1.17).
   Illustrative kinetic curves and molecular schematics; uses only main.css design tokens. */
(function () {
  "use strict";

  var L = function (en, ja, zh, ko) { return { en: en, ja: ja, zh: zh, ko: ko }; };
  var STYLE_ID = "w-enzyme-kinetics-css";

  var CSS = [
    ".w-enzyme-kinetics{font-family:var(--font-body,system-ui,sans-serif);color:var(--ink);max-width:100%;overflow-x:hidden}",
    ".w-enzyme-kinetics *,.w-enzyme-kinetics *::before,.w-enzyme-kinetics *::after{box-sizing:border-box}",
    ".w-enzyme-kinetics .wl{min-width:0}",
    ".w-enzyme-kinetics .wl-tabs{min-width:0}",
    ".w-enzyme-kinetics .wl-tabs button[role=tab]{min-height:40px;display:inline-flex;align-items:center;gap:.4rem}",
    ".w-enzyme-kinetics .wl-stage{padding:.45rem;border-radius:var(--radius)}",
    ".w-enzyme-kinetics .wl-stage svg{display:block;width:100%;height:auto;max-height:var(--stage-max);touch-action:manipulation}",
    ".w-enzyme-kinetics svg text{fill:var(--ink);font-family:var(--font-body,system-ui,sans-serif)}",
    ".w-enzyme-kinetics svg .ek-t-m{fill:var(--muted)}",
    ".w-enzyme-kinetics svg .ek-t-c{fill:var(--theme-c)}",
    ".w-enzyme-kinetics svg .ek-t-a{fill:var(--accent-ink)}",
    ".w-enzyme-kinetics svg .ek-t-b{fill:var(--bad)}",
    ".w-enzyme-kinetics svg .ek-t-hl{fill:var(--ahl)}",
    ".w-enzyme-kinetics .wl-panel{gap:.55rem;font-size:.92rem}",
    ".w-enzyme-kinetics .ek-grp{display:grid;gap:.3rem}",
    ".w-enzyme-kinetics .ek-lbl{font-size:.76rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);font-family:var(--font-mono)}",
    ".w-enzyme-kinetics .ek-btns{display:flex;flex-wrap:wrap;gap:.35rem;align-items:center}",
    ".w-enzyme-kinetics .btn--small{min-height:2.5rem;padding:.3rem .65rem;font-size:.84rem;white-space:normal;text-align:center;line-height:1.2}",
    ".w-enzyme-kinetics .btn--small[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-enzyme-kinetics .btn--small.ek-ahl-btn[aria-pressed=true]{background:var(--ahl);border-color:var(--ahl);color:var(--ahl-ink)}",
    ".w-enzyme-kinetics .btn--small.ek-enz-btn[aria-pressed=true]{background:var(--theme-c-soft);border-color:var(--theme-c);color:var(--ink)}",
    ".w-enzyme-kinetics .ek-sliders{display:grid;gap:.35rem}",
    ".w-enzyme-kinetics .ek-sl{padding:.35rem .5rem;border:1px solid var(--line);border-left:3px solid var(--line-strong);border-radius:var(--radius);background:var(--surface)}",
    ".w-enzyme-kinetics .ek-sl.is-iv{border-color:var(--accent);border-left:4px solid var(--accent);background:var(--accent-soft)}",
    ".w-enzyme-kinetics .ek-sl.is-dis{opacity:.55}",
    ".w-enzyme-kinetics .ek-sl-top{display:flex;justify-content:space-between;align-items:baseline;gap:.4rem;font-size:.85rem;font-weight:700;line-height:1.25}",
    ".w-enzyme-kinetics .ek-sl-name{display:inline-flex;align-items:center;gap:.35rem;min-width:0;flex-wrap:wrap}",
    ".w-enzyme-kinetics .ek-tag{font-family:var(--font-mono);font-size:.68rem;font-weight:700;padding:.05rem .3rem;border-radius:2px;background:var(--surface-2);color:var(--muted);border:1px solid var(--line-strong)}",
    ".w-enzyme-kinetics .ek-sl.is-iv .ek-tag{background:var(--accent);color:var(--on-accent);border-color:var(--accent)}",
    ".w-enzyme-kinetics .ek-val{font-family:var(--font-mono);font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--ink)}",
    ".w-enzyme-kinetics .ek-sl input[type=range]{width:100%;min-height:2.5rem;margin:0;accent-color:var(--accent);cursor:pointer}",
    ".w-enzyme-kinetics .ek-sl input[type=range]:disabled{cursor:not-allowed}",
    ".w-enzyme-kinetics .ek-read{display:grid;grid-template-columns:repeat(auto-fit,minmax(8.5rem,1fr));gap:.35rem;padding:.45rem .55rem;background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);font-variant-numeric:tabular-nums}",
    ".w-enzyme-kinetics .ek-stat{min-width:0}",
    ".w-enzyme-kinetics .ek-stat-k{display:block;font-size:.74rem;color:var(--muted);line-height:1.2}",
    ".w-enzyme-kinetics .ek-stat-v{display:block;font-size:.94rem;font-weight:800;line-height:1.3;color:var(--ink)}",
    ".w-enzyme-kinetics .ek-stat-v.good{color:var(--good)}.w-enzyme-kinetics .ek-stat-v.warn{color:var(--warn)}.w-enzyme-kinetics .ek-stat-v.bad{color:var(--bad)}.w-enzyme-kinetics .ek-stat-v.ahl{color:var(--ahl)}",
    ".w-enzyme-kinetics .ek-msg{margin:0;padding:.5rem .65rem;background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--theme-c);border-radius:var(--radius);font-size:.88rem;line-height:1.45;color:var(--ink)}",
    ".w-enzyme-kinetics .ek-msg.is-ahl{border-left-color:var(--ahl)}",
    ".w-enzyme-kinetics .ek-msg.is-bad{border-left-color:var(--bad);background:var(--bad-soft)}",
    ".w-enzyme-kinetics .ek-msg.is-warn{border-left-color:var(--warn-line);background:var(--warn-soft)}",
    ".w-enzyme-kinetics .wl-legend{font-size:.8rem;padding:.35rem .2rem .1rem}",
    ".w-enzyme-kinetics .ek-sw-line{display:inline-block;width:1.25rem;height:0;border-top:3px solid;flex:none}",
    ".w-enzyme-kinetics .ek-sw-dot{display:inline-block;width:.65rem;height:.65rem;border-radius:50%;flex:none}",
    ".w-enzyme-kinetics .wl-exam{font-size:.84rem;line-height:1.4;border-radius:var(--radius)}",
    ".w-enzyme-kinetics details.ek-det{border:1px solid var(--line);border-radius:var(--radius);background:var(--surface);font-size:.84rem}",
    ".w-enzyme-kinetics details.ek-det summary{cursor:pointer;font-weight:700;padding:.45rem .65rem;min-height:2.5rem;display:flex;align-items:center;color:var(--accent-ink)}",
    ".w-enzyme-kinetics details.ek-det > div{padding:.45rem .65rem;border-top:1px solid var(--line);line-height:1.45;color:var(--ink-2)}",
    ".w-enzyme-kinetics button:focus-visible,.w-enzyme-kinetics input:focus-visible,.w-enzyme-kinetics summary:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
    "@media (max-width:639px){.w-enzyme-kinetics .wl-stage svg{max-height:min(38vh,280px)}.w-enzyme-kinetics .btn--small{font-size:.8rem;padding:.25rem .55rem}.w-enzyme-kinetics .ek-read{grid-template-columns:1fr 1fr}}",
    "@media (prefers-reduced-motion:reduce){.w-enzyme-kinetics *{transition:none!important;animation:none!important}}"
  ].join("\n");

  var T = {
    tab0: L("Factors & Eₐ (SL)", "反応条件とEₐ (SL)", "影響因素與活化能 (SL)", "반응 조건과 Eₐ (SL)"),
    tab1: L("Inhibition & Feedback", "阻害とフィードバック", "抑制與反饋", "저해와 되먹임"),
    ahl: L("AHL", "AHL", "AHL", "AHL"),
    tablistAria: L("Enzyme kinetics sections", "酵素反応のセクション", "酶促反應分頁", "효소 반응 속도 섹션"),

    // Tab 0 controls
    viewMode: L("Graph / profile", "グラフ／エネルギー図", "圖表／能量曲線", "그래프 / 에너지 프로필"),
    fTemp: L("Temperature", "温度", "溫度", "온도"),
    fPh: L("pH", "pH", "pH", "pH"),
    fSub: L("Substrate [S]", "基質濃度 [S]", "底物濃度 [S]", "기질 농도 [S]"),
    fEa: L("Eₐ profile", "活性化エネルギー図 (Eₐ)", "活化能曲線 (Eₐ)", "활성화 에너지(Eₐ) 프로필"),
    enzymeLbl: L("Enzyme preset (pH optimum)", "酵素の選択 (最適pH)", "酶預設 (最適 pH)", "효소 선택 (최적 pH)"),
    enz: {
      pepsin: L("Pepsin (pH 2)", "ペプシン (pH 2)", "胃蛋白酶 Pepsin (pH 2)", "펩신 Pepsin (pH 2)"),
      catalase: L("Catalase (pH 7)", "カタラーゼ (pH 7)", "過氧化氫酶 Catalase (pH 7)", "카탈레이스 Catalase (pH 7)"),
      trypsin: L("Trypsin (pH 8)", "トリプシン (pH 8)", "胰蛋白酶 Trypsin (pH 8)", "트립신 Trypsin (pH 8)")
    },
    ivTag: L("IV", "独立変数", "自變項", "독립 변인(IV)"),
    cvTag: L("CV", "対照変数", "控制變項", "통제 변인(CV)"),
    slTemp: L("Temperature", "温度", "溫度", "온도"),
    slPh: L("pH", "pH", "pH", "pH"),
    slSub: L("Substrate [S]", "基質濃度 [S]", "底物濃度 [S]", "기질 농도 [S]"),
    unitSub: L("mmol dm⁻³", "mmol dm⁻³", "mmol dm⁻³", "mmol dm⁻³"),
    eaTypeLbl: L("Reaction type", "反応の種類", "反應類型", "반응 유형"),
    catabolic: L("Catabolic (ΔH < 0)", "異化 (ΔH < 0)", "分解代謝 (ΔH < 0)", "이화 작용 Catabolic (ΔH < 0)"),
    anabolic: L("Anabolic (ΔH > 0)", "同化 (ΔH > 0)", "合成代謝 (ΔH > 0)", "동화 작용 Anabolic (ΔH > 0)"),

    // Tab 0 readouts & states
    kRate: L("Relative rate", "相対反応速度", "相對反應速率", "상대 반응 속도"),
    kActive: L("Active-site state", "活性部位の状態", "活性位點狀態", "활성 부위(active site) 상태"),
    kEaNo: L("Uncatalysed Eₐ", "触媒なしの Eₐ", "無催化活化能 Eₐ", "촉매 없을 때 Eₐ"),
    kEaEnz: L("Catalysed Eₐ", "酵素ありの Eₐ", "酶催化活化能 Eₐ", "효소 촉매 시 Eₐ"),
    kDeltaH: L("Net energy ΔH", "反応のエネルギー変化 ΔH", "淨能量變化 ΔH", "순 에너지 변화 ΔH"),
    unchanged: L("Unchanged", "変化なし", "不變", "변하지 않음"),
    lowered: L("Lowered by enzyme", "酵素により低下", "由酶降低", "효소에 의해 낮아짐"),
    stLowKe: L("Intact (low kinetic energy)", "正常 (運動エネルギー小)", "完整 (動能低)", "정상 (운동 에너지 낮음)"),
    stActive: L("Intact & active", "正常・活性", "完整且具活性", "정상 및 활성"),
    stOpt: L("Optimal conformation", "最適立体構造", "最適立體構象", "최적 입체 구조"),
    stSat: L("Active sites saturated", "活性部位が飽和", "活性位點飽和", "활성 부위 포화(saturated)"),
    stLim: L("Sub-optimal / limiting", "至適外・律速", "非最適／限制中", "비최적 / 제한 요인"),
    stDenaturing: L("Unfolding (bonds breaking)", "変性進行中 (結合が切れる)", "展開變性中 (鍵斷裂)", "변성 진행 중 (결합 파괴)"),
    stDenatured: L("Denatured (shape lost)", "変性 (立体構造喪失)", "已變性 (失去立體形狀)", "변성됨 (denatured)"),

    // Tab 0 SVG labels
    yRate: L("Relative rate (%)", "相対反応速度 (%)", "相對反應速率 (%)", "상대 반응 속도 (%)"),
    xTemp: L("Temperature (°C)", "温度 (°C)", "溫度 (°C)", "온도 (°C)"),
    xPh: L("pH", "pH", "pH", "pH"),
    xSub: L("[S] (mmol dm⁻³)", "基質濃度 [S] (mmol dm⁻³)", "底物濃度 [S] (mmol dm⁻³)", "기질 농도 [S] (mmol dm⁻³)"),
    svgOpt: L("Optimum", "最適", "最適", "최적"),
    svgDenat: L("Denaturation", "変性", "變性", "변성"),
    svgMaxRate: L("Max rate (saturated)", "最大速度 (飽和)", "最大速率 (飽和)", "최대 속도 (포화)"),
    svgRefOpt: L("Optimal CVs", "最適対照時", "最適控制條件", "최적 통제 조건"),
    svgEnergy: L("Energy", "エネルギー", "能量", "에너지"),
    svgProg: L("Progress of reaction", "反応の進行", "反應進程", "반응 진행"),
    svgReact: L("Reactants", "反応物", "反應物", "반응물"),
    svgProd: L("Products", "生成物", "生成物", "생성물"),
    svgUncatSub: L("(uncatalysed)", "(無触媒)", "(無催化)", "(무촉매)"),
    svgCatSub: L("(catalysed)", "(酵素あり)", "(酶催化)", "(효소 촉매)"),
    svgSameSub: L("(unchanged)", "(不変)", "(不變)", "(동일)"),
    svgEaNo: L("Eₐ (uncatalysed)", "Eₐ (無触媒)", "Eₐ (無催化)", "Eₐ (무촉매)"),
    svgEaCat: L("Eₐ (catalysed)", "Eₐ (酵素あり)", "Eₐ (酶催化)", "Eₐ (효소 촉매)"),
    svgDH: L("ΔH (unchanged)", "ΔH (不変)", "ΔH (不變)", "ΔH (동일)"),
    svgTs: L("Transition state", "遷移状態", "過渡態", "전이 상태 (transition state)"),

    // Tab 0 explanations
    msgTempLow: L("Low temperature: molecules have low kinetic energy, so substrate–active site collisions are infrequent and few exceed activation energy (Eₐ). Enzyme structure remains intact.", "低温：分子の運動エネルギーが小さく、基質と活性部位の衝突頻度が低いため反応が遅くなります。酵素の立体構造は保たれています。", "低溫：分子動能低，底物與活性位點碰撞頻率低，很少分子達到活化能 (Eₐ)。酶的立體結構仍完整。", "낮은 온도: 분자의 운동 에너지가 낮아 기질(substrate)과 활성 부위(active site)의 충돌 빈도가 적고 활성화 에너지(Eₐ)를 넘는 분자가 적다. 효소 구조는 온전하다."),
    msgTempOpt: L("Near optimum (~37–40 °C): high kinetic energy increases successful collision frequency while hydrogen and ionic bonds still hold the active site in its complementary 3-D shape.", "最適温度付近 (~37–40 °C)：高い運動エネルギーで有効衝突頻度が増え、同時に水素結合やイオン結合が活性部位の相補的な立体構造を保っています。", "接近最適溫度 (~37–40 °C)：較高動能增加有效碰撞頻率，同時氫鍵和離子鍵仍維持活性位點的互補立體形狀。", "최적 온도 부근(~37–40 °C): 높은 운동 에너지로 유효 충돌 빈도가 증가하며, 수소 결합과 이온 결합이 여전히 활성 부위의 상보적 3차원 모양을 유지한다."),
    msgTempDenat: L("Above optimum: excessive thermal vibration breaks weak hydrogen and ionic bonds holding tertiary structure. The active site loses its shape (denaturation) and rate plunges towards zero.", "最適温度を超えると：激しい熱振動により三次構造を保つ弱い水素結合やイオン結合が切れ、活性部位の形が失われます（変性）。反応速度は急速にゼロへ低下します。", "高於最適溫度：劇烈熱振動破壞維持三級結構的氫鍵和離子鍵，活性位點失去形狀（變性），反應速率急劇跌向零。", "최적 온도 이상: 과도한 열 진동이 3차 구조를 유지하는 약한 수소 결합과 이온 결합을 끊는다. 활성 부위 모양이 망가져(변성, denaturation) 반응 속도가 급감한다."),
    msgPhOpt: L("At {name} optimum pH ({opt}): R-group charges keep ionic and hydrogen bonds intact, giving the active site its exact complementary fit for induced-fit binding.", "{name}の最適pH ({opt}) 付近：側鎖（R基）の電荷がイオン結合と水素結合を安定させ、誘導適合 (induced fit) に適した活性部位の形を保ちます。", "在 {name} 最適 pH ({opt}) 附近：R 基電荷使離子鍵和氫鍵維持穩定，活性位點保持最適合誘導契合 (induced fit) 的形狀。", "{name}의 최적 pH({opt}) 부근: R기 전하가 이온 결합과 수소 결합을 온전하게 유지하여 유도 적합(induced fit)에 맞는 정확한 활성 부위 모양을 갖춘다."),
    msgPhDenat: L("Extreme pH relative to {name} (optimum {opt}): excess H⁺ or OH⁻ alters R-group ionisation, breaking ionic and hydrogen bonds. The active site denatures and substrate can no longer bind.", "{name}（最適pH {opt}）から大きく外れたpH：過剰な H⁺ や OH⁻ がR基のイオン化状態を変え、イオン結合や水素結合が切れます。活性部位が変性し基質が結合できません。", "偏離 {name} 最適 pH ({opt})：過多 H⁺ 或 OH⁻ 改變 R 基電離狀態，破壞離子鍵和氫鍵，導致活性位點變性，底物無法結合。", "{name}의 최적 pH({opt})에서 크게 벗어남: 과도한 H⁺ 또는 OH⁻가 R기의 이온화를 바꾸어 이온 결합과 수소 결합을 끊는다. 활성 부위가 변성(denaturation)되어 기질이 결합하지 못한다."),
    msgSubRise: L("Low–moderate [S]: substrate is limiting. Raising [S] increases random collisions between substrate molecules and free active sites, so rate rises steeply.", "低〜中程度の基質濃度：基質濃度が律速要因です。[S] を増やすと基質と空いた活性部位の衝突が増え、反応速度が急に上昇します。", "低至中等 [S]：底物濃度是限制因素。增加 [S] 提高底物與空餘活性位點的碰撞頻率，反應速率急升。", "낮음~중간 [S]: 기질 농도가 제한 요인이다. [S]를 높이면 기질과 빈 활성 부위의 충돌이 늘어나 반응 속도가 가파르게 오른다."),
    msgSubPlat: L("High [S] (plateau): almost every enzyme active site is occupied at any instant (saturation). Adding more substrate cannot speed up catalysis unless more enzyme is added.", "高濃度域（プラトー）：どの瞬間もほぼすべての活性部位が基質で埋まっています（飽和）。酵素量を増やさない限り、基質を増やしても速度は頭打ちになります。", "高 [S]（平台期）：幾乎所有活性位點在任何時刻都被佔滿（飽和）。除非增加酶分子數量，否則再加底物也無法提高速率。", "높은 [S](평탄 구간): 거의 모든 활성 부위가 항상 기질로 차 있다(포화, saturation). 효소를 더 넣지 않으면 기질을 더 추가해도 촉매 속도가 빨라지지 않는다."),
    msgEaCat: L("Catabolic reaction (ΔH < 0): enzyme induced-fit binding strains substrate bonds, lowering the transition-state barrier (Eₐ). Reactants, products and overall ΔH remain unchanged.", "異化反応 (ΔH < 0)：酵素の誘導適合が基質の結合をゆがめて遷移状態の山（Eₐ）を下げます。反応物・生成物のエネルギー準位と ΔH は変わりません。", "分解代謝反應 (ΔH < 0)：酶的誘導契合使底物化學鍵受張力而削弱，降低過渡態活化能 (Eₐ)。反應物、生成物能量水平及總 ΔH 均不變。", "이화 반응(catabolic, ΔH < 0): 효소의 유도 적합(induced fit) 결합이 기질 결합을 약화시켜 전이 상태 장벽(Eₐ)을 낮춘다. 반응물·생성물 에너지와 전체 ΔH는 변하지 않는다."),
    msgEaAna: L("Anabolic reaction (ΔH > 0): products store more energy than reactants, yet the enzyme still lowers Eₐ via an alternative pathway without altering the net ΔH needed.", "同化反応 (ΔH > 0)：生成物は反応物より高いエネルギーをもちますが、酵素は別の反応経路で Eₐ だけを下げ、必要な ΔH 自体は変えません。", "合成代謝反應 (ΔH > 0)：生成物能量高於反應物，但酶仍透過替代途徑降低活化能 Eₐ，而不改變所需的淨能量變化 ΔH。", "동화 반응(anabolic, ΔH > 0): 생성물이 반응물보다 더 많은 에너지를 가지지만, 효소는 대체 경로로 활성화 에너지(Eₐ)만 낮추며 필요한 순 ΔH는 바꾸지 않는다."),

    // Tab 0 exam + more detail
    moreTitle: L("Experimental measurements (C1.1.9)", "実験での測定 (C1.1.9)", "實驗量度方法 (C1.1.9)", "실험 측정 방법 (C1.1.9)"),
    moreBody: L("Rate = product formed or substrate consumed per unit time (e.g. O₂ volume collected per min in catalase assays). Keep all variables except the independent variable constant (controlled variables, CV), repeat trials, and take initial rates before substrate runs out.", "反応速度 = 単位時間あたりの生成物増加量または基質減少量（例：カタラーゼ反応での1分あたりの O₂ 発生量）。独立変数以外の条件（対照変数 CV）を一定に保ち、反復測定して基質が減る前の初速度を測ります。", "反應速率 = 單位時間內生成的產物量或消耗的底物量（例如過氧化氫酶實驗中每分鐘收集的 O₂ 體積）。除自變項外，其餘條件（控制變項 CV）須保持恆定，並重複實驗量度初速率。", "반응 속도 = 단위 시간당 생성된 생성물량 또는 소비된 기질량(예: 카탈레이스 실험에서 분당 포집된 O₂ 부피). 독립 변인(IV) 외의 모든 조건(통제 변인, CV)을 일정하게 유지하고, 반복 측정하며, 기질이 고갈되기 전 초기 속도를 측정한다."),
    exam0: L("Enzymes lower activation energy (Eₐ) by straining substrate bonds during induced fit, without changing reactant/product energy levels or ΔH. Denaturation breaks weak H/ionic bonds (not peptide bonds), changing active-site shape.", "酵素は誘導適合で Eₐ を下げるが、反応物・生成物のエネルギー準位や ΔH は変えない。変性ではペプチド結合ではなく水素結合やイオン結合が切れ、活性部位の形が変わる。", "酶透過誘導契合降低活化能 (Eₐ)，但不會改變反應物、生成物的能量水平或 ΔH。變性破壞弱氫鍵和離子鍵（而非肽鍵），改變活性位點形狀。", "효소는 유도 적합(induced fit)으로 활성화 에너지(Eₐ)를 낮추지만 반응물·생성물 에너지와 ΔH는 바꾸지 않는다. 변성(denaturation)은 펩타이드 결합이 아니라 약한 수소·이온 결합을 끊어 활성 부위 모양을 바꾼다."),

    // Tab 1 controls & modes
    inhModeLbl: L("Inhibition / regulation mode", "阻害・調節モード", "抑制／調節模式", "저해 및 조절 방식"),
    mNone: L("No inhibitor", "阻害剤なし", "無抑制劑", "저해제 없음"),
    mComp: L("Competitive (Statins)", "競争的阻害 (スタチン)", "競爭性抑制 (他汀類)", "경쟁적 저해 (스타틴, Statins)"),
    mNoncomp: L("Non-competitive (Allosteric)", "非競争的阻害 (アロステリック)", "非競爭性抑制 (變構)", "비경쟁적 저해 (알로스테릭)"),
    mMech: L("Mechanism-based (Penicillin)", "機構に基づく阻害 (ペニシリン)", "基於機制抑制 (青黴素)", "기작 기반 저해 (페니실린)"),
    mFeed: L("Feedback (Thr → Ile)", "フィードバック抑制 (Thr → Ile)", "反饋抑制 (蘇氨酸 → 異亮氨酸)", "되먹임 저해 (Thr → Ile)"),

    // Concise 2-line SVG card headings for Modes 1-4
    cTitle1: { none: L("No inhibitor", "阻害剤なし", "無抑制劑", "저해제 없음"), comp: L("Competitive", "競争的阻害", "競爭性抑制劑", "경쟁적 저해제"), noncomp: L("Non-competitive", "非競争的阻害", "非競爭性抑制劑", "비경쟁적 저해제"), mech: L("Mechanism-based", "機構に基づく阻害", "基於機制抑制", "기작 기반 저해") },
    cTitle2: { none: L("(baseline)", "(基準状態)", "(基準狀態)", "(기준 상태)"), comp: L("(Statins)", "(スタチン)", "(他汀類藥物)", "(스타틴)"), noncomp: L("(Allosteric site)", "(アロステリック)", "(變構位點)", "(알로스테릭 부위)"), mech: L("(Penicillin)", "(ペニシリン)", "(青黴素)", "(페니실린)") },

    slInh: L("Inhibitor [I]", "阻害剤濃度 [I]", "抑制劑濃度 [I]", "저해제 농도 [I]"),
    slIle: L("Isoleucine pool (end-product)", "イソロイシン濃度 (最終産物)", "異亮氨酸濃度 (終產物)", "아이소류신 농도 (최종 산물)"),
    presetLowIle: L("Low Ile (10%)", "低 Ile (10%)", "低異亮氨酸 (10%)", "낮은 Ile (10%)"),
    presetHighIle: L("High Ile (90%)", "高 Ile (90%)", "高異亮氨酸 (90%)", "높은 Ile (90%)"),

    // Tab 1 readouts
    kCtrlRate: L("Control rate", "対照速度", "對照速率", "대조군 속도"),
    kInhRate: L("Current rate", "現在の速度", "當前速率", "현재 속도"),
    kMaxReach: L("Max rate at high [S]", "高 [S] での最大速度", "高 [S] 時最大速率", "고 [S]에서 최대 속도"),
    kPathRate: L("Pathway rate (E₁)", "経路の速度 (E₁)", "途徑速率 (E₁)", "경로 속도 (E₁)"),
    kE1State: L("Enzyme 1 state", "酵素1の状態", "酶 1 狀態", "효소 1 상태"),
    restored100: L("Restored (100%)", "回復可能 (100%)", "可恢復 (100%)", "회복 가능 (100%)"),
    loweredCap: L("Lowered ({v}%)", "低下 ({v}%)", "降低至 ({v}%)", "감소 ({v}%)"),
    e1On: L("Active (pathway ON)", "活性 (経路 ON)", "具活性 (途徑開啟)", "활성 (경로 작동)"),
    e1Slow: L("Partially inhibited", "一部阻害", "部分受抑制", "부분 저해"),
    e1Off: L("Allosteric shutdown (OFF)", "アロステリック停止 (OFF)", "變構關閉 (OFF)", "알로스테릭 차단 (OFF)"),

    // Tab 1 SVG labels
    svgCtrl: L("Control (no inhibitor)", "対照 (阻害剤なし)", "對照 (無抑制劑)", "대조군 (저해제 없음)"),
    svgInhCurve: L("Inhibited curve", "阻害あり", "受抑制曲線", "저해 곡선"),
    svgVmax: L("Control max", "対照の最大値", "對照最大值", "대조군 최대치"),
    svgActSite: L("Active site", "活性部位", "活性位點", "활성 부위"),
    svgAlloSite: L("Allosteric site", "アロステリック部位", "變構位點", "알로스테릭 부위"),
    svgSubShort: L("S", "S", "S", "S"),
    svgInhShort: L("I", "I", "I", "I"),
    svgAltered: L("Active site distorted", "活性部位が変形", "活性位點變形", "활성 부위 변형"),
    svgCovalent: L("Covalent lock (inactive)", "共有結合で不活化", "共價鎖定 (失活)", "공유 결합 고정 (비활성)"),
    svgOutcomp: L("S outcompetes I", "S が I に競り勝つ", "S 勝過 I", "S가 I와 경쟁 승리"),
    svgBlocked: L("I blocks active site", "I が活性部位を阻害", "I 阻斷活性位點", "I가 활성 부위 차단"),

    // Tab 1 Feedback pathway SVG labels
    svgThr: L("Threonine", "トレオニン", "蘇氨酸", "트레오닌"),
    svgIle: L("Isoleucine", "イソロイシン", "異亮氨酸", "아이소류신"),
    svgPathTitle: L("5-step synthesis pathway (Threonine → Isoleucine)", "5段階の合成経路 (トレオニン → イソロイシン)", "五步合成途徑 (蘇氨酸 → 異亮氨酸)", "5단계 합성 경로 (트레오닌 → 아이소류신)"),
    svgFeedback: L("Negative feedback", "負のフィードバック", "負反饋調節", "음성 되먹임"),
    svgPool: L("Isoleucine pool", "イソロイシンプール", "異亮氨酸庫", "아이소류신 풀"),
    svgE1Act: L("E₁ activity", "E₁ 活性", "E₁ 活性", "E₁ 활성"),

    // Tab 1 explanations
    msgNone: L("Baseline (no inhibitor): substrate binds freely to the complementary active site. Increasing [S] raises collision frequency until active sites saturate at 100%.", "基準状態（阻害剤なし）：基質が相補的な活性部位に自由に結合します。[S] を増やすと衝突頻度が上がり、活性部位が飽和するまで速度が上昇します。", "基準狀態（無抑制劑）：底物自由結合至互補的活性位點。提高 [S] 可增加碰撞頻率，直至活性位點飽和（100%）。", "기준 상태(저해제 없음): 기질이 상보적인 활성 부위(active site)에 자유롭게 결합한다. [S]를 높이면 활성 부위가 포화될 때(100%)까지 반응 속도가 증가한다."),
    msgComp: L("Competitive inhibition (e.g. statins blocking cholesterol synthesis): inhibitor has a similar shape and binds reversibly to the active site. Raising [S] outcompetes the inhibitor and restores the control maximum rate.", "競争的阻害（例：コレステロール合成を抑えるスタチン）：阻害剤は基質に似た形をもち、活性部位に可逆的に結合します。[S] を高くすると基質が阻害剤に競り勝ち、最大反応速度が回復します。", "競爭性抑制（如他汀類藥物抑制膽固醇合成）：抑制劑形狀與底物相似，可逆地結合活性位點。提高 [S] 可勝過抑制劑，恢復原來的最大速率。", "경쟁적 저해(competitive inhibition, 예: 콜레스테롤 합성을 막는 스타틴): 저해제는 기질과 비슷한 모양으로 활성 부위에 가역적으로 결합한다. [S]를 높이면 기질이 저해제를 밀어내어 최대 속도가 회복된다."),
    msgNoncomp: L("Non-competitive inhibition: inhibitor binds reversibly to an allosteric site away from the active site, changing the enzyme's 3-D conformation. Raising [S] CANNOT restore the maximum rate because substrates no longer fit distorted active sites.", "非競争的阻害：阻害剤は活性部位から離れたアロステリック部位に可逆的に結合し、酵素の立体構造を変化させます。活性部位の形が変わるため、[S] を増やしても最大反応速度は回復しません。", "非競爭性抑制：抑制劑可逆地結合在遠離活性位點的變構位點，改變酶的三維構象。由於活性位點已變形，提高 [S] 亦無法恢復最大速率。", "비경쟁적 저해(non-competitive inhibition): 저해제가 활성 부위에서 떨어진 알로스테릭 부위(allosteric site)에 가역적으로 결합해 효소의 3차원 구조를 바꾼다. 변형된 활성 부위에 기질이 맞지 않으므로 [S]를 높여도 최대 속도는 회복되지 않는다."),
    msgMech: L("Mechanism-based inhibition (e.g. penicillin): inhibitor binds irreversibly and chemically alters bacterial transpeptidase active sites (preventing cell-wall cross-linking → osmotic lysis). Raising [S] cannot restore rate; resistance arises from altered transpeptidase active sites.", "機構に基づく阻害（例：ペニシリン）：阻害剤が不可逆的に結合し、細菌のトランスペプチダーゼの活性部位を化学的に改変します（細胞壁架橋を阻害→浸透圧による溶菌）。[S] を増やしても回復せず、耐性は活性部位の変異で生じます。", "基於機制的抑制（如青黴素）：抑制劑不可逆地結合並化學改變細菌轉肽酶的活性位點（阻止細胞壁交聯→滲透裂解）。提高 [S] 無法恢復速率；抗藥性源自轉肽酶活性位點的改變。", "기작 기반 저해(mechanism-based inhibition, 예: 페니실린): 저해제가 비가역적으로 결합해 세균 트랜스펩티데이스(transpeptidase)의 활성 부위를 화학적으로 변형시킨다(세포벽 교차 결합 차단→삼투 용해). [S]를 높여도 속도가 회복되지 않으며, 내성은 변형된 활성 부위에서 비롯된다."),
    msgFeedLow: L("Low isoleucine: the allosteric site on Enzyme 1 stays empty. Enzyme 1 keeps its active shape, so threonine enters the 5-step pathway and more isoleucine is synthesised.", "イソロイシンが少ない状態：酵素1 (E₁) のアロステリック部位は空いています。E₁ は活性型を保つため、トレオニンが5段階経路に入りイソロイシンが合成されます。", "異亮氨酸偏低：酶 1 (E₁) 的變構位點空置。E₁ 保持具活性的形狀，蘇氨酸進入五步途徑以合成更多異亮氨酸。", "아이소류신 부족: 효소 1(E₁)의 알로스테릭 부위가 비어 있다. E₁이 활성 구조를 유지하므로 트레오닌(threonine)이 5단계 경로로 들어가 아이소류신(isoleucine)이 합성된다."),
    msgFeedMid: L("Moderate isoleucine: some Enzyme 1 molecules bind isoleucine allosterically, gently throttling pathway flux to balance supply and demand.", "中程度のイソロイシン：一部の E₁ 分子のアロステリック部位にイソロイシンが結合し、供給と需要の釣り合いをとるように経路の流量を抑えます。", "中等異亮氨酸：部分 E₁ 分子的變構位點結合了異亮氨酸，適度減慢途徑通量以平衡供需。", "중간 수준 아이소류신: 일부 E₁ 분자의 알로스테릭 부위에 아이소류신이 결합해 수요와 공급을 맞추도록 경로 속도를 완만히 늦춘다."),
    msgFeedHigh: L("High isoleucine (feedback inhibition): excess end-product binds reversibly to Enzyme 1's allosteric site, distorting its active site and shutting down step 1 so intermediates are not wasted.", "高イソロイシン（フィードバック阻害）：過剰な最終産物が E₁ のアロステリック部位に可逆的に結合し、活性部位を変形させて第1段階を止め、中間体の無駄遣いを防ぎます。", "高異亮氨酸（反饋抑制）：過量終產物可逆地結合至 E₁ 的變構位點，使其活性位點變形並關閉第一步，避免浪費中間產物。", "높은 아이소류신(되먹임 저해, feedback inhibition): 과잉 최종 산물이 E₁의 알로스테릭 부위에 가역적으로 결합해 활성 부위 모양을 바꾸고 1단계를 차단하여 중간 물질 낭비를 막는다."),

    exam1: L("Competitive inhibitors bind the active site reversibly (high [S] restores max rate). Non-competitive inhibitors bind an allosteric site (max rate stays lower). Mechanism-based inhibitors chemically alter the active site irreversibly (e.g. penicillin).", "競争的阻害剤は活性部位に可逆結合（高 [S] で最大速度が回復）。非競争的阻害剤はアロステリック部位に結合（最大速度は低いまま）。機構に基づく阻害は活性部位を不可逆的に化学修飾（例：ペニシリン）。", "競爭性抑制劑可逆結合活性位點（高 [S] 可恢復最大速率）；非競爭性抑制劑結合變構位點（最大速率下降且不能恢復）；基於機制的抑制劑不可逆地化學改變活性位點（如青黴素）。", "경쟁적 저해제는 활성 부위에 가역 결합한다(고 [S]에서 최대 속도 회복). 비경쟁적 저해제는 알로스테릭 부위에 결합한다(최대 속도 감소 유지). 기작 기반 저해제는 활성 부위를 비가역적으로 화학 변형시킨다(예: 페니실린).")
  };

  var ENZYMES = {
    pepsin: { id: "pepsin", optPH: 2.0, sigmaPH: 1.15, optT: 37 },
    catalase: { id: "catalase", optPH: 7.0, sigmaPH: 1.50, optT: 37 },
    trypsin: { id: "trypsin", optPH: 8.0, sigmaPH: 1.45, optT: 37 }
  };

  // Temperature curve normalised to 1.0 at ~38.5 C (peak inside 37-40 C window)
  function rawTemp(temp) {
    return Math.exp(0.078 * (temp - 38)) / (1 + Math.exp(0.32 * (temp - 42.0)));
  }
  var TEMP_PEAK = (function () {
    var m = 0;
    for (var x = 0; x <= 75; x += 0.25) m = Math.max(m, rawTemp(x));
    return m;
  })();
  function tempFactor(temp) {
    return Math.min(1, rawTemp(temp) / TEMP_PEAK);
  }
  function phFactor(ph, enzKey) {
    var e = ENZYMES[enzKey] || ENZYMES.catalase;
    return Math.exp(-Math.pow((ph - e.optPH) / e.sigmaPH, 2) / 2);
  }
  function subFactor(s) {
    if (s <= 0) return 0;
    return s / (s + 12);
  }

  // Tab 1 kinetics (K = 5 mmol dm^-3 so control approaches ~95% at [S]=100 and competitive visibly catches up)
  function inhRate(mode, s, inh) {
    if (s <= 0) return 0;
    var k = 5;
    if (mode === "none") return 100 * s / (s + k);
    if (mode === "comp") {
      var kApp = k * (1 + inh / 30);
      return 100 * s / (s + kApp);
    }
    if (mode === "noncomp") {
      var vMaxNC = 100 / (1 + inh / 45);
      return vMaxNC * s / (s + k);
    }
    if (mode === "mech") {
      var vMaxMB = 100 * Math.max(0.08, 1 - 0.009 * inh);
      return vMaxMB * s / (s + k);
    }
    return 100 * s / (s + k);
  }

  function feedbackActivity(ile) {
    return 100 / (1 + Math.pow(ile / 48, 3.2));
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function fmt(str, vars) {
    return str.replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] != null ? vars[k] : m; });
  }

  function elCreate(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (attrs[k] == null || attrs[k] === false) continue;
        n.setAttribute(k, attrs[k] === true ? "" : String(attrs[k]));
      }
    }
    if (html != null) n.innerHTML = html;
    return n;
  }

  function findButton(target, root) {
    if (!target) return null;
    if (target.closest) return target.closest("button");
    var cur = target;
    while (cur && cur !== root) {
      if (cur.tagName && String(cur.tagName).toUpperCase() === "BUTTON") return cur;
      cur = cur.parentNode;
    }
    return null;
  }

  function mount(el, ctx) {
    if (!document.getElementById(STYLE_ID)) {
      var st = document.createElement("style");
      st.id = STYLE_ID;
      st.textContent = CSS;
      document.head.appendChild(st);
    }

    var t = function (obj) {
      if (!obj) return "";
      if (ctx && typeof ctx.t === "function") return ctx.t(obj);
      var lang = (ctx && ctx.lang) || "en";
      return obj[lang] || obj.en || "";
    };

    if (el.classList) el.classList.add("w-enzyme-kinetics");
    else if (!/\bw-enzyme-kinetics\b/.test(el.className || "")) el.className = ((el.className || "") + " w-enzyme-kinetics").trim();

    var uid = "ek" + Math.random().toString(36).slice(2, 7);
    var initTab = 0;
    if (ctx && ctx.options && typeof ctx.options.tab === "number" && !isNaN(ctx.options.tab)) {
      initTab = Math.max(0, Math.min(1, Math.round(ctx.options.tab)));
    }

    var state = {
      tab: initTab,
      // Tab 0
      factor: "temp", // "temp" | "ph" | "sub"
      showEa: false,
      eaType: "catabolic", // "catabolic" | "anabolic"
      enz: "catalase",
      temp: 37,
      ph: 7.0,
      sub0: 80,
      // Tab 1
      inhMode: "comp", // "none" | "comp" | "noncomp" | "mech" | "feed"
      sub1: 35,
      inh: 55,
      ile: 20
    };

    el.innerHTML = "";
    var wl = elCreate("div", { class: "wl" });
    el.appendChild(wl);

    // Tab bar
    var tablist = elCreate("div", { class: "wl-tabs", role: "tablist", "aria-label": t(T.tablistAria) });
    var tabBtns = [
      elCreate("button", { type: "button", role: "tab", id: uid + "-t0", "aria-controls": uid + "-p0", "data-ek-tab": "0" }, esc(t(T.tab0))),
      elCreate("button", { type: "button", role: "tab", id: uid + "-t1", "aria-controls": uid + "-p1", "data-ek-tab": "1" }, esc(t(T.tab1)) + ' <span class="badge badge--ahl">' + esc(t(T.ahl)) + "</span>")
    ];
    tabBtns.forEach(function (b) { tablist.appendChild(b); });
    wl.appendChild(tablist);

    // Stage column
    var stageCol = elCreate("div", { class: "wl-stage" });
    var svgHost = elCreate("div", { class: "ek-svg-host" });
    var legendHost = elCreate("ul", { class: "wl-legend" });
    stageCol.appendChild(svgHost);
    stageCol.appendChild(legendHost);
    wl.appendChild(stageCol);

    // Panel column (persistent containers for Tab 0 & Tab 1 so sliders preserve drag & focus)
    var panelCol = elCreate("div", { class: "wl-panel" });
    wl.appendChild(panelCol);

    // -------- Tab 0 Panel --------
    var p0 = elCreate("div", { id: uid + "-p0", role: "tabpanel", "aria-labelledby": uid + "-t0", class: "wl-panel" });
    var modeGrp0 = elCreate("div", { class: "ek-grp" });
    modeGrp0.appendChild(elCreate("span", { class: "ek-lbl" }, esc(t(T.viewMode))));
    var modeRow0 = elCreate("div", { class: "ek-btns" });
    var btnTemp = elCreate("button", { type: "button", class: "btn btn--small", "data-ek-f": "temp" }, esc(t(T.fTemp)));
    var btnPh = elCreate("button", { type: "button", class: "btn btn--small", "data-ek-f": "ph" }, esc(t(T.fPh)));
    var btnSub0 = elCreate("button", { type: "button", class: "btn btn--small", "data-ek-f": "sub" }, esc(t(T.fSub)));
    var btnEa = elCreate("button", { type: "button", class: "btn btn--small", "data-ek-ea": "toggle" }, esc(t(T.fEa)));
    [btnTemp, btnPh, btnSub0, btnEa].forEach(function (b) { modeRow0.appendChild(b); });
    modeGrp0.appendChild(modeRow0);
    p0.appendChild(modeGrp0);

    var enzGrp = elCreate("div", { class: "ek-grp" });
    enzGrp.appendChild(elCreate("span", { class: "ek-lbl" }, esc(t(T.enzymeLbl))));
    var enzRow = elCreate("div", { class: "ek-btns" });
    var enzBtns = ["pepsin", "catalase", "trypsin"].map(function (k) {
      var b = elCreate("button", { type: "button", class: "btn btn--small ek-enz-btn", "data-ek-enz": k }, esc(t(T.enz[k])));
      enzRow.appendChild(b);
      return b;
    });
    enzGrp.appendChild(enzRow);
    p0.appendChild(enzGrp);

    var slBox0 = elCreate("div", { class: "ek-sliders" });
    function makeSliderRow(idSuffix, label, min, max, step, val) {
      var wrap = elCreate("div", { class: "ek-sl" });
      var top = elCreate("div", { class: "ek-sl-top" });
      var lbl = elCreate("label", { class: "ek-sl-name", for: uid + "-" + idSuffix });
      var nameSpan = elCreate("span", {}, esc(label));
      var tagSpan = elCreate("span", { class: "ek-tag" });
      lbl.appendChild(nameSpan);
      lbl.appendChild(tagSpan);
      var valSpan = elCreate("span", { class: "ek-val" });
      top.appendChild(lbl);
      top.appendChild(valSpan);
      var inp = elCreate("input", { id: uid + "-" + idSuffix, type: "range", min: min, max: max, step: step, value: val });
      wrap.appendChild(top);
      wrap.appendChild(inp);
      return { wrap: wrap, inp: inp, val: valSpan, tag: tagSpan };
    }
    var slTemp = makeSliderRow("temp", t(T.slTemp), 0, 75, 1, state.temp);
    var slPh = makeSliderRow("ph", t(T.slPh), 1, 12, 0.5, state.ph);
    var slSub0 = makeSliderRow("sub0", t(T.slSub), 0, 100, 1, state.sub0);
    slBox0.appendChild(slTemp.wrap);
    slBox0.appendChild(slPh.wrap);
    slBox0.appendChild(slSub0.wrap);
    p0.appendChild(slBox0);

    var eaGrp = elCreate("div", { class: "ek-grp", hidden: true });
    eaGrp.appendChild(elCreate("span", { class: "ek-lbl" }, esc(t(T.eaTypeLbl))));
    var eaRow = elCreate("div", { class: "ek-btns" });
    var btnCat = elCreate("button", { type: "button", class: "btn btn--small", "data-ek-eat": "catabolic" }, esc(t(T.catabolic)));
    var btnAna = elCreate("button", { type: "button", class: "btn btn--small", "data-ek-eat": "anabolic" }, esc(t(T.anabolic)));
    eaRow.appendChild(btnCat);
    eaRow.appendChild(btnAna);
    eaGrp.appendChild(eaRow);
    p0.appendChild(eaGrp);

    var read0 = elCreate("div", { class: "ek-read", "aria-live": "polite" });
    var msg0 = elCreate("p", { class: "ek-msg", "aria-live": "polite" });
    var det0 = elCreate("details", { class: "ek-det" });
    det0.appendChild(elCreate("summary", {}, esc(t(T.moreTitle))));
    det0.appendChild(elCreate("div", {}, esc(t(T.moreBody))));
    var exam0 = elCreate("div", { class: "wl-exam" }, "<strong>" + esc(t({ en: "Exam", ja: "試験", zh: "考試", ko: "시험" })) + ":</strong> " + esc(t(T.exam0)));
    p0.appendChild(read0);
    p0.appendChild(msg0);
    p0.appendChild(det0);
    p0.appendChild(exam0);
    panelCol.appendChild(p0);

    // -------- Tab 1 Panel (AHL) --------
    var p1 = elCreate("div", { id: uid + "-p1", role: "tabpanel", "aria-labelledby": uid + "-t1", class: "wl-panel" });
    var modeGrp1 = elCreate("div", { class: "ek-grp" });
    modeGrp1.appendChild(elCreate("span", { class: "ek-lbl" }, esc(t(T.inhModeLbl))));
    var modeRow1 = elCreate("div", { class: "ek-btns" });
    var inhBtns = [
      ["none", T.mNone],
      ["comp", T.mComp],
      ["noncomp", T.mNoncomp],
      ["mech", T.mMech],
      ["feed", T.mFeed]
    ].map(function (pair) {
      var b = elCreate("button", { type: "button", class: "btn btn--small ek-ahl-btn", "data-ek-inh": pair[0] }, esc(t(pair[1])));
      modeRow1.appendChild(b);
      return b;
    });
    modeGrp1.appendChild(modeRow1);
    p1.appendChild(modeGrp1);

    var slBox1 = elCreate("div", { class: "ek-sliders" });
    var slSub1 = makeSliderRow("sub1", t(T.slSub), 0, 100, 1, state.sub1);
    var slInh = makeSliderRow("inh", t(T.slInh), 0, 100, 5, state.inh);
    slSub1.tag.textContent = t(T.ivTag);
    slInh.tag.textContent = "AHL";
    slBox1.appendChild(slSub1.wrap);
    slBox1.appendChild(slInh.wrap);
    p1.appendChild(slBox1);

    var feedBox1 = elCreate("div", { class: "ek-sliders", hidden: true });
    var slIle = makeSliderRow("ile", t(T.slIle), 0, 100, 1, state.ile);
    slIle.tag.textContent = "AHL";
    slIle.wrap.classList.add("is-iv");
    var ileBtns = elCreate("div", { class: "ek-btns" });
    var btnLowIle = elCreate("button", { type: "button", class: "btn btn--small", "data-ek-ile": "10" }, esc(t(T.presetLowIle)));
    var btnHighIle = elCreate("button", { type: "button", class: "btn btn--small", "data-ek-ile": "90" }, esc(t(T.presetHighIle)));
    ileBtns.appendChild(btnLowIle);
    ileBtns.appendChild(btnHighIle);
    feedBox1.appendChild(slIle.wrap);
    feedBox1.appendChild(ileBtns);
    p1.appendChild(feedBox1);

    var read1 = elCreate("div", { class: "ek-read", "aria-live": "polite" });
    var msg1 = elCreate("p", { class: "ek-msg is-ahl", "aria-live": "polite" });
    var exam1 = elCreate("div", { class: "wl-exam" }, "<strong>" + esc(t({ en: "Exam", ja: "試験", zh: "考試", ko: "시험" })) + ":</strong> " + esc(t(T.exam1)));
    p1.appendChild(read1);
    p1.appendChild(msg1);
    p1.appendChild(exam1);
    panelCol.appendChild(p1);

    // -------- SVG Drawing Helpers --------
    function drawTab0Svg() {
      var W = 460, H = 295;
      var PL = 58, PR = 442, PT = 52, PB = 242;
      var pw = PR - PL, ph = PB - PT;
      var s = "";

      if (state.showEa) {
        var cat = state.eaType === "catabolic";
        var yR = cat ? 160 : 212;
        var yP = cat ? 220 : 156;
        var yUncat = 58, yCat = 110;
        var xR1 = 68, xR2 = 156, xPk = 252, xP1 = 344, xP2 = 434;

        // Axes
        s += '<line x1="' + PL + '" y1="30" x2="' + PL + '" y2="246" stroke="var(--ink-2)" stroke-width="1.6"/>';
        s += '<line x1="' + PL + '" y1="246" x2="' + PR + '" y2="246" stroke="var(--ink-2)" stroke-width="1.6"/>';
        s += '<text x="18" y="138" font-size="16" font-weight="700" text-anchor="middle" transform="rotate(-90 18 138)">' + esc(t(T.svgEnergy)) + "</text>";
        s += '<text x="' + ((PL + PR) / 2) + '" y="278" font-size="16" font-weight="700" text-anchor="middle">' + esc(t(T.svgProg)) + "</text>";

        // Reactants & Products horizontal dashed guides
        s += '<line x1="' + xR2 + '" y1="' + yR + '" x2="404" y2="' + yR + '" stroke="var(--line-strong)" stroke-width="1.2" stroke-dasharray="4 3"/>';
        s += '<line x1="340" y1="' + yP + '" x2="' + xP2 + '" y2="' + yP + '" stroke="var(--line-strong)" stroke-width="1.2" stroke-dasharray="4 3"/>';
        s += '<line x1="108" y1="' + yUncat + '" x2="' + xPk + '" y2="' + yUncat + '" stroke="var(--bad)" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.7"/>';

        // Uncatalysed path (dashed bad)
        var dUn = "M " + xR1 + " " + yR + " H " + xR2 +
          " C 192 " + yR + ", 208 " + yUncat + ", " + xPk + " " + yUncat +
          " C 296 " + yUncat + ", 312 " + yP + ", " + xP1 + " " + yP + " H " + xP2;
        s += '<path d="' + dUn + '" fill="none" stroke="var(--bad)" stroke-width="2.8" stroke-dasharray="7 4"/>';

        // Catalysed path (solid theme-c)
        var dCat = "M " + xR1 + " " + yR + " H " + xR2 +
          " C 196 " + yR + ", 212 " + yCat + ", " + xPk + " " + yCat +
          " C 292 " + yCat + ", 308 " + yP + ", " + xP1 + " " + yP + " H " + xP2;
        s += '<path d="' + dCat + '" fill="none" stroke="var(--theme-c)" stroke-width="3.2"/>';

        function vArrow(x, y1, y2, col) {
          var top = Math.min(y1, y2), bot = Math.max(y1, y2);
          return '<line x1="' + x + '" y1="' + (top + 5) + '" x2="' + x + '" y2="' + (bot - 5) + '" stroke="' + col + '" stroke-width="2"/>' +
            '<polygon points="' + x + ',' + top + ' ' + (x - 4) + ',' + (top + 7) + ' ' + (x + 4) + ',' + (top + 7) + '" fill="' + col + '"/>' +
            '<polygon points="' + x + ',' + bot + ' ' + (x - 4) + ',' + (bot - 7) + ' ' + (x + 4) + ',' + (bot - 7) + '" fill="' + col + '"/>';
        }

        // Ea uncatalysed arrow at x=114 (left of slope, inside reactants plateau)
        var midUn = (yR + yUncat) / 2;
        s += vArrow(114, yR, yUncat, "var(--bad)");
        s += '<rect x="68" y="' + (midUn - 17) + '" width="92" height="32" rx="4" fill="var(--surface)" opacity="0.93"/>';
        s += '<text class="ek-t-b" x="114" y="' + (midUn - 2) + '" font-size="14" font-weight="800" text-anchor="middle">Eₐ</text>';
        s += '<text class="ek-t-b" x="114" y="' + (midUn + 12) + '" font-size="12" font-weight="700" text-anchor="middle">' + esc(t(T.svgUncatSub)) + "</text>";

        // Ea catalysed arrow right under peak at x=252
        var midCat = (yR + yCat) / 2;
        s += vArrow(xPk, yR, yCat, "var(--theme-c)");
        s += '<rect x="208" y="' + (midCat - 16) + '" width="88" height="31" rx="4" fill="var(--surface)" opacity="0.94"/>';
        s += '<text class="ek-t-c" x="' + xPk + '" y="' + (midCat - 1) + '" font-size="14" font-weight="800" text-anchor="middle">Eₐ</text>';
        s += '<text class="ek-t-c" x="' + xPk + '" y="' + (midCat + 12) + '" font-size="12" font-weight="700" text-anchor="middle">' + esc(t(T.svgCatSub)) + "</text>";

        // Delta H arrow at x=392
        var midDH = (yR + yP) / 2;
        s += vArrow(392, yR, yP, "var(--accent)");
        s += '<rect x="348" y="' + (midDH - 16) + '" width="88" height="31" rx="4" fill="var(--surface)" opacity="0.93"/>';
        s += '<text class="ek-t-a" x="392" y="' + (midDH - 1) + '" font-size="14" font-weight="800" text-anchor="middle">ΔH</text>';
        s += '<text class="ek-t-a" x="392" y="' + (midDH + 12) + '" font-size="12" font-weight="700" text-anchor="middle">' + esc(t(T.svgSameSub)) + "</text>";

        // Transition state, Reactants, Products labels
        s += '<text class="ek-t-m" x="' + xPk + '" y="' + (yUncat - 12) + '" font-size="14" font-weight="700" text-anchor="middle">' + esc(t(T.svgTs)) + "</text>";
        s += '<text x="' + ((xR1 + xR2) / 2) + '" y="' + (yR + 18) + '" font-size="14.5" font-weight="700" text-anchor="middle">' + esc(t(T.svgReact)) + "</text>";
        s += '<text x="' + ((xP1 + xP2) / 2) + '" y="' + (yP + 18) + '" font-size="14.5" font-weight="700" text-anchor="middle">' + esc(t(T.svgProd)) + "</text>";

        return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.fEa)) + '">' + s + "</svg>";
      }

      // Factor rate graph
      var f = state.factor;
      var xMin = f === "ph" ? 1 : 0;
      var xMax = f === "temp" ? 75 : (f === "ph" ? 12 : 100);
      function X(v) { return PL + ((v - xMin) / (xMax - xMin)) * pw; }
      function Y(r) { return PB - (r / 100) * ph; }

      var enzObj = ENZYMES[state.enz];
      var cvPh = phFactor(state.ph, state.enz);
      var cvTemp = tempFactor(state.temp);
      var cvSub = subFactor(state.sub0);
      var curVal = f === "temp" ? state.temp : (f === "ph" ? state.ph : state.sub0);

      function curveRate(x, optimalCV) {
        if (f === "temp") return 100 * tempFactor(x) * (optimalCV ? 1 : cvPh * cvSub);
        if (f === "ph") return 100 * phFactor(x, state.enz) * (optimalCV ? 1 : cvTemp * cvSub);
        return 100 * subFactor(x) * (optimalCV ? 1 : cvTemp * cvPh);
      }

      var curRate = curveRate(curVal, false);
      var showRef = (f === "temp" && (cvPh < 0.95 || state.sub0 < 98)) ||
        (f === "ph" && (cvTemp < 0.95 || state.sub0 < 98)) ||
        (f === "sub" && (cvTemp < 0.95 || cvPh < 0.95));

      // Shading zones
      if (f === "temp") {
        s += '<rect x="' + X(44) + '" y="' + PT + '" width="' + (PR - X(44)) + '" height="' + ph + '" fill="var(--bad-soft)" opacity="0.55"/>';
        s += '<line x1="' + X(38.5) + '" y1="' + PT + '" x2="' + X(38.5) + '" y2="' + PB + '" stroke="var(--good)" stroke-width="1.3" stroke-dasharray="4 3"/>';
        s += '<text class="ek-t-c" x="' + (X(38.5) - 5) + '" y="' + (PT + 15) + '" font-size="13.5" font-weight="700" text-anchor="end">' + esc(t(T.svgOpt)) + " ~38°C</text>";
        s += '<text class="ek-t-b" x="' + (PR - 6) + '" y="' + (PT + 15) + '" font-size="14" font-weight="700" text-anchor="end">' + esc(t(T.svgDenat)) + "</text>";
      } else if (f === "ph") {
        s += '<line x1="' + X(enzObj.optPH) + '" y1="' + PT + '" x2="' + X(enzObj.optPH) + '" y2="' + PB + '" stroke="var(--good)" stroke-width="1.3" stroke-dasharray="4 3"/>';
        var optAnchor = enzObj.optPH <= 3 ? "start" : "end";
        var optDx = enzObj.optPH <= 3 ? 6 : -6;
        s += '<text class="ek-t-c" x="' + (X(enzObj.optPH) + optDx) + '" y="' + (PT + 15) + '" font-size="14" font-weight="700" text-anchor="' + optAnchor + '">' + esc(t(T.svgOpt)) + " pH " + enzObj.optPH + "</text>";
      } else {
        s += '<line x1="' + PL + '" y1="' + Y(100) + '" x2="' + PR + '" y2="' + Y(100) + '" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="5 4"/>';
        s += '<text class="ek-t-m" x="' + (PR - 4) + '" y="' + (PT - 6) + '" font-size="13.5" font-weight="700" text-anchor="end">' + esc(t(T.svgMaxRate)) + "</text>";
      }

      // Grid & axes
      var i;
      for (i = 0; i <= 100; i += 25) {
        s += '<line x1="' + PL + '" y1="' + Y(i) + '" x2="' + PR + '" y2="' + Y(i) + '" stroke="var(--line)" stroke-width="1"/>';
        s += '<text class="ek-t-m" x="' + (PL - 6) + '" y="' + (Y(i) + 5) + '" font-size="14" text-anchor="end">' + i + "</text>";
      }
      var xTicks = f === "temp" ? [0, 15, 30, 45, 60, 75] : (f === "ph" ? [1, 2, 4, 6, 8, 10, 12] : [0, 20, 40, 60, 80, 100]);
      xTicks.forEach(function (v) {
        s += '<line x1="' + X(v) + '" y1="' + PB + '" x2="' + X(v) + '" y2="' + (PB + 4) + '" stroke="var(--ink-2)" stroke-width="1.2"/>';
        s += '<text class="ek-t-m" x="' + X(v) + '" y="' + (PB + 19) + '" font-size="14" text-anchor="middle">' + v + "</text>";
      });
      s += '<line x1="' + PL + '" y1="' + PT + '" x2="' + PL + '" y2="' + PB + '" stroke="var(--ink-2)" stroke-width="1.6"/>';
      s += '<line x1="' + PL + '" y1="' + PB + '" x2="' + PR + '" y2="' + PB + '" stroke="var(--ink-2)" stroke-width="1.6"/>';

      // Axis titles
      var xTitle = f === "temp" ? t(T.xTemp) : (f === "ph" ? t(T.xPh) : t(T.xSub));
      s += '<text x="17" y="' + ((PT + PB) / 2) + '" font-size="15.5" font-weight="700" text-anchor="middle" transform="rotate(-90 17 ' + ((PT + PB) / 2) + ')">' + esc(t(T.yRate)) + "</text>";
      s += '<text x="' + ((PL + PR) / 2) + '" y="284" font-size="15.5" font-weight="700" text-anchor="middle">' + esc(xTitle) + "</text>";

      // Top header inside SVG (Enzyme + active site icon)
      var intact = tempFactor(state.temp) > 0.15 && (state.temp <= 44 || tempFactor(state.temp) > 0.5) && phFactor(state.ph, state.enz) > 0.2;
      var denatured = (state.temp > 49 && tempFactor(state.temp) <= 0.25) || phFactor(state.ph, state.enz) <= 0.12;
      var statusCol = denatured ? "var(--bad)" : (!intact ? "var(--warn)" : "var(--theme-c)");
      s += '<text x="' + PL + '" y="24" font-size="15" font-weight="800">' + esc(t(T.enz[state.enz])) + "</text>";

      // Mini active-site status icon at top right
      var bx = 408, by = 19;
      s += '<rect x="372" y="5" width="70" height="28" rx="5" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.2"/>';
      if (denatured) {
        s += '<path d="M ' + (bx - 24) + ' ' + (by + 7) + ' Q ' + (bx - 12) + ' ' + (by - 10) + ', ' + bx + ' ' + (by + 4) + ' Q ' + (bx + 12) + ' ' + (by - 8) + ', ' + (bx + 24) + ' ' + (by + 6) + '" fill="none" stroke="var(--bad)" stroke-width="3" stroke-linecap="round"/>';
      } else {
        s += '<path d="M ' + (bx - 22) + ' ' + (by + 8) + ' L ' + (bx - 22) + ' ' + (by - 6) + ' L ' + (bx - 9) + ' ' + (by - 6) + ' L ' + bx + ' ' + (by + 3) + ' L ' + (bx + 9) + ' ' + (by - 6) + ' L ' + (bx + 22) + ' ' + (by - 6) + ' L ' + (bx + 22) + ' ' + (by + 8) + ' Z" fill="' + (intact ? "var(--theme-c-soft)" : "var(--warn-soft)") + '" stroke="' + statusCol + '" stroke-width="2" stroke-linejoin="round"/>';
        if (state.sub0 >= 25 && intact) {
          s += '<polygon points="' + (bx - 7) + ',' + (by - 8) + ' ' + (bx + 7) + ',' + (by - 8) + ' ' + bx + ',' + (by - 1) + '" fill="var(--accent)"/>';
        }
      }

      // Reference curve (when CVs limit)
      if (showRef) {
        var rPts = [];
        for (var rx = xMin; rx <= xMax + 0.001; rx += (xMax - xMin) / 90) {
          rPts.push(X(rx).toFixed(1) + "," + Y(curveRate(rx, true)).toFixed(1));
        }
        s += '<polyline points="' + rPts.join(" ") + '" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 4" opacity="0.75"/>';
      }

      // Active curve
      var pts = [];
      for (var vx = xMin; vx <= xMax + 0.001; vx += (xMax - xMin) / 90) {
        pts.push(X(vx).toFixed(1) + "," + Y(curveRate(vx, false)).toFixed(1));
      }
      s += '<polyline points="' + pts.join(" ") + '" fill="none" stroke="var(--theme-c)" stroke-width="3.2" stroke-linejoin="round"/>';

      // Cursor line + dot
      var cx = X(curVal), cy = Y(curRate);
      var dotCol = denatured ? "var(--bad)" : (!intact ? "var(--warn)" : "var(--accent)");
      s += '<line x1="' + cx.toFixed(1) + '" y1="' + PT + '" x2="' + cx.toFixed(1) + '" y2="' + PB + '" stroke="var(--ink)" stroke-width="1.4" stroke-dasharray="4 3"/>';
      s += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="6" fill="' + dotCol + '" stroke="var(--surface)" stroke-width="2"/>';

      return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(xTitle + " vs " + t(T.yRate)) + '">' + s + "</svg>";
    }

    function drawTab1Svg() {
      var W = 520, H = 305;
      var s = "";

      if (state.inhMode === "feed") {
        var ile = state.ile;
        var act = feedbackActivity(ile);
        var isOff = ile >= 65;
        var isMid = ile >= 30 && ile < 65;
        var pathCol = isOff ? "var(--bad)" : (isMid ? "var(--warn)" : "var(--theme-c)");
        var pathSoft = isOff ? "var(--bad-soft)" : (isMid ? "var(--warn-soft)" : "var(--theme-c-soft)");
        var stepDash = isOff ? ' stroke-dasharray="5 4"' : "";

        s += '<text x="260" y="24" font-size="15.5" font-weight="800" text-anchor="middle">' + esc(t(T.svgPathTitle)) + "</text>";

        // Threonine box
        s += '<rect x="16" y="54" width="84" height="34" rx="17" fill="var(--theme-c-soft)" stroke="var(--theme-c)" stroke-width="2"/>';
        s += '<text x="58" y="76" font-size="14" font-weight="800" text-anchor="middle">' + esc(t(T.svgThr)) + "</text>";

        // Arrow Thr -> E1
        s += '<line x1="100" y1="71" x2="117" y2="71" stroke="' + pathCol + '" stroke-width="2.4"' + stepDash + "/>";
        if (!isOff) s += '<polygon points="122,71 114,66 114,76" fill="' + pathCol + '"/>';
        else s += '<path d="M 106 64 L 116 78 M 116 64 L 106 78" stroke="var(--bad)" stroke-width="2.5" stroke-linecap="round"/>';

        // Enzyme 1 body centered around (160, 86) with Active Site (top) and Allosteric Site (bottom)
        var eStroke = isOff ? "var(--bad)" : (isMid ? "var(--warn)" : "var(--theme-c)");
        if (isOff || isMid) {
          s += '<path d="M 122 64 Q 134 52 146 66 Q 158 76 170 60 L 188 60 Q 198 60 198 78 L 198 106 Q 198 122 178 122 L 172 122 A 14 12 0 0 0 144 122 L 138 122 Q 122 122 122 106 Z" fill="' + pathSoft + '" stroke="' + eStroke + '" stroke-width="2.4" stroke-linejoin="round"/>';
        } else {
          s += '<path d="M 122 58 L 144 58 L 158 74 L 172 58 L 194 58 Q 198 58 198 76 L 198 106 Q 198 122 178 122 L 172 122 A 14 12 0 0 0 144 122 L 138 122 Q 122 122 122 106 Z" fill="' + pathSoft + '" stroke="' + eStroke + '" stroke-width="2.4" stroke-linejoin="round"/>';
        }
        s += '<text x="160" y="96" font-size="16" font-weight="800" text-anchor="middle">E₁</text>';

        if (ile >= 30) {
          s += '<circle cx="158" cy="122" r="10" fill="var(--ahl)" stroke="var(--surface)" stroke-width="1.8"/>';
          s += '<text x="158" y="126" font-size="11.5" font-weight="800" text-anchor="middle" style="fill:var(--ahl-ink)">Ile</text>';
        } else {
          s += '<text class="ek-t-hl" x="160" y="141" font-size="13" font-weight="700" text-anchor="middle">' + esc(t(T.svgAlloSite)) + "</text>";
        }

        // Steps 2..5 (E2, E3, E4, E5)
        var nodes = [224, 272, 320, 368];
        var labels = ["A", "B", "C", "D"];
        var eNames = ["E₂", "E₃", "E₄", "E₅"];
        s += '<line x1="198" y1="71" x2="213" y2="71" stroke="' + pathCol + '" stroke-width="2.2"' + stepDash + "/>";
        s += '<polygon points="215,71 208,67 208,75" fill="' + pathCol + '"/>';
        nodes.forEach(function (nx, idx) {
          s += '<circle cx="' + nx + '" cy="71" r="11" fill="var(--surface-2)" stroke="' + (isOff ? "var(--line-strong)" : "var(--ink-2)") + '" stroke-width="1.6"/>';
          s += '<text x="' + nx + '" y="76" font-size="13.5" font-weight="700" text-anchor="middle">' + labels[idx] + "</text>";
          var xNext = idx < 3 ? nodes[idx + 1] - 12 : 408;
          s += '<line x1="' + (nx + 12) + '" y1="71" x2="' + xNext + '" y2="71" stroke="' + pathCol + '" stroke-width="2.2"' + stepDash + "/>";
          s += '<polygon points="' + xNext + ',71 ' + (xNext - 6) + ',67 ' + (xNext - 6) + ',75" fill="' + pathCol + '"/>';
          s += '<text class="ek-t-m" x="' + ((nx + 12 + xNext) / 2) + '" y="56" font-size="13" font-weight="700" text-anchor="middle">' + eNames[idx + 1] + "</text>";
        });

        // Isoleucine pool box on right
        s += '<rect x="410" y="46" width="96" height="114" rx="8" fill="var(--ahl-soft)" stroke="var(--ahl)" stroke-width="2"/>';
        s += '<text class="ek-t-hl" x="458" y="66" font-size="14" font-weight="800" text-anchor="middle">' + esc(t(T.svgIle)) + "</text>";
        var nDots = Math.max(1, Math.round((ile / 100) * 12));
        for (var di = 0; di < nDots; di++) {
          var col = di % 4, row = Math.floor(di / 4);
          s += '<circle cx="' + (427 + col * 20) + '" cy="' + (88 + row * 22) + '" r="6.5" fill="var(--ahl)" stroke="var(--surface)" stroke-width="1.3"/>';
        }
        s += '<text class="ek-t-m" x="458" y="177" font-size="13.5" font-weight="700" text-anchor="middle">' + esc(t(T.svgPool)) + ": " + ile + "%</text>";

        // Negative feedback loop
        var fbW = ile >= 30 ? 3.0 : 1.8;
        var fbOp = ile >= 30 ? "1" : "0.45";
        s += '<path d="M 432 160 C 420 218, 220 226, 162 138" fill="none" stroke="var(--ahl)" stroke-width="' + fbW + '" stroke-dasharray="6 4" opacity="' + fbOp + '"/>';
        s += '<polygon points="160,132 157,142 167,140" fill="var(--ahl)" opacity="' + fbOp + '"/>';
        s += '<rect x="220" y="188" width="188" height="22" rx="4" fill="var(--surface)" opacity="0.93"/>';
        s += '<text class="ek-t-hl" x="314" y="204" font-size="14" font-weight="700" text-anchor="middle">' + esc(t(T.svgFeedback)) + "</text>";

        // Bottom activity bar
        s += '<rect x="20" y="242" width="480" height="46" rx="6" fill="var(--surface-2)" stroke="var(--line)" stroke-width="1.2"/>';
        s += '<text x="34" y="270" font-size="15" font-weight="700">' + esc(t(T.svgE1Act)) + "</text>";
        s += '<rect x="148" y="256" width="268" height="18" rx="9" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.2"/>';
        s += '<rect x="148" y="256" width="' + (268 * act / 100).toFixed(1) + '" height="18" rx="9" fill="' + pathCol + '"/>';
        s += '<text x="484" y="271" font-size="15.5" font-weight="800" text-anchor="end">' + Math.round(act) + "%</text>";

        return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.svgPathTitle)) + '">' + s + "</svg>";
      }

      // Modes 1-4: Left Rate vs [S] graph + Right Molecular Schematic
      var PL = 54, PR = 290, PT = 36, PB = 246;
      var pw = PR - PL, ph = PB - PT;
      function X1(v) { return PL + (v / 100) * pw; }
      function Y1(r) { return PB - (r / 100) * ph; }

      var j;
      for (j = 0; j <= 100; j += 25) {
        s += '<line x1="' + PL + '" y1="' + Y1(j) + '" x2="' + PR + '" y2="' + Y1(j) + '" stroke="var(--line)" stroke-width="1"/>';
        s += '<text class="ek-t-m" x="' + (PL - 6) + '" y="' + (Y1(j) + 5) + '" font-size="14" text-anchor="end">' + j + "</text>";
      }
      [0, 25, 50, 75, 100].forEach(function (v) {
        s += '<line x1="' + X1(v) + '" y1="' + PB + '" x2="' + X1(v) + '" y2="' + (PB + 4) + '" stroke="var(--ink-2)" stroke-width="1.2"/>';
        s += '<text class="ek-t-m" x="' + X1(v) + '" y="' + (PB + 19) + '" font-size="14" text-anchor="middle">' + v + "</text>";
      });
      s += '<line x1="' + PL + '" y1="' + PT + '" x2="' + PL + '" y2="' + PB + '" stroke="var(--ink-2)" stroke-width="1.6"/>';
      s += '<line x1="' + PL + '" y1="' + PB + '" x2="' + PR + '" y2="' + PB + '" stroke="var(--ink-2)" stroke-width="1.6"/>';
      s += '<text x="16" y="' + ((PT + PB) / 2) + '" font-size="15.5" font-weight="700" text-anchor="middle" transform="rotate(-90 16 ' + ((PT + PB) / 2) + ')">' + esc(t(T.yRate)) + "</text>";
      s += '<text x="' + ((PL + PR) / 2) + '" y="286" font-size="15.5" font-weight="700" text-anchor="middle">' + esc(t(T.xSub)) + "</text>";
      s += '<text class="ek-t-m" x="' + PR + '" y="' + (PT - 8) + '" font-size="13.5" font-weight="700" text-anchor="end">' + esc(t(T.svgVmax)) + "</text>";

      // Control curve (dashed)
      var cPts = [];
      for (var sv = 0; sv <= 100.01; sv += 2) cPts.push(X1(sv).toFixed(1) + "," + Y1(inhRate("none", sv, 0)).toFixed(1));
      s += '<polyline points="' + cPts.join(" ") + '" fill="none" stroke="var(--muted)" stroke-width="2.2" stroke-dasharray="6 4"/>';

      // Active curve (solid)
      var mode = state.inhMode;
      var curveCol = mode === "none" ? "var(--theme-c)" : (mode === "comp" ? "var(--accent)" : (mode === "noncomp" ? "var(--ahl)" : "var(--bad)"));
      var aPts = [];
      for (var av = 0; av <= 100.01; av += 2) aPts.push(X1(av).toFixed(1) + "," + Y1(inhRate(mode, av, state.inh)).toFixed(1));
      s += '<polyline points="' + aPts.join(" ") + '" fill="none" stroke="' + curveCol + '" stroke-width="3.2" stroke-linejoin="round"/>';

      // Cursor line + dots
      var curS = state.sub1;
      var rCtrl = inhRate("none", curS, 0);
      var rInh = inhRate(mode, curS, state.inh);
      s += '<line x1="' + X1(curS).toFixed(1) + '" y1="' + PT + '" x2="' + X1(curS).toFixed(1) + '" y2="' + PB + '" stroke="var(--ink)" stroke-width="1.3" stroke-dasharray="4 3"/>';
      if (mode !== "none") {
        s += '<circle cx="' + X1(curS).toFixed(1) + '" cy="' + Y1(rCtrl).toFixed(1) + '" r="4.5" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.5"/>';
      }
      s += '<circle cx="' + X1(curS).toFixed(1) + '" cy="' + Y1(rInh).toFixed(1) + '" r="6" fill="' + curveCol + '" stroke="var(--surface)" stroke-width="2"/>';

      // Right Schematic Card (x=306..512, y=12..290)
      s += '<rect x="306" y="12" width="206" height="278" rx="8" fill="var(--surface-2)" stroke="var(--line)" stroke-width="1.3"/>';
      s += '<text x="409" y="31" font-size="14" font-weight="800" text-anchor="middle">' + esc(t(T.cTitle1[mode])) + "</text>";
      s += '<text class="ek-t-m" x="409" y="47" font-size="12.5" font-weight="700" text-anchor="middle">' + esc(t(T.cTitle2[mode])) + "</text>";

      // Enzyme body centered around (409, 170)
      var distorted = (mode === "noncomp" && state.inh > 0) || (mode === "mech" && state.inh > 0);
      var enzFill = mode === "none" ? "var(--theme-c-soft)" : (mode === "comp" ? "var(--accent-soft)" : (mode === "noncomp" ? "var(--ahl-soft)" : "var(--bad-soft)"));
      var enzStroke = curveCol;

      if (distorted) {
        s += '<path d="M 352 134 Q 368 122 386 142 Q 409 156 432 136 L 462 132 Q 470 132 470 158 L 470 202 Q 470 222 446 222 L 430 222 A 18 16 0 0 0 390 222 L 374 222 Q 350 222 350 202 L 350 148 Z" fill="' + enzFill + '" stroke="' + enzStroke + '" stroke-width="2.6" stroke-linejoin="round"/>';
      } else {
        s += '<path d="M 350 130 L 386 130 L 409 156 L 432 130 L 468 130 L 468 202 Q 468 222 446 222 L 430 222 A 18 16 0 0 0 390 222 L 374 222 Q 350 222 350 202 Z" fill="' + enzFill + '" stroke="' + enzStroke + '" stroke-width="2.6" stroke-linejoin="round"/>';
      }

      s += '<text class="ek-t-m" x="409" y="180" font-size="13.5" font-weight="700" text-anchor="middle">' + esc(t(T.svgActSite)) + "</text>";

      if (mode === "none") {
        if (state.sub1 > 0) {
          s += '<polygon points="388,124 430,124 409,150" fill="var(--theme-c)" stroke="var(--surface)" stroke-width="1.6"/>';
          s += '<text x="409" y="139" font-size="13" font-weight="800" text-anchor="middle" style="fill:var(--surface)">' + esc(t(T.svgSubShort)) + "</text>";
        }
        s += '<text class="ek-t-m" x="409" y="246" font-size="13" font-weight="600" text-anchor="middle">' + esc(t(T.svgAlloSite)) + "</text>";
      } else if (mode === "comp") {
        var compWins = state.inh === 0 || (state.sub1 >= 65 && state.sub1 > state.inh * 0.85) || (state.sub1 > state.inh * 1.15);
        if (compWins && state.sub1 > 0) {
          s += '<polygon points="388,124 430,124 409,150" fill="var(--theme-c)" stroke="var(--surface)" stroke-width="1.6"/>';
          s += '<text x="409" y="139" font-size="13" font-weight="800" text-anchor="middle" style="fill:var(--surface)">' + esc(t(T.svgSubShort)) + "</text>";
          if (state.inh > 0) {
            s += '<polygon points="330,70 364,70 347,92" fill="var(--warn)" stroke="var(--surface)" stroke-width="1.5"/>';
            s += '<text x="347" y="84" font-size="12" font-weight="800" text-anchor="middle" style="fill:var(--surface)">' + esc(t(T.svgInhShort)) + "</text>";
          }
          s += '<text class="ek-t-c" x="409" y="262" font-size="13.5" font-weight="800" text-anchor="middle">' + esc(t(T.svgOutcomp)) + "</text>";
        } else {
          s += '<polygon points="388,124 430,124 409,150" fill="var(--warn)" stroke="var(--surface)" stroke-width="1.6"/>';
          s += '<text x="409" y="139" font-size="13" font-weight="800" text-anchor="middle" style="fill:var(--surface)">' + esc(t(T.svgInhShort)) + "</text>";
          if (state.sub1 > 0) {
            s += '<polygon points="444,72 478,72 461,94" fill="var(--theme-c)" stroke="var(--surface)" stroke-width="1.5"/>';
            s += '<text x="461" y="86" font-size="12" font-weight="800" text-anchor="middle" style="fill:var(--surface)">' + esc(t(T.svgSubShort)) + "</text>";
          }
          s += '<text class="ek-t-a" x="409" y="262" font-size="13.5" font-weight="800" text-anchor="middle">' + esc(t(T.svgBlocked)) + "</text>";
        }
      } else if (mode === "noncomp") {
        if (state.inh > 0) {
          s += '<rect x="392" y="208" width="36" height="22" rx="11" fill="var(--ahl)" stroke="var(--surface)" stroke-width="1.6"/>';
          s += '<text x="410" y="223" font-size="12.5" font-weight="800" text-anchor="middle" style="fill:var(--ahl-ink)">' + esc(t(T.svgInhShort)) + "</text>";
          s += '<polygon points="388,74 430,74 409,100" fill="var(--theme-c)" stroke="var(--surface)" stroke-width="1.5"/>';
          s += '<text x="409" y="89" font-size="12.5" font-weight="800" text-anchor="middle" style="fill:var(--surface)">' + esc(t(T.svgSubShort)) + "</text>";
          s += '<path d="M 401 106 L 417 120 M 417 106 L 401 120" stroke="var(--bad)" stroke-width="2.6" stroke-linecap="round"/>';
          s += '<text class="ek-t-hl" x="409" y="262" font-size="13.5" font-weight="800" text-anchor="middle">' + esc(t(T.svgAltered)) + "</text>";
        } else {
          s += '<polygon points="388,124 430,124 409,150" fill="var(--theme-c)" stroke="var(--surface)" stroke-width="1.6"/>';
          s += '<text x="409" y="139" font-size="13" font-weight="800" text-anchor="middle" style="fill:var(--surface)">' + esc(t(T.svgSubShort)) + "</text>";
        }
      } else if (mode === "mech") {
        if (state.inh > 0) {
          s += '<rect x="390" y="118" width="38" height="26" rx="6" fill="var(--bad)" stroke="var(--surface)" stroke-width="1.6"/>';
          s += '<text x="409" y="136" font-size="13" font-weight="800" text-anchor="middle" style="fill:var(--surface)">' + esc(t(T.svgInhShort)) + "</text>";
          s += '<line x1="398" y1="146" x2="398" y2="152" stroke="var(--ink)" stroke-width="2.2"/><line x1="420" y1="146" x2="420" y2="152" stroke="var(--ink)" stroke-width="2.2"/>';
          s += '<polygon points="388,72 430,72 409,96" fill="var(--theme-c)" stroke="var(--surface)" stroke-width="1.5"/>';
          s += '<text x="409" y="87" font-size="12.5" font-weight="800" text-anchor="middle" style="fill:var(--surface)">' + esc(t(T.svgSubShort)) + "</text>";
          s += '<path d="M 401 100 L 417 112 M 417 100 L 401 112" stroke="var(--bad)" stroke-width="2.6" stroke-linecap="round"/>';
          s += '<text class="ek-t-b" x="409" y="262" font-size="13" font-weight="800" text-anchor="middle">' + esc(t(T.svgCovalent)) + "</text>";
        } else {
          s += '<polygon points="388,124 430,124 409,150" fill="var(--theme-c)" stroke="var(--surface)" stroke-width="1.6"/>';
          s += '<text x="409" y="139" font-size="13" font-weight="800" text-anchor="middle" style="fill:var(--surface)">' + esc(t(T.svgSubShort)) + "</text>";
        }
      }

      var ariaTitle = t(T.cTitle1[mode]) + " " + t(T.cTitle2[mode]);
      return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(ariaTitle) + '">' + s + "</svg>";
    }

    // -------- Render Functions --------
    function updateTab0() {
      btnTemp.setAttribute("aria-pressed", (!state.showEa && state.factor === "temp") ? "true" : "false");
      btnPh.setAttribute("aria-pressed", (!state.showEa && state.factor === "ph") ? "true" : "false");
      btnSub0.setAttribute("aria-pressed", (!state.showEa && state.factor === "sub") ? "true" : "false");
      btnEa.setAttribute("aria-pressed", state.showEa ? "true" : "false");

      enzGrp.hidden = state.showEa;
      slBox0.hidden = state.showEa;
      eaGrp.hidden = !state.showEa;
      btnCat.setAttribute("aria-pressed", state.eaType === "catabolic" ? "true" : "false");
      btnAna.setAttribute("aria-pressed", state.eaType === "anabolic" ? "true" : "false");

      enzBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-ek-enz") === state.enz ? "true" : "false");
      });

      var pairs = [
        ["temp", slTemp, state.temp + " °C"],
        ["ph", slPh, "pH " + state.ph.toFixed(1)],
        ["sub", slSub0, state.sub0 + " " + t(T.unitSub)]
      ];
      pairs.forEach(function (item) {
        var isIv = state.factor === item[0];
        var sl = item[1];
        if (sl.wrap.classList) sl.wrap.classList.toggle("is-iv", isIv);
        sl.tag.textContent = isIv ? t(T.ivTag) : t(T.cvTag);
        sl.val.textContent = item[2];
        sl.inp.setAttribute("aria-valuetext", item[2]);
      });
      slTemp.inp.value = state.temp;
      slPh.inp.value = state.ph;
      slSub0.inp.value = state.sub0;

      if (state.tab === 0) {
        svgHost.innerHTML = drawTab0Svg();
        if (state.showEa) {
          legendHost.innerHTML =
            '<li><span class="ek-sw-line" style="border-color:var(--bad);border-top-style:dashed"></span>' + esc(t(T.svgEaNo)) + "</li>" +
            '<li><span class="ek-sw-line" style="border-color:var(--theme-c)"></span>' + esc(t(T.svgEaCat)) + "</li>" +
            '<li><span class="ek-sw-line" style="border-color:var(--accent)"></span>' + esc(t(T.svgDH)) + "</li>";
        } else {
          legendHost.innerHTML =
            '<li><span class="ek-sw-line" style="border-color:var(--theme-c)"></span>' + esc(t(T.yRate)) + "</li>" +
            '<li><span class="ek-sw-line" style="border-color:var(--muted);border-top-style:dashed"></span>' + esc(t(T.svgRefOpt)) + "</li>" +
            '<li><span class="ek-sw-dot" style="background:var(--accent)"></span>' + esc(t(T.ivTag)) + "</li>";
        }
      }

      if (state.showEa) {
        read0.innerHTML =
          '<div class="ek-stat"><span class="ek-stat-k">' + esc(t(T.kEaNo)) + '</span><span class="ek-stat-v bad">90 kJ mol⁻¹</span></div>' +
          '<div class="ek-stat"><span class="ek-stat-k">' + esc(t(T.kEaEnz)) + '</span><span class="ek-stat-v good">' + esc(t(T.lowered)) + "</span></div>" +
          '<div class="ek-stat"><span class="ek-stat-k">' + esc(t(T.kDeltaH)) + '</span><span class="ek-stat-v">' + esc(t(T.unchanged)) + "</span></div>";
        msg0.className = "ek-msg";
        msg0.textContent = state.eaType === "catabolic" ? t(T.msgEaCat) : t(T.msgEaAna);
      } else {
        var fT = tempFactor(state.temp);
        var fP = phFactor(state.ph, state.enz);
        var fS = subFactor(state.sub0);
        var rate = Math.round(100 * fT * fP * fS);
        var enzOpt = ENZYMES[state.enz].optPH;
        var stText = t(T.stActive), stCls = "good";
        if ((state.temp > 49 && fT <= 0.25) || fP <= 0.12) { stText = t(T.stDenatured); stCls = "bad"; }
        else if (state.temp > 43 || fP < 0.45) { stText = t(T.stDenaturing); stCls = "warn"; }
        else if (state.temp < 15) { stText = t(T.stLowKe); stCls = "warn"; }
        else if (state.factor === "sub" && state.sub0 >= 55 && rate >= 60) { stText = t(T.stSat); stCls = "good"; }
        else if (rate >= 70) { stText = t(T.stOpt); stCls = "good"; }
        else if (state.sub0 < 20) { stText = t(T.stLim); stCls = "warn"; }

        read0.innerHTML =
          '<div class="ek-stat"><span class="ek-stat-k">' + esc(t(T.kRate)) + '</span><span class="ek-stat-v ' + stCls + '">' + rate + "%</span></div>" +
          '<div class="ek-stat"><span class="ek-stat-k">' + esc(t(T.kActive)) + '</span><span class="ek-stat-v ' + stCls + '">' + esc(stText) + "</span></div>";

        var m = T.msgTempOpt, mCls = "ek-msg";
        if (state.factor === "temp") {
          if (state.temp < 20) { m = T.msgTempLow; mCls += " is-warn"; }
          else if (state.temp > 43) { m = T.msgTempDenat; mCls += " is-bad"; }
          else m = T.msgTempOpt;
        } else if (state.factor === "ph") {
          if (fP < 0.35) { m = T.msgPhDenat; mCls += " is-bad"; }
          else m = T.msgPhOpt;
        } else {
          if (state.sub0 >= 50) m = T.msgSubPlat;
          else m = T.msgSubRise;
        }
        msg0.className = mCls;
        msg0.textContent = fmt(t(m), { name: t(T.enz[state.enz]), opt: enzOpt.toFixed(1) });
      }
    }

    function updateTab1() {
      inhBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-ek-inh") === state.inhMode ? "true" : "false");
      });

      var isFeed = state.inhMode === "feed";
      slBox1.hidden = isFeed;
      feedBox1.hidden = !isFeed;

      var noInh = state.inhMode === "none";
      slInh.inp.disabled = noInh;
      if (slInh.wrap.classList) slInh.wrap.classList.toggle("is-dis", noInh);
      if (slSub1.wrap.classList) slSub1.wrap.classList.toggle("is-iv", !isFeed);

      slSub1.inp.value = state.sub1;
      slSub1.val.textContent = state.sub1 + " " + t(T.unitSub);
      slSub1.inp.setAttribute("aria-valuetext", slSub1.val.textContent);

      var inhVal = noInh ? 0 : state.inh;
      slInh.inp.value = inhVal;
      slInh.val.textContent = inhVal + "%";
      slInh.inp.setAttribute("aria-valuetext", inhVal + "%");

      slIle.inp.value = state.ile;
      slIle.val.textContent = state.ile + "%";
      slIle.inp.setAttribute("aria-valuetext", state.ile + "%");
      btnLowIle.setAttribute("aria-pressed", state.ile <= 15 ? "true" : "false");
      btnHighIle.setAttribute("aria-pressed", state.ile >= 85 ? "true" : "false");

      if (state.tab === 1) {
        svgHost.innerHTML = drawTab1Svg();
        if (isFeed) {
          legendHost.innerHTML =
            '<li><span class="ek-sw-dot" style="background:var(--theme-c)"></span>' + esc(t(T.svgThr)) + "</li>" +
            '<li><span class="ek-sw-dot" style="background:var(--ahl)"></span>' + esc(t(T.svgIle)) + "</li>" +
            '<li><span class="ek-sw-line" style="border-color:var(--ahl);border-top-style:dashed"></span>' + esc(t(T.svgFeedback)) + "</li>";
        } else {
          var modeCol = state.inhMode === "none" ? "var(--theme-c)" : (state.inhMode === "comp" ? "var(--accent)" : (state.inhMode === "noncomp" ? "var(--ahl)" : "var(--bad)"));
          legendHost.innerHTML =
            '<li><span class="ek-sw-line" style="border-color:var(--muted);border-top-style:dashed"></span>' + esc(t(T.svgCtrl)) + "</li>" +
            '<li><span class="ek-sw-line" style="border-color:' + modeCol + '"></span>' + esc(t(T.svgInhCurve)) + "</li>" +
            '<li><span class="ek-sw-dot" style="background:var(--theme-c)"></span>' + esc(t(T.svgSubShort)) + " = " + esc(t(T.fSub)) + "</li>";
        }
      }

      if (isFeed) {
        var act = Math.round(feedbackActivity(state.ile));
        var e1Txt = act >= 70 ? t(T.e1On) : (act >= 25 ? t(T.e1Slow) : t(T.e1Off));
        var e1Cls = act >= 70 ? "good" : (act >= 25 ? "warn" : "bad");
        read1.innerHTML =
          '<div class="ek-stat"><span class="ek-stat-k">' + esc(t(T.kPathRate)) + '</span><span class="ek-stat-v ' + e1Cls + '">' + act + "%</span></div>" +
          '<div class="ek-stat"><span class="ek-stat-k">' + esc(t(T.kE1State)) + '</span><span class="ek-stat-v ' + e1Cls + '">' + esc(e1Txt) + "</span></div>";
        msg1.className = "ek-msg " + (act < 25 ? "is-bad" : (act < 70 ? "is-warn" : ""));
        msg1.textContent = state.ile < 30 ? t(T.msgFeedLow) : (state.ile < 65 ? t(T.msgFeedMid) : t(T.msgFeedHigh));
      } else {
        var ctrlR = Math.round(inhRate("none", state.sub1, 0));
        var inhR = Math.round(inhRate(state.inhMode, state.sub1, state.inh));
        var maxAtHi = Math.round(inhRate(state.inhMode, 1000, state.inh));
        var maxTxt = (state.inhMode === "none" || state.inhMode === "comp" || state.inh === 0)
          ? t(T.restored100)
          : fmt(t(T.loweredCap), { v: maxAtHi });
        var maxCls = (state.inhMode === "none" || state.inhMode === "comp" || state.inh === 0) ? "good" : "bad";

        read1.innerHTML =
          '<div class="ek-stat"><span class="ek-stat-k">' + esc(t(T.kCtrlRate)) + '</span><span class="ek-stat-v">' + ctrlR + "%</span></div>" +
          '<div class="ek-stat"><span class="ek-stat-k">' + esc(t(T.kInhRate)) + '</span><span class="ek-stat-v ahl">' + inhR + "%</span></div>" +
          '<div class="ek-stat"><span class="ek-stat-k">' + esc(t(T.kMaxReach)) + '</span><span class="ek-stat-v ' + maxCls + '">' + esc(maxTxt) + "</span></div>";

        var m1 = T.msgNone;
        if (state.inhMode === "comp") m1 = T.msgComp;
        else if (state.inhMode === "noncomp") m1 = T.msgNoncomp;
        else if (state.inhMode === "mech") m1 = T.msgMech;
        msg1.className = "ek-msg " + (state.inhMode === "mech" ? "is-bad" : "is-ahl");
        msg1.textContent = t(m1);
      }
    }

    function renderAll() {
      tabBtns.forEach(function (b, i) {
        var sel = i === state.tab;
        b.setAttribute("aria-selected", sel ? "true" : "false");
        b.setAttribute("tabindex", sel ? "0" : "-1");
      });
      p0.hidden = state.tab !== 0;
      p1.hidden = state.tab !== 1;
      if (state.tab === 0) updateTab0();
      else updateTab1();
    }

    // -------- Event Listeners --------
    function onClick(e) {
      var target = findButton(e.target, el);
      if (!target || !el.contains(target)) return;

      var tb = target.getAttribute("data-ek-tab");
      if (tb !== null) {
        state.tab = Number(tb) === 1 ? 1 : 0;
        renderAll();
        return;
      }
      var fk = target.getAttribute("data-ek-f");
      if (fk) {
        state.showEa = false;
        state.factor = fk;
        renderAll();
        return;
      }
      if (target.getAttribute("data-ek-ea") === "toggle") {
        state.showEa = !state.showEa;
        renderAll();
        return;
      }
      var eat = target.getAttribute("data-ek-eat");
      if (eat) {
        state.eaType = eat;
        renderAll();
        return;
      }
      var enz = target.getAttribute("data-ek-enz");
      if (enz && ENZYMES[enz]) {
        state.enz = enz;
        if (state.factor !== "ph") state.ph = ENZYMES[enz].optPH;
        renderAll();
        return;
      }
      var inhM = target.getAttribute("data-ek-inh");
      if (inhM) {
        state.inhMode = inhM;
        if (inhM !== "none" && inhM !== "feed" && state.inh === 0) state.inh = 50;
        renderAll();
        return;
      }
      var ileP = target.getAttribute("data-ek-ile");
      if (ileP !== null) {
        state.ile = Number(ileP);
        renderAll();
      }
    }

    function onTabKey(e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "Home" && e.key !== "End") return;
      if (e.target && e.target.getAttribute && e.target.getAttribute("role") === "tab") {
        if (typeof e.preventDefault === "function") e.preventDefault();
        if (e.key === "Home") state.tab = 0;
        else if (e.key === "End") state.tab = 1;
        else state.tab = state.tab === 0 ? 1 : 0;
        renderAll();
        if (tabBtns[state.tab] && typeof tabBtns[state.tab].focus === "function") tabBtns[state.tab].focus();
      }
    }

    function onInput(e) {
      var id = e.target && e.target.id;
      if (id === slTemp.inp.id) { state.temp = Number(e.target.value); updateTab0(); }
      else if (id === slPh.inp.id) { state.ph = Number(e.target.value); updateTab0(); }
      else if (id === slSub0.inp.id) { state.sub0 = Number(e.target.value); updateTab0(); }
      else if (id === slSub1.inp.id) { state.sub1 = Number(e.target.value); updateTab1(); }
      else if (id === slInh.inp.id) { state.inh = Number(e.target.value); updateTab1(); }
      else if (id === slIle.inp.id) { state.ile = Number(e.target.value); updateTab1(); }
    }

    el.addEventListener("click", onClick);
    tablist.addEventListener("keydown", onTabKey);
    el.addEventListener("input", onInput);

    renderAll();

    return function cleanup() {
      el.removeEventListener("click", onClick);
      tablist.removeEventListener("keydown", onTabKey);
      el.removeEventListener("input", onInput);
    };
  }

  IB.registerWidget("enzyme-kinetics", {
    title: L("Enzyme kinetics & inhibition", "酵素反応速度と阻害", "酶促反應速率與抑制", "효소 반응 속도와 저해"),
    mount: mount
  });
})();
