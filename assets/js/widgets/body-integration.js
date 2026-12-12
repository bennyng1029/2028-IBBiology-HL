/* Widget: body-integration — IB Biology C3.1 Integration of body systems.
   Tab 0 (SL): Pain reflex arc (C3.1.9, C3.1.5–6, C3.1.8) — spinal cord cross-section, rapid withdrawal (~30 ms) vs slower conscious awareness (~200 ms).
   Tab 1 (SL): Heart rate & ventilation negative feedback (C3.1.14–C3.1.15) — chemoreceptors, baroreceptors, medulla oblongata, sympathetic/vagus to SA node, phrenic/intercostal nerves to diaphragm/intercostals.
   Tab 2 (AHL): Positive phototropism, PIN efflux & acid growth (C3.1.17–C3.1.21) — seedling experiments, curvature angle (°), lateral PIN auxin efflux, H+ proton pumps, wall acidification & turgor elongation.
   Schematic models for teaching, not exact anatomical/experimental scale. */
(function () {
  "use strict";

  var L = function (en, ja, zh, ko) { return { en: en, ja: ja, zh: zh, ko: ko }; };
  var CSS_ID = "w-body-integration-css";

  var CSS = [
    ".w-body-integration{font-family:inherit;color:var(--ink)}",
    ".w-body-integration *{box-sizing:border-box}",
    ".w-body-integration .wl-tabs button,.w-body-integration .wl-tabs [role=tab]{min-height:40px;display:inline-flex;align-items:center;gap:.35rem}",
    ".w-body-integration .bi-ahl{display:inline-block;padding:.05rem .35rem;border-radius:var(--radius);background:var(--ahl-soft);color:var(--ahl);border:1px solid var(--ahl);font-size:.68rem;font-weight:700;line-height:1.25;letter-spacing:.04em}",
    ".w-body-integration .wl-stage{min-width:0}",
    ".w-body-integration .wl-stage svg{display:block;width:100%;height:auto;max-height:var(--stage-max);margin-inline:auto;touch-action:manipulation}",
    ".w-body-integration svg text{fill:var(--ink);font-family:inherit}",
    ".w-body-integration .bi-row{display:flex;flex-wrap:wrap;gap:.4rem;align-items:center}",
    ".w-body-integration .bi-btn{font:inherit;font-size:.85rem;font-weight:700;min-height:40px;min-width:40px;padding:.35rem .7rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;line-height:1.2;display:inline-flex;align-items:center;justify-content:center;gap:.3rem}",
    ".w-body-integration .bi-btn:hover:not(:disabled){background:var(--surface-2);border-color:var(--ink-2)}",
    ".w-body-integration .bi-btn--primary{background:var(--theme-c);border-color:var(--theme-c);color:var(--on-accent)}",
    ".w-body-integration .bi-btn--primary:hover:not(:disabled){background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-body-integration .bi-btn[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-body-integration .bi-btn:disabled{opacity:.45;cursor:not-allowed}",
    ".w-body-integration .bi-btn:focus-visible,.w-body-integration input:focus-visible,.w-body-integration [tabindex]:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
    ".w-body-integration .bi-slider-wrap{display:grid;gap:.2rem}",
    ".w-body-integration .bi-slider-head{display:flex;justify-content:space-between;align-items:baseline;gap:.5rem;font-size:.86rem;font-weight:700}",
    ".w-body-integration .bi-slider-scale{display:flex;justify-content:space-between;font-size:.76rem;color:var(--muted)}",
    ".w-body-integration input[type=range]{width:100%;min-height:40px;accent-color:var(--theme-c);margin:0;cursor:pointer}",
    ".w-body-integration .bi-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.4rem}",
    ".w-body-integration .bi-stat{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:.38rem .5rem;min-width:0}",
    ".w-body-integration .bi-stat-k{display:block;font-size:.74rem;color:var(--muted);line-height:1.2}",
    ".w-body-integration .bi-stat-v{display:block;font-size:.94rem;font-weight:700;font-variant-numeric:tabular-nums;line-height:1.25;margin-top:.12rem;overflow-wrap:break-word}",
    ".w-body-integration .bi-stat-v.good{color:var(--good)}.w-body-integration .bi-stat-v.warn{color:var(--warn)}.w-body-integration .bi-stat-v.bad{color:var(--bad)}.w-body-integration .bi-stat-v.acc{color:var(--accent-ink)}",
    ".w-body-integration .bi-msg{background:var(--surface-2);border-left:4px solid var(--theme-c);border-radius:var(--radius);padding:.5rem .7rem;font-size:.88rem;line-height:1.45;min-height:4.4em}",
    ".w-body-integration .bi-msg.warn{background:var(--warn-soft);border-left-color:var(--warn)}",
    ".w-body-integration .bi-msg.bad{background:var(--bad-soft);border-left-color:var(--bad)}",
    ".w-body-integration .bi-msg.good{background:var(--good-soft);border-left-color:var(--good)}",
    ".w-body-integration .bi-msg b,.w-body-integration .bi-msg strong{color:var(--accent-ink)}",
    ".w-body-integration .bi-step-chip{margin-left:auto;font-size:.78rem;font-weight:700;color:var(--muted);font-variant-numeric:tabular-nums}",
    ".w-body-integration .bi-steps{display:flex;flex-wrap:wrap;gap:.25rem}",
    ".w-body-integration .bi-pill{font:inherit;font-size:.78rem;font-weight:700;min-height:40px;min-width:40px;padding:.2rem .55rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer}",
    ".w-body-integration .bi-pill[aria-pressed=true]{background:var(--theme-c-soft);border-color:var(--theme-c);color:var(--theme-c)}",
    ".w-body-integration .wl-legend i{display:inline-block;width:.8rem;height:.8rem;border-radius:var(--radius);border:1px solid var(--line-strong);flex:none}",
    ".w-body-integration .wl-exam{font-size:.84rem;line-height:1.45}",
    ".w-body-integration details{border:1px solid var(--line);border-radius:var(--radius);background:var(--surface);font-size:.85rem}",
    ".w-body-integration details summary{cursor:pointer;font-weight:700;color:var(--accent-ink);min-height:40px;padding:.35rem .65rem;display:flex;align-items:center}",
    ".w-body-integration details p{margin:0;padding:.4rem .65rem .6rem;border-top:1px solid var(--line);line-height:1.45;color:var(--ink-2)}",
    ".w-body-integration .bi-ref{font-size:.75rem;color:var(--muted);margin:0}",
    ".w-body-integration .bi-hit{cursor:pointer}",
    "@media(max-width:639px){.w-body-integration .bi-stats{gap:.3rem}.w-body-integration .bi-btn{font-size:.82rem;padding:.3rem .55rem}.w-body-integration .bi-msg{font-size:.85rem}}",
    "@media(prefers-reduced-motion:reduce){.w-body-integration *{transition:none!important;animation:none!important}}"
  ].join("\n");

  var T = {
    tab0: L("Pain reflex arc", "痛覚反射弓", "痛覺反射弧", "통증 반사궁"),
    tab1: L("Heart & breathing", "心拍と換気", "心率與呼吸調節", "심박과 호흡 조절"),
    tab2: L("Phototropism", "正の光屈性", "正向光性", "양성 굴광성"),
    ahl: L("AHL", "AHL", "AHL", "AHL"),
    exam: L("What to remember for the exam", "試験で覚えること", "考試要記住", "시험 대비 핵심"),
    more: L("More detail", "くわしく", "更多資料", "자세히 보기"),
    play: L("Play", "再生", "播放", "재생"),
    pause: L("Pause", "一時停止", "暫停", "일시 정지"),
    reset: L("Reset", "リセット", "重設", "초기화"),
    prev: L("Prev", "前へ", "上一步", "이전"),
    next: L("Next", "次へ", "下一步", "다음"),

    // ---- Tab 0: Pain Reflex Arc (C3.1.9) ----
    aria0: L("Pain reflex arc diagram showing spinal cord cross-section, receptor, neurons, muscle effector and brain pathway", "脊髄断面、受容器、ニューロン、効果器と大脳皮質への経路を示す痛覚反射弓の図", "顯示脊髓橫切面、感受器、神經元、效應器及通往大腦路徑的痛覺反射弧圖解", "척수 단면, 수용기, 뉴런, 반응기 및 뇌 경로를 보여주는 통증 반사궁 그림"),
    stimBtn: L("Apply painful stimulus", "痛い刺激を与える", "施加痛覺刺激", "통증 자극 주기"),
    stepLbl: L("Step {i} / {n}", "段階 {i} / {n}", "步驟 {i} / {n}", "{i} / {n} 단계"),
    pin: L("Pin", "ピン", "大頭針", "핀"),
    cortex: L("Cerebral cortex", "大脳皮質", "大腦皮層", "대뇌 겉질"),
    receptorSvg: L("Pain receptor", "痛覚受容器", "痛覺感受器", "통증 수용기"),
    dorsalRoot: L("Dorsal root", "背根", "背根", "등뿌리"),
    ventralRoot: L("Ventral root", "腹根", "腹根", "배뿌리"),
    spinalCord: L("Spinal cord", "脊髄", "脊髓", "척수"),
    greyMatter: L("Grey", "灰白質", "灰質", "회색질"),
    whiteMatter: L("White", "白質", "白質", "백색질"),
    effectorSvg: L("Biceps (effector)", "上腕二頭筋 (効果器)", "二頭肌 (效應器)", "이두근 (반응기)"),
    withdrawSvg: L("Withdrawal!", "逃避反射!", "縮手反射!", "회피 반사!"),
    painAwareSvg: L("Pain felt!", "痛みを自覚!", "感到痛楚!", "통증 인지!"),
    tl0: L("0 ms", "0 ms", "0 ms", "0 ms"),
    tl30: L("~30 ms reflex", "~30 ms 反射", "~30 ms 反射", "~30 ms 반사"),
    tl200: L("~200 ms conscious", "~200 ms 自覚", "~200 ms 意識", "~200 ms 의식"),
    k0Time: L("Elapsed time", "経過時間", "經過時間", "경과 시간"),
    k0Outcome: L("Response status", "反応の状態", "反應狀態", "반응 상태"),
    v0Ready: L("Waiting for stimulus", "刺激待ち", "等待刺激", "자극 대기 중"),
    v0Fast: L("Reflex arc active", "反射弓が作動中", "痛覺反射弧傳導中", "반사궁 작동 중"),
    v0Withdrawn: L("Withdrawn (~30 ms)", "逃避完了 (~30 ms)", "已完成縮回 (~30 ms)", "회피 완료 (~30 ms)"),
    v0Conscious: L("Conscious pain (~200 ms)", "痛みを自覚 (~200 ms)", "大腦察覺痛楚 (~200 ms)", "통증 인지 (~200 ms)"),
    leg0S: L("Sensory neuron (dorsal root)", "感覚ニューロン (sensory neuron・背根)", "感覺神經元 (sensory neuron・背根)", "감각 뉴런 (sensory neuron·등뿌리)"),
    leg0I: L("Interneuron (grey matter)", "介在ニューロン (interneuron・灰白質)", "中間神經元 (interneuron・灰質)", "연합 뉴런 (interneuron·회색질)"),
    leg0M: L("Motor neuron (ventral root)", "運動ニューロン (motor neuron・腹根)", "運動神經元 (motor neuron・腹根)", "운동 뉴런 (motor neuron·배뿌리)"),
    leg0B: L("Slower ascending pathway to cortex", "大脳皮質への遅い上行路", "通往大腦皮層的較慢上行路徑", "대뇌 겉질로 가는 느린 상행 경로"),
    s0Names: [
      L("Ready", "待機", "準備", "대기"),
      L("1. Receptor", "1. 受容器", "1. 感受器", "1. 수용기"),
      L("2. Sensory", "2. 感覚", "2. 感覺神經元", "2. 감각"),
      L("3. Interneuron", "3. 介在", "3. 中間神經元", "3. 연합"),
      L("4. Motor", "4. 運動", "4. 運動神經元", "4. 운동"),
      L("5. Effector", "5. 効果器", "5. 效應器", "5. 반응기"),
      L("6. Cortex", "6. 大脳皮質", "6. 大腦皮層", "6. 대뇌 겉질")
    ],
    m0Steps: [
      L("Press <b>Apply painful stimulus</b> (or step 1–6) to trace how a <b>pain reflex arc</b> protects tissues before conscious thought.", "<b>痛い刺激を与える</b>（または段階1–6）を押し、<b>痛覚反射弓 (pain reflex arc)</b> が意識より先に体を守る経路をたどりましょう。", "按<b>施加痛覺刺激</b>（或步驟 1–6），追蹤<b>痛覺反射弧 (pain reflex arc)</b> 如何在產生意識前保護身體。", "<b>통증 자극 주기</b>(또는 1–6단계)를 눌러 <b>통증 반사궁(pain reflex arc)</b>이 의식적 생각보다 먼저 조직을 보호하는 과정을 따라가 보자."),
      L("<b>1. Pain receptor (nociceptor):</b> The pin stimulates free nerve endings in the fingertip skin, opening ion channels and generating a nerve impulse.", "<b>1. 痛覚受容器 (nociceptor):</b> ピンが指先の皮膚の自由神経終末を刺激し、活動電位が生じます。", "<b>1. 痛覺感受器 (pain receptor / nociceptor)：</b>大頭針刺激指尖皮膚的游離神經末梢，產生神經衝動。", "<b>1. 통증 수용기(nociceptor):</b> 핀이 손가락 끝 피부의 자유 신경 종말을 자극하여 신경 자극을 일으킨다."),
      L("<b>2. Sensory neuron:</b> The impulse travels along the sensory neuron axon, past its cell body in the dorsal root ganglion, entering the spinal cord via the <b>dorsal root</b>.", "<b>2. 感覚ニューロン (sensory neuron):</b> 信号は背根神経節の細胞体を通り、<b>背根 (dorsal root)</b> から脊髄へ入ります。", "<b>2. 感覺神經元 (sensory neuron)：</b>神經衝動沿感覺神經元傳導，經過背根神經節的細胞體，經<b>背根 (dorsal root)</b> 進入脊髓。", "<b>2. 감각 뉴런(sensory neuron):</b> 자극이 감각 뉴런 축삭을 따라 등뿌리 신경절의 세포체를 지나 <b>등뿌리(dorsal root)</b>로 척수에 들어간다."),
      L("<b>3. Interneuron (relay neuron):</b> Inside the spinal cord <b>grey matter</b>, a synapse activates the interneuron, which directly excites the motor neuron while also branching upward toward the brain.", "<b>3. 介在ニューロン (interneuron):</b> 脊髄の<b>灰白質</b>のシナプスで介在ニューロンが興奮し、運動ニューロンを直接刺激しつつ脳へも信号を送ります。", "<b>3. 中間神經元 (interneuron)：</b>在<b>脊髓 (spinal cord)</b> 灰質內的突觸激活中間神經元，直接興奮運動神經元，同時向上分支傳往腦部。", "<b>3. 연합 뉴런(interneuron):</b> 척수의 <b>회색질</b> 내 시냅스에서 연합 뉴런이 활성화되어 운동 뉴런을 곧바로 흥분시키는 동시에 뇌로 올라가는 신호도 보낸다."),
      L("<b>4. Motor neuron:</b> The impulse exits the spinal cord through the <b>ventral root</b> and races along the motor neuron toward the biceps skeletal muscle.", "<b>4. 運動ニューロン (motor neuron):</b> 信号は<b>腹根 (ventral root)</b> から出て、骨格筋（上腕二頭筋）へ向かいます。", "<b>4. 運動神經元 (motor neuron)：</b>神經衝動經<b>腹根 (ventral root)</b> 離開脊髓，沿運動神經元傳向二頭肌骨骼肌。", "<b>4. 운동 뉴런(motor neuron):</b> 자극이 <b>배뿌리(ventral root)</b>를 통해 척수를 나와 위팔 두갈래근(골격근)으로 향한다."),
      L("<b>5. Skeletal muscle effector (~30 ms):</b> The biceps contracts, rapidly pulling the fingertip away from the pin — involuntary withdrawal completes <b>before</b> the brain perceives pain!", "<b>5. 骨格筋の効果器 (effector・約30 ms):</b> 上腕二頭筋が収縮して指をピンから素早く引き離します。脳が痛みを感じる<b>前に</b>逃避が完了します！", "<b>5. 骨骼肌效應器 (effector，約 30 ms)：</b>二頭肌收縮，迅速把指尖從大頭針抽離——非自主縮手反射在腦部察覺痛楚<b>之前</b>已經完成！", "<b>5. 골격근 반응기(effector, ~30 ms):</b> 이두근이 수축하여 핀에서 손가락 끝을 빠르게 떼어 낸다 — 뇌가 통증을 인지하기 <b>전에</b> 불수의적 회피가 완료된다!"),
      L("<b>6. Conscious perception (~200 ms):</b> The slower ascending impulse crosses multiple synapses up to the <b>cerebral cortex</b>. You feel the pain after your hand has already moved away.", "<b>6. 痛みの意識的知覚 (約200 ms):</b> 遅い上行信号が複数のシナプスを経て<b>大脳皮質 (cerebral cortex)</b> に届きます。手が離れた後で痛みを感じます。", "<b>6. 有意識痛覺感知 (約 200 ms)：</b>較慢的上行神經衝動經多個突觸到達<b>大腦皮層 (cerebral cortex)</b>。手已抽離後才感覺到痛。", "<b>6. 의식적 통증 지각(~200 ms):</b> 더 느린 상행 신호가 여러 시냅스를 거쳐 <b>대뇌 겉질(cerebral cortex)</b>에 도달한다. 손이 이미 피한 뒤에 통증을 느낀다.")
    ],
    ex0: L("Pain reflex arc: receptor → sensory neuron (dorsal root) → interneuron (spinal cord grey matter) → motor neuron (ventral root) → skeletal muscle effector (~30 ms), faster than conscious brain perception (~200 ms).", "痛覚反射弓: 受容器 → 感覚ニューロン (背根) → 介在ニューロン (脊髄灰白質) → 運動ニューロン (腹根) → 骨格筋の効果器 (約30 ms)。脳での知覚 (約200 ms) より速い。", "痛覺反射弧 (pain reflex arc)：感受器 → 感覺神經元 (背根) → 中間神經元 (脊髓灰質) → 運動神經元 (腹根) → 骨骼肌效應器 (~30 ms)，快於大腦意識感知 (~200 ms)。", "통증 반사궁: 수용기 → 감각 뉴런(등뿌리) → 연합 뉴런(척수 회색질) → 운동 뉴런(배뿌리) → 골격근 반응기(~30 ms)로, 대뇌의 의식적 지각(~200 ms)보다 빠르다."),
    md0: L("Nerves are bundles containing both sensory and motor nerve fibres (C3.1.8). Near the spinal cord they split: sensory fibres enter dorsally (with cell bodies in the dorsal root ganglion), while motor fibres exit ventrally. Because the spinal cord acts as an integrating centre (C3.1.5) using just 2–3 neurons and short distances, withdrawal takes ~30 ms instead of waiting ~200 ms for cortical processing.", "神経は感覚線維と運動線維の両方を束ねています (C3.1.8)。脊髄付近で分かれ、感覚線維は背根から入り、運動線維は腹根から出ます。脊髄が統合中枢 (C3.1.5) として少数のシナプスで処理するため、大脳皮質の処理 (約200 ms) を待たずに約30 msで反射が起きます。", "神經是由感覺和運動神經纖維組成的神經束 (C3.1.8)。接近脊髓時分開：感覺纖維由背根進入（細胞體在背根神經節），運動纖維由腹根離開。由於脊髓作為整合中樞 (C3.1.5) 僅經少量突觸即完成反射，約 30 ms 便可抽手，無需等待大腦皮層約 200 ms 的處理。", "신경은 감각 신경 섬유와 운동 신경 섬유를 함께 묶은 다발이다(C3.1.8). 척수 근처에서 나뉘어 감각 섬유는 등쪽으로 들어가고 운동 섬유는 배쪽으로 나온다. 척수가 통합 중추(C3.1.5)로 작동해 적은 수의 시냅스만 거치므로, 대뇌 겉질 처리(~200 ms)를 기다리지 않고 약 30 ms 만에 회피한다."),
    ref0: L("Syllabus C3.1.5, C3.1.6, C3.1.8, C3.1.9 (SL)", "シラバス C3.1.5, C3.1.6, C3.1.8, C3.1.9 (SL)", "課程大綱 C3.1.5, C3.1.6, C3.1.8, C3.1.9 (SL)", "교육과정 C3.1.5, C3.1.6, C3.1.8, C3.1.9 (SL)"),

    // ---- Tab 1: Heart Rate & Ventilation Negative Feedback (C3.1.14–C3.1.15) ----
    aria1: L("Negative feedback dashboard linking muscles, chemoreceptors, baroreceptors, medulla oblongata, heart SA node and lungs", "筋肉、化学受容器、圧受容器、延髄、心臓の洞房結節、肺を結ぶ負のフィードバック調節図", "連接肌肉、化學感受器、壓力感受器、延髓、心臟竇房結及肺部的負反饋調節儀表板圖", "근육, 화학 수용기, 압력 수용기, 연수, 심장 동방 결절 및 폐를 연결하는 음성 피드백 조절 그림"),
    actLbl: L("Muscle / activity intensity", "筋肉の活動強度", "肌肉 / 活動強度", "근육 / 활동 강도"),
    pRest: L("Rest", "安静", "靜止", "휴식"),
    pJog: L("Moderate jog", "軽いジョギング", "中度慢跑", "중간 조깅"),
    pSprint: L("Sprint", "全力疾走", "衝刺", "전력 질주"),
    pHighBp: L("High BP surge", "高血圧テスト", "模擬高血壓", "고혈압 자극"),
    medullaSvg: L("Medulla oblongata", "延髄 (medulla)", "延髓", "연수 (medulla)"),
    cardiacCtr: L("Cardiac centre", "心臓中枢", "心臟中樞", "심장 중추"),
    breathCtr: L("Breathing centre", "呼吸中枢", "呼吸中樞", "호흡 중추"),
    baroSvg: L("Baroreceptors", "圧受容器", "壓力感受器", "압력 수용기"),
    chemoSvg: L("Chemoreceptors", "化学受容器", "化學感受器", "화학 수용기"),
    aortaSvg: L("Aorta / Carotid", "大動脈・頸動脈", "主動脈 / 頸動脈", "대동맥 / 경동맥"),
    sympSvg: L("Sympathetic", "交感神経", "交感神經", "교감 신경"),
    vagusSvg: L("Vagus", "迷走神経", "迷走神經", "미주 신경"),
    saSvg: L("SA node", "洞房結節", "竇房結", "동방 결절"),
    phrenicSvg: L("Motor nerves", "運動神経", "運動神經", "운동 신경"),
    lungsSvg: L("Diaphragm & lungs", "横隔膜と肺", "橫膈膜與肺", "가로막과 폐"),
    muscleSvg: L("Skeletal muscles", "骨格筋", "骨骼肌", "골격근"),
    fbSvg: L("Negative feedback: CO₂ ↓, O₂ & BP restored", "負のフィードバック: CO₂↓・O₂と血圧回復", "負反饋：CO₂ ↓，恢復 O₂ 與血壓", "음성 피드백: CO₂ ↓, O₂·혈압 회복"),
    k1Co2: L("Blood CO₂ / pH", "血中 CO₂ / pH", "血液 CO₂ / pH", "혈중 CO₂ / pH"),
    k1Bp: L("Arterial pressure", "動脈血圧", "動脈血壓", "동맥 혈압"),
    k1Hr: L("Heart rate (SA node)", "心拍数 (洞房結節)", "心率 (竇房結)", "심박수 (동방 결절)"),
    k1Vent: L("Ventilation (rate · depth)", "換気 (回数・深さ)", "通氣 (速率・深度)", "환기 (속도 · 깊이)"),
    vagusDom: L("Vagus ↑", "迷走神経優位", "迷走神經主導", "미주 신경 우세"),
    sympDom: L("Sympathetic ↑", "交感神経優位", "交感神經主導", "교감 신경 우세"),
    leg1Sens: L("Sensory input (chemo/baroreceptors)", "感覚入力 (化学・圧受容器)", "感覺輸入 (化學 / 壓力感受器)", "감각 입력 (화학/압력 수용기)"),
    leg1Symp: L("Cardiac accelerator nerve (sympathetic)", "心臓促進神経 (交感神経)", "心加速神經 (交感神經)", "심장 촉진 신경 (교감 신경)"),
    leg1Para: L("Vagus nerve (parasympathetic)", "迷走神経 (副交感神経)", "迷走神經 (副交感神經)", "미주 신경 (부교감 신경)"),
    leg1Resp: L("Phrenic / intercostal nerves (ventilation)", "横隔・肋間神経 (換気)", "膈神經 / 肋間神經 (通氣)", "가로막 / 갈비사이 신경 (환기)"),
    m1Rest: L("<b>Rest:</b> Low muscle respiration keeps blood CO₂ (~40 mmHg) and pH (~7.40) stable. Parasympathetic <b>vagus nerve</b> tone keeps the <b>SA node</b> slow (~68 bpm); quiet breathing maintains resting O₂/CO₂.", "<b>安静:</b> 細胞呼吸が少なく血中CO₂とpH (7.40) は安定しています。副交感神経の<b>迷走神経 (vagus nerve)</b> が<b>洞房結節 (SA node)</b> を抑え、安静な換気が保たれます。", "<b>靜止：</b>肌肉呼吸率低，血液 CO₂ 與 pH (7.40) 穩定。副交感<b>迷走神經 (vagus nerve)</b> 抑制<b>竇房結 (SA node)</b> 令心率平緩，平靜呼吸維持氣體交換。", "<b>휴식:</b> 근육 호흡이 낮아 혈중 CO₂와 pH(7.40)가 안정적이다. 부교감 <b>미주 신경(vagus nerve)</b>이 <b>동방 결절(SA node)</b>을 느리게 유지하고, 안정 호흡이 기체 교환을 유지한다."),
    m1Jog: L("<b>Moderate jog:</b> Faster cell respiration adds CO₂ → H⁺ rises (pH drops). <b>Chemoreceptors</b> detect this and alert the <b>medulla oblongata</b> (while baroreceptors monitor arterial pressure): <b>sympathetic</b> accelerator drive raises SA node rate, and diaphragm/intercostal nerves increase ventilation rate and depth.", "<b>軽いジョギング:</b> 細胞呼吸が増えCO₂↑・H⁺↑ (pH低下)。大動脈・頸動脈の<b>化学受容器</b>がこれを感知して<b>延髄</b>へ伝え（圧受容器は血圧を監視）、<b>交感神経</b>が洞房結節を速め、横隔膜と肋間筋が換気を増やします。", "<b>中度慢跑：</b>細胞呼吸加快釋出 CO₂，H⁺ 上升（pH 下降）。<b>化學感受器</b>偵測到此變化並通知<b>延髓 (medulla oblongata)</b>（同時壓力感受器監測動脈血壓）：<b>交感神經</b>加快竇房結跳動，運動神經增強橫膈膜與肋間肌的通氣速率及深度。", "<b>중간 조깅:</b> 세포 호흡이 빨라져 CO₂가 늘고 pH가 낮아진다. <b>화학 수용기</b>가 이를 감지해 <b>연수(medulla oblongata)</b>에 신호를 보내면(압력 수용기는 동맥 혈압을 감시), <b>교감 신경</b>이 동방 결절 박동을 높이고 가로막과 갈비사이근의 환기 속도와 깊이가 증가한다."),
    m1Sprint: L("<b>Sprint:</b> High CO₂ &amp; H⁺ sharply lower blood pH. Strong <b>chemoreceptor</b> input drives maximal <b>sympathetic cardiac accelerator</b> output to the <b>SA node</b> (vagus suppressed) and deep, rapid ventilation to blow off CO₂ and supply O₂ (<b>negative feedback</b>).", "<b>全力疾走:</b> 大量のCO₂とH⁺でpHが大きく低下。<b>化学受容器</b>の強い信号で<b>延髄</b>が<b>交感神経</b>を最大限に働かせて心拍数を上げ、深く速い換気でCO₂を排出しO₂を補います（<b>負のフィードバック</b>）。", "<b>衝刺：</b>大量 CO₂ 與 H⁺ 令血液 pH 顯著下降。<b>化學感受器</b>強烈輸入訊號至<b>延髓</b>，大幅激活<b>交感神經</b>加速<b>竇房結</b>（迷走神經受抑），並促進深快通氣以排走 CO₂ 及補充 O₂（<b>負反饋</b>）。", "<b>전력 질주:</b> 높은 CO₂와 H⁺가 혈액 pH를 크게 낮춘다. 강한 <b>화학 수용기</b> 입력이 <b>연수</b>를 통해 <b>교감 신경</b>의 <b>동방 결절</b> 자극을 최대로 높이고, 깊고 빠른 환기로 CO₂를 내보내며 O₂를 공급한다(<b>음성 피드백</b>)."),
    m1HighBp: L("<b>High arterial BP surge (baroreceptor reflex):</b> Stretched <b>baroreceptors</b> in the aorta &amp; carotid arteries fire rapidly to the <b>medulla</b>, which stimulates the parasympathetic <b>vagus nerve</b> to slow the <b>SA node</b> (~52 bpm) and lower blood pressure. Blood CO₂/pH stays normal, so ventilation is unchanged.", "<b>高血圧テスト (圧受容器反射):</b> 大動脈と頸動脈の<b>圧受容器 (baroreceptor)</b> が伸びを感知して<b>延髄</b>へ送り、副交感の<b>迷走神経 (vagus nerve)</b> が<b>洞房結節</b>を遅くして血圧を戻します。CO₂/pHは正常なため換気は変わりません。", "<b>模擬高血壓（壓力感受器反射）：</b>主動脈與頸動脈壁的<b>壓力感受器 (baroreceptor)</b> 受牽張而加速向<b>延髓 (medulla)</b> 發出訊號，促使副交感<b>迷走神經 (vagus nerve)</b> 減慢<b>竇房結 (SA node)</b> 心率以降低血壓。血液 CO₂/pH 正常，故通氣不變。", "<b>고혈압 자극(압력 수용기 반사):</b> 대동맥과 경동맥의 <b>압력 수용기(baroreceptor)</b>가 혈관 확장을 감지해 <b>연수</b>로 신호를 보내면, 부교감 <b>미주 신경</b>이 <b>동방 결절</b>을 늦춰 혈압을 낮춘다. 혈중 CO₂/pH는 정상이므로 환기는 변하지 않는다."),
    ex1: L("Chemoreceptors (CO₂/pH) & baroreceptors (BP) → medulla oblongata → sympathetic cardiac accelerator nerve (HR ↑) vs vagus nerve (HR ↓) at SA node, plus phrenic/intercostal nerves increasing ventilation rate & depth.", "化学受容器 (CO₂/pH) と圧受容器 (血圧) → 延髄 → 交感神経 (心拍↑) 対 迷走神経 (心拍↓) が洞房結節に作用し、呼吸中枢が横隔膜・肋間筋の換気回数と深さを高める。", "化學感受器 (CO₂/pH) 與壓力感受器 (血壓) → 延髓 (medulla oblongata) → 交感神經 (心率↑) 與迷走神經 (心率↓) 調控竇房結 (SA node)，同時腦幹經運動神經增加橫膈膜與肋間肌的通氣速率及深度。", "화학 수용기(CO₂/pH)와 압력 수용기(혈압) → 연수 → 교감 신경(심박↑) 대 미주 신경(심박↓)이 동방 결절을 조절하고, 호흡 중추가 가로막과 갈비사이근의 환기 속도와 깊이를 높인다."),
    md1: L("Dissolved CO₂ reacts with water (CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻), lowering blood pH. Chemoreceptors in the aorta, carotid arteries and medulla detect this pH drop and trigger faster, deeper ventilation plus higher cardiac output — removing CO₂ so pH returns toward 7.40 (negative feedback).", "血中のCO₂は水と反応してH⁺を生じ、pHを下げます。大動脈・頸動脈と延髄の化学受容器がこのpH低下を感知し、換気と心拍出量を増やしてCO₂を排出することで、pHを7.40へ戻します（負のフィードバック）。", "血液中的 CO₂ 與水反應生成碳酸並解離出 H⁺，降低血液 pH。主動脈、頸動脈及延髓的化學感受器偵測到 pH 下降，便透過加快加深通氣及提高心率來排出 CO₂，使 pH 回升至 7.40（負反饋調節）。", "혈액 속 CO₂는 물과 반응하여 H⁺를 만들고 pH를 낮춘다. 대동맥·경동맥과 연수의 화학 수용기가 이 pH 감소를 감지해 환기와 심박출량을 높여 CO₂를 배출함으로써 pH를 7.40 쪽으로 되돌린다(음성 피드백)."),
    ref1: L("Syllabus C3.1.14, C3.1.15 (SL)", "シラバス C3.1.14, C3.1.15 (SL)", "課程大綱 C3.1.14, C3.1.15 (SL)", "교육과정 C3.1.14, C3.1.15 (SL)"),

    // ---- Tab 2: Positive Phototropism, PIN Efflux & Acid Growth (C3.1.17–C3.1.21, AHL) ----
    aria2: L("Seedling shoot phototropism experiment with curvature angle protractor and cellular PIN auxin efflux and acid growth inset", "芽生えの屈光性実験・屈曲角分度器とPINオーキシン排出輸送体・酸成長の拡大図", "幼苗正向光性實驗、彎曲角度量角器及細胞 PIN 生長素輸出與酸生長放大圖", "새싹 굴광성 실험, 굽힘 각도 측정기 및 세포 내 PIN 옥신 유출·산 생장 확대 그림"),
    expLeft: L("Light Left", "左から光", "左側光照", "왼쪽 빛"),
    expOver: L("Light Overhead", "真上から光", "頂部光照", "위쪽 빛"),
    expRight: L("Light Right", "右から光", "右側光照", "오른쪽 빛"),
    expCover: L("Tip Covered", "先端を遮光", "遮蓋莖頂", "끝 덮기"),
    expMica: L("Mica Barrier (Shaded Side)", "陰側に雲母板", "背光側雲母片", "그늘 쪽 운모판"),
    tipPinSvg: L("Shoot tip: PIN efflux", "茎頂: PIN輸送体", "莖頂：PIN 輸出載體", "줄기 끝: PIN 유출"),
    acidSvg: L("Acid growth", "酸成長", "酸生長", "산 생장"),
    litTag: L("Lit", "光側", "向光", "빛"),
    shadeTag: L("Shade", "陰側", "背光", "그늘"),
    evenTag: L("Even", "均等", "均勻", "균등"),
    pinTag: L("PIN", "PIN", "PIN", "PIN"),
    auxinTag: L("Auxin", "オーキシン", "生長素", "옥신"),
    pumpTag: L("H⁺ pump", "H⁺ポンプ", "質子泵", "H⁺ 펌프"),
    turgorTag: L("Turgor", "膨圧", "膨壓", "팽압"),
    micaTag: L("Mica", "雲母", "雲母", "운모"),
    capTag: L("Cap", "遮光帽", "遮光罩", "덮개"),
    k2Angle: L("Curvature angle", "屈曲角", "彎曲角度", "굽힘 각도"),
    k2Pin: L("PIN position", "PINの配置", "PIN 分布位置", "PIN 위치"),
    k2Ph: L("Shaded wall pH", "陰側細胞壁 pH", "背光側細胞壁 pH", "그늘 쪽 세포벽 pH"),
    k2Growth: L("Cell elongation", "細胞の伸長比", "細胞伸長比較", "세포 신장 비교"),
    v2Left: L("42° left", "左へ 42°", "向左 42°", "왼쪽 42°"),
    v2Right: L("42° right", "右へ 42°", "向右 42°", "오른쪽 42°"),
    v2Zero: L("0° (straight)", "0° (直立)", "0° (直立)", "0° (곧게 자람)"),
    v2Blocked: L("0° (blocked)", "0° (遮断)", "0° (受阻)", "0° (차단됨)"),
    pinRight: L("Shaded wall (right)", "陰側 (右側) 膜", "背光側 (右壁)", "그늘진 막 (오른쪽)"),
    pinLeft: L("Shaded wall (left)", "陰側 (左側) 膜", "背光側 (左壁)", "그늘진 막 (왼쪽)"),
    pinBasal: L("Basal wall (even)", "基部側 (均等)", "基部膜 (均勻)", "바닥 막 (균등)"),
    grAsym: L("Shaded 1.6× Lit", "陰側 1.6× 光側", "背光側 1.6× 向光側", "그늘 쪽 1.6× 빛 쪽"),
    grEven: L("1.0× (equal)", "1.0× (均等)", "1.0× (均等)", "1.0× (균등)"),
    leg2Aux: L("Auxin (phytohormone)", "オーキシン (植物ホルモン)", "生長素 (植物激素)", "옥신 (식물 호르몬)"),
    leg2Pin: L("PIN auxin efflux carrier", "PINオーキシン排出輸送体", "PIN 生長素輸出載體", "PIN 옥신 유출 수송체"),
    leg2Pump: L("H⁺ proton pump & H⁺", "プロトンポンプ (H⁺ポンプ) と H⁺", "質子泵 (H⁺ proton pump) 與 H⁺", "양성자 펌프(H⁺) 및 H⁺"),
    leg2Turgor: L("Turgor pressure elongation", "膨圧 (turgor) による細胞伸長", "膨壓 (turgor) 推動細胞伸長", "팽압(turgor)에 의한 세포 신장"),
    m2: {
      left: L("<b>Light from Left (positive phototropism):</b> Light sensed at the shoot tip repositions <b>PIN efflux carriers</b> to the shaded (right) side. Auxin accumulates on the right, activating <b>H⁺ proton pumps</b> to acidify the cell wall (pH 4.8), loosening cellulose cross-links so <b>turgor pressure</b> elongates right cells faster and bends the shoot <b>42° left</b> toward light.", "<b>左からの光 (正の光屈性):</b> 茎頂が光を感知し、<b>PIN排出輸送体</b>が陰側 (右) へ再配置されます。右側にオーキシンが集まって<b>H⁺ポンプ (プロトンポンプ)</b> を活性化し、細胞壁を酸性化 (pH 4.8) してセルロース架橋を緩め、<b>膨圧</b>で右側がより伸びて左へ<b>42°</b>曲がります。", "<b>左側光照（正向光性 positive phototropism）：</b>莖頂感應單側光，使 <b>PIN 生長素輸出載體</b>重新分佈到背光側（右）。<b>生長素 (auxin)</b> 在右側積聚，激活<b>質子泵 (H⁺ proton pumps)</b> 把 H⁺ 泵入細胞壁降低 pH (4.8)，鬆弛纖維素交聯，讓<b>膨壓</b>推動右側細胞較快伸長，嫩芽向左彎曲 <b>42°</b>。", "<b>왼쪽 빛(양성 굴광성):</b> 줄기 끝이 빛을 감지하면 <b>PIN 유출 수송체</b>가 그늘진 쪽(오른쪽)으로 재배치된다. 오른쪽에 옥신이 모여 <b>양성자 펌프(H⁺ pump)</b>를 활성화하고, 세포벽 pH가 낮아져(pH 4.8) 셀룰로스 교차 연결이 느슨해지며 <b>팽압</b>으로 오른쪽 세포가 더 길어져 <b>42° 왼쪽</b>으로 굽는다."),
      overhead: L("<b>Light Overhead:</b> Uniform light keeps <b>PIN efflux carriers</b> at the basal ends of tip cells. Auxin distributes equally down both sides, producing equal proton-pump activity and equal turgor-driven elongation: curvature stays <b>0°</b>.", "<b>真上からの光:</b> 均等な光により<b>PIN輸送体</b>は細胞基部側に保たれ、オーキシンが両側へ均等に運ばれます。左右が同じだけ伸びるため屈曲角は<b>0°</b>です。", "<b>頂部光照：</b>均勻光照使 <b>PIN 輸出載體</b>維持在細胞基部，生長素均勻向下分佈到兩側，細胞壁酸化與膨壓伸長相同，彎曲角度為 <b>0°</b>。", "<b>위쪽 빛:</b> 고른 빛으로 인해 <b>PIN 유출 수송체</b>가 세포 아래쪽 막에 대칭으로 유지된다. 옥신이 양쪽에 고르게 내려가 양쪽 세포가 똑같이 길어지므로 굽힘 각도는 <b>0°</b>이다."),
      right: L("<b>Light from Right:</b> The shoot tip detects right-side light and moves <b>PIN efflux carriers</b> laterally to the shaded (left) wall. Auxin builds up on the left side, lowering wall pH (4.8) via proton pumps so left cells elongate more and the shoot bends <b>42° right</b>.", "<b>右からの光:</b> 右側の光を茎頂が感知し、<b>PIN輸送体</b>が陰側 (左) へ移動します。左側にオーキシンがたまり、H⁺ポンプで細胞壁が酸性化して左側がよく伸び、右へ<b>42°</b>曲がります。", "<b>右側光照：</b>莖頂感應右側光源，把 <b>PIN 輸出載體</b>移向背光側（左）。生長素在左側積聚，經質子泵酸化細胞壁 (pH 4.8)，使左側細胞伸長較多，嫩芽向右彎曲 <b>42°</b>。", "<b>오른쪽 빛:</b> 줄기 끝이 오른쪽 빛을 감지해 <b>PIN 유출 수송체</b>를 그늘진 쪽(왼쪽)으로 옮긴다. 왼쪽에 옥신이 쌓여 양성자 펌프로 세포벽 pH가 낮아지므로 왼쪽 세포가 더 길어져 <b>42° 오른쪽</b>으로 굽는다."),
      covered: L("<b>Tip Covered:</b> Although light shines from the left, the opaque cap blocks light perception at the <b>shoot tip</b> (C3.1.18). PIN carriers remain basal and auxin flows evenly down both sides, so no differential growth occurs (<b>0°</b>).", "<b>先端を遮光:</b> 左から光が当たっても、遮光帽で<b>茎頂</b>が光を感知できません (C3.1.18)。PIN輸送体は基部側にとどまりオーキシンは均等に分布するため、曲がりません (<b>0°</b>)。", "<b>遮蓋莖頂：</b>雖然左側有光，但遮光罩阻擋了<b>莖頂</b>感應光線 (C3.1.18)。PIN 輸出載體維持基部分佈，生長素均勻流向兩側，沒有差異生長 (<b>0°</b>)。", "<b>끝 덮기:</b> 왼쪽에서 빛이 비치지만 불투명 덮개가 <b>줄기 끝</b>의 빛 감지를 막는다(C3.1.18). PIN 수송체가 아래쪽에 머물고 옥신이 양쪽에 고르게 흘러 굽지 않는다(<b>0°</b>)."),
      mica: L("<b>Mica Barrier on Shaded Side:</b> The uncovered tip senses left light and exports auxin laterally to the shaded (right) side, <b>but</b> the impermeable mica sheet blocks downward auxin transport into the right elongation zone. Without auxin reaching the shaded cells below, proton pumps stay basal and curvature is <b>0°</b>.", "<b>陰側に雲母板:</b> 茎頂は光を感知してオーキシンを陰側 (右) へ運びますが、不透過性の雲母板が下の伸長帯への移動を遮断します。陰側の細胞にオーキシンが届かず、屈曲は<b>0°</b>になります。", "<b>背光側插入雲母片：</b>未遮蓋的莖頂感應左側光並把生長素橫向輸出到背光側（右），<b>但</b>不透水的雲母片阻斷生長素向下運送到右側伸長區。生長素無法到達下方背光細胞，彎曲角度為 <b>0°</b>。", "<b>그늘 쪽 운모판:</b> 덮이지 않은 줄기 끝이 왼쪽 빛을 감지해 옥신을 그늘진 쪽(오른쪽)으로 내보내지만, 불투과성 운모판이 아래 신장대로 내려가는 옥신 수송을 가로막는다. 아래쪽 그늘 세포에 옥신이 닿지 못해 굽힘은 <b>0°</b>이다.")
    },
    ex2: L("Positive phototropism: shoot tip detects unilateral light → polar PIN auxin efflux carriers move auxin to the shaded side → auxin activates H⁺ proton pumps → lower cell wall pH loosens cellulose cross-links → turgor pressure elongates shaded cells faster.", "正の光屈性: 茎頂が片側の光を感知 → PIN排出輸送体が陰側へオーキシンを運ぶ → H⁺ポンプ活性化で細胞壁のpHが低下 → セルロース架橋が緩み膨圧で陰側の細胞がより伸びる。", "正向光性 (positive phototropism)：莖頂感應單側光 → 極性 PIN 輸出載體把生長素 (auxin) 運向背光側 → 刺激質子泵 (H⁺ proton pumps) 酸化細胞壁 → 鬆弛纖維素交聯，膨壓令背光側細胞伸長更快。", "양성 굴광성: 줄기 끝이 한쪽 빛을 감지 → 극성 PIN 유출 수송체가 옥신을 그늘진 쪽으로 이동 → 옥신이 H⁺ 양성자 펌프를 활성화 → 낮아진 세포벽 pH가 셀룰로스 연결을 느슨하게 함 → 팽압이 그늘진 쪽 세포를 더 길게 신장시킨다."),
    md2: L("Auxin is a phytohormone (C3.1.19) that enters plant cells by diffusion, but can only exit via polar PIN efflux carriers (C3.1.20). Because PIN proteins reposition to the shaded membrane under unilateral light, a concentration gradient forms. In the elongation zone below the tip, proton pumps acidify the cell wall (apoplast), weakening links between cellulose microfibrils so water uptake and turgor pressure stretch the shaded side more than the lit side (C3.1.21).", "オーキシンは植物ホルモン (C3.1.19) で、拡散で細胞内に入りますが、細胞外へは極性のあるPIN排出輸送体 (C3.1.20) からのみ出ます。陰側へ集まったオーキシンがプロトンポンプを刺激して細胞壁を酸性化し、セルロース微繊維間の結合を緩めることで、膨圧による伸長が進みます (C3.1.21)。", "生長素是植物激素 (phytohormone，C3.1.19)，可自由擴散進入植物細胞，但只能經極性 PIN 生長素輸出載體離開 (C3.1.20)。在莖頂下方的伸長區，生長素刺激質子泵分泌 H⁺ 進入細胞壁，酸化並鬆弛纖維素交聯，使吸水產生的膨壓令背光側伸長多於向光側 (C3.1.21)。", "옥신은 식물 호르몬(C3.1.19)으로 확산으로 세포에 들어가지만 극성 PIN 유출 수송체를 통해서만 나갈 수 있다(C3.1.20). 줄기 끝 아래 신장대에서 옥신이 양성자 펌프를 자극해 세포벽을 산성화하면 셀룰로스 결합이 느슨해져 팽압으로 그늘진 쪽 세포가 더 많이 길어진다(C3.1.21)."),
    ref2: L("Syllabus C3.1.17–C3.1.21 (AHL)", "シラバス C3.1.17–C3.1.21 (AHL)", "課程大綱 C3.1.17–C3.1.21 (AHL)", "교육과정 C3.1.17–C3.1.21 (AHL)")
  };

  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function f1(x) { return Math.round(x * 10) / 10; }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function ss(u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function isReduced() {
    try {
      return typeof window !== "undefined" && typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) { return false; }
  }
  function samplePoly(pts, u) {
    u = clamp(u, 0, 1);
    var lens = [], tot = 0, i;
    for (i = 0; i < pts.length - 1; i++) {
      var dx = pts[i + 1][0] - pts[i][0], dy = pts[i + 1][1] - pts[i][1];
      var d = Math.sqrt(dx * dx + dy * dy);
      lens.push(d); tot += d;
    }
    if (!tot) return pts[0];
    var target = u * tot, acc = 0;
    for (i = 0; i < lens.length; i++) {
      if (acc + lens[i] >= target || i === lens.length - 1) {
        var frac = lens[i] ? (target - acc) / lens[i] : 0;
        return [lerp(pts[i][0], pts[i + 1][0], frac), lerp(pts[i][1], pts[i + 1][1], frac)];
      }
      acc += lens[i];
    }
    return pts[pts.length - 1];
  }
  function polyPath(pts) {
    return pts.map(function (p, i) { return (i ? "L" : "M") + f1(p[0]) + " " + f1(p[1]); }).join(" ");
  }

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

  function elMake(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function mount(el, ctx) {
    injectCss();
    if (el.classList) el.classList.add("w-body-integration");
    else if (String(el.className || "").indexOf("w-body-integration") < 0) {
      el.className = (el.className ? el.className + " " : "") + "w-body-integration";
    }

    var t = (ctx && typeof ctx.t === "function")
      ? ctx.t
      : function (o) {
          if (o == null) return "";
          if (typeof o === "string") return o;
          var lang = (ctx && ctx.lang) || "en";
          return o[lang] || o.en || "";
        };

    var opt = (ctx && ctx.options) || {};
    var tab = (typeof opt.tab === "number" && opt.tab >= 0 && opt.tab <= 2) ? Math.floor(opt.tab) : 0;

    var noMotion = isReduced();
    var vis = true, dead = false, raf = 0, lastTs = 0, io = null;
    var clock = 0;

    // ---- Tab 0 state (Pain reflex arc) ----
    // step 0: ready, 1: receptor, 2: sensory, 3: interneuron, 4: motor, 5: effector (~30 ms), 6: cortex (~200 ms)
    var t0Step = 0;
    var t0Playing = false;
    var t0Prog = 0; // 0..1 when animating full stimulus

    // ---- Tab 1 state (Heart & ventilation negative feedback) ----
    var t1Intensity = 0; // 0..100
    var t1HighBp = false;
    var t1Playing = !noMotion;

    // ---- Tab 2 state (Phototropism AHL) ----
    var EXP_IDS = ["left", "overhead", "right", "covered", "mica"];
    var t2Exp = "left";
    var t2Angle = -42;
    var t2Target = -42;
    var t2Playing = !noMotion;

    el.innerHTML = "";
    var wl = elMake("div", "wl");
    el.appendChild(wl);

    // Tabs bar
    var tablist = elMake("div", "wl-tabs");
    tablist.setAttribute("role", "tablist");
    wl.appendChild(tablist);

    var stage = elMake("div", "wl-stage");
    wl.appendChild(stage);
    var panel = elMake("div", "wl-panel");
    wl.appendChild(panel);

    var tabDefs = [
      { label: t(T.tab0), ahl: false },
      { label: t(T.tab1), ahl: false },
      { label: t(T.tab2), ahl: true }
    ];
    var tabBtns = tabDefs.map(function (td, idx) {
      var b = elMake("button", null);
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("data-tab", String(idx));
      b.setAttribute("aria-selected", idx === tab ? "true" : "false");
      b.setAttribute("tabindex", idx === tab ? "0" : "-1");
      var sp = elMake("span", null);
      sp.textContent = td.label;
      b.appendChild(sp);
      if (td.ahl) {
        var badge = elMake("span", "bi-ahl");
        badge.textContent = t(T.ahl);
        b.appendChild(badge);
      }
      b.addEventListener("click", function () { setTab(idx); });
      tablist.appendChild(b);
      return b;
    });

    function onTabKeyDown(e) {
      var k = e && e.key;
      var next = -1;
      if (k === "ArrowRight") next = (tab + 1) % 3;
      else if (k === "ArrowLeft") next = (tab + 2) % 3;
      else if (k === "Home") next = 0;
      else if (k === "End") next = 2;
      if (next >= 0) {
        if (e.preventDefault) e.preventDefault();
        setTab(next);
        if (tabBtns[next] && typeof tabBtns[next].focus === "function") tabBtns[next].focus();
      }
    }
    tablist.addEventListener("keydown", onTabKeyDown);

    var E = {};

    function expTargetAngle(exp) {
      if (exp === "left") return -42;
      if (exp === "right") return 42;
      return 0;
    }

    function stopRaf() {
      if (raf && typeof cancelAnimationFrame === "function") cancelAnimationFrame(raf);
      raf = 0;
    }

    function needsRaf() {
      if (dead || !vis || noMotion) return false;
      if (tab === 0) return t0Playing;
      if (tab === 1) return t1Playing;
      if (tab === 2) return t2Playing || Math.abs(t2Angle - t2Target) > 0.4;
      return false;
    }

    function kick() {
      if (!raf && needsRaf() && typeof requestAnimationFrame === "function") {
        lastTs = 0;
        raf = requestAnimationFrame(frame);
      }
    }

    // ---------------- TAB 0: Pain Reflex Arc ----------------
    function stepFromProg(p) {
      if (p <= 0.01) return 0;
      if (p < 0.14) return 1;
      if (p < 0.30) return 2;
      if (p < 0.43) return 3;
      if (p < 0.57) return 4;
      if (p < 0.88) return 5;
      return 6;
    }

    function triggerReflex() {
      if (noMotion || typeof requestAnimationFrame !== "function") {
        t0Playing = false;
        t0Prog = 1;
        t0Step = 5; // Show rapid withdrawal (~30 ms) clearly, with step 6 available or highlighted
        drawTab0();
        return;
      }
      t0Prog = 0.02;
      t0Step = 1;
      t0Playing = true;
      drawTab0();
      kick();
    }

    function setT0Step(s) {
      t0Playing = false;
      stopRaf();
      t0Step = clamp(s, 0, 6);
      t0Prog = [0, 0.08, 0.22, 0.36, 0.50, 0.65, 1.0][t0Step];
      drawTab0();
    }

    function drawTab0() {
      if (dead || tab !== 0 || !E.svg) return;
      var p = t0Playing ? t0Prog : [0, 0.08, 0.22, 0.36, 0.50, 0.65, 1.0][t0Step];
      var step = t0Playing ? stepFromProg(p) : t0Step;

      // Skin withdrawal & muscle contraction at step >= 5 (or p >= 0.57)
      var withdrawn = step >= 5;
      var contr = t0Playing ? (p >= 0.55 ? ss((p - 0.55) / 0.12) : 0) : (withdrawn ? 1 : 0);
      var dy = -18 * contr;
      var pinPoke = (step === 1) ? 1 : 0;

      // Coordinates
      var sensPts = [[86, 86 + dy], [148, 86 + dy], [224, 118], [286, 150], [352, 184]];
      var interPts = [[358, 190], [372, 220], [358, 250]];
      var motorPts = [[352, 258], [282, 276], [220, 278], [158, 276]];
      var brainPts = [[360, 184], [398, 148], [418, 106], [422, 70]];

      // Reflex impulse dot position along steps 1..5 (finishes at p ~ 0.60)
      var dotPos = null;
      var dotColor = "var(--warn)";
      if (t0Playing) {
        if (p < 0.14) { dotPos = [86, 86 + dy]; dotColor = "var(--bad)"; }
        else if (p < 0.30) { dotPos = samplePoly(sensPts, (p - 0.14) / 0.16); dotColor = "var(--accent)"; }
        else if (p < 0.43) { dotPos = samplePoly(interPts, (p - 0.30) / 0.13); dotColor = "var(--ahl)"; }
        else if (p < 0.57) { dotPos = samplePoly(motorPts, (p - 0.43) / 0.14); dotColor = "var(--theme-c)"; }
        else if (p < 0.68) { dotPos = [158, 276]; dotColor = "var(--good)"; }
      } else if (step > 0 && step <= 5) {
        if (step === 1) { dotPos = [86, 86 + dy]; dotColor = "var(--bad)"; }
        else if (step === 2) { dotPos = samplePoly(sensPts, 0.55); dotColor = "var(--accent)"; }
        else if (step === 3) { dotPos = samplePoly(interPts, 0.5); dotColor = "var(--ahl)"; }
        else if (step === 4) { dotPos = samplePoly(motorPts, 0.55); dotColor = "var(--theme-c)"; }
        else if (step === 5) { dotPos = [158, 276]; dotColor = "var(--good)"; }
      }

      // Slower ascending brain signal starts after interneuron (p >= 0.35), arrives at p >= 0.90
      var brainDot = null;
      if (t0Playing && p >= 0.35) {
        brainDot = samplePoly(brainPts, clamp((p - 0.35) / 0.55, 0, 1));
      } else if (!t0Playing && step >= 5) {
        brainDot = samplePoly(brainPts, step === 5 ? 0.35 : 1.0);
      }

      var halo = "paint-order:stroke;stroke:var(--surface);stroke-width:5px;stroke-linejoin:round;";
      var s = "";

      // ---- Cerebral cortex (top right) ----
      var brainLit = step === 6 || (t0Playing && p >= 0.88);
      s += '<g class="bi-hit" data-step="6">';
      s += '<path d="M352 64 C352 34, 378 24, 412 24 C452 24, 488 36, 488 60 C488 76, 474 84, 454 84 L374 84 C360 84, 352 76, 352 64 Z" fill="' + (brainLit ? "var(--bad-soft)" : "var(--surface-2)") + '" stroke="' + (brainLit ? "var(--bad)" : "var(--ink-2)") + '" stroke-width="' + (brainLit ? "3" : "2") + '"/>';
      s += '<path d="M380 42 Q404 34 426 44 M400 58 Q432 50 458 60 M372 64 Q388 72 406 64" fill="none" stroke="var(--line-strong)" stroke-width="1.8" stroke-linecap="round"/>';
      s += '<text x="420" y="18" text-anchor="middle" font-size="18.5" font-weight="700">' + esc(t(T.cortex)) + '</text>';
      if (brainLit) {
        s += '<text x="420" y="102" text-anchor="middle" font-size="18" font-weight="700" style="fill:var(--bad);' + halo + '">' + esc(t(T.painAwareSvg)) + '</text>';
      }
      s += '</g>';

      // ---- Spinal cord cross-section ----
      s += '<g class="bi-hit" data-step="3">';
      // Dorsal root & ventral root nerve sleeves
      s += '<path d="M224 118 L286 150 L352 184" fill="none" stroke="var(--surface-2)" stroke-width="18" stroke-linecap="round"/>';
      s += '<path d="M224 118 L286 150 L352 184" fill="none" stroke="var(--line-strong)" stroke-width="2" stroke-dasharray="0" opacity="0.4"/>';
      s += '<path d="M352 258 L282 276 L220 278" fill="none" stroke="var(--surface-2)" stroke-width="18" stroke-linecap="round"/>';
      // White matter oval
      s += '<ellipse cx="392" cy="220" rx="98" ry="74" fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="2.5"/>';
      // Grey matter butterfly
      s += '<path d="M392 204 C378 204,368 174,352 168 C338 164,330 176,338 194 C346 210,348 220,342 238 C334 256,336 274,354 274 C370 274,378 238,392 238 C406 238,414 274,430 274 C448 274,450 256,442 238 C436 220,438 210,446 194 C454 176,446 164,432 168 C416 174,406 204,392 204 Z" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2"/>';
      s += '<circle cx="392" cy="221" r="3" fill="var(--surface)" stroke="var(--warn)" stroke-width="1.5"/>';
      // Dorsal root ganglion bulge
      s += '<circle cx="286" cy="150" r="14" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="2"/>';
      // Spinal cord labels
      s += '<text x="266" y="124" text-anchor="middle" font-size="18" font-weight="700" style="' + halo + '">' + esc(t(T.dorsalRoot)) + '</text>';
      s += '<text x="264" y="306" text-anchor="middle" font-size="18" font-weight="700" style="' + halo + '">' + esc(t(T.ventralRoot)) + '</text>';
      s += '<text x="424" y="226" text-anchor="middle" font-size="18" font-weight="700" style="fill:var(--warn)">' + esc(t(T.greyMatter)) + '</text>';
      s += '<text x="392" y="170" text-anchor="middle" font-size="18" style="fill:var(--muted);' + halo + '">' + esc(t(T.whiteMatter)) + '</text>';
      s += '<text x="398" y="318" text-anchor="middle" font-size="18.5" font-weight="700">' + esc(t(T.spinalCord)) + '</text>';
      s += '</g>';

      // ---- Ascending dashed tract to cerebral cortex ----
      s += '<path d="' + polyPath(brainPts) + '" fill="none" stroke="var(--bad)" stroke-width="3" stroke-dasharray="7 5" opacity="' + (step >= 3 ? "1" : "0.45") + '"/>';
      s += '<polygon points="422,64 416,76 428,76" fill="var(--bad)" opacity="' + (step >= 3 ? "1" : "0.45") + '"/>';

      // ---- Sensory neuron ----
      s += '<g class="bi-hit" data-step="2">';
      s += '<path d="' + polyPath(sensPts) + '" fill="none" stroke="var(--accent)" stroke-width="' + (step === 2 ? "5" : "3.5") + '" stroke-linecap="round" stroke-linejoin="round"/>';
      s += '<circle cx="286" cy="150" r="6" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>';
      s += '</g>';

      // ---- Interneuron ----
      s += '<g class="bi-hit" data-step="3">';
      s += '<path d="' + polyPath(interPts) + '" fill="none" stroke="var(--ahl)" stroke-width="' + (step === 3 ? "5" : "3.5") + '" stroke-linecap="round"/>';
      s += '<circle cx="372" cy="220" r="5.5" fill="var(--ahl)" stroke="var(--surface)" stroke-width="1.5"/>';
      s += '</g>';

      // ---- Motor neuron ----
      s += '<g class="bi-hit" data-step="4">';
      s += '<path d="' + polyPath(motorPts) + '" fill="none" stroke="var(--theme-c)" stroke-width="' + (step === 4 ? "5" : "3.5") + '" stroke-linecap="round" stroke-linejoin="round"/>';
      s += '<circle cx="352" cy="258" r="6" fill="var(--theme-c)" stroke="var(--surface)" stroke-width="1.5"/>';
      s += '</g>';

      // ---- Skin / Fingertip & Pain receptor ----
      s += '<g class="bi-hit" data-step="1">';
      s += '<rect x="42" y="' + f1(58 + dy) + '" width="136" height="50" rx="14" fill="var(--warn-soft)" stroke="var(--ink-2)" stroke-width="2.2"/>';
      // Nociceptor free nerve ending branches
      s += '<path d="M86 ' + f1(86 + dy) + ' L68 ' + f1(78 + dy) + ' M86 ' + f1(86 + dy) + ' L66 ' + f1(92 + dy) + ' M86 ' + f1(86 + dy) + ' L76 ' + f1(100 + dy) + '" stroke="var(--bad)" stroke-width="2.6" stroke-linecap="round"/>';
      s += '<circle cx="86" cy="' + f1(86 + dy) + '" r="' + (step === 1 ? "7" : "4.5") + '" fill="var(--bad)"/>';
      s += '<text x="110" y="' + f1(48 + dy) + '" text-anchor="middle" font-size="18.5" font-weight="700" style="' + halo + '">' + esc(t(T.receptorSvg)) + '</text>';
      if (withdrawn) {
        s += '<path d="M22 ' + f1(82 + dy) + ' L22 ' + f1(56 + dy) + '" stroke="var(--good)" stroke-width="3" stroke-linecap="round"/><polygon points="22,' + f1(48 + dy) + ' 16,' + f1(60 + dy) + ' 28,' + f1(60 + dy) + '" fill="var(--good)"/>';
      }
      s += '</g>';

      // ---- Pin stimulus ----
      var px = pinPoke * 6, py = -pinPoke * 4;
      s += '<g class="bi-hit" data-step="1">';
      s += '<line x1="' + (14 + px) + '" y1="' + (122 + py) + '" x2="' + (52 + px) + '" y2="' + (94 + py) + '" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round"/>';
      s += '<circle cx="' + (14 + px) + '" cy="' + (122 + py) + '" r="6" fill="var(--bad)" stroke="var(--ink)" stroke-width="1.5"/>';
      s += '<text x="30" y="144" text-anchor="middle" font-size="18" font-weight="700" style="fill:var(--bad)">' + esc(t(T.pin)) + '</text>';
      s += '</g>';

      // ---- Biceps skeletal muscle (effector) ----
      var mRx = lerp(56, 44, contr), mRy = lerp(16, 24, contr);
      s += '<g class="bi-hit" data-step="5">';
      // Link line showing muscle pulling fingertip
      s += '<line x1="114" y1="' + f1(108 + dy) + '" x2="114" y2="256" stroke="var(--line-strong)" stroke-width="2" stroke-dasharray="4 3"/>';
      // Tendons + belly
      s += '<line x1="42" y1="276" x2="188" y2="276" stroke="var(--ink-2)" stroke-width="4" stroke-linecap="round"/>';
      s += '<ellipse cx="114" cy="276" rx="' + f1(mRx) + '" ry="' + f1(mRy) + '" fill="' + (withdrawn ? "var(--good-soft)" : "var(--theme-c-soft)") + '" stroke="' + (withdrawn ? "var(--good)" : "var(--theme-c)") + '" stroke-width="2.5"/>';
      s += '<path d="M86 276 Q114 ' + f1(276 - mRy * 0.45) + ' 142 276 M86 276 Q114 ' + f1(276 + mRy * 0.45) + ' 142 276" fill="none" stroke="var(--theme-c)" stroke-width="1.5" opacity="0.7"/>';
      s += '<text x="114" y="316" text-anchor="middle" font-size="18.5" font-weight="700">' + esc(t(T.effectorSvg)) + '</text>';
      if (withdrawn) {
        s += '<text x="114" y="242" text-anchor="middle" font-size="18.5" font-weight="700" style="fill:var(--good);' + halo + '">' + esc(t(T.withdrawSvg)) + '</text>';
      }
      s += '</g>';

      // ---- Animated impulse lightning-dots ----
      if (dotPos) {
        s += '<circle cx="' + f1(dotPos[0]) + '" cy="' + f1(dotPos[1]) + '" r="13" fill="var(--warn)" opacity="0.35"/>';
        s += '<circle cx="' + f1(dotPos[0]) + '" cy="' + f1(dotPos[1]) + '" r="7" fill="' + dotColor + '" stroke="var(--surface)" stroke-width="2"/>';
        s += '<polygon points="' + f1(dotPos[0] + 1) + ',' + f1(dotPos[1] - 11) + ' ' + f1(dotPos[0] - 5) + ',' + f1(dotPos[1] + 1) + ' ' + f1(dotPos[0]) + ',' + f1(dotPos[1] + 1) + ' ' + f1(dotPos[0] - 2) + ',' + f1(dotPos[1] + 11) + ' ' + f1(dotPos[0] + 5) + ',' + f1(dotPos[1] - 1) + ' ' + f1(dotPos[0]) + ',' + f1(dotPos[1] - 1) + '" fill="var(--warn)" stroke="var(--ink)" stroke-width="0.9"/>';
      }
      if (brainDot && step < 6) {
        s += '<circle cx="' + f1(brainDot[0]) + '" cy="' + f1(brainDot[1]) + '" r="7" fill="var(--bad)" stroke="var(--surface)" stroke-width="2"/>';
      }

      // ---- Timeline bar (0 ms vs ~30 ms vs ~200 ms) ----
      var tlX0 = 32, tlX30 = 170, tlX200 = 488, tlY = 338;
      var curX = tlX0;
      if (step > 0) {
        if (step <= 5) {
          var frac5 = t0Playing ? clamp(p / 0.58, 0, 1) : (step / 5);
          curX = lerp(tlX0, tlX30, frac5);
        } else {
          curX = t0Playing ? lerp(tlX30, tlX200, clamp((p - 0.58) / 0.34, 0, 1)) : tlX200;
        }
      }
      if (t0Playing && p >= 0.58) {
        curX = lerp(tlX30, tlX200, clamp((p - 0.58) / 0.32, 0, 1));
      }
      s += '<line x1="' + tlX0 + '" y1="' + tlY + '" x2="' + tlX200 + '" y2="' + tlY + '" stroke="var(--line-strong)" stroke-width="5" stroke-linecap="round"/>';
      if (curX > tlX0) {
        var gxEnd = Math.min(curX, tlX30);
        s += '<line x1="' + tlX0 + '" y1="' + tlY + '" x2="' + f1(gxEnd) + '" y2="' + tlY + '" stroke="var(--good)" stroke-width="5" stroke-linecap="round"/>';
        if (curX > tlX30) {
          s += '<line x1="' + tlX30 + '" y1="' + tlY + '" x2="' + f1(curX) + '" y2="' + tlY + '" stroke="var(--bad)" stroke-width="5" stroke-linecap="round"/>';
        }
      }
      s += '<circle cx="' + tlX30 + '" cy="' + tlY + '" r="5" fill="var(--good)" stroke="var(--surface)" stroke-width="1.5"/>';
      s += '<circle cx="' + tlX200 + '" cy="' + tlY + '" r="5" fill="var(--bad)" stroke="var(--surface)" stroke-width="1.5"/>';
      if (step > 0) s += '<circle cx="' + f1(curX) + '" cy="' + tlY + '" r="6.5" fill="var(--warn)" stroke="var(--ink)" stroke-width="1.5"/>';
      s += '<text x="' + tlX0 + '" y="358" text-anchor="start" font-size="18" style="fill:var(--muted)">' + esc(t(T.tl0)) + '</text>';
      s += '<text x="' + tlX30 + '" y="358" text-anchor="middle" font-size="18" font-weight="700" style="fill:var(--good)">' + esc(t(T.tl30)) + '</text>';
      s += '<text x="' + tlX200 + '" y="358" text-anchor="end" font-size="18" font-weight="700" style="fill:var(--bad)">' + esc(t(T.tl200)) + '</text>';

      E.svg.innerHTML = s;

      // Update panel controls & readouts
      if (E.prevBtn) E.prevBtn.disabled = step === 0 && !t0Playing;
      if (E.nextBtn) E.nextBtn.disabled = step === 6 && !t0Playing;
      if (E.stepChip) E.stepChip.textContent = t(T.stepLbl).replace("{i}", String(step)).replace("{n}", "6");
      if (E.pills) E.pills.forEach(function (b, i) { b.setAttribute("aria-pressed", String(i + 1 === step)); });

      var msTxt = "0 ms";
      if (step === 1) msTxt = "~4 ms";
      else if (step === 2) msTxt = "~12 ms";
      else if (step === 3) msTxt = "~18 ms";
      else if (step === 4) msTxt = "~24 ms";
      else if (step === 5) msTxt = t0Playing ? (Math.round(lerp(30, 185, clamp((p - 0.58) / 0.30, 0, 1))) + " ms") : "~30 ms";
      else if (step === 6) msTxt = "~200 ms";

      if (E.statTime) E.statTime.textContent = msTxt;
      if (E.statOut) {
        var outKey = step === 0 ? T.v0Ready : (step < 5 ? T.v0Fast : (step === 5 ? T.v0Withdrawn : T.v0Conscious));
        E.statOut.textContent = t(outKey);
        E.statOut.className = "bi-stat-v " + (step === 5 ? "good" : (step === 6 ? "bad" : (step > 0 ? "acc" : "")));
      }
      if (E.msg) {
        E.msg.innerHTML = t(T.m0Steps[step]);
        E.msg.className = "bi-msg" + (step === 5 ? " good" : (step === 6 ? " warn" : ""));
      }
    }

    // ---------------- TAB 1: Heart Rate & Ventilation Negative Feedback ----------------
    function physState() {
      if (t1HighBp) {
        return {
          mode: "highBp",
          co2: 40,
          ph: "7.40",
          bp: 168,
          symp: 5,
          para: 96,
          hr: 52,
          rr: 12,
          vt: "0.50",
          act: 0
        };
      }
      var x = clamp(t1Intensity / 100, 0, 1);
      return {
        mode: x < 0.25 ? "rest" : (x < 0.72 ? "jog" : "sprint"),
        co2: Math.round(40 + 14 * x),
        ph: (7.40 - 0.16 * x).toFixed(2),
        bp: Math.round(112 + 34 * x),
        symp: Math.round(15 + 85 * x),
        para: Math.round(85 - 75 * x),
        hr: Math.round(68 + 107 * x),
        rr: Math.round(12 + 30 * x),
        vt: (0.50 + 1.80 * x).toFixed(2),
        act: x
      };
    }

    function drawTab1() {
      if (dead || tab !== 1 || !E.svg) return;
      var st = physState();
      var halo = "paint-order:stroke;stroke:var(--surface);stroke-width:5px;stroke-linejoin:round;";

      // Pulse animations (deterministic phase from clock; static mid-beat when paused/reduced)
      var hPhase = t1Playing ? ((clock * st.hr / 60) % 1) : 0.12;
      var hScale = 1 + 0.08 * Math.exp(-Math.pow((hPhase - 0.15) / 0.12, 2));
      var saFlash = Math.exp(-Math.pow((hPhase - 0.05) / 0.08, 2));

      var bPhase = t1Playing ? ((clock * st.rr / 60) % 1) : 0.35;
      var bLift = 0.5 - 0.5 * Math.cos(bPhase * Math.PI * 2); // 0..1 inspiration peak
      var lungScale = 0.88 + 0.24 * (0.35 + 0.65 * st.act) * bLift;
      var diaDrop = 14 * (0.3 + 0.7 * st.act) * bLift;

      var s = "";

      // ---- Medulla oblongata (top center, wide enough for sub-labels) ----
      s += '<rect x="108" y="10" width="298" height="72" rx="12" fill="var(--surface-2)" stroke="var(--ink)" stroke-width="2.2"/>';
      s += '<text x="257" y="31" text-anchor="middle" font-size="18.5" font-weight="700">' + esc(t(T.medullaSvg)) + '</text>';
      s += '<rect x="118" y="42" width="134" height="30" rx="6" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.5"/>';
      s += '<text x="185" y="63" text-anchor="middle" font-size="18">' + esc(t(T.cardiacCtr)) + '</text>';
      s += '<rect x="262" y="42" width="134" height="30" rx="6" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.5"/>';
      s += '<text x="329" y="63" text-anchor="middle" font-size="18">' + esc(t(T.breathCtr)) + '</text>';

      // ---- Aorta / Carotid Receptors box (mid left) ----
      s += '<rect x="14" y="102" width="212" height="114" rx="8" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.8"/>';
      // Artery column inside right of box
      s += '<rect x="180" y="110" width="32" height="98" rx="14" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2"/>';
      // Baroreceptor dots & label
      var baroHi = st.bp >= 140;
      s += '<circle cx="180" cy="138" r="' + (baroHi ? "7" : "5") + '" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>';
      s += '<text x="170" y="144" text-anchor="end" font-size="18" font-weight="700" style="fill:var(--accent-ink)">' + esc(t(T.baroSvg)) + '</text>';
      // Chemoreceptor dots & label
      var chemoHi = st.co2 >= 44;
      s += '<circle cx="180" cy="184" r="' + (chemoHi ? "7" : "5") + '" fill="var(--warn)" stroke="var(--surface)" stroke-width="1.5"/>';
      s += '<text x="170" y="190" text-anchor="end" font-size="18" font-weight="700" style="fill:var(--warn)">' + esc(t(T.chemoSvg)) + '</text>';
      s += '<text x="24" y="122" text-anchor="start" font-size="18" style="fill:var(--muted)">' + esc(t(T.aortaSvg)) + '</text>';

      // ---- Sensory nerve (receptors -> medulla) ----
      var sensPts = [[196, 102], [196, 82]];
      s += '<path d="' + polyPath(sensPts) + '" fill="none" stroke="var(--accent)" stroke-width="3.5"/>';
      s += '<polygon points="196,80 190,91 202,91" fill="var(--accent)"/>';
      if (t1Playing) {
        var sp = (clock * (1.2 + 1.8 * Math.max(st.act, t1HighBp ? 0.9 : 0))) % 1;
        var sy = lerp(102, 84, sp);
        s += '<circle cx="196" cy="' + f1(sy) + '" r="4.5" fill="var(--warn)" stroke="var(--ink)" stroke-width="1"/>';
      }

      // ---- Muscles & Blood CO2/pH (bottom left) ----
      s += '<rect x="14" y="234" width="212" height="90" rx="8" fill="var(--theme-c-soft)" stroke="var(--theme-c)" stroke-width="2"/>';
      s += '<text x="120" y="258" text-anchor="middle" font-size="18.5" font-weight="700" style="fill:var(--theme-c)">' + esc(t(T.muscleSvg)) + '</text>';
      s += '<text x="120" y="284" text-anchor="middle" font-size="18" font-weight="700">CO₂: ' + st.co2 + ' · pH ' + st.ph + '</text>';
      s += '<text x="120" y="308" text-anchor="middle" font-size="18" style="fill:var(--bad);font-weight:700">BP: ' + st.bp + ' mmHg</text>';
      // Blood upward flow arrow from muscles into aorta/carotid sensor box
      s += '<line x1="196" y1="234" x2="196" y2="218" stroke="var(--bad)" stroke-width="3"/>';
      s += '<polygon points="196,214 190,225 202,225" fill="var(--bad)"/>';

      // ---- Efferent nerves to Heart (Medulla Cardiac -> SA node) ----
      var sympPts = [[248, 82], [296, 114], [386, 134]];
      var vagusPts = [[224, 82], [276, 146], [386, 152]];
      var sympOn = st.symp >= 50, paraOn = st.para >= 50;
      s += '<path d="' + polyPath(sympPts) + '" fill="none" stroke="var(--bad)" stroke-width="' + (sympOn ? "4" : "2") + '" opacity="' + (sympOn ? "1" : "0.45") + '"/>';
      s += '<path d="' + polyPath(vagusPts) + '" fill="none" stroke="var(--accent)" stroke-width="' + (paraOn ? "4" : "2") + '" opacity="' + (paraOn ? "1" : "0.45") + '"/>';
      s += '<text x="316" y="106" text-anchor="middle" font-size="18" font-weight="700" style="fill:var(--bad);' + halo + '">' + esc(t(T.sympSvg)) + '</text>';
      s += '<text x="294" y="172" text-anchor="middle" font-size="18" font-weight="700" style="fill:var(--accent-ink);' + halo + '">' + esc(t(T.vagusSvg)) + '</text>';
      if (t1Playing) {
        if (sympOn) {
          var spt = samplePoly(sympPts, (clock * (1.2 + 2.2 * st.act)) % 1);
          s += '<circle cx="' + f1(spt[0]) + '" cy="' + f1(spt[1]) + '" r="4.5" fill="var(--bad)" stroke="var(--surface)" stroke-width="1.2"/>';
        }
        if (paraOn) {
          var vpt = samplePoly(vagusPts, (clock * 1.4) % 1);
          s += '<circle cx="' + f1(vpt[0]) + '" cy="' + f1(vpt[1]) + '" r="4.5" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.2"/>';
        }
      }

      // ---- Heart & SA node (top right) ----
      s += '<g transform="translate(442,148) scale(' + f1(hScale) + ') translate(-442,-148)">';
      s += '<path d="M442 188 C410 170,390 148,390 124 C390 106,406 96,422 104 C432 109,438 118,442 126 C446 118,452 109,462 104 C478 96,494 106,494 124 C494 148,474 170,442 188 Z" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2.5"/>';
      // SA node pacemaker flash
      s += '<circle cx="412" cy="128" r="' + f1(5 + 6 * saFlash) + '" fill="var(--warn)" opacity="' + f1(0.25 + 0.55 * saFlash) + '"/>';
      s += '<circle cx="412" cy="128" r="5" fill="var(--warn)" stroke="var(--ink)" stroke-width="1.4"/>';
      s += '</g>';
      s += '<text x="456" y="102" text-anchor="middle" font-size="18" font-weight="700" style="' + halo + '">' + esc(t(T.saSvg)) + '</text>';
      s += '<text x="442" y="206" text-anchor="middle" font-size="19" font-weight="700" style="fill:var(--bad)">' + st.hr + ' bpm</text>';

      // ---- Phrenic/intercostal motor nerves (Medulla Breathing -> Lungs/Diaphragm) ----
      var respPts = [[352, 82], [358, 224], [388, 286]];
      s += '<path d="' + polyPath(respPts) + '" fill="none" stroke="var(--theme-c)" stroke-width="' + (st.act > 0.3 ? "4" : "2.6") + '"/>';
      s += '<text x="346" y="220" text-anchor="end" font-size="18" font-weight="700" style="fill:var(--theme-c);' + halo + '">' + esc(t(T.phrenicSvg)) + '</text>';
      if (t1Playing) {
        var rpt = samplePoly(respPts, (clock * (0.8 + 1.8 * st.act)) % 1);
        s += '<circle cx="' + f1(rpt[0]) + '" cy="' + f1(rpt[1]) + '" r="4.5" fill="var(--theme-c)" stroke="var(--surface)" stroke-width="1.2"/>';
      }

      // ---- Lungs, Diaphragm & Intercostals (bottom right) ----
      s += '<g transform="translate(442,262) scale(' + f1(lungScale) + ') translate(-442,-262)">';
      s += '<path d="M438 228 Q410 228 402 256 L400 284 Q420 290 438 282 Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>';
      s += '<path d="M446 228 Q474 228 482 256 L484 284 Q464 290 446 282 Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>';
      s += '</g>';
      // Diaphragm dome
      s += '<path d="M394 298 Q442 ' + f1(276 + diaDrop) + ' 490 298" fill="none" stroke="var(--theme-c)" stroke-width="4.5" stroke-linecap="round"/>';
      s += '<text x="442" y="324" text-anchor="middle" font-size="18" font-weight="700">' + esc(t(T.lungsSvg)) + '</text>';
      s += '<text x="442" y="224" text-anchor="middle" font-size="18" font-weight="700" style="fill:var(--accent-ink);' + halo + '">' + st.rr + '/min · ' + st.vt + ' L</text>';

      // ---- Negative feedback loop arrow at bottom ----
      s += '<path d="M404 334 L404 344 L118 344 L118 326" fill="none" stroke="var(--theme-c)" stroke-width="2.6" stroke-dasharray="6 4"/>';
      s += '<polygon points="118,322 112,333 124,333" fill="var(--theme-c)"/>';
      s += '<text x="264" y="359" text-anchor="middle" font-size="18" font-weight="700" style="fill:var(--theme-c)">' + esc(t(T.fbSvg)) + '</text>';

      E.svg.innerHTML = s;

      // Update UI controls & readouts
      if (E.slider) E.slider.value = String(t1HighBp ? 0 : t1Intensity);
      if (E.sliderVal) E.sliderVal.textContent = t1HighBp ? t(T.pHighBp) : (t1Intensity + "%");
      if (E.bpBtn) E.bpBtn.setAttribute("aria-pressed", String(t1HighBp));
      if (E.presetBtns) {
        E.presetBtns.forEach(function (b, idx) {
          var targets = [0, 50, 100];
          b.setAttribute("aria-pressed", String(!t1HighBp && Math.abs(t1Intensity - targets[idx]) <= 5));
        });
      }
      if (E.playBtn) {
        E.playBtn.textContent = t1Playing ? "⏸ " + t(T.pause) : "▶ " + t(T.play);
        E.playBtn.setAttribute("aria-pressed", String(t1Playing));
      }

      if (E.sCo2) {
        E.sCo2.textContent = st.co2 + " mmHg · pH " + st.ph;
        E.sCo2.className = "bi-stat-v " + (st.co2 >= 48 ? "bad" : (st.co2 >= 43 ? "warn" : "good"));
      }
      if (E.sBp) {
        E.sBp.textContent = st.bp + " mmHg";
        E.sBp.className = "bi-stat-v " + (st.bp >= 155 ? "bad" : (st.bp >= 130 ? "warn" : ""));
      }
      if (E.sHr) {
        var dom = st.para >= st.symp ? t(T.vagusDom) : t(T.sympDom);
        E.sHr.textContent = st.hr + " bpm (" + dom + ")";
        E.sHr.className = "bi-stat-v " + (st.symp > st.para ? "bad" : "acc");
      }
      if (E.sVent) {
        E.sVent.textContent = st.rr + " /min · " + st.vt + " L";
        E.sVent.className = "bi-stat-v " + (st.act > 0.5 ? "good" : "");
      }
      if (E.msg) {
        var mk = st.mode === "highBp" ? T.m1HighBp : (st.mode === "rest" ? T.m1Rest : (st.mode === "jog" ? T.m1Jog : T.m1Sprint));
        E.msg.innerHTML = t(mk);
        E.msg.className = "bi-msg" + (st.mode === "sprint" ? " warn" : (st.mode === "highBp" ? " bad" : ""));
      }
    }

    // ---------------- TAB 2: Positive Phototropism, PIN Efflux & Acid Growth (AHL) ----------------
    function expMeta(exp) {
      if (exp === "left") return { angle: -42, light: "left", pin: "right", auxL: 0.2, auxR: 0.95, mica: false, cap: false };
      if (exp === "right") return { angle: 42, light: "right", pin: "left", auxL: 0.95, auxR: 0.2, mica: false, cap: false };
      if (exp === "overhead") return { angle: 0, light: "over", pin: "basal", auxL: 0.5, auxR: 0.5, mica: false, cap: false };
      if (exp === "covered") return { angle: 0, light: "left", pin: "basal", auxL: 0.5, auxR: 0.5, mica: false, cap: true };
      return { angle: 0, light: "left", pin: "right", auxL: 0.2, auxR: 0.15, mica: true, cap: false };
    }

    function drawTab2() {
      if (dead || tab !== 2 || !E.svg) return;
      var m = expMeta(t2Exp);
      var ang = t2Playing ? t2Angle : m.angle; // degrees (-42..+42)
      var rad = ang * Math.PI / 180;
      var halo = "paint-order:stroke;stroke:var(--surface);stroke-width:4px;stroke-linejoin:round;";
      var s = "";

      // ---- Left Panel: Seedling shoot + Protractor ----
      // Light bulb & rays
      var bx = m.light === "over" ? 122 : (m.light === "right" ? 212 : 28);
      var by = m.light === "over" ? 30 : 114;
      s += '<circle cx="' + bx + '" cy="' + by + '" r="14" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2.2"/>';
      s += '<circle cx="' + bx + '" cy="' + by + '" r="6" fill="var(--warn)"/>';
      if (m.light === "left") {
        s += '<path d="M46 106 L74 114 M48 118 L78 122 M46 130 L74 134" stroke="var(--warn)" stroke-width="2.2" stroke-linecap="round"/>';
      } else if (m.light === "right") {
        s += '<path d="M194 106 L166 114 M192 118 L162 122 M194 130 L166 134" stroke="var(--warn)" stroke-width="2.2" stroke-linecap="round"/>';
      } else {
        s += '<path d="M112 48 L114 78 M122 50 L122 80 M132 48 L130 78" stroke="var(--warn)" stroke-width="2.2" stroke-linecap="round"/>';
      }

      // Protractor arc around base (122, 286), R=126
      var ox = 122, oy = 286, pR = 126;
      s += '<line x1="' + ox + '" y1="' + oy + '" x2="' + ox + '" y2="104" stroke="var(--line-strong)" stroke-width="1.8" stroke-dasharray="5 4"/>';
      var ax1 = ox - pR * Math.sin(52 * Math.PI / 180), ay1 = oy - pR * Math.cos(52 * Math.PI / 180);
      var ax2 = ox + pR * Math.sin(52 * Math.PI / 180), ay2 = oy - pR * Math.cos(52 * Math.PI / 180);
      s += '<path d="M' + f1(ax1) + ' ' + f1(ay1) + ' A' + pR + ' ' + pR + ' 0 0 1 ' + f1(ax2) + ' ' + f1(ay2) + '" fill="none" stroke="var(--line-strong)" stroke-width="1.8" stroke-dasharray="4 3"/>';
      if (Math.abs(ang) > 1) {
        var txA = ox + pR * Math.sin(rad), tyA = oy - pR * Math.cos(rad);
        var sweep = ang > 0 ? 1 : 0;
        s += '<path d="M' + ox + ' ' + oy + ' L' + ox + ' ' + (oy - pR) + ' A' + pR + ' ' + pR + ' 0 0 ' + sweep + ' ' + f1(txA) + ' ' + f1(tyA) + ' Z" fill="var(--warn-soft)" opacity="0.6"/>';
      }

      // Curved shoot stem (base 122,286 -> tip)
      var stemLen = 158;
      var tipX = ox + stemLen * Math.sin(rad);
      var tipY = oy - stemLen * Math.cos(rad);
      var c1x = ox, c1y = oy - 65;
      var c2x = lerp(ox, tipX, 0.55), c2y = oy - 118;
      // Normal vector at tip for dome/cap
      var ux = Math.sin(rad), uy = -Math.cos(rad);
      var nx = -uy, ny = ux; // perpendicular right
      var wBase = 11, wTip = 8;
      var pL1 = [ox - wBase, oy], pR1 = [ox + wBase, oy];
      var pL2 = [tipX - nx * wTip, tipY - ny * wTip], pR2 = [tipX + nx * wTip, tipY + ny * wTip];
      s += '<path d="M' + pL1[0] + ' ' + pL1[1] + ' C' + (c1x - wBase) + ' ' + c1y + ' ' + f1(c2x - wTip) + ' ' + c2y + ' ' + f1(pL2[0]) + ' ' + f1(pL2[1]) + ' Q' + f1(tipX + ux * 10) + ' ' + f1(tipY + uy * 10) + ' ' + f1(pR2[0]) + ' ' + f1(pR2[1]) + ' C' + f1(c2x + wTip) + ' ' + c2y + ' ' + (c1x + wBase) + ' ' + c1y + ' ' + pR1[0] + ' ' + pR1[1] + ' Z" fill="var(--theme-c-soft)" stroke="var(--theme-c)" stroke-width="2.5"/>';

      // Auxin accumulation shading along shaded flank of stem
      if (t2Exp === "left" || t2Exp === "right") {
        var flankSide = t2Exp === "left" ? 1 : -1;
        s += '<path d="M' + (ox + flankSide * (wBase - 3)) + ' ' + (oy - 8) + ' C' + (c1x + flankSide * (wBase - 3)) + ' ' + c1y + ' ' + f1(c2x + flankSide * (wTip - 2)) + ' ' + c2y + ' ' + f1(tipX + flankSide * nx * (wTip - 2)) + ' ' + f1(tipY + flankSide * ny * (wTip - 2)) + '" fill="none" stroke="var(--warn)" stroke-width="5" stroke-linecap="round" opacity="0.8"/>';
      }

      // Tip cap (if covered)
      if (m.cap) {
        s += '<path d="M' + (tipX - 13) + ' ' + (tipY + 14) + ' L' + (tipX - 11) + ' ' + (tipY - 12) + ' Q' + tipX + ' ' + (tipY - 22) + ' ' + (tipX + 11) + ' ' + (tipY - 12) + ' L' + (tipX + 13) + ' ' + (tipY + 14) + ' Z" fill="var(--ink)" stroke="var(--line-strong)" stroke-width="1.5"/>';
        s += '<text x="' + tipX + '" y="' + (tipY - 26) + '" text-anchor="middle" font-size="18" font-weight="700">' + esc(t(T.capTag)) + '</text>';
      }

      // Mica sheet (if mica)
      if (m.mica) {
        s += '<rect x="118" y="182" width="38" height="7" rx="2" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2"/>';
        s += '<text x="160" y="191" text-anchor="start" font-size="18" font-weight="700" style="fill:var(--bad);' + halo + '">' + esc(t(T.micaTag)) + '</text>';
      }

      // Soil pot & angle readout
      s += '<path d="M84 286 L160 286 L152 338 L92 338 Z" fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="2"/>';
      s += '<line x1="82" y1="286" x2="162" y2="286" stroke="var(--ink)" stroke-width="3"/>';
      s += '<text x="122" y="320" text-anchor="middle" font-size="19" font-weight="700">' + Math.abs(Math.round(ang)) + '°</text>';

      // Zoom callout connectors to right half
      s += '<line x1="146" y1="148" x2="246" y2="26" stroke="var(--line-strong)" stroke-width="1.4" stroke-dasharray="4 3"/>';
      s += '<line x1="146" y1="228" x2="246" y2="338" stroke="var(--line-strong)" stroke-width="1.4" stroke-dasharray="4 3"/>';

      // ---- Right Half Top: Tip Cell — PIN Efflux (C3.1.20) ----
      s += '<rect x="246" y="10" width="264" height="140" rx="6" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.8"/>';
      s += '<text x="256" y="31" text-anchor="start" font-size="18.5" font-weight="700">' + esc(t(T.tipPinSvg)) + '</text>';
      // Tip cell membrane
      s += '<rect x="330" y="44" width="96" height="74" rx="8" fill="var(--theme-c-soft)" stroke="var(--theme-c)" stroke-width="2.2"/>';
      // Side light/shade labels
      if (m.pin === "right") {
        s += '<text x="288" y="88" text-anchor="middle" font-size="18" style="fill:var(--warn);font-weight:700">' + esc(t(T.litTag)) + '</text>';
        s += '<text x="468" y="88" text-anchor="middle" font-size="18" style="fill:var(--muted);font-weight:700">' + esc(t(T.shadeTag)) + '</text>';
      } else if (m.pin === "left") {
        s += '<text x="288" y="88" text-anchor="middle" font-size="18" style="fill:var(--muted);font-weight:700">' + esc(t(T.shadeTag)) + '</text>';
        s += '<text x="468" y="88" text-anchor="middle" font-size="18" style="fill:var(--warn);font-weight:700">' + esc(t(T.litTag)) + '</text>';
      } else {
        s += '<text x="288" y="88" text-anchor="middle" font-size="18" style="fill:var(--muted)">' + esc(t(T.evenTag)) + '</text>';
        s += '<text x="468" y="88" text-anchor="middle" font-size="18" style="fill:var(--muted)">' + esc(t(T.evenTag)) + '</text>';
      }

      // PIN carriers + auxin flow
      var pinFlow = t2Playing ? ((clock * 0.9) % 1) : 0.6;
      if (m.pin === "right") {
        [58, 80, 102].forEach(function (py) {
          s += '<rect x="421" y="' + (py - 5) + '" width="10" height="10" rx="2" fill="var(--ahl)" stroke="var(--surface)" stroke-width="1"/>';
        });
        s += '<line x1="362" y1="81" x2="454" y2="81" stroke="var(--warn)" stroke-width="3"/>';
        s += '<polygon points="458,81 446,75 446,87" fill="var(--warn)"/>';
        s += '<circle cx="' + f1(lerp(358, 450, pinFlow)) + '" cy="66" r="4.5" fill="var(--warn)" stroke="var(--ink)" stroke-width="1"/>';
        s += '<circle cx="' + f1(lerp(358, 450, (pinFlow + 0.5) % 1)) + '" cy="96" r="4.5" fill="var(--warn)" stroke="var(--ink)" stroke-width="1"/>';
        if (m.mica) {
          s += '<rect x="426" y="130" width="76" height="6" rx="2" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.8"/>';
          s += '<text x="464" y="124" text-anchor="middle" font-size="18" font-weight="700" style="fill:var(--bad)">' + esc(t(T.micaTag)) + '</text>';
        }
      } else if (m.pin === "left") {
        [58, 80, 102].forEach(function (py) {
          s += '<rect x="325" y="' + (py - 5) + '" width="10" height="10" rx="2" fill="var(--ahl)" stroke="var(--surface)" stroke-width="1"/>';
        });
        s += '<line x1="394" y1="81" x2="302" y2="81" stroke="var(--warn)" stroke-width="3"/>';
        s += '<polygon points="298,81 310,75 310,87" fill="var(--warn)"/>';
        s += '<circle cx="' + f1(lerp(398, 306, pinFlow)) + '" cy="66" r="4.5" fill="var(--warn)" stroke="var(--ink)" stroke-width="1"/>';
        s += '<circle cx="' + f1(lerp(398, 306, (pinFlow + 0.5) % 1)) + '" cy="96" r="4.5" fill="var(--warn)" stroke="var(--ink)" stroke-width="1"/>';
      } else {
        [360, 384, 408].forEach(function (px) {
          s += '<rect x="' + (px - 5) + '" y="113" width="10" height="10" rx="2" fill="var(--ahl)" stroke="var(--surface)" stroke-width="1"/>';
        });
        s += '<line x1="364" y1="76" x2="364" y2="136" stroke="var(--warn)" stroke-width="2.6"/><polygon points="364,140 359,131 369,131" fill="var(--warn)"/>';
        s += '<line x1="404" y1="76" x2="404" y2="136" stroke="var(--warn)" stroke-width="2.6"/><polygon points="404,140 399,131 409,131" fill="var(--warn)"/>';
        s += '<circle cx="364" cy="' + f1(lerp(72, 134, pinFlow)) + '" r="4.5" fill="var(--warn)" stroke="var(--ink)" stroke-width="1"/>';
        s += '<circle cx="404" cy="' + f1(lerp(72, 134, pinFlow)) + '" r="4.5" fill="var(--warn)" stroke="var(--ink)" stroke-width="1"/>';
      }
      s += '<text x="378" y="66" text-anchor="middle" font-size="18" font-weight="700" style="fill:var(--ahl);' + halo + '">' + esc(t(T.pinTag)) + '</text>';
      s += '<text x="256" y="140" text-anchor="start" font-size="18" font-weight="700" style="fill:var(--warn)">' + esc(t(T.auxinTag)) + '</text>';

      // ---- Right Half Bottom: Acid Growth Comparison (C3.1.21) ----
      s += '<rect x="246" y="160" width="264" height="196" rx="6" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.8"/>';
      s += '<text x="256" y="182" text-anchor="start" font-size="18.5" font-weight="700">' + esc(t(T.acidSvg)) + '</text>';

      function drawCell(cx, auxLvl, sideLbl) {
        var cw = 84;
        var ch = Math.round(64 + 54 * auxLvl); // 64..118 px height!
        var cy = 330 - ch;
        var x0 = cx - cw / 2;
        var acidWall = auxLvl >= 0.7;
        var wallColor = acidWall ? "var(--bad)" : "var(--theme-c)";
        var wallFill = acidWall ? "var(--bad-soft)" : "var(--surface-2)";
        // Cell wall (loosened dashed cross-links when acidified)
        s += '<rect x="' + x0 + '" y="' + cy + '" width="' + cw + '" height="' + ch + '" rx="6" fill="' + wallFill + '" stroke="' + wallColor + '" stroke-width="3" stroke-dasharray="' + (acidWall ? "6 4" : "0") + '"/>';
        // Plasma membrane + central vacuole
        s += '<rect x="' + (x0 + 8) + '" y="' + (cy + 8) + '" width="' + (cw - 16) + '" height="' + (ch - 16) + '" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>';
        // Turgor pressure outward arrows
        s += '<line x1="' + cx + '" y1="' + (cy + ch / 2) + '" x2="' + cx + '" y2="' + (cy + 14) + '" stroke="var(--accent)" stroke-width="2.2"/>';
        s += '<polygon points="' + cx + ',' + (cy + 11) + ' ' + (cx - 4) + ',' + (cy + 19) + ' ' + (cx + 4) + ',' + (cy + 19) + '" fill="var(--accent)"/>';
        s += '<line x1="' + cx + '" y1="' + (cy + ch / 2) + '" x2="' + cx + '" y2="' + (cy + ch - 14) + '" stroke="var(--accent)" stroke-width="2.2"/>';
        s += '<polygon points="' + cx + ',' + (cy + ch - 11) + ' ' + (cx - 4) + ',' + (cy + ch - 19) + ' ' + (cx + 4) + ',' + (cy + ch - 19) + '" fill="var(--accent)"/>';

        // H+ proton pumps on plasma membrane + H+ pumped into wall
        var pumpY = cy + ch * 0.55;
        s += '<rect x="' + (x0 + 4) + '" y="' + f1(pumpY - 5) + '" width="8" height="10" rx="2" fill="var(--theme-c)"/>';
        s += '<rect x="' + (x0 + cw - 12) + '" y="' + f1(pumpY - 5) + '" width="8" height="10" rx="2" fill="var(--theme-c)"/>';
        if (auxLvl >= 0.45) {
          var hp = t2Playing ? ((clock * 1.1) % 1) : 0.5;
          var hx = acidWall ? lerp(x0 + 12, x0 + 3, hp) : lerp(x0 + 12, x0 + 6, hp);
          s += '<circle cx="' + f1(hx) + '" cy="' + f1(pumpY) + '" r="3.5" fill="var(--bad)"/>';
          if (acidWall) {
            s += '<circle cx="' + f1(lerp(x0 + cw - 12, x0 + cw - 3, hp)) + '" cy="' + f1(pumpY) + '" r="3.5" fill="var(--bad)"/>';
            s += '<circle cx="' + (x0 + 3) + '" cy="' + f1(cy + 16) + '" r="3.2" fill="var(--bad)"/>';
            s += '<circle cx="' + (x0 + cw - 3) + '" cy="' + f1(cy + 20) + '" r="3.2" fill="var(--bad)"/>';
          }
        }

        // Labels
        var phStr = auxLvl >= 0.7 ? "pH 4.8" : (auxLvl >= 0.45 ? "pH 5.6" : "pH 6.5");
        s += '<text x="' + cx + '" y="' + (cy - 7) + '" text-anchor="middle" font-size="18" font-weight="700" style="fill:' + (acidWall ? "var(--bad)" : "var(--ink-2)") + '">' + phStr + '</text>';
        s += '<text x="' + cx + '" y="350" text-anchor="middle" font-size="18" font-weight="700">' + esc(sideLbl) + '</text>';
      }

      var lblL = m.pin === "left" ? t(T.shadeTag) : (m.pin === "right" ? t(T.litTag) : t(T.evenTag));
      var lblR = m.pin === "right" ? t(T.shadeTag) : (m.pin === "left" ? t(T.litTag) : t(T.evenTag));
      drawCell(312, m.auxL, lblL);
      drawCell(444, m.auxR, lblR);

      // Central H+ pump / turgor key label between or above cells
      s += '<text x="444" y="182" text-anchor="middle" font-size="18" font-weight="700" style="fill:var(--theme-c)">' + esc(t(T.pumpTag)) + '</text>';

      E.svg.innerHTML = s;

      // Update panel buttons & readouts
      if (E.expBtns) {
        E.expBtns.forEach(function (b, idx) {
          b.setAttribute("aria-pressed", String(EXP_IDS[idx] === t2Exp));
        });
      }
      if (E.playBtn2) {
        E.playBtn2.textContent = t2Playing ? "⏸ " + t(T.pause) : "▶ " + t(T.play);
        E.playBtn2.setAttribute("aria-pressed", String(t2Playing));
      }
      if (E.s2Angle) {
        var angKey = t2Exp === "left" ? T.v2Left : (t2Exp === "right" ? T.v2Right : (t2Exp === "mica" ? T.v2Blocked : T.v2Zero));
        E.s2Angle.textContent = t(angKey);
        E.s2Angle.className = "bi-stat-v " + (m.angle !== 0 ? "good" : (m.mica ? "bad" : ""));
      }
      if (E.s2Pin) {
        var pk = m.pin === "right" ? T.pinRight : (m.pin === "left" ? T.pinLeft : T.pinBasal);
        E.s2Pin.textContent = t(pk);
      }
      if (E.s2Ph) {
        var high = m.auxL >= 0.7 || m.auxR >= 0.7;
        E.s2Ph.textContent = high ? "pH 4.8" : (m.mica ? "pH 6.5" : "pH 5.6");
        E.s2Ph.className = "bi-stat-v " + (high ? "bad" : "");
      }
      if (E.s2Growth) {
        var asym = t2Exp === "left" || t2Exp === "right";
        E.s2Growth.textContent = t(asym ? T.grAsym : T.grEven);
        E.s2Growth.className = "bi-stat-v " + (asym ? "good" : "");
      }
      if (E.msg2) {
        E.msg2.innerHTML = t(T.m2[t2Exp]);
        E.msg2.className = "bi-msg" + (m.angle !== 0 ? " good" : (m.mica ? " bad" : ""));
      }
    }

    // ---------------- Tab builder ----------------
    function buildSvg() {
      var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 520 364");
      svg.setAttribute("role", "img");
      svg.setAttribute("aria-label", t([T.aria0, T.aria1, T.aria2][tab]));
      return svg;
    }

    function statCard(keyText) {
      var d = elMake("div", "bi-stat");
      var k = elMake("span", "bi-stat-k"); k.textContent = keyText;
      var v = elMake("span", "bi-stat-v");
      d.appendChild(k); d.appendChild(v);
      return { card: d, val: v };
    }

    function legendItem(colorVar, labelText) {
      var li = document.createElement("li");
      var sw = document.createElement("i");
      sw.setAttribute("style", "background:" + colorVar);
      li.appendChild(sw);
      li.appendChild(document.createTextNode(labelText));
      return li;
    }

    function setTab(nextTab) {
      tab = clamp(Math.floor(nextTab), 0, 2);
      stopRaf();
      tabBtns.forEach(function (b, k) {
        var sel = k === tab;
        b.setAttribute("aria-selected", sel ? "true" : "false");
        b.setAttribute("tabindex", sel ? "0" : "-1");
      });

      E = {};
      stage.innerHTML = "";
      panel.innerHTML = "";

      var svg = buildSvg();
      stage.appendChild(svg);
      E.svg = svg;

      var leg = elMake("ul", "wl-legend");
      stage.appendChild(leg);

      if (tab === 0) {
        leg.appendChild(legendItem("var(--accent)", t(T.leg0S)));
        leg.appendChild(legendItem("var(--ahl)", t(T.leg0I)));
        leg.appendChild(legendItem("var(--theme-c)", t(T.leg0M)));
        leg.appendChild(legendItem("var(--bad)", t(T.leg0B)));

        // Interactive SVG step clicks
        svg.addEventListener("click", function (ev) {
          var node = ev.target;
          while (node && node !== svg) {
            if (node.getAttribute && node.getAttribute("data-step") != null) {
              setT0Step(Number(node.getAttribute("data-step")));
              return;
            }
            node = node.parentNode;
          }
        });

        var row0 = elMake("div", "bi-row");
        var stimBtn = elMake("button", "bi-btn bi-btn--primary");
        stimBtn.type = "button";
        stimBtn.textContent = t(T.stimBtn);
        stimBtn.addEventListener("click", triggerReflex);

        var prevBtn = elMake("button", "bi-btn");
        prevBtn.type = "button";
        prevBtn.textContent = "◀ " + t(T.prev);
        prevBtn.addEventListener("click", function () { setT0Step((t0Playing ? stepFromProg(t0Prog) : t0Step) - 1); });

        var nextBtn = elMake("button", "bi-btn");
        nextBtn.type = "button";
        nextBtn.textContent = t(T.next) + " ▶";
        nextBtn.addEventListener("click", function () { setT0Step((t0Playing ? stepFromProg(t0Prog) : t0Step) + 1); });

        var resetBtn = elMake("button", "bi-btn");
        resetBtn.type = "button";
        resetBtn.textContent = t(T.reset);
        resetBtn.addEventListener("click", function () { setT0Step(0); });

        var stepChip = elMake("span", "bi-step-chip");
        row0.appendChild(stimBtn);
        row0.appendChild(prevBtn);
        row0.appendChild(nextBtn);
        row0.appendChild(resetBtn);
        row0.appendChild(stepChip);
        panel.appendChild(row0);
        E.prevBtn = prevBtn; E.nextBtn = nextBtn; E.stepChip = stepChip;

        var pillsRow = elMake("div", "bi-steps");
        E.pills = T.s0Names.slice(1).map(function (nm, idx) {
          var pb = elMake("button", "bi-pill");
          pb.type = "button";
          pb.textContent = t(nm);
          pb.setAttribute("aria-pressed", "false");
          pb.addEventListener("click", function () { setT0Step(idx + 1); });
          pillsRow.appendChild(pb);
          return pb;
        });
        panel.appendChild(pillsRow);

        var stats0 = elMake("div", "bi-stats");
        var scTime = statCard(t(T.k0Time));
        var scOut = statCard(t(T.k0Outcome));
        stats0.appendChild(scTime.card);
        stats0.appendChild(scOut.card);
        panel.appendChild(stats0);
        E.statTime = scTime.val; E.statOut = scOut.val;

        var msg0 = elMake("div", "bi-msg");
        msg0.setAttribute("aria-live", "polite");
        panel.appendChild(msg0);
        E.msg = msg0;

        var ex0 = elMake("p", "wl-exam");
        ex0.innerHTML = "<strong>" + esc(t(T.exam)) + ":</strong> " + esc(t(T.ex0));
        panel.appendChild(ex0);

        var det0 = elMake("details", null);
        det0.innerHTML = "<summary>" + esc(t(T.more)) + "</summary><p>" + esc(t(T.md0)) + "</p>";
        panel.appendChild(det0);

        var ref0 = elMake("p", "bi-ref"); ref0.textContent = t(T.ref0); panel.appendChild(ref0);
        drawTab0();
      } else if (tab === 1) {
        leg.appendChild(legendItem("var(--accent)", t(T.leg1Sens) + " / " + t(T.leg1Para)));
        leg.appendChild(legendItem("var(--bad)", t(T.leg1Symp)));
        leg.appendChild(legendItem("var(--theme-c)", t(T.leg1Resp)));

        var swrap = elMake("div", "bi-slider-wrap");
        var shead = elMake("label", "bi-slider-head");
        var slbl = elMake("span", null); slbl.textContent = t(T.actLbl);
        var sval = elMake("span", null);
        shead.appendChild(slbl); shead.appendChild(sval);
        var slider = document.createElement("input");
        slider.type = "range"; slider.min = "0"; slider.max = "100"; slider.step = "1";
        slider.value = String(t1Intensity);
        slider.setAttribute("aria-label", t(T.actLbl));
        slider.addEventListener("input", function () {
          t1HighBp = false;
          t1Intensity = Number(slider.value);
          drawTab1();
        });
        var sscale = elMake("div", "bi-slider-scale");
        sscale.innerHTML = "<span>" + esc(t(T.pRest)) + "</span><span>" + esc(t(T.pJog)) + "</span><span>" + esc(t(T.pSprint)) + "</span>";
        swrap.appendChild(shead); swrap.appendChild(slider); swrap.appendChild(sscale);
        panel.appendChild(swrap);
        E.slider = slider; E.sliderVal = sval;

        var row1 = elMake("div", "bi-row");
        E.presetBtns = [
          { lbl: T.pRest, val: 0 },
          { lbl: T.pJog, val: 50 },
          { lbl: T.pSprint, val: 100 }
        ].map(function (p) {
          var b = elMake("button", "bi-btn");
          b.type = "button";
          b.textContent = t(p.lbl);
          b.addEventListener("click", function () {
            t1HighBp = false;
            t1Intensity = p.val;
            drawTab1();
          });
          row1.appendChild(b);
          return b;
        });

        var bpBtn = elMake("button", "bi-btn");
        bpBtn.type = "button";
        bpBtn.textContent = t(T.pHighBp);
        bpBtn.addEventListener("click", function () {
          t1HighBp = !t1HighBp;
          if (t1HighBp) t1Intensity = 0;
          drawTab1();
        });
        row1.appendChild(bpBtn);
        E.bpBtn = bpBtn;

        if (!noMotion) {
          var playBtn = elMake("button", "bi-btn");
          playBtn.type = "button";
          playBtn.addEventListener("click", function () {
            t1Playing = !t1Playing;
            if (!t1Playing) stopRaf();
            drawTab1();
            kick();
          });
          row1.appendChild(playBtn);
          E.playBtn = playBtn;
        }
        panel.appendChild(row1);

        var stats1 = elMake("div", "bi-stats");
        var sCo2 = statCard(t(T.k1Co2));
        var sBp = statCard(t(T.k1Bp));
        var sHr = statCard(t(T.k1Hr));
        var sVent = statCard(t(T.k1Vent));
        stats1.appendChild(sCo2.card); stats1.appendChild(sBp.card);
        stats1.appendChild(sHr.card); stats1.appendChild(sVent.card);
        panel.appendChild(stats1);
        E.sCo2 = sCo2.val; E.sBp = sBp.val; E.sHr = sHr.val; E.sVent = sVent.val;

        var msg1 = elMake("div", "bi-msg");
        msg1.setAttribute("aria-live", "polite");
        panel.appendChild(msg1);
        E.msg = msg1;

        var ex1 = elMake("p", "wl-exam");
        ex1.innerHTML = "<strong>" + esc(t(T.exam)) + ":</strong> " + esc(t(T.ex1));
        panel.appendChild(ex1);

        var det1 = elMake("details", null);
        det1.innerHTML = "<summary>" + esc(t(T.more)) + "</summary><p>" + esc(t(T.md1)) + "</p>";
        panel.appendChild(det1);

        var ref1 = elMake("p", "bi-ref"); ref1.textContent = t(T.ref1); panel.appendChild(ref1);
        drawTab1();
        kick();
      } else {
        leg.appendChild(legendItem("var(--warn)", t(T.leg2Aux)));
        leg.appendChild(legendItem("var(--ahl)", t(T.leg2Pin)));
        leg.appendChild(legendItem("var(--theme-c)", t(T.leg2Pump)));
        leg.appendChild(legendItem("var(--accent)", t(T.leg2Turgor)));

        var row2 = elMake("div", "bi-row");
        var expKeys = [T.expLeft, T.expOver, T.expRight, T.expCover, T.expMica];
        E.expBtns = EXP_IDS.map(function (id, idx) {
          var b = elMake("button", "bi-btn");
          b.type = "button";
          b.setAttribute("data-exp", id);
          b.textContent = t(expKeys[idx]);
          b.addEventListener("click", function () {
            t2Exp = id;
            t2Target = expTargetAngle(id);
            if (noMotion || typeof requestAnimationFrame !== "function") t2Angle = t2Target;
            drawTab2();
            kick();
          });
          row2.appendChild(b);
          return b;
        });

        if (!noMotion) {
          var playBtn2 = elMake("button", "bi-btn");
          playBtn2.type = "button";
          playBtn2.addEventListener("click", function () {
            t2Playing = !t2Playing;
            if (!t2Playing) { t2Angle = t2Target; stopRaf(); }
            drawTab2();
            kick();
          });
          row2.appendChild(playBtn2);
          E.playBtn2 = playBtn2;
        }
        panel.appendChild(row2);

        var stats2 = elMake("div", "bi-stats");
        var s2Angle = statCard(t(T.k2Angle));
        var s2Pin = statCard(t(T.k2Pin));
        var s2Ph = statCard(t(T.k2Ph));
        var s2Growth = statCard(t(T.k2Growth));
        stats2.appendChild(s2Angle.card); stats2.appendChild(s2Pin.card);
        stats2.appendChild(s2Ph.card); stats2.appendChild(s2Growth.card);
        panel.appendChild(stats2);
        E.s2Angle = s2Angle.val; E.s2Pin = s2Pin.val; E.s2Ph = s2Ph.val; E.s2Growth = s2Growth.val;

        var msg2 = elMake("div", "bi-msg");
        msg2.setAttribute("aria-live", "polite");
        panel.appendChild(msg2);
        E.msg2 = msg2;

        var ex2 = elMake("p", "wl-exam");
        ex2.innerHTML = "<strong>" + esc(t(T.exam)) + ":</strong> " + esc(t(T.ex2));
        panel.appendChild(ex2);

        var det2 = elMake("details", null);
        det2.innerHTML = "<summary>" + esc(t(T.more)) + "</summary><p>" + esc(t(T.md2)) + "</p>";
        panel.appendChild(det2);

        var ref2 = elMake("p", "bi-ref"); ref2.textContent = t(T.ref2); panel.appendChild(ref2);
        drawTab2();
        kick();
      }
    }

    // ---------------- Animation frame loop ----------------
    function frame(ts) {
      raf = 0;
      if (!needsRaf()) return;
      var dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      clock += dt;

      if (tab === 0 && t0Playing) {
        t0Prog += dt / 3.8;
        if (t0Prog >= 1) {
          t0Prog = 1;
          t0Step = 6;
          t0Playing = false;
        } else {
          t0Step = stepFromProg(t0Prog);
        }
        drawTab0();
      } else if (tab === 1 && t1Playing) {
        drawTab1();
      } else if (tab === 2) {
        if (Math.abs(t2Angle - t2Target) > 0.2) {
          t2Angle += (t2Target - t2Angle) * Math.min(1, dt * 8);
          if (Math.abs(t2Angle - t2Target) <= 0.2) t2Angle = t2Target;
        }
        drawTab2();
      }

      if (needsRaf() && typeof requestAnimationFrame === "function") {
        raf = requestAnimationFrame(frame);
      }
    }

    // Pause rAF when scrolled off-screen
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(function (entries) {
        if (!entries || !entries[0]) return;
        vis = !!entries[0].isIntersecting;
        if (!vis) stopRaf();
        else kick();
      }, { threshold: 0.05 });
      if (typeof io.observe === "function") io.observe(el);
    }

    // Listen for runtime changes to prefers-reduced-motion if supported
    var mql = null;
    function onMotionChange(ev) {
      noMotion = !!(ev && ev.matches);
      if (noMotion) {
        t0Playing = false; t1Playing = false; t2Playing = false;
        t2Angle = t2Target;
        stopRaf();
        if (tab === 0) drawTab0();
        else if (tab === 1) drawTab1();
        else drawTab2();
      }
    }
    try {
      if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
        mql = window.matchMedia("(prefers-reduced-motion: reduce)");
        if (mql && typeof mql.addEventListener === "function") mql.addEventListener("change", onMotionChange);
      }
    } catch (e) { /* ignore */ }

    setTab(tab);

    return function cleanup() {
      dead = true;
      t0Playing = false;
      t1Playing = false;
      t2Playing = false;
      stopRaf();
      if (io && typeof io.disconnect === "function") io.disconnect();
      if (mql && typeof mql.removeEventListener === "function") {
        try { mql.removeEventListener("change", onMotionChange); } catch (e) { /* ignore */ }
      }
      tablist.removeEventListener("keydown", onTabKeyDown);
    };
  }

  IB.registerWidget("body-integration", {
    title: L("Nerves, hormones & tropisms", "生体の統合と屈性", "系統整合與植物向性", "기관계 통합과 굴성"),
    mount: mount
  });
})();
