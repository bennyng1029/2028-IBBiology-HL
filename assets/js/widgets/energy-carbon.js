/* Widget: energy-carbon — IB Biology C4.2 Transfers of energy and matter (SL & HL, no AHL split).
   Tab 0 (C4.2.11–C4.2.14): Scaled horizontal energy pyramids (kJ m^-2 yr^-1), 5 trophic levels,
          minimum viable energy threshold, and interactive step-loss breakdown (respiration heat,
          faeces/urea, unconsumed/dead biomass to decomposers).
   Tab 1 (C4.2.17–C4.2.20): (1) Carbon Cycle Flux Balance & Sinks vs Sources (dynamic flux arrows
          and Net Atmospheric Change in Gt C yr^-1) and (2) Keeling Curve Explorer (Mauna Loa CO2 ppm,
          1958–2025, with 2-year seasonal cycle zoom).
   Honours ctx.options.tab (0 | 1). Self-contained CSS under #w-energy-carbon-css (.w-energy-carbon). */
(function () {
  "use strict";

  var STYLE_ID = "w-energy-carbon-css";
  var L = function (en, ja, zh, ko) { return { en: en, ja: ja, zh: zh, ko: ko }; };

  var CSS = [
    ".w-energy-carbon{color:var(--ink);font-size:.94rem;line-height:1.45}",
    ".w-energy-carbon *{box-sizing:border-box}",
    ".w-energy-carbon [hidden]{display:none!important}",
    ".w-energy-carbon svg{display:block;width:100%;height:auto;touch-action:manipulation}",
    ".w-energy-carbon svg text{fill:var(--ink);font-family:inherit}",
    ".w-energy-carbon .ec-muted{fill:var(--muted)!important}",
    ".w-energy-carbon .ec-ink2{fill:var(--ink-2)!important}",
    ".w-energy-carbon .ec-onacc{fill:var(--on-accent)!important}",
    ".w-energy-carbon .ec-good-tx{fill:var(--good)!important}",
    ".w-energy-carbon .ec-bad-tx{fill:var(--bad)!important}",
    ".w-energy-carbon .ec-warn-tx{fill:var(--warn)!important}",
    ".w-energy-carbon .ec-tabs{margin-bottom:.75rem}",
    ".w-energy-carbon .ec-tabs [role=tab]{min-height:40px;padding:.4rem .85rem}",
    ".w-energy-carbon .ec-subtabs{display:grid;grid-template-columns:1fr 1fr;gap:.4rem;grid-column:1 / -1;margin-bottom:.1rem}",
    ".w-energy-carbon .ec-btn{font:inherit;font-size:.86rem;font-weight:700;line-height:1.2;min-height:40px;padding:.4rem .7rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.35rem;text-align:center}",
    ".w-energy-carbon .ec-btn:hover{background:var(--surface-2);border-color:var(--ink)}",
    ".w-energy-carbon .ec-btn[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-energy-carbon .ec-btn--sm{font-size:.81rem;padding:.3rem .5rem}",
    ".w-energy-carbon button:focus-visible,.w-energy-carbon input:focus-visible,.w-energy-carbon [tabindex]:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
    ".w-energy-carbon .ec-ctl{display:grid;gap:.55rem}",
    ".w-energy-carbon .ec-sl{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.1rem .55rem;align-items:center;padding:.45rem .6rem;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius)}",
    ".w-energy-carbon .ec-sl label{font-size:.86rem;font-weight:700;color:var(--ink);min-width:0}",
    ".w-energy-carbon .ec-sl output{font-variant-numeric:tabular-nums;font-weight:800;font-size:.88rem;color:var(--accent-ink);white-space:nowrap}",
    ".w-energy-carbon .ec-sl input[type=range]{grid-column:1 / -1;width:100%;min-height:40px;margin:0;accent-color:var(--accent);cursor:pointer}",
    ".w-energy-carbon .ec-row{display:flex;flex-wrap:wrap;gap:.4rem;align-items:center}",
    ".w-energy-carbon .ec-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.35rem}",
    ".w-energy-carbon .ec-card{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:.55rem .65rem;display:grid;gap:.4rem}",
    ".w-energy-carbon .ec-head-row{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:.25rem .6rem}",
    ".w-energy-carbon .ec-title{font-weight:800;font-size:.9rem;color:var(--ink);margin:0}",
    ".w-energy-carbon .ec-badge{display:inline-flex;align-items:center;padding:.1rem .45rem;border-radius:var(--radius);font-size:.76rem;font-weight:800;border:1px solid var(--line-strong);background:var(--surface);color:var(--ink);font-variant-numeric:tabular-nums}",
    ".w-energy-carbon .ec-badge.c{background:var(--theme-c-soft);border-color:var(--theme-c);color:var(--theme-c)}",
    ".w-energy-carbon .ec-stack{display:flex;height:14px;border-radius:var(--radius);overflow:hidden;border:1px solid var(--line-strong);background:var(--surface-2)}",
    ".w-energy-carbon .ec-stack i{display:block;height:100%}",
    ".w-energy-carbon .ec-loss-list{display:grid;gap:.35rem;margin:0;padding:0;list-style:none}",
    ".w-energy-carbon .ec-loss-item{display:grid;gap:.18rem;font-size:.84rem}",
    ".w-energy-carbon .ec-loss-top{display:flex;justify-content:space-between;align-items:baseline;gap:.5rem}",
    ".w-energy-carbon .ec-loss-lbl{display:inline-flex;align-items:center;gap:.35rem;color:var(--ink);font-weight:600;min-width:0}",
    ".w-energy-carbon .ec-dot{width:.7rem;height:.7rem;border-radius:2px;flex:none;border:1px solid var(--line-strong)}",
    ".w-energy-carbon .ec-val{font-variant-numeric:tabular-nums;font-weight:800;white-space:nowrap;color:var(--ink-2)}",
    ".w-energy-carbon .ec-bar-bg{height:8px;border-radius:var(--radius);background:var(--surface-2);overflow:hidden;border:1px solid var(--line)}",
    ".w-energy-carbon .ec-bar-fill{height:100%}",
    ".w-energy-carbon .ec-sub{font-size:.78rem;color:var(--muted);margin:0}",
    ".w-energy-carbon .ec-kpi-grid{display:grid;grid-template-columns:1fr 1fr;gap:.45rem}",
    ".w-energy-carbon .ec-kpi{padding:.45rem .55rem;border-radius:var(--radius);border:1px solid var(--line-strong);background:var(--surface);display:grid;gap:.15rem}",
    ".w-energy-carbon .ec-kpi--good{background:var(--good-soft);border-color:var(--good)}",
    ".w-energy-carbon .ec-kpi--bad{background:var(--bad-soft);border-color:var(--bad)}",
    ".w-energy-carbon .ec-kpi--warn{background:var(--warn-soft);border-color:var(--warn)}",
    ".w-energy-carbon .ec-kpi-k{font-size:.74rem;font-weight:700;color:var(--ink-2)}",
    ".w-energy-carbon .ec-kpi-v{font-size:.94rem;font-weight:800;font-variant-numeric:tabular-nums;color:var(--ink)}",
    ".w-energy-carbon .ec-kpi--good .ec-kpi-v{color:var(--good)}",
    ".w-energy-carbon .ec-kpi--bad .ec-kpi-v{color:var(--bad)}",
    ".w-energy-carbon .ec-kpi--warn .ec-kpi-v{color:var(--warn)}",
    ".w-energy-carbon .ec-msg{padding:.5rem .65rem;background:var(--surface-2);border-left:4px solid var(--accent);border-radius:var(--radius);font-size:.86rem;line-height:1.45;margin:0}",
    ".w-energy-carbon .ec-msg strong{font-weight:800}",
    ".w-energy-carbon .ec-pyr-row{cursor:pointer}",
    ".w-energy-carbon .ec-pyr-row:hover .ec-row-bg{fill:var(--surface-2)}",
    ".w-energy-carbon details summary{min-height:40px;font-size:.88rem}",
    ".w-energy-carbon .wl-exam{font-size:.85rem;line-height:1.45}",
    "@media (max-width:460px){.w-energy-carbon .ec-kpi-grid{grid-template-columns:1fr}.w-energy-carbon .ec-steps{grid-template-columns:repeat(2,minmax(0,1fr))}}",
    "@media (prefers-reduced-motion:reduce){.w-energy-carbon *{transition:none!important;animation:none!important}}"
  ].join("\n");

  function injectCss() {
    if (!document.getElementById(STYLE_ID)) {
      var st = document.createElement("style");
      st.id = STYLE_ID;
      st.textContent = CSS;
      document.head.appendChild(st);
    }
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function fmtNum(v) {
    if (v >= 100) {
      var n = Math.round(v);
      return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    }
    if (v >= 10) return String(Math.round(v * 10) / 10);
    if (v >= 1) return (Math.round(v * 10) / 10).toFixed(1);
    return (Math.round(v * 100) / 100).toFixed(2);
  }

  function fmtSigned(v, unit) {
    var r = Math.round(v * 10) / 10;
    var sign = r > 0 ? "+" : (r < 0 ? "−" : "");
    return sign + Math.abs(r).toFixed(1) + (unit ? " " + unit : "");
  }

  function estWidth(str, pxPerAscii) {
    var w = 0;
    for (var i = 0; i < str.length; i++) {
      w += str.charCodeAt(i) > 255 ? pxPerAscii * 1.7 : pxPerAscii;
    }
    return w;
  }

  function makeEl(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* ------------------------------------------------ localized strings */
  var T = {
    tab0: L(
      "1. Energy pyramid & losses",
      "1. エネルギーピラミッドと損失",
      "1. 能量金字塔與損失",
      "1. 에너지 피라미드와 손실"
    ),
    tab1: L(
      "2. Carbon cycle & Keeling curve",
      "2. 炭素循環とキーリング曲線",
      "2. 碳循環與基林曲線",
      "2. 탄소 순환과 킬링 곡선"
    ),
    tabsAria: L(
      "Energy pyramids and carbon cycle tabs",
      "エネルギーピラミッドと炭素循環のタブ",
      "能量金字塔與碳循環分頁",
      "에너지 피라미드와 탄소 순환 탭"
    ),
    examLbl: L("Exam", "試験の要点", "考試重點", "시험 핵심"),
    moreLbl: L("More detail", "くわしく見る", "更多說明", "자세히 보기"),

    /* ---- Tab 0 strings ---- */
    t0Aria: L(
      "Scaled horizontal pyramid of energy across five trophic levels",
      "5つの栄養段階のエネルギーを線形スケールで示した水平ピラミッド",
      "按線性比例繪製的五個營養級水平階梯能量金字塔",
      "5개 영양 단계의 에너지를 선형 축척으로 나타낸 수평 에너지 피라미드"
    ),
    t0ScaleTitle: L("Linear width scale (kJ m⁻² yr⁻¹)", "線形スケール (kJ m⁻² yr⁻¹)", "線性寬度比例 (kJ m⁻² yr⁻¹)", "선형 너비 축척 (kJ m⁻² yr⁻¹)"),
    t0ColRight: L("Energy & step loss", "エネルギーと各段階の損失", "能量與每級損失", "에너지와 단계별 손실"),
    t0ScaleRef: L("Scale bar: 10 000 kJ m⁻² yr⁻¹", "スケール：10 000 kJ m⁻² yr⁻¹", "比例尺：10 000 kJ m⁻² yr⁻¹", "축척 막대: 10 000 kJ m⁻² yr⁻¹"),
    t0Unit: L("kJ m⁻² yr⁻¹", "kJ m⁻² yr⁻¹", "kJ m⁻² yr⁻¹", "kJ m⁻² yr⁻¹"),
    prodSlider: L(
      "Producer energy (Producers)",
      "生産者のエネルギー (Producers)",
      "初級生產者能量 (Producers)",
      "1차 생산자 에너지 (Producers)"
    ),
    effSlider: L(
      "Trophic transfer efficiency",
      "栄養段階間の移行効率 (transfer efficiency)",
      "營養級間能量轉移效率",
      "영양 단계 간 에너지 전달 효율"
    ),
    threshBtn: L(
      "Minimum viable threshold (15 kJ m⁻² yr⁻¹)",
      "最小生存可能閾値 (15 kJ m⁻² yr⁻¹)",
      "最低可維持能量閾值 (15 kJ m⁻² yr⁻¹)",
      "최소 생존 가능 역치 (15 kJ m⁻² yr⁻¹)"
    ),
    threshTag: L("Viable limit: 15 kJ m⁻² yr⁻¹", "限界：15 kJ m⁻² yr⁻¹", "可維持下限：15 kJ m⁻² yr⁻¹", "생존 하한: 15 kJ m⁻² yr⁻¹"),
    viableYes: L("Viable", "維持可能", "可維持", "유지 가능"),
    viableNo: L("Collapses", "崩壊 (<15)", "崩潰 (<15)", "붕괴 (<15)"),
    maxViable: L(
      "Viable trophic levels: {n} of 5",
      "維持可能な栄養段階：{n} / 5",
      "可維持的營養級數：{n} / 5",
      "유지 가능한 영양 단계: {n} / 5"
    ),
    levels: [
      {
        short: L("1. Producers", "1. 生産者", "1. 初級生產者", "1. 1차 생산자"),
        full: L("Producers (autotrophs)", "一次生産者 (producers / autotrophs)", "初級生產者 (primary producers)", "1차 생산자 (producers)")
      },
      {
        short: L("2. 1° consumers", "2. 一次消費者", "2. 初級消費者", "2. 1차 소비자"),
        full: L("Primary consumers (1°)", "一次消費者 (primary consumers)", "初級消費者 (primary consumers)", "1차 소비자 (primary consumers)")
      },
      {
        short: L("3. 2° consumers", "3. 二次消費者", "3. 次級消費者", "3. 2차 소비자"),
        full: L("Secondary consumers (2°)", "二次消費者 (secondary consumers)", "次級消費者 (secondary consumers)", "2차 소비자 (secondary consumers)")
      },
      {
        short: L("4. 3° consumers", "4. 三次消費者", "4. 三級消費者", "4. 3차 소비자"),
        full: L("Tertiary consumers (3°)", "三次消費者 (tertiary consumers)", "三級消費者 (tertiary consumers)", "3차 소비자 (tertiary consumers)")
      },
      {
        short: L("5. 4° consumers", "5. 四次消費者", "5. 四級消費者", "5. 4차 소비자"),
        full: L("Quaternary consumers (4°)", "四次消費者 (quaternary consumers)", "四級消費者 (quaternary consumers)", "4차 소비자 (quaternary consumers)")
      }
    ],
    stepBtns: [
      L("L1 → L2", "1→2段階", "第1→2級", "1→2단계"),
      L("L2 → L3", "2→3段階", "第2→3級", "2→3단계"),
      L("L3 → L4", "3→4段階", "第3→4級", "3→4단계"),
      L("L4 → L5", "4→5段階", "第4→5級", "4→5단계")
    ],
    lossTitle: L(
      "Loss breakdown: {from} → {to}",
      "損失の内訳：{from} → {to}",
      "能量損失分佈：{from} → {to}",
      "손실 내역: {from} → {to}"
    ),
    keptLbl: L(
      "Transferred to next level ({p}%)",
      "次の栄養段階へ移行 ({p}%)",
      "轉移至下一營養級 ({p}%)",
      "다음 영양 단계로 전달 ({p}%)"
    ),
    lostTotalLbl: L(
      "Lost at this step ({p}%)",
      "この段階で失われるエネルギー ({p}%)",
      "此級損失的能量 ({p}%)",
      "이 단계에서 손실된 에너지 ({p}%)"
    ),
    lossResp: L(
      "Cell respiration heat lost to surroundings (cannot be recycled!)",
      "細胞呼吸による熱の環境への散逸（再利用不可！）",
      "細胞呼吸熱散失至環境（無法循環再用！）",
      "세포 호흡으로 주변에 방출되는 열 (재순환 불가!)"
    ),
    lossEg: L(
      "Egested in faeces & excretory urea",
      "未消化の糞や尿素としての排出",
      "排遺於糞便及排泄尿素",
      "대변으로 배출(배설) 및 요소 등 배설물"
    ),
    lossUnc: L(
      "Unconsumed biomass / dead matter to decomposers",
      "食べ残し・枯死体として分解者へ",
      "未被攝食生物量／枯死物質轉給分解者",
      "섭취되지 않은 생물량 / 사체가 분해자로 이동"
    ),
    collapseNote4: L(
      "Level 5 collapses below the 15 kJ m⁻² yr⁻¹ threshold: after four ~{loss}% drops, too little energy remains to sustain a breeding population of quaternary consumers.",
      "第5段階は 15 kJ m⁻² yr⁻¹ を下回り崩壊します。約{loss}%の損失が4回続くと、四次消費者の個体群を維持するエネルギーが残りません。",
      "第5營養級低於 15 kJ m⁻² yr⁻¹ 閾值而無法維持：經歷四次約 {loss}% 的能量損失後，剩餘能量不足以維持四級消費者種群。",
      "5단계가 15 kJ m⁻² yr⁻¹ 역치 아래로 떨어져 무너진다. 약 {loss}% 손실이 네 번 거듭되면 4차 소비자 개체군을 유지할 에너지가 남지 않는다."
    ),
    collapseNoteLow: L(
      "Food chain stops at {n} levels! Lower producer input or efficiency shrinks higher bars below the 15 kJ m⁻² yr⁻¹ threshold.",
      "食物連鎖は {n} 段階で止まります。生産者のエネルギーや移行効率が低いと、上位の栄養段階は 15 kJ m⁻² yr⁻¹ を維持できません。",
      "食物鏈止於第 {n} 營養級！初級生產者能量或轉移效率較低時，高營養級會跌破 15 kJ m⁻² yr⁻¹ 下限。",
      "먹이 사슬이 {n}단계에서 멈춘다! 생산자 에너지나 전달 효율이 낮으면 상위 영양 단계가 15 kJ m⁻² yr⁻¹ 역치 아래로 떨어진다."
    ),
    collapseNote5: L(
      "High producer energy and high transfer efficiency allow all 5 trophic levels to stay above 15 kJ m⁻² yr⁻¹, yet Level 5 still receives only a tiny sliver.",
      "高い一次生産と移行効率により5つの栄養段階すべてが 15 kJ m⁻² yr⁻¹ 以上を保っていますが、第5段階は依然としてごくわずかです。",
      "高初級生產量與高轉移效率可使全部 5 個營養級維持在 15 kJ m⁻² yr⁻¹ 以上，但第5級仍只佔極細小部分。",
      "높은 생산자 에너지와 높은 전달 효율 덕분에 5개 영양 단계 모두 15 kJ m⁻² yr⁻¹ 이상을 유지하지만, 5단계 몫은 여전히 극히 적다."
    ),
    t0LegPyr: L("Viable trophic energy", "維持可能なエネルギー", "可維持營養級能量", "유지 가능한 영양 에너지"),
    t0LegCol: L("Below viable threshold", "閾値未満（崩壊）", "低於閾值（崩潰）", "역치 미만 (붕괴)"),
    t0LegResp: L("Respiration heat", "呼吸熱損失", "呼吸熱散失", "호흡 열 손실"),
    t0LegEg: L("Faeces & urea", "糞・尿素", "糞便與尿素", "대변·요소"),
    t0LegUnc: L("To decomposers", "分解者へ", "轉給分解者", "분해자로 이동"),
    t0More: L(
      "IB pyramids of energy are ALWAYS stepped horizontal bars drawn strictly to linear width scale in kJ m⁻² yr⁻¹. Unlike pyramids of numbers or biomass, an energy pyramid can NEVER be inverted because chemical energy is continually lost as heat in cell respiration by both autotrophs and heterotrophs (heat cannot be recycled). Pathway splits shown are illustrative averages.",
      "IBのエネルギーピラミッドは、必ず kJ m⁻² yr⁻¹ の線形スケールに基づく水平の段状棒グラフで描きます（三角形や逆転ピラミッドにはなりません）。独立栄養生物も従属栄養生物も細胞呼吸で化学エネルギーを熱として失い（熱は再利用できない）、各段階で大きく減少するためです。損失の3内訳は代表的な目安です。",
      "IB 生物學的能量金字塔必須是按 kJ m⁻² yr⁻¹ 線性比例繪製的水平階梯長條（絕不可畫成無比例三角形或倒置金字塔）。自養生物與異養生物都會經細胞呼吸將化學能轉化為熱散失（熱能無法循環再用），因此能量金字塔永不倒置。三項損失比例為示意平均值。",
      "IB 에너지 피라미드는 반드시 kJ m⁻² yr⁻¹ 단위의 선형 축척에 맞춘 수평 계단식 막대로 그린다(축척 없는 삼각형이나 역피라미드는 불가). 독립 영양 생물과 종속 영양 생물 모두 세포 호흡에서 화학 에너지를 열로 잃고(열은 재순환 불가) 단계마다 크게 줄어들기 때문이다. 세 손실 비율은 예시 평균값이다."
    ),
    t0Exam: L(
      "Draw pyramids of energy as horizontal stepped bars to linear scale (kJ m⁻² yr⁻¹), bottom-up from producers. Explain why chains rarely exceed 4–5 levels: ~90% is lost per step via respiration heat (cannot be recycled), faeces/excretion, and unconsumed biomass to decomposers.",
      "エネルギーピラミッドは生産者を底辺に線形スケールの水平棒 (kJ m⁻² yr⁻¹) で描く。食物連鎖が4〜5段階で止まる理由：各段階で呼吸熱（再利用不可）、排出物、未摂食・分解者への移行により約90%が失われるため。",
      "能量金字塔須由初級生產者自下而上按 kJ m⁻² yr⁻¹ 線性比例繪製水平階梯長條。食物鏈很少超過 4–5 級的原因：每級約 90% 能量經呼吸熱散失（不能循環再用）、糞便排泄及未攝食生物量轉給分解者而流失。",
      "에너지 피라미드는 생산자를 맨 아래에 두고 kJ m⁻² yr⁻¹ 선형 축척의 수평 계단식 막대로 그린다. 먹이 사슬이 보통 4~5단계를 넘지 못하는 이유: 단계마다 호흡 열(재순환 불가), 배설·배출물, 분해자로 가는 미섭취 생물량으로 약 90%가 손실된다."
    ),

    /* ---- Tab 1 Mode selector ---- */
    modeFlux: L(
      "A. Carbon fluxes & sinks/sources",
      "A. 炭素フラックス・吸収源/排出源",
      "A. 碳通量與碳匯／碳源",
      "A. 탄소 플럭스와 흡수원/배출원"
    ),
    modeKeel: L(
      "B. Keeling curve (1958–2025)",
      "B. キーリング曲線 (1958–2025)",
      "B. 基林曲線 (1958–2025)",
      "B. 킬링 곡선 (1958–2025)"
    ),

    /* ---- Tab 1 Mode A: Carbon Fluxes ---- */
    fluxAria: L(
      "Global carbon cycle pools and dynamic flux arrows in gigatonnes of carbon per year",
      "炭素の貯蔵プールと年間フラックス (Gt C yr⁻¹) の模式図",
      "全球碳循環碳庫與動態通量箭頭示意圖 (Gt C yr⁻¹)",
      "지구 탄소 순환 저장고와 동적 플럭스 화살표 (Gt C yr⁻¹)"
    ),
    poolAtm: L("Atmosphere (CO₂)", "大気 (CO₂)", "大氣 (CO₂)", "대기 (CO₂)"),
    poolTer: L("Terrestrial biomass & soil", "陸上生物量と土壌", "陸地生物量與土壤", "육상 생물량과 토양"),
    poolTerSub: L("Plants, consumers, decomposers", "植物・消費者・分解者", "植物、消費者、分解者", "식물, 소비자, 분해자"),
    poolFos: L("Peat & fossil fuels", "泥炭・化石燃料", "泥炭與化石燃料", "이탄과 화석 연료"),
    poolFosSub: L("Coal, oil, gas", "石炭・石油・天然ガス", "煤、石油、天然氣", "석탄, 석유, 천연가스"),
    poolOc: L("Oceans", "海洋", "海洋", "해양"),
    poolOcSub: L("Dissolved CO₂ & marine life", "溶存CO₂・海洋生物", "溶解CO₂與海洋生物", "용존 CO₂ 및 해양 생물"),
    arrPhoto: L("Photosynthesis", "光合成", "光合作用", "광합성"),
    arrResp: L("Respiration", "呼吸", "細胞呼吸", "세포 호흡"),
    arrBurn: L("Deforestation", "森林伐採・燃焼", "砍伐／燃燒", "삼림 벌채"),
    arrFos: L("Fossil fuels", "化石燃料燃焼", "化石燃料燃燒", "화석 연료 연소"),
    arrFossilise: L("Fossilisation (<0.1)", "化石化 (<0.1)", "化石化 (<0.1)", "화석화 (<0.1)"),
    arrOcIn: L("Ocean in", "海洋吸収", "海洋吸收", "해양 흡수"),
    arrOcOut: L("Ocean out", "海洋放出", "海洋釋放", "해양 방출"),
    arrOcNet: L("Net ocean sink: 2.5", "海洋正味吸収: 2.5", "海洋淨碳匯：2.5", "해양 순 흡수: 2.5"),
    slPhoto: L("Photosynthesis uptake", "光合成による吸収", "光合作用吸收", "광합성 흡수"),
    slResp: L(
      "Autotroph + heterotroph + decomposer respiration",
      "独立栄養・従属栄養・分解者の呼吸",
      "自養＋異養＋分解者呼吸作用",
      "생산자+소비자+분해자 호흡"
    ),
    slBurn: L(
      "Deforestation / biomass burning",
      "森林伐採・バイオマス燃焼",
      "森林砍伐／生物量燃燒",
      "삼림 벌채 / 생물량 연소"
    ),
    slFos: L(
      "Fossil fuel combustion (coal, oil, gas)",
      "化石燃料の燃焼（石炭・石油・天然ガス）",
      "化石燃料燃燒（煤、石油、天然氣）",
      "화석 연료 연소 (석탄·석유·천연가스)"
    ),
    presetMod: L("Modern (2020s)", "現代 (2020年代)", "現代 (2020年代)", "현대 (2020년대)"),
    presetCut: L("Zero fossil fuels", "化石燃料ゼロ", "零化石燃料", "화석 연료 0"),
    presetSrc: L("Severe deforestation", "大規模伐採＋温暖化", "嚴重伐林＋升溫", "심각한 삼림 벌채"),
    kpiAtmLbl: L("Net Atmospheric Change", "大気の正味変化", "淨大氣變化", "대기 순 변화"),
    kpiTerLbl: L("Terrestrial Biosphere", "陸上生物圏の収支", "陸地生物圈狀態", "육상 생물권 상태"),
    sinkTxt: L("Net Carbon Sink", "正味の炭素吸収源 (sink)", "淨碳匯 (Net Carbon Sink)", "순 탄소 흡수원 (Sink)"),
    sourceTxt: L("Net Carbon Source", "正味の炭素排出源 (source)", "淨碳源 (Net Carbon Source)", "순 탄소 배출원 (Source)"),
    balTxt: L("Carbon Neutral (Balanced)", "炭素収支が均衡", "碳收支平衡", "탄소 균형"),
    sinkBadge: L("Net Carbon Sink", "炭素吸収源 (Sink)", "淨碳匯 (Sink)", "순 탄소 흡수원"),
    sourceBadge: L("Net Carbon Source", "炭素排出源 (Source)", "淨碳源 (Source)", "순 탄소 배출원"),
    balBadge: L("Balanced", "均衡", "收支平衡", "균형"),
    atmRise: L("CO₂ rising", "大気CO₂増加", "大氣CO₂上升", "대기 CO₂ 상승"),
    atmFall: L("CO₂ falling", "大気CO₂減少", "大氣CO₂下降", "대기 CO₂ 하강"),
    atmEven: L("Balanced", "増減なし", "收支平衡", "균형"),
    fluxMsg: L(
      "<strong>Terrestrial balance:</strong> {ter} ({cls}). <strong>Atmospheric balance:</strong> respiration ({r}) + biomass burning ({d}) + fossil fuels ({f}) − photosynthesis ({p}) − net ocean sink (2.5) = <strong>{atm}</strong>.",
      "<strong>陸上収支：</strong>{ter}（{cls}）。<strong>大気収支：</strong>呼吸 ({r}) + バイオマス燃焼 ({d}) + 化石燃料 ({f}) − 光合成 ({p}) − 海洋の正味吸収 (2.5) = <strong>{atm}</strong>。",
      "<strong>陸地收支：</strong>{ter}（{cls}）。<strong>大氣收支：</strong>呼吸 ({r}) + 生物量燃燒 ({d}) + 化石燃料 ({f}) − 光合作用 ({p}) − 海洋淨吸收 (2.5) = <strong>{atm}</strong>。",
      "<strong>육상 수지:</strong> {ter} ({cls}). <strong>대기 수지:</strong> 호흡 ({r}) + 생물량 연소 ({d}) + 화석 연료 ({f}) − 광합성 ({p}) − 해양 순 흡수 (2.5) = <strong>{atm}</strong>."
    ),
    fLegUptake: L("CO₂ uptake (sink flux)", "CO₂吸収フラックス", "CO₂ 吸收通量（碳匯）", "CO₂ 흡수 플럭스"),
    fLegResp: L("Natural respiration release", "呼吸による放出", "呼吸作用釋放", "호흡에 의한 방출"),
    fLegComb: L("Combustion / deforestation release", "燃焼・伐採による放出", "燃燒／砍伐釋放", "연소·벌채 방출"),
    fMore: L(
      "In the global carbon cycle, large natural fluxes (photosynthesis ~123 Gt C yr⁻¹ and respiration ~119 Gt C yr⁻¹) nearly balance. Fossilisation locks carbon into peat, coal, oil and gas over millions of years (<0.1 Gt C yr⁻¹). Rapid combustion of fossil fuels releases ancient carbon far faster than photosynthesis and ocean uptake can absorb it.",
      "地球規模の炭素循環では、光合成（約123 Gt C yr⁻¹）と呼吸（約119 Gt C yr⁻¹）の巨大な自然フラックスはほぼ釣り合っています。化石化は数百万年かけて泥炭や化石燃料に炭素を固定しますが（<0.1 Gt C yr⁻¹）、化石燃料の急速な燃焼は光合成や海洋による吸収を上回る速さでCO₂を放出します。",
      "在全球碳循環中，光合作用（約 123 Gt C yr⁻¹）與呼吸作用（約 119 Gt C yr⁻¹）等龐大自然通量接近平衡。化石化需數百萬年將碳鎖於泥炭與化石燃料（<0.1 Gt C yr⁻¹），而化石燃料燃燒卻遠比光合作用與海洋吸收更快速地把古老碳釋放回大氣。",
      "지구 탄소 순환에서는 광합성(~123 Gt C yr⁻¹)과 호흡(~119 Gt C yr⁻¹) 같은 거대한 자연 플럭스가 거의 균형을 이룬다. 화석화는 수백만 년에 걸쳐 이탄과 화석 연료에 탄소를 가두지만(<0.1 Gt C yr⁻¹), 화석 연료의 급속한 연소는 광합성과 해양이 흡수할 수 있는 속도보다 훨씬 빠르게 탄소를 방출한다."
    ),
    fExam: L(
      "A carbon sink absorbs more carbon than it releases (photosynthesis > respiration); a carbon source releases more than it absorbs (respiration + combustion > photosynthesis). Burning peat, coal, oil and natural gas oxidises fossilised carbon sinks into atmospheric CO₂.",
      "炭素吸収源 (carbon sink) は放出より吸収が多く（光合成 > 呼吸）、炭素排出源 (carbon source) は吸収より放出が多い（呼吸＋燃焼 > 光合成）。泥炭・石炭・石油・天然ガスの燃焼は化石化した炭素吸収源をCO₂として大気へ放出する。",
      "碳匯 (carbon sink) 吸收多於釋放（光合作用 > 細胞呼吸）；碳源 (carbon source) 釋放多於吸收（呼吸 + 燃燒 > 光合作用）。泥炭、煤、石油與天然氣的燃燒會把化石化的碳匯氧化成大氣 CO₂。",
      "탄소 흡수원(carbon sink)은 방출보다 흡수가 많고(광합성 > 호흡), 탄소 배출원(carbon source)은 흡수보다 방출이 많다(호흡+연소 > 광합성). 이탄·석탄·석유·천연가스 연소는 화석화된 탄소 흡수원을 대기 중 CO₂로 방출한다."
    ),

    /* ---- Tab 1 Mode B: Keeling Curve ---- */
    keelAriaFull: L(
      "Keeling curve showing Mauna Loa atmospheric CO2 concentration from 1958 to 2025",
      "1958年から2025年までのマウナロア大気中CO2濃度を示すキーリング曲線",
      "1958 至 2025 年莫納羅亞大氣二氧化碳濃度基林曲線",
      "1958~2025년 마우나로아 대기 중 CO2 농도를 나타낸 킬링 곡선"
    ),
    keelAriaZoom: L(
      "Two-year seasonal Keeling curve cycle from 2023 to 2025 showing May-September dip and October-April rise",
      "2023〜2025年の2年間の季節変動（5〜9月の低下と10〜4月の上昇）を拡大したキーリング曲線",
      "放大顯示 2023–2025 年兩年季節循環的基林曲線（5–9 月下降、10–4 月上升）",
      "2023~2025년 2년 계절 주기를 확대한 킬링 곡선 (5~9월 하강, 10~4월 상승)"
    ),
    zoomBtnOn: L(
      "Zoom into 2-year seasonal cycle",
      "2年間の季節サイクルに拡大",
      "放大至兩年季節循環",
      "2년 계절 주기로 확대"
    ),
    zoomBtnOff: L(
      "Show full record (1958–2025)",
      "全期間を表示 (1958–2025)",
      "顯示完整紀錄 (1958–2025)",
      "전체 기록 보기 (1958–2025)"
    ),
    trendBtn: L(
      "Trend line",
      "長期トレンド線",
      "長期趨勢線",
      "장기 추세선"
    ),
    seasonAll: L("Both seasons", "両季節", "全年循環", "전체 계절"),
    seasonDip: L("May–Sep dip", "5〜9月 (低下)", "5–9 月下降", "5~9월 하강"),
    seasonRise: L("Oct–Apr rise", "10〜4月 (上昇)", "10–4 月上升", "10~4월 상승"),
    kYearLbl: L("Year (Mauna Loa Observatory)", "年（マウナロア観測所）", "年份（莫納羅亞觀測站）", "연도 (마우나로아 관측소)"),
    kZoomLbl: L("2-year seasonal cycle (2023–2025)", "2年間の季節変動 (2023–2025)", "兩年季節循環 (2023–2025)", "2년 계절 주기 (2023–2025)"),
    kYAxis: L("CO₂ (ppm)", "CO₂ (ppm)", "CO₂ (ppm)", "CO₂ (ppm)"),
    kZoomTag: L("2023–2025 zoom", "拡大範囲", "放大區域", "확대 구간"),
    kDipAnnot: L("May–Sep: ~6 ppm dip", "5〜9月: 約6 ppm低下", "5–9月：降約 6 ppm", "5~9월: 약 6 ppm 하강"),
    kRiseAnnot: L("Oct–Apr: winter rise", "10〜4月: 冬の上昇", "10–4月：冬季上升", "10~4월: 겨울 상승"),
    kNetAnnot: L("+2.5 ppm yr⁻¹ trend", "+2.5 ppm/年 上昇傾向", "每年升約 2.5 ppm", "연 +2.5 ppm 상승"),
    kKpi1958: L("1958 → 2025 mean", "1958 → 2025 平均", "1958 → 2025 平均", "1958 → 2025 평균"),
    kKpi1958Val: L("315 → 427 ppm (+35%)", "315 → 427 ppm (+35%)", "315 → 427 ppm (+35%)", "315 → 427 ppm (+35%)"),
    kKpiSwing: L("Annual sawtooth", "年間の鋸歯状変動", "每年鋸齒波幅", "연간 톱니 진폭"),
    kKpiSwingVal: L("~6 ppm yr⁻¹", "約 6 ppm / 年", "約 6 ppm / 年", "약 6 ppm / 년"),
    kMsgFull: L(
      "<strong>Two signals stacked together:</strong> (1) an <strong>annual ~6 ppm sawtooth</strong> from Northern Hemisphere seasonal photosynthesis vs respiration, atop (2) a <strong>steep long-term rise</strong> (315 to 427 ppm) driven by continuous <strong>fossil fuel combustion</strong>. Click <em>Zoom into 2-year seasonal cycle</em> to inspect the annual oscillation.",
      "<strong>2つの変化の重ね合わせ：</strong>(1) 北半球の季節的な光合成と呼吸の差による<strong>年間約6 ppmの鋸歯状振動</strong>が、(2) 継続的な<strong>化石燃料の燃焼</strong>による<strong>長期的な急上昇</strong>（315→427 ppm）に重なっています。「2年間の季節サイクルに拡大」を押して年周期を確認しましょう。",
      "<strong>兩項訊號疊加：</strong>(1) 北半球季節性光合作用與呼吸作用差異造成的<strong>每年約 6 ppm 鋸齒波動</strong>，疊加在 (2) 持續<strong>化石燃料燃燒</strong>推動的<strong>長期急升趨勢</strong>（315 升至 427 ppm）之上。點按「放大至兩年季節循環」檢視年度波動。",
      "<strong>두 신호의 중첩:</strong> (1) 북반구 계절별 광합성과 호흡 차이로 생기는 <strong>연간 약 6 ppm 톱니 진동</strong>이 (2) 지속적인 <strong>화석 연료 연소</strong>에 의한 <strong>장기 급상승</strong>(315 → 427 ppm) 위에 겹쳐 있다. <em>2년 계절 주기로 확대</em>를 눌러 연 주기를 살펴보시오."
    ),
    kMsgDip: L(
      "<strong>May–September dip (~−6 ppm):</strong> Northern Hemisphere spring and summer have warm temperatures and long daylight hours. Terrestrial plants and forests carry out <strong>photosynthesis faster than total respiration</strong>, drawing CO₂ out of the atmosphere.",
      "<strong>5〜9月の低下（約−6 ppm）：</strong>北半球の春夏は気温が高く日照時間が長いため、陸上植物の<strong>光合成速度が全生物の呼吸速度を上回り</strong>、大気からCO₂が吸収されます。",
      "<strong>5–9 月下降（約 −6 ppm）：</strong>北半球春夏氣溫較高、日照時間長，陸地植物與森林的<strong>光合作用速率大於總呼吸作用速率</strong>，從大氣淨吸收 CO₂。",
      "<strong>5~9월 하강 (약 −6 ppm):</strong> 북반구의 봄·여름은 기온이 높고 낮이 길어, 육상 식물과 숲의 <strong>광합성이 전체 호흡보다 빠르게</strong> 일어나 대기 중 CO₂를 흡수한다."
    ),
    kMsgRise: L(
      "<strong>October–April rise:</strong> Deciduous trees shed leaves and light/temperature drop in the Northern Hemisphere autumn and winter. <strong>Respiration and decomposition exceed photosynthesis</strong>, while fossil fuel combustion continues year-round, pushing CO₂ to a May peak higher than the year before.",
      "<strong>10〜4月の上昇：</strong>北半球の秋冬は落葉し日照・気温が下がるため、<strong>呼吸と分解が光合成を上回ります</strong>。通年の化石燃料燃焼も加わり、5月のピークは前年よりさらに高くなります。",
      "<strong>10–4 月上升：</strong>北半球秋冬落葉且光照與氣溫下降，<strong>細胞呼吸與分解作用超過光合作用</strong>，加上全年持續的化石燃料燃燒，使翌年五月峰值高於前一年。",
      "<strong>10~4월 상승:</strong> 북반구의 가을·겨울에는 낙엽이 지고 빛과 기온이 낮아져 <strong>호흡과 분해가 광합성을 앞선다</strong>. 연중 계속되는 화석 연료 연소가 더해져 다음 해 5월 정점은 전년보다 더 높아진다."
    ),
    kMsgZoomBoth: L(
      "<strong>2-year seasonal sawtooth (2023–2025):</strong> CO₂ <strong>dips May–September</strong> (Northern Hemisphere summer photosynthesis &gt; respiration) and <strong>peaks October–April</strong> (winter respiration &gt; photosynthesis), climbing ~2.5 ppm higher each year due to fossil fuel combustion.",
      "<strong>2年間の鋸歯状サイクル (2023–2025)：</strong>5〜9月は北半球の夏の光合成 &gt; 呼吸で<strong>低下</strong>し、10〜4月は冬の呼吸 &gt; 光合成で<strong>上昇</strong>します。化石燃料の燃焼により毎年約2.5 ppmずつ底上げされます。",
      "<strong>兩年鋸齒循環 (2023–2025)：</strong>5–9 月因北半球夏季光合作用 &gt; 呼吸作用而<strong>下降</strong>；10–4 月因冬季呼吸作用 &gt; 光合作用而<strong>上升</strong>；化石燃料燃燒使曲線每年平均再攀升約 2.5 ppm。",
      "<strong>2년 계절 톱니 주기 (2023–2025):</strong> 5~9월에는 북반구 여름 광합성 &gt; 호흡으로 <strong>하강</strong>하고, 10~4월에는 겨울 호흡 &gt; 광합성으로 <strong>상승</strong>하며, 화석 연료 연소로 매년 약 2.5 ppm씩 더 높아진다."
    ),
    kLegCurve: L("Monthly CO₂ (ppm)", "月別CO₂濃度 (ppm)", "每月 CO₂ 濃度 (ppm)", "월별 CO₂ 농도 (ppm)"),
    kLegTrend: L("Long-term trend", "長期トレンド", "長期趨勢", "장기 추세"),
    kLegDip: L("May–Sep (photosynthesis > respiration)", "5〜9月 (光合成 > 呼吸)", "5–9 月 (光合 > 呼吸)", "5~9월 (광합성 > 호흡)"),
    kLegRise: L("Oct–Apr (respiration > photosynthesis)", "10〜4月 (呼吸 > 光合成)", "10–4 月 (呼吸 > 光合)", "10~4월 (호흡 > 광합성)"),
    kMore: L(
      "Why does the Northern Hemisphere dominate the global seasonal sawtooth? Because roughly two-thirds of Earth's land area (and most boreal and temperate deciduous forests) lies in the Northern Hemisphere. Southern Hemisphere seasons are opposite, so they slightly damp—but cannot cancel—the Northern Hemisphere signal.",
      "なぜ北半球が世界の季節変動を支配するのでしょうか？地球の陸地面積の約3分の2（および多くの冷帯林・温帯落葉広葉樹林）が北半球に集中しているためです。南半球の季節は逆ですが、陸地が少ないため北半球の信号を打ち消せません。",
      "為何全球季節鋸齒波動由北半球主導？因為地球約三分之二的陸地面積（以及大部分北方針葉林與溫帶落葉林）位於北半球。南半球的季節雖相反，但因陸地較少而無法抵銷北半球的訊號。",
      "왜 북반구가 전 세계 계절 톱니 변동을 좌우할까? 지구 육지 면적의 약 3분의 2(그리고 대부분의 아한대·온대 낙엽수림)가 북반구에 있기 때문이다. 남반구 계절은 반대지만 육지가 적어 북반구 신호를 상쇄하지 못한다."
    ),
    kExam: L(
      "Keeling curve: (1) annual ~6 ppm sawtooth caused by Northern Hemisphere seasonal balance between photosynthesis (May–Sep dip) and respiration (Oct–Apr rise); (2) steep upward trend driven by combustion of fossil fuels (and deforestation).",
      "キーリング曲線：(1) 年間約6 ppmの鋸歯状振動は北半球の光合成（5〜9月低下）と呼吸（10〜4月上昇）の季節差が原因。(2) 長期的な急上昇は化石燃料の燃焼（および森林伐採）が原因。",
      "基林曲線：(1) 每年約 6 ppm 鋸齒波動由北半球季節性光合作用（5–9 月下降）與呼吸作用（10–4 月上升）的消長所致；(2) 長期陡峭上升趨勢主要由化石燃料燃燒（及伐林）推動。",
      "킬링 곡선: (1) 연간 약 6 ppm 톱니 진동은 북반구 계절별 광합성(5~9월 하강)과 호흡(10~4월 상승) 차이 때문이고, (2) 가파른 장기 상승 추세는 화석 연료 연소(및 삼림 벌채) 때문이다."
    )
  };

  /* ------------------------------------------------ Tab 0 math */
  var LOSS_SHARES = [
    { resp: 0.45, eg: 0.20, unc: 0.35 },
    { resp: 0.60, eg: 0.18, unc: 0.22 },
    { resp: 0.62, eg: 0.17, unc: 0.21 },
    { resp: 0.64, eg: 0.16, unc: 0.20 }
  ];
  var VIABLE_MIN = 15; // kJ m^-2 yr^-1

  function computePyramid(prod, effPct) {
    var eff = effPct / 100;
    var levels = [prod];
    for (var i = 1; i < 5; i++) levels.push(levels[i - 1] * eff);
    return levels;
  }

  function computeStepLoss(inputE, effPct, stepIdx) {
    var kept = inputE * (effPct / 100);
    var lost = inputE - kept;
    var sh = LOSS_SHARES[stepIdx] || LOSS_SHARES[1];
    var resp = lost * sh.resp;
    var eg = lost * sh.eg;
    var unc = Math.max(0, lost - resp - eg);
    return { input: inputE, kept: kept, lost: lost, resp: resp, eg: eg, unc: unc };
  }

  /* ------------------------------------------------ Tab 1B Keeling data */
  var KEEL_ANCHORS = [
    [1958, 315.3], [1962, 318.5], [1966, 321.4], [1970, 325.7], [1974, 330.2],
    [1978, 335.4], [1982, 341.4], [1986, 347.4], [1990, 354.4], [1994, 358.8],
    [1998, 366.7], [2002, 373.3], [2006, 381.9], [2010, 389.9], [2014, 398.6],
    [2018, 408.5], [2021, 416.4], [2023, 421.1], [2024, 424.6], [2025, 427.0]
  ];

  function keelTrend(yr) {
    if (yr <= KEEL_ANCHORS[0][0]) return KEEL_ANCHORS[0][1];
    var last = KEEL_ANCHORS[KEEL_ANCHORS.length - 1];
    if (yr >= last[0]) return last[1] + (yr - last[0]) * 2.5;
    for (var i = 0; i < KEEL_ANCHORS.length - 1; i++) {
      var a = KEEL_ANCHORS[i], b = KEEL_ANCHORS[i + 1];
      if (yr >= a[0] && yr <= b[0]) {
        var u = (yr - a[0]) / (b[0] - a[0]);
        return a[1] + (b[1] - a[1]) * u;
      }
    }
    return last[1];
  }

  function keelSeason(yr) {
    var f = yr - Math.floor(yr);
    if (f < 0) f += 1;
    if (f >= 0.35 && f <= 0.73) {
      var u = (f - 0.35) / 0.38;
      return 3.1 * Math.cos(Math.PI * u);
    }
    var d = f >= 0.73 ? f - 0.73 : f + 1 - 0.73;
    var u2 = d / 0.62;
    return -3.1 * Math.cos(Math.PI * u2);
  }

  function keelValue(yr) {
    return keelTrend(yr) + keelSeason(yr);
  }

  /* ------------------------------------------------ main mount */
  function mount(el, ctx) {
    injectCss();
    el.classList.add("w-energy-carbon");

    var t = (ctx && typeof ctx.t === "function")
      ? ctx.t
      : function (o) {
          if (o == null) return "";
          if (typeof o === "string") return o;
          var lang = (ctx && ctx.lang) || "en";
          return o[lang] || o.en || "";
        };

    var opt = (ctx && ctx.options) || {};
    var activeTab = (typeof opt.tab === "number" && opt.tab === 1) ? 1 : 0;

    var s0 = {
      prod: 20000,
      eff: 10,
      showThresh: true,
      stepIdx: 0
    };

    var s1 = {
      mode: "flux",
      photo: 123,
      resp: 119,
      burn: 1.5,
      fossil: 10.0,
      zoom: false,
      showTrend: true,
      seasonHl: "both"
    };

    var dead = false;
    var tabCleanups = [];

    el.innerHTML = "";
    var wl = makeEl("div", "wl");
    el.appendChild(wl);

    var tabBar = makeEl("div", "wl-tabs ec-tabs");
    tabBar.setAttribute("role", "tablist");
    tabBar.setAttribute("aria-label", t(T.tabsAria));
    wl.appendChild(tabBar);

    var tabDefs = [T.tab0, T.tab1];
    var tabBtns = tabDefs.map(function (lbl, idx) {
      var b = makeEl("button", null, esc(t(lbl)));
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", idx === activeTab ? "true" : "false");
      b.setAttribute("data-tab", String(idx));
      tabBar.appendChild(b);
      return b;
    });

    var stageCol = makeEl("div", "wl-stage");
    wl.appendChild(stageCol);

    var panelCol = makeEl("div", "wl-panel");
    wl.appendChild(panelCol);

    function clearTabContent() {
      while (tabCleanups.length) {
        try { tabCleanups.pop()(); } catch (e) { /* ignore */ }
      }
      stageCol.innerHTML = "";
      panelCol.innerHTML = "";
    }

    function selectTab(idx) {
      if (dead) return;
      activeTab = idx === 1 ? 1 : 0;
      tabBtns.forEach(function (b, k) {
        b.setAttribute("aria-selected", k === activeTab ? "true" : "false");
      });
      clearTabContent();
      if (activeTab === 0) buildTab0();
      else buildTab1();
    }

    function onTabClick(e) {
      var b = e.target.closest && e.target.closest("[role=tab]");
      if (!b || !tabBar.contains(b)) return;
      var idx = parseInt(b.getAttribute("data-tab"), 10);
      if (idx === 0 || idx === 1) selectTab(idx);
    }

    function onTabKey(e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "Home" && e.key !== "End") return;
      var curBtn = e.target.closest && e.target.closest("[role=tab]");
      if (!curBtn || !tabBar.contains(curBtn)) return;
      e.preventDefault();
      var next = activeTab;
      if (e.key === "ArrowRight") next = (activeTab + 1) % tabBtns.length;
      else if (e.key === "ArrowLeft") next = (activeTab + tabBtns.length - 1) % tabBtns.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabBtns.length - 1;
      selectTab(next);
      if (tabBtns[next]) tabBtns[next].focus();
    }

    tabBar.addEventListener("click", onTabClick);
    tabBar.addEventListener("keydown", onTabKey);

    /* ============================================================ TAB 0 */
    function buildTab0() {
      var svgHost = makeEl("div");
      stageCol.appendChild(svgHost);

      var leg = makeEl("ul", "wl-legend");
      leg.innerHTML =
        '<li><i style="background:var(--theme-c)"></i>' + esc(t(T.t0LegPyr)) + "</li>" +
        '<li><i style="background:var(--bad)"></i>' + esc(t(T.t0LegCol)) + " / " + esc(t(T.t0LegResp)) + "</li>" +
        '<li><i style="background:var(--warn)"></i>' + esc(t(T.t0LegEg)) + "</li>" +
        '<li><i style="background:var(--muted)"></i>' + esc(t(T.t0LegUnc)) + "</li>";
      stageCol.appendChild(leg);

      var ctl = makeEl("div", "ec-ctl");
      panelCol.appendChild(ctl);

      function makeSlider(id, labelText, min, max, step, val, fmtFn, onChange) {
        var box = makeEl("div", "ec-sl");
        var lbl = makeEl("label");
        lbl.setAttribute("for", id);
        lbl.textContent = labelText;
        var out = makeEl("output");
        out.setAttribute("for", id);
        out.textContent = fmtFn(val);
        var inp = document.createElement("input");
        inp.type = "range";
        inp.id = id;
        inp.min = String(min);
        inp.max = String(max);
        inp.step = String(step);
        inp.value = String(val);
        inp.setAttribute("aria-label", labelText);
        inp.addEventListener("input", function () {
          var v = Number(inp.value);
          out.textContent = fmtFn(v);
          onChange(v);
        });
        box.appendChild(lbl);
        box.appendChild(out);
        box.appendChild(inp);
        ctl.appendChild(box);
        return { inp: inp, out: out };
      }

      var uid = "ec-" + Math.random().toString(36).slice(2, 7);
      makeSlider(
        uid + "-prod",
        t(T.prodSlider),
        10000,
        40000,
        1000,
        s0.prod,
        function (v) { return fmtNum(v) + " " + t(T.t0Unit); },
        function (v) { s0.prod = v; drawTab0(); }
      );
      makeSlider(
        uid + "-eff",
        t(T.effSlider),
        5,
        20,
        1,
        s0.eff,
        function (v) { return v + "%"; },
        function (v) { s0.eff = v; drawTab0(); }
      );

      var threshRow = makeEl("div", "ec-row");
      var threshBtn = makeEl("button", "ec-btn", esc(t(T.threshBtn)));
      threshBtn.type = "button";
      threshBtn.style.width = "100%";
      threshBtn.setAttribute("aria-pressed", s0.showThresh ? "true" : "false");
      threshBtn.addEventListener("click", function () {
        s0.showThresh = !s0.showThresh;
        threshBtn.setAttribute("aria-pressed", s0.showThresh ? "true" : "false");
        drawTab0();
      });
      threshRow.appendChild(threshBtn);
      ctl.appendChild(threshRow);

      var stepWrap = makeEl("div", "ec-steps");
      stepWrap.setAttribute("role", "group");
      stepWrap.setAttribute("aria-label", t(T.t0ColRight));
      var stepBtns = T.stepBtns.map(function (lb, idx) {
        var b = makeEl("button", "ec-btn ec-btn--sm", esc(t(lb)));
        b.type = "button";
        b.setAttribute("aria-pressed", idx === s0.stepIdx ? "true" : "false");
        b.addEventListener("click", function () {
          s0.stepIdx = idx;
          drawTab0();
        });
        stepWrap.appendChild(b);
        return b;
      });
      ctl.appendChild(stepWrap);

      var lossCard = makeEl("div", "ec-card");
      lossCard.setAttribute("aria-live", "polite");
      panelCol.appendChild(lossCard);

      var collapseMsg = makeEl("p", "ec-msg");
      collapseMsg.setAttribute("aria-live", "polite");
      panelCol.appendChild(collapseMsg);

      var det = document.createElement("details");
      det.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><p>" + esc(t(T.t0More)) + "</p>";
      panelCol.appendChild(det);

      var exam = makeEl("div", "wl-exam", "<strong>" + esc(t(T.examLbl)) + ":</strong> " + esc(t(T.t0Exam)));
      panelCol.appendChild(exam);

      function onSvgClick(e) {
        var row = e.target.closest && e.target.closest("[data-lvl]");
        if (!row) return;
        var lv = parseInt(row.getAttribute("data-lvl"), 10);
        s0.stepIdx = Math.min(3, Math.max(0, lv === 4 ? 3 : lv));
        drawTab0();
      }
      function onSvgKey(e) {
        if (e.key !== "Enter" && e.key !== " ") return;
        var row = e.target.closest && e.target.closest("[data-lvl]");
        if (!row) return;
        e.preventDefault();
        var lv = parseInt(row.getAttribute("data-lvl"), 10);
        s0.stepIdx = Math.min(3, Math.max(0, lv === 4 ? 3 : lv));
        drawTab0();
      }
      svgHost.addEventListener("click", onSvgClick);
      svgHost.addEventListener("keydown", onSvgKey);
      tabCleanups.push(function () {
        svgHost.removeEventListener("click", onSvgClick);
        svgHost.removeEventListener("keydown", onSvgKey);
      });

      function drawTab0() {
        if (dead) return;
        var levels = computePyramid(s0.prod, s0.eff);
        var viableCount = levels.filter(function (v) { return v >= VIABLE_MIN; }).length;
        stepBtns.forEach(function (b, k) {
          b.setAttribute("aria-pressed", k === s0.stepIdx ? "true" : "false");
        });

        var CX = 134, MAX_W = 236, MAX_E = 40000;
        var TOP_Y = 28, ROW_H = 42;
        var s = '<svg viewBox="0 0 480 302" role="img" aria-label="' + esc(t(T.t0Aria)) + '">';

        s += '<text x="' + CX + '" y="17" text-anchor="middle" font-size="13.5" font-weight="800">' + esc(t(T.t0ScaleTitle)) + "</text>";
        s += '<text x="266" y="17" font-size="13.5" font-weight="800">' + esc(t(T.t0ColRight)) + "</text>";

        [10000, 20000, 30000, 40000].forEach(function (val) {
          var half = (val / MAX_E) * MAX_W / 2;
          s += '<line x1="' + (CX - half).toFixed(1) + '" y1="' + TOP_Y + '" x2="' + (CX - half).toFixed(1) + '" y2="' + (TOP_Y + 5 * ROW_H) + '" stroke="var(--line)" stroke-width="1" stroke-dasharray="3 3"/>';
          s += '<line x1="' + (CX + half).toFixed(1) + '" y1="' + TOP_Y + '" x2="' + (CX + half).toFixed(1) + '" y2="' + (TOP_Y + 5 * ROW_H) + '" stroke="var(--line)" stroke-width="1" stroke-dasharray="3 3"/>';
        });
        s += '<line x1="' + CX + '" y1="' + TOP_Y + '" x2="' + CX + '" y2="' + (TOP_Y + 5 * ROW_H) + '" stroke="var(--line-strong)" stroke-width="1"/>';

        for (var idx = 4; idx >= 0; idx--) {
          var rowPos = 4 - idx;
          var ry = TOP_Y + rowPos * ROW_H;
          var energy = levels[idx];
          var barW = (energy / MAX_E) * MAX_W;
          var collapsed = s0.showThresh && energy < VIABLE_MIN;
          var isSelected = (idx === s0.stepIdx) || (s0.stepIdx === 3 && idx === 4);

          s += '<g class="ec-pyr-row" data-lvl="' + idx + '" tabindex="0" role="button" aria-label="' + esc(t(T.levels[idx].full) + ": " + fmtNum(energy) + " " + t(T.t0Unit)) + '">';
          s += '<rect class="ec-row-bg" x="12" y="' + ry + '" width="458" height="' + ROW_H + '" fill="' + (isSelected ? "var(--accent-soft)" : "transparent") + '" rx="2"/>';
          if (isSelected) {
            s += '<rect x="12" y="' + (ry + 1) + '" width="458" height="' + (ROW_H - 2) + '" fill="none" stroke="var(--accent)" stroke-width="1.5" rx="2"/>';
          }
          s += '<line x1="12" y1="' + (ry + ROW_H) + '" x2="470" y2="' + (ry + ROW_H) + '" stroke="var(--line)" stroke-width="1"/>';

          var fillCol = collapsed ? "var(--bad)" : "var(--theme-c)";
          var barX = CX - barW / 2;
          if (barW >= 1) {
            s += '<rect x="' + barX.toFixed(2) + '" y="' + ry + '" width="' + barW.toFixed(2) + '" height="' + ROW_H + '" fill="' + fillCol + '" fill-opacity="' + (collapsed ? "0.45" : "0.85") + '"/>';
          } else {
            s += '<rect x="' + barX.toFixed(3) + '" y="' + ry + '" width="' + barW.toFixed(3) + '" height="' + ROW_H + '" fill="' + fillCol + '"/>';
            s += '<line x1="' + CX + '" y1="' + (ry + 3) + '" x2="' + CX + '" y2="' + (ry + ROW_H - 3) + '" stroke="' + (collapsed ? "var(--bad)" : "var(--theme-c)") + '" stroke-width="1.5" stroke-dasharray="3 2"/>';
          }

          s += '<text x="266" y="' + (ry + 16) + '" font-size="13.5" font-weight="700">' + esc(t(T.levels[idx].short)) + "</text>";
          s += '<text x="464" y="' + (ry + 16) + '" text-anchor="end" font-size="13.5" font-weight="800" class="' + (collapsed ? "ec-bad-tx" : "") + '">' + esc(fmtNum(energy)) + "</text>";

          if (idx < 4) {
            var stp = computeStepLoss(energy, s0.eff, idx);
            var sbX = 266, sbY = ry + 23, sbW = 136, sbH = 10;
            var wKept = (stp.kept / stp.input) * sbW;
            var wResp = (stp.resp / stp.input) * sbW;
            var wEg = (stp.eg / stp.input) * sbW;
            var wUnc = Math.max(0, sbW - wKept - wResp - wEg);
            s += '<rect x="' + sbX + '" y="' + sbY + '" width="' + wKept.toFixed(1) + '" height="' + sbH + '" fill="var(--theme-c)"/>';
            s += '<rect x="' + (sbX + wKept).toFixed(1) + '" y="' + sbY + '" width="' + wResp.toFixed(1) + '" height="' + sbH + '" fill="var(--bad)"/>';
            s += '<rect x="' + (sbX + wKept + wResp).toFixed(1) + '" y="' + sbY + '" width="' + wEg.toFixed(1) + '" height="' + sbH + '" fill="var(--warn)"/>';
            s += '<rect x="' + (sbX + wKept + wResp + wEg).toFixed(1) + '" y="' + sbY + '" width="' + wUnc.toFixed(1) + '" height="' + sbH + '" fill="var(--muted)"/>';
            s += '<rect x="' + sbX + '" y="' + sbY + '" width="' + sbW + '" height="' + sbH + '" fill="none" stroke="var(--line-strong)" stroke-width="0.8"/>';
            s += '<text x="464" y="' + (ry + 32) + '" text-anchor="end" font-size="12" class="ec-muted">→ ' + s0.eff + "%</text>";
          } else {
            var tagTxt = s0.showThresh ? (collapsed ? t(T.viableNo) : t(T.viableYes)) : "—";
            var tagCls = collapsed ? "ec-bad-tx" : (s0.showThresh ? "ec-good-tx" : "ec-muted");
            s += '<text x="266" y="' + (ry + 32) + '" font-size="12" font-weight="700" class="' + tagCls + '">' + esc(tagTxt) + "</text>";
          }
          s += "</g>";
        }

        if (s0.showThresh && viableCount < 5) {
          var threshY = TOP_Y + (5 - viableCount) * ROW_H;
          var tt = t(T.threshTag);
          var tw = Math.min(234, Math.max(155, estWidth(tt, 6.8) + 18));
          s += '<line x1="12" y1="' + threshY + '" x2="470" y2="' + threshY + '" stroke="var(--bad)" stroke-width="2" stroke-dasharray="6 3"/>';
          s += '<rect x="16" y="' + (threshY - 10) + '" width="' + tw.toFixed(1) + '" height="20" rx="2" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1"/>';
          s += '<text x="' + (16 + tw / 2).toFixed(1) + '" y="' + (threshY + 4) + '" text-anchor="middle" font-size="11.5" font-weight="800" class="ec-bad-tx">' + esc(tt) + "</text>";
        }

        var scY = TOP_Y + 5 * ROW_H + 14;
        s += '<line x1="' + (CX - MAX_W / 2) + '" y1="' + scY + '" x2="' + (CX + MAX_W / 2) + '" y2="' + scY + '" stroke="var(--ink)" stroke-width="1.6"/>';
        [10000, 20000, 30000, 40000].forEach(function (val) {
          var half = (val / MAX_E) * MAX_W / 2;
          s += '<line x1="' + (CX - half).toFixed(1) + '" y1="' + (scY - 4) + '" x2="' + (CX - half).toFixed(1) + '" y2="' + (scY + 4) + '" stroke="var(--ink)" stroke-width="1.4"/>';
          s += '<line x1="' + (CX + half).toFixed(1) + '" y1="' + (scY - 4) + '" x2="' + (CX + half).toFixed(1) + '" y2="' + (scY + 4) + '" stroke="var(--ink)" stroke-width="1.4"/>';
        });
        var rW = (10000 / MAX_E) * MAX_W;
        var rY = scY + 18;
        s += '<line x1="' + (CX - rW / 2) + '" y1="' + rY + '" x2="' + (CX + rW / 2) + '" y2="' + rY + '" stroke="var(--theme-c)" stroke-width="3"/>';
        s += '<line x1="' + (CX - rW / 2) + '" y1="' + (rY - 5) + '" x2="' + (CX - rW / 2) + '" y2="' + (rY + 5) + '" stroke="var(--theme-c)" stroke-width="2"/>';
        s += '<line x1="' + (CX + rW / 2) + '" y1="' + (rY - 5) + '" x2="' + (CX + rW / 2) + '" y2="' + (rY + 5) + '" stroke="var(--theme-c)" stroke-width="2"/>';
        s += '<text x="' + CX + '" y="' + (rY + 16) + '" text-anchor="middle" font-size="13" font-weight="700">' + esc(t(T.t0ScaleRef)) + "</text>";

        s += '<text x="464" y="' + (rY + 14) + '" text-anchor="end" font-size="13.5" font-weight="800" class="' + (viableCount < 5 ? "ec-warn-tx" : "ec-good-tx") + '">' +
          esc(t(T.maxViable).replace("{n}", String(viableCount))) + "</text>";

        s += "</svg>";
        svgHost.innerHTML = s;

        var stepIdx = s0.stepIdx;
        var stpData = computeStepLoss(levels[stepIdx], s0.eff, stepIdx);
        var fromName = t(T.levels[stepIdx].short);
        var toName = t(T.levels[stepIdx + 1].short);
        var lostPct = 100 - s0.eff;

        var pKept = s0.eff;
        var pResp = (stpData.resp / stpData.input) * 100;
        var pEg = (stpData.eg / stpData.input) * 100;
        var pUnc = Math.max(0, 100 - pKept - pResp - pEg);

        var cardHtml = "";
        cardHtml += '<div class="ec-head-row">';
        cardHtml += '<h3 class="ec-title">' + esc(t(T.lossTitle).replace("{from}", fromName).replace("{to}", toName)) + "</h3>";
        cardHtml += '<span class="ec-badge c">' + esc(fmtNum(stpData.input) + " " + t(T.t0Unit)) + "</span>";
        cardHtml += "</div>";

        cardHtml += '<div class="ec-stack" aria-hidden="true">';
        cardHtml += '<i style="width:' + pKept.toFixed(1) + '%;background:var(--theme-c)"></i>';
        cardHtml += '<i style="width:' + pResp.toFixed(1) + '%;background:var(--bad)"></i>';
        cardHtml += '<i style="width:' + pEg.toFixed(1) + '%;background:var(--warn)"></i>';
        cardHtml += '<i style="width:' + pUnc.toFixed(1) + '%;background:var(--muted)"></i>';
        cardHtml += "</div>";

        function rowHtml(colorVar, label, val, pct) {
          return '<li class="ec-loss-item">' +
            '<div class="ec-loss-top">' +
              '<span class="ec-loss-lbl"><i class="ec-dot" style="background:' + colorVar + '"></i><span>' + esc(label) + "</span></span>" +
              '<span class="ec-val">' + esc(fmtNum(val)) + " (" + pct.toFixed(1) + "%)</span>" +
            "</div>" +
            '<div class="ec-bar-bg"><div class="ec-bar-fill" style="width:' + Math.max(1, pct).toFixed(1) + '%;background:' + colorVar + '"></div></div>' +
          "</li>";
        }

        cardHtml += '<ul class="ec-loss-list">';
        cardHtml += rowHtml("var(--theme-c)", t(T.keptLbl).replace("{p}", String(s0.eff)), stpData.kept, pKept);
        cardHtml += rowHtml("var(--bad)", t(T.lossResp), stpData.resp, pResp);
        cardHtml += rowHtml("var(--warn)", t(T.lossEg), stpData.eg, pEg);
        cardHtml += rowHtml("var(--muted)", t(T.lossUnc), stpData.unc, pUnc);
        cardHtml += "</ul>";
        cardHtml += '<p class="ec-sub">' + esc(t(T.lostTotalLbl).replace("{p}", String(lostPct)) + ": " + fmtNum(stpData.lost) + " " + t(T.t0Unit)) + "</p>";
        lossCard.innerHTML = cardHtml;

        if (viableCount <= 3) {
          collapseMsg.innerHTML = t(T.collapseNoteLow).replace("{n}", String(viableCount));
        } else if (viableCount === 4) {
          collapseMsg.innerHTML = t(T.collapseNote4).replace("{loss}", String(lostPct));
        } else {
          collapseMsg.innerHTML = t(T.collapseNote5);
        }
      }

      drawTab0();
    }

    /* ============================================================ TAB 1 */
    function buildTab1() {
      var subBar = makeEl("div", "ec-subtabs");
      subBar.setAttribute("role", "group");
      var bFlux = makeEl("button", "ec-btn", esc(t(T.modeFlux)));
      bFlux.type = "button";
      var bKeel = makeEl("button", "ec-btn", esc(t(T.modeKeel)));
      bKeel.type = "button";
      subBar.appendChild(bFlux);
      subBar.appendChild(bKeel);

      wl.insertBefore(subBar, stageCol);
      tabCleanups.push(function () {
        if (subBar.parentNode) subBar.parentNode.removeChild(subBar);
      });

      function setMode(m) {
        s1.mode = m;
        bFlux.setAttribute("aria-pressed", m === "flux" ? "true" : "false");
        bKeel.setAttribute("aria-pressed", m === "keeling" ? "true" : "false");
        stageCol.innerHTML = "";
        panelCol.innerHTML = "";
        if (m === "flux") buildFluxMode();
        else buildKeelMode();
      }

      bFlux.addEventListener("click", function () { setMode("flux"); });
      bKeel.addEventListener("click", function () { setMode("keeling"); });

      /* ---------- Tab 1 Mode A: Carbon Flux Balance & Sinks vs Sources ---------- */
      function buildFluxMode() {
        var svgHost = makeEl("div");
        stageCol.appendChild(svgHost);

        var leg = makeEl("ul", "wl-legend");
        leg.innerHTML =
          '<li><i style="background:var(--theme-c)"></i>' + esc(t(T.fLegUptake)) + "</li>" +
          '<li><i style="background:var(--warn)"></i>' + esc(t(T.fLegResp)) + "</li>" +
          '<li><i style="background:var(--bad)"></i>' + esc(t(T.fLegComb)) + "</li>";
        stageCol.appendChild(leg);

        var kpiGrid = makeEl("div", "ec-kpi-grid");
        kpiGrid.setAttribute("aria-live", "polite");
        panelCol.appendChild(kpiGrid);

        var ctl = makeEl("div", "ec-ctl");
        panelCol.appendChild(ctl);

        var slControls = {};
        function makeFluxSlider(key, labelText, min, max, step, val) {
          var id = "ec-f-" + key + "-" + Math.random().toString(36).slice(2, 6);
          var box = makeEl("div", "ec-sl");
          var lbl = makeEl("label");
          lbl.setAttribute("for", id);
          lbl.textContent = labelText;
          var out = makeEl("output");
          out.setAttribute("for", id);
          out.textContent = val.toFixed(1) + " Gt C yr⁻¹";
          var inp = document.createElement("input");
          inp.type = "range";
          inp.id = id;
          inp.min = String(min);
          inp.max = String(max);
          inp.step = String(step);
          inp.value = String(val);
          inp.setAttribute("aria-label", labelText);
          inp.addEventListener("input", function () {
            var v = Number(inp.value);
            s1[key] = v;
            out.textContent = v.toFixed(1) + " Gt C yr⁻¹";
            drawFlux();
          });
          box.appendChild(lbl);
          box.appendChild(out);
          box.appendChild(inp);
          ctl.appendChild(box);
          slControls[key] = { inp: inp, out: out };
        }

        makeFluxSlider("photo", t(T.slPhoto), 90, 150, 0.5, s1.photo);
        makeFluxSlider("resp", t(T.slResp), 90, 150, 0.5, s1.resp);
        makeFluxSlider("burn", t(T.slBurn), 0, 6, 0.5, s1.burn);
        makeFluxSlider("fossil", t(T.slFos), 0, 15, 0.5, s1.fossil);

        var preRow = makeEl("div", "ec-row");
        function presetBtn(label, vals) {
          var b = makeEl("button", "ec-btn ec-btn--sm", esc(label));
          b.type = "button";
          b.addEventListener("click", function () {
            for (var k in vals) {
              s1[k] = vals[k];
              slControls[k].inp.value = String(vals[k]);
              slControls[k].out.textContent = vals[k].toFixed(1) + " Gt C yr⁻¹";
            }
            drawFlux();
          });
          preRow.appendChild(b);
        }
        presetBtn(t(T.presetMod), { photo: 123, resp: 119, burn: 1.5, fossil: 10.0 });
        presetBtn(t(T.presetCut), { photo: 123, resp: 119, burn: 0.5, fossil: 0.0 });
        presetBtn(t(T.presetSrc), { photo: 112, resp: 121, burn: 4.5, fossil: 12.0 });
        ctl.appendChild(preRow);

        var msg = makeEl("p", "ec-msg");
        msg.setAttribute("aria-live", "polite");
        panelCol.appendChild(msg);

        var det = document.createElement("details");
        det.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><p>" + esc(t(T.fMore)) + "</p>";
        panelCol.appendChild(det);

        var exam = makeEl("div", "wl-exam", "<strong>" + esc(t(T.examLbl)) + ":</strong> " + esc(t(T.fExam)));
        panelCol.appendChild(exam);

        function arrowWidth(val, maxVal, minW, maxW) {
          if (val <= 0.01) return 1.5;
          return minW + (Math.min(val, maxVal) / maxVal) * (maxW - minW);
        }

        function drawArrow(x, y1, y2, w, colorVar, dashed) {
          var dir = y2 > y1 ? 1 : -1;
          var headH = Math.max(7, Math.min(13, w + 4));
          var headW = Math.max(5.5, w * 0.8 + 3);
          var lineEnd = y2 - dir * (headH - 1);
          var out = '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + lineEnd.toFixed(1) + '" stroke="' + colorVar + '" stroke-width="' + w.toFixed(1) + '" stroke-linecap="butt"' + (dashed ? ' stroke-dasharray="4 3"' : "") + "/>";
          out += '<polygon points="' + x + "," + y2 + " " + (x - headW).toFixed(1) + "," + (y2 - dir * headH).toFixed(1) + " " + (x + headW).toFixed(1) + "," + (y2 - dir * headH).toFixed(1) + '" fill="' + colorVar + '"/>';
          return out;
        }

        function pillLabel2(cx, cy, line1, line2, colorVar) {
          var w = Math.max(54, Math.max(estWidth(line1, 6.8), estWidth(line2, 6.8)) + 12);
          var h = 30;
          var xClamped = Math.max(w / 2 + 4, Math.min(480 - w / 2 - 4, cx));
          return '<g><rect x="' + (xClamped - w / 2).toFixed(1) + '" y="' + (cy - h / 2).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h + '" rx="3" fill="var(--surface)" stroke="' + colorVar + '" stroke-width="1.2"/>' +
            '<text x="' + xClamped.toFixed(1) + '" y="' + (cy - 2).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700">' + esc(line1) + "</text>" +
            '<text x="' + xClamped.toFixed(1) + '" y="' + (cy + 11).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="800">' + esc(line2) + "</text></g>";
        }

        function drawFlux() {
          if (dead) return;
          var oceanNet = 2.5;
          var terBalance = s1.photo - s1.resp - s1.burn;
          var atmNet = s1.resp + s1.burn + s1.fossil - s1.photo - oceanNet;
          var terClass = terBalance > 0.05 ? t(T.sinkTxt) : (terBalance < -0.05 ? t(T.sourceTxt) : t(T.balTxt));
          var terSvgClass = terBalance > 0.05 ? t(T.sinkBadge) : (terBalance < -0.05 ? t(T.sourceBadge) : t(T.balBadge));
          var terKind = terBalance > 0.05 ? "good" : (terBalance < -0.05 ? "bad" : "warn");
          var atmKind = atmNet > 0.05 ? "bad" : (atmNet < -0.05 ? "good" : "warn");
          var atmState = atmNet > 0.05 ? t(T.atmRise) : (atmNet < -0.05 ? t(T.atmFall) : t(T.atmEven));

          var s = '<svg viewBox="0 0 480 315" role="img" aria-label="' + esc(t(T.fluxAria)) + '">';

          /* Atmosphere pool */
          var atmFill = atmKind === "bad" ? "var(--bad-soft)" : (atmKind === "good" ? "var(--good-soft)" : "var(--surface-2)");
          var atmStroke = atmKind === "bad" ? "var(--bad)" : (atmKind === "good" ? "var(--good)" : "var(--line-strong)");
          s += '<rect x="24" y="10" width="432" height="54" rx="4" fill="' + atmFill + '" stroke="' + atmStroke + '" stroke-width="2"/>';
          s += '<text x="240" y="30" text-anchor="middle" font-size="14.5" font-weight="800">' + esc(t(T.poolAtm)) + "</text>";
          s += '<text x="240" y="51" text-anchor="middle" font-size="13.5" font-weight="800" class="' + (atmKind === "bad" ? "ec-bad-tx" : (atmKind === "good" ? "ec-good-tx" : "")) + '">' +
            esc(t(T.kpiAtmLbl) + ": " + fmtSigned(atmNet, "Gt C yr⁻¹") + " (" + atmState + ")") + "</text>";

          /* Terrestrial Biomass & Soil pool */
          var terFill = terKind === "good" ? "var(--theme-c-soft)" : (terKind === "bad" ? "var(--bad-soft)" : "var(--surface-2)");
          var terStroke = terKind === "good" ? "var(--theme-c)" : (terKind === "bad" ? "var(--bad)" : "var(--line-strong)");
          s += '<rect x="12" y="168" width="192" height="78" rx="4" fill="' + terFill + '" stroke="' + terStroke + '" stroke-width="2"/>';
          s += '<text x="108" y="188" text-anchor="middle" font-size="13.5" font-weight="800">' + esc(t(T.poolTer)) + "</text>";
          s += '<text x="108" y="205" text-anchor="middle" font-size="11.5" class="ec-ink2">' + esc(t(T.poolTerSub)) + "</text>";
          s += '<rect x="18" y="214" width="180" height="23" rx="3" fill="var(--surface)" stroke="' + terStroke + '" stroke-width="1"/>';
          s += '<text x="108" y="230" text-anchor="middle" font-size="12" font-weight="800" class="' + (terKind === "good" ? "ec-good-tx" : (terKind === "bad" ? "ec-bad-tx" : "")) + '">' +
            esc(terSvgClass + " (" + fmtSigned(terBalance) + ")") + "</text>";

          /* Peat & Fossil Fuels pool */
          s += '<rect x="12" y="270" width="272" height="38" rx="4" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="2"/>';
          s += '<text x="148" y="287" text-anchor="middle" font-size="13" font-weight="800">' + esc(t(T.poolFos)) + "</text>";
          s += '<text x="148" y="302" text-anchor="middle" font-size="11.5" class="ec-muted">' + esc(t(T.poolFosSub)) + "</text>";

          /* Oceans pool */
          s += '<rect x="306" y="168" width="162" height="106" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>';
          s += '<text x="387" y="198" text-anchor="middle" font-size="14" font-weight="800">' + esc(t(T.poolOc)) + "</text>";
          s += '<text x="387" y="218" text-anchor="middle" font-size="11.5" class="ec-ink2">' + esc(t(T.poolOcSub)) + "</text>";
          s += '<rect x="316" y="234" width="142" height="26" rx="3" fill="var(--surface)" stroke="var(--accent)" stroke-width="1"/>';
          s += '<text x="387" y="251" text-anchor="middle" font-size="11.5" font-weight="800">' + esc(t(T.arrOcNet)) + "</text>";

          /* Dynamic Arrows */
          var wPhoto = arrowWidth(s1.photo, 150, 3, 12);
          var wResp = arrowWidth(s1.resp, 150, 3, 12);
          var wBurn = arrowWidth(s1.burn, 15, 2, 10);
          var wFos = arrowWidth(s1.fossil, 15, 2, 11);

          /* 1. Photosynthesis (Atm -> Ter, x = 54) */
          s += drawArrow(54, 64, 168, wPhoto, "var(--theme-c)", false);
          s += pillLabel2(54, 88, t(T.arrPhoto), s1.photo.toFixed(1), "var(--theme-c)");

          /* 2. Respiration (Ter -> Atm, x = 116) */
          s += drawArrow(116, 168, 64, wResp, "var(--warn)", false);
          s += pillLabel2(116, 134, t(T.arrResp), s1.resp.toFixed(1), "var(--warn)");

          /* 3. Deforestation / burning (Ter -> Atm, x = 178) */
          s += drawArrow(178, 168, 64, wBurn, "var(--bad)", s1.burn <= 0.01);
          s += pillLabel2(178, 88, t(T.arrBurn), s1.burn.toFixed(1), "var(--bad)");

          /* 4. Fossil fuel combustion (Peat/Fossil -> Atm, x = 254, open corridor 204..306) */
          s += drawArrow(254, 270, 64, wFos, "var(--bad)", s1.fossil <= 0.01);
          s += pillLabel2(254, 204, t(T.arrFos), s1.fossil.toFixed(1), "var(--bad)");

          /* 5. Fossilisation (Ter -> Peat/Fossil, x = 70) */
          s += drawArrow(70, 246, 270, 1.5, "var(--muted)", true);
          s += '<text x="78" y="261" font-size="11" class="ec-muted">' + esc(t(T.arrFossilise)) + "</text>";

          /* 6. Ocean bidirectional (x = 344 down, x = 424 up) */
          s += drawArrow(344, 64, 168, 7.5, "var(--accent)", false);
          s += pillLabel2(344, 88, t(T.arrOcIn), "92.5", "var(--accent)");
          s += drawArrow(424, 168, 64, 7.2, "var(--warn)", false);
          s += pillLabel2(424, 134, t(T.arrOcOut), "90.0", "var(--warn)");

          s += "</svg>";
          svgHost.innerHTML = s;

          kpiGrid.innerHTML =
            '<div class="ec-kpi ec-kpi--' + atmKind + '">' +
              '<span class="ec-kpi-k">' + esc(t(T.kpiAtmLbl)) + "</span>" +
              '<span class="ec-kpi-v">' + esc(fmtSigned(atmNet, "Gt C yr⁻¹")) + " · " + esc(atmState) + "</span>" +
            "</div>" +
            '<div class="ec-kpi ec-kpi--' + terKind + '">' +
              '<span class="ec-kpi-k">' + esc(t(T.kpiTerLbl)) + "</span>" +
              '<span class="ec-kpi-v">' + esc(terClass + " (" + fmtSigned(terBalance) + ")") + "</span>" +
            "</div>";

          msg.innerHTML = t(T.fluxMsg)
            .replace("{ter}", fmtSigned(terBalance, "Gt C yr⁻¹"))
            .replace("{cls}", esc(terClass))
            .replace("{r}", s1.resp.toFixed(1))
            .replace("{d}", s1.burn.toFixed(1))
            .replace("{f}", s1.fossil.toFixed(1))
            .replace("{p}", s1.photo.toFixed(1))
            .replace("{atm}", esc(fmtSigned(atmNet, "Gt C yr⁻¹")));
        }

        drawFlux();
      }

      /* ---------- Tab 1 Mode B: Keeling Curve Explorer ---------- */
      function buildKeelMode() {
        var svgHost = makeEl("div");
        stageCol.appendChild(svgHost);

        var leg = makeEl("ul", "wl-legend");
        leg.innerHTML =
          '<li><i style="background:var(--accent)"></i>' + esc(t(T.kLegCurve)) + "</li>" +
          '<li><i style="background:var(--ink-2)"></i>' + esc(t(T.kLegTrend)) + "</li>" +
          '<li><i style="background:var(--theme-c-soft);border-color:var(--theme-c)"></i>' + esc(t(T.kLegDip)) + "</li>" +
          '<li><i style="background:var(--warn-soft);border-color:var(--warn)"></i>' + esc(t(T.kLegRise)) + "</li>";
        stageCol.appendChild(leg);

        var ctl = makeEl("div", "ec-ctl");
        panelCol.appendChild(ctl);

        var topRow = makeEl("div", "ec-row");
        var zoomBtn = makeEl("button", "ec-btn", esc(s1.zoom ? t(T.zoomBtnOff) : t(T.zoomBtnOn)));
        zoomBtn.type = "button";
        zoomBtn.style.flex = "1 1 12rem";
        zoomBtn.setAttribute("aria-pressed", s1.zoom ? "true" : "false");
        zoomBtn.addEventListener("click", function () {
          s1.zoom = !s1.zoom;
          zoomBtn.textContent = s1.zoom ? t(T.zoomBtnOff) : t(T.zoomBtnOn);
          zoomBtn.setAttribute("aria-pressed", s1.zoom ? "true" : "false");
          drawKeel();
        });

        var trendBtn = makeEl("button", "ec-btn ec-btn--sm", esc(t(T.trendBtn)));
        trendBtn.type = "button";
        trendBtn.setAttribute("aria-pressed", s1.showTrend ? "true" : "false");
        trendBtn.addEventListener("click", function () {
          s1.showTrend = !s1.showTrend;
          trendBtn.setAttribute("aria-pressed", s1.showTrend ? "true" : "false");
          drawKeel();
        });

        topRow.appendChild(zoomBtn);
        topRow.appendChild(trendBtn);
        ctl.appendChild(topRow);

        var seaRow = makeEl("div", "ec-steps");
        seaRow.style.gridTemplateColumns = "repeat(3,minmax(0,1fr))";
        var seaBtns = [
          { id: "both", lbl: T.seasonAll },
          { id: "dip", lbl: T.seasonDip },
          { id: "rise", lbl: T.seasonRise }
        ].map(function (item) {
          var b = makeEl("button", "ec-btn ec-btn--sm", esc(t(item.lbl)));
          b.type = "button";
          b.setAttribute("aria-pressed", s1.seasonHl === item.id ? "true" : "false");
          b.addEventListener("click", function () {
            s1.seasonHl = item.id;
            if (!s1.zoom && item.id !== "both") {
              s1.zoom = true;
              zoomBtn.textContent = t(T.zoomBtnOff);
              zoomBtn.setAttribute("aria-pressed", "true");
            }
            drawKeel();
          });
          seaRow.appendChild(b);
          return { id: item.id, btn: b };
        });
        ctl.appendChild(seaRow);

        var kpiGrid = makeEl("div", "ec-kpi-grid");
        kpiGrid.innerHTML =
          '<div class="ec-kpi">' +
            '<span class="ec-kpi-k">' + esc(t(T.kKpi1958)) + "</span>" +
            '<span class="ec-kpi-v">' + esc(t(T.kKpi1958Val)) + "</span>" +
          "</div>" +
          '<div class="ec-kpi">' +
            '<span class="ec-kpi-k">' + esc(t(T.kKpiSwing)) + "</span>" +
            '<span class="ec-kpi-v">' + esc(t(T.kKpiSwingVal)) + "</span>" +
          "</div>";
        panelCol.appendChild(kpiGrid);

        var msg = makeEl("p", "ec-msg");
        msg.setAttribute("aria-live", "polite");
        panelCol.appendChild(msg);

        var det = document.createElement("details");
        det.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><p>" + esc(t(T.kMore)) + "</p>";
        panelCol.appendChild(det);

        var exam = makeEl("div", "wl-exam", "<strong>" + esc(t(T.examLbl)) + ":</strong> " + esc(t(T.kExam)));
        panelCol.appendChild(exam);

        function drawKeel() {
          if (dead) return;
          seaRow.hidden = !s1.zoom;
          seaBtns.forEach(function (it) {
            it.btn.setAttribute("aria-pressed", s1.seasonHl === it.id ? "true" : "false");
          });

          var X0 = 56, X1 = 454, Y0 = 24, Y1 = 262;
          var W = X1 - X0, H = Y1 - Y0;
          var yrMin = s1.zoom ? 2023.0 : 1958.0;
          var yrMax = 2025.0;
          var yMin = s1.zoom ? 416 : 310;
          var yMax = s1.zoom ? 432 : 440;

          function px(yr) { return X0 + ((yr - yrMin) / (yrMax - yrMin)) * W; }
          function py(ppm) { return Y1 - ((ppm - yMin) / (yMax - yMin)) * H; }

          var s = '<svg viewBox="0 0 480 308" role="img" aria-label="' + esc(t(s1.zoom ? T.keelAriaZoom : T.keelAriaFull)) + '">';
          s += '<rect x="' + X0 + '" y="' + Y0 + '" width="' + W + '" height="' + H + '" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1"/>';

          if (s1.zoom) {
            var bands = [
              { a: 2023.0, b: 2023.35, kind: "rise" },
              { a: 2023.35, b: 2023.73, kind: "dip" },
              { a: 2023.73, b: 2024.35, kind: "rise" },
              { a: 2024.35, b: 2024.73, kind: "dip" },
              { a: 2024.73, b: 2025.0, kind: "rise" }
            ];
            bands.forEach(function (bd) {
              var bx = px(bd.a), bw = px(bd.b) - bx;
              var active = s1.seasonHl === "both" || s1.seasonHl === bd.kind;
              var fillC = bd.kind === "dip" ? "var(--theme-c-soft)" : "var(--warn-soft)";
              s += '<rect x="' + bx.toFixed(1) + '" y="' + Y0 + '" width="' + bw.toFixed(1) + '" height="' + H + '" fill="' + fillC + '" fill-opacity="' + (active ? "0.9" : "0.22") + '"/>';
            });
          } else {
            var zx = px(2023.0), zw = px(2025.0) - zx;
            s += '<rect x="' + zx.toFixed(1) + '" y="' + Y0 + '" width="' + zw.toFixed(1) + '" height="' + H + '" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="3 2"/>';
            s += '<text x="' + (zx - 6).toFixed(1) + '" y="' + (Y0 + 16) + '" text-anchor="end" font-size="11.5" font-weight="800" style="fill:var(--accent-ink)">' + esc(t(T.kZoomTag)) + "</text>";
          }

          var yTicks = s1.zoom ? [416, 420, 424, 428, 432] : [320, 340, 360, 380, 400, 420, 440];
          yTicks.forEach(function (val) {
            var y = py(val);
            s += '<line x1="' + X0 + '" y1="' + y.toFixed(1) + '" x2="' + X1 + '" y2="' + y.toFixed(1) + '" stroke="var(--line)" stroke-width="1"/>';
            s += '<text x="' + (X0 - 6) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="12.5" class="ec-ink2">' + val + "</text>";
          });

          if (!s1.zoom) {
            [1960, 1970, 1980, 1990, 2000, 2010, 2020].forEach(function (yr) {
              var x = px(yr);
              s += '<line x1="' + x.toFixed(1) + '" y1="' + Y1 + '" x2="' + x.toFixed(1) + '" y2="' + (Y1 + 5) + '" stroke="var(--ink)" stroke-width="1.2"/>';
              s += '<text x="' + x.toFixed(1) + '" y="' + (Y1 + 19) + '" text-anchor="middle" font-size="12.5" class="ec-ink2">' + yr + "</text>";
            });
          } else {
            var zTicks = [
              { y: 2023.0, l: "Jan '23" }, { y: 2023.35, l: "May '23" }, { y: 2023.73, l: "Sep '23" },
              { y: 2024.0, l: "Jan '24" }, { y: 2024.35, l: "May '24" }, { y: 2024.73, l: "Sep '24" },
              { y: 2025.0, l: "Jan '25" }
            ];
            zTicks.forEach(function (tk) {
              var x = px(tk.y);
              s += '<line x1="' + x.toFixed(1) + '" y1="' + Y0 + '" x2="' + x.toFixed(1) + '" y2="' + (Y1 + 5) + '" stroke="var(--line)" stroke-width="1" stroke-dasharray="2 3"/>';
              s += '<text x="' + x.toFixed(1) + '" y="' + (Y1 + 19) + '" text-anchor="middle" font-size="11.5" class="ec-ink2">' + tk.l + "</text>";
            });
          }

          s += '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X0 + '" y2="' + Y1 + '" stroke="var(--ink)" stroke-width="1.8"/>';
          s += '<line x1="' + X0 + '" y1="' + Y1 + '" x2="' + X1 + '" y2="' + Y1 + '" stroke="var(--ink)" stroke-width="1.8"/>';

          var ptsCurve = [];
          var ptsTrend = [];
          var steps = s1.zoom ? 120 : 402;
          for (var i = 0; i <= steps; i++) {
            var yr = yrMin + (yrMax - yrMin) * (i / steps);
            ptsCurve.push(px(yr).toFixed(1) + "," + py(keelValue(yr)).toFixed(1));
            ptsTrend.push(px(yr).toFixed(1) + "," + py(keelTrend(yr)).toFixed(1));
          }

          if (s1.showTrend) {
            s += '<polyline fill="none" stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="6 4" points="' + ptsTrend.join(" ") + '"/>';
          }
          s += '<polyline fill="none" stroke="var(--accent)" stroke-width="' + (s1.zoom ? "3" : "2") + '" stroke-linejoin="round" points="' + ptsCurve.join(" ") + '"/>';

          if (s1.zoom) {
            var pMay23 = keelValue(2023.35), pSep23 = keelValue(2023.73), pMay24 = keelValue(2024.35), pSep24 = keelValue(2024.73);
            [[2023.35, pMay23, "var(--warn)"], [2023.73, pSep23, "var(--theme-c)"], [2024.35, pMay24, "var(--warn)"], [2024.73, pSep24, "var(--theme-c)"]].forEach(function (pt) {
              s += '<circle cx="' + px(pt[0]).toFixed(1) + '" cy="' + py(pt[1]).toFixed(1) + '" r="4.5" fill="' + pt[2] + '" stroke="var(--surface)" stroke-width="1.5"/>';
            });
            s += '<text x="' + px(2023.54).toFixed(1) + '" y="' + (Y0 + 18) + '" text-anchor="middle" font-size="11.5" font-weight="800" class="ec-good-tx">' + esc(t(T.kDipAnnot)) + "</text>";
            s += '<text x="' + px(2024.04).toFixed(1) + '" y="' + (Y0 + 36) + '" text-anchor="middle" font-size="11.5" font-weight="800" class="ec-warn-tx">' + esc(t(T.kRiseAnnot)) + "</text>";
            if (s1.showTrend) {
              s += '<text x="' + (X1 - 6) + '" y="' + (Y1 - 12) + '" text-anchor="end" font-size="11.5" font-weight="800" class="ec-ink2">' + esc(t(T.kNetAnnot)) + "</text>";
            }
          } else {
            s += '<circle cx="' + px(1958).toFixed(1) + '" cy="' + py(315.3).toFixed(1) + '" r="4" fill="var(--accent)"/>';
            s += '<circle cx="' + px(2025).toFixed(1) + '" cy="' + py(427.0).toFixed(1) + '" r="4" fill="var(--accent)"/>';
            s += '<text x="' + (px(1958) + 8).toFixed(1) + '" y="' + (py(315.3) - 10).toFixed(1) + '" font-size="12" font-weight="800">315 ppm</text>';
            s += '<text x="' + (px(2025) - 6).toFixed(1) + '" y="' + (py(427.0) - 12).toFixed(1) + '" text-anchor="end" font-size="12" font-weight="800">427 ppm</text>';
          }

          s += '<text x="' + ((X0 + X1) / 2) + '" y="299" text-anchor="middle" font-size="13" font-weight="700">' + esc(t(s1.zoom ? T.kZoomLbl : T.kYearLbl)) + "</text>";
          s += '<text x="16" y="' + ((Y0 + Y1) / 2) + '" text-anchor="middle" font-size="13" font-weight="700" transform="rotate(-90 16 ' + ((Y0 + Y1) / 2) + ')">' + esc(t(T.kYAxis)) + "</text>";

          s += "</svg>";
          svgHost.innerHTML = s;

          if (!s1.zoom) msg.innerHTML = t(T.kMsgFull);
          else if (s1.seasonHl === "dip") msg.innerHTML = t(T.kMsgDip);
          else if (s1.seasonHl === "rise") msg.innerHTML = t(T.kMsgRise);
          else msg.innerHTML = t(T.kMsgZoomBoth);
        }

        drawKeel();
      }

      setMode(s1.mode);
    }

    selectTab(activeTab);

    return function cleanup() {
      dead = true;
      clearTabContent();
      tabBar.removeEventListener("click", onTabClick);
      tabBar.removeEventListener("keydown", onTabKey);
    };
  }

  IB.registerWidget("energy-carbon", {
    title: L(
      "Energy pyramids & carbon cycle",
      "エネルギーピラミッドと炭素循環",
      "能量金字塔與碳循環",
      "에너지 피라미드와 탄소 순환"
    ),
    mount: mount
  });
})();
