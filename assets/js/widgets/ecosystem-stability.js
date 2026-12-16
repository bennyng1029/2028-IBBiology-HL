/* Widget: ecosystem-stability — IB Biology D4.2 (Stability and change).
   Tab 0 (SL, D4.2.3/D4.2.6/D4.2.8/D4.2.9): 3 interactive ecological models:
     (a) Amazon deforestation tipping point,
     (b) Fertiliser eutrophication, BOD & dissolved O₂ hypoxia,
     (c) Biomagnification (DDT / mercury) & Maximum Sustainable Yield (MSY near ½K).
   Tab 1 (AHL, D4.2.12/D4.2.13/D4.2.15): Primary succession time-course plotting all 5 IB trends
     plus Livestock grazing & Wetland drainage toggles demonstrating arrested plagioclimax. */
(function () {
  "use strict";

  var L = function (en, ja, zh, ko) { return { en: en, ja: ja, zh: zh, ko: ko }; };
  var CSS_ID = "w-ecosystem-stability-css";
  var NS = "http://www.w3.org/2000/svg";

  var CSS = [
    ".w-ecosystem-stability{color:var(--ink);font-size:.94rem;line-height:1.45;max-width:100%;overflow-x:clip}",
    ".w-ecosystem-stability,.w-ecosystem-stability *{box-sizing:border-box}",
    ".w-ecosystem-stability [hidden]{display:none!important}",
    ".w-ecosystem-stability .wl-tabs button{min-height:40px;display:inline-flex;align-items:center;gap:.35rem}",
    ".w-ecosystem-stability .wl-stage{display:grid;gap:.45rem;align-content:start;border-radius:var(--radius);padding:.4rem}",
    ".w-ecosystem-stability .wl-stage svg{display:block;width:100%;height:auto;max-height:var(--stage-max);touch-action:manipulation}",
    ".w-ecosystem-stability .wl-stage svg text{fill:var(--ink);font-family:var(--font-body,system-ui,sans-serif)}",
    ".w-ecosystem-stability .wl-panel{gap:.55rem;align-content:start}",
    ".w-ecosystem-stability .es-lbl{font-family:var(--font-mono);font-size:.74rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--muted)}",
    ".w-ecosystem-stability .es-grid2{display:grid;grid-template-columns:1fr 1fr;gap:.38rem}",
    ".w-ecosystem-stability .es-grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.35rem}",
    ".w-ecosystem-stability .es-btn{font:inherit;font-size:.83rem;font-weight:700;min-height:40px;padding:.35rem .55rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;line-height:1.2;display:inline-flex;align-items:center;justify-content:center;gap:.3rem;text-align:center}",
    ".w-ecosystem-stability .es-btn:hover{background:var(--surface-2);border-color:var(--ink)}",
    ".w-ecosystem-stability .es-btn[aria-pressed='true']{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-ecosystem-stability .es-btn--ahl[aria-pressed='true']{background:var(--ahl);border-color:var(--ahl);color:var(--ahl-ink)}",
    ".w-ecosystem-stability .es-btn--warn[aria-pressed='true']{background:var(--warn);border-color:var(--warn);color:var(--on-accent)}",
    ".w-ecosystem-stability .es-btn:focus-visible,.w-ecosystem-stability input:focus-visible,.w-ecosystem-stability summary:focus-visible,.w-ecosystem-stability .wl-tabs button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
    ".w-ecosystem-stability .es-sl{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.12rem .5rem;align-items:center;padding:.4rem .55rem;border:1px solid var(--line);border-radius:var(--radius);background:var(--surface)}",
    ".w-ecosystem-stability .es-sl label{font-size:.86rem;font-weight:700;color:var(--ink)}",
    ".w-ecosystem-stability .es-sl output{font-family:var(--font-mono);font-variant-numeric:tabular-nums;font-weight:700;color:var(--accent-ink);white-space:nowrap}",
    ".w-ecosystem-stability .es-sl input[type='range']{grid-column:1/-1;width:100%;min-height:40px;margin:0;accent-color:var(--accent);cursor:pointer}",
    ".w-ecosystem-stability .es-kpis{display:grid;grid-template-columns:1fr 1fr;gap:.4rem}",
    ".w-ecosystem-stability .es-kpi{background:var(--surface);border:1px solid var(--line-strong);border-radius:var(--radius);padding:.4rem .55rem;display:grid;gap:.12rem}",
    ".w-ecosystem-stability .es-kpi-k{font-size:.74rem;font-weight:700;color:var(--muted)}",
    ".w-ecosystem-stability .es-kpi-v{font-size:.92rem;font-weight:800;font-variant-numeric:tabular-nums;color:var(--ink)}",
    ".w-ecosystem-stability .es-kpi--good{background:var(--good-soft);border-color:var(--good)}",
    ".w-ecosystem-stability .es-kpi--bad{background:var(--bad-soft);border-color:var(--bad)}",
    ".w-ecosystem-stability .es-kpi--warn{background:var(--warn-soft);border-color:var(--warn)}",
    ".w-ecosystem-stability .es-kpi--good .es-kpi-v{color:var(--good)}",
    ".w-ecosystem-stability .es-kpi--bad .es-kpi-v{color:var(--bad)}",
    ".w-ecosystem-stability .es-kpi--warn .es-kpi-v{color:var(--warn)}",
    ".w-ecosystem-stability .es-card{background:var(--surface-2);border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:var(--radius);padding:.5rem .65rem;font-size:.87rem;line-height:1.45}",
    ".w-ecosystem-stability .es-card--good{background:var(--good-soft);border-left-color:var(--good)}",
    ".w-ecosystem-stability .es-card--warn{background:var(--warn-soft);border-left-color:var(--warn)}",
    ".w-ecosystem-stability .es-card--bad{background:var(--bad-soft);border-left-color:var(--bad)}",
    ".w-ecosystem-stability .es-card p{margin:0}",
    ".w-ecosystem-stability .es-trends{display:grid;gap:.25rem;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:.45rem .55rem}",
    ".w-ecosystem-stability .es-tr-row{display:grid;grid-template-columns:1fr auto;gap:.15rem .5rem;align-items:center;font-size:.8rem;font-weight:600}",
    ".w-ecosystem-stability .es-tr-bar{grid-column:1/-1;height:6px;background:var(--surface-2);border-radius:2px;overflow:hidden}",
    ".w-ecosystem-stability .es-tr-fill{height:100%;border-radius:2px}",
    ".w-ecosystem-stability .es-details{border:1px solid var(--line-strong);border-radius:var(--radius);background:var(--surface)}",
    ".w-ecosystem-stability .es-details>summary{cursor:pointer;font-weight:700;font-size:.86rem;min-height:40px;padding:.35rem .65rem;display:flex;align-items:center;color:var(--accent-ink)}",
    ".w-ecosystem-stability .es-details[open]>summary{border-bottom:1px solid var(--line);background:var(--surface-2)}",
    ".w-ecosystem-stability .es-details-body{padding:.5rem .65rem;font-size:.84rem;color:var(--ink-2);line-height:1.45}",
    ".w-ecosystem-stability .es-details-body p{margin:0}",
    ".w-ecosystem-stability .wl-legend i.es-sw-line{width:1.25rem;height:0;border:0;border-radius:0;border-top:3px solid var(--ink)}",
    ".w-ecosystem-stability .wl-legend i.es-sw-dash{width:1.25rem;height:0;border:0;border-radius:0;border-top:2.5px dashed var(--muted)}",
    ".w-ecosystem-stability .wl-exam{font-size:.85rem;border-radius:var(--radius)}",
    "@media (max-width:460px){.w-ecosystem-stability .es-grid3{grid-template-columns:1fr}.w-ecosystem-stability .es-kpis{grid-template-columns:1fr}}",
    "@media (prefers-reduced-motion:reduce){.w-ecosystem-stability *{transition:none!important;animation:none!important}}"
  ].join("\n");

  var T = {
    tabsAria: L("Ecosystem stability models", "生態系の安定性モデル", "生態系統穩定性模型", "생태계 안정성 모형"),
    tab0: L("Tipping points, BOD & MSY (SL)", "臨界点・富栄養化・生物濃縮・MSY (SL)", "臨界點、富營養化、生物放大與 MSY (SL)", "티핑 포인트·부영양화·생물농축·MSY (SL)"),
    tab1: L("Succession & plagioclimax (AHL)", "一次遷移と偏向極相 (AHL)", "初生演替與偏途頂級 (AHL)", "1차 천이와 편향 극상 (AHL)"),
    examBadge: L("Exam", "試験", "考試", "시험"),
    moreLbl: L("More detail", "くわしく見る", "更多說明", "자세히 보기"),

    /* ---- Tab 0 mode selector ---- */
    slModelLbl: L("Ecological Stability Model", "生態系モデルを選択", "選擇生態模型", "생태 모형 선택"),
    mAmazon: L("(a) Amazon tipping point", "(a) アマゾン転換点", "(a) 亞馬遜臨界點", "(a) 아마존 티핑 포인트"),
    mEutro: L("(b) Eutrophication & BOD", "(b) 富栄養化とBOD", "(b) 富營養化與 BOD", "(b) 부영양화와 BOD"),
    mBioMsy: L("(c) Biomagnification & MSY", "(c) 生物濃縮とMSY", "(c) 生物放大與 MSY", "(c) 생물농축과 MSY"),

    /* ---- Tab 0 (a): Amazon Deforestation Tipping Point ---- */
    defSl: L("Deforestation (%)", "森林伐採率 (%)", "砍伐率 (%)", "삼림 벌채율 (%)"),
    amzRainKpi: L("Regional rainfall", "地域降水量", "區域降雨量", "지역 강수량"),
    amzStateKpi: L("Ecosystem state", "生態系の状態", "生態系統狀態", "생태계 상태"),
    amzRainVal: L("{mm} mm yr⁻¹", "{mm} mm yr⁻¹", "{mm} mm yr⁻¹", "{mm} mm yr⁻¹"),
    amzStStable: L("Rainforest (stable)", "熱帯雨林（安定）", "穩定熱帶雨林", "열대우림 (안정)"),
    amzStRisk: L("Near tipping point!", "転換点付近！", "逼近臨界點！", "티핑 포인트 임박!"),
    amzStSavanna: L("Savanna shift", "サバンナへ不可逆移行", "轉為乾燥稀樹草原", "사바나로 전환"),
    amzTitle: L("Amazon rainfall recycling · {d}% cleared", "アマゾンの水循環 · 伐採率 {d}%", "亞馬遜水分循環 · 已砍伐 {d}%", "아마존 수분 순환 · 벌채율 {d}%"),
    amzTransp: L("Transpiration", "蒸散", "蒸騰作用", "증산"),
    amzRainLbl: L("Recycled rain", "再生降雨", "循環降雨", "재순환 강우"),
    amzThreshLbl: L("Tipping point (~25%)", "臨界点 (~25%)", "臨界點 (~25%)", "티핑 포인트 (~25%)"),
    amzXAxis: L("Deforestation (%)", "森林伐採率 (%)", "森林砍伐率 (%)", "삼림 벌채율 (%)"),
    amzYAxis: L("Rainfall (mm)", "降水量 (mm)", "降雨量 (mm)", "강수량 (mm)"),
    amzLegTree: L("Intact rainforest canopy", "森林樹冠（蒸散）", "完整雨林樹冠", "온전한 우림 수관"),
    amzLegDry: L("Savanna / fire stress", "乾燥・火災リスク", "乾旱／火災風險", "건조·산불 위험"),
    amzMsgOk: L(
      "<strong>Self-sustaining rainforest:</strong> deep-rooted trees recycle ~50% of rain via <strong>transpiration</strong>, cooling the air and keeping regional precipitation high (>1,950 mm yr⁻¹).",
      "<strong>自立的な熱帯雨林：</strong>深い根をもつ樹木が<strong>蒸散 (transpiration)</strong> により降水の約50%を再循環させ、高い降水量 (>1,950 mm yr⁻¹) を維持しています。",
      "<strong>自我維持的雨林：</strong>深根樹木透過<strong>蒸騰作用</strong>循環約一半雨水，維持高區域降雨量（>1,950 mm yr⁻¹）與潮濕微氣候。",
      "<strong>자가 유지 열대우림:</strong> 깊은 뿌리를 가진 나무들이 <strong>증산 작용</strong>으로 강우의 약 50%를 재순환시켜 높은 강수량(>1,950 mm yr⁻¹)을 유지한다."
    ),
    amzMsgRisk: L(
      "<strong>Approaching tipping point (20–25%):</strong> falling transpiration weakens local rain clouds. Further clearing risks triggering self-reinforcing drying and wildfire collapse.",
      "<strong>転換点に接近 (20–25%)：</strong>蒸散の減少で雨雲の形成が弱まっています。これ以上の伐採は乾燥と火災の悪循環を引き起こす恐れがあります。",
      "<strong>逼近臨界點 (20–25%)：</strong>蒸騰作用減弱令降雨減少，若繼續砍伐將觸發乾燥與山火的自我強化崩潰。",
      "<strong>티핑 포인트 근접(20–25%):</strong> 증산 감소로 비구름 형성이 약해졌다. 벌채가 더 진행되면 건조화와 산불의 악순환이 촉발될 수 있다."
    ),
    amzMsgSav: L(
      "<strong>Irreversible tipping point crossed (>25%):</strong> lost transpiration drops rainfall below ~1,500 mm yr⁻¹. Dry seasons and fires lock the biome into open <strong>savanna</strong>—even halting logging now won't easily bring forest back.",
      "<strong>不可逆な転換点を超過 (>25%)：</strong>蒸散低下により降水量が約 1,500 mm yr⁻¹ 未満に急落。乾季の長期化と火災により<strong>サバンナ (savanna)</strong> へ移行し、伐採を止めても元の雨林へ戻りにくくなります。",
      "<strong>跨越不可逆臨界點 (>25%)：</strong>蒸騰劇減使降雨跌破 ~1,500 mm yr⁻¹，乾旱與火災鎖定系統轉為<strong>稀樹草原 (savanna)</strong>，即使停止砍伐亦難以自然恢復雨林。",
      "<strong>비가역적 티핑 포인트 초과(>25%):</strong> 증산 붕괴로 강수량이 ~1,500 mm yr⁻¹ 아래로 떨어지고 건기와 산불이 고착되어 <strong>사바나(savanna)</strong>로 전환된다."
    ),
    amzDet: L(
      "Amazon tipping points show hysteresis: crossing ~20–25% deforestation disrupts atmospheric rivers and evapotranspiration feedback loops, causing a rapid regime shift to degraded grassland/savanna with huge carbon release.",
      "アマゾンの転換点はヒステリシス（履歴現象）を示します。20〜25%の伐採を超えると蒸発散と降雨の正のフィードバックが崩れ、大量の炭素を放出してサバンナへ急速に移行します。",
      "亞馬遜臨界點展現遲滯效應：砍伐率超過 ~20–25% 會瓦解蒸散與區域降雨循環，引發向草原／稀樹草原的急劇狀態轉變並釋放大量碳。",
      "아마존 티핑 포인트는 이력 현상을 보인다. 벌채율이 ~20–25%를 넘으면 증발산과 강수 피드백이 무너져 사바나로 급격히 전환되며 막대한 탄소를 방출한다."
    ),
    amzExam: L(
      "Amazon deforestation is an IB tipping point example: trees generate rainfall by transpiration; past a deforestation threshold, drying & fires cause an irreversible shift to savanna.",
      "アマゾン森林伐採は転換点の典型例：樹木の蒸散が降雨を生むため、閾値を超えると乾燥・火災によりサバンナへ不可逆的に変化する。",
      "亞馬遜砍伐是 IB 臨界點必考例子：森林靠蒸騰作用維持自身降雨，越過砍伐閾值後乾燥與山火導致不可逆轉變為稀樹草原。",
      "아마존 벌채는 IB 티핑 포인트 대표 사례다: 나무의 증산이 강우를 만드므로 임계점을 넘으면 건조화와 산불로 사바나로 비가역적 전환이 일어난다."
    ),

    /* ---- Tab 0 (b): Eutrophication & BOD ---- */
    fertSl: L("Fertiliser runoff (N & P leaching)", "肥料流出量（窒素・リン酸の溶脱）", "化肥徑流（硝酸鹽／磷酸鹽淋溶）", "비료 유출량 (질산염·인산염 용탈)"),
    bodKpi: L("Peak BOD", "最大 BOD", "峰值 BOD", "최대 BOD"),
    o2Kpi: L("Min dissolved O₂", "最低溶存酸素 (O₂)", "最低溶氧量 (O₂)", "최저 용존 산소 (O₂)"),
    euTitle: L("Lake / river cross-section", "湖沼・河川の断面", "湖泊／河流剖面", "호수·하천 단면"),
    euWeekAxis: L("Weeks after leaching (0–8)", "流出後の経過週 (0–8)", "淋溶後週數 (0–8)", "유출 후 경과 주 (0–8)"),
    euYAxis: L("Relative / mg L⁻¹", "相対量 / mg L⁻¹", "相對值 / mg L⁻¹", "상댓값 / mg L⁻¹"),
    euHypoxLbl: L("Hypoxia (<3 mg L⁻¹ O₂)", "貧酸素 (<3 mg L⁻¹)", "缺氧閾值 (<3 mg L⁻¹)", "저산소 (<3 mg L⁻¹)"),
    euLegAlg: L("Algal bloom", "藻類の異常増殖", "藻華生物量", "조류 대발생"),
    euLegBod: L("Bacteria & BOD", "分解細菌・BOD", "分解細菌與 BOD", "분해 세균·BOD"),
    euLegO2: L("Dissolved O₂", "溶存酸素 (O₂)", "溶氧量 (O₂)", "용존 산소 (O₂)"),
    euMsgLow: L(
      "<strong>Healthy oligotrophic water:</strong> low nutrient input prevents dense algal blooms; light reaches submerged plants and dissolved O₂ stays high (>7 mg L⁻¹) to support fish.",
      "<strong>健全な水域：</strong>栄養塩が過剰でないため藻類の異常発生が起きず、水草まで光が届き、高い溶存酸素 (>7 mg L⁻¹) が魚類を支えます。",
      "<strong>健康水體：</strong>營養鹽含量低，不會出現藻華；陽光可透達沉水植物，溶氧量充足（>7 mg L⁻¹）維持魚類生存。",
      "<strong>건강한 수생태계:</strong> 영양염 유입이 적어 녹조가 생기지 않고, 수중 식물까지 빛이 닿으며 용존 산소가 높아(>7 mg L⁻¹) 어류가 잘 산다."
    ),
    euMsgMod: L(
      "<strong>Moderate eutrophication:</strong> excess nitrates/phosphates trigger an <strong>algal bloom</strong> shading deeper plants. Decomposers raise <strong>BOD</strong> and dip dissolved O₂.",
      "<strong>中程度の富栄養化 (eutrophication)：</strong>窒素・リンの流入で<strong>アオコ（藻類ブルーム）</strong>が生じ、水草が枯れます。分解菌の増加で <strong>BOD</strong> が上がり溶存酸素が低下します。",
      "<strong>中度富營養化 (eutrophication)：</strong>過多硝酸鹽／磷酸鹽引發<strong>藻華</strong>遮蔽陽光，分解者增加推高 <strong>BOD</strong> 並使溶氧量下降。",
      "<strong>중등도 부영양화(eutrophication):</strong> 과도한 질산염·인산염으로 <strong>조류 대발생</strong>이 일어나 빛을 가리고, 분해 세균이 늘어 <strong>BOD</strong>가 오르며 산소가 감소한다."
    ),
    euMsgBad: L(
      "<strong>Severe hypoxic dead zone!</strong> Dense algal bloom blocks sunlight; dead algae & plants feed explosive aerobic bacterial respiration, surging <strong>BOD</strong> and crashing dissolved O₂ below 3 mg L⁻¹ (fish die-off).",
      "<strong>深刻な貧酸素デッドゾーン！</strong>大発生した藻類が光を遮り、枯死した藻類と水草を好気性細菌が大量分解するため <strong>BOD</strong> が急上昇し、溶存酸素が 3 mg L⁻¹ 未満に急落して魚が大量死します。",
      "<strong>嚴重缺氧死區！</strong>密集藻華遮斷陽光，死亡藻類與水草引發好氧分解細菌激增，令 <strong>BOD</strong> 飆升、溶氧跌破 3 mg L⁻¹，導致魚類與無脊椎動物窒息死亡。",
      "<strong>심각한 저산소 데드존!</strong> 짙은 조류층이 빛을 차단하고, 죽은 조류·수초를 호기성 세균이 분해하면서 <strong>BOD</strong>가 폭증해 용존 산소가 3 mg L⁻¹ 아래로 급락한다(어류 폐사)."
    ),
    euDet: L(
      "Sequence of eutrophication (D4.2.8): (1) Leaching of NO₃⁻ / PO₄³⁻ fertilisers → (2) Algal bloom blocks light → (3) Submerged macrophytes & bloom algae die → (4) Saprotrophic aerobic bacteria surge → (5) Biochemical oxygen demand (BOD) spikes → (6) Deoxygenation / hypoxia kills aerobic fauna.",
      "富栄養化の順序 (D4.2.8)：①肥料の溶脱 → ②藻類ブルームによる遮光 → ③水草と藻類の枯死 → ④好気性分解者の急増 → ⑤生物化学的酸素要求量 (BOD) の急上昇 → ⑥貧酸素化・魚類の死滅。",
      "富營養化因果鏈 (D4.2.8)：① 氮磷肥淋溶 → ② 藻華遮光 → ③ 水草與藻類死亡 → ④ 好氧分解細菌激增 → ⑤ 生化需氧量 (BOD) 飆升 → ⑥ 水體缺氧令魚類死亡。",
      "부영양화 연쇄 과정(D4.2.8): ① 비료 용탈 → ② 녹조로 빛 차단 → ③ 수초·조류 사멸 → ④ 호기성 분해 세균 급증 → ⑤ 생물학적 산소 요구량(BOD) 급등 → ⑥ 저산소증으로 어류 폐사."
    ),
    euExam: L(
      "In eutrophication, fertilisers do not poison fish directly—aerobic decomposer bacteria respire rapidly while breaking down dead algae/plants, raising BOD and stripping dissolved O₂.",
      "富栄養化で魚が死ぬのは肥料の直接毒性ではなく、枯死した藻類・水草を好気性細菌が分解して酸素を消費し BOD が急上昇するため。",
      "富營養化並非化肥直接毒死魚類，而是好氧細菌分解大量死亡藻類與水草時耗盡溶氧，令 BOD 飆升導致缺氧。",
      "부영양화에서 어류가 죽는 직접 원인은 비료 독성이 아니라, 죽은 조류·수초를 분해하는 호기성 세균의 호흡으로 BOD가 치솟고 용존 산소가 고갈되기 때문이다."
    ),

    /* ---- Tab 0 (c): Biomagnification & MSY ---- */
    subCModeLbl: L("View inside (c)", "(c) の表示切替", "(c) 檢視切換", "(c) 보기 전환"),
    subBioBtn: L("Biomagnification (DDT / Hg)", "生物濃縮 (DDT / 水銀)", "生物放大 (DDT / 汞)", "생물농축 (DDT / 수은)"),
    subMsyBtn: L("MSY Harvest (~½K)", "最大持続収量 (MSY)", "最大可持續產量 (MSY)", "최대 지속 가능 어획량 (MSY)"),
    pollLbl: L("Persistent toxin", "難分解性汚染物質", "持久性污染物", "잔류성 독성 물질"),
    ddtBtn: L("DDT (lipid-soluble)", "DDT（脂溶性）", "DDT（脂溶性）", "DDT (지용성)"),
    hgBtn: L("Mercury (Hg)", "水銀（メチル水銀）", "汞（甲基汞）", "수은 (메틸수은)"),
    loadSl: L("Water pollutant load", "環境中の汚染負荷", "水體污染負荷", "수질 오염 부하"),
    bioKpi1: L("Osprey concentration", "ミサゴ体内の濃度", "鶚體內濃度", "물수리 체내 농도"),
    bioKpi2: L("Trophic magnification", "濃縮倍率 (vs 植物プランクトン)", "營養級放大倍數", "영양 단계 농축 배수"),
    bioTitle: L("Concentration up food chain (ppm)", "食物連鎖での濃度上昇 (ppm)", "食物鏈各級濃度 (ppm)", "먹이 사슬 단계별 농도 (ppm)"),
    trophicNames: [
      L("1. Phytoplankton", "1. 植物プランクトン", "1. 浮游植物", "1. 식물 플랑크톤"),
      L("2. Zooplankton", "2. 動物プランクトン", "2. 浮游動物", "2. 동물 플랑크톤"),
      L("3. Small fish", "3. 小魚", "3. 小魚", "3. 작은 물고기"),
      L("4. Large fish", "4. 大型魚", "4. 大魚", "4. 큰 물고기"),
      L("5. Osprey", "5. ミサゴ (osprey)", "5. 鶚 (osprey)", "5. 물수리 (osprey)")
    ],
    bioMsgDdt: L(
      "<strong>Biomagnification of DDT:</strong> DDT is non-biodegradable and lipid-soluble, so it accumulates in fat tissues. Since ~90% of biomass is respired away per trophic step, toxin concentration climbs steeply to <strong>{top} ppm</strong> in ospreys—causing thin, fragile eggshells.",
      "<strong>DDT の生物濃縮 (biomagnification)：</strong>DDT は分解されにくく脂肪組織に蓄積します。各栄養段階でバイオマスの約90%が呼吸で消費される一方、DDT は体内に残るため、上位捕食者のミサゴでは <strong>{top} ppm</strong> に達し卵殻が薄くなります。",
      "<strong>DDT 的生物放大作用 (biomagnification)：</strong>DDT 難以降解且脂溶性高，儲存在脂肪組織中。每升一營養級約 90% 生物量經呼吸損耗，毒素卻保留下來，令鶚體內濃度飆升至 <strong>{top} ppm</strong>，導致蛋殼變薄易碎。",
      "<strong>DDT 생물농축(biomagnification):</strong> DDT는 분해되지 않고 지방에 축적된다. 영양 단계마다 생물량의 약 90%는 호흡으로 소모되지만 DDT는 남아 물수리 체내 농도가 <strong>{top} ppm</strong>까지 치솟아 알껍데기가 얇아진다."
    ),
    bioMsgHg: L(
      "<strong>Biomagnification of mercury:</strong> bacteria convert inorganic Hg into methylmercury, which binds strongly to muscle proteins. Concentration magnifies up each trophic level to <strong>{top} ppm</strong> in top predators, causing neurological damage.",
      "<strong>水銀 (Hg) の生物濃縮：</strong>微生物が変換したメチル水銀は筋肉タンパク質に強く結合して排出されにくく、食物連鎖の頂点では <strong>{top} ppm</strong> まで濃縮し神経毒性を引き起こします。",
      "<strong>汞 (Hg) 的生物放大作用：</strong>細菌把汞轉化為與肌肉蛋白緊密結合的甲基汞，無法被分解或排出，在頂級捕食者體內累積至 <strong>{top} ppm</strong>，損害神經系統。",
      "<strong>수은(Hg) 생물농축:</strong> 세균이 만든 메틸수은은 근육 단백질에 강하게 결합해 배출되지 않고 먹이 사슬 꼭대기에서 <strong>{top} ppm</strong>까지 농축되어 신경 독성을 일으킨다."
    ),
    bioDet: L(
      "Distinguish bioaccumulation (build-up of a persistent toxin within one organism over its lifetime) from biomagnification (increasing concentration across successive trophic levels from phytoplankton to apex predators like ospreys).",
      "生物蓄積 (bioaccumulation：1個体の生涯を通じた蓄積) と生物濃縮 (biomagnification：栄養段階が上がるごとの濃度上昇) の違いに注意。",
      "區分生物累積 (bioaccumulation：單一個體一生內毒素累積) 與生物放大 (biomagnification：跨越多個營養級濃度逐級劇增)。",
      "생물 축적(bioaccumulation: 한 개체 생애 동안 축적)과 생물 농축(biomagnification: 영양 단계를 올라갈수록 농도가 급증)을 구분하라."
    ),
    bioExam: L(
      "DDT and mercury biomagnify because they are persistent (non-biodegradable), retained in fat/muscle tissues, and concentrated as biomass drops across trophic levels.",
      "DDT や水銀が生物濃縮する理由：分解されにくく体組織に蓄積し、上位ほどバイオマスが減るため濃度が急増する。",
      "DDT 與汞發生生物放大，因它們難以降解、保留在脂肪／組織中，隨生物量沿營養級遞減而大幅濃縮。",
      "DDT와 수은이 생물농축되는 이유: 분해되지 않고 지방·조직에 남으며, 상위 영양 단계로 갈수록 생물량이 줄어 농도가 크게 높아진다."
    ),

    /* MSY sub-view */
    resLbl: L("Harvested resource", "採取する資源", "採收資源", "수확 자원"),
    fishBtn: L("Marine fish (Cod)", "海産魚（タイセイヨウダラ）", "海洋魚類（大西洋鱈）", "해양 어류 (대서양 대구)"),
    plantBtn: L("Terrestrial plant (Timber)", "陸上植物（木材・竹）", "陸生植物（林木／竹）", "육상 식물 (목재·대나무)"),
    harvSl: L("Annual harvest rate (% of MSY)", "年間採取率（MSY比 %）", "年採收率（佔 MSY %）", "연간 수확률 (MSY 대비 %)"),
    msyKpi1: L("Harvest vs MSY", "採取量 vs MSY", "採收量 vs MSY", "수확량 대 MSY"),
    msyKpi2: L("Equilibrium stock (N*)", "平衡個体群サイズ (N*)", "平衡種群量 (N*)", "평형 개체군 크기 (N*)"),
    msyTopTitle: L("Logistic growth: steepest at ½K", "ロジスティック曲線：½K で増加率最大", "邏輯斯諦曲線：½K 處增長率最高", "로지스틱 생장: ½K에서 증가율 최대"),
    msyBotTitle: L("Regeneration rate (dN/dt) vs N", "再生産率 (dN/dt) と資源量 N", "再生速率 (dN/dt) 與種群量 N", "재생률 (dN/dt) 대 개체 수 N"),
    msyMaxLbl: L("MSY = peak at ½K", "MSY = ½K で最大", "MSY = ½K 處達峰", "MSY = ½K 정점"),
    msyHarvLine: L("Harvest = {p}% MSY", "採取率 = MSYの {p}%", "採收率 = {p}% MSY", "수확률 = MSY의 {p}%"),
    msyCollapse: L("Collapse! (>100% MSY)", "資源崩壊！(MSY超過)", "種群崩潰！(超過 MSY)", "고갈 붕괴! (MSY 초과)"),
    msyZeroStock: L("0% (Collapse)", "0%（崩壊）", "0%（崩潰）", "0% (붕괴)"),
    msyMsgUnder: L(
      "<strong>Sustainable under-harvest ({p}% MSY):</strong> harvesting stays below the maximum regeneration rate, so the population stabilises safely above ½K (at {n}% of K).",
      "<strong>持続可能な採取（MSY の {p}%）：</strong>採取率が再生産率を下回るため、資源量は ½K を上回る安全な水準（K の {n}%）で安定します。",
      "<strong>可持續低度採收（MSY 的 {p}%）：</strong>採收低於最大再生速率，種群穩定維持在 ½K 以上的安全水平（K 的 {n}%）。",
      "<strong>지속 가능한 소량 수확(MSY의 {p}%):</strong> 수확률이 최대 재생률보다 낮아 개체군이 ½K 이상의 안전한 수준(K의 {n}%)에서 유지된다."
    ),
    msyMsgOpt: L(
      "<strong>At Maximum Sustainable Yield (~100% MSY):</strong> population is kept near <strong>½K</strong>, where logistic growth rate (dN/dt) is steepest—giving the largest harvest that matches natural regeneration.",
      "<strong>最大持続収量（MSY 付近）：</strong>ロジスティック曲線の傾きが最も急な <strong>½K</strong> 付近に保つことで、自然の再生産率と釣り合う最大の採取量が得られます。",
      "<strong>處於最大可持續產量（約 100% MSY）：</strong>種群維持在邏輯斯諦曲線最陡峭的 <strong>½K</strong> 附近，自然再生速率剛好抵消最大可持續採收量。",
      "<strong>최대 지속 가능 수확량(MSY 약 100%):</strong> 개체군을 로지스틱 생장 곡선의 기울기가 가장 가파른 <strong>½K</strong> 부근으로 유지해 자연 재생과 균형을 이루는 최대 수확을 얻는다."
    ),
    msyMsgOver: L(
      "<strong>Unsustainable overharvest ({p}% MSY)!</strong> Harvest exceeds maximum regeneration rate at every population size, driving the stock into an accelerating spiral toward <strong>collapse</strong>.",
      "<strong>乱獲による崩壊（MSY の {p}%）！</strong>どの資源量でも採取率が自然の再生産率を上回るため、個体数が急減して<strong>枯渇・崩壊</strong>へ向かいます。",
      "<strong>過度採收導致崩潰（MSY 的 {p}%）！</strong>採收率在任何種群大小下均高於自然再生速率，資源量不斷下滑並走向<strong>枯竭崩潰</strong>。",
      "<strong>남획으로 인한 붕괴(MSY의 {p}%)!</strong> 모든 개체군 크기에서 수확률이 자연 재생률을 초과하므로 개체군이 가속적으로 줄어들어 <strong>붕괴</strong>한다."
    ),
    msyDet: L(
      "IB D4.2.6 requires 1 marine fish (e.g. Atlantic cod / Peruvian anchoveta) and 1 terrestrial plant (e.g. sustainably managed timber / bamboo). In practice, managers aim slightly below theoretical ½K MSY to buffer environmental uncertainty.",
      "D4.2.6 の必須例：海産魚 1種（タイセイヨウダラ等）と陸上植物 1種（持続可能に伐採される木材・竹等）。実務では環境変動に備えて理論上の ½K よりやや控えめに設定します。",
      "IB D4.2.6 須掌握 1 種海洋魚類（如大西洋鱈）及 1 種陸生植物（如可持續林木／竹）。實務上常略低於理論 ½K 上限以應對環境波動。",
      "D4.2.6 필수 예시는 해양 어류 1종(대서양 대구 등)과 육상 식물 1종(지속 가능 목재·대나무 등)이다. 실제로는 환경 변동을 고려해 이론적 ½K보다 조금 낮게 잡는다."
    ),
    msyExam: L(
      "Sustainable harvesting requires harvest rate ≤ regeneration rate. Maximum sustainable yield (MSY) occurs near ½ carrying capacity (½K), where population growth rate peaks.",
      "持続可能な採取は「採取率 ≤ 再生産率」が条件。最大持続収量 (MSY) は増加率が最大になる環境収容力の半分 (½K) 付近で得られる。",
      "可持續採收必須符合「採收率 ≤ 再生速率」；最大可持續產量 (MSY) 位於種群增長最快的環境承載力一半 (½K) 附近。",
      "지속 가능한 수확은 수확률 ≤ 재생률일 때 가능하다. 최대 지속 가능 수확량(MSY)은 생장률이 가장 높은 환경 수용력의 절반(½K) 부근에서 나타난다."
    ),

    /* ---- Tab 1: Primary succession & Plagioclimax (AHL) ---- */
    timeSl: L("Succession time", "遷移の時間経過", "演替時間", "천이 경과 시간"),
    yrUnit: L("{y} yr", "{y} 年", "{y} 年", "{y}년"),
    play: L("Play", "再生", "播放", "재생"),
    pause: L("Pause", "停止", "暫停", "일시 정지"),
    reset: L("Year 0", "0年へ", "重設第 0 年", "0년으로"),
    distLbl: L("Human disruption (Plagioclimax)", "人為的攪乱（偏向極相）", "人為干擾（偏途頂級）", "인위적 교란 (편향 극상)"),
    mNat: L("Natural succession", "自然遷移（無攪乱）", "自然演替（無干擾）", "자연 천이 (교란 없음)"),
    mGraze: L("Livestock grazing", "家畜の放牧", "牲畜放牧", "가축 방목"),
    mDrain: L("Wetland drainage", "湿地の排水", "濕地排水", "습지 배수"),
    stageNames: [
      L("Bare rock", "裸地・岩盤", "裸岩", "맨바위 (나지)"),
      L("Pioneer lichens & mosses", "先駆種（地衣類・コケ）", "先鋒地衣與苔蘚", "개척종 (지의류·이끼)"),
      L("Grasses & herbs", "草原（イネ科・草本）", "草本植物", "초본 식물 (풀)"),
      L("Shrubs & young soil", "低木林", "灌木群落", "관목림"),
      L("Pioneer trees (birch/pine)", "先駆高木（カバ・マツ）", "先鋒喬木（樺木／松樹）", "개척 교목 (자작나무·소나무)"),
      L("Climax forest community", "極相林 (climax community)", "頂級森林群落 (climax)", "극상 숲 군집 (climax)")
    ],
    plagGrazeStage: L("Grazed grassland plagioclimax", "放牧草原の偏向極相", "放牧草地偏途頂級", "방목 초지 편향 극상"),
    plagDrainStage: L("Drained heath/pasture plagioclimax", "排水湿地の偏向極相", "排水濕地偏途頂級", "배수 습지 편향 극상"),
    trendNames: [
      { k: "size", lbl: L("Plant size", "植物のサイズ", "植物體型", "식물 크기"), col: "var(--theme-c)" },
      { k: "prod", lbl: L("Primary production", "一次生産量", "初級生產量", "1차 생산량"), col: "var(--theme-d)" },
      { k: "div", lbl: L("Species diversity", "種多様性", "物種多樣性", "종 다양성"), col: "var(--accent)" },
      { k: "web", lbl: L("Food-web complexity", "食物網の複雑さ", "食物網複雜度", "먹이 그물 복잡성"), col: "var(--ahl)" },
      { k: "nut", lbl: L("Nutrient cycling", "栄養塩循環量", "養分循環量", "영양소 순환량"), col: "var(--theme-a)" }
    ],
    sucXAxis: L("Time (years of primary succession)", "遷移年数 (年)", "初生演替時間 (年)", "1차 천이 시간 (년)"),
    sucYAxis: L("Relative index (%)", "相対指標 (%)", "相對指標 (%)", "상대 지수 (%)"),
    sucTitle: L("{stage} · {y} yr", "{stage} · {y} 年", "{stage} · 第 {y} 年", "{stage} · {y}년"),
    plagTag: L("Arrested!", "停止中！", "受阻停滯！", "천이 정지!"),
    msgNat: L(
      "<strong>Primary succession:</strong> abiotic bare rock is weathered by pioneer lichens and mosses, creating soil humus. Progressive species replacement drives steady increases in plant size, production, diversity, food-web complexity and nutrient cycling toward a <strong>climax community</strong>.",
      "<strong>一次遷移 (primary succession)：</strong>裸岩を先駆種の地衣類・コケが風化させて土壌を作ります。生物と非生物環境の相互作用により、植物サイズ・一次生産・種多様性・食物網の複雑さ・栄養塩循環がすべて増加し<strong>極相 (climax)</strong> へ達します。",
      "<strong>初生演替 (primary succession)：</strong>先鋒地衣與苔蘚風化裸岩形成土壤腐殖質，生物與非生物環境相互作用推動植物體型、初級生產量、物種多樣性、食物網複雜度及養分循環持續上升，達致<strong>頂級群落</strong>。",
      "<strong>1차 천이(primary succession):</strong> 개척종인 지의류와 이끼가 맨바위를 풍화시켜 토양 부식질을 만든다. 종 교체가 이어지며 식물 크기, 1차 생산량, 종 다양성, 먹이 그물 복잡성, 영양소 순환이 모두 증가해 <strong>극상 군집</strong>에 이른다."
    ),
    msgGraze: L(
      "<strong>Arrested succession (plagioclimax — livestock grazing):</strong> sheep and cattle continually eat woody shrub and tree seedlings. Succession stalls permanently at open grassland—preventing progression to climax forest even over centuries.",
      "<strong>遷移の停止（偏向極相 plagioclimax — 放牧）：</strong>ウシやヒツジが低木や高木の実生を食べ続けるため、森林への遷移が妨げられ草原の状態で固定されます。",
      "<strong>演替受阻（偏途頂級 plagioclimax — 牲畜放牧）：</strong>牛羊持續啃食灌木及喬木幼苗，令群落長期停留在草地階段，無法演替至頂級森林。",
      "<strong>천이 정지(편향 극상 plagioclimax — 가축 방목):</strong> 소와 양이 관목과 교목의 어린 싹을 계속 뜯어먹어 천이가 초지 단계에서 멈추어 극상 숲으로 진행하지 못한다."
    ),
    msgDrain: L(
      "<strong>Arrested succession (plagioclimax — wetland drainage):</strong> artificial drainage ditches lower the water table, halting natural aquatic/peatland hydrosere succession and locking the site into dry rough pasture/heath.",
      "<strong>遷移の停止（偏向極相 plagioclimax — 湿地排水）：</strong>排水溝によって地下水位が下がり、本来の湿原・泥炭地の遷移が止まって乾燥したヒース・草地に固定されます。",
      "<strong>演替受阻（偏途頂級 plagioclimax — 濕地排水）：</strong>排水溝降低地下水位，阻斷天然水生／泥炭濕地演替，使生態系統停滯在較乾燥的荒原或草地。",
      "<strong>천이 정지(편향 극상 plagioclimax — 습지 배수):</strong> 배수로가 지하수위를 낮추어 자연적인 습지·이탄지 천이를 막고 건조한 황무지·목초지 상태로 고정시킨다."
    ),
    det1: L(
      "Ecosystems show both abiotic triggers (lava flows, retreating glaciers, wildfires) and biotic triggers (pioneer lichens secreting acids to weather rock; N-fixing shrubs enriching soil). Cyclical succession also occurs naturally without human disruption (e.g. canopy gaps or fire cycles).",
      "遷移の引き金には非生物的要因（溶岩流・氷河後退・山火事）と生物的要因（地衣類による岩石風化・窒素固定植物）があります。また樹冠ギャップや火災周期による循環的遷移も存在します。",
      "演替可由非生物觸發（熔岩流、冰川退縮、山火）及生物觸發（地衣風化岩石、固氮灌木肥沃土壤）驅動；亦有週期性演替（林冠空隙、定期火燒循環）。",
      "천이는 비생물적 요인(용암류, 빙하 후퇴, 산불)과 생물적 요인(지의류의 암석 풍화, 질소 고정 관목)으로 시작된다. 숲 틈새나 산불 주기에 의한 순환 천이도 일어난다."
    ),
    exam1: L(
      "Primary succession increases ALL 5 IB trends: plant size, primary production, species diversity, food-web complexity, and nutrient cycling. Livestock grazing & wetland drainage arrest succession into a plagioclimax.",
      "一次遷移では「植物サイズ・一次生産・種多様性・食物網の複雑さ・栄養塩循環」の5つがすべて増加する。放牧と湿地排水は偏向極相 (plagioclimax) を生む IB 必須例。",
      "初生演替會令「植物體型、初級生產量、物種多樣性、食物網複雜度、養分循環」全部 5 項指標上升；放牧與濕地排水是演替受阻（偏途頂級 plagioclimax）的 IB 指定例子。",
      "1차 천이는 식물 크기, 1차 생산량, 종 다양성, 먹이 그물 복잡성, 영양소 순환 5가지를 모두 증가시킨다. 가축 방목과 습지 배수는 편향 극상(plagioclimax)의 필수 사례다."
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

  /* Mathematical models */
  function amazonMetrics(defPct) {
    var d = clamp(defPct, 0, 60);
    /* Smooth bifurcation drop around 25% deforestation */
    var sig = 1 / (1 + Math.exp((d - 25.0) / 2.6));
    var rain = 1120 + 1080 * sig - 3.5 * d;
    var transp = clamp(Math.round(52 * sig * (1 - d / 110)), 8, 55);
    var state = d < 20 ? "stable" : (d <= 25 ? "risk" : "savanna");
    return { rain: Math.round(rain), transp: transp, state: state };
  }

  function eutroPoint(week, runoffPct) {
    var r = clamp(runoffPct, 0, 100) / 100;
    var alg = 8 + 86 * r * Math.exp(-Math.pow((week - 2.3) / 1.45, 2));
    var bod = 1.2 + 12.8 * r * Math.exp(-Math.pow((week - 4.1) / 1.55, 2));
    var o2 = clamp(9.4 - 7.8 * r * Math.exp(-Math.pow((week - 4.5) / 1.65, 2)), 0.7, 9.6);
    return { alg: alg, bod: bod, o2: o2 };
  }

  function successionTrends(yr, mode) {
    var effYr = yr;
    if (mode === "grazing") effYr = Math.min(yr, 72);
    else if (mode === "drainage") effYr = Math.min(yr, 55);
    var u = clamp(effYr / 250, 0, 1);
    return {
      effYr: effYr,
      size: Math.round(95 * Math.pow(u, 1.35)),
      prod: Math.round(8 + 84 * (1 - Math.exp(-3.4 * u)) * (1 - 0.05 * u)),
      div: Math.round(6 + 88 * (1 - Math.exp(-3.0 * u))),
      web: Math.round(4 + 92 * Math.pow(u, 0.92)),
      nut: Math.round(5 + 91 * Math.pow(u, 1.05))
    };
  }

  function mount(el, ctx) {
    if (!document.getElementById(CSS_ID)) {
      var st = document.createElement("style");
      st.id = CSS_ID;
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    if (el.classList && !el.classList.contains("w-ecosystem-stability")) {
      el.classList.add("w-ecosystem-stability");
    }

    var lang = (ctx && ctx.lang) || "en";
    var t = (ctx && typeof ctx.t === "function")
      ? ctx.t
      : function (o) { return o == null ? "" : (typeof o === "string" ? o : (o[lang] || o.en || "")); };

    var uid = "es" + Math.random().toString(36).slice(2, 7);
    var activeTab = (ctx && ctx.options && ctx.options.tab === 1) ? 1 : 0;
    var dead = false;
    var cleanups = [];
    var tabCleanups = [];

    var s0 = {
      model: "amazon", // "amazon" | "eutro" | "bio"
      defor: 18,
      runoff: 70,
      cView: "bio", // "bio" | "msy"
      poll: "ddt", // "ddt" | "hg"
      load: 3,
      res: "fish", // "fish" | "plant"
      harvest: 100
    };
    var s1 = {
      year: 200,
      mode: "natural", // "natural" | "grazing" | "drainage"
      playing: false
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

    /* ==================== TAB 0: TIPPING POINTS, EUTROPHICATION, BIOMAGNIFICATION & MSY ==================== */
    function buildTab0() {
      var svgHost = mkEl("div");
      var leg = mkEl("ul", "wl-legend");
      stage.appendChild(svgHost);
      stage.appendChild(leg);

      panel.appendChild(mkEl("div", "es-lbl", esc(t(T.slModelLbl))));
      var modRow = mkEl("div", "es-grid3");
      modRow.setAttribute("role", "group");
      var modBtns = {};
      [["amazon", T.mAmazon], ["eutro", T.mEutro], ["bio", T.mBioMsy]].forEach(function (p) {
        var b = mkEl("button", "es-btn", esc(t(p[1])));
        b.type = "button";
        modBtns[p[0]] = b;
        modRow.appendChild(b);
      });
      panel.appendChild(modRow);

      var subHost = mkEl("div", "wl-panel");
      panel.appendChild(subHost);

      function renderModel() {
        Object.keys(modBtns).forEach(function (k) {
          modBtns[k].setAttribute("aria-pressed", s0.model === k ? "true" : "false");
        });
        subHost.innerHTML = "";
        if (s0.model === "amazon") buildAmazon();
        else if (s0.model === "eutro") buildEutro();
        else buildBioMsy();
      }

      /* ---- (a) Amazon Tipping Point ---- */
      function buildAmazon() {
        var slBox = mkEl("div", "es-sl");
        var slLbl = mkEl("label", null, esc(t(T.defSl)));
        slLbl.setAttribute("for", uid + "-def");
        var slOut = mkEl("output", null, s0.defor + "%");
        var slInp = document.createElement("input");
        slInp.type = "range";
        slInp.id = uid + "-def";
        slInp.min = "0";
        slInp.max = "60";
        slInp.step = "1";
        slInp.value = String(s0.defor);
        slBox.appendChild(slLbl);
        slBox.appendChild(slOut);
        slBox.appendChild(slInp);
        subHost.appendChild(slBox);

        var kpis = mkEl("div", "es-kpis");
        var kRain = mkEl("div", "es-kpi");
        var kState = mkEl("div", "es-kpi");
        kpis.appendChild(kRain);
        kpis.appendChild(kState);
        subHost.appendChild(kpis);

        var msg = mkEl("div", "es-card");
        msg.setAttribute("aria-live", "polite");
        subHost.appendChild(msg);

        var det = mkEl("details", "es-details");
        det.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><div class='es-details-body'><p>" + esc(t(T.amzDet)) + "</p></div>";
        subHost.appendChild(det);

        var exam = mkEl("p", "wl-exam", "<strong>" + esc(t(T.examBadge)) + ":</strong> " + esc(t(T.amzExam)));
        subHost.appendChild(exam);

        function drawAmz() {
          var m = amazonMetrics(s0.defor);
          slInp.value = String(s0.defor);
          slOut.textContent = s0.defor + "%";

          var cls = m.state === "stable" ? "good" : (m.state === "risk" ? "warn" : "bad");
          kRain.className = "es-kpi es-kpi--" + cls;
          kRain.innerHTML = "<span class='es-kpi-k'>" + esc(t(T.amzRainKpi)) + "</span><span class='es-kpi-v'>" + esc(fmt(t(T.amzRainVal), { mm: m.rain })) + "</span>";
          kState.className = "es-kpi es-kpi--" + cls;
          kState.innerHTML = "<span class='es-kpi-k'>" + esc(t(T.amzStateKpi)) + "</span><span class='es-kpi-v'>" + esc(t(m.state === "stable" ? T.amzStStable : (m.state === "risk" ? T.amzStRisk : T.amzStSavanna))) + "</span>";

          msg.className = "es-card es-card--" + cls;
          msg.innerHTML = "<p>" + t(m.state === "stable" ? T.amzMsgOk : (m.state === "risk" ? T.amzMsgRisk : T.amzMsgSav)) + "</p>";

          svgHost.innerHTML = "";
          var W = 400, H = 278;
          var svg = svgEl("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": t(T.mAmazon) }, svgHost);

          svgEl("text", { x: 10, y: 17, "font-size": "13", "font-weight": "700" }, svg).textContent = fmt(t(T.amzTitle), { d: s0.defor });

          /* Top Scene: Forest + Savanna transition */
          var sceneX = 10, sceneY = 26, sceneW = 380, sceneH = 104;
          svgEl("rect", { x: sceneX, y: sceneY, width: sceneW, height: sceneH, rx: 4, fill: m.state === "savanna" ? "var(--warn-soft)" : "var(--accent-soft)", "fill-opacity": "0.45", stroke: "var(--line-strong)", "stroke-width": "1.2" }, svg);
          /* Ground */
          svgEl("rect", { x: sceneX, y: 112, width: sceneW, height: 18, fill: m.state === "savanna" ? "var(--lvl-4)" : "var(--theme-c-soft)", "fill-opacity": "0.6" }, svg);

          var intactFrac = m.state === "savanna" ? Math.max(0.15, (60 - s0.defor) / 100) : (1 - s0.defor / 100);
          var nTrees = 12;
          var keepTrees = Math.round(intactFrac * nTrees);
          for (var i = 0; i < nTrees; i++) {
            var tx = 26 + i * 31;
            if (i < keepTrees) {
              svgEl("rect", { x: tx - 2.5, y: 92, width: 5, height: 22, fill: "var(--lvl-4)" }, svg);
              svgEl("circle", { cx: tx, cy: 84, r: 12, fill: m.state === "savanna" ? "var(--warn)" : "var(--theme-c)", "fill-opacity": "0.85", stroke: "var(--ink-2)", "stroke-width": "0.8" }, svg);
            } else {
              /* Stumps / dry grass / embers */
              svgEl("rect", { x: tx - 3, y: 106, width: 6, height: 6, fill: "var(--lvl-4)" }, svg);
              svgEl("path", { d: "M" + (tx - 7) + ",112 L" + (tx - 3) + ",103 M" + (tx + 5) + ",112 L" + (tx + 8) + ",104", stroke: "var(--warn)", "stroke-width": "1.6" }, svg);
              if (m.state === "savanna" && i % 2 === 0) {
                svgEl("path", { d: "M" + tx + ",110 Q" + (tx - 5) + ",98 " + tx + ",92 Q" + (tx + 5) + ",98 " + tx + ",110", fill: "var(--bad)", "fill-opacity": "0.85" }, svg);
              }
            }
          }

          /* Transpiration arrows & clouds */
          var nArrows = Math.max(1, Math.round((m.transp / 52) * 5));
          for (var a = 0; a < nArrows; a++) {
            var ax = 48 + a * 38;
            svgEl("path", { d: "M" + ax + ",70 L" + ax + ",50 M" + (ax - 3.5) + ",54 L" + ax + ",49 L" + (ax + 3.5) + ",54", fill: "none", stroke: "var(--accent)", "stroke-width": "1.8" }, svg);
          }
          svgEl("text", { x: 44, y: 42, "font-size": "11.5", "font-weight": "700", style: "fill:var(--accent-ink)" }, svg).textContent = t(T.amzTransp) + " " + m.transp + "%";

          /* Cloud + rainfall arrows */
          var cloudOp = m.state === "savanna" ? "0.35" : "0.95";
          svgEl("ellipse", { cx: 295, cy: 43, rx: 38, ry: 12, fill: "var(--surface)", "fill-opacity": cloudOp, stroke: "var(--line-strong)", "stroke-width": "1.4" }, svg);
          svgEl("text", { x: 295, y: 47, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700" }, svg).textContent = t(T.amzRainLbl);
          if (m.state !== "savanna") {
            [274, 295, 316].forEach(function (rx) {
              svgEl("line", { x1: rx, y1: 56, x2: rx - 4, y2: 72, stroke: "var(--theme-a)", "stroke-width": "1.8", "stroke-dasharray": "3 2" }, svg);
            });
          }

          /* Bottom Chart: Rainfall vs Deforestation % */
          var Lx = 56, Rx = 386, Ty = 148, By = 244;
          var pw = Rx - Lx, ph = By - Ty;
          function gx(d) { return Lx + (d / 60) * pw; }
          function gy(r) { return By - ((r - 800) / 1600) * ph; }

          [1000, 1600, 2200].forEach(function (rv) {
            var yy = gy(rv);
            svgEl("line", { x1: Lx, y1: yy.toFixed(1), x2: Rx, y2: yy.toFixed(1), stroke: "var(--line)", "stroke-width": "1" }, svg);
            svgEl("text", { x: Lx - 6, y: (yy + 4).toFixed(1), "text-anchor": "end", "font-size": "11.5", style: "fill:var(--muted)" }, svg).textContent = String(rv);
          });
          [0, 15, 25, 45, 60].forEach(function (dv) {
            var xx = gx(dv);
            svgEl("text", { x: xx.toFixed(1), y: By + 15, "text-anchor": "middle", "font-size": "11.5", style: "fill:var(--muted)" }, svg).textContent = dv + "%";
          });
          svgEl("line", { x1: Lx, y1: Ty, x2: Lx, y2: By, stroke: "var(--ink)", "stroke-width": "1.5" }, svg);
          svgEl("line", { x1: Lx, y1: By, x2: Rx, y2: By, stroke: "var(--ink)", "stroke-width": "1.5" }, svg);

          /* Tipping threshold at 25% */
          var xTip = gx(25);
          svgEl("rect", { x: xTip.toFixed(1), y: Ty, width: (Rx - xTip).toFixed(1), height: ph, fill: "var(--bad-soft)", "fill-opacity": "0.35" }, svg);
          svgEl("line", { x1: xTip.toFixed(1), y1: Ty, x2: xTip.toFixed(1), y2: By, stroke: "var(--bad)", "stroke-width": "2", "stroke-dasharray": "5 3" }, svg);
          svgEl("text", { x: (xTip + 4).toFixed(1), y: Ty + 13, "font-size": "11.5", "font-weight": "700", style: "fill:var(--bad)" }, svg).textContent = t(T.amzThreshLbl);

          var pts = [];
          for (var dv = 0; dv <= 60; dv += 1) {
            pts.push(gx(dv).toFixed(1) + "," + gy(amazonMetrics(dv).rain).toFixed(1));
          }
          svgEl("polyline", { fill: "none", stroke: "var(--accent)", "stroke-width": "3", points: pts.join(" ") }, svg);

          var px = gx(s0.defor), py = gy(m.rain);
          svgEl("circle", { cx: px.toFixed(1), cy: py.toFixed(1), r: "5", fill: m.state === "savanna" ? "var(--bad)" : "var(--theme-c)", stroke: "var(--surface)", "stroke-width": "1.6" }, svg);

          svgEl("text", { x: (Lx + Rx) / 2, y: H - 4, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700" }, svg).textContent = t(T.amzXAxis);
          svgEl("text", { x: 14, y: (Ty + By) / 2, "text-anchor": "middle", "font-size": "12", "font-weight": "700", transform: "rotate(-90 14 " + ((Ty + By) / 2) + ")" }, svg).textContent = t(T.amzYAxis);

          leg.innerHTML =
            '<li><i style="background:var(--theme-c)"></i>' + esc(t(T.amzLegTree)) + '</li>' +
            '<li><i style="background:var(--bad)"></i>' + esc(t(T.amzLegDry)) + '</li>';
        }

        slInp.addEventListener("input", function () { s0.defor = clamp(parseInt(slInp.value, 10) || 0, 0, 60); drawAmz(); });
        drawAmz();
      }

      /* ---- (b) Fertiliser Eutrophication & BOD ---- */
      function buildEutro() {
        var slBox = mkEl("div", "es-sl");
        var slLbl = mkEl("label", null, esc(t(T.fertSl)));
        slLbl.setAttribute("for", uid + "-fert");
        var slOut = mkEl("output", null, s0.runoff + "%");
        var slInp = document.createElement("input");
        slInp.type = "range";
        slInp.id = uid + "-fert";
        slInp.min = "0";
        slInp.max = "100";
        slInp.step = "5";
        slInp.value = String(s0.runoff);
        slBox.appendChild(slLbl);
        slBox.appendChild(slOut);
        slBox.appendChild(slInp);
        subHost.appendChild(slBox);

        var kpis = mkEl("div", "es-kpis");
        var kBod = mkEl("div", "es-kpi");
        var kO2 = mkEl("div", "es-kpi");
        kpis.appendChild(kBod);
        kpis.appendChild(kO2);
        subHost.appendChild(kpis);

        var msg = mkEl("div", "es-card");
        msg.setAttribute("aria-live", "polite");
        subHost.appendChild(msg);

        var det = mkEl("details", "es-details");
        det.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><div class='es-details-body'><p>" + esc(t(T.euDet)) + "</p></div>";
        subHost.appendChild(det);

        var exam = mkEl("p", "wl-exam", "<strong>" + esc(t(T.examBadge)) + ":</strong> " + esc(t(T.euExam)));
        subHost.appendChild(exam);

        function drawEutro() {
          var r = s0.runoff;
          slInp.value = String(r);
          slOut.textContent = r + "%";

          var maxBod = 0, minO2 = 10;
          for (var w = 0; w <= 8; w += 0.25) {
            var pt = eutroPoint(w, r);
            if (pt.bod > maxBod) maxBod = pt.bod;
            if (pt.o2 < minO2) minO2 = pt.o2;
          }

          var cls = minO2 >= 5.5 ? "good" : (minO2 >= 3.0 ? "warn" : "bad");
          kBod.className = "es-kpi es-kpi--" + cls;
          kBod.innerHTML = "<span class='es-kpi-k'>" + esc(t(T.bodKpi)) + "</span><span class='es-kpi-v'>" + maxBod.toFixed(1) + " mg L⁻¹</span>";
          kO2.className = "es-kpi es-kpi--" + cls;
          kO2.innerHTML = "<span class='es-kpi-k'>" + esc(t(T.o2Kpi)) + "</span><span class='es-kpi-v'>" + minO2.toFixed(1) + " mg L⁻¹</span>";

          msg.className = "es-card es-card--" + cls;
          msg.innerHTML = "<p>" + t(minO2 >= 5.5 ? T.euMsgLow : (minO2 >= 3.0 ? T.euMsgMod : T.euMsgBad)) + "</p>";

          svgHost.innerHTML = "";
          var W = 400, H = 278;
          var svg = svgEl("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": t(T.mEutro) }, svgHost);

          svgEl("text", { x: 10, y: 17, "font-size": "13", "font-weight": "700" }, svg).textContent = t(T.euTitle);

          /* Water body cross-section */
          svgEl("rect", { x: 10, y: 24, width: 380, height: 84, rx: 4, fill: "var(--accent-soft)", "fill-opacity": "0.65", stroke: "var(--line-strong)", "stroke-width": "1.2" }, svg);
          /* Surface algal scum proportional to runoff */
          var algThick = 2 + (r / 100) * 14;
          svgEl("rect", { x: 10, y: 24, width: 380, height: algThick.toFixed(1), fill: "var(--theme-c)", "fill-opacity": (0.25 + 0.65 * (r / 100)).toFixed(2) }, svg);

          /* Light penetration rays */
          var rayDepth = 100 - (r / 100) * 65;
          [70, 140, 210].forEach(function (lx) {
            svgEl("line", { x1: lx, y1: 26, x2: lx + 8, y2: rayDepth.toFixed(1), stroke: "var(--warn)", "stroke-width": "1.6", "stroke-dasharray": "3 3", "stroke-opacity": (1 - 0.6 * (r / 100)).toFixed(2) }, svg);
          });

          /* Submerged macrophytes */
          [55, 115, 175].forEach(function (mx) {
            svgEl("path", { d: "M" + mx + ",108 Q" + (mx - 6) + ",90 " + (mx + 2) + ",74", fill: "none", stroke: r > 55 ? "var(--muted)" : "var(--theme-c)", "stroke-width": "2.4" }, svg);
          });

          /* Fish icons (alive vs hypoxic dead belly-up) */
          var deadFish = minO2 < 3.0;
          [[275, 68], [335, 84]].forEach(function (fp) {
            var fg = svgEl("g", { transform: "translate(" + fp[0] + "," + fp[1] + ")" + (deadFish ? " scale(1,-1)" : "") }, svg);
            svgEl("polygon", { points: "-13,0 -21,-6 -21,6", fill: deadFish ? "var(--bad)" : "var(--accent)" }, fg);
            svgEl("ellipse", { cx: "0", cy: "0", rx: "13", ry: "5.5", fill: deadFish ? "var(--bad-soft)" : "var(--surface)", stroke: deadFish ? "var(--bad)" : "var(--accent)", "stroke-width": "1.5" }, fg);
            if (deadFish) {
              svgEl("path", { d: "M6,-2 L10,2 M10,-2 L6,2", stroke: "var(--bad)", "stroke-width": "1.4" }, fg);
            } else {
              svgEl("circle", { cx: "8", cy: "-1", r: "1.4", fill: "var(--ink)" }, fg);
            }
          });

          /* Bottom Chart: Weeks 0..8 */
          var Lx = 50, Rx = 386, Ty = 128, By = 244;
          var pw = Rx - Lx, ph = By - Ty;
          function wx(w) { return Lx + (w / 8) * pw; }
          function wyPct(p) { return By - (clamp(p, 0, 100) / 100) * ph; }
          function wyMg(mg) { return By - (clamp(mg, 0, 15) / 15) * ph; }

          [0, 5, 10, 15].forEach(function (mg) {
            var yy = wyMg(mg);
            svgEl("line", { x1: Lx, y1: yy.toFixed(1), x2: Rx, y2: yy.toFixed(1), stroke: "var(--line)", "stroke-width": "1" }, svg);
            svgEl("text", { x: Lx - 6, y: (yy + 4).toFixed(1), "text-anchor": "end", "font-size": "11.5", style: "fill:var(--muted)" }, svg).textContent = String(mg);
          });
          [0, 2, 4, 6, 8].forEach(function (wv) {
            var xx = wx(wv);
            svgEl("text", { x: xx.toFixed(1), y: By + 15, "text-anchor": "middle", "font-size": "11.5", style: "fill:var(--muted)" }, svg).textContent = String(wv);
          });

          /* Hypoxia threshold line at 3 mg/L */
          var yHyp = wyMg(3.0);
          svgEl("rect", { x: Lx, y: yHyp.toFixed(1), width: pw, height: (By - yHyp).toFixed(1), fill: "var(--bad-soft)", "fill-opacity": "0.4" }, svg);
          svgEl("line", { x1: Lx, y1: yHyp.toFixed(1), x2: Rx, y2: yHyp.toFixed(1), stroke: "var(--bad)", "stroke-width": "1.6", "stroke-dasharray": "5 3" }, svg);
          svgEl("text", { x: Rx - 3, y: (yHyp - 4).toFixed(1), "text-anchor": "end", "font-size": "11.5", "font-weight": "700", style: "fill:var(--bad)" }, svg).textContent = t(T.euHypoxLbl);

          svgEl("line", { x1: Lx, y1: Ty, x2: Lx, y2: By, stroke: "var(--ink)", "stroke-width": "1.5" }, svg);
          svgEl("line", { x1: Lx, y1: By, x2: Rx, y2: By, stroke: "var(--ink)", "stroke-width": "1.5" }, svg);

          var algPts = [], bodPts = [], o2Pts = [];
          for (var w = 0; w <= 8.01; w += 0.2) {
            var p = eutroPoint(w, r);
            var xx = wx(w).toFixed(1);
            algPts.push(xx + "," + wyPct(p.alg).toFixed(1));
            bodPts.push(xx + "," + wyMg(p.bod).toFixed(1));
            o2Pts.push(xx + "," + wyMg(p.o2).toFixed(1));
          }
          svgEl("polyline", { fill: "none", stroke: "var(--theme-c)", "stroke-width": "2.6", points: algPts.join(" ") }, svg);
          svgEl("polyline", { fill: "none", stroke: "var(--warn)", "stroke-width": "2.4", "stroke-dasharray": "5 3", points: bodPts.join(" ") }, svg);
          svgEl("polyline", { fill: "none", stroke: "var(--theme-a)", "stroke-width": "3", points: o2Pts.join(" ") }, svg);

          svgEl("text", { x: (Lx + Rx) / 2, y: H - 4, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700" }, svg).textContent = t(T.euWeekAxis);
          svgEl("text", { x: 14, y: (Ty + By) / 2, "text-anchor": "middle", "font-size": "12", "font-weight": "700", transform: "rotate(-90 14 " + ((Ty + By) / 2) + ")" }, svg).textContent = t(T.euYAxis);

          leg.innerHTML =
            '<li><i class="es-sw-line" style="border-top-color:var(--theme-c)"></i>' + esc(t(T.euLegAlg)) + '</li>' +
            '<li><i class="es-sw-dash" style="border-top-color:var(--warn)"></i>' + esc(t(T.euLegBod)) + '</li>' +
            '<li><i class="es-sw-line" style="border-top-color:var(--theme-a)"></i>' + esc(t(T.euLegO2)) + '</li>';
        }

        slInp.addEventListener("input", function () { s0.runoff = clamp(parseInt(slInp.value, 10) || 0, 0, 100); drawEutro(); });
        drawEutro();
      }

      /* ---- (c) Biomagnification & MSY ---- */
      function buildBioMsy() {
        subHost.appendChild(mkEl("div", "es-lbl", esc(t(T.subCModeLbl))));
        var viewRow = mkEl("div", "es-grid2");
        viewRow.setAttribute("role", "group");
        var btnBio = mkEl("button", "es-btn", esc(t(T.subBioBtn)));
        btnBio.type = "button";
        var btnMsy = mkEl("button", "es-btn", esc(t(T.subMsyBtn)));
        btnMsy.type = "button";
        viewRow.appendChild(btnBio);
        viewRow.appendChild(btnMsy);
        subHost.appendChild(viewRow);

        var cBody = mkEl("div", "wl-panel");
        subHost.appendChild(cBody);

        function renderC() {
          btnBio.setAttribute("aria-pressed", s0.cView === "bio" ? "true" : "false");
          btnMsy.setAttribute("aria-pressed", s0.cView === "msy" ? "true" : "false");
          cBody.innerHTML = "";
          if (s0.cView === "bio") buildBio();
          else buildMsy();
        }

        function buildBio() {
          var pRow = mkEl("div", "es-grid2");
          pRow.setAttribute("role", "group");
          var bDdt = mkEl("button", "es-btn", esc(t(T.ddtBtn)));
          bDdt.type = "button";
          var bHg = mkEl("button", "es-btn", esc(t(T.hgBtn)));
          bHg.type = "button";
          pRow.appendChild(bDdt);
          pRow.appendChild(bHg);
          cBody.appendChild(pRow);

          var slBox = mkEl("div", "es-sl");
          var slLbl = mkEl("label", null, esc(t(T.loadSl)));
          slLbl.setAttribute("for", uid + "-load");
          var slOut = mkEl("output", null, s0.load + "×");
          var slInp = document.createElement("input");
          slInp.type = "range";
          slInp.id = uid + "-load";
          slInp.min = "1";
          slInp.max = "5";
          slInp.step = "1";
          slInp.value = String(s0.load);
          slBox.appendChild(slLbl);
          slBox.appendChild(slOut);
          slBox.appendChild(slInp);
          cBody.appendChild(slBox);

          var kpis = mkEl("div", "es-kpis");
          var k1 = mkEl("div", "es-kpi es-kpi--bad");
          var k2 = mkEl("div", "es-kpi es-kpi--warn");
          kpis.appendChild(k1);
          kpis.appendChild(k2);
          cBody.appendChild(kpis);

          var msg = mkEl("div", "es-card es-card--bad");
          msg.setAttribute("aria-live", "polite");
          cBody.appendChild(msg);

          var det = mkEl("details", "es-details");
          det.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><div class='es-details-body'><p>" + esc(t(T.bioDet)) + "</p></div>";
          cBody.appendChild(det);

          var exam = mkEl("p", "wl-exam", "<strong>" + esc(t(T.examBadge)) + ":</strong> " + esc(t(T.bioExam)));
          cBody.appendChild(exam);

          function drawBio() {
            bDdt.setAttribute("aria-pressed", s0.poll === "ddt" ? "true" : "false");
            bHg.setAttribute("aria-pressed", s0.poll === "hg" ? "true" : "false");
            slInp.value = String(s0.load);
            slOut.textContent = s0.load + "×";

            var base = s0.poll === "ddt" ? [0.015, 0.08, 0.45, 2.2, 11.5] : [0.008, 0.04, 0.25, 1.3, 6.2];
            var vals = base.map(function (v) { return +(v * s0.load).toFixed(3); });
            var mag = Math.round(vals[4] / vals[0]);

            k1.innerHTML = "<span class='es-kpi-k'>" + esc(t(T.bioKpi1)) + "</span><span class='es-kpi-v'>" + vals[4].toFixed(1) + " ppm</span>";
            k2.innerHTML = "<span class='es-kpi-k'>" + esc(t(T.bioKpi2)) + "</span><span class='es-kpi-v'>×" + mag + "</span>";
            msg.innerHTML = "<p>" + fmt(t(s0.poll === "ddt" ? T.bioMsgDdt : T.bioMsgHg), { top: vals[4].toFixed(1) }) + "</p>";

            svgHost.innerHTML = "";
            var W = 400, H = 278;
            var svg = svgEl("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": t(T.subBioBtn) }, svgHost);

            svgEl("text", { x: 10, y: 18, "font-size": "13.5", "font-weight": "700" }, svg).textContent = t(T.bioTitle);

            var maxVal = (s0.poll === "ddt" ? 11.5 : 6.2) * 5;
            var barL = 142, barMaxW = 180;
            var colors = ["var(--theme-c)", "var(--accent)", "var(--theme-a)", "var(--warn)", "var(--bad)"];

            /* Draw 5 horizontal bars bottom-up (phytoplankton bottom -> osprey top) */
            for (var i = 0; i < 5; i++) {
              var rowIdx = 4 - i;
              var y = 34 + i * 44;
              var v = vals[rowIdx];
              var bw = Math.max(8, (v / maxVal) * barMaxW);
              svgEl("text", { x: barL - 8, y: y + 20, "text-anchor": "end", "font-size": "12", "font-weight": "700" }, svg).textContent = t(T.trophicNames[rowIdx]);
              svgEl("rect", { x: barL, y: y + 5, width: barMaxW, height: 22, rx: 3, fill: "var(--surface-2)", stroke: "var(--line)", "stroke-width": "1" }, svg);
              svgEl("rect", { x: barL, y: y + 5, width: bw.toFixed(1), height: 22, rx: 3, fill: colors[rowIdx], "fill-opacity": "0.88" }, svg);
              var lblTxt = v >= 1 ? v.toFixed(1) + " ppm" : v.toFixed(3) + " ppm";
              svgEl("text", { x: barL + barMaxW + 6, y: y + 20, "font-size": "12", "font-weight": "800", style: "fill:" + (rowIdx === 4 ? "var(--bad)" : "var(--ink)") }, svg).textContent = lblTxt;
            }
            /* Upward biomagnification arrow on far left */
            svgEl("line", { x1: 14, y1: 230, x2: 14, y2: 46, stroke: "var(--bad)", "stroke-width": "2.2" }, svg);
            svgEl("polygon", { points: "14,38 9,48 19,48", fill: "var(--bad)" }, svg);
            svgEl("text", { x: 10, y: 266, "font-size": "11.5", style: "fill:var(--muted)" }, svg).textContent = "×" + mag + " (" + vals[0].toFixed(3) + " → " + vals[4].toFixed(1) + " ppm)";

            leg.innerHTML =
              '<li><i style="background:var(--theme-c)"></i>' + esc(t(T.trophicNames[0])) + '</li>' +
              '<li><i style="background:var(--bad)"></i>' + esc(t(T.trophicNames[4])) + '</li>';
          }

          bDdt.addEventListener("click", function () { s0.poll = "ddt"; drawBio(); });
          bHg.addEventListener("click", function () { s0.poll = "hg"; drawBio(); });
          slInp.addEventListener("input", function () { s0.load = clamp(parseInt(slInp.value, 10) || 1, 1, 5); drawBio(); });
          drawBio();
        }

        function buildMsy() {
          var rRow = mkEl("div", "es-grid2");
          rRow.setAttribute("role", "group");
          var bFish = mkEl("button", "es-btn", esc(t(T.fishBtn)));
          bFish.type = "button";
          var bPlant = mkEl("button", "es-btn", esc(t(T.plantBtn)));
          bPlant.type = "button";
          rRow.appendChild(bFish);
          rRow.appendChild(bPlant);
          cBody.appendChild(rRow);

          var slBox = mkEl("div", "es-sl");
          var slLbl = mkEl("label", null, esc(t(T.harvSl)));
          slLbl.setAttribute("for", uid + "-harv");
          var slOut = mkEl("output", null, s0.harvest + "%");
          var slInp = document.createElement("input");
          slInp.type = "range";
          slInp.id = uid + "-harv";
          slInp.min = "0";
          slInp.max = "140";
          slInp.step = "5";
          slInp.value = String(s0.harvest);
          slBox.appendChild(slLbl);
          slBox.appendChild(slOut);
          slBox.appendChild(slInp);
          cBody.appendChild(slBox);

          var kpis = mkEl("div", "es-kpis");
          var k1 = mkEl("div", "es-kpi");
          var k2 = mkEl("div", "es-kpi");
          kpis.appendChild(k1);
          kpis.appendChild(k2);
          cBody.appendChild(kpis);

          var msg = mkEl("div", "es-card");
          msg.setAttribute("aria-live", "polite");
          cBody.appendChild(msg);

          var det = mkEl("details", "es-details");
          det.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><div class='es-details-body'><p>" + esc(t(T.msyDet)) + "</p></div>";
          cBody.appendChild(det);

          var exam = mkEl("p", "wl-exam", "<strong>" + esc(t(T.examBadge)) + ":</strong> " + esc(t(T.msyExam)));
          cBody.appendChild(exam);

          function drawMsy() {
            bFish.setAttribute("aria-pressed", s0.res === "fish" ? "true" : "false");
            bPlant.setAttribute("aria-pressed", s0.res === "plant" ? "true" : "false");
            slInp.value = String(s0.harvest);
            slOut.textContent = s0.harvest + "%";

            var hRatio = s0.harvest / 100;
            var over = hRatio > 1.0;
            var eqFrac = over ? 0 : (0.5 + 0.5 * Math.sqrt(Math.max(0, 1 - hRatio)));
            var eqPct = Math.round(eqFrac * 100);
            var cls = over ? "bad" : (s0.harvest >= 85 ? "good" : "warn");

            k1.className = "es-kpi es-kpi--" + cls;
            k1.innerHTML = "<span class='es-kpi-k'>" + esc(t(T.msyKpi1)) + "</span><span class='es-kpi-v'>" + s0.harvest + "% MSY</span>";
            k2.className = "es-kpi es-kpi--" + cls;
            k2.innerHTML = "<span class='es-kpi-k'>" + esc(t(T.msyKpi2)) + "</span><span class='es-kpi-v'>" + (over ? esc(t(T.msyZeroStock)) : eqPct + "% K") + "</span>";

            msg.className = "es-card es-card--" + cls;
            msg.innerHTML = "<p>" + fmt(t(over ? T.msyMsgOver : (s0.harvest >= 85 ? T.msyMsgOpt : T.msyMsgUnder)), { p: s0.harvest, n: eqPct }) + "</p>";

            svgHost.innerHTML = "";
            var W = 400, H = 278;
            var svg = svgEl("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": t(T.subMsyBtn) }, svgHost);

            /* Top panel: Logistic curve showing ½K inflection */
            var Lx = 50, Rx = 386, tT = 24, tB = 114;
            var pw = Rx - Lx, ph1 = tB - tT;
            svgEl("text", { x: Lx, y: 16, "font-size": "12.5", "font-weight": "700" }, svg).textContent = t(T.msyTopTitle);
            svgEl("line", { x1: Lx, y1: tT, x2: Lx, y2: tB, stroke: "var(--ink)", "stroke-width": "1.4" }, svg);
            svgEl("line", { x1: Lx, y1: tB, x2: Rx, y2: tB, stroke: "var(--ink)", "stroke-width": "1.4" }, svg);

            var yK = tT + 8, yHalf = (yK + tB) / 2;
            svgEl("line", { x1: Lx, y1: yK, x2: Rx, y2: yK, stroke: "var(--muted)", "stroke-width": "1.2", "stroke-dasharray": "4 3" }, svg);
            svgEl("text", { x: Lx - 4, y: yK + 4, "text-anchor": "end", "font-size": "11.5", style: "fill:var(--muted)" }, svg).textContent = "K";
            svgEl("line", { x1: Lx, y1: yHalf, x2: Rx, y2: yHalf, stroke: "var(--good)", "stroke-width": "1.3", "stroke-dasharray": "4 3" }, svg);
            svgEl("text", { x: Lx - 4, y: yHalf + 4, "text-anchor": "end", "font-size": "11.5", "font-weight": "700", style: "fill:var(--good)" }, svg).textContent = "½K";

            var logPts = [];
            for (var i = 0; i <= 40; i++) {
              var tv = i / 40;
              var nv = 1 / (1 + Math.exp(-8 * (tv - 0.5)));
              var px = Lx + tv * pw;
              var py = tB - nv * (tB - yK);
              logPts.push(px.toFixed(1) + "," + py.toFixed(1));
            }
            svgEl("polyline", { fill: "none", stroke: "var(--theme-c)", "stroke-width": "2.8", points: logPts.join(" ") }, svg);
            svgEl("circle", { cx: (Lx + pw / 2).toFixed(1), cy: yHalf.toFixed(1), r: "4.5", fill: "var(--good)", stroke: "var(--surface)", "stroke-width": "1.5" }, svg);

            /* Bottom panel: Surplus regeneration parabola dN/dt vs N */
            var bT = 152, bB = 250, ph2 = bB - bT;
            svgEl("text", { x: Lx, y: 138, "font-size": "12.5", "font-weight": "700" }, svg).textContent = t(T.msyBotTitle);
            svgEl("line", { x1: Lx, y1: bT, x2: Lx, y2: bB, stroke: "var(--ink)", "stroke-width": "1.4" }, svg);
            svgEl("line", { x1: Lx, y1: bB, x2: Rx, y2: bB, stroke: "var(--ink)", "stroke-width": "1.4" }, svg);

            var parPts = [];
            for (var j = 0; j <= 40; j++) {
              var nf = j / 40;
              var rate = 4 * nf * (1 - nf); // peak 1.0 at nf = 0.5
              var px2 = Lx + nf * pw;
              var py2 = bB - rate * (ph2 * 0.58);
              parPts.push(px2.toFixed(1) + "," + py2.toFixed(1));
            }
            svgEl("polyline", { fill: "none", stroke: "var(--theme-c)", "stroke-width": "2.8", points: parPts.join(" ") }, svg);

            var peakY = bB - (ph2 * 0.58);
            /* Harvest horizontal line */
            var harvY = bB - hRatio * (ph2 * 0.58);
            svgEl("line", { x1: Lx + pw / 2, y1: peakY, x2: Lx + pw / 2, y2: bB, stroke: "var(--good)", "stroke-width": "1.2", "stroke-dasharray": "3 3" }, svg);
            var peakLblY = Math.abs(harvY - peakY) < 16 ? peakY + 14 : peakY - 6;
            svgEl("text", { x: Lx + pw / 2, y: peakLblY.toFixed(1), "text-anchor": "middle", "font-size": "11", "font-weight": "700", style: "fill:var(--good)" }, svg).textContent = t(T.msyMaxLbl);

            var hCol = over ? "var(--bad)" : "var(--accent)";
            svgEl("line", { x1: Lx, y1: harvY.toFixed(1), x2: Rx, y2: harvY.toFixed(1), stroke: hCol, "stroke-width": "2.4", "stroke-dasharray": over ? "6 3" : "none" }, svg);
            svgEl("text", { x: Rx - 2, y: (harvY - 5).toFixed(1), "text-anchor": "end", "font-size": "11", "font-weight": "700", style: "fill:" + hCol }, svg).textContent = over ? t(T.msyCollapse) : fmt(t(T.msyHarvLine), { p: s0.harvest });

            if (!over) {
              var eqX = Lx + eqFrac * pw;
              svgEl("circle", { cx: eqX.toFixed(1), cy: harvY.toFixed(1), r: "4.5", fill: "var(--accent)", stroke: "var(--surface)", "stroke-width": "1.5" }, svg);
            }

            ["0", "½K", "K"].forEach(function (lbl, idx) {
              svgEl("text", { x: (Lx + idx * 0.5 * pw).toFixed(1), y: bB + 15, "text-anchor": "middle", "font-size": "11.5", style: "fill:var(--muted)" }, svg).textContent = lbl;
            });

            leg.innerHTML =
              '<li><i class="es-sw-line" style="border-top-color:var(--theme-c)"></i>' + esc(t(T.msyBotTitle)) + '</li>' +
              '<li><i class="es-sw-line" style="border-top-color:' + hCol + '"></i>' + esc(fmt(t(T.msyHarvLine), { p: s0.harvest })) + '</li>';
          }

          bFish.addEventListener("click", function () { s0.res = "fish"; drawMsy(); });
          bPlant.addEventListener("click", function () { s0.res = "plant"; drawMsy(); });
          slInp.addEventListener("input", function () { s0.harvest = clamp(parseInt(slInp.value, 10) || 0, 0, 140); drawMsy(); });
          drawMsy();
        }

        btnBio.addEventListener("click", function () { s0.cView = "bio"; renderC(); });
        btnMsy.addEventListener("click", function () { s0.cView = "msy"; renderC(); });
        renderC();
      }

      modBtns.amazon.addEventListener("click", function () { s0.model = "amazon"; renderModel(); });
      modBtns.eutro.addEventListener("click", function () { s0.model = "eutro"; renderModel(); });
      modBtns.bio.addEventListener("click", function () { s0.model = "bio"; renderModel(); });
      renderModel();
    }

    /* ==================== TAB 1: PRIMARY SUCCESSION & ARRESTED PLAGIOCLIMAX ==================== */
    function buildTab1() {
      var svgHost = mkEl("div");
      var leg = mkEl("ul", "wl-legend");
      stage.appendChild(svgHost);
      stage.appendChild(leg);

      var slBox = mkEl("div", "es-sl");
      var slLbl = mkEl("label", null, esc(t(T.timeSl)));
      slLbl.setAttribute("for", uid + "-yr");
      var slOut = mkEl("output", null, fmt(t(T.yrUnit), { y: s1.year }));
      var slInp = document.createElement("input");
      slInp.type = "range";
      slInp.id = uid + "-yr";
      slInp.min = "0";
      slInp.max = "250";
      slInp.step = "5";
      slInp.value = String(s1.year);
      slBox.appendChild(slLbl);
      slBox.appendChild(slOut);
      slBox.appendChild(slInp);
      panel.appendChild(slBox);

      var playRow = mkEl("div", "es-grid2");
      var btnPlay = mkEl("button", "es-btn");
      btnPlay.type = "button";
      var btnReset = mkEl("button", "es-btn", "↺ " + esc(t(T.reset)));
      btnReset.type = "button";
      playRow.appendChild(btnPlay);
      playRow.appendChild(btnReset);
      panel.appendChild(playRow);

      panel.appendChild(mkEl("div", "es-lbl", esc(t(T.distLbl))));
      var distRow = mkEl("div", "es-grid3");
      distRow.setAttribute("role", "group");
      var distBtns = {};
      [["natural", T.mNat], ["grazing", T.mGraze], ["drainage", T.mDrain]].forEach(function (p) {
        var b = mkEl("button", p[0] === "natural" ? "es-btn es-btn--ahl" : "es-btn es-btn--warn", esc(t(p[1])));
        b.type = "button";
        distBtns[p[0]] = b;
        distRow.appendChild(b);
      });
      panel.appendChild(distRow);

      var trendsBox = mkEl("div", "es-trends");
      panel.appendChild(trendsBox);

      var msg = mkEl("div", "es-card");
      msg.setAttribute("aria-live", "polite");
      panel.appendChild(msg);

      var det = mkEl("details", "es-details");
      det.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><div class='es-details-body'><p>" + esc(t(T.det1)) + "</p></div>";
      panel.appendChild(det);

      var exam = mkEl("p", "wl-exam", "<strong>" + esc(t(T.examBadge)) + ":</strong> " + esc(t(T.exam1)));
      panel.appendChild(exam);

      var raf = 0, lastTs = 0, vis = true, io = null, accSec = 0;
      function syncPlayBtn() {
        btnPlay.innerHTML = s1.playing ? ("⏸ " + esc(t(T.pause))) : ("▶ " + esc(t(T.play)));
        btnPlay.setAttribute("aria-pressed", s1.playing ? "true" : "false");
      }

      function renderTab1() {
        Object.keys(distBtns).forEach(function (k) {
          distBtns[k].setAttribute("aria-pressed", s1.mode === k ? "true" : "false");
        });
        slInp.value = String(s1.year);
        slOut.textContent = fmt(t(T.yrUnit), { y: s1.year });
        syncPlayBtn();

        var tr = successionTrends(s1.year, s1.mode);
        var stIdx = tr.effYr < 15 ? 0 : (tr.effYr < 50 ? 1 : (tr.effYr < 95 ? 2 : (tr.effYr < 145 ? 3 : (tr.effYr < 200 ? 4 : 5))));
        var stageLabel = t(T.stageNames[stIdx]);
        var arrested = (s1.mode === "grazing" && s1.year > 72) || (s1.mode === "drainage" && s1.year > 55);
        if (s1.mode === "grazing" && s1.year >= 50) stageLabel = t(T.plagGrazeStage);
        else if (s1.mode === "drainage" && s1.year >= 45) stageLabel = t(T.plagDrainStage);

        /* 5 IB trend bars in panel */
        trendsBox.innerHTML = "";
        T.trendNames.forEach(function (item) {
          var v = tr[item.k];
          var row = mkEl("div", "es-tr-row");
          row.innerHTML = "<span>" + esc(t(item.lbl)) + "</span><span class='mono'>" + v + "%</span>" +
            "<div class='es-tr-bar'><div class='es-tr-fill' style='width:" + v + "%;background:" + item.col + "'></div></div>";
          trendsBox.appendChild(row);
        });

        msg.className = "es-card " + (s1.mode === "natural" ? "es-card--good" : "es-card--warn");
        msg.innerHTML = "<p>" + t(s1.mode === "natural" ? T.msgNat : (s1.mode === "grazing" ? T.msgGraze : T.msgDrain)) + "</p>";

        /* SVG: Top = Landscape transect; Bottom = 5 IB trend lines */
        svgHost.innerHTML = "";
        var W = 400, H = 286;
        var svg = svgEl("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": t(T.tab1) }, svgHost);

        svgEl("text", { x: 10, y: 17, "font-size": "13", "font-weight": "700" }, svg).textContent = fmt(t(T.sucTitle), { stage: stageLabel, y: s1.year });
        if (arrested) {
          svgEl("text", { x: 390, y: 17, "text-anchor": "end", "font-size": "12", "font-weight": "800", style: "fill:var(--warn)" }, svg).textContent = t(T.plagTag);
        }

        /* Landscape backdrop */
        svgEl("rect", { x: 10, y: 24, width: 380, height: 108, rx: 4, fill: "var(--accent-soft)", "fill-opacity": "0.35", stroke: "var(--line-strong)", "stroke-width": "1.2" }, svg);
        /* Bedrock */
        svgEl("rect", { x: 10, y: 112, width: 380, height: 20, fill: "var(--line-strong)", "fill-opacity": "0.5" }, svg);
        /* Soil layer thickens with effYr */
        var soilH = (tr.effYr / 250) * 14;
        if (soilH > 0.5) {
          svgEl("rect", { x: 10, y: (112 - soilH).toFixed(1), width: 380, height: soilH.toFixed(1), fill: "var(--lvl-4)", "fill-opacity": "0.75" }, svg);
        }
        var groundY = 112 - soilH;

        /* Flora by seral progress */
        if (tr.effYr >= 10) {
          for (var lx = 28; lx < 370; lx += 44) {
            svgEl("ellipse", { cx: lx, cy: groundY.toFixed(1), rx: 9, ry: 3, fill: "var(--warn)", "fill-opacity": "0.7" }, svg);
          }
        }
        if (tr.effYr >= 40) {
          for (var gx = 20; gx < 375; gx += 22) {
            svgEl("path", { d: "M" + gx + "," + groundY.toFixed(1) + " L" + (gx - 3) + "," + (groundY - 12).toFixed(1) + " M" + gx + "," + groundY.toFixed(1) + " L" + (gx + 3) + "," + (groundY - 13).toFixed(1), stroke: s1.mode === "drainage" ? "var(--warn)" : "var(--theme-c)", "stroke-width": "1.8" }, svg);
          }
        }
        if (tr.effYr >= 80 && s1.mode === "natural") {
          for (var sx = 45; sx < 365; sx += 52) {
            svgEl("circle", { cx: sx, cy: (groundY - 14).toFixed(1), r: 12, fill: "var(--theme-c)", "fill-opacity": "0.65", stroke: "var(--ink-2)", "stroke-width": "0.8" }, svg);
          }
        }
        if (tr.effYr >= 130 && s1.mode === "natural") {
          for (var px = 65; px < 355; px += 76) {
            svgEl("rect", { x: px - 2.5, y: (groundY - 36).toFixed(1), width: 5, height: 36, fill: "var(--lvl-4)" }, svg);
            svgEl("polygon", { points: px + "," + (groundY - 62).toFixed(1) + " " + (px - 16) + "," + (groundY - 26).toFixed(1) + " " + (px + 16) + "," + (groundY - 26).toFixed(1), fill: "var(--theme-c)", "fill-opacity": "0.85" }, svg);
          }
        }
        if (tr.effYr >= 185 && s1.mode === "natural") {
          [98, 200, 302].forEach(function (cx) {
            svgEl("rect", { x: cx - 4, y: (groundY - 46).toFixed(1), width: 8, height: 46, fill: "var(--lvl-4)" }, svg);
            svgEl("circle", { cx: cx, cy: (groundY - 56).toFixed(1), r: 24, fill: "var(--theme-c)", "fill-opacity": "0.9", stroke: "var(--ink-2)", "stroke-width": "1" }, svg);
          });
        }

        /* Grazing sheep or drainage ditch indicator */
        if (s1.mode === "grazing") {
          [110, 260].forEach(function (sx) {
            svgEl("ellipse", { cx: sx, cy: (groundY - 9).toFixed(1), rx: 11, ry: 7, fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "1.3" }, svg);
            svgEl("circle", { cx: sx + 10, cy: (groundY - 12).toFixed(1), r: 4, fill: "var(--ink-2)" }, svg);
          });
        } else if (s1.mode === "drainage") {
          svgEl("polygon", { points: "170," + groundY.toFixed(1) + " 182,126 218,126 230," + groundY.toFixed(1), fill: "var(--bg)", stroke: "var(--warn)", "stroke-width": "1.8" }, svg);
          svgEl("rect", { x: 184, y: 119, width: 32, height: 7, fill: "var(--accent-soft)" }, svg);
        }

        /* Bottom Plot: 5 IB trends over 0..250 yr */
        var Lx = 56, Rx = 386, Ty = 148, By = 248;
        var pw = Rx - Lx, ph = By - Ty;
        function tx(y) { return Lx + (y / 250) * pw; }
        function ty(p) { return By - (p / 100) * ph; }

        [0, 50, 100].forEach(function (pv) {
          var yy = ty(pv);
          svgEl("line", { x1: Lx, y1: yy.toFixed(1), x2: Rx, y2: yy.toFixed(1), stroke: "var(--line)", "stroke-width": "1" }, svg);
          svgEl("text", { x: Lx - 6, y: (yy + 4).toFixed(1), "text-anchor": "end", "font-size": "11.5", style: "fill:var(--muted)" }, svg).textContent = pv + "%";
        });
        [0, 50, 100, 150, 200, 250].forEach(function (yv) {
          var xx = tx(yv);
          svgEl("text", { x: xx.toFixed(1), y: By + 15, "text-anchor": "middle", "font-size": "11.5", style: "fill:var(--muted)" }, svg).textContent = String(yv);
        });
        svgEl("line", { x1: Lx, y1: Ty, x2: Lx, y2: By, stroke: "var(--ink)", "stroke-width": "1.5" }, svg);
        svgEl("line", { x1: Lx, y1: By, x2: Rx, y2: By, stroke: "var(--ink)", "stroke-width": "1.5" }, svg);

        /* Plot all 5 trend lines */
        T.trendNames.forEach(function (item) {
          var pts = [];
          for (var y = 0; y <= 250; y += 10) {
            var val = successionTrends(y, s1.mode)[item.k];
            pts.push(tx(y).toFixed(1) + "," + ty(val).toFixed(1));
          }
          svgEl("polyline", { fill: "none", stroke: item.col, "stroke-width": "2.2", points: pts.join(" ") }, svg);
        });

        /* Current year cursor */
        var cx = tx(s1.year);
        svgEl("line", { x1: cx.toFixed(1), y1: Ty, x2: cx.toFixed(1), y2: By, stroke: "var(--ink)", "stroke-width": "1.6", "stroke-dasharray": "4 3" }, svg);

        svgEl("text", { x: (Lx + Rx) / 2, y: H - 4, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700" }, svg).textContent = t(T.sucXAxis);
        svgEl("text", { x: 12, y: (Ty + By) / 2, "text-anchor": "middle", "font-size": "11", "font-weight": "700", transform: "rotate(-90 12 " + ((Ty + By) / 2) + ")" }, svg).textContent = t(T.sucYAxis);

        leg.innerHTML = T.trendNames.map(function (item) {
          return '<li><i class="es-sw-line" style="border-top-color:' + item.col + '"></i>' + esc(t(item.lbl)) + '</li>';
        }).join("");
      }

      function stopAnim() {
        s1.playing = false;
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        syncPlayBtn();
      }
      function tick(ts) {
        raf = 0;
        if (dead || activeTab !== 1 || !s1.playing || !vis) return;
        var dt = lastTs ? Math.min(0.1, (ts - lastTs) / 1000) : 0;
        lastTs = ts;
        accSec += dt;
        if (accSec >= 0.12) {
          accSec = 0;
          if (s1.year < 250) {
            s1.year = Math.min(250, s1.year + 5);
            renderTab1();
          } else {
            stopAnim();
            return;
          }
        }
        raf = requestAnimationFrame(tick);
      }
      function startAnim() {
        if (s1.year >= 250) s1.year = 0;
        s1.playing = true;
        accSec = 0;
        lastTs = 0;
        renderTab1();
        if (vis && !raf) raf = requestAnimationFrame(tick);
      }

      if (typeof IntersectionObserver !== "undefined") {
        io = new IntersectionObserver(function (entries) {
          vis = entries[0] && entries[0].isIntersecting;
          if (vis && s1.playing && !raf) {
            lastTs = 0;
            raf = requestAnimationFrame(tick);
          }
        }, { threshold: 0.05 });
        io.observe(el);
      }

      distBtns.natural.addEventListener("click", function () { s1.mode = "natural"; renderTab1(); });
      distBtns.grazing.addEventListener("click", function () { s1.mode = "grazing"; renderTab1(); });
      distBtns.drainage.addEventListener("click", function () { s1.mode = "drainage"; renderTab1(); });
      slInp.addEventListener("input", function () {
        stopAnim();
        s1.year = clamp(parseInt(slInp.value, 10) || 0, 0, 250);
        renderTab1();
      });
      btnPlay.addEventListener("click", function () {
        if (s1.playing) stopAnim();
        else startAnim();
      });
      btnReset.addEventListener("click", function () {
        stopAnim();
        s1.year = 0;
        renderTab1();
      });

      tabCleanups.push(function () {
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        if (io) { io.disconnect(); io = null; }
      });

      if (reduced()) s1.playing = false;
      renderTab1();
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

  IB.registerWidget("ecosystem-stability", {
    title: L(
      "Ecosystem stability, tipping points & succession",
      "生態系の安定性・臨界点・一次遷移",
      "生態系統穩定性、臨界點與演替",
      "생태계 안정성, 티핑 포인트 및 천이"
    ),
    mount: mount
  });
})();
