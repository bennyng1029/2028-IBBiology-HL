/* Widget: water-potential — IB Biology D2.3 (Water potential).
   Tab 0 (SL, D2.3.2-D2.3.7): Osmosis, Tonicity & Potato Core Lab
     (a) Cell Tonicity Simulator (Animal RBC, Plant walled cell, Paramecium contractile vacuole)
         with Hypotonic -> Isotonic (Normal saline ~300 mOsm L-1) -> Hypertonic external bath
     (b) Potato Core % Mass Change Graph plotter & presets (interpolating 0% change = isotonic osmolarity)
   Tab 1 (AHL, D2.3.8-D2.3.11): Water Potential (Psi = Psi_s + Psi_p) Simulator
     (a) Walled plant cell interactive sliders (bath Psi_ext 0 to -800 kPa, cell Psi_s -200 to -800 kPa)
         showing initial vs equilibrium Psi_s, Psi_p, and total Psi in kPa (turgor vs incipient/full plasmolysis)
     (b) Xylem vessel tension mode (negative Psi_p e.g. -600 kPa pulling water soil -> root -> leaf -> air) */
(function () {
  "use strict";

  var L = function (en, ja, zh, ko) { return { en: en, ja: ja, zh: zh, ko: ko }; };
  var CSS_ID = "w-water-potential-css";
  var SVG_NS = "http://www.w3.org/2000/svg";

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fmt(s, vars) {
    return String(s).replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] != null ? vars[k] : m; });
  }
  function signKpa(v) {
    var r = Math.round(v);
    return (r > 0 ? "+" : (r < 0 ? "−" : "")) + Math.abs(r);
  }

  function fillNode(node, attrs, kids) {
    if (attrs) {
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue;
        var v = attrs[k];
        if (v == null || v === false) continue;
        if (k === "text") node.textContent = String(v);
        else if (k === "html") node.innerHTML = String(v);
        else if (k === "class") node.setAttribute("class", String(v));
        else if (k.slice(0, 2) === "on" && typeof v === "function") node.addEventListener(k.slice(2), v);
        else node.setAttribute(k, v === true ? "" : String(v));
      }
    }
    if (kids != null) {
      (Array.isArray(kids) ? kids : [kids]).forEach(function (c) {
        if (c == null || c === false) return;
        node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
      });
    }
    return node;
  }

  function el(tag, attrs, kids) { return fillNode(document.createElement(tag), attrs, kids); }
  function sv(tag, attrs, kids) { return fillNode(document.createElementNS(SVG_NS, tag), attrs, kids); }

  var CSS = [
    ".w-water-potential{color:var(--ink);font-size:.93rem;line-height:1.45;max-width:100%;overflow-x:clip}",
    ".w-water-potential,.w-water-potential *{box-sizing:border-box}",
    ".w-water-potential [hidden]{display:none!important}",
    ".w-water-potential .wl-tabs button{min-height:40px;display:inline-flex;align-items:center;gap:.35rem}",
    ".w-water-potential .wp-ahl{display:inline-block;font-size:.68rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase;padding:.08rem .35rem;border-radius:var(--radius);border:1px solid var(--ahl);background:var(--ahl-soft);color:var(--ahl);line-height:1.25}",
    ".w-water-potential .wl-stage{display:grid;gap:.35rem;align-content:start}",
    ".w-water-potential .wl-stage svg{display:block;width:100%;height:auto;max-height:var(--stage-max)}",
    ".w-water-potential .wl-stage svg text{fill:var(--ink);font-family:var(--font-body)}",
    ".w-water-potential .wp-btn-row{display:flex;flex-wrap:wrap;gap:.35rem}",
    ".w-water-potential .wp-btn{font:inherit;font-size:.82rem;font-weight:700;min-height:40px;min-width:40px;padding:.35rem .58rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;line-height:1.2;flex:1 1 auto;text-align:center;display:inline-flex;align-items:center;justify-content:center;gap:.3rem}",
    ".w-water-potential .wp-btn:hover:not(:disabled){background:var(--surface-2);border-color:var(--ink)}",
    ".w-water-potential .wp-btn[aria-pressed='true']{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-water-potential .wp-btn:focus-visible,.w-water-potential input:focus-visible,.w-water-potential summary:focus-visible,.w-water-potential .wl-tabs button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
    ".w-water-potential .wp-ctrl-box{background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);padding:.45rem .6rem;display:grid;gap:.38rem}",
    ".w-water-potential .wp-ctrl-lbl{font-size:.78rem;font-weight:700;color:var(--ink-2)}",
    ".w-water-potential .wp-slider{display:grid;grid-template-columns:1fr auto;gap:.15rem .5rem;align-items:center;font-size:.85rem;font-weight:700}",
    ".w-water-potential .wp-slider output{font-variant-numeric:tabular-nums;color:var(--accent-ink)}",
    ".w-water-potential .wp-slider input[type='range']{grid-column:1/-1;width:100%;min-height:40px;margin:0;accent-color:var(--accent);cursor:pointer}",
    ".w-water-potential .wp-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.35rem;text-align:center}",
    ".w-water-potential .wp-stat{background:var(--surface);border:1.5px solid var(--line-strong);border-radius:var(--radius);padding:.28rem .32rem}",
    ".w-water-potential .wp-stat small{display:block;font-size:.72rem;color:var(--muted);line-height:1.15}",
    ".w-water-potential .wp-stat b{display:block;font-size:.9rem;font-variant-numeric:tabular-nums;color:var(--ink)}",
    ".w-water-potential .wp-card{background:var(--surface-2);border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:var(--radius);padding:.45rem .65rem;font-size:.87rem;line-height:1.45}",
    ".w-water-potential .wp-card--good{background:var(--good-soft);border-color:var(--good);border-left-color:var(--good)}",
    ".w-water-potential .wp-card--warn{background:var(--warn-soft);border-color:var(--warn);border-left-color:var(--warn)}",
    ".w-water-potential .wp-card--bad{background:var(--bad-soft);border-color:var(--bad);border-left-color:var(--bad)}",
    ".w-water-potential .wp-sw{display:inline-block;width:.75rem;height:.75rem;border-radius:2px;border:1.5px solid var(--ink-2);flex:none}",
    ".w-water-potential details{font-size:.86rem}",
    ".w-water-potential details p{font-size:.84rem;line-height:1.45}",
    ".w-water-potential .wl-exam{font-size:.85rem}",
    "@media (max-width:420px){.w-water-potential .wp-btn{font-size:.78rem;padding:.3rem .42rem}}",
    "@media (prefers-reduced-motion:reduce){.w-water-potential *{transition:none!important;animation:none!important}}"
  ].join("\n");

  var T = {
    tabsAria: L("Water potential views", "水ポテンシャル表示モード", "水勢檢視模式", "수분 퍼텐셜 보기 모드"),
    tab0: L("Osmosis & Potato Lab (SL)", "浸透とジャガイモ実験 (SL)", "滲透與薯條實驗 (SL)", "삼투와 감자 실험 (SL)"),
    tab1: L("Water Potential Ψ (AHL)", "水ポテンシャル Ψ (AHL)", "水勢 Ψ (AHL)", "수분 퍼텐셜 Ψ (AHL)"),
    examBadge: L("Exam", "試験", "考試", "시험"),
    more: L("More detail", "くわしく", "更多資料", "자세히"),

    /* Tab 0 modes */
    modeTon: L("Cell Tonicity", "細胞と張度 (tonicity)", "細胞張力效應", "세포 긴장도"),
    modePot: L("Potato Core % Mass", "ジャガイモ質量変化率", "馬鈴薯質量變化率", "감자 절편 질량 변화율"),

    /* Cell Tonicity */
    cellTypeLbl: L("Cell model", "細胞モデル", "細胞模型", "세포 모형"),
    cellRbc: L("Animal RBC", "動物赤血球 (RBC)", "動物紅血球 (RBC)", "동물 적혈구(RBC)"),
    cellPlant: L("Plant walled cell", "植物細胞（細胞壁）", "植物有壁細胞", "식물 세포(세포벽)"),
    cellPara: L("Paramecium", "ゾウリムシ (収縮胞)", "草履蟲 (伸縮泡)", "짚신벌레(수축포)"),
    hypoBtn: L("Hypotonic", "低張 (hypotonic)", "低滲 (hypotonic)", "저장액(hypotonic)"),
    isoBtn: L("Isotonic", "等張 (isotonic)", "等滲 (isotonic)", "등장액(isotonic)"),
    hyperBtn: L("Hypertonic", "高張 (hypertonic)", "高滲 (hypertonic)", "고장액(hypertonic)"),
    extOsmSlider: L("External bath osmolarity", "外液の浸透圧 (osmolarity)", "外液滲透濃度 (osmolarity)", "외부 용액 삼투압(osmolarity)"),
    statBath: L("Bath", "外液", "外液", "외액"),
    statInt: L("Cell inside", "細胞内", "胞內", "세포 내"),
    statFlow: L("Net water", "正味の水移動", "淨水流動", "알짜 물 이동"),
    flowIn: L("Enters", "流入 (↑)", "進入 (↑)", "유입 (↑)"),
    flowEq: L("Dynamic eq.", "動的平衡", "動態平衡", "동적 평형"),
    flowOut: L("Leaves", "流出 (↓)", "流出 (↓)", "유출 (↓)"),
    svgSaline: L("Normal saline ~300", "生理食塩水 ~300", "生理鹽水 ~300", "생리 식염수 ~300"),
    svgLysis: L("LYSIS (burst)", "溶血・破裂 (lysis)", "溶血脹破 (lysis)", "용혈·파열(lysis)"),
    svgCren: L("CRENATION (shrunk)", "皺縮 (crenation)", "皺縮 (crenation)", "쭈그러듦(crenation)"),
    svgTurgid: L("TURGID (wall pressure)", "膨圧で膨潤 (turgid)", "膨脹飽滿 (turgid)", "팽윤(turgid)"),
    svgFlaccid: L("FLACCID (dynamic eq.)", "弛緩・動的平衡", "軟垂·動態平衡", "이완·동적 평형"),
    svgPlasm: L("PLASMOLYSIS", "原形質分離 (plasmolysis)", "質壁分離 (plasmolysis)", "원형질 분리(plasmolysis)"),
    svgParaPump: L("Contractile vacuole: {r}/min", "収縮胞排出: {r}回/分", "伸縮泡泵水: {r}次/分", "수축포 배출: {r}회/분"),

    tonMsgRbcHypo: L("<strong>Hypotonic lysis:</strong> External osmolarity ({ext} mOsm L⁻¹) &lt; RBC ({int} mOsm L⁻¹). Water enters rapidly by osmosis; lacking a cell wall, the red blood cell swells and bursts (<strong>lysis</strong>).",
      "<strong>低張液による溶血 (lysis)：</strong>外液 ({ext} mOsm L⁻¹) が細胞内 ({int} mOsm L⁻¹) より低く、水が流入します。細胞壁がないため膨張して破裂します。",
      "<strong>低滲溶血 (lysis)：</strong>外液 ({ext} mOsm L⁻¹) 低於紅血球內濃度 ({int} mOsm L⁻¹)，水大量滲入；因沒有細胞壁，紅血球脹破。",
      "<strong>저장액 용혈(lysis):</strong> 외부 삼투압({ext} mOsm L⁻¹)이 적혈구 내부({int} mOsm L⁻¹)보다 낮아 물이 유입되며, 세포벽이 없어 부풀다 터진다."),
    tonMsgRbcIso: L("<strong>Isotonic dynamic equilibrium:</strong> At <strong>~300 mOsm L⁻¹ (normal saline, 0.9% NaCl)</strong>, water still crosses the partially permeable membrane equally in both directions — zero net change.",
      "<strong>等張液・動的平衡：</strong><strong>生理食塩水 (~300 mOsm L⁻¹ / 0.9% NaCl)</strong> では半透膜を水が両方向に等速で通過し続け、正味の変化はゼロです。",
      "<strong>等滲動態平衡：</strong>在<strong>生理鹽水 (~300 mOsm L⁻¹ / 0.9% NaCl)</strong> 中，水分子仍以相等速率雙向穿過半透膜，淨移動為零。",
      "<strong>등장액 동적 평형:</strong> <strong>생리 식염수(~300 mOsm L⁻¹ / 0.9% NaCl)</strong>에서는 반투과성 막 양방향으로 물이 같은 속도로 통과하여 알짜 변화가 없다."),
    tonMsgRbcHyper: L("<strong>Hypertonic crenation:</strong> External osmolarity ({ext} mOsm L⁻¹) &gt; RBC ({int} mOsm L⁻¹). Net water leaves by osmosis, shrivelling the membrane into spiky <strong>crenation</strong>.",
      "<strong>高張液による皺縮 (crenation)：</strong>外液 ({ext} mOsm L⁻¹) の方が濃いため水が流出し、動物細胞はしわ寄って縮みます。",
      "<strong>高滲皺縮 (crenation)：</strong>外液 ({ext} mOsm L⁻¹) 高於胞內，水分淨流出，紅血球萎縮成鋸齒狀皺縮。",
      "<strong>고장액 쭈그러듦(crenation):</strong> 외부 삼투압({ext} mOsm L⁻¹)이 더 높아 물이 빠져나가며 세포가 쭈그러든다."),
    tonMsgPlantHypo: L("<strong>Hypotonic turgor:</strong> Water enters into the central vacuole, pressing the plasma membrane firmly against the strong cellulose <strong>cell wall</strong>. Turgor prevents bursting and supports soft plant stems.",
      "<strong>低張液による膨潤 (turgid)：</strong>水が液胞に入って細胞膜を強靭なセルロース<strong>細胞壁</strong>に押し付け、膨圧が生じます（破裂しません）。",
      "<strong>低滲膨壓 (turgid)：</strong>水進入液泡把細胞膜緊壓向堅韌的纖維素<strong>細胞壁</strong>，產生膨壓支撐植物而不破裂。",
      "<strong>저장액 팽압(turgid):</strong> 물이 액포로 들어가 세포막을 단단한 셀룰로스 <strong>세포벽</strong>에 밀어붙여 팽압이 형성된다(터지지 않음)."),
    tonMsgPlantIso: L("<strong>Isotonic dynamic equilibrium (flaccid):</strong> Water crosses the plasma membrane at equal rates inward and outward; wall turgor pressure is minimal.",
      "<strong>等張液・動的平衡（弛緩）：</strong>細胞膜を通る水の出入りが等しく、細胞壁を押す膨圧はほぼありません。",
      "<strong>等滲動態平衡（軟垂）：</strong>進出細胞膜的水流速率相等，對細胞壁幾乎沒有膨壓。",
      "<strong>등장액 동적 평형(이완):</strong> 세포막을 드나드는 물의 속도가 같아 팽압이 거의 없다."),
    tonMsgPlantHyper: L("<strong>Hypertonic plasmolysis:</strong> Net water leaves the vacuole and cytoplasm, pulling the plasma membrane away from the cellulose cell wall (<strong>plasmolysis</strong>).",
      "<strong>高張液による原形質分離 (plasmolysis)：</strong>水が外へ流出して液胞と細胞質が縮み、細胞膜が細胞壁から離れます。",
      "<strong>高滲質壁分離 (plasmolysis)：</strong>水分由液泡與細胞質淨流出，細胞膜從細胞壁內側收縮脫離。",
      "<strong>고장액 원형질 분리(plasmolysis):</strong> 물이 빠져나가며 액포와 세포질이 수축해 세포막이 세포벽에서 떨어져 나온다."),
    tonMsgParaHypo: L("<strong>Freshwater Paramecium:</strong> Cytoplasm (~150 mOsm L⁻¹) is hypertonic to freshwater ({ext} mOsm L⁻¹), so water constantly enters by osmosis. <strong>Contractile vacuoles</strong> actively pump excess water out using ATP.",
      "<strong>淡水のゾウリムシ：</strong>細胞質 (~150 mOsm L⁻¹) は淡水 ({ext} mOsm L⁻¹) より高張なため水が常に流入します。<strong>収縮胞</strong>がATPを使って過剰な水を排出します。",
      "<strong>淡水草履蟲：</strong>細胞質 (~150 mOsm L⁻¹) 相對淡水 ({ext} mOsm L⁻¹) 屬高滲，水不斷滲入；<strong>伸縮泡</strong>消耗 ATP 主動排出多餘水分。",
      "<strong>민물 짚신벌레:</strong> 세포질(~150 mOsm L⁻¹)이 민물({ext} mOsm L⁻¹)보다 고장성이어 물이 계속 들어오며, <strong>수축포</strong>가 ATP를 써서 여분의 물을 퍼낸다."),
    tonMsgParaIso: L("<strong>Isotonic to Paramecium (~150 mOsm L⁻¹):</strong> Water enters and leaves at equal rates, so contractile vacuole pumping slows to near zero.",
      "<strong>ゾウリムシに等張 (~150 mOsm L⁻¹)：</strong>水の出入りが釣り合い、収縮胞の排出活動はほぼ止まります。",
      "<strong>與草履蟲等滲 (~150 mOsm L⁻¹)：</strong>水分進出平衡，伸縮泡排空頻率降至接近零。",
      "<strong>짚신벌레와 등장(~150 mOsm L⁻¹):</strong> 물 출입이 같아 수축포 수축 빈도가 거의 0으로 줄어든다."),
    tonMsgParaHyper: L("<strong>Hypertonic bath ({ext} mOsm L⁻¹):</strong> Water leaves the <em>Paramecium</em> by osmosis; the cell shrinks and the contractile vacuole stops pumping.",
      "<strong>高張液 ({ext} mOsm L⁻¹)：</strong>ゾウリムシから水が流出し、細胞が縮んで収縮胞は停止します。",
      "<strong>高滲環境 ({ext} mOsm L⁻¹)：</strong>水分流出草履蟲，細胞收縮且伸縮泡停止運作。",
      "<strong>고장액({ext} mOsm L⁻¹):</strong> 짚신벌레에서 물이 빠져나가 세포가 수축하고 수축포가 멈춘다."),

    /* Potato Core Lab */
    potPreLbl: L("Tissue preset", "植物組織プリセット", "植物組織預設", "식물 조직 프리셋"),
    potPotato: L("Potato (0.34 M)", "ジャガイモ (0.34 M)", "馬鈴薯 (0.34 M)", "감자 (0.34 M)"),
    potSweet: L("Sweet potato (0.48 M)", "サツマイモ (0.48 M)", "番薯 (0.48 M)", "고구마 (0.48 M)"),
    potCarrot: L("Carrot (0.40 M)", "ニンジン (0.40 M)", "紅蘿蔔 (0.40 M)", "당근 (0.40 M)"),
    sucSlider: L("Bath sucrose conc.", "外液スクロース濃度", "外界蔗糖濃度", "외부 설탕 농도"),
    svgMassY: L("% mass change", "質量変化率 (%)", "質量變化 (%)", "질량 변화율 (%)"),
    svgSucX: L("Sucrose (mol dm⁻³)", "スクロース (mol dm⁻³)", "蔗糖 (mol dm⁻³)", "설탕 (mol dm⁻³)"),
    svgIsoIntercept: L("Isotonic = {iso} M", "等張 = {iso} M", "等滲 = {iso} M", "등장 = {iso} M"),
    svgCoreLbl: L("Core", "切片", "組織條", "절편"),
    potMsgGain: L("<strong>Hypotonic bath ({c} mol dm⁻³ &lt; {iso} mol dm⁻³):</strong> Net water enters cells by osmosis → core gains <strong>+{m}%</strong> mass and feels firm/turgid.",
      "<strong>低張液 ({c} mol dm⁻³ &lt; {iso} mol dm⁻³)：</strong>水が浸透して質量が <strong>+{m}%</strong> 増加し、切片は硬くなります（膨潤）。",
      "<strong>低滲溶液 ({c} mol dm⁻³ &lt; {iso} mol dm⁻³)：</strong>水分淨滲入使質量增加 <strong>+{m}%</strong>，薯條變得堅挺膨脹。",
      "<strong>저장액({c} mol dm⁻³ &lt; {iso} mol dm⁻³):</strong> 삼투로 물이 유입되어 질량이 <strong>+{m}%</strong> 늘고 단단해진다."),
    potMsgIso: L("<strong>Isotonic intercept ({iso} mol dm⁻³):</strong> Line of best fit crosses <strong>0% mass change</strong> — tissue osmolarity equals external sucrose osmolarity (dynamic equilibrium).",
      "<strong>等張の切片 ({iso} mol dm⁻³)：</strong>近似曲線が<strong>質量変化 0%</strong> を横切る濃度が組織の浸透圧と等しい等張濃度です。",
      "<strong>等滲截距 ({iso} mol dm⁻³)：</strong>最佳擬合線橫過 <strong>0% 質量變化</strong>，代表組織滲透濃度與外界蔗糖等滲（動態平衡）。",
      "<strong>등장 절편({iso} mol dm⁻³):</strong> 최적 적합선이 <strong>질량 변화 0%</strong>를 지나는 지점이 조직 삼투압과 같은 등장 농도이다."),
    potMsgLoss: L("<strong>Hypertonic bath ({c} mol dm⁻³ &gt; {iso} mol dm⁻³):</strong> Net water leaves cells → core loses <strong>{m}%</strong> mass and becomes limp/flaccid or plasmolysed.",
      "<strong>高張液 ({c} mol dm⁻³ &gt; {iso} mol dm⁻³)：</strong>水が流出して質量が <strong>{m}%</strong> 減少し、切片は軟らかくなります。",
      "<strong>高滲溶液 ({c} mol dm⁻³ &gt; {iso} mol dm⁻³)：</strong>水分淨流出使質量減少 <strong>{m}%</strong>，組織軟垂甚至質壁分離。",
      "<strong>고장액({c} mol dm⁻³ &gt; {iso} mol dm⁻³):</strong> 물이 빠져나가 질량이 <strong>{m}%</strong> 감소하고 흐물흐물해진다."),
    tonDetail: L("Normal saline (~0.9% NaCl, ~300 mOsm L⁻¹) is isotonic to human blood and organs, preventing RBC lysis or crenation during IV infusions, wound rinsing and donor organ transport.",
      "生理食塩水 (~0.9% NaCl, ~300 mOsm L⁻¹) はヒト血液と等張であり、点滴・臓器保存・創傷洗浄で細胞の溶血や皺縮を防ぎます。",
      "生理鹽水（~0.9% NaCl，~300 mOsm L⁻¹）與人體血液等滲，用於靜脈輸液、器官保存及清洗傷口以防細胞溶血或皺縮。",
      "생리 식염수(~0.9% NaCl, ~300 mOsm L⁻¹)는 혈액과 등장이어서 정맥 수액, 장기 보존, 상처 세척 시 세포 파열이나 수축을 막는다."),

    exam0: L(
      "Osmosis is passive net water flow across a partially permeable membrane toward higher osmolarity (equal rates at isotonic dynamic equilibrium). Lacking a wall, RBCs lyse/crenate; walled plant cells become turgid/plasmolysed; potato cores interpolate 0% mass change to find isotonic osmolarity.",
      "浸透は半透膜を通る受動的な水の正味移動（等張では動的平衡）。動物細胞は溶血・皺縮し、植物細胞は膨潤・原形質分離する。ジャガイモ切片の質量変化0%の補間点から等張浸透圧を求める。",
      "滲透是水經半透膜向較高滲透濃度被動淨移動（等滲時為動態平衡）。紅血球會溶血或皺縮；植物細胞呈膨脹或質壁分離；馬鈴薯實驗內插 0% 質量變化求等滲濃度。",
      "삼투는 반투과성 막을 거쳐 높은 삼투압 쪽으로 물이 수동 알짜 이동하는 현상이다(등장 시 동적 평형). 적혈구는 용혈/수축, 식물 세포는 팽윤/원형질 분리되며 감자 절편은 0% 질량 변화 내삽으로 등장 농도를 구한다."
    ),

    /* Tab 1 (AHL) modes */
    modePlantPsi: L("Plant Cell Ψ = Ψₛ + Ψₚ", "植物細胞 Ψ = Ψₛ + Ψₚ", "植物細胞 Ψ = Ψₛ + Ψₚ", "식물 세포 Ψ = Ψₛ + Ψₚ"),
    modeXylem: L("Xylem Tension (−Ψₚ)", "道管の張力 (−Ψₚ)", "木質部張力 (−Ψₚ)", "물관 장력 (−Ψₚ)"),

    bathPsiSl: L("Bath water potential (Ψ_ext)", "外液の水ポテンシャル (Ψ_ext)", "外液水勢 (Ψ_ext)", "외액 수분 퍼텐셜 (Ψ_ext)"),
    cellPsiSSl: L("Initial cell solute potential (Ψₛ,₀)", "初期細胞 溶質ポテンシャル (Ψₛ,₀)", "初始細胞溶質勢 (Ψₛ,₀)", "초기 세포 용질 퍼텐셜 (Ψₛ,₀)"),
    prePureBtn: L("Pure water (0 kPa)", "純水 (0 kPa)", "純水 (0 kPa)", "순수한 물 (0 kPa)"),
    preIncipBtn: L("Incipient plasmolysis", "限界原形質分離", "起始質壁分離", "한계 원형질 분리"),
    preHyperBtn: L("Hypertonic (−750 kPa)", "高張 (−750 kPa)", "高滲 (−750 kPa)", "고장액 (−750 kPa)"),
    svgInitH: L("Initial", "開始時", "初始", "초기"),
    svgEqH: L("Equilibrium", "平衡後", "平衡", "평형"),
    svgPureNote: L("Pure H₂O = 0 kPa", "純水 = 0 kPa", "純水 = 0 kPa", "순수 = 0 kPa"),

    psiMsgIn: L("<strong>Water enters cell:</strong> Initially Ψ_ext ({ext} kPa) &gt; Ψ_cell ({initPsi} kPa). Water moves passively down the water potential gradient until wall turgor pressure rises to <strong>Ψₚ = {eqP} kPa</strong> and <strong>Ψ_cell = Ψ_ext = {eqPsi} kPa</strong>.",
      "<strong>細胞へ水が入る：</strong>開始時は外液 Ψ_ext ({ext} kPa) &gt; 細胞 Ψ ({initPsi} kPa)。水ポテンシャル勾配に沿って水が流入し、膨圧 <strong>Ψₚ = {eqP} kPa</strong> まで上昇して <strong>Ψ_細胞 = Ψ_外液 = {eqPsi} kPa</strong> で平衡します。",
      "<strong>水進入細胞：</strong>初始時 Ψ_ext ({ext} kPa) &gt; Ψ_細胞 ({initPsi} kPa)。水順水勢梯度進入，直到膨壓升至 <strong>Ψₚ = {eqP} kPa</strong>，使 <strong>Ψ_細胞 = Ψ_外液 = {eqPsi} kPa</strong>。",
      "<strong>세포로 물 유입:</strong> 초기에 Ψ_ext({ext} kPa) &gt; Ψ_세포({initPsi} kPa)이므로 물이 수분 퍼텐셜 기울기를 따라 들어와 팽압이 <strong>Ψₚ = {eqP} kPa</strong>까지 오르며 <strong>Ψ_세포 = Ψ_외액 = {eqPsi} kPa</strong>에서 평형을 이룬다."),
    psiMsgEq: L("<strong>Already at equilibrium:</strong> Ψ_cell ({initPsi} kPa) = Ψ_ext ({ext} kPa). Water exchanges equally in both directions with no net change in Ψₛ or Ψₚ.",
      "<strong>最初から平衡：</strong>細胞 Ψ ({initPsi} kPa) = 外液 Ψ_ext ({ext} kPa)。両方向への水の移動が釣り合い、Ψₛ や Ψₚ は変化しません。",
      "<strong>已達平衡：</strong>Ψ_細胞 ({initPsi} kPa) = Ψ_外液 ({ext} kPa)。雙向水分交換相等，Ψₛ 與 Ψₚ 不變。",
      "<strong>이미 평형:</strong> Ψ_세포({initPsi} kPa) = Ψ_외액({ext} kPa). 양방향 물 이동이 같아 Ψₛ와 Ψₚ가 변하지 않는다."),
    psiMsgOutTurgid: L("<strong>Water leaves (still turgid):</strong> Initially Ψ_ext ({ext} kPa) &lt; Ψ_cell ({initPsi} kPa), so water leaves slightly until Ψ_cell = Ψ_ext = {eqPsi} kPa. Because Ψ_ext is not yet as negative as the incipient threshold, positive turgor pressure remains (<strong>Ψₚ = {eqP} kPa &gt; 0</strong>) with no plasmolysis.",
      "<strong>水は流出（まだ膨潤状態）：</strong>開始時は外液 Ψ_ext ({ext} kPa) &lt; 細胞 Ψ ({initPsi} kPa) のため少し水が流出し、Ψ_細胞 = Ψ_外液 = {eqPsi} kPa で平衡します。限界原形質分離の閾値に達していないため膨圧 <strong>Ψₚ = {eqP} kPa &gt; 0</strong> が残り、原形質分離は起きません。",
      "<strong>水流出（仍維持膨脹）：</strong>初始時 Ψ_ext ({ext} kPa) &lt; Ψ_細胞 ({initPsi} kPa)，少量水分流出直至 Ψ_細胞 = Ψ_外液 = {eqPsi} kPa。由於尚未低至起始質壁分離閾值，細胞仍保正膨壓 (<strong>Ψₚ = {eqP} kPa &gt; 0</strong>)，未發生質壁分離。",
      "<strong>물 유출(여전히 팽윤 상태):</strong> 초기에 Ψ_ext({ext} kPa) &lt; Ψ_세포({initPsi} kPa)이므로 물이 조금 빠져나가 Ψ_세포 = Ψ_외액 = {eqPsi} kPa에서 평형을 이룬다. 아직 한계 원형질 분리 역치보다 높으므로 팽압이 남아(<strong>Ψₚ = {eqP} kPa &gt; 0</strong>) 원형질 분리가 일어나지 않는다."),
    psiMsgIncip: L("<strong>Incipient plasmolysis (Ψₚ = 0 kPa):</strong> Water leaves until the plasma membrane just touches the cell wall with zero pressure (<strong>Ψₚ = 0 kPa</strong>) and <strong>Ψ_cell = Ψₛ = {eqPsi} kPa</strong>.",
      "<strong>限界原形質分離 (Ψₚ = 0 kPa)：</strong>水が流出して細胞膜が細胞壁をちょうど押さなくなり、<strong>Ψₚ = 0 kPa</strong>・<strong>Ψ_細胞 = Ψₛ = {eqPsi} kPa</strong> になります。",
      "<strong>起始質壁分離 (Ψₚ = 0 kPa)：</strong>水流出至細胞膜剛好不再壓向細胞壁，壓力勢降至 <strong>Ψₚ = 0 kPa</strong>，<strong>Ψ_細胞 = Ψₛ = {eqPsi} kPa</strong>。",
      "<strong>한계 원형질 분리(Ψₚ = 0 kPa):</strong> 물이 빠져나가 세포막이 세포벽을 미는 힘이 0이 되어 <strong>Ψₚ = 0 kPa</strong>, <strong>Ψ_세포 = Ψₛ = {eqPsi} kPa</strong>에 이른다."),
    psiMsgPlasm: L("<strong>Full plasmolysis (Ψₚ = 0 kPa):</strong> Bath Ψ_ext ({ext} kPa) is lower than incipient threshold. Pressure potential stays <strong>Ψₚ = 0 kPa</strong>, protoplast shrinks away from wall, and Ψₛ concentrates down to <strong>{eqS} kPa</strong>.",
      "<strong>原形質分離 (Ψₚ = 0 kPa)：</strong>外液 Ψ_ext ({ext} kPa) が限界値より低いため、<strong>Ψₚ = 0 kPa</strong> のまま原形質が収縮し、Ψₛ が <strong>{eqS} kPa</strong> まで濃縮されます。",
      "<strong>完全質壁分離 (Ψₚ = 0 kPa)：</strong>外液 Ψ_ext ({ext} kPa) 低於起始閾值，壓力勢維持 <strong>Ψₚ = 0 kPa</strong>，原生質體離壁收縮，Ψₛ 濃縮至 <strong>{eqS} kPa</strong>。",
      "<strong>완전 원형질 분리(Ψₚ = 0 kPa):</strong> 외액 Ψ_ext({ext} kPa)가 한계보다 낮아 <strong>Ψₚ = 0 kPa</strong>인 채로 원형질이 떨어져 수축하고 Ψₛ가 <strong>{eqS} kPa</strong>로 농축된다."),

    /* Xylem mode */
    xylemSlider: L("Transpiration pull (xylem Ψₚ tension)", "蒸散引力（道管の負の Ψₚ 張力）", "蒸騰拉力（木質部負 Ψₚ 張力）", "증산 인력(물관 음의 Ψₚ 장력)"),
    xHumidBtn: L("Humid night (−150)", "高湿度・夜間 (−150)", "潮濕夜晚 (−150)", "습한 밤 (−150)"),
    xStdBtn: L("Daylight (−600)", "日中標準 (−600)", "日間標準 (−600)", "낮 표준 (−600)"),
    xDryBtn: L("Dry windy (−750)", "乾燥強風 (−750)", "乾燥強風 (−750)", "건조·강풍 (−750)"),
    svgSoil: L("Soil", "土壌水", "土壤水", "토양수"),
    svgRoot: L("Root", "根", "根", "뿌리"),
    svgXylem: L("Stem xylem", "茎の道管", "莖木質部", "줄기 물관"),
    svgLeaf: L("Leaf mesophyll", "葉肉細胞", "葉肉細胞", "잎 엽육"),
    svgAir: L("Outside air", "外気", "外界空氣", "대기"),
    svgTensionTag: L("Negative Ψₚ tension!", "負の Ψₚ（張力）!", "負 Ψₚ（張力）!", "음의 Ψₚ(장력)!"),
    xylemMsg: L("<strong>Transpiration cohesion–tension:</strong> Evaporation at leaves creates <strong>negative pressure potential (Ψₚ = {tp} kPa)</strong> in dead xylem vessels. Combined with Ψₛ = −50 kPa, xylem Ψ = <strong>{tot} kPa</strong>, pulling water passively down the gradient from soil (−20 kPa) → root → xylem → leaf → air.",
      "<strong>蒸散による凝集力–張力説：</strong>葉からの蒸散により道管内に<strong>負の圧ポテンシャル (Ψₚ = {tp} kPa)</strong> が生じます。Ψₛ = −50 kPa と合わせ道管 Ψ = <strong>{tot} kPa</strong> となり、土壌 (−20 kPa) → 根 → 道管 → 葉 → 大気へと受動的に引き上げます。",
      "<strong>蒸騰內聚力–張力機制：</strong>葉片蒸散在死細胞木質部導管產生<strong>負壓力勢 (Ψₚ = {tp} kPa)</strong>；連同 Ψₛ = −50 kPa，總水勢為 <strong>{tot} kPa</strong>，把水沿水勢梯度由土壤 (−20 kPa) → 根 → 導管 → 葉 → 空氣拉升。",
      "<strong>증산 응집력–장력 기작:</strong> 잎의 증산 작용으로 죽은 물관 속에 <strong>음의 압력 퍼텐셜(Ψₚ = {tp} kPa)</strong>이 형성된다. Ψₛ = −50 kPa와 합쳐 물관 Ψ = <strong>{tot} kPa</strong>가 되어 토양(−20 kPa) → 뿌리 → 물관 → 잎 → 대기로 물이 수동 상승한다."),
    psiDetail: L("Pure water at 20 °C and standard atmospheric pressure has Ψ = 0 kPa. Solutes always lower potential energy (Ψₛ ≤ 0 kPa). In living turgid walled cells, Ψₚ ≥ 0 kPa; inside transpiring xylem vessels, cohesion under pull produces negative Ψₚ (tension).",
      "20 °C・標準気圧の純水は Ψ = 0 kPa です。溶質は常に水ポテンシャルを下げます (Ψₛ ≤ 0 kPa)。生きた膨潤細胞では Ψₚ ≥ 0 kPa ですが、蒸散中の道管内では負の Ψₚ（張力）が生じます。",
      "20 °C 標準大氣壓下純水 Ψ = 0 kPa。溶質必使水勢降低 (Ψₛ ≤ 0 kPa)。活植物細胞膨潤時 Ψₚ ≥ 0 kPa；正在蒸騰的木質部導管則因水柱張力出現負 Ψₚ。",
      "20 °C 표준 기압에서 순수한 물은 Ψ = 0 kPa이다. 용질은 항상 수분 퍼텐셜을 낮춘다(Ψₛ ≤ 0 kPa). 살아 있는 팽윤 세포는 Ψₚ ≥ 0 kPa이지만, 증산 중인 물관은 장력으로 음의 Ψₚ를 가진다."),
    legSolute: L("Solute particles", "溶質粒子", "溶質粒子", "용질 입자"),
    legMassSd: L("% Δ mass (±SD)", "質量変化率 (±SD)", "% 質量變化 (±SD)", "질량 변화율 (±SD)"),
    legCohesive: L("Cohesive H₂O column", "凝集した水柱", "內聚水柱", "응집된 물기둥"),

    exam1: L(
      "Ψ = Ψₛ + Ψₚ (in kPa; pure water = 0 kPa). Water flows passively from higher (less negative) to lower (more negative) Ψ. In walled cells, turgor raises Ψₚ > 0 until Ψ_cell = Ψ_ext; at incipient plasmolysis Ψₚ = 0. In xylem vessels, transpiration pull creates negative Ψₚ (tension).",
      "Ψ = Ψₛ + Ψₚ（単位 kPa、純水 = 0 kPa）。水はより高い（負が小さい）Ψ から低い（より負の）Ψ へ受動移動する。膨潤細胞では Ψₚ > 0、限界原形質分離では Ψₚ = 0、道管では蒸散により負の Ψₚ（張力）が生じる。",
      "Ψ = Ψₛ + Ψₚ（單位 kPa；純水為 0 kPa）。水從較高（較不負）移向較低（更負）的 Ψ。膨潤植物細胞 Ψₚ > 0，起始質壁分離時 Ψₚ = 0；木質部導管因蒸騰拉力呈負 Ψₚ（張力）。",
      "Ψ = Ψₛ + Ψₚ (단위 kPa, 순수 = 0 kPa). 물은 높은(덜 음수인) Ψ에서 낮은(더 음수인) Ψ로 수동 이동한다. 팽윤 세포는 Ψₚ > 0, 한계 원형질 분리 시 Ψₚ = 0이며, 물관에서는 증산 인력으로 음의 Ψₚ(장력)가 생긴다."
    )
  };

  var POT_DATA = {
    potato: {
      iso: 0.34,
      pts: [
        { c: 0.0, m: 18.5, sd: 1.8 },
        { c: 0.2, m: 7.6, sd: 1.5 },
        { c: 0.4, m: -3.2, sd: 1.4 },
        { c: 0.6, m: -12.4, sd: 1.6 },
        { c: 0.8, m: -19.0, sd: 1.7 },
        { c: 1.0, m: -22.8, sd: 1.9 }
      ]
    },
    sweet: {
      iso: 0.48,
      pts: [
        { c: 0.0, m: 21.0, sd: 1.9 },
        { c: 0.2, m: 12.2, sd: 1.6 },
        { c: 0.4, m: 3.5, sd: 1.5 },
        { c: 0.6, m: -5.4, sd: 1.5 },
        { c: 0.8, m: -14.2, sd: 1.7 },
        { c: 1.0, m: -20.6, sd: 1.8 }
      ]
    },
    carrot: {
      iso: 0.40,
      pts: [
        { c: 0.0, m: 19.6, sd: 1.7 },
        { c: 0.2, m: 9.8, sd: 1.5 },
        { c: 0.4, m: 0.1, sd: 1.4 },
        { c: 0.6, m: -9.5, sd: 1.6 },
        { c: 0.8, m: -16.8, sd: 1.8 },
        { c: 1.0, m: -21.5, sd: 1.9 }
      ]
    }
  };

  function interpMass(presetKey, c) {
    var pts = (POT_DATA[presetKey] || POT_DATA.potato).pts;
    if (c <= pts[0].c) return pts[0].m;
    for (var i = 0; i < pts.length - 1; i++) {
      if (c >= pts[i].c && c <= pts[i + 1].c) {
        var f = (c - pts[i].c) / (pts[i + 1].c - pts[i].c);
        return pts[i].m + f * (pts[i + 1].m - pts[i].m);
      }
    }
    return pts[pts.length - 1].m;
  }

  /* Solve walled plant cell equilibrium exact to integer kPa: Psi_cell = Psi_s + Psi_p */
  function solveCellPsi(psiS0, bathPsi) {
    var E = 10000;
    var initP = 100;
    var initPsi = psiS0 + initP;
    var vInit = 1 + initP / E; // 1.01
    var psiSRef = psiS0 * vInit;
    var eqS, eqP, eqV, state;
    if (bathPsi >= psiSRef) {
      /* Turgid or incipient plasmolysis: E*V^2 - (E + bathPsi)*V + psiSRef = 0 */
      var b = -(E + bathPsi);
      var disc = b * b - 4 * E * psiSRef;
      eqV = (-b + Math.sqrt(Math.max(0, disc))) / (2 * E);
      eqS = Math.round(psiSRef / eqV);
      eqP = Math.max(0, bathPsi - eqS);
      if (eqP === 0) eqS = bathPsi;
      state = eqP <= 5 ? "incipient" : "turgid";
    } else {
      eqP = 0;
      eqS = bathPsi;
      eqV = clamp(psiSRef / bathPsi, 0.55, 1.0);
      state = "plasmolysed";
    }
    var eqPsi = eqS + eqP; // equals bathPsi identically!
    var flow = bathPsi > initPsi + 4 ? "in" : (bathPsi < initPsi - 4 ? "out" : "eq");
    return {
      initS: psiS0,
      initP: initP,
      initPsi: initPsi,
      psiSRef: psiSRef,
      eqS: eqS,
      eqP: eqP,
      eqPsi: eqPsi,
      eqV: eqV,
      state: state,
      flow: flow
    };
  }

  function drawArrow(parent, x1, y1, x2, y2, col, w) {
    parent.appendChild(sv("line", { x1: x1, y1: y1, x2: x2, y2: y2, stroke: col, "stroke-width": String(w || 2.4), "stroke-linecap": "round" }));
    var ang = Math.atan2(y2 - y1, x2 - x1);
    var hl = 6.5;
    var p1x = x2 - hl * Math.cos(ang - 0.52);
    var p1y = y2 - hl * Math.sin(ang - 0.52);
    var p2x = x2 - hl * Math.cos(ang + 0.52);
    var p2y = y2 - hl * Math.sin(ang + 0.52);
    parent.appendChild(sv("polygon", { points: x2 + "," + y2 + " " + p1x.toFixed(1) + "," + p1y.toFixed(1) + " " + p2x.toFixed(1) + "," + p2y.toFixed(1), fill: col }));
  }

  function mount(host, ctx) {
    if (!document.getElementById(CSS_ID)) {
      var st = document.createElement("style");
      st.id = CSS_ID;
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    if (host.classList && !host.classList.contains("w-water-potential")) host.classList.add("w-water-potential");

    var lang = (ctx && ctx.lang) || "en";
    var t = (ctx && typeof ctx.t === "function") ? ctx.t : function (o) {
      if (o == null) return "";
      if (typeof o === "string") return o;
      return o[lang] || o.en || "";
    };

    var uid = "wp" + Math.random().toString(36).slice(2, 7);
    var tab = (ctx && ctx.options && ctx.options.tab === 1) ? 1 : 0;
    var listeners = [];
    function on(target, type, fn, opts) {
      target.addEventListener(type, fn, opts);
      listeners.push(function () { target.removeEventListener(type, fn, opts); });
    }

    var s0 = {
      mode: "tonicity",     // "tonicity" | "potato"
      cell: "rbc",          // "rbc" | "plant" | "paramecium"
      extOsm: 300,          // 0..600 mOsm L-1
      potPreset: "potato",  // "potato" | "sweet" | "carrot"
      potConc: 0.20         // 0.00..1.00 mol dm-3
    };

    var s1 = {
      mode: "plant-psi",    // "plant-psi" | "xylem"
      bathPsi: 0,           // 0 to -800 kPa
      cellPsiS: -500,       // -200 to -800 kPa
      xylemTension: -600    // -150 to -750 kPa
    };

    host.innerHTML = "";

    /* Tabs */
    var tabsBar = el("div", { class: "wl-tabs", role: "tablist", "aria-label": t(T.tabsAria) });
    var tabBtn0 = el("button", { type: "button", role: "tab", id: uid + "-t0", "aria-controls": uid + "-p0", text: t(T.tab0) });
    var tabBtn1 = el("button", { type: "button", role: "tab", id: uid + "-t1", "aria-controls": uid + "-p1" }, [
      t(T.tab1), " ", el("span", { class: "wp-ahl", text: "AHL" })
    ]);
    tabsBar.appendChild(tabBtn0);
    tabsBar.appendChild(tabBtn1);
    host.appendChild(tabsBar);
    var tabBtns = [tabBtn0, tabBtn1];

    /* ================= TAB 0 VIEW ================= */
    var view0 = el("div", { class: "wl", id: uid + "-p0", role: "tabpanel", "aria-labelledby": tabBtn0.id });
    var stage0 = el("div", { class: "wl-stage" });
    var svg0 = sv("svg", { viewBox: "0 0 400 260", role: "img", "aria-label": t(T.tab0) });
    var leg0 = el("ul", { class: "wl-legend" });
    stage0.appendChild(svg0);
    stage0.appendChild(leg0);

    var panel0 = el("div", { class: "wl-panel" });
    var modeRow0 = el("div", { class: "wp-btn-row", role: "group" });
    var btnTonMode = el("button", { type: "button", class: "wp-btn", text: t(T.modeTon) });
    var btnPotMode = el("button", { type: "button", class: "wp-btn", text: t(T.modePot) });
    modeRow0.appendChild(btnTonMode); modeRow0.appendChild(btnPotMode);
    panel0.appendChild(modeRow0);

    /* Tonicity controls */
    var tonCtrl = el("div", { class: "wp-ctrl-box" });
    tonCtrl.appendChild(el("div", { class: "wp-ctrl-lbl", text: t(T.cellTypeLbl) }));
    var rowCells = el("div", { class: "wp-btn-row" });
    var btnRbc = el("button", { type: "button", class: "wp-btn", text: t(T.cellRbc) });
    var btnPlant = el("button", { type: "button", class: "wp-btn", text: t(T.cellPlant) });
    var btnPara = el("button", { type: "button", class: "wp-btn", text: t(T.cellPara) });
    rowCells.appendChild(btnRbc); rowCells.appendChild(btnPlant); rowCells.appendChild(btnPara);
    tonCtrl.appendChild(rowCells);

    var rowTonPre = el("div", { class: "wp-btn-row" });
    var btnHypo = el("button", { type: "button", class: "wp-btn", text: t(T.hypoBtn) });
    var btnIso = el("button", { type: "button", class: "wp-btn", text: t(T.isoBtn) });
    var btnHyper = el("button", { type: "button", class: "wp-btn", text: t(T.hyperBtn) });
    rowTonPre.appendChild(btnHypo); rowTonPre.appendChild(btnIso); rowTonPre.appendChild(btnHyper);
    tonCtrl.appendChild(rowTonPre);

    var slOsmWrap = el("label", { class: "wp-slider" });
    var slOsmLbl = el("span", { text: t(T.extOsmSlider) });
    var slOsmOut = el("output", { class: "mono", text: "300 mOsm L⁻¹" });
    var slOsm = el("input", { type: "range", min: "0", max: "600", step: "10", value: String(s0.extOsm), "aria-label": t(T.extOsmSlider) });
    slOsmWrap.appendChild(slOsmLbl); slOsmWrap.appendChild(slOsmOut); slOsmWrap.appendChild(slOsm);
    tonCtrl.appendChild(slOsmWrap);

    var tonStats = el("div", { class: "wp-stats" });
    tonCtrl.appendChild(tonStats);
    panel0.appendChild(tonCtrl);

    /* Potato core controls */
    var potCtrl = el("div", { class: "wp-ctrl-box" });
    potCtrl.appendChild(el("div", { class: "wp-ctrl-lbl", text: t(T.potPreLbl) }));
    var rowPotPre = el("div", { class: "wp-btn-row" });
    var btnPot1 = el("button", { type: "button", class: "wp-btn", text: t(T.potPotato) });
    var btnPot2 = el("button", { type: "button", class: "wp-btn", text: t(T.potSweet) });
    var btnPot3 = el("button", { type: "button", class: "wp-btn", text: t(T.potCarrot) });
    rowPotPre.appendChild(btnPot1); rowPotPre.appendChild(btnPot2); rowPotPre.appendChild(btnPot3);
    potCtrl.appendChild(rowPotPre);

    var slSucWrap = el("label", { class: "wp-slider" });
    var slSucLbl = el("span", { text: t(T.sucSlider) });
    var slSucOut = el("output", { class: "mono", text: "0.20 mol dm⁻³" });
    var slSuc = el("input", { type: "range", min: "0", max: "1.00", step: "0.05", value: String(s0.potConc), "aria-label": t(T.sucSlider) });
    slSucWrap.appendChild(slSucLbl); slSucWrap.appendChild(slSucOut); slSucWrap.appendChild(slSuc);
    potCtrl.appendChild(slSucWrap);
    panel0.appendChild(potCtrl);

    var msg0 = el("div", { class: "wp-card", "aria-live": "polite" });
    panel0.appendChild(msg0);

    var det0 = el("details", {}, [
      el("summary", { text: t(T.more) }),
      el("p", { text: t(T.tonDetail) })
    ]);
    panel0.appendChild(det0);

    var exam0 = el("p", { class: "wl-exam" }, [
      el("strong", { text: t(T.examBadge) + ": " }),
      t(T.exam0)
    ]);
    panel0.appendChild(exam0);

    view0.appendChild(stage0);
    view0.appendChild(panel0);
    host.appendChild(view0);

    /* ================= TAB 1 VIEW ================= */
    var view1 = el("div", { class: "wl", id: uid + "-p1", role: "tabpanel", "aria-labelledby": tabBtn1.id });
    var stage1 = el("div", { class: "wl-stage" });
    var svg1 = sv("svg", { viewBox: "0 0 400 260", role: "img", "aria-label": t(T.tab1) });
    var leg1 = el("ul", { class: "wl-legend" });
    stage1.appendChild(svg1);
    stage1.appendChild(leg1);

    var panel1 = el("div", { class: "wl-panel" });
    var modeRow1 = el("div", { class: "wp-btn-row", role: "group" });
    var btnPlantPsiMode = el("button", { type: "button", class: "wp-btn", text: t(T.modePlantPsi) });
    var btnXylemMode = el("button", { type: "button", class: "wp-btn", text: t(T.modeXylem) });
    modeRow1.appendChild(btnPlantPsiMode); modeRow1.appendChild(btnXylemMode);
    panel1.appendChild(modeRow1);

    /* Plant Psi controls */
    var psiCtrl = el("div", { class: "wp-ctrl-box" });
    var slBathWrap = el("label", { class: "wp-slider" });
    var slBathLbl = el("span", { text: t(T.bathPsiSl) });
    var slBathOut = el("output", { class: "mono", text: "0 kPa" });
    var slBath = el("input", { type: "range", min: "-800", max: "0", step: "5", value: String(s1.bathPsi), "aria-label": t(T.bathPsiSl) });
    slBathWrap.appendChild(slBathLbl); slBathWrap.appendChild(slBathOut); slBathWrap.appendChild(slBath);

    var slCellSWrap = el("label", { class: "wp-slider" });
    var slCellSLbl = el("span", { text: t(T.cellPsiSSl) });
    var slCellSOut = el("output", { class: "mono", text: "-500 kPa" });
    var slCellS = el("input", { type: "range", min: "-790", max: "-200", step: "10", value: String(s1.cellPsiS), "aria-label": t(T.cellPsiSSl) });
    slCellSWrap.appendChild(slCellSLbl); slCellSWrap.appendChild(slCellSOut); slCellSWrap.appendChild(slCellS);

    var rowPsiPre = el("div", { class: "wp-btn-row" });
    var btnPure = el("button", { type: "button", class: "wp-btn", text: t(T.prePureBtn) });
    var btnIncip = el("button", { type: "button", class: "wp-btn", text: t(T.preIncipBtn) });
    var btnHypPsi = el("button", { type: "button", class: "wp-btn", text: t(T.preHyperBtn) });
    rowPsiPre.appendChild(btnPure); rowPsiPre.appendChild(btnIncip); rowPsiPre.appendChild(btnHypPsi);

    psiCtrl.appendChild(slBathWrap);
    psiCtrl.appendChild(slCellSWrap);
    psiCtrl.appendChild(rowPsiPre);
    panel1.appendChild(psiCtrl);

    /* Xylem controls */
    var xylCtrl = el("div", { class: "wp-ctrl-box" });
    var slXylWrap = el("label", { class: "wp-slider" });
    var slXylLbl = el("span", { text: t(T.xylemSlider) });
    var slXylOut = el("output", { class: "mono", text: "−600 kPa" });
    var slXyl = el("input", { type: "range", min: "-750", max: "-150", step: "10", value: String(s1.xylemTension), "aria-label": t(T.xylemSlider) });
    slXylWrap.appendChild(slXylLbl); slXylWrap.appendChild(slXylOut); slXylWrap.appendChild(slXyl);

    var rowXylPre = el("div", { class: "wp-btn-row" });
    var btnXHum = el("button", { type: "button", class: "wp-btn", text: t(T.xHumidBtn) });
    var btnXStd = el("button", { type: "button", class: "wp-btn", text: t(T.xStdBtn) });
    var btnXDry = el("button", { type: "button", class: "wp-btn", text: t(T.xDryBtn) });
    rowXylPre.appendChild(btnXHum); rowXylPre.appendChild(btnXStd); rowXylPre.appendChild(btnXDry);
    xylCtrl.appendChild(slXylWrap);
    xylCtrl.appendChild(rowXylPre);
    panel1.appendChild(xylCtrl);

    var msg1 = el("div", { class: "wp-card", "aria-live": "polite" });
    panel1.appendChild(msg1);

    var det1 = el("details", {}, [
      el("summary", { text: t(T.more) }),
      el("p", { text: t(T.psiDetail) })
    ]);
    panel1.appendChild(det1);

    var exam1 = el("p", { class: "wl-exam" }, [
      el("strong", { text: t(T.examBadge) + ": " }),
      t(T.exam1)
    ]);
    panel1.appendChild(exam1);

    view1.appendChild(stage1);
    view1.appendChild(panel1);
    host.appendChild(view1);

    /* ================= RENDER TAB 0 ================= */
    function renderTonicitySvg() {
      svg0.innerHTML = "";
      var ext = s0.extOsm;
      var cellKind = s0.cell;
      var intOsm = cellKind === "paramecium" ? 150 : 300;
      var diff = ext - intOsm;
      var tonState = Math.abs(diff) <= 30 ? "iso" : (diff < 0 ? "hypo" : "hyper");

      /* Beaker fluid background */
      svg0.appendChild(sv("rect", { x: 18, y: 24, width: 364, height: 194, rx: 8, fill: "var(--hbond)", "fill-opacity": "0.11", stroke: "var(--ink-2)", "stroke-width": "2" }));

      /* Solute dots proportional to extOsm */
      var nDots = Math.round((ext / 600) * 52);
      for (var i = 0; i < nDots; i++) {
        var hx = Math.sin(i * 17.31 + 2.1) * 43758.5453;
        var hy = Math.sin(i * 31.17 + 5.7) * 43758.5453;
        var dx = 32 + (hx - Math.floor(hx)) * 336;
        var dy = 36 + (hy - Math.floor(hy)) * 170;
        if (Math.abs(dx - 200) < 76 && Math.abs(dy - 122) < 58) continue;
        svg0.appendChild(sv("circle", { cx: dx.toFixed(1), cy: dy.toFixed(1), r: 3.1, fill: "var(--c-sulfur)", stroke: "var(--ink-2)", "stroke-width": "0.7" }));
      }

      /* Top tonicity badge */
      var badgeTxt = tonState === "iso" ? t(T.isoBtn) : (tonState === "hypo" ? t(T.hypoBtn) : t(T.hyperBtn));
      var badgeCol = tonState === "iso" ? "var(--good)" : (tonState === "hypo" ? "var(--accent)" : "var(--warn)");
      var badgeBg = tonState === "iso" ? "var(--good-soft)" : (tonState === "hypo" ? "var(--accent-soft)" : "var(--warn-soft)");
      svg0.appendChild(sv("rect", { x: 108, y: 6, width: 184, height: 22, rx: 3, fill: badgeBg, stroke: badgeCol, "stroke-width": "1.5" }));
      svg0.appendChild(sv("text", { x: 200, y: 21, "text-anchor": "middle", "font-size": "12.5", "font-weight": "800", style: "fill:" + badgeCol, text: badgeTxt }));

      /* Draw cell centered at (200, 122) */
      if (cellKind === "rbc") {
        if (tonState === "hypo") {
          var lysed = ext <= 170;
          svg0.appendChild(sv("circle", {
            cx: 200, cy: 122, r: lysed ? 58 : 52,
            fill: "var(--bad-soft)", stroke: "var(--bad)", "stroke-width": "2.6",
            "stroke-dasharray": lysed ? "12 6" : "none"
          }));
          drawArrow(svg0, 108, 122, 148, 122, "var(--hbond)", 3);
          drawArrow(svg0, 292, 122, 252, 122, "var(--hbond)", 3);
          if (lysed) {
            svg0.appendChild(sv("text", { x: 200, y: 126, "text-anchor": "middle", "font-size": "13", "font-weight": "800", style: "fill:var(--bad)", text: t(T.svgLysis) }));
          }
        } else if (tonState === "iso") {
          svg0.appendChild(sv("ellipse", { cx: 200, cy: 122, rx: 52, ry: 34, fill: "var(--bad-soft)", stroke: "var(--bad)", "stroke-width": "2.6" }));
          svg0.appendChild(sv("ellipse", { cx: 200, cy: 122, rx: 24, ry: 12, fill: "var(--surface)", "fill-opacity": "0.6", stroke: "var(--bad)", "stroke-width": "1.2" }));
          drawArrow(svg0, 114, 112, 148, 112, "var(--hbond)", 2.2);
          drawArrow(svg0, 148, 132, 114, 132, "var(--hbond)", 2.2);
          drawArrow(svg0, 286, 112, 252, 112, "var(--hbond)", 2.2);
          drawArrow(svg0, 252, 132, 286, 132, "var(--hbond)", 2.2);
        } else {
          /* Crenated spiky RBC */
          var pts = [];
          for (var a = 0; a < 16; a++) {
            var ang = (a / 16) * Math.PI * 2;
            var rad = (a % 2 === 0) ? 44 : 30;
            pts.push((200 + rad * Math.cos(ang)).toFixed(1) + "," + (122 + rad * 0.85 * Math.sin(ang)).toFixed(1));
          }
          svg0.appendChild(sv("polygon", { points: pts.join(" "), fill: "var(--bad-soft)", stroke: "var(--bad)", "stroke-width": "2.4" }));
          drawArrow(svg0, 152, 122, 112, 122, "var(--hbond)", 3);
          drawArrow(svg0, 248, 122, 288, 122, "var(--hbond)", 3);
          svg0.appendChild(sv("text", { x: 200, y: 186, "text-anchor": "middle", "font-size": "13", "font-weight": "800", style: "fill:var(--bad)", text: t(T.svgCren) }));
        }
      } else if (cellKind === "plant") {
        /* Outer rigid cellulose wall */
        svg0.appendChild(sv("rect", { x: 132, y: 66, width: 136, height: 108, rx: 14, fill: "var(--theme-c-soft)", "fill-opacity": "0.35", stroke: "var(--theme-c)", "stroke-width": "5" }));
        if (tonState === "hypo") {
          svg0.appendChild(sv("rect", { x: 138, y: 72, width: 124, height: 96, rx: 10, fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "1.8" }));
          svg0.appendChild(sv("rect", { x: 150, y: 82, width: 100, height: 76, rx: 16, fill: "var(--hbond)", "fill-opacity": "0.32", stroke: "var(--hbond)", "stroke-width": "1.6" }));
          drawArrow(svg0, 94, 120, 134, 120, "var(--hbond)", 3);
          drawArrow(svg0, 306, 120, 266, 120, "var(--hbond)", 3);
          svg0.appendChild(sv("text", { x: 200, y: 196, "text-anchor": "middle", "font-size": "13", "font-weight": "800", style: "fill:var(--theme-c)", text: t(T.svgTurgid) }));
        } else if (tonState === "iso") {
          svg0.appendChild(sv("rect", { x: 142, y: 76, width: 116, height: 88, rx: 12, fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "1.8" }));
          svg0.appendChild(sv("rect", { x: 162, y: 92, width: 76, height: 56, rx: 14, fill: "var(--hbond)", "fill-opacity": "0.22", stroke: "var(--hbond)", "stroke-width": "1.4" }));
          drawArrow(svg0, 96, 110, 130, 110, "var(--hbond)", 2.2);
          drawArrow(svg0, 130, 130, 96, 130, "var(--hbond)", 2.2);
          drawArrow(svg0, 304, 110, 270, 110, "var(--hbond)", 2.2);
          drawArrow(svg0, 270, 130, 304, 130, "var(--hbond)", 2.2);
          svg0.appendChild(sv("text", { x: 200, y: 196, "text-anchor": "middle", "font-size": "13", "font-weight": "800", style: "fill:var(--good)", text: t(T.svgFlaccid) }));
        } else {
          /* Plasmolysed shrunken protoplast pulled away from cell wall */
          svg0.appendChild(sv("path", { d: "M 164,84 Q 200,98 236,84 Q 222,120 236,156 Q 200,142 164,156 Q 178,120 164,84 Z", fill: "var(--surface)", stroke: "var(--bad)", "stroke-width": "2" }));
          svg0.appendChild(sv("ellipse", { cx: 200, cy: 120, rx: 18, ry: 20, fill: "var(--hbond)", "fill-opacity": "0.25", stroke: "var(--hbond)", "stroke-width": "1.4" }));
          drawArrow(svg0, 148, 120, 102, 120, "var(--hbond)", 3);
          drawArrow(svg0, 252, 120, 298, 120, "var(--hbond)", 3);
          svg0.appendChild(sv("text", { x: 200, y: 196, "text-anchor": "middle", "font-size": "13", "font-weight": "800", style: "fill:var(--bad)", text: t(T.svgPlasm) }));
        }
      } else {
        /* Paramecium with contractile vacuoles */
        var scaleX = tonState === "hyper" ? 0.85 : 1.0;
        svg0.appendChild(sv("ellipse", { cx: 200, cy: 120, rx: 74 * scaleX, ry: 40 * scaleX, fill: "var(--theme-d-soft)", stroke: "var(--theme-d)", "stroke-width": "2.4" }));
        var pumpRate = ext < 150 ? Math.max(1, Math.round((150 - ext) / 15)) : 0;
        var vacR = ext < 150 ? 12 : 6;
        [158, 242].forEach(function (vx) {
          svg0.appendChild(sv("circle", { cx: vx, cy: 120, r: vacR, fill: "var(--hbond)", "fill-opacity": "0.45", stroke: "var(--accent)", "stroke-width": "1.5" }));
          if (pumpRate > 0) drawArrow(svg0, vx, 104, vx, 72, "var(--accent)", 2.2);
        });
        if (tonState === "hypo") {
          drawArrow(svg0, 100, 120, 134, 120, "var(--hbond)", 2.6);
          drawArrow(svg0, 300, 120, 266, 120, "var(--hbond)", 2.6);
        } else if (tonState === "hyper") {
          drawArrow(svg0, 144, 120, 104, 120, "var(--hbond)", 2.6);
          drawArrow(svg0, 256, 120, 296, 120, "var(--hbond)", 2.6);
        } else {
          drawArrow(svg0, 102, 112, 134, 112, "var(--hbond)", 2);
          drawArrow(svg0, 134, 128, 102, 128, "var(--hbond)", 2);
        }
        svg0.appendChild(sv("text", { x: 200, y: 194, "text-anchor": "middle", "font-size": "13", "font-weight": "700", style: "fill:var(--accent-ink)", text: fmt(t(T.svgParaPump), { r: pumpRate }) }));
      }

      /* Bottom Osmolarity Ruler with Normal Saline ~300 mOsm L-1 marker */
      var rL = 36, rR = 364, rW = rR - rL;
      svg0.appendChild(sv("line", { x1: rL, y1: 234, x2: rR, y2: 234, stroke: "var(--ink-2)", "stroke-width": "2" }));
      var salX = rL + (300 / 600) * rW;
      svg0.appendChild(sv("line", { x1: salX, y1: 226, x2: salX, y2: 242, stroke: "var(--good)", "stroke-width": "2.4" }));
      svg0.appendChild(sv("text", { x: salX, y: 255, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--good)", text: t(T.svgSaline) }));
      var curX = rL + (ext / 600) * rW;
      svg0.appendChild(sv("circle", { cx: curX.toFixed(1), cy: 234, r: 6, fill: "var(--accent)", stroke: "var(--surface)", "stroke-width": "1.5" }));

      leg0.innerHTML =
        '<li><i class="wp-sw" style="background:var(--hbond);border-color:var(--hbond)"></i>' + esc(t(T.statFlow)) + '</li>' +
        '<li><i class="wp-sw" style="background:var(--c-sulfur);border-color:var(--ink-2)"></i>' + esc(t(T.legSolute)) + '</li>' +
        '<li><i class="wp-sw" style="background:var(--good);border-color:var(--good)"></i>' + esc(t(T.svgSaline)) + '</li>';
    }

    function renderPotatoSvg() {
      svg0.innerHTML = "";
      var key = s0.potPreset;
      var data = POT_DATA[key] || POT_DATA.potato;
      var curC = s0.potConc;
      var curM = interpMass(key, curC);

      /* Left graph (x: 52..276, y: 26..218) */
      var Lx = 52, Rx = 276, Ty = 26, By = 216, Wp = Rx - Lx, Hp = By - Ty;
      var yMid = Ty + Hp / 2; // 0% mass change
      function Xc(cv) { return Lx + (cv / 1.0) * Wp; }
      function Ym(mv) { return yMid - (mv / 25) * (Hp / 2); }

      /* Gridlines */
      [-20, -10, 0, 10, 20].forEach(function (mv) {
        var yy = Ym(mv);
        svg0.appendChild(sv("line", { x1: Lx, y1: yy.toFixed(1), x2: Rx, y2: yy.toFixed(1), stroke: mv === 0 ? "var(--ink-2)" : "var(--line)", "stroke-width": mv === 0 ? "1.6" : "1", "stroke-dasharray": mv === 0 ? "5 3" : "none" }));
        svg0.appendChild(sv("text", { x: Lx - 5, y: (yy + 4).toFixed(1), "text-anchor": "end", "font-size": "11.5", style: "fill:var(--muted)", text: (mv > 0 ? "+" : "") + mv + "%" }));
      });
      [0, 0.2, 0.4, 0.6, 0.8, 1.0].forEach(function (cv) {
        var xx = Xc(cv);
        svg0.appendChild(sv("line", { x1: xx.toFixed(1), y1: By, x2: xx.toFixed(1), y2: By + 4, stroke: "var(--ink-2)" }));
        svg0.appendChild(sv("text", { x: xx.toFixed(1), y: By + 17, "text-anchor": "middle", "font-size": "11.5", style: "fill:var(--muted)", text: cv.toFixed(1) }));
      });

      svg0.appendChild(sv("line", { x1: Lx, y1: Ty, x2: Lx, y2: By, stroke: "var(--ink)", "stroke-width": "1.6" }));
      svg0.appendChild(sv("line", { x1: Lx, y1: By, x2: Rx, y2: By, stroke: "var(--ink)", "stroke-width": "1.6" }));
      svg0.appendChild(sv("text", { x: (Lx + Rx) / 2, y: 251, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700", text: t(T.svgSucX) }));
      svg0.appendChild(sv("text", { x: 13, y: (Ty + By) / 2, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700", transform: "rotate(-90 13 " + ((Ty + By) / 2) + ")", text: t(T.svgMassY) }));

      /* Best-fit polyline through data points + error bars */
      var polyPts = [];
      data.pts.forEach(function (pt) {
        var px = Xc(pt.c);
        var py = Ym(pt.m);
        polyPts.push(px.toFixed(1) + "," + py.toFixed(1));
      });
      svg0.appendChild(sv("polyline", { fill: "none", stroke: "var(--accent)", "stroke-width": "2.6", points: polyPts.join(" ") }));

      data.pts.forEach(function (pt) {
        var px = Xc(pt.c);
        var py = Ym(pt.m);
        var yTop = Ym(pt.m + pt.sd);
        var yBot = Ym(pt.m - pt.sd);
        svg0.appendChild(sv("line", { x1: px.toFixed(1), y1: yTop.toFixed(1), x2: px.toFixed(1), y2: yBot.toFixed(1), stroke: "var(--ink-2)", "stroke-width": "1.3" }));
        svg0.appendChild(sv("circle", { cx: px.toFixed(1), cy: py.toFixed(1), r: 3.4, fill: "var(--accent)" }));
      });

      /* 0% Isotonic intercept marker */
      var isoX = Xc(data.iso);
      svg0.appendChild(sv("line", { x1: isoX.toFixed(1), y1: yMid, x2: isoX.toFixed(1), y2: By, stroke: "var(--good)", "stroke-width": "1.8", "stroke-dasharray": "3 3" }));
      svg0.appendChild(sv("circle", { cx: isoX.toFixed(1), cy: yMid, r: 5.5, fill: "var(--good-soft)", stroke: "var(--good)", "stroke-width": "2" }));
      svg0.appendChild(sv("text", { x: isoX.toFixed(1), y: Ty + 14, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--good)", text: fmt(t(T.svgIsoIntercept), { iso: data.iso.toFixed(2) }) }));

      /* Active bath cursor */
      var curX = Xc(curC);
      var curY = Ym(curM);
      svg0.appendChild(sv("line", { x1: curX.toFixed(1), y1: Ty + 20, x2: curX.toFixed(1), y2: By, stroke: "var(--theme-d)", "stroke-width": "1.6", "stroke-dasharray": "2 2" }));
      svg0.appendChild(sv("circle", { cx: curX.toFixed(1), cy: curY.toFixed(1), r: 5.5, fill: "var(--theme-d)", stroke: "var(--surface)", "stroke-width": "1.6" }));

      /* Right side inset: Live Potato Core */
      svg0.appendChild(sv("rect", { x: 288, y: 26, width: 102, height: 190, rx: 5, fill: "var(--surface-2)", stroke: "var(--line-strong)" }));
      svg0.appendChild(sv("text", { x: 339, y: 46, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700", text: t(T.svgCoreLbl) }));
      /* Original core dashed reference */
      svg0.appendChild(sv("rect", { x: 320, y: 66, width: 38, height: 90, rx: 4, fill: "none", stroke: "var(--muted)", "stroke-width": "1.4", "stroke-dasharray": "4 3" }));
      var scaleF = clamp(1 + curM / 100, 0.72, 1.26);
      var cw = 38 * scaleF;
      var ch = 90 * scaleF;
      var coreCol = curM > 1 ? "var(--theme-c)" : (curM < -1 ? "var(--warn)" : "var(--good)");
      svg0.appendChild(sv("rect", {
        x: (339 - cw / 2).toFixed(1), y: (111 - ch / 2).toFixed(1),
        width: cw.toFixed(1), height: ch.toFixed(1), rx: 4,
        fill: "var(--theme-d-soft)", stroke: coreCol, "stroke-width": "2.2"
      }));
      var mSign = curM > 0 ? "+" : "";
      svg0.appendChild(sv("text", { x: 339, y: 190, "text-anchor": "middle", "font-size": "14", "font-weight": "800", style: "fill:" + coreCol, text: mSign + curM.toFixed(1) + "%" }));
      svg0.appendChild(sv("text", { x: 339, y: 208, "text-anchor": "middle", "font-size": "12", "font-weight": "700", text: curC.toFixed(2) + " M" }));

      leg0.innerHTML =
        '<li><i class="wp-sw" style="background:var(--accent);border-color:var(--accent)"></i>' + esc(t(T.legMassSd)) + '</li>' +
        '<li><i class="wp-sw" style="background:var(--good);border-color:var(--good)"></i>' + esc(fmt(t(T.svgIsoIntercept), { iso: data.iso.toFixed(2) })) + '</li>';
    }

    function renderTab0() {
      btnTonMode.setAttribute("aria-pressed", s0.mode === "tonicity" ? "true" : "false");
      btnPotMode.setAttribute("aria-pressed", s0.mode === "potato" ? "true" : "false");
      tonCtrl.hidden = s0.mode !== "tonicity";
      potCtrl.hidden = s0.mode !== "potato";

      if (s0.mode === "tonicity") {
        btnRbc.setAttribute("aria-pressed", s0.cell === "rbc" ? "true" : "false");
        btnPlant.setAttribute("aria-pressed", s0.cell === "plant" ? "true" : "false");
        btnPara.setAttribute("aria-pressed", s0.cell === "paramecium" ? "true" : "false");

        var intOsm = s0.cell === "paramecium" ? 150 : 300;
        var ton = Math.abs(s0.extOsm - intOsm) <= 30 ? "iso" : (s0.extOsm < intOsm ? "hypo" : "hyper");
        btnHypo.setAttribute("aria-pressed", ton === "hypo" ? "true" : "false");
        btnIso.setAttribute("aria-pressed", ton === "iso" ? "true" : "false");
        btnHyper.setAttribute("aria-pressed", ton === "hyper" ? "true" : "false");

        slOsm.value = String(s0.extOsm);
        slOsmOut.textContent = s0.extOsm + " mOsm L⁻¹";

        var flowLbl = ton === "iso" ? t(T.flowEq) : (ton === "hypo" ? t(T.flowIn) : t(T.flowOut));
        tonStats.innerHTML =
          '<div class="wp-stat"><small>' + esc(t(T.statBath)) + '</small><b>' + s0.extOsm + '</b></div>' +
          '<div class="wp-stat"><small>' + esc(t(T.statInt)) + '</small><b>' + intOsm + '</b></div>' +
          '<div class="wp-stat"><small>' + esc(t(T.statFlow)) + '</small><b>' + esc(flowLbl) + '</b></div>';

        renderTonicitySvg();

        var tmpl;
        if (s0.cell === "rbc") tmpl = ton === "iso" ? T.tonMsgRbcIso : (ton === "hypo" ? T.tonMsgRbcHypo : T.tonMsgRbcHyper);
        else if (s0.cell === "plant") tmpl = ton === "iso" ? T.tonMsgPlantIso : (ton === "hypo" ? T.tonMsgPlantHypo : T.tonMsgPlantHyper);
        else tmpl = ton === "iso" ? T.tonMsgParaIso : (ton === "hypo" ? T.tonMsgParaHypo : T.tonMsgParaHyper);

        msg0.className = ton === "iso" ? "wp-card wp-card--good" : (ton === "hyper" ? "wp-card wp-card--warn" : "wp-card");
        msg0.innerHTML = "<p>" + fmt(t(tmpl), { ext: s0.extOsm, int: intOsm }) + "</p>";
      } else {
        btnPot1.setAttribute("aria-pressed", s0.potPreset === "potato" ? "true" : "false");
        btnPot2.setAttribute("aria-pressed", s0.potPreset === "sweet" ? "true" : "false");
        btnPot3.setAttribute("aria-pressed", s0.potPreset === "carrot" ? "true" : "false");

        slSuc.value = s0.potConc.toFixed(2);
        slSucOut.textContent = s0.potConc.toFixed(2) + " mol dm⁻³";

        renderPotatoSvg();

        var iso = (POT_DATA[s0.potPreset] || POT_DATA.potato).iso;
        var m = interpMass(s0.potPreset, s0.potConc);
        var mKey = Math.abs(m) < 0.7 ? "iso" : (m > 0 ? "gain" : "loss");
        msg0.className = mKey === "iso" ? "wp-card wp-card--good" : (mKey === "loss" ? "wp-card wp-card--warn" : "wp-card");
        msg0.innerHTML = "<p>" + fmt(t(mKey === "iso" ? T.potMsgIso : (mKey === "gain" ? T.potMsgGain : T.potMsgLoss)), {
          c: s0.potConc.toFixed(2), iso: iso.toFixed(2), m: m.toFixed(1)
        }) + "</p>";
      }
    }

    /* ================= RENDER TAB 1 ================= */
    function renderPlantPsiSvg(res) {
      svg1.innerHTML = "";
      var bath = s1.bathPsi;

      /* Left side: Plant cell in bath (x: 8..198, y: 12..246) */
      svg1.appendChild(sv("rect", { x: 8, y: 12, width: 190, height: 234, rx: 6, fill: "var(--hbond)", "fill-opacity": "0.10", stroke: "var(--ink-2)", "stroke-width": "1.6" }));
      svg1.appendChild(sv("text", { x: 103, y: 31, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700", text: "Ψ_ext = " + signKpa(bath) + " kPa" }));
      if (bath === 0) {
        svg1.appendChild(sv("text", { x: 103, y: 48, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--good)", text: t(T.svgPureNote) }));
      }

      /* Rigid cellulose wall */
      svg1.appendChild(sv("rect", { x: 40, y: 66, width: 126, height: 112, rx: 12, fill: "var(--theme-c-soft)", "fill-opacity": "0.3", stroke: "var(--theme-c)", "stroke-width": "4.5" }));
      if (res.state === "plasmolysed") {
        svg1.appendChild(sv("path", { d: "M 66,82 Q 103,95 140,82 Q 128,122 140,162 Q 103,149 66,162 Q 78,122 66,82 Z", fill: "var(--surface)", stroke: "var(--bad)", "stroke-width": "2" }));
      } else {
        svg1.appendChild(sv("rect", { x: 46, y: 72, width: 114, height: 100, rx: 8, fill: "var(--surface)", stroke: res.state === "incipient" ? "var(--warn)" : "var(--ink-2)", "stroke-width": "1.8" }));
        svg1.appendChild(sv("rect", { x: 58, y: 82, width: 90, height: 80, rx: 12, fill: "var(--hbond)", "fill-opacity": res.state === "turgid" ? "0.34" : "0.16", stroke: "var(--hbond)", "stroke-width": "1.4" }));
      }

      /* Water flow arrows */
      if (res.flow === "in") {
        drawArrow(svg1, 14, 122, 42, 122, "var(--hbond)", 2.8);
        drawArrow(svg1, 192, 122, 164, 122, "var(--hbond)", 2.8);
      } else if (res.flow === "out") {
        drawArrow(svg1, 44, 122, 16, 122, "var(--hbond)", 2.8);
        drawArrow(svg1, 162, 122, 190, 122, "var(--hbond)", 2.8);
      } else {
        drawArrow(svg1, 18, 114, 40, 114, "var(--hbond)", 2);
        drawArrow(svg1, 40, 130, 18, 130, "var(--hbond)", 2);
      }

      var stateLbl = res.state === "turgid" ? t(T.svgTurgid) : (res.state === "incipient" ? t(T.preIncipBtn) : t(T.svgPlasm));
      var stateCol = res.state === "turgid" ? "var(--theme-c)" : (res.state === "incipient" ? "var(--warn)" : "var(--bad)");
      svg1.appendChild(sv("text", { x: 103, y: 204, "text-anchor": "middle", "font-size": "12.5", "font-weight": "800", style: "fill:" + stateCol, text: stateLbl }));
      svg1.appendChild(sv("text", { x: 103, y: 228, "text-anchor": "middle", "font-size": "12", "font-weight": "700", text: "Ψ_cell = Ψ_ext = " + signKpa(res.eqPsi) + " kPa" }));

      /* Right side: Initial vs Equilibrium Table & kPa comparison bars (x: 208..392) */
      svg1.appendChild(sv("rect", { x: 208, y: 12, width: 184, height: 234, rx: 6, fill: "var(--surface)", stroke: "var(--line-strong)" }));
      svg1.appendChild(sv("text", { x: 288, y: 34, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700", text: t(T.svgInitH) }));
      svg1.appendChild(sv("text", { x: 356, y: 34, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700", style: "fill:var(--accent-ink)", text: t(T.svgEqH) }));
      svg1.appendChild(sv("line", { x1: 216, y1: 42, x2: 384, y2: 42, stroke: "var(--line)" }));

      var rows = [
        { lbl: "Ψₛ", iV: signKpa(res.initS), eV: signKpa(res.eqS), col: "var(--theme-a)" },
        { lbl: "Ψₚ", iV: signKpa(res.initP), eV: signKpa(res.eqP), col: res.eqP === 0 ? "var(--bad)" : "var(--theme-c)" },
        { lbl: "Ψ", iV: signKpa(res.initPsi), eV: signKpa(res.eqPsi), col: "var(--accent-ink)" }
      ];
      rows.forEach(function (rw, idx) {
        var yy = 70 + idx * 34;
        svg1.appendChild(sv("text", { x: 224, y: yy, "font-size": "13.5", "font-weight": "800", style: "fill:" + rw.col, text: rw.lbl }));
        svg1.appendChild(sv("text", { x: 288, y: yy, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: rw.iV }));
        svg1.appendChild(sv("text", { x: 356, y: yy, "text-anchor": "middle", "font-size": "13.5", "font-weight": "800", style: "fill:" + rw.col, text: rw.eV }));
      });
      svg1.appendChild(sv("text", { x: 300, y: 162, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--muted)", text: "Ψ = Ψₛ + Ψₚ (kPa)" }));

      /* Mini potential number line (-900 to +500 kPa) */
      var nx0 = 224, nx1 = 376, nZero = nx0 + (900 / 1400) * (nx1 - nx0);
      function Xk(v) { return nx0 + ((clamp(v, -900, 500) + 900) / 1400) * (nx1 - nx0); }
      svg1.appendChild(sv("line", { x1: nx0, y1: 200, x2: nx1, y2: 200, stroke: "var(--ink-2)", "stroke-width": "1.6" }));
      svg1.appendChild(sv("line", { x1: nZero.toFixed(1), y1: 192, x2: nZero.toFixed(1), y2: 208, stroke: "var(--ink)" }));
      svg1.appendChild(sv("text", { x: nZero.toFixed(1), y: 222, "text-anchor": "middle", "font-size": "11.5", text: "0" }));
      /* Bars for Eq Psi_s and Eq Psi_p */
      svg1.appendChild(sv("rect", { x: Xk(res.eqS).toFixed(1), y: 188, width: (nZero - Xk(res.eqS)).toFixed(1), height: 8, fill: "var(--theme-a)" }));
      if (res.eqP > 0) {
        svg1.appendChild(sv("rect", { x: nZero.toFixed(1), y: 188, width: (Xk(res.eqP) - nZero).toFixed(1), height: 8, fill: "var(--theme-c)" }));
      }
      svg1.appendChild(sv("circle", { cx: Xk(res.eqPsi).toFixed(1), cy: 200, r: 4.5, fill: "var(--accent)", stroke: "var(--surface)", "stroke-width": "1.2" }));

      leg1.innerHTML =
        '<li><i class="wp-sw" style="background:var(--theme-a);border-color:var(--theme-a)"></i>Ψₛ ≤ 0 kPa</li>' +
        '<li><i class="wp-sw" style="background:var(--theme-c);border-color:var(--theme-c)"></i>Ψₚ ≥ 0 kPa</li>' +
        '<li><i class="wp-sw" style="background:var(--accent);border-color:var(--accent)"></i>Ψ = Ψₛ + Ψₚ</li>';
    }

    function renderXylemSvg() {
      svg1.innerHTML = "";
      var tp = s1.xylemTension; // -150 to -750 kPa
      var xylPsiS = -50;
      var xylPsi = xylPsiS + tp; // e.g. -650 kPa
      var rootPsi = Math.round(xylPsi * 0.34);
      var leafPsi = Math.round(xylPsi * 1.75);

      /* Continuous soil -> root -> stem xylem -> leaf -> air path */
      /* Xylem vessel tube in center */
      svg1.appendChild(sv("rect", { x: 146, y: 58, width: 48, height: 136, fill: "var(--hbond)", "fill-opacity": "0.26", stroke: "var(--lvl-4)", "stroke-width": "3.5" }));
      /* Lignin rings */
      [78, 104, 130, 156, 180].forEach(function (ry) {
        svg1.appendChild(sv("line", { x1: 146, y1: ry, x2: 194, y2: ry, stroke: "var(--lvl-4)", "stroke-width": "2" }));
      });
      /* Upward water flow arrows */
      drawArrow(svg1, 170, 178, 170, 74, "var(--accent)", 3.2);

      /* Compartments & exact kPa boxes (bottom to top) */
      var nodes = [
        { x: 16, y: 212, w: 120, h: 38, title: t(T.svgSoil), val: "Ψ = −20 kPa", col: "var(--lvl-4)", bg: "var(--surface-2)" },
        { x: 146, y: 212, w: 126, h: 38, title: t(T.svgRoot), val: "Ψ = " + signKpa(rootPsi) + " kPa", col: "var(--theme-d)", bg: "var(--theme-d-soft)" },
        { x: 206, y: 98, w: 186, h: 68, title: t(T.svgXylem), val: "Ψₚ = " + signKpa(tp) + " kPa · Ψₛ = −50", col: "var(--accent)", bg: "var(--accent-soft)", sub: "Ψ = " + signKpa(xylPsi) + " kPa" },
        { x: 16, y: 12, w: 158, h: 38, title: t(T.svgLeaf), val: "Ψ = " + signKpa(leafPsi) + " kPa", col: "var(--theme-c)", bg: "var(--theme-c-soft)" },
        { x: 206, y: 12, w: 186, h: 38, title: t(T.svgAir), val: "Ψ ≈ −90,000 kPa", col: "var(--warn)", bg: "var(--warn-soft)" }
      ];
      nodes.forEach(function (nd) {
        svg1.appendChild(sv("rect", { x: nd.x, y: nd.y, width: nd.w, height: nd.h, rx: 4, fill: nd.bg, stroke: nd.col, "stroke-width": "1.6" }));
        svg1.appendChild(sv("text", { x: nd.x + nd.w / 2, y: nd.y + 16, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:" + nd.col, text: nd.title }));
        svg1.appendChild(sv("text", { x: nd.x + nd.w / 2, y: nd.y + 32, "text-anchor": "middle", "font-size": "12", "font-weight": "700", text: nd.val }));
        if (nd.sub) {
          svg1.appendChild(sv("text", { x: nd.x + nd.w / 2, y: nd.y + 52, "text-anchor": "middle", "font-size": "13", "font-weight": "800", style: "fill:" + nd.col, text: nd.sub }));
        }
      });

      /* Flow arrows between compartments */
      drawArrow(svg1, 136, 231, 146, 231, "var(--hbond)", 2.2);
      drawArrow(svg1, 170, 58, 170, 50, "var(--hbond)", 2.2);
      drawArrow(svg1, 174, 31, 206, 31, "var(--warn)", 2.2);

      /* Highlight negative Psi_p tension pill */
      svg1.appendChild(sv("rect", { x: 16, y: 112, width: 120, height: 34, rx: 4, fill: "var(--bad-soft)", stroke: "var(--bad)", "stroke-width": "1.4" }));
      svg1.appendChild(sv("text", { x: 76, y: 133, "text-anchor": "middle", "font-size": "12", "font-weight": "800", style: "fill:var(--bad)", text: t(T.svgTensionTag) }));

      leg1.innerHTML =
        '<li><i class="wp-sw" style="background:var(--hbond);border-color:var(--hbond)"></i>' + esc(t(T.legCohesive)) + '</li>' +
        '<li><i class="wp-sw" style="background:var(--bad-soft);border-color:var(--bad)"></i>' + esc(t(T.svgTensionTag)) + '</li>';
    }

    function renderTab1() {
      btnPlantPsiMode.setAttribute("aria-pressed", s1.mode === "plant-psi" ? "true" : "false");
      btnXylemMode.setAttribute("aria-pressed", s1.mode === "xylem" ? "true" : "false");
      psiCtrl.hidden = s1.mode !== "plant-psi";
      xylCtrl.hidden = s1.mode !== "xylem";

      if (s1.mode === "plant-psi") {
        slBath.value = String(s1.bathPsi);
        slBathOut.textContent = signKpa(s1.bathPsi) + " kPa";
        slCellS.value = String(s1.cellPsiS);
        slCellSOut.textContent = signKpa(s1.cellPsiS) + " kPa";

        var res = solveCellPsi(s1.cellPsiS, s1.bathPsi);
        var incipTarget = clamp(Math.ceil(res.psiSRef / 5) * 5, -800, 0);
        btnPure.setAttribute("aria-pressed", s1.bathPsi === 0 ? "true" : "false");
        btnIncip.setAttribute("aria-pressed", res.state === "incipient" || Math.abs(s1.bathPsi - incipTarget) <= 5 ? "true" : "false");
        btnHypPsi.setAttribute("aria-pressed", s1.bathPsi === -750 ? "true" : "false");

        renderPlantPsiSvg(res);

        var msgKey = res.flow === "in" ? T.psiMsgIn : (res.flow === "eq" ? T.psiMsgEq : (res.state === "turgid" ? T.psiMsgOutTurgid : (res.state === "incipient" ? T.psiMsgIncip : T.psiMsgPlasm)));
        msg1.className = res.state === "plasmolysed" ? "wp-card wp-card--bad" : (res.state === "incipient" ? "wp-card wp-card--warn" : "wp-card wp-card--good");
        msg1.innerHTML = "<p>" + fmt(t(msgKey), {
          ext: signKpa(s1.bathPsi),
          initPsi: signKpa(res.initPsi),
          eqP: signKpa(res.eqP),
          eqS: signKpa(res.eqS),
          eqPsi: signKpa(res.eqPsi)
        }) + "</p>";
      } else {
        slXyl.value = String(s1.xylemTension);
        slXylOut.textContent = signKpa(s1.xylemTension) + " kPa";
        btnXHum.setAttribute("aria-pressed", s1.xylemTension === -150 ? "true" : "false");
        btnXStd.setAttribute("aria-pressed", s1.xylemTension === -600 ? "true" : "false");
        btnXDry.setAttribute("aria-pressed", s1.xylemTension === -750 ? "true" : "false");

        renderXylemSvg();

        msg1.className = "wp-card";
        msg1.innerHTML = "<p>" + fmt(t(T.xylemMsg), {
          tp: signKpa(s1.xylemTension),
          tot: signKpa(-50 + s1.xylemTension)
        }) + "</p>";
      }
    }

    function setTab(nextTab) {
      tab = nextTab === 1 ? 1 : 0;
      tabBtns.forEach(function (b, i) { b.setAttribute("aria-selected", i === tab ? "true" : "false"); });
      view0.hidden = tab !== 0;
      view1.hidden = tab !== 1;
    }

    /* Bindings */
    on(tabBtn0, "click", function () { setTab(0); });
    on(tabBtn1, "click", function () { setTab(1); });
    on(tabsBar, "keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "Home" && e.key !== "End") return;
      e.preventDefault();
      var next = (e.key === "Home") ? 0 : (e.key === "End" ? 1 : (tab + 1) % 2);
      setTab(next);
      if (tabBtns[next] && typeof tabBtns[next].focus === "function") tabBtns[next].focus();
    });

    on(btnTonMode, "click", function () { s0.mode = "tonicity"; renderTab0(); });
    on(btnPotMode, "click", function () { s0.mode = "potato"; renderTab0(); });

    on(btnRbc, "click", function () { s0.cell = "rbc"; renderTab0(); });
    on(btnPlant, "click", function () { s0.cell = "plant"; renderTab0(); });
    on(btnPara, "click", function () { s0.cell = "paramecium"; if (s0.extOsm === 300) s0.extOsm = 10; renderTab0(); });

    on(btnHypo, "click", function () { s0.extOsm = s0.cell === "paramecium" ? 10 : 50; renderTab0(); });
    on(btnIso, "click", function () { s0.extOsm = s0.cell === "paramecium" ? 150 : 300; renderTab0(); });
    on(btnHyper, "click", function () { s0.extOsm = s0.cell === "paramecium" ? 450 : 550; renderTab0(); });
    on(slOsm, "input", function () { s0.extOsm = clamp(parseInt(slOsm.value, 10) || 0, 0, 600); renderTab0(); });

    on(btnPot1, "click", function () { s0.potPreset = "potato"; renderTab0(); });
    on(btnPot2, "click", function () { s0.potPreset = "sweet"; renderTab0(); });
    on(btnPot3, "click", function () { s0.potPreset = "carrot"; renderTab0(); });
    on(slSuc, "input", function () { s0.potConc = clamp(parseFloat(slSuc.value) || 0, 0, 1); renderTab0(); });

    on(btnPlantPsiMode, "click", function () { s1.mode = "plant-psi"; renderTab1(); });
    on(btnXylemMode, "click", function () { s1.mode = "xylem"; renderTab1(); });

    on(slBath, "input", function () { s1.bathPsi = clamp(parseInt(slBath.value, 10) || 0, -800, 0); renderTab1(); });
    on(slCellS, "input", function () { s1.cellPsiS = clamp(parseInt(slCellS.value, 10) || -500, -790, -200); renderTab1(); });

    on(btnPure, "click", function () { s1.bathPsi = 0; renderTab1(); });
    on(btnIncip, "click", function () {
      var target = Math.ceil((s1.cellPsiS * 1.01) / 5) * 5;
      s1.bathPsi = clamp(target, -800, 0);
      renderTab1();
    });
    on(btnHypPsi, "click", function () { s1.bathPsi = -750; renderTab1(); });

    on(slXyl, "input", function () { s1.xylemTension = clamp(parseInt(slXyl.value, 10) || -600, -750, -150); renderTab1(); });
    on(btnXHum, "click", function () { s1.xylemTension = -150; renderTab1(); });
    on(btnXStd, "click", function () { s1.xylemTension = -600; renderTab1(); });
    on(btnXDry, "click", function () { s1.xylemTension = -750; renderTab1(); });

    renderTab0();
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

  IB.registerWidget("water-potential", {
    title: L("Osmosis & water potential", "浸透と水ポテンシャル", "滲透與水勢", "삼투와 수분 퍼텐셜"),
    mount: mount
  });
})();
