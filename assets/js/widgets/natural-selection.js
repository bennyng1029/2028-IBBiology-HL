/* Widget: natural-selection — IB Biology D4.1 (Natural selection).
   Tab 0 (SL, D4.1.4/D4.1.7/D4.1.8): Endler's Guppy Selection Simulator — balancing female sexual
     selection for bright spots against predator natural selection across 3 regimes over 0–15 generations.
   Tab 1 (AHL, D4.1.12/D4.1.13/D4.1.14): (a) Directional, Stabilising & Disruptive selection curves
     with IB examples + (b) Hardy–Weinberg equilibrium calculator & 5 equilibrium condition toggles. */
(function () {
  "use strict";

  var L = function (en, ja, zh, ko) { return { en: en, ja: ja, zh: zh, ko: ko }; };
  var CSS_ID = "w-natural-selection-css";
  var NS = "http://www.w3.org/2000/svg";

  var CSS = [
    ".w-natural-selection{color:var(--ink);font-size:.94rem;line-height:1.45;max-width:100%;overflow-x:clip}",
    ".w-natural-selection,.w-natural-selection *{box-sizing:border-box}",
    ".w-natural-selection [hidden]{display:none!important}",
    ".w-natural-selection .wl-tabs button{min-height:40px;display:inline-flex;align-items:center;gap:.35rem}",
    ".w-natural-selection .wl-stage{display:grid;gap:.45rem;align-content:start;border-radius:var(--radius);padding:.4rem}",
    ".w-natural-selection .wl-stage svg{display:block;width:100%;height:auto;max-height:var(--stage-max);touch-action:manipulation}",
    ".w-natural-selection .wl-stage svg text{fill:var(--ink);font-family:var(--font-body,system-ui,sans-serif)}",
    ".w-natural-selection .wl-panel{gap:.55rem;align-content:start}",
    ".w-natural-selection .ns-lbl{font-family:var(--font-mono);font-size:.74rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--muted)}",
    ".w-natural-selection .ns-row{display:flex;flex-wrap:wrap;gap:.38rem;align-items:center}",
    ".w-natural-selection .ns-grid2{display:grid;grid-template-columns:1fr 1fr;gap:.38rem}",
    ".w-natural-selection .ns-grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.35rem}",
    ".w-natural-selection .ns-btn{font:inherit;font-size:.84rem;font-weight:700;min-height:40px;padding:.35rem .6rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;line-height:1.2;display:inline-flex;align-items:center;justify-content:center;gap:.3rem;text-align:center}",
    ".w-natural-selection .ns-btn:hover{background:var(--surface-2);border-color:var(--ink)}",
    ".w-natural-selection .ns-btn[aria-pressed='true']{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-natural-selection .ns-btn--warn[aria-pressed='true']{background:var(--bad);border-color:var(--bad);color:var(--on-accent)}",
    ".w-natural-selection .ns-btn--ahl[aria-pressed='true']{background:var(--ahl);border-color:var(--ahl);color:var(--ahl-ink)}",
    ".w-natural-selection .ns-btn:focus-visible,.w-natural-selection input:focus-visible,.w-natural-selection summary:focus-visible,.w-natural-selection .wl-tabs button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
    ".w-natural-selection .ns-sl{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.12rem .5rem;align-items:center;padding:.4rem .55rem;border:1px solid var(--line);border-radius:var(--radius);background:var(--surface)}",
    ".w-natural-selection .ns-sl label{font-size:.86rem;font-weight:700;color:var(--ink)}",
    ".w-natural-selection .ns-sl output{font-family:var(--font-mono);font-variant-numeric:tabular-nums;font-weight:700;color:var(--accent-ink);white-space:nowrap}",
    ".w-natural-selection .ns-sl input[type='range']{grid-column:1/-1;width:100%;min-height:40px;margin:0;accent-color:var(--accent);cursor:pointer}",
    ".w-natural-selection .ns-kpis{display:grid;grid-template-columns:1fr 1fr;gap:.4rem}",
    ".w-natural-selection .ns-kpi{background:var(--surface);border:1px solid var(--line-strong);border-radius:var(--radius);padding:.4rem .55rem;display:grid;gap:.12rem}",
    ".w-natural-selection .ns-kpi-k{font-size:.74rem;font-weight:700;color:var(--muted)}",
    ".w-natural-selection .ns-kpi-v{font-size:.94rem;font-weight:800;font-variant-numeric:tabular-nums;color:var(--ink)}",
    ".w-natural-selection .ns-kpi--good{background:var(--good-soft);border-color:var(--good)}",
    ".w-natural-selection .ns-kpi--bad{background:var(--bad-soft);border-color:var(--bad)}",
    ".w-natural-selection .ns-kpi--warn{background:var(--warn-soft);border-color:var(--warn)}",
    ".w-natural-selection .ns-kpi--good .ns-kpi-v{color:var(--good)}",
    ".w-natural-selection .ns-kpi--bad .ns-kpi-v{color:var(--bad)}",
    ".w-natural-selection .ns-kpi--warn .ns-kpi-v{color:var(--warn)}",
    ".w-natural-selection .ns-card{background:var(--surface-2);border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:var(--radius);padding:.5rem .65rem;font-size:.87rem;line-height:1.45}",
    ".w-natural-selection .ns-card--d{border-left-color:var(--theme-d);background:var(--theme-d-soft)}",
    ".w-natural-selection .ns-card--bad{border-left-color:var(--bad);background:var(--bad-soft)}",
    ".w-natural-selection .ns-card--good{border-left-color:var(--good);background:var(--good-soft)}",
    ".w-natural-selection .ns-card p{margin:0}",
    ".w-natural-selection .ns-conds{display:grid;gap:.3rem}",
    ".w-natural-selection .ns-cond-btn{font:inherit;font-size:.82rem;font-weight:700;min-height:40px;padding:.3rem .55rem;border-radius:var(--radius);border:1.5px solid var(--good);background:var(--good-soft);color:var(--ink);cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:.4rem;text-align:left}",
    ".w-natural-selection .ns-cond-btn[aria-pressed='true']{border-color:var(--bad);background:var(--bad-soft)}",
    ".w-natural-selection .ns-cond-tag{font-family:var(--font-mono);font-size:.72rem;font-weight:800;padding:.08rem .35rem;border-radius:2px;background:var(--surface);border:1px solid var(--line-strong);white-space:nowrap}",
    ".w-natural-selection .ns-hw-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.35rem}",
    ".w-natural-selection .ns-details{border:1px solid var(--line-strong);border-radius:var(--radius);background:var(--surface)}",
    ".w-natural-selection .ns-details>summary{cursor:pointer;font-weight:700;font-size:.86rem;min-height:40px;padding:.35rem .65rem;display:flex;align-items:center;color:var(--accent-ink)}",
    ".w-natural-selection .ns-details[open]>summary{border-bottom:1px solid var(--line);background:var(--surface-2)}",
    ".w-natural-selection .ns-details-body{padding:.5rem .65rem;font-size:.84rem;color:var(--ink-2);line-height:1.45}",
    ".w-natural-selection .ns-details-body p{margin:0}",
    ".w-natural-selection .ns-details-body p+p{margin-top:.35rem}",
    ".w-natural-selection .wl-legend i.ns-sw-line{width:1.25rem;height:0;border:0;border-radius:0;border-top:3px solid var(--ink)}",
    ".w-natural-selection .wl-legend i.ns-sw-dash{width:1.25rem;height:0;border:0;border-radius:0;border-top:2.5px dashed var(--muted)}",
    ".w-natural-selection .wl-exam{font-size:.85rem;border-radius:var(--radius)}",
    "@media (max-width:460px){.w-natural-selection .ns-grid3{grid-template-columns:1fr}.w-natural-selection .ns-kpis{grid-template-columns:1fr}}",
    "@media (prefers-reduced-motion:reduce){.w-natural-selection *{transition:none!important;animation:none!important}}"
  ].join("\n");

  var T = {
    tabsAria: L("Natural selection modes", "自然選択のモード", "自然選擇模式", "자연 선택 모드"),
    tab0: L("Endler's guppies (SL)", "エンドラーのグッピー (SL)", "恩德勒孔雀魚實驗 (SL)", "엔들러의 구피 실험 (SL)"),
    tab1: L("Modes & Hardy–Weinberg (AHL)", "選択様式とハーディ＝ワインベルグ (AHL)", "選擇模式與哈代—溫伯格平衡 (AHL)", "선택 유형과 하디-바인베르크 (AHL)"),
    examBadge: L("Exam", "試験", "考試", "시험"),
    moreLbl: L("More detail", "くわしく見る", "更多說明", "자세히 보기"),

    /* ---- Tab 0: Endler's guppies ---- */
    regimeLbl: L("Predator regime (mesocosm pond)", "捕食者の条件（メソコズム池）", "捕食者條件（中宇宙實驗池）", "포식자 조건 (메조코즘 연못)"),
    regNone: L("No predator", "捕食者なし", "無捕食者", "포식자 없음"),
    regKilli: L("Weak killifish", "弱いキリフィッシュ (killifish)", "弱捕食者：鱂魚 (killifish)", "약한 포식자: 송사리류"),
    regCichlid: L("Pike-cichlid", "強いパイクシクリッド (pike-cichlid)", "強捕食者：梭鱸慈鯛", "강한 포식자: 파이크시클리드"),
    genLbl: L("Generation", "世代 (generation)", "世代 (generation)", "세대 (generation)"),
    play: L("Play", "再生", "播放", "재생"),
    pause: L("Pause", "停止", "暫停", "일시 정지"),
    reset: L("Gen 0", "0世代へ", "重設第 0 代", "0세대로"),
    kpiSpots: L("Mean spots / male", "雄の平均斑点数", "雄魚平均斑點數", "수컷 평균 반점 수"),
    kpiMorphs: L("Bright vs dull males", "派手型 vs 地味型 (雄)", "鮮豔型 vs 暗淡型 (雄魚)", "화려형 대 수수형 (수컷)"),
    pondTitle: L("Mesocosm pond · Gen {g}", "実験池 · 第{g}世代", "實驗池 · 第 {g} 代", "실험 연못 · {g}세대"),
    pondSubNone: L("Female choice favours bright spots", "雌の選好により派手な斑点が有利", "雌魚偏好令鮮豔斑點受青睞", "암컷 선호로 화려한 반점이 유리"),
    pondSubKilli: L("Killifish eats small juveniles", "キリフィッシュは小型の稚魚を捕食", "鱂魚主要捕食幼魚，雌魚偏好仍主導", "송사리류는 주로 어린 치어를 먹음"),
    pondSubCichlid: L("Pike-cichlid hunts bright adults", "パイクシクリッドが派手な成魚を狙う", "梭鱸慈鯛專捕獵顯眼鮮豔雄魚", "파이크시클리드가 화려한 성체를 사냥"),
    yAxisSpots: L("Mean spots", "平均斑点数", "平均斑點數", "평균 반점 수"),
    xAxisGen: L("Generations (0–15)", "世代数 (0–15)", "世代 (0–15)", "세대 (0–15)"),
    startBase: L("Start = 10.0", "開始時 = 10.0", "初始 = 10.0", "초기값 = 10.0"),
    brightLbl: L("Bright: {p}%", "派手型: {p}%", "鮮豔型: {p}%", "화려형: {p}%"),
    dullLbl: L("Dull: {p}%", "地味型: {p}%", "暗淡型: {p}%", "수수형: {p}%"),
    legBright: L("Bright male (sexual selection)", "派手な雄（性選択）", "鮮豔雄魚（性選擇）", "화려한 수컷 (성 선택)"),
    legDull: L("Dull male (camouflage)", "地味な雄（保護色）", "暗淡雄魚（保護色）", "수수한 수컷 (보호색)"),
    legPred: L("Predator", "捕食者", "捕食者", "포식자"),
    msgNone: L(
      "<strong>Sexual selection dominates:</strong> with no predators, females prefer brightly spotted males. Those males obtain more matings and pass on spot alleles, increasing mean spot count.",
      "<strong>性選択 (sexual selection) が優勢：</strong>捕食者がいないと雌は鮮やかな斑点のある雄を選びます。派手な雄ほど多くの子を残し、平均斑点数が増えます。",
      "<strong>性選擇 (sexual selection) 主導：</strong>沒有捕食者時，雌魚偏好斑點鮮豔的雄魚，使鮮豔雄魚獲得更多交配機會並遺傳斑點等位基因，平均斑點數上升。",
      "<strong>성 선택(sexual selection) 우세:</strong> 포식자가 없으면 암컷은 화려한 반점이 있는 수컷을 선호한다. 화려한 수컷이 더 많은 자손을 남겨 평균 반점 수가 늘어난다."
    ),
    msgKilli: L(
      "<strong>Sexual selection still wins:</strong> the weak killifish (<em>Rivulus</em>) mainly eats small juveniles before adult spots develop, so adult female preference still drives high spot numbers.",
      "<strong>性選択が依然優勢：</strong>弱い捕食者であるメダカ類 (<em>Rivulus</em>) は主に成熟前の稚魚を食べるため、成魚の派手な斑点への性選択が上回り斑点数が増加します。",
      "<strong>性選擇依然佔優：</strong>弱捕食者鱂魚 (<em>Rivulus</em>) 主要捕食尚未長出成體斑點的幼魚，因此雌魚偏好仍推動雄魚演化出較多鮮豔斑點。",
      "<strong>성 선택이 여전히 우세:</strong> 약한 포식자인 송사리류(<em>Rivulus</em>)는 주로 성체 무늬가 생기기 전의 치어를 먹으므로, 성체 암컷의 선호가 여전히 반점 수를 높인다."
    ),
    msgCichlid: L(
      "<strong>Predator natural selection wins:</strong> the pike-cichlid (<em>Crenicichla</em>) visually hunts conspicuous spotted males. Camouflaged dull males survive longer to reproduce, driving spot count down.",
      "<strong>捕食者による自然選択が優勢：</strong>危険なパイクシクリッド (<em>Crenicichla</em>) は目立つ派手な雄を視覚で狙います。砂利に紛れる地味な雄の方が生き残りやすく、斑点数が低下します。",
      "<strong>捕食自然選擇勝出：</strong>危險的梭鱸慈鯛 (<em>Crenicichla</em>) 靠視覺捕獵顯眼的鮮豔雄魚。具保護色的暗淡雄魚存活更久並繁殖，使平均斑點數大幅下降。",
      "<strong>포식자에 의한 자연 선택 우세:</strong> 위험한 파이크시클리드(<em>Crenicichla</em>)는 눈에 띄는 화려한 수컷을 사냥한다. 자갈과 어울리는 수수한 수컷이 더 오래 살아남아 번식하므로 반점 수가 줄어든다."
    ),
    det0: L(
      "John Endler (1980) stocked identical mixed guppy populations into 10 greenhouse ponds mimicking wild Trinidadian streams. Ponds with pike-cichlids evolved fewer, smaller spots matching gravel size, whereas predator-free and killifish ponds evolved larger, brighter spots via female choice—demonstrating opposing selection pressures in a controlled model.",
      "ジョン・エンドラー (1980) は、遺伝的に同じ混合グッピー集団を10個の温室池に分けました。パイクシクリッドのいる池では砂利に似た小さく少ない斑点へ、捕食者なし・キリフィッシュの池では雌の選択により大きく派手な斑点へと急速に進化しました（統制されたモデル実験）。",
      "約翰·恩德勒 (1980) 將相同混合孔雀魚種群放入 10 個模擬千里達溪流的溫室實驗池。有梭鱸慈鯛的池迅速演化出與礫石相近的少而細斑點；無捕食者與鱂魚池則因雌性選擇演化出更鮮豔斑點，示範了受控模型中對立選擇壓力的平衡。",
      "존 엔들러(1980)는 동일한 혼합 구피 개체군을 10개의 온실 연못에 나누어 넣었다. 파이크시클리드가 있는 연못에서는 자갈 크기에 맞춘 적고 작은 반점으로 진화했고, 포식자가 없거나 송사리류가 있는 연못에서는 암컷 선택으로 더 크고 화려한 반점이 진화했다."
    ),
    exam0: L(
      "Endler's guppies illustrate a trade-off between sexual selection (female choice for bright spots) and natural selection (visual predation favouring camouflage). Evolution acts across generations on heritable traits.",
      "エンドラーのグッピーは性選択（雌による派手な斑点の選好）と自然選択（捕食回避の保護色）のトレードオフを示す。進化は遺伝する形質に世代を超えて働く。",
      "恩德勒的孔雀魚實驗展示性選擇（雌魚偏好鮮豔斑點）與自然選擇（視覺捕食壓力有利保護色）之間的權衡；演化作用於跨世代的可遺傳性狀。",
      "엔들러의 구피는 성 선택(화려한 반점에 대한 암컷 선호)과 자연 선택(보호색을 유리하게 하는 포식압) 사이의 상충 관계를 보여준다. 진화는 세대를 거치며 유전 형질에 작용한다."
    ),

    /* ---- Tab 1: Selection Modes & Hardy-Weinberg ---- */
    subModeLbl: L("AHL Explorer", "AHL 探究モード", "AHL 探究模式", "AHL 탐구 모드"),
    modeSel: L("(a) Selection modes", "(a) 選択の3様式", "(a) 選擇模式", "(a) 선택 유형"),
    modeHw: L("(b) Hardy–Weinberg", "(b) ハーディ＝ワインベルグ", "(b) 哈代—溫伯格平衡", "(b) 하디-바인베르크"),
    selDir: L("Directional", "方向性選択", "定向選擇", "방향성 선택"),
    selStab: L("Stabilising", "安定化選択", "穩定選擇", "안정화 선택"),
    selDisr: L("Disruptive", "分断選択", "分歧選擇", "분단 선택"),
    strengthLbl: L("Selection strength", "選択圧の強さ", "選擇強度", "선택압 세기"),
    beforeLbl: L("Before selection", "選択前の分布", "選擇前分佈", "선택 전 분포"),
    afterLbl: L("After selection", "選択後の分布", "選擇後分佈", "선택 후 분포"),
    favouredLbl: L("Favoured", "有利", "受青睞", "유리함"),
    againstLbl: L("Selected against", "不利（淘汰）", "被淘汰", "도태됨"),
    freqAxis: L("Frequency", "頻度", "頻率", "빈도"),
    traitDir: L("Trait (e.g. antibiotic resistance / beak depth)", "形質（例：抗生物質耐性・くちばしの深さ）", "性狀（如抗生素抗藥性／喙深度）", "형질 (예: 항생제 내성 / 부리 깊이)"),
    traitStab: L("Human birth weight (kg)", "ヒトの出生体重 (kg)", "人類出生體重 (kg)", "사람의 출생 체중 (kg)"),
    traitDisr: L("Seed-cracker beak width (mm)", "シードクラッカーのくちばし幅 (mm)", "黑腹裂籽雀喙寬 (mm)", "씨앗부수기새 부리 너비 (mm)"),
    kpiMean: L("Population mean (μ)", "集団平均 (μ)", "種群均值 (μ)", "개체군 평균 (μ)"),
    kpiSpread: L("Variation / shape", "変異の幅・形", "變異幅度與形狀", "변이 폭 / 분포 모양"),
    shiftRight: L("Shifted higher (+)", "高い方へ移動 (+)", "向高值移動 (+)", "높은 쪽으로 이동 (+)"),
    unchangedMean: L("Unchanged (intermediate)", "変化なし（中間値）", "維持中間不變", "변화 없음 (중간값)"),
    bimodalMean: L("Split into two peaks", "2つの極値へ二峰化", "分裂為雙峰", "두 봉우리로 분리"),
    narrower: L("Narrower (lower variance)", "狭くなる（分散減少）", "變窄（變異減少）", "좁아짐 (분산 감소)"),
    shiftedVar: L("Mean shifts, spread kept", "平均が移動・幅は維持", "均值偏移", "평균 이동, 폭 유지"),
    widerBimodal: L("Wider / bimodal", "拡大・二峰性 (bimodal)", "變寬／雙峰 (bimodal)", "넓어짐 / 쌍봉형"),
    msgDir: L(
      "<strong>Directional selection:</strong> one extreme phenotype has higher fitness as conditions change. Examples: <strong>antibiotic resistance</strong> in bacteria, or deeper <strong>finch beaks</strong> during drought.",
      "<strong>方向性選択 (directional selection)：</strong>環境変化により一方の極端な形質が有利になります。例：細菌の<strong>抗生物質耐性</strong>、干ばつ時の<strong>フィンチの深いくちばし</strong>。",
      "<strong>定向選擇 (directional selection)：</strong>環境改變使某一極端表現型適應度更高。例子：細菌<strong>抗生素抗藥性</strong>、乾旱時<strong>達爾文雀更深的喙</strong>。",
      "<strong>방향성 선택(directional selection):</strong> 환경 변화로 한쪽 극단 형질의 적합도가 높아진다. 예: 세균의 <strong>항생제 내성</strong>, 가뭄 시 더 두꺼운 <strong>핀치 부리</strong>."
    ),
    msgStab: L(
      "<strong>Stabilising selection:</strong> intermediate phenotypes are favoured while both extremes are selected against. Example: <strong>human birth weight</strong> (low weight risks hypothermia/infection; very high weight causes birth complications).",
      "<strong>安定化選択 (stabilising selection)：</strong>中間的な形質が有利で両極端が不利になります。例：<strong>ヒトの出生体重</strong>（軽すぎると低体温・感染リスク、重すぎると難産リスク）。",
      "<strong>穩定選擇 (stabilising selection)：</strong>中間表現型最有利，兩端極端受淘汰。例子：<strong>人類出生體重</strong>（過輕易失溫感染；過重易致分娩併發症）。",
      "<strong>안정화 선택(stabilising selection):</strong> 중간 형질이 유리하고 양 극단이 도태된다. 예: <strong>사람의 출생 체중</strong>(너무 작으면 저체온·감염 위험, 너무 크면 분만 합병증)."
    ),
    msgDisr: L(
      "<strong>Disruptive selection:</strong> both extremes are favoured over intermediates. Example: <strong>black-bellied seed crackers</strong> (<em>Pyrenestes</em>) with either small (soft seeds) or large (hard sedges) beaks.",
      "<strong>分断選択 (disruptive selection)：</strong>中間よりも両極端が有利になります。例：<strong>クロハラコメワリ (seed crackers)</strong> の大小2型のくちばし（柔らかい種子 vs 硬い種子）。",
      "<strong>分歧選擇 (disruptive selection)：</strong>兩端極端表現型比中間型更有利。例子：<strong>黑腹裂籽雀</strong> (<em>Pyrenestes</em>) 演化出小喙（食軟籽）與大喙（咬硬莎草籽）兩型。",
      "<strong>분단 선택(disruptive selection):</strong> 중간형보다 양 극단이 유리하다. 예: 부드러운 씨용 작은 부리와 단단한 사초 씨용 큰 부리로 나뉜 <strong>검은배씨앗부수기새</strong>(<em>Pyrenestes</em>)."
    ),
    detSel: L(
      "Natural selection changes allele frequencies differently in each mode: directional shifts the mean; stabilising preserves the existing mean while pruning extremes (reducing genetic diversity); disruptive maintains balanced polymorphism and can initiate sympatric divergence if morphs mate assortatively.",
      "選択様式により遺伝子プールの変化が異なります。方向性選択は平均値を移動させ、安定化選択は平均を保ちつつ分散を縮め、分断選択は多型を維持して同所的種分化のきっかけになり得ます。",
      "不同選擇模式對基因庫影響各異：定向選擇推移平均值；穩定選擇維持均值並收窄變異；分歧選擇保留多態性，若兩型選型交配更可引發同域物種分化。",
      "선택 유형마다 유전자풀 변화가 다르다. 방향성 선택은 평균을 이동시키고, 안정화 선택은 평균을 유지한 채 양 극단을 줄여 분산을 축소하며, 분단 선택은 다형성을 유지해 동소적 종 분화의 계기가 될 수 있다."
    ),
    examSel: L(
      "Match IB examples to each curve: directional = antibiotic resistance / finch beaks; stabilising = human birth weight; disruptive = two-morph seed crackers.",
      "各曲線とIBの例を対応させる：方向性＝抗生物質耐性・フィンチ、安定化＝ヒトの出生体重、分断＝2型のシードクラッカー。",
      "把三種曲線對應 IB 指定例子：定向＝抗藥性／雀喙；穩定＝人類出生體重；分裂＝雙型裂籽雀喙。",
      "세 곡선과 IB 예시를 연결하라: 방향성=항생제 내성·핀치 부리, 안정화=사람 출생 체중, 분단=두 형태 씨앗부수기새."
    ),

    /* ---- Tab 1 (b): Hardy-Weinberg ---- */
    pSlider: L("Dominant allele frequency (p)", "顕性対立遺伝子の頻度 (p)", "顯性等位基因頻率 (p)", "우성 대립유전자 빈도 (p)"),
    hwCurveTitle: L("H–W curves across p (0→1)", "p (0→1) に対する遺伝子型頻度", "基因型頻率隨 p (0→1) 變化", "p (0→1)에 따른 유전자형 빈도"),
    hwBarsTitle: L("Expected vs Next Gen", "平衡予測 vs 次世代", "平衡預期 vs 下一代", "평형 기대 대 다음 세대"),
    hwEqCol: L("Equilibrium", "平衡 (H–W)", "平衡預期", "평형 기대"),
    hwNextCol: L("Next gen", "次世代", "下一代", "다음 세대"),
    condsHdr: L("5 Equilibrium Conditions (click to violate)", "平衡の5条件（クリックで違反を模擬）", "5 項平衡條件（點擊切換違反）", "5가지 평형 조건 (눌러서 위반 시험)"),
    okTag: L("Met", "成立", "符合", "충족"),
    violTag: L("Violated", "違反", "違反", "위반"),
    conds: [
      { key: "sel", lbl: L("No natural selection", "自然選択がない", "無自然選擇", "자연 선택 없음") },
      { key: "mate", lbl: L("Random mating", "無作為交配 (random mating)", "隨機交配", "무작위 교배") },
      { key: "drift", lbl: L("Large population (no drift)", "大個体群（遺伝的浮動なし）", "大種群（無遺傳漂變）", "큰 개체군 (유전적 부동 없음)") },
      { key: "mut", lbl: L("No mutation", "突然変異がない", "無突變", "돌연변이 없음") },
      { key: "mig", lbl: L("No migration (gene flow)", "移出入（遺伝子流動）なし", "無遷移（無基因流動）", "이주(유전자 흐름) 없음") }
    ],
    hwOkMsg: L(
      "<strong>Hardy–Weinberg equilibrium holds:</strong> all 5 conditions are met, so allele frequencies (p = {p}, q = {q}) and genotype proportions remain constant across generations — <strong>no evolution is occurring</strong>.",
      "<strong>ハーディ＝ワインベルグ平衡が成立：</strong>5条件がすべて満たされ、対立遺伝子頻度 (p = {p}, q = {q}) と遺伝子型頻度は世代を超えて一定です（<strong>進化は起きていない</strong>）。",
      "<strong>哈代—溫伯格平衡成立：</strong>全部 5 項條件均滿足，等位基因頻率（p = {p}、q = {q}）與基因型比例跨世代保持不變——<strong>沒有發生演化</strong>。",
      "<strong>하디-바인베르크 평형 유지:</strong> 5가지 조건이 모두 충족되어 대립유전자 빈도(p = {p}, q = {q})와 유전자형 비율이 세대에 걸쳐 일정하다 — <strong>진화가 일어나지 않는다</strong>."
    ),
    hwViolMsg: L(
      "<strong>Equilibrium broken ({n} violated):</strong> {desc} Next-gen frequencies shift (p' = {p2}, q' = {q2}; 2pq = {het}). Deviations from H–W expectations provide quantitative evidence of <strong>evolution</strong>.",
      "<strong>平衡が崩壊（{n}項目違反）：</strong>{desc} 次世代の頻度が変化します (p' = {p2}, q' = {q2}; 2pq = {het})。H–W 予測からのズレは<strong>進化</strong>の定量的証拠になります。",
      "<strong>平衡被打破（違反 {n} 項）：</strong>{desc} 下一代頻率偏移（p' = {p2}、q' = {q2}；2pq = {het}）。偏離 H–W 預期即為<strong>演化</strong>的定量證據。",
      "<strong>평형 붕괴 ({n}개 조건 위반):</strong> {desc} 다음 세대 빈도가 변한다(p' = {p2}, q' = {q2}; 2pq = {het}). H–W 기댓값에서의 이탈은 <strong>진화</strong>의 정량적 증거다."
    ),
    vDescSel: L("Natural selection favours allele A, raising p.", "自然選択がAを有利にし p が上昇。", "自然選擇有利 A，使 p 上升。", "자연 선택이 A에 유리해 p가 증가."),
    vDescMate: L("Non-random (assortative) mating cuts heterozygotes (2pq) and raises homozygotes.", "同類交配によりヘテロ接合体 (2pq) が減少しホモが増加。", "選型交配減少雜合子 (2pq)，增加純合子。", "비무작위 교배로 이형접합(2pq)이 줄고 동형접합이 증가."),
    vDescDrift: L("Small population drift causes random p fluctuation.", "小個体群の遺伝的浮動で p が偶然変動。", "小種群遺傳漂變令 p 隨機波動。", "작은 개체군의 유전적 부동으로 p가 무작위 변동."),
    vDescMut: L("Net mutation alters allele frequencies slowly.", "突然変異が対立遺伝子頻度を変化させる。", "突變緩慢改變等位基因頻率。", "돌연변이가 대립유전자 빈도를 변화시킴."),
    vDescMig: L("Gene flow (immigrants) shifts p toward incoming alleles.", "移入（遺伝子流動）が p を変化させる。", "基因流動引入外來等位基因使 p 偏移。", "유전자 흐름(이주)이 p를 이동시킴."),
    detHw: L(
      "<strong>Exam calculation tip:</strong> Always start from the homozygous recessive phenotype (<strong>q²</strong>), because heterozygotes (2pq) share the dominant phenotype. Example: if 9% show a recessive trait, q² = 0.09 → q = √0.09 = 0.30 → p = 1 − 0.30 = 0.70 → carriers 2pq = 2(0.70)(0.30) = 0.42 (42%).",
      "<strong>計算の手順：</strong>潜性形質（ホモ接合 <strong>q²</strong>）から必ず始めます（ヘテロ 2pq は顕性形質を示すため）。例：潜性形質が 9% なら q² = 0.09 → q = 0.30 → p = 0.70 → 保因者 2pq = 2×0.70×0.30 = 0.42 (42%)。",
      "<strong>計算貼士：</strong>務必從隱性表現型（純合隱性 <strong>q²</strong>）開始計算，因雜合子 (2pq) 同樣表現顯性性狀。例：若 9% 呈現隱性性狀，q² = 0.09 → q = 0.30 → p = 0.70 → 攜帶者 2pq = 2(0.70)(0.30) = 0.42 (42%)。",
      "<strong>계산 요령:</strong> 이형접합(2pq)도 우성 표현형을 보이므로 항상 열성 동형접합(<strong>q²</strong>) 비율부터 시작한다. 예: 열성 형질이 9%면 q² = 0.09 → q = 0.30 → p = 0.70 → 보인자 2pq = 2(0.70)(0.30) = 0.42 (42%)."
    ),
    examHw: L(
      "Use p + q = 1 and p² + 2pq + q² = 1 (find q from √q² first). Equilibrium holds only with all 5 conditions: no mutation, random mating, no selection, large population (no drift), no migration.",
      "p + q = 1 と p² + 2pq + q² = 1 を用いる（まず q = √q² を求める）。平衡は5条件（突然変異なし・無作為交配・自然選択なし・大個体群・移出入なし）がすべて揃うときのみ成立。",
      "運用 p + q = 1 與 p² + 2pq + q² = 1（先由 √q² 求 q）。唯有無突變、隨機交配、無選擇、大種群及無遷移 5 項條件全部成立時才達致平衡。",
      "p + q = 1과 p² + 2pq + q² = 1을 사용한다(먼저 √q²에서 q를 구함). 평형은 돌연변이 없음, 무작위 교배, 선택 없음, 큰 개체군, 이주 없음 5가지 조건이 모두 충족될 때만 성립한다."
    )
  };

  function clamp(x, lo, hi) { return x < lo ? lo : (x > hi ? hi : x); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fmt(s, v) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return v && v[k] != null ? v[k] : m; }); }
  function reduced() { try { return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } }
  function mkEl(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function svgEl(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    if (attrs) {
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k) && attrs[k] != null) {
          e.setAttribute(k, String(attrs[k]));
        }
      }
    }
    if (parent) parent.appendChild(e);
    return e;
  }

  /* Endler's guppy trajectories (generations 0..15) */
  function guppyStats(regime, gen) {
    var g = clamp(gen, 0, 15);
    var t = g / 15;
    var spots, brightPct;
    if (regime === "none") {
      spots = 10.0 + 4.6 * (1 - Math.exp(-2.3 * t)) / (1 - Math.exp(-2.3));
      brightPct = 50 + 42 * (1 - Math.exp(-2.4 * t)) / (1 - Math.exp(-2.4));
    } else if (regime === "killifish") {
      spots = 10.0 + 3.2 * (1 - Math.exp(-2.0 * t)) / (1 - Math.exp(-2.0));
      brightPct = 50 + 31 * (1 - Math.exp(-2.1 * t)) / (1 - Math.exp(-2.1));
    } else {
      spots = 10.0 - 4.3 * (1 - Math.exp(-2.6 * t)) / (1 - Math.exp(-2.6));
      brightPct = 50 - 38 * (1 - Math.exp(-2.7 * t)) / (1 - Math.exp(-2.7));
    }
    return { spots: spots, brightPct: Math.round(brightPct), dullPct: 100 - Math.round(brightPct) };
  }

  function mount(el, ctx) {
    if (!document.getElementById(CSS_ID)) {
      var st = document.createElement("style");
      st.id = CSS_ID;
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    if (el.classList && !el.classList.contains("w-natural-selection")) {
      el.classList.add("w-natural-selection");
    }

    var lang = (ctx && ctx.lang) || "en";
    var t = (ctx && typeof ctx.t === "function")
      ? ctx.t
      : function (o) { return o == null ? "" : (typeof o === "string" ? o : (o[lang] || o.en || "")); };

    var uid = "ns" + Math.random().toString(36).slice(2, 7);
    var activeTab = (ctx && ctx.options && ctx.options.tab === 1) ? 1 : 0;
    var dead = false;
    var cleanups = [];
    var tabCleanups = [];

    var s0 = { regime: "cichlid", gen: 12, playing: false };
    var s1 = {
      subMode: "sel",
      selType: "dir",
      strength: 75,
      p: 0.60,
      viol: { sel: false, mate: false, drift: false, mut: false, mig: false }
    };

    el.innerHTML = "";
    var wl = mkEl("div", "wl");
    el.appendChild(wl);

    var tabBar = mkEl("div", "wl-tabs");
    tabBar.setAttribute("role", "tablist");
    tabBar.setAttribute("aria-label", t(T.tabsAria));
    wl.appendChild(tabBar);

    var tabBtns = [T.tab0, T.tab1].map(function (lbl, idx) {
      var b = mkEl("button", null, esc(t(lbl)));
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("data-tab", String(idx));
      b.setAttribute("aria-selected", idx === activeTab ? "true" : "false");
      tabBar.appendChild(b);
      return b;
    });

    var stage = mkEl("div", "wl-stage");
    var panel = mkEl("div", "wl-panel");
    wl.appendChild(stage);
    wl.appendChild(panel);

    function clearTab() {
      while (tabCleanups.length) {
        try { tabCleanups.pop()(); } catch (e) { /* ignore */ }
      }
      stage.innerHTML = "";
      panel.innerHTML = "";
    }

    function setTab(idx) {
      if (dead) return;
      activeTab = idx === 1 ? 1 : 0;
      tabBtns.forEach(function (b, k) {
        b.setAttribute("aria-selected", k === activeTab ? "true" : "false");
      });
      clearTab();
      if (activeTab === 0) buildTab0();
      else buildTab1();
    }

    function onTabClick(e) {
      var b = e.target && e.target.closest ? e.target.closest("[role='tab']") : null;
      if (!b || !tabBar.contains(b)) return;
      setTab(parseInt(b.getAttribute("data-tab"), 10));
    }
    function onTabKey(e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "Home" && e.key !== "End") return;
      e.preventDefault();
      var next = activeTab;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") next = (activeTab + 1) % 2;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = 1;
      setTab(next);
      if (tabBtns[next]) tabBtns[next].focus();
    }
    tabBar.addEventListener("click", onTabClick);
    tabBar.addEventListener("keydown", onTabKey);
    cleanups.push(function () {
      tabBar.removeEventListener("click", onTabClick);
      tabBar.removeEventListener("keydown", onTabKey);
    });

    /* ==================== TAB 0: ENDLER'S GUPPIES ==================== */
    function buildTab0() {
      var svgHost = mkEl("div");
      var leg = mkEl("ul", "wl-legend");
      stage.appendChild(svgHost);
      stage.appendChild(leg);

      var lblReg = mkEl("div", "ns-lbl", esc(t(T.regimeLbl)));
      panel.appendChild(lblReg);

      var regRow = mkEl("div", "ns-grid3");
      regRow.setAttribute("role", "group");
      var regBtns = {};
      [
        ["none", T.regNone],
        ["killifish", T.regKilli],
        ["cichlid", T.regCichlid]
      ].forEach(function (pair) {
        var b = mkEl("button", "ns-btn", esc(t(pair[1])));
        b.type = "button";
        regBtns[pair[0]] = b;
        regRow.appendChild(b);
      });
      panel.appendChild(regRow);

      /* Generation slider + Play/Reset */
      var slBox = mkEl("div", "ns-sl");
      var slLbl = mkEl("label", null, esc(t(T.genLbl)));
      slLbl.setAttribute("for", uid + "-gen");
      var slOut = mkEl("output", null, String(s0.gen));
      var slInp = document.createElement("input");
      slInp.type = "range";
      slInp.id = uid + "-gen";
      slInp.min = "0";
      slInp.max = "15";
      slInp.step = "1";
      slInp.value = String(s0.gen);
      slBox.appendChild(slLbl);
      slBox.appendChild(slOut);
      slBox.appendChild(slInp);
      panel.appendChild(slBox);

      var playRow = mkEl("div", "ns-grid2");
      var btnPlay = mkEl("button", "ns-btn");
      btnPlay.type = "button";
      var btnReset = mkEl("button", "ns-btn", "↺ " + esc(t(T.reset)));
      btnReset.type = "button";
      playRow.appendChild(btnPlay);
      playRow.appendChild(btnReset);
      panel.appendChild(playRow);

      var kpis = mkEl("div", "ns-kpis");
      var kpiSpot = mkEl("div", "ns-kpi");
      var kpiMorph = mkEl("div", "ns-kpi");
      kpis.appendChild(kpiSpot);
      kpis.appendChild(kpiMorph);
      panel.appendChild(kpis);

      var msg = mkEl("div", "ns-card");
      msg.setAttribute("aria-live", "polite");
      panel.appendChild(msg);

      var det = mkEl("details", "ns-details");
      det.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><div class='ns-details-body'><p>" + esc(t(T.det0)) + "</p></div>";
      panel.appendChild(det);

      var exam = mkEl("p", "wl-exam", "<strong>" + esc(t(T.examBadge)) + ":</strong> " + esc(t(T.exam0)));
      panel.appendChild(exam);

      /* Animation & visibility pause */
      var raf = 0, lastTs = 0, vis = true, io = null, accSec = 0;

      function syncPlayBtn() {
        btnPlay.innerHTML = s0.playing ? ("⏸ " + esc(t(T.pause))) : ("▶ " + esc(t(T.play)));
        btnPlay.setAttribute("aria-pressed", s0.playing ? "true" : "false");
      }

      function drawPondFish(svg, brightCount, regime) {
        /* 12 adult male positions + 2 females + predator */
        var spots = [
          [44, 52], [96, 40], [150, 56], [202, 42], [254, 54], [308, 42],
          [66, 86], [122, 92], [176, 82], [230, 92], [282, 82], [336, 90]
        ];
        /* Deterministic mix so bright/dull distribute naturally across pond */
        var order = [0, 7, 3, 10, 1, 8, 5, 11, 2, 6, 4, 9];
        var isBright = new Array(12);
        for (var i = 0; i < 12; i++) isBright[order[i]] = i < brightCount;

        for (var k = 0; k < 12; k++) {
          var fx = spots[k][0], fy = spots[k][1];
          var b = isBright[k];
          var g = svgEl("g", { transform: "translate(" + fx + "," + fy + ")" }, svg);
          /* Tail fin */
          svgEl("polygon", {
            points: "-12,0 -21,-7 -21,7",
            fill: b ? "var(--theme-d)" : "var(--muted)",
            "fill-opacity": b ? "0.95" : "0.55",
            stroke: "var(--ink-2)",
            "stroke-width": "0.8"
          }, g);
          /* Body */
          svgEl("ellipse", {
            cx: "0", cy: "0", rx: "13", ry: "5.5",
            fill: b ? "var(--theme-d-soft)" : "var(--surface-2)",
            stroke: b ? "var(--theme-d)" : "var(--line-strong)",
            "stroke-width": "1.2"
          }, g);
          /* Eye */
          svgEl("circle", { cx: "8", cy: "-1.5", r: "1.4", fill: "var(--ink)" }, g);
          /* Spots */
          if (b) {
            svgEl("circle", { cx: "-5", cy: "-1", r: "2.3", fill: "var(--bad)" }, g);
            svgEl("circle", { cx: "0", cy: "1.5", r: "2.1", fill: "var(--accent)" }, g);
            svgEl("circle", { cx: "-1", cy: "-2.1", r: "1.7", fill: "var(--theme-d)" }, g);
            svgEl("circle", { cx: "3.5", cy: "0.5", r: "1.8", fill: "var(--theme-a)" }, g);
          } else {
            svgEl("circle", { cx: "-3", cy: "0", r: "1.1", fill: "var(--muted)", "fill-opacity": "0.65" }, g);
          }
        }

        /* 2 female guppies (subtle grey-silver, observing) */
        [[105, 114], [248, 116]].forEach(function (pt) {
          var fg = svgEl("g", { transform: "translate(" + pt[0] + "," + pt[1] + ")" }, svg);
          svgEl("polygon", { points: "-10,0 -17,-4 -17,4", fill: "var(--line-strong)" }, fg);
          svgEl("ellipse", { cx: "0", cy: "0", rx: "11", ry: "4.6", fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "1" }, fg);
          svgEl("circle", { cx: "6.5", cy: "-1", r: "1.2", fill: "var(--ink)" }, fg);
        });

        /* Predator graphic if active */
        if (regime === "killifish") {
          var kg = svgEl("g", { transform: "translate(358, 114)" }, svg);
          svgEl("polygon", { points: "16,0 24,-6 24,6", fill: "var(--warn)" }, kg);
          svgEl("ellipse", { cx: "0", cy: "0", rx: "16", ry: "6.5", fill: "var(--warn-soft)", stroke: "var(--warn)", "stroke-width": "1.6" }, kg);
          svgEl("circle", { cx: "-9", cy: "-1.5", r: "1.6", fill: "var(--ink)" }, kg);
          svgEl("text", { x: "-2", y: "-10", "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--warn)" }, kg).textContent = "Rivulus";
        } else if (regime === "cichlid") {
          var cg = svgEl("g", { transform: "translate(348, 66)" }, svg);
          svgEl("polygon", { points: "26,0 38,-10 38,10", fill: "var(--bad)" }, cg);
          svgEl("ellipse", { cx: "0", cy: "0", rx: "28", ry: "10.5", fill: "var(--bad-soft)", stroke: "var(--bad)", "stroke-width": "2" }, cg);
          svgEl("line", { x1: "-8", y1: "-8", x2: "-8", y2: "8", stroke: "var(--bad)", "stroke-width": "1.5" }, cg);
          svgEl("line", { x1: "4", y1: "-9", x2: "4", y2: "9", stroke: "var(--bad)", "stroke-width": "1.5" }, cg);
          svgEl("circle", { cx: "-17", cy: "-2", r: "2.3", fill: "var(--bad)" }, cg);
          svgEl("circle", { cx: "-17", cy: "-2", r: "1", fill: "var(--ink)" }, cg);
          svgEl("path", { d: "M-27,2 L-20,4", stroke: "var(--bad)", "stroke-width": "1.8" }, cg);
          svgEl("text", { x: "0", y: "-14", "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--bad)" }, cg).textContent = "Crenicichla";
        }
      }

      function renderTab0() {
        Object.keys(regBtns).forEach(function (k) {
          regBtns[k].setAttribute("aria-pressed", s0.regime === k ? "true" : "false");
        });
        slInp.value = String(s0.gen);
        slOut.textContent = String(s0.gen);
        syncPlayBtn();

        var st = guppyStats(s0.regime, s0.gen);
        var brightCount = Math.round((st.brightPct / 100) * 12);

        /* Update KPIs */
        var delta = st.spots - 10.0;
        var sign = delta >= 0 ? "+" : "";
        kpiSpot.className = "ns-kpi " + (s0.regime === "cichlid" ? "ns-kpi--warn" : "ns-kpi--good");
        kpiSpot.innerHTML = "<span class='ns-kpi-k'>" + esc(t(T.kpiSpots)) + "</span><span class='ns-kpi-v'>" +
          st.spots.toFixed(1) + " (" + sign + delta.toFixed(1) + ")</span>";

        kpiMorph.className = "ns-kpi";
        kpiMorph.innerHTML = "<span class='ns-kpi-k'>" + esc(t(T.kpiMorphs)) + "</span><span class='ns-kpi-v'>" +
          st.brightPct + "% / " + st.dullPct + "%</span>";

        msg.className = "ns-card " + (s0.regime === "cichlid" ? "ns-card--bad" : "ns-card--good");
        msg.innerHTML = "<p>" + t(s0.regime === "none" ? T.msgNone : (s0.regime === "killifish" ? T.msgKilli : T.msgCichlid)) + "</p>";

        /* Build SVG */
        svgHost.innerHTML = "";
        var W = 400, H = 286;
        var svg = svgEl("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": t(T.tab0) }, svgHost);

        /* Top: Mesocosm pond */
        svgEl("rect", { x: 8, y: 24, width: 384, height: 112, rx: 4, fill: "var(--accent-soft)", "fill-opacity": "0.55", stroke: "var(--line-strong)", "stroke-width": "1.4" }, svg);
        /* Gravel bottom */
        svgEl("rect", { x: 8, y: 122, width: 384, height: 14, fill: "var(--surface-2)", stroke: "var(--line)", "stroke-width": "1" }, svg);
        for (var px = 16; px < 386; px += 18) {
          svgEl("ellipse", { cx: px, cy: 129, rx: 5, ry: 2.8, fill: "var(--line-strong)", "fill-opacity": "0.6" }, svg);
        }
        /* Water plants */
        [24, 372].forEach(function (wx) {
          svgEl("path", { d: "M" + wx + ",122 Q" + (wx - 6) + ",98 " + (wx + 2) + ",74 Q" + (wx + 7) + ",96 " + (wx + 3) + ",122", fill: "var(--theme-c)", "fill-opacity": "0.35", stroke: "var(--theme-c)", "stroke-width": "1.2" }, svg);
        });

        svgEl("text", { x: 10, y: 17, "font-size": "13.5", "font-weight": "700" }, svg).textContent = fmt(t(T.pondTitle), { g: s0.gen });
        var subT = s0.regime === "none" ? T.pondSubNone : (s0.regime === "killifish" ? T.pondSubKilli : T.pondSubCichlid);
        svgEl("text", { x: 390, y: 17, "text-anchor": "end", "font-size": "12", "font-weight": "600", style: "fill:" + (s0.regime === "cichlid" ? "var(--bad)" : "var(--accent-ink)") }, svg).textContent = t(subT);

        drawPondFish(svg, brightCount, s0.regime);

        /* Morph percentage bar inside pond header strip */
        svgEl("text", { x: 16, y: 151, "font-size": "12.5", "font-weight": "700", style: "fill:var(--theme-d)" }, svg).textContent = fmt(t(T.brightLbl), { p: st.brightPct });
        svgEl("text", { x: 386, y: 151, "text-anchor": "end", "font-size": "12.5", "font-weight": "700", style: "fill:var(--muted)" }, svg).textContent = fmt(t(T.dullLbl), { p: st.dullPct });

        /* Bottom: Line graph of mean spots over generations 0..15 */
        var Lx = 54, Rx = 386, Ty = 166, By = 250;
        var pw = Rx - Lx, ph = By - Ty;
        function gx(g) { return Lx + (g / 15) * pw; }
        function gy(sp) { return By - ((sp - 4) / 12) * ph; }

        [4, 8, 12, 16].forEach(function (v) {
          var yy = gy(v);
          svgEl("line", { x1: Lx, y1: yy.toFixed(1), x2: Rx, y2: yy.toFixed(1), stroke: "var(--line)", "stroke-width": "1" }, svg);
          svgEl("text", { x: Lx - 6, y: (yy + 4).toFixed(1), "text-anchor": "end", "font-size": "12", style: "fill:var(--muted)" }, svg).textContent = String(v);
        });
        [0, 5, 10, 15].forEach(function (g) {
          var xx = gx(g);
          svgEl("line", { x1: xx.toFixed(1), y1: By, x2: xx.toFixed(1), y2: By + 4, stroke: "var(--ink-2)", "stroke-width": "1.2" }, svg);
          svgEl("text", { x: xx.toFixed(1), y: By + 16, "text-anchor": "middle", "font-size": "12", style: "fill:var(--muted)" }, svg).textContent = String(g);
        });
        svgEl("line", { x1: Lx, y1: Ty, x2: Lx, y2: By, stroke: "var(--ink)", "stroke-width": "1.5" }, svg);
        svgEl("line", { x1: Lx, y1: By, x2: Rx, y2: By, stroke: "var(--ink)", "stroke-width": "1.5" }, svg);

        /* Baseline 10.0 */
        var y10 = gy(10.0);
        svgEl("line", { x1: Lx, y1: y10.toFixed(1), x2: Rx, y2: y10.toFixed(1), stroke: "var(--line-strong)", "stroke-width": "1.4", "stroke-dasharray": "4 4" }, svg);
        svgEl("text", { x: Rx - 2, y: (y10 - 4).toFixed(1), "text-anchor": "end", "font-size": "11.5", style: "fill:var(--muted)" }, svg).textContent = t(T.startBase);

        /* Ghost reference trajectories for all 3 regimes */
        ["none", "killifish", "cichlid"].forEach(function (reg) {
          var pts = [];
          for (var g = 0; g <= 15; g++) {
            var gs = guppyStats(reg, g);
            pts.push(gx(g).toFixed(1) + "," + gy(gs.spots).toFixed(1));
          }
          svgEl("polyline", {
            fill: "none",
            stroke: reg === s0.regime ? (reg === "cichlid" ? "var(--bad)" : "var(--theme-c)") : "var(--line-strong)",
            "stroke-width": reg === s0.regime ? "1.6" : "1.2",
            "stroke-dasharray": "3 3",
            "stroke-opacity": reg === s0.regime ? "0.45" : "0.5",
            points: pts.join(" ")
          }, svg);
        });

        /* Active curve up to current generation */
        var activePts = [];
        for (var g = 0; g <= s0.gen; g++) {
          var ag = guppyStats(s0.regime, g);
          activePts.push(gx(g).toFixed(1) + "," + gy(ag.spots).toFixed(1));
        }
        var activeColor = s0.regime === "cichlid" ? "var(--bad)" : "var(--theme-c)";
        if (activePts.length > 1) {
          svgEl("polyline", {
            fill: "none",
            stroke: activeColor,
            "stroke-width": "3",
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            points: activePts.join(" ")
          }, svg);
        }
        var curX = gx(s0.gen), curY = gy(st.spots);
        svgEl("circle", { cx: curX.toFixed(1), cy: curY.toFixed(1), r: "4.8", fill: activeColor, stroke: "var(--surface)", "stroke-width": "1.6" }, svg);
        var valLblY = curY < Ty + 16 ? curY + 15 : curY - 7;
        var valAnchor = curX > Rx - 44 ? "end" : "start";
        svgEl("text", { x: (valAnchor === "end" ? curX - 4 : curX + 6).toFixed(1), y: valLblY.toFixed(1), "text-anchor": valAnchor, "font-size": "12.5", "font-weight": "800", style: "fill:" + activeColor }, svg).textContent = st.spots.toFixed(1);

        svgEl("text", { x: (Lx + Rx) / 2, y: H - 4, "text-anchor": "middle", "font-size": "13", "font-weight": "700" }, svg).textContent = t(T.xAxisGen);
        svgEl("text", { x: 14, y: (Ty + By) / 2, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700", transform: "rotate(-90 14 " + ((Ty + By) / 2) + ")" }, svg).textContent = t(T.yAxisSpots);

        leg.innerHTML =
          '<li><i style="background:var(--theme-d-soft);border-color:var(--theme-d)"></i>' + esc(t(T.legBright)) + '</li>' +
          '<li><i style="background:var(--surface-2);border-color:var(--line-strong)"></i>' + esc(t(T.legDull)) + '</li>' +
          '<li><i style="background:var(--bad-soft);border-color:var(--bad)"></i>' + esc(t(T.legPred)) + '</li>';
      }

      function stopAnim() {
        s0.playing = false;
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        syncPlayBtn();
      }
      function tick(ts) {
        raf = 0;
        if (dead || activeTab !== 0 || !s0.playing || !vis) return;
        var dt = lastTs ? Math.min(0.1, (ts - lastTs) / 1000) : 0;
        lastTs = ts;
        accSec += dt;
        if (accSec >= 0.42) {
          accSec = 0;
          if (s0.gen < 15) {
            s0.gen += 1;
            renderTab0();
          } else {
            stopAnim();
            return;
          }
        }
        raf = requestAnimationFrame(tick);
      }
      function startAnim() {
        if (s0.gen >= 15) s0.gen = 0;
        s0.playing = true;
        accSec = 0;
        lastTs = 0;
        renderTab0();
        if (vis && !raf) raf = requestAnimationFrame(tick);
      }

      if (typeof IntersectionObserver !== "undefined") {
        io = new IntersectionObserver(function (entries) {
          vis = entries[0] && entries[0].isIntersecting;
          if (vis && s0.playing && !raf) {
            lastTs = 0;
            raf = requestAnimationFrame(tick);
          }
        }, { threshold: 0.05 });
        io.observe(el);
      }

      function onRegClick(reg) {
        s0.regime = reg;
        renderTab0();
      }
      regBtns.none.addEventListener("click", function () { onRegClick("none"); });
      regBtns.killifish.addEventListener("click", function () { onRegClick("killifish"); });
      regBtns.cichlid.addEventListener("click", function () { onRegClick("cichlid"); });
      slInp.addEventListener("input", function () {
        stopAnim();
        s0.gen = clamp(parseInt(slInp.value, 10) || 0, 0, 15);
        renderTab0();
      });
      btnPlay.addEventListener("click", function () {
        if (s0.playing) stopAnim();
        else startAnim();
      });
      btnReset.addEventListener("click", function () {
        stopAnim();
        s0.gen = 0;
        renderTab0();
      });

      tabCleanups.push(function () {
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        if (io) { io.disconnect(); io = null; }
      });

      if (!reduced()) s0.playing = false;
      renderTab0();
    }

    /* ==================== TAB 1: SELECTION MODES & HARDY-WEINBERG ==================== */
    function buildTab1() {
      var svgHost = mkEl("div");
      var leg = mkEl("ul", "wl-legend");
      stage.appendChild(svgHost);
      stage.appendChild(leg);

      panel.appendChild(mkEl("div", "ns-lbl", esc(t(T.subModeLbl))));
      var subRow = mkEl("div", "ns-grid2");
      subRow.setAttribute("role", "group");
      var btnModeSel = mkEl("button", "ns-btn ns-btn--ahl", esc(t(T.modeSel)));
      btnModeSel.type = "button";
      var btnModeHw = mkEl("button", "ns-btn ns-btn--ahl", esc(t(T.modeHw)));
      btnModeHw.type = "button";
      subRow.appendChild(btnModeSel);
      subRow.appendChild(btnModeHw);
      panel.appendChild(subRow);

      var subBody = mkEl("div", "wl-panel");
      panel.appendChild(subBody);

      function renderSubMode() {
        btnModeSel.setAttribute("aria-pressed", s1.subMode === "sel" ? "true" : "false");
        btnModeHw.setAttribute("aria-pressed", s1.subMode === "hw" ? "true" : "false");
        subBody.innerHTML = "";
        if (s1.subMode === "sel") buildSelectionSub();
        else buildHwSub();
      }

      /* ---- Submode (a): Directional / Stabilising / Disruptive ---- */
      function buildSelectionSub() {
        var selRow = mkEl("div", "ns-grid3");
        selRow.setAttribute("role", "group");
        var selBtns = {};
        [["dir", T.selDir], ["stab", T.selStab], ["disr", T.selDisr]].forEach(function (pair) {
          var b = mkEl("button", "ns-btn", esc(t(pair[1])));
          b.type = "button";
          selBtns[pair[0]] = b;
          selRow.appendChild(b);
        });
        subBody.appendChild(selRow);

        var slBox = mkEl("div", "ns-sl");
        var slLbl = mkEl("label", null, esc(t(T.strengthLbl)));
        slLbl.setAttribute("for", uid + "-str");
        var slOut = mkEl("output", null, s1.strength + "%");
        var slInp = document.createElement("input");
        slInp.type = "range";
        slInp.id = uid + "-str";
        slInp.min = "0";
        slInp.max = "100";
        slInp.step = "5";
        slInp.value = String(s1.strength);
        slBox.appendChild(slLbl);
        slBox.appendChild(slOut);
        slBox.appendChild(slInp);
        subBody.appendChild(slBox);

        var kpis = mkEl("div", "ns-kpis");
        var kMean = mkEl("div", "ns-kpi");
        var kVar = mkEl("div", "ns-kpi");
        kpis.appendChild(kMean);
        kpis.appendChild(kVar);
        subBody.appendChild(kpis);

        var msg = mkEl("div", "ns-card ns-card--d");
        msg.setAttribute("aria-live", "polite");
        subBody.appendChild(msg);

        var det = mkEl("details", "ns-details");
        det.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><div class='ns-details-body'><p>" + esc(t(T.detSel)) + "</p></div>";
        subBody.appendChild(det);

        var exam = mkEl("p", "wl-exam", "<strong>" + esc(t(T.examBadge)) + ":</strong> " + esc(t(T.examSel)));
        subBody.appendChild(exam);

        function gauss(x, mu, sig) {
          var z = (x - mu) / sig;
          return Math.exp(-0.5 * z * z);
        }

        function drawSel() {
          Object.keys(selBtns).forEach(function (k) {
            selBtns[k].setAttribute("aria-pressed", s1.selType === k ? "true" : "false");
          });
          slInp.value = String(s1.strength);
          slOut.textContent = s1.strength + "%";

          var k = s1.strength / 100;
          var meanTxt = s1.selType === "dir" ? t(T.shiftRight) : (s1.selType === "stab" ? t(T.unchangedMean) : t(T.bimodalMean));
          var varTxt = s1.selType === "dir" ? t(T.shiftedVar) : (s1.selType === "stab" ? t(T.narrower) : t(T.widerBimodal));
          kMean.innerHTML = "<span class='ns-kpi-k'>" + esc(t(T.kpiMean)) + "</span><span class='ns-kpi-v'>" + esc(meanTxt) + "</span>";
          kVar.innerHTML = "<span class='ns-kpi-k'>" + esc(t(T.kpiSpread)) + "</span><span class='ns-kpi-v'>" + esc(varTxt) + "</span>";
          msg.innerHTML = "<p>" + t(s1.selType === "dir" ? T.msgDir : (s1.selType === "stab" ? T.msgStab : T.msgDisr)) + "</p>";

          svgHost.innerHTML = "";
          var W = 400, H = 264;
          var Lx = 46, Rx = 384, Ty = 34, By = 224;
          var pw = Rx - Lx, ph = By - Ty;
          var svg = svgEl("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": t(T.modeSel) }, svgHost);

          function cx(u) { return Lx + ((u + 3.2) / 6.4) * pw; }
          function cy(val) { return By - clamp(val, 0, 1.25) / 1.25 * ph; }

          /* Shaded selection against zones */
          if (s1.selType === "dir") {
            svgEl("rect", { x: Lx, y: Ty, width: (cx(-0.1) - Lx).toFixed(1), height: ph, fill: "var(--bad-soft)", "fill-opacity": (0.25 + 0.45 * k).toFixed(2) }, svg);
            svgEl("text", { x: (Lx + cx(-0.1)) / 2, y: Ty + 15, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--bad)" }, svg).textContent = t(T.againstLbl);
            svgEl("text", { x: cx(1.8), y: Ty + 15, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--good)" }, svg).textContent = t(T.favouredLbl);
          } else if (s1.selType === "stab") {
            svgEl("rect", { x: Lx, y: Ty, width: (cx(-1.1) - Lx).toFixed(1), height: ph, fill: "var(--bad-soft)", "fill-opacity": (0.25 + 0.45 * k).toFixed(2) }, svg);
            svgEl("rect", { x: cx(1.1).toFixed(1), y: Ty, width: (Rx - cx(1.1)).toFixed(1), height: ph, fill: "var(--bad-soft)", "fill-opacity": (0.25 + 0.45 * k).toFixed(2) }, svg);
            svgEl("text", { x: (Lx + cx(-1.1)) / 2, y: Ty + 15, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--bad)" }, svg).textContent = t(T.againstLbl);
            svgEl("text", { x: (cx(1.1) + Rx) / 2, y: Ty + 15, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--bad)" }, svg).textContent = t(T.againstLbl);
            svgEl("text", { x: cx(0), y: Ty + 15, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--good)" }, svg).textContent = t(T.favouredLbl);
          } else {
            svgEl("rect", { x: cx(-0.85).toFixed(1), y: Ty, width: (cx(0.85) - cx(-0.85)).toFixed(1), height: ph, fill: "var(--bad-soft)", "fill-opacity": (0.25 + 0.45 * k).toFixed(2) }, svg);
            svgEl("text", { x: cx(0), y: Ty + 15, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--bad)" }, svg).textContent = t(T.againstLbl);
            svgEl("text", { x: cx(-2.0), y: Ty + 15, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--good)" }, svg).textContent = t(T.favouredLbl);
            svgEl("text", { x: cx(2.0), y: Ty + 15, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--good)" }, svg).textContent = t(T.favouredLbl);
          }

          /* Compute before & after curves */
          var beforePts = [], afterPts = [], areaPts = [Lx.toFixed(1) + "," + By];
          for (var u = -3.2; u <= 3.201; u += 0.1) {
            var y0 = gauss(u, 0, 1.0);
            var y1;
            if (s1.selType === "dir") {
              y1 = gauss(u, 1.35 * k, 1.0 - 0.12 * k);
            } else if (s1.selType === "stab") {
              var sig = 1.0 - 0.48 * k;
              y1 = (1.0 + 0.18 * k) * gauss(u, 0, sig);
            } else {
              var bimodal = 0.85 * (gauss(u, -1.65, 0.56) + gauss(u, 1.65, 0.56));
              y1 = (1 - k) * y0 + k * bimodal;
            }
            var px = cx(u).toFixed(1);
            beforePts.push(px + "," + cy(y0).toFixed(1));
            afterPts.push(px + "," + cy(y1).toFixed(1));
            areaPts.push(px + "," + cy(y1).toFixed(1));
          }
          areaPts.push(Rx.toFixed(1) + "," + By);

          svgEl("polygon", { points: areaPts.join(" "), fill: "var(--accent)", "fill-opacity": "0.22" }, svg);
          svgEl("polyline", { fill: "none", stroke: "var(--muted)", "stroke-width": "2.2", "stroke-dasharray": "5 4", points: beforePts.join(" ") }, svg);
          svgEl("polyline", { fill: "none", stroke: "var(--accent)", "stroke-width": "3", "stroke-linejoin": "round", points: afterPts.join(" ") }, svg);

          /* Axes */
          svgEl("line", { x1: Lx, y1: Ty, x2: Lx, y2: By, stroke: "var(--ink)", "stroke-width": "1.6" }, svg);
          svgEl("line", { x1: Lx, y1: By, x2: Rx, y2: By, stroke: "var(--ink)", "stroke-width": "1.6" }, svg);

          var xTitle = s1.selType === "dir" ? T.traitDir : (s1.selType === "stab" ? T.traitStab : T.traitDisr);
          svgEl("text", { x: (Lx + Rx) / 2, y: H - 10, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700" }, svg).textContent = t(xTitle);
          svgEl("text", { x: 15, y: (Ty + By) / 2, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700", transform: "rotate(-90 15 " + ((Ty + By) / 2) + ")" }, svg).textContent = t(T.freqAxis);

          leg.innerHTML =
            '<li><i class="ns-sw-dash"></i>' + esc(t(T.beforeLbl)) + '</li>' +
            '<li><i class="ns-sw-line" style="border-top-color:var(--accent)"></i>' + esc(t(T.afterLbl)) + '</li>' +
            '<li><i style="background:var(--bad-soft);border-color:var(--bad)"></i>' + esc(t(T.againstLbl)) + '</li>';
        }

        selBtns.dir.addEventListener("click", function () { s1.selType = "dir"; drawSel(); });
        selBtns.stab.addEventListener("click", function () { s1.selType = "stab"; drawSel(); });
        selBtns.disr.addEventListener("click", function () { s1.selType = "disr"; drawSel(); });
        slInp.addEventListener("input", function () { s1.strength = parseInt(slInp.value, 10) || 0; drawSel(); });
        drawSel();
      }

      /* ---- Submode (b): Hardy-Weinberg Equilibrium ---- */
      function buildHwSub() {
        var slBox = mkEl("div", "ns-sl");
        var slLbl = mkEl("label", null, esc(t(T.pSlider)));
        slLbl.setAttribute("for", uid + "-p");
        var slOut = mkEl("output", null, s1.p.toFixed(2));
        var slInp = document.createElement("input");
        slInp.type = "range";
        slInp.id = uid + "-p";
        slInp.min = "0.05";
        slInp.max = "0.95";
        slInp.step = "0.01";
        slInp.value = s1.p.toFixed(2);
        slBox.appendChild(slLbl);
        slBox.appendChild(slOut);
        slBox.appendChild(slInp);
        subBody.appendChild(slBox);

        var genGrid = mkEl("div", "ns-hw-grid");
        var kAA = mkEl("div", "ns-kpi");
        var kAa = mkEl("div", "ns-kpi");
        var kaa = mkEl("div", "ns-kpi");
        genGrid.appendChild(kAA);
        genGrid.appendChild(kAa);
        genGrid.appendChild(kaa);
        subBody.appendChild(genGrid);

        subBody.appendChild(mkEl("div", "ns-lbl", esc(t(T.condsHdr))));
        var condList = mkEl("div", "ns-conds");
        var condBtns = {};
        T.conds.forEach(function (c) {
          var b = mkEl("button", "ns-cond-btn");
          b.type = "button";
          condBtns[c.key] = b;
          condList.appendChild(b);
        });
        subBody.appendChild(condList);

        var msg = mkEl("div", "ns-card");
        msg.setAttribute("aria-live", "polite");
        subBody.appendChild(msg);

        var det = mkEl("details", "ns-details");
        det.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><div class='ns-details-body'><p>" + t(T.detHw) + "</p></div>";
        subBody.appendChild(det);

        var exam = mkEl("p", "wl-exam", "<strong>" + esc(t(T.examBadge)) + ":</strong> " + esc(t(T.examHw)));
        subBody.appendChild(exam);

        function drawHw() {
          var p = s1.p;
          var q = 1 - p;
          var p2 = p * p, pq2 = 2 * p * q, q2 = q * q;

          slInp.value = p.toFixed(2);
          slOut.textContent = "p = " + p.toFixed(2) + " · q = " + q.toFixed(2);

          kAA.innerHTML = "<span class='ns-kpi-k'>AA (p²)</span><span class='ns-kpi-v'>" + (p2 * 100).toFixed(1) + "%</span>";
          kAa.innerHTML = "<span class='ns-kpi-k'>Aa (2pq)</span><span class='ns-kpi-v'>" + (pq2 * 100).toFixed(1) + "%</span>";
          kaa.innerHTML = "<span class='ns-kpi-k'>aa (q²)</span><span class='ns-kpi-v'>" + (q2 * 100).toFixed(1) + "%</span>";

          var violKeys = [];
          T.conds.forEach(function (c) {
            var v = !!s1.viol[c.key];
            if (v) violKeys.push(c.key);
            var b = condBtns[c.key];
            b.setAttribute("aria-pressed", v ? "true" : "false");
            b.innerHTML = "<span>" + esc(t(c.lbl)) + "</span><span class='ns-cond-tag'>" + esc(t(v ? T.violTag : T.okTag)) + "</span>";
          });

          /* Calculate next generation genotype shift under violations */
          var pNext = p;
          if (s1.viol.sel) pNext = clamp(pNext + 0.14 * p * q * 4, 0.02, 0.98);
          if (s1.viol.drift) pNext = clamp(pNext + (p >= 0.5 ? -0.11 : 0.11), 0.02, 0.98);
          if (s1.viol.mut) pNext = clamp(pNext - 0.04 * p + 0.015 * q, 0.02, 0.98);
          if (s1.viol.mig) { var pIn = p >= 0.5 ? 0.15 : 0.85; pNext = clamp(pNext * 0.8 + 0.2 * pIn, 0.02, 0.98); }
          var qNext = 1 - pNext;
          var nAA = pNext * pNext, nAa = 2 * pNext * qNext, naa = qNext * qNext;
          if (s1.viol.mate) {
            var cut = nAa * 0.45;
            nAa -= cut;
            nAA += cut * 0.5;
            naa += cut * 0.5;
          }

          if (violKeys.length === 0) {
            msg.className = "ns-card ns-card--good";
            msg.innerHTML = "<p>" + fmt(t(T.hwOkMsg), { p: p.toFixed(2), q: q.toFixed(2) }) + "</p>";
          } else {
            var descMap = { sel: T.vDescSel, mate: T.vDescMate, drift: T.vDescDrift, mut: T.vDescMut, mig: T.vDescMig };
            var descs = violKeys.map(function (k) { return t(descMap[k]); }).join(" ");
            msg.className = "ns-card ns-card--bad";
            msg.innerHTML = "<p>" + fmt(t(T.hwViolMsg), { n: violKeys.length, desc: esc(descs), p2: pNext.toFixed(2), q2: qNext.toFixed(2), het: (nAa * 100).toFixed(1) + "%" }) + "</p>";
          }

          /* Draw SVG: Left = H-W curves across p; Right = Stacked bars (Eq vs Next gen) */
          svgHost.innerHTML = "";
          var W = 400, H = 264;
          var svg = svgEl("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": t(T.modeHw) }, svgHost);

          var Lx = 46, Rx = 232, Ty = 34, By = 224;
          var pw = Rx - Lx, ph = By - Ty;
          function hx(pv) { return Lx + pv * pw; }
          function hy(fv) { return By - fv * ph; }

          svgEl("text", { x: (Lx + Rx) / 2, y: 18, "text-anchor": "middle", "font-size": "13", "font-weight": "700" }, svg).textContent = t(T.hwCurveTitle);
          [0, 0.5, 1.0].forEach(function (fv) {
            var yy = hy(fv);
            svgEl("line", { x1: Lx, y1: yy.toFixed(1), x2: Rx, y2: yy.toFixed(1), stroke: "var(--line)", "stroke-width": "1" }, svg);
            svgEl("text", { x: Lx - 6, y: (yy + 4).toFixed(1), "text-anchor": "end", "font-size": "11.5", style: "fill:var(--muted)" }, svg).textContent = fv.toFixed(1);
          });
          [0, 0.5, 1.0].forEach(function (pv) {
            var xx = hx(pv);
            svgEl("text", { x: xx.toFixed(1), y: By + 16, "text-anchor": "middle", "font-size": "11.5", style: "fill:var(--muted)" }, svg).textContent = pv.toFixed(1);
          });
          svgEl("line", { x1: Lx, y1: Ty, x2: Lx, y2: By, stroke: "var(--ink)", "stroke-width": "1.5" }, svg);
          svgEl("line", { x1: Lx, y1: By, x2: Rx, y2: By, stroke: "var(--ink)", "stroke-width": "1.5" }, svg);

          var ptsAA = [], ptsAa = [], ptsaa = [];
          for (var i = 0; i <= 40; i++) {
            var pv = i / 40, qv = 1 - pv;
            var px = hx(pv).toFixed(1);
            ptsAA.push(px + "," + hy(pv * pv).toFixed(1));
            ptsAa.push(px + "," + hy(2 * pv * qv).toFixed(1));
            ptsaa.push(px + "," + hy(qv * qv).toFixed(1));
          }
          svgEl("polyline", { fill: "none", stroke: "var(--theme-a)", "stroke-width": "2.6", points: ptsAA.join(" ") }, svg);
          svgEl("polyline", { fill: "none", stroke: "var(--ahl)", "stroke-width": "2.6", points: ptsAa.join(" ") }, svg);
          svgEl("polyline", { fill: "none", stroke: "var(--theme-d)", "stroke-width": "2.6", points: ptsaa.join(" ") }, svg);

          /* Cursor at p */
          var cx = hx(p);
          svgEl("line", { x1: cx.toFixed(1), y1: Ty, x2: cx.toFixed(1), y2: By, stroke: "var(--ink)", "stroke-width": "1.3", "stroke-dasharray": "4 3" }, svg);
          svgEl("circle", { cx: cx.toFixed(1), cy: hy(p2).toFixed(1), r: "4.2", fill: "var(--theme-a)", stroke: "var(--surface)", "stroke-width": "1.3" }, svg);
          svgEl("circle", { cx: cx.toFixed(1), cy: hy(pq2).toFixed(1), r: "4.2", fill: "var(--ahl)", stroke: "var(--surface)", "stroke-width": "1.3" }, svg);
          svgEl("circle", { cx: cx.toFixed(1), cy: hy(q2).toFixed(1), r: "4.2", fill: "var(--theme-d)", stroke: "var(--surface)", "stroke-width": "1.3" }, svg);
          svgEl("text", { x: (Lx + Rx) / 2, y: H - 10, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700" }, svg).textContent = "p (A) = " + p.toFixed(2);

          /* Right: Stacked genotype bars */
          var bL = 258, bR = 390;
          svgEl("text", { x: (bL + bR) / 2, y: 18, "text-anchor": "middle", "font-size": "13", "font-weight": "700" }, svg).textContent = t(T.hwBarsTitle);
          function drawStack(bx, bw, fAA, fAa, faa, lbl) {
            var y0 = By;
            var h1 = fAA * ph, h2 = fAa * ph, h3 = faa * ph;
            svgEl("rect", { x: bx, y: (y0 - h1).toFixed(1), width: bw, height: h1.toFixed(1), fill: "var(--theme-a)", "fill-opacity": "0.85", stroke: "var(--surface)", "stroke-width": "1" }, svg);
            svgEl("rect", { x: bx, y: (y0 - h1 - h2).toFixed(1), width: bw, height: h2.toFixed(1), fill: "var(--ahl)", "fill-opacity": "0.85", stroke: "var(--surface)", "stroke-width": "1" }, svg);
            svgEl("rect", { x: bx, y: (y0 - h1 - h2 - h3).toFixed(1), width: bw, height: h3.toFixed(1), fill: "var(--theme-d)", "fill-opacity": "0.85", stroke: "var(--surface)", "stroke-width": "1" }, svg);
            if (h1 > 16) svgEl("text", { x: bx + bw / 2, y: (y0 - h1 / 2 + 4).toFixed(1), "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--on-accent)" }, svg).textContent = Math.round(fAA * 100) + "%";
            if (h2 > 16) svgEl("text", { x: bx + bw / 2, y: (y0 - h1 - h2 / 2 + 4).toFixed(1), "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--ahl-ink)" }, svg).textContent = Math.round(fAa * 100) + "%";
            if (h3 > 16) svgEl("text", { x: bx + bw / 2, y: (y0 - h1 - h2 - h3 / 2 + 4).toFixed(1), "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--on-accent)" }, svg).textContent = Math.round(faa * 100) + "%";
            svgEl("text", { x: bx + bw / 2, y: By + 17, "text-anchor": "middle", "font-size": "12", "font-weight": "700" }, svg).textContent = lbl;
          }
          drawStack(268, 46, p2, pq2, q2, t(T.hwEqCol));
          drawStack(334, 46, nAA, nAa, naa, t(T.hwNextCol));

          var statusColor = violKeys.length === 0 ? "var(--good)" : "var(--bad)";
          var statusText = violKeys.length === 0 ? t(T.okTag) : (violKeys.length + " " + t(T.violTag));
          svgEl("text", { x: (bL + bR) / 2, y: H - 10, "text-anchor": "middle", "font-size": "12.5", "font-weight": "800", style: "fill:" + statusColor }, svg).textContent = statusText;

          leg.innerHTML =
            '<li><i style="background:var(--theme-a)"></i>AA (p²)</li>' +
            '<li><i style="background:var(--ahl)"></i>Aa (2pq)</li>' +
            '<li><i style="background:var(--theme-d)"></i>aa (q²)</li>';
        }

        slInp.addEventListener("input", function () {
          s1.p = clamp(parseFloat(slInp.value) || 0.60, 0.05, 0.95);
          drawHw();
        });
        T.conds.forEach(function (c) {
          condBtns[c.key].addEventListener("click", function () {
            s1.viol[c.key] = !s1.viol[c.key];
            drawHw();
          });
        });
        drawHw();
      }

      btnModeSel.addEventListener("click", function () { s1.subMode = "sel"; renderSubMode(); });
      btnModeHw.addEventListener("click", function () { s1.subMode = "hw"; renderSubMode(); });
      renderSubMode();
    }

    setTab(activeTab);

    return function cleanup() {
      dead = true;
      clearTab();
      while (cleanups.length) {
        try { cleanups.pop()(); } catch (e) { /* ignore */ }
      }
    };
  }

  IB.registerWidget("natural-selection", {
    title: L(
      "Natural selection & Hardy–Weinberg equilibrium",
      "自然選択とハーディ＝ワインベルグ平衡",
      "自然選擇與哈代—溫伯格平衡",
      "자연 선택과 하디-바인베르크 평형"
    ),
    mount: mount
  });
})();
