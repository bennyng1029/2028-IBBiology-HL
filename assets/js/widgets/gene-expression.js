/* Widget: gene-expression — IB Biology D2.2 (Gene expression, AHL only).
   Tab 0 (D2.2.2, D2.2.3, D2.2.6, D2.2.8): Transcriptional & Epigenetic Switches
     (a) Promoter, Enhancer (DNA looping), Silencer & 3' Poly-A tail nuclease stability
     (b) Chromatin Epigenetics (Promoter DNA methylation + Histone acetylation + Air pollution immune gene)
   Tab 1 (D2.2.9, D2.2.10, D2.2.11): External Factors & Genomic Imprinting
     (a) E. coli Lactose Regulation (Lactose Absent vs Present -> repressor / operator / lactase)
     (b) Oestradiol Endometrial Activation (hydrophobic diffusion -> intracellular receptor -> transcription)
     (c) Liger vs Tigon Genomic Imprinting & Monozygotic Twin Divergence Slider */
(function () {
  "use strict";

  var L = function (en, ja, zh, ko) { return { en: en, ja: ja, zh: zh, ko: ko }; };
  var CSS_ID = "w-gene-expression-css";
  var SVG_NS = "http://www.w3.org/2000/svg";

  function reducedMotion() {
    try {
      return typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {
      return false;
    }
  }

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fmt(s, vars) {
    return String(s).replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] != null ? vars[k] : m; });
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
    ".w-gene-expression{color:var(--ink);font-size:.93rem;line-height:1.45;max-width:100%;overflow-x:clip}",
    ".w-gene-expression,.w-gene-expression *{box-sizing:border-box}",
    ".w-gene-expression [hidden]{display:none!important}",
    ".w-gene-expression .wl-tabs button{min-height:40px;display:inline-flex;align-items:center;gap:.35rem}",
    ".w-gene-expression .ge-ahl{display:inline-block;font-size:.68rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase;padding:.08rem .35rem;border-radius:var(--radius);border:1px solid var(--ahl);background:var(--ahl-soft);color:var(--ahl);line-height:1.25}",
    ".w-gene-expression .wl-stage{display:grid;gap:.35rem;align-content:start}",
    ".w-gene-expression .wl-stage svg{display:block;width:100%;height:auto;max-height:var(--stage-max)}",
    ".w-gene-expression .wl-stage svg text{fill:var(--ink);font-family:var(--font-body)}",
    ".w-gene-expression .ge-btn-row{display:flex;flex-wrap:wrap;gap:.35rem}",
    ".w-gene-expression .ge-btn{font:inherit;font-size:.83rem;font-weight:700;min-height:40px;min-width:40px;padding:.35rem .6rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;line-height:1.2;flex:1 1 auto;text-align:center;display:inline-flex;align-items:center;justify-content:center;gap:.3rem}",
    ".w-gene-expression .ge-btn:hover:not(:disabled){background:var(--surface-2);border-color:var(--ink)}",
    ".w-gene-expression .ge-btn[aria-pressed='true']{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-gene-expression .ge-btn--bad[aria-pressed='true']{background:var(--bad);border-color:var(--bad);color:var(--on-accent)}",
    ".w-gene-expression .ge-btn--ahl[aria-pressed='true']{background:var(--ahl);border-color:var(--ahl);color:var(--ahl-ink)}",
    ".w-gene-expression .ge-btn:disabled{opacity:.45;cursor:not-allowed}",
    ".w-gene-expression .ge-btn:focus-visible,.w-gene-expression input:focus-visible,.w-gene-expression summary:focus-visible,.w-gene-expression .wl-tabs button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
    ".w-gene-expression .ge-ctrl-box{background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);padding:.45rem .6rem;display:grid;gap:.38rem}",
    ".w-gene-expression .ge-chk{display:flex;align-items:center;gap:.45rem;min-height:40px;padding:.25rem .55rem;border:1.5px solid var(--line-strong);border-radius:var(--radius);background:var(--surface);font-size:.84rem;font-weight:600;cursor:pointer}",
    ".w-gene-expression .ge-chk input{width:1.15rem;height:1.15rem;margin:0;accent-color:var(--accent);flex:none}",
    ".w-gene-expression .ge-slider{display:grid;grid-template-columns:1fr auto;gap:.15rem .5rem;align-items:center;font-size:.85rem;font-weight:700}",
    ".w-gene-expression .ge-slider output{font-variant-numeric:tabular-nums;color:var(--accent-ink)}",
    ".w-gene-expression .ge-slider input[type='range']{grid-column:1/-1;width:100%;min-height:40px;margin:0;accent-color:var(--accent);cursor:pointer}",
    ".w-gene-expression .ge-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.35rem;text-align:center}",
    ".w-gene-expression .ge-stat{background:var(--surface);border:1.5px solid var(--line-strong);border-radius:var(--radius);padding:.3rem .35rem}",
    ".w-gene-expression .ge-stat small{display:block;font-size:.72rem;color:var(--muted);line-height:1.15}",
    ".w-gene-expression .ge-stat b{display:block;font-size:.92rem;font-variant-numeric:tabular-nums;color:var(--ink)}",
    ".w-gene-expression .ge-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.25rem}",
    ".w-gene-expression .ge-step-pill{font:inherit;font-size:.78rem;font-weight:700;min-height:40px;padding:.2rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink-2);cursor:pointer;text-align:center}",
    ".w-gene-expression .ge-step-pill[aria-current='step']{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-gene-expression .ge-card{background:var(--surface-2);border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:var(--radius);padding:.45rem .65rem;font-size:.87rem;line-height:1.45}",
    ".w-gene-expression .ge-card--good{background:var(--good-soft);border-color:var(--good);border-left-color:var(--good)}",
    ".w-gene-expression .ge-card--warn{background:var(--warn-soft);border-color:var(--warn);border-left-color:var(--warn)}",
    ".w-gene-expression .ge-card--bad{background:var(--bad-soft);border-color:var(--bad);border-left-color:var(--bad)}",
    ".w-gene-expression .ge-card--ahl{background:var(--ahl-soft);border-color:var(--ahl);border-left-color:var(--ahl)}",
    ".w-gene-expression .ge-card p{margin:0}",
    ".w-gene-expression .ge-sw{display:inline-block;width:.75rem;height:.75rem;border-radius:2px;border:1.5px solid var(--ink-2);flex:none}",
    ".w-gene-expression details{font-size:.86rem}",
    ".w-gene-expression details p{font-size:.84rem;line-height:1.45}",
    ".w-gene-expression .wl-exam{font-size:.85rem}",
    "@media (max-width:420px){.w-gene-expression .ge-btn{font-size:.78rem;padding:.3rem .42rem}}",
    "@media (prefers-reduced-motion:reduce){.w-gene-expression *{transition:none!important;animation:none!important}}"
  ].join("\n");

  var T = {
    tabsAria: L("Gene expression views", "遺伝子発現の表示モード", "基因表現檢視模式", "유전자 발현 보기 모드"),
    tab0: L("Switches & Epigenetics", "転写スイッチとエピジェネティクス", "轉錄開關與表觀遺傳", "전사 스위치와 후성유전"),
    tab1: L("External Factors & Imprinting", "外的要因とゲノム刷り込み", "外在因素與基因組印記", "외부 요인과 유전체 각인"),
    examBadge: L("Exam", "試験", "考試", "시험"),
    more: L("More detail", "くわしく", "更多資料", "자세히"),
    prev: L("Prev", "前へ", "上一步", "이전"),
    next: L("Next", "次へ", "下一步", "다음"),

    /* Tab 0 modes */
    modeSw: L("Promoter, Enhancer & Poly-A", "プロモーター・エンハンサー・ポリA", "啟動子、增強子與 Poly-A 尾", "프로모터·인핸서·Poly-A"),
    modeEpi: L("Chromatin Epigenetics", "クロマチン・エピジェネティクス", "染色質表觀遺傳", "염색질 후성유전"),

    /* Switches & Poly-A */
    actChk: L("Activator TF + Enhancer (DNA looping)", "活性化因子 + エンハンサー (DNAループ)", "激活轉錄因子 + 增強子 (DNA 成環)", "활성화 인자 + 인핸서(DNA 고리)"),
    repChk: L("Repressor TF + Silencer", "抑制因子 + サイレンサー (silencer)", "抑制轉錄因子 + 沉默子 (silencer)", "억제 인자 + 사일렌서(silencer)"),
    polySlider: L("3′ Poly-A tail length", "3′ ポリA尾部 (poly-A tail) の長さ", "3′ 多聚腺苷酸尾 (poly-A tail) 長度", "3′ 폴리-A 꼬리(poly-A tail) 길이"),
    statTxRate: L("Transcription", "転写速度", "轉錄速率", "전사 속도"),
    statLife: L("mRNA lifespan", "mRNA 寿命", "mRNA 壽命", "mRNA 수명"),
    statYield: L("Protein yield", "タンパク質収量", "蛋白質產量", "단백질 수율"),
    svgEnhancer: L("Enhancer", "エンハンサー", "增強子", "인핸서"),
    svgPromoter: L("Promoter", "プロモーター", "啟動子", "프로모터"),
    svgSilencer: L("Silencer", "サイレンサー", "沉默子", "사일렌서"),
    svgGene: L("Coding gene", "構造遺伝子", "編碼基因", "암호화 유전자"),
    svgRnaPol: L("RNA pol", "RNAポリメラーゼ", "RNA 聚合酶", "RNA 중합효소"),
    svgAct: L("Activator TF", "活性化因子", "激活子", "활성화 인자"),
    svgRep: L("Repressor TF", "抑制因子", "抑制子", "억제 인자"),
    svgNuc: L("Nuclease", "ヌクレアーゼ", "核酸酶", "핵산분해효소"),
    svgRibo: L("Ribosome", "リボソーム", "核糖體", "리보솜"),
    svgPolyA: L("3′ Poly-A tail", "3′ ポリA尾", "3′ Poly-A 尾", "3′ Poly-A 꼬리"),
    svgNoMrna: L("No mRNA synthesised (gene silenced)", "mRNA合成なし（転写抑制）", "無新 mRNA 合成（基因被沉默）", "mRNA 합성 없음(유전자 침묵)"),
    rateHigh: L("High", "高", "高", "높음"),
    rateBasal: L("Basal", "低（基礎）", "基礎", "기저 수준"),
    rateOff: L("Silenced", "停止", "沉默", "차단됨"),

    swMsgRep: L("<strong>Silencer active:</strong> Repressor TF binds the silencer DNA sequence, blocking RNA polymerase recruitment so no mRNA is transcribed.",
      "<strong>サイレンサー作動：</strong>抑制的転写因子 (repressor) がサイレンサーに結合し、RNAポリメラーゼの結合を阻んで転写が止まります。",
      "<strong>沉默子啟動：</strong>抑制轉錄因子結合沉默子序列，阻斷 RNA 聚合酶結合，停止轉錄。",
      "<strong>사일렌서 작동:</strong> 억제 전사 인자가 사일렌서에 결합해 RNA 중합효소 모집을 막아 전사가 멈춘다."),
    swMsgAct: L("<strong>Enhancer DNA looping:</strong> Activator TF on the distal enhancer loops DNA to contact RNA polymerase at the promoter, boosting transcription. Longer 3′ poly-A tails delay nuclease digestion and raise protein yield.",
      "<strong>DNAループによる活性化：</strong>離れたエンハンサー上の活性化因子がDNAを曲げてプロモーターのRNAポリメラーゼと接触し、転写を促進します。3′ポリA尾が長いほどヌクレアーゼ分解が遅れ翻訳量が増えます。",
      "<strong>增強子 DNA 成環：</strong>遠端增強子上的激活子使 DNA 彎曲成環並接觸啟動子處的 RNA 聚合酶，大幅提升轉錄；較長的 3′ poly-A 尾能延緩核酸酶降解，增加蛋白質產量。",
      "<strong>인핸서 DNA 고리 형성:</strong> 멀리 떨어진 인핸서의 활성화 인자가 DNA를 구부려 프로모터의 RNA 중합효소와 접촉하며 전사를 촉진한다. 긴 3′ 폴리-A 꼬리는 핵산분해효소 분해를 늦춰 단백질 수율을 높인다."),
    swMsgBasal: L("<strong>Basal transcription only:</strong> Without enhancer DNA looping, RNA polymerase binds weakly at the promoter, yielding low mRNA. Adjust the 3′ poly-A tail slider to compare cytoplasmic mRNA stability.",
      "<strong>基礎レベルのみ：</strong>エンハンサーのループ形成がないため、RNAポリメラーゼの結合は弱く少量のmRNAしか作られません。ポリA尾スライダーで細胞質での安定性を確かめましょう。",
      "<strong>僅維持基礎轉錄：</strong>缺少增強子成環協助，RNA 聚合酶結合較弱，mRNA 產量低。移動 3′ poly-A 尾滑桿可觀察胞質 mRNA 穩定性變化。",
      "<strong>기저 전사만 진행:</strong> 인핸서 고리 형성이 없어 RNA 중합효소 결합이 약해 mRNA 생성량이 적다. 폴리-A 꼬리 슬라이더로 세포질 mRNA 수명을 확인하시오."),
    swDetail: L("Transcription factors are proteins that bind specific DNA sequences (promoters, enhancers, silencers). Cytoplasmic nucleases digest mRNA from the 3′ end; a longer 3′ poly-A tail delays degradation and allows more ribosome passes.",
      "転写因子は特定のDNA塩基配列に結合するタンパク質です。細胞質のヌクレアーゼは3′末端からmRNAを分解するため、長い3′ポリA尾は寿命を延ばしポリペプチド合成量を増やします。",
      "轉錄因子為結合特定 DNA 序列的蛋白質。胞質核酸酶自 3′ 端降解 mRNA，因此較長的 3′ poly-A 尾可延長半衰期並增加多肽產量。",
      "전사 인자는 특정 DNA 염기 서열에 결합하는 단백질이다. 세포질 핵산분해효소가 3′ 말단부터 mRNA를 분해하므로 긴 폴리-A 꼬리는 수명을 늘려 단백질 합성을 증가시킨다."),

    /* Chromatin Epigenetics */
    methChk: L("Promoter DNA methylation (−CH₃)", "プロモーターDNAのメチル化 (−CH₃)", "啟動子 DNA 甲基化 (−CH₃)", "프로모터 DNA 메틸화 (−CH₃)"),
    acetChk: L("Histone acetylation (−COCH₃)", "ヒストンのアセチル化 (−COCH₃)", "組蛋白乙醯化 (−COCH₃)", "히스톤 아세틸화 (−COCH₃)"),
    pollChk: L("Air pollution exposure (immune gene)", "大気汚染曝露（免疫遺伝子への影響）", "空氣污染暴露（免疫基因表觀改變）", "대기 오염 노출(면역 유전자 영향)"),
    svgChromOpen: L("Loose euchromatin (accessible)", "緩んだユークロマチン（転写可能）", "鬆散常染色質（可供轉錄）", "느슨한 진정염색질(접근 가능)"),
    svgChromTight: L("Condensed heterochromatin", "凝縮したヘテロクロマチン", "緊密異染色質（阻斷轉錄）", "응축된 이질염색질(접근 차단)"),
    svgGenomeCard: L("Genome (DNA)", "ゲノム (DNA配列)", "基因組 (DNA)", "유전체(DNA)"),
    svgTransCard: L("Transcriptome", "トランスクリプトーム", "轉錄組", "전사체"),
    svgProtCard: L("Proteome", "プロテオーム", "蛋白質組", "단백질체"),
    svgSeqSame: L("Base seq unchanged", "塩基配列は不変", "鹼基序列不變", "염기 서열 불변"),
    svgImmGene: L("Immune gene locus", "免疫関連遺伝子", "免疫反應基因位點", "면역 반응 유전자"),
    svgActiveGene: L("Gene locus", "遺伝子領域", "基因位點", "유전자 부위"),
    svgPollCue: L("PM₂.₅ pollutants", "大気汚染物質", "空氣污染物", "대기 오염 물질"),

    epiMsgOn: L("<strong>Active transcription:</strong> Histone acetylation neutralises positive (+) lysine tails, loosening nucleosome wrapping; unmethylated promoter DNA allows RNA polymerase binding without changing base sequence.",
      "<strong>転写オン：</strong>ヒストンのアセチル化がリシン尾部の正電荷 (+) を中和してヌクレオソームを緩め、非メチル化プロモーターへRNAポリメラーゼが結合します（DNA塩基配列は変化しません）。",
      "<strong>轉錄開啟：</strong>組蛋白乙醯化中和賴氨酸尾部的正電荷 (+)，鬆開核小體纏繞，且非甲基化啟動子容許 RNA 聚合酶結合（鹼基序列完全不變）。",
      "<strong>전사 활성화:</strong> 히스톤 아세틸화가 라이신 꼬리의 양전하(+)를 중화해 뉴클레오솜 감김을 느슨하게 풀고, 비메틸화 프로모터에 RNA 중합효소가 결합한다(DNA 염기 서열은 불변)."),
    epiMsgSilenced: L("<strong>Epigenetic silencing:</strong> Promoter DNA methylation (−CH₃) and/or deacetylated tightly wrapped nucleosomes block RNA polymerase access, altering transcriptome and proteome while keeping the DNA sequence identical.",
      "<strong>エピジェネティックな抑制：</strong>プロモーターのメチル化 (−CH₃) や脱アセチル化による密なクロマチン凝縮がRNAポリメラーゼの結合を阻みます。塩基配列は同じでも転写産物・タンパク質が変わります。",
      "<strong>表觀遺傳沉默：</strong>啟動子 DNA 甲基化 (−CH₃) 及／或去乙醯化令染色質緊縮，阻礙 RNA 聚合酶進入，在不改變鹼基序列下改變轉錄組與蛋白質組。",
      "<strong>후성유전적 침묵:</strong> 프로모터 DNA 메틸화(−CH₃)와 탈아세틸화로 촘촘해진 염색질이 RNA 중합효소 접근을 막아, 염기 서열은 동일해도 전사체와 단백질체가 달라진다."),
    epiMsgPoll: L("<strong>Environmental effect (air pollution):</strong> Airborne pollutants alter DNA methylation tags on <strong>immune response and inflammation genes</strong>, changing gene expression without mutating DNA.",
      "<strong>環境要因の影響（大気汚染）：</strong>大気汚染物質は<strong>免疫応答・炎症に関わる遺伝子</strong>のメチル化状態を変化させ、DNA変異なしに遺伝子発現を乱します。",
      "<strong>環境對基因表現的影響（空氣污染）：</strong>空氣污染物會改變<strong>免疫反應與發炎相關基因</strong>的甲基化標記，在沒有 DNA 突變下擾亂基因表現。",
      "<strong>환경 요인 영향(대기 오염):</strong> 대기 오염 물질은 DNA 돌연변이 없이 <strong>면역 반응 및 염증 유전자</strong>의 메틸화 표지를 바꾸어 유전자 발현을 교란한다."),

    exam0: L(
      "Activators bind enhancers (via DNA looping) and repressors bind silencers to control transcription; longer 3′ poly-A tails delay nuclease digestion. DNA promoter methylation silences transcription, while histone acetylation neutralises + lysine tails to loosen chromatin.",
      "活性化因子はDNAループでエンハンサーから転写を強め、抑制因子はサイレンサーで止める。長い3′ポリA尾はヌクレアーゼ分解を遅らせる。プロモーターのメチル化は転写を抑制し、ヒストンアセチル化は正電荷を中和してクロマチンを緩める。",
      "激活子藉 DNA 成環結合增強子促進轉錄，抑制子結合沉默子抑制轉錄；較長 3′ poly-A 尾延緩核酸酶降解。啟動子甲基化使基因沉默，組蛋白乙醯化中和正電荷令染色質鬆散。",
      "활성화 인자는 DNA 고리로 인핸서에 결합해 전사를 촉진하고 억제 인자는 사일렌서에 결합해 차단한다. 긴 3′ 폴리-A 꼬리는 핵산분해효소 분해를 늦춘다. 프로모터 메틸화는 전사를 억제하고 히스톤 아세틸화는 + 전하를 중화해 염색질을 푼다."
    ),

    /* Tab 1 modes */
    modeLac: L("E. coli Lactose", "大腸菌の乳糖調節", "大腸桿菌乳糖調節", "대장균 젖당 조절"),
    modeOes: L("Oestradiol", "エストラジオール", "雌二醇路徑", "에스트라다이올"),
    modeImp: L("Liger/Tigon & Twins", "ライガー・双生児", "獅虎獸與雙生兒", "라이거·일란성 쌍둥이"),

    /* E. coli lac */
    lacAbsBtn: L("Lactose Absent", "ラクトースなし", "無乳糖", "젖당 없음"),
    lacPresBtn: L("Lactose Present", "ラクトースあり", "有乳糖", "젖당 있음"),
    svgEcoliLbl: L("E. coli bacterium", "大腸菌 (E. coli)", "大腸桿菌 (E. coli)", "대장균 (E. coli)"),
    svgRegGene: L("Reg. gene", "調節遺伝子", "調節基因", "조절 유전자"),
    svgOp: L("Operator", "オペレーター", "操縱位點", "작동유전자"),
    svgLacGene: L("Lactase gene", "ラクターゼ遺伝子", "乳糖酶基因", "젖당분해효소 유전자"),
    svgLacRep: L("Repressor", "リプレッサー", "抑制蛋白", "억제 단백질"),
    svgLacMol: L("Lactose", "ラクトース", "乳糖", "젖당"),
    svgLacEnz: L("Lactase enzyme", "ラクターゼ (酵素)", "乳糖酶", "젖당분해효소"),
    lacMsgOff: L("<strong>Lactose absent:</strong> The <em>lac</em> repressor binds tightly to the <strong>operator</strong>, physically blocking RNA polymerase. No lactase mRNA or enzyme is made, conserving ATP and amino acids.",
      "<strong>ラクトースなし：</strong><em>lac</em> リプレッサーが<strong>オペレーター</strong>に結合し、RNAポリメラーゼを遮断します。ラクターゼは合成されず、エネルギーとアミノ酸を節約します。",
      "<strong>缺乏乳糖：</strong>乳糖抑制蛋白緊密結合<strong>操縱位點 (operator)</strong>，阻擋 RNA 聚合酶前進，不合成乳糖酶以節省能量。",
      "<strong>젖당 없음:</strong> <em>lac</em> 억제 단백질이 <strong>작동유전자(operator)</strong>에 결합해 RNA 중합효소를 막으므로 젖당분해효소를 만들지 않아 에너지를 아낀다."),
    lacMsgOn: L("<strong>Lactose present:</strong> Lactose binds the repressor protein, changing its shape so it detaches from the operator. RNA polymerase transcribes the gene and ribosomes synthesise <strong>lactase</strong>.",
      "<strong>ラクトースあり：</strong>ラクトースがリプレッサーに結合すると立体構造が変わり、オペレーターから離れます。RNAポリメラーゼが転写を進め、<strong>ラクターゼ</strong>が合成されます。",
      "<strong>存在乳糖：</strong>乳糖結合抑制蛋白並改變其構象，使其脫離操縱位點；RNA 聚合酶隨即轉錄並合成<strong>乳糖酶 (lactase)</strong> 分解乳糖。",
      "<strong>젖당 있음:</strong> 젖당이 억제 단백질에 결합해 입체 구조를 바꾸면 작동유전자에서 떨어져 나간다. RNA 중합효소가 전사해 <strong>젖당분해효소(lactase)</strong>가 합성된다."),

    /* Oestradiol */
    oesAbsBtn: L("Oestradiol Absent", "エストラジオールなし", "無雌二醇", "에스트라다이올 없음"),
    oesPresBtn: L("Oestradiol Present", "エストラジオールあり", "有雌二醇", "에스트라다이올 있음"),
    oesSteps: [
      L("1. Membrane diffusion", "1. 膜を拡散通過", "1. 擴散穿膜", "1. 막 확산 통과"),
      L("2. Intracellular binding", "2. 細胞内受容体結合", "2. 結合胞內受體", "2. 세포 내 수용체 결합"),
      L("3. Nuclear entry", "3. 核内移行とDNA結合", "3. 入核結合 DNA", "3. 핵 내 이동·결합"),
      L("4. Uterine transcription", "4. 子宮内膜遺伝子の転写", "4. 轉錄子宮內膜基因", "4. 자궁내막 유전자 전사")
    ],
    svgBlood: L("Extracellular", "細胞外", "細胞外", "세포 밖"),
    svgBilayer: L("Lipid bilayer", "リン脂質二重層", "磷脂雙層", "인지질 2중층"),
    svgCyto: L("Cytoplasm", "細胞質", "細胞質", "세포질"),
    svgNucEnv: L("Nucleus", "細胞核", "細胞核", "세포핵"),
    svgOesMol: L("Oestradiol", "エストラジオール", "雌二醇", "에스트라다이올"),
    svgRecMol: L("Intracellular receptor", "細胞内受容体", "胞內受體", "세포 내 수용체"),
    svgUterGene: L("Endometrial genes", "子宮内膜遺伝子", "子宮內膜基因", "자궁내막 유전자"),
    oesMsgOff: L("<strong>Oestradiol absent:</strong> The intracellular transcription-factor receptor stays unbound and inactive; endometrial proliferation genes remain at baseline.",
      "<strong>エストラジオールなし：</strong>細胞内受容体は不活性なままで、子宮内膜を厚くする遺伝子の転写は低く抑えられています。",
      "<strong>缺乏雌二醇：</strong>胞內轉錄因子受體維持未結合及非活性狀態，子宮內膜增殖基因維持基礎低表現。",
      "<strong>에스트라다이올 없음:</strong> 세포 내 수용체가 결합하지 않은 비활성 상태로 남아 자궁내막 증식 유전자 전사가 기저 수준에 머문다."),
    oesMsgList: [
      L("<strong>Step 1 — Hydrophobic diffusion:</strong> Oestradiol is a lipid-soluble steroid hormone, so it diffuses directly across the phospholipid bilayer of endometrial cells.",
        "<strong>段階1 — 膜の通過：</strong>エストラジオールは脂溶性のステロイドホルモンのため、細胞膜のリン脂質二重層を直接拡散して通過します。",
        "<strong>步驟 1 — 疏水擴散：</strong>雌二醇屬脂溶性類固醇激素，可直接擴散穿過子宮內膜細胞的磷脂雙層。",
        "<strong>1단계 — 지용성 확산:</strong> 에스트라다이올은 지용성 스테로이드 호르몬이므로 자궁내막 세포의 인지질 2중층을 직접 확산 통과한다."),
      L("<strong>Step 2 — Intracellular receptor binding:</strong> Oestradiol binds an intracellular receptor protein, changing its shape to form an active hormone–receptor complex.",
        "<strong>段階2 — 受容体結合：</strong>細胞質または核内の受容体に結合し、活性型のホルモン–受容体複合体を形成します。",
        "<strong>步驟 2 — 結合胞內受體：</strong>雌二醇與胞內受體蛋白結合，轉變為活化的激素–受體複合物。",
        "<strong>2단계 — 세포 내 수용체 결합:</strong> 에스트라다이올이 세포 내 수용체 단백질에 결합해 활성 호르몬–수용체 복합체를 형성한다."),
      L("<strong>Step 3 — Transcription factor docking:</strong> The complex enters/acts in the nucleus as a transcription factor, binding specific regulatory sequences of uterine genes.",
        "<strong>段階3 — 転写因子として結合：</strong>複合体が核内で転写因子として働き、子宮内膜遺伝子の調節配列に結合します。",
        "<strong>步驟 3 — 作為轉錄因子結合 DNA：</strong>複合物進入細胞核，作為轉錄因子結合子宮基因的調控序列。",
        "<strong>3단계 — 전사 인자 결합:</strong> 복합체가 핵 안에서 전사 인자로 작용해 자궁 유전자의 특정 조절 서열에 결합한다."),
      L("<strong>Step 4 — Uterine lining activation:</strong> RNA polymerase transcribes target genes → mRNA → proteins that drive endometrial cell growth and thickening.",
        "<strong>段階4 — 転写と子宮内膜の発達：</strong>RNAポリメラーゼが標的遺伝子を転写し、子宮内膜の増殖・肥厚を起こすタンパク質が合成されます。",
        "<strong>步驟 4 — 激活子宮內膜：</strong>RNA 聚合酶轉錄目標基因並合成蛋白質，促進子宮內膜細胞分裂增厚。",
        "<strong>4단계 — 자궁내막 활성화:</strong> RNA 중합효소가 표적 유전자를 전사해 자궁내막 세포 증식과 두꺼워짐을 이끄는 단백질을 만든다.")
    ],

    /* Imprinting & Twins */
    ligerBtn: L("♂ Lion × ♀ Tiger = Liger", "♂ライオン × ♀トラ = ライガー", "♂ 獅 × ♀ 虎 = 獅虎獸 (Liger)", "♂ 사자 × ♀ 호랑이 = 라이거"),
    tigonBtn: L("♂ Tiger × ♀ Lion = Tigon", "♂トラ × ♀ライオン = タイゴン", "♂ 虎 × ♀ 獅 = 虎獅獸 (Tigon)", "♂ 호랑이 × ♀ 사자 = 타이곤"),
    twinSlider: L("Monozygotic twin age / divergence", "一卵性双生児の年齢・環境差", "同卵雙生兒年齡／環境差異", "일란성 쌍둥이 연령·환경 차이"),
    svgImpTitle: L("Genomic imprinting", "ゲノム刷り込み", "基因組印記", "유전체 각인"),
    svgTwinTitle: L("Monozygotic twins", "一卵性双生児研究", "同卵雙生兒研究", "일란성 쌍둥이 연구"),
    svgPat: L("♂ Sperm", "♂ 精子", "♂ 精子", "♂ 정자"),
    svgMat: L("♀ Ovum", "♀ 卵子", "♀ 卵子", "♀ 난자"),
    svgSameDna: L("Identical nuclear genes", "核の遺伝子セットは同一", "細胞核基因組合相同", "핵 유전자 조합 동일"),
    svgLigerSize: L("Liger: very large (~400+ kg)", "ライガー：巨大 (~400 kg超)", "獅虎獸：體型極大 (~400+ kg)", "라이거: 매우 큼 (~400+ kg)"),
    svgTigonSize: L("Tigon: smaller (~150 kg)", "タイゴン：小型 (~150 kg)", "虎獅獸：體型較小 (~150 kg)", "타이곤: 더 작음 (~150 kg)"),
    svgDnaMatch: L("DNA match: 100%", "DNA一致率: 100%", "DNA 相似度: 100%", "DNA 일치율: 100%"),
    svgEpiDiff: L("Epigenome diff:", "エピゲノム差:", "表觀遺傳差異:", "후성유전체 차이:"),
    legAc: L("Ac (histone acetylation)", "Ac（ヒストンアセチル化）", "Ac（組蛋白乙醯化）", "Ac(히스톤 아세틸화)"),
    legMe: L("−CH₃ (DNA methylation)", "−CH₃（DNAメチル化）", "−CH₃（DNA 甲基化）", "−CH₃(DNA 메틸화)"),
    legNuc: L("Nucleosome", "ヌクレオソーム", "核小體", "뉴클레오솜"),
    svgLionM: L("♂ Lion (n=19)", "♂ライオン (n=19)", "♂ 獅 (n=19)", "♂ 사자 (n=19)"),
    svgTigerM: L("♂ Tiger (n=19)", "♂トラ (n=19)", "♂ 虎 (n=19)", "♂ 호랑이 (n=19)"),
    svgTigerF: L("♀ Tiger (n=19)", "♀トラ (n=19)", "♀ 虎 (n=19)", "♀ 호랑이 (n=19)"),
    svgLionF: L("♀ Lion (n=19)", "♀ライオン (n=19)", "♀ 獅 (n=19)", "♀ 사자 (n=19)"),
    svgGrOn: L("Growth: ON+", "成長標識: 強", "促生長: 強", "생장 표지: 강"),
    svgGrMod: L("Growth: Mod", "成長標識: 中", "促生長: 中", "생장 표지: 중"),
    svgBrkOff: L("Brake: OFF", "抑制標識: 弱", "抑制: 關", "억제 표지: 꺼짐"),
    svgBrkOn: L("Brake: ON−", "抑制標識: 強", "抑制: 開", "억제 표지: 켜짐"),
    svgMarksSurv: L("CH₃ marks kept in gametes", "配偶子に刷り込み標識が残存", "配子保留部分印記標記", "생식세포에 각인 표지 유지"),
    svgEnvEpi: L("Environment → Epigenome", "環境 → エピゲノム変化", "環境 → 表觀遺傳改變", "환경 → 후성유전체 변화"),
    yrsUnit: L("yrs", "歳", "歲", "세"),
    impMsgLiger: L("<strong>Liger (♂ Lion × ♀ Tiger):</strong> Carries the exact same nuclear genes as a tigon, but paternal lion growth-promoting alleles plus un-repressed maternal tiger tags drive unchecked growth. Twin epigenome divergence: <strong>{div}%</strong> at age {age}.",
      "<strong>ライガー（♂ライオン × ♀トラ）：</strong>タイゴンと核遺伝子は同じですが、精子と卵子で消去されずに残った親由来の刷り込み標識により非常に大型になります。双生児のエピゲノム差：<strong>{div}%</strong>（{age}歳）。",
      "<strong>獅虎獸（♂ 獅 × ♀ 虎）：</strong>核基因與虎獅獸相同，但精卵重編程後保留的親代印記標記令父源促生長基因佔優，體型極大。雙生兒 {age} 歲時表觀遺傳差異：<strong>{div}%</strong>。",
      "<strong>라이거(♂ 사자 × ♀ 호랑이):</strong> 타이곤과 핵 유전자는 같지만 정자와 난자에서 지워지지 않고 남은 부모 유래 각인 표지 때문에 크게 자란다. {age}세 쌍둥이 후성유전체 차이: <strong>{div}%</strong>."),
    impMsgTigon: L("<strong>Tigon (♂ Tiger × ♀ Lion):</strong> Same nuclear DNA gene set as a liger, yet maternal lion growth-restricting imprinting remains active while paternal tiger growth drive is weaker → smaller size. Twin epigenome divergence: <strong>{div}%</strong> at age {age}.",
      "<strong>タイゴン（♂トラ × ♀ライオン）：</strong>ライガーと同じ核遺伝子セットでも、雌ライオン由来の成長抑制の刷り込み標識が働き小型になります。双生児のエピゲノム差：<strong>{div}%</strong>（{age}歳）。",
      "<strong>虎獅獸（♂ 虎 × ♀ 獅）：</strong>核基因組與獅虎獸相同，但母源獅的抑制生長印記標記保持活性，故體型較小。雙生兒 {age} 歲時表觀遺傳差異：<strong>{div}%</strong>。",
      "<strong>타이곤(♂ 호랑이 × ♀ 사자):</strong> 라이거와 핵 유전자 세트가 같지만 모계 사자의 생장 억제 각인 표지가 활성 상태로 남아 더 작다. {age}세 쌍둥이 후성유전체 차이: <strong>{div}%</strong>."),
    impDetail: L("Most epigenetic tags are erased in gametes, but imprinted loci keep parent-of-origin marks. Monozygotic twins share 100% identical genomes, so increasing phenotypic differences with age isolate environmental epigenetic changes.",
      "配偶子形成時にほとんどのエピジェネティック標識は消去されますが、刷り込み遺伝子では保持されます。一卵性双生児はゲノムが100%同じため、加齢に伴う違いから環境要因を分離できます。",
      "配子形成時大部分表觀標記會被清除，但印記基因保留親代標記。同卵雙生兒基因組 100% 相同，因此隨年齡增加的表型差異可分離出環境對表觀遺傳的影響。",
      "대부분의 후성유전 표지는 생식세포에서 지워지지만 각인 유전자좌에는 부모 유래 표지가 남는다. 일란성 쌍둥이는 유전체가 100% 같아 나이가 들며 생기는 차이가 환경적 후성유전 변화를 분리해 보여준다."),

    exam1: L(
      "In E. coli, lactose binds the lac repressor so it detaches from the operator and lactase is made. Oestradiol diffuses across membranes to bind an intracellular receptor acting as a transcription factor. Ligers vs tigons show parent-of-origin genomic imprinting; monozygotic twins isolate environmental epigenetics.",
      "大腸菌ではラクトースがリプレッサーに結合してオペレーターから外れ、ラクターゼが合成される。エストラジオールは膜を通過し細胞内受容体に結合して転写因子として働く。ライガーとタイゴンはゲノム刷り込みの例で、一卵性双生児は環境によるエピジェネティクス差を示す。",
      "大腸桿菌中乳糖結合抑制蛋白使其脫離操縱位點以合成乳糖酶。雌二醇穿膜結合胞內受體充當轉錄因子。獅虎獸與虎獅獸展現親代特異性基因組印記；同卵雙生兒研究則分離出環境對表觀遺傳的影響。",
      "대장균에서 젖당이 억제 단백질에 결합하면 작동유전자에서 떨어져 젖당분해효소가 합성된다. 에스트라다이올은 막을 통과해 세포 내 수용체와 결합해 전사 인자로 작용한다. 라이거·타이곤은 유전체 각인을, 일란성 쌍둥이는 환경적 후성유전 변화를 보여준다."
    )
  };

  function mount(host, ctx) {
    if (!document.getElementById(CSS_ID)) {
      var st = document.createElement("style");
      st.id = CSS_ID;
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    if (host.classList && !host.classList.contains("w-gene-expression")) host.classList.add("w-gene-expression");

    var lang = (ctx && ctx.lang) || "en";
    var t = (ctx && typeof ctx.t === "function") ? ctx.t : function (o) {
      if (o == null) return "";
      if (typeof o === "string") return o;
      return o[lang] || o.en || "";
    };

    var uid = "ge" + Math.random().toString(36).slice(2, 7);
    var tab = (ctx && ctx.options && ctx.options.tab === 1) ? 1 : 0;
    var listeners = [];
    function on(target, type, fn, opts) {
      target.addEventListener(type, fn, opts);
      listeners.push(function () { target.removeEventListener(type, fn, opts); });
    }

    var s0 = {
      mode: "switches",     // "switches" | "epigenetics"
      activator: true,
      repressor: false,
      polyA: 140,           // 20..240
      methylated: false,
      acetylated: true,
      pollution: false
    };

    var s1 = {
      mode: "lac",          // "lac" | "oestradiol" | "imprinting"
      lactose: true,
      oesPresent: true,
      oesStep: 3,           // 0..3
      hybrid: "liger",      // "liger" | "tigon"
      twinAge: 40           // 0..60
    };

    host.innerHTML = "";

    /* Tabs */
    var tabsBar = el("div", { class: "wl-tabs", role: "tablist", "aria-label": t(T.tabsAria) });
    var tabBtn0 = el("button", { type: "button", role: "tab", id: uid + "-t0", "aria-controls": uid + "-p0" }, [
      t(T.tab0), " ", el("span", { class: "ge-ahl", text: "AHL" })
    ]);
    var tabBtn1 = el("button", { type: "button", role: "tab", id: uid + "-t1", "aria-controls": uid + "-p1" }, [
      t(T.tab1), " ", el("span", { class: "ge-ahl", text: "AHL" })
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
    var modeRow0 = el("div", { class: "ge-btn-row", role: "group" });
    var btnSwMode = el("button", { type: "button", class: "ge-btn", text: t(T.modeSw) });
    var btnEpiMode = el("button", { type: "button", class: "ge-btn", text: t(T.modeEpi) });
    modeRow0.appendChild(btnSwMode); modeRow0.appendChild(btnEpiMode);
    panel0.appendChild(modeRow0);

    /* Switches sub-controls */
    var swCtrl = el("div", { class: "ge-ctrl-box" });
    var chkActLbl = el("label", { class: "ge-chk" });
    var chkAct = el("input", { type: "checkbox" });
    chkAct.checked = s0.activator;
    chkActLbl.appendChild(chkAct); chkActLbl.appendChild(el("span", { text: t(T.actChk) }));
    var chkRepLbl = el("label", { class: "ge-chk" });
    var chkRep = el("input", { type: "checkbox" });
    chkRep.checked = s0.repressor;
    chkRepLbl.appendChild(chkRep); chkRepLbl.appendChild(el("span", { text: t(T.repChk) }));
    var slPolyWrap = el("label", { class: "ge-slider" });
    var slPolyLbl = el("span", { text: t(T.polySlider) });
    var slPolyOut = el("output", { class: "mono", text: "140 nt" });
    var slPoly = el("input", { type: "range", min: "20", max: "240", step: "20", value: String(s0.polyA), "aria-label": t(T.polySlider) });
    slPolyWrap.appendChild(slPolyLbl); slPolyWrap.appendChild(slPolyOut); slPolyWrap.appendChild(slPoly);
    var swStats = el("div", { class: "ge-stats" });
    swCtrl.appendChild(chkActLbl);
    swCtrl.appendChild(chkRepLbl);
    swCtrl.appendChild(slPolyWrap);
    swCtrl.appendChild(swStats);
    panel0.appendChild(swCtrl);

    /* Epigenetics sub-controls */
    var epiCtrl = el("div", { class: "ge-ctrl-box" });
    var chkMethLbl = el("label", { class: "ge-chk" });
    var chkMeth = el("input", { type: "checkbox" });
    chkMeth.checked = s0.methylated;
    chkMethLbl.appendChild(chkMeth); chkMethLbl.appendChild(el("span", { text: t(T.methChk) }));
    var chkAcetLbl = el("label", { class: "ge-chk" });
    var chkAcet = el("input", { type: "checkbox" });
    chkAcet.checked = s0.acetylated;
    chkAcetLbl.appendChild(chkAcet); chkAcetLbl.appendChild(el("span", { text: t(T.acetChk) }));
    var chkPollLbl = el("label", { class: "ge-chk" });
    var chkPoll = el("input", { type: "checkbox" });
    chkPoll.checked = s0.pollution;
    chkPollLbl.appendChild(chkPoll); chkPollLbl.appendChild(el("span", { text: t(T.pollChk) }));
    epiCtrl.appendChild(chkMethLbl);
    epiCtrl.appendChild(chkAcetLbl);
    epiCtrl.appendChild(chkPollLbl);
    panel0.appendChild(epiCtrl);

    var msg0 = el("div", { class: "ge-card", "aria-live": "polite" });
    panel0.appendChild(msg0);

    var det0 = el("details", {}, [
      el("summary", { text: t(T.more) }),
      el("p", { text: t(T.swDetail) })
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
    var modeRow1 = el("div", { class: "ge-btn-row", role: "group" });
    var btnLacMode = el("button", { type: "button", class: "ge-btn", text: t(T.modeLac) });
    var btnOesMode = el("button", { type: "button", class: "ge-btn", text: t(T.modeOes) });
    var btnImpMode = el("button", { type: "button", class: "ge-btn", text: t(T.modeImp) });
    modeRow1.appendChild(btnLacMode); modeRow1.appendChild(btnOesMode); modeRow1.appendChild(btnImpMode);
    panel1.appendChild(modeRow1);

    /* Lac controls */
    var lacCtrl = el("div", { class: "ge-ctrl-box" });
    var rowLac = el("div", { class: "ge-btn-row" });
    var btnLacAbs = el("button", { type: "button", class: "ge-btn ge-btn--bad", text: t(T.lacAbsBtn) });
    var btnLacPres = el("button", { type: "button", class: "ge-btn", text: t(T.lacPresBtn) });
    rowLac.appendChild(btnLacAbs); rowLac.appendChild(btnLacPres);
    lacCtrl.appendChild(rowLac);
    panel1.appendChild(lacCtrl);

    /* Oestradiol controls */
    var oesCtrl = el("div", { class: "ge-ctrl-box" });
    var rowOes = el("div", { class: "ge-btn-row" });
    var btnOesAbs = el("button", { type: "button", class: "ge-btn ge-btn--bad", text: t(T.oesAbsBtn) });
    var btnOesPres = el("button", { type: "button", class: "ge-btn ge-btn--ahl", text: t(T.oesPresBtn) });
    rowOes.appendChild(btnOesAbs); rowOes.appendChild(btnOesPres);
    var oesStepRow = el("div", { class: "ge-steps" });
    var oesPills = [];
    for (var oi = 0; oi < 4; oi++) {
      (function (idx) {
        var b = el("button", { type: "button", class: "ge-step-pill", text: String(idx + 1) });
        on(b, "click", function () {
          s1.oesPresent = true;
          s1.oesStep = idx;
          renderTab1();
        });
        oesPills.push(b);
        oesStepRow.appendChild(b);
      })(oi);
    }
    var oesNavRow = el("div", { class: "ge-btn-row" });
    var btnOesPrev = el("button", { type: "button", class: "ge-btn", text: "← " + t(T.prev) });
    var btnOesNext = el("button", { type: "button", class: "ge-btn", text: t(T.next) + " →" });
    oesNavRow.appendChild(btnOesPrev); oesNavRow.appendChild(btnOesNext);
    oesCtrl.appendChild(rowOes);
    oesCtrl.appendChild(oesStepRow);
    oesCtrl.appendChild(oesNavRow);
    panel1.appendChild(oesCtrl);

    /* Imprinting & Twins controls */
    var impCtrl = el("div", { class: "ge-ctrl-box" });
    var rowImp = el("div", { class: "ge-btn-row" });
    var btnLiger = el("button", { type: "button", class: "ge-btn", text: t(T.ligerBtn) });
    var btnTigon = el("button", { type: "button", class: "ge-btn", text: t(T.tigonBtn) });
    rowImp.appendChild(btnLiger); rowImp.appendChild(btnTigon);
    var slTwinWrap = el("label", { class: "ge-slider" });
    var slTwinLbl = el("span", { text: t(T.twinSlider) });
    var slTwinOut = el("output", { class: "mono", text: "40 yrs" });
    var slTwin = el("input", { type: "range", min: "0", max: "60", step: "5", value: String(s1.twinAge), "aria-label": t(T.twinSlider) });
    slTwinWrap.appendChild(slTwinLbl); slTwinWrap.appendChild(slTwinOut); slTwinWrap.appendChild(slTwin);
    impCtrl.appendChild(rowImp);
    impCtrl.appendChild(slTwinWrap);
    panel1.appendChild(impCtrl);

    var msg1 = el("div", { class: "ge-card", "aria-live": "polite" });
    panel1.appendChild(msg1);

    var det1 = el("details", {}, [
      el("summary", { text: t(T.more) }),
      el("p", { text: t(T.impDetail) })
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
    function renderSwitchesSvg() {
      svg0.innerHTML = "";
      var act = s0.activator;
      var rep = s0.repressor;
      var poly = s0.polyA;
      var txRate = rep ? 0 : (act ? 100 : 25);

      /* Upper box: Transcription switch + DNA looping */
      svg0.appendChild(sv("rect", { x: 8, y: 6, width: 384, height: 142, rx: 5, fill: "var(--surface-2)", "fill-opacity": "0.45", stroke: "var(--line)" }));

      if (act && !rep) {
        /* DNA Looping path bringing Enhancer near Promoter */
        svg0.appendChild(sv("path", {
          d: "M 22,114 C 18,46 86,28 134,76 C 148,90 156,114 186,114 L 382,114",
          fill: "none", stroke: "var(--ink-2)", "stroke-width": "4"
        }));
        /* Enhancer block at top of loop */
        svg0.appendChild(sv("rect", { x: 46, y: 40, width: 64, height: 18, rx: 3, fill: "var(--theme-c-soft)", stroke: "var(--theme-c)", "stroke-width": "1.6" }));
        svg0.appendChild(sv("text", { x: 78, y: 53, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--theme-c)", text: t(T.svgEnhancer) }));
        /* Activator TF bridging Enhancer & RNA pol */
        svg0.appendChild(sv("ellipse", { cx: 118, cy: 76, rx: 24, ry: 15, fill: "var(--theme-c)", stroke: "var(--ink)", "stroke-width": "1.3" }));
        svg0.appendChild(sv("text", { x: 118, y: 80, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--on-accent)", text: "TF+" }));
      } else {
        /* Straight linear DNA */
        svg0.appendChild(sv("line", { x1: 20, y1: 114, x2: 382, y2: 114, stroke: "var(--ink-2)", "stroke-width": "4" }));
        svg0.appendChild(sv("rect", { x: 26, y: 105, width: 66, height: 18, rx: 3, fill: "var(--theme-c-soft)", stroke: "var(--theme-c)", "stroke-width": "1.5" }));
        svg0.appendChild(sv("text", { x: 59, y: 118, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--theme-c)", text: t(T.svgEnhancer) }));
        if (act) {
          svg0.appendChild(sv("ellipse", { cx: 59, cy: 84, rx: 22, ry: 13, fill: "var(--theme-c)", stroke: "var(--ink)", "stroke-width": "1.2" }));
          svg0.appendChild(sv("text", { x: 59, y: 88, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--on-accent)", text: "TF+" }));
        }
      }

      /* Promoter, Silencer, Coding Gene on DNA */
      svg0.appendChild(sv("rect", { x: 136, y: 105, width: 70, height: 18, rx: 3, fill: "var(--accent-soft)", stroke: "var(--accent)", "stroke-width": "1.6" }));
      svg0.appendChild(sv("text", { x: 171, y: 118, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--accent-ink)", text: t(T.svgPromoter) }));

      svg0.appendChild(sv("rect", { x: 214, y: 105, width: 62, height: 18, rx: 3, fill: "var(--bad-soft)", stroke: "var(--bad)", "stroke-width": "1.6" }));
      svg0.appendChild(sv("text", { x: 245, y: 118, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--bad)", text: t(T.svgSilencer) }));

      svg0.appendChild(sv("rect", { x: 284, y: 105, width: 92, height: 18, rx: 3, fill: "var(--theme-a-soft)", stroke: "var(--theme-a)", "stroke-width": "1.6" }));
      svg0.appendChild(sv("text", { x: 330, y: 118, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--theme-a)", text: t(T.svgGene) }));

      if (rep) {
        /* Repressor TF blocking silencer/promoter */
        svg0.appendChild(sv("rect", { x: 218, y: 66, width: 54, height: 34, rx: 8, fill: "var(--bad)", stroke: "var(--ink)", "stroke-width": "1.5" }));
        svg0.appendChild(sv("text", { x: 245, y: 87, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--on-accent)", text: "TF−" }));
        svg0.appendChild(sv("text", { x: 296, y: 50, "text-anchor": "middle", "font-size": "13", "font-weight": "700", style: "fill:var(--bad)", text: "✕ 0% mRNA" }));
      } else {
        /* RNA Polymerase active on promoter */
        var polOp = act ? "1" : "0.65";
        svg0.appendChild(sv("ellipse", { cx: 171, cy: 84, rx: 28, ry: 17, fill: "var(--accent)", "fill-opacity": polOp, stroke: "var(--ink)", "stroke-width": "1.5" }));
        svg0.appendChild(sv("text", { x: 171, y: 88, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--on-accent)", text: "RNA pol" }));
        /* Nascent mRNA strands */
        var nStrands = act ? 3 : 1;
        for (var si = 0; si < nStrands; si++) {
          var sx = 290 + si * 28;
          svg0.appendChild(sv("path", { d: "M" + sx + ",102 Q" + (sx + 10) + ",76 " + (sx + 22) + ",54", fill: "none", stroke: "var(--ahl)", "stroke-width": "2.6", "stroke-linecap": "round" }));
        }
      }

      /* Lower box: Cytoplasmic mRNA Poly-A tail & Nuclease degradation */
      svg0.appendChild(sv("rect", { x: 8, y: 156, width: 384, height: 98, rx: 5, fill: "var(--surface)", stroke: "var(--line)" }));
      if (txRate === 0) {
        svg0.appendChild(sv("text", { x: 200, y: 208, "text-anchor": "middle", "font-size": "13.5", "font-weight": "700", style: "fill:var(--muted)", text: t(T.svgNoMrna) }));
      } else {
        var tailW = 14 + ((poly - 20) / 220) * 116; // 14..130 px
        /* 5' cap */
        svg0.appendChild(sv("circle", { cx: 34, cy: 200, r: 8, fill: "var(--theme-d)", stroke: "var(--ink)", "stroke-width": "1.2" }));
        svg0.appendChild(sv("text", { x: 34, y: 204, "text-anchor": "middle", "font-size": "11", "font-weight": "700", style: "fill:var(--on-accent)", text: "5′" }));
        /* Coding mRNA */
        svg0.appendChild(sv("line", { x1: 42, y1: 200, x2: 180, y2: 200, stroke: "var(--ahl)", "stroke-width": "5", "stroke-linecap": "round" }));
        /* Ribosomes translating along mRNA */
        [82, 134].forEach(function (rx) {
          svg0.appendChild(sv("ellipse", { cx: rx, cy: 194, rx: 14, ry: 9, fill: "var(--theme-a-soft)", stroke: "var(--theme-a)", "stroke-width": "1.6" }));
          svg0.appendChild(sv("path", { d: "M" + rx + ",185 C" + (rx - 6) + ",174 " + (rx + 8) + ",168 " + (rx + 2) + ",162", fill: "none", stroke: "var(--theme-b)", "stroke-width": "2.4", "stroke-linecap": "round" }));
        });
        svg0.appendChild(sv("text", { x: 108, y: 226, "text-anchor": "middle", "font-size": "12", "font-weight": "700", text: t(T.svgRibo) }));

        /* Variable 3' Poly-A tail */
        var tailEnd = 180 + tailW;
        svg0.appendChild(sv("line", { x1: 180, y1: 200, x2: tailEnd, y2: 200, stroke: "var(--theme-c)", "stroke-width": "5", "stroke-dasharray": "5 2" }));
        svg0.appendChild(sv("text", { x: 180 + tailW / 2, y: 184, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--theme-c)", text: "A".repeat(Math.min(12, Math.max(3, Math.round(poly / 20)))) }));
        svg0.appendChild(sv("text", { x: 180 + tailW / 2, y: 226, "text-anchor": "middle", "font-size": "12", "font-weight": "700", text: t(T.svgPolyA) + " (" + poly + ")" }));

        /* Nuclease chewing from 3' end */
        var nx = Math.min(358, tailEnd + 22);
        svg0.appendChild(sv("path", {
          d: "M" + nx + ",200 L" + (nx + 13) + ",187 A 16 16 0 1 1 " + (nx + 13) + ",213 Z",
          fill: "var(--warn-soft)", stroke: "var(--warn)", "stroke-width": "1.8"
        }));
        svg0.appendChild(sv("text", { x: nx + 8, y: 236, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--warn)", text: t(T.svgNuc) }));
      }

      leg0.innerHTML =
        '<li><i class="ge-sw" style="background:var(--theme-c);border-color:var(--theme-c)"></i>' + esc(t(T.svgAct)) + '</li>' +
        '<li><i class="ge-sw" style="background:var(--bad);border-color:var(--bad)"></i>' + esc(t(T.svgRep)) + '</li>' +
        '<li><i class="ge-sw" style="background:var(--accent);border-color:var(--accent)"></i>' + esc(t(T.svgRnaPol)) + '</li>' +
        '<li><i class="ge-sw" style="background:var(--warn-soft);border-color:var(--warn)"></i>' + esc(t(T.svgNuc)) + '</li>';
    }

    function renderEpigeneticsSvg() {
      svg0.innerHTML = "";
      var meth = s0.methylated;
      var acet = s0.acetylated;
      var poll = s0.pollution;
      var txOn = acet && !meth;

      /* Chromatin status header */
      var statusTxt = acet ? t(T.svgChromOpen) : t(T.svgChromTight);
      svg0.appendChild(sv("text", { x: 14, y: 20, "font-size": "13.5", "font-weight": "700", style: "fill:" + (acet ? "var(--theme-c)" : "var(--bad)"), text: statusTxt }));

      if (poll) {
        svg0.appendChild(sv("rect", { x: 256, y: 6, width: 134, height: 22, rx: 3, fill: "var(--warn-soft)", stroke: "var(--warn)" }));
        svg0.appendChild(sv("text", { x: 323, y: 21, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--warn)", text: t(T.svgPollCue) }));
      }

      /* Nucleosomes & DNA strand */
      var nucXs = acet ? [48, 118, 282, 352] : [118, 168, 232, 282];
      var dnaY = 98;

      svg0.appendChild(sv("line", { x1: 20, y1: dnaY, x2: 380, y2: dnaY, stroke: "var(--ink-2)", "stroke-width": "3.5" }));

      /* Exposed Promoter in centre (146..254) */
      svg0.appendChild(sv("rect", { x: 152, y: dnaY - 9, width: 96, height: 18, rx: 3, fill: meth ? "var(--bad-soft)" : "var(--accent-soft)", stroke: meth ? "var(--bad)" : "var(--accent)", "stroke-width": "1.6" }));
      svg0.appendChild(sv("text", { x: 200, y: dnaY + 4, "text-anchor": "middle", "font-size": "12", "font-weight": "700", text: poll ? t(T.svgImmGene) : t(T.svgPromoter) }));

      /* 4 Histone octamers */
      nucXs.forEach(function (nx) {
        svg0.appendChild(sv("circle", { cx: nx, cy: dnaY, r: 22, fill: "var(--theme-d-soft)", stroke: "var(--theme-d)", "stroke-width": "2.2" }));
        svg0.appendChild(sv("path", { d: "M" + (nx - 22) + "," + (dnaY - 6) + " C" + (nx - 10) + "," + (dnaY + 14) + " " + (nx + 10) + "," + (dnaY + 14) + " " + (nx + 22) + "," + (dnaY - 6), fill: "none", stroke: "var(--ink-2)", "stroke-width": "3" }));
        /* Histone tail badge: Ac (neutralised) vs + (positive charge gripping DNA) */
        if (acet) {
          svg0.appendChild(sv("rect", { x: nx - 13, y: dnaY - 38, width: 26, height: 16, rx: 3, fill: "var(--theme-c)", stroke: "var(--ink)", "stroke-width": "1" }));
          svg0.appendChild(sv("text", { x: nx, y: dnaY - 26, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--on-accent)", text: "Ac" }));
        } else {
          svg0.appendChild(sv("circle", { cx: nx, cy: dnaY - 30, r: 9, fill: "var(--bad-soft)", stroke: "var(--bad)", "stroke-width": "1.4" }));
          svg0.appendChild(sv("text", { x: nx, y: dnaY - 26, "text-anchor": "middle", "font-size": "12.5", "font-weight": "800", style: "fill:var(--bad)", text: "+" }));
        }
      });

      /* Promoter Methyl tags (-CH3) */
      if (meth) {
        [174, 200, 226].forEach(function (mx) {
          svg0.appendChild(sv("line", { x1: mx, y1: dnaY + 9, x2: mx, y2: dnaY + 24, stroke: "var(--bad)", "stroke-width": "2" }));
          svg0.appendChild(sv("rect", { x: mx - 16, y: dnaY + 24, width: 32, height: 18, rx: 3, fill: "var(--bad)" }));
          svg0.appendChild(sv("text", { x: mx, y: dnaY + 37, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--on-accent)", text: "CH₃" }));
        });
      }

      /* RNA polymerase docking if accessible and unmethylated */
      if (txOn) {
        svg0.appendChild(sv("ellipse", { cx: 200, cy: 52, rx: 30, ry: 17, fill: "var(--accent)", stroke: "var(--ink)", "stroke-width": "1.5" }));
        svg0.appendChild(sv("text", { x: 200, y: 56, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--on-accent)", text: "RNA pol" }));
        svg0.appendChild(sv("path", { d: "M232,52 Q268,36 306,42", fill: "none", stroke: "var(--ahl)", "stroke-width": "3", "stroke-linecap": "round" }));
      } else {
        svg0.appendChild(sv("text", { x: 200, y: 48, "text-anchor": "middle", "font-size": "13", "font-weight": "700", style: "fill:var(--bad)", text: "✕ " + t(T.rateOff) }));
      }

      /* Bottom Genome / Transcriptome / Proteome comparison cards */
      var cards = [
        { x: 12, title: t(T.svgGenomeCard), val: t(T.svgSeqSame), col: "var(--ink-2)", bg: "var(--surface-2)" },
        { x: 142, title: t(T.svgTransCard), val: txOn ? t(T.rateHigh) : t(T.rateOff), col: txOn ? "var(--good)" : "var(--bad)", bg: txOn ? "var(--good-soft)" : "var(--bad-soft)" },
        { x: 272, title: t(T.svgProtCard), val: txOn ? t(T.rateHigh) : t(T.rateOff), col: txOn ? "var(--good)" : "var(--bad)", bg: txOn ? "var(--good-soft)" : "var(--bad-soft)" }
      ];
      cards.forEach(function (c) {
        svg0.appendChild(sv("rect", { x: c.x, y: 174, width: 116, height: 70, rx: 4, fill: c.bg, stroke: c.col, "stroke-width": "1.5" }));
        svg0.appendChild(sv("text", { x: c.x + 58, y: 196, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700", text: c.title }));
        svg0.appendChild(sv("text", { x: c.x + 58, y: 224, "text-anchor": "middle", "font-size": "13", "font-weight": "800", style: "fill:" + c.col, text: c.val }));
      });

      leg0.innerHTML =
        '<li><i class="ge-sw" style="background:var(--theme-c);border-color:var(--theme-c)"></i>' + esc(t(T.legAc)) + '</li>' +
        '<li><i class="ge-sw" style="background:var(--bad);border-color:var(--bad)"></i>' + esc(t(T.legMe)) + '</li>' +
        '<li><i class="ge-sw" style="background:var(--theme-d-soft);border-color:var(--theme-d)"></i>' + esc(t(T.legNuc)) + '</li>';
    }

    function renderTab0() {
      btnSwMode.setAttribute("aria-pressed", s0.mode === "switches" ? "true" : "false");
      btnEpiMode.setAttribute("aria-pressed", s0.mode === "epigenetics" ? "true" : "false");
      swCtrl.hidden = s0.mode !== "switches";
      epiCtrl.hidden = s0.mode !== "epigenetics";

      if (s0.mode === "switches") {
        chkAct.checked = s0.activator;
        chkRep.checked = s0.repressor;
        slPoly.value = String(s0.polyA);
        slPolyOut.textContent = s0.polyA + " nt";

        var txRate = s0.repressor ? 0 : (s0.activator ? 100 : 25);
        var lifeMin = txRate === 0 ? 0 : Math.round(15 + (s0.polyA - 20) * 0.45);
        var protYield = txRate === 0 ? 0 : Math.round((txRate / 100) * (0.3 + 0.7 * (s0.polyA / 240)) * 100);
        var txLbl = s0.repressor ? t(T.rateOff) : (s0.activator ? t(T.rateHigh) : t(T.rateBasal));

        swStats.innerHTML =
          '<div class="ge-stat"><small>' + esc(t(T.statTxRate)) + '</small><b>' + esc(txLbl) + '</b></div>' +
          '<div class="ge-stat"><small>' + esc(t(T.statLife)) + '</small><b>' + lifeMin + ' min</b></div>' +
          '<div class="ge-stat"><small>' + esc(t(T.statYield)) + '</small><b>' + protYield + '%</b></div>';

        renderSwitchesSvg();
        msg0.className = s0.repressor ? "ge-card ge-card--bad" : (s0.activator ? "ge-card ge-card--good" : "ge-card");
        msg0.innerHTML = "<p>" + t(s0.repressor ? T.swMsgRep : (s0.activator ? T.swMsgAct : T.swMsgBasal)) + "</p>";
      } else {
        chkMeth.checked = s0.methylated;
        chkAcet.checked = s0.acetylated;
        chkPoll.checked = s0.pollution;

        renderEpigeneticsSvg();

        var txOn = s0.acetylated && !s0.methylated;
        if (s0.pollution) {
          msg0.className = "ge-card ge-card--warn";
          msg0.innerHTML = "<p>" + t(T.epiMsgPoll) + "</p>";
        } else {
          msg0.className = txOn ? "ge-card ge-card--good" : "ge-card ge-card--bad";
          msg0.innerHTML = "<p>" + t(txOn ? T.epiMsgOn : T.epiMsgSilenced) + "</p>";
        }
      }
    }

    /* ================= RENDER TAB 1 ================= */
    function renderLacSvg() {
      svg1.innerHTML = "";
      var onLac = s1.lactose;

      /* Bacterial capsule */
      svg1.appendChild(sv("rect", { x: 10, y: 12, width: 380, height: 234, rx: 46, fill: "var(--surface-2)", "fill-opacity": "0.5", stroke: "var(--theme-c)", "stroke-width": "2.4" }));
      svg1.appendChild(sv("text", { x: 200, y: 34, "text-anchor": "middle", "font-size": "13.5", "font-weight": "700", style: "fill:var(--theme-c)", text: t(T.svgEcoliLbl) }));

      /* Bacterial chromosome DNA line */
      svg1.appendChild(sv("line", { x1: 28, y1: 128, x2: 372, y2: 128, stroke: "var(--ink-2)", "stroke-width": "4" }));

      /* Segments: Reg gene, Promoter, Operator, Lactase gene */
      svg1.appendChild(sv("rect", { x: 34, y: 118, width: 66, height: 20, rx: 3, fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "1.5" }));
      svg1.appendChild(sv("text", { x: 67, y: 132, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", text: t(T.svgRegGene) }));

      svg1.appendChild(sv("rect", { x: 122, y: 118, width: 62, height: 20, rx: 3, fill: "var(--accent-soft)", stroke: "var(--accent)", "stroke-width": "1.5" }));
      svg1.appendChild(sv("text", { x: 153, y: 132, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--accent-ink)", text: t(T.svgPromoter) }));

      svg1.appendChild(sv("rect", { x: 188, y: 118, width: 62, height: 20, rx: 3, fill: "var(--warn-soft)", stroke: "var(--warn)", "stroke-width": "1.5" }));
      svg1.appendChild(sv("text", { x: 219, y: 132, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--warn)", text: t(T.svgOp) }));

      svg1.appendChild(sv("rect", { x: 256, y: 118, width: 108, height: 20, rx: 3, fill: "var(--theme-a-soft)", stroke: "var(--theme-a)", "stroke-width": "1.6" }));
      svg1.appendChild(sv("text", { x: 310, y: 132, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--theme-a)", text: t(T.svgLacGene) }));

      /* Regulatory repressor arrow */
      svg1.appendChild(sv("path", { d: "M67,118 Q67,72 130,68", fill: "none", stroke: "var(--muted)", "stroke-width": "1.4", "stroke-dasharray": "4 3" }));

      if (!onLac) {
        /* Repressor bound to Operator blocking RNA Pol */
        svg1.appendChild(sv("rect", { x: 192, y: 80, width: 54, height: 38, rx: 8, fill: "var(--bad)", stroke: "var(--ink)", "stroke-width": "1.5" }));
        svg1.appendChild(sv("text", { x: 219, y: 103, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--on-accent)", text: t(T.svgLacRep) }));
        svg1.appendChild(sv("ellipse", { cx: 152, cy: 98, rx: 24, ry: 16, fill: "var(--accent)", "fill-opacity": "0.6", stroke: "var(--ink)", "stroke-width": "1.4" }));
        svg1.appendChild(sv("text", { x: 152, y: 102, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--on-accent)", text: "RNA pol" }));
        svg1.appendChild(sv("text", { x: 310, y: 176, "text-anchor": "middle", "font-size": "13.5", "font-weight": "700", style: "fill:var(--bad)", text: "✕ " + t(T.svgNoMrna) }));
      } else {
        /* Lactose binds repressor -> detached -> RNA Pol transcribes lactase */
        svg1.appendChild(sv("rect", { x: 186, y: 46, width: 66, height: 32, rx: 14, fill: "var(--warn)", stroke: "var(--ink)", "stroke-width": "1.4" }));
        svg1.appendChild(sv("text", { x: 219, y: 66, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--on-accent)", text: t(T.svgLacRep) }));
        /* Lactose hexagon/pill bound to repressor */
        svg1.appendChild(sv("circle", { cx: 184, cy: 62, r: 9, fill: "var(--theme-c)", stroke: "var(--ink)", "stroke-width": "1.2" }));
        svg1.appendChild(sv("text", { x: 148, y: 66, "text-anchor": "end", "font-size": "12", "font-weight": "700", style: "fill:var(--theme-c)", text: t(T.svgLacMol) }));

        /* RNA polymerase transcribing */
        svg1.appendChild(sv("ellipse", { cx: 282, cy: 98, rx: 26, ry: 16, fill: "var(--accent)", stroke: "var(--ink)", "stroke-width": "1.5" }));
        svg1.appendChild(sv("text", { x: 282, y: 102, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--on-accent)", text: "RNA pol" }));

        /* mRNA + Lactase synthesis */
        svg1.appendChild(sv("line", { x1: 262, y1: 170, x2: 358, y2: 170, stroke: "var(--ahl)", "stroke-width": "4", "stroke-linecap": "round" }));
        svg1.appendChild(sv("text", { x: 242, y: 174, "text-anchor": "end", "font-size": "12", "font-weight": "700", style: "fill:var(--ahl)", text: "mRNA" }));
        /* Lactase enzymes */
        [278, 326].forEach(function (ex) {
          svg1.appendChild(sv("circle", { cx: ex, cy: 204, r: 12, fill: "var(--theme-a)", stroke: "var(--ink)", "stroke-width": "1.3" }));
        });
        svg1.appendChild(sv("text", { x: 256, y: 208, "text-anchor": "end", "font-size": "12.5", "font-weight": "700", style: "fill:var(--theme-a)", text: t(T.svgLacEnz) }));
      }

      leg1.innerHTML =
        '<li><i class="ge-sw" style="background:var(--bad);border-color:var(--bad)"></i>' + esc(t(T.svgLacRep)) + '</li>' +
        '<li><i class="ge-sw" style="background:var(--theme-c);border-color:var(--theme-c)"></i>' + esc(t(T.svgLacMol)) + '</li>' +
        '<li><i class="ge-sw" style="background:var(--theme-a);border-color:var(--theme-a)"></i>' + esc(t(T.svgLacEnz)) + '</li>';
    }

    function renderOestradiolSvg() {
      svg1.innerHTML = "";
      var pres = s1.oesPresent;
      var step = s1.oesStep;

      /* Regions: Extracellular (0..78) | Bilayer (78..104) | Cytoplasm (104..226) | Nuclear envelope (226..242) | Nucleus (242..392) */
      svg1.appendChild(sv("rect", { x: 6, y: 10, width: 72, height: 240, fill: "var(--surface-2)", "fill-opacity": "0.6" }));
      svg1.appendChild(sv("text", { x: 42, y: 26, "text-anchor": "middle", "font-size": "12", "font-weight": "700", text: t(T.svgBlood) }));

      /* Phospholipid bilayer */
      svg1.appendChild(sv("rect", { x: 78, y: 10, width: 26, height: 240, fill: "var(--warn-soft)", stroke: "var(--warn-line)", "stroke-width": "1.4" }));
      for (var y = 18; y < 246; y += 12) {
        svg1.appendChild(sv("circle", { cx: 82, cy: y, r: 3.5, fill: "var(--accent)" }));
        svg1.appendChild(sv("circle", { cx: 100, cy: y, r: 3.5, fill: "var(--accent)" }));
      }
      svg1.appendChild(sv("text", { x: 91, y: 248, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", text: t(T.svgBilayer) }));

      /* Cytoplasm */
      svg1.appendChild(sv("rect", { x: 104, y: 10, width: 122, height: 240, fill: "var(--surface)" }));
      svg1.appendChild(sv("text", { x: 165, y: 26, "text-anchor": "middle", "font-size": "12", "font-weight": "700", text: t(T.svgCyto) }));

      /* Nuclear envelope with nuclear pore gap */
      svg1.appendChild(sv("rect", { x: 234, y: 10, width: 158, height: 240, rx: 12, fill: "var(--ahl-soft)", "fill-opacity": "0.35" }));
      svg1.appendChild(sv("line", { x1: 234, y1: 12, x2: 234, y2: 106, stroke: "var(--ahl)", "stroke-width": "4" }));
      svg1.appendChild(sv("line", { x1: 234, y1: 150, x2: 234, y2: 248, stroke: "var(--ahl)", "stroke-width": "4" }));
      svg1.appendChild(sv("text", { x: 314, y: 26, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700", style: "fill:var(--ahl)", text: t(T.svgNucEnv) }));

      /* Target uterine DNA inside nucleus */
      svg1.appendChild(sv("line", { x1: 252, y1: 178, x2: 382, y2: 178, stroke: "var(--ink-2)", "stroke-width": "3.5" }));
      svg1.appendChild(sv("rect", { x: 264, y: 168, width: 108, height: 20, rx: 3, fill: "var(--theme-b-soft)", stroke: "var(--theme-b)", "stroke-width": "1.5" }));
      svg1.appendChild(sv("text", { x: 318, y: 182, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--theme-b)", text: t(T.svgUterGene) }));

      if (!pres) {
        /* Inactive receptor sitting in cytoplasm */
        svg1.appendChild(sv("rect", { x: 146, y: 112, width: 38, height: 28, rx: 6, fill: "var(--surface-2)", stroke: "var(--ahl)", "stroke-width": "1.8" }));
        svg1.appendChild(sv("text", { x: 165, y: 158, "text-anchor": "middle", "font-size": "12", "font-weight": "700", text: t(T.svgRecMol) }));
        svg1.appendChild(sv("text", { x: 318, y: 140, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700", style: "fill:var(--muted)", text: t(T.rateBasal) }));
      } else {
        /* Draw Oestradiol + Receptor complex according to step 0..3 */
        if (step === 0) {
          /* Crossing bilayer */
          svg1.appendChild(sv("polygon", { points: "38,118 52,110 66,118 66,134 52,142 38,134", fill: "var(--theme-b)", stroke: "var(--ink)", "stroke-width": "1.3" }));
          svg1.appendChild(sv("line", { x1: 68, y1: 126, x2: 122, y2: 126, stroke: "var(--theme-b)", "stroke-width": "2.6" }));
          svg1.appendChild(sv("polygon", { points: "120,121 130,126 120,131", fill: "var(--theme-b)" }));
          svg1.appendChild(sv("rect", { x: 152, y: 112, width: 38, height: 28, rx: 6, fill: "var(--ahl-soft)", stroke: "var(--ahl)", "stroke-width": "1.8" }));
          svg1.appendChild(sv("text", { x: 42, y: 162, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--theme-b)", text: t(T.svgOesMol) }));
        } else if (step === 1) {
          /* Bound to intracellular receptor in cytoplasm */
          svg1.appendChild(sv("rect", { x: 144, y: 110, width: 44, height: 32, rx: 7, fill: "var(--ahl)", stroke: "var(--ink)", "stroke-width": "1.5" }));
          svg1.appendChild(sv("polygon", { points: "148,120 158,114 168,120 168,132 158,138 148,132", fill: "var(--theme-b)", stroke: "var(--surface)", "stroke-width": "1.2" }));
          svg1.appendChild(sv("text", { x: 166, y: 162, "text-anchor": "middle", "font-size": "12", "font-weight": "700", text: t(T.svgRecMol) }));
        } else if (step === 2) {
          /* Entering nuclear pore & binding DNA */
          svg1.appendChild(sv("line", { x1: 190, y1: 128, x2: 264, y2: 128, stroke: "var(--ahl)", "stroke-width": "2.4", "stroke-dasharray": "4 3" }));
          svg1.appendChild(sv("rect", { x: 274, y: 132, width: 44, height: 32, rx: 7, fill: "var(--ahl)", stroke: "var(--ink)", "stroke-width": "1.5" }));
          svg1.appendChild(sv("polygon", { points: "278,142 288,136 298,142 298,154 288,160 278,154", fill: "var(--theme-b)", stroke: "var(--surface)", "stroke-width": "1.2" }));
        } else {
          /* Bound + RNA pol transcribing mRNA */
          svg1.appendChild(sv("rect", { x: 266, y: 132, width: 42, height: 30, rx: 7, fill: "var(--ahl)", stroke: "var(--ink)", "stroke-width": "1.4" }));
          svg1.appendChild(sv("polygon", { points: "270,141 280,136 290,141 290,152 280,157 270,152", fill: "var(--theme-b)", stroke: "var(--surface)", "stroke-width": "1.1" }));
          svg1.appendChild(sv("ellipse", { cx: 336, cy: 146, rx: 24, ry: 15, fill: "var(--accent)", stroke: "var(--ink)", "stroke-width": "1.4" }));
          svg1.appendChild(sv("text", { x: 336, y: 150, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--on-accent)", text: "RNA pol" }));
          svg1.appendChild(sv("path", { d: "M340,128 Q354,98 378,86", fill: "none", stroke: "var(--ahl)", "stroke-width": "3.2", "stroke-linecap": "round" }));
          svg1.appendChild(sv("text", { x: 356, y: 78, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--ahl)", text: "mRNA ↑" }));
        }
      }

      leg1.innerHTML =
        '<li><i class="ge-sw" style="background:var(--theme-b);border-color:var(--theme-b)"></i>' + esc(t(T.svgOesMol)) + '</li>' +
        '<li><i class="ge-sw" style="background:var(--ahl);border-color:var(--ahl)"></i>' + esc(t(T.svgRecMol)) + '</li>' +
        '<li><i class="ge-sw" style="background:var(--accent);border-color:var(--accent)"></i>' + esc(t(T.svgRnaPol)) + '</li>';
    }

    function renderImprintingSvg() {
      svg1.innerHTML = "";
      var isLiger = s1.hybrid === "liger";
      var age = s1.twinAge;
      var epiDiff = Math.round(2 + (age / 60) * 66);

      /* Left Panel: Liger vs Tigon Genomic Imprinting (x: 6..240) */
      svg1.appendChild(sv("rect", { x: 6, y: 8, width: 234, height: 244, rx: 4, fill: "var(--surface-2)", "fill-opacity": "0.5", stroke: "var(--line-strong)" }));
      svg1.appendChild(sv("text", { x: 123, y: 27, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: t(T.svgImpTitle) }));

      /* Gamete boxes */
      svg1.appendChild(sv("rect", { x: 16, y: 38, width: 98, height: 42, rx: 4, fill: "var(--theme-a-soft)", stroke: "var(--theme-a)" }));
      svg1.appendChild(sv("text", { x: 65, y: 55, "text-anchor": "middle", "font-size": "12", "font-weight": "700", text: t(isLiger ? T.svgLionM : T.svgTigerM) }));
      svg1.appendChild(sv("text", { x: 65, y: 72, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--theme-a)", text: t(isLiger ? T.svgGrOn : T.svgGrMod) }));

      svg1.appendChild(sv("rect", { x: 132, y: 38, width: 98, height: 42, rx: 4, fill: "var(--theme-b-soft)", stroke: "var(--theme-b)" }));
      svg1.appendChild(sv("text", { x: 181, y: 55, "text-anchor": "middle", "font-size": "12", "font-weight": "700", text: t(isLiger ? T.svgTigerF : T.svgLionF) }));
      svg1.appendChild(sv("text", { x: 181, y: 72, "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", style: "fill:var(--theme-b)", text: t(isLiger ? T.svgBrkOff : T.svgBrkOn) }));

      /* Identical nuclear genes pill */
      svg1.appendChild(sv("rect", { x: 26, y: 92, width: 194, height: 24, rx: 3, fill: "var(--surface)", stroke: "var(--ink-2)" }));
      svg1.appendChild(sv("text", { x: 123, y: 108, "text-anchor": "middle", "font-size": "12", "font-weight": "700", text: t(T.svgSameDna) + " (2n = 38)" }));

      /* Size comparison bar */
      var barW = isLiger ? 186 : 82;
      svg1.appendChild(sv("rect", { x: 24, y: 136, width: 198, height: 34, rx: 4, fill: "var(--surface)", stroke: "var(--line)" }));
      svg1.appendChild(sv("rect", { x: 24, y: 136, width: barW, height: 34, rx: 4, fill: isLiger ? "var(--theme-d)" : "var(--accent)", "fill-opacity": "0.85" }));
      svg1.appendChild(sv("text", { x: 123, y: 190, "text-anchor": "middle", "font-size": "13", "font-weight": "800", text: t(isLiger ? T.svgLigerSize : T.svgTigonSize) }));

      /* Parent-of-origin tag diagram */
      svg1.appendChild(sv("text", { x: 123, y: 214, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--ink-2)", text: isLiger ? "♂ (+) > ♀ (−)" : "♀ (−) > ♂ (+)" }));
      svg1.appendChild(sv("text", { x: 123, y: 234, "text-anchor": "middle", "font-size": "11.5", style: "fill:var(--muted)", text: t(T.svgMarksSurv) }));

      /* Right Panel: Monozygotic Twin Studies (x: 248..394) */
      svg1.appendChild(sv("rect", { x: 248, y: 8, width: 146, height: 244, rx: 4, fill: "var(--surface)", stroke: "var(--line-strong)" }));
      svg1.appendChild(sv("text", { x: 321, y: 27, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: t(T.svgTwinTitle) }));

      /* Two twin circles */
      svg1.appendChild(sv("circle", { cx: 290, cy: 76, r: 22, fill: "var(--theme-c-soft)", stroke: "var(--theme-c)", "stroke-width": "2" }));
      svg1.appendChild(sv("text", { x: 290, y: 81, "text-anchor": "middle", "font-size": "13", "font-weight": "800", text: "A" }));
      svg1.appendChild(sv("circle", { cx: 352, cy: 76, r: 22, fill: age > 20 ? "var(--warn-soft)" : "var(--theme-c-soft)", stroke: age > 20 ? "var(--warn)" : "var(--theme-c)", "stroke-width": "2" }));
      svg1.appendChild(sv("text", { x: 352, y: 81, "text-anchor": "middle", "font-size": "13", "font-weight": "800", text: "B" }));

      /* Gauge 1: Genome match (100% constant) */
      svg1.appendChild(sv("text", { x: 260, y: 124, "font-size": "12", "font-weight": "700", text: t(T.svgDnaMatch) }));
      svg1.appendChild(sv("rect", { x: 260, y: 130, width: 122, height: 14, rx: 3, fill: "var(--surface-2)", stroke: "var(--line)" }));
      svg1.appendChild(sv("rect", { x: 260, y: 130, width: 122, height: 14, rx: 3, fill: "var(--good)" }));

      /* Gauge 2: Epigenome divergence */
      svg1.appendChild(sv("text", { x: 260, y: 168, "font-size": "12", "font-weight": "700", text: t(T.svgEpiDiff) + " " + epiDiff + "%" }));
      svg1.appendChild(sv("rect", { x: 260, y: 174, width: 122, height: 14, rx: 3, fill: "var(--surface-2)", stroke: "var(--line)" }));
      svg1.appendChild(sv("rect", { x: 260, y: 174, width: Math.round(122 * epiDiff / 100), height: 14, rx: 3, fill: "var(--ahl)" }));

      svg1.appendChild(sv("text", { x: 321, y: 214, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700", text: age + " " + t(T.yrsUnit) }));
      svg1.appendChild(sv("text", { x: 321, y: 234, "text-anchor": "middle", "font-size": "11.5", style: "fill:var(--muted)", text: t(T.svgEnvEpi) }));

      leg1.innerHTML =
        '<li><i class="ge-sw" style="background:var(--good);border-color:var(--good)"></i>' + esc(t(T.svgDnaMatch)) + '</li>' +
        '<li><i class="ge-sw" style="background:var(--ahl);border-color:var(--ahl)"></i>' + esc(t(T.svgEpiDiff)) + '</li>';
    }

    function renderTab1() {
      btnLacMode.setAttribute("aria-pressed", s1.mode === "lac" ? "true" : "false");
      btnOesMode.setAttribute("aria-pressed", s1.mode === "oestradiol" ? "true" : "false");
      btnImpMode.setAttribute("aria-pressed", s1.mode === "imprinting" ? "true" : "false");

      lacCtrl.hidden = s1.mode !== "lac";
      oesCtrl.hidden = s1.mode !== "oestradiol";
      impCtrl.hidden = s1.mode !== "imprinting";

      if (s1.mode === "lac") {
        btnLacAbs.setAttribute("aria-pressed", !s1.lactose ? "true" : "false");
        btnLacPres.setAttribute("aria-pressed", s1.lactose ? "true" : "false");
        renderLacSvg();
        msg1.className = s1.lactose ? "ge-card ge-card--good" : "ge-card ge-card--bad";
        msg1.innerHTML = "<p>" + t(s1.lactose ? T.lacMsgOn : T.lacMsgOff) + "</p>";
      } else if (s1.mode === "oestradiol") {
        btnOesAbs.setAttribute("aria-pressed", !s1.oesPresent ? "true" : "false");
        btnOesPres.setAttribute("aria-pressed", s1.oesPresent ? "true" : "false");
        oesPills.forEach(function (b, idx) {
          b.disabled = !s1.oesPresent;
          if (s1.oesPresent && idx === s1.oesStep) b.setAttribute("aria-current", "step");
          else b.removeAttribute("aria-current");
        });
        btnOesPrev.disabled = !s1.oesPresent;
        btnOesNext.disabled = !s1.oesPresent;

        renderOestradiolSvg();
        msg1.className = s1.oesPresent ? "ge-card ge-card--ahl" : "ge-card ge-card--bad";
        msg1.innerHTML = "<p>" + t(s1.oesPresent ? T.oesMsgList[s1.oesStep] : T.oesMsgOff) + "</p>";
      } else {
        btnLiger.setAttribute("aria-pressed", s1.hybrid === "liger" ? "true" : "false");
        btnTigon.setAttribute("aria-pressed", s1.hybrid === "tigon" ? "true" : "false");
        slTwin.value = String(s1.twinAge);
        slTwinOut.textContent = s1.twinAge + " " + t(T.yrsUnit);
        var epiDiff = Math.round(2 + (s1.twinAge / 60) * 66);

        renderImprintingSvg();
        msg1.className = "ge-card";
        msg1.innerHTML = "<p>" + fmt(t(s1.hybrid === "liger" ? T.impMsgLiger : T.impMsgTigon), { div: epiDiff, age: s1.twinAge }) + "</p>";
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

    on(btnSwMode, "click", function () { s0.mode = "switches"; renderTab0(); });
    on(btnEpiMode, "click", function () { s0.mode = "epigenetics"; renderTab0(); });
    on(chkAct, "change", function () { s0.activator = chkAct.checked; renderTab0(); });
    on(chkRep, "change", function () { s0.repressor = chkRep.checked; renderTab0(); });
    on(slPoly, "input", function () { s0.polyA = clamp(parseInt(slPoly.value, 10) || 140, 20, 240); renderTab0(); });

    on(chkMeth, "change", function () { s0.methylated = chkMeth.checked; renderTab0(); });
    on(chkAcet, "change", function () { s0.acetylated = chkAcet.checked; renderTab0(); });
    on(chkPoll, "change", function () {
      s0.pollution = chkPoll.checked;
      if (s0.pollution) s0.methylated = true;
      renderTab0();
    });

    on(btnLacMode, "click", function () { s1.mode = "lac"; renderTab1(); });
    on(btnOesMode, "click", function () { s1.mode = "oestradiol"; renderTab1(); });
    on(btnImpMode, "click", function () { s1.mode = "imprinting"; renderTab1(); });

    on(btnLacAbs, "click", function () { s1.lactose = false; renderTab1(); });
    on(btnLacPres, "click", function () { s1.lactose = true; renderTab1(); });

    on(btnOesAbs, "click", function () { s1.oesPresent = false; renderTab1(); });
    on(btnOesPres, "click", function () { s1.oesPresent = true; renderTab1(); });
    on(btnOesPrev, "click", function () { s1.oesStep = (s1.oesStep + 3) % 4; renderTab1(); });
    on(btnOesNext, "click", function () { s1.oesStep = (s1.oesStep + 1) % 4; renderTab1(); });

    on(btnLiger, "click", function () { s1.hybrid = "liger"; renderTab1(); });
    on(btnTigon, "click", function () { s1.hybrid = "tigon"; renderTab1(); });
    on(slTwin, "input", function () { s1.twinAge = clamp(parseInt(slTwin.value, 10) || 0, 0, 60); renderTab1(); });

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

  IB.registerWidget("gene-expression", {
    title: L("Gene expression & epigenetics (AHL)", "遺伝子発現とエピジェネティクス (AHL)", "基因表現與表觀遺傳 (AHL)", "유전자 발현과 후성유전 (AHL)"),
    mount: mount
  });
})();
