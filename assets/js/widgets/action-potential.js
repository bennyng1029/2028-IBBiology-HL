/* Widget: action-potential — IB Biology C2.2 Neural signalling
   Tab 0: Action potential, ion channels, oscilloscope trace & saltatory conduction (C2.2.2–C2.2.4, C2.2.8–C2.2.11)
   Tab 1: Synaptic transmission, IPSP, summation & exogenous drugs (C2.2.6–C2.2.7, C2.2.12–C2.2.14) */
(function () {
  "use strict";

  var L = function (en, ja, zh, ko) { return { en: en, ja: ja, zh: zh, ko: ko }; };
  var STYLE_ID = "w-action-potential-css";

  var CSS = [
    ".w-action-potential{color:var(--ink);font-size:.95rem;line-height:1.45;max-width:100%}",
    ".w-action-potential *{box-sizing:border-box}",
    ".w-action-potential [hidden]{display:none!important}",
    ".w-action-potential .wl-tabs{margin-bottom:.6rem}",
    ".w-action-potential .wl-tabs [role='tab']{min-height:40px;font-size:.88rem;padding:.35rem .75rem}",
    ".w-action-potential .ap-stage-stack{display:grid;gap:.45rem}",
    ".w-action-potential .ap-svg{display:block;width:100%;height:auto;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);touch-action:manipulation}",
    ".w-action-potential .ap-svg-top{max-height:min(28vh,232px)}",
    ".w-action-potential .ap-svg-bot{max-height:min(24vh,184px);cursor:crosshair;touch-action:none}",
    ".w-action-potential .ap-svg text{fill:var(--ink);font-family:inherit}",
    ".w-action-potential .ap-row{display:flex;flex-wrap:wrap;gap:.35rem;align-items:center}",
    ".w-action-potential .ap-seg{display:grid;grid-template-columns:1fr 1fr;gap:.35rem}",
    ".w-action-potential .ap-modes{display:grid;grid-template-columns:repeat(auto-fit,minmax(8.5rem,1fr));gap:.35rem}",
    ".w-action-potential .ap-btn{font:inherit;font-size:.84rem;font-weight:700;min-height:40px;min-width:40px;padding:.3rem .65rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;line-height:1.2;display:inline-flex;align-items:center;justify-content:center;gap:.35rem;text-align:center}",
    ".w-action-potential .ap-btn:hover{border-color:var(--ink);background:var(--surface-2)}",
    ".w-action-potential .ap-btn[aria-pressed='true']{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-action-potential .ap-btn[aria-pressed='true'] .badge--ahl{background:var(--surface);color:var(--ahl);border-color:var(--surface)}",
    ".w-action-potential .ap-btn:focus-visible,.w-action-potential input:focus-visible,.w-action-potential .ap-svg-bot:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
    ".w-action-potential .ap-field{display:grid;gap:.15rem}",
    ".w-action-potential .ap-field-head{display:flex;justify-content:space-between;align-items:baseline;gap:.5rem;font-size:.84rem;font-weight:700}",
    ".w-action-potential .ap-field input[type='range']{width:100%;min-height:40px;margin:0;accent-color:var(--accent)}",
    ".w-action-potential .ap-pill{display:inline-flex;align-items:center;gap:.3rem;padding:.12rem .5rem;border-radius:var(--radius);font-size:.78rem;font-weight:700;border:1px solid var(--line-strong);background:var(--surface-2);color:var(--ink)}",
    ".w-action-potential .ap-pill.is-good{background:var(--good-soft);border-color:var(--good);color:var(--good)}",
    ".w-action-potential .ap-pill.is-bad{background:var(--bad-soft);border-color:var(--bad);color:var(--bad)}",
    ".w-action-potential .ap-pill.is-warn{background:var(--warn-soft);border-color:var(--warn);color:var(--warn)}",
    ".w-action-potential .ap-pill.is-ahl{background:var(--ahl-soft);border-color:var(--ahl);color:var(--ahl)}",
    ".w-action-potential .ap-pill.is-c{background:var(--theme-c-soft);border-color:var(--theme-c);color:var(--theme-c)}",
    ".w-action-potential .ap-grid{display:grid;grid-template-columns:1fr 1fr;gap:.3rem}",
    ".w-action-potential .ap-stat{padding:.35rem .5rem;border:1px solid var(--line);border-radius:var(--radius);background:var(--surface);font-size:.8rem;line-height:1.25}",
    ".w-action-potential .ap-stat-k{display:block;color:var(--muted);font-size:.73rem;margin-bottom:.1rem}",
    ".w-action-potential .ap-stat-v{font-weight:700;color:var(--ink)}",
    ".w-action-potential .ap-stat[data-state='open']{background:var(--good-soft);border-color:var(--good)}",
    ".w-action-potential .ap-stat[data-state='inact']{background:var(--warn-soft);border-color:var(--warn)}",
    ".w-action-potential .ap-stat[data-state='efflux']{background:var(--ahl-soft);border-color:var(--ahl)}",
    ".w-action-potential .ap-stat[data-state='fast']{background:var(--theme-c-soft);border-color:var(--theme-c)}",
    ".w-action-potential .ap-msg{background:var(--surface-2);border-left:4px solid var(--accent);border-radius:var(--radius);padding:.45rem .65rem;font-size:.87rem;line-height:1.45}",
    ".w-action-potential .ap-msg.is-warn{border-left-color:var(--warn);background:var(--warn-soft)}",
    ".w-action-potential .ap-msg.is-bad{border-left-color:var(--bad);background:var(--bad-soft)}",
    ".w-action-potential .ap-msg.is-good{border-left-color:var(--good);background:var(--good-soft)}",
    ".w-action-potential .ap-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.25rem}",
    ".w-action-potential .ap-step{font:inherit;font-size:.74rem;font-weight:600;min-height:40px;padding:.2rem .3rem;border-radius:var(--radius);border:1px solid var(--line-strong);background:var(--surface);color:var(--ink-2);cursor:pointer;line-height:1.15;text-align:center}",
    ".w-action-potential .ap-step[aria-pressed='true']{background:var(--accent-soft);border-color:var(--accent);color:var(--accent-ink);font-weight:700}",
    ".w-action-potential .ap-sum-btns{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.35rem}",
    ".w-action-potential .ap-sum-read{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.35rem;padding:.4rem .6rem;border:1.5px solid var(--line-strong);border-radius:var(--radius);background:var(--surface);font-size:.86rem;font-weight:700}",
    ".w-action-potential details{border:1px solid var(--line);border-radius:var(--radius);background:var(--surface);font-size:.86rem}",
    ".w-action-potential details summary{cursor:pointer;font-weight:700;min-height:40px;padding:.35rem .65rem;display:flex;align-items:center;color:var(--accent-ink)}",
    ".w-action-potential details p{margin:0;padding:.45rem .65rem .55rem;border-top:1px solid var(--line);color:var(--ink-2);line-height:1.45}",
    ".w-action-potential .wl-exam{font-size:.84rem;line-height:1.42}",
    ".w-action-potential .wl-legend{font-size:.8rem;margin-top:.35rem}",
    "@media(max-width:639px){.w-action-potential .ap-svg-top{max-height:min(27vh,198px)}.w-action-potential .ap-svg-bot{max-height:min(22vh,164px)}.w-action-potential .ap-modes{grid-template-columns:1fr 1fr}.w-action-potential .ap-btn{font-size:.8rem;padding:.25rem .45rem}.w-action-potential .ap-steps{grid-template-columns:1fr 1fr}}",
    "@media(prefers-reduced-motion:reduce){.w-action-potential *{transition:none!important;animation:none!important}}"
  ].join("\n");

  var T = {
    tabsAria: L("Neural signalling views", "神経シグナル伝達の表示", "神經訊號傳遞視圖", "신경 신호 전달 보기"),
    tab0: L("Action potential & axon", "活動電位と軸索", "動作電位與軸突", "활동 전위와 축삭"),
    tab1: L("Synapse & drugs", "シナプスと薬物", "突觸與藥物", "시냅스와 약물"),
    play: L("Play", "再生", "播放", "재생"),
    pause: L("Pause", "停止", "暫停", "일시 정지"),
    step: L("Step", "段階送り", "逐步", "단계 이동"),
    reset: L("Reset", "リセット", "重設", "초기화"),
    timeLbl: L("Time", "時間", "時間", "시간"),
    stimLbl: L("Stimulus strength", "刺激の強さ", "刺激強度", "자극 세기"),
    subThr: L("Sub-threshold (< −55 mV)", "閾値未満 (< −55 mV)", "低於閾電位 (< −55 mV)", "역치 미만 (< −55 mV)"),
    thrHit: L("Threshold reached (all-or-nothing)", "閾値到達（全か無かの法則）", "達到閾電位（全或無定律）", "역치 도달(실무율)"),
    unmyel: L("Unmyelinated axon", "無髄軸索 (unmyelinated)", "無髓鞘軸突 (unmyelinated)", "민말이집 축삭(unmyelinated)"),
    myel: L("Myelinated (saltatory)", "有髄軸索（跳躍伝導）", "有髓鞘軸突（跳躍傳導）", "말이집 축삭(도약 전도)"),
    outside: L("Outside: high [Na⁺] · low [K⁺]", "細胞外: 高[Na⁺] · 低[K⁺]", "細胞外：高[Na⁺] · 低[K⁺]", "세포 밖: 고[Na⁺] · 저[K⁺]"),
    inside: L("Inside: low [Na⁺] · high [K⁺] · A⁻", "細胞内: 低[Na⁺] · 高[K⁺] · 負イオン(A⁻)", "細胞內：低[Na⁺] · 高[K⁺] · 負電蛋白(A⁻)", "세포 안: 저[Na⁺] · 고[K⁺] · 음전하 단백질(A⁻)"),
    pumpShort: L("3Na⁺/2K⁺", "Na⁺/K⁺ポンプ", "鈉鉀泵", "Na⁺/K⁺ 펌프"),
    leakShort: L("K⁺ leak", "K⁺漏れ", "K⁺漏通道", "K⁺ 누출"),
    naChShort: L("VG Na⁺", "電位Na⁺", "電位門控Na⁺", "전압Na⁺"),
    kChShort: L("VG K⁺", "電位K⁺", "電位門控K⁺", "전압K⁺"),
    schwann: L("Schwann cell (myelin)", "シュワン細胞（髄鞘）", "施旺細胞（髓鞘）", "슈반 세포(말이집)"),
    ranvier: L("Node of Ranvier", "ランビエ絞輪", "郎飛氏結", "랑비에 결절"),
    localCur: L("Local currents →", "局所電流 →", "局部電流 →", "국소 전류 →"),
    saltatory: L("Saltatory conduction →", "跳躍伝導 →", "跳躍傳導 →", "도약 전도 →"),
    refracShort: L("Refractory", "不応期", "不應期", "불응기"),
    spdUnmyel: L("~1–2 m s⁻¹ (continuous)", "~1–2 m s⁻¹（連続伝導）", "~1–2 m s⁻¹（連續傳導）", "~1–2 m s⁻¹(연속 전도)"),
    spdMyel: L("~50–120 m s⁻¹ (saltatory)", "~50–120 m s⁻¹（跳躍伝導）", "~50–120 m s⁻¹（跳躍傳導）", "~50–120 m s⁻¹(도약 전도)"),
    thrLine: L("Threshold −55 mV", "閾電位 −55 mV", "閾電位 −55 mV", "역치 −55 mV"),
    restLine: L("Resting −70 mV", "静止電位 −70 mV", "靜息電位 −70 mV", "휴지 전위 −70 mV"),
    peakLbl: L("+30 mV peak", "+30 mV 頂点", "+30 mV 峰值", "+30 mV 정점"),
    repolLbl: L("Repolarisation", "再分極", "復極化", "재분극"),
    depolLbl: L("Depolarisation", "脱分極", "去極化", "탈분극"),
    hyperLbl: L("Hyperpolarisation", "過分極", "超極化", "과분극"),
    timeMs: L("Time (ms)", "時間 (ms)", "時間 (ms)", "시간 (ms)"),
    potMv: L("Potential (mV)", "膜電位 (mV)", "膜電位 (mV)", "막전위 (mV)"),
    stPump: L("Na⁺/K⁺ pump (ATP)", "Na⁺/K⁺ポンプ (ATP)", "Na⁺/K⁺ 泵 (ATP)", "Na⁺/K⁺ 펌프(ATP)"),
    stNa: L("Voltage-gated Na⁺", "電位依存性Na⁺チャネル", "電壓門控 Na⁺ 通道", "전압 개폐성 Na⁺ 통로"),
    stK: L("Voltage-gated K⁺", "電位依存性K⁺チャネル", "電壓門控 K⁺ 通道", "전압 개폐성 K⁺ 통로"),
    stCond: L("Axon conduction", "軸索の伝導", "軸突傳導", "축삭 전도"),
    vPumpActive: L("3 Na⁺ out / 2 K⁺ in", "3 Na⁺外 / 2 K⁺内", "3 Na⁺出 / 2 K⁺入", "3 Na⁺ 밖 / 2 K⁺ 안"),
    vClosed: L("Closed", "閉 (closed)", "關閉", "닫힘"),
    vOpenNa: L("Open: Na⁺ influx", "開: Na⁺流入", "開啟：Na⁺內流", "열림: Na⁺ 유입"),
    vInactNa: L("Inactivated (plugged)", "不活性化（閉塞）", "失活（堵塞）", "비활성화(막힘)"),
    vOpenK: L("Open: K⁺ efflux", "開: K⁺流出", "開啟：K⁺外流", "열림: K⁺ 유출"),
    vNoProp: L("Local decay (no impulse)", "局所減衰（伝導なし）", "局部衰減（無動作電位）", "국소 감쇠(전도 없음)"),
    vSlowProp: L("Continuous (~1–2 m s⁻¹)", "連続伝導 (~1–2 m s⁻¹)", "連續傳導 (~1–2 m s⁻¹)", "연속 전도(~1–2 m s⁻¹)"),
    vFastProp: L("Saltatory (~50–120 m s⁻¹)", "跳躍伝導 (~50–120 m s⁻¹)", "跳躍傳導 (~50–120 m s⁻¹)", "도약 전도(~50–120 m s⁻¹)"),
    msgRest: L("Resting potential (−70 mV): the ATP-driven Na⁺/K⁺ pump moves 3 Na⁺ out and 2 K⁺ in; K⁺ leak channels let some K⁺ diffuse out, keeping the inside negative.", "静止電位 (−70 mV): ATP駆動のNa⁺/K⁺ポンプがNa⁺を3個外へ、K⁺を2個内へ運びます。K⁺漏れチャネルからK⁺が少し外へ漏れ、細胞内が負に保たれます。", "靜息電位 (−70 mV)：耗用 ATP 的 Na⁺/K⁺ 泵把 3 個 Na⁺ 泵出、2 個 K⁺ 泵入；K⁺ 漏通道讓少量 K⁺ 漏出，維持膜內負電。", "휴지 전위(−70 mV): ATP를 쓰는 Na⁺/K⁺ 펌프가 Na⁺ 3개를 밖으로, K⁺ 2개를 안으로 옮긴다. K⁺ 누출 통로로 K⁺가 조금 빠져나가 안쪽이 음전하로 유지된다."),
    msgSub: L("Sub-threshold stimulus: small Na⁺ entry causes weak local depolarisation, but it stays below −55 mV. Voltage-gated Na⁺ channels stay closed, so no action potential fires.", "閾値未満の刺激: わずかな脱分極が起きますが−55 mVに達しません。電位依存性Na⁺チャネルは開かず、活動電位は発生しません。", "低於閾電位的刺激：少量 Na⁺ 進入引起輕微去極化，但未能達到 −55 mV 閾電位。電壓門控 Na⁺ 通道維持關閉，不會引發動作電位。", "역치 미만 자극: 약한 탈분극이 일어나지만 −55 mV에 도달하지 못한다. 전압 개폐성 Na⁺ 통로가 열리지 않아 활동 전위가 발생하지 않는다."),
    msgStim: L("Local depolarisation reaches −55 mV threshold: enough voltage-gated Na⁺ channels begin to open to trigger the all-or-nothing spike.", "局所的な脱分極が閾電位 −55 mV に到達: 電位依存性Na⁺チャネルが開き始め、全か無かの法則による活動電位が始まります。", "局部去極化達到 −55 mV 閾電位：電壓門控 Na⁺ 通道開始開啟，觸發全或無的動作電位。", "국소 탈분극이 −55 mV 역치 전위에 도달했다: 전압 개폐성 Na⁺ 통로가 열리기 시작하여 실무율에 따른 활동 전위가 시작된다."),
    msgDepol: L("Depolarisation (to +30 mV): voltage-gated Na⁺ channels open wide and Na⁺ floods into the axon down its electrochemical gradient. Local currents depolarise the next region.", "脱分極 (+30 mVへ): 電位依存性Na⁺チャネルが開き、Na⁺が軸索内へ急速に流入します。局所電流が隣の部分を脱分極させます。", "去極化（升至 +30 mV）：電壓門控 Na⁺ 通道打開，Na⁺ 順電化學梯度湧入軸突；局部電流令相鄰膜區去極化。", "탈분극(+30 mV까지): 전압 개폐성 Na⁺ 통로가 열려 Na⁺가 축삭 안으로 쏟아져 들어온다. 국소 전류가 인접한 막을 탈분극시킨다."),
    msgRepol: L("Repolarisation: at +30 mV, Na⁺ channels inactivate (plugged) and voltage-gated K⁺ channels open. K⁺ floods out of the axon, restoring negative inside charge.", "再分極: +30 mVでNa⁺チャネルが不活性化（閉塞）し、電位依存性K⁺チャネルが開きます。K⁺が細胞外へ流出し、内側が再び負になります。", "復極化：在 +30 mV 時，Na⁺ 通道失活並堵塞，同時電壓門控 K⁺ 通道開啟，K⁺ 湧出軸突，使膜內恢復負電。", "재분극: +30 mV에서 Na⁺ 통로가 비활성화(막힘)되고 전압 개폐성 K⁺ 통로가 열린다. K⁺가 밖으로 쏟아져 나가 안쪽이 다시 음전하로 회복된다."),
    msgHyper: L("Hyperpolarisation & refractory period (−80 mV): K⁺ channels close slowly so extra K⁺ exits (undershoot). Na⁺ channels are inactivated then reset—preventing backward travel (one-way propagation).", "過分極と不応期 (−80 mV): K⁺チャネルがゆっくり閉じるため過剰にK⁺が出て過分極します。Na⁺チャネルの不活性化により逆流せず、一方向へ伝わります。", "超極化與不應期 (−80 mV)：K⁺ 通道緩慢關閉令過多 K⁺ 流出；Na⁺ 通道失活後重置，使這段進入不應期，確保神經衝動單向傳導。", "과분극과 불응기(−80 mV): K⁺ 통로가 천천히 닫혀 K⁺가 더 많이 나가면서 과분극된다. Na⁺ 통로의 비활성화로 인해 뒤로 되돌아가지 않고 한 방향으로만 전도된다."),
    det0: L("Giant squid unmyelinated axons (~500 µm wide) reach ~25 m s⁻¹ because wider diameter lowers internal resistance. Myelinated mammalian axons (~1–20 µm) reach up to 120 m s⁻¹ via saltatory conduction between nodes of Ranvier. Stronger suprathreshold stimuli increase impulse frequency, never spike height (+30 mV).", "イカの巨大無髄軸索（直径約500 µm）は内部抵抗が小さいため約25 m s⁻¹に達します。哺乳類の有髄軸索（約1–20 µm）はランビエ絞輪間の跳躍伝導により最大120 m s⁻¹に達します。閾値以上の強い刺激は活動電位の高さ（+30 mV）ではなく頻度を上げます。", "烏賊的巨大無髓鞘軸突（直徑約 500 µm）因內電阻低而可達 ~25 m s⁻¹；哺乳類有髓鞘軸突（~1–20 µm）靠郎飛氏結之間的跳躍傳導，速度可達 120 m s⁻¹。強刺激只會增加動作電位頻率，不會增加峰值高度（+30 mV）。", "오징어의 거대 민말이집 축삭(지름 약 500 µm)은 내부 저항이 작아 약 25 m s⁻¹에 이른다. 포유류의 말이집 축삭(약 1–20 µm)은 랑비에 결절 사이의 도약 전도로 최대 120 m s⁻¹에 이른다. 역치보다 강한 자극은 활동 전위의 크기(+30 mV)가 아니라 발생 빈도를 높인다."),
    exam0: L("Threshold (−55 mV) triggers an all-or-nothing +30 mV action potential; refractory period ensures one-way travel, and myelin speeds conduction via saltatory jumping at nodes of Ranvier.", "閾電位 (−55 mV) で全か無かの+30 mV活動電位が発生。不応期が一方向伝導を保証し、髄鞘はランビエ絞輪間の跳躍伝導で速度を上げます。", "達到閾電位 (−55 mV) 會引發全或無的 +30 mV 動作電位；不應期確保單向傳導；髓鞘使衝動在郎飛氏結間進行跳躍傳導以加快速度。", "역치(−55 mV)에 도달하면 실무율에 따라 +30 mV 활동 전위가 발생한다. 불응기는 한 방향 전도를 보장하며, 말이집은 랑비에 결절에서의 도약 전도로 속도를 높인다."),
    more: L("More detail (AHL & diameter vs myelin)", "詳しい解説（AHL・直径と髄鞘）", "更多資料（AHL · 軸突直徑與髓鞘）", "더 자세히(AHL · 지름과 말이집)"),
    examLbl: L("Exam", "試験", "考試", "시험"),
    legNa: L("Na⁺ ion", "Na⁺ イオン", "Na⁺ 離子", "Na⁺ 이온"),
    legK: L("K⁺ ion", "K⁺ イオン", "K⁺ 離子", "K⁺ 이온"),
    legMyelin: L("Myelin / K⁺ channel", "髄鞘 / K⁺チャネル", "髓鞘 / K⁺ 通道", "말이집 / K⁺ 통로"),
    legRefrac: L("Refractory zone", "不応期", "不應期", "불응기"),
    /* Tab 1 */
    mAch: L("Excitatory (ACh)", "興奮性 (ACh)", "興奮性 (乙醯膽鹼 ACh)", "흥분성 (ACh)"),
    mIpsp: L("Inhibitory (IPSP)", "抑制性 (IPSP)", "抑制性突觸後電位 (IPSP)", "억제성 (IPSP)"),
    mSum: L("Summation (EPSP+IPSP)", "加重 (EPSP+IPSP)", "整合累加 (EPSP+IPSP)", "가중 (EPSP+IPSP)"),
    mNeo: L("Neonicotinoid", "ネオニコチノイド", "新煙鹼類殺蟲劑", "네오니코티노이드"),
    mCoc: L("Cocaine", "コカイン", "古柯鹼 (可卡因)", "코카인"),
    s1: L("1. AP & Ca²⁺", "1. Ca²⁺流入", "1. Ca²⁺進入", "1. Ca²⁺ 유입"),
    s2: L("2. Exocytosis", "2. 開口放出", "2. 胞吐釋放", "2. 세포외 배출"),
    s3: L("3. Ion flow", "3. イオン通過", "3. 離子通道", "3. 이온 이동"),
    s4: L("4. Clear / Block", "4. 分解・遮断", "4. 清除或阻斷", "4. 제거/차단"),
    preTerm: L("Presynaptic terminal", "シナプス前終末", "突觸前末梢", "시냅스 전 말단"),
    cleftLbl: L("Synaptic cleft", "シナプス間隙", "突觸間隙", "시냅스 틈"),
    postMem: L("Postsynaptic membrane", "シナプス後膜", "突觸後膜", "시냅스 후 막"),
    vesicle: L("Vesicle", "シナプス小胞", "突觸囊泡", "시냅스 소낭"),
    reuptake: L("Reuptake pump", "再取り込みポンプ", "再攝取泵", "재흡수 펌프"),
    acheLbl: L("AChE enzyme", "AChE酵素", "乙醯膽鹼酯酶", "AChE 효소"),
    blockedLbl: L("Blocked!", "遮断!", "被阻斷!", "차단됨!"),
    irrevLbl: L("Irreversible binding!", "不可逆的結合!", "不可逆結合!", "비가역적 결합!"),
    paralysisLbl: L("Continuous Na⁺ influx → block", "持続的Na⁺流入 → 麻痺", "持續 Na⁺ 內流 → 癱瘓", "지속 Na⁺ 유입 → 마비"),
    prolongedLbl: L("Dopamine stays in cleft", "ドーパミンが間隙に滞留", "多巴胺滯留突觸間隙", "도파민이 틈에 남음"),
    e1Btn: L("E1 (+10 mV)", "E1 (+10 mV)", "興奮 E1 (+10 mV)", "흥분 E1 (+10 mV)"),
    e2Btn: L("E2 (+10 mV)", "E2 (+10 mV)", "興奮 E2 (+10 mV)", "흥분 E2 (+10 mV)"),
    i1Btn: L("I1 (−8 mV)", "I1 (−8 mV)", "抑制 I1 (−8 mV)", "억제 I1 (−8 mV)"),
    hillock: L("Axon hillock", "軸索小丘", "軸突丘", "축삭 둔덕"),
    somaLbl: L("Cell body (soma)", "細胞体", "細胞體", "세포체"),
    postAxon: L("Postsynaptic axon", "シナプス後軸索", "突觸後軸突", "시냅스 후 축삭"),
    apFired: L("Threshold hit → +30 mV AP!", "閾値到達 → +30 mV 発火!", "達閾電位 → +30 mV 動作電位!", "역치 도달 → +30 mV 활동 전위!"),
    noAp: L("Below −55 mV → No AP", "−55 mV未満 → 発火せず", "低於 −55 mV → 無動作電位", "−55 mV 미만 → 발화 안 함"),
    sumNet: L("Hillock sum:", "軸索小丘の合計:", "軸突丘總和：", "축삭 둔덕 합:"),
    msgAch: L("Excitatory synapse (ACh): an action potential opens presynaptic Ca²⁺ channels → Ca²⁺ triggers vesicle exocytosis → acetylcholine (ACh) diffuses across the cleft and opens postsynaptic Na⁺ channels (EPSP depolarisation) → acetylcholinesterase breaks down ACh to stop the signal.", "興奮性シナプス (アセチルコリン): 活動電位でCa²⁺チャネルが開き、Ca²⁺流入により小胞が開口放出されます。アセチルコリンがシナプス後膜のNa⁺チャネルを開きEPSPが生じます。その後、アセチルコリンエステラーゼがAChを分解して信号を止めます。", "興奮性突觸（乙醯膽鹼 ACh）：動作電位令突觸前膜 Ca²⁺ 通道打開 → Ca²⁺ 進入促成囊泡胞吐 → 乙醯膽鹼擴散至突觸後膜開啟 Na⁺ 通道產生去極化（EPSP）→ 乙醯膽鹼酯酶分解乙醯膽鹼以終止訊號。", "흥분성 시냅스(아세틸콜린): 활동 전위가 오면 Ca²⁺ 통로가 열려 Ca²⁺가 유입되고 소낭이 세포외 배출된다. 아세틸콜린이 시냅스 후 막의 Na⁺ 통로를 열어 EPSP 탈분극을 일으키며, 아세틸콜린에스터레이스가 ACh를 분해해 신호를 멈춘다."),
    msgIpsp: L("Inhibitory synapse (IPSP): inhibitory neurotransmitter opens Cl⁻ channels (or K⁺ channels), letting Cl⁻ enter (or K⁺ exit). Postsynaptic potential hyperpolarises (e.g. −78 mV), moving further away from the −55 mV threshold.", "抑制性シナプス (IPSP): 抑制性神経伝達物質がCl⁻チャネル（またはK⁺チャネル）を開き、Cl⁻流入（またはK⁺流出）により過分極（例: −78 mV）します。これにより閾値−55 mVから遠ざかります。", "抑制性突觸（抑制性突觸後電位 IPSP）：抑制性神經遞質開啟 Cl⁻ 通道（或 K⁺ 通道），使 Cl⁻ 內流（或 K⁺ 外流），令突觸後膜超極化（如 −78 mV），使膜電位遠離 −55 mV 閾電位。", "억제성 시냅스(억제성 시냅스 후 전위, IPSP): 억제성 신경 전달 물질이 Cl⁻ 통로(또는 K⁺ 통로)를 열어 Cl⁻가 유입(또는 K⁺ 유출)되면 막전위가 −78 mV 등으로 과분극되어 −55 mV 역치에서 멀어진다."),
    msgSumOn: L("Spatial summation reaches threshold! Both excitatory inputs (E1 + E2 = +20 mV) with no inhibition raise the axon hillock from −70 mV to −50 mV (≥ −55 mV) and fire an all-or-nothing action potential.", "空間的加重により閾値に到達！2つの興奮性入力 (E1+E2) が軸索小丘を−70 mVから−50 mV (≥ −55 mV) へ脱分極させ、全か無かの活動電位が発生します。", "空間累加達到閾電位！兩個興奮性輸入（E1 + E2 = +20 mV）使軸突丘從 −70 mV 升至 −50 mV（≥ −55 mV），觸發全或無的動作電位。", "공간 가중으로 역치에 도달했다! 두 흥분성 입력(E1 + E2 = +20 mV)이 축삭 둔덕을 −70 mV에서 −50 mV(≥ −55 mV)로 올려 실무율에 따라 활동 전위가 발화한다."),
    msgSumOff: L("Sub-threshold summation: the combined EPSPs and IPSPs at the axon hillock remain below −55 mV, so no action potential fires. Try toggling E1, E2 and I1 to compare!", "閾値未満の統合: 軸索小丘でのEPSPとIPSPの合計が−55 mV未満にとどまるため、活動電位は発生しません。E1・E2・I1を切り替えて比べてみましょう。", "總和低於閾電位：軸突丘上的興奮與抑制性突觸後電位總和仍低於 −55 mV，不會觸發動作電位。試切換 E1、E2 與 I1 比較結果！", "역치 미만 합산: 축삭 둔덕에서 EPSP와 IPSP의 합이 −55 mV보다 낮아 활동 전위가 발생하지 않는다. E1, E2, I1 스위치를 눌러 비교해 보자!"),
    msgNeo: L("Neonicotinoid insecticide: binds irreversibly to insect acetylcholine receptors in the postsynaptic membrane. Acetylcholinesterase cannot break it down, causing continuous Na⁺ influx, overstimulation, and synaptic block/paralysis.", "ネオニコチノイド系殺虫剤: 昆虫のシナプス後膜にあるアセチルコリン受容体に不可逆的に結合します。AChEで分解されず、持続的なNa⁺流入による過剰刺激と麻痺・伝導遮断を引き起こします。", "新煙鹼類殺蟲劑：不可逆地結合昆蟲突觸後膜的乙醯膽鹼受體。乙醯膽鹼酯酶無法將其分解，導致 Na⁺ 持續內流、過度興奮並引致麻痺與突觸阻斷。", "네오니코티노이드 살충제: 곤충 시냅스 후 막의 아세틸콜린 수용체에 비가역적으로 결합한다. AChE가 이를 분해하지 못해 지속적인 Na⁺ 유입, 과잉 자극, 마비 및 시냅스 차단을 일으킨다."),
    msgCoc: L("Cocaine: binds to and blocks dopamine reuptake transporters on the presynaptic membrane. Dopamine remains in the synaptic cleft and keeps stimulating postsynaptic receptors, prolonging neural transmission.", "コカイン: シナプス前膜のドーパミン再取り込み輸送体を阻害します。ドーパミンがシナプス間隙に残り続けて受容体を繰り返し刺激するため、興奮性伝達が延長されます。", "古柯鹼（可卡因）：阻斷突觸前膜的多巴胺再攝取轉運體，使多巴胺滯留於突觸間隙並持續刺激突觸後受體，延長神經興奮訊號。", "코카인: 시냅스 전 막의 도파민 재흡수 수송체를 차단한다. 도파민이 시냅스 틈에 남아 시냅스 후 수용체를 계속 자극하므로 흥분성 신호 전달이 길어진다."),
    det1: L("Excitatory neurotransmitters (e.g. ACh) trigger EPSPs; inhibitory neurotransmitters trigger IPSPs. Neurons integrate hundreds of EPSPs and IPSPs in both space (multiple synapses) and time (rapid bursts at one synapse) at the axon hillock. Neonicotinoids bind insect ACh receptors far more strongly than mammalian ones.", "興奮性神経伝達物質 (AChなど) はEPSPを、抑制性物質はIPSPを生じます。軸索小丘では多数のシナプスからの空間的加重と、同じシナプスでの連続発火による時間的加重が統合されます。ネオニコチノイドは哺乳類よりも昆虫のACh受容体に強く結合します。", "興奮性神經遞質（如乙醯膽鹼）產生 EPSP；抑制性遞質產生 IPSP。神經元在軸突丘整合空間累加（多個突觸）及時間累加（單一突觸高頻率傳入）。新煙鹼類對昆蟲乙醯膽鹼受體的親和力遠高於哺乳動物。", "흥분성 신경 전달 물질(예: ACh)은 EPSP를, 억제성 물질은 IPSP를 만든다. 뉴런은 축삭 둔덕에서 공간 가중(여러 시냅스)과 시간 가중(한 시냅스의 빠른 연속 자극)을 통합한다. 네오니코티노이드는 포유류보다 곤충의 ACh 수용체에 훨씬 강하게 결합한다."),
    exam1: L("Ca²⁺ influx triggers exocytosis across the cleft; summation of EPSPs and IPSPs at the axon hillock decides firing, while cocaine blocks dopamine reuptake and neonicotinoids block insect ACh receptors permanently.", "Ca²⁺流入が小胞の開口放出を起こし、軸索小丘でのEPSPとIPSPの加重が発火を決めます。コカインはドーパミン再取り込みを、ネオニコチノイドは昆虫ACh受容体を阻害します。", "Ca²⁺ 內流促成胞吐；軸突丘對 EPSP 與 IPSP 的整合決定是否發放動作電位；古柯鹼阻斷多巴胺再攝取，新煙鹼類則不可逆地佔據昆蟲乙醯膽鹼受體。", "Ca²⁺ 유입이 소낭의 세포외 배출을 일으키며, 축삭 둔덕에서 EPSP와 IPSP의 합산이 발화를 결정한다. 코카인은 도파민 재흡수를, 네오니코티노이드는 곤충 ACh 수용체를 차단한다."),
    more1: L("More detail (spatial/temporal summation & receptors)", "詳しい解説（空間的・時間的加重と受容体）", "更多資料（空間與時間累加 · 受體專一性）", "더 자세히(공간/시간 가중 · 수용체)"),
    legCa: L("Ca²⁺", "Ca²⁺", "Ca²⁺", "Ca²⁺"),
    legNt: L("Neurotransmitter", "神経伝達物質", "神經遞質", "신경 전달 물질"),
    legCl: L("Cl⁻ (inhibitory)", "Cl⁻（抑制性）", "Cl⁻（抑制性）", "Cl⁻(억제성)"),
    legDrug: L("Drug / Block", "薬物・阻害", "藥物 / 阻斷", "약물 / 차단")
  };

  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function f1(x) { return Math.round(x * 10) / 10; }
  function ss(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }
  function isReducedMotion() {
    try { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) { return false; }
  }
  function mk(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function mkSvg(cls, vb, label) {
    var ns = "http://www.w3.org/2000/svg";
    var s = document.createElementNS ? document.createElementNS(ns, "svg") : document.createElement("svg");
    if (cls) s.setAttribute("class", cls);
    s.setAttribute("viewBox", vb);
    s.setAttribute("role", "img");
    s.setAttribute("aria-label", label);
    return s;
  }

  /* ---------- Tab 0 physiological model ---------- */
  function apState(tMs, stimPct) {
    var hit = stimPct >= 50;
    if (stimPct <= 0) {
      return { vm: -70, phase: "resting", naCh: "closed", kCh: "closed", trig: 99, wavePos: -1 };
    }
    if (!hit) {
      var amp = 13.5 * (stimPct / 49);
      var vmSub = -70;
      if (tMs >= 0.8 && tMs < 1.35) vmSub = -70 + amp * ss((tMs - 0.8) / 0.55);
      else if (tMs >= 1.35) vmSub = -70 + amp * Math.exp(-(tMs - 1.35) / 0.65);
      return {
        vm: Math.round(vmSub * 10) / 10,
        phase: (tMs >= 0.8 && tMs < 2.8) ? "subthreshold" : "resting",
        naCh: "closed",
        kCh: "closed",
        trig: 99,
        wavePos: -1
      };
    }
    var tTrig = 1.30 - 0.005 * (stimPct - 50); // 1.30 ms at 50%, 1.05 ms at 100%
    var tPeak = tTrig + 0.70;
    var tZeroEnd = tPeak + 1.05;
    var tHyper = tZeroEnd + 0.60;
    var tRest = tHyper + 1.25;
    var vm, phase, naCh, kCh;

    if (tMs < 0.8) {
      vm = -70; phase = "resting"; naCh = "closed"; kCh = "closed";
    } else if (tMs < tTrig) {
      vm = -70 + 15 * ss((tMs - 0.8) / (tTrig - 0.8));
      phase = "stimulus"; naCh = "closed"; kCh = "closed";
    } else if (tMs < tPeak) {
      vm = -55 + 85 * ss((tMs - tTrig) / (tPeak - tTrig));
      phase = "depolarisation"; naCh = "open"; kCh = "closed";
    } else if (tMs < tZeroEnd) {
      vm = 30 - 100 * ss((tMs - tPeak) / (tZeroEnd - tPeak));
      phase = "repolarisation"; naCh = "inactivated"; kCh = "open";
    } else if (tMs < tHyper) {
      vm = -70 - 10 * ss((tMs - tZeroEnd) / (tHyper - tZeroEnd));
      phase = "hyperpolarisation"; naCh = "inactivated"; kCh = "open";
    } else if (tMs < tRest) {
      vm = -80 + 10 * ss((tMs - tHyper) / (tRest - tHyper));
      phase = "hyperpolarisation"; naCh = (tMs < tHyper + 0.35) ? "inactivated" : "closed"; kCh = "open";
    } else {
      vm = -70; phase = "resting"; naCh = "closed"; kCh = "closed";
    }
    var wavePos = tMs >= tTrig ? (tMs - tTrig) : -1;
    return {
      vm: Math.round(vm * 10) / 10,
      phase: phase,
      naCh: naCh,
      kCh: kCh,
      trig: tTrig,
      tPeak: tPeak,
      tHyper: tHyper,
      tRest: tRest,
      wavePos: wavePos
    };
  }

  /* ---------- Tab 0 SVG renderers ---------- */
  function arrowV(x, y1, y2, col, label) {
    var dir = y2 > y1 ? 1 : -1;
    var hy = y2 - dir * 7;
    var s = '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + hy + '" stroke="' + col + '" stroke-width="2.6" stroke-linecap="round"/>';
    s += '<polygon points="' + x + ',' + y2 + ' ' + (x - 4.5) + ',' + hy + ' ' + (x + 4.5) + ',' + hy + '" fill="' + col + '"/>';
    if (label) {
      s += '<text x="' + (x + 7) + '" y="' + f1((y1 + y2) / 2 + 4) + '" font-size="12" font-weight="700" style="fill:' + col + '">' + label + '</text>';
    }
    return s;
  }

  function renderMembraneTop(st, myelinated, t) {
    var s = "";
    var vm = st.vm;
    var naOpen = st.naCh === "open";
    var naInact = st.naCh === "inactivated";
    var kOpen = st.kCh === "open";

    // Extracellular header + live Vm pill
    s += '<text x="10" y="16" font-size="13" font-weight="700">' + t(T.outside) + '</text>';
    var vCol = vm > -55 ? "var(--good)" : (vm < -72 ? "var(--ahl)" : "var(--accent)");
    var vBg = vm > -55 ? "var(--good-soft)" : (vm < -72 ? "var(--ahl-soft)" : "var(--accent-soft)");
    s += '<rect x="334" y="4" width="98" height="22" rx="4" fill="' + vBg + '" stroke="' + vCol + '" stroke-width="1.5"/>';
    s += '<text x="383" y="19" text-anchor="middle" font-size="13" font-weight="700" style="fill:' + vCol + '">' + (vm > 0 ? "+" : "") + vm.toFixed(0) + ' mV</text>';

    // Phospholipid bilayer (y = 44 to y = 96)
    s += '<rect x="8" y="44" width="424" height="52" rx="4" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.5"/>';
    s += '<line x1="8" y1="49" x2="432" y2="49" stroke="var(--line-strong)" stroke-width="1.2" stroke-dasharray="5 3"/>';
    s += '<line x1="8" y1="91" x2="432" y2="91" stroke="var(--line-strong)" stroke-width="1.2" stroke-dasharray="5 3"/>';

    // 1. Na+/K+ ATP Pump (x = 58)
    s += '<rect x="36" y="38" width="44" height="64" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>';
    s += '<rect x="52" y="37" width="12" height="66" fill="var(--surface)" stroke="none"/>';
    s += arrowV(50, 86, 26, "var(--good)", "");
    s += arrowV(66, 28, 88, "var(--ahl)", "");
    s += '<circle cx="50" cy="30" r="4.5" fill="var(--good)" stroke="var(--ink)" stroke-width="0.9"/>';
    s += '<circle cx="66" cy="84" r="4.5" fill="var(--ahl)" stroke="var(--ink)" stroke-width="0.9"/>';
    s += '<text x="34" y="31" text-anchor="end" font-size="11.5" font-weight="700" style="fill:var(--good)">3Na⁺</text>';
    s += '<text x="82" y="88" text-anchor="start" font-size="11.5" font-weight="700" style="fill:var(--ahl)">2K⁺</text>';
    s += '<rect x="9" y="100" width="25" height="14" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1"/>';
    s += '<text x="21.5" y="111" text-anchor="middle" font-size="10" font-weight="700" style="fill:var(--warn)">ATP</text>';
    s += '<text x="58" y="116" text-anchor="middle" font-size="11.5" font-weight="700">' + t(T.pumpShort) + '</text>';

    // 2. K+ leak channel (x = 142)
    s += '<rect x="128" y="40" width="10" height="60" rx="3" fill="var(--theme-c-soft)" stroke="var(--theme-c)" stroke-width="1.6"/>';
    s += '<rect x="146" y="40" width="10" height="60" rx="3" fill="var(--theme-c-soft)" stroke="var(--theme-c)" stroke-width="1.6"/>';
    s += '<rect x="138" y="39" width="8" height="62" fill="var(--surface)"/>';
    s += arrowV(142, 92, 32, "var(--ahl)", "");
    s += '<circle cx="142" cy="58" r="4" fill="var(--ahl)" stroke="var(--ink)" stroke-width="0.8"/>';
    s += '<text x="142" y="116" text-anchor="middle" font-size="11.5" font-weight="700">' + t(T.leakShort) + '</text>';

    // 3. Voltage-gated Na+ channel (x = 244)
    var naFill = naOpen ? "var(--good-soft)" : (naInact ? "var(--warn-soft)" : "var(--surface)");
    var naStr = naOpen ? "var(--good)" : (naInact ? "var(--warn)" : "var(--ink-2)");
    s += '<rect x="220" y="38" width="15" height="64" rx="4" fill="' + naFill + '" stroke="' + naStr + '" stroke-width="2"/>';
    s += '<rect x="253" y="38" width="15" height="64" rx="4" fill="' + naFill + '" stroke="' + naStr + '" stroke-width="2"/>';
    s += '<rect x="235" y="37" width="18" height="66" fill="var(--surface)"/>';
    if (naOpen || naInact) {
      s += '<line x1="235" y1="54" x2="225" y2="43" stroke="' + naStr + '" stroke-width="3" stroke-linecap="round"/>';
    } else {
      s += '<line x1="235" y1="54" x2="253" y2="54" stroke="' + naStr + '" stroke-width="3.2" stroke-linecap="round"/>';
    }
    if (naInact) {
      s += '<path d="M254 99 Q247 97 244 89" fill="none" stroke="var(--warn)" stroke-width="2"/>';
      s += '<circle cx="244" cy="87" r="6.5" fill="var(--warn)" stroke="var(--ink)" stroke-width="1"/>';
    } else {
      s += '<path d="M254 99 Q263 107 265 100" fill="none" stroke="var(--ink-2)" stroke-width="1.8"/>';
      s += '<circle cx="266" cy="100" r="4.5" fill="var(--warn-soft)" stroke="var(--ink-2)" stroke-width="1.2"/>';
    }
    if (naOpen) {
      s += arrowV(244, 24, 96, "var(--good)", "");
      s += '<circle cx="244" cy="44" r="4.5" fill="var(--good)" stroke="var(--ink)" stroke-width="0.9"/>';
      s += '<circle cx="244" cy="68" r="4.5" fill="var(--good)" stroke="var(--ink)" stroke-width="0.9"/>';
      s += '<circle cx="244" cy="104" r="4.5" fill="var(--good)" stroke="var(--ink)" stroke-width="0.9"/>';
      s += '<text x="274" y="34" font-size="12" font-weight="700" style="fill:var(--good)">Na⁺ ↓</text>';
    } else if (st.phase === "subthreshold") {
      s += '<circle cx="244" cy="34" r="4.2" fill="var(--good)" stroke="var(--ink)" stroke-width="0.8"/>';
    }
    s += '<text x="244" y="116" text-anchor="middle" font-size="11.5" font-weight="700">' + t(T.naChShort) + '</text>';

    // 4. Voltage-gated K+ channel (x = 358)
    var kFill = kOpen ? "var(--ahl-soft)" : "var(--surface)";
    var kStr = kOpen ? "var(--ahl)" : "var(--ink-2)";
    s += '<rect x="334" y="38" width="15" height="64" rx="4" fill="' + kFill + '" stroke="' + kStr + '" stroke-width="2"/>';
    s += '<rect x="367" y="38" width="15" height="64" rx="4" fill="' + kFill + '" stroke="' + kStr + '" stroke-width="2"/>';
    s += '<rect x="349" y="37" width="18" height="66" fill="var(--surface)"/>';
    if (kOpen) {
      s += '<line x1="349" y1="88" x2="340" y2="100" stroke="' + kStr + '" stroke-width="3" stroke-linecap="round"/>';
      s += arrowV(358, 100, 24, "var(--ahl)", "");
      s += '<circle cx="358" cy="76" r="4.5" fill="var(--ahl)" stroke="var(--ink)" stroke-width="0.9"/>';
      s += '<circle cx="358" cy="52" r="4.5" fill="var(--ahl)" stroke="var(--ink)" stroke-width="0.9"/>';
      s += '<circle cx="358" cy="28" r="4.5" fill="var(--ahl)" stroke="var(--ink)" stroke-width="0.9"/>';
      s += '<text x="387" y="34" font-size="12" font-weight="700" style="fill:var(--ahl)">K⁺ ↑</text>';
    } else {
      s += '<line x1="349" y1="88" x2="367" y2="88" stroke="' + kStr + '" stroke-width="3.2" stroke-linecap="round"/>';
    }
    s += '<text x="358" y="116" text-anchor="middle" font-size="11.5" font-weight="700">' + t(T.kChShort) + '</text>';

    // Polarity & Intracellular label
    var posIn = vm > 0;
    var polOut = posIn ? "−" : "+";
    var polIn = posIn ? "+" : "−";
    s += '<text x="200" y="36" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--muted)">' + polOut + '  ' + polOut + '</text>';
    s += '<text x="298" y="129" text-anchor="middle" font-size="13" font-weight="700" style="fill:' + (posIn ? "var(--good)" : "var(--muted)") + '">' + polIn + '   ' + polIn + '</text>';
    s += '<text x="10" y="143" font-size="12.5" font-weight="700">' + t(T.inside) + '</text>';

    // Divider line
    s += '<line x1="8" y1="150" x2="432" y2="150" stroke="var(--line)" stroke-width="1.3"/>';

    // Longitudinal Axon Conduction Strip (y = 154..240)
    s += '<text x="10" y="165" font-size="12.5" font-weight="700">' + t(myelinated ? T.myel : T.unmyel) + '</text>';
    var spdTxt = t(myelinated ? T.spdMyel : T.spdUnmyel);
    var spdCol = myelinated ? "var(--theme-c)" : "var(--muted)";
    s += '<text x="430" y="165" text-anchor="end" font-size="12" font-weight="700" style="fill:' + spdCol + '">' + spdTxt + '</text>';

    var axL = 22, axR = 418, axW = axR - axL;
    var axY = 190, axH = 22;
    s += '<rect x="' + axL + '" y="' + axY + '" width="' + axW + '" height="' + axH + '" rx="4" fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="1.6"/>';

    var frac = -1;
    if (st.wavePos >= 0) {
      frac = myelinated ? clamp(st.wavePos / 2.2, 0, 1.05) : clamp(st.wavePos / 6.2, 0, 0.85);
    }

    if (!myelinated) {
      for (var cx = 42; cx <= 402; cx += 36) {
        s += '<line x1="' + cx + '" y1="' + (axY - 2) + '" x2="' + cx + '" y2="' + (axY + 3) + '" stroke="var(--ink-2)" stroke-width="2"/>';
        s += '<line x1="' + cx + '" y1="' + (axY + axH - 3) + '" x2="' + cx + '" y2="' + (axY + axH + 2) + '" stroke="var(--ink-2)" stroke-width="2"/>';
      }
      if (frac >= 0) {
        var wx = axL + frac * axW;
        var actW = 46, refW = 68;
        var rx1 = Math.max(axL, wx - actW / 2 - refW);
        var rx2 = Math.max(axL, wx - actW / 2);
        if (rx2 > rx1) {
          s += '<rect x="' + f1(rx1) + '" y="' + (axY + 1) + '" width="' + f1(rx2 - rx1) + '" height="' + (axH - 2) + '" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1"/>';
          if (rx2 - rx1 > 38) s += '<text x="' + f1((rx1 + rx2) / 2) + '" y="' + (axY + 15) + '" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--warn)">' + t(T.refracShort) + '</text>';
        }
        var ax1 = Math.max(axL, wx - actW / 2), ax2 = Math.min(axR, wx + actW / 2);
        if (ax2 > ax1) {
          s += '<rect x="' + f1(ax1) + '" y="' + (axY + 1) + '" width="' + f1(ax2 - ax1) + '" height="' + (axH - 2) + '" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.5"/>';
          s += '<text x="' + f1((ax1 + ax2) / 2) + '" y="' + (axY + 15) + '" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:var(--good)">+Na⁺+</text>';
        }
        if (ax2 < axR - 20) {
          s += '<path d="M' + f1(ax2 - 6) + ' ' + (axY + 6) + ' Q' + f1(ax2 + 12) + ' ' + (axY + 1) + ' ' + f1(ax2 + 24) + ' ' + (axY + 9) + '" fill="none" stroke="var(--accent)" stroke-width="2"/>';
          s += '<polygon points="' + f1(ax2 + 27) + ',' + (axY + 11) + ' ' + f1(ax2 + 19) + ',' + (axY + 6) + ' ' + f1(ax2 + 20) + ',' + (axY + 14) + '" fill="var(--accent)"/>';
        }
      }
      s += '<text x="220" y="232" text-anchor="middle" font-size="12" style="fill:var(--ink-2)">' + t(T.localCur) + ' (' + t(T.refracShort) + ')</text>';
    } else {
      var sheaths = [[52, 148], [174, 270], [296, 392]];
      var nodes = [37, 161, 283, 405];
      if (frac >= 0) {
        var mwx = axL + frac * axW;
        nodes.forEach(function (nx, idx) {
          var dist = mwx - nx;
          if (Math.abs(dist) < 36) {
            s += '<rect x="' + (nx - 12) + '" y="' + (axY + 1) + '" width="24" height="' + (axH - 2) + '" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.5"/>';
            s += '<text x="' + nx + '" y="' + (axY + 15) + '" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:var(--good)">+</text>';
          } else if (dist >= 36 && dist < 150) {
            s += '<rect x="' + (nx - 12) + '" y="' + (axY + 1) + '" width="24" height="' + (axH - 2) + '" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1"/>';
          }
          if (idx < nodes.length - 1 && mwx >= nx - 10) {
            var n2 = nodes[idx + 1];
            s += '<path d="M' + (nx + 2) + ' ' + (axY - 2) + ' Q' + ((nx + n2) / 2) + ' ' + (axY - 19) + ' ' + (n2 - 4) + ' ' + (axY - 3) + '" fill="none" stroke="var(--theme-c)" stroke-width="2.2" stroke-dasharray="4 3"/>';
            s += '<polygon points="' + (n2 - 1) + ',' + (axY - 1) + ' ' + (n2 - 9) + ',' + (axY - 7) + ' ' + (n2 - 4) + ',' + (axY - 11) + '" fill="var(--theme-c)"/>';
          }
        });
      }
      sheaths.forEach(function (sh) {
        s += '<rect x="' + sh[0] + '" y="' + (axY - 4) + '" width="' + (sh[1] - sh[0]) + '" height="' + (axH + 8) + '" rx="7" fill="var(--ahl-soft)" fill-opacity="0.9" stroke="var(--ahl)" stroke-width="1.8"/>';
      });
      if (frac < 0) {
        s += '<path d="M39 ' + (axY - 2) + ' Q99 ' + (axY - 17) + ' 157 ' + (axY - 3) + '" fill="none" stroke="var(--theme-c)" stroke-width="2" stroke-dasharray="4 3"/>';
        s += '<polygon points="160,' + (axY - 1) + ' 152,' + (axY - 7) + ' 157,' + (axY - 11) + '" fill="var(--theme-c)"/>';
      }
      s += '<text x="100" y="232" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--ahl)">' + t(T.schwann) + '</text>';
      s += '<line x1="100" y1="221" x2="100" y2="' + (axY + axH + 4) + '" stroke="var(--ahl)" stroke-width="1.3"/>';
      s += '<text x="283" y="232" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--theme-c)">' + t(T.ranvier) + '</text>';
      s += '<line x1="283" y1="221" x2="283" y2="' + (axY + axH) + '" stroke="var(--theme-c)" stroke-width="1.5"/>';
    }
    return s;
  }

  function renderOscilloscope(tMs, stimPct, t) {
    var L0 = 54, R0 = 422, T0 = 14, B0 = 144, W = R0 - L0;
    function GX(ms) { return L0 + (ms / 6) * W; }
    function GY(mv) { return B0 - (mv + 90); }

    var s = "";
    var st = apState(tMs, stimPct);
    var hit = stimPct >= 50;

    if (hit) {
      var rx1 = GX(st.tPeak), rx2 = GX(st.tRest);
      s += '<rect x="' + f1(rx1) + '" y="' + T0 + '" width="' + f1(rx2 - rx1) + '" height="' + (B0 - T0) + '" fill="var(--warn-soft)" fill-opacity="0.75"/>';
      s += '<text x="' + f1((rx1 + rx2) / 2) + '" y="' + (T0 + 13) + '" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:var(--warn)">' + t(T.refracShort) + '</text>';
    }

    [30, 0, -55, -70, -90].forEach(function (mv) {
      var yy = GY(mv);
      var isThr = mv === -55, isRest = mv === -70;
      s += '<line x1="' + L0 + '" x2="' + R0 + '" y1="' + yy + '" y2="' + yy + '" stroke="' + (isThr ? "var(--bad)" : (isRest ? "var(--ink-2)" : "var(--line)")) + '" stroke-width="' + (isThr ? 1.4 : 1) + '"' + (isThr || isRest ? ' stroke-dasharray="5 3"' : "") + '/>';
      s += '<text x="' + (L0 - 6) + '" y="' + (yy + 4) + '" text-anchor="end" font-size="12" style="' + (isThr ? "fill:var(--bad);font-weight:700" : "") + '">' + (mv > 0 ? "+" + mv : mv) + '</text>';
    });
    for (var ms = 0; ms <= 6; ms++) {
      var xx = GX(ms);
      s += '<line x1="' + f1(xx) + '" x2="' + f1(xx) + '" y1="' + T0 + '" y2="' + B0 + '" stroke="var(--line)" stroke-width="0.8"/>';
      s += '<text x="' + f1(xx) + '" y="' + (B0 + 15) + '" text-anchor="middle" font-size="12">' + ms + '</text>';
    }
    s += '<path d="M' + L0 + ' ' + T0 + ' L' + L0 + ' ' + B0 + ' L' + R0 + ' ' + B0 + '" fill="none" stroke="var(--ink)" stroke-width="1.5"/>';
    s += '<text x="' + L0 + '" y="11" font-size="11.5" font-weight="700" style="fill:var(--muted)">mV</text>';
    s += '<text x="' + f1((L0 + R0) / 2) + '" y="' + (B0 + 31) + '" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--muted)">' + t(T.timeMs) + '</text>';

    if (!hit) {
      var ghost = "";
      for (var gm = 0; gm <= 6.001; gm += 0.08) {
        ghost += (ghost ? " L" : "M") + f1(GX(gm)) + " " + f1(GY(apState(gm, 75).vm));
      }
      s += '<path d="' + ghost + '" fill="none" stroke="var(--line-strong)" stroke-width="1.6" stroke-dasharray="3 3"/>';
    }

    var d = "";
    for (var m = 0; m <= 6.001; m += 0.05) {
      d += (d ? " L" : "M") + f1(GX(m)) + " " + f1(GY(apState(m, stimPct).vm));
    }
    s += '<path d="' + d + '" fill="none" stroke="' + (hit ? "var(--accent)" : "var(--bad)") + '" stroke-width="2.8" stroke-linejoin="round"/>';

    s += '<text x="' + (R0 - 4) + '" y="' + (GY(-55) - 5) + '" text-anchor="end" font-size="11.5" font-weight="700" style="fill:var(--bad)">' + t(T.thrLine) + '</text>';
    s += '<text x="' + (R0 - 4) + '" y="' + (GY(-70) + 12) + '" text-anchor="end" font-size="11.5" style="fill:var(--muted)">' + t(T.restLine) + '</text>';

    if (hit) {
      s += '<text x="' + f1(GX(st.tPeak) - 10) + '" y="' + (GY(30) - 4) + '" text-anchor="end" font-size="11.5" font-weight="700" style="fill:var(--good)">+30 mV</text>';
      s += '<text x="' + f1(GX(st.tHyper)) + '" y="' + (GY(-80) + 11) + '" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:var(--ahl)">−80 mV</text>';
    }

    var cx = GX(tMs), cy = GY(st.vm);
    s += '<line x1="' + f1(cx) + '" x2="' + f1(cx) + '" y1="' + T0 + '" y2="' + B0 + '" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="4 3"/>';
    s += '<circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="5.5" fill="' + (hit ? "var(--accent)" : "var(--bad)") + '" stroke="var(--surface)" stroke-width="2"/>';
    return s;
  }

  /* ---------- Tab 1 Synapse model & SVG renderers ---------- */
  var SYN_MODES = ["ach", "ipsp", "sum", "neo", "coc"];

  function sumModel(e1, e2, i1) {
    var delta = (e1 ? 10 : 0) + (e2 ? 10 : 0) + (i1 ? -8 : 0);
    var peak = -70 + delta;
    var fires = peak >= -55;
    return { delta: delta, peak: peak, fires: fires };
  }

  function sumTraceVm(ms, e1, e2, i1) {
    var m = sumModel(e1, e2, i1);
    if (ms < 1.2) return -70;
    if (!m.fires) {
      if (ms < 2.2) return -70 + m.delta * ss((ms - 1.2) / 1.0);
      return -70 + m.delta * Math.exp(-(ms - 2.2) / 1.4);
    }
    if (ms < 1.9) return -70 + 15 * ss((ms - 1.2) / 0.7);
    if (ms < 2.6) return -55 + 85 * ss((ms - 1.9) / 0.7);
    if (ms < 3.6) return 30 - 100 * ss((ms - 2.6) / 1.0);
    if (ms < 4.3) return -70 - 10 * ss((ms - 3.6) / 0.7);
    if (ms < 5.8) return -80 + 10 * ss((ms - 4.3) / 1.5);
    return -70;
  }

  function modeTraceVm(mode, ms) {
    if (mode === "ach") {
      if (ms < 1.2) return -70;
      if (ms < 2.0) return -70 + 15 * ss((ms - 1.2) / 0.8);
      if (ms < 2.7) return -55 + 85 * ss((ms - 2.0) / 0.7);
      if (ms < 3.7) return 30 - 100 * ss((ms - 2.7) / 1.0);
      if (ms < 4.4) return -70 - 10 * ss((ms - 3.7) / 0.7);
      if (ms < 5.7) return -80 + 10 * ss((ms - 4.4) / 1.3);
      return -70;
    }
    if (mode === "ipsp") {
      if (ms < 1.4) return -70;
      if (ms < 2.5) return -70 - 8 * ss((ms - 1.4) / 1.1);
      return -70 - 8 * Math.exp(-(ms - 2.5) / 1.6);
    }
    if (mode === "neo") {
      if (ms < 1.0) return -70;
      if (ms < 1.7) return -70 + 100 * ss((ms - 1.0) / 0.7);
      if (ms < 2.4) return 30 - 55 * ss((ms - 1.7) / 0.7);
      return -25 + 6 * Math.sin((ms - 2.4) * 7) * Math.exp(-(ms - 2.4) / 2.2);
    }
    if (mode === "coc") {
      if (ms < 1.0) return -70;
      var period = 2.0, loc = (ms - 1.0) % period;
      if (loc < 0.45) return -70 + 15 * ss(loc / 0.45);
      if (loc < 0.85) return -55 + 85 * ss((loc - 0.45) / 0.4);
      if (loc < 1.40) return 30 - 105 * ss((loc - 0.85) / 0.55);
      return -75 + 5 * ss((loc - 1.40) / 0.6);
    }
    return -70;
  }

  function renderSynapseTop(mode, phase, sumSt, t) {
    if (mode === "sum") {
      return renderSummationTop(sumSt, t);
    }
    var s = "";
    var apHere = phase >= 0.05;
    var caIn = phase >= 0.12 && phase < 0.72;
    var exo = phase >= 0.25;
    var bound = phase >= 0.48 && (mode === "neo" || mode === "coc" || phase < 0.84);
    var cleared = phase >= 0.82 && (mode === "ach" || mode === "ipsp");

    var bulbCol = apHere ? "var(--accent)" : "var(--ink-2)";
    var bulbFill = apHere ? "var(--accent-soft)" : "var(--surface-2)";
    s += '<path d="M168 4 L168 24 C112 34 92 78 106 112 L322 112 C336 78 316 34 260 24 L260 4" fill="' + bulbFill + '" stroke="' + bulbCol + '" stroke-width="2.2"/>';
    s += '<text x="214" y="22" text-anchor="middle" font-size="13" font-weight="700">' + t(T.preTerm) + '</text>';

    s += '<rect x="97" y="68" width="16" height="14" rx="3" fill="' + (caIn ? "var(--warn-soft)" : "var(--surface)") + '" stroke="var(--warn)" stroke-width="1.8"/>';
    s += '<rect x="315" y="68" width="16" height="14" rx="3" fill="' + (caIn ? "var(--warn-soft)" : "var(--surface)") + '" stroke="var(--warn)" stroke-width="1.8"/>';
    if (caIn) {
      s += '<line x1="72" y1="75" x2="124" y2="75" stroke="var(--warn)" stroke-width="2.4"/>';
      s += '<polygon points="128,75 119,70 119,80" fill="var(--warn)"/>';
      s += '<line x1="356" y1="75" x2="304" y2="75" stroke="var(--warn)" stroke-width="2.4"/>';
      s += '<polygon points="300,75 309,70 309,80" fill="var(--warn)"/>';
      s += '<text x="66" y="65" text-anchor="end" font-size="12" font-weight="700" style="fill:var(--warn)">Ca²⁺ →</text>';
      s += '<text x="362" y="65" text-anchor="start" font-size="12" font-weight="700" style="fill:var(--warn)">← Ca²⁺</text>';
    } else {
      s += '<text x="88" y="63" text-anchor="end" font-size="11.5" style="fill:var(--muted)">Ca²⁺</text>';
    }

    var reFill = mode === "coc" ? "var(--bad-soft)" : "var(--surface)";
    var reStr = mode === "coc" ? "var(--bad)" : "var(--accent)";
    s += '<rect x="272" y="102" width="26" height="16" rx="3" fill="' + reFill + '" stroke="' + reStr + '" stroke-width="2"/>';
    s += '<text x="432" y="104" text-anchor="end" font-size="11.5" font-weight="700" style="fill:' + reStr + '">' + t(T.reuptake) + '</text>';
    if (mode === "coc") {
      s += '<polygon points="275,114 295,114 290,127 280,127" fill="var(--bad)" stroke="var(--ink)" stroke-width="1.2"/>';
      s += '<text x="432" y="122" text-anchor="end" font-size="12" font-weight="700" style="fill:var(--bad)">' + t(T.blockedLbl) + '</text>';
    } else if (cleared) {
      s += '<path d="M285 128 L285 92" stroke="var(--accent)" stroke-width="2" stroke-dasharray="3 2"/>';
    }

    var vesShift = exo ? clamp((phase - 0.25) / 0.25, 0, 1) * 26 : 0;
    s += '<circle cx="174" cy="' + f1(56 + vesShift * 0.4) + '" r="15" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="1.6"/>';
    s += '<circle cx="238" cy="' + f1(62 + vesShift * 0.5) + '" r="15" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="1.6"/>';
    var ntCol = mode === "ipsp" ? "var(--ahl)" : (mode === "coc" ? "var(--theme-c)" : "var(--accent)");
    [[169, 53], [179, 58], [172, 62], [233, 59], [242, 65]].forEach(function (pt) {
      s += '<circle cx="' + pt[0] + '" cy="' + f1(pt[1] + vesShift * 0.45) + '" r="3.4" fill="' + ntCol + '"/>';
    });
    if (exo) {
      s += '<path d="M194 112 A14 14 0 1 1 222 112" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="1.6"/>';
    } else {
      s += '<circle cx="208" cy="88" r="14" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="1.6"/>';
      s += '<circle cx="203" cy="86" r="3.4" fill="' + ntCol + '"/><circle cx="213" cy="90" r="3.4" fill="' + ntCol + '"/>';
    }

    s += '<text x="10" y="132" font-size="12" font-weight="700" style="fill:var(--muted)">' + t(T.cleftLbl) + '</text>';

    var drop = exo ? clamp((phase - 0.25) / 0.30, 0, 1) : 0;
    if (exo && !cleared) {
      var ntY = 120 + drop * 38;
      if (mode === "neo") {
        s += '<polygon points="175,' + f1(ntY) + ' 182,' + f1(ntY + 6) + ' 175,' + f1(ntY + 12) + ' 168,' + f1(ntY + 6) + '" fill="var(--bad)" stroke="var(--ink)" stroke-width="1"/>';
        s += '<polygon points="265,' + f1(ntY) + ' 272,' + f1(ntY + 6) + ' 265,' + f1(ntY + 12) + ' 258,' + f1(ntY + 6) + '" fill="var(--bad)" stroke="var(--ink)" stroke-width="1"/>';
        s += '<circle cx="215" cy="134" r="4" fill="var(--accent)"/>';
      } else {
        s += '<circle cx="175" cy="' + f1(ntY) + '" r="4.5" fill="' + ntCol + '" stroke="var(--ink)" stroke-width="0.8"/>';
        s += '<circle cx="216" cy="' + f1(122 + drop * 18) + '" r="4.5" fill="' + ntCol + '" stroke="var(--ink)" stroke-width="0.8"/>';
        s += '<circle cx="265" cy="' + f1(ntY) + '" r="4.5" fill="' + ntCol + '" stroke="var(--ink)" stroke-width="0.8"/>';
        if (mode === "coc") {
          s += '<circle cx="236" cy="144" r="4.5" fill="' + ntCol + '" stroke="var(--ink)" stroke-width="0.8"/>';
          s += '<circle cx="195" cy="149" r="4.5" fill="' + ntCol + '" stroke="var(--ink)" stroke-width="0.8"/>';
        }
      }
    }

    if (mode === "ach" || mode === "neo") {
      s += '<path d="M116 152 A11 11 0 1 1 116 138 L106 145 Z" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.8"/>';
      s += '<text x="10" y="160" font-size="11.5" font-weight="700" style="fill:var(--warn)">' + t(T.acheLbl) + '</text>';
      if (mode === "ach" && cleared) {
        s += '<circle cx="122" cy="142" r="2.8" fill="var(--muted)"/><circle cx="130" cy="149" r="2.8" fill="var(--muted)"/>';
      }
    }

    var postBg = bound ? (mode === "ipsp" ? "var(--ahl-soft)" : (mode === "neo" ? "var(--bad-soft)" : "var(--good-soft)")) : "var(--surface-2)";
    var postStr = bound ? (mode === "ipsp" ? "var(--ahl)" : (mode === "neo" ? "var(--bad)" : "var(--good)")) : "var(--ink-2)";
    s += '<path d="M8 168 L432 168 L432 234 L8 234 Z" fill="' + postBg + '" stroke="' + postStr + '" stroke-width="2"/>';
    s += '<text x="16" y="226" font-size="13" font-weight="700">' + t(T.postMem) + '</text>';

    [175, 265].forEach(function (rx) {
      var open = bound;
      var chCol = mode === "ipsp" ? "var(--ahl)" : (mode === "neo" ? "var(--bad)" : "var(--good)");
      s += '<rect x="' + (rx - 18) + '" y="160" width="12" height="36" rx="3" fill="var(--surface)" stroke="' + chCol + '" stroke-width="2"/>';
      s += '<rect x="' + (rx + 6) + '" y="160" width="12" height="36" rx="3" fill="var(--surface)" stroke="' + chCol + '" stroke-width="2"/>';
      if (open) {
        s += '<rect x="' + (rx - 6) + '" y="159" width="12" height="38" fill="var(--surface)"/>';
        var ionLbl = mode === "ipsp" ? "Cl⁻" : "Na⁺";
        s += arrowV(rx, 154, 212, chCol, "");
        s += '<text x="' + (rx + 22) + '" y="210" font-size="12" font-weight="700" style="fill:' + chCol + '">' + ionLbl + ' ↓</text>';
      } else {
        s += '<line x1="' + (rx - 6) + '" y1="178" x2="' + (rx + 6) + '" y2="178" stroke="var(--ink-2)" stroke-width="3"/>';
      }
      if (bound) {
        if (mode === "neo") {
          s += '<polygon points="' + rx + ',151 ' + (rx + 7) + ',157 ' + rx + ',163 ' + (rx - 7) + ',157" fill="var(--bad)" stroke="var(--ink)" stroke-width="1"/>';
        } else {
          s += '<circle cx="' + rx + '" cy="157" r="4.5" fill="' + ntCol + '" stroke="var(--ink)" stroke-width="0.9"/>';
        }
      }
    });

    if (mode === "neo" && phase >= 0.48) {
      s += '<text x="424" y="188" text-anchor="end" font-size="12" font-weight="700" style="fill:var(--bad)">' + t(T.irrevLbl) + '</text>';
      s += '<text x="424" y="206" text-anchor="end" font-size="11.5" font-weight="700" style="fill:var(--bad)">' + t(T.paralysisLbl) + '</text>';
    } else if (mode === "coc" && phase >= 0.48) {
      s += '<text x="424" y="196" text-anchor="end" font-size="12" font-weight="700" style="fill:var(--theme-c)">' + t(T.prolongedLbl) + '</text>';
    } else {
      var mvNow = bound ? (mode === "ipsp" ? "−78 mV (IPSP)" : "+30 mV (EPSP→AP)") : "−70 mV";
      s += '<text x="424" y="226" text-anchor="end" font-size="12.5" font-weight="700" style="fill:' + postStr + '">' + mvNow + '</text>';
    }
    return s;
  }

  function renderSummationTop(sumSt, t) {
    var m = sumModel(sumSt.e1, sumSt.e2, sumSt.i1);
    var s = "";
    var somaFill = m.fires ? "var(--good-soft)" : (m.delta < 0 ? "var(--ahl-soft)" : "var(--surface-2)");
    var somaStr = m.fires ? "var(--good)" : (m.delta < 0 ? "var(--ahl)" : "var(--ink-2)");
    s += '<path d="M135 58 C135 32 230 32 260 88 L286 98 L428 98 L428 134 L286 134 L260 144 C230 200 135 200 135 174 Z" fill="' + somaFill + '" stroke="' + somaStr + '" stroke-width="2.2"/>';

    var inputs = [
      { y: 46, on: sumSt.e1, lbl: t(T.e1Btn), col: "var(--good)", bg: "var(--good-soft)", sign: "+Na⁺" },
      { y: 116, on: sumSt.e2, lbl: t(T.e2Btn), col: "var(--good)", bg: "var(--good-soft)", sign: "+Na⁺" },
      { y: 186, on: sumSt.i1, lbl: t(T.i1Btn), col: "var(--ahl)", bg: "var(--ahl-soft)", sign: "−Cl⁻" }
    ];
    inputs.forEach(function (inp) {
      var fill = inp.on ? inp.bg : "var(--surface)";
      var str = inp.on ? inp.col : "var(--line-strong)";
      s += '<line x1="8" y1="' + inp.y + '" x2="106" y2="' + inp.y + '" stroke="' + str + '" stroke-width="' + (inp.on ? 3.5 : 2) + '"/>';
      s += '<rect x="104" y="' + (inp.y - 16) + '" width="24" height="32" rx="6" fill="' + fill + '" stroke="' + str + '" stroke-width="2"/>';
      s += '<text x="14" y="' + (inp.y - 8) + '" font-size="12" font-weight="700" style="fill:' + (inp.on ? inp.col : "var(--muted)") + '">' + inp.lbl + '</text>';
      if (inp.on) {
        s += '<line x1="138" y1="' + inp.y + '" x2="196" y2="116" stroke="' + inp.col + '" stroke-width="2.2" stroke-dasharray="4 3"/>';
        s += '<text x="150" y="' + (inp.y + (inp.y < 116 ? 14 : (inp.y > 116 ? -8 : -6))) + '" font-size="11.5" font-weight="700" style="fill:' + inp.col + '">' + inp.sign + '</text>';
      }
    });

    s += '<text x="206" y="74" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--muted)">' + t(T.somaLbl) + '</text>';
    s += '<rect x="192" y="96" width="84" height="40" rx="5" fill="var(--surface)" stroke="' + somaStr + '" stroke-width="2"/>';
    s += '<text x="234" y="113" text-anchor="middle" font-size="12" font-weight="700">' + t(T.hillock) + '</text>';
    s += '<text x="234" y="130" text-anchor="middle" font-size="13.5" font-weight="700" style="fill:' + somaStr + '">' + m.peak + ' mV</text>';

    if (m.fires) {
      s += '<path d="M294 116 L326 116 L342 104 L358 128 L374 104 L390 128 L406 116 L422 116" fill="none" stroke="var(--good)" stroke-width="2.8" stroke-linejoin="round"/>';
      s += '<text x="430" y="86" text-anchor="end" font-size="12" font-weight="700" style="fill:var(--good)">' + t(T.apFired) + '</text>';
    } else {
      s += '<line x1="296" y1="116" x2="420" y2="116" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 4"/>';
      s += '<text x="430" y="86" text-anchor="end" font-size="12" font-weight="700" style="fill:var(--muted)">' + t(T.noAp) + '</text>';
    }
    s += '<text x="358" y="152" text-anchor="middle" font-size="12" style="fill:var(--muted)">' + t(T.postAxon) + '</text>';
    return s;
  }

  function renderSynapseOsc(mode, phase, sumSt, t) {
    var L0 = 54, R0 = 422, T0 = 12, B0 = 126, W = R0 - L0;
    var yScale = (B0 - T0) / 130;
    function GX(ms) { return L0 + (ms / 8) * W; }
    function GY(mv) { return B0 - (mv + 90) * yScale; }

    var s = "";
    [30, 0, -55, -70, -90].forEach(function (mv) {
      var yy = GY(mv);
      var isThr = mv === -55, isRest = mv === -70;
      s += '<line x1="' + L0 + '" x2="' + R0 + '" y1="' + f1(yy) + '" y2="' + f1(yy) + '" stroke="' + (isThr ? "var(--bad)" : (isRest ? "var(--ink-2)" : "var(--line)")) + '" stroke-width="' + (isThr ? 1.4 : 0.9) + '"' + (isThr || isRest ? ' stroke-dasharray="5 3"' : "") + '/>';
      s += '<text x="' + (L0 - 6) + '" y="' + f1(yy + 4) + '" text-anchor="end" font-size="11.5" style="' + (isThr ? "fill:var(--bad);font-weight:700" : "") + '">' + (mv > 0 ? "+" + mv : mv) + '</text>';
    });
    for (var ms = 0; ms <= 8; ms += 2) {
      var xx = GX(ms);
      s += '<line x1="' + f1(xx) + '" x2="' + f1(xx) + '" y1="' + T0 + '" y2="' + B0 + '" stroke="var(--line)" stroke-width="0.8"/>';
      s += '<text x="' + f1(xx) + '" y="' + (B0 + 14) + '" text-anchor="middle" font-size="11.5">' + ms + '</text>';
    }
    s += '<path d="M' + L0 + ' ' + T0 + ' L' + L0 + ' ' + B0 + ' L' + R0 + ' ' + B0 + '" fill="none" stroke="var(--ink)" stroke-width="1.4"/>';
    s += '<text x="' + f1((L0 + R0) / 2) + '" y="' + (B0 + 27) + '" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:var(--muted)">' + t(T.timeMs) + '</text>';
    s += '<text x="' + (R0 - 4) + '" y="' + f1(GY(-55) - 4) + '" text-anchor="end" font-size="11.5" font-weight="700" style="fill:var(--bad)">' + t(T.thrLine) + '</text>';

    var d = "";
    for (var m = 0; m <= 8.001; m += 0.06) {
      var vm = mode === "sum" ? sumTraceVm(m, sumSt.e1, sumSt.e2, sumSt.i1) : modeTraceVm(mode, m);
      d += (d ? " L" : "M") + f1(GX(m)) + " " + f1(GY(vm));
    }
    var col = mode === "ipsp" ? "var(--ahl)" : (mode === "neo" ? "var(--bad)" : (mode === "coc" ? "var(--theme-c)" : "var(--accent)"));
    if (mode === "sum") {
      col = sumModel(sumSt.e1, sumSt.e2, sumSt.i1).fires ? "var(--good)" : "var(--accent)";
    }
    s += '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="2.8" stroke-linejoin="round"/>';

    if (mode !== "sum") {
      var curMs = phase * 8;
      var curVm = modeTraceVm(mode, curMs);
      s += '<line x1="' + f1(GX(curMs)) + '" x2="' + f1(GX(curMs)) + '" y1="' + T0 + '" y2="' + B0 + '" stroke="var(--ink)" stroke-width="1.4" stroke-dasharray="4 3"/>';
      s += '<circle cx="' + f1(GX(curMs)) + '" cy="' + f1(GY(curVm)) + '" r="5" fill="' + col + '" stroke="var(--surface)" stroke-width="1.8"/>';
    } else {
      var sm = sumModel(sumSt.e1, sumSt.e2, sumSt.i1);
      s += '<text x="' + (R0 - 4) + '" y="' + (T0 + 13) + '" text-anchor="end" font-size="12" font-weight="700" style="fill:' + col + '">' + t(sm.fires ? T.apFired : T.noAp) + '</text>';
    }
    return s;
  }

  /* ---------- Mount ---------- */
  function mount(el, ctx) {
    if (!document.getElementById(STYLE_ID)) {
      var stEl = document.createElement("style");
      stEl.id = STYLE_ID;
      stEl.textContent = CSS;
      (document.head || document.documentElement || el).appendChild(stEl);
    }
    if (el.classList && !el.classList.contains("w-action-potential")) {
      el.classList.add("w-action-potential");
    }

    var t = ctx.t;
    var noMotion = isReducedMotion();
    var opt = (ctx && ctx.options) ? ctx.options : {};
    var initTab = 0;
    if (typeof opt.tab === "number" && (opt.tab === 0 || opt.tab === 1)) initTab = opt.tab;
    else if (opt.tab === "1" || opt.tab === "synapse") initTab = 1;

    var state = {
      tab: initTab,
      // Tab 0
      tMs: noMotion ? 1.85 : 0.0,
      stimPct: 75,
      myelinated: false,
      playing0: !noMotion,
      // Tab 1
      synMode: "ach",
      synPhase: noMotion ? 0.62 : 0.08,
      playing1: !noMotion,
      sum: { e1: true, e2: true, i1: false }
    };

    var dead = false, vis = true, raf = 0, lastTs = 0, io = null;
    el.innerHTML = "";

    var wl = mk("div", "wl");
    el.appendChild(wl);

    // Tabs
    var tablist = mk("div", "wl-tabs");
    tablist.setAttribute("role", "tablist");
    tablist.setAttribute("aria-label", t(T.tabsAria));
    wl.appendChild(tablist);

    var tabBtns = [T.tab0, T.tab1].map(function (lbl, idx) {
      var b = mk("button", null, t(lbl));
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("data-tab", String(idx));
      b.addEventListener("click", function () { switchTab(idx); });
      tablist.appendChild(b);
      return b;
    });

    function onTabKeyDown(e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "Home" && e.key !== "End") return;
      e.preventDefault();
      var next = state.tab;
      if (e.key === "ArrowLeft") next = (state.tab + tabBtns.length - 1) % tabBtns.length;
      else if (e.key === "ArrowRight") next = (state.tab + 1) % tabBtns.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabBtns.length - 1;
      switchTab(next);
      if (tabBtns[next] && typeof tabBtns[next].focus === "function") tabBtns[next].focus();
    }
    tablist.addEventListener("keydown", onTabKeyDown);

    var stageCol = mk("div", "wl-stage");
    var panel = mk("div", "wl-panel");
    wl.appendChild(stageCol);
    wl.appendChild(panel);

    var refs = {};

    function buildTab() {
      stageCol.innerHTML = "";
      panel.innerHTML = "";
      refs = {};

      var stack = mk("div", "ap-stage-stack");
      stageCol.appendChild(stack);

      if (state.tab === 0) {
        refs.svgTop = mkSvg("ap-svg ap-svg-top", "0 0 440 240", t(T.tab0));
        refs.svgBot = mkSvg("ap-svg ap-svg-bot", "0 0 440 176", t(T.potMv));
        refs.svgBot.setAttribute("tabindex", "0");
        stack.appendChild(refs.svgTop);
        stack.appendChild(refs.svgBot);

        // Legend under stage
        var leg0 = mk("ul", "wl-legend");
        [
          ["var(--good)", T.legNa],
          ["var(--ahl)", T.legMyelin],
          ["var(--warn)", T.legRefrac]
        ].forEach(function (item) {
          var li = mk("li");
          var sw = mk("i");
          sw.setAttribute("style", "background:" + item[0]);
          li.appendChild(sw);
          li.appendChild(document.createTextNode(t(item[1])));
          leg0.appendChild(li);
        });
        stageCol.appendChild(leg0);

        // Playback controls
        var rowPlay = mk("div", "ap-row");
        refs.bPlay0 = mk("button", "ap-btn");
        refs.bPlay0.type = "button";
        refs.bPlay0.addEventListener("click", function () {
          state.playing0 = !state.playing0;
          syncTab0Controls();
          if (state.playing0) kick();
        });
        refs.bStep0 = mk("button", "ap-btn", t(T.step) + " →");
        refs.bStep0.type = "button";
        refs.bStep0.addEventListener("click", function () {
          state.playing0 = false;
          var marks = state.stimPct >= 50 ? [0.4, 1.05, 1.65, 2.0, 2.6, 3.55, 5.2] : [0.4, 1.25, 2.0, 4.0];
          var nxt = marks[0];
          for (var i = 0; i < marks.length; i++) {
            if (marks[i] > state.tMs + 0.06) { nxt = marks[i]; break; }
          }
          state.tMs = nxt;
          syncTab0Controls();
          drawTab0();
        });
        refs.bReset0 = mk("button", "ap-btn", t(T.reset));
        refs.bReset0.type = "button";
        refs.bReset0.addEventListener("click", function () {
          state.playing0 = false;
          state.tMs = 0.0;
          syncTab0Controls();
          drawTab0();
        });
        rowPlay.appendChild(refs.bPlay0);
        rowPlay.appendChild(refs.bStep0);
        rowPlay.appendChild(refs.bReset0);
        panel.appendChild(rowPlay);

        // Time scrubber
        var fTime = mk("div", "ap-field");
        var fTimeHead = mk("div", "ap-field-head");
        var lblTime = mk("label", null, t(T.timeLbl));
        lblTime.setAttribute("for", "ap-time-rng");
        refs.timeVal = mk("span", "mono");
        fTimeHead.appendChild(lblTime);
        fTimeHead.appendChild(refs.timeVal);
        refs.rngTime = mk("input");
        refs.rngTime.id = "ap-time-rng";
        refs.rngTime.type = "range";
        refs.rngTime.min = "0";
        refs.rngTime.max = "6";
        refs.rngTime.step = "0.05";
        refs.rngTime.value = String(state.tMs);
        refs.rngTime.setAttribute("aria-label", t(T.timeLbl));
        refs.rngTime.addEventListener("input", function () {
          state.playing0 = false;
          state.tMs = clamp(parseFloat(refs.rngTime.value) || 0, 0, 6);
          syncTab0Controls();
          drawTab0();
        });
        fTime.appendChild(fTimeHead);
        fTime.appendChild(refs.rngTime);
        panel.appendChild(fTime);

        // Stimulus strength slider
        var fStim = mk("div", "ap-field");
        var fStimHead = mk("div", "ap-field-head");
        var lblStim = mk("label", null, t(T.stimLbl));
        lblStim.setAttribute("for", "ap-stim-rng");
        refs.stimPill = mk("span", "ap-pill");
        fStimHead.appendChild(lblStim);
        fStimHead.appendChild(refs.stimPill);
        refs.rngStim = mk("input");
        refs.rngStim.id = "ap-stim-rng";
        refs.rngStim.type = "range";
        refs.rngStim.min = "0";
        refs.rngStim.max = "100";
        refs.rngStim.step = "5";
        refs.rngStim.value = String(state.stimPct);
        refs.rngStim.setAttribute("aria-label", t(T.stimLbl));
        refs.rngStim.addEventListener("input", function () {
          state.stimPct = clamp(parseInt(refs.rngStim.value, 10) || 0, 0, 100);
          syncTab0Controls();
          drawTab0();
        });
        fStim.appendChild(fStimHead);
        fStim.appendChild(refs.rngStim);
        panel.appendChild(fStim);

        // Myelination toggle
        var seg = mk("div", "ap-seg");
        refs.bUnmyel = mk("button", "ap-btn", t(T.unmyel));
        refs.bMyel = mk("button", "ap-btn", t(T.myel));
        refs.bUnmyel.type = "button";
        refs.bMyel.type = "button";
        refs.bUnmyel.addEventListener("click", function () { state.myelinated = false; syncTab0Controls(); drawTab0(); });
        refs.bMyel.addEventListener("click", function () { state.myelinated = true; syncTab0Controls(); drawTab0(); });
        seg.appendChild(refs.bUnmyel);
        seg.appendChild(refs.bMyel);
        panel.appendChild(seg);

        // Channel state readout grid
        var grid = mk("div", "ap-grid");
        function makeStat(labelTxt, isAhl) {
          var box = mk("div", "ap-stat");
          var k = mk("span", "ap-stat-k");
          k.appendChild(document.createTextNode(labelTxt));
          if (isAhl) {
            k.appendChild(document.createTextNode(" "));
            var badge = mk("span", "badge badge--ahl", "AHL");
            k.appendChild(badge);
          }
          var v = mk("span", "ap-stat-v");
          box.appendChild(k);
          box.appendChild(v);
          grid.appendChild(box);
          return { box: box, val: v };
        }
        refs.stPump = makeStat(t(T.stPump), false);
        refs.stNa = makeStat(t(T.stNa), true);
        refs.stK = makeStat(t(T.stK), true);
        refs.stCond = makeStat(t(T.stCond), true);
        panel.appendChild(grid);

        refs.msg0 = mk("div", "ap-msg");
        refs.msg0.setAttribute("aria-live", "polite");
        panel.appendChild(refs.msg0);

        var det0 = mk("details");
        var sum0 = mk("summary", null, t(T.more));
        var pDet0 = mk("p", null, t(T.det0));
        det0.appendChild(sum0);
        det0.appendChild(pDet0);
        panel.appendChild(det0);

        var ex0 = mk("p", "wl-exam");
        var strong0 = mk("strong", null, t(T.examLbl) + ":");
        ex0.appendChild(strong0);
        ex0.appendChild(document.createTextNode(" " + t(T.exam0)));
        panel.appendChild(ex0);

        // Scrubbing directly on oscilloscope SVG
        function scrubOsc(e) {
          if (!refs.svgBot || typeof refs.svgBot.getBoundingClientRect !== "function") return;
          var r = refs.svgBot.getBoundingClientRect();
          if (!r || !r.width) return;
          var x = ((e.clientX - r.left) / r.width) * 440;
          state.playing0 = false;
          state.tMs = clamp(Math.round(((x - 54) / (422 - 54)) * 6 * 20) / 20, 0, 6);
          syncTab0Controls();
          drawTab0();
        }
        var drag0 = false;
        refs.svgBot.addEventListener("pointerdown", function (e) { drag0 = true; scrubOsc(e); });
        refs.svgBot.addEventListener("pointermove", function (e) { if (drag0) scrubOsc(e); });
        refs.svgBot.addEventListener("pointerup", function () { drag0 = false; });
        refs.svgBot.addEventListener("keydown", function (e) {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          state.playing0 = false;
          state.tMs = clamp(Math.round((state.tMs + (e.key === "ArrowRight" ? 0.25 : -0.25)) * 20) / 20, 0, 6);
          syncTab0Controls();
          drawTab0();
        });

        syncTab0Controls();
        drawTab0();
      } else {
        // Tab 1: Synapse, summation & drugs
        refs.svgTop = mkSvg("ap-svg ap-svg-top", "0 0 440 236", t(T.tab1));
        refs.svgBot = mkSvg("ap-svg ap-svg-bot", "0 0 440 156", t(T.potMv));
        stack.appendChild(refs.svgTop);
        stack.appendChild(refs.svgBot);

        var leg1 = mk("ul", "wl-legend");
        [
          ["var(--warn)", T.legCa],
          ["var(--accent)", T.legNt],
          ["var(--ahl)", T.legCl],
          ["var(--bad)", T.legDrug]
        ].forEach(function (item) {
          var li = mk("li");
          var sw = mk("i");
          sw.setAttribute("style", "background:" + item[0]);
          li.appendChild(sw);
          li.appendChild(document.createTextNode(t(item[1])));
          leg1.appendChild(li);
        });
        stageCol.appendChild(leg1);

        // 5 Mode buttons
        var modesGrid = mk("div", "ap-modes");
        refs.modeBtns = {};
        var modeDefs = [
          { id: "ach", lbl: T.mAch, ahl: false },
          { id: "ipsp", lbl: T.mIpsp, ahl: true },
          { id: "sum", lbl: T.mSum, ahl: true },
          { id: "neo", lbl: T.mNeo, ahl: true },
          { id: "coc", lbl: T.mCoc, ahl: true }
        ];
        modeDefs.forEach(function (md) {
          var b = mk("button", "ap-btn");
          b.type = "button";
          b.setAttribute("data-mode", md.id);
          b.appendChild(document.createTextNode(t(md.lbl)));
          if (md.ahl) b.appendChild(mk("span", "badge badge--ahl", "AHL"));
          b.addEventListener("click", function () {
            state.synMode = md.id;
            state.synPhase = noMotion ? 0.62 : 0.08;
            syncTab1Controls();
            drawTab1();
            if (state.synMode !== "sum" && state.playing1) kick();
          });
          modesGrid.appendChild(b);
          refs.modeBtns[md.id] = b;
        });
        panel.appendChild(modesGrid);

        // Play / Step / Stage indicator (for non-summation modes)
        refs.seqWrap = mk("div", "ap-field");
        var seqRow = mk("div", "ap-row");
        refs.bPlay1 = mk("button", "ap-btn");
        refs.bPlay1.type = "button";
        refs.bPlay1.addEventListener("click", function () {
          state.playing1 = !state.playing1;
          syncTab1Controls();
          if (state.playing1) kick();
        });
        refs.bStep1 = mk("button", "ap-btn", t(T.step) + " →");
        refs.bStep1.type = "button";
        refs.bStep1.addEventListener("click", function () {
          state.playing1 = false;
          var pts = [0.16, 0.38, 0.64, 0.90];
          var nxt = pts[0];
          for (var i = 0; i < pts.length; i++) {
            if (pts[i] > state.synPhase + 0.05) { nxt = pts[i]; break; }
          }
          state.synPhase = nxt;
          syncTab1Controls();
          drawTab1();
        });
        seqRow.appendChild(refs.bPlay1);
        seqRow.appendChild(refs.bStep1);

        var stepBar = mk("div", "ap-steps");
        refs.stepBtns = [T.s1, T.s2, T.s3, T.s4].map(function (stLbl, idx) {
          var sb = mk("button", "ap-step", t(stLbl));
          sb.type = "button";
          sb.addEventListener("click", function () {
            state.playing1 = false;
            state.synPhase = [0.16, 0.38, 0.64, 0.90][idx];
            syncTab1Controls();
            drawTab1();
          });
          stepBar.appendChild(sb);
          return sb;
        });
        refs.seqWrap.appendChild(seqRow);
        refs.seqWrap.appendChild(stepBar);
        panel.appendChild(refs.seqWrap);

        // Summation switches (for summation mode)
        refs.sumWrap = mk("div", "ap-field");
        var sumBtns = mk("div", "ap-sum-btns");
        refs.bE1 = mk("button", "ap-btn", t(T.e1Btn));
        refs.bE2 = mk("button", "ap-btn", t(T.e2Btn));
        refs.bI1 = mk("button", "ap-btn", t(T.i1Btn));
        [refs.bE1, refs.bE2, refs.bI1].forEach(function (b) { b.type = "button"; sumBtns.appendChild(b); });
        refs.bE1.addEventListener("click", function () { state.sum.e1 = !state.sum.e1; syncTab1Controls(); drawTab1(); });
        refs.bE2.addEventListener("click", function () { state.sum.e2 = !state.sum.e2; syncTab1Controls(); drawTab1(); });
        refs.bI1.addEventListener("click", function () { state.sum.i1 = !state.sum.i1; syncTab1Controls(); drawTab1(); });

        refs.sumRead = mk("div", "ap-sum-read");
        refs.sumReadTxt = mk("span");
        refs.sumPill = mk("span", "ap-pill");
        refs.sumRead.appendChild(refs.sumReadTxt);
        refs.sumRead.appendChild(refs.sumPill);
        refs.sumWrap.appendChild(sumBtns);
        refs.sumWrap.appendChild(refs.sumRead);
        panel.appendChild(refs.sumWrap);

        refs.msg1 = mk("div", "ap-msg");
        refs.msg1.setAttribute("aria-live", "polite");
        panel.appendChild(refs.msg1);

        var det1 = mk("details");
        var sum1 = mk("summary", null, t(T.more1));
        var pDet1 = mk("p", null, t(T.det1));
        det1.appendChild(sum1);
        det1.appendChild(pDet1);
        panel.appendChild(det1);

        var ex1 = mk("p", "wl-exam");
        var strong1 = mk("strong", null, t(T.examLbl) + ":");
        ex1.appendChild(strong1);
        ex1.appendChild(document.createTextNode(" " + t(T.exam1)));
        panel.appendChild(ex1);

        syncTab1Controls();
        drawTab1();
      }
    }

    function syncTabBtns() {
      tabBtns.forEach(function (b, idx) {
        var on = idx === state.tab;
        b.setAttribute("aria-selected", on ? "true" : "false");
        b.setAttribute("tabindex", on ? "0" : "-1");
      });
    }

    function switchTab(idx) {
      if (idx !== 0 && idx !== 1) idx = 0;
      state.tab = idx;
      syncTabBtns();
      buildTab();
      kick();
    }

    function syncTab0Controls() {
      if (state.tab !== 0) return;
      refs.bPlay0.textContent = state.playing0 ? "⏸ " + t(T.pause) : "▶ " + t(T.play);
      refs.bPlay0.setAttribute("aria-pressed", state.playing0 ? "true" : "false");
      refs.rngTime.value = String(f1(state.tMs));
      refs.rngStim.value = String(state.stimPct);
      refs.bUnmyel.setAttribute("aria-pressed", state.myelinated ? "false" : "true");
      refs.bMyel.setAttribute("aria-pressed", state.myelinated ? "true" : "false");
      var hit = state.stimPct >= 50;
      refs.stimPill.textContent = t(hit ? T.thrHit : T.subThr);
      refs.stimPill.className = "ap-pill " + (hit ? "is-good" : "is-bad");
    }

    function drawTab0() {
      if (dead || state.tab !== 0 || !refs.svgTop) return;
      var st = apState(state.tMs, state.stimPct);
      refs.svgTop.innerHTML = renderMembraneTop(st, state.myelinated, t);
      refs.svgBot.innerHTML = renderOscilloscope(state.tMs, state.stimPct, t);
      refs.timeVal.textContent = state.tMs.toFixed(2) + " ms · " + (st.vm > 0 ? "+" : "") + st.vm.toFixed(0) + " mV";
      refs.rngTime.setAttribute("aria-valuetext", refs.timeVal.textContent);

      refs.stPump.val.textContent = t(T.vPumpActive);
      if (st.naCh === "open") {
        refs.stNa.val.textContent = t(T.vOpenNa);
        refs.stNa.box.setAttribute("data-state", "open");
      } else if (st.naCh === "inactivated") {
        refs.stNa.val.textContent = t(T.vInactNa);
        refs.stNa.box.setAttribute("data-state", "inact");
      } else {
        refs.stNa.val.textContent = t(T.vClosed);
        refs.stNa.box.removeAttribute("data-state");
      }
      if (st.kCh === "open") {
        refs.stK.val.textContent = t(T.vOpenK);
        refs.stK.box.setAttribute("data-state", "efflux");
      } else {
        refs.stK.val.textContent = t(T.vClosed);
        refs.stK.box.removeAttribute("data-state");
      }
      if (state.stimPct < 50) {
        refs.stCond.val.textContent = t(T.vNoProp);
        refs.stCond.box.removeAttribute("data-state");
      } else if (state.myelinated) {
        refs.stCond.val.textContent = t(T.vFastProp);
        refs.stCond.box.setAttribute("data-state", "fast");
      } else {
        refs.stCond.val.textContent = t(T.vSlowProp);
        refs.stCond.box.removeAttribute("data-state");
      }

      var msgMap = {
        resting: T.msgRest,
        subthreshold: T.msgSub,
        stimulus: T.msgStim,
        depolarisation: T.msgDepol,
        repolarisation: T.msgRepol,
        hyperpolarisation: T.msgHyper
      };
      refs.msg0.textContent = t(msgMap[st.phase] || T.msgRest);
      refs.msg0.className = "ap-msg" + (st.phase === "subthreshold" ? " is-bad" : (st.phase === "depolarisation" ? " is-good" : (st.phase === "hyperpolarisation" ? " is-warn" : "")));
    }

    function syncTab1Controls() {
      if (state.tab !== 1) return;
      SYN_MODES.forEach(function (id) {
        refs.modeBtns[id].setAttribute("aria-pressed", state.synMode === id ? "true" : "false");
      });
      var isSum = state.synMode === "sum";
      refs.seqWrap.hidden = isSum;
      refs.sumWrap.hidden = !isSum;
      if (!isSum) {
        refs.bPlay1.textContent = state.playing1 ? "⏸ " + t(T.pause) : "▶ " + t(T.play);
        refs.bPlay1.setAttribute("aria-pressed", state.playing1 ? "true" : "false");
        var stageIdx = state.synPhase < 0.25 ? 0 : (state.synPhase < 0.48 ? 1 : (state.synPhase < 0.80 ? 2 : 3));
        refs.stepBtns.forEach(function (b, idx) {
          b.setAttribute("aria-pressed", idx === stageIdx ? "true" : "false");
        });
      } else {
        refs.bE1.setAttribute("aria-pressed", state.sum.e1 ? "true" : "false");
        refs.bE2.setAttribute("aria-pressed", state.sum.e2 ? "true" : "false");
        refs.bI1.setAttribute("aria-pressed", state.sum.i1 ? "true" : "false");
      }
    }

    function drawTab1() {
      if (dead || state.tab !== 1 || !refs.svgTop) return;
      refs.svgTop.innerHTML = renderSynapseTop(state.synMode, state.synPhase, state.sum, t);
      refs.svgBot.innerHTML = renderSynapseOsc(state.synMode, state.synPhase, state.sum, t);

      if (state.synMode === "sum") {
        var sm = sumModel(state.sum.e1, state.sum.e2, state.sum.i1);
        refs.sumReadTxt.textContent = t(T.sumNet) + " " + sm.peak + " mV";
        refs.sumPill.textContent = t(sm.fires ? T.apFired : T.noAp);
        refs.sumPill.className = "ap-pill " + (sm.fires ? "is-good" : "is-warn");
        refs.msg1.textContent = t(sm.fires ? T.msgSumOn : T.msgSumOff);
        refs.msg1.className = "ap-msg " + (sm.fires ? "is-good" : "");
      } else {
        var stageIdx = state.synPhase < 0.25 ? 0 : (state.synPhase < 0.48 ? 1 : (state.synPhase < 0.80 ? 2 : 3));
        refs.stepBtns.forEach(function (b, idx) {
          b.setAttribute("aria-pressed", idx === stageIdx ? "true" : "false");
        });
        var mMap = { ach: T.msgAch, ipsp: T.msgIpsp, neo: T.msgNeo, coc: T.msgCoc };
        refs.msg1.textContent = t(mMap[state.synMode] || T.msgAch);
        refs.msg1.className = "ap-msg" + (state.synMode === "neo" ? " is-bad" : (state.synMode === "coc" ? " is-warn" : ""));
      }
    }

    function kick() {
      if (dead || !vis || raf) return;
      var shouldRun = (state.tab === 0 && state.playing0) || (state.tab === 1 && state.synMode !== "sum" && state.playing1);
      if (shouldRun && typeof requestAnimationFrame === "function") {
        lastTs = 0;
        raf = requestAnimationFrame(frame);
      }
    }

    function frame(ts) {
      raf = 0;
      if (dead || !vis) return;
      var dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0;
      lastTs = ts;
      if (state.tab === 0 && state.playing0) {
        state.tMs += dt * 1.15;
        if (state.tMs > 6) state.tMs -= 6;
        syncTab0Controls();
        drawTab0();
        raf = requestAnimationFrame(frame);
      } else if (state.tab === 1 && state.synMode !== "sum" && state.playing1) {
        state.synPhase += dt / 5.2;
        if (state.synPhase >= 1) state.synPhase -= 1;
        drawTab1();
        raf = requestAnimationFrame(frame);
      }
    }

    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(function (entries) {
        var entry = entries && entries[entries.length - 1];
        vis = entry ? !!entry.isIntersecting : true;
        if (vis) kick();
      }, { threshold: 0.05 });
      if (typeof io.observe === "function") io.observe(el);
    }

    syncTabBtns();
    buildTab();
    kick();

    return function cleanup() {
      dead = true;
      if (raf && typeof cancelAnimationFrame === "function") cancelAnimationFrame(raf);
      raf = 0;
      if (io && typeof io.disconnect === "function") io.disconnect();
      io = null;
      tablist.removeEventListener("keydown", onTabKeyDown);
    };
  }

  IB.registerWidget("action-potential", {
    title: L("Action potential & synapse", "活動電位とシナプス", "動作電位與突觸", "활동 전위와 시냅스"),
    mount: mount
  });
})();
