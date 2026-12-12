/* Chemical signalling lab — C2.1 (AHL only):
   Tab 0: Quorum sensing in Vibrio fischeri (C2.1.2, C2.1.14) — bobtail squid light organ / flask model,
          population density slider, autoinducer diffusion vs accumulation, intracellular receptor binding,
          gene transcription, cyan-blue bioluminescence, positive-feedback loop, live gauges.
   Tab 1: Transmembrane vs intracellular signal transduction pathways (C2.1.6–C2.1.14) —
          1. Ligand-gated ion channel (Acetylcholine)
          2. GPCR & cAMP second messenger (Epinephrine / Adrenaline)
          3. Receptor tyrosine kinase (Insulin -> GLUT4)
          4. Intracellular steroid receptor (Oestradiol / Progesterone)
*/
(function () {
  "use strict";

  var STYLE_ID = "w-chemical-signalling-css";
  var SVG_NS = "http://www.w3.org/2000/svg";
  var uidCounter = 0;

  function L(en, ja, zh, ko) {
    return { en: en, ja: ja, zh: zh, ko: ko };
  }

  function reducedMotion() {
    try {
      return typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {
      return false;
    }
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function f1(n) {
    return Math.round(n * 10) / 10;
  }

  function fillNode(node, attrs, kids) {
    if (attrs) {
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue;
        var v = attrs[k];
        if (v == null || v === false) continue;
        if (k === "text") node.textContent = v;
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

  function el(tag, attrs, kids) {
    return fillNode(document.createElement(tag), attrs, kids);
  }

  function sv(tag, attrs, kids) {
    return fillNode(document.createElementNS(SVG_NS, tag), attrs, kids);
  }

  var CSS = [
    ".w-chemical-signalling{color:var(--ink);max-width:100%;overflow-x:clip}",
    ".w-chemical-signalling *{box-sizing:border-box}",
    ".w-chemical-signalling [hidden]{display:none!important}",
    ".w-chemical-signalling .wl-tabs button{display:inline-flex;align-items:center;gap:.35rem;min-height:40px}",
    ".w-chemical-signalling .cs-ahl{display:inline-block;font-size:.68rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase;padding:.08rem .38rem;border-radius:var(--radius);border:1px solid var(--ahl);background:var(--ahl-soft);color:var(--ahl);line-height:1.3}",
    ".w-chemical-signalling .cs-btn{font:inherit;font-size:.86rem;font-weight:700;min-height:40px;min-width:40px;padding:.35rem .68rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;line-height:1.25;display:inline-flex;align-items:center;justify-content:center;gap:.35rem;text-align:center}",
    ".w-chemical-signalling .cs-btn:hover:not(:disabled){border-color:var(--ink);background:var(--surface-2)}",
    ".w-chemical-signalling .cs-btn[aria-pressed='true']{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-chemical-signalling .cs-btn--primary:not(:disabled){background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-chemical-signalling .cs-btn--primary:hover:not(:disabled){background:var(--accent-ink);border-color:var(--accent-ink);color:var(--on-accent)}",
    ".w-chemical-signalling .cs-btn:disabled{opacity:.45;cursor:not-allowed}",
    ".w-chemical-signalling .cs-btn:focus-visible,.w-chemical-signalling input:focus-visible,.w-chemical-signalling [role='tab']:focus-visible,.w-chemical-signalling .cs-step-dot:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
    ".w-chemical-signalling .cs-row{display:flex;flex-wrap:wrap;gap:.4rem;align-items:center}",
    ".w-chemical-signalling .cs-seg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.35rem}",
    ".w-chemical-signalling .cs-pathways{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.35rem}",
    ".w-chemical-signalling .cs-pathways .cs-btn{flex-direction:column;align-items:flex-start;justify-content:flex-start;text-align:left;padding:.4rem .55rem;gap:.12rem;min-height:44px}",
    ".w-chemical-signalling .cs-pathways .cs-btn[aria-pressed='true']{background:var(--accent-soft);border-color:var(--accent);color:var(--ink);box-shadow:inset 3px 0 0 var(--accent)}",
    ".w-chemical-signalling .cs-pcode{font-size:.7rem;font-weight:700;color:var(--accent-ink);letter-spacing:.03em}",
    ".w-chemical-signalling .cs-ptitle{font-size:.82rem;font-weight:700;line-height:1.2;overflow-wrap:anywhere}",
    ".w-chemical-signalling .cs-ctrl{display:grid;gap:.25rem;background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);padding:.5rem .65rem}",
    ".w-chemical-signalling .cs-ctrl-top{display:flex;justify-content:space-between;align-items:baseline;gap:.4rem;font-size:.86rem;font-weight:700}",
    ".w-chemical-signalling .cs-val{font-variant-numeric:tabular-nums;color:var(--accent-ink)}",
    ".w-chemical-signalling input[type='range']{width:100%;min-height:40px;margin:0;accent-color:var(--accent);cursor:pointer}",
    ".w-chemical-signalling .cs-scale{display:flex;justify-content:space-between;gap:.35rem;font-size:.75rem;color:var(--muted);font-weight:600}",
    ".w-chemical-signalling .cs-preset-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.3rem}",
    ".w-chemical-signalling .cs-preset-row .cs-btn{font-size:.78rem;padding:.25rem .4rem}",
    ".w-chemical-signalling .cs-chk{display:flex;align-items:center;gap:.45rem;min-height:40px;padding:.25rem .55rem;border:1px solid var(--line-strong);border-radius:var(--radius);background:var(--surface);font-size:.84rem;font-weight:600;cursor:pointer}",
    ".w-chemical-signalling .cs-chk input{width:1.15rem;height:1.15rem;accent-color:var(--accent);flex:none;margin:0}",
    ".w-chemical-signalling .cs-gauges{display:grid;gap:.45rem;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:.5rem .65rem}",
    ".w-chemical-signalling .cs-g{display:grid;gap:.16rem}",
    ".w-chemical-signalling .cs-gh{display:flex;justify-content:space-between;align-items:baseline;gap:.4rem;font-size:.8rem;font-weight:700;font-variant-numeric:tabular-nums}",
    ".w-chemical-signalling .cs-track{position:relative;height:.72rem;background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);overflow:visible}",
    ".w-chemical-signalling .cs-fill{height:100%;border-radius:var(--radius);transition:width .12s ease-out}",
    ".w-chemical-signalling .cs-fill--dens{background:var(--theme-c)}",
    ".w-chemical-signalling .cs-fill--ai{background:var(--warn)}",
    ".w-chemical-signalling .cs-fill--ai.is-high{background:var(--ahl)}",
    ".w-chemical-signalling .cs-fill--lum{background:var(--muted)}",
    ".w-chemical-signalling .cs-fill--lum.is-on{background:var(--accent)}",
    ".w-chemical-signalling .cs-thresh{position:absolute;top:-3px;bottom:-3px;left:50%;border-left:2px dashed var(--bad);pointer-events:none}",
    ".w-chemical-signalling .cs-info{background:var(--surface-2);border-left:4px solid var(--accent);border-radius:var(--radius);padding:.5rem .68rem;font-size:.88rem;line-height:1.45}",
    ".w-chemical-signalling .cs-info.is-glow{background:var(--accent-soft);border-left-color:var(--accent)}",
    ".w-chemical-signalling .cs-info.is-steroid{border-left-color:var(--ahl)}",
    ".w-chemical-signalling .cs-badge-row{display:flex;flex-wrap:wrap;gap:.3rem;align-items:center;margin-bottom:.28rem}",
    ".w-chemical-signalling .cs-pill{display:inline-block;font-size:.72rem;font-weight:700;padding:.08rem .42rem;border-radius:var(--radius);border:1px solid var(--line-strong);background:var(--surface);color:var(--ink-2)}",
    ".w-chemical-signalling .cs-pill--good{background:var(--good-soft);border-color:var(--good);color:var(--good)}",
    ".w-chemical-signalling .cs-pill--ahl{background:var(--ahl-soft);border-color:var(--ahl);color:var(--ahl)}",
    ".w-chemical-signalling .cs-pill--warn{background:var(--warn-soft);border-color:var(--warn);color:var(--warn)}",
    ".w-chemical-signalling .cs-pill--acc{background:var(--accent-soft);border-color:var(--accent);color:var(--accent-ink)}",
    ".w-chemical-signalling .cs-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.25rem;align-items:center}",
    ".w-chemical-signalling .cs-step-dot{min-height:40px;min-width:40px;font:inherit;font-size:.8rem;font-weight:700;border:1.5px solid var(--line-strong);border-radius:var(--radius);background:var(--surface);color:var(--ink-2);cursor:pointer;padding:.2rem}",
    ".w-chemical-signalling .cs-step-dot[aria-current='step']{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-chemical-signalling .cs-step-dot.is-done{background:var(--accent-soft);border-color:var(--accent);color:var(--accent-ink)}",
    ".w-chemical-signalling .cs-actions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.35rem}",
    ".w-chemical-signalling .cs-actions .cs-btn{font-size:.8rem;padding:.3rem .35rem}",
    ".w-chemical-signalling .wl-stage svg text{fill:var(--ink);font-size:14px}",
    ".w-chemical-signalling .cs-halo{paint-order:stroke;stroke:var(--surface);stroke-width:3.5px;stroke-linejoin:round}",
    ".w-chemical-signalling .cs-sw{display:inline-block;width:.78rem;height:.78rem;border-radius:50%;border:1.5px solid var(--ink-2);flex:none}",
    ".w-chemical-signalling .cs-sw--sq{border-radius:var(--radius)}",
    ".w-chemical-signalling details summary{min-height:40px;font-size:.86rem}",
    ".w-chemical-signalling details p{font-size:.85rem;line-height:1.48}",
    "@media (prefers-reduced-motion:reduce){.w-chemical-signalling *{transition:none!important;animation:none!important}}"
  ].join("\n");

  function injectCss() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement("style");
    s.id = STYLE_ID;
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* ==================== TRANSLATIONS (en / ja / zh-HK / ko) ==================== */
  var T = {
    tabs: [
      L("Quorum sensing", "クオラムセンシング", "群體感應", "정족수 감지"),
      L("Signalling pathways", "伝達経路", "訊號傳遞路徑", "신호 전달 경로")
    ],
    tabListAria: L("Chemical signalling topics", "化学的シグナル伝達のタブ", "化學訊號傳遞分頁", "화학적 신호 전달 탭"),
    ahl: L("AHL", "AHL", "AHL", "AHL"),
    exam: L("Exam", "試験", "考試", "시험"),
    more: L("More detail", "詳しく", "更多詳情", "자세히 보기"),
    play: L("Play", "再生", "播放", "재생"),
    pause: L("Pause", "一時停止", "暫停", "일시 정지"),

    /* Tab 0: Quorum sensing */
    qsAria: L(
      "Quorum sensing in Vibrio fischeri inside a bobtail squid light organ or flask",
      "ミミイカの発光器またはフラスコ内におけるビブリオ・フィシェリのクオラムセンシング",
      "短尾烏賊發光器官或培養瓶中費氏弧菌的群體感應",
      "짧은꼬리오징어 발광 기관 또는 플라스크 안 비브리오 피셰리의 정족수 감지"
    ),
    envSquid: L("Squid light organ", "イカの発光器", "烏賊發光器官", "오징어 발광 기관"),
    envFlask: L("Culture flask", "培養フラスコ", "培養瓶", "배양 플라스크"),
    densLbl: L("Bacterial population density", "細菌の個体群密度", "細菌種群密度", "세균 개체군 밀도"),
    low: L("Low", "低", "低", "낮음"),
    threshold: L("Threshold", "閾値", "閾值", "역치"),
    high: L("High", "高", "高", "높음"),
    showAI: L("Show autoinducer (AI) molecules", "オートインデューサー (AI) 分子を表示", "顯示自體誘導物 (AI) 分子", "자가유도물질(AI) 분자 표시"),
    gDens: L("Population density", "個体群密度", "種群密度", "개체군 밀도"),
    gAI: L("Intracellular AI", "細胞内 AI 濃度", "胞內 AI 濃度", "세포 내 AI 농도"),
    gThreshTag: L("Threshold", "閾値", "閾值", "역치"),
    gLum: L("Bioluminescence output", "生物発光量", "生物發光輸出", "생물 발광 출력"),
    qsZoomTitle: L("Single V. fischeri cell", "1個の菌体 (拡大)", "單個費氏弧菌細胞", "단일 세균 세포"),
    qsSquidCap: L("Light organ", "発光器", "發光器官", "발광 기관"),
    qsFlaskCap: L("Culture flask", "培養フラスコ", "培養瓶", "배양 플라스크"),
    qsReceptor: L("Receptor", "受容体", "胞內受體", "수용체"),
    qsDNA: L("DNA → transcription", "DNA → 転写", "DNA → 轉錄", "DNA → 전사"),
    qsGlow: L("Glow", "発光", "發光", "발광"),
    qsFB: L("+ feedback", "+ フィードバック", "+ 正反饋", "+ 양성 피드백"),
    qsAIDiffOut: L("AI diffuses out", "AI が外へ拡散", "AI 向外擴散", "AI가 밖으로 확산"),
    qsAIAccum: L("AI accumulates", "AI が蓄積", "AI 積聚", "AI 축적"),
    qsStatusLow: L("Low density: AI diffuses out", "低密度：AI は外へ拡散", "低密度：AI 向外擴散", "낮은 밀도: AI가 밖으로 확산"),
    qsStatusOn: L("Threshold reached: Glow ON", "閾値超過：発光オン", "達閾值：發光開啟", "역치 도달: 발광 켜짐"),
    qsMsgLow: L(
      "At low population density, Vibrio fischeri produces autoinducer (AI), which diffuses freely out of the cells into the surroundings. Intracellular AI remains below the threshold, so the intracellular receptor stays unbound and bioluminescence genes stay OFF.",
      "低密度では、ビブリオ・フィシェリ (Vibrio fischeri) がつくるオートインデューサー (AI) は細胞外へ自由に拡散します。細胞内の AI 濃度は閾値未満のままなので、細胞内受容体に結合せず、生物発光遺伝子はオフのままです。",
      "在低種群密度下，費氏弧菌 (Vibrio fischeri) 產生的自體誘導物 (AI) 自由擴散出細胞外。胞內 AI 濃度低於閾值，因此胞內受體未結合，生物發光基因維持關閉。",
      "낮은 개체군 밀도에서는 비브리오 피셰리(Vibrio fischeri)가 만든 자가유도물질(AI)이 세포 밖으로 자유롭게 확산해 나간다. 세포 내 AI 농도가 역치 미만이므로 세포 내 수용체가 결합하지 않아 생물 발광 유전자는 꺼져 있다."
    ),
    qsMsgThresh: L(
      "Threshold reached! AI accumulates in the confined light organ and diffuses back into cells. AI binds the intracellular receptor, triggering gene transcription for cyan-blue bioluminescence AND a positive-feedback loop that speeds up AI synthesis.",
      "閾値に到達しました！限られた発光器内に AI が蓄積して細胞内へ戻ります。AI が細胞内受容体に結合すると、青緑色の生物発光遺伝子の転写が始まり、さらに AI 合成を強める正のフィードバックが働きます。",
      "達到閾值！自體誘導物 (AI) 在受限的發光器官內積聚並擴散回細胞內。AI 與胞內受體結合，啟動藍綠色生物發光的基因轉錄，同時透過正反饋迴路加快 AI 合成。",
      "역치에 도달했다! 제한된 발광 기관 안에 AI가 축적되어 세포 안으로 다시 들어온다. AI가 세포 내 수용체에 결합하면 청록색 생물 발광 유전자 전사가 시작되고, AI 합성을 더욱 촉진하는 양성 피드백 고리가 작동한다."
    ),
    qsMsgHigh: L(
      "At high density, positive feedback locks the entire colony into synchronised cyan-blue bioluminescence. This coordinates group behaviour (e.g. counter-illumination camouflage for the bobtail squid) only when enough bacteria are present.",
      "高密度では、正のフィードバックによりコロニー全体が同期して青緑色に発光します。十分な数の細菌が集まったときにだけ、ミミイカのカウンターイルミネーション（隠蔽）のような集団行動を協調させます。",
      "在高密度下，正反饋令整個菌落同步發出明亮的藍綠色生物發光。只有當細菌數量足夠時，群體才會協調行動（例如為短尾烏賊提供反照明偽裝）。",
      "높은 밀도에서는 양성 피드백으로 군집 전체가 동시에 청록색 생물 발광을 낸다. 충분한 세균이 모였을 때만 짧은꼬리오징어의 역조명 위장 같은 집단 행동을 조율할 수 있다."
    ),
    qsDetail: L(
      "Why does Vibrio fischeri wait until high density? Producing bioluminescence enzymes consumes ATP. In open seawater, a single bacterium's light would be uselessly faint and its AI simply diffuses away. Inside the bobtail squid's light organ, enclosed space lets AI accumulate until the quorum threshold is crossed (C2.1.2, C2.1.14).",
      "なぜビブリオ・フィシェリは高密度になるまで待つのでしょうか。生物発光の酵素をつくるには ATP が必要です。広い海では1個の光は弱すぎて意味がなく、AI も拡散してしまいます。ミミイカの発光器という閉じた空間では AI が蓄積し、クオラムの閾値を超えます (C2.1.2, C2.1.14)。",
      "為何費氏弧菌要等到高密度才發光？製造生物發光酵素消耗 ATP。在開闊海水中，單個細菌的光線微弱無用，自體誘導物 (AI) 亦會直接擴散流失。在短尾烏賊發光器官的密閉空間內，AI 得以積聚並越過群體感應閾值 (C2.1.2, C2.1.14)。",
      "왜 비브리오 피셰리는 높은 밀도가 될 때까지 기다릴까? 생물 발광 효소를 만드는 데는 ATP가 소모된다. 넓은 바다에서는 세균 하나가 내는 빛이 너무 약하고 AI도 흩어져 버린다. 짧은꼬리오징어의 발광 기관이라는 갇힌 공간에서는 AI가 축적되어 정족수 역치를 넘게 된다 (C2.1.2, C2.1.14)."
    ),
    qsExam: L(
      "Quorum sensing in Vibrio fischeri (C2.1.2): at low density autoinducer (AI) diffuses out; at high density AI accumulates, enters cells, binds an intracellular receptor, triggers transcription for bioluminescence, and positive feedback amplifies AI production.",
      "ビブリオ・フィシェリのクオラムセンシング (C2.1.2)：低密度ではオートインデューサー (AI) が外へ拡散。高密度では AI が蓄積して細胞内に入り、細胞内受容体に結合し、生物発光の転写を誘導し、正のフィードバックで AI 産生が増幅する。",
      "費氏弧菌的群體感應 (C2.1.2)：低密度時自體誘導物 (AI) 向外擴散；高密度時 AI 積聚並進入細胞，結合胞內受體，觸發生物發光基因轉錄，並以正反饋放大 AI 產生。",
      "비브리오 피셰리의 정족수 감지 (C2.1.2): 낮은 밀도에서는 자가유도물질(AI)이 밖으로 확산하고, 높은 밀도에서는 AI가 축적되어 세포 안으로 들어가 세포 내 수용체와 결합하여 생물 발광 전사를 일으키며, 양성 피드백이 AI 생성을 증폭한다."
    ),
    legBact: L("Vibrio fischeri", "ビブリオ・フィシェリ", "費氏弧菌", "비브리오 피셰리"),
    legAI: L("Autoinducer (AI)", "オートインデューサー (AI)", "自體誘導物 (AI)", "자가유도물질 (AI)"),
    legRec: L("Intracellular receptor", "細胞内受容体", "胞內受體", "세포 내 수용체"),
    legGlow: L("Bioluminescence", "生物発光", "生物發光", "생물 발광"),

    /* Tab 1: Pathways */
    pwAria: L(
      "Signal transduction pathway diagram across a plasma membrane",
      "細胞膜をまたぐシグナル伝達経路の図",
      "跨越質膜的訊號傳遞路徑圖",
      "세포막을 가로지르는 신호 전달 경로 그림"
    ),
    triggerBtn: L("Trigger signal", "信号を送る", "觸發訊號", "신호 시작"),
    nextBtn: L("Next step", "次の段階", "下一步", "다음 단계"),
    resetBtn: L("Reset", "リセット", "重設", "초기화"),
    stepLabel: L("Step", "段階", "步驟", "단계"),
    extracell: L("Extracellular", "細胞外", "細胞外", "세포 밖"),
    cytoplasm: L("Cytoplasm", "細胞質", "細胞質", "세포질"),
    nucleus: L("Nucleus", "核", "細胞核", "핵"),
    bilayerBlocked: L("Blocked by tails", "疎水層で遮断", "被疏水層阻擋", "소수성 층에 막힘"),
    hydrophilicTag: L("Hydrophilic ligand → Transmembrane receptor", "親水性リガンド → 膜貫通型受容体", "親水性配體 → 跨膜受體", "친수성 리간드 → 막관통 수용체"),
    hydrophobicTag: L("Hydrophobic steroid → Crosses bilayer", "疎水性ステロイド → 二重層を通過", "疏水性類固醇 → 直接穿過雙層", "소수성 스테로이드 → 2중층 통과"),

    /* Tab 1 SVG labels */
    chOpen: L("Na⁺ channel OPEN", "Na⁺ チャネル 開", "Na⁺ 通道 開啟", "Na⁺ 통로 열림"),
    chClosed: L("Na⁺ channel CLOSED", "Na⁺ チャネル 閉", "Na⁺ 通道 關閉", "Na⁺ 통로 닫힘"),
    achCleared: L("ACh broken down", "ACh 分解", "ACh 已分解", "ACh 분해됨"),
    highNa: L("High Na⁺", "高 Na⁺", "高濃度 Na⁺", "고농도 Na⁺"),
    achAmp: L("1 ACh → many Na⁺", "1 ACh → 多数の Na⁺", "1 ACh → 大量 Na⁺", "1 ACh → 다수의 Na⁺"),
    mvRest: L("-70 mV (Resting)", "-70 mV (静止)", "-70 mV (靜息)", "-70 mV (휴지)"),
    mvDepol: L("-70 mV → -45 mV", "-70 mV → -45 mV", "-70 mV → -45 mV", "-70 mV → -45 mV"),
    polarised: L("Polarised", "分極", "極化", "분극"),
    depol: L("Depolarisation", "脱分極", "去極化", "탈분극"),
    epi: L("Epinephrine", "エピネフリン", "腎上腺素", "에피네프린"),
    gProt: L("G protein", "Gタンパク質", "G 蛋白", "G 단백질"),
    acName: L("Adenylyl cyclase", "アデニル酸シクラーゼ", "腺苷酸環化酶", "아데닐산 고리화 효소"),
    campMsg: L("cAMP (2nd msg)", "cAMP (二次信号)", "環腺苷酸 (cAMP)", "cAMP (2차 전달자)"),
    phosCasc: L("Phosphorylation (×100)", "リン酸化 (×100)", "磷酸化級聯 (×100)", "인산화 연쇄 (×100)"),
    glycogen: L("Glycogen", "グリコーゲン", "糖原", "글리코젠"),
    glucose: L("Glucose", "グルコース", "葡萄糖", "포도당"),
    insulin: L("Insulin", "インスリン", "胰島素", "인슐린"),
    autoPhos: L("Autophosphorylation", "自己リン酸化", "自體磷酸化", "자가인산화"),
    cascade: L("Cascade (×100)", "細胞内カスケード (×100)", "胞內級聯 (×100)", "세포 내 연쇄 (×100)"),
    glucEnters: L("Glucose enters cell", "グルコース流入", "葡萄糖進入細胞", "포도당 세포 유입"),
    nucPore: L("Nuclear pore", "核膜孔", "核孔", "핵공"),
    dnaReg: L("DNA regulatory region", "DNA 調節領域", "DNA 調控區", "DNA 조절 부위"),
    crossDirect: L("Crosses directly", "直接通過", "直接穿過", "직접 통과"),
    intraRec: L("Intracellular receptor", "細胞内受容体", "胞內受體", "세포 내 수용체"),
    complexEnters: L("Complex enters", "複合体が核内へ", "複合物進入核內", "복합체 진입"),
    mrnaTrans: L("mRNA (transcription)", "mRNA (転写)", "mRNA (基因轉錄)", "mRNA (전사)"),

    steroidOest: L("Oestradiol", "エストラジオール", "雌二醇", "에스트라다이올"),
    steroidProg: L("Progesterone", "プロゲステロン", "孕酮", "프로게스테론"),

    legLigand: L("Signalling ligand", "シグナル分子 (リガンド)", "訊號配體", "신호 리간드"),
    legRecep: L("Receptor / relay", "受容体／中継因子", "受體／傳遞蛋白", "수용체 / 중계 물질"),
    legIonATP: L("Na⁺ / ATP / P", "Na⁺ / ATP / リン酸基", "Na⁺ / ATP / 磷酸基", "Na⁺ / ATP / 인산기"),
    legResp: L("Glucose / mRNA response", "グルコース／mRNA 応答", "葡萄糖／mRNA 反應", "포도당 / mRNA 반응"),

    pwDetail: L(
      "Localised vs distant signalling (C2.1.5): neurotransmitters such as acetylcholine act locally across a synaptic cleft and are rapidly broken down so depolarisation is brief. Hormones (epinephrine, insulin, oestradiol, progesterone) travel in blood for distant, longer-lasting effects. Hydrophilic ligands cannot cross the hydrophobic fatty-acid core of the phospholipid bilayer, so they bind transmembrane receptors (C2.1.6).",
      "局所的シグナルと遠隔シグナル (C2.1.5)：アセチルコリンのような神経伝達物質はシナプス間隙で局所的に働き、すぐ分解されるため脱分極は短時間です。ホルモン（エピネフリン、インスリン、エストラジオール、プロゲステロン）は血液で運ばれ、離れた標的に長く作用します。親水性リガンドは二重層の疎水性中心部を通れないため、膜貫通型受容体に結合します (C2.1.6)。",
      "局部與遠距離訊號傳遞 (C2.1.5)：乙酰膽鹼等神經遞質只跨過突觸間隙作局部作用，並會迅速被分解，所以去極化時間短暫。激素（腎上腺素、胰島素、雌二醇、孕酮）經血液運行，產生遠距離而較持久的效果。親水性配體不能穿過磷脂雙層的疏水核心，因此必須結合跨膜受體 (C2.1.6)。",
      "국소적 신호와 원거리 신호 (C2.1.5): 아세틸콜린 같은 신경 전달 물질은 시냅스 틈에서 국소적으로 작용하고 빠르게 분해되어 탈분극이 짧게 끝난다. 호르몬(에피네프린, 인슐린, 에스트라다이올, 프로게스테론)은 혈액을 타고 이동해 먼 표적에 오래 작용한다. 친수성 리간드는 인지질 2중층의 소수성 중심부를 통과할 수 없으므로 막관통 수용체에 결합한다 (C2.1.6)."
    ),
    pwExam: L(
      "Hydrophilic ligands (ACh, epinephrine, insulin) bind transmembrane receptors (ion channel, GPCR via cAMP, RTK via autophosphorylation -> GLUT4). Hydrophobic steroid hormones (oestradiol, progesterone) cross the bilayer to bind intracellular receptors and alter gene transcription.",
      "親水性リガンド（ACh・エピネフリン・インスリン）は膜貫通型受容体（イオンチャネル、cAMP を介する GPCR、自己リン酸化から GLUT4 を動かす RTK）に結合。疎水性ステロイドホルモン（エストラジオール・プロゲステロン）は二重層を通過して細胞内受容体に結合し、遺伝子転写を変える。",
      "親水性配體（乙酰膽鹼、腎上腺素、胰島素）結合跨膜受體（離子通道、經環腺苷酸傳遞的 G 蛋白偶聯受體、經自體磷酸化插入 GLUT4 的酪氨酸激酶受體）。疏水性類固醇激素（雌二醇、孕酮）穿過雙層結合胞內受體並改變基因轉錄。",
      "친수성 리간드(아세틸콜린, 에피네프린, 인슐린)는 막관통 수용체(이온 통로, cAMP를 거치는 GPCR, 자가인산화를 통해 GLUT4를 이동시키는 RTK)에 결합한다. 소수성 스테로이드 호르몬(에스트라다이올, 프로게스테론)은 2중층을 통과해 세포 내 수용체에 결합하여 유전자 전사를 바꾼다."
    )
  };

  /* -------------------- Tab 1 Pathway Definitions -------------------- */
  var PATHWAYS = [
    {
      id: "ach",
      code: L("C2.1.8", "C2.1.8", "C2.1.8", "C2.1.8"),
      short: L("Ligand-gated channel (ACh)", "リガンド依存性チャネル (ACh)", "配體門控通道 (乙酰膽鹼)", "리간드 개폐 통로 (ACh)"),
      badges: [
        { k: "acc", t: L("Transmembrane", "膜貫通型受容体", "跨膜受體", "막관통 수용체") },
        { k: "warn", t: L("Hydrophilic · Localised", "親水性 · 局所的", "親水性 · 局部作用", "친수성 · 국소적") }
      ],
      steps: [
        L("Resting state (-70 mV): hydrophilic acetylcholine (ACh) cannot cross the phospholipid bilayer. The transmembrane channel gate is closed and Na⁺ stays outside.",
          "静止状態 (-70 mV)：親水性のアセチルコリン (ACh) はリン脂質二重層を通れません。膜貫通チャネルのゲートは閉じ、Na⁺ は細胞外にとどまります。",
          "靜息狀態 (-70 mV)：親水性的乙酰膽鹼 (ACh) 不能穿過磷脂雙層。跨膜通道閘門關閉，Na⁺ 留在細胞外。",
          "휴지 상태 (-70 mV): 친수성 아세틸콜린(ACh)은 인지질 2중층을 통과할 수 없다. 막관통 통로 문이 닫혀 있고 Na⁺는 세포 밖에 머문다."),
        L("1. Ligand binding: ACh binds the complementary extracellular site on the transmembrane receptor, causing a conformational change that opens the pore.",
          "1. リガンド結合：ACh が膜貫通型受容体の細胞外結合部位に結合すると構造変化が起こり、チャネルの孔が開きます。",
          "1. 配體結合：ACh 結合跨膜受體胞外的互補結合位點，引起構象改變並打開孔道。",
          "1. 리간드 결합: ACh가 막관통 수용체의 세포 밖 상보적 결합 부위에 결합하면 입체 구조 변화가 일어나 구멍이 열린다."),
        L("2. Ion influx (amplification): many Na⁺ ions diffuse rapidly down their gradient into the cytoplasm through the open channel.",
          "2. イオン流入（増幅）：開いたチャネルを通って、多数の Na⁺ イオンが勾配に従い細胞質へ急速に流入します。",
          "2. 離子內流（訊號放大）：大量 Na⁺ 離子順梯度經開啟的通道迅速流入細胞質。",
          "2. 이온 유입(증폭): 열린 통로를 통해 많은 Na⁺ 이온이 기울기를 따라 세포질로 빠르게 들어온다."),
        L("3. Depolarisation & clearance: Na⁺ entry shifts membrane potential from -70 mV toward -45 mV (depolarisation). ACh is rapidly broken down, keeping the synaptic effect localised and brief.",
          "3. 脱分極と分解：Na⁺ の流入により膜電位は -70 mV から -45 mV 方向へ変化（脱分極）します。ACh は速やかに分解され、シナプスでの作用は局所的かつ短時間にとどまります。",
          "3. 去極化與清除：Na⁺ 進入使膜電位由 -70 mV 移向 -45 mV（去極化）。ACh 迅速被分解，令突觸作用維持局部且短暫。",
          "3. 탈분극과 제거: Na⁺ 유입으로 막전위가 -70 mV에서 -45 mV 쪽으로 이동한다(탈분극). ACh는 빠르게 분해되어 시냅스 작용이 국소적이고 짧게 유지된다.")
      ]
    },
    {
      id: "gpcr",
      code: L("C2.1.9–10", "C2.1.9–10", "C2.1.9–10", "C2.1.9–10"),
      short: L("GPCR & cAMP (Epinephrine)", "GPCR と cAMP (エピネフリン)", "G 蛋白偶聯受體與 cAMP (腎上腺素)", "GPCR과 cAMP (에피네프린)"),
      badges: [
        { k: "acc", t: L("Transmembrane GPCR", "膜貫通 GPCR", "跨膜 G 蛋白偶聯受體", "막관통 GPCR") },
        { k: "ahl", t: L("Second messenger cAMP", "二次メッセンジャー cAMP", "第二信使 環腺苷酸", "2차 전달자 cAMP") }
      ],
      steps: [
        L("Resting state: hydrophilic epinephrine (adrenaline) travels in blood but cannot cross the bilayer. GPCR, G protein and adenylyl cyclase are inactive; glycogen remains stored.",
          "静止状態：親水性のエピネフリン（アドレナリン）は血液で運ばれますが二重層を通れません。GPCR・Gタンパク質・アデニル酸シクラーゼは不活性で、グリコーゲンは貯蔵されたままです。",
          "靜息狀態：親水性腎上腺素經血液運送但不能穿過雙層。G 蛋白偶聯受體、G 蛋白及腺苷酸環化酶處於非活性狀態，糖原保持儲存。",
          "휴지 상태: 친수성 에피네프린(아드레날린)은 혈액으로 이동하지만 2중층을 통과할 수 없다. GPCR, G 단백질, 아데닐산 고리화 효소는 비활성 상태이고 글리코젠은 저장되어 있다."),
        L("1. GPCR activation: epinephrine binds the transmembrane GPCR, causing a conformational change that activates the attached G protein on the cytoplasmic side.",
          "1. GPCR の活性化：エピネフリンが膜貫通型 GPCR に結合すると構造変化が起き、細胞質側の G タンパク質が活性化します。",
          "1. 受體激活：腎上腺素結合跨膜 G 蛋白偶聯受體，引起構象改變，激活胞質側的 G 蛋白。",
          "1. GPCR 활성화: 에피네프린이 막관통 GPCR에 결합하면 입체 구조 변화가 일어나 세포질 쪽의 G 단백질이 활성화된다."),
        L("2. Second messenger: G protein activates adenylyl cyclase, which converts ATP into many cyclic AMP (cAMP) second-messenger molecules.",
          "2. 二次メッセンジャー：G タンパク質がアデニル酸シクラーゼを活性化し、ATP から多数の環状 AMP (cAMP) が作られます。",
          "2. 第二信使：G 蛋白激活腺苷酸環化酶，將 ATP 轉化為大量環腺苷酸 (cAMP) 第二信使分子。",
          "2. 2차 전달자: G 단백질이 아데닐산 고리화 효소를 활성화하여 ATP를 많은 고리형 AMP(cAMP) 2차 전달자 분자로 전환한다."),
        L("3. Amplification cascade → glucose: cAMP triggers an enzyme phosphorylation cascade (×100 amplification) that breaks glycogen down into glucose for rapid energy.",
          "3. 増幅カスケード → グルコース：cAMP が酵素のリン酸化カスケード（×100 増幅）を始動し、グリコーゲンをグルコースに分解して素早くエネルギーを供給します。",
          "3. 放大級聯 → 葡萄糖：cAMP 觸發酶磷酸化級聯反應（放大一百倍），將糖原分解為葡萄糖以迅速提供能量。",
          "3. 증폭 연쇄 반응 → 포도당: cAMP가 효소 인산화 연쇄 반응(×100 증폭)을 촉발해 글리코젠을 포도당으로 분해하여 빠른 에너지를 공급한다.")
      ]
    },
    {
      id: "rtk",
      code: L("C2.1.11", "C2.1.11", "C2.1.11", "C2.1.11"),
      short: L("Tyrosine kinase (Insulin)", "チロシンキナーゼ (インスリン)", "酪氨酸激酶受體 (胰島素)", "타이로신 인산화 효소 (인슐린)"),
      badges: [
        { k: "acc", t: L("Transmembrane RTK", "膜貫通 RTK", "跨膜酪氨酸激酶受體", "막관통 RTK") },
        { k: "good", t: L("GLUT4 → Glucose uptake", "GLUT4 → グルコース取込", "GLUT4 → 攝取葡萄糖", "GLUT4 → 포도당 흡수") }
      ],
      steps: [
        L("Resting state: hydrophilic insulin cannot cross the bilayer. Receptor tyrosine kinase (RTK) subunits are apart; GLUT4 glucose transporters sit inside cytoplasmic vesicles.",
          "静止状態：親水性のインスリンは二重層を通れません。チロシンキナーゼ受容体 (RTK) のサブユニットは離れており、GLUT4 輸送体は細胞質内の小胞にあります。",
          "靜息狀態：親水性胰島素不能穿過雙層。酪氨酸激酶受體 (RTK) 亞基分開，GLUT4 葡萄糖轉運蛋白留在胞質囊泡內。",
          "휴지 상태: 친수성 인슐린은 2중층을 통과할 수 없다. 수용체 타이로신 인산화 효소(RTK) 소단위체는 떨어져 있고, GLUT4 포도당 수송체는 세포질 소낭 안에 있다."),
        L("1. Dimerisation & autophosphorylation: insulin binds the transmembrane RTK, bringing subunits together; kinase domains autophosphorylate tyrosine residues using ATP.",
          "1. 二量体化と自己リン酸化：インスリンが RTK に結合するとサブユニットが集まり、ATP を使ってチロシン残基を自己リン酸化します。",
          "1. 二聚化與自體磷酸化：胰島素結合酪氨酸激酶受體，使亞基聚合，並利用 ATP 對酪氨酸殘基進行自體磷酸化。",
          "1. 이합체화와 자가인산화: 인슐린이 RTK에 결합하면 소단위체들이 모이고, 효소 부위가 ATP를 사용해 타이로신 잔기를 자가인산화한다."),
        L("2. Intracellular cascade: phosphorylated tyrosines initiate a relay cascade that directs GLUT4-containing vesicles toward the plasma membrane.",
          "2. 細胞内カスケード：リン酸化されたチロシンが細胞内リレーカスケードを動かし、GLUT4 を含む小胞を細胞膜へ移動させます。",
          "2. 胞內級聯：磷酸化的酪氨酸啟動胞內傳遞級聯，引導含 GLUT4 的囊泡移向質膜。",
          "2. 세포 내 연쇄 반응: 인산화된 타이로신이 세포 내 전달 연쇄 반응을 시작해 GLUT4가 들어 있는 소낭을 세포막으로 이동시킨다."),
        L("3. GLUT4 fusion & negative feedback: vesicles fuse to insert GLUT4 into the membrane; glucose enters the cell, lowering blood glucose and reducing insulin release (negative feedback).",
          "3. GLUT4 挿入と負のフィードバック：小胞が融合して GLUT4 が膜に組み込まれ、グルコースが細胞内へ入ります。血糖値が下がるとインスリン分泌も抑えられます（負のフィードバック）。",
          "3. GLUT4 融合與負反饋：囊泡與質膜融合並插入 GLUT4；葡萄糖進入細胞，使血糖下降並透過負反饋減少胰島素分泌。",
          "3. GLUT4 융합과 음성 피드백: 소낭이 세포막과 융합해 GLUT4를 막에 삽입한다. 포도당이 세포 안으로 들어가 혈당이 낮아지면 인슐린 분비가 줄어든다(음성 피드백).")
      ]
    },
    {
      id: "steroid",
      code: L("C2.1.12–13", "C2.1.12–13", "C2.1.12–13", "C2.1.12–13"),
      short: L("Intracellular (Steroid)", "細胞内受容体 (ステロイド)", "胞內受體 (類固醇激素)", "세포 내 수용체 (스테로이드)"),
      badges: [
        { k: "ahl", t: L("Intracellular receptor", "細胞内受容体", "胞內受體", "세포 내 수용체") },
        { k: "warn", t: L("Hydrophobic · Transcription", "疎水性 · 転写調節", "疏水性 · 基因轉錄", "소수성 · 유전자 전사") }
      ],
      steps: [
        L("Resting state: lipophilic steroid hormones (oestradiol or progesterone) travel in blood. The complementary receptor waits inside the cell (cytoplasm or nucleus).",
          "静止状態：脂溶性のステロイドホルモン（エストラジオール・プロゲステロン）が血流から届きます。相補的な受容体は細胞内（細胞質または核内）にあります。",
          "靜息狀態：脂溶性類固醇激素（雌二醇或孕酮）經血液抵達。互補的胞內受體位於細胞質或細胞核內。",
          "휴지 상태: 지용성 스테로이드 호르몬(에스트라다이올 또는 프로게스테론)이 혈액을 타고 온다. 상보적인 수용체는 세포 안(세포질 또는 핵)에 있다."),
        L("1. Crosses bilayer directly: being hydrophobic, the steroid hormone diffuses straight across the phospholipid bilayer without a transmembrane receptor.",
          "1. 二重層を直接通過：疎水性のため、ステロイドホルモンは膜貫通型受容体を使わずにリン脂質二重層を直接拡散して通り抜けます。",
          "1. 直接穿過雙層：由於類固醇激素具疏水性，無需跨膜受體即可直接擴散穿過磷脂雙層。",
          "1. 2중층 직접 통과: 소수성이므로 스테로이드 호르몬은 막관통 수용체 없이 인지질 2중층을 직접 확산해 통과한다."),
        L("2. Binds intracellular receptor: hormone binds its intracellular receptor; the activated hormone–receptor complex passes through a nuclear pore into the nucleus.",
          "2. 細胞内受容体と結合：ホルモンが細胞内受容体に結合し、活性化されたホルモン–受容体複合体が核膜孔を通って核へ入ります。",
          "2. 結合胞內受體：激素與胞內受體結合；激活的激素–受體複合物經核孔進入細胞核。",
          "2. 세포 내 수용체 결합: 호르몬이 세포 내 수용체에 결합하고, 활성화된 호르몬–수용체 복합체가 핵공을 통해 핵 안으로 들어간다."),
        {
          oestradiol: L("3. Alters gene transcription (Oestradiol): complex binds DNA regulatory region, activating genes for uterine lining proliferation and positive-feedback LH surge before ovulation.",
            "3. 遺伝子転写を変化（エストラジオール）：複合体が DNA 調節領域に結合し、子宮内膜の増殖や排卵前の LH サージ（正のフィードバック）に関わる転写を促します。",
            "3. 改變基因轉錄（雌二醇）：複合物結合 DNA 調控區，促進子宮內膜增殖相關基因轉錄，並在排卵前透過正反饋觸發 LH 激增。",
            "3. 유전자 전사 변화(에스트라다이올): 복합체가 DNA 조절 부위에 결합해 자궁내막 증식 유전자를 활성화하고 배란 전 양성 피드백으로 LH 급증을 유도한다."),
          progesterone: L("3. Alters gene transcription (Progesterone): complex binds DNA regulatory region to maintain the endometrium, inhibit uterine contractions, and suppress LH/FSH (negative feedback).",
            "3. 遺伝子転写を変化（プロゲステロン）：複合体が DNA 調節領域に結合し、子宮内膜の維持・子宮収縮の抑制・LH/FSH の抑制（負のフィードバック）を調節します。",
            "3. 改變基因轉錄（孕酮）：複合物結合 DNA 調控區，以維持子宮內膜、抑制子宮收縮，並透過負反饋抑制 LH/FSH。",
            "3. 유전자 전사 변화(프로게스테론): 복합체가 DNA 조절 부위에 결합해 자궁내막을 유지하고 자궁 수축을 억제하며 음성 피드백으로 LH/FSH를 억제한다.")
        }
      ]
    }
  ];

  /* Deterministic coordinates for up to 18 rod-shaped bacteria inside chamber (cx~100, cy~166) */
  var BACT_SPOTS = [
    [76, 146, -18], [122, 168, 22], [96, 198, -8], [58, 182, 34],
    [138, 134, -32], [104, 124, 12], [68, 126, 16], [140, 206, -24],
    [78, 224, 14], [116, 228, -12], [44, 212, -38], [154, 174, 40],
    [88, 168, 4], [126, 120, -14], [52, 152, -28], [152, 224, 16],
    [110, 150, 28], [62, 204, 6]
  ];

  var AI_CHAMBER_SEEDS = [
    [42, 134, 0.8, 0.5], [156, 138, -0.9, 0.6], [46, 226, 0.6, -0.8], [152, 228, -0.7, -0.7],
    [98, 122, 0.4, 0.9], [92, 234, -0.5, -0.6], [40, 172, 0.9, -0.4], [160, 174, -0.8, 0.4],
    [72, 132, 0.7, 0.7], [132, 148, -0.6, 0.8], [76, 194, 0.5, -0.9], [128, 210, -0.8, -0.5],
    [106, 174, 0.6, 0.6], [58, 144, 0.9, 0.3], [144, 190, -0.5, 0.8], [114, 124, -0.7, 0.5],
    [68, 214, 0.8, -0.6], [146, 148, -0.9, -0.3], [86, 156, 0.4, -0.8], [122, 186, -0.6, 0.7],
    [48, 192, 0.7, -0.5], [154, 206, -0.7, 0.6], [100, 218, 0.5, 0.7], [84, 122, -0.4, 0.9]
  ];

  /* -------------------- Model math for Quorum Sensing -------------------- */
  function quorumMetrics(density) {
    var d = clamp(density, 10, 100);
    var base = 0.55 * d;
    var fb = 45 / (1 + Math.exp(-(d - 56) / 4));
    var ai = clamp(Math.round(base + fb), 0, 100);
    var threshold = 50;
    var active = d >= 55;
    var lum;
    if (!active) lum = 0;
    else if (ai < 50) lum = 0;
    else lum = clamp(Math.round(50 + 50 * Math.min(1, (ai - 50) / 38)), 0, 100);
    return { density: d, ai: ai, threshold: threshold, active: active, lum: lum };
  }

  /* ==================== MOUNT ==================== */
  function mount(elRoot, ctx) {
    injectCss();
    elRoot.classList.add("w-chemical-signalling");

    var t = (ctx && typeof ctx.t === "function")
      ? ctx.t
      : function (o) { return (o && typeof o === "object") ? (o.en || "") : String(o || ""); };

    var uid = "cs" + (++uidCounter);
    var optTab = (ctx && ctx.options && typeof ctx.options.tab === "number")
      ? (ctx.options.tab === 1 ? 1 : 0)
      : 0;

    var state = {
      tab: optTab,
      /* Tab 0 */
      density: 25,
      showAI: true,
      env: "squid", // "squid" | "flask"
      /* Tab 1 */
      pathwayIdx: 0,
      step: 0,
      steroid: "oestradiol", // "oestradiol" | "progesterone"
      /* Animation */
      noMotion: reducedMotion(),
      playing: !reducedMotion(),
      vis: true,
      clock: 0
    };

    var dead = false;
    var raf = 0;
    var lastTs = 0;
    var io = null;
    var mql = null;
    var onMqlChange = null;

    elRoot.innerHTML = "";
    var wl = el("div", { class: "wl" });
    elRoot.appendChild(wl);

    /* ---------- Tabs ---------- */
    var tablist = el("div", { class: "wl-tabs", role: "tablist", "aria-label": t(T.tabListAria) });
    wl.appendChild(tablist);
    var tabBtns = T.tabs.map(function (lbl, idx) {
      var b = el("button", {
        type: "button",
        role: "tab",
        id: uid + "-tab-" + idx,
        "aria-selected": idx === state.tab ? "true" : "false",
        tabindex: idx === state.tab ? "0" : "-1",
        onclick: function () { setTab(idx); }
      }, [
        el("span", { text: t(lbl) }),
        el("span", { class: "cs-ahl", text: t(T.ahl) })
      ]);
      tablist.appendChild(b);
      return b;
    });

    tablist.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End") return;
      e.preventDefault();
      var next = state.tab;
      if (e.key === "ArrowRight") next = (state.tab + 1) % tabBtns.length;
      else if (e.key === "ArrowLeft") next = (state.tab + tabBtns.length - 1) % tabBtns.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabBtns.length - 1;
      setTab(next);
      tabBtns[next].focus();
    });

    /* ---------- Shared Stage + Panel ---------- */
    var stage = el("div", { class: "wl-stage" });
    var svgWrap = el("div");
    var legend = el("ul", { class: "wl-legend" });
    stage.appendChild(svgWrap);
    stage.appendChild(legend);
    wl.appendChild(stage);

    var panel = el("div", { class: "wl-panel" });
    wl.appendChild(panel);

    /* ---------- Tab 0 & Tab 1 DOM refs ---------- */
    var qsRefs = {};
    var pwRefs = {};

    function buildLegend(items) {
      legend.innerHTML = "";
      items.forEach(function (it) {
        var sw = el("span", {
          class: "cs-sw" + (it.sq ? " cs-sw--sq" : ""),
          style: "background:" + it.bg + ";border-color:" + (it.bd || "var(--ink-2)")
        });
        legend.appendChild(el("li", null, [sw, el("span", { text: it.label })]));
      });
    }

    /* ---------- Build Tab 0 (Quorum Sensing) ---------- */
    function buildQuorumView() {
      panel.innerHTML = "";
      svgWrap.innerHTML = "";
      qsRefs = {};

      buildLegend([
        { bg: "var(--theme-c-soft)", bd: "var(--theme-c)", label: t(T.legBact) },
        { bg: "var(--warn)", bd: "var(--ink)", label: t(T.legAI) },
        { bg: "var(--ahl-soft)", bd: "var(--ahl)", sq: true, label: t(T.legRec) },
        { bg: "var(--accent)", bd: "var(--accent-ink)", label: t(T.legGlow) }
      ]);

      /* SVG Stage */
      var svg = sv("svg", { viewBox: "0 0 380 266", role: "img", "aria-label": t(T.qsAria) });
      var defs = sv("defs");
      var grad = sv("radialGradient", { id: uid + "-qglow", cx: "50%", cy: "50%", r: "50%" }, [
        sv("stop", { offset: "0%", style: "stop-color:var(--accent);stop-opacity:0.75" }),
        sv("stop", { offset: "58%", style: "stop-color:var(--accent);stop-opacity:0.25" }),
        sv("stop", { offset: "100%", style: "stop-color:var(--accent);stop-opacity:0" })
      ]);
      var mkWarn = sv("marker", { id: uid + "-mwarn", viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "5", markerHeight: "5", orient: "auto" },
        sv("path", { d: "M1,1 L9,5 L1,9 Z", fill: "var(--warn)" }));
      var mkGood = sv("marker", { id: uid + "-mgood", viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "5", markerHeight: "5", orient: "auto" },
        sv("path", { d: "M1,1 L9,5 L1,9 Z", fill: "var(--good)" }));
      var mkAhl = sv("marker", { id: uid + "-mahl", viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "5", markerHeight: "5", orient: "auto" },
        sv("path", { d: "M1,1 L9,5 L1,9 Z", fill: "var(--ahl)" }));
      defs.appendChild(grad);
      defs.appendChild(mkWarn);
      defs.appendChild(mkGood);
      defs.appendChild(mkAhl);
      svg.appendChild(defs);

      svg.appendChild(sv("rect", { x: 0, y: 0, width: 380, height: 266, fill: "var(--surface)" }));

      /* Titles */
      qsRefs.envCap = sv("text", { x: 100, y: 20, "text-anchor": "middle", style: "font-weight:700;font-size:14px" });
      svg.appendChild(qsRefs.envCap);
      svg.appendChild(sv("text", { x: 288, y: 20, "text-anchor": "middle", style: "font-weight:700;font-size:14px", text: t(T.qsZoomTitle) }));

      /* Left container: Squid light organ OR Culture flask */
      qsRefs.squidG = sv("g");
      qsRefs.squidGlowOuter = sv("ellipse", { cx: 100, cy: 170, rx: 92, ry: 80, fill: "url(#" + uid + "-qglow)", opacity: "0" });
      qsRefs.squidG.appendChild(qsRefs.squidGlowOuter);
      qsRefs.squidG.appendChild(sv("path", {
        d: "M42,84 C20,66 26,44 50,54 L60,64 C66,36 134,36 140,64 L150,54 C174,44 180,66 158,84 L164,96 L36,96 Z",
        fill: "var(--surface-2)", stroke: "var(--ink-2)", "stroke-width": "1.6", "stroke-linejoin": "round"
      }));
      qsRefs.squidG.appendChild(sv("circle", { cx: 74, cy: 80, r: 4, fill: "var(--ink)" }));
      qsRefs.squidG.appendChild(sv("circle", { cx: 126, cy: 80, r: 4, fill: "var(--ink)" }));
      qsRefs.squidOrgan = sv("rect", {
        x: 24, y: 94, width: 152, height: 150, rx: 34,
        fill: "var(--surface-2)", stroke: "var(--ink-2)", "stroke-width": "2"
      });
      qsRefs.squidG.appendChild(qsRefs.squidOrgan);
      qsRefs.squidOrganGlow = sv("rect", {
        x: 25, y: 95, width: 150, height: 148, rx: 33,
        fill: "url(#" + uid + "-qglow)", opacity: "0"
      });
      qsRefs.squidG.appendChild(qsRefs.squidOrganGlow);
      svg.appendChild(qsRefs.squidG);

      /* Culture flask alternative */
      qsRefs.flaskG = sv("g");
      qsRefs.flaskGlowOuter = sv("ellipse", { cx: 100, cy: 176, rx: 92, ry: 74, fill: "url(#" + uid + "-qglow)", opacity: "0" });
      qsRefs.flaskG.appendChild(qsRefs.flaskGlowOuter);
      qsRefs.flaskBody = sv("path", {
        d: "M78,42 L122,42 L122,78 L174,218 C178,232 168,244 152,244 L48,244 C32,244 22,232 26,218 L78,78 Z",
        fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "2", "stroke-linejoin": "round"
      });
      qsRefs.flaskG.appendChild(qsRefs.flaskBody);
      qsRefs.flaskBroth = sv("path", {
        d: "M64,116 L136,116 L172,216 C176,230 166,242 150,242 L50,242 C34,242 24,230 28,216 Z",
        fill: "var(--surface-2)"
      });
      qsRefs.flaskG.appendChild(qsRefs.flaskBroth);
      qsRefs.flaskBrothGlow = sv("path", {
        d: "M64,116 L136,116 L172,216 C176,230 166,242 150,242 L50,242 C34,242 24,230 28,216 Z",
        fill: "url(#" + uid + "-qglow)", opacity: "0"
      });
      qsRefs.flaskG.appendChild(qsRefs.flaskBrothGlow);
      qsRefs.flaskG.appendChild(sv("rect", { x: 74, y: 36, width: 52, height: 8, rx: 3, fill: "var(--surface-2)", stroke: "var(--ink-2)", "stroke-width": "1.6" }));
      svg.appendChild(qsRefs.flaskG);

      /* Light rays around chamber when glowing */
      qsRefs.raysG = sv("g", { opacity: "0" });
      [
        [16, 130, 6, 124], [14, 170, 3, 170], [18, 210, 7, 218],
        [184, 130, 194, 124], [186, 170, 197, 170], [182, 210, 193, 218],
        [72, 248, 66, 259], [100, 250, 100, 261], [128, 248, 134, 259]
      ].forEach(function (r) {
        qsRefs.raysG.appendChild(sv("line", {
          x1: r[0], y1: r[1], x2: r[2], y2: r[3],
          stroke: "var(--accent)", "stroke-width": "2.4", "stroke-linecap": "round"
        }));
      });
      svg.appendChild(qsRefs.raysG);

      /* Bacteria layer inside chamber */
      qsRefs.bactLayer = sv("g");
      qsRefs.bacts = BACT_SPOTS.map(function (b) {
        var g = sv("g", { transform: "translate(" + b[0] + " " + b[1] + ") rotate(" + b[2] + ")" });
        var halo = sv("ellipse", { cx: 0, cy: 0, rx: 14, ry: 9, fill: "var(--accent)", opacity: "0" });
        var body = sv("rect", { x: -9, y: -4, width: 18, height: 8, rx: 4, fill: "var(--theme-c-soft)", stroke: "var(--theme-c)", "stroke-width": "1.4" });
        g.appendChild(halo);
        g.appendChild(body);
        qsRefs.bactLayer.appendChild(g);
        return { g: g, halo: halo, body: body };
      });
      svg.appendChild(qsRefs.bactLayer);

      /* AI molecules & diffusion arrows inside chamber */
      qsRefs.aiChamberLayer = sv("g");
      qsRefs.aiDots = AI_CHAMBER_SEEDS.map(function (s) {
        var c = sv("circle", { cx: s[0], cy: s[1], r: 3, fill: "var(--warn)", stroke: "var(--surface)", "stroke-width": "0.8" });
        qsRefs.aiChamberLayer.appendChild(c);
        return { el: c, x: s[0], y: s[1], vx: s[2], vy: s[3] };
      });
      qsRefs.outArrows = sv("g");
      [
        [44, 118, 14, 106], [156, 118, 186, 106], [38, 200, 12, 210], [162, 200, 188, 210]
      ].forEach(function (a) {
        qsRefs.outArrows.appendChild(sv("line", {
          x1: a[0], y1: a[1], x2: a[2], y2: a[3],
          stroke: "var(--warn)", "stroke-width": "1.8", "stroke-dasharray": "3 2",
          "marker-end": "url(#" + uid + "-mwarn)"
        }));
      });
      qsRefs.aiChamberLayer.appendChild(qsRefs.outArrows);

      qsRefs.inArrows = sv("g", { opacity: "0" });
      [
        [36, 142, 62, 146], [164, 168, 138, 168], [98, 232, 98, 210]
      ].forEach(function (a) {
        qsRefs.inArrows.appendChild(sv("line", {
          x1: a[0], y1: a[1], x2: a[2], y2: a[3],
          stroke: "var(--warn)", "stroke-width": "2",
          "marker-end": "url(#" + uid + "-mwarn)"
        }));
      });
      qsRefs.aiChamberLayer.appendChild(qsRefs.inArrows);
      svg.appendChild(qsRefs.aiChamberLayer);

      /* Chamber diffusion label */
      qsRefs.chamberStatus = sv("text", { x: 100, y: 258, "text-anchor": "middle", class: "cs-halo", style: "font-weight:700;font-size:13.5px" });
      svg.appendChild(qsRefs.chamberStatus);

      /* Zoom lines connecting bacterium to zoom panel */
      svg.appendChild(sv("line", { x1: 132, y1: 162, x2: 204, y2: 34, stroke: "var(--line-strong)", "stroke-width": "1.2", "stroke-dasharray": "4 3" }));
      svg.appendChild(sv("line", { x1: 132, y1: 174, x2: 204, y2: 242, stroke: "var(--line-strong)", "stroke-width": "1.2", "stroke-dasharray": "4 3" }));

      /* Right panel: Zoomed single Vibrio fischeri cell */
      svg.appendChild(sv("rect", {
        x: 204, y: 32, width: 168, height: 212, rx: 10,
        fill: "var(--surface-2)", stroke: "var(--line-strong)", "stroke-width": "1.4"
      }));

      qsRefs.zoomGlow = sv("ellipse", { cx: 288, cy: 138, rx: 76, ry: 90, fill: "url(#" + uid + "-qglow)", opacity: "0" });
      svg.appendChild(qsRefs.zoomGlow);

      qsRefs.zoomCell = sv("rect", {
        x: 220, y: 54, width: 136, height: 168, rx: 32,
        fill: "var(--surface)", stroke: "var(--theme-c)", "stroke-width": "3"
      });
      svg.appendChild(qsRefs.zoomCell);

      /* Zoomed AI entry/exit arrows across cell membrane */
      qsRefs.zoomOutArr = sv("g");
      qsRefs.zoomOutArr.appendChild(sv("line", {
        x1: 244, y1: 86, x2: 208, y2: 64,
        stroke: "var(--warn)", "stroke-width": "2.2", "stroke-dasharray": "4 2",
        "marker-end": "url(#" + uid + "-mwarn)"
      }));
      qsRefs.zoomOutArr.appendChild(sv("circle", { cx: 210, cy: 65, r: 4, fill: "var(--warn)", stroke: "var(--surface)", "stroke-width": "1" }));
      svg.appendChild(qsRefs.zoomOutArr);

      qsRefs.zoomInArr = sv("g", { opacity: "0" });
      qsRefs.zoomInArr.appendChild(sv("line", {
        x1: 208, y1: 68, x2: 248, y2: 96,
        stroke: "var(--warn)", "stroke-width": "2.4",
        "marker-end": "url(#" + uid + "-mwarn)"
      }));
      qsRefs.zoomInArr.appendChild(sv("circle", { cx: 212, cy: 71, r: 4, fill: "var(--warn)", stroke: "var(--surface)", "stroke-width": "1" }));
      qsRefs.zoomInArr.appendChild(sv("circle", { cx: 228, cy: 82, r: 4, fill: "var(--warn)", stroke: "var(--surface)", "stroke-width": "1" }));
      svg.appendChild(qsRefs.zoomInArr);

      /* Intracellular receptor with complementary notch */
      qsRefs.receptorG = sv("g");
      qsRefs.receptorShape = sv("path", {
        d: "M248,92 L288,92 C294,92 298,96 298,102 L298,118 C298,124 294,128 288,128 L248,128 L248,117 C256,117 258,103 248,103 Z",
        fill: "var(--ahl-soft)", stroke: "var(--ahl)", "stroke-width": "2"
      });
      qsRefs.receptorG.appendChild(qsRefs.receptorShape);
      qsRefs.boundAI = sv("circle", { cx: 249, cy: 110, r: 5.5, fill: "var(--warn)", stroke: "var(--ink)", "stroke-width": "1.2", opacity: "0" });
      qsRefs.receptorG.appendChild(qsRefs.boundAI);
      svg.appendChild(qsRefs.receptorG);
      svg.appendChild(sv("text", { x: 278, y: 86, "text-anchor": "middle", class: "cs-halo", style: "font-size:13.5px;font-weight:700;fill:var(--ahl)", text: t(T.qsReceptor) }));

      /* Transcription arrow from receptor to DNA */
      qsRefs.transArr = sv("line", {
        x1: 274, y1: 129, x2: 274, y2: 158,
        stroke: "var(--ahl)", "stroke-width": "2.2", "stroke-dasharray": "4 3",
        "marker-end": "url(#" + uid + "-mahl)", opacity: "0.35"
      });
      svg.appendChild(qsRefs.transArr);

      /* Bacterial DNA + gene transcription */
      svg.appendChild(sv("path", {
        d: "M236,168 Q256,158 276,168 T316,168",
        fill: "none", stroke: "var(--ink-2)", "stroke-width": "2.5", "stroke-linecap": "round"
      }));
      svg.appendChild(sv("path", {
        d: "M236,174 Q256,184 276,174 T316,174",
        fill: "none", stroke: "var(--ink-2)", "stroke-width": "2.5", "stroke-linecap": "round"
      }));
      svg.appendChild(sv("text", { x: 278, y: 196, "text-anchor": "middle", class: "cs-halo", style: "font-size:13.5px;font-weight:700", text: t(T.qsDNA) }));

      /* Bioluminescence photon bursts inside zoom cell */
      qsRefs.zoomLumG = sv("g", { opacity: "0" });
      qsRefs.zoomLumG.appendChild(sv("circle", { cx: 332, cy: 196, r: 16, fill: "var(--accent)", opacity: "0.3" }));
      qsRefs.zoomLumG.appendChild(sv("circle", { cx: 332, cy: 196, r: 9, fill: "var(--accent-soft)", stroke: "var(--accent)", "stroke-width": "2" }));
      qsRefs.zoomLumG.appendChild(sv("text", { x: 332, y: 200, "text-anchor": "middle", style: "font-size:12px;font-weight:800;fill:var(--accent-ink)", text: t(T.qsGlow) }));
      svg.appendChild(qsRefs.zoomLumG);

      /* Positive feedback curved loop */
      qsRefs.fbPath = sv("path", {
        d: "M318,166 C348,154 348,112 314,108",
        fill: "none", stroke: "var(--good)", "stroke-width": "2.4", "stroke-dasharray": "4 3",
        "marker-end": "url(#" + uid + "-mgood)", opacity: "0.25"
      });
      svg.appendChild(qsRefs.fbPath);
      qsRefs.fbLabel = sv("text", { x: 332, y: 140, "text-anchor": "middle", class: "cs-halo", style: "font-size:13px;font-weight:700;fill:var(--good)", opacity: "0.45", text: t(T.qsFB) });
      svg.appendChild(qsRefs.fbLabel);

      /* Bottom status inside zoom section */
      qsRefs.zoomStatus = sv("text", { x: 288, y: 258, "text-anchor": "middle", class: "cs-halo", style: "font-weight:700;font-size:13.5px" });
      svg.appendChild(qsRefs.zoomStatus);

      svgWrap.appendChild(svg);

      /* ---------- Tab 0 Panel Controls ---------- */
      var envRow = el("div", { class: "cs-seg", role: "group", "aria-label": t(T.envSquid) });
      qsRefs.bSquid = el("button", {
        type: "button", class: "cs-btn",
        "aria-pressed": state.env === "squid" ? "true" : "false",
        text: t(T.envSquid),
        onclick: function () { state.env = "squid"; updateQuorum(); }
      });
      qsRefs.bFlask = el("button", {
        type: "button", class: "cs-btn",
        "aria-pressed": state.env === "flask" ? "true" : "false",
        text: t(T.envFlask),
        onclick: function () { state.env = "flask"; updateQuorum(); }
      });
      envRow.appendChild(qsRefs.bSquid);
      envRow.appendChild(qsRefs.bFlask);
      panel.appendChild(envRow);

      var ctrl = el("div", { class: "cs-ctrl" });
      var sliderId = uid + "-dens";
      qsRefs.densVal = el("span", { class: "cs-val" });
      ctrl.appendChild(el("div", { class: "cs-ctrl-top" }, [
        el("label", { for: sliderId, text: t(T.densLbl) }),
        qsRefs.densVal
      ]));
      qsRefs.slider = el("input", {
        type: "range",
        id: sliderId,
        min: "10",
        max: "100",
        step: "1",
        value: String(state.density)
      });
      qsRefs.slider.addEventListener("input", function () {
        state.density = Number(qsRefs.slider.value);
        updateQuorum();
      });
      ctrl.appendChild(qsRefs.slider);
      ctrl.appendChild(el("div", { class: "cs-scale" }, [
        el("span", { text: t(T.low) }),
        el("span", { text: t(T.threshold) + " (55%)" }),
        el("span", { text: t(T.high) })
      ]));
      var presetRow = el("div", { class: "cs-preset-row" });
      [
        { lbl: T.low, val: 20 },
        { lbl: T.threshold, val: 58 },
        { lbl: T.high, val: 92 }
      ].forEach(function (p) {
        presetRow.appendChild(el("button", {
          type: "button",
          class: "cs-btn",
          text: t(p.lbl),
          onclick: function () {
            state.density = p.val;
            qsRefs.slider.value = String(p.val);
            updateQuorum();
          }
        }));
      });
      ctrl.appendChild(presetRow);
      panel.appendChild(ctrl);

      var optRow = el("div", { class: "cs-row" });
      var chkId = uid + "-ai";
      qsRefs.aiChk = el("input", { type: "checkbox", id: chkId });
      qsRefs.aiChk.checked = state.showAI;
      qsRefs.aiChk.addEventListener("change", function () {
        state.showAI = !!qsRefs.aiChk.checked;
        updateQuorum();
      });
      var chkLbl = el("label", { class: "cs-chk", for: chkId, style: "flex:1 1 11rem" }, [
        qsRefs.aiChk,
        el("span", { text: t(T.showAI) })
      ]);
      qsRefs.playBtn = el("button", {
        type: "button",
        class: "cs-btn",
        onclick: function () {
          if (state.noMotion) return;
          state.playing = !state.playing;
          syncPlayBtn(qsRefs.playBtn);
          kick();
        }
      });
      syncPlayBtn(qsRefs.playBtn);
      optRow.appendChild(chkLbl);
      optRow.appendChild(qsRefs.playBtn);
      panel.appendChild(optRow);

      var gauges = el("div", { class: "cs-gauges" });
      function mkGauge(lblText, fillCls, hasThresh) {
        var valEl = el("span");
        var fillEl = el("div", { class: "cs-fill " + fillCls, style: "width:0%" });
        var track = el("div", { class: "cs-track" }, fillEl);
        if (hasThresh) track.appendChild(el("div", { class: "cs-thresh", "aria-hidden": "true" }));
        var g = el("div", { class: "cs-g" }, [
          el("div", { class: "cs-gh" }, [el("span", { text: lblText }), valEl]),
          track
        ]);
        gauges.appendChild(g);
        return { val: valEl, fill: fillEl };
      }
      qsRefs.gDens = mkGauge(t(T.gDens), "cs-fill--dens", false);
      qsRefs.gAI = mkGauge(t(T.gAI) + " (" + t(T.gThreshTag) + " 50%)", "cs-fill--ai", true);
      qsRefs.gLum = mkGauge(t(T.gLum), "cs-fill--lum", false);
      panel.appendChild(gauges);

      qsRefs.info = el("div", { class: "cs-info", "aria-live": "polite" });
      panel.appendChild(qsRefs.info);

      panel.appendChild(el("details", null, [
        el("summary", { text: t(T.more) }),
        el("p", { text: t(T.qsDetail) })
      ]));

      panel.appendChild(el("p", { class: "wl-exam" }, [
        el("strong", { text: t(T.exam) + ": " }),
        document.createTextNode(t(T.qsExam))
      ]));

      updateQuorum();
    }

    function updateQuorum() {
      if (state.tab !== 0 || !qsRefs.slider) return;
      var m = quorumMetrics(state.density);
      var lumFrac = m.lum / 100;
      var isSquid = state.env === "squid";

      qsRefs.bSquid.setAttribute("aria-pressed", isSquid ? "true" : "false");
      qsRefs.bFlask.setAttribute("aria-pressed", isSquid ? "false" : "true");
      qsRefs.squidG.setAttribute("display", isSquid ? "inline" : "none");
      qsRefs.flaskG.setAttribute("display", isSquid ? "none" : "inline");
      qsRefs.envCap.textContent = isSquid ? t(T.qsSquidCap) : t(T.qsFlaskCap);

      var tier = m.density < 55 ? t(T.low) : (m.density < 75 ? t(T.threshold) : t(T.high));
      qsRefs.densVal.textContent = m.density + "% (" + tier + ")";
      qsRefs.gDens.val.textContent = m.density + "%";
      qsRefs.gDens.fill.style.width = m.density + "%";

      qsRefs.gAI.val.textContent = m.ai + "%";
      qsRefs.gAI.fill.style.width = m.ai + "%";
      qsRefs.gAI.fill.classList.toggle("is-high", m.active);

      qsRefs.gLum.val.textContent = m.lum + "%";
      qsRefs.gLum.fill.style.width = m.lum + "%";
      qsRefs.gLum.fill.classList.toggle("is-on", m.lum >= 50);

      qsRefs.squidGlowOuter.setAttribute("opacity", f1(lumFrac * 0.9));
      qsRefs.squidOrganGlow.setAttribute("opacity", f1(lumFrac * 0.95));
      qsRefs.flaskGlowOuter.setAttribute("opacity", f1(lumFrac * 0.9));
      qsRefs.flaskBrothGlow.setAttribute("opacity", f1(lumFrac * 0.95));
      qsRefs.squidOrgan.setAttribute("stroke", m.active ? "var(--accent)" : "var(--ink-2)");
      qsRefs.flaskBody.setAttribute("stroke", m.active ? "var(--accent)" : "var(--ink-2)");
      qsRefs.raysG.setAttribute("opacity", m.lum >= 50 ? f1(0.35 + 0.65 * lumFrac) : "0");

      var visCount = Math.max(2, Math.round((m.density / 100) * qsRefs.bacts.length));
      qsRefs.bacts.forEach(function (b, idx) {
        var on = idx < visCount;
        b.g.setAttribute("display", on ? "inline" : "none");
        b.halo.setAttribute("opacity", m.active ? f1(0.35 + 0.45 * lumFrac) : "0");
        b.body.setAttribute("fill", m.active ? "var(--accent-soft)" : "var(--theme-c-soft)");
        b.body.setAttribute("stroke", m.active ? "var(--accent)" : "var(--theme-c)");
      });

      qsRefs.aiChamberLayer.setAttribute("display", state.showAI ? "inline" : "none");
      var aiCount = Math.max(3, Math.round((m.ai / 100) * qsRefs.aiDots.length));
      qsRefs.aiDots.forEach(function (d, idx) {
        d.el.setAttribute("display", idx < aiCount ? "inline" : "none");
      });
      qsRefs.outArrows.setAttribute("opacity", m.active ? "0.1" : "0.95");
      qsRefs.inArrows.setAttribute("opacity", m.active ? "0.95" : "0");
      qsRefs.chamberStatus.textContent = m.active ? t(T.qsAIAccum) : t(T.qsAIDiffOut);
      qsRefs.chamberStatus.setAttribute("fill", m.active ? "var(--accent-ink)" : "var(--warn)");

      qsRefs.zoomGlow.setAttribute("opacity", f1(lumFrac * 0.85));
      qsRefs.zoomCell.setAttribute("stroke", m.active ? "var(--accent)" : "var(--theme-c)");
      qsRefs.zoomCell.setAttribute("fill", m.active ? "var(--accent-soft)" : "var(--surface)");
      qsRefs.zoomOutArr.setAttribute("display", (state.showAI && !m.active) ? "inline" : "none");
      qsRefs.zoomInArr.setAttribute("opacity", (state.showAI && m.active) ? "1" : "0");
      qsRefs.boundAI.setAttribute("opacity", m.active ? "1" : "0");
      qsRefs.receptorShape.setAttribute("stroke-width", m.active ? "2.8" : "2");
      qsRefs.transArr.setAttribute("opacity", m.active ? "1" : "0.25");
      qsRefs.transArr.setAttribute("stroke-dasharray", m.active ? "none" : "4 3");
      qsRefs.zoomLumG.setAttribute("opacity", m.active ? f1(0.5 + 0.5 * lumFrac) : "0");
      qsRefs.fbPath.setAttribute("opacity", m.active ? "1" : "0.2");
      qsRefs.fbPath.setAttribute("stroke-dasharray", m.active ? "none" : "4 3");
      qsRefs.fbLabel.setAttribute("opacity", m.active ? "1" : "0.35");

      qsRefs.zoomStatus.textContent = m.active ? t(T.qsStatusOn) : t(T.qsStatusLow);
      qsRefs.zoomStatus.setAttribute("fill", m.active ? "var(--accent-ink)" : "var(--muted)");

      var msgObj = !m.active ? T.qsMsgLow : (m.density < 75 ? T.qsMsgThresh : T.qsMsgHigh);
      qsRefs.info.classList.toggle("is-glow", m.active);
      qsRefs.info.textContent = t(msgObj);
    }

    /* ---------- Build Tab 1 (Signal Transduction Pathways) ---------- */
    function buildPathwaysView() {
      panel.innerHTML = "";
      svgWrap.innerHTML = "";
      pwRefs = {};

      buildLegend([
        { bg: "var(--accent)", bd: "var(--accent-ink)", label: t(T.legLigand) },
        { bg: "var(--ahl-soft)", bd: "var(--ahl)", sq: true, label: t(T.legRecep) },
        { bg: "var(--warn-soft)", bd: "var(--warn)", label: t(T.legIonATP) },
        { bg: "var(--good)", bd: "var(--ink)", sq: true, label: t(T.legResp) }
      ]);

      var svg = sv("svg", { viewBox: "0 0 380 266", role: "img", "aria-label": t(T.pwAria) });
      var defs = sv("defs");
      [
        ["acc", "var(--accent)"],
        ["warn", "var(--warn)"],
        ["good", "var(--good)"],
        ["ahl", "var(--ahl)"],
        ["bad", "var(--bad)"]
      ].forEach(function (pair) {
        defs.appendChild(sv("marker", {
          id: uid + "-p-" + pair[0], viewBox: "0 0 10 10", refX: "8", refY: "5",
          markerWidth: "5", markerHeight: "5", orient: "auto"
        }, sv("path", { d: "M1,1 L9,5 L1,9 Z", fill: pair[1] })));
      });
      svg.appendChild(defs);
      pwRefs.svg = svg;
      pwRefs.dyn = sv("g");
      svg.appendChild(pwRefs.dyn);
      svgWrap.appendChild(svg);

      var pwGrid = el("div", { class: "cs-pathways", role: "group", "aria-label": t(T.tabs[1]) });
      pwRefs.pwBtns = PATHWAYS.map(function (pw, idx) {
        var b = el("button", {
          type: "button",
          class: "cs-btn",
          "data-pathway": pw.id,
          "aria-pressed": idx === state.pathwayIdx ? "true" : "false",
          onclick: function () {
            state.pathwayIdx = idx;
            state.step = 0;
            updatePathways();
          }
        }, [
          el("span", { class: "cs-pcode", text: t(pw.code) }),
          el("span", { class: "cs-ptitle", text: t(pw.short) })
        ]);
        pwGrid.appendChild(b);
        return b;
      });
      panel.appendChild(pwGrid);

      pwRefs.steroidRow = el("div", { class: "cs-seg", role: "group", "aria-label": t(T.steroidOest) + " / " + t(T.steroidProg) });
      pwRefs.bOest = el("button", {
        type: "button", class: "cs-btn", text: t(T.steroidOest),
        onclick: function () { state.steroid = "oestradiol"; updatePathways(); }
      });
      pwRefs.bProg = el("button", {
        type: "button", class: "cs-btn", text: t(T.steroidProg),
        onclick: function () { state.steroid = "progesterone"; updatePathways(); }
      });
      pwRefs.steroidRow.appendChild(pwRefs.bOest);
      pwRefs.steroidRow.appendChild(pwRefs.bProg);
      panel.appendChild(pwRefs.steroidRow);

      var actRow = el("div", { class: "cs-actions" });
      pwRefs.btnTrigger = el("button", {
        type: "button",
        class: "cs-btn",
        text: t(T.triggerBtn),
        onclick: function () {
          state.step = 1;
          updatePathways();
        }
      });
      pwRefs.btnNext = el("button", {
        type: "button",
        class: "cs-btn",
        text: t(T.nextBtn),
        onclick: function () {
          if (state.step < 3) {
            state.step += 1;
            updatePathways();
          }
        }
      });
      pwRefs.btnReset = el("button", {
        type: "button",
        class: "cs-btn",
        text: t(T.resetBtn),
        onclick: function () {
          state.step = 0;
          updatePathways();
        }
      });
      actRow.appendChild(pwRefs.btnTrigger);
      actRow.appendChild(pwRefs.btnNext);
      actRow.appendChild(pwRefs.btnReset);
      panel.appendChild(actRow);

      var stepRow = el("div", { class: "cs-row" });
      var stepDotsWrap = el("div", { class: "cs-steps", style: "flex:1 1 12rem" });
      pwRefs.stepDots = [0, 1, 2, 3].map(function (sIdx) {
        var b = el("button", {
          type: "button",
          class: "cs-step-dot",
          text: String(sIdx),
          "aria-label": t(T.stepLabel) + " " + sIdx,
          onclick: function () {
            state.step = sIdx;
            updatePathways();
          }
        });
        stepDotsWrap.appendChild(b);
        return b;
      });
      pwRefs.playBtn = el("button", {
        type: "button",
        class: "cs-btn",
        onclick: function () {
          if (state.noMotion) return;
          state.playing = !state.playing;
          syncPlayBtn(pwRefs.playBtn);
          kick();
        }
      });
      syncPlayBtn(pwRefs.playBtn);
      stepRow.appendChild(stepDotsWrap);
      stepRow.appendChild(pwRefs.playBtn);
      panel.appendChild(stepRow);

      pwRefs.info = el("div", { class: "cs-info", "aria-live": "polite" });
      panel.appendChild(pwRefs.info);

      panel.appendChild(el("details", null, [
        el("summary", { text: t(T.more) }),
        el("p", { text: t(T.pwDetail) })
      ]));
      panel.appendChild(el("p", { class: "wl-exam" }, [
        el("strong", { text: t(T.exam) + ": " }),
        document.createTextNode(t(T.pwExam))
      ]));

      updatePathways();
    }

    function drawBilayer(parent, gaps) {
      parent.appendChild(sv("rect", {
        x: 6, y: 69, width: 368, height: 24, rx: 3,
        fill: "var(--warn-soft)", stroke: "var(--warn)", "stroke-width": "1"
      }));
      for (var x = 14; x <= 366; x += 11) {
        var skip = false;
        for (var i = 0; i < gaps.length; i++) {
          if (x >= gaps[i][0] && x <= gaps[i][1]) { skip = true; break; }
        }
        if (skip) continue;
        parent.appendChild(sv("line", { x1: x - 1.5, y1: 71, x2: x - 1.5, y2: 91, stroke: "var(--warn)", "stroke-width": "1.1", opacity: "0.55" }));
        parent.appendChild(sv("line", { x1: x + 1.5, y1: 71, x2: x + 1.5, y2: 91, stroke: "var(--warn)", "stroke-width": "1.1", opacity: "0.55" }));
        parent.appendChild(sv("circle", { cx: x, cy: 67.5, r: 3.3, fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "1.1" }));
        parent.appendChild(sv("circle", { cx: x, cy: 94.5, r: 3.3, fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "1.1" }));
      }
    }

    function drawBlockedCue(parent, x) {
      parent.appendChild(sv("path", {
        d: "M" + x + ",46 L" + x + ",63",
        fill: "none", stroke: "var(--bad)", "stroke-width": "1.8", "stroke-dasharray": "3 2"
      }));
      parent.appendChild(sv("line", { x1: x - 5, y1: 58, x2: x + 5, y2: 68, stroke: "var(--bad)", "stroke-width": "2" }));
      parent.appendChild(sv("line", { x1: x + 5, y1: 58, x2: x - 5, y2: 68, stroke: "var(--bad)", "stroke-width": "2" }));
      parent.appendChild(sv("text", {
        x: x + 8, y: 58, class: "cs-halo",
        style: "font-size:13px;font-weight:700;fill:var(--bad)",
        text: t(T.bilayerBlocked)
      }));
    }

    function drawNaIon(parent, x, y) {
      var grp = sv("g", { transform: "translate(" + x + " " + y + ")" }, [
        sv("circle", { cx: 0, cy: 0, r: 6.5, fill: "var(--warn-soft)", stroke: "var(--warn)", "stroke-width": "1.6" }),
        sv("text", { x: 0, y: 4, "text-anchor": "middle", style: "font-size:12px;font-weight:800;fill:var(--warn)", text: "+" })
      ]);
      parent.appendChild(grp);
      return grp;
    }

    function renderPathwaySvg() {
      var g = pwRefs.dyn;
      if (!g) return;
      g.innerHTML = "";
      pwRefs.animTargets = [];

      var pw = PATHWAYS[state.pathwayIdx];
      var s = state.step;
      var isSteroid = pw.id === "steroid";

      /* Background regions */
      g.appendChild(sv("rect", { x: 0, y: 0, width: 380, height: 67, fill: "var(--surface-2)" }));
      g.appendChild(sv("rect", { x: 0, y: 95, width: 380, height: 171, fill: "var(--surface)" }));

      /* Top classification strip */
      g.appendChild(sv("rect", {
        x: 6, y: 5, width: 368, height: 22, rx: 4,
        fill: isSteroid ? "var(--ahl-soft)" : "var(--accent-soft)",
        stroke: isSteroid ? "var(--ahl)" : "var(--accent)",
        "stroke-width": "1.2"
      }));
      g.appendChild(sv("text", {
        x: 190, y: 20, "text-anchor": "middle",
        style: "font-size:13.5px;font-weight:700;fill:" + (isSteroid ? "var(--ahl)" : "var(--accent-ink)"),
        text: isSteroid ? t(T.hydrophobicTag) : t(T.hydrophilicTag)
      }));

      g.appendChild(sv("text", { x: 10, y: 42, style: "font-size:13px;fill:var(--muted)", text: t(T.extracell) }));
      g.appendChild(sv("text", { x: 10, y: 113, style: "font-size:13px;fill:var(--muted)", text: t(T.cytoplasm) }));

      if (pw.id === "ach") {
        drawBilayer(g, [[156, 224]]);
        drawBlockedCue(g, 34);

        var open = s === 1 || s === 2;
        var shift = open ? 9 : 0;
        g.appendChild(sv("rect", {
          x: 158 - shift, y: 54, width: 28, height: 50, rx: 6,
          fill: open ? "var(--accent-soft)" : "var(--surface)", stroke: "var(--accent)", "stroke-width": "2"
        }));
        g.appendChild(sv("rect", {
          x: 194 + shift, y: 54, width: 28, height: 50, rx: 6,
          fill: open ? "var(--accent-soft)" : "var(--surface)", stroke: "var(--accent)", "stroke-width": "2"
        }));
        if (!open) {
          g.appendChild(sv("line", { x1: 184, y1: 80, x2: 196, y2: 80, stroke: "var(--bad)", "stroke-width": "4", "stroke-linecap": "round" }));
        }
        g.appendChild(sv("text", { x: 190, y: 121, "text-anchor": "middle", class: "cs-halo", style: "font-weight:700;font-size:13.5px", text: open ? t(T.chOpen) : t(T.chClosed) }));

        /* ACh ligands */
        if (s === 3) {
          [[136, 44], [244, 44]].forEach(function (p) {
            g.appendChild(sv("path", { d: "M" + (p[0] - 5) + "," + p[1] + " A5,5 0 0 1 " + (p[0] + 1) + "," + (p[1] - 4), fill: "none", stroke: "var(--muted)", "stroke-width": "2" }));
            g.appendChild(sv("path", { d: "M" + (p[0] + 3) + "," + (p[1] + 4) + " A5,5 0 0 1 " + (p[0] + 8) + "," + p[1], fill: "none", stroke: "var(--muted)", "stroke-width": "2" }));
          });
          g.appendChild(sv("text", { x: 190, y: 44, "text-anchor": "middle", class: "cs-halo", style: "font-size:13px;fill:var(--muted)", text: t(T.achCleared) }));
        } else {
          var achSpots = s === 0 ? [[164, 40], [216, 40]] : [[162, 55], [218, 55]];
          achSpots.forEach(function (p, i) {
            g.appendChild(sv("circle", { cx: p[0], cy: p[1], r: 7, fill: "var(--accent)", stroke: "var(--surface)", "stroke-width": "1.2" }));
            if (i === 0) g.appendChild(sv("text", { x: p[0] - 11, y: p[1] + 4, "text-anchor": "end", class: "cs-halo", style: "font-weight:700;font-size:13.5px", text: "ACh" }));
          });
        }

        /* Na+ ions outside */
        [[280, 40], [312, 48], [344, 39], [296, 56], [358, 52]].forEach(function (p) {
          drawNaIon(g, p[0], p[1]);
        });
        g.appendChild(sv("text", { x: 324, y: 65, "text-anchor": "middle", class: "cs-halo", style: "font-size:13px;font-weight:700;fill:var(--warn)", text: t(T.highNa) }));

        if (s === 2) {
          g.appendChild(sv("line", {
            x1: 190, y1: 48, x2: 190, y2: 176,
            stroke: "var(--warn)", "stroke-width": "2.6",
            "marker-end": "url(#" + uid + "-p-warn)"
          }));
          [[190, 82], [184, 146], [204, 164], [174, 184], [210, 194]].forEach(function (p, idx) {
            var ion = drawNaIon(g, p[0], p[1]);
            if (idx === 0) pwRefs.animTargets.push({ el: ion, type: "drop", x: 190, y0: 54, y1: 162, phase: 0 });
          });
          g.appendChild(sv("text", { x: 230, y: 152, class: "cs-halo", style: "font-size:13.5px;font-weight:700;fill:var(--warn)", text: t(T.achAmp) }));
        } else if (s === 3) {
          [[184, 146], [204, 164], [174, 184], [210, 194]].forEach(function (p) {
            drawNaIon(g, p[0], p[1]);
          });
          g.appendChild(sv("text", { x: 230, y: 152, class: "cs-halo", style: "font-size:13.5px;font-weight:700;fill:var(--warn)", text: t(T.achAmp) }));
        }

        var depol = s === 3;
        g.appendChild(sv("rect", {
          x: 16, y: 204, width: 184, height: 48, rx: 6,
          fill: depol ? "var(--good-soft)" : "var(--surface-2)",
          stroke: depol ? "var(--good)" : "var(--line-strong)", "stroke-width": "1.6"
        }));
        g.appendChild(sv("text", {
          x: 108, y: 224, "text-anchor": "middle",
          style: "font-size:13.5px;font-weight:700;fill:" + (depol ? "var(--good)" : "var(--ink)"),
          text: depol ? t(T.mvDepol) : t(T.mvRest)
        }));
        g.appendChild(sv("text", {
          x: 108, y: 244, "text-anchor": "middle",
          style: "font-size:13px;font-weight:700;fill:" + (depol ? "var(--good)" : "var(--muted)"),
          text: depol ? t(T.depol) : t(T.polarised)
        }));

      } else if (pw.id === "gpcr") {
        drawBilayer(g, [[66, 122], [184, 232]]);
        drawBlockedCue(g, 28);

        g.appendChild(sv("rect", {
          x: 70, y: 54, width: 48, height: 50, rx: 8,
          fill: s >= 1 ? "var(--accent-soft)" : "var(--surface)", stroke: "var(--accent)", "stroke-width": "2.2"
        }));
        g.appendChild(sv("text", { x: 94, y: 84, "text-anchor": "middle", style: "font-weight:700;font-size:13.5px;fill:var(--accent-ink)", text: "GPCR" }));

        var epY = s === 0 ? 39 : 52;
        g.appendChild(sv("circle", { cx: 94, cy: epY, r: 8, fill: "var(--accent)", stroke: "var(--surface)", "stroke-width": "1.4" }));
        g.appendChild(sv("text", { x: 108, y: epY + 4, class: "cs-halo", style: "font-size:13.5px;font-weight:700", text: t(T.epi) }));

        var gpX = s >= 2 ? 140 : 84;
        g.appendChild(sv("rect", {
          x: gpX, y: 105, width: 58, height: 22, rx: 10,
          fill: s >= 1 ? "var(--ahl-soft)" : "var(--surface-2)",
          stroke: s >= 1 ? "var(--ahl)" : "var(--line-strong)", "stroke-width": "2"
        }));
        g.appendChild(sv("text", { x: gpX + 29, y: 120, "text-anchor": "middle", style: "font-size:12.5px;font-weight:700;fill:" + (s >= 1 ? "var(--ahl)" : "var(--ink)"), text: t(T.gProt) }));
        if (s >= 2) {
          g.appendChild(sv("line", { x1: 112, y1: 116, x2: 137, y2: 116, stroke: "var(--ahl)", "stroke-width": "2", "marker-end": "url(#" + uid + "-p-ahl)" }));
        }

        var acOn = s >= 2;
        g.appendChild(sv("rect", {
          x: 192, y: 60, width: 38, height: 50, rx: 8,
          fill: acOn ? "var(--ahl-soft)" : "var(--surface)", stroke: acOn ? "var(--ahl)" : "var(--line-strong)", "stroke-width": "2"
        }));
        g.appendChild(sv("text", { x: 211, y: 80, "text-anchor": "middle", style: "font-size:13px;font-weight:700;fill:" + (acOn ? "var(--ahl)" : "var(--ink)"), text: "AC" }));
        g.appendChild(sv("text", { x: 236, y: 54, class: "cs-halo", style: "font-size:13px;font-weight:700", text: t(T.acName) }));

        if (s >= 2) {
          g.appendChild(sv("rect", { x: 146, y: 136, width: 36, height: 20, rx: 4, fill: "var(--warn-soft)", stroke: "var(--warn)", "stroke-width": "1.5" }));
          g.appendChild(sv("text", { x: 164, y: 151, "text-anchor": "middle", style: "font-size:13px;font-weight:700;fill:var(--warn)", text: "ATP" }));
          g.appendChild(sv("line", { x1: 185, y1: 146, x2: 214, y2: 146, stroke: "var(--ahl)", "stroke-width": "2", "marker-end": "url(#" + uid + "-p-ahl)" }));
          [[228, 140], [244, 152], [260, 138], [274, 152]].forEach(function (c, i) {
            var dot = sv("circle", { cx: c[0], cy: c[1], r: 6, fill: "var(--ahl)", stroke: "var(--surface)", "stroke-width": "1" });
            g.appendChild(dot);
            if (i === 0) pwRefs.animTargets.push({ el: dot, type: "pulse", cx: c[0], cy: c[1], r: 6 });
          });
          g.appendChild(sv("text", { x: 372, y: 132, "text-anchor": "end", class: "cs-halo", style: "font-size:13px;font-weight:700;fill:var(--ahl)", text: t(T.campMsg) }));
        }

        if (s === 3) {
          g.appendChild(sv("line", { x1: 244, y1: 158, x2: 208, y2: 182, stroke: "var(--ahl)", "stroke-width": "2", "marker-end": "url(#" + uid + "-p-ahl)" }));
          g.appendChild(sv("line", { x1: 256, y1: 158, x2: 256, y2: 182, stroke: "var(--ahl)", "stroke-width": "2", "marker-end": "url(#" + uid + "-p-ahl)" }));
          g.appendChild(sv("line", { x1: 268, y1: 158, x2: 304, y2: 182, stroke: "var(--ahl)", "stroke-width": "2", "marker-end": "url(#" + uid + "-p-ahl)" }));
          g.appendChild(sv("rect", { x: 152, y: 184, width: 196, height: 24, rx: 5, fill: "var(--ahl-soft)", stroke: "var(--ahl)", "stroke-width": "1.5" }));
          g.appendChild(sv("text", { x: 250, y: 201, "text-anchor": "middle", style: "font-size:13px;font-weight:700;fill:var(--ahl)", text: t(T.phosCasc) }));
          g.appendChild(sv("line", { x1: 250, y1: 210, x2: 250, y2: 228, stroke: "var(--good)", "stroke-width": "2.2", "marker-end": "url(#" + uid + "-p-good)" }));
          [[176, 240], [206, 240], [236, 240], [266, 240], [296, 240]].forEach(function (pt) {
            g.appendChild(sv("polygon", {
              points: (pt[0] - 8) + "," + pt[1] + " " + (pt[0] - 4) + "," + (pt[1] - 7) + " " + (pt[0] + 4) + "," + (pt[1] - 7) + " " + (pt[0] + 8) + "," + pt[1] + " " + (pt[0] + 4) + "," + (pt[1] + 7) + " " + (pt[0] - 4) + "," + (pt[1] + 7),
              fill: "var(--good)", stroke: "var(--surface)", "stroke-width": "1"
            }));
          });
          g.appendChild(sv("text", { x: 312, y: 245, class: "cs-halo", style: "font-size:13.5px;font-weight:700;fill:var(--good)", text: t(T.glucose) }));
        } else {
          g.appendChild(sv("path", {
            d: "M196,232 L218,220 L240,232 L262,220 L284,232 M240,232 L252,248",
            fill: "none", stroke: "var(--ink-2)", "stroke-width": "3", "stroke-linecap": "round"
          }));
          g.appendChild(sv("text", { x: 294, y: 234, class: "cs-halo", style: "font-size:13.5px;font-weight:700", text: t(T.glycogen) }));
        }

      } else if (pw.id === "rtk") {
        var dimer = s >= 1;
        var g4Inserted = s === 3;
        drawBilayer(g, g4Inserted ? [[88, 168], [260, 316]] : [[84, 174]]);
        drawBlockedCue(g, 28);

        var lx = dimer ? 98 : 88;
        var rx = dimer ? 132 : 142;
        [lx, rx].forEach(function (x) {
          g.appendChild(sv("rect", {
            x: x, y: 54, width: 26, height: 64, rx: 6,
            fill: dimer ? "var(--accent-soft)" : "var(--surface)", stroke: "var(--accent)", "stroke-width": "2"
          }));
          g.appendChild(sv("text", { x: x + 13, y: 112, "text-anchor": "middle", style: "font-size:12px;font-weight:700", text: "Y" }));
        });
        var insY = s === 0 ? 39 : 50;
        g.appendChild(sv("ellipse", { cx: 128, cy: insY, rx: 14, ry: 7, fill: "var(--accent)", stroke: "var(--surface)", "stroke-width": "1.2" }));
        g.appendChild(sv("text", { x: 148, y: insY + 4, class: "cs-halo", style: "font-size:13.5px;font-weight:700", text: t(T.insulin) }));
        g.appendChild(sv("text", { x: 128, y: 134, "text-anchor": "middle", class: "cs-halo", style: "font-size:13px;font-weight:700", text: "RTK" }));

        if (s >= 1) {
          [[lx - 8, 110], [rx + 34, 110]].forEach(function (p) {
            g.appendChild(sv("circle", { cx: p[0], cy: p[1], r: 8, fill: "var(--warn-soft)", stroke: "var(--warn)", "stroke-width": "1.6" }));
            g.appendChild(sv("text", { x: p[0], y: p[1] + 4, "text-anchor": "middle", style: "font-size:12px;font-weight:800;fill:var(--warn)", text: "P" }));
          });
          g.appendChild(sv("text", { x: 114, y: 152, "text-anchor": "middle", class: "cs-halo", style: "font-size:13px;font-weight:700;fill:var(--warn)", text: t(T.autoPhos) }));
        }

        if (s >= 2) {
          g.appendChild(sv("path", {
            d: "M138,158 C170,180 212,180 248,154",
            fill: "none", stroke: "var(--ahl)", "stroke-width": "2.4", "marker-end": "url(#" + uid + "-p-ahl)"
          }));
          g.appendChild(sv("text", { x: 184, y: 194, "text-anchor": "middle", class: "cs-halo", style: "font-size:13px;font-weight:700;fill:var(--ahl)", text: t(T.cascade) }));
        }

        var glucOut = [[270, 42], [296, 52], [322, 40], [344, 54]];
        glucOut.forEach(function (pt) {
          g.appendChild(sv("polygon", {
            points: (pt[0] - 7) + "," + pt[1] + " " + (pt[0] - 3.5) + "," + (pt[1] - 6) + " " + (pt[0] + 3.5) + "," + (pt[1] - 6) + " " + (pt[0] + 7) + "," + pt[1] + " " + (pt[0] + 3.5) + "," + (pt[1] + 6) + " " + (pt[0] - 3.5) + "," + (pt[1] + 6),
            fill: "var(--good)", stroke: "var(--surface)", "stroke-width": "1"
          }));
        });
        g.appendChild(sv("text", { x: 312, y: 34, "text-anchor": "middle", class: "cs-halo", style: "font-size:13px;font-weight:700;fill:var(--good)", text: t(T.glucose) }));

        if (!g4Inserted) {
          var vy = s === 2 ? 138 : 206;
          g.appendChild(sv("circle", { cx: 288, cy: vy, r: 28, fill: "var(--surface-2)", stroke: "var(--ink-2)", "stroke-width": "2" }));
          g.appendChild(sv("rect", { x: 280, y: vy - 31, width: 16, height: 10, rx: 3, fill: "var(--good)" }));
          g.appendChild(sv("rect", { x: 280, y: vy + 21, width: 16, height: 10, rx: 3, fill: "var(--good)" }));
          g.appendChild(sv("text", { x: 288, y: vy + 4, "text-anchor": "middle", style: "font-size:13px;font-weight:700;fill:var(--good)", text: "GLUT4" }));
          if (s === 2) {
            g.appendChild(sv("line", { x1: 288, y1: 112, x2: 288, y2: 98, stroke: "var(--good)", "stroke-width": "2.2", "marker-end": "url(#" + uid + "-p-good)" }));
          }
        } else {
          g.appendChild(sv("rect", { x: 266, y: 58, width: 15, height: 44, rx: 4, fill: "var(--good-soft)", stroke: "var(--good)", "stroke-width": "2" }));
          g.appendChild(sv("rect", { x: 295, y: 58, width: 15, height: 44, rx: 4, fill: "var(--good-soft)", stroke: "var(--good)", "stroke-width": "2" }));
          g.appendChild(sv("text", { x: 318, y: 86, class: "cs-halo", style: "font-size:13.5px;font-weight:700;fill:var(--good)", text: "GLUT4" }));
          g.appendChild(sv("line", { x1: 288, y1: 48, x2: 288, y2: 184, stroke: "var(--good)", "stroke-width": "2.6", "marker-end": "url(#" + uid + "-p-good)" }));
          var gIn = sv("polygon", {
            points: "-7,0 -3.5,-6 3.5,-6 7,0 3.5,6 -3.5,6",
            fill: "var(--good)", stroke: "var(--surface)", "stroke-width": "1",
            transform: "translate(288 140)"
          });
          g.appendChild(gIn);
          pwRefs.animTargets.push({ el: gIn, type: "drop", x: 288, y0: 54, y1: 170, phase: 0.3 });
          [[270, 212], [296, 224], [320, 206]].forEach(function (pt) {
            g.appendChild(sv("polygon", {
              points: (pt[0] - 7) + "," + pt[1] + " " + (pt[0] - 3.5) + "," + (pt[1] - 6) + " " + (pt[0] + 3.5) + "," + (pt[1] - 6) + " " + (pt[0] + 7) + "," + pt[1] + " " + (pt[0] + 3.5) + "," + (pt[1] + 6) + " " + (pt[0] - 3.5) + "," + (pt[1] + 6),
              fill: "var(--good)", stroke: "var(--surface)", "stroke-width": "1"
            }));
          });
          g.appendChild(sv("text", { x: 296, y: 248, "text-anchor": "middle", class: "cs-halo", style: "font-size:13.5px;font-weight:700;fill:var(--good)", text: t(T.glucEnters) }));
        }

      } else if (pw.id === "steroid") {
        drawBilayer(g, []);

        g.appendChild(sv("path", {
          d: "M34,262 L34,192 C34,172 52,162 76,162 L166,162 M214,162 L304,162 C328,162 346,172 346,192 L346,262",
          fill: "var(--surface-2)", stroke: "var(--accent-ink)", "stroke-width": "2.6", "stroke-linecap": "round"
        }));
        g.appendChild(sv("text", { x: 64, y: 184, style: "font-size:13px;fill:var(--muted)", text: t(T.nucleus) }));
        g.appendChild(sv("text", { x: 242, y: 156, class: "cs-halo", style: "font-size:12.5px;fill:var(--muted)", text: t(T.nucPore) }));

        g.appendChild(sv("path", {
          d: "M64,224 Q94,212 124,224 T184,224 T244,224 T304,224",
          fill: "none", stroke: "var(--ink-2)", "stroke-width": "2.4"
        }));
        g.appendChild(sv("path", {
          d: "M64,230 Q94,242 124,230 T184,230 T244,230 T304,230",
          fill: "none", stroke: "var(--ink-2)", "stroke-width": "2.4"
        }));
        g.appendChild(sv("rect", {
          x: 162, y: 215, width: 56, height: 22, rx: 4,
          fill: s === 3 ? "var(--good-soft)" : "var(--surface)", stroke: s === 3 ? "var(--good)" : "var(--ahl)", "stroke-width": "1.6"
        }));
        g.appendChild(sv("text", { x: 190, y: 252, "text-anchor": "middle", class: "cs-halo", style: "font-size:13px;font-weight:700", text: t(T.dnaReg) }));

        var stName = state.steroid === "oestradiol" ? t(T.steroidOest) : t(T.steroidProg);

        if (s >= 1) {
          g.appendChild(sv("line", {
            x1: 190, y1: 42, x2: 190, y2: 108,
            stroke: "var(--warn)", "stroke-width": "2.4", "stroke-dasharray": "4 2",
            "marker-end": "url(#" + uid + "-p-warn)"
          }));
          g.appendChild(sv("text", { x: 204, y: 54, class: "cs-halo", style: "font-size:13px;font-weight:700;fill:var(--warn)", text: t(T.crossDirect) }));
        }

        var recY = s <= 1 ? 124 : (s === 2 ? 174 : 206);
        var bound = s >= 2;
        g.appendChild(sv("path", {
          d: "M168," + (recY - 14) + " L180," + (recY - 14) + " L184," + (recY - 4) + " L196," + (recY - 4) + " L200," + (recY - 14) + " L212," + (recY - 14) + " L212," + (recY + 12) + " L168," + (recY + 12) + " Z",
          fill: bound ? "var(--ahl)" : "var(--ahl-soft)", stroke: "var(--ahl)", "stroke-width": "2"
        }));
        if (!bound) {
          g.appendChild(sv("text", { x: 220, y: recY + 4, class: "cs-halo", style: "font-size:13px;font-weight:700;fill:var(--ahl)", text: t(T.intraRec) }));
        }

        var stY = s === 0 ? 44 : (s === 1 ? 102 : recY - 8);
        g.appendChild(sv("polygon", {
          points: "190," + (stY - 8) + " 199," + stY + " 190," + (stY + 8) + " 181," + stY,
          fill: "var(--warn)", stroke: "var(--ink)", "stroke-width": "1.2"
        }));
        if (s <= 1) {
          g.appendChild(sv("text", { x: 174, y: stY + 4, "text-anchor": "end", class: "cs-halo", style: "font-size:13px;font-weight:700", text: stName }));
        }

        if (s === 2) {
          g.appendChild(sv("line", { x1: 190, y1: 130, x2: 190, y2: 156, stroke: "var(--ahl)", "stroke-width": "2.2", "marker-end": "url(#" + uid + "-p-ahl)" }));
          g.appendChild(sv("text", { x: 222, y: 180, class: "cs-halo", style: "font-size:13px;font-weight:700;fill:var(--ahl)", text: t(T.complexEnters) }));
        }

        if (s === 3) {
          g.appendChild(sv("path", {
            d: "M222,216 Q238,200 256,210 T292,196 T322,192",
            fill: "none", stroke: "var(--good)", "stroke-width": "2.8", "stroke-linecap": "round",
            "marker-end": "url(#" + uid + "-p-good)"
          }));
          g.appendChild(sv("text", { x: 274, y: 184, "text-anchor": "middle", class: "cs-halo", style: "font-size:13.5px;font-weight:700;fill:var(--good)", text: t(T.mrnaTrans) }));
        }
      }
    }

    function updatePathways() {
      if (state.tab !== 1 || !pwRefs.info) return;
      var pw = PATHWAYS[state.pathwayIdx];
      var s = state.step;

      pwRefs.pwBtns.forEach(function (b, idx) {
        b.setAttribute("aria-pressed", idx === state.pathwayIdx ? "true" : "false");
      });

      var isSteroid = pw.id === "steroid";
      pwRefs.steroidRow.hidden = !isSteroid;
      pwRefs.bOest.setAttribute("aria-pressed", state.steroid === "oestradiol" ? "true" : "false");
      pwRefs.bProg.setAttribute("aria-pressed", state.steroid === "progesterone" ? "true" : "false");

      pwRefs.btnTrigger.disabled = false;
      pwRefs.btnTrigger.classList.toggle("cs-btn--primary", s === 0);
      pwRefs.btnNext.disabled = s === 0 || s >= 3;
      pwRefs.btnNext.classList.toggle("cs-btn--primary", s > 0 && s < 3);
      pwRefs.btnReset.disabled = s === 0;

      pwRefs.stepDots.forEach(function (b, idx) {
        if (idx === s) b.setAttribute("aria-current", "step");
        else b.removeAttribute("aria-current");
        b.classList.toggle("is-done", idx < s);
      });

      pwRefs.info.innerHTML = "";
      pwRefs.info.classList.toggle("is-steroid", isSteroid);
      var bRow = el("div", { class: "cs-badge-row" });
      pw.badges.forEach(function (bg) {
        bRow.appendChild(el("span", { class: "cs-pill cs-pill--" + bg.k, text: t(bg.t) }));
      });
      pwRefs.info.appendChild(bRow);

      var stepEntry = pw.steps[s];
      var stepText = (s === 3 && isSteroid) ? t(stepEntry[state.steroid]) : t(stepEntry);
      pwRefs.info.appendChild(el("p", { text: stepText }));

      renderPathwaySvg();
    }

    /* ---------- Shared helpers ---------- */
    function syncPlayBtn(btn) {
      if (!btn) return;
      if (state.noMotion) {
        btn.disabled = true;
        btn.setAttribute("aria-pressed", "false");
        btn.textContent = "▶ " + t(T.play);
      } else {
        btn.disabled = false;
        btn.setAttribute("aria-pressed", state.playing ? "true" : "false");
        btn.textContent = state.playing ? ("⏸ " + t(T.pause)) : ("▶ " + t(T.play));
      }
    }

    function setTab(idx) {
      state.tab = idx === 1 ? 1 : 0;
      tabBtns.forEach(function (b, i) {
        b.setAttribute("aria-selected", i === state.tab ? "true" : "false");
        b.setAttribute("tabindex", i === state.tab ? "0" : "-1");
      });
      if (state.tab === 0) buildQuorumView();
      else buildPathwaysView();
      kick();
    }

    /* ---------- rAF Animation Loop (pauses off-screen + reduced motion) ---------- */
    function animateStep(dt) {
      state.clock += dt;
      if (state.tab === 0 && qsRefs.aiDots) {
        var m = quorumMetrics(state.density);
        var speed = m.active ? 28 : 18;
        qsRefs.aiDots.forEach(function (d) {
          d.x += d.vx * dt * speed;
          d.y += d.vy * dt * speed;
          var yMin = 104, yMax = 236;
          var xMin = 30, xMax = 170;
          if (!m.active) { yMin = 98; yMax = 242; xMin = 18; xMax = 182; }
          if (state.env === "flask" && m.active) {
            yMin = 122;
            var tY = clamp((d.y - 116) / 124, 0, 1);
            var halfW = 32 + tY * 36;
            xMin = 100 - halfW;
            xMax = 100 + halfW;
          }
          if (d.x < xMin) { d.x = xMin; d.vx = Math.abs(d.vx); }
          if (d.x > xMax) { d.x = xMax; d.vx = -Math.abs(d.vx); }
          if (d.y < yMin) { d.y = yMin; d.vy = Math.abs(d.vy); }
          if (d.y > yMax) { d.y = yMax; d.vy = -Math.abs(d.vy); }
          d.el.setAttribute("cx", f1(d.x));
          d.el.setAttribute("cy", f1(d.y));
        });
        if (m.active && qsRefs.zoomLumG) {
          var pulse = 0.65 + 0.35 * Math.sin(state.clock * 4);
          qsRefs.zoomLumG.setAttribute("opacity", f1(pulse));
        }
      } else if (state.tab === 1 && pwRefs.animTargets && pwRefs.animTargets.length) {
        pwRefs.animTargets.forEach(function (a) {
          if (a.type === "drop") {
            var u = (state.clock * 0.85 + a.phase) % 1;
            var yy = a.y0 + (a.y1 - a.y0) * u;
            a.el.setAttribute("transform", "translate(" + a.x + " " + f1(yy) + ")");
          } else if (a.type === "pulse") {
            var r = a.r + 1.5 * Math.sin(state.clock * 5);
            a.el.setAttribute("r", f1(r));
          }
        });
      }
    }

    function frame(ts) {
      raf = 0;
      if (dead || !state.vis || !state.playing || state.noMotion) return;
      var dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0;
      lastTs = ts;
      animateStep(dt);
      if (typeof requestAnimationFrame === "function") {
        raf = requestAnimationFrame(frame);
      }
    }

    function kick() {
      if (dead || !state.vis || !state.playing || state.noMotion) return;
      if (!raf && typeof requestAnimationFrame === "function") {
        lastTs = 0;
        raf = requestAnimationFrame(frame);
      }
    }

    /* IntersectionObserver pause/resume */
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(function (entries) {
        state.vis = !!(entries[0] && entries[0].isIntersecting);
        if (state.vis) kick();
        else if (raf && typeof cancelAnimationFrame === "function") {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      }, { threshold: 0.05 });
      io.observe(elRoot);
    }

    /* Watch prefers-reduced-motion live */
    try {
      if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
        mql = window.matchMedia("(prefers-reduced-motion: reduce)");
        onMqlChange = function () {
          state.noMotion = !!mql.matches;
          if (state.noMotion) {
            state.playing = false;
            if (raf && typeof cancelAnimationFrame === "function") {
              cancelAnimationFrame(raf);
              raf = 0;
            }
          }
          syncPlayBtn(state.tab === 0 ? qsRefs.playBtn : pwRefs.playBtn);
        };
        if (typeof mql.addEventListener === "function") mql.addEventListener("change", onMqlChange);
      }
    } catch (e) {
      /* ignore */
    }

    setTab(state.tab);

    return function cleanup() {
      dead = true;
      if (raf && typeof cancelAnimationFrame === "function") {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      if (io) {
        io.disconnect();
        io = null;
      }
      if (mql && onMqlChange && typeof mql.removeEventListener === "function") {
        try { mql.removeEventListener("change", onMqlChange); } catch (e) { /* ignore */ }
      }
      elRoot.classList.remove("w-chemical-signalling");
    };
  }

  if (typeof IB !== "undefined" && IB.registerWidget) {
    IB.registerWidget("chemical-signalling", {
      title: L("Quorum sensing & pathways", "クオラムセンシングと伝達経路", "群體感應與訊號傳遞路徑", "정족수 감지와 신호 전달 경로"),
      mount: mount
    });
  }
})();
