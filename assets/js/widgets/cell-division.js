/* Widget: cell-division — IB Biology D2.1 (Cell and nuclear division).
   Tab 0 (SL, D2.1.2-D2.1.11):
     (a) Mitosis stepper (Interphase S -> Prophase -> Metaphase -> Anaphase -> Telophase -> Cytokinesis
         with Animal cleavage furrow vs Plant cell plate + Equal vs Yeast budding vs Human oogenesis)
     (b) Meiosis I & II stepper (2n=4 -> n=2 reduction division, chromatid separation,
         Crossing over in Prophase I toggle + independent Random orientation flips giving 2^n combinations)
     (c) Nondisjunction (Normal vs Anaphase I vs Anaphase II -> n+1 / n-1 gametes -> Trisomy 21 / Down syndrome)
   Tab 1 (AHL, D2.1.12-D2.1.17):
     (a) Cell cycle Cyclin D/E/A/B curves, G1/G2/M checkpoints, G0 exit & oncogene / tumour-suppressor mutations
     (b) Interactive Mitotic Index Lab (Onion root tip, Normal tissue, Malignant tumour presets + cell inspector) */
(function () {
  "use strict";

  var L = function (en, ja, zh, ko) { return { en: en, ja: ja, zh: zh, ko: ko }; };
  var CSS_ID = "w-cell-division-css";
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
    ".w-cell-division{color:var(--ink);font-size:.93rem;line-height:1.45;max-width:100%;overflow-x:clip}",
    ".w-cell-division,.w-cell-division *{box-sizing:border-box}",
    ".w-cell-division [hidden]{display:none!important}",
    ".w-cell-division .wl-tabs button{min-height:40px;display:inline-flex;align-items:center;gap:.35rem}",
    ".w-cell-division .cd-ahl{display:inline-block;font-size:.68rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase;padding:.08rem .35rem;border-radius:var(--radius);border:1px solid var(--ahl);background:var(--ahl-soft);color:var(--ahl);line-height:1.25}",
    ".w-cell-division .wl-stage{display:grid;gap:.35rem;align-content:start}",
    ".w-cell-division .wl-stage svg{display:block;width:100%;height:auto;max-height:var(--stage-max)}",
    ".w-cell-division .wl-stage svg text{fill:var(--ink);font-family:var(--font-body)}",
    ".w-cell-division .cd-halo{paint-order:stroke;stroke:var(--surface);stroke-width:3px;stroke-linejoin:round}",
    ".w-cell-division .cd-btn-row{display:flex;flex-wrap:wrap;gap:.35rem}",
    ".w-cell-division .cd-btn{font:inherit;font-size:.84rem;font-weight:700;min-height:40px;min-width:40px;padding:.35rem .65rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;line-height:1.2;flex:1 1 auto;text-align:center;display:inline-flex;align-items:center;justify-content:center;gap:.3rem}",
    ".w-cell-division .cd-btn:hover:not(:disabled){background:var(--surface-2);border-color:var(--ink)}",
    ".w-cell-division .cd-btn[aria-pressed='true']{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-cell-division .cd-btn--warn[aria-pressed='true']{background:var(--bad);border-color:var(--bad);color:var(--on-accent)}",
    ".w-cell-division .cd-btn--ahl[aria-pressed='true']{background:var(--ahl);border-color:var(--ahl);color:var(--ahl-ink)}",
    ".w-cell-division .cd-btn:disabled{opacity:.45;cursor:not-allowed}",
    ".w-cell-division .cd-btn:focus-visible,.w-cell-division input:focus-visible,.w-cell-division summary:focus-visible,.w-cell-division .wl-tabs button:focus-visible,.w-cell-division .cd-cell-hit:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
    ".w-cell-division .cd-step-strip{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:.25rem}",
    ".w-cell-division .cd-step-pill{font:inherit;font-size:.78rem;font-weight:700;min-height:40px;padding:.2rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink-2);cursor:pointer;text-align:center}",
    ".w-cell-division .cd-step-pill[aria-current='step']{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-cell-division .cd-step-pill:hover{border-color:var(--ink)}",
    ".w-cell-division .cd-ctrl-box{background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);padding:.45rem .6rem;display:grid;gap:.35rem}",
    ".w-cell-division .cd-ctrl-lbl{font-size:.78rem;font-weight:700;color:var(--ink-2);display:flex;justify-content:space-between;gap:.4rem}",
    ".w-cell-division .cd-slider{display:grid;grid-template-columns:1fr auto;gap:.15rem .5rem;align-items:center;font-size:.86rem;font-weight:700}",
    ".w-cell-division .cd-slider output{font-variant-numeric:tabular-nums;color:var(--accent-ink)}",
    ".w-cell-division .cd-slider input[type='range']{grid-column:1/-1;width:100%;min-height:40px;margin:0;accent-color:var(--accent);cursor:pointer}",
    ".w-cell-division .cd-chk{display:flex;align-items:center;gap:.45rem;min-height:40px;padding:.25rem .55rem;border:1.5px solid var(--line-strong);border-radius:var(--radius);background:var(--surface);font-size:.84rem;font-weight:600;cursor:pointer}",
    ".w-cell-division .cd-chk input{width:1.15rem;height:1.15rem;margin:0;accent-color:var(--accent);flex:none}",
    ".w-cell-division .cd-card{background:var(--surface-2);border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:var(--radius);padding:.45rem .65rem;font-size:.87rem;line-height:1.45}",
    ".w-cell-division .cd-card--good{background:var(--good-soft);border-color:var(--good);border-left-color:var(--good)}",
    ".w-cell-division .cd-card--warn{background:var(--warn-soft);border-color:var(--warn);border-left-color:var(--warn)}",
    ".w-cell-division .cd-card--bad{background:var(--bad-soft);border-color:var(--bad);border-left-color:var(--bad)}",
    ".w-cell-division .cd-card--ahl{background:var(--ahl-soft);border-color:var(--ahl);border-left-color:var(--ahl)}",
    ".w-cell-division .cd-card p{margin:0}",
    ".w-cell-division .cd-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.35rem;text-align:center}",
    ".w-cell-division .cd-stat{background:var(--surface);border:1.5px solid var(--line-strong);border-radius:var(--radius);padding:.3rem .35rem}",
    ".w-cell-division .cd-stat small{display:block;font-size:.72rem;color:var(--muted);line-height:1.15}",
    ".w-cell-division .cd-stat b{display:block;font-size:.96rem;font-variant-numeric:tabular-nums;color:var(--ink)}",
    ".w-cell-division .cd-tally{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:.25rem;text-align:center;font-size:.76rem}",
    ".w-cell-division .cd-tally div{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:.22rem .15rem}",
    ".w-cell-division .cd-tally b{display:block;font-size:.92rem;font-variant-numeric:tabular-nums}",
    ".w-cell-division .cd-cell-hit{cursor:pointer}",
    ".w-cell-division .cd-cell-hit:hover rect,.w-cell-division .cd-cell-hit:hover circle{stroke:var(--accent);stroke-width:2.2}",
    ".w-cell-division .cd-sw{display:inline-block;width:.75rem;height:.75rem;border-radius:2px;border:1.5px solid var(--ink-2);flex:none}",
    ".w-cell-division .cd-sw--line{height:0;width:1.1rem;border:0;border-top:3px solid var(--ink);border-radius:0}",
    ".w-cell-division details{font-size:.86rem}",
    ".w-cell-division details p{font-size:.84rem;line-height:1.45}",
    ".w-cell-division .wl-exam{font-size:.85rem}",
    "@media (max-width:420px){.w-cell-division .cd-btn{font-size:.79rem;padding:.3rem .45rem}.w-cell-division .cd-step-pill{font-size:.74rem}}",
    "@media (prefers-reduced-motion:reduce){.w-cell-division *{transition:none!important;animation:none!important}}"
  ].join("\n");

  var T = {
    tabsAria: L("Cell division views", "細胞分裂の表示モード", "細胞分裂檢視模式", "세포 분열 보기 모드"),
    tab0: L("Mitosis, Meiosis & Nondisjunction (SL)", "体細胞分裂・減数分裂と不分離 (SL)", "有絲、減數分裂與不分離 (SL)", "체세포·감수 분열과 비분리 (SL)"),
    tab1: L("Cyclins & Mitotic Index (AHL)", "サイクリンと分裂指数 (AHL)", "週期蛋白與分裂指數 (AHL)", "사이클린과 유사분열 지수 (AHL)"),
    examBadge: L("Exam", "試験", "考試", "시험"),
    more: L("More detail", "くわしく", "更多資料", "자세히"),
    play: L("Play", "再生", "播放", "재생"),
    pause: L("Pause", "一時停止", "暫停", "일시 정지"),
    prev: L("Prev", "前へ", "上一步", "이전"),
    next: L("Next", "次へ", "下一步", "다음"),

    /* Tab 0 modes */
    modeMit: L("Mitosis", "体細胞分裂 (mitosis)", "有絲分裂 (mitosis)", "체세포 분열 (mitosis)"),
    modeMei: L("Meiosis I & II", "減数分裂 I & II", "減數分裂 I 與 II", "감수 분열 I & II"),
    modeNon: L("Nondisjunction", "染色体不分離", "染色體不分離", "염색체 비분리"),

    /* Mitosis */
    mitPhases: [
      L("Interphase (S)", "間期 (S期)", "間期 (S 期)", "간기 (S기)"),
      L("Prophase", "前期 (prophase)", "前期 (prophase)", "전기 (prophase)"),
      L("Metaphase", "中期 (metaphase)", "中期 (metaphase)", "중기 (metaphase)"),
      L("Anaphase", "後期 (anaphase)", "後期 (anaphase)", "후기 (anaphase)"),
      L("Telophase", "終期 (telophase)", "末期 (telophase)", "말기 (telophase)"),
      L("Cytokinesis", "細胞質分裂 (cytokinesis)", "細胞質分裂 (cytokinesis)", "세포질 분열 (cytokinesis)")
    ],
    mitShort: ["S", "P", "M", "A", "T", "C"],
    cellKindLbl: L("Cell type & cytokinesis", "細胞の種類と細胞質分裂", "細胞類型與胞質分裂", "세포 유형 및 세포질 분열"),
    animalBtn: L("Animal (cleavage furrow)", "動物（くびれ / cleavage furrow）", "動物（分裂溝 cleavage furrow）", "동물(분열구 cleavage furrow)"),
    plantBtn: L("Plant (cell plate)", "植物（細胞板 / cell plate）", "植物（細胞板 cell plate）", "식물(세포판 cell plate)"),
    symLbl: L("Cytoplasmic distribution", "細胞質の分配", "細胞質分配", "세포질 분배"),
    symEqual: L("Equal", "均等分裂", "均等分裂", "균등 분열"),
    symYeast: L("Yeast budding", "酵母の出芽", "酵母出芽", "효모 출아"),
    symOog: L("Oogenesis", "卵形成 (oogenesis)", "卵子發生 (oogenesis)", "난자 형성 (oogenesis)"),

    mitDesc: [
      L("<strong>Interphase (S phase):</strong> DNA replicates into identical sister chromatids joined at centromeres by cohesin rings. Organelles (mitochondria/plastids) also replicate.",
        "<strong>間期 (S期)：</strong>DNAが複製され、同一の姉妹染色分体 (sister chromatids) が動原体でコヒーシン環により結合されます。細胞小器官も複製されます。",
        "<strong>間期 (S 期)：</strong>DNA 複製形成相同的姊妹染色單體 (sister chromatids)，在著絲粒處由黏連蛋白環扣合；細胞器亦進行複製。",
        "<strong>간기(S기):</strong> DNA가 복제되어 동일한 자매 염색분체(sister chromatids)가 동원체에서 코헤신 고리로 연결된다. 세포 소기관도 복제된다."),
      L("<strong>Prophase:</strong> Chromosomes supercoil around histones and condense; the nuclear envelope breaks down and spindle microtubules grow from poles.",
        "<strong>前期 (prophase)：</strong>染色体がヒストン周囲に超らせん凝縮し、核膜が崩壊して極から紡錘糸（微小管）が伸びます。",
        "<strong>前期 (prophase)：</strong>染色體圍繞組蛋白超螺旋凝縮，核膜瓦解，紡錘絲微管從兩極伸出。",
        "<strong>전기(prophase):</strong> 염색체가 히스톤 주위로 초나선 응축하고, 핵막이 소실되며 방추사 미세소관이 양극에서 형성된다."),
      L("<strong>Metaphase:</strong> Replicated chromosomes line up singly at the equator; kinetochore microtubules attach each sister chromatid to opposite poles.",
        "<strong>中期 (metaphase)：</strong>複製された染色体が赤道面に1列に並び、動原体微小管が各姉妹染色分体を両極に連結します。",
        "<strong>中期 (metaphase)：</strong>複製後的染色體單行排列於赤道板；著絲粒微管把各姊妹染色單體連向相反兩極。",
        "<strong>중기(metaphase):</strong> 복제된 염색체가 적도면에 일렬로 배열하고, 방추사 미세소관이 각 자매 염색분체를 양극에 연결한다."),
      L("<strong>Anaphase:</strong> Cohesin rings break; sister chromatids separate and are pulled as individual chromosomes to opposite poles (4 per pole).",
        "<strong>後期 (anaphase)：</strong>コヒーシン環が切れ、姉妹染色分体が分離してそれぞれ独立した染色体として両極へ引かれます（各極4本）。",
        "<strong>後期 (anaphase)：</strong>黏連蛋白環切斷，姊妹染色單體分開成為獨立染色體被拉向兩極（每極 4 條）。",
        "<strong>후기(anaphase):</strong> 코헤신 고리가 끊어져 자매 염색분체가 분리되어 독립된 염색체로 양극으로 끌려간다(각 극 4개)."),
      L("<strong>Telophase:</strong> Two identical diploid (2n = 4) nuclei reform around separated chromosomes; chromosomes decondense and spindle breaks down.",
        "<strong>終期 (telophase)：</strong>分離した染色体の周囲に2つの同一の二倍体 (2n = 4) 核膜が再形成され、染色体がほどけて紡錘体が解体します。",
        "<strong>末期 (telophase)：</strong>核膜在分開的染色體周圍重新形成兩個相同的二倍體 (2n = 4) 細胞核，染色體解旋且紡錘體瓦解。",
        "<strong>말기(telophase):</strong> 분리된 염색체 주위에 두 개의 동일한 이배체(2n = 4) 핵막이 재형성되고 염색체가 풀리며 방추사가 해체된다.")
    ],
    mitCytoAnimal: L("<strong>Cytokinesis (Animal):</strong> An actin–myosin contractile ring pinches the plasma membrane inward as a <strong>cleavage furrow</strong>, dividing cytoplasm equally so each daughter cell inherits mitochondria.",
      "<strong>細胞質分裂（動物）：</strong>アクチンとミオシンの収縮環が細胞膜を内側へくびれさせ（<strong>分裂溝 cleavage furrow</strong>）、ミトコンドリアを含む細胞質を均等に分けます。",
      "<strong>細胞質分裂（動物）：</strong>肌動蛋白與肌球蛋白收縮環向內縊縮形成<strong>分裂溝 (cleavage furrow)</strong>，均等分配細胞質與線粒體。",
      "<strong>세포질 분열(동물):</strong> 액틴–마이오신 수축 고리가 세포막을 안쪽으로 조여 <strong>분열구(cleavage furrow)</strong>를 만들고 세포질과 미토콘드리아를 균등 분배한다."),
    mitCytoPlant: L("<strong>Cytokinesis (Plant):</strong> Golgi vesicles gather at the equator and fuse into a <strong>cell plate</strong>, forming a new cellulose cell wall between two diploid (2n = 4) daughter cells with mitochondria and plastids.",
      "<strong>細胞質分裂（植物）：</strong>ゴルジ体由来の小胞が赤道面に融合して<strong>細胞板 (cell plate)</strong> をつくり、ミトコンドリアと色素体を含む2つの娘細胞を隔てる細胞壁を形成します。",
      "<strong>細胞質分裂（植物）：</strong>高爾基體囊泡在赤道板融合形成<strong>細胞板 (cell plate)</strong> 及新纖維素細胞壁，兩個子細胞均獲線粒體和質體。",
      "<strong>세포질 분열(식물):</strong> 골지체 소포가 적도면에 모여 융합해 <strong>세포판(cell plate)</strong>과 새 세포벽을 형성하며 미토콘드리아와 색소체를 분배한다."),
    mitCytoYeast: L("<strong>Unequal cytokinesis (Yeast budding):</strong> A small bud pinches off the parent cell, receiving one mitotic nucleus and at least one mitochondrion despite asymmetric cytoplasm.",
      "<strong>不均等細胞質分裂（酵母の出芽）：</strong>親細胞から小さな芽が出芽し、細胞質量は不均等でも核1つと少なくとも1つのミトコンドリアを受け継ぎます。",
      "<strong>不均等細胞質分裂（酵母出芽）：</strong>親細胞長出較小芽體；雖然細胞質分配不均，芽體仍獲得一個有絲分裂核及至少一個線粒體。",
      "<strong>불균등 세포질 분열(효모 출아):</strong> 모세포에서 작은 눈이 싹트며 떨어져 나가는데, 세포질은 불균등해도 핵 1개와 미토콘드리아 최소 1개를 물려받는다."),
    mitCytoOog: L("<strong>Unequal cytokinesis (Human oogenesis — meiosis):</strong> One large ovum / secondary oocyte retains nearly all cytoplasm, mitochondria and yolk reserves while tiny <strong>polar bodies</strong> receive haploid nuclei.",
      "<strong>不均等細胞質分裂（ヒトの卵形成・減数分裂）：</strong>1つの大きな卵子／二次卵母細胞がほぼすべての細胞質とミトコンドリアを保持し、小さな<strong>極体 (polar body)</strong> へは半数体核だけが渡されます。",
      "<strong>不均等細胞質分裂（人類卵子發生·減數分裂）：</strong>一個巨大卵子／次級卵母細胞保留絕大部分細胞質與線粒體，微小<strong>極體 (polar body)</strong> 只分得單倍體細胞核。",
      "<strong>불균등 세포질 분열(인간 난자 형성·감수 분열):</strong> 거대한 난자/2차 난모세포 하나가 대부분의 세포질과 미토콘드리아를 차지하고 작은 <strong>극체(polar body)</strong>는 반수체 핵만 받는다."),

    mitDetail: L("Anucleate cells such as mature mammalian red blood cells and phloem sieve tube elements cannot undergo mitosis or meiosis. DNA supercoiling around histones prevents tangling and breakage during microtubule movement.",
      "成熟した哺乳類の赤血球や篩管要素など核をもたない細胞は分裂できません。ヒストン周囲へのDNAの凝縮は、微小管による移動中の絡まりや切断を防ぎます。",
      "成熟哺乳動物紅血球與韌皮部篩管分子等無核細胞不能進行分裂。DNA 繞組蛋白超螺旋凝縮可防止微管牽引時纏結或斷裂。",
      "성숙한 포유류 적혈구나 체관 요소 같은 무핵 세포는 분열할 수 없다. 히스톤 주위의 DNA 응축은 미세소관 이동 중 얽힘과 절단을 막는다."),

    /* Meiosis */
    meiPhases: [
      L("Interphase (S)", "間期 (S期)", "間期 (S 期)", "간기 (S기)"),
      L("Prophase I", "第一前期 (prophase I)", "減數前期 I", "감수 1분열 전기"),
      L("Metaphase I", "第一中期 (metaphase I)", "減數中期 I", "감수 1분열 중기"),
      L("Anaphase/Telophase I", "第一後期・終期", "減數後期／末期 I", "감수 1분열 후기/말기"),
      L("Metaphase/Anaphase II", "第二中期・後期", "減數中期／後期 II", "감수 2분열 중기/후기"),
      L("4 Gametes (n=2)", "4つの配偶子 (n=2)", "4 個配子 (n=2)", "4개 생식세포 (n=2)")
    ],
    meiShort: ["S", "P I", "M I", "A/T I", "M/A II", "n=2"],
    crossOverChk: L("Crossing over in Prophase I (chiasmata)", "第一前期の乗換え (crossing over)", "減數前期 I 互換 (crossing over)", "감수 1분열 전기 교차 (crossing over)"),
    flip1Btn: L("Flip Pair 1 at Metaphase I", "第1相同染色体対を反転", "翻轉第 1 對同源染色體", "1번 상동 염색체 쌍 뒤집기"),
    flip2Btn: L("Flip Pair 2 at Metaphase I", "第2相同染色体対を反転", "翻轉第 2 對同源染色體", "2번 상동 염색체 쌍 뒤집기"),
    meiDesc: [
      L("<strong>Interphase (S phase):</strong> Diploid parent (2n = 4) replicates each chromosome into two identical sister chromatids before Meiosis I begins.",
        "<strong>間期 (S期)：</strong>二倍体 (2n = 4) の細胞が減数第一分裂の前に各染色体を複製し、姉妹染色分体の対をつくります。",
        "<strong>間期 (S 期)：</strong>二倍體母細胞 (2n = 4) 在減數分裂 I 開始前把每條染色體複製為一對姊妹染色單體。",
        "<strong>간기(S기):</strong> 감수 1분열 시작 전 이배체 모세포(2n = 4)가 각 염색체를 두 개의 동일한 자매 염색분체로 복제한다."),
      L("<strong>Prophase I:</strong> Homologous chromosomes pair into <strong>bivalents</strong>. Crossing over between <strong>non-sister chromatids</strong> exchanges alleles, forming recombinant chromatids.",
        "<strong>第一前期 (prophase I)：</strong>相同染色体が対合して<strong>二価染色体 (bivalent)</strong> を形成します。<strong>非姉妹染色分体</strong>間の乗換えにより対立遺伝子の新しい組合せができます。",
        "<strong>減數前期 I：</strong>同源染色體配對形成<strong>二價體 (bivalent)</strong>；<strong>非姊妹染色單體</strong>互換片段，產生重組染色單體。",
        "<strong>감수 1분열 전기:</strong> 상동 염색체가 짝을 이루어 <strong>2가 염색체(bivalent)</strong>를 형성한다. <strong>비자매 염색분체</strong> 사이의 교차가 새로운 대립유전자 조합을 만든다."),
      L("<strong>Metaphase I:</strong> Bivalents align along the equator with <strong>random orientation</strong>. Each pair flips independently, giving 2ⁿ chromosome combinations (2² = 4 here; 2²³ ≈ 8.4 million in humans).",
        "<strong>第一中期 (metaphase I)：</strong>二価染色体が赤道面に<strong>無作為に配向 (random orientation)</strong> します。各対が独立に並び、2ⁿ 通りの組合せを生みます（ここでは 2² = 4、ヒトは 2²³）。",
        "<strong>減數中期 I：</strong>二價體在赤道板<strong>隨機排列 (random orientation)</strong>。每對獨立朝向兩極，產生 2ⁿ 種染色體組合（此處 2² = 4；人類為 2²³）。",
        "<strong>감수 1분열 중기:</strong> 2가 염색체가 적도면에 <strong>무작위 배열(random orientation)</strong>된다. 각 쌍이 독립적으로 배열해 2ⁿ가지 조합을 만든다(여기선 2² = 4, 인간은 2²³)."),
      L("<strong>Meiosis I (Reduction division):</strong> Homologous chromosomes separate in Anaphase I into two <strong>haploid (n = 2)</strong> cells. Sister chromatids remain joined at their centromeres.",
        "<strong>減数第一分裂（還元分裂）：</strong>第一後期で相同染色体が両極に分かれ、2つの<strong>半数体 (n = 2)</strong> 細胞になります。姉妹染色分体はまだ結合したままです。",
        "<strong>減數分裂 I（減半分裂）：</strong>減數後期 I 分離同源染色體，形成兩個<strong>單倍體 (n = 2)</strong> 細胞；姊妹染色單體仍連於著絲粒。",
        "<strong>감수 1분열(감수 분열):</strong> 감수 1분열 후기에 상동 염색체가 분리되어 두 개의 <strong>반수체(n = 2)</strong> 세포가 된다. 자매 염색분체는 아직 붙어 있다."),
      L("<strong>Meiosis II:</strong> Chromosomes align singly in Metaphase II and <strong>sister chromatids separate</strong> in Anaphase II (just like mitosis, but starting haploid n = 2).",
        "<strong>減数第二分裂：</strong>第二中期で染色体が1列に並び、第二後期で<strong>姉妹染色分体が分離</strong>します（半数体 n = 2 から始まる体細胞分裂に似ています）。",
        "<strong>減數分裂 II：</strong>染色體在減數中期 II 單行排列，並於減數後期 II 分離<strong>姊妹染色單體</strong>（從單倍體 n = 2 開始）。",
        "<strong>감수 2분열:</strong> 감수 2분열 중기에 염색체가 일렬로 배열하고 후기에 <strong>자매 염색분체가 분리</strong>된다(반수체 n = 2에서 시작)."),
      L("<strong>4 Haploid Gametes (n = 2):</strong> Cytokinesis yields 4 haploid cells. Toggle crossing over or flip Metaphase I bivalents to compare recombinant vs parental allele combinations.",
        "<strong>4つの半数体配偶子 (n = 2)：</strong>細胞質分裂により4個の半数体配偶子が完成します。乗換えや第一中期の反転を切り替えて遺伝的多様性を確認しましょう。",
        "<strong>4 個單倍體配子 (n = 2)：</strong>細胞質分裂產生 4 個單倍體配子。可切換互換或翻轉減數中期 I 方向以比較組合變化。",
        "<strong>4개의 반수체 생식세포(n = 2):</strong> 세포질 분열로 4개의 반수체 생식세포가 만들어진다. 교차와 중기 I 뒤집기를 전환해 조합 변화를 확인하시오.")
    ],
    bivalentLbl: L("Bivalent", "二価染色体", "二價體", "2가 염색체"),
    chiasmaLbl: L("Chiasma", "キアズマ", "交叉點", "교차점"),
    reductLbl: L("Reduction: 2n=4 → n=2", "還元分裂: 2n=4 → n=2", "減半: 2n=4 → n=2", "염색체 수 반감: 2n=4 → n=2"),
    combosStat: L("2ⁿ combinations", "2ⁿ 通り", "2ⁿ 種組合", "2ⁿ 조합"),
    uniqueStat: L("Distinct gametes", "異なる配偶子", "不同配子數", "서로 다른 생식세포"),
    crossStat: L("Crossing over", "乗換え", "互換", "교차"),
    onStr: L("ON", "あり", "開", "켜짐"),
    offStr: L("OFF", "なし", "關", "꺼짐"),

    /* Nondisjunction */
    nonNormBtn: L("Normal meiosis", "正常な減数分裂", "正常減數分裂", "정상 감수 분열"),
    nonA1Btn: L("Anaphase I nondisjunction", "第一後期で不分離", "減數後期 I 不分離", "감수 1분열 후기 비분리"),
    nonA2Btn: L("Anaphase II nondisjunction", "第二後期で不分離", "減數後期 II 不分離", "감수 2분열 후기 비분리"),
    fertChk: L("Show fertilisation (+ normal n gamete) → Trisomy 21", "受精後 (+ 正常 n 配子) → 21トリソミーを表示", "顯示受精結果 (+ 正常 n 配子) → 21-三體症", "수정 후(+ 정상 n 생식세포) → 21번 삼염색체증 보기"),
    nonSvgParent: L("Parent (2n)", "親細胞 (2n)", "親代 (2n)", "모세포 (2n)"),
    nonSvgM1: L("Meiosis I", "減数第一分裂", "減數分裂 I", "감수 1분열"),
    nonSvgM2: L("4 Gametes", "4個の配偶子", "4 個配子", "4개 생식세포"),
    nonSvgFert: L("+ n → Zygote", "+ n → 受精卵", "+ n → 受精卵", "+ n → 접합자"),
    nonFailLbl: L("FAIL", "不分離", "不分離", "비분리"),
    nonTrisomyLbl: L("Trisomy 21 (47)", "21トリソミー (47)", "21-三體 (47)", "21번 삼염색체 (47)"),
    nonMonoLbl: L("Monosomy (45)", "モノソミー (45)", "單體 (45)", "단염색체 (45)"),
    nonOkLbl: L("Diploid (46)", "正常二倍体 (46)", "正常二倍體 (46)", "정상 이배체 (46)"),

    nonDescNorm: L("<strong>Normal separation (Chr 21 pair):</strong> Homologues separate in Anaphase I and chromatids separate in Anaphase II → all 4 gametes are <strong>n (23)</strong> → normal diploid <strong>2n = 46</strong> zygotes.",
      "<strong>正常な分離（21番染色体対）：</strong>第一後期で相同染色体、第二後期で姉妹染色分体が正常に分かれ、4つすべてが <strong>n (23本)</strong> → 受精後 <strong>2n = 46本</strong>。",
      "<strong>正常分離（第 21 號染色體對）：</strong>減數後期 I 分離同源染色體，減數後期 II 分離姊妹染色單體 → 全數 4 個配子為 <strong>n (23)</strong> → 正常二倍體 <strong>2n = 46</strong>。",
      "<strong>정상 분리(21번 염색체 쌍):</strong> 감수 1분열 후기에 상동 염색체가, 2분열 후기에 자매 염색분체가 정상 분리되어 4개 모두 <strong>n (23개)</strong> → 수정 시 정상 이배체 <strong>2n = 46</strong>이 된다."),
    nonDescA1: L("<strong>Anaphase I nondisjunction:</strong> Homologous chromosome 21 pair fails to separate in Meiosis I → <strong>two n+1 gametes</strong> (24 chr) and <strong>two n−1 gametes</strong> (22 chr). Fertilising n+1 produces <strong>Trisomy 21 (47, Down syndrome)</strong>.",
      "<strong>第一後期の不分離 (nondisjunction)：</strong>第一分裂で21番相同染色体が分離せず、<strong>n+1 が2個</strong>（24本）と <strong>n−1 が2個</strong>（22本）生じます。n+1 の受精で<strong>21トリソミー（47本・ダウン症候群）</strong>になります。",
      "<strong>減數後期 I 不分離 (nondisjunction)：</strong>第 21 號同源染色體在減數分裂 I 未能分開 → 產生 <strong>2 個 n+1 配子</strong>（24 條）及 <strong>2 個 n−1 配子</strong>（22 條）。n+1 受精後成為 <strong>21-三體症（47 條，唐氏綜合症）</strong>。",
      "<strong>감수 1분열 후기 비분리(nondisjunction):</strong> 1분열에서 21번 상동 염색체가 분리되지 않아 <strong>n+1 생식세포 2개</strong>(24개)와 <strong>n−1 생식세포 2개</strong>(22개)가 생긴다. n+1이 수정되면 <strong>21번 삼염색체증(47개, 다운 증후군)</strong>이 된다."),
    nonDescA2: L("<strong>Anaphase II nondisjunction:</strong> Meiosis I is normal, then sister chromatids of chromosome 21 fail to separate in one cell during Anaphase II → <strong>one n+1</strong>, <strong>one n−1</strong>, and <strong>two normal n</strong> gametes.",
      "<strong>第二後期の不分離 (nondisjunction)：</strong>第一分裂は正常で、第二後期に姉妹染色分体が分離せず、<strong>n+1 が1個</strong>、<strong>n−1 が1個</strong>、<strong>正常 n が2個</strong>生じます。",
      "<strong>減數後期 II 不分離 (nondisjunction)：</strong>減數分裂 I 正常，但在減數後期 II 其中一個細胞的姊妹染色單體未能分開 → <strong>1 個 n+1</strong>、<strong>1 個 n−1</strong> 及 <strong>2 個正常 n 配子</strong>。",
      "<strong>감수 2분열 후기 비분리(nondisjunction):</strong> 1분열은 정상이나 2분열 후기에 한 세포에서 자매 염색분체가 분리되지 않아 <strong>n+1 1개</strong>, <strong>n−1 1개</strong>, <strong>정상 n 2개</strong>가 생긴다."),

    exam0: L(
      "Mitosis (PMAT) keeps 2n diploid continuity (cohesin splits in anaphase); animals form a cleavage furrow while plants fuse Golgi vesicles into a cell plate. Meiosis halves 2n → n in Meiosis I via crossing over & 2ⁿ random orientation; nondisjunction produces n+1 / n−1 gametes (trisomy 21 = Down syndrome).",
      "体細胞分裂は 2n を保ち、動物は分裂溝、植物は細胞板で細胞質分裂する。減数第一分裂が 2n→n の還元分裂で、乗換えと 2ⁿ の無作為配向が変異を生む。不分離は n+1 / n−1 配子（21トリソミー＝ダウン症候群）を起こす。",
      "有絲分裂維持 2n 遺傳連續性；動物形成分裂溝，植物以高爾基體囊泡建細胞板。減數分裂 I 透過同源染色體分離實現 2n → n 減數，並靠互換及 2ⁿ 隨機排列產生變異；不分離產生 n+1 / n−1 配子（21-三體即唐氏綜合症）。",
      "체세포 분열은 2n 연속성을 유지하며 동물은 분열구, 식물 은 세포판으로 세포질 분열한다. 감수 1분열이 2n → n 감수 분열이며 교차와 2ⁿ 무작위 배열이 변이를 만든다. 비분리는 n+1 / n−1 생식세포(21번 삼염색체증=다운 증후군)를 일으킨다."
    ),

    /* Tab 1 (AHL) modes */
    modeCyc: L("Cyclins & Checkpoints", "サイクリンと検査点", "週期蛋白與檢查點", "사이클린과 검사점"),
    modeMI: L("Mitotic Index Lab", "分裂指数ラボ (Mitotic Index)", "有絲分裂指數實驗", "유사분열 지수 실습"),
    phaseSliderLbl: L("Cell cycle progression", "細胞周期の進行", "細胞週期進度", "세포 주기 진행"),
    g0Btn: L("Enter G₀ (non-dividing)", "G₀期へ移行（休止）", "進入 G₀ 期（停止分裂）", "G₀기 진입(비분열)"),
    mutProtoChk: L("Proto-oncogene → Oncogene (stuck ON)", "がん原遺伝子 → がん遺伝子（活性化）", "原癌基因 → 癌基因（持續開啟）", "원종양 유전자 → 종양 유전자(상시 켜짐)"),
    mutTsChk: L("Tumour-suppressor gene loss (brake OFF)", "がん抑制遺伝子の機能喪失（ブレーキ解除）", "腫瘤抑制基因失活（煞車失效）", "종양 억제 유전자 소실(브레이크 해제)"),
    svgCycTitle: L("Cyclin concentrations & checkpoints", "サイクリン濃度変化とチェックポイント", "週期蛋白濃度曲線與檢查點", "사이클린 농도와 검사점"),
    svgCycleTitle: L("Cell cycle", "細胞周期", "細胞週期", "세포 주기"),
    chkG1: L("G₁ check", "G₁検査点", "G₁ 檢查點", "G₁ 검사점"),
    chkG2: L("G₂ check", "G₂検査点", "G₂ 檢查點", "G₂ 검사점"),
    chkM: L("M check", "M検査点", "M 檢查點", "M 검사점"),
    cycNormal: L("<strong>Controlled proliferation ({phase}):</strong> Cyclins D, E, A and B rise and fall to activate CDKs only when the G₁ (growth/DNA), G₂ (replication) and M (spindle attachment) checkpoints pass.",
      "<strong>制御された細胞周期 ({phase})：</strong>サイクリン D・E・A・B が増減して CDK を活性化し、G₁（成長・DNA）、G₂（複製完了）、M（紡錘糸結合）チェックポイントを通過したときだけ進行します。",
      "<strong>受控細胞週期 ({phase})：</strong>週期蛋白 D、E、A、B 依次升降以激活 CDK，只有通過 G₁（生長／DNA）、G₂（複製完成）及 M（紡錘絲附著）檢查點才可推進。",
      "<strong>조절되는 세포 주기({phase}):</strong> 사이클린 D, E, A, B가 오르내리며 CDK를 활성화하고, G₁(생장/DNA), G₂(복제 확인), M(방추사 부착) 검사점을 통과해야만 진행된다."),
    cycG0: L("<strong>G₀ phase (quiescent/differentiated):</strong> Cells exit the cycle (e.g. mature neurons, cardiac muscle). Cyclin levels stay basal; interphase prior to division is metabolically active, not resting.",
      "<strong>G₀期（静止・分化状態）：</strong>成熟ニューロンや心筋細胞などは細胞周期から離脱し、サイクリン濃度は低く保たれます（なお分裂前の間期自体は代謝が活発な成長期です）。",
      "<strong>G₀ 期（靜止／分化）：</strong>成熟神經元等細胞退出週期，週期蛋白維持極低（注意分裂前的間期絕非靜止，而是轉錄、翻譯與細胞器複製旺盛的生長期）。",
      "<strong>G₀기(정지/분화):</strong> 성숙한 뉴런 등은 세포 주기를 빠져나오며 사이클린 농도가 바닥에 머문다(분열 전 간기 자체는 대사가 활발한 생장기이다)."),
    cycOneMut: L("<strong>Single-hit mutation ({phase}):</strong> One mutation weakens checkpoint restraint, raising division rate slightly. Multiple accumulated mutations are usually needed for full cancer progression.",
      "<strong>単独変異 ({phase})：</strong>1つの遺伝子変異だけではチェックポイントの抑制が部分的に弱まる段階です。悪性腫瘍化には通常、複数の変異の蓄積が必要です。",
      "<strong>單一突變 ({phase})：</strong>單一突變只局部削弱檢查點煞車，通常須累積多個基因突變才會發展成惡性腫瘤。",
      "<strong>단일 돌연변이({phase}):</strong> 돌연변이 하나만으로는 검사점 억제가 부분적으로 약해질 뿐이며, 악성 암으로 진행하려면 보통 여러 돌연변이가 축적되어야 한다."),
    cycCancer: L("<strong>Uncontrolled proliferation (Oncogene + TSG loss):</strong> Checkpoints are bypassed → primary tumour forms. <strong>Benign</strong> tumours stay encapsulated; <strong>malignant</strong> tumours invade adjacent tissue and undergo <strong>metastasis</strong> to form <strong>secondary tumours</strong>.",
      "<strong>無制御な増殖（がん遺伝子＋がん抑制遺伝子欠損）：</strong>チェックポイントが機能せず原発腫瘍が形成されます。<strong>良性</strong>は局在しますが、<strong>悪性</strong>は周囲へ浸潤し<strong>転移 (metastasis)</strong> して<strong>続発性腫瘍</strong>をつくります。",
      "<strong>失控增殖（癌基因＋腫瘤抑制基因失活）：</strong>檢查點失效形成原發腫瘤。<strong>良性腫瘤</strong>局限不擴散；<strong>惡性腫瘤</strong>侵襲鄰近組織並經<strong>轉移 (metastasis)</strong> 形成<strong>繼發腫瘤</strong>。",
      "<strong>무제한 증식(종양 유전자 + 종양 억제 유전자 소실):</strong> 검사점이 무시되어 원발 종양이 형성된다. <strong>양성</strong>은 국소적이지만 <strong>악성</strong>은 주변 조직을 침범하고 <strong>전이(metastasis)</strong>되어 <strong>이차 종양</strong>을 만든다."),
    cycDetail: L("Interphase (G₁, S, G₂) is NOT a resting phase: transcription, translation, ATP synthesis and organelle replication occur continuously. Benign tumours divide slowly without invading; malignant tumours show high mitotic index and metastasis.",
      "間期 (G₁・S・G₂) は休止期ではなく、転写・翻訳・代謝・細胞小器官の複製が盛んに行われます。良性腫瘍は浸潤・転移せず、悪性腫瘍は高い分裂指数と転移能をもちます。",
      "間期（G₁、S、G₂）並非休息期，細胞持續進行轉錄、翻譯、代謝與細胞器複製。良性腫瘤不侵襲不轉移；惡性腫瘤具有高有絲分裂指數與轉移能力。",
      "간기(G₁, S, G₂)는 휴식기가 아니라 전사, 번역, 대사, 소기관 복제가 활발히 일어난다. 양성 종양은 침습·전이하지 않으며, 악성 종양은 높은 유사분열 지수와 전이 능력을 가진다."),

    /* Mitotic Index Lab */
    presetOnion: L("Onion root tip", "タマネギ根端", "洋蔥根尖分生區", "양파 뿌리끝(분열조직)"),
    presetNormal: L("Normal tissue", "正常組織生検", "正常組織活檢", "정상 조직 생검"),
    presetTumour: L("Malignant tumour", "悪性腫瘍生検", "惡性腫瘤活檢", "악성 종양 생검"),
    newFieldBtn: L("New field", "視野を更新", "重新取樣視野", "새 시야 보기"),
    miFormulaLbl: L("Mitotic Index", "分裂指数 (MI)", "有絲分裂指數 (MI)", "유사분열 지수 (MI)"),
    miInMitLbl: L("In mitosis", "分裂中", "處於分裂期", "분열 중 세포"),
    miInterLbl: L("Interphase", "間期", "間期", "간기"),
    miShortI: "I",
    miShortP: "P",
    miShortM: "M",
    miShortA: "A",
    miShortT: "T",
    phaseFull: {
      I: L("Interphase", "間期 (Interphase)", "間期 (Interphase)", "간기(Interphase)"),
      P: L("Prophase", "前期 (Prophase)", "前期 (Prophase)", "전기(Prophase)"),
      M: L("Metaphase", "中期 (Metaphase)", "中期 (Metaphase)", "중기(Metaphase)"),
      A: L("Anaphase", "後期 (Anaphase)", "後期 (Anaphase)", "후기(Anaphase)"),
      T: L("Telophase", "終期 (Telophase)", "末期 (Telophase)", "말기(Telophase)")
    },
    phaseCue: {
      I: L("Intact nuclear envelope, uncondensed chromatin (NOT in mitosis).", "核膜が明瞭で染色体は未凝縮（分裂期には含まない）。", "核膜完整、染色質未凝縮（不計入有絲分裂）。", "핵막이 온전하고 염색질이 풀려 있음(유사분열에 포함 안 됨)."),
      P: L("Condensed chromosomes visible; nuclear envelope breaking down.", "凝縮した染色体が現れ、核膜が崩壊中。", "染色體凝縮可見；核膜正在瓦解。", "응축된 염색체가 보이며 핵막이 소실 중임."),
      M: L("Chromosomes aligned cleanly along the cell equator.", "染色体が細胞の中央（赤道面）に整列。", "染色體整齊排列於細胞赤道板。", "염색체가 세포 적도면에 일렬로 배열함."),
      A: L("Sister chromatids separated and pulled toward opposite poles.", "姉妹染色分体が分離し両極へ移動中。", "姊妹染色單體分離並被拉向兩極。", "자매 염색분체가 분리되어 양극으로 이동 중임."),
      T: L("Two daughter nuclei reforming at opposite poles.", "両極に2つの娘核が再形成されつつある。", "兩極正在重新形成兩個子細胞核。", "양극에서 두 딸핵이 다시 형성되고 있음.")
    },
    miClickHint: L("Click any cell in the microscope field to inspect its phase.", "顕微鏡視野の細胞をクリックして分裂期を確認しましょう。", "點擊顯微鏡視野中的任何細胞以辨識其時期。", "현미경 시야의 세포를 클릭해 분열 단계를 확인하시오."),
    miDiagNormal: L("Low mitotic index ({mi}) — slow, regulated cell turnover typical of healthy tissue.", "低い分裂指数 ({mi}) — 正常組織に見られる緩やかで制御された細胞更新。", "低有絲分裂指數 ({mi}) — 正常健康組織典型的小量受控細胞更新。", "낮은 유사분열 지수({mi}) — 정상 조직의 완만하고 조절된 세포 교체."),
    miDiagOnion: L("Moderate-high mitotic index ({mi}) — active plant meristem zone driving root growth.", "やや高い分裂指数 ({mi}) — 根の伸長を担う植物分裂組織（メリステム）の活発な増殖。", "中高有絲分裂指數 ({mi}) — 驅動根系生長的活躍植物分生組織。", "중상 수준의 유사분열 지수({mi}) — 뿌리 생장을 이끄는 활발한 식물 분열 조직."),
    miDiagTumour: L("Elevated mitotic index ({mi}) — rapid uncontrolled proliferation used in cancer diagnosis/prognosis.", "高い分裂指数 ({mi}) — がんの診断・予後指標となる急速で無制御な細胞増殖。", "高有絲分裂指數 ({mi}) — 癌症診斷與預後中用於評估快速失控增殖的重要指標。", "높은 유사분열 지수({mi}) — 암 진단 및 예후 평가에 쓰이는 빠르고 무제한적인 증식."),
    svgChrCount: L("4 chromosomes (8 chromatids)", "4本の染色体（8本の染色分体）", "4 條染色體（8 條染色單體）", "염색체 4개 (염색분체 8개)"),
    svgCohesin: L("Cohesin cleaved · 4 + 4 chromatids", "コヒーシン切断 · 各極4本", "黏連蛋白切斷 · 各極 4 條", "코헤신 절단 · 각 극 4개"),
    svgYeastParent: L("Parent yeast cell", "親酵母細胞", "親代酵母細胞", "모 효모 세포"),
    svgYeastBud: L("Small bud", "小さな芽", "小芽體", "작은 싹(출아)"),
    svgLargeOvum: L("Large ovum (n)", "大きな卵子 (n)", "大型卵子 (n)", "큰 난자 (n)"),
    svgPolarBody: L("Polar body (n)", "極体 (n)", "極體 (n)", "극체 (n)"),
    svgPlantPlate: L("Golgi vesicles → Cell plate (2n = 4)", "ゴルジ小胞 → 細胞板 (2n = 4)", "高爾基體囊泡 → 細胞板 (2n = 4)", "골지 소포 → 세포판 (2n = 4)"),
    svgAnimFurrow: L("Contractile ring → Cleavage furrow (2n = 4)", "収縮環 → 分裂溝 (2n = 4)", "收縮環 → 分裂溝 (2n = 4)", "수축 고리 → 분열구 (2n = 4)"),
    legPair1: L("Pair 1", "第1対", "第 1 對", "1번 쌍"),
    legPair2: L("Pair 2", "第2対", "第 2 對", "2번 쌍"),
    legMito: L("Mitochondrion", "ミトコンドリア", "線粒體", "미토콘드리아"),
    legPlastid: L("Plastid / Cell wall", "色素体・細胞壁", "質體 / 細胞壁", "색소체 / 세포벽"),
    svgDipParent: L("Diploid parent 2n = 4 (replicated)", "二倍体親細胞 2n = 4（複製後）", "二倍體親代 2n = 4（已複製）", "이배체 모세포 2n = 4 (복제됨)"),
    svgBivCount: L("Bivalent (2 pairs)", "二価染色体（2対）", "二價體（2 對）", "2가 염색체 (2쌍)"),
    svgOrientCount: L("2ⁿ = 2² = 4 orientations", "2ⁿ = 2² = 4 通りの配向", "2ⁿ = 2² = 4 種排列方向", "2ⁿ = 2² = 4가지 배열"),
    svgHapCell: L("Haploid n = 2", "半数体 n = 2", "單倍體 n = 2", "반수체 n = 2"),
    svgAna2Sep: L("Anaphase II: sister chromatids separate", "第二後期：姉妹染色分体が分離", "減數後期 II：姊妹染色單體分離", "감수 2분열 후기: 자매 염색분체 분리"),
    svgRecomb: L("Recomb.", "組換え", "重組", "재조합"),
    svg4Gam: L("4 haploid gametes (n = 2)", "4個の半数体配偶子 (n = 2)", "4 個單倍體配子 (n = 2)", "4개 반수체 생식세포 (n = 2)"),
    legC1P: L("Chr 1 (paternal)", "1番（父方）", "1號（父源）", "1번(부계)"),
    legC1M: L("Chr 1 (maternal)", "1番（母方）", "1號（母源）", "1번(모계)"),
    legC2P: L("Chr 2 (paternal)", "2番（父方）", "2號（父源）", "2번(부계)"),
    legC2M: L("Chr 2 (maternal)", "2番（母方）", "2號（母源）", "2번(모계)"),
    legNonOk: L("Normal n (1 copy Chr 21)", "正常 n（21番 1本）", "正常 n（第21號 1條）", "정상 n (21번 1개)"),
    legNonPlus: L("n+1 → Trisomy 21 (47)", "n+1 → 21トリソミー (47)", "n+1 → 21-三體 (47)", "n+1 → 21번 삼염색체 (47)"),
    legNonMinus: L("n−1 → Monosomy (45)", "n−1 → モノソミー (45)", "n−1 → 單體 (45)", "n−1 → 단염색체 (45)"),
    svgCycY: L("Cyclin [ ]", "サイクリン濃度", "週期蛋白濃度", "사이클린 농도"),
    svgStCtrl: L("CONTROLLED", "正常制御", "正常受控", "정상 조절"),
    svgStCtrlSub: L("G₁, G₂, M checks intact", "G₁・G₂・M 検査正常", "G₁、G₂、M 檢查點正常", "G₁·G₂·M 검사점 정상"),
    svgSt1Hit: L("1 HIT MUTATION", "1箇所の変異", "單一突變", "1차 돌연변이"),
    svgSt1HitSub: L("Checkpoint weakened", "検査点の抑制低下", "檢查點煞車減弱", "검사점 억제 약화"),
    svgStUnc: L("UNCONTROLLED", "無制御増殖", "失控增殖", "무제한 증식"),
    svgStUncSub: L("Tumour → Metastasis", "原発腫瘍 → 転移", "腫瘤 → 轉移", "종양 → 전이"),
    legCycD: L("Cyclin D", "サイクリン D", "週期蛋白 D", "사이클린 D"),
    legCycE: L("Cyclin E", "サイクリン E", "週期蛋白 E", "사이클린 E"),
    legCycA: L("Cyclin A", "サイクリン A", "週期蛋白 A", "사이클린 A"),
    legCycB: L("Cyclin B", "サイクリン B", "週期蛋白 B", "사이클린 B"),
    svgFov: L("400× FOV (20 cells)", "400× 視野（20細胞）", "400× 視野（20 個細胞）", "400× 시야 (세포 20개)"),
    svgCellWord: L("Cell", "細胞", "細胞", "세포"),
    legInter: L("Interphase (not in mitosis)", "間期（分裂期以外）", "間期（非有絲分裂）", "간기(분열 아님)"),
    legMit: L("Mitosis (P / M / A / T)", "有糸分裂 (P/M/A/T)", "有絲分裂 (P/M/A/T)", "유사분열 (P/M/A/T)"),
    legInsp: L("Inspected cell", "選択中の細胞", "正在檢視的細胞", "선택한 세포"),
    exam1: L(
      "Cyclins D, E, A and B control G₁, G₂ and M checkpoints. Accumulated mutations in proto-oncogenes (→ oncogenes) and tumour-suppressor genes cause uncontrolled proliferation. Mitotic index = cells in mitosis / total cells (high values indicate malignant tumour growth or active meristems).",
      "サイクリン D・E・A・B が G₁・G₂・M チェックポイントを制御する。がん遺伝子化とがん抑制遺伝子欠損の蓄積で無制御に増殖する。分裂指数 = 分裂期細胞数 / 全細胞数（腫瘍診断や根端分裂組織の指標）。",
      "週期蛋白 D、E、A、B 調控 G₁、G₂ 與 M 檢查點；原癌基因與腫瘤抑制基因突變累積導致癌變。有絲分裂指數 = 有絲分裂細胞數 / 總細胞數（用作腫瘤診斷與預後指標）。",
      "사이클린 D, E, A, B가 G₁, G₂, M 검사점을 조절한다. 원종양 유전자와 종양 억제 유전자 돌연변이 축적이 무제한 증식을 유발한다. 유사분열 지수 = 분열 중인 세포 수 / 전체 세포 수."
    )
  };

  /* Deterministic-feel field generator with clear 20-cell layout inside microscope circle */
  var CELL_COORDS = (function () {
    var coords = [];
    var rows = [
      { y: 50, xs: [106, 150, 194] },
      { y: 92, xs: [64, 108, 152, 196, 238] },
      { y: 136, xs: [62, 106, 150, 194, 238] },
      { y: 180, xs: [68, 112, 156, 200, 236] },
      { y: 220, xs: [116, 178] }
    ];
    rows.forEach(function (r) {
      r.xs.forEach(function (x) { coords.push({ x: x, y: r.y }); });
    });
    return coords; // exactly 20 cells!
  })();

  function buildField(preset, seed) {
    var targets = {
      onion: { P: 3, M: 1, A: 1, T: 1 },   // 6/20 = 0.30
      normal: { P: 1, M: 1, A: 0, T: 0 },  // 2/20 = 0.10
      tumour: { P: 4, M: 2, A: 2, T: 1 }   // 9/20 = 0.45
    };
    var base = targets[preset] || targets.onion;
    var pCount = base.P, mCount = base.M, aCount = base.A, tCount = base.T;
    if (seed > 0) {
      if (preset === "tumour") { pCount = 3 + (seed % 3); mCount = 2 + ((seed + 1) % 2); aCount = 1 + (seed % 2); tCount = 1 + ((seed + 1) % 2); }
      else if (preset === "onion") { pCount = 2 + (seed % 2); mCount = 1 + ((seed + 1) % 2); aCount = 1; tCount = 1; }
      else { pCount = 1 + (seed % 2); mCount = seed % 2; aCount = 0; tCount = (seed + 1) % 2; }
    }
    var arr = [];
    var i;
    for (i = 0; i < pCount; i++) arr.push("P");
    for (i = 0; i < mCount; i++) arr.push("M");
    for (i = 0; i < aCount; i++) arr.push("A");
    for (i = 0; i < tCount; i++) arr.push("T");
    while (arr.length < 20) arr.push("I");
    /* Deterministic shuffle using seed */
    var idx = arr.map(function (v, k) {
      var h = Math.sin((k + 1) * 19.31 + (seed + 1) * 7.13) * 43758.5453;
      return { v: v, h: h - Math.floor(h) };
    });
    idx.sort(function (u, v) { return u.h - v.h; });
    return idx.map(function (o, k) {
      return { id: k + 1, phase: o.v, x: CELL_COORDS[k].x, y: CELL_COORDS[k].y };
    });
  }

  /* Helper to draw an X chromosome or single chromatid cleanly */
  function drawRepChr(parent, cx, cy, len, col, angleDeg, crossTipCol) {
    var g = sv("g", angleDeg ? { transform: "rotate(" + angleDeg + " " + cx + " " + cy + ")" } : {});
    var h = len / 2;
    var dx = 4.2;
    /* Left chromatid */
    g.appendChild(sv("path", {
      d: "M" + (cx - dx) + "," + (cy - h) + " Q" + (cx - 1) + "," + cy + " " + (cx - dx) + "," + (cy + h),
      fill: "none", stroke: col, "stroke-width": "3.2", "stroke-linecap": "round"
    }));
    /* Right chromatid (may carry recombinant tip) */
    if (crossTipCol) {
      g.appendChild(sv("path", {
        d: "M" + (cx + dx) + "," + (cy - h) + " Q" + (cx + 1) + "," + cy + " " + (cx + dx * 0.55) + "," + (cy + h * 0.45),
        fill: "none", stroke: col, "stroke-width": "3.2", "stroke-linecap": "round"
      }));
      g.appendChild(sv("path", {
        d: "M" + (cx + dx * 0.55) + "," + (cy + h * 0.45) + " L" + (cx + dx) + "," + (cy + h),
        fill: "none", stroke: crossTipCol, "stroke-width": "3.4", "stroke-linecap": "round"
      }));
    } else {
      g.appendChild(sv("path", {
        d: "M" + (cx + dx) + "," + (cy - h) + " Q" + (cx + 1) + "," + cy + " " + (cx + dx) + "," + (cy + h),
        fill: "none", stroke: col, "stroke-width": "3.2", "stroke-linecap": "round"
      }));
    }
    /* Centromere */
    g.appendChild(sv("circle", { cx: cx, cy: cy, r: 2.3, fill: "var(--surface)", stroke: "var(--ink)", "stroke-width": "1.2" }));
    parent.appendChild(g);
  }

  function drawSingleChr(parent, cx, cy, len, col, angleDeg, tipCol) {
    var g = sv("g", angleDeg ? { transform: "rotate(" + angleDeg + " " + cx + " " + cy + ")" } : {});
    var h = len / 2;
    if (tipCol) {
      g.appendChild(sv("line", { x1: cx, y1: cy - h, x2: cx, y2: cy + h * 0.45, stroke: col, "stroke-width": "3.2", "stroke-linecap": "round" }));
      g.appendChild(sv("line", { x1: cx, y1: cy + h * 0.45, x2: cx, y2: cy + h, stroke: tipCol, "stroke-width": "3.4", "stroke-linecap": "round" }));
    } else {
      g.appendChild(sv("line", { x1: cx, y1: cy - h, x2: cx, y2: cy + h, stroke: col, "stroke-width": "3.2", "stroke-linecap": "round" }));
    }
    g.appendChild(sv("circle", { cx: cx, cy: cy, r: 2, fill: "var(--surface)", stroke: "var(--ink)", "stroke-width": "1.1" }));
    parent.appendChild(g);
  }

  function mount(host, ctx) {
    if (!document.getElementById(CSS_ID)) {
      var st = document.createElement("style");
      st.id = CSS_ID;
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    if (host.classList && !host.classList.contains("w-cell-division")) host.classList.add("w-cell-division");

    var lang = (ctx && ctx.lang) || "en";
    var t = (ctx && typeof ctx.t === "function") ? ctx.t : function (o) {
      if (o == null) return "";
      if (typeof o === "string") return o;
      return o[lang] || o.en || "";
    };

    var uid = "cd" + Math.random().toString(36).slice(2, 7);
    var tab = (ctx && ctx.options && ctx.options.tab === 1) ? 1 : 0;
    var noMotion = reducedMotion();
    var playing = false;
    var playTimer = 0;
    var io = null;
    var isVisible = true;
    var listeners = [];

    function on(target, type, fn, opts) {
      target.addEventListener(type, fn, opts);
      listeners.push(function () { target.removeEventListener(type, fn, opts); });
    }

    /* Tab 0 State */
    var s0 = {
      mode: "mitosis",       // "mitosis" | "meiosis" | "nondisj"
      mitStep: 0,            // 0..5
      cellType: "animal",    // "animal" | "plant"
      symmetry: "equal",     // "equal" | "yeast" | "oogenesis"
      meiStep: 0,            // 0..5
      crossingOver: true,
      flip1: false,
      flip2: false,
      nonMode: "anaphase1",  // "normal" | "anaphase1" | "anaphase2"
      showFert: true
    };

    /* Tab 1 State */
    var s1 = {
      mode: "cyclins",       // "cyclins" | "mitotic-index"
      prog: 58,              // 0..100 across G1->S->G2->M
      inG0: false,
      oncogene: false,
      tsLoss: false,
      miPreset: "onion",     // "onion" | "normal" | "tumour"
      miSeed: 0,
      cells: buildField("onion", 0),
      selectedCellId: 1
    };

    host.innerHTML = "";

    /* Tabs */
    var tabsBar = el("div", { class: "wl-tabs", role: "tablist", "aria-label": t(T.tabsAria) });
    var tabBtn0 = el("button", { type: "button", role: "tab", id: uid + "-t0", "aria-controls": uid + "-p0", text: t(T.tab0) });
    var tabBtn1 = el("button", { type: "button", role: "tab", id: uid + "-t1", "aria-controls": uid + "-p1" }, [
      t(T.tab1), " ", el("span", { class: "cd-ahl", text: "AHL" })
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

    /* Mode selector */
    var modeRow0 = el("div", { class: "cd-btn-row", role: "group" });
    var btnMit = el("button", { type: "button", class: "cd-btn", text: t(T.modeMit) });
    var btnMei = el("button", { type: "button", class: "cd-btn", text: t(T.modeMei) });
    var btnNon = el("button", { type: "button", class: "cd-btn", text: t(T.modeNon) });
    modeRow0.appendChild(btnMit); modeRow0.appendChild(btnMei); modeRow0.appendChild(btnNon);
    panel0.appendChild(modeRow0);

    /* Stepper row (Mitosis & Meiosis) */
    var stepperWrap0 = el("div", { class: "cd-ctrl-box" });
    var stepPlayRow = el("div", { class: "cd-btn-row" });
    var btnPrev0 = el("button", { type: "button", class: "cd-btn", text: "← " + t(T.prev) });
    var btnPlay0 = el("button", { type: "button", class: "cd-btn", text: "▶ " + t(T.play) });
    var btnNext0 = el("button", { type: "button", class: "cd-btn", text: t(T.next) + " →" });
    stepPlayRow.appendChild(btnPrev0); stepPlayRow.appendChild(btnPlay0); stepPlayRow.appendChild(btnNext0);
    var stepPills0 = el("div", { class: "cd-step-strip" });
    var pillBtns0 = [];
    for (var pi = 0; pi < 6; pi++) {
      (function (idx) {
        var b = el("button", { type: "button", class: "cd-step-pill", text: String(idx + 1) });
        on(b, "click", function () {
          stopPlay();
          if (s0.mode === "mitosis") s0.mitStep = idx;
          else if (s0.mode === "meiosis") s0.meiStep = idx;
          renderTab0();
        });
        pillBtns0.push(b);
        stepPills0.appendChild(b);
      })(pi);
    }
    stepperWrap0.appendChild(stepPlayRow);
    stepperWrap0.appendChild(stepPills0);
    panel0.appendChild(stepperWrap0);

    /* Mitosis sub-controls */
    var mitCtrl = el("div", { class: "cd-ctrl-box" });
    mitCtrl.appendChild(el("div", { class: "cd-ctrl-lbl", text: t(T.cellKindLbl) }));
    var rowCellType = el("div", { class: "cd-btn-row" });
    var btnAnim = el("button", { type: "button", class: "cd-btn", text: t(T.animalBtn) });
    var btnPlant = el("button", { type: "button", class: "cd-btn", text: t(T.plantBtn) });
    rowCellType.appendChild(btnAnim); rowCellType.appendChild(btnPlant);
    mitCtrl.appendChild(rowCellType);
    mitCtrl.appendChild(el("div", { class: "cd-ctrl-lbl", text: t(T.symLbl) }));
    var rowSym = el("div", { class: "cd-btn-row" });
    var btnSymEq = el("button", { type: "button", class: "cd-btn", text: t(T.symEqual) });
    var btnSymY = el("button", { type: "button", class: "cd-btn", text: t(T.symYeast) });
    var btnSymO = el("button", { type: "button", class: "cd-btn", text: t(T.symOog) });
    rowSym.appendChild(btnSymEq); rowSym.appendChild(btnSymY); rowSym.appendChild(btnSymO);
    mitCtrl.appendChild(rowSym);
    panel0.appendChild(mitCtrl);

    /* Meiosis sub-controls */
    var meiCtrl = el("div", { class: "cd-ctrl-box" });
    var chkCrossLbl = el("label", { class: "cd-chk" });
    var chkCross = el("input", { type: "checkbox" });
    chkCross.checked = s0.crossingOver;
    chkCrossLbl.appendChild(chkCross);
    chkCrossLbl.appendChild(el("span", { text: t(T.crossOverChk) }));
    var rowFlip = el("div", { class: "cd-btn-row" });
    var btnFlip1 = el("button", { type: "button", class: "cd-btn", text: t(T.flip1Btn) });
    var btnFlip2 = el("button", { type: "button", class: "cd-btn", text: t(T.flip2Btn) });
    rowFlip.appendChild(btnFlip1); rowFlip.appendChild(btnFlip2);
    var meiStats = el("div", { class: "cd-stats" });
    meiCtrl.appendChild(chkCrossLbl);
    meiCtrl.appendChild(rowFlip);
    meiCtrl.appendChild(meiStats);
    panel0.appendChild(meiCtrl);

    /* Nondisjunction sub-controls */
    var nonCtrl = el("div", { class: "cd-ctrl-box" });
    var rowNon = el("div", { class: "cd-btn-row" });
    var btnNonNorm = el("button", { type: "button", class: "cd-btn", text: t(T.nonNormBtn) });
    var btnNonA1 = el("button", { type: "button", class: "cd-btn", text: t(T.nonA1Btn) });
    var btnNonA2 = el("button", { type: "button", class: "cd-btn", text: t(T.nonA2Btn) });
    rowNon.appendChild(btnNonNorm); rowNon.appendChild(btnNonA1); rowNon.appendChild(btnNonA2);
    var chkFertLbl = el("label", { class: "cd-chk" });
    var chkFert = el("input", { type: "checkbox" });
    chkFert.checked = s0.showFert;
    chkFertLbl.appendChild(chkFert);
    chkFertLbl.appendChild(el("span", { text: t(T.fertChk) }));
    nonCtrl.appendChild(rowNon);
    nonCtrl.appendChild(chkFertLbl);
    panel0.appendChild(nonCtrl);

    var msg0 = el("div", { class: "cd-card", "aria-live": "polite" });
    panel0.appendChild(msg0);

    var det0 = el("details", {}, [
      el("summary", { text: t(T.more) }),
      el("p", { text: t(T.mitDetail) })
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

    var modeRow1 = el("div", { class: "cd-btn-row", role: "group" });
    var btnCycMode = el("button", { type: "button", class: "cd-btn", text: t(T.modeCyc) });
    var btnMiMode = el("button", { type: "button", class: "cd-btn", text: t(T.modeMI) });
    modeRow1.appendChild(btnCycMode); modeRow1.appendChild(btnMiMode);
    panel1.appendChild(modeRow1);

    /* Cyclins controls */
    var cycCtrl = el("div", { class: "cd-ctrl-box" });
    var slWrap = el("label", { class: "cd-slider" });
    var slTitle = el("span", { text: t(T.phaseSliderLbl) });
    var slOut = el("output", { class: "mono", text: "G2" });
    var slProg = el("input", { type: "range", min: "0", max: "100", step: "1", value: String(s1.prog), "aria-label": t(T.phaseSliderLbl) });
    slWrap.appendChild(slTitle); slWrap.appendChild(slOut); slWrap.appendChild(slProg);
    cycCtrl.appendChild(slWrap);

    var phaseJumpRow = el("div", { class: "cd-btn-row" });
    var pJumpBtns = [
      { key: "g1", lbl: "G₁", val: 18 },
      { key: "s", lbl: "S", val: 52 },
      { key: "g2", lbl: "G₂", val: 76 },
      { key: "m", lbl: "M", val: 92 }
    ].map(function (cfg) {
      var b = el("button", { type: "button", class: "cd-btn", text: cfg.lbl });
      on(b, "click", function () {
        s1.inG0 = false;
        s1.prog = cfg.val;
        renderTab1();
      });
      phaseJumpRow.appendChild(b);
      return { cfg: cfg, btn: b };
    });
    var btnG0 = el("button", { type: "button", class: "cd-btn cd-btn--ahl", text: t(T.g0Btn) });
    phaseJumpRow.appendChild(btnG0);
    cycCtrl.appendChild(phaseJumpRow);

    var chkProtoLbl = el("label", { class: "cd-chk" });
    var chkProto = el("input", { type: "checkbox" });
    chkProtoLbl.appendChild(chkProto); chkProtoLbl.appendChild(el("span", { text: t(T.mutProtoChk) }));
    var chkTsLbl = el("label", { class: "cd-chk" });
    var chkTs = el("input", { type: "checkbox" });
    chkTsLbl.appendChild(chkTs); chkTsLbl.appendChild(el("span", { text: t(T.mutTsChk) }));
    cycCtrl.appendChild(chkProtoLbl);
    cycCtrl.appendChild(chkTsLbl);
    panel1.appendChild(cycCtrl);

    /* Mitotic Index controls */
    var miCtrl = el("div", { class: "cd-ctrl-box" });
    var miPreRow = el("div", { class: "cd-btn-row" });
    var btnMiOnion = el("button", { type: "button", class: "cd-btn", text: t(T.presetOnion) });
    var btnMiNorm = el("button", { type: "button", class: "cd-btn", text: t(T.presetNormal) });
    var btnMiTum = el("button", { type: "button", class: "cd-btn", text: t(T.presetTumour) });
    miPreRow.appendChild(btnMiOnion); miPreRow.appendChild(btnMiNorm); miPreRow.appendChild(btnMiTum);
    var btnNewField = el("button", { type: "button", class: "cd-btn", text: "↻ " + t(T.newFieldBtn) });
    miCtrl.appendChild(miPreRow);
    miCtrl.appendChild(btnNewField);
    var miStats = el("div", { class: "cd-stats" });
    var miTally = el("div", { class: "cd-tally" });
    miCtrl.appendChild(miStats);
    miCtrl.appendChild(miTally);
    panel1.appendChild(miCtrl);

    var msg1 = el("div", { class: "cd-card", "aria-live": "polite" });
    panel1.appendChild(msg1);

    var det1 = el("details", {}, [
      el("summary", { text: t(T.more) }),
      el("p", { text: t(T.cycDetail) })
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

    /* ================= ANIMATION TIMER ================= */
    function stopPlay() {
      playing = false;
      if (playTimer) { clearInterval(playTimer); playTimer = 0; }
      btnPlay0.textContent = "▶ " + t(T.play);
      btnPlay0.setAttribute("aria-pressed", "false");
    }
    function startPlay() {
      if (noMotion || s0.mode === "nondisj") return;
      playing = true;
      btnPlay0.textContent = "⏸ " + t(T.pause);
      btnPlay0.setAttribute("aria-pressed", "true");
      if (playTimer) clearInterval(playTimer);
      playTimer = setInterval(function () {
        if (!isVisible || tab !== 0) return;
        if (s0.mode === "mitosis") s0.mitStep = (s0.mitStep + 1) % 6;
        else if (s0.mode === "meiosis") s0.meiStep = (s0.meiStep + 1) % 6;
        renderTab0();
      }, 1500);
    }

    /* ================= RENDER TAB 0 SVG ================= */
    function renderMitosisSvg() {
      svg0.innerHTML = "";
      var st = s0.mitStep;
      var isPlant = s0.cellType === "plant";
      var sym = s0.symmetry;

      /* Header badge */
      svg0.appendChild(sv("text", { x: 14, y: 20, "font-size": "14", "font-weight": "700", text: t(T.mitPhases[st]) }));
      var ploidyTxt = (st === 5 && sym === "oogenesis") ? "Meiosis: 2n → n" : "2n = 4";
      svg0.appendChild(sv("rect", { x: 288, y: 6, width: 102, height: 20, rx: 3, fill: "var(--surface-2)", stroke: "var(--line-strong)" }));
      svg0.appendChild(sv("text", { x: 339, y: 20, "text-anchor": "middle", "font-size": "12", "font-weight": "700", text: ploidyTxt }));

      /* Draw cell enclosure */
      var wallStroke = isPlant ? "var(--theme-c)" : "var(--ink-2)";
      var memFill = isPlant ? "var(--theme-c-soft)" : "var(--surface-2)";

      if (st < 5) {
        if (isPlant) {
          svg0.appendChild(sv("rect", { x: 66, y: 36, width: 268, height: 198, rx: 14, fill: memFill, "fill-opacity": "0.35", stroke: wallStroke, "stroke-width": "5" }));
          svg0.appendChild(sv("rect", { x: 72, y: 42, width: 256, height: 186, rx: 10, fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "1.5" }));
        } else {
          var pinch = st === 4 ? 18 : 0;
          var pathD = "M 200," + (40 + pinch) + " C 290," + (34 - pinch * 0.3) + " 338,76 338,136 C 338,196 290,238 " + "200," + (232 - pinch) + " C 110,238 62,196 62,136 C 62,76 110," + (34 - pinch * 0.3) + " 200," + (40 + pinch) + " Z";
          svg0.appendChild(sv("path", { d: pathD, fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "2.4" }));
        }

        /* Mitochondria (+ plastids for plant) */
        var orgs = [[96, 68], [300, 68], [98, 200], [302, 202]];
        orgs.forEach(function (p, idx) {
          svg0.appendChild(sv("ellipse", { cx: p[0], cy: p[1], rx: 10, ry: 5.5, fill: "var(--theme-d-soft)", stroke: "var(--theme-d)", "stroke-width": "1.3" }));
          if (isPlant && idx % 2 === 0) {
            svg0.appendChild(sv("ellipse", { cx: p[0] + 18, cy: p[1] + 8, rx: 8, ry: 4.5, fill: "var(--theme-c-soft)", stroke: "var(--theme-c)", "stroke-width": "1.3" }));
          }
        });

        /* Spindle poles / centrosomes for Prophase-Telophase */
        if (st >= 1 && st <= 4) {
          svg0.appendChild(sv("circle", { cx: 88, cy: 136, r: 4.5, fill: "var(--warn)" }));
          svg0.appendChild(sv("circle", { cx: 312, cy: 136, r: 4.5, fill: "var(--warn)" }));
        }

        /* Step-specific chromosomes & nuclei */
        if (st === 0) {
          /* Interphase S: nuclear membrane + 4 replicated chromosomes */
          svg0.appendChild(sv("circle", { cx: 200, cy: 136, r: 64, fill: "var(--accent-soft)", "fill-opacity": "0.35", stroke: "var(--ink-2)", "stroke-width": "1.8" }));
          drawRepChr(svg0, 174, 118, 34, "var(--theme-a)", -18);
          drawRepChr(svg0, 224, 120, 34, "var(--theme-b)", 22);
          drawRepChr(svg0, 180, 158, 24, "var(--theme-d)", 15);
          drawRepChr(svg0, 222, 156, 24, "var(--ahl)", -24);
          svg0.appendChild(sv("text", { x: 200, y: 218, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700", style: "fill:var(--ink-2)", text: t(T.svgChrCount) }));
        } else if (st === 1) {
          /* Prophase: dashed nuclear envelope + condensed chromosomes + spindle fibres */
          svg0.appendChild(sv("circle", { cx: 200, cy: 136, r: 62, fill: "none", stroke: "var(--muted)", "stroke-width": "1.5", "stroke-dasharray": "5 4" }));
          [104, 126, 148, 168].forEach(function (yy) {
            svg0.appendChild(sv("line", { x1: 92, y1: 136, x2: 170, y2: yy, stroke: "var(--line-strong)", "stroke-width": "1.1", "stroke-dasharray": "3 2" }));
            svg0.appendChild(sv("line", { x1: 308, y1: 136, x2: 230, y2: yy, stroke: "var(--line-strong)", "stroke-width": "1.1", "stroke-dasharray": "3 2" }));
          });
          drawRepChr(svg0, 178, 114, 34, "var(--theme-a)", -25);
          drawRepChr(svg0, 222, 116, 34, "var(--theme-b)", 25);
          drawRepChr(svg0, 182, 158, 24, "var(--theme-d)", 20);
          drawRepChr(svg0, 220, 156, 24, "var(--ahl)", -18);
        } else if (st === 2) {
          /* Metaphase: aligned singly at equator x=200 */
          svg0.appendChild(sv("line", { x1: 200, y1: 60, x2: 200, y2: 212, stroke: "var(--line)", "stroke-width": "1.2", "stroke-dasharray": "4 3" }));
          var ys = [86, 118, 154, 186];
          var cols = ["var(--theme-a)", "var(--theme-b)", "var(--theme-d)", "var(--ahl)"];
          var lens = [30, 30, 22, 22];
          ys.forEach(function (yy, i) {
            svg0.appendChild(sv("line", { x1: 92, y1: 136, x2: 196, y2: yy, stroke: "var(--line-strong)", "stroke-width": "1.3" }));
            svg0.appendChild(sv("line", { x1: 308, y1: 136, x2: 204, y2: yy, stroke: "var(--line-strong)", "stroke-width": "1.3" }));
            drawRepChr(svg0, 200, yy, lens[i], cols[i], 0);
          });
        } else if (st === 3) {
          /* Anaphase: sister chromatids pulled to left & right poles */
          var ysA = [88, 120, 152, 184];
          var colsA = ["var(--theme-a)", "var(--theme-b)", "var(--theme-d)", "var(--ahl)"];
          var lensA = [28, 28, 20, 20];
          ysA.forEach(function (yy, i) {
            svg0.appendChild(sv("line", { x1: 92, y1: 136, x2: 146, y2: yy, stroke: "var(--line-strong)", "stroke-width": "1.3" }));
            svg0.appendChild(sv("line", { x1: 308, y1: 136, x2: 254, y2: yy, stroke: "var(--line-strong)", "stroke-width": "1.3" }));
            drawSingleChr(svg0, 146, yy, lensA[i], colsA[i], 0);
            drawSingleChr(svg0, 254, yy, lensA[i], colsA[i], 0);
          });
          svg0.appendChild(sv("text", { x: 200, y: 218, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700", style: "fill:var(--ink-2)", text: t(T.svgCohesin) }));
        } else {
          /* Telophase: two reforming nuclei */
          [138, 262].forEach(function (nx) {
            svg0.appendChild(sv("circle", { cx: nx, cy: 136, r: 44, fill: "var(--accent-soft)", "fill-opacity": "0.35", stroke: "var(--ink-2)", "stroke-width": "1.7", "stroke-dasharray": "6 3" }));
            drawSingleChr(svg0, nx - 14, 120, 26, "var(--theme-a)", -18);
            drawSingleChr(svg0, nx + 14, 120, 26, "var(--theme-b)", 20);
            drawSingleChr(svg0, nx - 12, 154, 18, "var(--theme-d)", 15);
            drawSingleChr(svg0, nx + 12, 154, 18, "var(--ahl)", -15);
          });
        }
      } else {
        /* Step 5: Cytokinesis variants! */
        if (sym === "yeast") {
          /* Large mother yeast cell + small unequal bud */
          svg0.appendChild(sv("circle", { cx: 148, cy: 138, r: 74, fill: "var(--surface)", stroke: "var(--theme-d)", "stroke-width": "3" }));
          svg0.appendChild(sv("circle", { cx: 268, cy: 112, r: 36, fill: "var(--surface)", stroke: "var(--theme-d)", "stroke-width": "3" }));
          svg0.appendChild(sv("line", { x1: 222, y1: 118, x2: 234, y2: 122, stroke: "var(--bad)", "stroke-width": "3" }));
          svg0.appendChild(sv("circle", { cx: 142, cy: 136, r: 28, fill: "var(--accent-soft)", stroke: "var(--ink-2)", "stroke-width": "1.6" }));
          svg0.appendChild(sv("circle", { cx: 268, cy: 108, r: 16, fill: "var(--accent-soft)", stroke: "var(--ink-2)", "stroke-width": "1.5" }));
          svg0.appendChild(sv("ellipse", { cx: 112, cy: 184, rx: 10, ry: 5, fill: "var(--theme-d-soft)", stroke: "var(--theme-d)", "stroke-width": "1.3" }));
          svg0.appendChild(sv("ellipse", { cx: 274, cy: 132, rx: 8, ry: 4, fill: "var(--theme-d-soft)", stroke: "var(--theme-d)", "stroke-width": "1.3" }));
          svg0.appendChild(sv("text", { x: 148, y: 230, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: t(T.svgYeastParent) }));
          svg0.appendChild(sv("text", { x: 272, y: 168, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: t(T.svgYeastBud) }));
        } else if (sym === "oogenesis") {
          /* Large secondary oocyte / ovum + tiny polar body */
          svg0.appendChild(sv("circle", { cx: 146, cy: 136, r: 78, fill: "var(--theme-b-soft)", "fill-opacity": "0.35", stroke: "var(--theme-b)", "stroke-width": "2.6" }));
          svg0.appendChild(sv("circle", { cx: 284, cy: 116, r: 22, fill: "var(--surface)", stroke: "var(--theme-b)", "stroke-width": "2.2" }));
          svg0.appendChild(sv("circle", { cx: 136, cy: 132, r: 24, fill: "var(--accent-soft)", stroke: "var(--ink-2)", "stroke-width": "1.6" }));
          svg0.appendChild(sv("circle", { cx: 284, cy: 116, r: 11, fill: "var(--accent-soft)", stroke: "var(--ink-2)", "stroke-width": "1.3" }));
          [[100, 92], [188, 166], [116, 178], [176, 94]].forEach(function (p) {
            svg0.appendChild(sv("ellipse", { cx: p[0], cy: p[1], rx: 9, ry: 5, fill: "var(--theme-d-soft)", stroke: "var(--theme-d)", "stroke-width": "1.3" }));
          });
          svg0.appendChild(sv("text", { x: 146, y: 232, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: t(T.svgLargeOvum) }));
          svg0.appendChild(sv("text", { x: 288, y: 158, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: t(T.svgPolarBody) }));
        } else if (isPlant) {
          /* Plant cell plate */
          svg0.appendChild(sv("rect", { x: 64, y: 40, width: 272, height: 186, rx: 12, fill: "var(--theme-c-soft)", "fill-opacity": "0.35", stroke: "var(--theme-c)", "stroke-width": "5" }));
          svg0.appendChild(sv("rect", { x: 70, y: 46, width: 260, height: 174, rx: 8, fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "1.5" }));
          /* Fusing Golgi vesicles & cell plate */
          svg0.appendChild(sv("line", { x1: 200, y1: 46, x2: 200, y2: 220, stroke: "var(--theme-c)", "stroke-width": "4.5", "stroke-dasharray": "10 5" }));
          [66, 96, 136, 176, 204].forEach(function (vy) {
            svg0.appendChild(sv("circle", { cx: 200, cy: vy, r: 4.2, fill: "var(--warn)", stroke: "var(--ink-2)", "stroke-width": "1" }));
          });
          [132, 268].forEach(function (nx) {
            svg0.appendChild(sv("circle", { cx: nx, cy: 132, r: 34, fill: "var(--accent-soft)", stroke: "var(--ink-2)", "stroke-width": "1.6" }));
            drawSingleChr(svg0, nx - 10, 122, 22, "var(--theme-a)", -15);
            drawSingleChr(svg0, nx + 10, 122, 22, "var(--theme-b)", 15);
            drawSingleChr(svg0, nx - 9, 146, 15, "var(--theme-d)", 12);
            drawSingleChr(svg0, nx + 9, 146, 15, "var(--ahl)", -12);
            svg0.appendChild(sv("ellipse", { cx: nx - 28, cy: 184, rx: 9, ry: 4.5, fill: "var(--theme-d-soft)", stroke: "var(--theme-d)", "stroke-width": "1.2" }));
            svg0.appendChild(sv("ellipse", { cx: nx + 24, cy: 184, rx: 8, ry: 4.5, fill: "var(--theme-c-soft)", stroke: "var(--theme-c)", "stroke-width": "1.2" }));
          });
          svg0.appendChild(sv("text", { x: 200, y: 244, "text-anchor": "middle", "font-size": "13", "font-weight": "700", style: "fill:var(--theme-c)", text: t(T.svgPlantPlate) }));
        } else {
          /* Animal cleavage furrow */
          var dFur = "M 200,82 C 234,36 334,44 334,132 C 334,218 234,226 200,180 C 166,226 66,218 66,132 C 66,44 166,36 200,82 Z";
          svg0.appendChild(sv("path", { d: dFur, fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "2.4" }));
          svg0.appendChild(sv("line", { x1: 200, y1: 68, x2: 200, y2: 194, stroke: "var(--bad)", "stroke-width": "3", "stroke-dasharray": "4 3" }));
          [130, 270].forEach(function (nx) {
            svg0.appendChild(sv("circle", { cx: nx, cy: 132, r: 34, fill: "var(--accent-soft)", stroke: "var(--ink-2)", "stroke-width": "1.6" }));
            drawSingleChr(svg0, nx - 10, 122, 22, "var(--theme-a)", -15);
            drawSingleChr(svg0, nx + 10, 122, 22, "var(--theme-b)", 15);
            drawSingleChr(svg0, nx - 9, 146, 15, "var(--theme-d)", 12);
            drawSingleChr(svg0, nx + 9, 146, 15, "var(--ahl)", -12);
            svg0.appendChild(sv("ellipse", { cx: nx, cy: 184, rx: 10, ry: 5, fill: "var(--theme-d-soft)", stroke: "var(--theme-d)", "stroke-width": "1.3" }));
          });
          svg0.appendChild(sv("text", { x: 200, y: 244, "text-anchor": "middle", "font-size": "13", "font-weight": "700", style: "fill:var(--bad)", text: t(T.svgAnimFurrow) }));
        }
      }

      leg0.innerHTML =
        '<li><i class="cd-sw" style="background:var(--theme-a);border-color:var(--theme-a)"></i>' + esc(t(T.legPair1)) + '</li>' +
        '<li><i class="cd-sw" style="background:var(--theme-d);border-color:var(--theme-d)"></i>' + esc(t(T.legPair2)) + '</li>' +
        '<li><i class="cd-sw" style="background:var(--theme-d-soft);border-color:var(--theme-d)"></i>' + esc(t(T.legMito)) + '</li>' +
        (isPlant ? '<li><i class="cd-sw" style="background:var(--theme-c-soft);border-color:var(--theme-c)"></i>' + esc(t(T.legPlastid)) + '</li>' : '');
    }

    function renderMeiosisSvg() {
      svg0.innerHTML = "";
      var st = s0.meiStep;
      var xo = s0.crossingOver;
      var f1 = s0.flip1;
      var f2 = s0.flip2;

      svg0.appendChild(sv("text", { x: 14, y: 20, "font-size": "14", "font-weight": "700", text: t(T.meiPhases[st]) }));
      var badge = st >= 3 ? "n = 2" : "2n = 4";
      svg0.appendChild(sv("rect", { x: 314, y: 6, width: 76, height: 20, rx: 3, fill: st >= 3 ? "var(--accent-soft)" : "var(--surface-2)", stroke: st >= 3 ? "var(--accent)" : "var(--line-strong)" }));
      svg0.appendChild(sv("text", { x: 352, y: 20, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700", text: badge }));

      var p1LeftCol = f1 ? "var(--theme-b)" : "var(--theme-a)";
      var p1RightCol = f1 ? "var(--theme-a)" : "var(--theme-b)";
      var p2LeftCol = f2 ? "var(--ahl)" : "var(--theme-d)";
      var p2RightCol = f2 ? "var(--theme-d)" : "var(--ahl)";

      if (st === 0) {
        svg0.appendChild(sv("ellipse", { cx: 200, cy: 138, rx: 120, ry: 90, fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "2.2" }));
        svg0.appendChild(sv("circle", { cx: 200, cy: 138, r: 64, fill: "var(--accent-soft)", "fill-opacity": "0.35", stroke: "var(--ink-2)", "stroke-width": "1.6" }));
        drawRepChr(svg0, 174, 118, 34, "var(--theme-a)", -14);
        drawRepChr(svg0, 224, 118, 34, "var(--theme-b)", 16);
        drawRepChr(svg0, 180, 160, 24, "var(--theme-d)", 12);
        drawRepChr(svg0, 222, 160, 24, "var(--ahl)", -16);
        svg0.appendChild(sv("text", { x: 200, y: 246, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: t(T.svgDipParent) }));
      } else if (st === 1) {
        /* Prophase I: Bivalents + optional crossing over */
        svg0.appendChild(sv("ellipse", { cx: 200, cy: 138, rx: 126, ry: 90, fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "2.2" }));
        svg0.appendChild(sv("circle", { cx: 200, cy: 138, r: 66, fill: "none", stroke: "var(--muted)", "stroke-width": "1.5", "stroke-dasharray": "5 4" }));
        /* Bivalent 1 */
        drawRepChr(svg0, 182, 114, 34, p1LeftCol, xo ? 14 : 0, xo ? p1RightCol : null);
        drawRepChr(svg0, 214, 114, 34, p1RightCol, xo ? -14 : 0, xo ? p1LeftCol : null);
        if (xo) {
          svg0.appendChild(sv("circle", { cx: 198, cy: 128, r: 6, fill: "var(--warn-soft)", stroke: "var(--warn)", "stroke-width": "1.5" }));
          svg0.appendChild(sv("text", { x: 256, y: 126, "font-size": "12.5", "font-weight": "700", style: "fill:var(--warn)", text: t(T.chiasmaLbl) }));
        }
        /* Bivalent 2 */
        drawRepChr(svg0, 186, 164, 24, p2LeftCol, 0);
        drawRepChr(svg0, 212, 164, 24, p2RightCol, 0);
        svg0.appendChild(sv("text", { x: 200, y: 246, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: t(T.svgBivCount) }));
      } else if (st === 2) {
        /* Metaphase I: Random orientation of 2 bivalents */
        svg0.appendChild(sv("ellipse", { cx: 200, cy: 138, rx: 134, ry: 92, fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "2.2" }));
        svg0.appendChild(sv("line", { x1: 200, y1: 54, x2: 200, y2: 222, stroke: "var(--line)", "stroke-width": "1.3", "stroke-dasharray": "4 3" }));
        svg0.appendChild(sv("circle", { cx: 82, cy: 138, r: 4.5, fill: "var(--warn)" }));
        svg0.appendChild(sv("circle", { cx: 318, cy: 138, r: 4.5, fill: "var(--warn)" }));
        /* Pair 1 at y=104 */
        svg0.appendChild(sv("line", { x1: 86, y1: 138, x2: 184, y2: 104, stroke: "var(--line-strong)", "stroke-width": "1.3" }));
        svg0.appendChild(sv("line", { x1: 314, y1: 138, x2: 216, y2: 104, stroke: "var(--line-strong)", "stroke-width": "1.3" }));
        drawRepChr(svg0, 184, 104, 32, p1LeftCol, 90, xo ? p1RightCol : null);
        drawRepChr(svg0, 216, 104, 32, p1RightCol, 90, xo ? p1LeftCol : null);
        /* Pair 2 at y=170 */
        svg0.appendChild(sv("line", { x1: 86, y1: 138, x2: 186, y2: 170, stroke: "var(--line-strong)", "stroke-width": "1.3" }));
        svg0.appendChild(sv("line", { x1: 314, y1: 138, x2: 214, y2: 170, stroke: "var(--line-strong)", "stroke-width": "1.3" }));
        drawRepChr(svg0, 186, 170, 22, p2LeftCol, 90);
        drawRepChr(svg0, 214, 170, 22, p2RightCol, 90);
        svg0.appendChild(sv("text", { x: 200, y: 246, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: t(T.svgOrientCount) }));
      } else if (st === 3) {
        /* Meiosis I reduction: two n=2 cells (homologs separated, chromatids still attached) */
        svg0.appendChild(sv("rect", { x: 100, y: 32, width: 200, height: 22, rx: 3, fill: "var(--theme-c-soft)", stroke: "var(--theme-c)" }));
        svg0.appendChild(sv("text", { x: 200, y: 47, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700", style: "fill:var(--theme-c)", text: t(T.reductLbl) }));

        /* Left haploid cell */
        svg0.appendChild(sv("circle", { cx: 112, cy: 146, r: 72, fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "2.2" }));
        drawRepChr(svg0, 96, 134, 32, p1LeftCol, -12, xo ? p1RightCol : null);
        drawRepChr(svg0, 130, 158, 22, p2LeftCol, 12);
        svg0.appendChild(sv("text", { x: 112, y: 236, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: t(T.svgHapCell) }));

        /* Right haploid cell */
        svg0.appendChild(sv("circle", { cx: 288, cy: 146, r: 72, fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "2.2" }));
        drawRepChr(svg0, 272, 134, 32, p1RightCol, -12, xo ? p1LeftCol : null);
        drawRepChr(svg0, 306, 158, 22, p2RightCol, 12);
        svg0.appendChild(sv("text", { x: 288, y: 236, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: t(T.svgHapCell) }));
      } else if (st === 4) {
        /* Meiosis II: sister chromatids separating in both haploid cells */
        [106, 294].forEach(function (cx, idx) {
          var c1 = idx === 0 ? p1LeftCol : p1RightCol;
          var c1Alt = idx === 0 ? p1RightCol : p1LeftCol;
          var c2 = idx === 0 ? p2LeftCol : p2RightCol;
          svg0.appendChild(sv("ellipse", { cx: cx, cy: 138, rx: 78, ry: 82, fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "2.1" }));
          svg0.appendChild(sv("circle", { cx: cx, cy: 66, r: 4, fill: "var(--warn)" }));
          svg0.appendChild(sv("circle", { cx: cx, cy: 210, r: 4, fill: "var(--warn)" }));
          /* Separating up & down */
          drawSingleChr(svg0, cx - 18, 108, 24, c1, 0, null);
          drawSingleChr(svg0, cx + 18, 108, 18, c2, 0, null);
          drawSingleChr(svg0, cx - 18, 168, 24, c1, 0, xo ? c1Alt : null);
          drawSingleChr(svg0, cx + 18, 168, 18, c2, 0, null);
        });
        svg0.appendChild(sv("text", { x: 200, y: 246, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: t(T.svgAna2Sep) }));
      } else {
        /* 4 Haploid gametes */
        var gametes = [
          { cx: 56, c1: p1LeftCol, c1Tip: null, c2: p2LeftCol, lbl: "G1" },
          { cx: 152, c1: p1LeftCol, c1Tip: xo ? p1RightCol : null, c2: p2LeftCol, lbl: "G2" },
          { cx: 248, c1: p1RightCol, c1Tip: xo ? p1LeftCol : null, c2: p2RightCol, lbl: "G3" },
          { cx: 344, c1: p1RightCol, c1Tip: null, c2: p2RightCol, lbl: "G4" }
        ];
        gametes.forEach(function (g) {
          var isRec = !!g.c1Tip;
          svg0.appendChild(sv("circle", { cx: g.cx, cy: 136, r: 42, fill: isRec ? "var(--warn-soft)" : "var(--surface)", stroke: isRec ? "var(--warn)" : "var(--ink-2)", "stroke-width": "2.2" }));
          drawSingleChr(svg0, g.cx - 10, 134, 30, g.c1, -8, g.c1Tip);
          drawSingleChr(svg0, g.cx + 12, 138, 20, g.c2, 10, null);
          svg0.appendChild(sv("text", { x: g.cx, y: 196, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: g.lbl + " (n=2)" }));
          if (isRec) {
            svg0.appendChild(sv("text", { x: g.cx, y: 214, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--warn)", text: t(T.svgRecomb) }));
          }
        });
        svg0.appendChild(sv("text", { x: 200, y: 244, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: t(T.svg4Gam) }));
      }

      leg0.innerHTML =
        '<li><i class="cd-sw" style="background:var(--theme-a);border-color:var(--theme-a)"></i>' + esc(t(T.legC1P)) + '</li>' +
        '<li><i class="cd-sw" style="background:var(--theme-b);border-color:var(--theme-b)"></i>' + esc(t(T.legC1M)) + '</li>' +
        '<li><i class="cd-sw" style="background:var(--theme-d);border-color:var(--theme-d)"></i>' + esc(t(T.legC2P)) + '</li>' +
        '<li><i class="cd-sw" style="background:var(--ahl);border-color:var(--ahl)"></i>' + esc(t(T.legC2M)) + '</li>';
    }

    function renderNondisjSvg() {
      svg0.innerHTML = "";
      var nm = s0.nonMode;
      var fert = s0.showFert;

      /* Column headers */
      svg0.appendChild(sv("text", { x: 46, y: 20, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: t(T.nonSvgParent) }));
      svg0.appendChild(sv("text", { x: 142, y: 20, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: t(T.nonSvgM1) }));
      svg0.appendChild(sv("text", { x: 248, y: 20, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: t(T.nonSvgM2) }));
      if (fert) {
        svg0.appendChild(sv("text", { x: 344, y: 20, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: t(T.nonSvgFert) }));
      }

      /* Parent 2n cell (Chr 21 pair) */
      svg0.appendChild(sv("circle", { cx: 46, cy: 136, r: 30, fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "2" }));
      drawRepChr(svg0, 38, 136, 24, "var(--theme-a)", 0);
      drawRepChr(svg0, 54, 136, 24, "var(--theme-b)", 0);

      /* Connector arrows Parent -> M1 */
      svg0.appendChild(sv("line", { x1: 76, y1: 124, x2: 108, y2: 86, stroke: nm === "anaphase1" ? "var(--bad)" : "var(--ink-2)", "stroke-width": "2" }));
      svg0.appendChild(sv("line", { x1: 76, y1: 148, x2: 108, y2: 186, stroke: nm === "anaphase1" ? "var(--bad)" : "var(--ink-2)", "stroke-width": "2" }));
      if (nm === "anaphase1") {
        svg0.appendChild(sv("rect", { x: 68, y: 127, width: 42, height: 18, rx: 3, fill: "var(--bad)" }));
        svg0.appendChild(sv("text", { x: 89, y: 140, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--on-accent)", text: t(T.nonFailLbl) }));
      }

      /* M1 cells */
      svg0.appendChild(sv("circle", { cx: 142, cy: 82, r: 26, fill: nm === "anaphase1" ? "var(--bad-soft)" : "var(--surface)", stroke: nm === "anaphase1" ? "var(--bad)" : "var(--ink-2)", "stroke-width": "2" }));
      svg0.appendChild(sv("circle", { cx: 142, cy: 190, r: 26, fill: nm === "anaphase1" ? "var(--bad-soft)" : "var(--surface)", stroke: nm === "anaphase1" ? "var(--bad)" : "var(--ink-2)", "stroke-width": "2" }));

      if (nm === "anaphase1") {
        drawRepChr(svg0, 134, 82, 22, "var(--theme-a)", 0);
        drawRepChr(svg0, 150, 82, 22, "var(--theme-b)", 0);
        svg0.appendChild(sv("text", { x: 142, y: 195, "text-anchor": "middle", "font-size": "13", "font-weight": "700", style: "fill:var(--muted)", text: "0" }));
      } else {
        drawRepChr(svg0, 142, 82, 22, "var(--theme-a)", 0);
        drawRepChr(svg0, 142, 190, 22, "var(--theme-b)", 0);
      }

      /* M1 -> M2 lines */
      var gYs = [52, 108, 164, 220];
      [0, 1].forEach(function (pairIdx) {
        var sy = pairIdx === 0 ? 82 : 190;
        var errM2 = (nm === "anaphase2" && pairIdx === 0);
        svg0.appendChild(sv("line", { x1: 168, y1: sy - 6, x2: 204, y2: gYs[pairIdx * 2], stroke: errM2 ? "var(--bad)" : "var(--ink-2)", "stroke-width": "1.8" }));
        svg0.appendChild(sv("line", { x1: 168, y1: sy + 6, x2: 204, y2: gYs[pairIdx * 2 + 1], stroke: errM2 ? "var(--bad)" : "var(--ink-2)", "stroke-width": "1.8" }));
        if (errM2) {
          svg0.appendChild(sv("rect", { x: 164, y: 73, width: 42, height: 18, rx: 3, fill: "var(--bad)" }));
          svg0.appendChild(sv("text", { x: 185, y: 86, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--on-accent)", text: t(T.nonFailLbl) }));
        }
      });

      /* 4 Gametes */
      var gamData;
      if (nm === "normal") {
        gamData = [
          { tag: "n", cols: ["var(--theme-a)"], kind: "ok" },
          { tag: "n", cols: ["var(--theme-a)"], kind: "ok" },
          { tag: "n", cols: ["var(--theme-b)"], kind: "ok" },
          { tag: "n", cols: ["var(--theme-b)"], kind: "ok" }
        ];
      } else if (nm === "anaphase1") {
        gamData = [
          { tag: "n+1", cols: ["var(--theme-a)", "var(--theme-b)"], kind: "plus" },
          { tag: "n+1", cols: ["var(--theme-a)", "var(--theme-b)"], kind: "plus" },
          { tag: "n−1", cols: [], kind: "minus" },
          { tag: "n−1", cols: [], kind: "minus" }
        ];
      } else {
        gamData = [
          { tag: "n+1", cols: ["var(--theme-a)", "var(--theme-a)"], kind: "plus" },
          { tag: "n−1", cols: [], kind: "minus" },
          { tag: "n", cols: ["var(--theme-b)"], kind: "ok" },
          { tag: "n", cols: ["var(--theme-b)"], kind: "ok" }
        ];
      }

      gamData.forEach(function (g, i) {
        var gy = gYs[i];
        var bad = g.kind !== "ok";
        svg0.appendChild(sv("circle", { cx: 224, cy: gy, r: 20, fill: bad ? "var(--warn-soft)" : "var(--good-soft)", stroke: bad ? "var(--bad)" : "var(--good)", "stroke-width": "1.8" }));
        if (g.cols.length === 2) {
          drawSingleChr(svg0, 219, gy, 18, g.cols[0], 0);
          drawSingleChr(svg0, 229, gy, 18, g.cols[1], 0);
        } else if (g.cols.length === 1) {
          drawSingleChr(svg0, 224, gy, 18, g.cols[0], 0);
        } else {
          svg0.appendChild(sv("text", { x: 224, y: gy + 4, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700", style: "fill:var(--bad)", text: "0" }));
        }
        svg0.appendChild(sv("text", { x: 256, y: gy + 5, "font-size": "13", "font-weight": "700", style: "fill:" + (bad ? "var(--bad)" : "var(--good)"), text: g.tag }));

        if (fert) {
          svg0.appendChild(sv("line", { x1: 280, y1: gy, x2: 298, y2: gy, stroke: "var(--line-strong)", "stroke-width": "1.5" }));
          var zTxt = g.kind === "plus" ? t(T.nonTrisomyLbl) : (g.kind === "minus" ? t(T.nonMonoLbl) : t(T.nonOkLbl));
          var zCol = g.kind === "plus" ? "var(--bad)" : (g.kind === "minus" ? "var(--warn)" : "var(--good)");
          var zBg = g.kind === "plus" ? "var(--bad-soft)" : (g.kind === "minus" ? "var(--warn-soft)" : "var(--good-soft)");
          svg0.appendChild(sv("rect", { x: 300, y: gy - 12, width: 94, height: 24, rx: 3, fill: zBg, stroke: zCol, "stroke-width": "1.4" }));
          svg0.appendChild(sv("text", { x: 347, y: gy + 4, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:" + zCol, text: zTxt }));
        }
      });

      leg0.innerHTML =
        '<li><i class="cd-sw" style="background:var(--good-soft);border-color:var(--good)"></i>' + esc(t(T.legNonOk)) + '</li>' +
        '<li><i class="cd-sw" style="background:var(--bad-soft);border-color:var(--bad)"></i>' + esc(t(T.legNonPlus)) + '</li>' +
        '<li><i class="cd-sw" style="background:var(--warn-soft);border-color:var(--warn)"></i>' + esc(t(T.legNonMinus)) + '</li>';
    }

    function renderTab0() {
      btnMit.setAttribute("aria-pressed", s0.mode === "mitosis" ? "true" : "false");
      btnMei.setAttribute("aria-pressed", s0.mode === "meiosis" ? "true" : "false");
      btnNon.setAttribute("aria-pressed", s0.mode === "nondisj" ? "true" : "false");

      stepperWrap0.hidden = s0.mode === "nondisj";
      mitCtrl.hidden = s0.mode !== "mitosis";
      meiCtrl.hidden = s0.mode !== "meiosis";
      nonCtrl.hidden = s0.mode !== "nondisj";

      if (s0.mode === "mitosis") {
        pillBtns0.forEach(function (b, idx) {
          b.textContent = T.mitShort[idx];
          if (idx === s0.mitStep) b.setAttribute("aria-current", "step");
          else b.removeAttribute("aria-current");
        });
        btnAnim.setAttribute("aria-pressed", s0.cellType === "animal" ? "true" : "false");
        btnPlant.setAttribute("aria-pressed", s0.cellType === "plant" ? "true" : "false");
        btnSymEq.setAttribute("aria-pressed", s0.symmetry === "equal" ? "true" : "false");
        btnSymY.setAttribute("aria-pressed", s0.symmetry === "yeast" ? "true" : "false");
        btnSymO.setAttribute("aria-pressed", s0.symmetry === "oogenesis" ? "true" : "false");
        btnPlay0.disabled = noMotion;

        renderMitosisSvg();

        var mHtml;
        if (s0.mitStep < 5) mHtml = t(T.mitDesc[s0.mitStep]);
        else if (s0.symmetry === "yeast") mHtml = t(T.mitCytoYeast);
        else if (s0.symmetry === "oogenesis") mHtml = t(T.mitCytoOog);
        else mHtml = t(s0.cellType === "plant" ? T.mitCytoPlant : T.mitCytoAnimal);
        msg0.className = "cd-card";
        msg0.innerHTML = "<p>" + mHtml + "</p>";
      } else if (s0.mode === "meiosis") {
        pillBtns0.forEach(function (b, idx) {
          b.textContent = T.meiShort[idx];
          if (idx === s0.meiStep) b.setAttribute("aria-current", "step");
          else b.removeAttribute("aria-current");
        });
        chkCross.checked = s0.crossingOver;
        btnFlip1.setAttribute("aria-pressed", s0.flip1 ? "true" : "false");
        btnFlip2.setAttribute("aria-pressed", s0.flip2 ? "true" : "false");
        btnPlay0.disabled = noMotion;

        meiStats.innerHTML =
          '<div class="cd-stat"><small>' + esc(t(T.combosStat)) + '</small><b>2² = 4</b></div>' +
          '<div class="cd-stat"><small>' + esc(t(T.crossStat)) + '</small><b>' + esc(t(s0.crossingOver ? T.onStr : T.offStr)) + '</b></div>' +
          '<div class="cd-stat"><small>' + esc(t(T.uniqueStat)) + '</small><b>' + (s0.crossingOver ? "4 / 4" : "2 / 4") + '</b></div>';

        renderMeiosisSvg();
        msg0.className = "cd-card";
        msg0.innerHTML = "<p>" + t(T.meiDesc[s0.meiStep]) + "</p>";
      } else {
        stopPlay();
        btnNonNorm.setAttribute("aria-pressed", s0.nonMode === "normal" ? "true" : "false");
        btnNonA1.setAttribute("aria-pressed", s0.nonMode === "anaphase1" ? "true" : "false");
        btnNonA2.setAttribute("aria-pressed", s0.nonMode === "anaphase2" ? "true" : "false");
        chkFert.checked = s0.showFert;

        renderNondisjSvg();
        msg0.className = s0.nonMode === "normal" ? "cd-card cd-card--good" : "cd-card cd-card--bad";
        msg0.innerHTML = "<p>" + t(s0.nonMode === "normal" ? T.nonDescNorm : (s0.nonMode === "anaphase1" ? T.nonDescA1 : T.nonDescA2)) + "</p>";
      }
    }

    /* ================= RENDER TAB 1 SVG ================= */
    function cyclinValues(p, cancer) {
      /* Smooth Gaussian-like curves across 0..100 (G1:0-38, S:38-66, G2:66-86, M:86-100) */
      function gauss(x, mu, sig, amp) {
        var d = (x - mu) / sig;
        return amp * Math.exp(-0.5 * d * d);
      }
      var d = clamp(0.15 + 0.65 * (1 - Math.exp(-p / 14)) * (p < 88 ? 1 : Math.max(0.25, 1 - (p - 88) / 14)), 0, 1);
      var e = gauss(p, 35, 10, 0.85);
      var a = gauss(p, 65, 15, 0.90);
      var b = gauss(p, 87, 8.5, 0.96);
      if (p > 93) b *= Math.max(0.05, 1 - (p - 93) / 6);
      if (cancer) {
        d = Math.max(d, 0.78);
        e = Math.max(e, 0.68);
        a = Math.max(a, 0.64);
        b = Math.max(b, 0.72);
      }
      return { D: d, E: e, A: a, B: b };
    }

    function phaseName(p, inG0) {
      if (inG0) return "G₀";
      if (p < 38) return "G₁";
      if (p < 66) return "S";
      if (p < 86) return "G₂";
      return "M";
    }

    function renderCyclinsSvg() {
      svg1.innerHTML = "";
      var p = s1.prog;
      var mutCount = (s1.oncogene ? 1 : 0) + (s1.tsLoss ? 1 : 0);
      var cancer = mutCount === 2;
      var inG0 = s1.inG0 && !cancer;

      /* Left plot: Cyclin concentration curves (x: 34..252, y: 34..206) */
      var Lx = 34, Rx = 252, Ty = 34, By = 206, Wp = Rx - Lx, Hp = By - Ty;
      svg1.appendChild(sv("text", { x: (Lx + Rx) / 2, y: 20, "text-anchor": "middle", "font-size": "13.5", "font-weight": "700", text: t(T.svgCycTitle) }));

      /* Phase background bands */
      var bands = [
        { a: 0, b: 38, lbl: "G₁", bg: "var(--theme-c-soft)" },
        { a: 38, b: 66, lbl: "S", bg: "var(--theme-a-soft)" },
        { a: 66, b: 86, lbl: "G₂", bg: "var(--theme-d-soft)" },
        { a: 86, b: 100, lbl: "M", bg: "var(--ahl-soft)" }
      ];
      bands.forEach(function (bd) {
        var bx = Lx + (bd.a / 100) * Wp;
        var bw = ((bd.b - bd.a) / 100) * Wp;
        svg1.appendChild(sv("rect", { x: bx.toFixed(1), y: Ty, width: bw.toFixed(1), height: Hp, fill: bd.bg, "fill-opacity": "0.48" }));
        svg1.appendChild(sv("text", { x: (bx + bw / 2).toFixed(1), y: By + 17, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: bd.lbl }));
      });

      /* Checkpoints dashed lines */
      [
        { pos: 36, lbl: "G₁" },
        { pos: 84, lbl: "G₂" },
        { pos: 93, lbl: "M" }
      ].forEach(function (ck) {
        var cx = Lx + (ck.pos / 100) * Wp;
        svg1.appendChild(sv("line", { x1: cx.toFixed(1), y1: Ty, x2: cx.toFixed(1), y2: By, stroke: cancer ? "var(--bad)" : "var(--ink-2)", "stroke-width": "1.3", "stroke-dasharray": "4 3" }));
      });

      /* Axes */
      svg1.appendChild(sv("line", { x1: Lx, y1: Ty, x2: Lx, y2: By, stroke: "var(--ink)", "stroke-width": "1.5" }));
      svg1.appendChild(sv("line", { x1: Lx, y1: By, x2: Rx, y2: By, stroke: "var(--ink)", "stroke-width": "1.5" }));
      svg1.appendChild(sv("text", { x: 14, y: (Ty + By) / 2, "text-anchor": "middle", "font-size": "13", "font-weight": "700", transform: "rotate(-90 14 " + ((Ty + By) / 2) + ")", text: t(T.svgCycY) }));

      /* 4 Cyclin curves */
      var curveSpecs = [
        { k: "D", col: "var(--theme-c)" },
        { k: "E", col: "var(--theme-d)" },
        { k: "A", col: "var(--theme-a)" },
        { k: "B", col: "var(--ahl)" }
      ];
      curveSpecs.forEach(function (cs) {
        var pts = [];
        for (var x = 0; x <= 100; x += 2) {
          var vals = cyclinValues(x, cancer);
          var px = Lx + (x / 100) * Wp;
          var py = By - vals[cs.k] * (Hp - 12);
          pts.push(px.toFixed(1) + "," + py.toFixed(1));
        }
        svg1.appendChild(sv("polyline", { fill: "none", stroke: cs.col, "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round", points: pts.join(" ") }));
      });

      /* Active cursor line */
      if (!inG0) {
        var curX = Lx + (p / 100) * Wp;
        svg1.appendChild(sv("line", { x1: curX.toFixed(1), y1: Ty, x2: curX.toFixed(1), y2: By, stroke: "var(--ink)", "stroke-width": "2" }));
        var curVals = cyclinValues(p, cancer);
        curveSpecs.forEach(function (cs) {
          var cy = By - curVals[cs.k] * (Hp - 12);
          svg1.appendChild(sv("circle", { cx: curX.toFixed(1), cy: cy.toFixed(1), r: 3.8, fill: cs.col, stroke: "var(--surface)", "stroke-width": "1.2" }));
        });
      }

      /* Right side: Cell cycle ring + G0 exit + Tumour status (cx=328, cy=114) */
      var rcx = 328, rcy = 108, rr = 52;
      svg1.appendChild(sv("text", { x: rcx, y: 20, "text-anchor": "middle", "font-size": "13.5", "font-weight": "700", text: t(T.svgCycleTitle) }));
      svg1.appendChild(sv("circle", { cx: rcx, cy: rcy, r: rr, fill: "var(--surface-2)", stroke: cancer ? "var(--bad)" : "var(--line-strong)", "stroke-width": "14" }));

      /* G0 loop at top-left of ring */
      svg1.appendChild(sv("circle", { cx: 280, cy: 52, r: 16, fill: inG0 ? "var(--ahl)" : "var(--surface)", stroke: "var(--ahl)", "stroke-width": "2" }));
      svg1.appendChild(sv("text", { x: 280, y: 57, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700", style: "fill:" + (inG0 ? "var(--ahl-ink)" : "var(--ahl)"), text: "G₀" }));

      /* Phase labels around ring */
      svg1.appendChild(sv("text", { x: rcx + 38, y: rcy - 34, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: "G₁" }));
      svg1.appendChild(sv("text", { x: rcx + 42, y: rcy + 42, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: "S" }));
      svg1.appendChild(sv("text", { x: rcx - 42, y: rcy + 42, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: "G₂" }));
      svg1.appendChild(sv("text", { x: rcx - 38, y: rcy - 34, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: "M" }));

      /* Active angle dot on ring (top = -90 deg = G1 start) */
      if (!inG0) {
        var ang = (-90 + (p / 100) * 360) * Math.PI / 180;
        var dx = rcx + rr * Math.cos(ang);
        var dy = rcy + rr * Math.sin(ang);
        svg1.appendChild(sv("circle", { cx: dx.toFixed(1), cy: dy.toFixed(1), r: 7.5, fill: cancer ? "var(--bad)" : "var(--accent)", stroke: "var(--surface)", "stroke-width": "2" }));
      }
      svg1.appendChild(sv("text", { x: rcx, y: rcy + 5, "text-anchor": "middle", "font-size": "15", "font-weight": "800", text: phaseName(p, inG0) }));

      /* Bottom status bar in right/bottom space */
      var boxCol = cancer ? "var(--bad)" : (mutCount === 1 ? "var(--warn)" : "var(--good)");
      var boxBg = cancer ? "var(--bad-soft)" : (mutCount === 1 ? "var(--warn-soft)" : "var(--good-soft)");
      var stHead = cancer ? t(T.svgStUnc) : (mutCount === 1 ? t(T.svgSt1Hit) : t(T.svgStCtrl));
      var stSub = cancer ? t(T.svgStUncSub) : (mutCount === 1 ? t(T.svgSt1HitSub) : t(T.svgStCtrlSub));
      svg1.appendChild(sv("rect", { x: 256, y: 184, width: 140, height: 54, rx: 4, fill: boxBg, stroke: boxCol, "stroke-width": "1.6" }));
      svg1.appendChild(sv("text", { x: 326, y: 204, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:" + boxCol, text: stHead }));
      svg1.appendChild(sv("text", { x: 326, y: 224, "text-anchor": "middle", "font-size": "12", "font-weight": "700", text: stSub }));

      leg1.innerHTML =
        '<li><i class="cd-sw cd-sw--line" style="border-top-color:var(--theme-c)"></i>' + esc(t(T.legCycD)) + '</li>' +
        '<li><i class="cd-sw cd-sw--line" style="border-top-color:var(--theme-d)"></i>' + esc(t(T.legCycE)) + '</li>' +
        '<li><i class="cd-sw cd-sw--line" style="border-top-color:var(--theme-a)"></i>' + esc(t(T.legCycA)) + '</li>' +
        '<li><i class="cd-sw cd-sw--line" style="border-top-color:var(--ahl)"></i>' + esc(t(T.legCycB)) + '</li>';
    }

    function renderMitoticIndexSvg() {
      svg1.innerHTML = "";

      /* Left: Microscope circular field of view (cx=150, cy=132, r=114) */
      svg1.appendChild(sv("circle", { cx: 150, cy: 132, r: 118, fill: "var(--surface-2)", stroke: "var(--ink)", "stroke-width": "3" }));
      svg1.appendChild(sv("text", { x: 30, y: 24, "font-size": "12", "font-weight": "700", text: t(T.svgFov) }));

      var selectedObj = s1.cells[0];
      s1.cells.forEach(function (c) {
        if (c.id === s1.selectedCellId) selectedObj = c;
      });

      s1.cells.forEach(function (c) {
        var isSel = c.id === selectedObj.id;
        var inMit = c.phase !== "I";
        var g = sv("g", {
          class: "cd-cell-hit",
          role: "button",
          tabindex: "0",
          "aria-label": t(T.svgCellWord) + " " + c.id + " (" + t(T.phaseFull[c.phase]) + ")"
        });
        var boxFill = isSel ? "var(--accent-soft)" : (inMit ? "var(--theme-b-soft)" : "var(--surface)");
        var boxStroke = isSel ? "var(--accent)" : (inMit ? "var(--theme-b)" : "var(--line-strong)");
        g.appendChild(sv("rect", {
          x: c.x - 18, y: c.y - 17, width: 36, height: 34, rx: 6,
          fill: boxFill, stroke: boxStroke, "stroke-width": isSel ? "2.6" : "1.4"
        }));

        /* Draw cytological phase inside cell */
        if (c.phase === "I") {
          g.appendChild(sv("circle", { cx: c.x, cy: c.y, r: 8.5, fill: "var(--accent-soft)", stroke: "var(--ink-2)", "stroke-width": "1.3" }));
          g.appendChild(sv("circle", { cx: c.x + 2, cy: c.y - 1, r: 2, fill: "var(--ink-2)" }));
        } else if (c.phase === "P") {
          g.appendChild(sv("circle", { cx: c.x, cy: c.y, r: 9.5, fill: "none", stroke: "var(--muted)", "stroke-width": "1", "stroke-dasharray": "3 2" }));
          g.appendChild(sv("path", { d: "M" + (c.x - 5) + "," + (c.y - 4) + " L" + (c.x + 2) + "," + (c.y + 4) + " M" + (c.x + 4) + "," + (c.y - 5) + " L" + (c.x - 2) + "," + (c.y + 5), stroke: "var(--theme-b)", "stroke-width": "2.2", "stroke-linecap": "round" }));
        } else if (c.phase === "M") {
          g.appendChild(sv("line", { x1: c.x - 10, y1: c.y, x2: c.x + 10, y2: c.y, stroke: "var(--line-strong)", "stroke-width": "0.9" }));
          [-4, 0, 4].forEach(function (dx) {
            g.appendChild(sv("line", { x1: c.x + dx, y1: c.y - 7, x2: c.x + dx, y2: c.y + 7, stroke: "var(--theme-b)", "stroke-width": "2.2", "stroke-linecap": "round" }));
          });
        } else if (c.phase === "A") {
          g.appendChild(sv("path", { d: "M" + (c.x - 9) + "," + (c.y - 5) + " L" + (c.x - 5) + "," + c.y + " L" + (c.x - 9) + "," + (c.y + 5), fill: "none", stroke: "var(--theme-b)", "stroke-width": "2.2", "stroke-linecap": "round" }));
          g.appendChild(sv("path", { d: "M" + (c.x + 9) + "," + (c.y - 5) + " L" + (c.x + 5) + "," + c.y + " L" + (c.x + 9) + "," + (c.y + 5), fill: "none", stroke: "var(--theme-b)", "stroke-width": "2.2", "stroke-linecap": "round" }));
        } else {
          g.appendChild(sv("circle", { cx: c.x - 7, cy: c.y, r: 5.5, fill: "var(--accent-soft)", stroke: "var(--theme-b)", "stroke-width": "1.5" }));
          g.appendChild(sv("circle", { cx: c.x + 7, cy: c.y, r: 5.5, fill: "var(--accent-soft)", stroke: "var(--theme-b)", "stroke-width": "1.5" }));
          g.appendChild(sv("line", { x1: c.x, y1: c.y - 12, x2: c.x, y2: c.y + 12, stroke: "var(--line-strong)", "stroke-width": "1.2", "stroke-dasharray": "2 2" }));
        }

        function pickCell() {
          s1.selectedCellId = c.id;
          renderTab1();
        }
        g.addEventListener("click", pickCell);
        g.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); pickCell(); }
        });
        svg1.appendChild(g);
      });

      /* Right side: Inspected cell zoomed card + Live MI equation */
      svg1.appendChild(sv("rect", { x: 278, y: 18, width: 116, height: 140, rx: 4, fill: "var(--surface)", stroke: "var(--line-strong)", "stroke-width": "1.5" }));
      svg1.appendChild(sv("text", { x: 336, y: 36, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: t(T.svgCellWord) + " " + selectedObj.id }));
      svg1.appendChild(sv("text", { x: 336, y: 54, "text-anchor": "middle", "font-size": "13", "font-weight": "800", style: "fill:" + (selectedObj.phase === "I" ? "var(--ink)" : "var(--theme-b)"), text: t(T.phaseFull[selectedObj.phase]).split(" (")[0].split("(")[0] }));

      /* Zoomed cell diagram */
      var zx = 336, zy = 106;
      svg1.appendChild(sv("rect", { x: zx - 30, y: zy - 28, width: 60, height: 56, rx: 8, fill: selectedObj.phase === "I" ? "var(--surface-2)" : "var(--theme-b-soft)", stroke: "var(--ink-2)", "stroke-width": "1.8" }));
      if (selectedObj.phase === "I") {
        svg1.appendChild(sv("circle", { cx: zx, cy: zy, r: 16, fill: "var(--accent-soft)", stroke: "var(--ink-2)", "stroke-width": "1.6" }));
        svg1.appendChild(sv("circle", { cx: zx + 4, cy: zy - 3, r: 3.5, fill: "var(--ink-2)" }));
      } else if (selectedObj.phase === "P") {
        svg1.appendChild(sv("circle", { cx: zx, cy: zy, r: 18, fill: "none", stroke: "var(--muted)", "stroke-width": "1.4", "stroke-dasharray": "4 3" }));
        drawRepChr(svg1, zx - 6, zy - 4, 18, "var(--theme-b)", -20);
        drawRepChr(svg1, zx + 7, zy + 4, 16, "var(--theme-b)", 25);
      } else if (selectedObj.phase === "M") {
        svg1.appendChild(sv("line", { x1: zx, y1: zy - 22, x2: zx, y2: zy + 22, stroke: "var(--line-strong)", "stroke-dasharray": "3 2" }));
        drawRepChr(svg1, zx, zy - 12, 14, "var(--theme-b)", 90);
        drawRepChr(svg1, zx, zy, 14, "var(--theme-b)", 90);
        drawRepChr(svg1, zx, zy + 12, 14, "var(--theme-b)", 90);
      } else if (selectedObj.phase === "A") {
        drawSingleChr(svg1, zx - 11, zy - 8, 12, "var(--theme-b)", 65);
        drawSingleChr(svg1, zx - 11, zy + 8, 12, "var(--theme-b)", 115);
        drawSingleChr(svg1, zx + 11, zy - 8, 12, "var(--theme-b)", 115);
        drawSingleChr(svg1, zx + 11, zy + 8, 12, "var(--theme-b)", 65);
      } else {
        svg1.appendChild(sv("circle", { cx: zx - 12, cy: zy, r: 10, fill: "var(--accent-soft)", stroke: "var(--theme-b)", "stroke-width": "1.6" }));
        svg1.appendChild(sv("circle", { cx: zx + 12, cy: zy, r: 10, fill: "var(--accent-soft)", stroke: "var(--theme-b)", "stroke-width": "1.6" }));
      }

      /* Live Mitotic Index readout box */
      var mitCount = s1.cells.filter(function (c) { return c.phase !== "I"; }).length;
      var miVal = (mitCount / 20).toFixed(2);
      svg1.appendChild(sv("rect", { x: 278, y: 170, width: 116, height: 74, rx: 4, fill: "var(--accent-soft)", stroke: "var(--accent)", "stroke-width": "1.6" }));
      svg1.appendChild(sv("text", { x: 336, y: 190, "text-anchor": "middle", "font-size": "12", "font-weight": "700", style: "fill:var(--accent-ink)", text: t(T.miFormulaLbl) }));
      svg1.appendChild(sv("text", { x: 336, y: 210, "text-anchor": "middle", "font-size": "13", "font-weight": "700", text: mitCount + " / 20 = " + miVal }));
      svg1.appendChild(sv("text", { x: 336, y: 230, "text-anchor": "middle", "font-size": "12.5", "font-weight": "700", style: "fill:var(--muted)", text: "(" + (mitCount * 5) + "%)" }));

      leg1.innerHTML =
        '<li><i class="cd-sw" style="background:var(--surface);border-color:var(--line-strong)"></i>' + esc(t(T.legInter)) + '</li>' +
        '<li><i class="cd-sw" style="background:var(--theme-b-soft);border-color:var(--theme-b)"></i>' + esc(t(T.legMit)) + '</li>' +
        '<li><i class="cd-sw" style="background:var(--accent-soft);border-color:var(--accent)"></i>' + esc(t(T.legInsp)) + '</li>';
    }

    function renderTab1() {
      btnCycMode.setAttribute("aria-pressed", s1.mode === "cyclins" ? "true" : "false");
      btnMiMode.setAttribute("aria-pressed", s1.mode === "mitotic-index" ? "true" : "false");

      cycCtrl.hidden = s1.mode !== "cyclins";
      miCtrl.hidden = s1.mode !== "mitotic-index";

      if (s1.mode === "cyclins") {
        var mutCount = (s1.oncogene ? 1 : 0) + (s1.tsLoss ? 1 : 0);
        var cancer = mutCount === 2;
        var ph = phaseName(s1.prog, s1.inG0 && !cancer);
        slProg.value = String(s1.prog);
        slOut.textContent = ph;

        pJumpBtns.forEach(function (item) {
          var active = !s1.inG0 && ph === item.cfg.lbl;
          item.btn.setAttribute("aria-pressed", active ? "true" : "false");
        });
        btnG0.setAttribute("aria-pressed", (s1.inG0 && !cancer) ? "true" : "false");
        btnG0.disabled = cancer;

        chkProto.checked = s1.oncogene;
        chkTs.checked = s1.tsLoss;

        renderCyclinsSvg();

        var tmpl = cancer ? T.cycCancer : (mutCount === 1 ? T.cycOneMut : (s1.inG0 ? T.cycG0 : T.cycNormal));
        msg1.className = cancer ? "cd-card cd-card--bad" : (mutCount === 1 ? "cd-card cd-card--warn" : (s1.inG0 ? "cd-card cd-card--ahl" : "cd-card"));
        msg1.innerHTML = "<p>" + fmt(t(tmpl), { phase: ph }) + "</p>";
      } else {
        btnMiOnion.setAttribute("aria-pressed", s1.miPreset === "onion" ? "true" : "false");
        btnMiNorm.setAttribute("aria-pressed", s1.miPreset === "normal" ? "true" : "false");
        btnMiTum.setAttribute("aria-pressed", s1.miPreset === "tumour" ? "true" : "false");

        var counts = { I: 0, P: 0, M: 0, A: 0, T: 0 };
        var selCell = s1.cells[0];
        s1.cells.forEach(function (c) {
          counts[c.phase]++;
          if (c.id === s1.selectedCellId) selCell = c;
        });
        var inMit = 20 - counts.I;
        var miStr = (inMit / 20).toFixed(2);

        miStats.innerHTML =
          '<div class="cd-stat"><small>' + esc(t(T.miInMitLbl)) + '</small><b>' + inMit + ' / 20</b></div>' +
          '<div class="cd-stat"><small>' + esc(t(T.miInterLbl)) + '</small><b>' + counts.I + ' / 20</b></div>' +
          '<div class="cd-stat"><small>' + esc(t(T.miFormulaLbl)) + '</small><b>' + miStr + '</b></div>';

        miTally.innerHTML =
          '<div><small>' + T.miShortI + '</small><b>' + counts.I + '</b></div>' +
          '<div><small>' + T.miShortP + '</small><b>' + counts.P + '</b></div>' +
          '<div><small>' + T.miShortM + '</small><b>' + counts.M + '</b></div>' +
          '<div><small>' + T.miShortA + '</small><b>' + counts.A + '</b></div>' +
          '<div><small>' + T.miShortT + '</small><b>' + counts.T + '</b></div>';

        renderMitoticIndexSvg();

        var diagTmpl = s1.miPreset === "tumour" ? T.miDiagTumour : (s1.miPreset === "normal" ? T.miDiagNormal : T.miDiagOnion);
        msg1.className = s1.miPreset === "tumour" ? "cd-card cd-card--bad" : (s1.miPreset === "normal" ? "cd-card cd-card--good" : "cd-card");
        msg1.innerHTML = "<p><strong>" + esc(t(T.svgCellWord)) + " " + selCell.id + " — " + esc(t(T.phaseFull[selCell.phase])) + ":</strong> " +
          esc(t(T.phaseCue[selCell.phase])) + "</p><p>" + esc(fmt(t(diagTmpl), { mi: miStr })) + "</p>";
      }
    }

    /* ================= TAB SWITCHING ================= */
    function setTab(nextTab) {
      tab = nextTab === 1 ? 1 : 0;
      if (tab !== 0) stopPlay();
      tabBtns.forEach(function (b, i) { b.setAttribute("aria-selected", i === tab ? "true" : "false"); });
      view0.hidden = tab !== 0;
      view1.hidden = tab !== 1;
    }

    /* ================= BINDINGS ================= */
    on(tabBtn0, "click", function () { setTab(0); });
    on(tabBtn1, "click", function () { setTab(1); });
    on(tabsBar, "keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "Home" && e.key !== "End") return;
      e.preventDefault();
      var next = (e.key === "Home") ? 0 : (e.key === "End" ? 1 : (tab + 1) % 2);
      setTab(next);
      if (tabBtns[next] && typeof tabBtns[next].focus === "function") tabBtns[next].focus();
    });

    on(btnMit, "click", function () { stopPlay(); s0.mode = "mitosis"; renderTab0(); });
    on(btnMei, "click", function () { stopPlay(); s0.mode = "meiosis"; renderTab0(); });
    on(btnNon, "click", function () { stopPlay(); s0.mode = "nondisj"; renderTab0(); });

    on(btnPrev0, "click", function () {
      stopPlay();
      if (s0.mode === "mitosis") s0.mitStep = (s0.mitStep + 5) % 6;
      else if (s0.mode === "meiosis") s0.meiStep = (s0.meiStep + 5) % 6;
      renderTab0();
    });
    on(btnNext0, "click", function () {
      stopPlay();
      if (s0.mode === "mitosis") s0.mitStep = (s0.mitStep + 1) % 6;
      else if (s0.mode === "meiosis") s0.meiStep = (s0.meiStep + 1) % 6;
      renderTab0();
    });
    on(btnPlay0, "click", function () {
      if (playing) stopPlay(); else startPlay();
    });

    on(btnAnim, "click", function () { stopPlay(); s0.cellType = "animal"; if (s0.symmetry !== "equal") s0.symmetry = "equal"; s0.mitStep = 5; renderTab0(); });
    on(btnPlant, "click", function () { stopPlay(); s0.cellType = "plant"; s0.symmetry = "equal"; s0.mitStep = 5; renderTab0(); });
    on(btnSymEq, "click", function () { stopPlay(); s0.symmetry = "equal"; s0.mitStep = 5; renderTab0(); });
    on(btnSymY, "click", function () { stopPlay(); s0.symmetry = "yeast"; s0.mitStep = 5; renderTab0(); });
    on(btnSymO, "click", function () { stopPlay(); s0.symmetry = "oogenesis"; s0.mitStep = 5; renderTab0(); });

    on(chkCross, "change", function () { s0.crossingOver = chkCross.checked; renderTab0(); });
    on(btnFlip1, "click", function () { s0.flip1 = !s0.flip1; renderTab0(); });
    on(btnFlip2, "click", function () { s0.flip2 = !s0.flip2; renderTab0(); });

    on(btnNonNorm, "click", function () { s0.nonMode = "normal"; renderTab0(); });
    on(btnNonA1, "click", function () { s0.nonMode = "anaphase1"; renderTab0(); });
    on(btnNonA2, "click", function () { s0.nonMode = "anaphase2"; renderTab0(); });
    on(chkFert, "change", function () { s0.showFert = chkFert.checked; renderTab0(); });

    on(btnCycMode, "click", function () { s1.mode = "cyclins"; renderTab1(); });
    on(btnMiMode, "click", function () { s1.mode = "mitotic-index"; renderTab1(); });

    on(slProg, "input", function () {
      s1.inG0 = false;
      s1.prog = clamp(parseInt(slProg.value, 10) || 0, 0, 100);
      renderTab1();
    });
    on(btnG0, "click", function () { s1.inG0 = !s1.inG0; renderTab1(); });
    on(chkProto, "change", function () { s1.oncogene = chkProto.checked; renderTab1(); });
    on(chkTs, "change", function () { s1.tsLoss = chkTs.checked; renderTab1(); });

    on(btnMiOnion, "click", function () { s1.miPreset = "onion"; s1.miSeed = 0; s1.cells = buildField("onion", 0); s1.selectedCellId = 1; renderTab1(); });
    on(btnMiNorm, "click", function () { s1.miPreset = "normal"; s1.miSeed = 0; s1.cells = buildField("normal", 0); s1.selectedCellId = 1; renderTab1(); });
    on(btnMiTum, "click", function () { s1.miPreset = "tumour"; s1.miSeed = 0; s1.cells = buildField("tumour", 0); s1.selectedCellId = 1; renderTab1(); });
    on(btnNewField, "click", function () { s1.miSeed++; s1.cells = buildField(s1.miPreset, s1.miSeed); s1.selectedCellId = 1; renderTab1(); });

    if (typeof IntersectionObserver === "function") {
      io = new IntersectionObserver(function (entries) {
        isVisible = entries.some(function (en) { return en.isIntersecting; });
        if (!isVisible && playing) stopPlay();
      });
      io.observe(host);
    }

    renderTab0();
    renderTab1();
    setTab(tab);

    return function cleanup() {
      stopPlay();
      if (io) { try { io.disconnect(); } catch (e) { /* ignore */ } io = null; }
      var arr = listeners.slice();
      listeners = [];
      for (var i = 0; i < arr.length; i++) {
        try { arr[i](); } catch (e) { /* ignore */ }
      }
    };
  }

  IB.registerWidget("cell-division", {
    title: L("Cell & nuclear division", "細胞分裂と核分裂", "細胞與核分裂", "세포와 핵분열"),
    mount: mount
  });
})();
