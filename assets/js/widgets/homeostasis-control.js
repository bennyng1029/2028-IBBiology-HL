/* Widget: homeostasis-control — IB Biology D3.3 Homeostasis.
   Tab 0 (SL): (a) Blood glucose negative feedback (pancreas beta/alpha cells, insulin/glucagon,
     liver/muscle glycogen storage/release) across Healthy, Type 1 & Type 2 diabetes, and
     (b) Human thermoregulation (5–42 °C: thermoreceptors, hypothalamus, pituitary/thyroxin,
     vasoconstriction/vasodilation, shivering, brown adipose uncoupled respiration, sweating, piloerection).
   Tab 1 (AHL): (a) Kidney nephron osmoregulation (glomerulus/Bowman's capsule ultrafiltration,
     PCT 100% glucose reabsorption, Loop of Henle 300->1200 mOsm L^-1 medullary gradient, ADH &
     aquaporins in collecting duct) and (b) Organ blood flow redistribution across Sleep, Wakeful rest,
     and Vigorous activity (skeletal muscle, gut, brain, kidneys — highlighting constant brain flow).
   Honours ctx.options.tab (0 | 1). Uses only main.css CSS tokens. */
(function () {
  "use strict";

  var L = function (en, ja, zh, ko) { return { en: en, ja: ja, zh: zh, ko: ko }; };
  var CSS_ID = "w-homeostasis-control-css";

  var CSS = [
    ".w-homeostasis-control{color:var(--ink);font-size:.94rem;line-height:1.45;max-width:100%;overflow-x:clip}",
    ".w-homeostasis-control,.w-homeostasis-control *{box-sizing:border-box}",
    ".w-homeostasis-control [hidden]{display:none!important}",
    ".w-homeostasis-control .wl-tabs button,.w-homeostasis-control .wl-tabs [role=tab]{min-height:40px;display:inline-flex;align-items:center;gap:.35rem}",
    ".w-homeostasis-control .hc-ahl{display:inline-block;padding:.05rem .35rem;border-radius:var(--radius);background:var(--ahl-soft);color:var(--ahl);border:1px solid var(--ahl);font-size:.68rem;font-weight:700;line-height:1.25;letter-spacing:.04em}",
    ".w-homeostasis-control .wl-stage{display:grid;gap:.45rem;align-content:start;border-radius:var(--radius);padding:.35rem}",
    ".w-homeostasis-control .wl-stage svg{display:block;width:100%;height:auto;max-height:var(--stage-max);touch-action:manipulation}",
    ".w-homeostasis-control .wl-stage svg text{fill:var(--ink);font-family:inherit}",
    ".w-homeostasis-control .wl-panel{gap:.52rem}",
    ".w-homeostasis-control .hc-row{display:flex;flex-wrap:wrap;gap:.38rem;align-items:center}",
    ".w-homeostasis-control .hc-btn{font:inherit;font-size:.83rem;font-weight:700;min-height:40px;min-width:40px;padding:.34rem .64rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;line-height:1.2;display:inline-flex;align-items:center;justify-content:center;gap:.3rem;flex:1 1 auto;text-align:center}",
    ".w-homeostasis-control .hc-btn:hover:not(:disabled){background:var(--surface-2);border-color:var(--ink)}",
    ".w-homeostasis-control .hc-btn[aria-pressed='true']{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-homeostasis-control .hc-btn--sm{font-size:.79rem;padding:.28rem .5rem;flex:0 1 auto}",
    ".w-homeostasis-control .hc-pill{font:inherit;font-size:.79rem;font-weight:700;min-height:40px;min-width:40px;padding:.24rem .54rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;line-height:1.2}",
    ".w-homeostasis-control .hc-pill[aria-pressed='true']{background:var(--theme-d-soft);border-color:var(--theme-d);color:var(--theme-d)}",
    ".w-homeostasis-control button:focus-visible,.w-homeostasis-control input:focus-visible,.w-homeostasis-control summary:focus-visible,.w-homeostasis-control [tabindex]:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
    ".w-homeostasis-control .hc-slider{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.12rem .5rem;align-items:center;padding:.4rem .55rem;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius)}",
    ".w-homeostasis-control .hc-slider label{font-size:.85rem;font-weight:700;color:var(--ink)}",
    ".w-homeostasis-control .hc-slider output{font-variant-numeric:tabular-nums;font-weight:800;color:var(--accent-ink);white-space:nowrap;font-size:.86rem}",
    ".w-homeostasis-control .hc-slider input[type='range']{grid-column:1/-1;width:100%;min-height:40px;margin:0;accent-color:var(--accent);cursor:pointer}",
    ".w-homeostasis-control .hc-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.38rem}",
    ".w-homeostasis-control .hc-stat{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:.35rem .5rem;min-width:0}",
    ".w-homeostasis-control .hc-stat-k{display:block;font-size:.73rem;color:var(--muted);line-height:1.2}",
    ".w-homeostasis-control .hc-stat-v{display:block;font-size:.88rem;font-weight:700;line-height:1.25;margin-top:.1rem;overflow-wrap:break-word;font-variant-numeric:tabular-nums}",
    ".w-homeostasis-control .hc-card{background:var(--surface-2);border:1px solid var(--line);border-left:4px solid var(--theme-d);border-radius:var(--radius);padding:.48rem .65rem;font-size:.86rem;line-height:1.44}",
    ".w-homeostasis-control .hc-card--accent{background:var(--accent-soft);border-color:var(--accent);border-left-color:var(--accent)}",
    ".w-homeostasis-control .hc-card--good{background:var(--good-soft);border-color:var(--good);border-left-color:var(--good)}",
    ".w-homeostasis-control .hc-card--warn{background:var(--warn-soft);border-color:var(--warn);border-left-color:var(--warn)}",
    ".w-homeostasis-control .hc-card--bad{background:var(--bad-soft);border-color:var(--bad);border-left-color:var(--bad)}",
    ".w-homeostasis-control .hc-card p{margin:0}",
    ".w-homeostasis-control .hc-hit{cursor:pointer}",
    ".w-homeostasis-control .wl-legend i.hc-sw-line{width:1.25rem;height:0;border:0;border-radius:0;border-top:3px solid var(--ink)}",
    ".w-homeostasis-control .wl-exam{font-size:.84rem;line-height:1.42}",
    ".w-homeostasis-control details{border:1px solid var(--line);border-radius:var(--radius);background:var(--surface);font-size:.84rem}",
    ".w-homeostasis-control details summary{cursor:pointer;font-weight:700;color:var(--accent-ink);min-height:40px;padding:.35rem .65rem;display:flex;align-items:center}",
    ".w-homeostasis-control details p{margin:0;padding:.4rem .65rem .55rem;border-top:1px solid var(--line);line-height:1.44;color:var(--ink-2)}",
    ".w-homeostasis-control .hc-ref{font-size:.74rem;color:var(--muted);margin:0}",
    "@media(max-width:460px){.w-homeostasis-control .hc-stats{grid-template-columns:1fr}.w-homeostasis-control .hc-btn{font-size:.79rem;padding:.28rem .42rem}}",
    "@media(prefers-reduced-motion:reduce){.w-homeostasis-control *{transition:none!important;animation:none!important}}"
  ].join("\n");

  var T = {
    tabsAria: L("Homeostasis lab tabs", "恒常性ラボのタブ", "體內平衡實驗室分頁", "항상성 실험실 탭"),
    tab0: L("1. Glucose & thermoregulation", "1. 血糖値・体温調節", "1. 血糖與體溫調節", "1. 혈당과 체온 조절"),
    tab1: L("2. Nephron, ADH & blood flow", "2. 腎ネフロン・ADH・血流", "2. 腎元、ADH 與器官血流", "2. 네프론, ADH 및 장기 혈류"),
    ahl: L("AHL", "AHL", "AHL", "AHL"),
    exam: L("Exam", "試験の要点", "考試要點", "시험 핵심"),
    more: L("More detail", "くわしく見る", "更多資料", "자세히 보기"),
    play: L("Play", "再生", "播放", "재생"),
    pause: L("Pause", "一時停止", "暫停", "일시 정지"),

    /* ---- Tab 0a: Blood glucose & diabetes ---- */
    mGluc: L("Blood glucose (D3.3.3–4)", "血糖値と糖尿病 (D3.3.3–4)", "血糖與糖尿病 (D3.3.3–4)", "혈당과 당뇨병 (D3.3.3–4)"),
    mTherm: L("Thermoregulation (D3.3.5–6)", "体温調節 (D3.3.5–6)", "體溫調節 (D3.3.5–6)", "체온 조절 (D3.3.5–6)"),
    aria0Gluc: L("Blood glucose concentration over time and pancreatic insulin/glucagon negative feedback diagram", "血糖値の経時変化とインスリン・グルカゴンの負のフィードバック図", "血糖濃度隨時間變化及胰島素／胰高血糖素負反饋圖解", "시간에 따른 혈당 농도와 이자 인슐린·글루카곤 음성 피드백 그림"),
    aria0Therm: L("Human thermoregulation loop, skin cross-section and effector gauges", "ヒトの体温調節ループ・皮膚断面と効果器メーターの図", "人體體溫調節迴路、皮膚橫切面與效應器儀表圖", "사람 체온 조절 고리, 피부 단면과 반응기 계기판 그림"),
    profHealthy: L("Healthy", "健常", "健康", "정상"),
    profT1: L("Type 1 diabetes", "1型糖尿病", "1 型糖尿病", "1형 당뇨병"),
    profT2: L("Type 2 diabetes", "2型糖尿病", "I1 型糖尿病", "2형 당뇨병"),
    stimMeal: L("Meal spike", "食後の上昇", "進食升高", "식사 급등"),
    stimFast: L("Exercise / fast", "運動・空腹低下", "運動 / 禁食下降", "운동 / 공복 감소"),
    stimBase: L("Baseline", "基準状態", "基準狀態", "기저 상태"),
    timeSl: L("Elapsed time", "経過時間", "經過時間", "경과 시간"),
    yGluc: L("mmol dm⁻³", "mmol dm⁻³", "mmol dm⁻³", "mmol dm⁻³"),
    xMin: L("Time (min)", "時間 (分)", "時間 (分鐘)", "시간 (분)"),
    setPtLbl: L("Set point ~5", "基準値 ~5", "設定點 ~5", "기준점 ~5"),
    renalThr: L("Glycosuria >10", "尿糖閾値 >10", "尿糖閾值 >10", "당뇨 역치 >10"),
    pancreasSvg: L("Pancreas islets", "膵島 (ランゲルハンス島)", "胰島", "이자섬"),
    betaCellSvg: L("β cells → Insulin", "β細胞 → インスリン", "β 細胞 → 胰島素", "β 세포 → 인슐린"),
    alphaCellSvg: L("α cells → Glucagon", "α細胞 → グルカゴン", "α 細胞 → 胰高血糖素", "α 세포 → 글루카곤"),
    betaLostSvg: L("β cells destroyed!", "β細胞が破壊!", "β 細胞受損!", "β 세포 파괴!"),
    liverSvg: L("Liver & muscle", "肝臓・骨格筋", "肝臟與骨骼肌", "간과 골격근"),
    glycoStore: L("Glycogenesis (→ glycogen)", "グリコーゲン合成", "糖原合成", "글리코젠 합성"),
    glycoBreak: L("Glycogenolysis (→ glucose)", "グリコーゲン分解", "糖原分解", "글리코젠 분해"),
    resistTag: L("Receptor resistance!", "受容体抵抗性!", "受體抗性!", "수용체 저항성!"),
    kGlucVal: L("Blood glucose", "血糖値", "血糖濃度", "혈당 농도"),
    kDomHorm: L("Active hormone", "優位ホルモン", "主導激素", "우세 호르몬"),
    hInsulin: L("Insulin ↑ (GLUT4 open)", "インスリン ↑", "胰島素 ↑", "인슐린 ↑"),
    hGlucagon: L("Glucagon ↑", "グルカゴン ↑", "胰高血糖素 ↑", "글루카곤 ↑"),
    hNoneT1: L("No insulin (β loss)", "インスリン欠乏", "缺乏胰島素", "인슐린 결핍"),
    hResistT2: L("High insulin (resistant)", "インスリン高・抵抗性", "高胰島素但具抗性", "고인슐린(저항성)"),
    hBalanced: L("Balanced (~5 mmol dm⁻³)", "平衡状態 (~5)", "平衡狀態 (~5)", "균형(~5 mmol dm⁻³)"),
    arrIns: L("Insulin", "インスリン", "胰島素", "인슐린"),
    arrGluc: L("Glucagon", "グルカゴン", "胰高血糖素", "글루카곤"),
    arrNoIns: L("No insulin", "インスリン 0", "無胰島素", "인슐린 0"),
    arrBasal: L("Basal balance", "基礎平衡", "基礎平衡", "기저 균형"),
    glycoBasal: L("Steady (~5 mmol dm⁻³)", "約 5 mmol dm⁻³ で維持", "穩定 (~5 mmol dm⁻³)", "균형 유지 (~5 mmol dm⁻³)"),
    msgGlucHMeal: L("<b>Healthy + Meal:</b> Rising glucose stimulates pancreatic <b>β cells</b> to secrete <b>insulin</b>, activating GLUT4 uptake and <b>glycogenesis</b> (glucose → glycogen) in liver and skeletal muscle so blood glucose returns to ~5 mmol dm⁻³.", "<b>健常（食後）：</b>血糖上昇により膵島の<b>β細胞</b>が<b>インスリン</b>を分泌し、肝臓・骨格筋でのグルコース取り込みと<b>グリコーゲン合成</b>を促して約 5 mmol dm⁻³ に戻ります。", "<b>健康（餐後）：</b>血糖升高刺激胰島 <b>β 細胞</b>分泌<b>胰島素</b>，促進肝臟與骨骼肌攝取葡萄糖並進行<b>糖原合成</b>，使血糖回落至約 5 mmol dm⁻³。", "<b>정상(식후):</b> 혈당 상승이 이자 <b>β 세포</b>의 <b>인슐린</b> 분비를 자극해 간·골격근의 포도당 흡수와 <b>글리코젠 합성</b>을 촉진하므로 혈당이 ~5 mmol dm⁻³로 되돌아온다."),
    msgGlucHFast: L("<b>Healthy + Exercise/Fasting:</b> Falling glucose stimulates <b>α cells</b> to secrete <b>glucagon</b>, triggering liver <b>glycogenolysis</b> (glycogen → glucose) and gluconeogenesis to restore ~5 mmol dm⁻³.", "<b>健常（運動・空腹）：</b>血糖低下により<b>α細胞</b>が<b>グルカゴン</b>を分泌し、肝臓での<b>グリコーゲン分解</b>を促して約 5 mmol dm⁻³ を回復します。", "<b>健康（運動／禁食）：</b>血糖下降刺激 <b>α 細胞</b>分泌<b>胰高血糖素</b>，促進肝臟進行<b>糖原分解</b>釋出葡萄糖，將血糖回升至約 5 mmol dm⁻³。", "<b>정상(운동/공복):</b> 혈당 감소가 <b>α 세포</b>의 <b>글루카곤</b> 분비를 자극해 간의 <b>글리코젠 분해</b>를 일으켜 ~5 mmol dm⁻³를 회복한다."),
    msgGlucT1: L("<b>Type 1 diabetes (untreated):</b> Autoimmune destruction of pancreatic <b>β cells</b> eliminates <b>insulin</b> production. After a meal, glucose stays hyperglycaemic (&gt;10 mmol dm⁻³ → glycosuria &amp; thirst); management requires insulin injections/pumps.", "<b>1型糖尿病（未治療）：</b>自己免疫による<b>β細胞</b>破壊のため<b>インスリン</b>が分泌されず、食後に高血糖（&gt;10 mmol dm⁻³・尿糖）が続きます。インスリン投与が必要です。", "<b>1 型糖尿病（未治療）：</b>自體免疫破壞胰島 <b>β 細胞</b>導致缺乏<b>胰島素</b>，餐後持續高血糖（&gt;10 mmol dm⁻³ 引起尿糖與口渴），需注射胰島素治療。", "<b>1형 당뇨병(미치료):</b> 자가면역으로 <b>β 세포</b>가 파괴되어 <b>인슐린</b>을 만들지 못하므로 식후 고혈당(&gt;10 mmol dm⁻³, 당뇨)이 지속되며 인슐린 주사 치료가 필요하다."),
    msgGlucT2: L("<b>Type 2 diabetes:</b> β cells still secrete insulin, but target liver/muscle cells develop <b>insulin resistance</b> (blunted GLUT4 translocation), leaving blood glucose elevated. Managed via diet, exercise, and medications.", "<b>2型糖尿病：</b>インスリンは分泌されますが標的細胞に<b>インスリン抵抗性</b>が生じ、血糖が速やかに下がりません。食事・運動・薬物で管理します。", "<b>I1 型糖尿病：</b>胰島仍可分泌胰島素，但肝肌靶細胞產生<b>胰島素抗性</b>，葡萄糖攝取遲緩令血糖居高不下；可透過飲食、運動及藥物控制。", "<b>2형 당뇨병:</b> 인슐린은 분비되지만 표적 세포에 <b>인슐린 저항성</b>이 생겨 포도당 흡수가 둔화된다. 식이, 운동, 약물로 관리한다."),
    msgGlucBase: L("<b>Steady baseline (~5.0 mmol dm⁻³):</b> Basal insulin and glucagon secretion maintain internal blood glucose within narrow limits around the set point (<b>negative feedback</b>).", "<b>定常状態（約 5.0 mmol dm⁻³）：</b>インスリンとグルカゴンの微調整により、血糖値は設定値の狭い範囲内に保たれています（負のフィードバック）。", "<b>基準穩態（約 5.0 mmol dm⁻³）：</b>基礎胰島素與胰高血糖素共同把血糖維持在設定點附近的狹窄範圍（負反饋調節）。", "<b>기저 항상성(~5.0 mmol dm⁻³):</b> 기저 인슐린과 글루카곤이 혈당을 설정점 주변 좁은 범위 안으로 유지한다(음성 피드백)."),

    /* ---- Tab 0b: Thermoregulation ---- */
    tempSl: L("Ambient temperature", "外気温", "環境溫度", "주변 온도"),
    tColdBtn: L("Cold (8 °C)", "寒冷 (8 °C)", "寒冷 (8 °C)", "저온 (8 °C)"),
    tNeutBtn: L("Neutral (24 °C)", "快適 (24 °C)", "適溫 (24 °C)", "적온 (24 °C)"),
    tHotBtn: L("Hot (39 °C)", "高温 (39 °C)", "炎熱 (39 °C)", "고온 (39 °C)"),
    loopRec: L("Skin + Hypothalamic receptors", "皮膚・視床下部温度受容器", "皮膚與下丘腦溫度感受器", "피부·시상하부 온도 수용기"),
    loopCtrl: L("Hypothalamus (37.0 °C)", "視床下部 (37.0 °C)", "下丘腦中樞 (37.0 °C)", "시상하부 (37.0 °C)"),
    loopThy: L("Pituitary / Thyroxin (BMR)", "下垂体 / チロキシン (代謝)", "垂體 / 甲狀腺素 (代謝)", "뇌하수체 / 티록신 (대사)"),
    skinTitle: L("Skin effectors", "皮膚の効果器", "皮膚效應器", "피부 반응기"),
    effTitle: L("Effector drive", "効果器の反応", "效應器活性", "반응기 활성"),
    gArteriole: L("Skin vasodilation", "皮膚血管拡張", "皮膚血管舒張", "피부 혈관 확장"),
    gShiver: L("Shivering (muscle)", "ふるえ (骨格筋)", "顫抖產熱 (肌肉)", "떨림 (골격근)"),
    gBat: L("Brown adipose (uncoupled)", "褐色脂肪 (脱共役呼吸)", "褐色脂肪 (解偶聯呼吸)", "갈색 지방 (탈짝 호흡)"),
    gSweat: L("Sweating (evaporation)", "発汗 (気化熱放散)", "排汗 (蒸發散熱)", "발한 (기화열)"),
    gHair: L("Piloerection", "立毛筋収縮", "豎毛反射", "입모 반응"),
    coreLbl: L("Core: {c} °C", "深部体温: {c} °C", "核心體溫：{c} °C", "심부 체온: {c} °C"),
    msgThermCold: L("<b>Cold response ({t} °C):</b> Thermoreceptors alert the <b>hypothalamus</b>: skin arteriole <b>vasoconstriction</b> reduces surface heat loss, <b>shivering</b> + <b>brown adipose tissue uncoupled respiration</b> + pituitary/<b>thyroxin</b> generate heat, and <b>piloerection</b> lifts hairs.", "<b>寒冷反応 ({t} °C)：</b>皮膚と視床下部の受容器が検知し、皮膚細動脈の<b>血管収縮</b>で放熱を抑え、<b>ふるえ</b>・<b>褐色脂肪の脱共役呼吸</b>・<b>チロキシン</b>で熱産生を高め、<b>立毛</b>が起こります。", "<b>寒冷反應 ({t} °C)：</b>感受器通知<b>下丘腦</b>：皮膚小動脈<b>血管收縮</b>減少散熱，並啟動<b>顫抖</b>、<b>褐色脂肪組織解偶聯呼吸</b>（直接產熱）、垂體/<b>甲狀腺素</b>提升基礎代謝及<b>豎毛</b>。", "<b>저온 반응({t} °C):</b> 온도 수용기가 <b>시상하부</b>에 신호를 보내 피부 소동맥 <b>혈관 수축</b>으로 열 손실을 줄이고, <b>떨림</b>, <b>갈색 지방 탈짝 호흡</b>, 뇌하수체/<b>티록신</b>으로 열을 생산하며 <b>입모</b>가 일어난다."),
    msgThermNeut: L("<b>Thermoneutral ({t} °C):</b> Basal metabolism balances heat loss with minimal sweating, shivering, or vascular adjustment — holding core temperature at <b>37.0 °C</b>.", "<b>適温域 ({t} °C)：</b>基礎代謝による熱産生と放熱が釣り合い、発汗やふるえなしで深部体温 <b>37.0 °C</b> を維持します。", "<b>適溫範圍 ({t} °C)：</b>基礎代謝產熱與散熱平衡，無須大幅排汗或顫抖即可維持核心體溫 <b>37.0 °C</b>。", "<b>중립 온도({t} °C):</b> 기초 대사 열생산과 손실이 균형을 이루어 떨림이나 발한 없이 심부 체온 <b>37.0 °C</b>를 유지한다."),
    msgThermHot: L("<b>Heat response ({t} °C):</b> Hypothalamus triggers skin arteriole <b>vasodilation</b> (more blood near skin surface for radiation) and <b>sweating</b> (latent heat of evaporation cools skin); shivering and brown fat activity are inhibited.", "<b>暑熱反応 ({t} °C)：</b>視床下部が皮膚細動脈の<b>血管拡張</b>（体表からの放熱増加）と<b>発汗</b>（気化熱による冷却）を促し、ふるえ・褐色脂肪産熱を抑えます。", "<b>炎熱反應 ({t} °C)：</b>下丘腦引發皮膚小動脈<b>血管舒張</b>（增加體表輻射散熱）及<b>排汗</b>（水分蒸發吸收潛熱降溫），並抑制顫抖與褐色脂肪產熱。", "<b>고온 반응({t} °C):</b> 시상하부가 피부 소동맥 <b>혈관 확장</b>(피부 표면 열 방출 증가)과 <b>발한</b>(기화열 냉각)을 촉진하고 떨림과 갈색 지방 열생산을 억제한다."),
    ex0: L("Homeostasis uses negative feedback: β cells (insulin → glycogenesis) vs α cells (glucagon → glycogenolysis). Type 1 = β-cell loss; Type 2 = insulin resistance. Thermoregulation integrates vasoconstriction/vasodilation, shivering, brown adipose uncoupled respiration & sweating.", "恒常性は負のフィードバック：β細胞(インスリン)対α細胞(グルカゴン)。1型＝β細胞破壊、2型＝インスリン抵抗性。体温は血管収縮/拡張・ふるえ・褐色脂肪脱共役呼吸・発汗・チロキシンで調節。", "體內平衡依賴負反饋：β 細胞（胰島素）對 α 細胞（胰高血糖素）。1 型為 β 細胞受損，I1 型為胰島素抗性。體溫調節結合血管收縮/舒張、顫抖、褐色脂肪解偶聯呼吸及排汗。", "항상성은 음성 피드백을 사용한다: β 세포(인슐린) 대 α 세포(글루카곤). 1형=β 세포 파괴, 2형=인슐린 저항성. 체온 조절은 혈관 수축/확장, 떨림, 갈색 지방 탈짝 호흡, 발한을 통합한다."),
    md0: L("Brown adipose tissue mitochondria contain uncoupling proteins that let H⁺ cross the inner membrane without passing through ATP synthase, releasing proton-gradient energy directly as heat. In prolonged cold, pituitary TSH stimulates thyroxin secretion to raise basal metabolic rate across tissues.", "褐色脂肪組織のミトコンドリアは脱共役タンパク質によりH⁺勾配のエネルギーをATP合成ではなく直接熱として放出します。また慢性的な寒冷ではTSH→チロキシンにより基礎代謝率が上がります。", "褐色脂肪組織線粒體含解偶聯蛋白，讓 H⁺ 繞過 ATP 合酶回流，把質子梯度能量直接轉化為熱能。持續寒冷時垂體分泌 TSH 促使甲狀腺素提高基礎代謝率。", "갈색 지방 미토콘드리아는 H⁺가 ATP 합성효소를 거치지 않고 내막을 통과하게 하여 양성자 기울기 에너지를 직접 열로 방출한다. 장기 저온에서는 뇌하수체 TSH→티록신이 기초 대사율을 높인다."),
    ref0: L("Syllabus D3.3.2, D3.3.3, D3.3.4, D3.3.5, D3.3.6 (SL)", "シラバス D3.3.2, D3.3.3, D3.3.4, D3.3.5, D3.3.6 (SL)", "課程大綱 D3.3.2, D3.3.3, D3.3.4, D3.3.5, D3.3.6 (SL)", "교육과정 D3.3.2, D3.3.3, D3.3.4, D3.3.5, D3.3.6 (SL)"),

    /* ---- Tab 1a: Nephron & ADH (AHL) ---- */
    mNeph: L("Nephron & ADH (D3.3.7–10)", "ネフロンとADH (D3.3.7–10)", "腎元與 ADH 調節 (D3.3.7–10)", "네프론과 ADH (D3.3.7–10)"),
    mFlow: L("Organ blood flow (D3.3.11)", "器官の血流配分 (D3.3.11)", "器官血流量調節 (D3.3.11)", "장기 혈류 재분배 (D3.3.11)"),
    aria1Neph: L("Kidney nephron structure showing cortex to medulla osmolarity gradient, loop of Henle and ADH-regulated aquaporins", "皮質から髄質の浸透圧勾配・ヘンレループ・ADHとアクアポリンを示す腎ネフロン図", "顯示皮質至髓質滲透壓梯度、亨利氏套及 ADH 調控水通道蛋白的腎元圖", "피질-수질 삼투 농도 기울기, 헨레 고리, ADH 아쿠아포린을 나타낸 네프론 그림"),
    aria1Flow: L("Bar chart comparing organ blood flow in millilitres per minute and percentage across sleep, wakeful rest and vigorous activity", "睡眠・安静覚醒・激しい運動時の器官別血流量（mL/minと割合%）比較図", "比較睡眠、清醒靜止與劇烈運動時各器官血流量 (mL/min 與百分比) 的圖表", "수면, 각성 휴식, 격렬한 활동 시 장기별 혈류량(mL/min 및 비율%) 비교 그래프"),
    hydSl: L("Hydration state (blood osmolarity)", "体内の水分状態 (血液浸透圧)", "水合狀態（血液滲透壓）", "수분 상태 (혈장 삼투 농도)"),
    hDehyd: L("Dehydrated", "脱水", "脫水", "탈수"),
    hNorm: L("Normal", "正常", "正常", "정상"),
    hOver: L("Overhydrated", "過剰摂取", "水分過多", "과수화"),
    regBtns: [
      { id: "all", lbl: L("Overview", "全体", "總覽", "전체") },
      { id: "glom", lbl: L("1. Glomerulus", "1. 糸球体", "1. 腎小球", "1. 사구체") },
      { id: "pct", lbl: L("2. PCT", "2. 近位尿細管", "2. 近曲小管", "2. 근위 세뇨관") },
      { id: "loop", lbl: L("3. Loop of Henle", "3. ヘンレループ", "3. 亨利氏套", "3. 헨레 고리") },
      { id: "cd", lbl: L("4. Collecting duct", "4. 集合管・ADH", "4. 集尿管/ADH", "4. 집합관·ADH") }
    ],
    cortexLbl: L("Cortex (300 mOsm L⁻¹)", "皮質 (300 mOsm L⁻¹)", "皮質 (300 mOsm L⁻¹)", "피질 (300 mOsm L⁻¹)"),
    medullaLbl: L("Medulla (→1200 mOsm L⁻¹)", "髄質 (→1200 mOsm L⁻¹)", "髓質 (→1200 mOsm L⁻¹)", "수질 (→1200 mOsm L⁻¹)"),
    glomSvg: L("Glomerulus", "糸球体", "腎小球", "사구체"),
    pctSvg: L("PCT (100% gluc.)", "PCT (糖100%再吸収)", "近曲小管 (重吸收100%糖)", "근위 (포도당 100%)"),
    descSvg: L("H₂O out", "H₂O 流出", "H₂O 滲出", "H₂O 이동"),
    ascSvg: L("Na⁺/Cl⁻ pump", "Na⁺/Cl⁻ 能動輸送", "Na⁺/Cl⁻ 主動泵出", "Na⁺/Cl⁻ 능동 수송"),
    cdSvg: L("Collecting duct", "集合管", "集尿管", "집합관"),
    aqSvg: L("Aquaporins: {n}", "アクアポリン: {n}", "水通道蛋白：{n}", "아쿠아포린: {n}"),
    urineSvg: L("Urine", "尿", "尿液", "오줌"),
    kBloodOsm: L("Blood / ADH", "血液浸透圧 / ADH", "血液滲透壓 / ADH", "혈장 삼투 / ADH"),
    kUrineOut: L("Urine output", "尿量と浸透圧", "尿量與滲透壓", "오줌량·삼투 농도"),
    adhHigh: L("High ADH", "ADH 高", "高 ADH", "고 ADH"),
    adhMod: L("Moderate ADH", "ADH 中", "中 ADH", "중 ADH"),
    adhLow: L("Low ADH", "ADH 低", "低 ADH", "저 ADH"),
    uConc: L("Small volume · {o} mOsm L⁻¹", "少量・濃縮 ({o} mOsm L⁻¹)", "少量濃縮尿 · {o} mOsm L⁻¹", "소량·고농축 ({o} mOsm L⁻¹)"),
    uDil: L("Large volume · {o} mOsm L⁻¹", "多量・希薄 ({o} mOsm L⁻¹)", "大量稀釋尿 · {o} mOsm L⁻¹", "다량·저농축 ({o} mOsm L⁻¹)"),
    regMsg: {
      all: L("<b>Osmoregulation overview:</b> Blood osmolarity ({bo} mOsm L⁻¹) is sensed by hypothalamic <b>osmoreceptors</b>, adjusting <b>ADH</b> from the posterior pituitary to control <b>aquaporin</b> insertion in the collecting duct.", "<b>浸透圧調節の全体像：</b>視床下部の<b>浸透圧受容器</b>が血液浸透圧 ({bo} mOsm L⁻¹) を感知し、下垂体後葉からの<b>ADH</b>分泌量で集合管の<b>アクアポリン</b>数を調節します。", "<b>滲透調節總覽：</b>下丘腦<b>滲透壓感受器</b>偵測血液滲透壓 ({bo} mOsm L⁻¹)，調節垂體後葉分泌 <b>ADH</b>，控制集尿管膜上的<b>水通道蛋白 (aquaporin)</b> 數量。", "<b>삼투 조절 개요:</b> 시상하부 <b>삼투 수용기</b>가 혈장 삼투 농도({bo} mOsm L⁻¹)를 감지해 뇌하수체 후엽의 <b>ADH</b> 분비와 집합관 <b>아쿠아포린</b> 수를 조절한다."),
      glom: L("<b>1. Glomerulus &amp; Bowman's capsule (Ultrafiltration, D3.3.8):</b> High hydrostatic pressure forces water, urea, glucose, amino acids, and salts across fenestrated capillaries, basement membrane &amp; podocyte slits — while <b>blood cells &amp; plasma proteins stay in blood</b>.", "<b>1. 糸球体とボーマン嚢（限外ろ過、D3.3.8）：</b>高い静水圧により水・尿素・グルコース・イオンがろ過されますが、<b>血球と血漿タンパク質は血液中に残ります</b>。", "<b>1. 腎小球與鮑氏囊（超濾，D3.3.8）：</b>高靜水壓把水、尿素、葡萄糖及離子壓出有孔微血管、基底膜與足細胞裂隙；<b>血細胞與血漿蛋白則留在血液中</b>。", "<b>1. 사구체와 보먼주머니(초여과, D3.3.8):</b> 높은 정수압이 물, 요소, 포도당, 이온을 여과시키며 <b>혈구와 혈장 단백질은 혈액에 남는다</b>."),
      pct: L("<b>2. Proximal Convoluted Tubule (Selective reabsorption, D3.3.8):</b> Microvilli and abundant mitochondria actively reabsorb <b>100% of glucose and amino acids</b> (via Na⁺ co-transport) plus most ions and ~70% of water back into blood.", "<b>2. 近位尿細管（選択的再吸収、D3.3.8）：</b>微絨毛とミトコンドリアがNa⁺共輸送などにより<b>グルコース・アミノ酸を100%</b>、および大部分の塩類と水を再吸収します。", "<b>2. 近曲小管（選擇性重吸收，D3.3.8）：</b>利用微絨毛及大量線粒體，透過 Na⁺ 協同運輸主動重吸收 <b>100% 葡萄糖與氨基酸</b>，以及大部分離子與水分。", "<b>2. 근위 세뇨관(선택적 재흡수, D3.3.8):</b> 미세 융모와 미토콘드리아가 Na⁺ 공동 수송으로 <b>포도당과 아미노산 100%</b> 및 대부분의 이온과 물을 재흡수한다."),
      loop: L("<b>3. Loop of Henle (Medullary gradient, D3.3.9):</b> The <b>descending limb</b> is permeable to water (water leaves by osmosis), while the <b>ascending limb</b> is impermeable to water and actively pumps <b>Na⁺/Cl⁻</b> into the medulla — building the steep <b>300 → 1200 mOsm L⁻¹</b> gradient.", "<b>3. ヘンレループ（髄質浸透圧勾配、D3.3.9）：</b><b>下行脚</b>は水を通して浸透により水を出し、<b>上行脚</b>は水を通さず<b>Na⁺/Cl⁻を能動輸送</b>して髄質に <b>300 → 1200 mOsm L⁻¹</b> の勾配をつくります。", "<b>3. 亨利氏套（建立髓質梯度，D3.3.9）：</b><b>降支</b>透水令水分滲出；<b>升支</b>不透水且主動將 <b>Na⁺/Cl⁻</b> 泵入髓質組織液，建立 <b>300 → 1200 mOsm L⁻¹</b> 濃度梯度。", "<b>3. 헨레 고리(수질 농도 기울기, D3.3.9):</b> <b>내림가지</b>는 물 투과성이 있어 삼투로 물이 나가고, <b>오름가지</b>는 물을 막은 채 <b>Na⁺/Cl⁻를 능동 수송</b>해 <b>300 → 1200 mOsm L⁻¹</b> 기울기를 만든다."),
      cd: L("<b>4. Collecting duct &amp; ADH (D3.3.10):</b> High <b>ADH</b> inserts <b>aquaporin</b> channels so water leaves by osmosis into the hypertonic medulla → small volume of concentrated urine. Low ADH removes aquaporins → large volume of dilute urine.", "<b>4. 集合管とADH (D3.3.10)：</b>高濃度の<b>ADH</b>は<b>アクアポリン</b>を細胞膜に挿入し、高張な髄質へ水が再吸収されて少量の濃い尿になります。ADHが低いと多量の薄い尿が出ます。", "<b>4. 集尿管與 ADH (D3.3.10)：</b>高 <b>ADH</b> 促使<b>水通道蛋白</b>嵌入管壁，水滲入高滲髓質形成少量濃縮尿；低 ADH 則移除水通道蛋白，排出大量稀尿。", "<b>4. 집합관과 ADH(D3.3.10):</b> 고농도 <b>ADH</b>는 <b>아쿠아포린</b>을 막에 삽입해 고장성 수질로 물을 재흡수시켜 소량의 진한 오줌을 만들고, 저농도 ADH는 다량의 묽은 오줌을 만든다.")
    },

    /* ---- Tab 1b: Organ Blood Supply ---- */
    actSleep: L("Sleep", "睡眠", "睡眠", "수면"),
    actRest: L("Wakeful rest", "安静覚醒", "清醒靜止", "각성 휴식"),
    actVig: L("Vigorous activity", "激しい運動", "劇烈運動", "격렬한 활동"),
    unitAbs: L("Flow (mL min⁻¹)", "血流量 (mL min⁻¹)", "血流量 (mL min⁻¹)", "혈류량 (mL min⁻¹)"),
    unitPct: L("Share (%)", "割合 (%)", "百分比 (%)", "비율 (%)"),
    cardiacOutLbl: L("Cardiac output", "心拍出量", "心輸出量", "심박출량"),
    brainNote: L("Constant brain flow (~750 mL min⁻¹)!", "脳血流は一定 (~750 mL min⁻¹)!", "腦部血流量恆定 (~750 mL min⁻¹)!", "뇌 혈류량은 일정 (~750 mL min⁻¹)!"),
    orgBrain: L("Brain", "脳 (brain)", "腦 (brain)", "뇌 (brain)"),
    orgMuscle: L("Skeletal muscle", "骨格筋 (muscle)", "骨骼肌 (muscle)", "골격근 (muscle)"),
    orgGut: L("Gut (digestive)", "消化管 (gut)", "消化道 (gut)", "소화관 (gut)"),
    orgKidney: L("Kidneys", "腎臓 (kidneys)", "腎臟 (kidneys)", "신장 (kidneys)"),
    orgOther: L("Heart, skin & other", "心臓・皮膚・他", "心臟、皮膚及其他", "심장·피부·기타"),
    msgFlowSleep: L("<b>Sleep (4800 mL min⁻¹):</b> Lower total cardiac output; gut and kidneys receive large proportions while skeletal muscle is relaxed. <b>Brain flow stays constant at 750 mL min⁻¹ (15.6%)</b>.", "<b>睡眠時 (4800 mL min⁻¹)：</b>心拍出量が低く、消化管や腎臓への割合が高い状態です。<b>脳への絶対血流量は 750 mL min⁻¹ (15.6%) と一定に保たれます</b>。", "<b>睡眠 (4800 mL min⁻¹)：</b>總心輸出量較低，消化道與腎臟獲較高比例血流。<b>腦部血流量仍穩定維持在 750 mL min⁻¹ (15.6%)</b>。", "<b>수면(4800 mL min⁻¹):</b> 총 심박출량이 낮으며 소화관과 신장으로 가는 비율이 높다. <b>뇌 혈류량은 750 mL min⁻¹(15.6%)로 일정하게 유지된다</b>."),
    msgFlowRest: L("<b>Wakeful rest (5800 mL min⁻¹):</b> Moderate cardiac output supports digestion, renal filtration, and basal muscle tone. <b>Brain receives 750 mL min⁻¹ (12.9%)</b>.", "<b>安静覚醒時 (5800 mL min⁻¹)：</b>消化・腎ろ過・筋緊張の維持に適度な血流が配分されます。<b>脳血流は 750 mL min⁻¹ (12.9%) です</b>。", "<b>清醒靜止 (5800 mL min⁻¹)：</b>中等心輸出量支援消化、腎臟過濾及基礎肌張力。<b>腦部保持 750 mL min⁻¹ (12.9%)</b>。", "<b>각성 휴식(5800 mL min⁻¹):</b> 중간 수준의 심박출량이 소화, 신장 여과, 기초 근긴장을 뒷받침한다. <b>뇌는 750 mL min⁻¹(12.9%)를 유지한다</b>."),
    msgFlowVig: L("<b>Vigorous activity (17 500 mL min⁻¹):</b> Arteriole <b>vasodilation</b> boosts <b>skeletal muscle</b> to <b>12 500 mL min⁻¹ (71.4%)</b> while <b>vasoconstriction</b> cuts gut &amp; kidney flow to 600 mL min⁻¹ each — yet <b>brain flow stays constant at 750 mL min⁻¹</b> (its % drops to 4.3% only because total output tripled!).", "<b>激しい運動 (17 500 mL min⁻¹)：</b>細動脈の<b>血管拡張</b>で<b>骨格筋</b>が <b>12 500 mL min⁻¹ (71.4%)</b> へ激増し、<b>血管収縮</b>で消化管と腎臓は各 600 mL min⁻¹ へ減りますが、<b>脳血流は 750 mL min⁻¹ で一定</b>（%が4.3%に下がるのは総心拍出量が3倍になったため）。", "<b>劇烈運動 (17 500 mL min⁻¹)：</b>小動脈<b>舒張</b>令<b>骨骼肌</b>血流飆升至 <b>12 500 mL min⁻¹ (71.4%)</b>，同時<b>收縮</b>減少消化道與腎臟血流至各 600 mL min⁻¹；而<b>腦部絕對血流量依然恆定於 750 mL min⁻¹</b>（百分比降至 4.3% 僅因總心輸出量增至三倍）。", "<b>격렬한 활동(17 500 mL min⁻¹):</b> 소동맥 <b>혈관 확장</b>으로 <b>골격근</b> 혈류가 <b>12 500 mL min⁻¹(71.4%)</b>로 급증하고 <b>혈관 수축</b>으로 소화관·신장 혈류가 각 600 mL min⁻¹로 줄지만, <b>뇌 혈류는 750 mL min⁻¹로 일정하다</b>(비율이 4.3%로 줄어든 것은 총 심박출량이 3배 늘었기 때문)."),
    ex1: L("Loop of Henle: descending limb loses H₂O; ascending limb actively pumps Na⁺/Cl⁻ (300 → 1200 mOsm L⁻¹). ADH inserts aquaporins in collecting duct. During exercise, muscle flow surges and gut/kidney drop via arterioles, while brain perfusion stays ~750 mL min⁻¹.", "ヘンレループ：下行脚は水流出・上行脚はNa⁺/Cl⁻能動輸送（300→1200 mOsm L⁻¹）。ADHは集合管にアクアポリンを挿入。運動時は骨格筋血流が急増し消化管・腎臓は減るが、脳血流は常に約750 mL min⁻¹で一定。", "亨利氏套：降支失水、升支主動泵出 Na⁺/Cl⁻（300→1200 mOsm L⁻¹）。ADH 在集尿管嵌入水通道蛋白。運動時骨骼肌血流大增而消化道與腎臟減少，但腦部血流量恆定約 750 mL min⁻¹。", "헨레 고리: 내림가지 물 손실, 오름가지 Na⁺/Cl⁻ 능동 수송(300→1200 mOsm L⁻¹). ADH는 집합관에 아쿠아포린을 삽입한다. 운동 시 근육 혈류는 급증하고 소화관·신장은 줄지만 뇌 혈류는 ~750 mL min⁻¹로 일정하다."),
    md1: L("Brain neurons depend continuously on aerobic respiration and cannot tolerate even brief hypoxia, so local cerebral autoregulation keeps absolute perfusion near 750 mL min⁻¹ across sleep, rest, and exercise. Meanwhile, skin blood flow also rises during sustained exercise to aid thermoregulation.", "脳のニューロンは絶えず好気呼吸に依存するため低酸素に耐えられず、局所自動調節により睡眠から運動時まで絶対血流量が約750 mL min⁻¹に保たれます。", "腦神經元持續依賴有氧呼吸，完全不能耐受短暫缺氧，故腦血管自動調節在任何活動狀態下都把絕對血流量穩定在約 750 mL min⁻¹。", "뇌 뉴런은 산소 호흡에 전적으로 의존하므로 수면·휴식·운동 중에도 국소 자동 조절을 통해 절대 혈류량을 약 750 mL min⁻¹로 일정하게 유지한다."),
    ref1: L("Syllabus D3.3.7, D3.3.8, D3.3.9, D3.3.10, D3.3.11 (AHL)", "シラバス D3.3.7, D3.3.8, D3.3.9, D3.3.10, D3.3.11 (AHL)", "課程大綱 D3.3.7, D3.3.8, D3.3.9, D3.3.10, D3.3.11 (AHL)", "교육과정 D3.3.7, D3.3.8, D3.3.9, D3.3.10, D3.3.11 (AHL)")
  };

  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function f1(x) { return Math.round(x * 10) / 10; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fmt(s, v) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return v && v[k] != null ? v[k] : m; }); }
  function mk(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function isReduced() {
    try { return typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; }
  }

  /* Blood glucose physiological curves (mmol dm^-3 across t = 0..180 min) */
  function glucoseAt(prof, stim, tMin) {
    if (stim === "base") {
      if (prof === "healthy") return 5.0 + 0.1 * Math.sin(tMin * 0.08);
      if (prof === "t1") return 11.4 + 0.15 * Math.sin(tMin * 0.05);
      return 8.6 + 0.1 * Math.sin(tMin * 0.06);
    }
    var u = Math.max(0, tMin - 15);
    if (stim === "meal") {
      if (prof === "healthy") {
        return 5.0 + 3.4 * Math.pow(u / 32, 1.4) * Math.exp(1.4 * (1 - u / 32)) * (u > 0 ? 1 : 0);
      }
      if (prof === "t1") {
        return 10.6 + 4.8 * (1 - Math.exp(-u / 28)) * Math.exp(-Math.max(0, u - 60) / 550);
      }
      return 8.5 + 5.2 * (1 - Math.exp(-u / 32)) * Math.exp(-Math.max(0, u - 45) / 260);
    }
    /* Exercise / fasting drop */
    if (prof === "healthy") {
      return 5.0 - 1.2 * Math.pow(u / 30, 1.2) * Math.exp(1.2 * (1 - u / 30)) * (u > 0 ? 1 : 0);
    }
    if (prof === "t1") {
      return 10.8 - 1.0 * (1 - Math.exp(-u / 50));
    }
    return 8.4 - 1.6 * (1 - Math.exp(-u / 45));
  }

  var FLOW_DATA = {
    sleep: {
      total: 4800,
      organs: [
        { key: "orgBrain", ml: 750, pct: 15.6, col: "var(--accent)", state: "const" },
        { key: "orgMuscle", ml: 900, pct: 18.8, col: "var(--theme-b)", state: "low" },
        { key: "orgGut", ml: 1400, pct: 29.2, col: "var(--theme-c)", state: "high" },
        { key: "orgKidney", ml: 1100, pct: 22.9, col: "var(--theme-a)", state: "high" },
        { key: "orgOther", ml: 650, pct: 13.5, col: "var(--muted)", state: "low" }
      ]
    },
    rest: {
      total: 5800,
      organs: [
        { key: "orgBrain", ml: 750, pct: 12.9, col: "var(--accent)", state: "const" },
        { key: "orgMuscle", ml: 1200, pct: 20.7, col: "var(--theme-b)", state: "mod" },
        { key: "orgGut", ml: 1400, pct: 24.1, col: "var(--theme-c)", state: "high" },
        { key: "orgKidney", ml: 1100, pct: 19.0, col: "var(--theme-a)", state: "high" },
        { key: "orgOther", ml: 1350, pct: 23.3, col: "var(--muted)", state: "mod" }
      ]
    },
    vigorous: {
      total: 17500,
      organs: [
        { key: "orgBrain", ml: 750, pct: 4.3, col: "var(--accent)", state: "const" },
        { key: "orgMuscle", ml: 12500, pct: 71.4, col: "var(--theme-b)", state: "dil" },
        { key: "orgGut", ml: 600, pct: 3.4, col: "var(--theme-c)", state: "con" },
        { key: "orgKidney", ml: 600, pct: 3.4, col: "var(--theme-a)", state: "con" },
        { key: "orgOther", ml: 3050, pct: 17.4, col: "var(--muted)", state: "dil" }
      ]
    }
  };

  function injectCss() {
    if (typeof document === "undefined") return;
    if (document.getElementById && document.getElementById(CSS_ID)) return;
    var head = document.head || (document.getElementsByTagName && document.getElementsByTagName("head")[0]) || document.documentElement;
    if (!head) return;
    var st = document.createElement("style");
    st.id = CSS_ID;
    st.textContent = CSS;
    head.appendChild(st);
  }

  function mount(el, ctx) {
    injectCss();
    if (el.classList) el.classList.add("w-homeostasis-control");
    else el.className = (el.className ? el.className + " " : "") + "w-homeostasis-control";

    var lang = (ctx && ctx.lang) || "en";
    var t = (ctx && typeof ctx.t === "function") ? ctx.t : function (o) {
      if (o == null) return "";
      if (typeof o === "string") return o;
      return o[lang] || o.en || "";
    };
    var opt = (ctx && ctx.options) || {};
    var tab = (typeof opt.tab === "number" && opt.tab >= 0 && opt.tab <= 1) ? Math.floor(opt.tab) : 0;

    var noMotion = isReduced();
    var dead = false, vis = true, raf = 0, lastTs = 0, io = null;

    /* Tab 0 state */
    var t0Mode = "glucose"; // "glucose" | "thermo"
    var t0Prof = "healthy"; // "healthy" | "t1" | "t2"
    var t0Stim = "meal"; // "meal" | "fast" | "base"
    var t0Time = 75; // 0..180 min
    var t0Play = false;
    var t0Temp = 8; // 5..42 C

    /* Tab 1 state */
    var t1Mode = "nephron"; // "nephron" | "flow"
    var t1Hyd = 15; // 0 (dehydrated) .. 100 (overhydrated)
    var t1Reg = "all"; // "all" | "glom" | "pct" | "loop" | "cd"
    var t1Act = "vigorous"; // "sleep" | "rest" | "vigorous"
    var t1Unit = "abs"; // "abs" | "pct"

    el.innerHTML = "";
    var wl = mk("div", "wl");
    el.appendChild(wl);

    var tablist = mk("div", "wl-tabs");
    tablist.setAttribute("role", "tablist");
    tablist.setAttribute("aria-label", t(T.tabsAria));
    wl.appendChild(tablist);

    var stage = mk("div", "wl-stage");
    var svgHost = mk("div", "");
    var leg = mk("ul", "wl-legend");
    stage.appendChild(svgHost);
    stage.appendChild(leg);
    wl.appendChild(stage);

    var panel = mk("div", "wl-panel");
    wl.appendChild(panel);

    var tabDefs = [
      { label: t(T.tab0), ahl: false },
      { label: t(T.tab1), ahl: true }
    ];
    var tabBtns = tabDefs.map(function (td, i) {
      var b = mk("button", "");
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", i === tab ? "true" : "false");
      b.setAttribute("tabindex", i === tab ? "0" : "-1");
      var sp = mk("span", "");
      sp.textContent = td.label;
      b.appendChild(sp);
      if (td.ahl) {
        var badge = mk("span", "hc-ahl");
        badge.textContent = t(T.ahl);
        b.appendChild(badge);
      }
      b.addEventListener("click", function () { setTab(i); });
      tablist.appendChild(b);
      return b;
    });

    function onTabKey(e) {
      var k = e && e.key;
      var nx = -1;
      if (k === "ArrowRight" || k === "ArrowLeft") nx = (tab + 1) % 2;
      else if (k === "Home") nx = 0;
      else if (k === "End") nx = 1;
      if (nx >= 0) {
        if (e.preventDefault) e.preventDefault();
        setTab(nx);
        if (tabBtns[nx] && tabBtns[nx].focus) tabBtns[nx].focus();
      }
    }
    tablist.addEventListener("keydown", onTabKey);

    function stopRaf() {
      if (raf && typeof cancelAnimationFrame === "function") cancelAnimationFrame(raf);
      raf = 0;
    }
    function needsRaf() {
      return !dead && vis && !noMotion && tab === 0 && t0Mode === "glucose" && t0Play;
    }
    function kick() {
      if (!raf && needsRaf() && typeof requestAnimationFrame === "function") {
        lastTs = 0;
        raf = requestAnimationFrame(frame);
      }
    }

    function statCard(label) {
      var card = mk("div", "hc-stat");
      var k = mk("span", "hc-stat-k"); k.textContent = label;
      var v = mk("span", "hc-stat-v");
      card.appendChild(k); card.appendChild(v);
      return { card: card, val: v };
    }
    function legSolid(col, text) {
      var li = mk("li", "");
      li.innerHTML = '<i style="background:' + col + ';border-color:var(--line-strong)"></i><span>' + esc(text) + "</span>";
      return li;
    }
    function legLine(col, text) {
      var li = mk("li", "");
      li.innerHTML = '<i class="hc-sw-line" style="border-top-color:' + col + '"></i><span>' + esc(text) + "</span>";
      return li;
    }

    var E = {};

    /* ==================== TAB 0 ==================== */
    function buildTab0Panel() {
      panel.innerHTML = "";
      E = {};

      var modeRow = mk("div", "hc-row");
      var bGl = mk("button", "hc-btn", esc(t(T.mGluc))); bGl.type = "button";
      var bTh = mk("button", "hc-btn", esc(t(T.mTherm))); bTh.type = "button";
      bGl.addEventListener("click", function () { t0Mode = "glucose"; buildTab0Panel(); drawTab0(); });
      bTh.addEventListener("click", function () { t0Mode = "thermo"; t0Play = false; stopRaf(); buildTab0Panel(); drawTab0(); });
      modeRow.appendChild(bGl); modeRow.appendChild(bTh);
      panel.appendChild(modeRow);
      E.bGl = bGl; E.bTh = bTh;

      if (t0Mode === "glucose") {
        var profRow = mk("div", "hc-row");
        E.pBtns = {};
        [["healthy", T.profHealthy], ["t1", T.profT1], ["t2", T.profT2]].forEach(function (pair) {
          var b = mk("button", "hc-btn hc-btn--sm", esc(t(pair[1]))); b.type = "button";
          b.addEventListener("click", function () { t0Prof = pair[0]; drawTab0(); });
          profRow.appendChild(b);
          E.pBtns[pair[0]] = b;
        });
        panel.appendChild(profRow);

        var stRow = mk("div", "hc-row");
        E.sBtns = {};
        [["meal", T.stimMeal], ["fast", T.stimFast], ["base", T.stimBase]].forEach(function (pair) {
          var b = mk("button", "hc-pill", esc(t(pair[1]))); b.type = "button";
          b.addEventListener("click", function () {
            t0Stim = pair[0];
            t0Time = pair[0] === "base" ? 60 : 75;
            drawTab0();
          });
          stRow.appendChild(b);
          E.sBtns[pair[0]] = b;
        });
        if (!noMotion) {
          var pBtn = mk("button", "hc-btn hc-btn--sm"); pBtn.type = "button";
          pBtn.addEventListener("click", function () {
            if (!t0Play && t0Time >= 176) t0Time = 0;
            t0Play = !t0Play;
            if (!t0Play) stopRaf();
            drawTab0(); kick();
          });
          stRow.appendChild(pBtn);
          E.pBtn = pBtn;
        }
        panel.appendChild(stRow);

        var sl = mk("div", "hc-slider");
        var lbl = mk("label", ""); lbl.textContent = t(T.timeSl);
        var out = mk("output", "mono");
        var inp = document.createElement("input");
        inp.type = "range"; inp.min = "0"; inp.max = "180"; inp.step = "5";
        inp.value = String(Math.round(t0Time));
        inp.setAttribute("aria-label", t(T.timeSl));
        inp.addEventListener("input", function () {
          t0Play = false; stopRaf();
          t0Time = clamp(parseInt(inp.value, 10) || 0, 0, 180);
          drawTab0();
        });
        sl.appendChild(lbl); sl.appendChild(out); sl.appendChild(inp);
        panel.appendChild(sl);
        E.slInp = inp; E.slOut = out;

        var stats = mk("div", "hc-stats");
        var sG = statCard(t(T.kGlucVal));
        var sH = statCard(t(T.kDomHorm));
        stats.appendChild(sG.card); stats.appendChild(sH.card);
        panel.appendChild(stats);
        E.sG = sG.val; E.sH = sH.val;
      } else {
        var slT = mk("div", "hc-slider");
        var lblT = mk("label", ""); lblT.textContent = t(T.tempSl);
        var outT = mk("output", "mono");
        var inpT = document.createElement("input");
        inpT.type = "range"; inpT.min = "5"; inpT.max = "42"; inpT.step = "1";
        inpT.value = String(t0Temp);
        inpT.setAttribute("aria-label", t(T.tempSl));
        inpT.addEventListener("input", function () {
          t0Temp = clamp(parseInt(inpT.value, 10) || 24, 5, 42);
          drawTab0();
        });
        slT.appendChild(lblT); slT.appendChild(outT); slT.appendChild(inpT);
        panel.appendChild(slT);
        E.slInp = inpT; E.slOut = outT;

        var jRow = mk("div", "hc-row");
        E.tBtns = {};
        [[8, T.tColdBtn], [24, T.tNeutBtn], [39, T.tHotBtn]].forEach(function (pair) {
          var b = mk("button", "hc-pill", esc(t(pair[1]))); b.type = "button";
          b.addEventListener("click", function () { t0Temp = pair[0]; drawTab0(); });
          jRow.appendChild(b);
          E.tBtns[pair[0]] = b;
        });
        panel.appendChild(jRow);
      }

      var msg = mk("div", "hc-card");
      msg.setAttribute("aria-live", "polite");
      panel.appendChild(msg);
      E.msg = msg;

      var ex = mk("p", "wl-exam");
      ex.innerHTML = "<strong>" + esc(t(T.exam)) + ":</strong> " + esc(t(T.ex0));
      panel.appendChild(ex);

      var det = mk("details", "");
      det.innerHTML = "<summary>" + esc(t(T.more)) + "</summary><p>" + esc(t(T.md0)) + "</p>";
      panel.appendChild(det);

      var ref = mk("p", "hc-ref"); ref.textContent = t(T.ref0);
      panel.appendChild(ref);
    }

    function drawTab0() {
      if (dead || tab !== 0) return;
      E.bGl.setAttribute("aria-pressed", t0Mode === "glucose" ? "true" : "false");
      E.bTh.setAttribute("aria-pressed", t0Mode === "thermo" ? "true" : "false");
      var W = 440, H = 288;

      if (t0Mode === "glucose") {
        Object.keys(E.pBtns).forEach(function (k) { E.pBtns[k].setAttribute("aria-pressed", k === t0Prof ? "true" : "false"); });
        Object.keys(E.sBtns).forEach(function (k) { E.sBtns[k].setAttribute("aria-pressed", k === t0Stim ? "true" : "false"); });
        if (E.pBtn) {
          E.pBtn.textContent = t0Play ? ("❚❚ " + t(T.pause)) : ("▶ " + t(T.play));
          E.pBtn.setAttribute("aria-pressed", t0Play ? "true" : "false");
        }
        var tm = clamp(t0Time, 0, 180);
        E.slInp.value = String(Math.round(tm));
        E.slOut.textContent = Math.round(tm) + " min";

        var gCur = glucoseAt(t0Prof, t0Stim, tm);
        E.sG.textContent = gCur.toFixed(1) + " mmol dm⁻³";

        var isIns = t0Prof !== "t1" && ((t0Stim === "meal" && (t0Prof !== "healthy" || (tm >= 20 && tm <= 125))) || gCur > 5.6);
        var isGluc = t0Stim === "fast" && t0Prof === "healthy" && tm >= 20 && tm <= 125;
        if (t0Prof === "t1") {
          E.sH.textContent = t(T.hNoneT1);
          E.msg.className = "hc-card hc-card--bad";
          E.msg.innerHTML = "<p>" + t(T.msgGlucT1) + "</p>";
        } else if (t0Prof === "t2") {
          E.sH.textContent = t(T.hResistT2);
          E.msg.className = "hc-card hc-card--warn";
          E.msg.innerHTML = "<p>" + t(T.msgGlucT2) + "</p>";
        } else if (t0Stim === "meal") {
          E.sH.textContent = t(isIns ? T.hInsulin : T.hBalanced);
          E.msg.className = "hc-card hc-card--accent";
          E.msg.innerHTML = "<p>" + t(T.msgGlucHMeal) + "</p>";
        } else if (t0Stim === "fast") {
          E.sH.textContent = t(isGluc ? T.hGlucagon : T.hBalanced);
          E.msg.className = "hc-card hc-card--accent";
          E.msg.innerHTML = "<p>" + t(T.msgGlucHFast) + "</p>";
        } else {
          E.sH.textContent = t(T.hBalanced);
          E.msg.className = "hc-card hc-card--good";
          E.msg.innerHTML = "<p>" + t(T.msgGlucBase) + "</p>";
        }

        leg.innerHTML = "";
        leg.appendChild(legLine("var(--accent)", t(T.profHealthy)));
        if (t0Prof === "t1") leg.appendChild(legLine("var(--bad)", t(T.profT1)));
        if (t0Prof === "t2") leg.appendChild(legLine("var(--warn)", t(T.profT2)));

        /* Top plot (0..180 min, 0..16 mmol dm^-3) */
        var Lx = 46, Rx = 424, Ty = 22, By = 158;
        function X(m) { return Lx + (m / 180) * (Rx - Lx); }
        function Y(g) { return By - (clamp(g, 0, 16) / 16) * (By - Ty); }

        var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.aria0Gluc)) + '">';
        /* Normal target band 4..6 */
        s += '<rect x="' + Lx + '" y="' + f1(Y(6)) + '" width="' + (Rx - Lx) + '" height="' + f1(Y(4) - Y(6)) + '" fill="var(--good-soft)" opacity="0.72"/>';
        s += '<line x1="' + Lx + '" y1="' + f1(Y(5)) + '" x2="' + Rx + '" y2="' + f1(Y(5)) + '" stroke="var(--good)" stroke-width="1.2" stroke-dasharray="3 3"/>';
        s += '<text x="' + (Rx - 2) + '" y="' + f1(Y(5.6)) + '" text-anchor="end" font-size="10.5" font-weight="700" style="fill:var(--good)">' + esc(t(T.setPtLbl)) + '</text>';

        /* Renal threshold line at 10 */
        s += '<line x1="' + Lx + '" y1="' + f1(Y(10)) + '" x2="' + Rx + '" y2="' + f1(Y(10)) + '" stroke="var(--bad)" stroke-width="1.2" stroke-dasharray="5 3"/>';
        s += '<text x="' + (Rx - 2) + '" y="' + f1(Y(10.5)) + '" text-anchor="end" font-size="10.5" font-weight="700" style="fill:var(--bad)">' + esc(t(T.renalThr)) + '</text>';

        [0, 5, 10, 15].forEach(function (gv) {
          var yy = Y(gv);
          s += '<line x1="' + Lx + '" y1="' + f1(yy) + '" x2="' + Rx + '" y2="' + f1(yy) + '" stroke="var(--line)" stroke-width="1"/>';
          s += '<text x="' + (Lx - 5) + '" y="' + f1(yy + 4) + '" text-anchor="end" font-size="11" style="fill:var(--muted)">' + gv + '</text>';
        });
        [0, 60, 120, 180].forEach(function (mv) {
          var xx = X(mv);
          s += '<text x="' + f1(xx) + '" y="' + (By + 14) + '" text-anchor="middle" font-size="11" style="fill:var(--muted)">' + mv + '</text>';
        });
        s += '<line x1="' + Lx + '" y1="' + Ty + '" x2="' + Lx + '" y2="' + By + '" stroke="var(--ink)" stroke-width="1.5"/>';
        s += '<line x1="' + Lx + '" y1="' + By + '" x2="' + Rx + '" y2="' + By + '" stroke="var(--ink)" stroke-width="1.5"/>';
        s += '<text x="13" y="' + f1((Ty + By) / 2) + '" text-anchor="middle" font-size="11" font-weight="700" transform="rotate(-90 13 ' + f1((Ty + By) / 2) + ')">' + esc(t(T.yGluc)) + '</text>';

        /* Reference Healthy curve */
        var refPts = [], actPts = [];
        for (var mv2 = 0; mv2 <= 180; mv2 += 3) {
          refPts.push(f1(X(mv2)) + "," + f1(Y(glucoseAt("healthy", t0Stim, mv2))));
          actPts.push(f1(X(mv2)) + "," + f1(Y(glucoseAt(t0Prof, t0Stim, mv2))));
        }
        if (t0Prof !== "healthy") {
          s += '<polyline fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="4 3" opacity="0.65" points="' + refPts.join(" ") + '"/>';
        }
        var actCol = t0Prof === "healthy" ? "var(--accent)" : (t0Prof === "t1" ? "var(--bad)" : "var(--warn)");
        s += '<polyline fill="none" stroke="' + actCol + '" stroke-width="2.8" points="' + actPts.join(" ") + '"/>';
        s += '<line x1="' + f1(X(tm)) + '" y1="' + Ty + '" x2="' + f1(X(tm)) + '" y2="' + By + '" stroke="var(--ink)" stroke-width="1.5"/>';
        s += '<circle cx="' + f1(X(tm)) + '" cy="' + f1(Y(gCur)) + '" r="4.5" fill="' + actCol + '" stroke="var(--surface)" stroke-width="1.4"/>';

        /* Bottom 3-box negative feedback schematic */
        s += '<rect x="16" y="186" width="138" height="88" rx="4" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.3"/>';
        s += '<text x="85" y="204" text-anchor="middle" font-size="11.5" font-weight="800">' + esc(t(T.pancreasSvg)) + '</text>';
        var betaTxt = t0Prof === "t1" ? t(T.betaLostSvg) : t(T.betaCellSvg);
        s += '<rect x="24" y="212" width="122" height="24" rx="3" fill="' + (t0Prof === "t1" ? "var(--bad-soft)" : (isIns ? "var(--accent-soft)" : "var(--surface-2)")) + '" stroke="' + (t0Prof === "t1" ? "var(--bad)" : (isIns ? "var(--accent)" : "var(--line-strong)")) + '"/>';
        s += '<text x="85" y="228" text-anchor="middle" font-size="10.5" font-weight="700">' + esc(betaTxt) + '</text>';
        s += '<rect x="24" y="242" width="122" height="24" rx="3" fill="' + (isGluc ? "var(--warn-soft)" : "var(--surface-2)") + '" stroke="' + (isGluc ? "var(--warn)" : "var(--line-strong)") + '"/>';
        s += '<text x="85" y="258" text-anchor="middle" font-size="10.5" font-weight="700">' + esc(t(T.alphaCellSvg)) + '</text>';

        /* Arrow to Liver & muscle */
        s += '<line x1="154" y1="230" x2="218" y2="230" stroke="' + actCol + '" stroke-width="2.6"/>';
        s += '<polygon points="222,230 214,225 214,235" fill="' + actCol + '"/>';
        var arrLbl = t0Prof === "t1" ? T.arrNoIns : (isGluc ? T.arrGluc : (isIns ? T.arrIns : T.arrBasal));
        s += '<text x="188" y="220" text-anchor="middle" font-size="10.2" font-weight="800">' + esc(t(arrLbl)) + '</text>';

        s += '<rect x="224" y="186" width="200" height="88" rx="4" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.3"/>';
        s += '<text x="324" y="204" text-anchor="middle" font-size="11.5" font-weight="800">' + esc(t(T.liverSvg)) + '</text>';
        var effTxt = t0Prof === "t1" ? t(T.hNoneT1) : (t0Prof === "t2" ? t(T.resistTag) : (isGluc ? t(T.glycoBreak) : (isIns ? t(T.glycoStore) : t(T.glycoBasal))));
        var effBg = t0Prof === "t1" ? "var(--bad-soft)" : (t0Prof === "t2" ? "var(--warn-soft)" : "var(--good-soft)");
        var effBd = t0Prof === "t1" ? "var(--bad)" : (t0Prof === "t2" ? "var(--warn)" : "var(--good)");
        s += '<rect x="234" y="216" width="180" height="44" rx="4" fill="' + effBg + '" stroke="' + effBd + '" stroke-width="1.6"/>';
        s += '<text x="324" y="242" text-anchor="middle" font-size="11" font-weight="700">' + esc(effTxt) + '</text>';
        s += "</svg>";
        svgHost.innerHTML = s;
      } else {
        /* Thermoregulation */
        var Tval = clamp(t0Temp, 5, 42);
        E.slInp.value = String(Tval);
        E.slOut.textContent = Tval + " °C";
        Object.keys(E.tBtns).forEach(function (tv) {
          E.tBtns[tv].setAttribute("aria-pressed", Number(tv) === Tval ? "true" : "false");
        });

        if (Tval < 20) {
          E.msg.className = "hc-card hc-card--accent";
          E.msg.innerHTML = "<p>" + fmt(t(T.msgThermCold), { t: Tval }) + "</p>";
        } else if (Tval <= 27) {
          E.msg.className = "hc-card hc-card--good";
          E.msg.innerHTML = "<p>" + fmt(t(T.msgThermNeut), { t: Tval }) + "</p>";
        } else {
          E.msg.className = "hc-card hc-card--warn";
          E.msg.innerHTML = "<p>" + fmt(t(T.msgThermHot), { t: Tval }) + "</p>";
        }

        leg.innerHTML = "";
        leg.appendChild(legSolid("var(--theme-b)", t(T.gArteriole)));
        leg.appendChild(legSolid("var(--theme-a)", t(T.gSweat)));
        leg.appendChild(legSolid("var(--warn)", t(T.gBat)));

        /* Effector intensities 0..100 */
        var dilPct = clamp(((Tval - 12) / 26) * 100, 12, 98);
        var shivPct = Tval < 20 ? clamp(((20 - Tval) / 15) * 100, 0, 100) : 0;
        var batPct = Tval < 18 ? clamp(((18 - Tval) / 13) * 100, 0, 100) : 0;
        var sweatPct = Tval > 26 ? clamp(((Tval - 26) / 16) * 100, 0, 100) : 0;
        var piloPct = Tval < 20 ? clamp(((20 - Tval) / 15) * 100, 0, 100) : 0;
        var coreT = (37.0 + (Tval - 24) * 0.015).toFixed(1);

        var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.aria0Therm)) + '">';
        /* Top feedback loop strip */
        [
          { x: 14, w: 128, bg: "var(--surface)", bd: "var(--line-strong)", txt: t(T.loopRec) },
          { x: 156, w: 128, bg: "var(--accent-soft)", bd: "var(--accent)", txt: t(T.loopCtrl) },
          { x: 298, w: 128, bg: "var(--warn-soft)", bd: "var(--warn)", txt: t(T.loopThy) }
        ].forEach(function (bx, i) {
          s += '<rect x="' + bx.x + '" y="16" width="' + bx.w + '" height="48" rx="4" fill="' + bx.bg + '" stroke="' + bx.bd + '" stroke-width="1.5"/>';
          var bxTxt = bx.txt;
          if (bxTxt.length > 18) {
            var sp = bxTxt.indexOf(" / ") > 0 ? bxTxt.indexOf(" / ") : (bxTxt.indexOf("・") > 0 ? bxTxt.indexOf("・") : bxTxt.lastIndexOf(" ", Math.ceil(bxTxt.length * 0.58)));
            if (sp > 2) {
              var bSep = bxTxt[sp] === " " ? sp + 1 : sp + 1;
              s += '<text x="' + (bx.x + bx.w / 2) + '" y="35" text-anchor="middle" font-size="9.5" font-weight="700"><tspan x="' + (bx.x + bx.w / 2) + '" dy="0">' + esc(bxTxt.slice(0, sp)) + '</tspan><tspan x="' + (bx.x + bx.w / 2) + '" dy="13">' + esc(bxTxt.slice(bSep).trim()) + '</tspan></text>';
            } else {
              s += '<text x="' + (bx.x + bx.w / 2) + '" y="44" text-anchor="middle" font-size="9.5" font-weight="700">' + esc(bxTxt) + '</text>';
            }
          } else {
            s += '<text x="' + (bx.x + bx.w / 2) + '" y="44" text-anchor="middle" font-size="10.2" font-weight="700">' + esc(bxTxt) + '</text>';
          }
          if (i < 2) {
            s += '<line x1="' + (bx.x + bx.w) + '" y1="40" x2="' + (bx.x + bx.w + 14) + '" y2="40" stroke="var(--ink-2)" stroke-width="2"/>';
          }
        });

        /* Bottom-left: Skin cross-section */
        s += '<rect x="14" y="76" width="212" height="196" rx="4" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.3"/>';
        s += '<text x="24" y="96" font-size="12" font-weight="800">' + esc(t(T.skinTitle)) + '</text>';
        /* Epidermis layer */
        s += '<rect x="24" y="138" width="192" height="14" fill="var(--theme-d-soft)" stroke="var(--theme-d)" stroke-width="1.2"/>';
        /* Dermis layer */
        s += '<rect x="24" y="152" width="192" height="106" fill="var(--theme-b-soft)" opacity="0.45" stroke="var(--line)"/>';

        /* Hair shaft tilting with piloerection */
        var hairTilt = 26 - (piloPct / 100) * 24; // upright near 2 when cold, tilted 26 when warm
        s += '<line x1="70" y1="194" x2="' + f1(70 + hairTilt) + '" y2="112" stroke="var(--ink)" stroke-width="3.2" stroke-linecap="round"/>';
        /* Sweat gland & evaporating droplets */
        s += '<path d="M 166 226 Q 156 218 168 210 Q 178 218 166 202 L 166 138" fill="none" stroke="var(--theme-a)" stroke-width="2.6"/>';
        if (sweatPct > 10) {
          [116, 126].forEach(function (dy, di) {
            s += '<circle cx="' + (158 + di * 16) + '" cy="' + dy + '" r="' + f1(2.2 + (sweatPct / 100) * 2.5) + '" fill="var(--theme-a)"/>';
          });
        }
        /* Skin arteriole diameter */
        var vWidth = 3 + (dilPct / 100) * 7.5;
        s += '<path d="M 30 236 Q 116 176 208 236" fill="none" stroke="var(--theme-b)" stroke-width="' + f1(vWidth) + '" stroke-linecap="round"/>';
        s += '<text x="120" y="252" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--good)">' + esc(fmt(t(T.coreLbl), { c: coreT })) + '</text>';

        /* Bottom-right: Effector gauges */
        s += '<rect x="236" y="76" width="190" height="196" rx="4" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.3"/>';
        s += '<text x="248" y="96" font-size="12" font-weight="800">' + esc(t(T.effTitle)) + '</text>';
        [
          { lbl: T.gArteriole, v: dilPct, col: "var(--theme-b)" },
          { lbl: T.gShiver, v: shivPct, col: "var(--theme-d)" },
          { lbl: T.gBat, v: batPct, col: "var(--warn)" },
          { lbl: T.gSweat, v: sweatPct, col: "var(--theme-a)" },
          { lbl: T.gHair, v: piloPct, col: "var(--ahl)" }
        ].forEach(function (g, idx) {
          var gy = 114 + idx * 31;
          s += '<text x="248" y="' + gy + '" font-size="10.5" font-weight="700">' + esc(g.lbl) + ' (' + Math.round(g.v) + '%)</text>';
          s += '<rect x="248" y="' + (gy + 4) + '" width="166" height="9" rx="2" fill="var(--surface-2)" stroke="var(--line)"/>';
          s += '<rect x="248" y="' + (gy + 4) + '" width="' + f1(166 * (g.v / 100)) + '" height="9" rx="2" fill="' + g.col + '"/>';
        });
        s += "</svg>";
        svgHost.innerHTML = s;
      }
    }

    /* ==================== TAB 1 ==================== */
    function buildTab1Panel() {
      panel.innerHTML = "";
      E = {};

      var modeRow = mk("div", "hc-row");
      var bNp = mk("button", "hc-btn", esc(t(T.mNeph))); bNp.type = "button";
      var bFl = mk("button", "hc-btn", esc(t(T.mFlow))); bFl.type = "button";
      bNp.addEventListener("click", function () { t1Mode = "nephron"; buildTab1Panel(); drawTab1(); });
      bFl.addEventListener("click", function () { t1Mode = "flow"; buildTab1Panel(); drawTab1(); });
      modeRow.appendChild(bNp); modeRow.appendChild(bFl);
      panel.appendChild(modeRow);
      E.bNp = bNp; E.bFl = bFl;

      if (t1Mode === "nephron") {
        var sl = mk("div", "hc-slider");
        var lbl = mk("label", ""); lbl.textContent = t(T.hydSl);
        var out = mk("output", "mono");
        var inp = document.createElement("input");
        inp.type = "range"; inp.min = "0"; inp.max = "100"; inp.step = "5";
        inp.value = String(t1Hyd);
        inp.setAttribute("aria-label", t(T.hydSl));
        inp.addEventListener("input", function () {
          t1Hyd = clamp(parseInt(inp.value, 10) || 0, 0, 100);
          drawTab1();
        });
        sl.appendChild(lbl); sl.appendChild(out); sl.appendChild(inp);
        panel.appendChild(sl);
        E.slInp = inp; E.slOut = out;

        var hRow = mk("div", "hc-row");
        E.hBtns = {};
        [[10, T.hDehyd], [50, T.hNorm], [95, T.hOver]].forEach(function (pair) {
          var b = mk("button", "hc-pill", esc(t(pair[1]))); b.type = "button";
          b.addEventListener("click", function () { t1Hyd = pair[0]; drawTab1(); });
          hRow.appendChild(b);
          E.hBtns[pair[0]] = b;
        });
        panel.appendChild(hRow);

        var rRow = mk("div", "hc-row");
        E.rBtns = {};
        T.regBtns.forEach(function (rb) {
          var b = mk("button", "hc-pill", esc(t(rb.lbl))); b.type = "button";
          b.addEventListener("click", function () { t1Reg = rb.id; drawTab1(); });
          rRow.appendChild(b);
          E.rBtns[rb.id] = b;
        });
        panel.appendChild(rRow);

        var stats = mk("div", "hc-stats");
        var sB = statCard(t(T.kBloodOsm));
        var sU = statCard(t(T.kUrineOut));
        stats.appendChild(sB.card); stats.appendChild(sU.card);
        panel.appendChild(stats);
        E.sB = sB.val; E.sU = sU.val;
      } else {
        var aRow = mk("div", "hc-row");
        E.aBtns = {};
        [["sleep", T.actSleep], ["rest", T.actRest], ["vigorous", T.actVig]].forEach(function (pair) {
          var b = mk("button", "hc-btn hc-btn--sm", esc(t(pair[1]))); b.type = "button";
          b.addEventListener("click", function () { t1Act = pair[0]; drawTab1(); });
          aRow.appendChild(b);
          E.aBtns[pair[0]] = b;
        });
        panel.appendChild(aRow);

        var uRow = mk("div", "hc-row");
        var bAbs = mk("button", "hc-pill", esc(t(T.unitAbs))); bAbs.type = "button";
        var bPct = mk("button", "hc-pill", esc(t(T.unitPct))); bPct.type = "button";
        bAbs.addEventListener("click", function () { t1Unit = "abs"; drawTab1(); });
        bPct.addEventListener("click", function () { t1Unit = "pct"; drawTab1(); });
        uRow.appendChild(bAbs); uRow.appendChild(bPct);
        panel.appendChild(uRow);
        E.bAbs = bAbs; E.bPct = bPct;
      }

      var msg = mk("div", "hc-card");
      msg.setAttribute("aria-live", "polite");
      panel.appendChild(msg);
      E.msg = msg;

      var ex = mk("p", "wl-exam");
      ex.innerHTML = "<strong>" + esc(t(T.exam)) + ":</strong> " + esc(t(T.ex1));
      panel.appendChild(ex);

      var det = mk("details", "");
      det.innerHTML = "<summary>" + esc(t(T.more)) + "</summary><p>" + esc(t(T.md1)) + "</p>";
      panel.appendChild(det);

      var ref = mk("p", "hc-ref"); ref.textContent = t(T.ref1);
      panel.appendChild(ref);
    }

    function drawTab1() {
      if (dead || tab !== 1) return;
      E.bNp.setAttribute("aria-pressed", t1Mode === "nephron" ? "true" : "false");
      E.bFl.setAttribute("aria-pressed", t1Mode === "flow" ? "true" : "false");
      var W = 440, H = 288;

      if (t1Mode === "nephron") {
        var hyd = clamp(t1Hyd, 0, 100);
        var bloodOsm = Math.round(310 - (hyd / 100) * 30); // 310 -> 280
        var adhPct = Math.round(100 - hyd); // 100% -> 0%
        var aqCount = Math.round((adhPct / 100) * 5); // 0..5 aquaporin pairs
        var urineOsm = Math.round(1150 - (hyd / 100) * 1050); // 1150 -> 100

        E.slInp.value = String(hyd);
        E.slOut.textContent = bloodOsm + " mOsm L⁻¹";
        Object.keys(E.hBtns).forEach(function (hv) {
          E.hBtns[hv].setAttribute("aria-pressed", Math.abs(Number(hv) - hyd) <= 12 ? "true" : "false");
        });
        Object.keys(E.rBtns).forEach(function (rk) {
          E.rBtns[rk].setAttribute("aria-pressed", rk === t1Reg ? "true" : "false");
        });

        var adhTxt = adhPct >= 65 ? t(T.adhHigh) : (adhPct >= 30 ? t(T.adhMod) : t(T.adhLow));
        E.sB.textContent = bloodOsm + " mOsm L⁻¹ · " + adhTxt;
        E.sU.textContent = fmt(t(adhPct >= 50 ? T.uConc : T.uDil), { o: urineOsm });

        E.msg.className = adhPct >= 65 ? "hc-card hc-card--warn" : (adhPct <= 30 ? "hc-card hc-card--accent" : "hc-card hc-card--good");
        E.msg.innerHTML = "<p>" + fmt(t(T.regMsg[t1Reg]), { bo: bloodOsm }) + "</p>";

        leg.innerHTML = "";
        leg.appendChild(legSolid("var(--theme-a)", t(T.descSvg)));
        leg.appendChild(legSolid("var(--theme-d)", t(T.ascSvg)));
        leg.appendChild(legSolid("var(--accent)", fmt(t(T.aqSvg), { n: aqCount })));

        function hiR(id, base) { return t1Reg === id ? "var(--accent)" : base; }
        function swR(id, base) { return t1Reg === id ? "3.4" : base; }

        var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.aria1Neph)) + '">';
        /* Cortex & Medulla Osmolarity Gradient Bands */
        s += '<rect x="12" y="14" width="416" height="106" rx="4" fill="var(--surface)" stroke="var(--line)"/>';
        s += '<text x="18" y="21" font-size="10" font-weight="800" style="fill:var(--muted)">' + esc(t(T.cortexLbl)) + '</text>';
        s += '<rect x="12" y="120" width="416" height="50" fill="var(--warn-soft)" opacity="0.35"/>';
        s += '<rect x="12" y="170" width="416" height="50" fill="var(--warn-soft)" opacity="0.58"/>';
        s += '<rect x="12" y="220" width="416" height="54" rx="4" fill="var(--warn-soft)" opacity="0.82"/>';
        s += '<text x="20" y="264" font-size="11" font-weight="800" style="fill:var(--warn)">' + esc(t(T.medullaLbl)) + '</text>';

        /* 1. Glomerulus & Bowman's capsule */
        s += '<g class="hc-hit" data-reg="glom" tabindex="0" role="button" aria-label="' + esc(t(T.glomSvg)) + '">';
        s += '<path d="M 52 54 A 24 24 0 1 0 52 102" fill="var(--accent-soft)" stroke="' + hiR("glom", "var(--ink)") + '" stroke-width="' + swR("glom", "2.4") + '"/>';
        s += '<circle cx="48" cy="78" r="14" fill="var(--theme-b-soft)" stroke="var(--theme-b)" stroke-width="2"/>';
        s += '<text x="46" y="43" text-anchor="middle" font-size="10" font-weight="700">' + esc(t(T.glomSvg)) + '</text>';
        s += '</g>';

        /* 2. PCT */
        s += '<g class="hc-hit" data-reg="pct" tabindex="0" role="button" aria-label="' + esc(t(T.pctSvg)) + '">';
        s += '<path d="M 62 78 Q 92 48 118 78 Q 140 104 166 78" fill="none" stroke="' + hiR("pct", "var(--good)") + '" stroke-width="' + swR("pct", "9") + '" stroke-linecap="round"/>';
        var pTxt = t(T.pctSvg), pSp = pTxt.indexOf(" (");
        if (pSp > 0) {
          s += '<text x="150" y="38" text-anchor="middle" font-size="9.5" font-weight="700" style="fill:var(--good)"><tspan x="150" dy="0">' + esc(pTxt.slice(0, pSp)) + '</tspan><tspan x="150" dy="11">' + esc(pTxt.slice(pSp + 1)) + '</tspan></text>';
        } else {
          s += '<text x="150" y="43" text-anchor="middle" font-size="9.5" font-weight="700" style="fill:var(--good)">' + esc(pTxt) + '</text>';
        }
        s += '</g>';

        /* 3. Loop of Henle */
        s += '<g class="hc-hit" data-reg="loop" tabindex="0" role="button" aria-label="' + esc(t(T.regBtns[3].lbl)) + '">';
        /* Descending limb (water permeable) */
        s += '<path d="M 166 78 L 166 232 Q 188 254 210 232" fill="none" stroke="' + hiR("loop", "var(--theme-a)") + '" stroke-width="' + swR("loop", "8") + '" stroke-linecap="round"/>';
        /* Ascending limb (Na/Cl active pump, water impermeable) */
        s += '<path d="M 210 232 L 210 78" fill="none" stroke="' + hiR("loop", "var(--theme-d)") + '" stroke-width="' + swR("loop", "10") + '" stroke-linecap="round"/>';
        /* Arrows: H2O out of descending, Na+/Cl- out of ascending */
        s += '<line x1="160" y1="156" x2="132" y2="156" stroke="var(--theme-a)" stroke-width="2.2"/>';
        s += '<polygon points="128,156 135,152 135,160" fill="var(--theme-a)"/>';
        s += '<text x="104" y="160" text-anchor="middle" font-size="10.5" font-weight="800" style="fill:var(--theme-a)">' + esc(t(T.descSvg)) + '</text>';

        s += '<line x1="216" y1="156" x2="246" y2="156" stroke="var(--theme-d)" stroke-width="2.2"/>';
        s += '<polygon points="250,156 243,152 243,160" fill="var(--theme-d)"/>';
        s += '<text x="255" y="138" text-anchor="middle" font-size="9.5" font-weight="800" style="fill:var(--theme-d)">' + esc(t(T.ascSvg)) + '</text>';
        s += '</g>';

        /* DCT bridge */
        s += '<path d="M 210 78 Q 256 54 306 78" fill="none" stroke="var(--ink-2)" stroke-width="8" stroke-linecap="round"/>';

        /* 4. Collecting duct & Aquaporins */
        s += '<g class="hc-hit" data-reg="cd" tabindex="0" role="button" aria-label="' + esc(t(T.cdSvg)) + '">';
        s += '<rect x="298" y="76" width="16" height="172" rx="4" fill="var(--surface)" stroke="' + hiR("cd", "var(--ink)") + '" stroke-width="' + swR("cd", "2.4") + '"/>';
        s += '<text x="306" y="44" text-anchor="middle" font-size="11" font-weight="700">' + esc(t(T.cdSvg)) + '</text>';
        for (var ai = 0; ai < aqCount; ai++) {
          var ay = 104 + ai * 28;
          s += '<rect x="294" y="' + ay + '" width="8" height="6" rx="1" fill="var(--accent)"/>';
          s += '<rect x="310" y="' + ay + '" width="8" height="6" rx="1" fill="var(--accent)"/>';
          s += '<line x1="320" y1="' + (ay + 3) + '" x2="342" y2="' + (ay + 3) + '" stroke="var(--theme-a)" stroke-width="2"/>';
        }
        s += '<text x="372" y="114" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--accent-ink)">' + esc(fmt(t(T.aqSvg), { n: aqCount })) + '</text>';
        s += '</g>';

        /* Urine flask / output indicator */
        var uFillH = 12 + (hyd / 100) * 44;
        s += '<rect x="352" y="176" width="54" height="64" rx="4" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/>';
        s += '<rect x="354" y="' + f1(238 - uFillH) + '" width="50" height="' + f1(uFillH) + '" rx="2" fill="' + (adhPct >= 50 ? "var(--warn)" : "var(--theme-a-soft)") + '" opacity="0.82"/>';
        s += '<text x="379" y="168" text-anchor="middle" font-size="11.5" font-weight="800">' + esc(t(T.urineSvg)) + '</text>';
        s += '<text x="379" y="256" text-anchor="middle" font-size="10.5" font-weight="700">' + urineOsm + ' mOsm L⁻¹</text>';
        s += "</svg>";
        svgHost.innerHTML = s;

        [].forEach.call(svgHost.querySelectorAll("[data-reg]"), function (node) {
          node.addEventListener("click", function () {
            t1Reg = node.getAttribute("data-reg");
            drawTab1();
          });
          node.addEventListener("keydown", function (ev) {
            if (ev.key === "Enter" || ev.key === " ") {
              ev.preventDefault();
              t1Reg = node.getAttribute("data-reg");
              drawTab1();
            }
          });
        });
      } else {
        /* Organ blood flow redistribution */
        Object.keys(E.aBtns).forEach(function (ak) { E.aBtns[ak].setAttribute("aria-pressed", ak === t1Act ? "true" : "false"); });
        E.bAbs.setAttribute("aria-pressed", t1Unit === "abs" ? "true" : "false");
        E.bPct.setAttribute("aria-pressed", t1Unit === "pct" ? "true" : "false");

        var fd = FLOW_DATA[t1Act];
        E.msg.className = t1Act === "vigorous" ? "hc-card hc-card--warn" : "hc-card hc-card--accent";
        E.msg.innerHTML = "<p>" + t(t1Act === "sleep" ? T.msgFlowSleep : (t1Act === "rest" ? T.msgFlowRest : T.msgFlowVig)) + "</p>";

        leg.innerHTML = "";
        leg.appendChild(legSolid("var(--accent)", t(T.brainNote)));

        var isAbs = t1Unit === "abs";
        var maxScale = isAbs ? 13000 : 75;

        var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.aria1Flow)) + '">';
        s += '<text x="18" y="26" font-size="13" font-weight="800">' + esc(t(T.cardiacOutLbl)) + ': ' + fd.total + ' mL min⁻¹</text>';
        s += '<rect x="242" y="11" width="184" height="22" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.2"/>';
        s += '<text x="334" y="26" text-anchor="middle" font-size="10.5" font-weight="800" style="fill:var(--accent-ink)">' + esc(t(T.brainNote)) + '</text>';

        fd.organs.forEach(function (og, idx) {
          var ry = 54 + idx * 45;
          var val = isAbs ? og.ml : og.pct;
          var bw = clamp((val / maxScale) * 376, 6, 376);
          var lblTxt = t(T[og.key]);
          var valTxt = og.ml + " mL min⁻¹ (" + og.pct.toFixed(1) + "%)";

          s += '<text x="18" y="' + ry + '" font-size="12" font-weight="700">' + esc(lblTxt) + '</text>';
          s += '<text x="424" y="' + ry + '" text-anchor="end" font-size="11.5" font-weight="800">' + esc(valTxt) + '</text>';
          s += '<rect x="18" y="' + (ry + 6) + '" width="376" height="16" rx="3" fill="var(--surface-2)" stroke="var(--line)"/>';
          s += '<rect x="18" y="' + (ry + 6) + '" width="' + f1(bw) + '" height="16" rx="3" fill="' + og.col + '" opacity="0.88"/>';

          /* Arteriole lumen indicator on far right */
          var rLumen = og.state === "dil" ? 7.5 : (og.state === "con" ? 2.5 : (og.state === "const" ? 5 : (og.state === "high" ? 6 : 4.5)));
          s += '<circle cx="412" cy="' + (ry + 14) + '" r="10" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="1.4"/>';
          s += '<circle cx="412" cy="' + (ry + 14) + '" r="' + rLumen + '" fill="' + og.col + '"/>';
        });
        s += "</svg>";
        svgHost.innerHTML = s;
      }
    }

    function setTab(nextTab) {
      tab = nextTab === 1 ? 1 : 0;
      t0Play = false; stopRaf();
      tabBtns.forEach(function (b, i) {
        b.setAttribute("aria-selected", i === tab ? "true" : "false");
        b.setAttribute("tabindex", i === tab ? "0" : "-1");
      });
      if (tab === 0) { buildTab0Panel(); drawTab0(); }
      else { buildTab1Panel(); drawTab1(); }
    }

    function frame(ts) {
      raf = 0;
      if (!needsRaf()) return;
      var dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      if (tab === 0 && t0Mode === "glucose" && t0Play) {
        t0Time += dt * 32;
        if (t0Time >= 180) { t0Time = 180; t0Play = false; }
        drawTab0();
      }
      if (needsRaf() && typeof requestAnimationFrame === "function") {
        raf = requestAnimationFrame(frame);
      }
    }

    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(function (entries) {
        if (!entries || !entries[0]) return;
        vis = !!entries[0].isIntersecting;
        if (!vis) stopRaf();
        else kick();
      }, { threshold: 0.05 });
      if (io.observe) io.observe(el);
    }

    var mql = null;
    function onMotionChange(ev) {
      noMotion = !!(ev && ev.matches);
      if (noMotion) { t0Play = false; stopRaf(); setTab(tab); }
    }
    try {
      if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
        mql = window.matchMedia("(prefers-reduced-motion: reduce)");
        if (mql && mql.addEventListener) mql.addEventListener("change", onMotionChange);
      }
    } catch (e) { /* ignore */ }

    setTab(tab);

    return function cleanup() {
      dead = true;
      t0Play = false;
      stopRaf();
      if (io && io.disconnect) io.disconnect();
      if (mql && mql.removeEventListener) {
        try { mql.removeEventListener("change", onMotionChange); } catch (e) { /* ignore */ }
      }
      tablist.removeEventListener("keydown", onTabKey);
    };
  }

  IB.registerWidget("homeostasis-control", {
    title: L("Homeostasis, feedback & osmoregulation", "恒常性・フィードバックと浸透圧調節", "體內平衡、負反饋與滲透調節", "항상성, 피드백 및 삼투 조절"),
    mount: mount
  });
})();
