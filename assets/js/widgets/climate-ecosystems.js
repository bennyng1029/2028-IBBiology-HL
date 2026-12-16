/* Widget: climate-ecosystems — IB Biology D4.3 (Climate change).
   Tab 0 (SL, D4.3.2–D4.3.4, D4.3.6–D4.3.7):
     (a) 5 Global warming positive feedback loops & boreal forest sink → source tipping point,
     (b) Polar habitat ice loss (Arctic walrus sea ice vs Antarctic emperor penguin landfast ice)
         + Tropical montane "escalator to extinction" upslope range shifts,
     (c) Coral reef bleaching & ocean acidification (CO₂ + sea temp sliders).
   Tab 1 (AHL, D4.3.9–D4.3.12):
     (a) Phenological trophic mismatch (Arctic mouse-ear chickweed & reindeer OR Great tit & caterpillars),
     (b) Spruce bark beetle annual generations (1 → 2+ cycles/year),
     (c) Tawny owl evolution in Finland (declining snow depth 1960–2020 → rising brown morph). */
(function () {
  "use strict";

  var L = function (en, ja, zh, ko) { return { en: en, ja: ja, zh: zh, ko: ko }; };
  var CSS_ID = "w-climate-ecosystems-css";
  var NS = "http://www.w3.org/2000/svg";

  var CSS = [
    ".w-climate-ecosystems{color:var(--ink);font-size:.94rem;line-height:1.45;max-width:100%;overflow-x:clip}",
    ".w-climate-ecosystems,.w-climate-ecosystems *{box-sizing:border-box}",
    ".w-climate-ecosystems [hidden]{display:none!important}",
    ".w-climate-ecosystems .wl-tabs button{min-height:40px;display:inline-flex;align-items:center;gap:.35rem}",
    ".w-climate-ecosystems .wl-stage{display:grid;gap:.45rem;align-content:start;border-radius:var(--radius);padding:.4rem}",
    ".w-climate-ecosystems .wl-stage svg{display:block;width:100%;height:auto;max-height:var(--stage-max);touch-action:manipulation}",
    ".w-climate-ecosystems .wl-stage svg text{fill:var(--ink);font-family:var(--font-body,system-ui,sans-serif)}",
    ".w-climate-ecosystems .wl-panel{gap:.55rem;align-content:start}",
    ".w-climate-ecosystems .ce-lbl{font-family:var(--font-mono);font-size:.74rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--muted)}",
    ".w-climate-ecosystems .ce-grid2{display:grid;grid-template-columns:1fr 1fr;gap:.38rem}",
    ".w-climate-ecosystems .ce-grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.35rem}",
    ".w-climate-ecosystems .ce-btn{font:inherit;font-size:.82rem;font-weight:700;min-height:40px;padding:.35rem .5rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;line-height:1.2;display:inline-flex;align-items:center;justify-content:center;gap:.28rem;text-align:center}",
    ".w-climate-ecosystems .ce-btn:hover{background:var(--surface-2);border-color:var(--ink)}",
    ".w-climate-ecosystems .ce-btn[aria-pressed='true']{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-climate-ecosystems .ce-btn--ahl[aria-pressed='true']{background:var(--ahl);border-color:var(--ahl);color:var(--ahl-ink)}",
    ".w-climate-ecosystems .ce-btn:focus-visible,.w-climate-ecosystems input:focus-visible,.w-climate-ecosystems summary:focus-visible,.w-climate-ecosystems .wl-tabs button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
    ".w-climate-ecosystems .ce-sl{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.12rem .5rem;align-items:center;padding:.4rem .55rem;border:1px solid var(--line);border-radius:var(--radius);background:var(--surface)}",
    ".w-climate-ecosystems .ce-sl label{font-size:.85rem;font-weight:700;color:var(--ink)}",
    ".w-climate-ecosystems .ce-sl output{font-family:var(--font-mono);font-variant-numeric:tabular-nums;font-weight:700;color:var(--accent-ink);white-space:nowrap}",
    ".w-climate-ecosystems .ce-sl input[type='range']{grid-column:1/-1;width:100%;min-height:40px;margin:0;accent-color:var(--accent);cursor:pointer}",
    ".w-climate-ecosystems .ce-kpis{display:grid;grid-template-columns:1fr 1fr;gap:.4rem}",
    ".w-climate-ecosystems .ce-kpi{background:var(--surface);border:1px solid var(--line-strong);border-radius:var(--radius);padding:.4rem .55rem;display:grid;gap:.12rem}",
    ".w-climate-ecosystems .ce-kpi-k{font-size:.73rem;font-weight:700;color:var(--muted)}",
    ".w-climate-ecosystems .ce-kpi-v{font-size:.9rem;font-weight:800;font-variant-numeric:tabular-nums;color:var(--ink)}",
    ".w-climate-ecosystems .ce-kpi--good{background:var(--good-soft);border-color:var(--good)}",
    ".w-climate-ecosystems .ce-kpi--bad{background:var(--bad-soft);border-color:var(--bad)}",
    ".w-climate-ecosystems .ce-kpi--warn{background:var(--warn-soft);border-color:var(--warn)}",
    ".w-climate-ecosystems .ce-kpi--good .ce-kpi-v{color:var(--good)}",
    ".w-climate-ecosystems .ce-kpi--bad .ce-kpi-v{color:var(--bad)}",
    ".w-climate-ecosystems .ce-kpi--warn .ce-kpi-v{color:var(--warn)}",
    ".w-climate-ecosystems .ce-loops{display:flex;flex-wrap:wrap;gap:.3rem}",
    ".w-climate-ecosystems .ce-chip{font:inherit;font-size:.78rem;font-weight:700;min-height:40px;padding:.25rem .55rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;flex:1 1 auto;text-align:center}",
    ".w-climate-ecosystems .ce-chip[aria-pressed='true']{background:var(--theme-d-soft);border-color:var(--theme-d);color:var(--ink)}",
    ".w-climate-ecosystems .ce-card{background:var(--surface-2);border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:var(--radius);padding:.5rem .65rem;font-size:.87rem;line-height:1.45}",
    ".w-climate-ecosystems .ce-card--good{background:var(--good-soft);border-left-color:var(--good)}",
    ".w-climate-ecosystems .ce-card--warn{background:var(--warn-soft);border-left-color:var(--warn)}",
    ".w-climate-ecosystems .ce-card--bad{background:var(--bad-soft);border-left-color:var(--bad)}",
    ".w-climate-ecosystems .ce-card p{margin:0}",
    ".w-climate-ecosystems .ce-details{border:1px solid var(--line-strong);border-radius:var(--radius);background:var(--surface)}",
    ".w-climate-ecosystems .ce-details>summary{cursor:pointer;font-weight:700;font-size:.86rem;min-height:40px;padding:.35rem .65rem;display:flex;align-items:center;color:var(--accent-ink)}",
    ".w-climate-ecosystems .ce-details[open]>summary{border-bottom:1px solid var(--line);background:var(--surface-2)}",
    ".w-climate-ecosystems .ce-details-body{padding:.5rem .65rem;font-size:.84rem;color:var(--ink-2);line-height:1.45}",
    ".w-climate-ecosystems .ce-details-body p{margin:0}",
    ".w-climate-ecosystems .wl-legend i.ce-sw-line{width:1.25rem;height:0;border:0;border-radius:0;border-top:3px solid var(--ink)}",
    ".w-climate-ecosystems .wl-legend i.ce-sw-dash{width:1.25rem;height:0;border:0;border-radius:0;border-top:2.5px dashed var(--muted)}",
    ".w-climate-ecosystems .wl-exam{font-size:.85rem;border-radius:var(--radius)}",
    "@media (max-width:460px){.w-climate-ecosystems .ce-grid3{grid-template-columns:1fr}.w-climate-ecosystems .ce-kpis{grid-template-columns:1fr}}",
    "@media (prefers-reduced-motion:reduce){.w-climate-ecosystems *{transition:none!important;animation:none!important}}"
  ].join("\n");

  var T = {
    tabsAria: L("Climate change impacts modes", "気候変動の影響モード", "氣候變化影響模式", "기후 변화 영향 모드"),
    tab0: L("Feedbacks, ice & reefs (SL)", "正のフィードバック・氷・サンゴ (SL)", "正反饋、極冰與珊瑚礁 (SL)", "양성 피드백·극지 빙하·산호 (SL)"),
    tab1: L("Phenology, beetles & owls (AHL)", "生物季節・キクイムシ・フクロウ (AHL)", "物候錯配、樹皮甲蟲與灰林鴞 (AHL)", "계절 불일치·나무좀·올빼미 (AHL)"),
    examBadge: L("Exam", "試験", "考試", "시험"),
    moreLbl: L("More detail", "くわしく見る", "更多說明", "자세히 보기"),

    /* ---- Tab 0 mode selector ---- */
    slModeLbl: L("Climate System Module", "気候システムモジュール", "氣候系統模組", "기후 계통 모듈"),
    mFeed: L("(a) Feedbacks & boreal", "(a) 正のフィードバック・北方林", "(a) 正反饋與北方林", "(a) 피드백과 아한대림"),
    mPolar: L("(b) Polar ice & montane", "(b) 極地の氷と高山帯移動", "(b) 極地冰層與山地遷移", "(b) 극지 빙하와 고산 이동"),
    mCoral: L("(c) Coral & acidification", "(c) サンゴ白化と海洋酸性化", "(c) 珊瑚白化與海洋酸化", "(c) 산호 백화와 해양 산성화"),

    /* ---- Tab 0 (a): Feedbacks & Boreal Tipping Point ---- */
    tempSl: L("Global warming (+ΔT °C)", "地球温暖化 (+ΔT °C)", "全球升溫 (+ΔT °C)", "지구 온난화 (+ΔT °C)"),
    loopLbl: L("5 Positive feedback loops (inspect)", "5つの正のフィードバック（選択）", "5 項正反饋循環（點選檢視）", "5가지 양성 피드백 고리 (선택)"),
    loops: [
      { k: "albedo", short: L("1. Ice–albedo", "1. 氷アルベド", "1. 冰—反照率", "1. 빙하 알베도"),
        msg: L("<strong>Ice–albedo feedback:</strong> melting bright snow & ice exposes darker ocean/land (lower albedo), absorbing more solar energy and accelerating warming.", "<strong>氷アルベドフィードバック：</strong>白い雪氷が融けると暗い海面や地面が露出し（アルベド低下）、太陽光を多く吸収して温暖化が加速します。", "<strong>冰—反照率正反饋：</strong>白色冰雪融化露出深色海面與陸地（反照率下降），吸收更多太陽輻射並加劇升溫。", "<strong>빙하-알베도 피드백:</strong> 흰 눈과 얼음이 녹아 어두운 바다와 땅이 드러나면(알베도 감소) 태양 복사를 더 많이 흡수해 온난화가 가속된다.") },
      { k: "perma", short: L("2. Permafrost", "2. 永久凍土", "2. 永久凍土", "2. 영구 동토"),
        msg: L("<strong>Permafrost thaw:</strong> warming thaws Arctic permafrost, letting microbes decompose ancient peat and release potent <strong>CH₄</strong> and <strong>CO₂</strong>.", "<strong>永久凍土の融解：</strong>北極域の凍土が融けると微生物が古い有機物を分解し、強い温室効果ガスである <strong>CH₄</strong> と <strong>CO₂</strong> を放出します。", "<strong>永久凍土融化：</strong>凍土解凍使微生物分解古有機碳，釋放強效溫室氣體 <strong>CH₄</strong> 與 <strong>CO₂</strong>。", "<strong>영구 동토 융해:</strong> 영구 동토가 녹으면 미생물이 오래된 유기물을 분해하여 강력한 온실 기체인 <strong>CH₄</strong>과 <strong>CO₂</strong>를 방출한다.") },
      { k: "boreal", short: L("3. Boreal fires", "3. 北方林火災", "3. 北方林野火", "3. 아한대림 산불"),
        msg: L("<strong>Boreal forest tipping point (D4.3.3):</strong> heat, drought, bark beetles & megafires shift taiga from a net <strong>carbon sink</strong> into a net <strong>carbon source</strong>.", "<strong>北方林（タイガ）の転換点 (D4.3.3)：</strong>乾燥・高温・森林火災・害虫の大発生により、炭素吸収源 (sink) から放出源 (source) へ逆転します。", "<strong>北方森林臨界點 (D4.3.3)：</strong>高溫乾旱、甲蟲蟲害及大型野火把北方針葉林由淨<strong>碳匯</strong>翻轉為淨<strong>碳源</strong>。", "<strong>아한대림(타이가) 티핑 포인트(D4.3.3):</strong> 가뭄, 고온, 딱정벌레 피해와 대형 산불로 인해 탄소 흡수원에서 순 <strong>탄소 배출원</strong>으로 뒤바뀐다.") },
      { k: "ocean", short: L("4. Ocean CO₂", "4. 海洋 CO₂", "4. 海洋釋放 CO₂", "4. 해양 CO₂ 방출"),
        msg: L("<strong>Warmer ocean outgassing:</strong> CO₂ gas solubility drops as sea surface warms, so oceans absorb less CO₂ and return more to the atmosphere.", "<strong>海洋からの CO₂ 放出：</strong>海水温が上がると気体の溶解度が下がり、海が吸収できる CO₂ が減って大気へ戻りやすくなります。", "<strong>暖海水釋放 CO₂：</strong>海溫上升降低 CO₂ 溶解度，令海洋吸收減少並將更多 CO₂ 釋回大氣。", "<strong>따뜻한 바다의 CO₂ 방출:</strong> 해수 온도가 오르면 기체 용해도가 낮아져 바다가 CO₂를 덜 흡수하고 대기로 더 많이 방출한다.") },
      { k: "vapour", short: L("5. Water vapour", "5. 水蒸気", "5. 水蒸氣", "5. 수증기"),
        msg: L("<strong>Water vapour feedback:</strong> warmer air holds more water vapour (~7% per °C). Since H₂O vapour is a strong greenhouse gas, warming amplifies further.", "<strong>水蒸気フィードバック：</strong>暖かい空気ほど多くの水蒸気（1 °C あたり約7%増）を含み、水蒸気自体が強力な温室効果ガスのため温暖化が増幅されます。", "<strong>水蒸氣正反饋：</strong>暖空氣可容納更多水蒸氣（每升 1 °C 約多 7%），而水蒸氣本身是強溫室氣體，進一步放大升溫。", "<strong>수증기 피드백:</strong> 따뜻한 공기는 수증기를 더 많이 머금는다(1 °C당 약 7%). 수증기 자체가 강력한 온실 기체이므로 온난화가 증폭된다.") }
    ],
    fbCenter: L("Warming (+{t}°C)", "温暖化 (+{t}°C)", "升溫 (+{t}°C)", "온난화 (+{t}°C)"),
    borealGaugeLbl: L("Boreal forest net carbon flux", "北方林（タイガ）の正味炭素収支", "北方針葉林淨碳通量", "아한대림 순 탄소 플럭스"),
    sinkLbl: L("Net Sink", "吸収源 (Sink)", "淨碳匯 (Sink)", "순 흡수원"),
    sourceLbl: L("Net Source!", "放出源 (Source)!", "淨碳源 (Source)!", "순 배출원!"),
    fbKpi1: L("Amplification index", "フィードバック増幅", "反饋放大倍數", "피드백 증폭 지수"),
    fbKpi2: L("Boreal taiga state", "北方林の状態", "北方針葉林狀態", "아한대림 상태"),
    fbDet: L(
      "Positive feedback amplifies the initial warming perturbation. Boreal forests (taiga) store vast carbon in cold soils and peat; crossing ~+2.0 °C accelerates wildfire combustion and decomposition past photosynthetic uptake.",
      "正のフィードバックは初期の温暖化をさらに強めます。北方林は冷涼な土壌や泥炭に大量の炭素を蓄えていますが、約 +2.0 °C を超えると火災と分解が光合成による吸収を上回ります。",
      "正反饋會放大最初的升溫擾動。北方林在寒冷土壤和泥炭中儲存巨量碳，一旦升溫超過約 +2.0 °C，野火燃燒與分解呼吸便超越光合吸收。",
      "양성 피드백은 초기 온난화를 증폭시킨다. 아한대림은 차가운 토양과 이탄에 막대한 탄소를 저장하지만 약 +2.0 °C를 넘으면 산불과 분해가 광합성 흡수를 앞지른다."
    ),
    fbExam: L(
      "List all 5 IB warming positive feedbacks: (1) ice–albedo loss, (2) permafrost CH₄/CO₂, (3) wildfires (boreal sink→source tipping point), (4) warmer ocean CO₂ outgassing, (5) water vapour.",
      "5つの正のフィードバックを暗記：①氷アルベド低下、②永久凍土から CH₄/CO₂、③山火事（北方林の吸収源→放出源転換点）、④暖海からの CO₂ 放出、⑤水蒸気増加。",
      "熟記 5 項 IB 正反饋：① 冰反照率下降、② 凍土釋放 CH₄/CO₂、③ 山火（北方林碳匯轉碳源臨界點）、④ 暖海釋氣、⑤ 水蒸氣增多。",
      "5가지 온난화 양성 피드백: ① 빙하 알베도 감소, ② 영구 동토 CH₄/CO₂ 방출, ③ 산불(아한대림 흡수원→배출원 티핑 포인트), ④ 따뜻한 바다의 CO₂ 방출, ⑤ 수증기 증가."
    ),

    /* ---- Tab 0 (b): Polar Ice & Tropical Montane ---- */
    polFocusLbl: L("Polar case study", "極地の事例を選択", "極地實例選擇", "극지 사례 선택"),
    walrusBtn: L("Arctic walrus (sea ice)", "北極セイウチ（海氷）", "北極海象（海冰）", "북극 바다코끼리 (해빙)"),
    penguinBtn: L("Emperor penguin (landfast)", "コウテイペンギン（定着氷）", "皇帝企鵝（陸連冰）", "황제펭귄 (정착빙)"),
    polIceKpi: L("Critical ice cover", "必要な氷の残存率", "關鍵冰層覆蓋率", "핵심 얼음 유지율"),
    montKpi: L("Montane zone left", "高山帯の残存割合", "熱帶山地棲息地剩餘", "열대 고산 서식지 잔존"),
    polTitle: L("Polar ice loss", "極地の氷の減少", "極地冰層消退", "극지 빙하 감소"),
    montTitle: L("Montane upslope shift", "高山帯の上方移動", "山地向上遷移", "고산지대 상향 이동"),
    walrusRisk: L("Crowded land haul-outs!", "陸上に密集・飢餓リスク！", "被迫擠上陸地棲息！", "좁은 육지 밀집 위험!"),
    walrusOk: L("Ice floes near benthic food", "採餌場近くの海氷で休息", "靠近底棲食物的浮冰", "먹이터 근처 유빙 휴식"),
    pengRisk: L("Early breakup before fledging!", "巣立ち前に氷が崩壊！", "雛鳥換羽前冰架斷裂！", "깃털 나기 전 빙하 붕괴!"),
    pengOk: L("Stable landfast colony ice", "安定した定着氷で繁殖", "穩固陸連冰繁殖地", "안정된 정착빙 번식지"),
    summitExt: L("Extinction at summit!", "山頂で消滅危機！", "山頂「滅絕電梯」！", "정상에서 멸종 위기!"),
    midSlopeLbl: L("Mid-slope", "中腹帯", "中海拔帶", "중간 고도"),
    lowlandLbl: L("Lowland", "低地帯", "低地帶", "저지대"),
    polMsgWal: L(
      "<strong>Arctic walrus & sea ice (D4.3.4):</strong> walruses rest on drifting offshore sea ice between benthic clam dives. Sea-ice loss forces dangerous, overcrowded coastal land haul-outs far from feeding grounds.",
      "<strong>北極のセイウチと海氷 (D4.3.4)：</strong>セイウチは海底で貝を採る合間に海氷上で休みます。海氷が融けると採餌場から遠い陸地に密集して上陸せざるを得ず、圧死や栄養不足のリスクが高まります。",
      "<strong>北極海象與海冰 (D4.3.4)：</strong>海象在潛水覓食底棲貝類之間依賴海冰休息。海冰消退迫使牠們遠離食物源，擠在狹窄海岸陸地棲息，造成踩踏與飢餓風險。",
      "<strong>북극 바다코끼리와 해빙(D4.3.4):</strong> 바다코끼리는 바닥 조개를 사냥한 뒤 떠다니는 해빙 위에서 쉰다. 해빙이 녹으면 먹이터에서 먼 해안에 과밀 상륙해야 해 위험하다."
    ),
    polMsgPeng: L(
      "<strong>Emperor penguin & landfast ice (D4.3.4):</strong> colonies breed on stable shore-attached <strong>landfast ice</strong>. Warming triggers early ice break-up before chicks grow waterproof feathers, causing catastrophic breeding failure.",
      "<strong>コウテイペンギンと定着氷 (D4.3.4)：</strong>ペンギンは岸に固定された安定した<strong>定着氷 (landfast ice)</strong> 上で繁殖します。温暖化で氷が早く割れると、防水羽毛が育つ前にヒナが海に落ちてしまいます。",
      "<strong>皇帝企鵝與陸連冰 (D4.3.4)：</strong>企鵝群在緊連海岸的穩固<strong>陸連冰</strong>上繁殖。升溫使陸連冰在雛鳥長出防水羽前過早破裂，導致繁殖失敗。",
      "<strong>황제펭귄과 정착빙(D4.3.4):</strong> 황제펭귄은 해안에 붙어 있는 안정된 <strong>정착빙(landfast ice)</strong>에서 번식한다. 얼음이 일찍 깨지면 방수 깃털이 나기 전 새끼가 생존하지 못한다."
    ),
    polDet: L(
      "In tropical mountains (D4.3.6), temperature drops steadily with elevation. Species have narrow thermal tolerances, so warming drives an 'escalator to extinction': upslope migration pushes summit specialists off the mountaintop.",
      "熱帯の高山帯 (D4.3.6) では温度範囲の狭い種が生息しており、温暖化で生息域が標高の上方へ押し上げられ、山頂付近の種は逃げ場を失う「絶滅へのエスカレーター」に直面します。",
      "熱帶山地物種 (D4.3.6) 溫度耐受範圍窄，升溫逼使物種向更高海拔遷移；住在山頂的物種無處可退，面臨「通往滅絕的電梯」。",
      "열대 고산 종(D4.3.6)은 온도 허용 범위가 좁아 온난화 시 서식지가 산 위쪽으로 밀려 올라가며, 정상 부근 종은 더 오를 곳이 없어지는 '멸종행 에스컬레이터'에 놓인다."
    ),
    polExam: L(
      "Distinguish Arctic sea ice (walrus resting platforms near food) vs Antarctic landfast ice (emperor penguin breeding substrate), and explain upslope tropical montane extinction risk.",
      "北極の海氷（セイウチの休息場）と南極の定着氷（コウテイペンギンの繁殖地）、および熱帯高山種の「絶滅へのエスカレーター」を正確に区別する。",
      "區分北極海冰（海象休息平台）與南極陸連冰（皇帝企鵝繁殖地），並說明熱帶山地物種上遷至山頂的滅絕風險。",
      "북극 해빙(바다코끼리 휴식 발판)과 남극 정착빙(황제펭귄 번식지)을 구분하고, 열대 고산 종의 상향 이동에 따른 멸종 위험을 설명하라."
    ),

    /* ---- Tab 0 (c): Coral Reef Bleaching & Acidification ---- */
    co2Sl: L("Atmospheric CO₂ (ppm)", "大気中 CO₂ 濃度 (ppm)", "大氣 CO₂ 濃度 (ppm)", "대기 CO₂ 농도 (ppm)"),
    sstSl: L("Sea temp anomaly (+°C)", "海水温上昇 (+°C)", "海水升溫 (+°C)", "해수 온도 상승 (+°C)"),
    phKpi: L("Ocean surface pH", "表層海水の pH", "表層海水 pH", "표층 해수 pH"),
    calcKpi: L("Calcification rate", "石灰化速度 (CaCO₃)", "鈣化速率 (CaCO₃)", "석회화 속도 (CaCO₃)"),
    corTitle: L("Coral polyp & CaCO₃ reef", "サンゴポリプと CaCO₃ 骨格", "珊瑚蟲與 CaCO₃ 骨骼", "산호 폴립과 CaCO₃ 골격"),
    corChemTitle: L("Ocean chemistry & bleaching", "海水化学と褐虫藻", "海水化學與共生藻", "해수 화학 및 백화"),
    corPhLbl: L("pH", "pH", "pH", "pH"),
    corCo3Lbl: L("CO₃²⁻ / Calcification", "炭酸イオン / 石灰化", "碳酸根 / 鈣化率", "탄산 이온 / 석회화"),
    corZoopLbl: L("Zooxanthellae", "褐虫藻保持率", "共生蟲黃藻保留", "공생 조류(주산텔라) 유지"),
    zoopLegLbl: L("Zooxanthellae", "褐虫藻 (zooxanthellae)", "蟲黃藻 (zooxanthellae)", "갈충조 (zooxanthellae)"),
    bleachLegLbl: L("Bleached coral", "白化サンゴ", "白化珊瑚", "백화된 산호"),
    corMsgOk: L(
      "<strong>Healthy calcifying reef:</strong> abundant carbonate ions (CO₃²⁻) let corals build CaCO₃ skeletons, and symbiotic <strong>zooxanthellae</strong> provide photosynthetic sugars and vibrant colour.",
      "<strong>健全なサンゴ礁：</strong>十分な炭酸イオン (CO₃²⁻) により CaCO₃ 骨格が形成され、共生する<strong>褐虫藻 (zooxanthellae)</strong> が光合成で糖と鮮やかな色を供給しています。",
      "<strong>健康鈣化珊瑚礁：</strong>充足碳酸根離子 (CO₃²⁻) 支持 CaCO₃ 骨骼生長，共生的<strong>蟲黃藻 (zooxanthellae)</strong> 透過光合作用提供養分與色彩。",
      "<strong>건강한 석회화 산호초:</strong> 풍부한 탄산 이온(CO₃²⁻)으로 CaCO₃ 골격이 자라고, 공생하는 <strong>갈충조(zooxanthellae)</strong>가 광합성 양분과 색을 공급한다."
    ),
    corMsgStress: L(
      "<strong>Acidification & thermal stress:</strong> excess CO₂ forms carbonic acid (H₂CO₃ → H⁺ + HCO₃⁻), reducing CO₃²⁻ for calcification. Warming starts stressing zooxanthellae.",
      "<strong>海洋酸性化と熱ストレス：</strong>過剰な CO₂ が海水に溶けて H⁺ が増え、CO₃²⁻ が減少して骨格形成が鈍ります。水温上昇で褐虫藻にもストレスがかかっています。",
      "<strong>海洋酸化與熱壓力：</strong>過量 CO₂ 溶於海水釋放 H⁺，消耗 CO₃²⁻ 並減慢鈣化；同時升溫開始使蟲黃藻受壓。",
      "<strong>해양 산성화와 열 스트레스:</strong> 과도한 CO₂가 물에 녹아 H⁺를 늘리면서 CO₃²⁻가 줄어 석회화가 둔화되고, 수온 상승이 공생 조류에 스트레스를 준다."
    ),
    corMsgBleach: L(
      "<strong>Coral bleaching & reef collapse!</strong> High sea temperature causes polyps to expel <strong>zooxanthellae</strong>, turning corals ghostly white and starving them, while low pH/CO₃²⁻ erodes CaCO₃ reef architecture.",
      "<strong>サンゴの白化と生態系崩壊！</strong>高水温によりポリプが<strong>褐虫藻を放出</strong>して白化・飢餓状態に陥り、さらに低い pH と CO₃²⁻ 不足が CaCO₃ 骨格を脆くし、サンゴ礁の多様性が崩壊します。",
      "<strong>珊瑚白化與生態系崩潰！</strong>高海溫令珊瑚蟲排出<strong>蟲黃藻</strong>導致白化與飢餓，加上酸化消耗 CO₃²⁻ 侵蝕 CaCO₃ 立體骨骼結構，引發整個礁區生物多樣性崩潰。",
      "<strong>산호 백화와 생태계 붕괴!</strong> 높은 수온으로 폴립이 <strong>갈충조를 방출</strong>해 하얗게 탈색·아사하고, 산성화로 CO₃²⁻가 부족해져 CaCO₃ 골격이 약해지며 산호초가 무너진다."
    ),
    corDet: L(
      "Ocean acidification chemistry: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Released H⁺ ions react with carbonate ions (H⁺ + CO₃²⁻ → HCO₃⁻), lowering available CO₃²⁻ needed by corals, molluscs and coccolithophores to precipitate CaCO₃.",
      "海洋酸性化の反応：CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻。増えた H⁺ が CO₃²⁻ と結びつくため (H⁺ + CO₃²⁻ → HCO₃⁻)、CaCO₃ 骨格づくりに必要な CO₃²⁻ が減少します。",
      "海洋酸化反應：CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻。多出的 H⁺ 與碳酸根結合（H⁺ + CO₃²⁻ → HCO₃⁻），減少珊瑚等生物合成 CaCO₃ 所需的 CO₃²⁻。",
      "해양 산성화 화학식: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. 늘어난 H⁺가 탄산 이온과 결합(H⁺ + CO₃²⁻ → HCO₃⁻)해 CaCO₃ 합성에 필요한 CO₃²⁻가 줄어든다."
    ),
    corExam: L(
      "Two separate climate threats hit coral reefs: (1) ocean warming triggers coral bleaching (expulsion of zooxanthellae); (2) dissolved CO₂ causes ocean acidification (lower pH & fewer CO₃²⁻ ions), impairing CaCO₃ calcification.",
      "サンゴ礁を脅かす2つの気候要因：①海水温上昇による白化（褐虫藻の放出）、②CO₂ 溶解による海洋酸性化（pH低下・CO₃²⁻ 減少による CaCO₃ 石灰化阻害）。",
      "氣候變化對珊瑚礁的雙重打擊：① 海溫升高引致白化（排出蟲黃藻）；② 溶解 CO₂ 引致海洋酸化（pH 下降及 CO₃²⁻ 減少，阻礙 CaCO₃ 鈣化）。",
      "산호초를 위협하는 두 가지 요인: ① 해수 온난화에 의한 백화(갈충조 방출), ② 용존 CO₂ 증가로 인한 해양 산성화(pH 저하 및 CO₃²⁻ 감소로 CaCO₃ 석회화 저해)."
    ),

    /* ---- Tab 1 (AHL): Phenology, Bark Beetle, Tawny Owl ---- */
    ahlModeLbl: L("AHL Climate Evolution & Phenology", "AHL 生物季節・生活環・進化", "AHL 物候錯配、甲蟲與演化", "AHL 계절학·생활사·진화"),
    mPhen: L("(a) Phenology mismatch", "(a) 生物季節のズレ", "(a) 物候營養錯配", "(a) 계절 불일치"),
    mBeetle: L("(b) Bark beetle cycles", "(b) キクイムシ世代数", "(b) 樹皮甲蟲世代", "(b) 나무좀 세대 수"),
    mOwl: L("(c) Tawny owl evolution", "(c) フクロウの進化", "(c) 灰林鴞演化", "(c) 올빼미 진화"),

    /* Phenology */
    pairLbl: L("Consumer–resource pair", "共生・捕食ペア (IB 必須例)", "物候錯配配對 (IB 必考例子)", "먹이-소비자 쌍 (IB 필수 예시)"),
    pairReindeer: L("Chickweed & reindeer", "ミミナグサ & トナカイ", "北極鼠耳卷耳草 & 馴鹿", "북극점나도나물 & 순록"),
    pairTit: L("Caterpillars & great tit", "イモムシ & シジュウカラ", "毛蟲 & 大山雀", "애벌레 & 박새"),
    sprTempSl: L("Spring warming (+°C)", "春の気温上昇 (+°C)", "春季升溫 (+°C)", "봄 기온 상승 (+°C)"),
    phShiftKpi: L("Resource peak shift", "植物・虫のピーク早期化", "食物峰值提前", "먹이 정점 앞당김"),
    phGapKpi: L("Trophic mismatch gap", "栄養段階のズレ (mismatch)", "營養錯配差距", "영양 불일치 간격"),
    daysEarlier: L("{d} days earlier", "{d} 日早まる", "提早 {d} 天", "{d}일 빨라짐"),
    daysGap: L("{d} days mismatch", "{d} 日のズレ", "錯配 {d} 天", "{d}일 불일치"),
    phMonths: [L("Apr", "4月", "4月", "4월"), L("May", "5月", "5月", "5월"), L("Jun", "6月", "6月", "6월"), L("Jul", "7月", "7月", "7월")],
    phResCurve: L("Resource (temp-cued)", "食物ピーク（気温依存）", "食物資源（受溫度觸發）", "먹이 정점 (온도 의존)"),
    phConCurve: L("Consumer (photoperiod)", "捕食・出産（日長依存）", "消費者（受光週期觸發）", "소비자 (광주기에 고정)"),
    phGapLbl: L("Mismatch: {d}d", "ズレ: {d}日", "錯配: {d}天", "불일치: {d}일"),
    phMsgReindeer: L(
      "<strong>Arctic mouse-ear chickweed & reindeer (D4.3.10):</strong> warmer springs push nutritious chickweed shoots earlier, while migrating <strong>reindeer</strong> follow constant <strong>photoperiod (day length)</strong> and arrive after peak forage quality—lowering calf survival.",
      "<strong>北極ミミナグサとトナカイ (D4.3.10)：</strong>春の温暖化でミミナグサの芽吹きが早まる一方、移動する<strong>トナカイ</strong>は一定の<strong>日長 (photoperiod)</strong> に従うため最適期を逃し、子ジカの生存率が下がります。",
      "<strong>北極鼠耳卷耳草與馴鹿 (D4.3.10)：</strong>春季升溫令北極鼠耳卷耳草嫩芽提早生長，但遷徙<strong>馴鹿</strong>依賴恆定的<strong>光週期（日照長度）</strong>作為訊號，抵達時錯過營養高峰，降低幼鹿存活率。",
      "<strong>북극점나도나물과 순록(D4.3.10):</strong> 따뜻한 봄으로 먹이 풀 생장은 빨라지지만, 이동하는 <strong>순록</strong>은 일정한 <strong>일장(광주기)</strong> 신호를 따르므로 먹이 절정기를 놓쳐 새끼 생존율이 떨어진다."
    ),
    phMsgTit: L(
      "<strong>Oak caterpillars & great tit (D4.3.10):</strong> warmer springs advance oak budburst and caterpillar biomass peaks faster than <strong>great tits</strong> (cued partly by photoperiod) adjust egg-laying, starving nestlings during peak demand.",
      "<strong>ナラのイモムシとシジュウカラ (D4.3.10)：</strong>春の昇温でナラの発芽とイモムシのピークが急速に早まりますが、<strong>シジュウカラ</strong>の産卵時期は日長に制約されて追いつけず、ヒナの餌不足が生じます。",
      "<strong>橡樹毛蟲與大山雀 (D4.3.10)：</strong>春季升溫使橡樹展葉及毛蟲生物量峰值大幅提前，而部分受光週期制約的<strong>大山雀</strong>產卵期調整不足，雛鳥高峰需求期缺乏食物。",
      "<strong>참나무 애벌레와 박새(D4.3.10):</strong> 따뜻한 봄으로 잎 틔움과 애벌레 발생 정점이 크게 앞당겨지지만, 일장의 영향을 받는 <strong>박새</strong>의 산란·부화는 충분히 따라가지 못해 새끼 먹이가 부족해진다."
    ),
    phDet: L(
      "Phenology (D4.3.9) studies biological timing: budburst, flowering, migration, and insect emergence. Because photoperiod (day length) never changes with climate warming while temperature rises, temperature-cued lower trophic levels desynchronise from photoperiod-cued consumers.",
      "生物季節学 (phenology, D4.3.9) は開花・芽吹き・渡り・羽化などの時期を研究します。気温に反応する生産者・昆虫と、変わらない日長 (photoperiod) に反応する動物との間に時期のズレが生じます。",
      "物候學 (phenology, D4.3.9) 研究展葉、開花、遷徙與昆蟲羽化等時序。由於光週期不隨升溫改變而溫度不斷升高，對溫度敏感的低營養級與受光週期調控的消費者脫節。",
      "생물계절학(phenology, D4.3.9)은 개엽, 개화, 이동, 곤충 우화 등의 시기를 다룬다. 일장은 변하지 않는데 기온만 오르므로 온도에 민감한 하위 단계와 광주기 의존 소비자가 엇갈린다."
    ),
    phExam: L(
      "Trophic mismatch occurs because plants/insects advance with warming temperature while consumers (reindeer, great tits) remain anchored by constant photoperiod (day length).",
      "栄養段階の不一致 (trophic mismatch) が起きる理由：植物や昆虫は気温上昇で早まる一方、トナカイやシジュウカラは変化しない日長 (photoperiod) に依存するため。",
      "營養錯配發生原因：植物與昆蟲受溫度升高影響而提前，但馴鹿、大山雀等消費者依賴恆定的光週期（日照長度）而滯後。",
      "영양 불일치(trophic mismatch) 원인: 식물·곤충은 기온 상승에 따라 빨라지지만, 순록과 박새 같은 소비자는 일정한 일장(광주기) 신호에 묶여 시기가 어긋난다."
    ),

    /* Bark Beetle */
    sumTempSl: L("Summer warming (+°C)", "夏の気温上昇 (+°C)", "夏季升溫 (+°C)", "여름 기온 상승 (+°C)"),
    btGenKpi: L("Generations / year", "年間世代数 (generations/yr)", "每年世代數", "연간 세대 수"),
    btYrFmt: L("{n} / yr", "{n} / 年", "{n} / 年", "{n} / 년"),
    btForKpi: L("Spruce forest risk", "トウヒ林のリスク", "雲杉林受損風險", "가문비나무 숲 위험"),
    btLowRisk: L("Low (tree resin holds)", "低（樹脂で防御可能）", "低（樹脂防禦有效）", "낮음 (수지 방어 유지)"),
    btHighRisk: L("Outbreak & wildfire!", "大発生・森林枯死・火災！", "蟲災爆發與野火！", "대발생 및 산불 위험!"),
    btMonths: [L("May", "5月", "5月", "5월"), L("Jun", "6月", "6月", "6월"), L("Jul", "7月", "7月", "7월"), L("Aug", "8月", "8月", "8월"), L("Sep", "9月", "9月", "9월"), L("Oct", "10月", "10월")],
    btGen1: L("Gen 1", "第1世代", "第 1 代", "1세대"),
    btGen2: L("Gen 2 (extra!)", "第2世代（増加！）", "第 2 代（新增！）", "2세대 (추가!)"),
    btGen3: L("Gen 3 onset", "第3世代開始", "第 3 代啟動", "3세대 시작"),
    btDefThresh: L("Spruce resin defence limit", "トウヒの樹脂防御限界", "雲杉樹脂防禦極限", "가문비나무 수지 방어 한계"),
    btMsgLow: L(
      "<strong>Single generation per year (univoltine):</strong> cool summers restrict the North American <strong>spruce bark beetle</strong> to 1 life cycle per year; healthy spruce resin defences suppress outbreak mortality.",
      "<strong>年1世代（1化性）：</strong>冷涼な夏では北米の<strong>トウヒキクイムシ (spruce bark beetle)</strong> は年1回しか繁殖できず、樹木の樹脂防御で被害が抑えられます。",
      "<strong>每年單世代：</strong>涼爽夏季限制北美<strong>雲杉樹皮甲蟲</strong>每年僅完成 1 個生活史循環，健康雲杉能靠樹脂防禦抑制蟲害。",
      "<strong>연 1세대(일화성):</strong> 서늘한 여름에는 북미 <strong>가문비나무 나무좀</strong>이 1년에 한 세대만 번식하므로 나무의 수지 방어로 피해가 억제된다."
    ),
    btMsgHigh: L(
      "<strong>2+ generations per year (multivoltine outbreak):</strong> warmer summers speed insect development so beetles complete <strong>2+ annual cycles</strong>, exponentially multiplying numbers, killing vast spruce stands, and fuelling wildfires (positive warming feedback!).",
      "<strong>年2世代以上（多化性大発生）：</strong>夏の昇温で発育が早まり<strong>年2世代以上</strong>を完了し、個体数が爆発的に増加。広大なトウヒ林が枯死して大規模火災（炭素放出の正のフィードバック）につながります。",
      "<strong>每年 2 代以上（多世代爆發）：</strong>暖夏加快昆蟲發育，令甲蟲完成 <strong>2 個以上年世代</strong>，數量呈指數暴增，殺死大片雲杉林並助長野火（加劇碳排放正反饋！）。",
      "<strong>연 2세대 이상(다화성 대발생):</strong> 따뜻한 여름이 발육을 앞당겨 <strong>연 2세대 이상</strong>을 완료하면 개체 수가 폭증해 가문비나무 숲을 고사시키고 대형 산불(탄소 배출 피드백)을 부른다."
    ),
    btDet: L(
      "Ectothermic insects develop faster at higher temperatures (more degree-days above threshold). Crossing from 1 to 2+ annual life cycles causes a steep exponential jump in overwintering beetle pressure on drought-stressed conifers.",
      "変温動物である昆虫は高温ほど発育が早まります。年1世代から2世代以上へ増えると、干ばつで弱った針葉樹林への食害が指数関数的に急増します。",
      "變溫昆蟲在高溫下發育加快。從年均 1 代增至 2 代以上，配合乾旱削弱針葉樹防禦，會引致森林大面積枯死。",
      "변온 동물인 곤충은 기온이 높을수록 발육이 빠르다. 연 1세대에서 2세대 이상으로 늘어나면 가뭄으로 약해진 침엽수에 대한 피해가 기하급수적으로 커진다."
    ),
    btExam: L(
      "Warmer summers let the spruce bark beetle complete 2+ life cycles per year instead of 1, overwhelming tree defences and driving forest die-off and wildfire carbon emissions.",
      "夏の温暖化でトウヒキクイムシが年1回から2回以上繁殖できるようになり、森林枯死と山火事による CO₂ 放出が増大する。",
      "夏季升溫使雲杉樹皮甲蟲每年完成 2 個以上生活周期，壓垮樹木防禦並引致森林死亡及山火碳排放。",
      "여름 온난화로 가문비나무 나무좀이 연 1세대에서 2세대 이상으로 번식해 나무 방어를 무너뜨리고 숲 고사와 산불 탄소 배출을 초래한다."
    ),

    /* Tawny Owl */
    owlYrSl: L("Observation year (Finland)", "調査年（フィンランド）", "觀測年份（芬蘭）", "관측 연도 (핀란드)"),
    play: L("Play", "再生", "播放", "재생"),
    pause: L("Pause", "停止", "暫停", "일시 정지"),
    reset: L("1960", "1960年へ", "重設 1960", "1960년으로"),
    owlSnowKpi: L("Winter snow depth", "冬の積雪深", "冬季積雪深度", "겨울 적설량"),
    owlMorphKpi: L("Brown vs Grey morph", "褐色型 vs 灰色型", "棕色型 vs 灰色型", "갈색형 대 회색형"),
    owlSceneTitle: L("Finland winter · {y}", "フィンランドの冬 · {y}年", "芬蘭冬季 · {y} 年", "핀란드 겨울 · {y}년"),
    owlChartTitle: L("Morph frequency & snow depth", "体色頻度と積雪の推移", "毛色頻率與積雪趨勢", "털색 빈도와 적설량 변화"),
    owlBrown: L("Brown morph (dominant)", "褐色型 (brown, 顕性)", "棕色型（顯性）", "갈색형 (우성)"),
    owlGrey: L("Grey morph (recessive)", "灰色型 (grey, 潜性)", "灰色型（隱性）", "회색형 (열성)"),
    owlSnow: L("Snow depth (cm)", "積雪深 (cm)", "積雪深度 (cm)", "적설량 (cm)"),
    owlMsgEarly: L(
      "<strong>Deep winter snow (1960s–1980s):</strong> heavy snow cover favoured the pale <strong>grey morph</strong> (better camouflage against snow & superior cold tolerance), keeping the dominant brown morph at lower frequency (~28%).",
      "<strong>深い積雪の時代 (1960〜80年代)：</strong>厚い雪景色では保護色と耐寒性に優れる<strong>灰色型 (grey morph)</strong> が自然選択で有利であり、顕性の褐色型は約28%にとどまりました。",
      "<strong>深雪時期 (1960–1980 年代)：</strong>厚重積雪下，淺色<strong>灰色型</strong>具更佳雪地偽裝與耐寒優勢，顯性褐色型比例較低（約 28%）。",
      "<strong>눈이 깊던 시기(1960~80년대):</strong> 두꺼운 눈 덮임에서는 눈 위 보호색과 추위 내성이 좋은 <strong>회색형</strong>이 유리해 우성 갈색형 비율이 낮았다(약 28%)."
    ),
    owlMsgLate: L(
      "<strong>Milder snow-poor winters (1990s–2020):</strong> declining snow cover removed the grey morph's camouflage advantage and reduced cold stress. Natural selection favoured the dominant <strong>brown morph</strong>—raising its frequency above 50% (climate-driven evolution!).",
      "<strong>暖冬・少雪化 (1990〜2020年)：</strong>積雪減少により灰色型の保護色の利点が失われ、<strong>褐色型 (brown morph)</strong> が有利に。褐色型の頻度が50%超へ上昇し、気候変動が自然選択を通じて<strong>進化</strong>を引き起こした実例となりました。",
      "<strong>暖冬少雪時期 (1990–2020 年)：</strong>積雪減少削弱了灰色型的雪地偽裝優勢並減輕嚴寒淘汰，自然選擇轉而有利顯性<strong>褐色型</strong>，使其頻率升至 50% 以上（氣候驅動的演化實證！）。",
      "<strong>따뜻하고 눈 적은 겨울(1990~2020년):</strong> 적설량 감소로 회색형의 위장 이점이 사라지자 자연 선택이 우성 <strong>갈색형</strong>에 유리하게 작용해 빈도가 50%를 넘었다(기후에 의한 진화!)."
    ),
    owlDet: L(
      "Karell et al. (2011) tracked ringed tawny owls (Strix aluco) in Finland for decades. Plumage is strongly heritable (brown allele is dominant over grey). As winter snow depth shrank, survival selection against brown owls relaxed, measurably shifting population allele & phenotype frequencies.",
      "フィンランドのモリフクロウ (Strix aluco) の長期調査 (Karell et al.)：羽色は強い遺伝性をもち褐色対立遺伝子が顕性です。積雪の減少に伴い褐色型の生存率が上がり、集団の遺伝子頻度が実際に変化しました。",
      "芬蘭長達數十年的灰林鴞 (Strix aluco) 繫放追蹤研究顯示：羽色高度可遺傳（褐色對灰色為顯性）。隨冬季積雪減少，褐色型的生存率顯著上升，直接改變了種群基因頻率。",
      "핀란드 올빼미(Strix aluco) 장기 추적 연구에 따르면 깃털 색은 유전되며 갈색 대립유전자가 회색에 대해 우성이다. 겨울 적설량이 줄자 갈색형의 생존율이 높아져 집단의 유전자 빈도가 실제로 변했다."
    ),
    owlExam: L(
      "Finnish tawny owls show evolution via climate change: milder winters with less snow shift natural selection from pale grey morphs toward dominant brown morphs, raising brown allele frequency.",
      "フィンランドのモリフクロウは気候変動による進化の証明：暖冬・少雪化により灰色型から顕性の褐色型へと自然選択が傾き、褐色型の頻度が上昇した。",
      "芬蘭灰林鴞是氣候驅動演化的實證：暖冬少雪改變自然選擇方向，使顯性褐色型比例不斷上升。",
      "핀란드 올빼미는 기후 변화로 인한 진화 사례다: 온난화로 눈이 줄면서 자연 선택이 회색형에서 우성 갈색형 쪽으로 이동해 갈색형 빈도가 높아졌다."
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

  function owlStats(yr) {
    var u = clamp((yr - 1960) / 60, 0, 1);
    var snow = 44 - 22 * Math.pow(u, 1.15);
    var brownPct = Math.round(28 + 26 * Math.pow(u, 1.2));
    return { snow: Math.round(snow), brown: brownPct, grey: 100 - brownPct };
  }

  function mount(el, ctx) {
    if (!document.getElementById(CSS_ID)) {
      var st = document.createElement("style");
      st.id = CSS_ID;
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    if (el.classList && !el.classList.contains("w-climate-ecosystems")) {
      el.classList.add("w-climate-ecosystems");
    }

    var lang = (ctx && ctx.lang) || "en";
    var t = (ctx && typeof ctx.t === "function")
      ? ctx.t
      : function (o) { return o == null ? "" : (typeof o === "string" ? o : (o[lang] || o.en || "")); };

    var uid = "ce" + Math.random().toString(36).slice(2, 7);
    var activeTab = (ctx && ctx.options && ctx.options.tab === 1) ? 1 : 0;
    var dead = false;
    var cleanups = [];
    var tabCleanups = [];

    var s0 = {
      mode: "feed", // "feed" | "polar" | "coral"
      dT: 1.8,
      loopIdx: 2,
      polarTemp: 1.6,
      polarSpecies: "walrus", // "walrus" | "penguin"
      co2: 430,
      sst: 1.3
    };
    var s1 = {
      mode: "phen", // "phen" | "beetle" | "owl"
      pair: "reindeer", // "reindeer" | "tit"
      sprTemp: 2.4,
      sumTemp: 2.0,
      owlYear: 2020,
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
      var next = (activeTab + 1) % 2;
      if (e.key === "Home") next = 0;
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

    /* ==================== TAB 0 (SL): FEEDBACKS, POLAR ICE, CORAL REEFS ==================== */
    function buildTab0() {
      var svgHost = mkEl("div");
      var leg = mkEl("ul", "wl-legend");
      stage.appendChild(svgHost);
      stage.appendChild(leg);

      panel.appendChild(mkEl("div", "ce-lbl", esc(t(T.slModeLbl))));
      var modRow = mkEl("div", "ce-grid3");
      modRow.setAttribute("role", "group");
      var modBtns = {};
      [["feed", T.mFeed], ["polar", T.mPolar], ["coral", T.mCoral]].forEach(function (p) {
        var b = mkEl("button", "ce-btn", esc(t(p[1])));
        b.type = "button";
        modBtns[p[0]] = b;
        modRow.appendChild(b);
      });
      panel.appendChild(modRow);

      var subHost = mkEl("div", "wl-panel");
      panel.appendChild(subHost);

      function renderMod0() {
        Object.keys(modBtns).forEach(function (k) {
          modBtns[k].setAttribute("aria-pressed", s0.mode === k ? "true" : "false");
        });
        subHost.innerHTML = "";
        if (s0.mode === "feed") buildFeedbacks();
        else if (s0.mode === "polar") buildPolar();
        else buildCoral();
      }

      /* ---- (a) Positive Feedbacks & Boreal Tipping Point ---- */
      function buildFeedbacks() {
        var slBox = mkEl("div", "ce-sl");
        var slLbl = mkEl("label", null, esc(t(T.tempSl)));
        slLbl.setAttribute("for", uid + "-dt");
        var slOut = mkEl("output", null, "+" + s0.dT.toFixed(1) + " °C");
        var slInp = document.createElement("input");
        slInp.type = "range";
        slInp.id = uid + "-dt";
        slInp.min = "0.0";
        slInp.max = "4.0";
        slInp.step = "0.2";
        slInp.value = s0.dT.toFixed(1);
        slBox.appendChild(slLbl);
        slBox.appendChild(slOut);
        slBox.appendChild(slInp);
        subHost.appendChild(slBox);

        subHost.appendChild(mkEl("div", "ce-lbl", esc(t(T.loopLbl))));
        var chipsRow = mkEl("div", "ce-loops");
        var loopBtns = T.loops.map(function (lp, idx) {
          var b = mkEl("button", "ce-chip", esc(t(lp.short)));
          b.type = "button";
          b.addEventListener("click", function () { s0.loopIdx = idx; drawFeed(); });
          chipsRow.appendChild(b);
          return b;
        });
        subHost.appendChild(chipsRow);

        var kpis = mkEl("div", "ce-kpis");
        var k1 = mkEl("div", "ce-kpi");
        var k2 = mkEl("div", "ce-kpi");
        kpis.appendChild(k1);
        kpis.appendChild(k2);
        subHost.appendChild(kpis);

        var msg = mkEl("div", "ce-card");
        msg.setAttribute("aria-live", "polite");
        subHost.appendChild(msg);

        var det = mkEl("details", "ce-details");
        det.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><div class='ce-details-body'><p>" + esc(t(T.fbDet)) + "</p></div>";
        subHost.appendChild(det);

        var exam = mkEl("p", "wl-exam", "<strong>" + esc(t(T.examBadge)) + ":</strong> " + esc(t(T.fbExam)));
        subHost.appendChild(exam);

        function drawFeed() {
          var dT = s0.dT;
          slInp.value = dT.toFixed(1);
          slOut.textContent = "+" + dT.toFixed(1) + " °C";
          loopBtns.forEach(function (b, idx) {
            b.setAttribute("aria-pressed", s0.loopIdx === idx ? "true" : "false");
          });

          var amp = 1.0 + 0.35 * dT;
          /* Boreal net carbon flux: positive = sink (+1.2 Gt/yr at 0°C), flips negative past +2.0°C */
          var netSink = 1.35 * (1 - Math.pow(dT / 2.0, 1.35));
          var isSource = netSink < 0;

          k1.className = "ce-kpi " + (dT >= 2.0 ? "ce-kpi--bad" : "ce-kpi--warn");
          k1.innerHTML = "<span class='ce-kpi-k'>" + esc(t(T.fbKpi1)) + "</span><span class='ce-kpi-v'>×" + amp.toFixed(2) + "</span>";
          k2.className = "ce-kpi " + (isSource ? "ce-kpi--bad" : "ce-kpi--good");
          k2.innerHTML = "<span class='ce-kpi-k'>" + esc(t(T.fbKpi2)) + "</span><span class='ce-kpi-v'>" + esc(t(isSource ? T.sourceLbl : T.sinkLbl)) + "</span>";

          msg.className = "ce-card " + (isSource ? "ce-card--bad" : "ce-card--warn");
          msg.innerHTML = "<p>" + t(T.loops[s0.loopIdx].msg) + "</p>";

          /* SVG: 5 feedback nodes ringing central Warming hub + Boreal sink->source gauge at bottom */
          svgHost.innerHTML = "";
          var W = 400, H = 278;
          var svg = svgEl("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": t(T.mFeed) }, svgHost);

          var cx = 200, cy = 108;
          var coords = [
            [72, 46], [328, 46], [336, 134], [200, 184], [64, 134]
          ];
          /* Connecting feedback arcs */
          coords.forEach(function (pt, idx) {
            var active = idx === s0.loopIdx;
            var strokeCol = active ? "var(--bad)" : (dT >= 1.8 ? "var(--warn)" : "var(--accent)");
            svgEl("line", {
              x1: cx, y1: cy, x2: pt[0], y2: pt[1],
              stroke: strokeCol,
              "stroke-width": active ? "3" : (1.2 + dT * 0.4).toFixed(1),
              "stroke-opacity": active ? "1" : "0.55"
            }, svg);
          });

          /* Central hub */
          var hubCol = dT >= 2.0 ? "var(--bad)" : (dT >= 1.2 ? "var(--warn)" : "var(--accent)");
          svgEl("ellipse", { cx: cx, cy: cy, rx: 58, ry: 22, fill: hubCol, "fill-opacity": "0.92", stroke: "var(--ink)", "stroke-width": "1.6" }, svg);
          svgEl("text", { x: cx, y: cy + 5, "text-anchor": "middle", "font-size": "13", "font-weight": "800", style: "fill:var(--on-accent)" }, svg).textContent = fmt(t(T.fbCenter), { t: dT.toFixed(1) });

          /* 5 Loop nodes */
          coords.forEach(function (pt, idx) {
            var active = idx === s0.loopIdx;
            var nw = 114, nh = 28;
            svgEl("rect", {
              x: pt[0] - nw / 2, y: pt[1] - nh / 2, width: nw, height: nh, rx: 4,
              fill: active ? "var(--theme-d-soft)" : "var(--surface)",
              stroke: active ? "var(--theme-d)" : "var(--line-strong)",
              "stroke-width": active ? "2.4" : "1.3"
            }, svg);
            svgEl("text", { x: pt[0], y: pt[1] + 4, "text-anchor": "middle", "font-size": "12", "font-weight": active ? "800" : "700" }, svg).textContent = t(T.loops[idx].short);
          });

          /* Boreal Forest Sink -> Source Gauge */
          svgEl("text", { x: 200, y: 222, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700" }, svg).textContent = t(T.borealGaugeLbl);
          var gX = 48, gW = 304, gY = 232, gH = 18;
          svgEl("rect", { x: gX, y: gY, width: gW / 2, height: gH, fill: "var(--bad-soft)", stroke: "var(--line-strong)", "stroke-width": "1" }, svg);
          svgEl("rect", { x: gX + gW / 2, y: gY, width: gW / 2, height: gH, fill: "var(--good-soft)", stroke: "var(--line-strong)", "stroke-width": "1" }, svg);
          svgEl("line", { x1: gX + gW / 2, y1: gY - 4, x2: gX + gW / 2, y2: gY + gH + 4, stroke: "var(--ink)", "stroke-width": "2" }, svg);

          var fluxNorm = clamp(netSink / 1.4, -1, 1);
          var markX = gX + gW / 2 + fluxNorm * (gW / 2 - 8);
          svgEl("circle", { cx: markX.toFixed(1), cy: gY + gH / 2, r: "7", fill: isSource ? "var(--bad)" : "var(--good)", stroke: "var(--surface)", "stroke-width": "2" }, svg);

          svgEl("text", { x: gX, y: gY + 34, "font-size": "11.5", "font-weight": "700", style: "fill:var(--bad)" }, svg).textContent = "− " + t(T.sourceLbl);
          svgEl("text", { x: gX + gW, y: gY + 34, "text-anchor": "end", "font-size": "11.5", "font-weight": "700", style: "fill:var(--good)" }, svg).textContent = "+ " + t(T.sinkLbl);

          leg.innerHTML =
            '<li><i style="background:var(--good-soft);border-color:var(--good)"></i>' + esc(t(T.sinkLbl)) + '</li>' +
            '<li><i style="background:var(--bad-soft);border-color:var(--bad)"></i>' + esc(t(T.sourceLbl)) + '</li>';
        }

        slInp.addEventListener("input", function () { s0.dT = clamp(parseFloat(slInp.value) || 0, 0, 4.0); drawFeed(); });
        drawFeed();
      }

      /* ---- (b) Polar Habitat & Tropical Montane Shifts ---- */
      function buildPolar() {
        subHost.appendChild(mkEl("div", "ce-lbl", esc(t(T.polFocusLbl))));
        var pRow = mkEl("div", "ce-grid2");
        pRow.setAttribute("role", "group");
        var bWal = mkEl("button", "ce-btn", esc(t(T.walrusBtn)));
        bWal.type = "button";
        var bPeng = mkEl("button", "ce-btn", esc(t(T.penguinBtn)));
        bPeng.type = "button";
        pRow.appendChild(bWal);
        pRow.appendChild(bPeng);
        subHost.appendChild(pRow);

        var slBox = mkEl("div", "ce-sl");
        var slLbl = mkEl("label", null, esc(t(T.tempSl)));
        slLbl.setAttribute("for", uid + "-pt");
        var slOut = mkEl("output", null, "+" + s0.polarTemp.toFixed(1) + " °C");
        var slInp = document.createElement("input");
        slInp.type = "range";
        slInp.id = uid + "-pt";
        slInp.min = "0.0";
        slInp.max = "3.5";
        slInp.step = "0.1";
        slInp.value = s0.polarTemp.toFixed(1);
        slBox.appendChild(slLbl);
        slBox.appendChild(slOut);
        slBox.appendChild(slInp);
        subHost.appendChild(slBox);

        var kpis = mkEl("div", "ce-kpis");
        var k1 = mkEl("div", "ce-kpi");
        var k2 = mkEl("div", "ce-kpi");
        kpis.appendChild(k1);
        kpis.appendChild(k2);
        subHost.appendChild(kpis);

        var msg = mkEl("div", "ce-card");
        msg.setAttribute("aria-live", "polite");
        subHost.appendChild(msg);

        var det = mkEl("details", "ce-details");
        det.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><div class='ce-details-body'><p>" + esc(t(T.polDet)) + "</p></div>";
        subHost.appendChild(det);

        var exam = mkEl("p", "wl-exam", "<strong>" + esc(t(T.examBadge)) + ":</strong> " + esc(t(T.polExam)));
        subHost.appendChild(exam);

        function drawPol() {
          bWal.setAttribute("aria-pressed", s0.polarSpecies === "walrus" ? "true" : "false");
          bPeng.setAttribute("aria-pressed", s0.polarSpecies === "penguin" ? "true" : "false");
          slInp.value = s0.polarTemp.toFixed(1);
          slOut.textContent = "+" + s0.polarTemp.toFixed(1) + " °C";

          var wt = s0.polarTemp;
          var icePct = Math.round(clamp(100 - wt * 26, 12, 100));
          var montPct = Math.round(clamp(100 - (wt / 3.0) * 100, 0, 100));
          var danger = icePct < 55 || montPct < 35;

          k1.className = "ce-kpi " + (icePct < 55 ? "ce-kpi--bad" : "ce-kpi--good");
          k1.innerHTML = "<span class='ce-kpi-k'>" + esc(t(T.polIceKpi)) + "</span><span class='ce-kpi-v'>" + icePct + "%</span>";
          k2.className = "ce-kpi " + (montPct < 35 ? "ce-kpi--bad" : "ce-kpi--warn");
          k2.innerHTML = "<span class='ce-kpi-k'>" + esc(t(T.montKpi)) + "</span><span class='ce-kpi-v'>" + montPct + "%</span>";

          msg.className = "ce-card " + (danger ? "ce-card--bad" : "ce-card--good");
          msg.innerHTML = "<p>" + t(s0.polarSpecies === "walrus" ? T.polMsgWal : T.polMsgPeng) + "</p>";

          svgHost.innerHTML = "";
          var W = 400, H = 278;
          var svg = svgEl("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": t(T.mPolar) }, svgHost);

          /* Left Box: Polar ice habitat */
          svgEl("text", { x: 100, y: 18, "text-anchor": "middle", "font-size": "13", "font-weight": "700" }, svg).textContent = t(T.polTitle);
          svgEl("rect", { x: 8, y: 26, width: 184, height: 214, rx: 4, fill: "var(--accent-soft)", "fill-opacity": "0.5", stroke: "var(--line-strong)", "stroke-width": "1.2" }, svg);
          /* Ocean water */
          svgEl("rect", { x: 8, y: 145, width: 184, height: 95, fill: "var(--theme-a-soft)", "fill-opacity": "0.7" }, svg);
          /* Coast rock */
          svgEl("polygon", { points: "8,128 46,128 58,240 8,240", fill: "var(--lvl-4)", "fill-opacity": "0.75" }, svg);

          if (s0.polarSpecies === "walrus") {
            /* Offshore drifting sea ice platform */
            var floeW = 24 + (icePct / 100) * 86;
            svgEl("rect", { x: (184 - floeW).toFixed(1), y: 138, width: floeW.toFixed(1), height: 14, rx: 3, fill: "var(--surface)", stroke: "var(--accent)", "stroke-width": "1.6" }, svg);
            var crowded = icePct < 55;
            var wx = crowded ? 28 : (184 - floeW / 2);
            var wy = crowded ? 120 : 130;
            svgEl("ellipse", { cx: wx.toFixed(1), cy: wy, rx: 14, ry: 8, fill: "var(--lvl-4)", stroke: "var(--ink)", "stroke-width": "1.2" }, svg);
            svgEl("line", { x1: (wx + 8).toFixed(1), y1: wy + 3, x2: (wx + 8).toFixed(1), y2: wy + 11, stroke: "var(--surface)", "stroke-width": "2" }, svg);
            if (crowded) {
              svgEl("ellipse", { cx: 36, cy: 136, rx: 12, ry: 7, fill: "var(--lvl-4)", stroke: "var(--ink)", "stroke-width": "1.2" }, svg);
            }
            svgEl("text", { x: 100, y: 230, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:" + (crowded ? "var(--bad)" : "var(--good)") }, svg).textContent = t(crowded ? T.walrusRisk : T.walrusOk);
          } else {
            /* Shore-attached landfast ice */
            var shelfW = 20 + (icePct / 100) * 110;
            svgEl("rect", { x: 46, y: 138, width: shelfW.toFixed(1), height: 15, fill: "var(--surface)", stroke: "var(--theme-a)", "stroke-width": "1.6" }, svg);
            var broken = icePct < 55;
            [72, 92].forEach(function (px) {
              var py = (px > 46 + shelfW) ? 164 : 124;
              svgEl("ellipse", { cx: px, cy: py, rx: 6, ry: 11, fill: "var(--ink)", stroke: "var(--surface)", "stroke-width": "1.2" }, svg);
              svgEl("ellipse", { cx: px, cy: py + 1, rx: 3.5, ry: 7, fill: "var(--surface)" }, svg);
            });
            svgEl("text", { x: 100, y: 230, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:" + (broken ? "var(--bad)" : "var(--good)") }, svg).textContent = t(broken ? T.pengRisk : T.pengOk);
          }

          /* Right Box: Tropical Montane "Escalator to Extinction" */
          svgEl("text", { x: 300, y: 18, "text-anchor": "middle", "font-size": "13", "font-weight": "700" }, svg).textContent = t(T.montTitle);
          svgEl("rect", { x: 208, y: 26, width: 184, height: 214, rx: 4, fill: "var(--surface-2)", stroke: "var(--line-strong)", "stroke-width": "1.2" }, svg);
          /* Mountain triangle: base y=225, peak y=50 */
          svgEl("polygon", { points: "220,225 300,52 380,225", fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "1.6" }, svg);

          var shiftPx = (wt / 3.5) * 62;
          /* 3 elevation bands clipped cleanly onto mountain shape */
          var montTop = 52;
          var band3Top = Math.max(montTop, 56 - shiftPx * 0.45);
          var band3Bot = Math.max(montTop, 98 - shiftPx);
          if (band3Bot > band3Top + 3) {
            var wTop = (band3Top - 52) / 173 * 80;
            var wBot = (band3Bot - 52) / 173 * 80;
            svgEl("polygon", {
              points: (300 - wTop).toFixed(1) + "," + band3Top.toFixed(1) + " " + (300 + wTop).toFixed(1) + "," + band3Top.toFixed(1) + " " +
                (300 + wBot).toFixed(1) + "," + band3Bot.toFixed(1) + " " + (300 - wBot).toFixed(1) + "," + band3Bot.toFixed(1),
              fill: "var(--ahl)", "fill-opacity": "0.65"
            }, svg);
          }
          var band2Top = Math.max(montTop, band3Bot);
          var band2Bot = Math.max(montTop, 160 - shiftPx);
          if (band2Bot > band2Top + 3) {
            var w2t = (band2Top - 52) / 173 * 80;
            var w2b = (band2Bot - 52) / 173 * 80;
            svgEl("polygon", {
              points: (300 - w2t).toFixed(1) + "," + band2Top.toFixed(1) + " " + (300 + w2t).toFixed(1) + "," + band2Top.toFixed(1) + " " +
                (300 + w2b).toFixed(1) + "," + band2Bot.toFixed(1) + " " + (300 - w2b).toFixed(1) + "," + band2Bot.toFixed(1),
              fill: "var(--theme-c)", "fill-opacity": "0.55"
            }, svg);
          }
          var band1Top = Math.max(montTop, band2Bot);
          if (225 > band1Top + 3) {
            var w1t = (band1Top - 52) / 173 * 80;
            svgEl("polygon", {
              points: (300 - w1t).toFixed(1) + "," + band1Top.toFixed(1) + " " + (300 + w1t).toFixed(1) + "," + band1Top.toFixed(1) + " 380,225 220,225",
              fill: "var(--theme-d)", "fill-opacity": "0.45"
            }, svg);
          }
          if (montPct < 25) {
            svgEl("text", { x: 300, y: 44, "text-anchor": "middle", "font-size": "11.5", "font-weight": "800", style: "fill:var(--bad)" }, svg).textContent = t(T.summitExt);
          }

          leg.innerHTML =
            '<li><i style="background:var(--ahl)"></i>' + esc(t(T.montKpi)) + '</li>' +
            '<li><i style="background:var(--theme-c)"></i>' + esc(t(T.midSlopeLbl)) + '</li>' +
            '<li><i style="background:var(--theme-d)"></i>' + esc(t(T.lowlandLbl)) + '</li>';
        }

        bWal.addEventListener("click", function () { s0.polarSpecies = "walrus"; drawPol(); });
        bPeng.addEventListener("click", function () { s0.polarSpecies = "penguin"; drawPol(); });
        slInp.addEventListener("input", function () { s0.polarTemp = clamp(parseFloat(slInp.value) || 0, 0, 3.5); drawPol(); });
        drawPol();
      }

      /* ---- (c) Coral Reef Bleaching & Ocean Acidification ---- */
      function buildCoral() {
        var sl1 = mkEl("div", "ce-sl");
        var l1 = mkEl("label", null, esc(t(T.co2Sl)));
        l1.setAttribute("for", uid + "-co2");
        var o1 = mkEl("output", null, s0.co2 + " ppm");
        var i1 = document.createElement("input");
        i1.type = "range"; i1.id = uid + "-co2"; i1.min = "280"; i1.max = "750"; i1.step = "10"; i1.value = String(s0.co2);
        sl1.appendChild(l1); sl1.appendChild(o1); sl1.appendChild(i1);
        subHost.appendChild(sl1);

        var sl2 = mkEl("div", "ce-sl");
        var l2 = mkEl("label", null, esc(t(T.sstSl)));
        l2.setAttribute("for", uid + "-sst");
        var o2 = mkEl("output", null, "+" + s0.sst.toFixed(1) + " °C");
        var i2 = document.createElement("input");
        i2.type = "range"; i2.id = uid + "-sst"; i2.min = "0.0"; i2.max = "2.5"; i2.step = "0.1"; i2.value = s0.sst.toFixed(1);
        sl2.appendChild(l2); sl2.appendChild(o2); sl2.appendChild(i2);
        subHost.appendChild(sl2);

        var kpis = mkEl("div", "ce-kpis");
        var kPh = mkEl("div", "ce-kpi");
        var kCa = mkEl("div", "ce-kpi");
        kpis.appendChild(kPh);
        kpis.appendChild(kCa);
        subHost.appendChild(kpis);

        var msg = mkEl("div", "ce-card");
        msg.setAttribute("aria-live", "polite");
        subHost.appendChild(msg);

        var det = mkEl("details", "ce-details");
        det.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><div class='ce-details-body'><p>" + esc(t(T.corDet)) + "</p></div>";
        subHost.appendChild(det);

        var exam = mkEl("p", "wl-exam", "<strong>" + esc(t(T.examBadge)) + ":</strong> " + esc(t(T.corExam)));
        subHost.appendChild(exam);

        function drawCor() {
          i1.value = String(s0.co2); o1.textContent = s0.co2 + " ppm";
          i2.value = s0.sst.toFixed(1); o2.textContent = "+" + s0.sst.toFixed(1) + " °C";

          /* Approx seawater pH = 8.20 - 0.36 * log2(co2/280) */
          var pH = 8.20 - 0.30 * (Math.log(s0.co2 / 280) / Math.LN2);
          var calcPct = Math.round(clamp(100 - (s0.co2 - 280) * 0.145, 25, 100));
          var zoopPct = Math.round(clamp(100 - Math.max(0, s0.sst - 0.7) * 65, 5, 100));
          var bleached = zoopPct < 45;
          var cls = bleached ? "bad" : ((calcPct < 75 || zoopPct < 80) ? "warn" : "good");

          kPh.className = "ce-kpi " + (pH < 7.98 ? "ce-kpi--bad" : (pH < 8.10 ? "ce-kpi--warn" : "ce-kpi--good"));
          kPh.innerHTML = "<span class='ce-kpi-k'>" + esc(t(T.phKpi)) + "</span><span class='ce-kpi-v'>" + pH.toFixed(2) + "</span>";
          kCa.className = "ce-kpi " + (calcPct < 60 ? "ce-kpi--bad" : (calcPct < 80 ? "ce-kpi--warn" : "ce-kpi--good"));
          kCa.innerHTML = "<span class='ce-kpi-k'>" + esc(t(T.calcKpi)) + "</span><span class='ce-kpi-v'>" + calcPct + "%</span>";

          msg.className = "ce-card ce-card--" + cls;
          msg.innerHTML = "<p>" + t(bleached ? T.corMsgBleach : (cls === "warn" ? T.corMsgStress : T.corMsgOk)) + "</p>";

          svgHost.innerHTML = "";
          var W = 400, H = 278;
          var svg = svgEl("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": t(T.mCoral) }, svgHost);

          svgEl("text", { x: 105, y: 18, "text-anchor": "middle", "font-size": "13", "font-weight": "700" }, svg).textContent = t(T.corTitle);
          svgEl("rect", { x: 10, y: 26, width: 190, height: 224, rx: 4, fill: "var(--accent-soft)", "fill-opacity": "0.55", stroke: "var(--line-strong)", "stroke-width": "1.2" }, svg);

          /* CaCO3 reef skeleton base (thickness scales with calcification rate) */
          var skelH = 18 + (calcPct / 100) * 32;
          svgEl("rect", { x: 18, y: (242 - skelH).toFixed(1), width: 174, height: skelH.toFixed(1), rx: 4, fill: "var(--surface-2)", stroke: "var(--line-strong)", "stroke-width": "1.6" }, svg);
          svgEl("text", { x: 105, y: 235, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--muted)" }, svg).textContent = "CaCO₃ (" + calcPct + "%)";

          /* Coral polyp branches */
          var polypFill = zoopPct > 65 ? "var(--theme-d)" : (zoopPct > 35 ? "var(--warn-soft)" : "var(--surface)");
          var baseY = 242 - skelH;
          [56, 105, 154].forEach(function (cx) {
            svgEl("rect", { x: cx - 14, y: (baseY - 72).toFixed(1), width: 28, height: 72, rx: 12, fill: polypFill, stroke: "var(--ink-2)", "stroke-width": "1.4" }, svg);
            /* Tentacles */
            for (var tx = cx - 10; tx <= cx + 10; tx += 6) {
              svgEl("line", { x1: tx, y1: (baseY - 72).toFixed(1), x2: tx - 2, y2: (baseY - 86).toFixed(1), stroke: "var(--ink-2)", "stroke-width": "2" }, svg);
            }
            /* Symbiotic zooxanthellae dots inside vs expelled outside */
            var nIn = Math.round((zoopPct / 100) * 6);
            for (var d = 0; d < 6; d++) {
              var dx = cx - 6 + (d % 2) * 12;
              var dy = baseY - 18 - Math.floor(d / 2) * 18;
              if (d < nIn) {
                svgEl("circle", { cx: dx, cy: dy.toFixed(1), r: "3.2", fill: "var(--theme-c)" }, svg);
              } else {
                svgEl("circle", { cx: (cx + (d - 3) * 11).toFixed(1), cy: (baseY - 102 - d * 4).toFixed(1), r: "2.6", fill: "var(--theme-c)", "fill-opacity": "0.6" }, svg);
              }
            }
          });

          /* Right: Chemistry & Zooxanthellae bars */
          svgEl("text", { x: 300, y: 18, "text-anchor": "middle", "font-size": "13", "font-weight": "700" }, svg).textContent = t(T.corChemTitle);
          var bars = [
            { lbl: t(T.corPhLbl) + ": " + pH.toFixed(2), pct: clamp((pH - 7.7) / 0.55 * 100, 5, 100), col: pH < 7.98 ? "var(--bad)" : "var(--theme-a)" },
            { lbl: t(T.corCo3Lbl) + ": " + calcPct + "%", pct: calcPct, col: calcPct < 60 ? "var(--bad)" : "var(--accent)" },
            { lbl: t(T.corZoopLbl) + ": " + zoopPct + "%", pct: zoopPct, col: zoopPct < 45 ? "var(--bad)" : "var(--theme-c)" }
          ];
          bars.forEach(function (b, idx) {
            var y = 56 + idx * 66;
            svgEl("text", { x: 218, y: y, "font-size": "12", "font-weight": "700" }, svg).textContent = b.lbl;
            svgEl("rect", { x: 218, y: y + 8, width: 168, height: 22, rx: 3, fill: "var(--surface-2)", stroke: "var(--line)", "stroke-width": "1" }, svg);
            svgEl("rect", { x: 218, y: y + 8, width: ((b.pct / 100) * 168).toFixed(1), height: 22, rx: 3, fill: b.col, "fill-opacity": "0.88" }, svg);
          });

          leg.innerHTML =
            '<li><i style="background:var(--theme-c)"></i>' + esc(t(T.zoopLegLbl)) + '</li>' +
            '<li><i style="background:var(--surface);border-color:var(--ink-2)"></i>' + esc(t(T.bleachLegLbl)) + '</li>';
        }

        i1.addEventListener("input", function () { s0.co2 = clamp(parseInt(i1.value, 10) || 430, 280, 750); drawCor(); });
        i2.addEventListener("input", function () { s0.sst = clamp(parseFloat(i2.value) || 0, 0, 2.5); drawCor(); });
        drawCor();
      }

      modBtns.feed.addEventListener("click", function () { s0.mode = "feed"; renderMod0(); });
      modBtns.polar.addEventListener("click", function () { s0.mode = "polar"; renderMod0(); });
      modBtns.coral.addEventListener("click", function () { s0.mode = "coral"; renderMod0(); });
      renderMod0();
    }

    /* ==================== TAB 1 (AHL): PHENOLOGY, BARK BEETLE, TAWNY OWL ==================== */
    function buildTab1() {
      var svgHost = mkEl("div");
      var leg = mkEl("ul", "wl-legend");
      stage.appendChild(svgHost);
      stage.appendChild(leg);

      panel.appendChild(mkEl("div", "ce-lbl", esc(t(T.ahlModeLbl))));
      var modRow = mkEl("div", "ce-grid3");
      modRow.setAttribute("role", "group");
      var modBtns = {};
      [["phen", T.mPhen], ["beetle", T.mBeetle], ["owl", T.mOwl]].forEach(function (p) {
        var b = mkEl("button", "ce-btn ce-btn--ahl", esc(t(p[1])));
        b.type = "button";
        modBtns[p[0]] = b;
        modRow.appendChild(b);
      });
      panel.appendChild(modRow);

      var subHost = mkEl("div", "wl-panel");
      panel.appendChild(subHost);

      var subCleanups = [];
      function clearSub() {
        while (subCleanups.length) {
          try { subCleanups.pop()(); } catch (e) { /* ignore */ }
        }
        subHost.innerHTML = "";
      }
      tabCleanups.push(clearSub);

      function renderMod1() {
        Object.keys(modBtns).forEach(function (k) {
          modBtns[k].setAttribute("aria-pressed", s1.mode === k ? "true" : "false");
        });
        clearSub();
        if (s1.mode === "phen") buildPhenology();
        else if (s1.mode === "beetle") buildBeetle();
        else buildOwl();
      }

      /* ---- (a) Phenology Trophic Mismatch ---- */
      function buildPhenology() {
        subHost.appendChild(mkEl("div", "ce-lbl", esc(t(T.pairLbl))));
        var pRow = mkEl("div", "ce-grid2");
        pRow.setAttribute("role", "group");
        var bRein = mkEl("button", "ce-btn", esc(t(T.pairReindeer)));
        bRein.type = "button";
        var bTit = mkEl("button", "ce-btn", esc(t(T.pairTit)));
        bTit.type = "button";
        pRow.appendChild(bRein);
        pRow.appendChild(bTit);
        subHost.appendChild(pRow);

        var slBox = mkEl("div", "ce-sl");
        var slLbl = mkEl("label", null, esc(t(T.sprTempSl)));
        slLbl.setAttribute("for", uid + "-spr");
        var slOut = mkEl("output", null, "+" + s1.sprTemp.toFixed(1) + " °C");
        var slInp = document.createElement("input");
        slInp.type = "range"; slInp.id = uid + "-spr"; slInp.min = "0.0"; slInp.max = "4.0"; slInp.step = "0.2"; slInp.value = s1.sprTemp.toFixed(1);
        slBox.appendChild(slLbl); slBox.appendChild(slOut); slBox.appendChild(slInp);
        subHost.appendChild(slBox);

        var kpis = mkEl("div", "ce-kpis");
        var k1 = mkEl("div", "ce-kpi");
        var k2 = mkEl("div", "ce-kpi");
        kpis.appendChild(k1);
        kpis.appendChild(k2);
        subHost.appendChild(kpis);

        var msg = mkEl("div", "ce-card");
        msg.setAttribute("aria-live", "polite");
        subHost.appendChild(msg);

        var det = mkEl("details", "ce-details");
        det.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><div class='ce-details-body'><p>" + esc(t(T.phDet)) + "</p></div>";
        subHost.appendChild(det);

        var exam = mkEl("p", "wl-exam", "<strong>" + esc(t(T.examBadge)) + ":</strong> " + esc(t(T.phExam)));
        subHost.appendChild(exam);

        function gauss(x, mu, sig) { return Math.exp(-0.5 * Math.pow((x - mu) / sig, 2)); }

        function drawPhen() {
          bRein.setAttribute("aria-pressed", s1.pair === "reindeer" ? "true" : "false");
          bTit.setAttribute("aria-pressed", s1.pair === "tit" ? "true" : "false");
          slInp.value = s1.sprTemp.toFixed(1);
          slOut.textContent = "+" + s1.sprTemp.toFixed(1) + " °C";

          var advRes = Math.round(s1.sprTemp * 6.5); // days earlier
          var advCon = s1.pair === "reindeer" ? Math.round(s1.sprTemp * 0.6) : Math.round(s1.sprTemp * 1.6);
          var gap = Math.max(0, advRes - advCon);
          var cls = gap >= 12 ? "bad" : (gap >= 5 ? "warn" : "good");

          k1.className = "ce-kpi";
          k1.innerHTML = "<span class='ce-kpi-k'>" + esc(t(T.phShiftKpi)) + "</span><span class='ce-kpi-v'>" + esc(fmt(t(T.daysEarlier), { d: advRes })) + "</span>";
          k2.className = "ce-kpi ce-kpi--" + cls;
          k2.innerHTML = "<span class='ce-kpi-k'>" + esc(t(T.phGapKpi)) + "</span><span class='ce-kpi-v'>" + esc(fmt(t(T.daysGap), { d: gap })) + "</span>";

          msg.className = "ce-card ce-card--" + cls;
          msg.innerHTML = "<p>" + t(s1.pair === "reindeer" ? T.phMsgReindeer : T.phMsgTit) + "</p>";

          svgHost.innerHTML = "";
          var W = 400, H = 278;
          var svg = svgEl("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": t(T.mPhen) }, svgHost);

          var Lx = 46, Rx = 384, Ty = 34, By = 236;
          var pw = Rx - Lx, ph = By - Ty;
          /* Day range: 0..120 (Apr 1 to Jul 30), baseline peak at Day 65 */
          function dx(d) { return Lx + (d / 120) * pw; }
          function dy(v) { return By - v * ph * 0.85; }

          T.phMonths.forEach(function (m, idx) {
            var xx = Lx + (idx / 4) * pw;
            svgEl("line", { x1: xx.toFixed(1), y1: Ty, x2: xx.toFixed(1), y2: By, stroke: "var(--line)", "stroke-width": "1" }, svg);
            svgEl("text", { x: (xx + pw / 8).toFixed(1), y: By + 17, "text-anchor": "middle", "font-size": "12", "font-weight": "700" }, svg).textContent = t(m);
          });
          svgEl("line", { x1: Lx, y1: Ty, x2: Lx, y2: By, stroke: "var(--ink)", "stroke-width": "1.5" }, svg);
          svgEl("line", { x1: Lx, y1: By, x2: Rx, y2: By, stroke: "var(--ink)", "stroke-width": "1.5" }, svg);

          var muRes = 68 - advRes;
          var muCon = 68 - advCon;

          var resPts = [], conPts = [], ovPts = [Lx.toFixed(1) + "," + By];
          for (var d = 0; d <= 120; d += 2) {
            var yr = gauss(d, muRes, 13);
            var yc = gauss(d, muCon, 13);
            var yo = Math.min(yr, yc);
            resPts.push(dx(d).toFixed(1) + "," + dy(yr).toFixed(1));
            conPts.push(dx(d).toFixed(1) + "," + dy(yc).toFixed(1));
            ovPts.push(dx(d).toFixed(1) + "," + dy(yo).toFixed(1));
          }
          ovPts.push(Rx.toFixed(1) + "," + By);

          svgEl("polygon", { points: ovPts.join(" "), fill: "var(--good)", "fill-opacity": "0.24" }, svg);
          svgEl("polyline", { fill: "none", stroke: "var(--theme-c)", "stroke-width": "3", points: resPts.join(" ") }, svg);
          svgEl("polyline", { fill: "none", stroke: "var(--theme-d)", "stroke-width": "3", "stroke-dasharray": "6 3", points: conPts.join(" ") }, svg);

          var xR = dx(muRes), xC = dx(muCon);
          svgEl("line", { x1: xR.toFixed(1), y1: dy(1) - 10, x2: xR.toFixed(1), y2: By, stroke: "var(--theme-c)", "stroke-width": "1.2", "stroke-dasharray": "3 3" }, svg);
          svgEl("line", { x1: xC.toFixed(1), y1: dy(1) - 10, x2: xC.toFixed(1), y2: By, stroke: "var(--theme-d)", "stroke-width": "1.2", "stroke-dasharray": "3 3" }, svg);

          if (gap >= 3) {
            var arrY = Ty + 18;
            svgEl("line", { x1: xR.toFixed(1), y1: arrY, x2: xC.toFixed(1), y2: arrY, stroke: "var(--bad)", "stroke-width": "2.4" }, svg);
            svgEl("text", { x: ((xR + xC) / 2).toFixed(1), y: arrY - 6, "text-anchor": "middle", "font-size": "12", "font-weight": "800", style: "fill:var(--bad)" }, svg).textContent = fmt(t(T.phGapLbl), { d: gap });
          }

          leg.innerHTML =
            '<li><i class="ce-sw-line" style="border-top-color:var(--theme-c)"></i>' + esc(t(T.phResCurve)) + '</li>' +
            '<li><i class="ce-sw-dash" style="border-top-color:var(--theme-d)"></i>' + esc(t(T.phConCurve)) + '</li>';
        }

        bRein.addEventListener("click", function () { s1.pair = "reindeer"; drawPhen(); });
        bTit.addEventListener("click", function () { s1.pair = "tit"; drawPhen(); });
        slInp.addEventListener("input", function () { s1.sprTemp = clamp(parseFloat(slInp.value) || 0, 0, 4.0); drawPhen(); });
        drawPhen();
      }

      /* ---- (b) Spruce Bark Beetle Generations ---- */
      function buildBeetle() {
        var slBox = mkEl("div", "ce-sl");
        var slLbl = mkEl("label", null, esc(t(T.sumTempSl)));
        slLbl.setAttribute("for", uid + "-sum");
        var slOut = mkEl("output", null, "+" + s1.sumTemp.toFixed(1) + " °C");
        var slInp = document.createElement("input");
        slInp.type = "range"; slInp.id = uid + "-sum"; slInp.min = "0.0"; slInp.max = "3.5"; slInp.step = "0.1"; slInp.value = s1.sumTemp.toFixed(1);
        slBox.appendChild(slLbl); slBox.appendChild(slOut); slBox.appendChild(slInp);
        subHost.appendChild(slBox);

        var kpis = mkEl("div", "ce-kpis");
        var k1 = mkEl("div", "ce-kpi");
        var k2 = mkEl("div", "ce-kpi");
        kpis.appendChild(k1);
        kpis.appendChild(k2);
        subHost.appendChild(kpis);

        var msg = mkEl("div", "ce-card");
        msg.setAttribute("aria-live", "polite");
        subHost.appendChild(msg);

        var det = mkEl("details", "ce-details");
        det.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><div class='ce-details-body'><p>" + esc(t(T.btDet)) + "</p></div>";
        subHost.appendChild(det);

        var exam = mkEl("p", "wl-exam", "<strong>" + esc(t(T.examBadge)) + ":</strong> " + esc(t(T.btExam)));
        subHost.appendChild(exam);

        function drawBeetle() {
          var st = s1.sumTemp;
          slInp.value = st.toFixed(1);
          slOut.textContent = "+" + st.toFixed(1) + " °C";

          var gens = +(1.0 + (st / 3.5) * 1.5).toFixed(1);
          var outbreak = gens >= 1.8;

          k1.className = "ce-kpi " + (outbreak ? "ce-kpi--bad" : "ce-kpi--good");
          k1.innerHTML = "<span class='ce-kpi-k'>" + esc(t(T.btGenKpi)) + "</span><span class='ce-kpi-v'>" + esc(fmt(t(T.btYrFmt), { n: gens.toFixed(1) })) + "</span>";
          k2.className = "ce-kpi " + (outbreak ? "ce-kpi--bad" : "ce-kpi--good");
          k2.innerHTML = "<span class='ce-kpi-k'>" + esc(t(T.btForKpi)) + "</span><span class='ce-kpi-v'>" + esc(t(outbreak ? T.btHighRisk : T.btLowRisk)) + "</span>";

          msg.className = "ce-card " + (outbreak ? "ce-card--bad" : "ce-card--good");
          msg.innerHTML = "<p>" + t(outbreak ? T.btMsgHigh : T.btMsgLow) + "</p>";

          svgHost.innerHTML = "";
          var W = 400, H = 278;
          var svg = svgEl("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": t(T.mBeetle) }, svgHost);

          /* Top: Life cycle arcs across May-Oct */
          var Lx = 30, Rx = 370, baseL = 128;
          svgEl("line", { x1: Lx, y1: baseL, x2: Rx, y2: baseL, stroke: "var(--ink)", "stroke-width": "1.6" }, svg);
          T.btMonths.forEach(function (m, idx) {
            var xx = Lx + (idx / 5) * (Rx - Lx);
            svgEl("line", { x1: xx.toFixed(1), y1: baseL - 4, x2: xx.toFixed(1), y2: baseL + 4, stroke: "var(--ink-2)", "stroke-width": "1.2" }, svg);
            svgEl("text", { x: xx.toFixed(1), y: baseL + 17, "text-anchor": "middle", "font-size": "12", "font-weight": "700" }, svg).textContent = t(m);
          });

          var cycleLen = (Rx - Lx) / gens;
          var cols = ["var(--theme-c)", "var(--warn)", "var(--bad)"];
          var lbls = [T.btGen1, T.btGen2, T.btGen3];
          var numFull = Math.ceil(gens);
          for (var g = 0; g < Math.min(3, numFull); g++) {
            var x0 = Lx + g * cycleLen;
            var x1 = Math.min(Rx, x0 + cycleLen);
            if (x1 <= x0 + 12) break;
            var mid = (x0 + x1) / 2;
            svgEl("path", {
              d: "M" + x0.toFixed(1) + "," + baseL + " Q" + mid.toFixed(1) + ",30 " + x1.toFixed(1) + "," + baseL,
              fill: cols[g], "fill-opacity": "0.18", stroke: cols[g], "stroke-width": "2.8"
            }, svg);
            svgEl("text", { x: mid.toFixed(1), y: 66, "text-anchor": "middle", "font-size": "12", "font-weight": "800", style: "fill:" + cols[g] }, svg).textContent = t(lbls[g]);
          }

          /* Bottom: Spruce stand + beetle density bar */
          var densFrac = clamp(Math.pow(gens / 2.5, 2.2), 0.12, 1.0);
          var barX = 40, barW = 320, barY = 178, barH = 24;
          svgEl("rect", { x: barX, y: barY, width: barW, height: barH, rx: 3, fill: "var(--surface-2)", stroke: "var(--line-strong)", "stroke-width": "1.2" }, svg);
          svgEl("rect", { x: barX, y: barY, width: (densFrac * barW).toFixed(1), height: barH, rx: 3, fill: outbreak ? "var(--bad)" : "var(--theme-c)", "fill-opacity": "0.88" }, svg);

          /* Resin defence limit threshold at 45% */
          var thrX = barX + 0.45 * barW;
          svgEl("line", { x1: thrX.toFixed(1), y1: barY - 8, x2: thrX.toFixed(1), y2: barY + barH + 8, stroke: "var(--warn)", "stroke-width": "2.4", "stroke-dasharray": "4 3" }, svg);
          svgEl("text", { x: thrX.toFixed(1), y: barY - 13, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--warn)" }, svg).textContent = t(T.btDefThresh);

          /* Spruce trees visual along bottom */
          for (var tx = 58; tx <= 342; tx += 36) {
            var killed = outbreak && tx > 120;
            svgEl("rect", { x: tx - 2, y: 244, width: 4, height: 18, fill: "var(--lvl-4)" }, svg);
            svgEl("polygon", { points: tx + ",216 " + (tx - 12) + ",246 " + (tx + 12) + ",246", fill: killed ? "var(--bad)" : "var(--theme-c)", "fill-opacity": killed ? "0.7" : "0.88" }, svg);
          }

          leg.innerHTML =
            '<li><i style="background:var(--theme-c)"></i>' + esc(t(T.btGen1)) + '</li>' +
            '<li><i style="background:var(--warn)"></i>' + esc(t(T.btGen2)) + '</li>' +
            '<li><i style="background:var(--bad)"></i>' + esc(t(T.btHighRisk)) + '</li>';
        }

        slInp.addEventListener("input", function () { s1.sumTemp = clamp(parseFloat(slInp.value) || 0, 0, 3.5); drawBeetle(); });
        drawBeetle();
      }

      /* ---- (c) Tawny Owl Evolution in Finland ---- */
      function buildOwl() {
        var slBox = mkEl("div", "ce-sl");
        var slLbl = mkEl("label", null, esc(t(T.owlYrSl)));
        slLbl.setAttribute("for", uid + "-oyr");
        var slOut = mkEl("output", null, String(s1.owlYear));
        var slInp = document.createElement("input");
        slInp.type = "range"; slInp.id = uid + "-oyr"; slInp.min = "1960"; slInp.max = "2020"; slInp.step = "5"; slInp.value = String(s1.owlYear);
        slBox.appendChild(slLbl); slBox.appendChild(slOut); slBox.appendChild(slInp);
        subHost.appendChild(slBox);

        var playRow = mkEl("div", "ce-grid2");
        var btnPlay = mkEl("button", "ce-btn");
        btnPlay.type = "button";
        var btnReset = mkEl("button", "ce-btn", "↺ " + esc(t(T.reset)));
        btnReset.type = "button";
        playRow.appendChild(btnPlay);
        playRow.appendChild(btnReset);
        subHost.appendChild(playRow);

        var kpis = mkEl("div", "ce-kpis");
        var k1 = mkEl("div", "ce-kpi");
        var k2 = mkEl("div", "ce-kpi");
        kpis.appendChild(k1);
        kpis.appendChild(k2);
        subHost.appendChild(kpis);

        var msg = mkEl("div", "ce-card");
        msg.setAttribute("aria-live", "polite");
        subHost.appendChild(msg);

        var det = mkEl("details", "ce-details");
        det.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><div class='ce-details-body'><p>" + esc(t(T.owlDet)) + "</p></div>";
        subHost.appendChild(det);

        var exam = mkEl("p", "wl-exam", "<strong>" + esc(t(T.examBadge)) + ":</strong> " + esc(t(T.owlExam)));
        subHost.appendChild(exam);

        var raf = 0, lastTs = 0, vis = true, io = null, accSec = 0;

        function syncPlayBtn() {
          btnPlay.innerHTML = s1.playing ? ("⏸ " + esc(t(T.pause))) : ("▶ " + esc(t(T.play)));
          btnPlay.setAttribute("aria-pressed", s1.playing ? "true" : "false");
        }

        function drawOwl() {
          slInp.value = String(s1.owlYear);
          slOut.textContent = String(s1.owlYear);
          syncPlayBtn();

          var st = owlStats(s1.owlYear);
          var late = s1.owlYear >= 1995;

          k1.className = "ce-kpi " + (st.snow < 30 ? "ce-kpi--warn" : "ce-kpi--good");
          k1.innerHTML = "<span class='ce-kpi-k'>" + esc(t(T.owlSnowKpi)) + "</span><span class='ce-kpi-v'>" + st.snow + " cm</span>";
          k2.className = "ce-kpi " + (st.brown >= 50 ? "ce-kpi--warn" : "");
          k2.innerHTML = "<span class='ce-kpi-k'>" + esc(t(T.owlMorphKpi)) + "</span><span class='ce-kpi-v'>" + st.brown + "% / " + st.grey + "%</span>";

          msg.className = "ce-card " + (late ? "ce-card--warn" : "ce-card--good");
          msg.innerHTML = "<p>" + t(late ? T.owlMsgLate : T.owlMsgEarly) + "</p>";

          svgHost.innerHTML = "";
          var W = 400, H = 278;
          var svg = svgEl("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": t(T.mOwl) }, svgHost);

          /* Left: Finland snow scene + Brown vs Grey owl morphs */
          svgEl("text", { x: 80, y: 18, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700" }, svg).textContent = fmt(t(T.owlSceneTitle), { y: s1.owlYear });
          svgEl("rect", { x: 8, y: 26, width: 144, height: 224, rx: 4, fill: "var(--surface-2)", stroke: "var(--line-strong)", "stroke-width": "1.2" }, svg);
          /* Bark ground */
          svgEl("rect", { x: 8, y: 214, width: 144, height: 36, fill: "var(--lvl-4)", "fill-opacity": "0.65" }, svg);
          /* Snow cover thickness */
          var snowH = (st.snow / 45) * 34;
          if (snowH > 1) {
            svgEl("rect", { x: 8, y: (218 - snowH).toFixed(1), width: 144, height: snowH.toFixed(1), fill: "var(--surface)", stroke: "var(--line-strong)", "stroke-width": "1" }, svg);
          }
          /* Tree trunk behind owls */
          svgEl("rect", { x: 64, y: 34, width: 30, height: 150, fill: "var(--lvl-4)", "fill-opacity": "0.8" }, svg);

          function drawOwlIcon(ox, oy, isBrown) {
            var g = svgEl("g", { transform: "translate(" + ox + "," + oy + ")" }, svg);
            svgEl("ellipse", { cx: "0", cy: "0", rx: "15", ry: "20", fill: isBrown ? "var(--theme-d)" : "var(--line-strong)", stroke: "var(--ink)", "stroke-width": "1.3" }, g);
            svgEl("circle", { cx: "-5", cy: "-7", r: "4", fill: "var(--surface)" }, g);
            svgEl("circle", { cx: "5", cy: "-7", r: "4", fill: "var(--surface)" }, g);
            svgEl("circle", { cx: "-5", cy: "-7", r: "1.8", fill: "var(--ink)" }, g);
            svgEl("circle", { cx: "5", cy: "-7", r: "1.8", fill: "var(--ink)" }, g);
            svgEl("polygon", { points: "-2,-2 2,-2 0,3", fill: "var(--warn)" }, g);
          }
          drawOwlIcon(46, 118, false);
          drawOwlIcon(112, 118, true);
          svgEl("text", { x: 46, y: 156, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--muted)" }, svg).textContent = st.grey + "%";
          svgEl("text", { x: 112, y: 156, "text-anchor": "middle", "font-size": "12", "font-weight": "800", style: "fill:var(--theme-d)" }, svg).textContent = st.brown + "%";

          /* Right: Historical Trend Chart 1960–2020 */
          svgEl("text", { x: 280, y: 18, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700" }, svg).textContent = t(T.owlChartTitle);
          var Lx = 192, Rx = 362, Ty = 34, By = 236;
          var pw = Rx - Lx, ph = By - Ty;
          function yx(y) { return Lx + ((y - 1960) / 60) * pw; }
          function yp(p) { return By - (p / 100) * ph; }
          function ys(cm) { return By - (clamp(cm, 0, 50) / 50) * ph; }

          [0, 25, 50, 75, 100].forEach(function (pv) {
            var yy = yp(pv);
            svgEl("line", { x1: Lx, y1: yy.toFixed(1), x2: Rx, y2: yy.toFixed(1), stroke: "var(--line)", "stroke-width": "1" }, svg);
            svgEl("text", { x: Lx - 4, y: (yy + 4).toFixed(1), "text-anchor": "end", "font-size": "10.5", style: "fill:var(--muted)" }, svg).textContent = pv + "%";
          });
          [0, 25, 50].forEach(function (cv) {
            var cy2 = ys(cv);
            svgEl("text", { x: Rx + 4, y: (cy2 + 4).toFixed(1), "text-anchor": "start", "font-size": "10", "font-weight": "700", style: "fill:var(--accent)" }, svg).textContent = cv + "cm";
          });
          [1960, 1980, 2000, 2020].forEach(function (yv) {
            svgEl("text", { x: yx(yv).toFixed(1), y: By + 16, "text-anchor": "middle", "font-size": "11", style: "fill:var(--muted)" }, svg).textContent = String(yv);
          });
          svgEl("line", { x1: Lx, y1: Ty, x2: Lx, y2: By, stroke: "var(--ink)", "stroke-width": "1.5" }, svg);
          svgEl("line", { x1: Rx, y1: Ty, x2: Rx, y2: By, stroke: "var(--accent)", "stroke-width": "1.3" }, svg);
          svgEl("line", { x1: Lx, y1: By, x2: Rx, y2: By, stroke: "var(--ink)", "stroke-width": "1.5" }, svg);

          var bPts = [], gPts = [], sPts = [];
          for (var y = 1960; y <= 2020; y += 5) {
            var os = owlStats(y);
            var xx = yx(y).toFixed(1);
            bPts.push(xx + "," + yp(os.brown).toFixed(1));
            gPts.push(xx + "," + yp(os.grey).toFixed(1));
            sPts.push(xx + "," + ys(os.snow).toFixed(1));
          }
          svgEl("polyline", { fill: "none", stroke: "var(--accent)", "stroke-width": "2.2", "stroke-dasharray": "4 3", points: sPts.join(" ") }, svg);
          svgEl("polyline", { fill: "none", stroke: "var(--muted)", "stroke-width": "2.6", points: gPts.join(" ") }, svg);
          svgEl("polyline", { fill: "none", stroke: "var(--theme-d)", "stroke-width": "3", points: bPts.join(" ") }, svg);

          var cx = yx(s1.owlYear);
          svgEl("line", { x1: cx.toFixed(1), y1: Ty, x2: cx.toFixed(1), y2: By, stroke: "var(--ink)", "stroke-width": "1.5", "stroke-dasharray": "4 3" }, svg);
          svgEl("circle", { cx: cx.toFixed(1), cy: yp(st.brown).toFixed(1), r: "4.5", fill: "var(--theme-d)", stroke: "var(--surface)", "stroke-width": "1.5" }, svg);

          leg.innerHTML =
            '<li><i class="ce-sw-line" style="border-top-color:var(--theme-d)"></i>' + esc(t(T.owlBrown)) + '</li>' +
            '<li><i class="ce-sw-line" style="border-top-color:var(--muted)"></i>' + esc(t(T.owlGrey)) + '</li>' +
            '<li><i class="ce-sw-dash" style="border-top-color:var(--accent)"></i>' + esc(t(T.owlSnow)) + '</li>';
        }

        function stopAnim() {
          s1.playing = false;
          if (raf) { cancelAnimationFrame(raf); raf = 0; }
          syncPlayBtn();
        }
        function tick(ts) {
          raf = 0;
          if (dead || activeTab !== 1 || s1.mode !== "owl" || !s1.playing || !vis) return;
          var dt = lastTs ? Math.min(0.1, (ts - lastTs) / 1000) : 0;
          lastTs = ts;
          accSec += dt;
          if (accSec >= 0.35) {
            accSec = 0;
            if (s1.owlYear < 2020) {
              s1.owlYear = Math.min(2020, s1.owlYear + 5);
              drawOwl();
            } else {
              stopAnim();
              return;
            }
          }
          raf = requestAnimationFrame(tick);
        }
        function startAnim() {
          if (s1.owlYear >= 2020) s1.owlYear = 1960;
          s1.playing = true;
          accSec = 0;
          lastTs = 0;
          drawOwl();
          if (vis && !raf) raf = requestAnimationFrame(tick);
        }

        if (typeof IntersectionObserver !== "undefined") {
          io = new IntersectionObserver(function (entries) {
            vis = entries[0] && entries[0].isIntersecting;
            if (vis && s1.playing && !raf) { lastTs = 0; raf = requestAnimationFrame(tick); }
          }, { threshold: 0.05 });
          io.observe(el);
        }

        slInp.addEventListener("input", function () {
          stopAnim();
          s1.owlYear = clamp(parseInt(slInp.value, 10) || 1960, 1960, 2020);
          drawOwl();
        });
        btnPlay.addEventListener("click", function () {
          if (s1.playing) stopAnim();
          else startAnim();
        });
        btnReset.addEventListener("click", function () {
          stopAnim();
          s1.owlYear = 1960;
          drawOwl();
        });

        subCleanups.push(function () {
          if (raf) { cancelAnimationFrame(raf); raf = 0; }
          if (io) { io.disconnect(); io = null; }
        });

        if (reduced()) s1.playing = false;
        drawOwl();
      }

      modBtns.phen.addEventListener("click", function () { s1.mode = "phen"; renderMod1(); });
      modBtns.beetle.addEventListener("click", function () { s1.mode = "beetle"; renderMod1(); });
      modBtns.owl.addEventListener("click", function () { s1.mode = "owl"; renderMod1(); });
      renderMod1();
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

  IB.registerWidget("climate-ecosystems", {
    title: L(
      "Climate feedbacks, polar ice, coral reefs & phenology",
      "気候フィードバック・極氷・サンゴ・生物季節",
      "氣候反饋、極冰、珊瑚礁與物候錯配",
      "기후 피드백, 극지 빙하, 산호초 및 계절 불일치"
    ),
    mount: mount
  });
})();
