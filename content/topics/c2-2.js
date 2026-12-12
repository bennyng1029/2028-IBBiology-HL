/* C2.2 Neural signalling — IB Biology (first assessment 2025). Original explanations; see docs/syllabus-c.md for the guide statements. */
(function () {
  var L = function (en, ja, zh) { return { en: en, ja: ja, zh: zh }; };

  /* ---- Scaled inline SVG 1: Oscilloscope trace of a single action potential (C2.2.10) ---- */
  function oscTraceSVG(lang) {
    var T = {
      aria: {
        en: "Oscilloscope trace showing resting potential, threshold, depolarisation, repolarisation and hyperpolarisation",
        ja: "静止電位、閾値、脱分極、再分極、過分極を示すオシロスコープ波形",
        zh: "顯示靜息電位、閾值、去極化、復極化與超極化的示波器波形圖"
      },
      title: {
        en: "Membrane potential during an action potential",
        ja: "活動電位の間の膜電位の変化",
        zh: "動作電位期間的膜電位變化"
      },
      yLbl: { en: "Membrane potential (mV)", ja: "膜電位 (mV)", zh: "膜電位 (mV)" },
      xLbl: { en: "Time (ms)", ja: "時間 (ms)", zh: "時間 (ms)" },
      rest: { en: "Resting (−70 mV)", ja: "静止電位 (−70 mV)", zh: "靜息電位 (−70 mV)" },
      thresh: { en: "Threshold (−55 mV)", ja: "閾値 (−55 mV)", zh: "閾值 (−55 mV)" },
      depol: { en: "Depolarisation (+Na⁺ in)", ja: "脱分極 (Na⁺ 流入)", zh: "去極化 (Na⁺ 流入)" },
      repol: { en: "Repolarisation (+K⁺ out)", ja: "再分極 (K⁺ 流出)", zh: "復極化 (K⁺ 流出)" },
      hyper: { en: "Hyperpolarisation", ja: "過分極", zh: "超極化" },
      sub: { en: "Sub-threshold stimulus", ja: "閾値未満の刺激", zh: "低於閾值的刺激" }
    };
    var x0 = 65;
    var s = '<svg viewBox="0 0 460 235" role="img" aria-label="' + T.aria[lang] + '" style="width:100%;max-width:560px;background:var(--surface-2);border-radius:6px;font-family:var(--font-body,sans-serif)">';
    s += '<title>' + T.title[lang] + '</title>';
    /* Grid and reference lines: y = 74 - 1.2 * mV (+40 -> 26, +30 -> 38, 0 -> 74, -55 -> 140, -70 -> 158, -80 -> 170, -90 -> 182) */
    s += '<g stroke="var(--line)" stroke-width="0.8">';
    [26, 38, 74, 110, 158, 182].forEach(function (y) {
      s += '<line x1="65" y1="' + y + '" x2="425" y2="' + y + '"/>';
    });
    for (var ms = 0; ms <= 6; ms++) {
      var gx = x0 + ms * 60;
      s += '<line x1="' + gx + '" y1="26" x2="' + gx + '" y2="182"/>';
    }
    s += '</g>';
    /* Axes */
    s += '<path d="M65 24V182H430" fill="none" stroke="var(--ink)" stroke-width="1.6"/>';
    /* Threshold dashed line (-55 mV, y=140) */
    s += '<line x1="65" y1="140" x2="425" y2="140" stroke="var(--warn)" stroke-width="1.4" stroke-dasharray="5 4"/>';
    /* Sub-threshold failed stimulus curve */
    s += '<path d="M89 158 Q107 146 125 158" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="3 3"/>';
    /* Main action potential trace: 60 px per ms */
    s += '<path d="M65 158 L125 158 Q145 156 155 140 C168 110 176 38 185 38 C196 38 220 156 245 170 C272 174 300 160 335 158 L425 158" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round"/>';
    /* Y ticks & numbers */
    s += '<g font-size="10" fill="var(--ink)" text-anchor="end">';
    s += '<text x="60" y="42">+30</text><text x="60" y="78">0</text><text x="60" y="144">−55</text><text x="60" y="162">−70</text><text x="60" y="174">−80</text>';
    s += '</g>';
    /* X ticks & numbers */
    s += '<g font-size="10" fill="var(--ink)" text-anchor="middle">';
    for (var m = 0; m <= 6; m++) {
      s += '<text x="' + (x0 + m * 60) + '" y="196">' + m + '</text>';
    }
    s += '<text x="245" y="216" font-size="11" font-weight="600">' + T.xLbl[lang] + '</text>';
    s += '</g>';
    s += '<text x="16" y="106" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)" transform="rotate(-90 16 106)">' + T.yLbl[lang] + '</text>';
    /* Phase annotations */
    s += '<g font-size="10" fill="var(--ink)">';
    s += '<text x="342" y="153">' + T.rest[lang] + '</text>';
    s += '<text x="320" y="135" fill="var(--warn)">' + T.thresh[lang] + '</text>';
    s += '<text x="166" y="72" text-anchor="end" font-weight="600" fill="var(--accent)">' + T.depol[lang] + '</text>';
    s += '<text x="218" y="88" font-weight="600" fill="var(--accent)">' + T.repol[lang] + '</text>';
    s += '<text x="248" y="182" text-anchor="middle" fill="var(--bad)">' + T.hyper[lang] + '</text>';
    s += '<text x="108" y="135" text-anchor="middle" font-size="9" fill="var(--muted)">' + T.sub[lang] + '</text>';
    s += '</g>';
    s += '</svg>';
    return s;
  }

  /* ---- Scaled inline SVG 2: Q09 Paper 1B oscilloscope trace with two spikes (C2.2.10) ---- */
  function q09TraceSVG(lang) {
    var T = {
      aria: {
        en: "Oscilloscope trace showing two action potentials at 2.0 ms and 7.0 ms, with regions P, Q and R labelled",
        ja: "2.0 msと7.0 msに2つの活動電位があり、P、Q、Rが示されたオシロスコープ波形",
        zh: "在 2.0 ms 和 7.0 ms 出現兩個動作電位、並標記了 P、Q 和 R 區的示波器波形圖"
      },
      yLbl: { en: "Membrane potential (mV)", ja: "膜電位 (mV)", zh: "膜電位 (mV)" },
      xLbl: { en: "Time (ms)", ja: "時間 (ms)", zh: "時間 (ms)" },
      thresh: { en: "Threshold", ja: "閾値", zh: "閾值" },
      cap: {
        en: "Oscilloscope recording from an unmyelinated axon stimulated continuously.",
        ja: "持続的に刺激した無髄軸索からのオシロスコープ記録。",
        zh: "持續刺激無髓軸突所得的示波器記錄。"
      }
    };
    /* x: 65 to 425 (36 px per ms, 0..10 ms); y = 74 - 1.2 * mV (+30->38, 0->74, -55->140, -70->158, -80->170) */
    var s = '<figure><svg viewBox="0 0 460 230" role="img" aria-label="' + T.aria[lang] + '" style="width:100%;max-width:540px;background:var(--surface-2);border-radius:6px;font-family:var(--font-body,sans-serif)">';
    s += '<g stroke="var(--line)" stroke-width="0.8">';
    [26, 38, 74, 110, 158, 182].forEach(function (y) {
      s += '<line x1="65" y1="' + y + '" x2="425" y2="' + y + '"/>';
    });
    for (var i = 0; i <= 10; i++) {
      var gx = 65 + i * 36;
      s += '<line x1="' + gx + '" y1="26" x2="' + gx + '" y2="182"/>';
    }
    s += '</g>';
    s += '<path d="M65 24V182H430" fill="none" stroke="var(--ink)" stroke-width="1.6"/>';
    s += '<line x1="65" y1="140" x2="425" y2="140" stroke="var(--warn)" stroke-width="1.3" stroke-dasharray="5 4"/>';
    /* Peak 1 at t=2.0 ms (x=137, y=38); Trough R at t=3.0 ms (x=173, y=170); Peak 2 at t=7.0 ms (x=317, y=38); Trough at t=8.0 ms (x=353, y=170) */
    s += '<path d="M65 158 L101 158 Q112 156 119 140 C128 112 132 38 137 38 C143 38 158 156 173 170 C192 174 204 160 225 158 L281 158 Q292 156 299 140 C308 112 312 38 317 38 C323 38 338 156 353 170 C372 174 384 160 405 158 L425 158" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round"/>';
    s += '<g font-size="10" fill="var(--ink)" text-anchor="end">';
    s += '<text x="60" y="42">+30</text><text x="60" y="78">0</text><text x="60" y="144">−55</text><text x="60" y="162">−70</text><text x="60" y="174">−80</text>';
    s += '</g>';
    s += '<g font-size="10" fill="var(--ink)" text-anchor="middle">';
    for (var m = 0; m <= 10; m++) {
      s += '<text x="' + (65 + m * 36) + '" y="196">' + m + '</text>';
    }
    s += '<text x="245" y="216" font-size="11" font-weight="600">' + T.xLbl[lang] + '</text>';
    s += '</g>';
    s += '<text x="16" y="106" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)" transform="rotate(-90 16 106)">' + T.yLbl[lang] + '</text>';
    s += '<text x="422" y="135" text-anchor="end" font-size="9.5" fill="var(--warn)">' + T.thresh[lang] + '</text>';
    /* Callout letters P (rising phase), Q (falling phase), R (hyperpolarisation dip) */
    s += '<g font-size="12" font-weight="700" fill="var(--ink)">';
    s += '<circle cx="122" cy="94" r="9" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.2"/><text x="122" y="98" text-anchor="middle">P</text>';
    s += '<circle cx="158" cy="94" r="9" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.2"/><text x="158" y="98" text-anchor="middle">Q</text>';
    s += '<circle cx="173" cy="183" r="9" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.2"/><text x="173" y="187" text-anchor="middle">R</text>';
    s += '</g>';
    s += '<line x1="128" y1="94" x2="133" y2="80" stroke="var(--ink)" stroke-width="1"/>';
    s += '<line x1="152" y1="94" x2="147" y2="88" stroke="var(--ink)" stroke-width="1"/>';
    s += '<line x1="173" y1="174" x2="173" y2="170" stroke="var(--ink)" stroke-width="1"/>';
    s += '</svg><figcaption>' + T.cap[lang] + '</figcaption></figure>';
    return s;
  }

  /* ---- Scaled inline SVG 3: Q13 Paper 1B EPSP/IPSP spatial summation trace (C2.2.13–14) ---- */
  function q13SummationSVG(lang) {
    var T = {
      aria: {
        en: "Membrane potential at an axon hillock under three combinations of excitatory (E1, E2) and inhibitory (I1) synaptic inputs",
        ja: "興奮性シナプス (E1, E2) と抑制性シナプス (I1) の3つの組み合わせによる軸索小丘の膜電位",
        zh: "在興奮性突觸 (E1、E2) 與抑制性突觸 (I1) 的三種組合下，軸突丘的膜電位變化"
      },
      yLbl: { en: "Axon hillock potential (mV)", ja: "軸索小丘の電位 (mV)", zh: "軸突丘電位 (mV)" },
      xLbl: { en: "Time (ms)", ja: "時間 (ms)", zh: "時間 (ms)" },
      thresh: { en: "Threshold (−55 mV)", ja: "閾値 (−55 mV)", zh: "閾值 (−55 mV)" },
      e1: { en: "E1 only", ja: "E1のみ", zh: "只有 E1" },
      e12: { en: "E1 + E2", ja: "E1 + E2", zh: "E1 + E2" },
      e12i: { en: "E1 + E2 + I1", ja: "E1 + E2 + I1", zh: "E1 + E2 + I1" },
      cap: {
        en: "Membrane potential at the axon hillock of a postsynaptic neuron when different combinations of presynaptic neurons fire (illustrative data).",
        ja: "異なる組み合わせのシナプス前ニューロンが興奮したときのシナプス後ニューロンの軸索小丘の膜電位（説明用データ）。",
        zh: "不同組合的突觸前神經元興奮時，突觸後神經元軸突丘的膜電位（示意數據）。"
      }
    };
    /* x: 65 to 425 (18 px per ms, 0..20 ms); y = 74 - 1.2 * mV (+30->38, 0->74, -55->140, -62->148, -67->154, -70->158, -80->170) */
    var s = '<figure><svg viewBox="0 0 460 230" role="img" aria-label="' + T.aria[lang] + '" style="width:100%;max-width:540px;background:var(--surface-2);border-radius:6px;font-family:var(--font-body,sans-serif)">';
    s += '<g stroke="var(--line)" stroke-width="0.8">';
    [26, 38, 74, 110, 158, 182].forEach(function (y) {
      s += '<line x1="65" y1="' + y + '" x2="425" y2="' + y + '"/>';
    });
    for (var ms = 0; ms <= 20; ms += 5) {
      var gx = 65 + ms * 18;
      s += '<line x1="' + gx + '" y1="26" x2="' + gx + '" y2="182"/>';
    }
    s += '</g>';
    s += '<path d="M65 24V182H430" fill="none" stroke="var(--ink)" stroke-width="1.6"/>';
    s += '<line x1="65" y1="140" x2="425" y2="140" stroke="var(--warn)" stroke-width="1.3" stroke-dasharray="5 4"/>';
    /* Trace:
       0-5 ms: E1 at t=2 ms (x=101) -> peaks at -62 mV (y=148) then returns to -70 (y=158) by t=5 ms (x=155)
       6-12 ms: E1+E2 at t=7 ms (x=191) -> reaches -55 at t=7.5 (x=200, y=140) -> peak +30 at t=8 (x=209, y=38) -> undershoot -78 at t=9 (x=227, y=168) -> -70 by t=11 (x=263, y=158)
       13-19 ms: E1+E2+I1 at t=14 ms (x=317) -> peaks only at -67 mV (y=154) and returns to -70 by t=18 (x=389) */
    s += '<path d="M65 158 L95 158 Q106 144 120 154 L145 158 L185 158 Q195 154 200 140 C204 115 206 38 209 38 C213 38 220 156 227 168 C236 171 248 160 263 158 L311 158 Q322 151 336 156 L365 158 L425 158" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/>';
    s += '<g font-size="10" fill="var(--ink)" text-anchor="end">';
    s += '<text x="60" y="42">+30</text><text x="60" y="78">0</text><text x="60" y="144">−55</text><text x="60" y="162">−70</text><text x="60" y="174">−80</text>';
    s += '</g>';
    s += '<g font-size="10" fill="var(--ink)" text-anchor="middle">';
    for (var m = 0; m <= 20; m += 5) {
      s += '<text x="' + (65 + m * 18) + '" y="196">' + m + '</text>';
    }
    s += '<text x="245" y="216" font-size="11" font-weight="600">' + T.xLbl[lang] + '</text>';
    s += '</g>';
    s += '<text x="16" y="106" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)" transform="rotate(-90 16 106)">' + T.yLbl[lang] + '</text>';
    s += '<text x="422" y="135" text-anchor="end" font-size="9.5" fill="var(--warn)">' + T.thresh[lang] + '</text>';
    s += '<g font-size="10" font-weight="600" fill="var(--ink)" text-anchor="middle">';
    s += '<text x="108" y="132">' + T.e1[lang] + '</text>';
    s += '<text x="209" y="29" fill="var(--accent)">' + T.e12[lang] + '</text>';
    s += '<text x="336" y="132">' + T.e12i[lang] + '</text>';
    s += '</g>';
    s += '</svg><figcaption>' + T.cap[lang] + '</figcaption></figure>';
    return s;
  }

  IB.registerTopic({
    id: "C2.2",
    slug: "c2-2",
    theme: "C",
    level: 2,
    ahlOnly: false,
    title: L("Neural signalling", "神経シグナル伝達", "神經訊號傳遞"),
    guidingQuestions: [
      L("How are electrical signals generated and moved within neurons?",
        "ニューロンの中で電気信号はどのように発生し、伝えられるか。",
        "神經元內如何產生並傳遞電訊號？"),
      L("How can neurons interact with other cells?",
        "ニューロンは他の細胞とどのように相互作用できるか。",
        "神經元如何與其他細胞相互作用？")
    ],
    summary: L(
      "Neurons transmit rapid electrical impulses called action potentials along nerve fibres by reversing and restoring the membrane potential established at rest by sodium–potassium pumps. At synapses, arriving impulses trigger calcium-dependent exocytosis of neurotransmitters that diffuse across the cleft to stimulate or inhibit the next cell. At HL you also explore voltage-gated ion channel kinetics, oscilloscope traces, saltatory conduction, synaptic drugs, summation, pain perception and consciousness as an emergent property.",
      "ニューロン (neuron) は、ナトリウム・カリウムポンプによって静止時に保たれた膜電位を急速に逆転・回復させることで、活動電位 (action potential) と呼ばれる電気信号を神経繊維に沿って伝えます。シナプス (synapse) では、到達したインパルスがカルシウム依存性の開口分泌 (exocytosis) を引き起こし、放出された神経伝達物質 (neurotransmitter) が間隙を拡散して次の細胞を興奮または抑制します。HLではさらに、電位依存性イオンチャネルの開閉、オシロスコープ波形、跳躍伝導、シナプスに作用する薬物、加重、痛覚の仕組み、創発特性としての意識を学びます。",
      "神經元 (neuron) 利用鈉鉀泵在靜息時建立膜電位，透過快速逆轉及恢復膜電位，沿神經纖維傳遞稱為動作電位 (action potential) 的電訊號。在突觸 (synapse) 處，到達的衝動會觸發依賴鈣離子的胞吐作用，釋出神經遞質 (neurotransmitter) 並擴散橫過突觸間隙，刺激或抑制下一個細胞。HL 還會深入探討電壓門控離子通道機制、示波器波形、跳躍傳導、影響突觸的化學物質、總和作用、痛覺感知，以及作為突現特性的意識。"
    ),

    sections: [
      {
        ref: "C2.2.1",
        ahl: false,
        heading: L("Neurons: cells that carry electrical impulses", "ニューロン：電気信号を伝える細胞", "神經元：傳遞電衝動的細胞"),
        body: L(
          "<p><strong>Neurons</strong> are specialised cells in the nervous system that generate and transmit rapid electrical impulses. Their elongated shape allows them to carry signals quickly over long distances between receptors, the central nervous system and effectors.</p>" +
          "<ul><li><strong>Cell body:</strong> contains the nucleus and most organelles (such as rough ER and mitochondria) to synthesise membrane proteins and neurotransmitters.</li>" +
          "<li><strong>Dendrites:</strong> short, branched extensions projecting from the cell body that receive incoming signals from other neurons or sensory receptors.</li>" +
          "<li><strong>Axon (nerve fibre):</strong> a single, long cytoplasmic fibre that conducts electrical impulses away from the cell body towards synaptic terminals, where it communicates with another neuron or an effector cell.</li></ul>",
          "<p><strong>ニューロン (neuron)</strong> は、神経系において電気的なインパルスを発生させ高速で伝える特殊化した細胞です。細長い構造により、受容器・中枢神経系・効果器の間で長距離の信号を素早く運べます。</p>" +
          "<ul><li><strong>細胞体 (cell body):</strong> 核と大部分の細胞小器官（粗面小胞体やミトコンドリアなど）を含み、膜タンパク質や神経伝達物質を合成します。</li>" +
          "<li><strong>樹状突起 (dendrites):</strong> 細胞体から伸びる短い枝分かれした突起で、他のニューロンや感覚受容器からの信号を受け取ります。</li>" +
          "<li><strong>軸索 (axon／神経繊維, nerve fibre):</strong> 細胞体から電気インパルスを遠ざかる向きに伝え、シナプス末端で別のニューロンや効果器細胞へ信号を渡す1本の長い細胞質突起です。</li></ul>",
          "<p><strong>神經元 (neuron)</strong> 是神經系統中專門產生和傳遞快速電衝動的細胞。其細長的外形讓它能迅速在感受器、中樞神經系統和效應器之間進行長距離訊號傳遞。</p>" +
          "<ul><li><strong>細胞體 (cell body)：</strong>含有細胞核及大部分細胞器（例如粗面內質網和線粒體），負責合成膜蛋白與神經遞質。</li>" +
          "<li><strong>樹突 (dendrites)：</strong>由細胞體伸出的短小分支突起，負責接收來自其他神經元或感覺受體的輸入訊號。</li>" +
          "<li><strong>軸突 (axon／神經纖維, nerve fibre)：</strong>一條細長的細胞質纖維，把電衝動由細胞體向外傳導至突觸末梢，與下一個神經元或效應器細胞溝通。</li></ul>"
        ),
        examTip: L(
          "Always state the direction of transmission clearly: dendrites receive incoming signals → cell body → axon (nerve fibre) carries impulses away to synaptic terminals.",
          "信号の向きを明確に書きます：樹状突起が受け取る → 細胞体 → 軸索（神経繊維）がシナプス末端へ送り出す。",
          "務必清楚說明訊號傳遞方向：樹突接收輸入訊號 → 細胞體 → 軸突（神經纖維）把衝動傳離細胞體至突觸末梢。"
        )
      },
      {
        ref: "C2.2.2–3",
        ahl: false,
        widget: "action-potential",
        widgetOptions: { tab: 0 },
        heading: L("Resting potential and nerve impulses as action potentials", "静止電位と活動電位としての神経インパルス", "靜息電位與作為動作電位的神經衝動"),
        body: L(
          "<p>When a neuron is not transmitting an impulse, there is an electrical voltage difference across its plasma membrane called the <strong>resting potential</strong>, typically around <strong>−70 mV</strong> (inside negative relative to the outside).</p>" +
          "<p><strong>How the resting potential is generated and maintained (C2.2.2):</strong></p>" +
          "<ul><li><strong>Sodium–potassium pump (Na<sup>+</sup>/K<sup>+</sup> pump):</strong> uses energy from <strong>ATP</strong> (active transport) to pump <strong>3 Na<sup>+</sup> ions out</strong> of the neuron and <strong>2 K<sup>+</sup> ions in</strong> per cycle. This establishes steep concentration gradients (high Na<sup>+</sup> outside, high K<sup>+</sup> inside) and directly removes more positive charge than it brings in.</li>" +
          "<li><strong>K<sup>+</sup> leak channels:</strong> the resting membrane is much more permeable to K<sup>+</sup> than to Na<sup>+</sup>. Some K<sup>+</sup> ions diffuse back out down their concentration gradient, making the outside more positive and leaving the inside more negative.</li>" +
          "<li><strong>Intracellular negatively charged proteins:</strong> large organic anions and proteins inside the cytoplasm cannot cross the membrane, contributing to the negative charge inside.</li></ul>" +
          "<p><strong>Action potentials (C2.2.3):</strong> A nerve impulse is an <strong>action potential</strong> — a rapid, temporary reversal of the membrane potential (inside briefly becomes positive) followed by rapid restoration back to the resting potential. This wave propagates along the nerve fibre without losing strength because it relies on ions crossing the membrane down the gradients maintained by the Na<sup>+</sup>/K<sup>+</sup> pump. (HL students examine the exact gated ion channels in C2.2.8.)</p>" +
          "<p>Use Tab 1 of the interactive below to inspect the resting ion gradients and trigger an impulse along the membrane.</p>",
          "<p>ニューロンがインパルスを伝えていないとき、細胞膜の内外には<strong>静止電位 (resting potential)</strong> と呼ばれる電位差があり、およそ <strong>−70 mV</strong>（外側に対して内側が負）に保たれています。</p>" +
          "<p><strong>静止電位が生じて維持される仕組み (C2.2.2)：</strong></p>" +
          "<ul><li><strong>ナトリウム・カリウムポンプ (sodium–potassium pump):</strong> <strong>ATP</strong> のエネルギーを使った能動輸送により、1サイクルで <strong>Na<sup>+</sup> を3個細胞外へ</strong>、<strong>K<sup>+</sup> を2個細胞内へ</strong>運びます。これにより急な濃度勾配（外に Na<sup>+</sup> が多く、内に K<sup>+</sup> が多い）をつくり、入る量より多くの正電荷を外へ出します。</li>" +
          "<li><strong>K<sup>+</sup> リークチャネル (K<sup>+</sup> leak channels):</strong> 静止時の膜は Na<sup>+</sup> より K<sup>+</sup> に対する透過性がずっと高く、一部の K<sup>+</sup> が濃度勾配に従って外へ漏れ出るため、内側がさらに負になります。</li>" +
          "<li><strong>細胞内の負に帯電したタンパク質:</strong> 細胞質内の大きな陰イオンやタンパク質は膜を通過できないため、細胞内の負電荷に寄与します。</li></ul>" +
          "<p><strong>活動電位 (C2.2.3)：</strong>神経インパルスは<strong>活動電位 (action potential)</strong> であり、膜電位が急速に逆転（内側が一時的に正になる）したあと、すばやく静止電位へ回復する現象です。Na<sup>+</sup>/K<sup>+</sup> ポンプが維持する濃度勾配を利用してイオンが膜を横切るため、強さを失わずに神経繊維に沿って伝播します。（HLでは C2.2.8 で具体的な電位依存性チャネルの働きを学びます。）</p>" +
          "<p>下のインタラクティブの最初のタブで、静止時のイオン分布と活動電位の発生を観察しましょう。</p>",
          "<p>當神經元沒有傳遞衝動時，質膜兩側存在稱為<strong>靜息電位 (resting potential)</strong> 的電壓差，通常約為 <strong>−70 mV</strong>（細胞內相對於細胞外帶負電）。</p>" +
          "<p><strong>靜息電位的產生與維持 (C2.2.2)：</strong></p>" +
          "<ul><li><strong>鈉鉀泵 (sodium–potassium pump)：</strong>利用 <strong>ATP</strong> 提供能量進行主動運輸，每個循環把 <strong>3 個 Na<sup>+</sup> 運出</strong>細胞，同時把 <strong>2 個 K<sup>+</sup> 運入</strong>細胞。這建立陡峭的濃度梯度（細胞外 Na<sup>+</sup> 高、細胞內 K<sup>+</sup> 高），並且運出的正電荷多於運入的。</li>" +
          "<li><strong>K<sup>+</sup> 滲漏通道 (K<sup>+</sup> leak channels)：</strong>靜息時膜對 K<sup>+</sup> 的透過性遠高於對 Na<sup>+</sup> 的透過性，部分 K<sup>+</sup> 順濃度梯度滲漏出細胞，使內部更帶負電。</li>" +
          "<li><strong>細胞內帶負電的蛋白質：</strong>細胞質內的大型有機陰離子和蛋白質無法穿過質膜，進一步增加細胞內的負電荷。</li></ul>" +
          "<p><strong>動作電位 (C2.2.3)：</strong>神經衝動就是<strong>動作電位 (action potential)</strong>——膜電位快速、短暫地逆轉（內部短暫轉為帶正電），隨即迅速恢復至靜息電位。由於它依賴鈉鉀泵維持的離子梯度讓離子穿過質膜，這股波動能沿神經纖維傳播而不減弱。（HL 學生會在 C2.2.8 深入學習電壓門控通道的細節。）</p>" +
          "<p>請使用下方互動工具的第一個分頁，觀察靜息離子梯度並觸發動作電位。</p>"
        ),
        examTip: L(
          "For full marks on resting potential (~−70 mV), include all three factors: active pumping of 3 Na⁺ out and 2 K⁺ in using ATP, K⁺ diffusing back out through leak channels, and large negatively charged proteins trapped inside.",
          "静止電位（約 −70 mV）の説明で満点を取るには、① ATP を使って Na⁺ 3個を外へ・K⁺ 2個を内へ能動輸送するポンプ、② リークチャネルを通る K⁺ の流出、③ 細胞内に留まる負電荷のタンパク質の3点を必ず書きます。",
          "解釋靜息電位（約 −70 mV）要拿滿分，需寫齊三點：消耗 ATP 主動泵出 3 個 Na⁺ 和泵入 2 個 K⁺、K⁺ 經滲漏通道擴散出細胞，以及細胞內無法穿膜的帶負電蛋白質。"
        )
      },
      {
        ref: "C2.2.4",
        ahl: false,
        heading: L("Factors affecting the speed of nerve impulses", "神経インパルスの伝導速度を左右する要因", "影響神經衝動傳導速度的因素"),
        body: L(
          "<p>The speed at which an action potential travels along an axon varies widely between organisms and neuron types. Two main structural features control conduction speed:</p>" +
          "<ul><li><strong>Myelination:</strong> Wrapping the axon in a fatty <strong>myelin sheath</strong> (formed by Schwann cells) electrically insulates the membrane, greatly increasing impulse speed.</li>" +
          "<li><strong>Axon diameter:</strong> A wider axon has a larger cross-sectional area of cytoplasm, which <strong>decreases internal resistance</strong> to ion movement along the inside of the fibre, increasing conduction speed.</li></ul>" +
          "<p><strong>Comparing invertebrate and vertebrate strategies:</strong></p>" +
          "<table><tr><th>Feature</th><th>Giant squid unmyelinated axon</th><th>Myelinated mammalian axon</th></tr>" +
          "<tr><td>Myelin sheath</td><td>Absent (unmyelinated)</td><td>Present (myelinated)</td></tr>" +
          "<tr><td>Typical axon diameter</td><td>Very large (~500–1000 µm)</td><td>Much smaller (~1–20 µm)</td></tr>" +
          "<tr><td>Conduction speed</td><td>Fast (~20–25 m s<sup>−1</sup>)</td><td>Very fast (~60–120 m s<sup>−1</sup>)</td></tr>" +
          "<tr><td>How speed is achieved</td><td>Huge diameter lowers internal resistance</td><td>Myelin insulation (explained by saltatory conduction at HL in C2.2.11)</td></tr></table>" +
          "<p>Because myelination achieves higher speeds with a tiny diameter, vertebrates can pack thousands of fast nerve fibres into compact nerves using far less space and energy than unmyelinated giant axons.</p>",
          "<p>活動電位が軸索を伝わる速度は、生物やニューロンの種類によって大きく異なります。伝導速度を決める主な構造的要因は2つあります。</p>" +
          "<ul><li><strong>髄鞘化 (myelination):</strong> シュワン細胞がつくる脂質に富む<strong>髄鞘 (myelin sheath)</strong> で軸索を包むと、膜が電気的に絶縁され、伝導速度が劇的に速くなります。</li>" +
          "<li><strong>軸索の直径 (axon diameter):</strong> 軸索が太いほど細胞質の断面積が大きくなり、繊維内部をイオンが移動するときの<strong>内部抵抗が減少</strong>するため、伝導速度が上がります。</li></ul>" +
          "<p><strong>無脊椎動物と脊椎動物の戦略の比較：</strong></p>" +
          "<table><tr><th>特徴</th><th>ダイオウイカの無髄軸索 (giant squid)</th><th>哺乳類の有髄軸索</th></tr>" +
          "<tr><td>髄鞘</td><td>なし（無髄, unmyelinated）</td><td>あり（有髄, myelinated）</td></tr>" +
          "<tr><td>代表的な直径</td><td>非常に太い（約 500–1000 µm）</td><td>はるかに細い（約 1–20 µm）</td></tr>" +
          "<tr><td>伝導速度</td><td>速い（約 20–25 m s<sup>−1</sup>）</td><td>非常に速い（約 60–120 m s<sup>−1</sup>）</td></tr>" +
          "<tr><td>高速化の仕組み</td><td>巨大な直径により内部抵抗を下げる</td><td>髄鞘の絶縁（HLの C2.2.11 で学ぶ跳躍伝導）</td></tr></table>" +
          "<p>髄鞘化は細い直径のまま高い速度を出せるため、脊椎動物は巨大軸索よりもはるかに少ない空間とエネルギーで、何千本もの速い神経繊維を細い神経に束ねることができます。</p>",
          "<p>動作電位沿軸突傳導的速度在不同生物和神經元之間差異很大，主要由兩個結構特徵決定：</p>" +
          "<ul><li><strong>髓鞘形成 (myelination)：</strong>以富含脂質的<strong>髓鞘 (myelin sheath)</strong>（由許旺細胞形成）包裹軸突可使膜電氣絕緣，大幅提高衝動傳導速度。</li>" +
          "<li><strong>軸突直徑 (axon diameter)：</strong>較粗的軸突擁有較大的細胞質橫截面積，可<strong>減低內部電阻</strong>，讓離子更順暢地沿纖維內部移動，從而提高速度。</li></ul>" +
          "<p><strong>無脊椎動物與脊椎動物策略的比較：</strong></p>" +
          "<table><tr><th>特徵</th><th>巨型烏賊無髓軸突 (giant squid)</th><th>哺乳動物有髓軸突</th></tr>" +
          "<tr><td>髓鞘</td><td>沒有（無髓, unmyelinated）</td><td>有（有髓, myelinated）</td></tr>" +
          "<tr><td>典型直徑</td><td>非常粗大（約 500–1000 µm）</td><td>細小得多（約 1–20 µm）</td></tr>" +
          "<tr><td>傳導速度</td><td>快（約 20–25 m s<sup>−1</sup>）</td><td>極快（約 60–120 m s<sup>−1</sup>）</td></tr>" +
          "<tr><td>加速機制</td><td>靠極大直徑減低內部電阻</td><td>靠髓鞘絕緣（HL C2.2.11 的跳躍傳導）</td></tr></table>" +
          "<p>由於髓鞘能在極細小的直徑下達到更快的速度，脊椎動物能以少得多的空間和能量，把數千條高速神經纖維緊密排列成神經。</p>"
        ),
        examTip: L(
          "Don't just say 'wider axons are faster' — state the physical reason: larger diameter decreases internal resistance to ion flow. When comparing giant squid vs mammalian axons, note that mammalian myelinated axons are much narrower yet faster.",
          "「太い軸索ほど速い」だけで終わらず、「直径が大きいと内部抵抗が下がるため」という理由まで書きましょう。イカと哺乳類の比較では、哺乳類の有髄軸索のほうがずっと細いのに速いことを明記します。",
          "不要只寫「較粗的軸突較快」，要寫出原因：「直徑較大能減低內部電阻」。比較巨型烏賊與哺乳動物軸突時，要指出哺乳動物有髓軸突細小得多卻傳得更快。"
        )
      },
      {
        ref: "C2.2.5",
        ahl: false,
        heading: L("Synapses: junctions between neurons and target cells", "シナプス：ニューロンと標的細胞の接合部", "突觸：神經元與目標細胞之間的接點"),
        body: L(
          "<p>A <strong>synapse</strong> is a junction across which a neuron communicates with another neuron or with an <strong>effector cell</strong> (such as a skeletal muscle fibre at a neuromuscular junction, or a secretory gland cell). At chemical synapses, the two cells do not touch directly; instead, the electrical impulse is converted into a chemical signal.</p>" +
          "<ul><li><strong>Presynaptic neuron:</strong> the sending neuron whose swollen axon terminal contains numerous mitochondria (supplying ATP) and membrane-bound <strong>synaptic vesicles</strong> filled with neurotransmitter molecules.</li>" +
          "<li><strong>Synaptic cleft:</strong> a narrow fluid-filled gap (about 20–40 nm wide) separating the presynaptic and postsynaptic membranes.</li>" +
          "<li><strong>Postsynaptic cell:</strong> the receiving neuron or effector cell whose plasma membrane carries specific <strong>receptor proteins</strong> complementary to the neurotransmitter.</li></ul>" +
          "<p>Because neurotransmitter vesicles exist only in the presynaptic terminal and receptors sit on the postsynaptic membrane, synapses ensure that nerve signals pass in <strong>one direction</strong>.</p>",
          "<p><strong>シナプス (synapse)</strong> とは、ニューロンが別のニューロンや<strong>効果器細胞 (effector cell)</strong>（神経筋接合部の骨格筋繊維や分泌腺細胞など）と情報をやり取りする接合部です。化学シナプスでは2つの細胞は直接触れ合わず、電気インパルスが化学信号に変換されます。</p>" +
          "<ul><li><strong>シナプス前ニューロン (presynaptic neuron):</strong> 信号を送る側で、ふくらんだ軸索末端には多数のミトコンドリア（ATP供給）と、神経伝達物質を入れた<strong>シナプス小胞 (synaptic vesicle)</strong> があります。</li>" +
          "<li><strong>シナプス間隙 (synaptic cleft):</strong> シナプス前膜とシナプス後膜を隔てる約 20–40 nm の狭い液体で満たされたすき間です。</li>" +
          "<li><strong>シナプス後細胞 (postsynaptic cell):</strong> 信号を受け取る側のニューロンまたは効果器細胞で、膜に神経伝達物質と特異的に結合する<strong>受容体タンパク質 (receptor protein)</strong> をもちます。</li></ul>" +
          "<p>小胞はシナプス前側だけにあり、受容体はシナプス後側にあるため、シナプスでは信号が<strong>一方向</strong>にのみ伝わります。</p>",
          "<p><strong>突觸 (synapse)</strong> 是神經元與另一個神經元或與<strong>效應器細胞 (effector cell)</strong>（例如神經肌肉接合處的骨骼肌纖維或腺細胞）傳遞訊息的接點。在化學突觸中，兩個細胞並不直接相連，而是把電衝動轉化為化學訊號。</p>" +
          "<ul><li><strong>突觸前神經元 (presynaptic neuron)：</strong>發出訊號的神經元，其軸突末梢內有大量線粒體（提供 ATP）以及裝滿神經遞質分子的<strong>突觸囊泡 (synaptic vesicle)</strong>。</li>" +
          "<li><strong>突觸間隙 (synaptic cleft)：</strong>分隔突觸前膜與突觸後膜的狹窄充滿液體的空隙（約 20–40 nm 闊）。</li>" +
          "<li><strong>突觸後細胞 (postsynaptic cell)：</strong>接收訊號的神經元或效應器細胞，其質膜上帶有與神經遞質互補的特定<strong>受容體蛋白 (receptor protein)</strong>。</li></ul>" +
          "<p>由於囊泡只存在於突觸前末梢，而受體位於突觸後膜上，突觸確保訊號只能沿<strong>單一方向</strong>傳遞。</p>"
        )
      },
      {
        ref: "C2.2.6–7",
        ahl: false,
        widget: "action-potential",
        widgetOptions: { tab: 1 },
        heading: L("Neurotransmitter release and excitatory postsynaptic potentials", "神経伝達物質の放出と興奮性シナプス後電位", "神經遞質的釋放與興奮性突觸後電位"),
        body: L(
          "<p>Transmission across a chemical synapse takes place in two linked stages: calcium-triggered release from the presynaptic membrane (C2.2.6) and receptor binding on the postsynaptic membrane (C2.2.7).</p>" +
          "<p><strong>1. Presynaptic neurotransmitter release (C2.2.6):</strong></p>" +
          "<ol><li>An action potential arrives at the presynaptic terminal and depolarises the presynaptic membrane.</li>" +
          "<li>This opens <strong>voltage-gated Ca<sup>2+</sup> channels</strong> in the presynaptic membrane.</li>" +
          "<li><strong>Ca<sup>2+</sup> ions diffuse into</strong> the presynaptic cytoplasm down their concentration gradient.</li>" +
          "<li>The influx of Ca<sup>2+</sup> causes <strong>synaptic vesicles</strong> to move to and fuse with the presynaptic membrane, releasing neurotransmitter into the synaptic cleft by <strong>exocytosis</strong>.</li>" +
          "<li>Neurotransmitter molecules diffuse rapidly across the short synaptic cleft down their concentration gradient.</li></ol>" +
          "<p><strong>2. Excitatory postsynaptic potential (EPSP) with acetylcholine (C2.2.7):</strong></p>" +
          "<ol><li><strong>Acetylcholine (ACh)</strong> binds to specific receptor proteins (ligand-gated Na<sup>+</sup> channels) on the postsynaptic membrane.</li>" +
          "<li>These channels open, allowing <strong>Na<sup>+</sup> ions to diffuse into</strong> the postsynaptic cell.</li>" +
          "<li>Influx of positive Na<sup>+</sup> depolarises the postsynaptic membrane, creating a local <strong>excitatory postsynaptic potential (EPSP)</strong>. If depolarisation reaches the <strong>threshold</strong>, an action potential is triggered in the postsynaptic neuron (or contraction in a muscle fibre).</li>" +
          "<li><strong>Clearing the cleft:</strong> To prevent continuous stimulation and allow rapid resetting, acetylcholine is broken down quickly by the enzyme <strong>acetylcholinesterase</strong> into acetate and choline (which are taken back up to resynthesise ACh using ATP). Other neurotransmitters are cleared directly by <strong>reuptake</strong> transporters into the presynaptic neuron.</li></ol>" +
          "<p>Switch to Tab 2 in the interactive below to step through Ca<sup>2+</sup> entry, vesicle exocytosis, ACh binding and enzymatic breakdown.</p>",
          "<p>化学シナプスでの伝達は、シナプス前膜からのカルシウム依存的な放出 (C2.2.6) と、シナプス後膜の受容体への結合 (C2.2.7) という2つの段階からなります。</p>" +
          "<p><strong>1. シナプス前膜からの神経伝達物質の放出 (C2.2.6)：</strong></p>" +
          "<ol><li>活動電位がシナプス前末端に届き、シナプス前膜を脱分極させます。</li>" +
          "<li>これによりシナプス前膜の<strong>電位依存性 Ca<sup>2+</sup> チャネル (voltage-gated Ca<sup>2+</sup> channels)</strong> が開きます。</li>" +
          "<li><strong>Ca<sup>2+</sup> イオンが濃度勾配に従って細胞質へ流入</strong>します。</li>" +
          "<li>Ca<sup>2+</sup> の流入によって<strong>シナプス小胞</strong>がシナプス前膜と融合し、<strong>開口分泌 (exocytosis)</strong> により神経伝達物質がシナプス間隙へ放出されます。</li>" +
          "<li>神経伝達物質分子は狭いシナプス間隙を濃度勾配に従って素早く拡散します。</li></ol>" +
          "<p><strong>2. アセチルコリンによる興奮性シナプス後電位 (EPSP) (C2.2.7)：</strong></p>" +
          "<ol><li><strong>アセチルコリン (acetylcholine, ACh)</strong> がシナプス後膜の特異的な受容体（リガンド依存性 Na<sup>+</sup> チャネル）に結合します。</li>" +
          "<li>チャネルが開き、<strong>Na<sup>+</sup> イオンがシナプス後細胞内へ流入</strong>します。</li>" +
          "<li>正電荷の Na<sup>+</sup> が入ることでシナプス後膜が脱分極し、局所的な<strong>興奮性シナプス後電位 (EPSP)</strong> が生じます。脱分極が<strong>閾値</strong>に達すると、シナプス後ニューロンで活動電位（筋繊維では収縮）が発生します。</li>" +
          "<li><strong>間隙からの除去：</strong>持続的な興奮を防いで次の信号に備えるため、アセチルコリンは酵素<strong>アセチルコリンエステラーゼ (acetylcholinesterase)</strong> によって酢酸とコリンに素早く分解され、回収されて ATP を用いて再合成されます。他の神経伝達物質は輸送体による<strong>再取り込み (reuptake)</strong> で回収されます。</li></ol>" +
          "<p>下のインタラクティブの2つ目のタブで、Ca<sup>2+</sup> 流入、小胞の開口分泌、ACh 結合と分解の流れを確認しましょう。</p>",
          "<p>化學突觸的傳遞分為兩個相連步驟：突觸前膜的鈣離子觸發釋放 (C2.2.6)，以及突觸後膜的受體結合 (C2.2.7)。</p>" +
          "<p><strong>1. 突觸前膜釋放神經遞質 (C2.2.6)：</strong></p>" +
          "<ol><li>動作電位到達突觸前末梢，使突觸前膜去極化。</li>" +
          "<li>這使突觸前膜上的<strong>電壓門控 Ca<sup>2+</sup> 通道 (voltage-gated Ca<sup>2+</sup> channels)</strong> 打開。</li>" +
          "<li><strong>Ca<sup>2+</sup> 離子順濃度梯度擴散進入</strong>突觸前細胞質。</li>" +
          "<li>Ca<sup>2+</sup> 流入促使<strong>突觸囊泡</strong>移向並與突觸前膜融合，以<strong>胞吐作用 (exocytosis)</strong> 把神經遞質釋放至突觸間隙。</li>" +
          "<li>神經遞質分子順濃度梯度迅速擴散橫過狹窄的突觸間隙。</li></ol>" +
          "<p><strong>2. 乙酰膽鹼與興奮性突觸後電位 (EPSP) (C2.2.7)：</strong></p>" +
          "<ol><li><strong>乙酰膽鹼 (acetylcholine, ACh)</strong> 與突觸後膜上特定的受體蛋白（配體門控 Na<sup>+</sup> 通道）結合。</li>" +
          "<li>通道打開，讓 <strong>Na<sup>+</sup> 離子擴散進入</strong>突觸後細胞。</li>" +
          "<li>帶正電的 Na<sup>+</sup> 流入令突觸後膜去極化，產生局部的<strong>興奮性突觸後電位 (EPSP)</strong>。若去極化達到<strong>閾值</strong>，便會在突觸後神經元觸發動作電位（或在肌纖維引起收縮）。</li>" +
          "<li><strong>清除突觸間隙：</strong>為防止持續刺激並讓突觸重置，乙酰膽鹼會迅速被<strong>乙酰膽鹼酯酶 (acetylcholinesterase)</strong> 分解為乙酸和膽鹼（再攝取後利用 ATP 重新合成 ACh）。其他神經遞質則直接藉突觸前膜的轉運體進行<strong>再攝取 (reuptake)</strong> 清除。</li></ol>" +
          "<p>請切換至下方互動工具的第二個分頁，逐步觀察 Ca<sup>2+</sup> 流入、囊泡胞吐、ACh 結合與酶促分解。</p>"
        ),
        examTip: L(
          "Keep the two ions separate: Ca²⁺ enters the presynaptic terminal (triggers exocytosis); Na⁺ enters the postsynaptic cell (causes depolarisation / EPSP). Also distinguish acetylcholine (neurotransmitter) from acetylcholinesterase (enzyme).",
          "2つのイオンの役割を混同しないこと：Ca²⁺ はシナプス前末端に入って開口分泌を起こし、Na⁺ はシナプス後細胞に入って脱分極（EPSP）を起こします。アセチルコリン（神経伝達物質）とアセチルコリンエステラーゼ（分解酵素）も区別しましょう。",
          "切勿混淆兩種離子：Ca²⁺ 進入突觸前末梢（觸發胞吐）；Na⁺ 進入突觸後細胞（引起去極化 / EPSP）。亦要分辨乙酰膽鹼（神經遞質）與乙酰膽鹼酯酶（分解酶）。"
        )
      },
      {
        ref: "C2.2.8",
        ahl: true,
        heading: L("Depolarisation, repolarisation and the refractory period", "活動電位における脱分極・再分極と不応期", "動作電位中的去極化、復極化與不應期"),
        body: L(
          "<p>An action potential is driven by two kinds of <strong>voltage-gated ion channel</strong> in the axon membrane opening and closing in a strict sequence:</p>" +
          "<table><tr><th>Phase</th><th>Approximate potential</th><th>Channel state &amp; ion movement</th></tr>" +
          "<tr><td>1. Resting state</td><td>−70 mV</td><td>Voltage-gated Na<sup>+</sup> and K<sup>+</sup> channels closed; Na<sup>+</sup>/K<sup>+</sup> pump and K<sup>+</sup> leak maintain resting potential</td></tr>" +
          "<tr><td>2. Depolarisation</td><td>−55 mV → +30 mV</td><td>Reaching <strong>threshold (−55 mV)</strong> opens <strong>voltage-gated Na<sup>+</sup> channels</strong>; Na<sup>+</sup> floods <strong>in</strong> down its electrochemical gradient (positive feedback opens more Na<sup>+</sup> channels)</td></tr>" +
          "<tr><td>3. Repolarisation</td><td>+30 mV → −70 mV</td><td>Voltage-gated Na<sup>+</sup> channels <strong>inactivate</strong> (stop Na<sup>+</sup> entry); <strong>voltage-gated K<sup>+</sup> channels</strong> open so K<sup>+</sup> floods <strong>out</strong>, restoring negative charge inside</td></tr>" +
          "<tr><td>4. Hyperpolarisation (undershoot)</td><td>~−80 mV → −70 mV</td><td>Voltage-gated K<sup>+</sup> channels close slowly, letting extra K<sup>+</sup> out before closing; Na<sup>+</sup>/K<sup>+</sup> pumps and leak channels restore −70 mV</td></tr></table>" +
          "<p><strong>The refractory period:</strong> Immediately after an action potential, voltage-gated Na<sup>+</sup> channels stay <strong>inactivated</strong> briefly (absolute refractory period) and the membrane is hyperpolarised (relative refractory period), so another impulse cannot easily be triggered. This ensures <strong>one-way propagation</strong> along the axon and keeps impulses separate, setting a maximum firing frequency.</p>",
          "<p>活動電位は、軸索膜にある2種類の<strong>電位依存性イオンチャネル (voltage-gated ion channels)</strong> が決まった順序で開閉することで生じます。</p>" +
          "<table><tr><th>段階</th><th>およその電位</th><th>チャネルの状態とイオンの動き</th></tr>" +
          "<tr><td>1. 静止状態</td><td>−70 mV</td><td>電位依存性 Na<sup>+</sup>・K<sup>+</sup> チャネルは閉鎖。Na<sup>+</sup>/K<sup>+</sup> ポンプと K<sup>+</sup> リークが静止電位を維持</td></tr>" +
          "<tr><td>2. 脱分極 (depolarisation)</td><td>−55 mV → +30 mV</td><td><strong>閾値 (−55 mV)</strong> に達すると<strong>電位依存性 Na<sup>+</sup> チャネル</strong>が開き、Na<sup>+</sup> が電気化学的勾配に従って<strong>流入</strong>（正のフィードバックでさらに多くの Na<sup>+</sup> チャネルが開く）</td></tr>" +
          "<tr><td>3. 再分極 (repolarisation)</td><td>+30 mV → −70 mV</td><td>電位依存性 Na<sup>+</sup> チャネルが<strong>不活性化</strong>（流入停止）し、<strong>電位依存性 K<sup>+</sup> チャネル</strong>が開いて K<sup>+</sup> が<strong>流出</strong>、内部が負に戻る</td></tr>" +
          "<tr><td>4. 過分極 (hyperpolarisation)</td><td>約 −80 mV → −70 mV</td><td>電位依存性 K<sup>+</sup> チャネルの閉鎖が遅いため過剰に K<sup>+</sup> が流出。その後閉じてポンプとリークで −70 mV に戻る</td></tr></table>" +
          "<p><strong>不応期 (refractory period)：</strong>活動電位の直後、電位依存性 Na<sup>+</sup> チャネルがしばらく<strong>不活性化</strong>されたままになり（絶対不応期）、さらに膜が過分極するため（相対不応期）、すぐには次の活動電位を起こせません。これにより軸索での<strong>一方向への伝導</strong>が保たれ、個々のインパルスが分離されて最大頻度が決まります。</p>",
          "<p>動作電位由軸突膜上兩種<strong>電壓門控離子通道 (voltage-gated ion channels)</strong> 按嚴格次序開關所驅動：</p>" +
          "<table><tr><th>階段</th><th>約略電位</th><th>通道狀態與離子移動</th></tr>" +
          "<tr><td>1. 靜息狀態</td><td>−70 mV</td><td>電壓門控 Na<sup>+</sup> 和 K<sup>+</sup> 通道關閉；鈉鉀泵與 K<sup>+</sup> 滲漏維持靜息電位</td></tr>" +
          "<tr><td>2. 去極化 (depolarisation)</td><td>−55 mV → +30 mV</td><td>達到<strong>閾值 (−55 mV)</strong> 時<strong>電壓門控 Na<sup>+</sup> 通道</strong>打開；Na<sup>+</sup> 順電化學梯度湧<strong>入</strong>（正反饋打開更多 Na<sup>+</sup> 通道）</td></tr>" +
          "<tr><td>3. 復極化 (repolarisation)</td><td>+30 mV → −70 mV</td><td>電壓門控 Na<sup>+</sup> 通道<strong>失活</strong>（停止 Na<sup>+</sup> 進入）；<strong>電壓門控 K<sup>+</sup> 通道</strong>打開，K<sup>+</sup> 湧<strong>出</strong>，恢復內部負電</td></tr>" +
          "<tr><td>4. 超極化 (hyperpolarisation)</td><td>約 −80 mV → −70 mV</td><td>電壓門控 K<sup>+</sup> 通道關閉較慢，額外 K<sup>+</sup> 流出後才關閉；鈉鉀泵與滲漏通道恢復 −70 mV</td></tr></table>" +
          "<p><strong>不應期 (refractory period)：</strong>動作電位剛結束時，電壓門控 Na<sup>+</sup> 通道短暫處於<strong>失活</strong>狀態（絕對不應期），膜亦處於超極化（相對不應期），使膜難以立刻再次產生衝動。這確保衝動沿軸突<strong>單向傳導</strong>，並保持每個衝動分明，限制最高發放頻率。</p>"
        ),
        examTip: L(
          "Use precise channel wording: at +30 mV, voltage-gated Na⁺ channels inactivate (rather than merely closing) while voltage-gated K⁺ channels open. Remember both roles of the refractory period: one-way travel and keeping impulses separate.",
          "表現を正確に：+30 mV 付近では電位依存性 Na⁺ チャネルは「不活性化 (inactivate)」し、電位依存性 K⁺ チャネルが開きます。不応期の役割（一方向伝導とインパルスの分離）も両方を挙げましょう。",
          "用詞要準確：在 +30 mV 附近，電壓門控 Na⁺ 通道會「失活」（不只是關閉），同時電壓門控 K⁺ 通道打開。記住不應期的兩個作用：單向傳導及分隔開每個衝動。"
        )
      },
      {
        ref: "C2.2.9",
        ahl: true,
        heading: L("Propagation by local currents", "局所電流による活動電位の伝導", "局部電流傳導動作電位"),
        body: L(
          "<p>Once an action potential is triggered at one region of an axon, it moves along the entire nerve fibre by <strong>local currents</strong> without losing amplitude:</p>" +
          "<ol><li>At the active region (near +30 mV), Na<sup>+</sup> ions have flooded in, making the inside temporarily positive compared with the adjacent resting region (−70 mV).</li>" +
          "<li><strong>Lateral diffusion:</strong> Positive Na<sup>+</sup> ions diffuse sideways inside the cytoplasm (axoplasm) towards the negatively charged resting region just ahead, while extracellular ions shift in the opposite direction outside the membrane. This movement of charge is a <strong>local current</strong>.</li>" +
          "<li><strong>Depolarising the next patch:</strong> The local current reduces the negative charge inside the adjacent resting membrane until it reaches <strong>threshold (−55 mV)</strong>, opening its voltage-gated Na<sup>+</sup> channels and firing a full new action potential there.</li>" +
          "<li><strong>Why it travels one way only:</strong> Local currents spread in both directions, but the membrane region immediately <em>behind</em> the action potential has just repolarised and is in its <strong>refractory period</strong> (inactivated Na<sup>+</sup> channels). It cannot fire again, so the impulse propagates strictly forwards.</li></ol>",
          "<p>軸索のある場所で活動電位が生じると、大きさ（振幅）を保ったまま<strong>局所電流 (local currents)</strong> によって神経繊維全体へ伝わります。</p>" +
          "<ol><li>活動電位が起きている部位（約 +30 mV）では Na<sup>+</sup> が流入して内側が一時的に正になっており、隣り合う静止部位（−70 mV）は負のままです。</li>" +
          "<li><strong>横方向への拡散：</strong>正の Na<sup>+</sup> イオンが軸索内の細胞質を横方向へ拡散して前方の負に帯電した静止部位へ移動し、細胞外でも電荷が逆向きに移動して<strong>局所電流</strong>が生じます。</li>" +
          "<li><strong>隣の領域の脱分極：</strong>この局所電流が隣の静止膜を<strong>閾値 (−55 mV)</strong> まで脱分極させ、そこの電位依存性 Na<sup>+</sup> チャネルを開いて新たな活動電位を引き起こします。</li>" +
          "<li><strong>一方向にだけ進む理由：</strong>局所電流自体は両方向に流れますが、<em>すぐ後ろ</em>の領域は再分極したばかりの<strong>不応期</strong>（Na<sup>+</sup> チャネルが不活性化）にあるため再び興奮できず、インパルスは前方へのみ進みます。</li></ol>",
          "<p>動作電位在軸突某處觸發後，會透過<strong>局部電流 (local currents)</strong> 沿整條神經纖維傳播而不減弱幅度：</p>" +
          "<ol><li>在正發生動作電位的區域（約 +30 mV），Na<sup>+</sup> 湧入使細胞內短暫帶正電，而相鄰的靜息區域仍帶負電（−70 mV）。</li>" +
          "<li><strong>橫向擴散：</strong>帶正電的 Na<sup>+</sup> 在軸突細胞質內向側面擴散，流向前面帶負電的靜息區域，膜外離子則向相反方向移動，形成<strong>局部電流</strong>。</li>" +
          "<li><strong>令下一區去極化：</strong>局部電流使相鄰靜息膜去極化至<strong>閾值 (−55 mV)</strong>，打開該處的電壓門控 Na<sup>+</sup> 通道，觸發一個全新的完整動作電位。</li>" +
          "<li><strong>為何只向單一方向傳導：</strong>局部電流雖會向兩側擴散，但緊接在衝動<em>後方</em>的區域剛完成復極化，正處於<strong>不應期</strong>（Na<sup>+</sup> 通道失活），無法再次興奮，因此衝動只會向前傳播。</li></ol>"
        )
      },
      {
        ref: "C2.2.10",
        ahl: true,
        heading: L("Oscilloscope traces of resting and action potentials", "オシロスコープによる静止電位と活動電位の波形", "示波器上的靜息電位與動作電位波形"),
        body: L(
          "<p>An <strong>oscilloscope</strong> plots <strong>membrane potential (mV)</strong> on the vertical axis against <strong>time (ms)</strong> on the horizontal axis, allowing you to measure voltage changes across an axon membrane in real time.</p>" +
          "<figure>" + oscTraceSVG("en") + "<figcaption>Typical oscilloscope trace for one action potential showing threshold (−55 mV) and peak (+30 mV).</figcaption></figure>" +
          "<p><strong>How to read oscilloscope traces in exams:</strong></p>" +
          "<ul><li><strong>Identify phases:</strong> flat baseline at −70 mV (resting potential), dashed line around −55 mV (threshold), steep rise to +30 mV (depolarisation), steep fall (repolarisation) and dip below −70 mV (hyperpolarisation).</li>" +
          "<li><strong>All-or-nothing principle:</strong> If a stimulus does not reach threshold (dashed sub-threshold curve), no action potential fires. Once threshold is reached, every action potential reaches the <strong>same peak voltage</strong> regardless of stimulus intensity.</li>" +
          "<li><strong>Impulse frequency:</strong> Stronger stimuli do <em>not</em> make taller spikes — instead they increase the <strong>frequency</strong> of action potentials (spikes closer together). To calculate frequency in impulses s<sup>−1</sup> (Hz), divide 1 by the time interval between consecutive peaks in <em>seconds</em> (divide ms by 1000). For example, peaks 5.0 ms apart = 0.005 s → 1 ÷ 0.005 = <strong>200 impulses s<sup>−1</sup></strong>.</li></ul>",
          "<p><strong>オシロスコープ (oscilloscope)</strong> は縦軸に<strong>膜電位 (mV)</strong>、横軸に<strong>時間 (ms)</strong> を取り、軸索膜の電位変化をリアルタイムで表示します。</p>" +
          "<figure>" + oscTraceSVG("ja") + "<figcaption>閾値 (−55 mV) とピーク (+30 mV) を示す典型的な活動電位のオシロスコープ波形。</figcaption></figure>" +
          "<p><strong>試験でのオシロスコープ波形の読み取り方：</strong></p>" +
          "<ul><li><strong>各段階の特定：</strong>−70 mV の平坦な基準線（静止電位）、−55 mV 付近（閾値）、+30 mV への急上昇（脱分極）、急降下（再分極）、−70 mV を下回るくぼみ（過分極）。</li>" +
          "<li><strong>全か無かの法則 (all-or-nothing principle)：</strong>刺激が閾値に届かなければ（破線の曲線）活動電位は起きません。いったん閾値に達すると、刺激の強さに関わらず活動電位は常に<strong>同じ大きさ（ピーク電位）</strong>になります。</li>" +
          "<li><strong>インパルスの頻度：</strong>強い刺激を与えても山が高くはならず、代わりに活動電位の<strong>頻度（1秒あたりの回数）</strong>が増えます。頻度（impulses s<sup>−1</sup> または Hz）を求めるには、隣り合うピークの間隔を<em>秒</em>（ms ÷ 1000）に直し、1 をその時間で割ります（例：間隔 5.0 ms = 0.005 s → 1 ÷ 0.005 = <strong>200 impulses s<sup>−1</sup></strong>）。</li></ul>",
          "<p><strong>示波器 (oscilloscope)</strong> 的縱軸顯示<strong>膜電位 (mV)</strong>，橫軸顯示<strong>時間 (ms)</strong>，能實時記錄軸突膜的電位變化。</p>" +
          "<figure>" + oscTraceSVG("zh") + "<figcaption>顯示閾值 (−55 mV) 和峰值 (+30 mV) 的典型動作電位示波器波形。</figcaption></figure>" +
          "<p><strong>在考試中解讀示波器波形：</strong></p>" +
          "<ul><li><strong>辨認各階段：</strong>−70 mV 的水平基線（靜息電位）、約 −55 mV（閾值）、急升至 +30 mV（去極化）、急降（復極化）及跌穿 −70 mV 的凹陷（超極化）。</li>" +
          "<li><strong>全或無定律 (all-or-nothing principle)：</strong>若刺激未達閾值（虛線所示），不會產生動作電位；一旦達到閾值，無論刺激多強，每次動作電位都會達到<strong>相同的峰值電壓</strong>。</li>" +
          "<li><strong>衝動頻率：</strong>較強的刺激<em>不會</em>令波峰變高，而是增加動作電位的<strong>頻率</strong>（波峰之間距離縮短）。要計算頻率（impulses s<sup>−1</sup> 或 Hz），先把相鄰波峰的時間間隔換算成<em>秒</em>（ms 除以 1000），再用 1 除以該秒數（例如間隔 5.0 ms = 0.005 s → 1 ÷ 0.005 = <strong>200 impulses s<sup>−1</sup></strong>）。</li></ul>"
        ),
        examTip: L(
          "Always convert milliseconds (ms) to seconds (s) by dividing by 1000 before calculating frequency (1 ÷ period in s = Hz or impulses s⁻¹). Remember: stronger stimulus = higher frequency, NOT higher amplitude.",
          "頻度を計算するときは、必ず ms を 1000 で割って秒 (s) に直してから 1 ÷ 周期(s) を計算しましょう。強い刺激＝頻度増加（高さは不変）です。",
          "計算頻率前，務必先把毫秒 (ms) 除以 1000 換算為秒 (s)，再計算 1 ÷ 週期 (s)。記住：較強刺激＝頻率增加，而非波幅變大。"
        )
      },
      {
        ref: "C2.2.11",
        ahl: true,
        heading: L("Saltatory conduction in myelinated fibres", "有髄神経繊維における跳躍伝導", "有髓神經纖維中的跳躍傳導"),
        body: L(
          "<p>In myelinated nerve fibres, <strong>Schwann cells</strong> wrap many layers of lipid-rich membrane around the axon to form a <strong>myelin sheath</strong>. Between adjacent Schwann cells are short exposed gaps called <strong>nodes of Ranvier</strong>.</p>" +
          "<ul><li><strong>Electrical insulation:</strong> The fatty myelin sheath blocks ion movement across the membrane along the covered segments (internodes).</li>" +
          "<li><strong>Clustered channels and pumps:</strong> Voltage-gated Na<sup>+</sup> and K<sup>+</sup> channels and Na<sup>+</sup>/K<sup>+</sup> pumps are concentrated specifically at the <strong>nodes of Ranvier</strong>.</li>" +
          "<li><strong>Jumping local currents:</strong> When an action potential fires at one node of Ranvier, Na<sup>+</sup> ions cannot leak out across the insulated internode, so the <strong>local current</strong> travels rapidly inside the axon straight to the next node of Ranvier, depolarising it to threshold.</li></ul>" +
          "<p>Because the action potential effectively jumps from one node of Ranvier to the next — a process called <strong>saltatory conduction</strong> — conduction is much faster (up to ~120 m s<sup>−1</sup>) and uses less ATP because ions only cross the membrane at the nodes.</p>",
          "<p>有髄神経繊維では、<strong>シュワン細胞 (Schwann cells)</strong> が脂質に富む細胞膜を軸索に何重にも巻きつけて<strong>髄鞘 (myelin sheath)</strong> をつくります。隣り合うシュワン細胞の間には、軸索膜が露出した<strong>ランビエ絞輪 (nodes of Ranvier)</strong> と呼ばれる隙間があります。</p>" +
          "<ul><li><strong>電気的絶縁：</strong>脂質の髄鞘が覆っている区間では、イオンが膜を横切って移動できません。</li>" +
          "<li><strong>チャネルとポンプの集中：</strong>電位依存性 Na<sup>+</sup>・K<sup>+</sup> チャネルと Na<sup>+</sup>/K<sup>+</sup> ポンプは<strong>ランビエ絞輪</strong>に集中して存在します。</li>" +
          "<li><strong>跳び越える局所電流：</strong>あるランビエ絞輪で活動電位が起こると、絶縁された区間からイオンが漏れ出ないため、<strong>局所電流</strong>が軸索内部を次のランビエ絞輪まで一気に流れ、そこを閾値まで脱分極させます。</li></ul>" +
          "<p>このように活動電位がランビエ絞輪から次の絞輪へ跳ぶように伝わる<strong>跳躍伝導 (saltatory conduction)</strong> により、伝導は大幅に高速化（最大約 120 m s<sup>−1</sup>）し、イオンの出入りが絞輪に限られるため ATP の消費も節約されます。</p>",
          "<p>在有髓神經纖維中，<strong>許旺細胞 (Schwann cells)</strong> 把多層富含脂質的膜包裹在軸突周圍，形成<strong>髓鞘 (myelin sheath)</strong>。相鄰許旺細胞之間留有裸露的間隙，稱為<strong>郎飛氏結 (nodes of Ranvier)</strong>。</p>" +
          "<ul><li><strong>電氣絕緣：</strong>脂肪質的髓鞘阻止離子在被覆蓋的節間區段穿過質膜。</li>" +
          "<li><strong>通道與泵集中分布：</strong>電壓門控 Na<sup>+</sup> 和 K<sup>+</sup> 通道及鈉鉀泵高度集中在<strong>郎飛氏結</strong>。</li>" +
          "<li><strong>跳躍的局部電流：</strong>當一個郎飛氏結產生動作電位時，離子無法從絕緣的節間區段漏出，因此<strong>局部電流</strong>沿軸突內部迅速傳至下一個郎飛氏結，使其去極化至閾值。</li></ul>" +
          "<p>動作電位看似由一個郎飛氏結跳到下一個郎飛氏結，稱為<strong>跳躍傳導 (saltatory conduction)</strong>。這使傳導速度快得多（高達約 120 m s<sup>−1</sup>），而且離子只在結處進出膜，因此亦節省用於鈉鉀泵的 ATP。</p>"
        )
      },
      {
        ref: "C2.2.12",
        ahl: true,
        heading: L("Effects of exogenous chemicals on synaptic transmission", "外因性化学物質がシナプス伝達に与える影響", "外源性化學物質對突觸傳遞的影響"),
        body: L(
          "<p><strong>Exogenous chemicals</strong> originate outside the body (such as pesticides, toxins and recreational drugs) and can alter synaptic transmission by targeting receptors, enzymes or reuptake transporters. You need two specific examples:</p>" +
          "<ul><li><strong>Neonicotinoids (insecticides):</strong> Neonicotinoids (such as imidacloprid) bind <strong>irreversibly to acetylcholine receptors</strong> on postsynaptic membranes in insects. Because <strong>acetylcholinesterase cannot break them down</strong>, the receptors cannot respond normally to acetylcholine (after brief overstimulation they desensitise/stay blocked), <strong>blocking synaptic transmission</strong> and causing paralysis and death in insects. (They bind far more weakly to vertebrate acetylcholine receptors, though they pose serious risks to non-target pollinators such as bees.)</li>" +
          "<li><strong>Cocaine (stimulant drug):</strong> In brain synapses that use the neurotransmitter <strong>dopamine</strong>, cocaine binds to and <strong>blocks dopamine reuptake transporters</strong> on the presynaptic membrane. Dopamine cannot be cleared back into the presynaptic neuron, so it accumulates in the synaptic cleft and continues to bind postsynaptic receptors, <strong>prolonging and amplifying postsynaptic stimulation</strong>.</li></ul>",
          "<p><strong>外因性化学物質 (exogenous chemicals)</strong> とは生体の外から入る化学物質（殺虫剤や薬物など）であり、受容体・酵素・再取り込み輸送体に作用してシナプス伝達を変化させます。次の2つの具体例が必要です。</p>" +
          "<ul><li><strong>ネオニコチノイド (neonicotinoids, 殺虫剤)：</strong>イミダクロプリドなどのネオニコチノイドは、昆虫のシナプス後膜にある<strong>アセチルコリン受容体に不可逆的に結合</strong>します。<strong>アセチルコリンエステラーゼによって分解されない</strong>ため、受容体がアセチルコリンに正常に応答できなくなり（一時的な過剰刺激のあと遮断され）、<strong>シナプス伝達を遮断</strong>して昆虫を麻痺・致死させます。（哺乳類の受容体への結合はずっと弱いものの、ミツバチなどの花粉媒介者への影響が問題となっています。）</li>" +
          "<li><strong>コカイン (cocaine, 覚醒剤)：</strong>神経伝達物質<strong>ドーパミン (dopamine)</strong> を使う脳のシナプスで、コカインはシナプス前膜にある<strong>ドーパミン再取り込み輸送体 (reuptake transporters) に結合して阻害</strong>します。ドーパミンがシナプス間隙から回収されなくなるため、間隙に蓄積してシナプス後受容体に結合し続け、<strong>シナプス後細胞の刺激を延長・増強</strong>します。</li></ul>",
          "<p><strong>外源性化學物質 (exogenous chemicals)</strong> 來自體外（例如殺蟲劑、毒素和藥物），可透過作用於受體、酶或再攝取轉運體來干擾突觸傳遞。你必須掌握兩個指定例子：</p>" +
          "<ul><li><strong>新菸鹼類殺蟲劑 (neonicotinoids)：</strong>這類殺蟲劑會<strong>不可逆地結合</strong>到昆蟲突觸後膜上的<strong>乙酰膽鹼受體</strong>。由於<strong>乙酰膽鹼酯酶無法將其分解</strong>，受體在短暫過度刺激後便失去反應並被佔據，導致正常乙酰膽鹼無法發揮作用，<strong>阻斷突觸傳遞</strong>，使昆蟲癱瘓死亡。（它們對脊椎動物受體的親和力低得多，但對蜜蜂等授粉昆蟲構成嚴重威脅。）</li>" +
          "<li><strong>可卡因 (cocaine)：</strong>在腦部使用神經遞質<strong>多巴胺 (dopamine)</strong> 的突觸中，可卡因會結合並<strong>阻斷突觸前膜上的多巴胺再攝取轉運體</strong>。多巴胺無法被快速回收入突觸前神經元，因而留在突觸間隙並持續結合突觸後受體，<strong>延長並增強突觸後刺激</strong>。</li></ul>"
        ),
        examTip: L(
          "Name the exact molecular target for each chemical: neonicotinoids bind irreversibly to insect acetylcholine receptors (blocking transmission); cocaine blocks dopamine reuptake transporters (prolonging stimulation).",
          "それぞれの標的分子を正確に：ネオニコチノイド＝昆虫のアセチルコリン受容体に不可逆的結合（伝達遮断）、コカイン＝ドーパミン再取り込み輸送体を阻害（刺激延長）。",
          "準確指出每種化學物質的作用目標：新菸鹼類殺蟲劑＝不可逆結合昆蟲乙酰膽鹼受體（阻斷傳遞）；可卡因＝阻斷多巴胺再攝取轉運體（延長刺激）。"
        )
      },
      {
        ref: "C2.2.13–14",
        ahl: true,
        heading: L("Inhibitory neurotransmitters and summation", "抑制性神経伝達物質と加重", "抑制性神經遞質與總和作用"),
        body: L(
          "<p><strong>Inhibitory postsynaptic potentials (IPSPs) (C2.2.13):</strong> Not all synapses excite the next neuron. <strong>Inhibitory neurotransmitters</strong> bind to postsynaptic receptors and open ion channels that make the inside of the membrane <strong>more negative</strong> than the resting potential — a <strong>hyperpolarisation</strong> called an <strong>inhibitory postsynaptic potential (IPSP)</strong>:</p>" +
          "<ul><li>Opening <strong>Cl<sup>−</sup> channels</strong> allows negatively charged chloride ions to diffuse <strong>into</strong> the cell.</li>" +
          "<li>Opening <strong>K<sup>+</sup> channels</strong> allows positively charged potassium ions to diffuse <strong>out</strong> of the cell.</li></ul>" +
          "<p>Either movement pulls the membrane potential further away from the −55 mV threshold (e.g. from −70 mV down to −76 mV), making an action potential <em>less likely</em>.</p>" +
          "<p><strong>Summation (C2.2.14):</strong> A single neuron in the brain or spinal cord receives inputs at thousands of excitatory and inhibitory synapses at once. A single EPSP is usually too small to reach threshold alone. All incoming EPSPs (depolarising) and IPSPs (hyperpolarising) are added together at the <strong>axon hillock</strong> (the junction where the axon leaves the cell body):</p>" +
          "<ul><li><strong>Spatial summation:</strong> Simultaneous inputs arriving from <strong>several different presynaptic neurons</strong> at different synapses add together.</li>" +
          "<li><strong>Temporal summation:</strong> Rapid, repeated impulses arriving in quick succession from <strong>one presynaptic neuron</strong> add together before the previous potential fades.</li></ul>" +
          "<p>Only if the net summed potential depolarises the axon hillock to threshold (~−55 mV) will an all-or-nothing action potential fire along the axon.</p>",
          "<p><strong>抑制性シナプス後電位 (IPSP) (C2.2.13)：</strong>すべてのシナプスが次のニューロンを興奮させるわけではありません。<strong>抑制性神経伝達物質 (inhibitory neurotransmitters)</strong> がシナプス後受容体に結合すると、膜の内側を静止電位よりも<strong>さらに負にする</strong>イオンチャネルが開き、<strong>過分極 (hyperpolarisation)</strong> すなわち<strong>抑制性シナプス後電位 (IPSP)</strong> が生じます。</p>" +
          "<ul><li><strong>Cl<sup>−</sup> チャネル</strong>が開くと、負の塩化物イオンが細胞<strong>内へ流入</strong>します。</li>" +
          "<li><strong>K<sup>+</sup> チャネル</strong>が開くと、正のカリウムイオンが細胞<strong>外へ流出</strong>します。</li></ul>" +
          "<p>どちらの場合も膜電位が −55 mV の閾値から遠ざかる（例：−70 mV から −76 mV へ下がる）ため、活動電位が起こり<em>にくく</em>なります。</p>" +
          "<p><strong>加重 (summation) (C2.2.14)：</strong>脳や脊髄の1つのニューロンには、興奮性と抑制性の多数のシナプスが同時に入力しています。1回の EPSP だけでは通常閾値に届きません。届いたすべての EPSP（脱分極）と IPSP（過分極）が、細胞体から軸索が出る付け根の<strong>軸索小丘 (axon hillock)</strong> で足し合わされます。</p>" +
          "<ul><li><strong>空間的加重 (spatial summation):</strong> <strong>複数の異なるシナプス前ニューロン</strong>から同時に届いた入力が合算されること。</li>" +
          "<li><strong>時間的加重 (temporal summation):</strong> <strong>1つのシナプス前ニューロン</strong>から短い間隔で連続して届いた入力が、前の電位が消える前に積み重なること。</li></ul>" +
          "<p>EPSP と IPSP を合算した結果が軸索小丘を閾値（約 −55 mV）まで脱分極させたときにだけ、全か無かの活動電位が発生します。</p>",
          "<p><strong>抑制性突觸後電位 (IPSP) (C2.2.13)：</strong>並非所有突觸都會刺激下一個神經元。<strong>抑制性神經遞質 (inhibitory neurotransmitters)</strong> 與突觸後受體結合後，會打開令細胞內部比靜息電位<strong>更負</strong>的離子通道，產生<strong>超極化 (hyperpolarisation)</strong>，稱為<strong>抑制性突觸後電位 (IPSP)</strong>：</p>" +
          "<ul><li>打開 <strong>Cl<sup>−</sup> 通道</strong>，讓帶負電的氯離子擴散<strong>進入</strong>細胞。</li>" +
          "<li>打開 <strong>K<sup>+</sup> 通道</strong>，讓帶正電的鉀離子擴散<strong>流出</strong>細胞。</li></ul>" +
          "<p>兩種情況都會令膜電位更遠離 −55 mV 閾值（例如由 −70 mV 降至 −76 mV），使動作電位<em>更難</em>觸發。</p>" +
          "<p><strong>總和作用 (summation) (C2.2.14)：</strong>腦部或脊髓內一個神經元通常同時接收數千個興奮性及抑制性突觸的輸入。單一次 EPSP 一般不足以達到閾值。所有傳入的 EPSP（去極化）與 IPSP（超極化）會在細胞體連接軸突的<strong>軸突丘 (axon hillock)</strong> 處相加：</p>" +
          "<ul><li><strong>空間總和 (spatial summation)：</strong>來自<strong>多條不同突觸前神經元</strong>於不同突觸同時到達的輸入疊加起來。</li>" +
          "<li><strong>時間總和 (temporal summation)：</strong>來自<strong>同一條突觸前神經元</strong>在短時間內連續快速發出的衝動，在前一次電位消退前疊加起來。</li></ul>" +
          "<p>只有當淨總和電位把軸突丘去極化至閾值（約 −55 mV）時，才會觸發全或無的動作電位。</p>"
        ),
        examTip: L(
          "Contrast spatial (multiple presynaptic neurons at once) and temporal (one presynaptic neuron firing repeatedly in quick succession) summation, and mention that both EPSPs and IPSPs sum at the axon hillock.",
          "空間的加重（複数のニューロンから同時）と時間的加重（1つのニューロンから連続して）を対比させ、EPSP と IPSP の両方が軸索小丘で合算されることを書きます。",
          "清楚對比空間總和（多條突觸前神經元同時輸入）與時間總和（同一條突觸前神經元快速連續發放），並指出 EPSP 與 IPSP 會在軸突丘處相加。"
        )
      },
      {
        ref: "C2.2.15",
        ahl: true,
        heading: L("Perception of pain", "痛覚の受容と知覚", "痛覺的感知"),
        body: L(
          "<p><strong>Pain</strong> warns an animal of tissue damage or dangerous conditions. Pain is detected in the skin (and other tissues) by specialised sensory neurons whose unmyelinated, branching tips form <strong>free nerve endings</strong> called <strong>pain receptors (nociceptors)</strong>.</p>" +
          "<ul><li><strong>Harmful stimuli detected:</strong> Nociceptors respond to dangerously <strong>high heat</strong>, <strong>acid</strong> (high H<sup>+</sup> concentration), <strong>mechanical tissue damage</strong> (and chemicals released by damaged cells), or chemical irritants such as <strong>capsaicin</strong> (the active compound in chilli peppers, which opens the same heat-sensitive channel).</li>" +
          "<li><strong>Transduction to impulse:</strong> These stimuli open <strong>positively charged ion channels</strong> in the free nerve ending membrane, allowing positive ions (such as Na<sup>+</sup> and Ca<sup>2+</sup>) to flow in and depolarise the membrane.</li>" +
          "<li><strong>Pathway to perception:</strong> When depolarisation reaches threshold, action potentials fire along the <strong>sensory neuron</strong> to the <strong>spinal cord</strong>, and interneurons relay impulses up to the <strong>cerebral cortex</strong> of the brain, where pain is consciously perceived.</li></ul>" +
          "<p>Notice how this differs from an unconscious pain reflex (C3.1.9): a spinal reflex withdraws the limb before impulses even reach conscious awareness in the cerebral cortex.</p>",
          "<p><strong>痛み (pain)</strong> は組織の損傷や危険な状態を動物に知らせます。皮膚などの組織では、分岐した<strong>自由神経終末 (free nerve endings)</strong> をもつ感覚ニューロンの先端が<strong>痛覚受容器（侵害受容器, nociceptors）</strong>として働きます。</p>" +
          "<ul><li><strong>検出される有害刺激：</strong>侵害受容器は危険な<strong>高温</strong>、<strong>酸</strong>（高い H<sup>+</sup> 濃度）、<strong>組織の物理的損傷</strong>（および損傷細胞が放出する化学物質）、さらに唐辛子の辛味成分である<strong>カプサイシン (capsaicin)</strong>（高温と同じチャネルを開く）などを検出します。</li>" +
          "<li><strong>電気信号への変換：</strong>これらの刺激により自由神経終末の膜にある<strong>陽イオンチャネル</strong>が開き、Na<sup>+</sup> や Ca<sup>2+</sup> などの陽イオンが流入して膜が脱分極します。</li>" +
          "<li><strong>知覚までの経路：</strong>脱分極が閾値に達すると、<strong>感覚ニューロン (sensory neuron)</strong> に沿って<strong>脊髄 (spinal cord)</strong> へ活動電位が伝わり、介在ニューロンを経て脳の<strong>大脳皮質 (cerebral cortex)</strong> へ送られて痛みとして意識的に知覚されます。</li></ul>" +
          "<p>無意識の痛み反射 (C3.1.9) とは異なり、痛みの意識的な知覚は大脳皮質に信号が到達して初めて起こります。</p>",
          "<p><strong>痛覺 (pain)</strong> 警示動物組織受損或環境危險。皮膚等組織內的感覺神經元末端形成分支的<strong>游離神經末梢 (free nerve endings)</strong>，作為<strong>痛覺受體 (pain receptors / nociceptors)</strong>。</p>" +
          "<ul><li><strong>偵測的有害刺激：</strong>痛覺受體對危險的<strong>高溫</strong>、<strong>酸性物質</strong>（高 H<sup>+</sup> 濃度）、<strong>組織損傷</strong>（及受損細胞釋出的化學物質），以及辣椒中的<strong>辣椒素 (capsaicin)</strong>（能打開與高溫相同的離子通道）作出反應。</li>" +
          "<li><strong>轉化為神經衝動：</strong>這些刺激打開游離神經末梢膜上的<strong>陽離子通道</strong>，讓 Na<sup>+</sup>、Ca<sup>2+</sup> 等正離子流入，使受體膜去極化。</li>" +
          "<li><strong>傳導與感知路徑：</strong>去極化達到閾值後，動作電位沿<strong>感覺神經元 (sensory neuron)</strong> 傳至<strong>脊髓 (spinal cord)</strong>，再經中間神經元上行傳遞至腦部的<strong>大腦皮層 (cerebral cortex)</strong>，形成有意識的痛覺感知。</li></ul>" +
          "<p>這有別於無意識的痛覺反射 (C3.1.9)：脊髓反射在訊號抵達大腦皮層引起意識感知之前便已縮回肢體。</p>"
        )
      },
      {
        ref: "C2.2.16",
        ahl: true,
        heading: L("Consciousness as an emergent property", "創発特性としての意識", "意識作為突現特性"),
        body: L(
          "<p><strong>Consciousness</strong> is the subjective awareness of oneself, one's thoughts and the surrounding environment. Understanding how physical brain activity creates conscious experience is one of biology's deepest questions.</p>" +
          "<ul><li><strong>Not present in single neurons:</strong> Studying an individual neuron in isolation reveals only membrane potentials, ion channels, EPSPs, IPSPs and action potentials — no single neuron is conscious.</li>" +
          "<li><strong>Emergent property:</strong> Consciousness is an <strong>emergent property</strong> that arises only from the complex interactions, feedback loops and synchronised firing of billions of interconnected neurons across networks in the brain.</li></ul>" +
          "<p>Just as a single water molecule cannot be 'wet' and an isolated enzyme cannot be 'alive', consciousness exists only at the level of the integrated neural network.</p>",
          "<p><strong>意識 (consciousness)</strong> とは、自己や自分の思考、周囲の環境を主観的に自覚している状態です。脳の物理的な活動がどのように意識を生み出すかは、生物学における最も深い問いの1つです。</p>" +
          "<ul><li><strong>単一のニューロンには存在しない：</strong>1個のニューロンだけを取り出して調べても、膜電位やイオンチャネル、EPSP・IPSP、活動電位が見られるだけで、単一のニューロンに意識はありません。</li>" +
          "<li><strong>創発特性 (emergent property)：</strong>意識は、脳内で互いに結合した何十億ものニューロンが複雑なネットワークをつくり、相互作用や同期した発火を行うことで初めて現れる<strong>創発特性</strong>です。</li></ul>" +
          "<p>1個の水分子に「ぬれている」という性質がなく、単離された酵素1つに「生命」がないのと同様に、意識も統合された神経ネットワークのレベルで初めて成立します。</p>",
          "<p><strong>意識 (consciousness)</strong> 是對自我、自身思想及周圍環境的主觀覺察。腦部的物理活動如何產生意識體驗，是生物學最深奧的問題之一。</p>" +
          "<ul><li><strong>單一神經元不具備意識：</strong>單獨研究一個神經元，只能看到膜電位、離子通道、EPSP、IPSP 與動作電位；沒有任何單一神經元擁有意識。</li>" +
          "<li><strong>突現特性 (emergent property)：</strong>意識是一種<strong>突現特性</strong>，只會從腦部數十億個互連神經元構成的複雜網絡中，透過神經元之間的相互作用、反饋迴路與同步放電才湧現出來。</li></ul>" +
          "<p>正如單一個水分子沒有「濕潤」的性質、單一酶分子不構成「生命」一樣，意識只存在於整合的神經網絡層次。</p>"
        )
      }
    ],

    natureOfScience: [
      L(
        "Use of models and specialised technology: oscilloscope recordings, patch-clamp measurements of single ion channels, and giant squid axons (wide enough for internal microelectrodes) allowed scientists to uncover the ionic mechanisms of resting and action potentials.",
        "モデルと専門技術の利用：オシロスコープ記録、単一イオンチャネルを測るパッチクランプ法、および微小電極を挿入できるほど太いイカの巨大軸索というモデル系により、静止電位と活動電位のイオン機構が解明されました。",
        "模型與專門技術的運用：示波器記錄、量度單一離子通道的膜片鉗技術，以及粗大到可插入微電極的烏賊巨型軸突模型，讓科學家揭示了靜息電位與動作電位的離子機制。"
      ),
      L(
        "Correlation vs causation: brain imaging and electrode recordings reveal strong correlations between specific neural firing patterns and conscious experiences, but correlation alone does not prove how neural network activity causes subjective consciousness.",
        "相関と因果の区別：脳画像や電極記録は、特定の神経活動パターンと意識体験との強い相関を示しますが、相関だけではネットワーク活動がどのように主観的意識を引き起こすかを証明したことにはなりません。",
        "相關性與因果關係：腦部成像與電極記錄顯示特定神經放電模式與意識體驗之間存在強烈相關性，但單靠相關性並不能證明神經網絡活動如何引起主觀意識。"
      )
    ],

    keyTerms: [
      {
        ahl: false,
        term: L("neuron", "ニューロン（神経細胞）", "神經元"),
        def: L("An electrically excitable cell of the nervous system consisting of a cell body, dendrites and an axon (nerve fibre).", "細胞体・樹状突起・軸索（神経繊維）からなり、電気インパルスを伝える神経系の細胞。", "由細胞體、樹突和軸突（神經纖維）組成、能傳遞電衝動的神經系統細胞。")
      },
      {
        ahl: false,
        term: L("resting potential", "静止電位", "靜息電位"),
        def: L("The membrane potential across a non-conducting neuron (~−70 mV, inside negative), maintained by Na⁺/K⁺ pumps, K⁺ leak and intracellular negative proteins.", "興奮していないニューロンの膜電位（約 −70 mV、内側が負）。Na⁺/K⁺ ポンプ、K⁺ の漏れ出し、細胞内の負電荷タンパク質により維持される。", "不傳導衝動時神經元的膜電位（約 −70 mV，內部為負），由鈉鉀泵、K⁺ 滲漏及細胞內負電蛋白質維持。")
      },
      {
        ahl: false,
        term: L("sodium–potassium pump", "ナトリウム・カリウムポンプ", "鈉鉀泵"),
        def: L("An active-transport membrane pump using ATP to move 3 Na⁺ out and 2 K⁺ into the neuron each cycle, establishing resting ion gradients.", "ATP を使って1サイクルごとに Na⁺ 3個を細胞外へ、K⁺ 2個を細胞内へ能動輸送し、静止時のイオン勾配をつくる膜タンパク質。", "利用 ATP 在每個循環將 3 個 Na⁺ 泵出、2 個 K⁺ 泵入神經元的主動運輸膜泵，用以建立靜息離子梯度。")
      },
      {
        ahl: false,
        term: L("action potential", "活動電位", "動作電位"),
        def: L("A rapid, temporary reversal and restoration of membrane potential that propagates along a nerve fibre as a nerve impulse.", "膜電位が急速に逆転し回復する現象で、神経インパルスとして神経繊維に沿って伝播する。", "膜電位快速、短暫逆轉及恢復的變化，作為神經衝動沿神經纖維傳播。")
      },
      {
        ahl: false,
        term: L("myelin sheath", "髄鞘", "髓鞘"),
        def: L("Insulating lipid layers wrapped around an axon by Schwann cells, increasing the speed of nerve impulse conduction.", "シュワン細胞が軸索に巻きついてつくる絶縁性の脂質層で、神経インパルスの伝導速度を速める。", "由許旺細胞包裹軸突形成的絕緣脂質層，能提高神經衝動的傳導速度。")
      },
      {
        ahl: false,
        term: L("synapse", "シナプス", "突觸"),
        def: L("A junction between two neurons, or between a neuron and an effector cell, consisting of a presynaptic neuron, synaptic cleft and postsynaptic cell.", "2つのニューロン間、またはニューロンと効果器細胞間の接合部。シナプス前ニューロン・シナプス間隙・シナプス後細胞からなる。", "兩個神經元之間或神經元與效應器細胞之間的接點，由突觸前神經元、突觸間隙和突觸後細胞組成。")
      },
      {
        ahl: false,
        term: L("neurotransmitter", "神経伝達物質", "神經遞質"),
        def: L("A chemical messenger released from presynaptic vesicles by exocytosis that diffuses across the synaptic cleft to bind postsynaptic receptors.", "シナプス前小胞から開口分泌で放出され、シナプス間隙を拡散してシナプス後受容体に結合する化学伝達物質。", "由突觸前囊泡藉胞吐釋出、擴散橫過突觸間隙並結合突觸後受體的化學信使。")
      },
      {
        ahl: false,
        term: L("excitatory postsynaptic potential (EPSP)", "興奮性シナプス後電位 (EPSP)", "興奮性突觸後電位 (EPSP)"),
        def: L("A local depolarisation of the postsynaptic membrane (e.g. caused by acetylcholine opening Na⁺ channels), moving the potential closer to threshold.", "アセチルコリンが Na⁺ チャネルを開くことなどで生じるシナプス後膜の局所的な脱分極で、膜電位を閾値に近づける。", "突觸後膜的局部去極化（例如乙酰膽鹼打開 Na⁺ 通道所致），使膜電位更接近閾值。")
      },
      {
        ahl: true,
        term: L("threshold potential", "閾値電位", "閾值電位"),
        def: L("The critical membrane potential (~−55 mV) at which voltage-gated Na⁺ channels open, triggering an all-or-nothing action potential.", "電位依存性 Na⁺ チャネルが開いて全か無かの活動電位が発生する臨界膜電位（約 −55 mV）。", "觸發電壓門控 Na⁺ 通道打開以產生全或無動作電位的臨界膜電位（約 −55 mV）。")
      },
      {
        ahl: true,
        term: L("depolarisation", "脱分極", "去極化"),
        def: L("A shift in membrane potential towards a less negative or positive value (up to ~+30 mV during an action potential as Na⁺ floods into the axon).", "膜電位がより正の側へ変化すること（活動電位では Na⁺ の流入により約 +30 mV に達する）。", "膜電位轉向較不負或正值（動作電位期間因 Na⁺ 湧入軸突而升至約 +30 mV）。")
      },
      {
        ahl: true,
        term: L("repolarisation", "再分極", "復極化"),
        def: L("Restoration of the negative resting membrane potential after depolarisation as Na⁺ channels inactivate and voltage-gated K⁺ channels open so K⁺ exits.", "Na⁺ チャネルが不活性化し、電位依存性 K⁺ チャネルが開いて K⁺ が流出することで、膜電位が負の値へ戻ること。", "Na⁺ 通道失活且電壓門控 K⁺ 通道打開使 K⁺ 流出後，膜電位恢復至負值的過程。")
      },
      {
        ahl: true,
        term: L("hyperpolarisation", "過分極", "超極化"),
        def: L("A membrane potential more negative than the resting potential (e.g. during action potential undershoot or an IPSP).", "静止電位よりもさらに負側に傾いた膜電位（活動電位の末尾や IPSP でみられる）。", "膜電位變得比靜息電位更負（例如動作電位末段的過衝下墜或 IPSP 時）。")
      },
      {
        ahl: true,
        term: L("refractory period", "不応期", "不應期"),
        def: L("The brief period after an action potential when voltage-gated Na⁺ channels are inactivated and the membrane is hyperpolarised, preventing backward travel and limiting impulse frequency.", "活動電位の直後、Na⁺ チャネルの不活性化や過分極により再興奮しにくい期間。逆流を防ぎ頻度を制限する。", "動作電位後因 Na⁺ 通道失活及超極化而難以再興奮的短暫時期，可防止逆向傳導並限制衝動頻率。")
      },
      {
        ahl: true,
        term: L("node of Ranvier", "ランビエ絞輪", "郎飛氏結"),
        def: L("An unmyelinated gap between Schwann cells along a myelinated axon where voltage-gated channels and Na⁺/K⁺ pumps are concentrated.", "有髄軸索でシュワン細胞の間に露出している隙間。電位依存性チャネルと Na⁺/K⁺ ポンプが集中する。", "有髓軸突上相鄰許旺細胞之間的無髓鞘間隙，集中分布電壓門控通道和鈉鉀泵。")
      },
      {
        ahl: true,
        term: L("saltatory conduction", "跳躍伝導", "跳躍傳導"),
        def: L("Rapid propagation of an action potential in a myelinated axon as local currents jump from one node of Ranvier to the next.", "有髄軸索において、局所電流がランビエ絞輪から次の絞輪へ跳び越えるように伝わる高速な伝導方式。", "有髓軸突中局部電流由一個郎飛氏結跳躍至下一個郎飛氏結的快速傳導方式。")
      },
      {
        ahl: true,
        term: L("inhibitory postsynaptic potential (IPSP)", "抑制性シナプス後電位 (IPSP)", "抑制性突觸後電位 (IPSP)"),
        def: L("A local hyperpolarisation of the postsynaptic membrane (via Cl⁻ influx or K⁺ efflux), moving the potential further from threshold.", "Cl⁻ の流入や K⁺ の流出によってシナプス後膜が過分極し、膜電位が閾値から遠ざかること。", "因 Cl⁻ 流入或 K⁺ 流出使突觸後膜超極化，令膜電位更遠離閾值。")
      },
      {
        ahl: true,
        term: L("summation", "加重", "總和作用"),
        def: L("The integration of multiple EPSPs and IPSPs at the axon hillock, either across different synapses at once (spatial) or rapidly from one synapse (temporal).", "複数の EPSP と IPSP が軸索小丘で足し合わされること。空間的加重（同時・複数箇所）と時間的加重（連続・1か所）がある。", "多個 EPSP 與 IPSP 在軸突丘處整合疊加，包括空間總和（多個突觸同時輸入）及時間總和（單一突觸快速連續輸入）。")
      }
    ],

    misconceptions: [
      {
        wrong: L(
          "The Na⁺/K⁺ pump causes depolarisation and repolarisation during each action potential spike.",
          "活動電位の脱分極と再分極は、Na⁺/K⁺ ポンプがイオンをくみ出すことで直接起きる。",
          "每次動作電位的去極化和復極化都是由鈉鉀泵直接泵送離子引起的。"
        ),
        right: L(
          "Depolarisation and repolarisation happen passively by facilitated diffusion through voltage-gated Na⁺ and K⁺ channels. The ATP-driven Na⁺/K⁺ pump works continuously to maintain and restore the concentration gradients.",
          "脱分極と再分極は、電位依存性 Na⁺・K⁺ チャネルを通る受動的な促進拡散で起こります。ATP を使う Na⁺/K⁺ ポンプは濃度勾配を維持・回復するために働き続けます。",
          "去極化和復極化是經電壓門控 Na⁺ 和 K⁺ 通道進行的被動易化擴散；耗用 ATP 的鈉鉀泵則持續運作以建立及恢復離子濃度梯度。"
        )
      },
      {
        wrong: L(
          "A nerve impulse is a stream of electrons flowing down the axon like electricity in a wire.",
          "神経インパルスは、導線の中を流れる電流のように電子が軸索に沿って流れる現象である。",
          "神經衝動就像電線中的電流一樣，是電子沿軸突流動。"
        ),
        right: L(
          "A nerve impulse is a self-propagating wave of membrane potential reversal caused by Na⁺ and K⁺ ions moving across the membrane, not electrons flowing along the fibre.",
          "神経インパルスは、電子ではなく Na⁺ や K⁺ などのイオンが膜を横切って移動することで起こる膜電位の逆転の波です。",
          "神經衝動並不是電子流動，而是由 Na⁺ 和 K⁺ 離子橫跨質膜移動所引起的膜電位逆轉與恢復的連鎖波動。"
        )
      },
      {
        wrong: L(
          "During saltatory conduction, the action potential jumps across synapses from one neuron to the next.",
          "跳躍伝導では、活動電位がシナプスを跳び越えて次のニューロンへ直接伝わる。",
          "跳躍傳導是指動作電位跳過突觸，直接由一個神經元傳到下一個神經元。"
        ),
        right: L(
          "Saltatory conduction happens inside a single myelinated neuron: local currents jump from node of Ranvier to node of Ranvier. Transmission between different neurons crosses a synaptic cleft using neurotransmitters.",
          "跳躍伝導は1本の有髄軸索の内部でランビエ絞輪から次の絞輪へ跳ぶ現象です。別のニューロンへの伝達は神経伝達物質による化学シナプスで行われます。",
          "跳躍傳導發生在單一有髓神經元的軸突內，由一個郎飛氏結跳到下一個郎飛氏結；神經元之間的傳遞則依賴神經遞質橫過突觸間隙。"
        )
      },
      {
        wrong: L(
          "A stronger stimulus generates a larger action potential with a higher peak voltage.",
          "強い刺激を与えると、より高いピーク電位をもつ大きな活動電位が発生する。",
          "較強的刺激會產生峰值電壓更高的動作電位。"
        ),
        right: L(
          "Action potentials are all-or-nothing: every spike peaks at roughly +30 mV once threshold is reached. A stronger stimulus increases the frequency of action potentials, not their amplitude.",
          "活動電位は全か無かの法則に従い、閾値に達すれば常に約 +30 mV の同じ高さになります。刺激の強さは大きさではなく頻度（回数/秒）に反映されます。",
          "動作電位遵循全或無定律：一旦達到閾值，每次波峰都約為 +30 mV。較強的刺激會增加動作電位的頻率，而非波幅。"
        )
      },
      {
        wrong: L(
          "Every time acetylcholine is released at a synapse, the postsynaptic neuron must fire an action potential.",
          "シナプスでアセチルコリンが放出されれば、必ずシナプス後ニューロンに活動電位が起きる。",
          "每次突觸釋出乙酰膽鹼，突觸後神經元就一定會發放動作電位。"
        ),
        right: L(
          "Acetylcholine produces a local EPSP, which only triggers a postsynaptic action potential if summation of all EPSPs and IPSPs brings the axon hillock to threshold (−55 mV); acetylcholinesterase also breaks ACh down quickly.",
          "アセチルコリンがつくるのは局所的な EPSP であり、すべての EPSP と IPSP の加重が軸索小丘で閾値 (−55 mV) に達したときにだけ活動電位が生じます。ACh は速やかに分解もされます。",
          "乙酰膽鹼只引起局部 EPSP，必須經所有 EPSP 與 IPSP 總和後在軸突丘達到閾值 (−55 mV)，才會觸發動作電位；且 ACh 會迅速被分解。"
        )
      }
    ],

    beyondSyllabus: [
      L(
        "You do not need to calculate equilibrium or resting potentials using the Nernst equation or the Goldman–Hodgkin–Katz equation.",
        "ネルンストの式やゴールドマン・ホジキン・カッツの式を使って平衡電位や膜電位を計算する必要はありません。",
        "你不需要使用能斯特方程式或高曼－霍奇金－卡茨方程式計算平衡電位或膜電位。"
      ),
      L(
        "You do not need the anatomical names of spinal pain pathways such as the spinothalamic tract or specific nuclei of the thalamus.",
        "脊髄視床路（spinothalamic tract）など脊髄内の上行性痛覚伝導路の詳しい解剖学名や視床の神経核名は不要です。",
        "你不需要背誦脊髓丘腦束等上行痛覺傳導徑路或丘腦特定核團的解剖學名稱。"
      ),
      L(
        "You do not need the detailed synthesis, breakdown or molecular structure of GABA or glycine beyond understanding that inhibitory neurotransmitters cause hyperpolarisation (IPSPs).",
        "GABA やグリシンについて、抑制性神経伝達物質として過分極（IPSP）を起こすこと以上の生化学的詳細（合成・分解経路や構造式）は不要です。",
        "除了知道抑制性神經遞質會引起超極化 (IPSP) 外，你不需要掌握 GABA 或甘胺酸的合成、分解或分子結構等生化細節。"
      ),
      L(
        "You do not need the taxonomy or functions of other glial cell types (such as astrocytes, microglia, ependymal cells or oligodendrocytes) beyond Schwann cells forming myelin sheaths.",
        "シュワン細胞が髄鞘をつくること以外のグリア細胞の種類（アストロサイト、ミクログリア、オリゴデンドロサイトなど）の分類や働きは不要です。",
        "除了許旺細胞形成髓鞘外，你不需要掌握其他神經膠質細胞（如星形膠質細胞、小膠質細胞或少突膠質細胞）的分類或細節。"
      ),
      L(
        "You do not need the names of SNARE vesicle-docking proteins or TRPV1 ion-channel subunits for capsaicin sensing.",
        "小胞融合に関わる SNARE タンパク質や、カプサイシン受容体 TRPV1 チャネルのサブユニット名は不要です。",
        "你不需要記憶參與囊泡融合的 SNARE 蛋白或辣椒素受體 TRPV1 通道亞基的名稱。"
      )
    ],

    links: [
      {
        to: "B2.1",
        why: L(
          "Active transport by the Na⁺/K⁺ pump, facilitated diffusion through gated channels and vesicle exocytosis all underlie neural signalling.",
          "Na⁺/K⁺ ポンプによる能動輸送、ゲート付きチャネルの促進拡散、小胞の開口分泌はすべて神経シグナル伝達の基礎です。",
          "鈉鉀泵的主動運輸、門控通道的易化擴散以及囊泡胞吐作用，均是神經訊號傳遞的基礎。"
        )
      },
      {
        to: "B3.3",
        why: L(
          "Motor neurons stimulate skeletal muscle fibres across neuromuscular junctions (acetylcholine synapses) to trigger contraction.",
          "運動ニューロンは神経筋接合部（アセチルコリン作動性シナプス）を介して骨格筋繊維を刺激し、収縮を起こします。",
          "運動神經元透過神經肌肉接合處（乙酰膽鹼突觸）刺激骨骼肌纖維以觸發收縮。"
        )
      },
      {
        to: "C1.2",
        why: L(
          "Aerobic cell respiration supplies the ATP required by Na⁺/K⁺ pumps to maintain ion gradients and by synaptic terminals to resynthesise neurotransmitters.",
          "好気呼吸が供給する ATP は、Na⁺/K⁺ ポンプによる勾配維持やシナプスでの神経伝達物質の再合成に不可欠です。",
          "有氧細胞呼吸提供 ATP，供鈉鉀泵維持離子梯度及供突觸末梢重新合成神經遞質。"
        )
      },
      {
        to: "C2.1",
        why: L(
          "Neurotransmitters are local chemical ligands acting on transmembrane ion-channel receptors, contrasting with distant blood-borne hormones.",
          "神経伝達物質は膜貫通型受容体に局所的に働くリガンドであり、血液で運ばれて遠隔作用するホルモンと対照的です。",
          "神經遞質是作用於跨膜離子通道受體的局部化學配體，與經血液長距離運送的激素形成對比。"
        )
      },
      {
        to: "C3.1",
        why: L(
          "Sensory neurons, spinal cord interneurons and motor neurons coordinate rapid unconscious reflex arcs and integrate autonomic organ control.",
          "感覚ニューロン・脊髄の介在ニューロン・運動ニューロンが連携し、無意識の反射弓や自律的な器官調節を行います。",
          "感覺神經元、脊髓中間神經元與運動神經元協同運作，協調無意識反射弧並整合身體器官的控制。"
        )
      }
    ],

    questions: [
      {
        id: "c2-2-q01",
        type: "mcq",
        ahl: false,
        difficulty: 1,
        ref: "C2.2.1",
        paper: "1A",
        stem: L(
          "Which sequence shows the correct path of an electrical impulse along a single neuron?",
          "1つのニューロンの中を電気インパルスが伝わる正しい順序はどれか。",
          "以下哪個次序正確顯示電衝動在單一神經元內的傳導路徑？"
        ),
        options: [
          L("Axon → cell body → dendrites", "軸索 → 細胞体 → 樹状突起", "軸突 → 細胞體 → 樹突"),
          L("Dendrites → cell body → axon", "樹状突起 → 細胞体 → 軸索", "樹突 → 細胞體 → 軸突"),
          L("Cell body → dendrites → axon", "細胞体 → 樹状突起 → 軸索", "細胞體 → 樹突 → 軸突"),
          L("Synaptic cleft → axon → cell body", "シナプス間隙 → 軸索 → 細胞体", "突觸間隙 → 軸突 → 細胞體")
        ],
        answer: 1,
        explanation: L(
          "Dendrites receive signals and carry them to the cell body; the axon (nerve fibre) conducts impulses away from the cell body to the synaptic terminals. A and C reverse the roles of dendrites and axons, and D confuses the cleft outside the cell with the direction along the neuron.",
          "樹状突起が信号を受け取って細胞体へ送り、軸索が細胞体から遠ざかる向きにインパルスを伝えます。AとCは樹状突起と軸索の役割が逆であり、Dは細胞外のシナプス間隙を誤って含めています。",
          "樹突接收訊號並傳至細胞體，然後軸突把衝動傳離細胞體至突觸末梢。A 和 C 弄反了樹突與軸突的角色，D 把細胞外的突觸間隙混入神經元內的傳導順序。"
        )
      },
      {
        id: "c2-2-q02",
        type: "multi",
        ahl: false,
        difficulty: 2,
        ref: "C2.2.2",
        paper: "1A",
        stem: L(
          "Which factors directly contribute to establishing and maintaining a resting potential of around −70 mV in a neuron? Select all that apply.",
          "ニューロンでおよそ −70 mV の静止電位を生じさせ維持するのに直接寄与する要因をすべて選べ。",
          "下列哪些因素直接協助建立及維持神經元約 −70 mV 的靜息電位？選出所有適用項目。"
        ),
        options: [
          L("Active transport of 3 Na⁺ out and 2 K⁺ in by the Na⁺/K⁺ pump using ATP", "ATP を使った Na⁺/K⁺ ポンプによる Na⁺ 3個の排出と K⁺ 2個の取り込み", "鈉鉀泵消耗 ATP 主動將 3 個 Na⁺ 運出及 2 個 K⁺ 運入"),
          L("Greater permeability of the resting membrane to K⁺ leak out of the cell than to Na⁺", "静止時の膜が Na⁺ より K⁺ の細胞外への漏れ出しを多く許すこと", "靜息膜對 K⁺ 滲漏出細胞的透過性高於 Na⁺"),
          L("Negatively charged proteins trapped inside the cytoplasm", "細胞質内に留まっている負に帯電したタンパク質", "留在細胞質內無法穿膜的帶負電蛋白質"),
          L("Opening of voltage-gated Ca²⁺ channels along the entire axon", "軸索全体での電位依存性 Ca²⁺ チャネルの開口", "整條軸突上電壓門控 Ca²⁺ 通道打開"),
          L("Flow of free electrons along the cytoplasm", "細胞質に沿った自由電子の流れ", "自由電子沿細胞質流動")
        ],
        answer: [0, 1, 2],
        explanation: L(
          "The resting potential (~−70 mV) depends on the ATP-driven Na⁺/K⁺ pump (3 Na⁺ out, 2 K⁺ in), K⁺ diffusing back out through leak channels, and large negatively charged intracellular proteins. Voltage-gated Ca²⁺ channels act at presynaptic terminals during impulse arrival (not resting axons), and neurons conduct by ion movement, not electron flow.",
          "静止電位（約 −70 mV）は、ATP 駆動の Na⁺/K⁺ ポンプ（3 Na⁺ 外・2 K⁺ 内）、K⁺ の流出、および細胞内の負電荷タンパク質によって保たれます。電位依存性 Ca²⁺ チャネルはシナプス前末端で働き、神経伝導は電子の流れではありません。",
          "靜息電位（約 −70 mV）依賴耗用 ATP 的鈉鉀泵（3 Na⁺ 出、2 K⁺ 入）、K⁺ 經滲漏通道流出，以及細胞內帶負電的蛋白質。電壓門控 Ca²⁺ 通道只在衝動到達突觸前末梢時作用，而神經傳導亦不是電子流動。"
        )
      },
      {
        id: "c2-2-q03",
        type: "short",
        ahl: false,
        difficulty: 2,
        ref: "C2.2.4",
        paper: "1B",
        commandTerm: "Compare",
        marks: 3,
        data: L(
          "<table><tr><th>Axon</th><th>Myelin sheath</th><th>Diameter (µm)</th><th>Impulse speed (m s<sup>−1</sup>)</th></tr>" +
          "<tr><td>Giant squid axon</td><td>Absent</td><td>500</td><td>25</td></tr>" +
          "<tr><td>Mammalian motor axon</td><td>Present</td><td>12</td><td>95</td></tr></table><p><em>(illustrative data)</em></p>",
          "<table><tr><th>軸索</th><th>髄鞘</th><th>直径 (µm)</th><th>伝導速度 (m s<sup>−1</sup>)</th></tr>" +
          "<tr><td>ダイオウイカ軸索</td><td>なし</td><td>500</td><td>25</td></tr>" +
          "<tr><td>哺乳類運動軸索</td><td>あり</td><td>12</td><td>95</td></tr></table><p><em>(説明用データ)</em></p>",
          "<table><tr><th>軸突</th><th>髓鞘</th><th>直徑 (µm)</th><th>衝動速度 (m s<sup>−1</sup>)</th></tr>" +
          "<tr><td>巨型烏賊軸突</td><td>無</td><td>500</td><td>25</td></tr>" +
          "<tr><td>哺乳動物運動軸突</td><td>有</td><td>12</td><td>95</td></tr></table><p><em>(示意數據)</em></p>"
        ),
        stem: L(
          "Compare the structure and impulse speed of the two axons shown in the table, and explain how each achieves rapid conduction.",
          "表に示した2つの軸索の構造と伝導速度を比較 (Compare) し、それぞれがどのように高速伝導を実現しているか説明せよ。",
          "比較表中兩條軸突的結構與衝動傳導速度，並解釋兩者如何實現快速傳導。"
        ),
        markscheme: [
          L("The mammalian axon is much narrower (12 µm vs 500 µm) yet conducts nearly four times faster (95 vs 25 m s⁻¹)", "哺乳類の軸索はずっと細い（12 µm 対 500 µm）にもかかわらず、約4倍速く伝導する（95 対 25 m s⁻¹）", "哺乳動物軸突細小得多（12 µm 對 500 µm），但傳導速度快接近四倍（95 對 25 m s⁻¹）"),
          L("The giant squid axon has no myelin sheath, so it relies on its huge diameter to decrease internal resistance to ion movement", "ダイオウイカの軸索は髄鞘がないため、巨大な直径によってイオン移動の内部抵抗を減らしている", "巨型烏賊軸突沒有髓鞘，靠極大的直徑減低離子移動的內部電阻"),
          L("The mammalian axon has a myelin sheath that insulates the fibre and dramatically increases impulse speed", "哺乳類の軸索には繊維を絶縁する髄鞘があり、伝導速度を大幅に高めている", "哺乳動物軸突有髓鞘將神經纖維絕緣，大幅提高衝動傳導速度")
        ],
        modelAnswer: L(
          "Although the mammalian motor axon is over 40 times narrower than the giant squid axon (12 µm vs 500 µm), its conduction speed is nearly four times greater (95 m s⁻¹ vs 25 m s⁻¹). The unmyelinated squid axon gains speed because its large diameter lowers internal resistance, whereas the mammalian axon achieves much faster conduction using an insulating myelin sheath.",
          "哺乳類の運動軸索はダイオウイカの軸索より40倍以上細い（12 µm 対 500 µm）のに、伝導速度は約4倍速い（95 m s⁻¹ 対 25 m s⁻¹）。無髄のイカ軸索は大きな直径で内部抵抗を下げて高速化しており、哺乳類の軸索は絶縁性の髄鞘によってさらに速い伝導を実現しています。",
          "雖然哺乳動物運動軸突比巨型烏賊軸突幼超過 40 倍（12 µm 對 500 µm），但傳導速度卻快接近四倍（95 m s⁻¹ 對 25 m s⁻¹）。無髓烏賊軸突靠大直徑減低內部電阻來加速，而哺乳動物軸突則藉絕緣的髓鞘達到更快的傳導速度。"
        )
      },
      {
        id: "c2-2-q04",
        type: "order",
        ahl: false,
        difficulty: 2,
        ref: "C2.2.6–7",
        paper: "1A",
        stem: L(
          "Put the events of excitatory synaptic transmission using acetylcholine (ACh) in the correct sequence.",
          "アセチルコリン (ACh) を用いる興奮性シナプス伝達の出来事を正しい順に並べよ。",
          "將使用乙酰膽鹼 (ACh) 的興奮性突觸傳遞過程按正確次序排列。"
        ),
        items: [
          L("An action potential arrives at the presynaptic membrane, opening voltage-gated Ca²⁺ channels.", "活動電位がシナプス前膜に届き、電位依存性 Ca²⁺ チャネルが開く。", "動作電位到達突觸前膜，打開電壓門控 Ca²⁺ 通道。"),
          L("Ca²⁺ ions diffuse into the presynaptic terminal.", "Ca²⁺ イオンがシナプス前末端へ拡散して入る。", "Ca²⁺ 離子擴散進入突觸前末梢。"),
          L("Synaptic vesicles fuse with the presynaptic membrane by exocytosis, releasing acetylcholine.", "シナプス小胞が開口分泌でシナプス前膜と融合し、アセチルコリンを放出する。", "突觸囊泡以胞吐作用與突觸前膜融合，釋出乙酰膽鹼。"),
          L("Acetylcholine diffuses across the synaptic cleft and binds to postsynaptic receptors.", "アセチルコリンがシナプス間隙を拡散し、シナプス後受容体に結合する。", "乙酰膽鹼擴散橫過突觸間隙並結合突觸後受體。"),
          L("Na⁺ channels open, allowing Na⁺ to enter and depolarise the postsynaptic membrane (EPSP).", "Na⁺ チャネルが開いて Na⁺ が流入し、シナプス後膜を脱分極させる (EPSP)。", "Na⁺ 通道打開，讓 Na⁺ 流入並使突觸後膜去極化 (EPSP)。")
        ],
        explanation: L(
          "Presynaptic depolarisation opens voltage-gated Ca²⁺ channels; Ca²⁺ influx triggers vesicle exocytosis; ACh diffuses across the cleft to bind receptors, opening Na⁺ channels to produce an EPSP.",
          "シナプス前膜の脱分極で Ca²⁺ チャネルが開き、Ca²⁺ 流入が開口分泌を引き起こします。ACh が拡散して受容体に結合すると Na⁺ チャネルが開き、EPSP が生じます。",
          "突觸前膜去極化打開 Ca²⁺ 通道，Ca²⁺ 流入觸發囊泡胞吐；ACh 擴散結合受體後打開 Na⁺ 通道，產生 EPSP。"
        )
      },
      {
        id: "c2-2-q05",
        type: "mcq",
        ahl: false,
        difficulty: 2,
        ref: "C2.2.7",
        paper: "1A",
        stem: L(
          "An experimental inhibitor completely blocks the enzyme acetylcholinesterase inside a synaptic cleft. What is the immediate effect on the postsynaptic cell when acetylcholine is released?",
          "実験用の阻害剤がシナプス間隙内の酵素アセチルコリンエステラーゼを完全に阻害した。アセチルコリンが放出されたとき、シナプス後細胞にすぐ起こる影響はどれか。",
          "一種實驗抑制劑完全阻斷了突觸間隙內的乙酰膽鹼酯酶。當乙酰膽鹼釋出時，對突觸後細胞有何即時影響？"
        ),
        options: [
          L("Acetylcholine cannot be released from presynaptic vesicles.", "シナプス前小胞からアセチルコリンを放出できなくなる。", "突觸前囊泡無法釋出乙酰膽鹼。"),
          L("Acetylcholine remains bound to postsynaptic receptors, causing prolonged depolarisation / stimulation.", "アセチルコリンがシナプス後受容体に留まり、脱分極・刺激が持続する。", "乙酰膽鹼留在突觸後受體上，引起持續的去極化／刺激。"),
          L("Voltage-gated Ca²⁺ channels remain permanently closed.", "電位依存性 Ca²⁺ チャネルが閉じたままになる。", "電壓門控 Ca²⁺ 通道永久保持關閉。"),
          L("Chloride ions flood into the postsynaptic cell, causing hyperpolarisation.", "塩化物イオンがシナプス後細胞へ大量に流入し、過分極が起きる。", "氯離子大量流入突觸後細胞，引起超極化。")
        ],
        answer: 1,
        explanation: L(
          "Acetylcholinesterase breaks down acetylcholine to terminate the signal. Blocking it leaves acetylcholine in the cleft, keeping Na⁺ channels open and prolonging stimulation. Release (A) and Ca²⁺ entry (C) occur upstream before acetylcholinesterase acts, and D describes an inhibitory Cl⁻ response.",
          "アセチルコリンエステラーゼはアセチルコリンを分解して信号を止める酵素です。阻害されると ACh が残り続け、Na⁺ チャネルが開いたままになり刺激が続きます。A・C は放出側の過程であり、D は抑制性シナプスの反応です。",
          "乙酰膽鹼酯酶負責分解乙酰膽鹼以終止訊號。抑制該酶會使 ACh 留在間隙，令 Na⁺ 通道持續打開並延長刺激。A 和 C 發生在釋放前，D 則是抑制性 Cl⁻ 反應。"
        )
      },
      {
        id: "c2-2-q06",
        type: "short",
        ahl: false,
        difficulty: 1,
        ref: "C2.2.5–6",
        paper: "2",
        commandTerm: "Outline",
        marks: 3,
        stem: L(
          "Outline the structure of a chemical synapse and the role of calcium ions (Ca²⁺) in synaptic transmission.",
          "化学シナプスの構造と、シナプス伝達におけるカルシウムイオン (Ca²⁺) の役割を概説 (Outline) せよ。",
          "概述化學突觸的結構，以及鈣離子 (Ca²⁺) 在突觸傳遞中的作用。"
        ),
        markscheme: [
          L("A synapse consists of a presynaptic neuron, a fluid-filled synaptic cleft and a postsynaptic cell (neuron or effector)", "シナプスはシナプス前ニューロン、液体の満たすシナプス間隙、およびシナプス後細胞（ニューロンまたは効果器）からなる", "突觸由突觸前神經元、充滿液體的突觸間隙和突觸後細胞（神經元或效應器）組成"),
          L("Arrival of an action potential opens voltage-gated Ca²⁺ channels in the presynaptic membrane, so Ca²⁺ diffuses in", "活動電位の到達によりシナプス前膜の電位依存性 Ca²⁺ チャネルが開き、Ca²⁺ が流入する", "動作電位到達使突觸前膜的電壓門控 Ca²⁺ 通道打開，Ca²⁺ 擴散進入"),
          L("Ca²⁺ influx causes synaptic vesicles to fuse with the presynaptic membrane and release neurotransmitter by exocytosis", "Ca²⁺ 流入によりシナプス小胞がシナプス前膜と融合し、開口分泌で神経伝達物質が放出される", "Ca²⁺ 流入促使突觸囊泡與突觸前膜融合，以胞吐作用釋出神經遞質")
        ],
        modelAnswer: L(
          "A chemical synapse is a junction between a presynaptic neuron and a postsynaptic cell (another neuron or an effector), separated by a narrow synaptic cleft. When an action potential arrives, voltage-gated Ca²⁺ channels open and Ca²⁺ diffuses into the presynaptic terminal, triggering synaptic vesicles to fuse with the membrane and release neurotransmitter by exocytosis.",
          "化学シナプスは、シナプス前ニューロンとシナプス後細胞（別のニューロンや効果器）が狭いシナプス間隙を隔てて向き合う接合部です。活動電位が届くと電位依存性 Ca²⁺ チャネルが開いて Ca²⁺ が流入し、シナプス小胞が膜と融合して開口分泌により神経伝達物質が放出されます。",
          "化學突觸是突觸前神經元與突觸後細胞（另一神經元或效應器）之間隔著狹窄突觸間隙的接點。動作電位到達時，電壓門控 Ca²⁺ 通道打開，Ca²⁺ 擴散進入突觸前末梢，觸發囊泡與前膜融合並藉胞吐釋出神經遞質。"
        )
      },
      {
        id: "c2-2-q07",
        type: "match",
        ahl: false,
        difficulty: 1,
        ref: "C2.2.1–7",
        paper: "1A",
        stem: L(
          "Match each neural signalling component with its primary function.",
          "神経シグナル伝達に関わる各要素と、その主な働きを対応させよ。",
          "將下列神經訊號傳遞組件與其主要功能配對。"
        ),
        pairs: [
          {
            left: L("Na⁺/K⁺ pump", "Na⁺/K⁺ ポンプ", "鈉鉀泵"),
            right: L("Uses ATP to move 3 Na⁺ out and 2 K⁺ in to maintain resting gradients", "ATP を使って Na⁺ 3個を外へ・K⁺ 2個を内へ運び静止時の勾配を保つ", "消耗 ATP 泵出 3 個 Na⁺ 和泵入 2 個 K⁺ 以維持靜息離子梯度")
          },
          {
            left: L("Myelin sheath", "髄鞘", "髓鞘"),
            right: L("Insulates the axon and increases impulse conduction speed", "軸索を絶縁し、インパルスの伝導速度を高める", "將軸突絕緣並提高衝動傳導速度")
          },
          {
            left: L("Voltage-gated Ca²⁺ channel", "電位依存性 Ca²⁺ チャネル", "電壓門控 Ca²⁺ 通道"),
            right: L("Lets Ca²⁺ enter the presynaptic terminal to trigger vesicle exocytosis", "シナプス前末端へ Ca²⁺ を流入させ小胞の開口分泌を引き起こす", "讓 Ca²⁺ 進入突觸前末梢以觸發囊泡胞吐作用")
          },
          {
            left: L("Acetylcholinesterase", "アセチルコリンエステラーゼ", "乙酰膽鹼酯酶"),
            right: L("Breaks down acetylcholine in the synaptic cleft to stop stimulation", "シナプス間隙でアセチルコリンを分解し刺激を終わらせる", "在突觸間隙中分解乙酰膽鹼以終止刺激")
          }
        ],
        explanation: L(
          "The Na⁺/K⁺ pump maintains resting gradients using ATP; myelin insulates axons to speed up conduction; presynaptic Ca²⁺ entry triggers neurotransmitter exocytosis; acetylcholinesterase clears ACh from the cleft.",
          "Na⁺/K⁺ ポンプは ATP で静止時の勾配を保ち、髄鞘は軸索を絶縁して速度を高め、Ca²⁺ 流入は開口分泌を促し、アセチルコリンエステラーゼは ACh を分解します。",
          "鈉鉀泵藉 ATP 維持靜息梯度；髓鞘絕緣軸突以加速傳導；Ca²⁺ 流入觸發囊泡胞吐；乙酰膽鹼酯酶清除間隙中的 ACh。"
        )
      },
      {
        id: "c2-2-q08",
        type: "mcq",
        ahl: true,
        difficulty: 2,
        ref: "C2.2.8",
        paper: "1A",
        stem: L(
          "Which row correctly describes the voltage-gated ion channels during the repolarisation phase of an action potential?",
          "活動電位の再分極期における電位依存性イオンチャネルの状態を正しく示しているのはどれか。",
          "以下哪一列正確描述動作電位復極化階段中電壓門控離子通道的狀態？"
        ),
        options: [
          L("Voltage-gated Na⁺ channels open; voltage-gated K⁺ channels closed", "電位依存性 Na⁺ チャネル開・電位依存性 K⁺ チャネル閉", "電壓門控 Na⁺ 通道打開；電壓門控 K⁺ 通道關閉"),
          L("Voltage-gated Na⁺ channels inactivated; voltage-gated K⁺ channels open", "電位依存性 Na⁺ チャネル不活性化・電位依存性 K⁺ チャネル開", "電壓門控 Na⁺ 通道失活；電壓門控 K⁺ 通道打開"),
          L("Voltage-gated Na⁺ channels open; voltage-gated K⁺ channels open", "電位依存性 Na⁺ チャネル開・電位依存性 K⁺ チャネル開", "電壓門控 Na⁺ 通道打開；電壓門控 K⁺ 通道打開"),
          L("Voltage-gated Na⁺ channels closed; voltage-gated K⁺ channels closed", "電位依存性 Na⁺ チャネル閉・電位依存性 K⁺ チャネル閉", "電壓門控 Na⁺ 通道關閉；電壓門控 K⁺ 通道關閉")
        ],
        answer: 1,
        explanation: L(
          "Near the +30 mV peak, voltage-gated Na⁺ channels inactivate (stopping Na⁺ entry) while voltage-gated K⁺ channels open, letting K⁺ flood out to restore the negative inside potential (repolarisation). A describes depolarisation, and D describes the resting state.",
          "+30 mV 付近のピークで電位依存性 Na⁺ チャネルが不活性化して流入が止まり、電位依存性 K⁺ チャネルが開いて K⁺ が流出することで再分極が起こります。Aは脱分極、Dは静止状態の説明です。",
          "在約 +30 mV 峰值時，電壓門控 Na⁺ 通道失活以停止 Na⁺ 流入，同時電壓門控 K⁺ 通道打開讓 K⁺ 湧出，使膜電位復極化。A 描述去極化，D 描述靜息狀態。"
        )
      },
      {
        id: "c2-2-q09",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "C2.2.10",
        paper: "1B",
        commandTerm: "Calculate",
        marks: 4,
        data: L(q09TraceSVG("en"), q09TraceSVG("ja"), q09TraceSVG("zh")),
        stem: L(
          "The oscilloscope trace shows membrane potential in an axon over 10 ms. (a) Identify the phase or event occurring at P, Q and R. [2] (b) Calculate the frequency of action potentials in impulses s<sup>−1</sup> (Hz). Show your working. [2]",
          "オシロスコープ波形は10 ms間の軸索の膜電位を示している。(a) P、Q、R で起こっている段階・現象をそれぞれ答えよ。[2] (b) 活動電位の頻度 (impulses s<sup>−1</sup> / Hz) を計算し、途中式も示せ。[2]",
          "示波器波形顯示軸突在 10 ms 內的膜電位變化。(a) 辨認 P、Q 及 R 所代表的階段或事件。[2] (b) 計算動作電位的頻率（impulses s<sup>−1</sup> / Hz），並列出計算步驟。[2]"
        ),
        markscheme: [
          L("(a) P = depolarisation; Q = repolarisation; R = hyperpolarisation (undershoot) (all 3 correct = 2 marks; 2 correct = 1 mark)", "(a) P = 脱分極、Q = 再分極、R = 過分極（3つすべて正解で2点、2つで1点）", "(a) P = 去極化；Q = 復極化；R = 超極化（全對 3 項得 2 分；對 2 項得 1 分）"),
          L("(b) Time interval between peaks = 7.0 − 2.0 = 5.0 ms = 0.005 s", "(b) ピーク間の時間間隔 = 7.0 − 2.0 = 5.0 ms = 0.005 s", "(b) 兩個波峰之間的時間間隔 = 7.0 − 2.0 = 5.0 ms = 0.005 s"),
          L("(b) Frequency = 1 ÷ 0.005 s = 200 impulses s⁻¹ (or 200 Hz)", "(b) 頻度 = 1 ÷ 0.005 s = 200 impulses s⁻¹（200 Hz）", "(b) 頻率 = 1 ÷ 0.005 s = 200 impulses s⁻¹（或 200 Hz）")
        ],
        modelAnswer: L(
          "(a) P is depolarisation (Na⁺ entering), Q is repolarisation (K⁺ exiting), and R is hyperpolarisation (undershoot to −80 mV). (b) The two peaks occur at 2.0 ms and 7.0 ms, so the period is 7.0 − 2.0 = 5.0 ms = 0.005 s. Frequency = 1 ÷ 0.005 s = 200 impulses s⁻¹ (200 Hz).",
          "(a) P は脱分極（Na⁺ 流入）、Q は再分極（K⁺ 流出）、R は過分極（−80 mV への行き過ぎ）。(b) 2つのピークは 2.0 ms と 7.0 ms にあるため周期は 5.0 ms = 0.005 s。頻度 = 1 ÷ 0.005 s = 200 impulses s⁻¹ (200 Hz)。",
          "(a) P 是去極化（Na⁺ 流入），Q 是復極化（K⁺ 流出），R 是超極化（下墜至 −80 mV）。(b) 兩個波峰分別位於 2.0 ms 和 7.0 ms，間隔為 5.0 ms = 0.005 s。頻率 = 1 ÷ 0.005 s = 200 impulses s⁻¹ (200 Hz)。"
        )
      },
      {
        id: "c2-2-q10",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "C2.2.9",
        paper: "2",
        commandTerm: "Explain",
        marks: 4,
        stem: L(
          "Explain how an action potential propagates in only one direction along an unmyelinated axon.",
          "無髄軸索に沿って活動電位が一方向にのみ伝播する仕組みを説明 (Explain) せよ。",
          "解釋動作電位如何沿無髓軸突僅向單一方向傳導。"
        ),
        markscheme: [
          L("At the active region, Na⁺ influx makes the inside positively charged compared with the adjacent resting region (−70 mV)", "活動部位では Na⁺ 流入により内側が正になり、隣の静止部位（−70 mV）と電位差が生じる", "在興奮區域，Na⁺ 流入使內部帶正電，與相鄰靜息區域（−70 mV）形成電位差"),
          L("Local currents occur as Na⁺ ions diffuse sideways inside the axon towards the adjacent resting region", "Na⁺ イオンが軸索内部を横へ拡散することで局所電流が生じる", "Na⁺ 離子在軸突內向側面擴散至相鄰靜息區域，形成局部電流"),
          L("This depolarises the adjacent resting membrane to threshold (−55 mV), opening voltage-gated Na⁺ channels to trigger a new action potential", "この局所電流が隣の静止膜を閾値 (−55 mV) まで脱分極させ、電位依存性 Na⁺ チャネルが開いて新たな活動電位が生じる", "這使相鄰靜息膜去極化至閾值 (−55 mV)，打開電壓門控 Na⁺ 通道並觸發新的動作電位"),
          L("The region immediately behind is in its refractory period (voltage-gated Na⁺ channels inactivated / membrane hyperpolarised), so it cannot fire again, preventing backward propagation", "すぐ後ろの領域は不応期（電位依存性 Na⁺ チャネルの不活性化・過分極）にあり再興奮できないため、逆向きには伝わらない", "緊接後方的區域處於不應期（電壓門控 Na⁺ 通道失活／膜超極化），無法再次興奮，因而防止逆向傳導")
        ],
        modelAnswer: L(
          "When Na⁺ enters at an active patch of membrane, the inside becomes positive relative to the resting membrane ahead. Na⁺ ions diffuse sideways inside the axon, setting up local currents that depolarise the adjacent resting membrane to threshold (−55 mV) and open its voltage-gated Na⁺ channels. Meanwhile, the membrane just behind has repolarised and is in its refractory period with inactivated Na⁺ channels, so it cannot be stimulated again and the impulse travels in one direction only.",
          "活動部位で Na⁺ が流入すると、前方の静止膜に対して内側が正になります。Na⁺ が軸索内を横へ拡散して局所電流をつくり、隣の静止膜を閾値 (−55 mV) まで脱分極させて電位依存性 Na⁺ チャネルを開きます。一方、すぐ後ろの膜は不応期にあり Na⁺ チャネルが不活性化しているため再び興奮できず、インパルスは一方向にだけ進みます。",
          "當 Na⁺ 在興奮區域流入膜內時，相對於前方的靜息膜內部會帶正電。Na⁺ 沿軸突內部向側擴散產生局部電流，使相鄰靜息膜去極化至閾值 (−55 mV) 並打開其電壓門控 Na⁺ 通道。與此同時，後方剛復極化的區域處於不應期，Na⁺ 通道失活而無法再次被激發，因此衝動只能向單一方向前進。"
        )
      },
      {
        id: "c2-2-q11",
        type: "mcq",
        ahl: true,
        difficulty: 2,
        ref: "C2.2.11",
        paper: "1A",
        stem: L(
          "How does saltatory conduction increase the speed of nerve impulses in myelinated axons?",
          "有髄軸索において、跳躍伝導が神経インパルスの伝導速度を高める仕組みはどれか。",
          "在有髓軸突中，跳躍傳導如何提高神經衝動的傳導速度？"
        ),
        options: [
          L("Action potentials jump across the synaptic cleft directly into the next neuron.", "活動電位がシナプス間隙を跳び越えて次のニューロンへ直接伝わる。", "動作電位直接跳過突觸間隙進入下一個神經元。"),
          L("The myelin sheath pumps Na⁺ rapidly along the outside of the axon using ATP.", "髄鞘が ATP を使って軸索の外側に沿って Na⁺ を速く運ぶ。", "髓鞘消耗 ATP 沿軸突外側快速泵送 Na⁺。"),
          L("Myelin insulates the internodes while voltage-gated channels are clustered at nodes of Ranvier, allowing local currents to jump from node to node.", "髄鞘が節間を絶縁し、ランビエ絞輪に電位依存性チャネルが集中しているため、局所電流が絞輪から絞輪へ跳ぶ。", "髓鞘將節間絕緣，而電壓門控通道集中在郎飛氏結，讓局部電流從一個結跳躍至下一個結。"),
          L("Myelin widens the axon lumen so that electrons travel with lower resistance.", "髄鞘が軸索の内腔を広げ、電子が低い抵抗で移動できるようにする。", "髓鞘拓寬軸突內腔，讓電子以較低電阻流動。")
        ],
        answer: 2,
        explanation: L(
          "Myelin prevents ion leakage across covered regions and voltage-gated Na⁺/K⁺ channels are concentrated at the nodes of Ranvier, so local currents travel swiftly inside the axon from node to node. A confuses nodes of Ranvier with synapses; B misstates myelin's passive insulating role; D mistakenly invokes electrons.",
          "髄鞘が節間からのイオン漏れを防ぎ、ランビエ絞輪にチャネルが集中するため、局所電流が絞輪間を跳び越えます。Aはランビエ絞輪とシナプスを混同しており、Bは髄鞘を受動的な絶縁体ではなくポンプと誤解しており、Dは電子の移動として誤っています。",
          "髓鞘防止被覆蓋區段的離子滲漏，而電壓門控通道集中在郎飛氏結，使局部電流迅速由一個結跳至下一個結。A 混淆了郎飛氏結與突觸；B 誤以為髓鞘是主動泵；D 錯指是電子流動。"
        )
      },
      {
        id: "c2-2-q12",
        type: "multi",
        ahl: true,
        difficulty: 3,
        ref: "C2.2.12",
        paper: "1A",
        stem: L(
          "Which statements accurately describe the effects of neonicotinoids and cocaine at synapses? Select all that apply.",
          "ネオニコチノイドとコカインがシナプスに与える影響について正しい記述をすべて選べ。",
          "以下哪些敍述準確描述新菸鹼類殺蟲劑和可卡因在突觸的作用？選出所有適用項目。"
        ),
        options: [
          L("Neonicotinoids bind irreversibly to acetylcholine receptors in insects.", "ネオニコチノイドは昆虫のアセチルコリン受容体に不可逆的に結合する。", "新菸鹼類殺蟲劑不可逆地結合昆蟲的乙酰膽鹼受體。"),
          L("Neonicotinoids cannot be broken down by acetylcholinesterase, ultimately blocking synaptic transmission in insects.", "ネオニコチノイドはアセチルコリンエステラーゼで分解されず、最終的に昆虫のシナプス伝達を遮断する。", "乙酰膽鹼酯酶無法分解新菸鹼類殺蟲劑，最終阻斷昆蟲的突觸傳遞。"),
          L("Cocaine blocks dopamine reuptake transporters on presynaptic membranes, prolonging postsynaptic stimulation.", "コカインはシナプス前膜のドーパミン再取り込み輸送体を阻害し、シナプス後細胞の刺激を延長させる。", "可卡因阻斷突觸前膜上的多巴胺再攝取轉運體，延長突觸後刺激。"),
          L("Cocaine irreversibly destroys acetylcholinesterase inside motor neuron synapses.", "コカインは運動ニューロンのシナプス内にあるアセチルコリンエステラーゼを不可逆的に破壊する。", "可卡因不可逆地破壞運動神經元突觸內的乙酰膽鹼酯酶。")
        ],
        answer: [0, 1, 2],
        explanation: L(
          "Neonicotinoids bind irreversibly to insect acetylcholine receptors and resist breakdown by acetylcholinesterase, blocking normal transmission and causing paralysis. Cocaine blocks dopamine reuptake transporters so dopamine persists in the cleft, prolonging stimulation. D is false because cocaine targets dopamine reuptake transporters, not acetylcholinesterase.",
          "ネオニコチノイドは昆虫の ACh 受容体に不可逆的に結合して分解されないため、最終的にシナプス伝達を遮断します。コカインはドーパミン再取り込み輸送体を阻害して間隙にドーパミンを留め、刺激を延長します。D はコカインの標的が誤っています。",
          "新菸鹼類殺蟲劑不可逆結合昆蟲乙酰膽鹼受體且不被乙酰膽鹼酯酶分解，最終阻斷突觸傳遞。可卡因阻斷多巴胺再攝取轉運體，使多巴胺留在間隙並延長刺激。D 錯把可卡因的作用目標說成乙酰膽鹼酯酶。"
        )
      },
      {
        id: "c2-2-q13",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "C2.2.13–14",
        paper: "1B",
        commandTerm: "Deduce",
        marks: 4,
        data: L(q13SummationSVG("en"), q13SummationSVG("ja"), q13SummationSVG("zh")),
        stem: L(
          "The graph records the membrane potential at a neuron's axon hillock when presynaptic neurons E1, E2 and I1 are stimulated. (a) Deduce which presynaptic neuron (E1, E2 or I1) is inhibitory, giving evidence from the trace. [1] (b) Explain why stimulating E1 + E2 produces an action potential whereas stimulating E1 + E2 + I1 does not. [2] (c) State how temporal summation differs from the type of summation shown by E1 + E2. [1]",
          "グラフは、シナプス前ニューロン E1、E2、I1 を刺激したときの、あるニューロンの軸索小丘における膜電位を記録したものである。(a) 抑制性のシナプス前ニューロン (E1、E2、I1) はどれか、グラフの根拠を示して推論 (Deduce) せよ。[1] (b) E1 + E2 の刺激では活動電位が発生するのに、E1 + E2 + I1 では発生しない理由を説明せよ。[2] (c) E1 + E2 で示された加重と時間的加重はどう異なるか述べよ。[1]",
          "圖表記錄了刺激突觸前神經元 E1、E2 和 I1 時，突觸後神經元軸突丘的膜電位變化。(a) 根據圖表證據，推斷哪一條突觸前神經元（E1、E2 或 I1）是抑制性的。[1] (b) 解釋為何同時刺激 E1 + E2 會產生動作電位，而刺激 E1 + E2 + I1 則不會。[2] (c) 說明時間總和與 E1 + E2 所顯示的總和作用有何不同。[1]"
        ),
        markscheme: [
          L("(a) I1 is inhibitory, because adding I1 to E1 + E2 reduces the depolarisation (prevents reaching the −55 mV threshold)", "(a) I1 が抑制性。E1 + E2 に I1 を加えると脱分極が弱まり、−55 mV の閾値に届かなくなるため", "(a) I1 是抑制性的，因為在 E1 + E2 加上 I1 會減弱去極化（使其未能達到 −55 mV 閾值）"),
          L("(b) E1 + E2 causes spatial summation of EPSPs that depolarises the axon hillock to the −55 mV threshold, triggering an action potential", "(b) E1 + E2 では EPSP の空間的加重により軸索小丘が −55 mV の閾値に達し、活動電位が発生する", "(b) E1 + E2 的 EPSP 產生空間總和，使軸突丘去極化至 −55 mV 閾值並觸發動作電位"),
          L("(b) I1 releases an inhibitory neurotransmitter opening Cl⁻ or K⁺ channels (IPSP / hyperpolarising shift), pulling the summed potential further from threshold so no action potential fires", "(b) I1 は抑制性神経伝達物質を放出して Cl⁻ または K⁺ チャネルを開き (IPSP)、合計電位が閾値から遠ざかるため活動電位が起きない", "(b) I1 釋出抑制性神經遞質打開 Cl⁻ 或 K⁺ 通道產生 IPSP（超極化效應），將總和電位拉離閾值，故無法觸發動作電位"),
          L("(c) Temporal summation occurs when one presynaptic neuron fires rapid repeated impulses in quick succession, whereas E1 + E2 shows spatial summation from multiple neurons at once", "(c) 時間的加重は1つのシナプス前ニューロンが短時間に連続発火するときに起こるのに対し、E1 + E2 は複数ニューロンが同時に発火する空間的加重である", "(c) 時間總和是單一條突觸前神經元短時間內連續快速發放衝動所致，而 E1 + E2 則是多條神經元同時輸入的空間總和")
        ],
        modelAnswer: L(
          "(a) I1 is inhibitory because adding I1 prevents E1 + E2 from reaching the −55 mV threshold. (b) Simultaneous firing of E1 and E2 produces spatial summation of two EPSPs, reaching −55 mV and triggering an all-or-nothing action potential. When I1 also fires, it causes an IPSP (Cl⁻ influx or K⁺ efflux), which counteracts the EPSPs so the summed potential stays below threshold (~−67 mV). (c) Temporal summation adds rapid consecutive inputs from a single presynaptic neuron, whereas E1 + E2 shows spatial summation from two separate neurons.",
          "(a) I1 を加えると E1 + E2 が −55 mV の閾値に達しなくなるため、I1 が抑制性である。(b) E1 と E2 の同時興奮では2つの EPSP の空間的加重により −55 mV に達して活動電位が起きる。しかし I1 も働くと Cl⁻ 流入や K⁺ 流出による IPSP が生じて EPSP を打ち消し、閾値未満（約 −67 mV）に留まる。(c) 時間的加重は1本のシナプス前ニューロンからの連続入力が積み重なるもので、E1 + E2 のような複数ニューロンによる空間的加重とは異なる。",
          "(a) I1 是抑制性的，因為加上 I1 後，E1 + E2 未能達到 −55 mV 閾值。(b) E1 與 E2 同時興奮令兩個 EPSP 產生空間總和，達到 −55 mV 並觸發動作電位；加入 I1 後會引起 IPSP（Cl⁻ 流入或 K⁺ 流出），抵消部分 EPSP，使總和電位停在閾值以下（約 −67 mV）。(c) 時間總和是單一條突觸前神經元快速連續發放的疊加，而 E1 + E2 是兩條不同神經元同時輸入的空間總和。"
        )
      },
      {
        id: "c2-2-q14",
        type: "order",
        ahl: true,
        difficulty: 2,
        ref: "C2.2.15",
        paper: "1A",
        stem: L(
          "Put the events in order to explain how touching a hot chilli pepper (containing capsaicin) leads to conscious perception of pain.",
          "カプサイシンを含む唐辛子に触れたあと、痛みとして意識的に知覚されるまでの過程を正しい順に並べよ。",
          "將接觸含辣椒素的辣椒後產生有意識痛覺的過程按正確次序排列。"
        ),
        items: [
          L("Capsaicin binds to receptors on free nerve endings (nociceptors) in the skin, opening positive-ion channels.", "カプサイシンが皮膚の自由神経終末（侵害受容器）に作用し、陽イオンチャネルを開く。", "辣椒素作用於皮膚游離神經末梢（痛覺受體），打開陽離子通道。"),
          L("Positive ions enter and depolarise the receptor membrane past threshold.", "陽イオンが流入し、受容器の膜が閾値を超えて脱分極する。", "正離子流入並使受體膜去極化至超過閾值。"),
          L("Action potentials are transmitted along a sensory neuron to the spinal cord.", "活動電位が感覚ニューロンに沿って脊髄へ伝わる。", "動作電位沿感覺神經元傳導至脊髓。"),
          L("Impulses are relayed to the cerebral cortex, where pain is consciously perceived.", "インパルスが大脳皮質へ伝えられ、痛みとして意識的に知覚される。", "衝動傳遞至大腦皮層，從而有意識地感知痛覺。")
        ],
        explanation: L(
          "Heat, acid, tissue damage or capsaicin opens positive-ion channels in nociceptors; if depolarisation reaches threshold, action potentials travel via the sensory neuron and spinal cord up to the cerebral cortex.",
          "熱・酸・組織損傷・カプサイシンが侵害受容器の陽イオンチャネルを開き、閾値に達すると感覚ニューロンと脊髄を経て大脳皮質へ信号が送られ痛みが知覚されます。",
          "高溫、酸、組織損傷或辣椒素打開痛覺受體的陽離子通道，達閾值後動作電位經感覺神經元與脊髓傳至大腦皮層引起痛覺。"
        )
      },
      {
        id: "c2-2-q15",
        type: "mcq",
        ahl: true,
        difficulty: 2,
        ref: "C2.2.16",
        paper: "1A",
        stem: L(
          "Why is consciousness described in IB Biology as an emergent property?",
          "IB 生物学において、なぜ意識は創発特性 (emergent property) と説明されるのか。",
          "為何 IB 生物學把意識描述為一種突現特性 (emergent property)？"
        ),
        options: [
          L("Each individual cortical neuron contains a tiny version of conscious awareness.", "大脳皮質の1個1個のニューロンの中に小さな意識が備わっているから。", "大腦皮層每個單獨的神經元都包含微型的意識。"),
          L("Consciousness arises from the complex interactions of networks of individual neurons in the brain and cannot be reduced to single neurons.", "意識は脳内の多数のニューロンの相互作用から生じる性質であり、単一のニューロンには還元できないから。", "意識源自腦內大量神經元網絡的複雜相互作用，無法簡化還原至單一神經元。"),
          L("Consciousness is produced only when myelin sheaths wrap around spinal motor neurons.", "意識は脊髄の運動ニューロンに髄鞘が形成されたときにのみ生じるから。", "意識只在脊髓運動神經元形成髓鞘時才會產生。"),
          L("Consciousness occurs when acetylcholinesterase is inactivated across all synapses.", "意識はすべてのシナプスでアセチルコリンエステラーゼが失活したときに生じるから。", "意識在所有突觸的乙酰膽鹼酯酶失活時出現。")
        ],
        answer: 1,
        explanation: L(
          "An emergent property exists only when components interact as a system. Single neurons fire action potentials and sum EPSPs/IPSPs, whereas consciousness emerges from complex interactions across billions of neurons in brain networks.",
          "創発特性は構成要素がシステムとして相互作用するときに初めて現れる性質です。個々のニューロンに意識はなく、脳ネットワーク全体の相互作用から生じます。",
          "突現特性只會在組件作為系統相互作用時出現。單一神經元只會整合電位及發放動作電位，意識則是腦部神經網絡相互作用的產物。"
        )
      },
      {
        id: "c2-2-q16",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "C2.2.8, C2.2.12",
        paper: "2",
        commandTerm: "Explain",
        marks: 5,
        stem: L(
          "(a) Explain why the refractory period prevents an action potential from travelling backwards and limits the maximum frequency of impulses. [3] (b) Explain how cocaine alters synaptic transmission at dopamine synapses. [2]",
          "(a) 不応期が活動電位の逆行を防ぎ、インパルスの最大頻度を制限する理由を説明 (Explain) せよ。[3] (b) コカインがドーパミンシナプスの伝達をどのように変化させるか説明せよ。[2]",
          "(a) 解釋為何不應期能防止動作電位逆向傳導並限制衝動的最高頻率。[3] (b) 解釋可卡因如何改變多巴胺突觸的傳遞。[2]"
        ),
        markscheme: [
          L("(a) Immediately after an action potential, voltage-gated Na⁺ channels are inactivated (absolute refractory period) and K⁺ channels remain open causing hyperpolarisation (relative refractory period)", "(a) 活動電位の直後は電位依存性 Na⁺ チャネルが不活性化され（絶対不応期）、K⁺ チャネルが開いたままで過分極が起きている（相対不応期）", "(a) 動作電位剛結束時，電壓門控 Na⁺ 通道失活（絕對不應期），且 K⁺ 通道仍開啟導致超極化（相對不應期）"),
          L("(a) The patch of membrane just behind the impulse cannot depolarise again, so local currents only trigger a new action potential ahead (one-way travel)", "(a) インパルスのすぐ後ろの膜は再び脱分極できないため、局所電流は前方でのみ次の活動電位を起こし、一方向に伝わる", "(a) 衝動後方的膜無法再次去極化，局部電流只能激發前方的膜產生下一個動作電位（單向傳導）"),
          L("(a) Because the membrane must recover before firing again, there is a minimum time interval between spikes, limiting maximum frequency", "(a) 再発火までに回復時間が必要なためスパイク間の最小間隔が決まり、最大頻度が制限される", "(a) 由於膜必須先恢復才能再次發放，每次動作電位之間存在最短間隔，限制了最高頻率"),
          L("(b) Cocaine binds to and blocks dopamine reuptake transporters on the presynaptic membrane", "(b) コカインはシナプス前膜のドーパミン再取り込み輸送体に結合して阻害する", "(b) 可卡因結合並阻斷突觸前膜的多巴胺再攝取轉運體"),
          L("(b) Dopamine stays in the synaptic cleft longer and keeps binding postsynaptic receptors, prolonging stimulation", "(b) ドーパミンがシナプス間隙に留まり、シナプス後受容体に結合し続けるため刺激が延長する", "(b) 多巴胺留在突觸間隙較長時間並持續結合突觸後受體，延長刺激")
        ],
        modelAnswer: L(
          "(a) Immediately after repolarisation, voltage-gated Na⁺ channels remain inactivated and the membrane is briefly hyperpolarised. Local currents cannot depolarise the region just behind the impulse to threshold, forcing one-way propagation. Because the membrane needs recovery time before firing again, impulses stay separate and their maximum frequency is limited. (b) Cocaine blocks dopamine reuptake transporters on the presynaptic membrane, preventing dopamine clearance from the cleft and prolonging postsynaptic stimulation.",
          "(a) 再分極直後は電位依存性 Na⁺ チャネルが不活性化され、膜も一時的に過分極しています。そのためすぐ後ろの領域は閾値まで再脱分極できず、伝導は一方向に保たれます。また回復時間を要するため最大頻度が制限されます。(b) コカインはシナプス前膜のドーパミン再取り込み輸送体を阻害するため、ドーパミンが間隙から回収されず受容体への結合が続き、シナプス後刺激が延長されます。",
          "(a) 復極化剛結束時，電壓門控 Na⁺ 通道保持失活且膜短暫超極化，使衝動後方的膜無法再次去極化至閾值，確保衝動單向傳導；同時膜需要恢復時間才可再次興奮，故衝動保持獨立並限制了最高頻率。(b) 可卡因阻斷突觸前膜的多巴胺再攝取轉運體，使多巴胺無法迅速從間隙清除，延長了突觸後刺激。"
        )
      }
    ]
  });
})();
