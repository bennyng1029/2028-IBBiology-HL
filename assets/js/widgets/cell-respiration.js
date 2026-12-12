/* Widget: cell-respiration — IB Biology C1.2 (Cell respiration).
   Tab 0 (SL): C1.2.5–C1.2.6 Virtual Respirometer Lab & Aerobic vs Human Anaerobic comparison.
   Tab 1 (AHL): C1.2.13–C1.2.16 Mitochondrial Electron Transport Chain (ETC) & Chemiosmosis.
   Supports ctx.options.tab (0 | 1), ArrowLeft/ArrowRight tab switching, IntersectionObserver pause,
   prefers-reduced-motion, and 4 languages (en / ja / zh-HK / ko). */
(function () {
  "use strict";

  var STYLE_ID = "w-cell-respiration-css";
  var NS = "http://www.w3.org/2000/svg";

  function L(en, ja, zh, ko) {
    return { en: en, ja: ja, zh: zh, ko: ko };
  }

  var CSS = [
    ".w-cell-respiration{color:var(--ink);font-size:.94rem;line-height:1.45;min-width:0}",
    ".w-cell-respiration *{box-sizing:border-box}",
    ".w-cell-respiration [hidden]{display:none!important}",
    ".w-cell-respiration .wl-tabs button,.w-cell-respiration .wl-tabs [role=tab]{min-height:40px;display:inline-flex;align-items:center;gap:.4rem}",
    ".w-cell-respiration .cr-ahl{display:inline-block;font-size:.68rem;font-weight:800;letter-spacing:.05em;text-transform:uppercase;padding:.08rem .4rem;border-radius:var(--radius);background:var(--ahl-soft);color:var(--ahl);border:1px solid var(--ahl);line-height:1.3}",
    ".w-cell-respiration .wl-stage{border-radius:var(--radius);padding:.4rem}",
    ".w-cell-respiration .wl-stage svg{display:block;width:100%;height:auto;max-height:var(--stage-max)}",
    ".w-cell-respiration .wl-stage svg text{fill:var(--ink);font-family:inherit}",
    ".w-cell-respiration .wl-legend{margin:.35rem 0 0;padding:.2rem .25rem 0;gap:.3rem .85rem}",
    ".w-cell-respiration .cr-sw{display:inline-block;width:.75rem;height:.75rem;border-radius:var(--radius);border:1px solid var(--line-strong);flex:none}",
    ".w-cell-respiration .cr-sw--round{border-radius:50%}",
    ".w-cell-respiration .wl-panel{gap:.5rem}",
    ".w-cell-respiration .cr-row{display:flex;flex-wrap:wrap;gap:.35rem;align-items:stretch}",
    ".w-cell-respiration .cr-btn{font:inherit;font-size:.84rem;font-weight:700;min-height:40px;min-width:40px;padding:.35rem .65rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;line-height:1.2;display:inline-flex;align-items:center;justify-content:center;gap:.3rem;flex:1 1 auto;text-align:center}",
    ".w-cell-respiration .cr-btn:hover:not(:disabled){border-color:var(--accent);background:var(--surface-2)}",
    ".w-cell-respiration .cr-btn[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-cell-respiration .cr-btn--warn[aria-pressed=false]{background:var(--warn-soft);border-color:var(--warn);color:var(--warn)}",
    ".w-cell-respiration .cr-btn--good[aria-pressed=true]{background:var(--theme-c);border-color:var(--theme-c);color:var(--surface)}",
    ".w-cell-respiration .cr-btn:disabled{opacity:.45;cursor:not-allowed}",
    ".w-cell-respiration .cr-btn:focus-visible,.w-cell-respiration .wl-tabs button:focus-visible,.w-cell-respiration input:focus-visible,.w-cell-respiration summary:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
    ".w-cell-respiration .cr-sliders{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.45rem}",
    ".w-cell-respiration .cr-sl{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:.35rem .5rem;min-width:0}",
    ".w-cell-respiration .cr-sl label{display:flex;justify-content:space-between;align-items:baseline;gap:.3rem;font-size:.8rem;font-weight:700;color:var(--ink-2);line-height:1.25}",
    ".w-cell-respiration .cr-sl strong{color:var(--accent-ink);font-variant-numeric:tabular-nums;white-space:nowrap}",
    ".w-cell-respiration .cr-sl input[type=range]{width:100%;min-height:40px;margin:.1rem 0 0;accent-color:var(--accent);cursor:pointer}",
    ".w-cell-respiration .cr-reads{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.35rem}",
    ".w-cell-respiration .cr-card{background:var(--surface);border:1px solid var(--line-strong);border-radius:var(--radius);padding:.35rem .45rem;min-width:0}",
    ".w-cell-respiration .cr-card__k{display:block;font-size:.72rem;color:var(--muted);line-height:1.2;margin-bottom:.15rem}",
    ".w-cell-respiration .cr-card__v{display:block;font-size:.9rem;font-weight:800;font-variant-numeric:tabular-nums;color:var(--ink);line-height:1.25;overflow-wrap:anywhere}",
    ".w-cell-respiration .cr-card__u{display:block;font-size:.7rem;font-weight:600;color:var(--muted);line-height:1.15}",
    ".w-cell-respiration .cr-card.is-good{background:var(--good-soft);border-color:var(--good)}",
    ".w-cell-respiration .cr-card.is-good .cr-card__v{color:var(--good)}",
    ".w-cell-respiration .cr-card.is-bad{background:var(--bad-soft);border-color:var(--bad)}",
    ".w-cell-respiration .cr-card.is-bad .cr-card__v{color:var(--bad)}",
    ".w-cell-respiration .cr-card.is-warn{background:var(--warn-soft);border-color:var(--warn)}",
    ".w-cell-respiration .cr-card.is-warn .cr-card__v{color:var(--warn)}",
    ".w-cell-respiration .cr-gauges{display:grid;gap:.35rem}",
    ".w-cell-respiration .cr-gauge{background:var(--surface);border:1px solid var(--line-strong);border-radius:var(--radius);padding:.35rem .55rem}",
    ".w-cell-respiration .cr-gauge__head{display:flex;justify-content:space-between;align-items:baseline;gap:.4rem;font-size:.8rem;font-weight:700;margin-bottom:.22rem}",
    ".w-cell-respiration .cr-gauge__val{font-variant-numeric:tabular-nums;color:var(--accent-ink);text-align:right}",
    ".w-cell-respiration .cr-bar{height:8px;border-radius:var(--radius);background:var(--surface-2);border:1px solid var(--line);overflow:hidden}",
    ".w-cell-respiration .cr-bar__fill{display:block;height:100%;background:var(--accent);transition:width .25s ease}",
    ".w-cell-respiration .cr-bar__fill.is-good{background:var(--theme-c)}",
    ".w-cell-respiration .cr-bar__fill.is-bad{background:var(--bad)}",
    ".w-cell-respiration .cr-bar__fill.is-warn{background:var(--warn)}",
    ".w-cell-respiration .cr-bar__fill.is-ahl{background:var(--ahl)}",
    ".w-cell-respiration .cr-msg{background:var(--surface-2);border-left:4px solid var(--accent);border-radius:var(--radius);padding:.45rem .65rem;font-size:.86rem;line-height:1.42;color:var(--ink)}",
    ".w-cell-respiration .cr-msg.is-warn{background:var(--warn-soft);border-left-color:var(--warn)}",
    ".w-cell-respiration .cr-msg.is-bad{background:var(--bad-soft);border-left-color:var(--bad)}",
    ".w-cell-respiration .cr-msg.is-good{background:var(--good-soft);border-left-color:var(--good)}",
    ".w-cell-respiration .wl-exam{margin:0;border-radius:var(--radius);font-size:.83rem;line-height:1.42}",
    ".w-cell-respiration .cr-span{grid-column:1 / -1;min-width:0}",
    ".w-cell-respiration details{border:1px solid var(--line-strong);border-radius:var(--radius);background:var(--surface);font-size:.86rem}",
    ".w-cell-respiration details>summary{cursor:pointer;font-weight:700;min-height:40px;padding:.4rem .65rem;display:flex;align-items:center;gap:.4rem;color:var(--accent-ink);list-style:none}",
    ".w-cell-respiration details>summary::-webkit-details-marker{display:none}",
    ".w-cell-respiration details>summary::before{content:'▸';display:inline-block;font-size:.8em;transition:transform .15s}",
    ".w-cell-respiration details[open]>summary::before{transform:rotate(90deg)}",
    ".w-cell-respiration details[open]>summary{border-bottom:1px solid var(--line)}",
    ".w-cell-respiration .cr-det-body{padding:.55rem .65rem;display:grid;gap:.45rem}",
    ".w-cell-respiration .cr-comp-table{width:100%;border-collapse:collapse;font-size:.82rem;table-layout:fixed}",
    ".w-cell-respiration .cr-comp-table th,.w-cell-respiration .cr-comp-table td{border:1px solid var(--line);padding:.35rem .45rem;text-align:left;vertical-align:top;overflow-wrap:break-word}",
    ".w-cell-respiration .cr-comp-table th{background:var(--surface-2);color:var(--ink);font-weight:700}",
    ".w-cell-respiration .cr-comp-table th.is-aer{background:var(--theme-c-soft);color:var(--theme-c)}",
    ".w-cell-respiration .cr-comp-table th.is-ana{background:var(--warn-soft);color:var(--warn)}",
    ".w-cell-respiration .cr-note{margin:0;font-size:.8rem;color:var(--muted);line-height:1.4}",
    "@media (max-width:639px){.w-cell-respiration .cr-sliders{grid-template-columns:1fr}.w-cell-respiration .cr-reads{grid-template-columns:1fr 1fr 1fr;gap:.25rem}.w-cell-respiration .cr-card{padding:.3rem .35rem}.w-cell-respiration .cr-card__v{font-size:.82rem}.w-cell-respiration .cr-btn{font-size:.8rem;padding:.3rem .45rem}.w-cell-respiration .cr-comp-table{font-size:.76rem}}",
    "@media (prefers-reduced-motion:reduce){.w-cell-respiration *{transition:none!important;animation:none!important}}"
  ].join("\n");

  function ensureCss() {
    if (document.getElementById(STYLE_ID)) return;
    var st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function fill(node, attrs, kids) {
    if (attrs) {
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue;
        var v = attrs[k];
        if (v == null || v === false) continue;
        if (k === "class") node.setAttribute("class", String(v));
        else if (k === "text") node.textContent = v;
        else if (k === "html") node.innerHTML = v;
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

  function el(tag, attrs, kids) { return fill(document.createElement(tag), attrs, kids); }
  function sv(tag, attrs, kids) { return fill(document.createElementNS(NS, tag), attrs, kids); }
  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function f1(x) { return Math.round(x * 10) / 10; }
  function f2(x) { return Math.round(x * 100) / 100; }
  function reduced() {
    try { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
    catch (e) { return false; }
  }

  /* ---------- 4-language dictionary (en, ja, zh HK Traditional, ko) ---------- */
  var T = {
    tablist: L("Cell respiration simulations", "細胞呼吸のシミュレーション", "細胞呼吸模擬實驗", "세포 호흡 시뮬레이션"),
    tab0: L("Respirometer (SL)", "呼吸計 (SL)", "呼吸測定計 (SL)", "호흡 측정계 (SL)"),
    tab1: L("ETC & Chemiosmosis", "電子伝達系と化学浸透", "電子傳遞鏈與化學滲透", "전자 전달계와 화학 삼투"),
    ahl: L("AHL", "AHL", "AHL", "AHL"),

    orgSeeds: L("Germinating seeds", "発芽中の種子", "萌發中的種子", "발아 중인 종자"),
    orgWoodlice: L("Woodlice", "ワラジムシ", "潮蟲", "쥐며느리"),
    orgBeads: L("Glass beads only", "ガラスビーズのみ", "僅玻璃珠", "유리구슬만"),
    tempLbl: L("Temperature", "温度", "溫度", "온도"),
    massLbl: L("Mass", "質量", "質量", "질량"),
    kohOn: L("CO₂ absorber (KOH): ON", "CO₂吸収剤 (KOH)：ON", "CO₂ 吸收劑（鹼石灰／氫氧化鉀）：開", "CO₂ 흡수제(KOH): 켜짐"),
    kohOff: L("CO₂ absorber (KOH): OFF", "CO₂吸収剤 (KOH)：OFF", "CO₂ 吸收劑（鹼石灰／氫氧化鉀）：關", "CO₂ 흡수제(KOH): 꺼짐"),
    play: L("Run", "開始", "運行", "실행"),
    pause: L("Pause", "一時停止", "暫停", "일시 정지"),
    step: L("Step +1 min", "+1分進める", "步進 +1 分鐘", "+1분 단계"),
    reset: L("Reset", "リセット", "重設", "초기화"),

    aria0: L("Virtual U-tube respirometer comparing living organisms in Tube A with glass beads in Control Tube B", "試験管Aの生物と対照試験管Bのガラスビーズを比較する仮想U字管呼吸計", "虛擬 U 形管呼吸測定計，比較實驗管 A 內的生物與對照管 B 內的玻璃珠", "실험관 A의 생물과 대조관 B의 유리구슬을 비교하는 가상 U자관 호흡 측정계"),
    tubeA: L("Tube A", "試験管 A", "實驗管 A", "시험관 A"),
    tubeB: L("Tube B (control)", "試験管 B（対照）", "對照管 B", "대조관 B"),
    waterBath: L("Water bath", "恒温水槽", "恆溫水浴", "항온 수조"),
    wireGauze: L("Wire gauze", "金網", "金屬絲網", "철망"),
    kohTray: L("KOH / soda lime", "ソーダ石灰 / KOH", "鹼石灰／氫氧化鉀", "소다 석회 / KOH"),
    noKohTray: L("No KOH", "KOH なし", "無鹼石灰／KOH", "KOH 없음"),
    resetTap: L("Reset tap", "リセット栓", "重設活塞", "초기화 밸브"),
    beadsShort: L("Glass beads", "ガラスビーズ", "玻璃珠", "유리구슬"),
    seedsShort: L("Seeds", "発芽種子", "萌發種子", "발아 종자"),
    woodliceShort: L("Woodlice", "ワラジムシ", "潮蟲", "쥐며느리"),
    pulledTowardA: L("← toward Tube A", "← A側へ移動", "← 移向管 A", "← A관 쪽으로"),
    noNetShift: L("= no net change", "= 正味変化なし", "= 無淨體積變化", "= 알짜 변화 없음"),

    rTime: L("Elapsed time", "経過時間", "經過時間", "경과 시간"),
    rShift: L("Meniscus shift", "液面の移動", "液面移動", "메니스커스 이동"),
    rRate: L("Measured O₂ rate", "測定O₂消費速度", "量度 O₂ 消耗速率", "측정된 O₂ 소비율"),
    unitMin: L("min", "分", "分鐘", "분"),
    unitMm: L("mm", "mm", "mm", "mm"),
    unitRate: L("mm³ min⁻¹ g⁻¹", "mm³ min⁻¹ g⁻¹", "mm³ min⁻¹ g⁻¹", "mm³ min⁻¹ g⁻¹"),
    legO2: L("O₂ molecule", "O₂ 分子", "O₂ 分子", "O₂ 분자"),
    legCo2: L("CO₂ molecule", "CO₂ 分子", "CO₂ 分子", "CO₂ 분자"),
    legFluid: L("Manometer fluid", "マノメーター液", "壓力計有色液體", "압력계 액체"),
    legKoh: L("KOH / soda lime", "ソーダ石灰 / KOH", "鹼石灰／氫氧化鉀", "소다 석회 / KOH"),

    msgBeads: L("<b>Control (glass beads):</b> Non-living beads do not respire. O₂ is neither consumed nor CO₂ produced, so the meniscus stays at 0.0 mm across temperatures.", "<b>対照（ガラスビーズ）:</b> 生物ではないため呼吸しません。O₂消費もCO₂放出もなく、温度を変えても液面は0.0 mmのままです。", "<b>對照組（玻璃珠）：</b>無生命的玻璃珠不進行呼吸作用，既不消耗 O₂ 也不釋出 CO₂，因此液面維持在 0.0 mm。", "<b>대조군(유리구슬):</b> 무생물인 유리구슬은 호흡하지 않는다. O₂ 소비도 CO₂ 방출도 없으므로 온도가 변해도 액면은 0.0 mm에 머문다."),
    msgKohOff: L("<b>KOH OFF (RQ ≈ 1):</b> Aerobic respiration still uses O₂, but releases an equal volume of CO₂ (O₂ in = CO₂ out). Net gas volume barely changes, so the meniscus does not move!", "<b>KOH OFF (RQ ≈ 1):</b> 好気呼吸でO₂が使われても、同体積のCO₂が放出されます（吸ったO₂ = 出たCO₂）。気体の正味体積がほぼ変わらず、液面が動きません。", "<b>鹼石灰／氫氧化鉀關閉 (RQ ≈ 1)：</b>有氧呼吸仍消耗 O₂，但同時釋出等體積的 CO₂（消耗 O₂ ＝ 釋出 CO₂），氣體淨體積幾乎不變，液面不會移動！", "<b>KOH 꺼짐(RQ ≈ 1):</b> 유산소 호흡으로 O₂를 쓰더라도 같은 부피의 CO₂가 방출된다(흡수 O₂ = 방출 CO₂). 알짜 기체 부피가 거의 변하지 않아 액면이 움직이지 않는다!"),
    msgKohOnNorm: L("<b>KOH ON:</b> Released CO₂ is absorbed by KOH / soda lime. As organisms consume O₂, pressure in Tube A drops and the meniscus moves toward Tube A.", "<b>KOH ON:</b> 放出されたCO₂がソーダ石灰/KOHに吸収されます。O₂が消費されると試験管A内の圧力が下がり、液面がA側へ移動します。", "<b>鹼石灰／氫氧化鉀開啟：</b>釋出的 CO₂ 被鹼石灰／氫氧化鉀吸收。生物消耗 O₂ 使實驗管 A 氣壓下降，有色液面移向管 A。", "<b>KOH 켜짐:</b> 방출된 CO₂가 소다 석회/KOH에 흡수된다. 생물이 O₂를 소비하면 시험관 A의 압력이 낮아져 액면이 A관 쪽으로 이동한다."),
    msgCold: L("<b>Low kinetic energy (≤ 15 °C):</b> Fewer enzyme–substrate collisions slow aerobic respiration, so O₂ uptake and meniscus movement are slow.", "<b>低い運動エネルギー (≤ 15 °C):</b> 酵素と基質の衝突頻度が下がり、好気呼吸とO₂消費が遅くなります。", "<b>低動能 (≤ 15 °C)：</b>酶與受質碰撞頻率降低，細胞呼吸減慢，O₂ 消耗與液面移動都較慢。", "<b>낮은 운동 에너지(≤ 15 °C):</b> 효소와 기질의 충돌 빈도가 줄어 유산소 호흡과 O₂ 소비가 느려진다."),
    msgOpt: L("<b>Near optimum (~35 °C):</b> Respiratory enzymes work near peak rate, giving rapid O₂ uptake and maximum meniscus shift toward Tube A.", "<b>最適温度付近 (~35 °C):</b> 呼吸酵素の働きが最大に近づき、O₂消費速度と液面の移動が最大になります。", "<b>接近最適溫度 (~35 °C)：</b>呼吸酶活性達至高峰，O₂ 消耗速率最快，液面移向管 A 幅度最大。", "<b>최적 온도 부근(~35 °C):</b> 호흡 효소의 활성이 정점에 가까워 O₂ 소비와 액면 이동이 최대가 된다."),
    msgDenat: L("<b>Denaturation (> 37 °C):</b> High heat unfolds respiratory enzymes (and causes ethical thermal stress in live animals), so O₂ uptake drops sharply.", "<b>変性 (> 37 °C):</b> 高温で呼吸酵素が変性し（また小動物への熱ストレスとなるため倫理的にも問題）、O₂消費が急低下します。", "<b>酶變性 (> 37 °C)：</b>高溫破壞呼吸酶結構（對活體動物亦造成熱緊迫的倫理問題），O₂ 消耗速率急跌。", "<b>변성(> 37 °C):</b> 고온으로 호흡 효소가 변성되며(살아 있는 동물에게는 열 스트레스 윤리 문제 발생), O₂ 소비율이 급감한다."),

    exam0: L("What to remember for the exam", "試験でおぼえること", "考試要記住", "시험을 위해 기억할 것"),
    ex0Text: L("In a respirometer, KOH / soda lime absorbs CO₂ so meniscus movement toward Tube A measures O₂ uptake alone. Control Tube B (glass beads) cancels temperature and pressure shifts.", "呼吸計 (respirometer) では、KOH/ソーダ石灰がCO₂を吸収するため、A側への液面移動だけでO₂消費量を測れます。対照管B（ガラスビーズ）で温度・気圧変化を相殺します。", "在呼吸測定計 (respirometer) 中，鹼石灰／氫氧化鉀吸收 CO₂，令液面移向管 A 的距離只反映 O₂ 消耗；對照管 B（玻璃珠）則抵銷溫度與氣壓變化。", "호흡 측정계에서는 KOH/소다 석회가 CO₂를 흡수하므로 A관 쪽으로의 액면 이동만으로 O₂ 소비량을 측정한다. 대조관 B(유리구슬)는 온도·기압 변화를 상쇄한다."),

    compTitle: L("Compare: Aerobic vs Human Anaerobic respiration (C1.2.5)", "比較：好気呼吸 vs ヒトの嫌気呼吸 (C1.2.5)", "比較：有氧呼吸 vs 人類無氧呼吸 (C1.2.5)", "비교: 유산소 호흡 vs 사람의 무산소 호흡 (C1.2.5)"),
    colFeature: L("Feature", "比較項目", "比較項目", "비교 항목"),
    colAer: L("Aerobic", "好気呼吸", "有氧呼吸", "유산소 호흡"),
    colAna: L("Human anaerobic", "ヒト嫌気呼吸", "人類無氧呼吸", "사람 무산소 호흡"),
    rowO2: L("Oxygen", "酸素 (O₂)", "氧氣 (O₂)", "산소 (O₂)"),
    rowO2Aer: L("Required (terminal acceptor)", "必要（最終電子受容体）", "需要（最終電子受體）", "필요 (최종 전자 수용체)"),
    rowO2Ana: L("Not used (O₂ scarce)", "使わない（O₂不足時）", "不使用（缺氧時）", "사용 안 함 (O₂ 부족 시)"),
    rowProd: L("Products", "生成物", "產物", "생성물"),
    rowProdAer: L("CO₂ + H₂O", "CO₂ + H₂O", "CO₂ + H₂O", "CO₂ + H₂O"),
    rowProdAna: L("Lactate (no CO₂)", "乳酸 (lactate)（CO₂なし）", "乳酸 (lactate)（無 CO₂）", "젖산 (lactate) (CO₂ 없음)"),
    rowLoc: L("Location", "場所", "場所", "장소"),
    rowLocAer: L("Cytoplasm + mitochondria", "細胞質基質 + ミトコンドリア", "細胞質 + 線粒體", "세포질 + 미토콘드리아"),
    rowLocAna: L("Cytoplasm only", "細胞質基質のみ", "僅細胞質", "세포질만"),
    rowAtp: L("ATP / glucose", "ATP収量 / グルコース", "每葡萄糖 ATP 產量", "포도당당 ATP 수율"),
    rowAtpAer: L("~30–32 ATP (high yield)", "約30–32 ATP（高効率）", "約 30–32 ATP（高產量）", "약 30–32 ATP (고수율)"),
    rowAtpAna: L("2 ATP (glycolysis only)", "2 ATP（解糖系のみ）", "2 ATP（僅糖酵解）", "2 ATP (해당 과정만)"),
    compNote: L("In human anaerobic respiration, glycolysis yields 2 net ATP and pyruvate; pyruvate is reduced to lactate to regenerate NAD⁺ so glycolysis can continue without O₂.", "ヒトの嫌気呼吸では解糖系 (glycolysis) で正味2 ATPとピルビン酸 (pyruvate) が生じ、ピルビン酸が乳酸 (lactate) へ還元されてNAD⁺が再生されます。", "人類無氧呼吸中，糖酵解 (glycolysis) 淨產生 2 個 ATP 和丙酮酸 (pyruvate)；丙酮酸還原為乳酸 (lactate) 以再生 NAD⁺，讓糖酵解在無氧時繼續。", "사람의 무산소 호흡에서는 해당 과정(glycolysis)이 순 2 ATP와 피루브산(pyruvate)을 만들고, 피루브산이 젖산(lactate)으로 환원되어 NAD⁺를 재생하므로 산소 없이도 해당 과정이 이어진다."),

    methTitle: L("Formula & ethics (C1.2.6 · NOS)", "計算式と倫理 (C1.2.6 · NOS)", "計算公式與實驗倫理 (C1.2.6 · NOS)", "계산식과 윤리 (C1.2.6 · NOS)"),
    methText: L("Volume of O₂ uptake: ΔV = A × Δd (capillary area A = 5.0 mm² shown here). Mass-specific rate = ΔV / (mass × time). Ethics (NOS): wire gauze keeps woodlice away from corrosive KOH; keep exposure brief and temperatures safe (≤ 35 °C), or use germinating seeds as an ethical alternative.", "O₂吸収量: ΔV = A × Δd（このモデルでは管断面積 A = 5.0 mm²）。単位質量あたりの速度 = ΔV / (質量 × 時間)。倫理 (NOS): 金網でワラジムシを腐食性のKOHから離し、実験時間と温度 (≤ 35 °C) を安全に保つか、発芽種子を用います。", "O₂ 吸收體積：ΔV = A × Δd（此模型毛細管截面積 A = 5.0 mm²）。單位質量速率 = ΔV / (質量 × 時間)。實驗倫理 (NOS)：金屬絲網隔開潮蟲與具腐蝕性的 KOH；應縮短實驗時間並避免過高溫度 (≤ 35 °C)，或改用萌發種子。", "O₂ 흡수 부피: ΔV = A × Δd (여기서는 모세관 단면적 A = 5.0 mm²). 단위 질량당 속도 = ΔV / (질량 × 시간). 윤리(NOS): 철망으로 쥐며느리가 부식성 KOH에 닿지 않게 격리하고, 노출 시간과 온도(≤ 35 °C)를 안전하게 유지하거나 발아 종자를 대안으로 사용한다."),

    condNormal: L("Normal aerobic", "正常な好気呼吸", "正常有氧呼吸", "정상 유산소"),
    condNoO2: L("No O₂ (arrest)", "O₂なし（停止）", "無 O₂（停滯）", "O₂ 없음(정지)"),
    condLeaky: L("Leaky membrane", "膜の漏出（勾配消失）", "滲漏膜（無 H⁺ 梯度）", "새는 막(기울기 소실)"),
    stepBtn: L("Step", "コマ送り", "步進", "단계 이동"),
    aria1: L("Cross-section of the inner mitochondrial membrane showing the electron transport chain and ATP synthase", "電子伝達系とATP合成酵素を示すミトコンドリア内膜（クリステ）の断面図", "線粒體內膜（嵴）橫切面圖，顯示電子傳遞鏈與 ATP 合成酶", "전자 전달계와 ATP 합성 효소를 보여 주는 미토콘드리아 내막(크리스타) 단면도"),

    imsLbl: L("Intermembrane space", "膜間腔 (intermembrane space)", "膜間隙 (intermembrane space)", "막 사이 공간 (intermembrane space)"),
    matrixLbl: L("Mitochondrial matrix", "ミトコンドリアマトリックス (matrix)", "線粒體基質 (matrix)", "미토콘드리아 기질 (matrix)"),
    cristaLbl: L("Inner membrane (crista)", "内膜（クリステ）", "內膜（嵴）", "내막(크리스타)"),
    etcLbl: L("Electron transport chain", "電子伝達系", "電子傳遞鏈", "전자 전달계"),
    atpSynShort: L("ATP synthase", "ATP合成酵素", "ATP 合成酶", "ATP 합성 효소"),
    redNadLbl: L("Reduced NAD → NAD⁺", "還元型NAD → NAD⁺", "還原態 NAD → NAD⁺", "환원형 NAD → NAD⁺"),
    redFadLbl: L("Reduced FAD → FAD", "還元型FAD → FAD", "還原態 FAD → FAD", "환원형 FAD → FAD"),
    o2RxnLbl: L("O₂ + H⁺ + e⁻ → H₂O", "O₂ + H⁺ + e⁻ → H₂O", "O₂ + H⁺ + e⁻ → H₂O", "O₂ + H⁺ + e⁻ → H₂O"),
    noO2Badge: L("No O₂!", "O₂なし!", "無 O₂！", "O₂ 없음!"),
    heatBadge: L("Heat ↑↑", "熱放出 ↑↑", "熱能散失 ↑↑", "열 방출 ↑↑"),
    atpMake: L("ADP + Pᵢ → ATP", "ADP + Pᵢ → ATP", "ADP + Pᵢ → ATP", "ADP + Pᵢ → ATP"),
    atpStall: L("ATP stalled", "ATP 停止", "ATP 停滯", "ATP 정지"),
    atpLow: L("Low ATP", "ATP 激減", "ATP 極低", "ATP 매우 낮음"),
    leakLbl: L("H⁺ leak", "H⁺ 漏出", "H⁺ 滲漏", "H⁺ 누출"),

    legE: L("e⁻ (electrons)", "e⁻（電子）", "e⁻（電子）", "e⁻ (전자)"),
    legH: L("H⁺ (protons)", "H⁺（プロトン）", "H⁺（質子）", "H⁺ (양성자)"),
    legCarrier: L("Electron carriers", "電子伝達体", "電子載體", "전자 운반체"),
    legSyn: L("ATP synthase", "ATP合成酵素", "ATP 合成酶", "ATP 합성 효소"),

    gNadLbl: L("NAD⁺ recycled rate", "NAD⁺ 再生速度", "NAD⁺ 再生速率", "NAD⁺ 재생률"),
    gPhLbl: L("pH diff (Matrix vs IMS)", "pH差（マトリックス vs 膜間腔）", "pH 差（線粒體基質 vs 膜間隙）", "pH 차이(기질 vs 막 사이 공간)"),
    gAtpLbl: L("ATP synthesis rate", "ATP 合成速度", "ATP 合成速率", "ATP 합성률"),
    gValHigh: L("High (100%)", "高 (100%)", "高 (100%)", "높음 (100%)"),
    gValZero: L("0% (Halted)", "0%（停止）", "0%（停滯）", "0% (정지)"),
    gValAtpNorm: L("~100 ATP/min", "約100 ATP/分", "約 100 ATP/分鐘", "약 100 ATP/분"),
    gValAtpZero: L("0 ATP/min", "0 ATP/分", "0 ATP/分鐘", "0 ATP/분"),
    gValAtpLow: L("~8 ATP/min · Heat ↑", "約8 ATP/分・熱 ↑", "約 8 ATP/分鐘・熱能 ↑", "약 8 ATP/분 · 열 ↑"),

    msgT1Norm: L("<b>Normal aerobic:</b> Reduced NAD and FAD donate e⁻ to the ETC on cristae. Energy pumps H⁺ into the intermembrane space, creating a steep gradient. H⁺ flows back through ATP synthase to make ATP; O₂ accepts e⁻ + H⁺ to form H₂O.", "<b>正常な好気呼吸:</b> 還元型NADとFADがクリステ上の電子伝達系 (ETC) に電子を渡し、エネルギーでH⁺を膜間腔へ汲み出します。H⁺がATP合成酵素を通って戻る化学浸透 (chemiosmosis) でATPを合成し、O₂が最終電子受容体として水をつくります。", "<b>正常有氧呼吸：</b>還原態 NAD 和 FAD 把高能電子傳給內膜上的電子傳遞鏈 (ETC)，把 H⁺ 泵入膜間隙建立陡峭質子梯度。H⁺ 經 ATP 合成酶回流線粒體基質驅動化學滲透 (chemiosmosis) 合成 ATP；O₂ 作為最終電子受體與 H⁺ 結合生成水。", "<b>정상 유산소 호흡:</b> 환원형 NAD와 FAD가 크리스타의 전자 전달계(ETC)에 전자를 넘기고, 방출된 에너지가 H⁺를 막 사이 공간으로 퍼 올린다. H⁺가 ATP 합성 효소를 통해 되돌아오며(화학 삼투) ATP를 만들고, O₂는 전자와 H⁺를 받아 물을 형성한다."),
    msgT1NoO2: L("<b>No O₂ (anaerobic arrest):</b> Without O₂ as terminal acceptor, electrons back up along the ETC. H⁺ pumping stops, the gradient collapses, and ATP synthase stalls. NAD⁺ is not recycled, halting link reaction & Krebs cycle—forcing glycolysis + pyruvate → lactate!", "<b>O₂なし（停止）:</b> 最終電子受容体のO₂がないと電子がETCに詰まり、H⁺輸送とATP合成が止まります。NAD⁺が再生されないためリンク反応とクエン酸回路が停止し、細胞は解糖系＋ピルビン酸→乳酸の経路に頼ります。", "<b>無 O₂（停滯）：</b>缺少 O₂ 作為最終電子受體，電子在電子傳遞鏈上堵塞，停止泵出 H⁺，質子梯度崩潰且 ATP 合成酶停頓。還原態 NAD 無法氧化回 NAD⁺，令連接反應與克雷伯氏循環停擺，細胞被迫只靠糖酵解與丙酮酸→乳酸運作！", "<b>O₂ 없음(정지):</b> 최종 전자 수용체인 O₂가 없으면 전자가 ETC에 밀려 정체된다. H⁺ 수송이 멈추고 기울기가 무너지며 ATP 합성 효소가 멈춘다. NAD⁺가 재생되지 않아 연결 반응과 크렙스 회로가 정지하고, 세포는 해당 과정 + 피루브산→젖산 경로로 전환한다!"),
    msgT1Leaky: L("<b>Leaky membrane (uncoupled):</b> H⁺ leaks directly back into the matrix bypassing ATP synthase, collapsing the pH gradient. ATP synthesis drops sharply, yet e⁻ still flow rapidly to O₂—consuming O₂ and releasing energy as heat!", "<b>膜の漏出（脱共役）:</b> H⁺がATP合成酵素を通らず内膜から直接漏れ戻り、pH勾配が失われます。ATP合成は激減しますが、電子はO₂へ流れ続けるためO₂消費とNAD⁺再生は続き、エネルギーが熱として放出されます。", "<b>滲漏膜（去偶聯）：</b>H⁺ 繞過 ATP 合成酶直接滲漏回線粒體基質，令質子梯度消散。ATP 合成大幅下跌，但電子仍迅速流向 O₂ 並消耗 O₂ 及再生 NAD⁺，釋出的能量轉化為熱能！", "<b>새는 막(짝풀림):</b> H⁺가 ATP 합성 효소를 거치지 않고 막을 통해 기질로 직접 새어 들어가 pH 기울기가 무너진다. ATP 합성은 급감하지만 전자는 여전히 O₂로 빠르게 흘러 O₂를 소비하고, 방출된 에너지는 열로 빠져나간다!"),

    ex1Text: L("Reduced NAD transfers energy to the ETC → H⁺ pumped into intermembrane space → chemiosmosis through ATP synthase makes ATP → O₂ is the terminal electron acceptor forming H₂O.", "還元型NADがETCへエネルギーを渡す → H⁺を膜間腔へ汲み出す → ATP合成酵素での化学浸透によりATP合成 → O₂が最終電子受容体となり水を生じる。", "還原態 NAD 把能量傳至電子傳遞鏈 → H⁺ 泵入膜間隙 → 經 ATP 合成酶的化學滲透合成 ATP → O₂ 作為最終電子受體生成 H₂O。", "환원형 NAD가 ETC로 에너지를 전달 → H⁺를 막 사이 공간으로 능동 수송 → ATP 합성 효소를 통한 화학 삼투로 ATP 합성 → O₂가 최종 전자 수용체로 H₂O 형성."),
    more1Title: L("More detail: NAD⁺ coupling & metabolic heat (C1.2.9, C1.2.13–16, C1.1.12)", "くわしく：NAD⁺の循環と熱発生 (C1.2.9, C1.2.13–16, C1.1.12)", "更多資料：NAD⁺ 循環與代謝產熱 (C1.2.9, C1.2.13–16, C1.1.12)", "더 자세히: NAD⁺ 순환과 대사 열 발생 (C1.2.9, C1.2.13–16, C1.1.12)"),
    more1Body: L("In aerobic respiration, the link reaction and Krebs cycle depend on a continuous supply of oxidised NAD⁺ from the ETC. When O₂ is absent, lactate formation in the cytoplasm regenerates NAD⁺ for glycolysis (2 ATP/glucose). When the inner membrane leaks protons (uncoupling), energy from electron transport is dissipated as heat (used in thermogenesis, C1.1.12) instead of driving ATP synthase. (Note: naming Complexes I–IV is beyond the IB syllabus.)", "好気呼吸では、リンク反応とクエン酸回路がETCからのNAD⁺再生に依存しています。無酸素時は細胞質での乳酸生成が解糖系のNAD⁺を補います（2 ATP/グルコース）。内膜がH⁺を漏らす（脱共役）と、電子伝達のエネルギーはATP合成ではなく熱として放出されます（体温調節、C1.1.12）。（注：複合体I〜IVの名称はシラバス範囲外です。）", "有氧呼吸中，連接反應與克雷伯氏循環依賴電子傳遞鏈持續再生 NAD⁺。缺氧時，細胞質中丙酮酸轉化為乳酸可再生 NAD⁺ 維持糖酵解（每葡萄糖 2 ATP）。若內膜滲漏質子，電子傳遞的能量會轉化為熱能散失（見 C1.1.12 體溫調節產熱），而非驅動 ATP 合成酶。（註：無需背誦複合物 I–IV 的名稱。）", "유산소 호흡에서 연결 반응과 크렙스 회로는 ETC에서 산화형 NAD⁺가 계속 재생되어야 유지된다. 산소가 없으면 세포질에서 젖산 생성이 해당 과정을 위한 NAD⁺를 재생한다(포도당당 2 ATP). 내막으로 양성자가 새면 전자 전달 에너지가 ATP 합성이 아니라 열로 방출된다(C1.1.12 체온 조절). (참고: 복합체 I–IV의 이름은 교육과정 범위 밖이다.)")
  };

  function tempFactor(tempC) {
    var q10 = Math.pow(2, (tempC - 35) / 10);
    var denat = 1 / (1 + Math.exp((tempC - 38.2) / 1.25));
    var norm = 1 / (1 + Math.exp((35 - 38.2) / 1.25));
    return (q10 * denat) / norm;
  }

  function mount(root, ctx) {
    ensureCss();
    if (root.classList && !root.classList.contains("w-cell-respiration")) {
      root.classList.add("w-cell-respiration");
    }

    var t = (ctx && typeof ctx.t === "function")
      ? ctx.t
      : function (o) { return (o && (o.en || o)) || ""; };
    var opt = (ctx && ctx.options) || {};
    var tab = (typeof opt.tab === "number" && opt.tab === 1) ? 1 : 0;
    var noMotion = reduced();
    var uid = "cr" + Math.random().toString(36).slice(2, 7);

    var dead = false;
    var vis = true;
    var raf = 0;
    var lastTs = 0;
    var io = null;

    // Tab 0 (Respirometer) state
    var AREA_MM2 = 5.0;
    var BASE_RATE = { seeds: 3.2, woodlice: 5.6, beads: 0 };
    var st0 = {
      org: "seeds",
      temp: 25,
      mass: 3.0,
      koh: true,
      tMin: noMotion ? 5.0 : 0.0,
      volMm3: 0,
      playing: !noMotion,
      gasT: 0
    };
    if (noMotion) {
      st0.volMm3 = BASE_RATE[st0.org] * tempFactor(st0.temp) * st0.mass * st0.tMin;
    }

    // Tab 1 (ETC & Chemiosmosis) state
    var st1 = {
      cond: "normal",
      phase: noMotion ? 0.35 : 0.0,
      playing: !noMotion,
      gNad: 1.0,
      gGrad: 1.0,
      gAtp: 1.0,
      gHeat: 0.12
    };

    function targetGauges(cond) {
      if (cond === "normal") return { nad: 1.0, grad: 1.0, atp: 1.0, heat: 0.12 };
      if (cond === "noO2") return { nad: 0.0, grad: 0.0, atp: 0.0, heat: 0.0 };
      return { nad: 1.0, grad: 0.08, atp: 0.08, heat: 1.0 };
    }

    // Build outer shell once
    root.innerHTML = "";
    var wl = el("div", { class: "wl" });
    root.appendChild(wl);

    var tabsEl = el("div", { class: "wl-tabs", role: "tablist", "aria-label": t(T.tablist) });
    wl.appendChild(tabsEl);

    var stage = el("div", { class: "wl-stage" });
    var panel = el("div", { class: "wl-panel" });
    var spanWrap = el("div", { class: "cr-span" });
    wl.appendChild(stage);
    wl.appendChild(panel);
    wl.appendChild(spanWrap);

    var tabBtns = [0, 1].map(function (idx) {
      var b = el("button", {
        type: "button",
        role: "tab",
        id: uid + "-tab-" + idx,
        "aria-selected": idx === tab ? "true" : "false",
        tabindex: idx === tab ? "0" : "-1"
      }, [
        idx === 0 ? t(T.tab0) : t(T.tab1),
        idx === 1 ? el("span", { class: "cr-ahl", text: t(T.ahl) }) : null
      ]);
      b.addEventListener("click", function () { setTab(idx); });
      tabsEl.appendChild(b);
      return b;
    });

    tabsEl.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      var n = tabBtns.length;
      var next = (tab + (e.key === "ArrowRight" ? 1 : n - 1)) % n;
      setTab(next);
      if (tabBtns[next] && typeof tabBtns[next].focus === "function") tabBtns[next].focus();
    });

    var ui0 = null;
    var ui1 = null;

    function instantRatePerG() {
      if (st0.org === "beads" || !st0.koh) return 0;
      return BASE_RATE[st0.org] * tempFactor(st0.temp);
    }

    function sim0(dt) {
      if (!st0.playing) return;
      st0.gasT = (st0.gasT + dt * 0.45) % 1;
      if (st0.tMin >= 10.0) {
        st0.tMin = 10.0;
        st0.playing = false;
        sync0Controls();
        return;
      }
      var dtMin = dt * 1.0;
      if (st0.tMin + dtMin >= 10.0) {
        dtMin = 10.0 - st0.tMin;
        st0.tMin = 10.0;
        st0.playing = false;
      } else {
        st0.tMin += dtMin;
      }
      st0.volMm3 += instantRatePerG() * st0.mass * dtMin;
      if (!st0.playing) sync0Controls();
    }

    function sim1(dt) {
      var spd = st1.cond === "leaky" ? 0.42 : (st1.cond === "normal" ? 0.28 : 0);
      if (st1.playing && spd > 0) {
        st1.phase = (st1.phase + dt * spd) % 1;
      }
      var tgt = targetGauges(st1.cond);
      var alpha = noMotion ? 1 : Math.min(1, dt * 5.0);
      st1.gNad += (tgt.nad - st1.gNad) * alpha;
      st1.gGrad += (tgt.grad - st1.gGrad) * alpha;
      st1.gAtp += (tgt.atp - st1.gAtp) * alpha;
      st1.gHeat += (tgt.heat - st1.gHeat) * alpha;
    }

    /* =====================================================================
       TAB 0: VIRTUAL RESPIROMETER & AEROBIC VS ANAEROBIC (SL)
       ===================================================================== */
    function buildTab0() {
      stage.innerHTML = "";
      panel.innerHTML = "";
      spanWrap.innerHTML = "";
      ui1 = null;

      var svg = sv("svg", { viewBox: "0 0 420 265", role: "img", "aria-label": t(T.aria0) });
      stage.appendChild(svg);

      // Water bath (starts at y=56)
      var bathRect = sv("rect", {
        x: 14, y: 56, width: 392, height: 200, rx: 6,
        fill: "var(--accent-soft)", "fill-opacity": "0.28",
        stroke: "var(--line-strong)", "stroke-width": "1.5"
      });
      svg.appendChild(bathRect);
      svg.appendChild(sv("line", {
        x1: 16, y1: 76, x2: 404, y2: 76,
        stroke: "var(--accent)", "stroke-opacity": "0.45", "stroke-width": "1.2", "stroke-dasharray": "6 4"
      }));
      var bathLbl = sv("text", {
        x: 210, y: 247, "text-anchor": "middle",
        style: "font-size:12px;font-weight:700;fill:var(--ink-2)"
      });
      svg.appendChild(bathLbl);

      // Capillary tubes exiting inner edges of bungs (x=104 for Tube A, x=316 for Tube B)
      svg.appendChild(sv("path", {
        d: "M 104 54 L 104 38 L 170 38 L 170 74",
        fill: "none", stroke: "var(--ink-2)", "stroke-width": "5", "stroke-linecap": "round", "stroke-linejoin": "round"
      }));
      svg.appendChild(sv("path", {
        d: "M 104 54 L 104 38 L 170 38 L 170 74",
        fill: "none", stroke: "var(--surface)", "stroke-width": "2.2", "stroke-linecap": "round", "stroke-linejoin": "round"
      }));
      svg.appendChild(sv("path", {
        d: "M 316 54 L 316 38 L 250 38 L 250 74",
        fill: "none", stroke: "var(--ink-2)", "stroke-width": "5", "stroke-linecap": "round", "stroke-linejoin": "round"
      }));
      svg.appendChild(sv("path", {
        d: "M 316 54 L 316 38 L 250 38 L 250 74",
        fill: "none", stroke: "var(--surface)", "stroke-width": "2.2", "stroke-linecap": "round", "stroke-linejoin": "round"
      }));

      // Reset tap on Tube B capillary (x=283, y=38) with label below at y=52
      svg.appendChild(sv("rect", {
        x: 276, y: 31, width: 14, height: 12, rx: 2,
        fill: "var(--surface-2)", stroke: "var(--ink-2)", "stroke-width": "1.4"
      }));
      svg.appendChild(sv("line", { x1: 283, y1: 25, x2: 283, y2: 31, stroke: "var(--ink-2)", "stroke-width": "2" }));
      svg.appendChild(sv("line", { x1: 278, y1: 25, x2: 288, y2: 25, stroke: "var(--ink-2)", "stroke-width": "2" }));
      svg.appendChild(sv("text", {
        x: 283, y: 52, "text-anchor": "middle",
        style: "font-size:10px;fill:var(--muted);font-weight:700"
      }, t(T.resetTap)));

      // Tube A (left, x=38..122, y=62..234)
      svg.appendChild(sv("rect", {
        x: 38, y: 62, width: 84, height: 170, rx: 16,
        fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "2"
      }));
      svg.appendChild(sv("polygon", {
        points: "46,54 114,54 110,69 50,69",
        fill: "var(--surface-2)", stroke: "var(--ink-2)", "stroke-width": "1.6"
      }));
      svg.appendChild(sv("text", {
        x: 14, y: 16, "text-anchor": "start",
        style: "font-size:13px;font-weight:800;fill:var(--accent-ink)"
      }, t(T.tubeA)));
      var orgSub = sv("text", {
        x: 14, y: 31, "text-anchor": "start",
        style: "font-size:11px;font-weight:700;fill:var(--ink-2)"
      });
      svg.appendChild(orgSub);

      // Wire gauze in Tube A
      svg.appendChild(sv("line", {
        x1: 42, y1: 162, x2: 118, y2: 162,
        stroke: "var(--ink-2)", "stroke-width": "2.4", "stroke-dasharray": "4 3"
      }));
      svg.appendChild(sv("text", {
        x: 80, y: 174, "text-anchor": "middle",
        style: "font-size:10.5px;fill:var(--muted);font-weight:600"
      }, t(T.wireGauze)));

      var orgGroup = sv("g");
      svg.appendChild(orgGroup);
      var kohGroupA = sv("g");
      svg.appendChild(kohGroupA);
      var gasGroup = sv("g");
      svg.appendChild(gasGroup);

      // Tube B (control, x=298..382, y=62..234)
      svg.appendChild(sv("rect", {
        x: 298, y: 62, width: 84, height: 170, rx: 16,
        fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "2"
      }));
      svg.appendChild(sv("polygon", {
        points: "306,54 374,54 370,69 310,69",
        fill: "var(--surface-2)", stroke: "var(--ink-2)", "stroke-width": "1.6"
      }));
      svg.appendChild(sv("text", {
        x: 406, y: 16, "text-anchor": "end",
        style: "font-size:13px;font-weight:800;fill:var(--ink-2)"
      }, t(T.tubeB)));
      svg.appendChild(sv("text", {
        x: 406, y: 31, "text-anchor": "end",
        style: "font-size:11px;font-weight:600;fill:var(--muted)"
      }, t(T.beadsShort)));

      // Wire gauze + glass beads in Tube B
      svg.appendChild(sv("line", {
        x1: 302, y1: 162, x2: 378, y2: 162,
        stroke: "var(--ink-2)", "stroke-width": "2.4", "stroke-dasharray": "4 3"
      }));
      var beadsB = sv("g");
      [[322, 153], [339, 153], [357, 153], [330, 138], [349, 138]].forEach(function (pt) {
        beadsB.appendChild(sv("circle", {
          cx: pt[0], cy: pt[1], r: 7.2,
          fill: "var(--surface-2)", stroke: "var(--line-strong)", "stroke-width": "1.5"
        }));
      });
      svg.appendChild(beadsB);
      var kohGroupB = sv("g");
      svg.appendChild(kohGroupB);

      // U-tube Manometer (x=170 and x=250, baseline y=142)
      svg.appendChild(sv("path", {
        d: "M 170 72 L 170 208 A 40 20 0 0 0 250 208 L 250 72",
        fill: "none", stroke: "var(--ink-2)", "stroke-width": "13", "stroke-linecap": "round"
      }));
      svg.appendChild(sv("path", {
        d: "M 170 72 L 170 208 A 40 20 0 0 0 250 208 L 250 72",
        fill: "none", stroke: "var(--surface)", "stroke-width": "8.5", "stroke-linecap": "round"
      }));
      var fluidPath = sv("path", {
        d: "M 170 142 L 170 208 A 40 20 0 0 0 250 208 L 250 142",
        fill: "none", stroke: "var(--bad)", "stroke-width": "7", "stroke-linecap": "butt"
      });
      svg.appendChild(fluidPath);

      // Zero baseline and mm scale in middle (x=210)
      svg.appendChild(sv("line", {
        x1: 162, y1: 142, x2: 258, y2: 142,
        stroke: "var(--muted)", "stroke-width": "1", "stroke-dasharray": "3 3"
      }));
      svg.appendChild(sv("line", { x1: 210, y1: 82, x2: 210, y2: 202, stroke: "var(--line-strong)", "stroke-width": "1.2" }));
      svg.appendChild(sv("text", { x: 210, y: 74, "text-anchor": "middle", style: "font-size:10.5px;font-weight:700;fill:var(--muted)" }, "mm"));
      [-60, -40, -20, 0, 20, 40, 60].forEach(function (mm) {
        var yy = 142 - mm * 0.8;
        svg.appendChild(sv("line", { x1: 205, y1: yy, x2: 215, y2: yy, stroke: "var(--ink-2)", "stroke-width": mm === 0 ? "1.8" : "1.1" }));
        svg.appendChild(sv("text", {
          x: 201, y: yy + 3.5, "text-anchor": "end",
          style: "font-size:10px;fill:var(--muted);font-weight:" + (mm === 0 ? "800" : "600")
        }, (mm > 0 ? "+" : "") + mm));
      });

      var menL = sv("polygon", { points: "156,142 163,138 163,146", fill: "var(--bad)" });
      var menR = sv("polygon", { points: "264,142 257,138 257,146", fill: "var(--bad)" });
      svg.appendChild(menL);
      svg.appendChild(menR);

      var menTag = sv("text", {
        x: 210, y: 18, "text-anchor": "middle",
        style: "font-size:12px;font-weight:800;fill:var(--accent-ink)"
      });
      svg.appendChild(menTag);

      var o2Dots = [];
      var co2Dots = [];
      for (var i = 0; i < 5; i++) {
        var o2c = sv("circle", { r: 3.6, fill: "var(--accent)", stroke: "var(--surface)", "stroke-width": "0.8" });
        var co2c = sv("circle", { r: 3.6, fill: "var(--warn)", stroke: "var(--surface)", "stroke-width": "0.8" });
        gasGroup.appendChild(o2c);
        gasGroup.appendChild(co2c);
        o2Dots.push(o2c);
        co2Dots.push(co2c);
      }

      // Legend below stage
      var leg = el("ul", { class: "wl-legend" }, [
        el("li", null, [el("i", { class: "cr-sw cr-sw--round", style: "background:var(--accent);border-color:var(--accent)" }), t(T.legO2)]),
        el("li", null, [el("i", { class: "cr-sw cr-sw--round", style: "background:var(--warn);border-color:var(--warn)" }), t(T.legCo2)]),
        el("li", null, [el("i", { class: "cr-sw", style: "background:var(--bad);border-color:var(--bad)" }), t(T.legFluid)]),
        el("li", null, [el("i", { class: "cr-sw", style: "background:var(--warn-soft);border-color:var(--warn)" }), t(T.legKoh)])
      ]);
      stage.appendChild(leg);

      // Panel controls
      var orgRow = el("div", { class: "cr-row" });
      var orgBtns = [
        ["seeds", T.orgSeeds],
        ["woodlice", T.orgWoodlice],
        ["beads", T.orgBeads]
      ].map(function (pair) {
        var b = el("button", {
          type: "button",
          class: "cr-btn",
          "aria-pressed": st0.org === pair[0] ? "true" : "false",
          text: t(pair[1])
        });
        b.addEventListener("click", function () {
          st0.org = pair[0];
          st0.tMin = noMotion ? 5.0 : 0.0;
          st0.volMm3 = noMotion ? instantRatePerG() * st0.mass * st0.tMin : 0.0;
          st0.playing = !noMotion;
          drawOrgAndKoh();
          sync0Controls();
          draw0();
          if (st0.playing) kick();
        });
        orgRow.appendChild(b);
        return { key: pair[0], btn: b };
      });
      panel.appendChild(orgRow);

      // Sliders: Temperature & Mass
      var sliders = el("div", { class: "cr-sliders" });
      var tempId = uid + "-temp";
      var massId = uid + "-mass";
      var tempValEl = el("strong", { text: st0.temp + " °C" });
      var massValEl = el("strong", { text: f1(st0.mass).toFixed(1) + " g" });
      var tempInp = el("input", { id: tempId, type: "range", min: 10, max: 45, step: 1, value: st0.temp });
      var massInp = el("input", { id: massId, type: "range", min: 1.0, max: 5.0, step: 0.5, value: st0.mass });

      tempInp.addEventListener("input", function () {
        st0.temp = parseInt(tempInp.value, 10);
        tempValEl.textContent = st0.temp + " °C";
        if (!st0.playing && st0.tMin > 0) {
          st0.volMm3 = instantRatePerG() * st0.mass * st0.tMin;
        }
        draw0();
      });
      massInp.addEventListener("input", function () {
        st0.mass = parseFloat(massInp.value);
        massValEl.textContent = f1(st0.mass).toFixed(1) + " g";
        if (!st0.playing && st0.tMin > 0) {
          st0.volMm3 = instantRatePerG() * st0.mass * st0.tMin;
        }
        drawOrgAndKoh();
        draw0();
      });

      sliders.appendChild(el("div", { class: "cr-sl" }, [
        el("label", { for: tempId }, [el("span", { text: t(T.tempLbl) }), tempValEl]),
        tempInp
      ]));
      sliders.appendChild(el("div", { class: "cr-sl" }, [
        el("label", { for: massId }, [el("span", { text: t(T.massLbl) }), massValEl]),
        massInp
      ]));
      panel.appendChild(sliders);

      // KOH toggle + Run/Pause/Step/Reset
      var kohRow = el("div", { class: "cr-row" });
      var kohBtn = el("button", {
        type: "button",
        class: "cr-btn cr-btn--good cr-btn--warn",
        "aria-pressed": st0.koh ? "true" : "false",
        text: t(st0.koh ? T.kohOn : T.kohOff)
      });
      kohBtn.addEventListener("click", function () {
        st0.koh = !st0.koh;
        if (!st0.playing && st0.tMin > 0) {
          st0.volMm3 = instantRatePerG() * st0.mass * st0.tMin;
        }
        drawOrgAndKoh();
        sync0Controls();
        draw0();
      });
      kohRow.appendChild(kohBtn);
      panel.appendChild(kohRow);

      var ctlRow = el("div", { class: "cr-row" });
      var playBtn = el("button", { type: "button", class: "cr-btn" });
      playBtn.addEventListener("click", function () {
        if (st0.tMin >= 10.0) {
          st0.tMin = 0;
          st0.volMm3 = 0;
          st0.playing = true;
        } else {
          st0.playing = !st0.playing;
        }
        sync0Controls();
        draw0();
        if (st0.playing) kick();
      });
      var stepBtn = el("button", { type: "button", class: "cr-btn", text: t(T.step) });
      stepBtn.addEventListener("click", function () {
        st0.playing = false;
        if (st0.tMin >= 10.0) {
          st0.tMin = 0;
          st0.volMm3 = 0;
        }
        var dtMin = Math.min(1.0, 10.0 - st0.tMin);
        st0.tMin = f1(st0.tMin + dtMin);
        st0.volMm3 += instantRatePerG() * st0.mass * dtMin;
        st0.gasT = (st0.gasT + 0.25) % 1;
        sync0Controls();
        draw0();
      });
      var resetBtn = el("button", { type: "button", class: "cr-btn", text: "↺ " + t(T.reset) });
      resetBtn.addEventListener("click", function () {
        st0.playing = false;
        st0.tMin = 0.0;
        st0.volMm3 = 0.0;
        sync0Controls();
        draw0();
      });
      ctlRow.appendChild(playBtn);
      ctlRow.appendChild(stepBtn);
      ctlRow.appendChild(resetBtn);
      panel.appendChild(ctlRow);

      // Live Readouts
      var reads = el("div", { class: "cr-reads" });
      var timeVal = el("span", { class: "cr-card__v" });
      var shiftVal = el("span", { class: "cr-card__v" });
      var rateVal = el("span", { class: "cr-card__v" });
      var rateCard = el("div", { class: "cr-card" }, [
        el("span", { class: "cr-card__k", text: t(T.rRate) }),
        rateVal,
        el("span", { class: "cr-card__u", text: t(T.unitRate) })
      ]);
      reads.appendChild(el("div", { class: "cr-card" }, [
        el("span", { class: "cr-card__k", text: t(T.rTime) }),
        timeVal
      ]));
      reads.appendChild(el("div", { class: "cr-card" }, [
        el("span", { class: "cr-card__k", text: t(T.rShift) }),
        shiftVal
      ]));
      reads.appendChild(rateCard);
      panel.appendChild(reads);

      // Dynamic message box
      var msgBox = el("div", { class: "cr-msg", "aria-live": "polite" });
      panel.appendChild(msgBox);

      // Exam tip
      panel.appendChild(el("div", { class: "wl-exam" }, [
        el("strong", { text: t(T.exam0) + ": " }),
        document.createTextNode(t(T.ex0Text))
      ]));

      // Toggleable summary card contrasting Aerobic vs Human Anaerobic (C1.2.5) & Method/Ethics (C1.2.6)
      var compDet = el("details", { class: "cr-comp" }, [
        el("summary", { text: t(T.compTitle) }),
        el("div", { class: "cr-det-body" }, [
          el("table", { class: "cr-comp-table" }, [
            el("thead", null, el("tr", null, [
              el("th", { text: t(T.colFeature) }),
              el("th", { class: "is-aer", text: t(T.colAer) }),
              el("th", { class: "is-ana", text: t(T.colAna) })
            ])),
            el("tbody", null, [
              el("tr", null, [el("th", { text: t(T.rowO2) }), el("td", { text: t(T.rowO2Aer) }), el("td", { text: t(T.rowO2Ana) })]),
              el("tr", null, [el("th", { text: t(T.rowProd) }), el("td", { text: t(T.rowProdAer) }), el("td", { text: t(T.rowProdAna) })]),
              el("tr", null, [el("th", { text: t(T.rowLoc) }), el("td", { text: t(T.rowLocAer) }), el("td", { text: t(T.rowLocAna) })]),
              el("tr", null, [el("th", { text: t(T.rowAtp) }), el("td", { text: t(T.rowAtpAer) }), el("td", { text: t(T.rowAtpAna) })])
            ])
          ]),
          el("p", { class: "cr-note", text: t(T.compNote) })
        ])
      ]);
      spanWrap.appendChild(compDet);

      var methDet = el("details", { style: "margin-top:.45rem" }, [
        el("summary", { text: t(T.methTitle) }),
        el("div", { class: "cr-det-body" }, [
          el("p", { style: "margin:0", text: t(T.methText) })
        ])
      ]);
      spanWrap.appendChild(methDet);

      function drawKohBox(grp, isOn) {
        grp.innerHTML = "";
        if (isOn) {
          grp.appendChild(sv("rect", {
            x: 6, y: 186, width: 68, height: 32, rx: 5,
            fill: "var(--warn-soft)", stroke: "var(--warn)", "stroke-width": "1.5"
          }));
          [[16, 197], [29, 196], [43, 198], [56, 196], [22, 206], [38, 205], [52, 207]].forEach(function (p) {
            grp.appendChild(sv("circle", { cx: p[0], cy: p[1], r: 3.1, fill: "var(--warn)" }));
          });
          grp.appendChild(sv("text", {
            x: 40, y: 215, "text-anchor": "middle",
            style: "font-size:9px;font-weight:800;fill:var(--warn)"
          }, t(T.kohTray)));
        } else {
          grp.appendChild(sv("rect", {
            x: 6, y: 186, width: 68, height: 32, rx: 5,
            fill: "none", stroke: "var(--line-strong)", "stroke-width": "1.2", "stroke-dasharray": "4 3"
          }));
          grp.appendChild(sv("text", {
            x: 40, y: 206, "text-anchor": "middle",
            style: "font-size:9.5px;font-weight:700;fill:var(--muted)"
          }, t(T.noKohTray)));
        }
      }

      function drawOrgAndKoh() {
        orgGroup.innerHTML = "";
        var count = Math.max(2, Math.min(6, Math.round(st0.mass + 0.5)));
        var coords = [[62, 153], [80, 153], [98, 153], [70, 138], [90, 138], [80, 125]];
        for (var i = 0; i < count; i++) {
          var cx = coords[i][0], cy = coords[i][1];
          if (st0.org === "seeds") {
            orgGroup.appendChild(sv("ellipse", {
              cx: cx, cy: cy, rx: 7.5, ry: 5.5,
              fill: "var(--theme-c-soft)", stroke: "var(--theme-c)", "stroke-width": "1.6"
            }));
            orgGroup.appendChild(sv("path", {
              d: "M " + (cx + 5) + " " + (cy - 2) + " Q " + (cx + 10) + " " + (cy - 6) + " " + (cx + 8) + " " + (cy - 10),
              fill: "none", stroke: "var(--theme-c)", "stroke-width": "1.5", "stroke-linecap": "round"
            }));
          } else if (st0.org === "woodlice") {
            orgGroup.appendChild(sv("ellipse", {
              cx: cx, cy: cy, rx: 8.5, ry: 5.2,
              fill: "var(--surface-2)", stroke: "var(--ink-2)", "stroke-width": "1.5"
            }));
            orgGroup.appendChild(sv("line", { x1: cx - 3, y1: cy - 4.5, x2: cx - 3, y2: cy + 4.5, stroke: "var(--muted)", "stroke-width": "1" }));
            orgGroup.appendChild(sv("line", { x1: cx + 2, y1: cy - 4.8, x2: cx + 2, y2: cy + 4.8, stroke: "var(--muted)", "stroke-width": "1" }));
            orgGroup.appendChild(sv("path", {
              d: "M " + (cx - 7) + " " + (cy - 2) + " L " + (cx - 11) + " " + (cy - 5),
              stroke: "var(--ink-2)", "stroke-width": "1.1", fill: "none"
            }));
          } else {
            orgGroup.appendChild(sv("circle", {
              cx: cx, cy: cy, r: 7.2,
              fill: "var(--surface-2)", stroke: "var(--line-strong)", "stroke-width": "1.5"
            }));
          }
        }
        orgSub.textContent = st0.org === "seeds" ? t(T.seedsShort) : (st0.org === "woodlice" ? t(T.woodliceShort) : t(T.beadsShort));
        kohGroupA.setAttribute("transform", "translate(40,0)");
        kohGroupB.setAttribute("transform", "translate(300,0)");
        drawKohBox(kohGroupA, st0.koh);
        drawKohBox(kohGroupB, st0.koh);
      }

      ui0 = {
        orgBtns: orgBtns, kohBtn: kohBtn, playBtn: playBtn,
        tempInp: tempInp, massInp: massInp,
        bathRect: bathRect, bathLbl: bathLbl,
        fluidPath: fluidPath, menL: menL, menR: menR, menTag: menTag,
        o2Dots: o2Dots, co2Dots: co2Dots,
        timeVal: timeVal, shiftVal: shiftVal, rateVal: rateVal, rateCard: rateCard,
        msgBox: msgBox, drawOrgAndKoh: drawOrgAndKoh
      };

      drawOrgAndKoh();
      sync0Controls();
      draw0();
    }

    function sync0Controls() {
      if (!ui0) return;
      ui0.orgBtns.forEach(function (item) {
        item.btn.setAttribute("aria-pressed", item.key === st0.org ? "true" : "false");
      });
      ui0.kohBtn.setAttribute("aria-pressed", st0.koh ? "true" : "false");
      ui0.kohBtn.textContent = t(st0.koh ? T.kohOn : T.kohOff);
      ui0.playBtn.textContent = st0.playing ? "⏸ " + t(T.pause) : "▶ " + t(T.play);
      ui0.playBtn.setAttribute("aria-pressed", st0.playing ? "true" : "false");
    }

    function draw0() {
      if (dead || !ui0) return;
      var dispMm = clamp(st0.volMm3 / AREA_MM2, 0, 72);
      var pxShift = dispMm * 0.8;
      var yL = f1(142 - pxShift);
      var yR = f1(142 + pxShift);

      ui0.fluidPath.setAttribute("d", "M 170 " + yL + " L 170 208 A 40 20 0 0 0 250 208 L 250 " + yR);
      ui0.menL.setAttribute("points", "156," + yL + " 163," + f1(yL - 4) + " 163," + f1(yL + 4));
      ui0.menR.setAttribute("points", "264," + yR + " 257," + f1(yR - 4) + " 257," + f1(yR + 4));

      ui0.bathLbl.textContent = t(T.waterBath) + ": " + st0.temp + " °C";
      ui0.bathRect.setAttribute("fill", st0.temp > 37 ? "var(--bad-soft)" : (st0.temp >= 30 ? "var(--warn-soft)" : "var(--accent-soft)"));

      var respiring = st0.org !== "beads";
      var activeShift = respiring && st0.koh && st0.temp < 44;
      ui0.menTag.textContent = (activeShift && dispMm > 0.2) ? (t(T.pulledTowardA) + " (+" + f1(dispMm).toFixed(1) + " mm)") : t(T.noNetShift);
      ui0.menTag.setAttribute("style", "font-size:11.5px;font-weight:800;fill:" + (activeShift ? "var(--bad)" : "var(--muted)"));

      // Gas dot animations inside Tube A
      var effRate = instantRatePerG();
      var alive = respiring && tempFactor(st0.temp) > 0.03;
      for (var i = 0; i < 5; i++) {
        var u = (st0.gasT + i / 5) % 1;
        var colX = 54 + i * 13;
        var o2 = ui0.o2Dots[i];
        var co2 = ui0.co2Dots[i];
        if (!alive) {
          o2.setAttribute("cx", colX);
          o2.setAttribute("cy", 84 + (i % 2) * 14);
          o2.setAttribute("opacity", "0.6");
          co2.setAttribute("opacity", "0");
        } else {
          o2.setAttribute("cx", f1(colX + Math.sin(u * 6.28) * 3));
          o2.setAttribute("cy", f1(76 + u * 54));
          o2.setAttribute("opacity", f2(1 - u * 0.55));
          if (st0.koh) {
            co2.setAttribute("cx", f1(colX + Math.cos(u * 6.28) * 2.5));
            co2.setAttribute("cy", f1(155 + u * 38));
            co2.setAttribute("opacity", f2(1 - u * 0.95));
          } else {
            co2.setAttribute("cx", f1(colX + Math.cos(u * 6.28) * 3));
            co2.setAttribute("cy", f1(128 - u * 52));
            co2.setAttribute("opacity", f2(0.95 - u * 0.35));
          }
        }
      }

      ui0.timeVal.textContent = f1(st0.tMin).toFixed(1) + " / 10.0 " + t(T.unitMin);
      ui0.shiftVal.textContent = "+" + f1(dispMm).toFixed(1) + " " + t(T.unitMm);
      var shownRate = st0.tMin > 0.05 ? (st0.volMm3 / (st0.mass * st0.tMin)) : effRate;
      if (!st0.koh || !respiring) shownRate = 0;
      ui0.rateVal.textContent = f2(shownRate).toFixed(2);

      ui0.rateCard.className = "cr-card " + (!respiring ? "" : (!st0.koh ? "is-warn" : (st0.temp > 37 ? "is-bad" : "is-good")));

      var msgKey = "msgKohOnNorm";
      var msgCls = "cr-msg is-good";
      if (!respiring) {
        msgKey = "msgBeads";
        msgCls = "cr-msg";
      } else if (!st0.koh) {
        msgKey = "msgKohOff";
        msgCls = "cr-msg is-warn";
      } else if (st0.temp > 37) {
        msgKey = "msgDenat";
        msgCls = "cr-msg is-bad";
      } else if (st0.temp <= 15) {
        msgKey = "msgCold";
        msgCls = "cr-msg";
      } else if (st0.temp >= 32 && st0.temp <= 37) {
        msgKey = "msgOpt";
        msgCls = "cr-msg is-good";
      }
      ui0.msgBox.className = msgCls;
      ui0.msgBox.innerHTML = t(T[msgKey]);
    }

    /* =====================================================================
       TAB 1 (AHL): MITOCHONDRIAL ETC & CHEMIOSMOSIS
       ===================================================================== */
    function buildTab1() {
      stage.innerHTML = "";
      panel.innerHTML = "";
      spanWrap.innerHTML = "";
      ui0 = null;

      var svg = sv("svg", { viewBox: "0 0 420 265", role: "img", "aria-label": t(T.aria1) });
      stage.appendChild(svg);

      var imsBg = sv("rect", { x: 0, y: 0, width: 420, height: 84, fill: "var(--warn-soft)", "fill-opacity": "0.65" });
      svg.appendChild(imsBg);

      svg.appendChild(sv("rect", { x: 0, y: 148, width: 420, height: 117, fill: "var(--surface)" }));

      svg.appendChild(sv("text", { x: 10, y: 17, style: "font-size:12.5px;font-weight:800;fill:var(--ink)" }, t(T.imsLbl)));
      var imsPhTxt = sv("text", { x: 410, y: 17, "text-anchor": "end", style: "font-size:12px;font-weight:800;fill:var(--warn)" });
      svg.appendChild(imsPhTxt);

      svg.appendChild(sv("text", { x: 10, y: 256, style: "font-size:12.5px;font-weight:800;fill:var(--ink)" }, t(T.matrixLbl)));
      var matPhTxt = sv("text", { x: 410, y: 256, "text-anchor": "end", style: "font-size:12px;font-weight:800;fill:var(--ink-2)" });
      svg.appendChild(matPhTxt);

      svg.appendChild(sv("text", { x: 132, y: 33, "text-anchor": "middle", style: "font-size:11.5px;font-weight:800;fill:var(--accent-ink)" }, t(T.etcLbl)));
      svg.appendChild(sv("text", { x: 10, y: 76, style: "font-size:10.5px;font-weight:700;fill:var(--muted)" }, t(T.cristaLbl)));

      var bilayerG = sv("g");
      svg.appendChild(bilayerG);

      var carrierRects = [50, 114, 178].map(function (cx) {
        var r = sv("rect", {
          x: cx, y: 78, width: 36, height: 76, rx: 9,
          fill: "var(--accent-soft)", stroke: "var(--accent)", "stroke-width": "2"
        });
        svg.appendChild(r);
        return r;
      });

      svg.appendChild(sv("path", {
        d: "M 52 184 Q 56 154 68 116 L 132 116 L 196 116 Q 204 154 206 174",
        fill: "none", stroke: "var(--ahl)", "stroke-width": "2", "stroke-dasharray": "4 3", "stroke-opacity": "0.7"
      }));
      svg.appendChild(sv("path", {
        d: "M 132 196 L 132 116",
        fill: "none", stroke: "var(--ahl)", "stroke-width": "1.6", "stroke-dasharray": "3 3", "stroke-opacity": "0.65"
      }));

      var nadTxt = sv("text", { x: 56, y: 204, "text-anchor": "middle", style: "font-size:10.5px;font-weight:800;fill:var(--ahl)" }, t(T.redNadLbl));
      var fadTxt = sv("text", { x: 132, y: 226, "text-anchor": "middle", style: "font-size:10.5px;font-weight:700;fill:var(--ahl)" }, t(T.redFadLbl));
      var o2Box = sv("rect", { x: 150, y: 174, width: 114, height: 26, rx: 5, fill: "var(--accent-soft)", stroke: "var(--accent)", "stroke-width": "1.4" });
      var o2Txt = sv("text", { x: 207, y: 191, "text-anchor": "middle", style: "font-size:10.5px;font-weight:800;fill:var(--accent-ink)" });
      svg.appendChild(nadTxt);
      svg.appendChild(fadTxt);
      svg.appendChild(o2Box);
      svg.appendChild(o2Txt);

      // Proton Leak Channel (x=248..276, y=78..154, visible only in leaky mode)
      var leakG = sv("g");
      leakG.appendChild(sv("rect", {
        x: 248, y: 78, width: 28, height: 76, rx: 6,
        fill: "var(--bad-soft)", stroke: "var(--bad)", "stroke-width": "1.8", "stroke-dasharray": "4 3"
      }));
      leakG.appendChild(sv("text", {
        x: 262, y: 72, "text-anchor": "middle",
        style: "font-size:10.5px;font-weight:800;fill:var(--bad)"
      }, t(T.leakLbl)));
      leakG.appendChild(sv("path", {
        d: "M 284 168 Q 292 160 284 152 M 293 172 Q 301 164 293 156",
        fill: "none", stroke: "var(--bad)", "stroke-width": "2", "stroke-linecap": "round"
      }));
      leakG.appendChild(sv("text", {
        x: 262, y: 218, "text-anchor": "middle",
        style: "font-size:11.5px;font-weight:800;fill:var(--bad)"
      }, t(T.heatBadge)));
      svg.appendChild(leakG);

      // ATP Synthase (x=318..386)
      svg.appendChild(sv("text", {
        x: 352, y: 72, "text-anchor": "middle",
        style: "font-size:11.5px;font-weight:800;fill:var(--theme-c)"
      }, t(T.atpSynShort)));
      svg.appendChild(sv("rect", {
        x: 336, y: 78, width: 32, height: 74, rx: 6,
        fill: "var(--theme-c-soft)", stroke: "var(--theme-c)", "stroke-width": "2"
      }));
      svg.appendChild(sv("rect", {
        x: 345, y: 150, width: 14, height: 18,
        fill: "var(--theme-c-soft)", stroke: "var(--theme-c)", "stroke-width": "1.6"
      }));
      var synHead = sv("ellipse", {
        cx: 352, cy: 186, rx: 28, ry: 20,
        fill: "var(--theme-c-soft)", stroke: "var(--theme-c)", "stroke-width": "2.2"
      });
      svg.appendChild(synHead);
      var rotorG = sv("g");
      [0, 60, 120].forEach(function (ang) {
        var r = ang * Math.PI / 180;
        var dx = Math.cos(r) * 16, dy = Math.sin(r) * 11;
        rotorG.appendChild(sv("line", {
          x1: f1(352 - dx), y1: f1(186 - dy), x2: f1(352 + dx), y2: f1(186 + dy),
          stroke: "var(--theme-c)", "stroke-width": "2.5", "stroke-linecap": "round"
        }));
      });
      rotorG.appendChild(sv("circle", { cx: 352, cy: 186, r: 4.5, fill: "var(--theme-c)" }));
      svg.appendChild(rotorG);

      var atpBox = sv("rect", { x: 300, y: 214, width: 104, height: 24, rx: 5, fill: "var(--good-soft)", stroke: "var(--good)", "stroke-width": "1.5" });
      var atpTxt = sv("text", { x: 352, y: 230, "text-anchor": "middle", style: "font-size:11px;font-weight:800;fill:var(--good)" });
      svg.appendChild(atpBox);
      svg.appendChild(atpTxt);

      var imsProtons = [];
      for (var p = 0; p < 14; p++) {
        var pg = sv("g");
        pg.appendChild(sv("circle", { cx: 0, cy: 0, r: 5.5, fill: "var(--warn)" }));
        pg.appendChild(sv("text", { x: 0, y: 3, "text-anchor": "middle", style: "font-size:7.5px;font-weight:800;fill:var(--surface)" }, "H⁺"));
        svg.appendChild(pg);
        imsProtons.push(pg);
      }

      var pumpProtons = [];
      for (var q = 0; q < 6; q++) {
        var qg = sv("g");
        qg.appendChild(sv("circle", { cx: 0, cy: 0, r: 6, fill: "var(--warn)", stroke: "var(--surface)", "stroke-width": "1" }));
        qg.appendChild(sv("text", { x: 0, y: 3, "text-anchor": "middle", style: "font-size:8px;font-weight:800;fill:var(--surface)" }, "H⁺"));
        svg.appendChild(qg);
        pumpProtons.push(qg);
      }

      var synProtons = [];
      for (var sp = 0; sp < 3; sp++) {
        var spg = sv("g");
        spg.appendChild(sv("circle", { cx: 0, cy: 0, r: 6, fill: "var(--warn)", stroke: "var(--surface)", "stroke-width": "1" }));
        spg.appendChild(sv("text", { x: 0, y: 3, "text-anchor": "middle", style: "font-size:8px;font-weight:800;fill:var(--surface)" }, "H⁺"));
        svg.appendChild(spg);
        synProtons.push(spg);
      }

      var electrons = [];
      for (var eIdx = 0; eIdx < 6; eIdx++) {
        var eg = sv("g");
        eg.appendChild(sv("circle", { cx: 0, cy: 0, r: 5, fill: "var(--ahl)", stroke: "var(--surface)", "stroke-width": "1" }));
        eg.appendChild(sv("text", { x: 0, y: 2.8, "text-anchor": "middle", style: "font-size:7.5px;font-weight:800;fill:var(--surface)" }, "e⁻"));
        svg.appendChild(eg);
        electrons.push(eg);
      }

      function drawBilayer(isLeaky) {
        bilayerG.innerHTML = "";
        for (var x = 12; x <= 408; x += 10) {
          var inCarrier = (x >= 46 && x <= 90) || (x >= 110 && x <= 154) || (x >= 174 && x <= 220) || (x >= 332 && x <= 372);
          var inLeak = isLeaky && (x >= 244 && x <= 280);
          if (inCarrier || inLeak) continue;
          bilayerG.appendChild(sv("line", { x1: x - 1.5, y1: 92, x2: x - 1.5, y2: 140, stroke: "var(--line-strong)", "stroke-width": "1" }));
          bilayerG.appendChild(sv("line", { x1: x + 1.5, y1: 92, x2: x + 1.5, y2: 140, stroke: "var(--line-strong)", "stroke-width": "1" }));
          bilayerG.appendChild(sv("circle", { cx: x, cy: 89, r: 3.6, fill: "var(--surface-2)", stroke: "var(--line-strong)", "stroke-width": "1.2" }));
          bilayerG.appendChild(sv("circle", { cx: x, cy: 143, r: 3.6, fill: "var(--surface-2)", stroke: "var(--line-strong)", "stroke-width": "1.2" }));
        }
      }

      var leg = el("ul", { class: "wl-legend" }, [
        el("li", null, [el("i", { class: "cr-sw cr-sw--round", style: "background:var(--ahl);border-color:var(--ahl)" }), t(T.legE)]),
        el("li", null, [el("i", { class: "cr-sw cr-sw--round", style: "background:var(--warn);border-color:var(--warn)" }), t(T.legH)]),
        el("li", null, [el("i", { class: "cr-sw", style: "background:var(--accent-soft);border-color:var(--accent)" }), t(T.legCarrier)]),
        el("li", null, [el("i", { class: "cr-sw", style: "background:var(--theme-c-soft);border-color:var(--theme-c)" }), t(T.legSyn)])
      ]);
      stage.appendChild(leg);

      var condRow = el("div", { class: "cr-row" });
      var condBtns = [
        ["normal", T.condNormal],
        ["noO2", T.condNoO2],
        ["leaky", T.condLeaky]
      ].map(function (pair) {
        var b = el("button", {
          type: "button",
          class: "cr-btn",
          "aria-pressed": st1.cond === pair[0] ? "true" : "false",
          text: t(pair[1])
        });
        b.addEventListener("click", function () {
          st1.cond = pair[0];
          if (noMotion) {
            var tg = targetGauges(st1.cond);
            st1.gNad = tg.nad; st1.gGrad = tg.grad; st1.gAtp = tg.atp; st1.gHeat = tg.heat;
          }
          drawBilayer(st1.cond === "leaky");
          sync1Controls();
          draw1();
          kick();
        });
        condRow.appendChild(b);
        return { key: pair[0], btn: b };
      });
      panel.appendChild(condRow);

      var ctlRow = el("div", { class: "cr-row" });
      var playBtn = el("button", { type: "button", class: "cr-btn" });
      playBtn.addEventListener("click", function () {
        st1.playing = !st1.playing;
        sync1Controls();
        if (st1.playing) kick();
      });
      var stepBtn = el("button", { type: "button", class: "cr-btn", text: t(T.stepBtn) });
      stepBtn.addEventListener("click", function () {
        st1.playing = false;
        st1.phase = (st1.phase + 0.14) % 1;
        var tg = targetGauges(st1.cond);
        st1.gNad = tg.nad; st1.gGrad = tg.grad; st1.gAtp = tg.atp; st1.gHeat = tg.heat;
        sync1Controls();
        draw1();
      });
      ctlRow.appendChild(playBtn);
      ctlRow.appendChild(stepBtn);
      panel.appendChild(ctlRow);

      var gauges = el("div", { class: "cr-gauges" });
      function mkGauge(labelText, fillCls) {
        var valEl = el("span", { class: "cr-gauge__val" });
        var fillEl = el("span", { class: "cr-bar__fill " + fillCls });
        var box = el("div", { class: "cr-gauge" }, [
          el("div", { class: "cr-gauge__head" }, [el("span", { text: labelText }), valEl]),
          el("div", { class: "cr-bar" }, fillEl)
        ]);
        gauges.appendChild(box);
        return { valEl: valEl, fillEl: fillEl };
      }
      var gNad = mkGauge(t(T.gNadLbl), "is-ahl");
      var gPh = mkGauge(t(T.gPhLbl), "is-warn");
      var gAtp = mkGauge(t(T.gAtpLbl), "is-good");
      panel.appendChild(gauges);

      var msgBox = el("div", { class: "cr-msg", "aria-live": "polite" });
      panel.appendChild(msgBox);

      panel.appendChild(el("div", { class: "wl-exam" }, [
        el("strong", { text: t(T.exam0) + ": " }),
        document.createTextNode(t(T.ex1Text))
      ]));

      spanWrap.appendChild(el("details", null, [
        el("summary", { text: t(T.more1Title) }),
        el("div", { class: "cr-det-body" }, [
          el("p", { style: "margin:0", text: t(T.more1Body) })
        ])
      ]));

      ui1 = {
        condBtns: condBtns, playBtn: playBtn,
        imsBg: imsBg, imsPhTxt: imsPhTxt, matPhTxt: matPhTxt,
        carrierRects: carrierRects, nadTxt: nadTxt, fadTxt: fadTxt,
        o2Box: o2Box, o2Txt: o2Txt, leakG: leakG, rotorG: rotorG,
        atpBox: atpBox, atpTxt: atpTxt,
        imsProtons: imsProtons, pumpProtons: pumpProtons, synProtons: synProtons, electrons: electrons,
        gNad: gNad, gPh: gPh, gAtp: gAtp, msgBox: msgBox,
        drawBilayer: drawBilayer
      };

      drawBilayer(st1.cond === "leaky");
      sync1Controls();
      draw1();
    }

    function sync1Controls() {
      if (!ui1) return;
      ui1.condBtns.forEach(function (item) {
        item.btn.setAttribute("aria-pressed", item.key === st1.cond ? "true" : "false");
      });
      ui1.playBtn.textContent = st1.playing ? "⏸ " + t(T.pause) : "▶ " + t(T.play);
      ui1.playBtn.setAttribute("aria-pressed", st1.playing ? "true" : "false");
    }

    function draw1() {
      if (dead || !ui1) return;
      var c = st1.cond;
      var ph = st1.phase;
      var isNoO2 = c === "noO2";
      var isLeaky = c === "leaky";

      var imsPh = 6.8 + (1 - st1.gGrad) * 0.5;
      var matPh = 7.8 - (1 - st1.gGrad) * 0.45;
      ui1.imsBg.setAttribute("fill-opacity", f2(0.12 + st1.gGrad * 0.55));
      ui1.imsPhTxt.textContent = "pH " + f1(imsPh).toFixed(1) + " · [H⁺] " + (st1.gGrad > 0.5 ? "↑↑" : "↓");
      ui1.imsPhTxt.setAttribute("style", "font-size:12px;font-weight:800;fill:" + (st1.gGrad > 0.5 ? "var(--warn)" : "var(--muted)"));
      ui1.matPhTxt.textContent = "pH " + f1(matPh).toFixed(1);

      ui1.carrierRects.forEach(function (r) {
        r.setAttribute("fill", isNoO2 ? "var(--bad-soft)" : "var(--accent-soft)");
        r.setAttribute("stroke", isNoO2 ? "var(--bad)" : "var(--accent)");
      });
      ui1.nadTxt.setAttribute("opacity", isNoO2 ? "0.45" : "1");
      ui1.fadTxt.setAttribute("opacity", isNoO2 ? "0.45" : "1");

      if (isNoO2) {
        ui1.o2Box.setAttribute("fill", "var(--bad-soft)");
        ui1.o2Box.setAttribute("stroke", "var(--bad)");
        ui1.o2Txt.textContent = t(T.noO2Badge);
        ui1.o2Txt.setAttribute("style", "font-size:10.5px;font-weight:800;fill:var(--bad)");
      } else {
        ui1.o2Box.setAttribute("fill", "var(--accent-soft)");
        ui1.o2Box.setAttribute("stroke", "var(--accent)");
        ui1.o2Txt.textContent = t(T.o2RxnLbl);
        ui1.o2Txt.setAttribute("style", "font-size:10.5px;font-weight:800;fill:var(--accent-ink)");
      }

      if (isLeaky) ui1.leakG.removeAttribute("hidden");
      else ui1.leakG.setAttribute("hidden", "");

      var rotDeg = (c === "normal") ? (ph * 360 * 2) : (isLeaky ? (ph * 45) : 0);
      ui1.rotorG.setAttribute("transform", "rotate(" + f1(rotDeg) + " 352 186)");
      if (c === "normal") {
        ui1.atpBox.setAttribute("fill", "var(--good-soft)");
        ui1.atpBox.setAttribute("stroke", "var(--good)");
        ui1.atpTxt.textContent = t(T.atpMake);
        ui1.atpTxt.setAttribute("style", "font-size:11px;font-weight:800;fill:var(--good)");
      } else if (isNoO2) {
        ui1.atpBox.setAttribute("fill", "var(--bad-soft)");
        ui1.atpBox.setAttribute("stroke", "var(--bad)");
        ui1.atpTxt.textContent = t(T.atpStall);
        ui1.atpTxt.setAttribute("style", "font-size:11px;font-weight:800;fill:var(--bad)");
      } else {
        ui1.atpBox.setAttribute("fill", "var(--warn-soft)");
        ui1.atpBox.setAttribute("stroke", "var(--warn)");
        ui1.atpTxt.textContent = t(T.atpLow);
        ui1.atpTxt.setAttribute("style", "font-size:11px;font-weight:800;fill:var(--warn)");
      }

      var eStops = [[68, 134], [68, 116], [100, 116], [132, 116], [164, 116], [196, 116], [204, 152]];
      for (var ei = 0; ei < ui1.electrons.length; ei++) {
        var eg = ui1.electrons[ei];
        var pos = isNoO2 ? (ei / 5) : ((ph * 1.2 + ei / 6) % 1);
        var idx = Math.min(eStops.length - 2, Math.floor(pos * (eStops.length - 1)));
        var frac = pos * (eStops.length - 1) - idx;
        var ex = eStops[idx][0] + (eStops[idx + 1][0] - eStops[idx][0]) * frac;
        var ey = eStops[idx][1] + (eStops[idx + 1][1] - eStops[idx][1]) * frac;
        eg.setAttribute("transform", "translate(" + f1(ex) + " " + f1(ey) + ")");
      }

      var pumpXs = [68, 132, 196];
      for (var qi = 0; qi < ui1.pumpProtons.length; qi++) {
        var qg = ui1.pumpProtons[qi];
        if (isNoO2) {
          qg.setAttribute("opacity", "0.25");
          qg.setAttribute("transform", "translate(" + pumpXs[qi % 3] + " " + (154 + (qi >= 3 ? 16 : 0)) + ")");
        } else {
          var qu = (ph + (qi % 2) * 0.5 + qi * 0.17) % 1;
          qg.setAttribute("opacity", f2(1 - qu * 0.25));
          qg.setAttribute("transform", "translate(" + pumpXs[qi % 3] + " " + f1(158 - qu * 96) + ")");
        }
      }

      var visiblePool = c === "normal" ? 14 : (isLeaky ? 4 : 3);
      for (var pi = 0; pi < ui1.imsProtons.length; pi++) {
        var pg = ui1.imsProtons[pi];
        if (pi >= visiblePool) {
          pg.setAttribute("opacity", "0");
          continue;
        }
        var baseX = 28 + (pi * 27) % 364;
        var baseY = 46 + (pi % 3) * 11;
        var driftX = baseX + Math.sin(ph * 6.28 + pi) * 6;
        var driftY = baseY + Math.cos(ph * 6.28 + pi * 1.4) * 3;
        pg.setAttribute("opacity", "0.95");
        pg.setAttribute("transform", "translate(" + f1(driftX) + " " + f1(driftY) + ")");
      }

      for (var si = 0; si < ui1.synProtons.length; si++) {
        var spg = ui1.synProtons[si];
        if (isNoO2) {
          spg.setAttribute("opacity", "0");
          continue;
        }
        var su = (ph + si / 3) % 1;
        var rx = isLeaky ? 262 : 352;
        var ry = 66 + su * 102;
        spg.setAttribute("opacity", f2(0.95 - su * 0.25));
        spg.setAttribute("transform", "translate(" + rx + " " + f1(ry) + ")");
      }

      var nadPct = Math.round(st1.gNad * 100);
      ui1.gNad.fillEl.style.width = nadPct + "%";
      ui1.gNad.fillEl.className = "cr-bar__fill " + (nadPct > 40 ? "is-ahl" : "is-bad");
      ui1.gNad.valEl.textContent = nadPct > 40 ? t(T.gValHigh) : t(T.gValZero);

      var gradPct = Math.round(st1.gGrad * 100);
      ui1.gPh.fillEl.style.width = gradPct + "%";
      ui1.gPh.fillEl.className = "cr-bar__fill " + (gradPct > 40 ? "is-warn" : "is-bad");
      var dPh = f1(matPh - imsPh).toFixed(1);
      ui1.gPh.valEl.textContent = f1(matPh).toFixed(1) + " vs " + f1(imsPh).toFixed(1) + " (Δ " + dPh + ")";

      var atpPct = Math.round(st1.gAtp * 100);
      ui1.gAtp.fillEl.style.width = atpPct + "%";
      ui1.gAtp.fillEl.className = "cr-bar__fill " + (c === "normal" ? "is-good" : (isNoO2 ? "is-bad" : "is-warn"));
      ui1.gAtp.valEl.textContent = c === "normal" ? t(T.gValAtpNorm) : (isNoO2 ? t(T.gValAtpZero) : t(T.gValAtpLow));

      ui1.msgBox.className = "cr-msg " + (c === "normal" ? "is-good" : (isNoO2 ? "is-bad" : "is-warn"));
      ui1.msgBox.innerHTML = t(c === "normal" ? T.msgT1Norm : (isNoO2 ? T.msgT1NoO2 : T.msgT1Leaky));
    }

    function setTab(idx) {
      tab = idx === 1 ? 1 : 0;
      tabBtns.forEach(function (b, k) {
        b.setAttribute("aria-selected", k === tab ? "true" : "false");
        b.setAttribute("tabindex", k === tab ? "0" : "-1");
      });
      if (tab === 0) buildTab0();
      else buildTab1();
      kick();
    }

    function shouldAnimate() {
      if (dead || !vis) return false;
      if (tab === 0) return st0.playing;
      var tg = targetGauges(st1.cond);
      var settling = !noMotion && (Math.abs(st1.gGrad - tg.grad) > 0.01 || Math.abs(st1.gAtp - tg.atp) > 0.01);
      return st1.playing || settling;
    }

    function kick() {
      if (!raf && shouldAnimate()) {
        lastTs = 0;
        raf = requestAnimationFrame(frame);
      }
    }

    function frame(ts) {
      raf = 0;
      if (dead || !vis) return;
      var dt = lastTs ? Math.min(0.05, Math.max(0, (ts - lastTs) / 1000)) : 0.016;
      lastTs = ts;
      if (tab === 0) {
        sim0(dt);
        draw0();
      } else {
        sim1(dt);
        draw1();
      }
      if (shouldAnimate()) {
        raf = requestAnimationFrame(frame);
      }
    }

    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(function (entries) {
        if (!entries || !entries.length) return;
        vis = !!entries[entries.length - 1].isIntersecting;
        if (vis) kick();
        else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      }, { threshold: 0.05 });
      io.observe(root);
    }

    setTab(tab);

    return function cleanup() {
      dead = true;
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      if (io) {
        io.disconnect();
        io = null;
      }
    };
  }

  IB.registerWidget("cell-respiration", {
    title: L("Respirometer & chemiosmosis", "呼吸計と化学滲透", "呼吸測定計與化學滲透", "호흡 측정계와 화학 삼투"),
    mount: mount
  });
})();
