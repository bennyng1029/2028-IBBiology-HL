/* D3.2 Inheritance — IB Biology (first assessment 2025). Original explanations; see docs/syllabus-d.md for the guide statements. */
(function () {
  var L = function (en, ja, zh) { return { en: en, ja: ja, zh: zh }; };

  function pedigreeBodySvg(lang) {
    var T = {
      aria: {
        en: "Three-generation pedigree chart showing X-linked recessive haemophilia inheritance with standard male square and female circle symbols",
        ja: "X連鎖潜性遺伝（血友病）の3世代家系図。標準的な男性（四角）と女性（丸）の記号を使用",
        zh: "顯示 X 連鎖隱性遺傳（血友病）的三代譜系圖，採用標準男性正方形與女性圓形符號"
      },
      gen1: { en: "Gen I", ja: "第I世代", zh: "第 I 代" },
      gen2: { en: "Gen II", ja: "第II世代", zh: "第 II 代" },
      gen3: { en: "Gen III", ja: "第III世代", zh: "第 III 代" },
      unaffectedM: { en: "Unaffected male", ja: "非発症男性", zh: "未患病男性" },
      affectedM: { en: "Affected male (XʰY)", ja: "発症男性 (XʰY)", zh: "患病男性 (XʰY)" },
      unaffectedF: { en: "Unaffected female", ja: "非発症女性", zh: "未患病女性" },
      carrierF: { en: "Carrier female (XᴴXʰ)", ja: "保因者女性 (XᴴXʰ)", zh: "攜帶者女性 (XᴴXʰ)" },
      cap: {
        en: "Pedigree chart illustrating X-linked recessive inheritance (e.g. haemophilia): unaffected carrier female I-2 passes Xʰ to son II-2 (affected) and daughter II-3 (carrier), who passes Xʰ to son III-1 (affected).",
        ja: "X連鎖潜性遺伝（血友病など）の家系図例：非発症の保因者女性 I-2 から息子 II-2（発症）と娘 II-3（保因者）へ Xʰ が伝わり、II-3 の息子 III-1 が発症しています。",
        zh: "X 連鎖隱性遺傳（如血友病）譜系圖示例：未患病的攜帶者女性 I-2 把 Xʰ 傳給兒子 II-2（患病）與女兒 II-3（攜帶者），II-3 再把 Xʰ 傳給兒子 III-1（患病）。"
      }
    };
    var l = function (k) { return T[k][lang] || T[k].en; };
    return '<figure><svg viewBox="0 0 520 250" width="100%" role="img" aria-label="' + l("aria") + '" style="max-width:560px;font-family:var(--font-body,sans-serif)">' +
      '<rect x="6" y="6" width="508" height="238" rx="4" fill="var(--surface-2,#edf1f6)" stroke="var(--line,#d3dae5)"/>' +
      /* Generation labels */
      '<g font-size="10.5" fill="var(--muted,#566376)" font-weight="700">' +
      '<text x="16" y="42">' + l("gen1") + '</text><text x="16" y="108">' + l("gen2") + '</text><text x="16" y="176">' + l("gen3") + '</text>' +
      '</g>' +
      /* Pedigree connector lines */
      '<g stroke="var(--ink,#101826)" stroke-width="1.6" fill="none">' +
      '<line x1="176" y1="38" x2="256" y2="38"/>' + /* I-1 to I-2 */
      '<line x1="216" y1="38" x2="216" y2="68"/>' +
      '<line x1="116" y1="68" x2="296" y2="68"/>' + /* Gen II sibling bar */
      '<line x1="116" y1="68" x2="116" y2="88"/>' +
      '<line x1="206" y1="68" x2="206" y2="88"/>' +
      '<line x1="296" y1="68" x2="296" y2="88"/>' +
      '<line x1="312" y1="104" x2="380" y2="104"/>' + /* II-3 to II-4 */
      '<line x1="346" y1="104" x2="346" y2="134"/>' +
      '<line x1="306" y1="134" x2="386" y2="134"/>' + /* Gen III sibling bar */
      '<line x1="306" y1="134" x2="306" y2="156"/>' +
      '<line x1="386" y1="134" x2="386" y2="156"/>' +
      '</g>' +
      /* Gen I: I-1 unaffected male, I-2 carrier female (dot inside) */
      '<rect x="144" y="22" width="32" height="32" fill="var(--surface,#ffffff)" stroke="var(--ink,#101826)" stroke-width="1.8"/>' +
      '<circle cx="272" cy="38" r="16" fill="var(--surface,#ffffff)" stroke="var(--ink,#101826)" stroke-width="1.8"/>' +
      '<circle cx="272" cy="38" r="5" fill="var(--ahl,#6238cc)"/>' +
      /* Gen II: II-1 unaffected female, II-2 affected male, II-3 carrier female, II-4 unaffected male */
      '<circle cx="116" cy="104" r="16" fill="var(--surface,#ffffff)" stroke="var(--ink,#101826)" stroke-width="1.8"/>' +
      '<rect x="190" y="88" width="32" height="32" fill="var(--accent,#0a6c7d)" stroke="var(--ink,#101826)" stroke-width="1.8"/>' +
      '<circle cx="296" cy="104" r="16" fill="var(--surface,#ffffff)" stroke="var(--ink,#101826)" stroke-width="1.8"/>' +
      '<circle cx="296" cy="104" r="5" fill="var(--ahl,#6238cc)"/>' +
      '<rect x="380" y="88" width="32" height="32" fill="var(--surface,#ffffff)" stroke="var(--ink,#101826)" stroke-width="1.8"/>' +
      /* Gen III: III-1 affected male, III-2 unaffected female */
      '<rect x="290" y="156" width="32" height="32" fill="var(--accent,#0a6c7d)" stroke="var(--ink,#101826)" stroke-width="1.8"/>' +
      '<circle cx="386" cy="172" r="16" fill="var(--surface,#ffffff)" stroke="var(--ink,#101826)" stroke-width="1.8"/>' +
      /* Individual labels */
      '<g font-size="10" fill="var(--ink-2,#364254)" font-weight="700" text-anchor="middle">' +
      '<text x="160" y="17">I-1</text><text x="272" y="17">I-2</text>' +
      '<text x="92" y="108">II-1</text><text x="178" y="108">II-2</text><text x="270" y="108">II-3</text><text x="424" y="108">II-4</text>' +
      '<text x="272" y="176">III-1</text><text x="415" y="176">III-2</text>' +
      '</g>' +
      /* Legend at bottom */
      '<g font-size="10" fill="var(--ink,#101826)">' +
      '<rect x="18" y="210" width="14" height="14" fill="var(--surface,#ffffff)" stroke="var(--ink,#101826)" stroke-width="1.4"/><text x="37" y="221">' + l("unaffectedM") + '</text>' +
      '<rect x="134" y="210" width="14" height="14" fill="var(--accent,#0a6c7d)" stroke="var(--ink,#101826)" stroke-width="1.4"/><text x="153" y="221">' + l("affectedM") + '</text>' +
      '<circle cx="262" cy="217" r="7" fill="var(--surface,#ffffff)" stroke="var(--ink,#101826)" stroke-width="1.4"/><text x="274" y="221">' + l("unaffectedF") + '</text>' +
      '<circle cx="380" cy="217" r="7" fill="var(--surface,#ffffff)" stroke="var(--ink,#101826)" stroke-width="1.4"/><circle cx="380" cy="217" r="2.8" fill="var(--ahl,#6238cc)"/><text x="392" y="221">' + l("carrierF") + '</text>' +
      '</g></svg><figcaption>' + l("cap") + '</figcaption></figure>';
  }

  function boxplotSvg(lang) {
    var T = {
      aria: {
        en: "Scaled box-and-whisker plot of student heights in cm showing minimum, Q1, median, Q3, upper whisker, IQR and an outlier at 198 cm",
        ja: "生徒の身長 (cm) の箱ひげ図。最小値、Q1、中央値、Q3、ひげ、四分位範囲 (IQR)、外れ値 (198 cm) を示す",
        zh: "按比例繪製的學生身高（cm）箱形圖，顯示最小值、Q1、中位數、Q3、上鬚線、四分位距 (IQR) 及 198 cm 異常值"
      },
      title: { en: "Student height distribution (n = 15)", ja: "生徒の身長分布 (n = 15)", zh: "學生身高分布 (n = 15)" },
      xAxis: { en: "Height / cm", ja: "身長 / cm", zh: "身高 / cm" },
      minL: { en: "Min 156", ja: "最小 156", zh: "最小 156" },
      q1L: { en: "Q1 163", ja: "Q1 163", zh: "Q1 163" },
      medL: { en: "Median 170", ja: "中央値 170", zh: "中位數 170" },
      q3L: { en: "Q3 176", ja: "Q3 176", zh: "Q3 176" },
      maxL: { en: "179 (non-outlier max)", ja: "179 (外れ値除く最大)", zh: "179 (非異常最大值)" },
      fenceL: { en: "Fence 195.5", ja: "境界 195.5", zh: "界線 195.5" },
      outL: { en: "Outlier 198", ja: "外れ値 198", zh: "異常值 198" },
      iqrL: { en: "IQR = 13 cm", ja: "IQR = 13 cm", zh: "IQR = 13 cm" },
      cap: {
        en: "Scale-accurate box-and-whisker plot: IQR = 176 − 163 = 13 cm, so upper outlier threshold = 176 + (1.5 × 13) = 195.5 cm. The measurement at 198 cm exceeds 195.5 cm and is plotted separately as an outlier.",
        ja: "縮尺通りの箱ひげ図：IQR = 176 − 163 = 13 cm なので、上側の外れ値境界は 176 + (1.5 × 13) = 195.5 cm です。198 cm はこれを超えるため外れ値として点で表し、ひげは 179 cm で止めます。",
        zh: "按比例繪製的箱形圖：IQR = 176 − 163 = 13 cm，故上異常值界線為 176 + (1.5 × 13) = 195.5 cm。198 cm 超過此界線，因此單獨標記為異常值點，上鬚線停於 179 cm。"
      }
    };
    var l = function (k) { return T[k][lang] || T[k].en; };
    /* Scale: x = 45 + (val - 150) * 7.2 ; val range 150..205 -> 45..441 */
    return '<figure><svg viewBox="0 0 475 205" width="100%" role="img" aria-label="' + l("aria") + '" style="max-width:540px;font-family:var(--font-body,sans-serif)">' +
      '<rect x="6" y="6" width="463" height="193" rx="4" fill="var(--surface-2,#edf1f6)" stroke="var(--line,#d3dae5)"/>' +
      '<text x="238" y="25" font-size="11.5" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">' + l("title") + '</text>' +
      /* Upper outlier fence dashed line at 195.5 -> x=372.6 */
      '<line x1="372.6" y1="36" x2="372.6" y2="146" stroke="var(--bad,#b93227)" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<text x="369" y="45" font-size="9.5" text-anchor="end" fill="var(--bad,#b93227)" font-weight="700">' + l("fenceL") + '</text>' +
      /* Whisker lines: min=156 (88.2) to Q1=163 (138.6), Q3=176 (232.2) to 179 (253.8) */
      '<line x1="88.2" y1="74" x2="88.2" y2="106" stroke="var(--ink,#101826)" stroke-width="2"/>' +
      '<line x1="88.2" y1="90" x2="138.6" y2="90" stroke="var(--ink,#101826)" stroke-width="2"/>' +
      '<line x1="232.2" y1="90" x2="253.8" y2="90" stroke="var(--ink,#101826)" stroke-width="2"/>' +
      '<line x1="253.8" y1="74" x2="253.8" y2="106" stroke="var(--ink,#101826)" stroke-width="2"/>' +
      /* IQR box: Q1=138.6 to Q3=232.2 (width 93.6), median=170 (189.0) */
      '<rect x="138.6" y="64" width="93.6" height="52" fill="var(--accent-soft,#dceff2)" stroke="var(--accent,#0a6c7d)" stroke-width="2"/>' +
      '<line x1="189" y1="64" x2="189" y2="116" stroke="var(--ink,#101826)" stroke-width="2.6"/>' +
      /* Outlier dot at 198 -> x=390.6 */
      '<circle cx="390.6" cy="90" r="5" fill="var(--bad,#b93227)" stroke="var(--surface,#ffffff)" stroke-width="1.5"/>' +
      /* IQR bracket above box */
      '<path d="M 138.6 54 L 138.6 48 L 232.2 48 L 232.2 54" fill="none" stroke="var(--accent-ink,#075363)" stroke-width="1.3"/>' +
      '<text x="185.4" y="43" font-size="10" text-anchor="middle" fill="var(--accent-ink,#075363)" font-weight="700">' + l("iqrL") + '</text>' +
      /* Point labels */
      '<g font-size="9.5" fill="var(--ink,#101826)" text-anchor="middle">' +
      '<text x="88.2" y="124">' + l("minL") + '</text>' +
      '<text x="138.6" y="135">' + l("q1L") + '</text>' +
      '<text x="189" y="124" font-weight="700">' + l("medL") + '</text>' +
      '<text x="232.2" y="135">' + l("q3L") + '</text>' +
      '<text x="266" y="64">' + l("maxL") + '</text>' +
      '<text x="396" y="77" fill="var(--bad,#b93227)" font-weight="700">' + l("outL") + '</text>' +
      '</g>' +
      /* Number line axis */
      '<line x1="45" y1="152" x2="445" y2="152" stroke="var(--ink,#101826)" stroke-width="1.4"/>' +
      '<g stroke="var(--ink,#101826)" stroke-width="1.2">' +
      '<line x1="45" y1="152" x2="45" y2="157"/><line x1="117" y1="152" x2="117" y2="157"/>' +
      '<line x1="189" y1="152" x2="189" y2="157"/><line x1="261" y1="152" x2="261" y2="157"/>' +
      '<line x1="333" y1="152" x2="333" y2="157"/><line x1="405" y1="152" x2="405" y2="157"/>' +
      '</g>' +
      '<g font-size="10.5" fill="var(--ink,#101826)" text-anchor="middle">' +
      '<text x="45" y="170">150</text><text x="117" y="170">160</text><text x="189" y="170">170</text>' +
      '<text x="261" y="170">180</text><text x="333" y="170">190</text><text x="405" y="170">200</text>' +
      '<text x="245" y="189" font-size="11" font-weight="700">' + l("xAxis") + '</text>' +
      '</g></svg><figcaption>' + l("cap") + '</figcaption></figure>';
  }

  function quizPedigreeSvg(lang) {
    var T = {
      aria: {
        en: "Three-generation human pedigree chart showing unaffected parents I-1 and I-2 having affected daughter II-2, and affected mother II-4 with unaffected father II-5 having unaffected son III-1 and affected daughter III-2",
        ja: "3世代のヒト家系図。非発症の両親 I-1・I-2 から発症した娘 II-2 が生まれ、発症した母 II-4 と非発症の父 II-5 から非発症の息子 III-1 と発症した娘 III-2 が生まれている",
        zh: "三代人類譜系圖：未患病父母 I-1 與 I-2 生出患病女兒 II-2；患病母親 II-4 與未患病父親 II-5 生出未患病兒子 III-1 與患病女兒 III-2"
      },
      unM: { en: "Unaffected male", ja: "非発症男性", zh: "未患病男性" },
      afM: { en: "Affected male", ja: "発症男性", zh: "患病男性" },
      unF: { en: "Unaffected female", ja: "非発症女性", zh: "未患病女性" },
      afF: { en: "Affected female", ja: "発症女性", zh: "患病女性" }
    };
    var l = function (k) { return T[k][lang] || T[k].en; };
    return '<svg viewBox="0 0 460 225" width="100%" role="img" aria-label="' + l("aria") + '" style="max-width:480px;font-family:var(--font-body,sans-serif)">' +
      '<g stroke="var(--ink,#101826)" stroke-width="1.6" fill="none">' +
      '<line x1="176" y1="34" x2="256" y2="34"/>' +
      '<line x1="216" y1="34" x2="216" y2="62"/>' +
      '<line x1="90" y1="62" x2="320" y2="62"/>' +
      '<line x1="90" y1="62" x2="90" y2="82"/>' +
      '<line x1="170" y1="62" x2="170" y2="82"/>' +
      '<line x1="250" y1="62" x2="250" y2="82"/>' +
      '<line x1="320" y1="62" x2="320" y2="82"/>' +
      '<line x1="336" y1="98" x2="394" y2="98"/>' +
      '<line x1="365" y1="98" x2="365" y2="128"/>' +
      '<line x1="325" y1="128" x2="405" y2="128"/>' +
      '<line x1="325" y1="128" x2="325" y2="148"/>' +
      '<line x1="405" y1="128" x2="405" y2="148"/>' +
      '</g>' +
      /* Gen I: I-1 unaffected male, I-2 unaffected female */
      '<rect x="146" y="18" width="30" height="30" fill="var(--surface,#ffffff)" stroke="var(--ink,#101826)" stroke-width="1.8"/>' +
      '<circle cx="271" cy="34" r="15" fill="var(--surface,#ffffff)" stroke="var(--ink,#101826)" stroke-width="1.8"/>' +
      /* Gen II: II-1 unaffected male, II-2 affected female, II-3 unaffected male, II-4 affected female, II-5 unaffected male */
      '<rect x="75" y="82" width="30" height="30" fill="var(--surface,#ffffff)" stroke="var(--ink,#101826)" stroke-width="1.8"/>' +
      '<circle cx="170" cy="98" r="15" fill="var(--accent,#0a6c7d)" stroke="var(--ink,#101826)" stroke-width="1.8"/>' +
      '<rect x="235" y="82" width="30" height="30" fill="var(--surface,#ffffff)" stroke="var(--ink,#101826)" stroke-width="1.8"/>' +
      '<circle cx="320" cy="98" r="15" fill="var(--accent,#0a6c7d)" stroke="var(--ink,#101826)" stroke-width="1.8"/>' +
      '<rect x="394" y="82" width="30" height="30" fill="var(--surface,#ffffff)" stroke="var(--ink,#101826)" stroke-width="1.8"/>' +
      /* Gen III: III-1 unaffected male, III-2 affected female */
      '<rect x="310" y="148" width="30" height="30" fill="var(--surface,#ffffff)" stroke="var(--ink,#101826)" stroke-width="1.8"/>' +
      '<circle cx="405" cy="164" r="15" fill="var(--accent,#0a6c7d)" stroke="var(--ink,#101826)" stroke-width="1.8"/>' +
      '<g font-size="10" fill="var(--ink-2,#364254)" font-weight="700" text-anchor="middle">' +
      '<text x="161" y="13">I-1</text><text x="271" y="13">I-2</text>' +
      '<text x="58" y="101">II-1</text><text x="144" y="101">II-2</text><text x="218" y="101">II-3</text><text x="294" y="101">II-4</text><text x="438" y="101">II-5</text>' +
      '<text x="292" y="167">III-1</text><text x="432" y="167">III-2</text>' +
      '</g>' +
      '<g font-size="9.5" fill="var(--ink,#101826)">' +
      '<rect x="16" y="198" width="12" height="12" fill="var(--surface,#ffffff)" stroke="var(--ink,#101826)" stroke-width="1.3"/><text x="33" y="208">' + l("unM") + '</text>' +
      '<rect x="130" y="198" width="12" height="12" fill="var(--accent,#0a6c7d)" stroke="var(--ink,#101826)" stroke-width="1.3"/><text x="147" y="208">' + l("afM") + '</text>' +
      '<circle cx="242" cy="204" r="6" fill="var(--surface,#ffffff)" stroke="var(--ink,#101826)" stroke-width="1.3"/><text x="253" y="208">' + l("unF") + '</text>' +
      '<circle cx="358" cy="204" r="6" fill="var(--accent,#0a6c7d)" stroke="var(--ink,#101826)" stroke-width="1.3"/><text x="369" y="208">' + l("afF") + '</text>' +
      '</g></svg>';
  }

  IB.registerTopic({
    id: "D3.2",
    slug: "d3-2",
    theme: "D",
    level: 3,
    ahlOnly: false,
    title: L("Inheritance", "遺伝", "遺傳"),
    guidingQuestions: [
      L("What patterns of inheritance exist in plants and animals?",
        "植物や動物にはどのような遺伝様式が存在するか。",
        "動植物中存在哪些遺傳模式？"),
      L("What is the molecular basis of inheritance patterns?",
        "遺伝様式の分子的基盤は何か。",
        "遺傳模式的分子基礎是甚麼？")
    ],
    summary: L(
      "Diploid organisms inherit two copies of each autosomal gene—one from each haploid gamete—and express phenotypes shaped by dominant, recessive, codominant, incompletely dominant or multiple alleles together with environmental influences and phenotypic plasticity. You master controlled crosses in flowering plants, PKU, ABO blood groups, SRY sex determination, X-linked haemophilia, pedigree deduction, polygenic continuous variation and box-and-whisker outlier analysis. At HL, you extend Punnett grids to dihybrid crosses and test crosses, distinguish independent assortment from autosomal gene linkage, calculate recombination frequencies, and apply the χ² test.",
      "複相生物は親の単相配偶子から常染色体遺伝子の対を1つずつ受け継ぎ、顕性・潜性・共顕性・不完全顕性・複対立遺伝子、さらには環境要因や表現型可塑性の影響を受けた表現型を示します。SLでは被子植物の交配実験、PKU、ABO式血液型、SRY遺伝子による性決定、X連鎖の血友病、家系図の解読、ポリジーンによる連続変異と箱ひげ図の外れ値判定を学びます。HLでは二遺伝子雑種と検定交雑へ広げ、独立の法則と常染色体連鎖の違い、組換え価、およびカイ二乗 (χ²) 検定を扱います。",
      "二倍體生物從雙親的單倍體配子各遺傳一套常染色體基因，其表現型受顯性、隱性、共顯性、不完全顯性或複等位基因，以及環境因素與表型可塑性共同塑造。SL 涵蓋開花植物雜交實驗、苯丙酮尿症 (PKU)、ABO 血型、SRY 性別決定、X 連鎖血友病、譜系圖推斷、多基因連續變異及箱形圖異常值判斷。HL 進一步拓展至雙基因雜交與測交、獨立分配與常染色體連鎖、重組體比例以及 χ² 檢驗。"
    ),

    sections: [
      {
        ref: "D3.2.1–2",
        ahl: false,
        heading: L("Haploid gametes, diploid zygotes and flowering plant crosses", "単相配偶子・複相接合子と被子植物の交配", "單倍體配子、二倍體受精卵與開花植物雜交"),
        body: L(
          "<p>In sexually reproducing eukaryotes, meiosis forms <strong>haploid (<em>n</em>) gametes</strong> carrying one allele per gene, and fertilisation fuses two gametes into a <strong>diploid (2<em>n</em>) zygote</strong> carrying two copies of every autosomal gene—one maternal and one paternal (<strong>D3.2.1</strong>).</p>" +
          "<p><strong>Conducting genetic crosses in flowering plants (D3.2.2):</strong> Pea plants, maize and ornamental flowers are ideal for controlled crosses across the <strong>P</strong> (parental), <strong>F<sub>1</sub></strong> (first filial) and <strong>F<sub>2</sub></strong> (second filial) generations, supporting agriculture and ornamental breeding:</p>" +
          "<ol>" +
          "<li><strong>Prevent self-pollination (emasculation):</strong> before anthers mature and shed pollen, carefully remove the anthers from the female parent flower using fine forceps.</li>" +
          "<li><strong>Controlled pollen transfer:</strong> use a clean brush to transfer pollen from the chosen male parent flower onto the emasculated flower's stigma.</li>" +
          "<li><strong>Isolate the flower (bagging):</strong> enclose the pollinated flower in a breathable bag so wind or insects cannot bring stray pollen.</li>" +
          "<li><strong>Collect seeds &amp; score offspring:</strong> sow the resulting seeds and count traits in large F<sub>1</sub> and F<sub>2</sub> samples; construct <strong>monohybrid Punnett grids</strong> to predict expected ratios (e.g. 3:1 in F<sub>2</sub> of <em>Tt</em> × <em>Tt</em>; 1:1 in test cross <em>Tt</em> × <em>tt</em>).</li>" +
          "</ol>",
          "<p>有性生殖を行う真核生物では、減数分裂により各遺伝子を1コピーずつもつ<strong>単相 (<em>n</em>) 配偶子</strong>が作られ、受精によって母由来と父由来の2コピーをもつ<strong>複相 (2<em>n</em>) 接合子</strong>が生じます（<strong>D3.2.1</strong>）。</p>" +
          "<p><strong>被子植物での交配実験 (D3.2.2)：</strong>農作物や観賞用植物の育種・遺伝研究では、親世代 <strong>P</strong>・雑種第一代 <strong>F<sub>1</sub></strong>・第二代 <strong>F<sub>2</sub></strong> にわたって交配を制御します。</p>" +
          "<ol>" +
          "<li><strong>自家受粉の防止（除雄）：</strong>花粉を放出する前に、種子親となる花からピンセットで雄しべ（葯）を取り除きます。</li>" +
          "<li><strong>人工受粉：</strong>清潔な筆で目的の花粉親から花粉を採り、除雄した花の柱頭に付けます。</li>" +
          "<li><strong>袋掛け：</strong>風や昆虫による意図しない花粉の付着を防ぐため、通気性のある袋をかぶせます。</li>" +
          "<li><strong>種子採取と形質集計：</strong>得られた種子を育てて表現型を数え、<strong>一遺伝子雑種のパネット方眼 (Punnett grid)</strong> で分離比（例：F<sub>2</sub> で 3:1、検定交雑で 1:1）を予測・比較します。</li>" +
          "</ol>",
          "<p>在有性生殖的真核生物中，減數分裂產生每個基因只帶一個拷貝的<strong>單倍體 (<em>n</em>) 配子</strong>，受精使兩個配子融合成帶兩份常染色體基因（一份來自母親、一份來自父親）的<strong>二倍體 (2<em>n</em>) 受精卵</strong>（<strong>D3.2.1</strong>）。</p>" +
          "<p><strong>開花植物的雜交方法 (D3.2.2)：</strong>在農業育種與觀賞植物培育中，研究人員通過控制親代 (<strong>P</strong>)、子一代 (<strong>F<sub>1</sub></strong>) 與子二代 (<strong>F<sub>2</sub></strong>) 的授粉進行雜交：</p>" +
          "<ol>" +
          "<li><strong>防止自花傳粉（去雄）：</strong>在花藥成熟散粉前，用鑷子小心摘除母本花朵的所有花藥。</li>" +
          "<li><strong>人工傳粉：</strong>用乾淨毛筆把選定父本的花粉塗抹在已去雄花朵的柱頭上。</li>" +
          "<li><strong>套袋隔離：</strong>立即為授粉後的花朵套上透氣紙袋，防止昆蟲或風帶來外來花粉污染。</li>" +
          "<li><strong>採收種子並統計後代：</strong>播種後統計大量 F<sub>1</sub> 與 F<sub>2</sub> 植株的性狀比例，並以<strong>單基因龐氏方格 (Punnett grid)</strong> 預測比例（如 <em>Tt</em> × <em>Tt</em> 的 F<sub>2</sub> 為 3:1，測交 <em>Tt</em> × <em>tt</em> 為 1:1）。</li>" +
          "</ol>"
        )
      },
      {
        ref: "D3.2.3–6",
        ahl: false,
        heading: L("Genotype, phenotype, dominance and phenotypic plasticity", "遺伝子型・表現型・顕性と表現型可塑性", "基因型、表現型、顯性分子基礎與表型可塑性"),
        body: L(
          "<p><strong>Genotype (D3.2.3)</strong> is the specific combination of alleles an organism inherits (for example <em>AA</em>, <em>Aa</em> or <em>aa</em>). Individuals carrying two identical alleles are <strong>homozygous</strong>; those carrying two different alleles are <strong>heterozygous</strong>.</p>" +
          "<p><strong>Phenotype (D3.2.4)</strong> is the observable characteristics of an organism, shaped by genotype and/or environment:</p>" +
          "<ul>" +
          "<li><strong>Determined solely by genotype:</strong> e.g. ABO blood group or sickle-cell haemoglobin type.</li>" +
          "<li><strong>Determined solely by environment:</strong> e.g. accidental scars, muscle loss after injury, or native spoken language.</li>" +
          "<li><strong>Determined by genotype × environment interaction:</strong> e.g. human adult height (genetics + childhood nutrition), skin melanin tone (genetics + UV sunlight), or intellectual outcome in PKU (genotype + diet).</li>" +
          "</ul>" +
          "<p><strong>Molecular basis of dominant vs recessive alleles (D3.2.5):</strong> A <strong>dominant</strong> allele typically encodes a functional protein or active enzyme. In a heterozygote (<em>Aa</em>), one functional allele produces enough enzyme (often ~50%) to catalyse the full biochemical pathway and yield the dominant phenotype. A <strong>recessive</strong> allele is usually a loss-of-function mutation producing an inactive or absent polypeptide, so its effect appears only when both copies are recessive (<em>aa</em>).</p>" +
          "<p><strong>Phenotypic plasticity (D3.2.6):</strong> the capacity of a single genotype to develop traits matched to its experienced environment by <strong>varying patterns of gene expression</strong>, <em>without changing the DNA base sequence</em>. Examples include water buttercup (<em>Ranunculus</em>) growing finely divided leaves underwater vs broad flat leaves in air, water fleas (<em>Daphnia</em>) growing protective head helmets when predator chemicals are present, solitary vs swarming locusts, and UV-induced melanin tanning in human skin.</p>",
          "<p><strong>遺伝子型 (genotype, D3.2.3)</strong> とは生物が受け継いだ対立遺伝子の組み合わせ（例：<em>AA</em>・<em>Aa</em>・<em>aa</em>）であり、同じ対立遺伝子を2つもつ場合を<strong>ホモ接合体</strong>、異なる2つをもつ場合を<strong>ヘテロ接合体</strong>といいます。</p>" +
          "<p><strong>表現型 (phenotype, D3.2.4)</strong> は観察可能な形質であり、次の3通りがあります：</p>" +
          "<ul>" +
          "<li><strong>遺伝子型のみで決まる例：</strong>ABO式血液型、鎌状赤血球ヘモグロビン型。</li>" +
          "<li><strong>環境のみで決まる例：</strong>けがの傷跡、話す言語。</li>" +
          "<li><strong>遺伝子型×環境の相互作用で決まる例：</strong>ヒトの身長（遺伝＋栄養）、皮膚の色（遺伝＋紫外線）、PKUの脳発達（遺伝子型＋食事）。</li>" +
          "</ul>" +
          "<p><strong>顕性と潜性の分子的基礎 (D3.2.5)：</strong>一般に<strong>顕性 (dominant) 対立遺伝子</strong>は正常に機能する酵素・タンパク質をコードしており、ヘテロ接合体 (<em>Aa</em>) でも1コピーから作られる酵素量で十分な表現型が現れます。一方、<strong>潜性 (recessive) 対立遺伝子</strong>は機能しないタンパク質や無産生であることが多く、<em>aa</em> のホモ接合になったときだけ影響が現れます。</p>" +
          "<p><strong>表現型可塑性 (phenotypic plasticity, D3.2.6)：</strong>DNA配列を変えることなく、<strong>遺伝子発現のパターンを環境に応じて変化させる</strong>ことで環境に適した形質を発達させる能力です（例：バイカモの水中の糸状葉と空中の平たい葉、捕食者存在下でトゲや兜を作るミジンコ <em>Daphnia</em>、トノサマバッタの孤独相・群生相、紫外線によるメラニン増加）。</p>",
          "<p><strong>基因型 (genotype, D3.2.3)</strong> 是生物體遺傳所得的等位基因組合（例如 <em>AA</em>、<em>Aa</em> 或 <em>aa</em>）。擁有兩個相同等位基因稱為<strong>純合子</strong>，兩個不同等位基因稱為<strong>雜合子</strong>。</p>" +
          "<p><strong>表現型 (phenotype, D3.2.4)</strong> 是可觀察性狀，取決於基因型及／或環境因素：</p>" +
          "<ul>" +
          "<li><strong>純由基因型決定：</strong>如 ABO 血型、鐮狀紅血球血紅蛋白類型。</li>" +
          "<li><strong>純由環境決定：</strong>如意外疤痕、後天母語。</li>" +
          "<li><strong>基因型 × 環境共同決定：</strong>如人類身高（遺傳＋營養）、膚色深淺（遺傳＋紫外線）及苯丙酮尿症的腦部發育（基因型＋飲食）。</li>" +
          "</ul>" +
          "<p><strong>顯性與隱性等位基因的分子基礎 (D3.2.5)：</strong><strong>顯性</strong>等位基因通常編碼功能正常的高效酶或蛋白質；在雜合子 (<em>Aa</em>) 中，僅一份功能等位基因已能產生足夠酶量完成代謝途徑並顯現顯性性狀。<strong>隱性</strong>等位基因通常是功能喪失突變，無法產生正常蛋白質，故只在純合隱性 (<em>aa</em>) 時才顯現性狀。</p>" +
          "<p><strong>表型可塑性 (phenotypic plasticity, D3.2.6)：</strong>單一基因型在<em>不改變 DNA 鹼基序列</em>的情況下，透過<strong>改變基因表現模式</strong>而發育出適應所處環境性狀的能力。例子包括：水毛茛在水中長出絲狀葉而在空氣中長出闊葉、水蚤 (<em>Daphnia</em>) 在捕食者化學訊號下長出防禦頭盔、蝗蟲的散居型與群居型變化，以及皮膚受紫外線照射產生黑色素。</p>"
        )
      },
      {
        ref: "D3.2.7",
        ahl: false,
        heading: L("Phenylketonuria (PKU): an autosomal recessive disorder", "フェニルケトン尿症 (PKU)：常染色体潜性遺伝病", "苯丙酮尿症 (PKU)：常染色體隱性遺傳病"),
        body: L(
          "<p><strong>Phenylketonuria (PKU)</strong> is a classic human example of an <strong>autosomal recessive</strong> genetic disease (<strong>D3.2.7</strong>):</p>" +
          "<ul>" +
          "<li><strong>Molecular cause:</strong> a recessive allele (<em>p</em>) carries a mutation in the gene encoding the liver enzyme <strong>phenylalanine hydroxylase (PAH)</strong>, which normally converts the amino acid <strong>phenylalanine into tyrosine</strong>.</li>" +
          "<li><strong>Unaffected carriers:</strong> heterozygous individuals (<em>Pp</em>) are phenotypically healthy carriers because their single functional <em>P</em> allele synthesises enough PAH enzyme to metabolise dietary phenylalanine.</li>" +
          "<li><strong>Affected homozygotes (<em>pp</em>):</strong> without active PAH, phenylalanine and toxic phenylketone byproducts accumulate in blood and cross into the brain, impairing myelination and causing severe intellectual disability if untreated.</li>" +
          "<li><strong>Screening &amp; treatment (genotype × environment):</strong> routine <strong>newborn heel-prick blood tests</strong> detect PKU within days of birth. Placing the infant immediately on a strict <strong>low-phenylalanine diet</strong> (avoiding high-protein meats, dairy, eggs and artificial sweetener aspartame) allows completely normal brain development—showing how environmental intervention changes the phenotypic outcome of a recessive genotype.</li>" +
          "</ul>",
          "<p><strong>フェニルケトン尿症 (phenylketonuria, PKU)</strong> はヒトの<strong>常染色体潜性遺伝病</strong>の代表例です（<strong>D3.2.7</strong>）。</p>" +
          "<ul>" +
          "<li><strong>分子的原因：</strong>潜性対立遺伝子 (<em>p</em>) では、アミノ酸の<strong>フェニルアラニンをチロシンへ変換する</strong>肝酵素<strong>フェニルアラニン水酸化酵素 (PAH)</strong> の遺伝子に変異があります。</li>" +
          "<li><strong>保因者：</strong>ヘテロ接合体 (<em>Pp</em>) では1つの正常な <em>P</em> 対立遺伝子から十分なPAHが作られるため発症せず、健康な保因者となります。</li>" +
          "<li><strong>発症者 (<em>pp</em>)：</strong>PAHが欠損すると血中や脳にフェニルアラニンと有害代謝物が蓄積し、未治療では重度の知的障害を招きます。</li>" +
          "<li><strong>新生児スクリーニングと食事療法：</strong>生後すぐの<strong>かかと採血検査</strong>で早期発見し、<strong>低フェニルアラニン食</strong>（高タンパク食品やアスパルテームを避ける食事）を続けることで脳を正常に発達させられます。</li>" +
          "</ul>",
          "<p><strong>苯丙酮尿症 (PKU)</strong> 是人類<strong>常染色體隱性遺傳病</strong>的典型例子（<strong>D3.2.7</strong>）：</p>" +
          "<ul>" +
          "<li><strong>分子成因：</strong>隱性等位基因 (<em>p</em>) 在編碼肝酶<strong>苯丙氨酸羥化酶 (PAH)</strong> 的基因發生突變，正常時該酶把<strong>苯丙氨酸轉化為酪氨酸</strong>。</li>" +
          "<li><strong>無症狀攜帶者：</strong>雜合子 (<em>Pp</em>) 憑藉單一份正常顯性等位基因 (<em>P</em>) 即可製造足夠 PAH 酶分解飲食中的苯丙氨酸，故外觀與智力完全正常。</li>" +
          "<li><strong>患者 (<em>pp</em>)：</strong>缺乏活性 PAH 令血液和腦內積聚過量苯丙氨酸及毒性代謝物，若不及早處理會損害腦部發育。</li>" +
          "<li><strong>篩查與治療：</strong>出生數日內進行<strong>新生兒足跟採血篩查</strong>即可檢出 PKU，立即採取嚴格<strong>低苯丙氨酸飲食</strong>（避開高蛋白肉類、乳製品及代糖阿斯巴甜）可讓大腦完全正常發育，體現環境調控如何改變隱性基因型的表型結果。</li>" +
          "</ul>"
        )
      },
      {
        ref: "D3.2.8–10",
        ahl: false,
        heading: L("SNPs, multiple alleles, ABO blood groups and incomplete dominance", "SNP・複対立遺伝子・ABO式血液型と不完全顕性", "單核苷酸多態性 (SNP)、複等位基因、ABO 血型與不完全顯性"),
        body: L(
          "<p><strong>SNPs and multiple alleles (D3.2.8):</strong> A <strong>single-nucleotide polymorphism (SNP)</strong> is a single base-pair difference found at a specific genome position in ≥1% of a population. Different SNPs at one gene locus create <strong>multiple alleles</strong> (3 or more versions in the population gene pool), although any single diploid individual inherits at most two alleles. A key plant example is the <strong>apple <em>S</em>-gene</strong>, where dozens of self-incompatibility alleles (<em>S</em><sub>1</sub>, <em>S</em><sub>2</sub>, <em>S</em><sub>3</sub>…) ensure pollen sharing an allele with the stigma is rejected (D3.1.11).</p>" +
          "<p><strong>ABO blood groups (D3.2.9):</strong> Human red blood cell membranes carry surface glycoprotein sugar markers controlled by three alleles at one autosomal gene locus: <strong><em>I</em><sup>A</sup></strong> (adds A-sugar), <strong><em>I</em><sup>B</sup></strong> (adds B-sugar), and <strong><em>i</em></strong> (adds neither sugar, recessive).</p>" +
          "<table>" +
          "<tr><th>Phenotype (Blood group)</th><th>Possible genotype(s)</th><th>Glycoprotein antigen on RBCs</th><th>Dominance relationship</th></tr>" +
          "<tr><td><strong>A</strong></td><td><em>I</em><sup>A</sup><em>I</em><sup>A</sup> or <em>I</em><sup>A</sup><em>i</em></td><td>A only</td><td><em>I</em><sup>A</sup> completely dominant over <em>i</em></td></tr>" +
          "<tr><td><strong>B</strong></td><td><em>I</em><sup>B</sup><em>I</em><sup>B</sup> or <em>I</em><sup>B</sup><em>i</em></td><td>B only</td><td><em>I</em><sup>B</sup> completely dominant over <em>i</em></td></tr>" +
          "<tr><td><strong>AB</strong></td><td><em>I</em><sup>A</sup><em>I</em><sup>B</sup></td><td>Both A and B</td><td><strong>Codominance</strong> (both fully expressed)</td></tr>" +
          "<tr><td><strong>O</strong></td><td><em>ii</em></td><td>Neither A nor B</td><td>Recessive homozygote</td></tr>" +
          "</table>" +
          "<p><strong>Incomplete dominance vs codominance (D3.2.10):</strong> Always use superscript notation with a shared base letter (not <em>R</em> and <em>W</em>):</p>" +
          "<ul>" +
          "<li><strong>Codominance:</strong> both alleles are fully and independently expressed in the heterozygote (e.g. <em>I</em><sup>A</sup><em>I</em><sup>B</sup> expresses both A and B glycoproteins simultaneously).</li>" +
          "<li><strong>Incomplete dominance:</strong> neither allele is completely dominant, producing an <strong>intermediate</strong> heterozygote phenotype. In the <strong>four o'clock plant (Marvel of Peru, <em>Mirabilis jalapa</em>)</strong>, crossing true-breeding red flowers (<em>C</em><sup>R</sup><em>C</em><sup>R</sup>) with white flowers (<em>C</em><sup>W</sup><em>C</em><sup>W</sup>) yields 100% <strong>pink</strong> F<sub>1</sub> plants (<em>C</em><sup>R</sup><em>C</em><sup>W</sup>), and selfing F<sub>1</sub> produces an F<sub>2</sub> ratio of <strong>1 red (<em>C</em><sup>R</sup><em>C</em><sup>R</sup>) : 2 pink (<em>C</em><sup>R</sup><em>C</em><sup>W</sup>) : 1 white (<em>C</em><sup>W</sup><em>C</em><sup>W</sup>)</strong>.</li>" +
          "</ul>",
          "<p><strong>一塩基多型 (SNP) と複対立遺伝子 (D3.2.8)：</strong>SNPは集団内で1%以上の頻度で見られる1塩基の違いであり、同じ遺伝子座に多数の対立遺伝子（<strong>複対立遺伝子, multiple alleles</strong>）を生みます。複相の1個体がもつのは最大2つまでですが、遺伝子プールには多数存在します（例：リンゴの自家不和合性を決める <strong><em>S</em>遺伝子</strong> の多数の対立遺伝子）。</p>" +
          "<p><strong>ABO式血液型 (D3.2.9)：</strong>赤血球膜上の糖タンパク質糖鎖の種類を決める3つの対立遺伝子 <strong><em>I</em><sup>A</sup></strong>・<strong><em>I</em><sup>B</sup></strong>・<strong><em>i</em></strong> によって決まります。</p>" +
          "<table>" +
          "<tr><th>血液型（表現型）</th><th>遺伝子型</th><th>赤血球表面の抗原</th><th>対立遺伝子の関係</th></tr>" +
          "<tr><td><strong>A型</strong></td><td><em>I</em><sup>A</sup><em>I</em><sup>A</sup> または <em>I</em><sup>A</sup><em>i</em></td><td>A抗原のみ</td><td><em>I</em><sup>A</sup> は <em>i</em> に対して完全顕性</td></tr>" +
          "<tr><td><strong>B型</strong></td><td><em>I</em><sup>B</sup><em>I</em><sup>B</sup> または <em>I</em><sup>B</sup><em>i</em></td><td>B抗原のみ</td><td><em>I</em><sup>B</sup> は <em>i</em> に対して完全顕性</td></tr>" +
          "<tr><td><strong>AB型</strong></td><td><em>I</em><sup>A</sup><em>I</em><sup>B</sup></td><td>A抗原とB抗原の両方</td><td><strong>共顕性 (codominance)</strong></td></tr>" +
          "<tr><td><strong>O型</strong></td><td><em>ii</em></td><td>どちらもなし</td><td>潜性ホモ接合体</td></tr>" +
          "</table>" +
          "<p><strong>不完全顕性と共顕性 (D3.2.10)：</strong>必ず上付き文字付きの記号（<em>I</em><sup>A</sup>・<em>C</em><sup>R</sup> 等）を用います。</p>" +
          "<ul>" +
          "<li><strong>共顕性：</strong>ヘテロ接合体で両方の対立遺伝子の形質が独立して同時に現れる（例：AB型の <em>I</em><sup>A</sup><em>I</em><sup>B</sup>）。</li>" +
          "<li><strong>不完全顕性 (incomplete dominance)：</strong>両者の中間的な表現型が現れます。<strong>オシロイバナ (four o'clock / Marvel of Peru, <em>Mirabilis jalapa</em>)</strong> では、赤花 (<em>C</em><sup>R</sup><em>C</em><sup>R</sup>) と白花 (<em>C</em><sup>W</sup><em>C</em><sup>W</sup>) の交配でF<sub>1</sub>はすべて<strong>桃色</strong> (<em>C</em><sup>R</sup><em>C</em><sup>W</sup>) となり、F<sub>2</sub>は <strong>1 赤 : 2 桃 : 1 白</strong> に分離します。</li>" +
          "</ul>",
          "<p><strong>單核苷酸多態性 (SNP) 與複等位基因 (D3.2.8)：</strong>SNP 是種群中頻率 ≥ 1% 的單鹼基位置變異。同一基因座上可出現三個或以上的等位基因，稱為<strong>複等位基因 (multiple alleles)</strong>，但每個二倍體個體最多只能攜帶其中兩個。例如<strong>蘋果 <em>S</em> 基因</strong>擁有多種自交不親和等位基因，確保異花授粉。</p>" +
          "<p><strong>ABO 血型 (D3.2.9)：</strong>人類紅血球膜表面的糖蛋白糖鏈由單一常染色體基因座的三個等位基因控制：<strong><em>I</em><sup>A</sup></strong>、<strong><em>I</em><sup>B</sup></strong> 及隱性 <strong><em>i</em></strong>。</p>" +
          "<table>" +
          "<tr><th>表現型（血型）</th><th>基因型</th><th>紅血球表面糖蛋白抗原</th><th>顯隱性關係</th></tr>" +
          "<tr><td><strong>A 型</strong></td><td><em>I</em><sup>A</sup><em>I</em><sup>A</sup> 或 <em>I</em><sup>A</sup><em>i</em></td><td>只有 A 抗原</td><td><em>I</em><sup>A</sup> 對 <em>i</em> 完全顯性</td></tr>" +
          "<tr><td><strong>B 型</strong></td><td><em>I</em><sup>B</sup><em>I</em><sup>B</sup> 或 <em>I</em><sup>B</sup><em>i</em></td><td>只有 B 抗原</td><td><em>I</em><sup>B</sup> 對 <em>i</em> 完全顯性</td></tr>" +
          "<tr><td><strong>AB 型</strong></td><td><em>I</em><sup>A</sup><em>I</em><sup>B</sup></td><td>同時具 A 與 B 抗原</td><td><strong>共顯性 (codominance)</strong></td></tr>" +
          "<tr><td><strong>O 型</strong></td><td><em>ii</em></td><td>兩者皆無</td><td>隱性純合子</td></tr>" +
          "</table>" +
          "<p><strong>不完全顯性與共顯性 (D3.2.10)：</strong>務必使用上標字母記法（不可寫成單字母 <em>R</em> 與 <em>W</em>）：</p>" +
          "<ul>" +
          "<li><strong>共顯性：</strong>雜合子同時完整表現兩個等位基因的產物（如 <em>I</em><sup>A</sup><em>I</em><sup>B</sup> 同時擁有 A 和 B 糖蛋白）。</li>" +
          "<li><strong>不完全顯性 (incomplete dominance)：</strong>兩個等位基因皆非完全顯性，雜合子呈<strong>中間表現型</strong>。在<strong>紫茉莉 (four o'clock / Marvel of Peru, <em>Mirabilis jalapa</em>)</strong> 中，純種紅花 (<em>C</em><sup>R</sup><em>C</em><sup>R</sup>) 與白花 (<em>C</em><sup>W</sup><em>C</em><sup>W</sup>) 雜交產生全為<strong>粉紅花</strong>的 F<sub>1</sub> (<em>C</em><sup>R</sup><em>C</em><sup>W</sup>)，自交後 F<sub>2</sub> 呈現 <strong>1 紅 : 2 粉紅 : 1 白</strong>。</li>" +
          "</ul>"
        )
      },
      {
        ref: "D3.2.11–13",
        ahl: false,
        heading: L("Sex determination, haemophilia and pedigree charts", "性決定・血友病と家系図の解読", "性別決定、血友病與譜系圖推斷"),
        body: L(
          "<p><strong>Human sex determination (D3.2.11):</strong> Females have two homologous X chromosomes (<strong>XX</strong>), whereas males have one X and one much smaller Y chromosome (<strong>XY</strong>). During meiosis, every ovum receives an X chromosome, while 50% of sperm carry X and 50% carry Y—giving a 1:1 sex ratio at fertilisation. The Y chromosome carries the <strong>SRY gene</strong>, which encodes a transcription factor that triggers embryonic gonads to develop into <strong>testes</strong> (secreting testosterone). Without SRY, gonads develop into ovaries.</p>" +
          "<p><strong>Haemophilia: X-linked recessive inheritance (D3.2.12):</strong> Because the X chromosome carries many genes absent from the Y chromosome, recessive alleles on X behave differently in males and females. <strong>Haemophilia</strong> is caused by a recessive allele on the X chromosome (<em>X</em><sup>h</sup>) resulting in deficient blood clotting Factor VIII, whereas the dominant allele (<em>X</em><sup>H</sup>) produces functional Factor VIII:</p>" +
          "<ul>" +
          "<li><strong>Females</strong> (<em>X</em><sup>H</sup><em>X</em><sup>H</sup> unaffected, <em>X</em><sup>H</sup><em>X</em><sup>h</sup> unaffected carrier, <em>X</em><sup>h</sup><em>X</em><sup>h</sup> rare affected) need two copies of <em>X</em><sup>h</sup> to be affected.</li>" +
          "<li><strong>Males</strong> (<em>X</em><sup>H</sup>Y unaffected, <em>X</em><sup>h</sup>Y affected) are hemizygous—having only one X chromosome, a single <em>X</em><sup>h</sup> allele causes haemophilia.</li>" +
          "<li><strong>Key patterns:</strong> an affected father (<em>X</em><sup>h</sup>Y) passes Y to sons (never transmits haemophilia to sons) and <em>X</em><sup>h</sup> to 100% of daughters (making all daughters carriers); a carrier mother (<em>X</em><sup>H</sup><em>X</em><sup>h</sup>) has a <strong>50% chance</strong> of passing <em>X</em><sup>h</sup> to any son (affected) or daughter (carrier).</li>" +
          "</ul>" +
          "<p><strong>Pedigree charts (D3.2.13):</strong> Pedigree diagrams trace genetic disorders across generations (squares = males, circles = females, shaded = affected, unshaded = unaffected, horizontal line = mating, vertical line = offspring).</p>" +
          pedigreeBodySvg("en") +
          "<p>Use Tab 1 of the interactive below to test monohybrid, ABO, incomplete dominance, X-linked haemophilia crosses, and pedigree deductions.</p>",
          "<p><strong>ヒトの性決定 (D3.2.11)：</strong>女性は <strong>XX</strong>、男性は <strong>XY</strong> の性染色体構成をもち、減数分裂により卵はすべてX、精子は50%がX・50%がYを受け継ぐため性比は1:1になります。Y染色体上の <strong>SRY遺伝子</strong> がコードする転写因子が未分化生殖腺を<strong>精巣</strong>へと分化させ、SRYがなければ卵巣が形成されます。</p>" +
          "<p><strong>血友病：X連鎖潜性遺伝 (D3.2.12)：</strong>血液凝固第VIII因子の欠損による<strong>血友病 (haemophilia)</strong> はX染色体上の潜性対立遺伝子 <em>X</em><sup>h</sup>（正常は <em>X</em><sup>H</sup>）によって生じます。男性はX染色体を1本しかもたないため、<em>X</em><sup>h</sup>Y となるだけで発症し、女性（<em>X</em><sup>H</sup><em>X</em><sup>h</sup> は保因者）よりはるかに多く発症します。発症した父 (<em>X</em><sup>h</sup>Y) の息子にはYのみが伝わるため発症せず、娘は全員保因者になります。保因者の母からは50%の確率で息子が発症します。</p>" +
          "<p><strong>家系図 (pedigree charts, D3.2.13)：</strong>四角（男性）・丸（女性）・塗りつぶし（発症）などの記号から、常染色体かX連鎖か、顕性か潜性かを論理的に推論します。</p>" +
          pedigreeBodySvg("ja") +
          "<p>下のインタラクティブ（タブ1）で一遺伝子交雑、ABO式、不完全顕性、X連鎖血友病、家系図推論を試しましょう。</p>",
          "<p><strong>人類性別決定 (D3.2.11)：</strong>女性為 <strong>XX</strong>、男性為 <strong>XY</strong>；每枚卵子均帶 X 染色體，而精子一半帶 X、一半帶 Y，令受精性別比呈 1:1。Y 染色體上的 <strong>SRY 基因</strong>編碼一種轉錄因子，促使胚胎性腺發育為<strong>睪丸</strong>並分泌睪酮；缺乏 SRY 則發育為卵巢。</p>" +
          "<p><strong>血友病：X 連鎖隱性遺傳 (D3.2.12)：</strong><strong>血友病 (haemophilia)</strong> 由 X 染色體上導致凝血第八因子缺乏的隱性等位基因 (<em>X</em><sup>h</sup>) 引起（顯性正常等位基因為 <em>X</em><sup>H</sup>）：</p>" +
          "<ul>" +
          "<li><strong>女性</strong>須為 <em>X</em><sup>h</sup><em>X</em><sup>h</sup> 才患病；<em>X</em><sup>H</sup><em>X</em><sup>h</sup> 為無症狀攜帶者。</li>" +
          "<li><strong>男性</strong>只有一條 X 染色體，只要攜帶單一 <em>X</em><sup>h</sup>（<em>X</em><sup>h</sup>Y）即患病，因此男性患者遠多於女性。</li>" +
          "<li>患病父親 (<em>X</em><sup>h</sup>Y) 把 Y 傳給兒子（不傳病給兒子），並把 <em>X</em><sup>h</sup> 傳給所有女兒（全成為攜帶者）；攜帶者母親 (<em>X</em><sup>H</sup><em>X</em><sup>h</sup>) 有 <strong>50% 機率</strong>把 <em>X</em><sup>h</sup> 傳給兒子（患病）或女兒（攜帶者）。</li>" +
          "</ul>" +
          "<p><strong>譜系圖 (pedigree charts, D3.2.13)：</strong>譜系圖以正方形代表男性、圓形代表女性、填滿深色代表患病，用來推斷遺傳模式。</p>" +
          pedigreeBodySvg("zh") +
          "<p>使用下方互動工具的分頁 1，練習單基因雜交、ABO 血型、不完全顯性、X 連鎖血友病與譜系推論。</p>"
        ),
        widget: "inheritance-lab",
        widgetOptions: { tab: 0 },
        deeperTitle: L("Go deeper: IB genetic notation & pedigree deduction checklist", "もっと深く: IB遺伝記号と家系図推論のチェックリスト", "深入探討：IB 遺傳符號規範與譜系圖推斷清單"),
        deeper: L(
          "<p><strong>1. Strict IB notation rules:</strong></p>" +
          "<ul>" +
          "<li><strong>Complete dominance:</strong> uppercase and lowercase of the <em>same</em> letter (e.g. <em>P</em> / <em>p</em> for PKU).</li>" +
          "<li><strong>Codominance &amp; incomplete dominance:</strong> shared base letter with <strong>superscripts</strong> (<em>I</em><sup>A</sup>, <em>I</em><sup>B</sup>, <em>i</em>; <em>C</em><sup>R</sup>, <em>C</em><sup>W</sup>). Never use <em>R</em> and <em>W</em> without a base letter.</li>" +
          "<li><strong>Sex linkage:</strong> show X and Y chromosomes with superscript alleles on X (e.g. <em>X</em><sup>H</sup><em>X</em><sup>h</sup> × <em>X</em><sup>h</sup>Y). Never omit the Y!</li>" +
          "</ul>" +
          "<p><strong>2. Four-step pedigree deduction checklist:</strong></p>" +
          "<ol>" +
          "<li><strong>Two unaffected parents → affected child:</strong> proves the trait is <strong>recessive</strong> (both parents are heterozygous carriers).</li>" +
          "<li><strong>Two affected parents → unaffected child:</strong> proves the trait is <strong>dominant</strong> (both parents are heterozygotes).</li>" +
          "<li><strong>Rule out X-linked recessive:</strong> if an <strong>affected female</strong> has an <strong>unaffected father</strong> OR an <strong>unaffected son</strong>, it <em>cannot</em> be X-linked recessive (she would have <em>X</em><sup>a</sup><em>X</em><sup>a</sup>, requiring an affected father and making every son <em>X</em><sup>a</sup>Y).</li>" +
          "<li><strong>Rule out X-linked dominant:</strong> if an <strong>affected male</strong> has an <strong>unaffected mother</strong> OR an <strong>unaffected daughter</strong>, it <em>cannot</em> be X-linked dominant.</li>" +
          "</ol>",
          "<p><strong>1. IB遺伝記号のルール：</strong></p>" +
          "<ul>" +
          "<li><strong>完全顕性：</strong>同じアルファベットの大文字・小文字（例：PKU の <em>P</em> / <em>p</em>）。</li>" +
          "<li><strong>共顕性・不完全顕性：</strong>共通の記号に<strong>上付き文字</strong>を付ける（<em>I</em><sup>A</sup>・<em>I</em><sup>B</sup>・<em>i</em>、<em>C</em><sup>R</sup>・<em>C</em><sup>W</sup>）。基字なしの <em>R</em> と <em>W</em> は不可。</li>" +
          "<li><strong>伴性遺伝：</strong>XとYを明記し、Xの上に上付きで対立遺伝子を書く（例：<em>X</em><sup>H</sup><em>X</em><sup>h</sup> × <em>X</em><sup>h</sup>Y）。Yを省略しないこと。</li>" +
          "</ul>" +
          "<p><strong>2. 家系図推論の4ステップ：</strong></p>" +
          "<ol>" +
          "<li><strong>非発症の両親から発症の子：</strong>必ず<strong>潜性</strong>遺伝（両親が保因者）。</li>" +
          "<li><strong>発症の両親から非発症の子：</strong>必ず<strong>顕性</strong>遺伝（両親がヘテロ）。</li>" +
          "<li><strong>X連鎖潜性の除外：</strong><strong>発症した女性</strong>の父または息子が非発症ならX連鎖潜性は<strong>否定</strong>される。</li>" +
          "<li><strong>X連鎖顕性の除外：</strong><strong>発症した男性</strong>の母または娘が非発症ならX連鎖顕性は<strong>否定</strong>される。</li>" +
          "</ol>",
          "<p><strong>1. 嚴格 IB 遺傳符號規範：</strong></p>" +
          "<ul>" +
          "<li><strong>完全顯性：</strong>使用同一字母的大小寫（如 PKU 的 <em>P</em> / <em>p</em>）。</li>" +
          "<li><strong>共顯性與不完全顯性：</strong>共用主字母配上<strong>上標</strong>（<em>I</em><sup>A</sup>、<em>I</em><sup>B</sup>、<em>i</em>；<em>C</em><sup>R</sup>、<em>C</em><sup>W</sup>），切勿寫成沒有主字母的 <em>R</em> 與 <em>W</em>。</li>" +
          "<li><strong>性連鎖遺傳：</strong>必須寫出 X 與 Y 染色體並於 X 上標註等位基因（如 <em>X</em><sup>H</sup><em>X</em><sup>h</sup> × <em>X</em><sup>h</sup>Y），絕不可漏寫 Y。</li>" +
          "</ul>" +
          "<p><strong>2. 譜系圖四步排除法清單：</strong></p>" +
          "<ol>" +
          "<li><strong>雙親未患病卻生出患病子女：</strong>必然是<strong>隱性遺傳</strong>（雙親皆為雜合攜帶者）。</li>" +
          "<li><strong>雙親皆患病卻生出未患病子女：</strong>必然是<strong>顯性遺傳</strong>（雙親皆為雜合子）。</li>" +
          "<li><strong>排除 X 連鎖隱性：</strong>若<strong>患病女性</strong>擁有<strong>未患病父親</strong>或<strong>未患病兒子</strong>，即可排除 X 連鎖隱性（患者 <em>X</em><sup>a</sup><em>X</em><sup>a</sup> 必有患病父親且所有兒子必患病）。</li>" +
          "<li><strong>排除 X 連鎖顯性：</strong>若<strong>患病男性</strong>擁有<strong>未患病母親</strong>或<strong>未患病女兒</strong>，即可排除 X 連鎖顯性。</li>" +
          "</ol>"
        ),
        examTip: L(
          "To prove a pedigree is autosomal recessive rather than X-linked recessive, point to an affected daughter with an unaffected father OR an affected mother with an unaffected son.",
          "常染色体潜性でありX連鎖潜性ではないことを証明するには、「発症した娘と非発症の父」または「発症した母と非発症の息子」の組を指摘しましょう。",
          "要證明譜系屬常染色體隱性而非 X 連鎖隱性，找出「患病女兒配上未患病父親」或「患病母親配上未患病兒子」即可。"
        )
      },
      {
        ref: "D3.2.14–15",
        ahl: false,
        heading: L("Polygenic continuous variation and box-and-whisker plots", "ポリジーンによる連続変異と箱ひげ図", "多基因連續變異與箱形圖"),
        body: L(
          "<p><strong>Continuous variation and polygenic inheritance (D3.2.14):</strong> Single-gene traits such as ABO blood group show <strong>discrete variation</strong> (distinct categories with no intermediates). By contrast, traits such as <strong>human height</strong> and <strong>skin colour</strong> show <strong>continuous variation</strong>—an unbroken range across a bell-shaped <strong>normal distribution curve</strong>. Continuous variation arises from:</p>" +
          "<ul>" +
          "<li><strong>Polygenic inheritance:</strong> many genes at separate loci each contribute small, additive effects to one phenotype. Even a simple <strong>two-gene codominant model</strong> (<em>AaBb</em> × <em>AaBb</em> where each capital allele adds +1 unit of pigment or height) produces 5 phenotypic classes with a symmetrical <strong>1 : 4 : 6 : 4 : 1</strong> ratio; adding 3, 4 or more genes smooths the histogram into a continuous normal curve.</li>" +
          "<li><strong>Environmental factors:</strong> nutrition, exercise and illness further smooth height variation, while UV sunlight exposure adds to polygenic skin pigmentation.</li>" +
          "</ul>" +
          "<p><strong>Box-and-whisker plots (D3.2.15):</strong> Box plots summarise continuous datasets (such as student height) using five summary statistics plus outlier detection:</p>" +
          "<ul>" +
          "<li><strong>Minimum</strong> and <strong>Maximum</strong> (excluding outliers), <strong>Q1</strong> (25th percentile), <strong>Median</strong> (50th percentile) and <strong>Q3</strong> (75th percentile).</li>" +
          "<li><strong>Interquartile range (IQR)</strong> = Q3 − Q1 (spread of the middle 50% of data).</li>" +
          "<li><strong>Outlier rule:</strong> any value <strong>&gt; Q3 + 1.5 × IQR</strong> or <strong>&lt; Q1 − 1.5 × IQR</strong> is classified as an <strong>outlier</strong> and plotted as a separate point outside the whiskers; whiskers stop at the most extreme non-outlier values.</li>" +
          "</ul>" +
          boxplotSvg("en"),
          "<p><strong>ポリジーン遺伝と連続変異 (D3.2.14)：</strong>ABO式血液型のような単一遺伝子の形質は<strong>不連続変異</strong>を示しますが、ヒトの<strong>身長</strong>や<strong>皮膚の色</strong>は正規分布を描く<strong>連続変異 (continuous variation)</strong> を示します。これは複数の遺伝子座が相加的に働く<strong>ポリジーン遺伝 (polygenic inheritance)</strong>（たとえば2遺伝子 <em>AaBb</em> × <em>AaBb</em> でも 1:4:6:4:1 の山型になり、遺伝子が増えるほど滑らかな連続分布になる）と環境要因（栄養・紫外線など）の複合結果です。</p>" +
          "<p><strong>箱ひげ図 (box-and-whisker plots, D3.2.15)：</strong>身長などの連続データを<strong>最小値・Q1（第1四分位数）・中央値・Q3（第3四分位数）・最大値</strong>の5数要約で視覚化します。<strong>四分位範囲 IQR = Q3 − Q1</strong> を用い、<strong>Q3 + 1.5 × IQR を超える値</strong>または <strong>Q1 − 1.5 × IQR 未満の値</strong>は<strong>外れ値 (outlier)</strong> としてひげの外に点で描きます。</p>" +
          boxplotSvg("ja"),
          "<p><strong>多基因遺傳與連續變異 (D3.2.14)：</strong>如 ABO 血型等單基因性狀呈<strong>不連續變異</strong>；相反，<strong>人類身高</strong>與<strong>膚色</strong>呈鐘形常態分布的<strong>連續變異 (continuous variation)</strong>，原因包括：</p>" +
          "<ul>" +
          "<li><strong>多基因遺傳 (polygenic inheritance)：</strong>多個不同基因座的基因各自對同一性狀作出微小的累加效應。即使是簡單的<strong>雙基因共顯性模型</strong>（<em>AaBb</em> × <em>AaBb</em>）已可產生 <strong>1 : 4 : 6 : 4 : 1</strong> 的對稱分布；涉及越多基因，分布便越接近平滑的常態曲線。</li>" +
          "<li><strong>環境因素：</strong>營養、疾病與紫外線照射等進一步平滑表型分布。</li>" +
          "</ul>" +
          "<p><strong>箱形圖／盒鬚圖 (box-and-whisker plots, D3.2.15)：</strong>用五項統計量及異常值規則呈現連續數據：<strong>最小值、下四分位數 (Q1)、中位數、上四分位數 (Q3)、最大值</strong>，<strong>四分位距 IQR = Q3 − Q1</strong>。任何數值若 <strong>&gt; Q3 + 1.5 × IQR</strong> 或 <strong>&lt; Q1 − 1.5 × IQR</strong> 即判定為<strong>異常值 (outlier)</strong>，須在鬚線外單獨標點繪製。</p>" +
          boxplotSvg("zh")
        ),
        deeperTitle: L("Go deeper: worked quartile & outlier test for a box-and-whisker plot", "もっと深く: 箱ひげ図の四分位数と外れ値判定の計算例", "深入探討：箱形圖四分位數與異常值計算實例"),
        deeper: L(
          "<p><strong>Ordered height dataset (<em>n</em> = 15, in cm):</strong><br>156, 160, 162, 163, 165, 167, 168, <strong>170</strong>, 171, 172, 174, 176, 177, 179, 198</p>" +
          "<ol>" +
          "<li><strong>Median (8th value):</strong> 170 cm.</li>" +
          "<li><strong>Q1 (median of lower 7 values [156..168]):</strong> 163 cm.</li>" +
          "<li><strong>Q3 (median of upper 7 values [171..198]):</strong> 176 cm.</li>" +
          "<li><strong>IQR:</strong> Q3 − Q1 = 176 − 163 = <strong>13 cm</strong>.</li>" +
          "<li><strong>Outlier fences:</strong> Upper = 176 + (1.5 × 13) = <strong>195.5 cm</strong>; Lower = 163 − (1.5 × 13) = <strong>143.5 cm</strong>.</li>" +
          "<li><strong>Decision:</strong> 198 &gt; 195.5, so <strong>198 cm is an outlier</strong> (plotted as a dot). The upper whisker therefore stops at <strong>179 cm</strong>, the highest value ≤ 195.5 cm.</li>" +
          "</ol>",
          "<p><strong>昇順に並べた身長データ（<em>n</em> = 15、単位 cm）：</strong><br>156, 160, 162, 163, 165, 167, 168, <strong>170</strong>, 171, 172, 174, 176, 177, 179, 198</p>" +
          "<ol>" +
          "<li><strong>中央値（8番目）：</strong> 170 cm。</li>" +
          "<li><strong>Q1（下半分7個の中央値）：</strong> 163 cm。</li>" +
          "<li><strong>Q3（上半分7個の中央値）：</strong> 176 cm。</li>" +
          "<li><strong>IQR：</strong> 176 − 163 = <strong>13 cm</strong>。</li>" +
          "<li><strong>外れ値の境界：</strong> 上側 = 176 + 1.5 × 13 = <strong>195.5 cm</strong>、下側 = 163 − 1.5 × 13 = <strong>143.5 cm</strong>。</li>" +
          "<li><strong>判定：</strong> 198 &gt; 195.5 なので <strong>198 cm は外れ値</strong>として点で表し、上側のひげは 195.5 cm 以下の最大値である <strong>179 cm</strong> まで描きます。</li>" +
          "</ol>",
          "<p><strong>已排序身高數據（<em>n</em> = 15，單位 cm）：</strong><br>156, 160, 162, 163, 165, 167, 168, <strong>170</strong>, 171, 172, 174, 176, 177, 179, 198</p>" +
          "<ol>" +
          "<li><strong>中位數（第 8 個數值）：</strong> 170 cm。</li>" +
          "<li><strong>Q1（下半部 7 個數值的中位數）：</strong> 163 cm。</li>" +
          "<li><strong>Q3（上半部 7 個數值的中位數）：</strong> 176 cm。</li>" +
          "<li><strong>IQR：</strong> Q3 − Q1 = 176 − 163 = <strong>13 cm</strong>。</li>" +
          "<li><strong>異常值界線：</strong> 上界 = 176 + (1.5 × 13) = <strong>195.5 cm</strong>；下界 = 163 − (1.5 × 13) = <strong>143.5 cm</strong>。</li>" +
          "<li><strong>判斷：</strong> 198 &gt; 195.5，故 <strong>198 cm 為異常值</strong>（須單獨畫點），而上鬚線則止於 ≤ 195.5 cm 的最大值 <strong>179 cm</strong>。</li>" +
          "</ol>"
        )
      },
      {
        ref: "D3.2.16–18",
        ahl: true,
        heading: L("Independent assortment, dihybrid crosses and human gene loci", "独立の法則・二遺伝子雑種とヒト遺伝子座", "獨立分配、雙基因雜交與人類基因座"),
        body: L(
          "<p><strong>Segregation vs independent assortment (D3.2.16):</strong></p>" +
          "<ul>" +
          "<li><strong>Segregation:</strong> during meiosis, the two alleles of a single gene on homologous chromosomes separate so each haploid gamete carries only one allele.</li>" +
          "<li><strong>Independent assortment:</strong> when two genes lie on <strong>different (non-homologous) chromosomes</strong>, random orientation of bivalents along the equator at <strong>metaphase I</strong> assorts alleles of the two genes independently—a double heterozygote (<em>AaBb</em>) produces four gamete genotypes (<em>AB</em>, <em>Ab</em>, <em>aB</em>, <em>ab</em>) in equal <strong>1 : 1 : 1 : 1</strong> proportions.</li>" +
          "</ul>" +
          "<p><strong>Dihybrid Punnett grids (D3.2.17):</strong> For two unlinked autosomal genes with complete dominance:</p>" +
          "<ul>" +
          "<li><strong>F<sub>1</sub> dihybrid cross (<em>AaBb</em> × <em>AaBb</em>):</strong> 4 × 4 Punnett grid predicts an F<sub>2</sub> phenotypic ratio of <strong>9 (A_B_) : 3 (A_bb) : 3 (aaB_) : 1 (aabb)</strong>.</li>" +
          "<li><strong>Dihybrid test cross (<em>AaBb</em> × <em>aabb</em>):</strong> because <em>aabb</em> produces only <em>ab</em> gametes, offspring phenotypes directly reveal the heterozygote's gamete ratio: <strong>1 (AaBb) : 1 (Aabb) : 1 (aaBb) : 1 (aabb)</strong>.</li>" +
          "</ul>" +
          "<p><strong>Loci of human genes and polypeptide products (D3.2.18):</strong> A <strong>gene locus</strong> (plural: <em>loci</em>) is the specific physical position of a gene on a chromosome (for example, chromosome number, arm p/q, and band). Genomic databases such as <strong>NCBI Gene</strong> and <strong>Ensembl</strong> link each locus to its encoded polypeptide—such as the <em>HBB</em> β-globin gene at locus <code>11p15.4</code> (sickle cell anaemia), the <em>PAH</em> phenylalanine hydroxylase gene at <code>12q23.2</code> (PKU), and the <em>F8</em> Factor VIII gene at <code>Xq28</code> (haemophilia).</p>",
          "<p><strong>分離の法則と独立の法則 (D3.2.16)：</strong></p>" +
          "<ul>" +
          "<li><strong>分離の法則：</strong>減数分裂で相同染色体上の対立遺伝子が分かれ、配偶子には1つずつ入る。</li>" +
          "<li><strong>独立の法則 (independent assortment)：</strong>2つの遺伝子が<strong>異なる染色体</strong>上にあるとき、<strong>第一減数分裂中期 (metaphase I)</strong> での二価染色体のランダムな並び方により互いに関わりなく分配され、<em>AaBb</em> から <em>AB</em>・<em>Ab</em>・<em>aB</em>・<em>ab</em> の4種の配偶子が <strong>1:1:1:1</strong> の等比で作られます。</li>" +
          "</ul>" +
          "<p><strong>二遺伝子雑種 (D3.2.17)：</strong>連鎖していない常染色体遺伝子では、F<sub>1</sub>どうし（<em>AaBb</em> × <em>AaBb</em>）のF<sub>2</sub>表現型比は <strong>9:3:3:1</strong>、検定交雑（<em>AaBb</em> × <em>aabb</em>）では <strong>1:1:1:1</strong> になります。</p>" +
          "<p><strong>ヒトの遺伝子座とポリペプチド産物 (D3.2.18)：</strong><strong>遺伝子座 (locus)</strong> とは染色体上の遺伝子の位置であり、NCBI Gene や Ensembl などのゲノムデータベースを用いて特定の遺伝子座（例：11番短腕のβグロビン <em>HBB</em>、12番長腕の <em>PAH</em>、X染色体長腕の凝固第VIII因子 <em>F8</em>）とその産物タンパク質を調べられます。</p>",
          "<p><strong>分離與獨立分配 (D3.2.16)：</strong></p>" +
          "<ul>" +
          "<li><strong>分離律：</strong>減數分裂時，同源染色體上同一基因的兩個等位基因分離，各配子只獲一個等位基因。</li>" +
          "<li><strong>獨立分配 (independent assortment)：</strong>當兩個基因位於<strong>不同（非同源）染色體</strong>上，<strong>減數分裂中期 I</strong> 二價體在赤道面的隨機排列使兩基因獨立分配，雙雜合子 (<em>AaBb</em>) 產生四種配子（<em>AB</em>、<em>Ab</em>、<em>aB</em>、<em>ab</em>）的比例為均等的 <strong>1 : 1 : 1 : 1</strong>。</li>" +
          "</ul>" +
          "<p><strong>雙基因雜交龐氏方格 (D3.2.17)：</strong>對於兩對非連鎖且呈完全顯性的常染色體基因，F<sub>1</sub> 自交（<em>AaBb</em> × <em>AaBb</em>）在 F<sub>2</sub> 產生 <strong>9 : 3 : 3 : 1</strong> 表現型比例；雙雜合測交（<em>AaBb</em> × <em>aabb</em>）則產生 <strong>1 : 1 : 1 : 1</strong>。</p>" +
          "<p><strong>人類基因座與多肽產物 (D3.2.18)：</strong><strong>基因座 (locus)</strong> 是基因在染色體上的特定物理位置。基因組數據庫（如 NCBI Gene 與 Ensembl）可查詢每個基因座與其編碼的多肽產物，例如位於 <code>11p15.4</code> 的 β-珠蛋白基因 <em>HBB</em>、<code>12q23.2</code> 的苯丙氨酸羥化酶基因 <em>PAH</em>，以及 <code>Xq28</code> 的凝血第八因子基因 <em>F8</em>。</p>"
        )
      },
      {
        ref: "D3.2.19–21",
        ahl: true,
        heading: L("Autosomal gene linkage, recombinants and the χ² test", "常染色体上の遺伝子連鎖・組換え体とχ²検定", "常染色體基因連鎖、重組體與 χ² 檢驗"),
        body: L(
          "<p><strong>Autosomal gene linkage (D3.2.19):</strong> When two gene loci lie on the <strong>same autosome</strong>, they are inherited together as a <strong>linkage group</strong> and fail to assort independently. In IB notation, linked alleles on homologous chromosomes are written on paired horizontal bars—for example, <strong><u>AB</u> / <u>ab</u></strong> (where <em>A</em> and <em>B</em> share one chromosome and <em>a</em> and <em>b</em> share its homologue).</p>" +
          "<p><strong>Recombinants (D3.2.20):</strong> Offspring or gametes carrying <strong>non-parental combinations</strong> of alleles (<em>Ab</em> or <em>aB</em> from an <em>AB/ab</em> parent) are <strong>recombinants</strong>:</p>" +
          "<ul>" +
          "<li><strong>Unlinked genes:</strong> independent assortment produces <strong>50% parental : 50% recombinant</strong> gametes (1:1:1:1 test cross).</li>" +
          "<li><strong>Linked genes:</strong> without crossing over, only parental gametes (<em>AB</em>, <em>ab</em>) form. Only <strong>crossing over between non-sister chromatids</strong> during prophase I swaps alleles between the two loci, producing a much smaller fraction (<strong>&lt;50% recombinants</strong>, e.g. 5–25%, depending on distance between loci).</li>" +
          "</ul>" +
          "<p><strong>Chi-squared (χ<sup>2</sup>) test on dihybrid crosses (D3.2.21):</strong> The χ<sup>2</sup> goodness-of-fit test determines whether observed dihybrid counts match an expected independent-assortment ratio (9:3:3:1 or 1:1:1:1):</p>" +
          "<ol>" +
          "<li>State null hypothesis <strong>H<sub>0</sub></strong>: genes assort independently (no significant difference between observed and expected numbers).</li>" +
          "<li>Calculate expected counts <em>E</em> from the total sample size and Mendelian ratio, then sum <strong>χ<sup>2</sup> = Σ (O − E)<sup>2</sup> / E</strong>.</li>" +
          "<li>Use degrees of freedom <strong>df = n − 1 = 4 − 1 = 3</strong> for 4 phenotypic classes, where the critical value at <strong>p = 0.05 is 7.815</strong>.</li>" +
          "<li>If <strong>χ<sup>2</sup> &gt; 7.815</strong> (<em>p</em> &lt; 0.05), reject H<sub>0</sub>: deviation is statistically significant (suggesting <strong>gene linkage</strong> or selection). If <strong>χ<sup>2</sup> ≤ 7.815</strong>, fail to reject H<sub>0</sub>: deviation is due to chance, consistent with independent assortment.</li>" +
          "</ol>" +
          "<p>Use Tab 2 of the interactive below to model unlinked vs linked dihybrid crosses, adjust crossover recombination frequency, and compute χ<sup>2</sup> live.</p>",
          "<p><strong>常染色体上の遺伝子連鎖 (D3.2.19)：</strong>同じ常染色体上に位置する2つの遺伝子座は<strong>連鎖群</strong>として一緒に受け継がれ、独立には分配されません。連鎖した遺伝子型は <strong><u>AB</u> / <u>ab</u></strong> のように横線表記で表します。</p>" +
          "<p><strong>組換え体 (recombinants, D3.2.20)：</strong>親と異なる対立遺伝子の組み合わせをもつ配偶子・個体（<em>AB/ab</em> における <em>Ab</em>・<em>aB</em>）を<strong>組換え体</strong>と呼びます。連鎖していない場合は独立の法則により<strong>組換え率50%</strong>になりますが、連鎖している場合は第一減数分裂前期における<strong>非姉妹染色分体間の乗換え (crossing over)</strong> によってのみ生じるため、<strong>組換え率は50%より有意に低く</strong>なります。</p>" +
          "<p><strong>二遺伝子雑種データへのカイ二乗 (χ<sup>2</sup>) 検定 (D3.2.21)：</strong>観察値 (<em>O</em>) が独立の法則の期待比（9:3:3:1 または 1:1:1:1）に一致するかを統計的に検定します。帰無仮説 H<sub>0</sub>「2つの遺伝子は独立に分配される」を立て、<strong>χ<sup>2</sup> = Σ (O − E)<sup>2</sup> / E</strong> を計算します。表現型が4クラスのとき自由度は <strong>df = 3</strong> であり、有意水準 <strong>p = 0.05 の臨界値は 7.815</strong> です。<strong>χ<sup>2</sup> &gt; 7.815</strong> なら H<sub>0</sub> を棄却して連鎖などを示唆し、<strong>χ<sup>2</sup> ≤ 7.815</strong> なら偶然のばらつきとみなします。</p>" +
          "<p>下のインタラクティブ（タブ2）で非連鎖と連鎖の二遺伝子交雑を切り替え、乗換え率とχ<sup>2</sup>値の変化を試しましょう。</p>",
          "<p><strong>常染色體基因連鎖 (D3.2.19)：</strong>位於同一條常染色體上的兩個基因座會共同遺傳，不遵從獨立分配律。基因連鎖通常寫為帶橫線形式，例如 <strong><u>AB</u> / <u>ab</u></strong>。</p>" +
          "<p><strong>重組體 (recombinants, D3.2.20)：</strong>帶有非親代等位基因組合的配子或後代（來自 <em>AB/ab</em> 的 <em>Ab</em> 與 <em>aB</em>）稱為<strong>重組體</strong>。若兩基因非連鎖，獨立分配產生 <strong>50% 重組體</strong>；若兩基因連鎖，僅能透過減數分裂前期 I 非姊妹染色單體之間的<strong>互換 (crossing over)</strong> 產生重組體，故重組比例明顯<strong>低於 50%</strong>。</p>" +
          "<p><strong>雙基因雜交的卡方 (χ<sup>2</sup>) 檢驗 (D3.2.21)：</strong>檢驗觀察數據是否符合獨立分配預期比例（9:3:3:1 或 1:1:1:1）：</p>" +
          "<ol>" +
          "<li>設立虛無假說 <strong>H<sub>0</sub></strong>：兩個基因獨立分配（觀察值與預期值之間無顯著差異）。</li>" +
          "<li>計算公式：<strong>χ<sup>2</sup> = Σ (O − E)<sup>2</sup> / E</strong>。</li>" +
          "<li>4 種表現型類別的自由度為 <strong>df = n − 1 = 3</strong>；在 <strong>p = 0.05 時臨界值為 7.815</strong>。</li>" +
          "<li>若 <strong>χ<sup>2</sup> &gt; 7.815</strong>，拒絕 H<sub>0</sub>（偏差具統計顯著性，支持<strong>基因連鎖</strong>或自然選擇）；若 <strong>χ<sup>2</sup> ≤ 7.815</strong>，不能拒絕 H<sub>0</sub>（差異可歸因於隨機誤差，符合獨立分配）。</li>" +
          "</ol>" +
          "<p>使用下方互動工具的分頁 2 模擬非連鎖與連鎖雜交、調整互換率並即時計算 χ<sup>2</sup>。</p>"
        ),
        widget: "inheritance-lab",
        widgetOptions: { tab: 1 },
        deeperTitle: L("Go deeper: worked χ² test on an F₂ dihybrid cross", "もっと深く: F₂二遺伝子雑種データでのχ²検定の計算例", "深入探討：F₂ 雙基因雜交 χ² 檢驗完整計算實例"),
        deeper: L(
          "<p><strong>Testing 160 F<sub>2</sub> maize plants against a 9 : 3 : 3 : 1 unlinked expectation (H<sub>0</sub>: genes assort independently):</strong></p>" +
          "<table>" +
          "<tr><th>Phenotypic class</th><th>Observed (O)</th><th>Expected (E, 9:3:3:1)</th><th>O − E</th><th>(O − E)<sup>2</sup> / E</th></tr>" +
          "<tr><td>A_B_ (parental)</td><td>104</td><td>90</td><td>+14</td><td>196 / 90 = 2.178</td></tr>" +
          "<tr><td>A_bb (recombinant)</td><td>18</td><td>30</td><td>−12</td><td>144 / 30 = 4.800</td></tr>" +
          "<tr><td>aaB_ (recombinant)</td><td>16</td><td>30</td><td>−14</td><td>196 / 30 = 6.533</td></tr>" +
          "<tr><td>aabb (parental)</td><td>22</td><td>10</td><td>+12</td><td>144 / 10 = 14.400</td></tr>" +
          "<tr><td><strong>Total</strong></td><td><strong>160</strong></td><td><strong>160</strong></td><td><strong>0</strong></td><td><strong>χ<sup>2</sup> = 27.91</strong></td></tr>" +
          "</table>" +
          "<p><strong>Conclusion:</strong> With <em>df</em> = 4 − 1 = 3, critical value at <em>p</em> = 0.05 is <strong>7.815</strong>. Since <strong>27.91 &gt; 7.815</strong> (<em>p</em> &lt; 0.001), we <strong>reject H<sub>0</sub></strong>. Because both parental classes (A_B_ and aabb) exceed expectation while recombinants fall below expectation, the data support <strong>autosomal gene linkage</strong> between the two loci.</p>",
          "<p><strong>160個体のトウモロコシ F<sub>2</sub> データを期待比 9:3:3:1（H<sub>0</sub>：独立に分配される）に対して検定する例：</strong></p>" +
          "<table>" +
          "<tr><th>表現型クラス</th><th>観察値 (O)</th><th>期待値 (E, 9:3:3:1)</th><th>O − E</th><th>(O − E)<sup>2</sup> / E</th></tr>" +
          "<tr><td>A_B_（親型）</td><td>104</td><td>90</td><td>+14</td><td>196 / 90 = 2.178</td></tr>" +
          "<tr><td>A_bb（組換え型）</td><td>18</td><td>30</td><td>−12</td><td>144 / 30 = 4.800</td></tr>" +
          "<tr><td>aaB_（組換え型）</td><td>16</td><td>30</td><td>−14</td><td>196 / 30 = 6.533</td></tr>" +
          "<tr><td>aabb（親型）</td><td>22</td><td>10</td><td>+12</td><td>144 / 10 = 14.400</td></tr>" +
          "<tr><td><strong>合計</strong></td><td><strong>160</strong></td><td><strong>160</strong></td><td><strong>0</strong></td><td><strong>χ<sup>2</sup> = 27.91</strong></td></tr>" +
          "</table>" +
          "<p><strong>結論：</strong>自由度 <em>df</em> = 3、<em>p</em> = 0.05 の臨界値は <strong>7.815</strong>。<strong>27.91 &gt; 7.815</strong>（<em>p</em> &lt; 0.001）であるため <strong>H<sub>0</sub> を棄却</strong>します。両親型が期待より多く組換え型が少ないことから、2遺伝子間の<strong>常染色体連鎖</strong>が示唆されます。</p>",
          "<p><strong>以 160 株 F<sub>2</sub> 玉米植物檢驗 9 : 3 : 3 : 1 獨立分配預期（H<sub>0</sub>：兩基因獨立分配）：</strong></p>" +
          "<table>" +
          "<tr><th>表現型類別</th><th>觀察值 (O)</th><th>預期值 (E, 9:3:3:1)</th><th>O − E</th><th>(O − E)<sup>2</sup> / E</th></tr>" +
          "<tr><td>A_B_（親代型）</td><td>104</td><td>90</td><td>+14</td><td>196 / 90 = 2.178</td></tr>" +
          "<tr><td>A_bb（重組型）</td><td>18</td><td>30</td><td>−12</td><td>144 / 30 = 4.800</td></tr>" +
          "<tr><td>aaB_（重組型）</td><td>16</td><td>30</td><td>−14</td><td>196 / 30 = 6.533</td></tr>" +
          "<tr><td>aabb（親代型）</td><td>22</td><td>10</td><td>+12</td><td>144 / 10 = 14.400</td></tr>" +
          "<tr><td><strong>總計</strong></td><td><strong>160</strong></td><td><strong>160</strong></td><td><strong>0</strong></td><td><strong>χ<sup>2</sup> = 27.91</strong></td></tr>" +
          "</table>" +
          "<p><strong>結論：</strong>自由度 <em>df</em> = 4 − 1 = 3，<em>p</em> = 0.05 的臨界值為 <strong>7.815</strong>。由於 <strong>27.91 &gt; 7.815</strong>（<em>p</em> &lt; 0.001），<strong>拒絕 H<sub>0</sub></strong>。兩個親代型（A_B_ 與 aabb）顯著多於預期而重組型較少，證據支持兩個基因座位於同一常染色體上（<strong>常染色體基因連鎖</strong>）。</p>"
        ),
        examTip: L(
          "For a 4-class dihybrid χ² test, always state H₀, df = 3, the critical value 7.815 (p = 0.05), and whether χ² > 7.815 leads to rejecting H₀.",
          "4クラスの二遺伝子χ²検定では、必ず H₀、df = 3、臨界値 7.815 (p = 0.05)、そして H₀ を棄却するか否かを明記しましょう。",
          "作答 4 類雙基因 χ² 檢驗時，必須列出 H₀、df = 3、臨界值 7.815 (p = 0.05)，並寫明是否拒絕 H₀。"
        )
      }
    ],

    natureOfScience: [
      L("<strong>Deductive reasoning and statistical laws:</strong> Mendel used quantitative large-sample ratios and deductive Punnett models to uncover patterns of inheritance. Unlike exceptionless physics laws, biological patterns such as independent assortment are statistical regularities—linked genes and small samples require χ² testing and outlier rules.",
        "<strong>演繹的推論と統計的法則：</strong>メンデルは大量標本の量的比率と演繹的モデルから遺伝法則を見いだしました。生物学の法則は例外のない物理法則と異なり統計的規則性であり、連鎖や標本誤差の評価にはχ²検定や外れ値基準が必要です。",
        "<strong>演繹推理與統計規律：</strong>孟德爾運用大樣本定量比例與演繹模型揭示遺傳規律。與毫無例外的物理定律不同，獨立分配等生物規律屬統計規律，基因連鎖與隨機偏差必須借助 χ² 檢驗與異常值準則來分析。")
    ],

    keyTerms: [
      { term: L("genotype", "遺伝子型", "基因型"),
        def: L("The specific combination of alleles inherited by an organism at one or more gene loci.", "ある生物が受け継いだ対立遺伝子の組み合わせ。", "生物體在一個或多個基因座上遺傳所得的等位基因組合。"),
        ahl: false },
      { term: L("phenotype", "表現型", "表現型"),
        def: L("The observable physical, physiological or biochemical traits resulting from genotype and/or environmental factors.", "遺伝子型および環境要因の結果として現れる観察可能な形質。", "由基因型及／或環境因素共同塑造的可觀察性狀。"),
        ahl: false },
      { term: L("dominant and recessive alleles", "顕性・潜性対立遺伝子", "顯性與隱性等位基因"),
        def: L("A dominant allele is expressed in heterozygotes (one functional copy yields enough protein); a recessive allele is expressed only in homozygotes.", "顕性対立遺伝子はヘテロ接合体でも表現され、潜性対立遺伝子はホモ接合体のときのみ表現型に現れる。", "顯性等位基因在雜合子中即可表現（單份功能拷貝已足）；隱性等位基因僅在純合時表現。"),
        ahl: false },
      { term: L("phenotypic plasticity", "表現型可塑性", "表型可塑性"),
        def: L("Ability of a genotype to produce environment-appropriate phenotypes by altering gene expression without changing the DNA sequence.", "DNA配列を変えずに遺伝子発現のパターンを変化させ、環境に適した表現型を生じる能力。", "同一基因型在不改變 DNA 序列下透過改變基因表現來發育適應環境性狀的能力。"),
        ahl: false },
      { term: L("phenylketonuria (PKU)", "フェニルケトン尿症 (PKU)", "苯丙酮尿症 (PKU)"),
        def: L("Autosomal recessive deficiency of phenylalanine hydroxylase (PAH), prevented by newborn screening and a low-phenylalanine diet.", "フェニルアラニン水酸化酵素 (PAH) 欠損による常染色体潜性遺伝病で、新生児検査と食事療法で発症を防げる。", "缺乏苯丙氨酸羥化酶的常染色體隱性遺傳病，可藉新生兒篩查與低苯丙氨酸飲食預防腦損傷。"),
        ahl: false },
      { term: L("single-nucleotide polymorphism (SNP)", "一塩基多型 (SNP)", "單核苷酸多態性 (SNP)"),
        def: L("A single base-pair variation in DNA occurring at ≥1% frequency in a population, generating multiple alleles in a gene pool.", "集団内で1%以上の頻度でみられる1塩基対の変異で、遺伝子プールに複対立遺伝子を生み出す。", "種群中出現頻率達 1% 或以上的單鹼基差異，在基因庫中形成複等位基因。"),
        ahl: false },
      { term: L("multiple alleles", "複対立遺伝子", "複等位基因"),
        def: L("Three or more alternative alleles of a gene in a population gene pool (e.g. ABO blood group I<sup>A</sup>, I<sup>B</sup>, i; apple S-gene), though diploid individuals hold at most two.", "集団の遺伝子プールに3つ以上の対立遺伝子が存在する状態（例：ABO式の I<sup>A</sup>, I<sup>B</sup>, i、リンゴのS遺伝子）。", "種群基因庫中存在三個或以上同一基因的等位基因（如 ABO 血型或蘋果 S 基因），惟二倍體個體最多帶兩個。"),
        ahl: false },
      { term: L("codominance", "共顕性", "共顯性"),
        def: L("Condition where both alleles in a heterozygote are fully and independently expressed in the phenotype (e.g. blood group I<sup>A</sup> I<sup>B</sup>).", "ヘテロ接合体で両方の対立遺伝子が独立に完全発現する遺伝様式（例：AB型血液型）。", "雜合子中兩個等位基因均完整且獨立地表現於表型（如 I<sup>A</sup> I<sup>B</sup> 表現出 A 與 B 抗原）。"),
        ahl: false },
      { term: L("incomplete dominance", "不完全顕性", "不完全顯性"),
        def: L("Condition where a heterozygote shows an intermediate phenotype between the two homozygotes (e.g. pink C<sup>R</sup> C<sup>W</sup> Mirabilis jalapa flowers).", "ヘテロ接合体が両ホモ接合体の中間的な表現型を示す様式（例：オシロイバナの桃色花）。", "雜合子呈現介於兩純合子之間的中間性狀（如紫茉莉 C<sup>R</sup> C<sup>W</sup> 粉紅花）。"),
        ahl: false },
      { term: L("SRY gene", "SRY遺伝子", "SRY 基因"),
        def: L("Gene on the Y chromosome encoding a transcription factor that triggers embryonic gonad differentiation into testes.", "Y染色体上にあり、未分化生殖腺を精巣へ分化させる転写因子をコードする遺伝子。", "位於 Y 染色體上的基因，編碼觸發胚胎性腺發育為睪丸的轉錄因子。"),
        ahl: false },
      { term: L("haemophilia", "血友病", "血友病"),
        def: L("X-linked recessive bleeding disorder caused by deficient clotting Factor VIII (alleles X<sup>H</sup>, X<sup>h</sup>); males are far more often affected.", "血液凝固第VIII因子欠損によるX連鎖潜性遺伝病。X染色体を1本しかもたない男性で多く発症する。", "由 X 連鎖隱性等位基因導致凝血第八因子缺乏的疾病；半合子男性患者遠多於女性。"),
        ahl: false },
      { term: L("polygenic inheritance", "ポリジーン遺伝", "多基因遺傳"),
        def: L("Additive contribution of multiple genes at different loci to one trait, producing continuous variation (e.g. human height, skin colour).", "複数の遺伝子座の相加的作用により連続変異（身長や皮膚色など）を生み出す遺伝様式。", "多個不同基因座對同一性狀作累加效應，配合環境產生連續變異（如人類身高、膚色）。"),
        ahl: false },
      { term: L("box-and-whisker plot", "箱ひげ図", "箱形圖"),
        def: L("Graph summarising continuous data via minimum, Q1, median, Q3, maximum, IQR (Q3 − Q1) and outliers beyond 1.5 × IQR.", "最小値・Q1・中央値・Q3・最大値・IQR・1.5×IQR基準の外れ値で連続データを示す図。", "以最小值、Q1、中位數、Q3、最大值、IQR 及 1.5 × IQR 異常值界線展示連續變異數據的圖表。"),
        ahl: false },
      { term: L("independent assortment", "独立の法則（独立分配）", "獨立分配"),
        def: L("Random orientation of bivalents at metaphase I causing alleles of unlinked genes on separate chromosomes to assort independently into gametes.", "第一減数分裂中期での二価染色体のランダムな配向により、別々の染色体上の遺伝子が独立して配偶子に分配されること。", "減數分裂中期 I 二價體隨機排列，使位於不同染色體上的非連鎖基因獨立分配至配子。"),
        ahl: true },
      { term: L("gene locus", "遺伝子座", "基因座"),
        def: L("The fixed physical position of a gene on a specific chromosome (e.g. 11p15.4 for HBB).", "特定の染色体上における遺伝子の固定された物理的位置。", "基因在特定染色體上的固定物理位置（如 HBB 位於 11p15.4）。"),
        ahl: true },
      { term: L("autosomal gene linkage", "常染色体上の遺伝子連鎖", "常染色體基因連鎖"),
        def: L("Co-inheritance of two or more gene loci located on the same autosome (written AB / ab), reducing recombinants below 50%.", "同じ常染色体上に存在する複数遺伝子の共遺伝（AB / ab と表記）。組換え体が50%未満になる。", "位於同一常染色體上的多個基因座傾向共同遺傳（記作 AB / ab），使重組體比例低於 50%。"),
        ahl: true },
      { term: L("recombinant", "組換え体", "重組體"),
        def: L("Gamete or offspring with a non-parental allele combination, formed by independent assortment (50% when unlinked) or crossing over (<50% when linked).", "両親と異なる対立遺伝子組み合わせをもつ配偶子・個体（非連鎖では50%、連鎖では乗換えにより50%未満）。", "具有非親代等位基因組合的配子或後代，非連鎖時藉獨立分配佔 50%，連鎖時藉互換產生且少於 50%。"),
        ahl: true },
      { term: L("chi-squared (χ²) test", "カイ二乗 (χ²) 検定", "卡方 (χ²) 檢驗"),
        def: L("Statistical goodness-of-fit test comparing observed and expected dihybrid counts; critical value at df = 3, p = 0.05 is 7.815.", "二遺伝子雑種の観察値と期待値の適合度を調べる検定。df = 3、p = 0.05 の臨界値は 7.815。", "比較雙基因雜交觀察數與預期數是否吻合的統計檢驗；df = 3、p = 0.05 的臨界值為 7.815。"),
        ahl: true }
    ],

    misconceptions: [
      { wrong: L("Dominant alleles are always more common in a population and encode 'stronger' traits.",
          "顕性対立遺伝子は常に集団内で最も多く、潜性より「強い」形質を支配する。",
          "顯性等位基因在種群中總是更常見，且代表更「強勢」的性狀。"),
        right: L("Dominance describes how alleles interact in a heterozygote (often one functional enzyme copy is sufficient), not allele frequency—many dominant genetic traits are rare.",
          "顕性はヘテロ接合体での発現関係（多くは1コピーの正常酵素で十分なこと）を指し、集団中の頻度とは無関係です。",
          "顯隱性僅描述雜合子內等位基因的互動關係（常因單份功能酶已足夠），與等位基因在種群中的頻率無關。"),
        ahl: false },
      { wrong: L("Phenotypic plasticity changes an organism's DNA sequence when the environment changes.",
          "表現型可塑性では環境変化に応じて生物のDNA塩基配列そのものが書き換わる。",
          "表型可塑性會在環境改變時改寫生物體的 DNA 鹼基序列。"),
        right: L("Phenotypic plasticity alters patterns of gene expression (which genes are transcribed and translated) without changing the underlying DNA base sequence.",
          "表現型可塑性はDNA配列を変えずに遺伝子発現のパターンを調節することで環境に適合した形質を発現させます。",
          "表型可塑性只改變基因表現模式（轉錄與翻譯），並不改變原有的 DNA 鹼基序列。"),
        ahl: false },
      { wrong: L("An individual can carry three alleles for ABO blood group because three alleles exist in the population.",
          "集団に3つの対立遺伝子があるため、1人のヒトもABO血液型の対立遺伝子を3つもてる。",
          "由於種群中有三種 ABO 等位基因，單一個體也可以攜帶三個血型等位基因。"),
        right: L("Multiple alleles exist in the population gene pool, but every diploid individual carries at most two alleles at a locus (one per homologous chromosome).",
          "複対立遺伝子は集団の遺伝子プールに存在する数であり、複相の1個体がもてるのは最大2個までです。",
          "複等位基因指基因庫中的總數；每個二倍體個體在每對同源染色體上最多只能擁有兩個等位基因。"),
        ahl: false },
      { wrong: L("A father with X-linked haemophilia can pass the condition directly to his sons.",
          "X連鎖の血友病をもつ父親は、その病気を息子に直接遺伝させることができる。",
          "患 X 連鎖血友病的父親可以直接把該病遺傳給兒子。"),
        right: L("A father passes his Y chromosome (not his X chromosome) to all of his sons, so X-linked traits cannot pass from father to son; he passes Xʰ to 100% of his daughters.",
          "父親から息子へはY染色体のみが伝わるため父から息子へX連鎖形質は伝わりません。娘には全員Xʰが伝わります。",
          "父親只會把 Y 染色體傳給兒子，故 X 連鎖性狀無法父傳子；他會把 Xʰ 傳給全部女兒成為攜帶者。"),
        ahl: false },
      { wrong: L("For linked genes on the same autosome, crossing over produces 50% recombinant gametes.",
          "同じ常染色体上で連鎖している遺伝子でも、乗換えにより組換え型配偶子が50%生じる。",
          "即使基因位於同一常染色體上連鎖，互換仍會產生 50% 重組配子。"),
        right: L("Only unlinked genes (or loci so far apart on a chromosome that crossing over happens in every meiosis) produce 50% recombinants; linked loci produce significantly fewer than 50% recombinants.",
          "組換え型が50%になるのは非連鎖（独立分配）のときであり、連鎖している遺伝子では組換え型は50%未満になります。",
          "只有非連鎖基因藉獨立分配才產生 50% 重組體；常染色體連鎖基因僅靠局部互換產生重組體，比例顯著少於 50%。"),
        ahl: true },
      { wrong: L("If χ² is greater than 7.815 (df = 3, p = 0.05), we accept the null hypothesis that the genes assort independently.",
          "χ²値が 7.815 (df = 3, p = 0.05) より大きいとき、「独立に分配される」という帰無仮説を採択する。",
          "若 χ² 大於 7.815 (df = 3, p = 0.05)，我們便接受基因獨立分配的虛無假說。"),
        right: L("When χ² > 7.815, the observed deviation is too large to be explained by chance (p < 0.05), so we REJECT the null hypothesis of independent assortment (supporting linkage or selection).",
          "χ² > 7.815 は偶然では説明できない有意な差（p < 0.05）を意味するため、帰無仮説を棄却して連鎖などを結論します。",
          "當 χ² > 7.815 時，偏差太大無法歸因於偶然（p < 0.05），因此必須拒絕虛無假說（支持基因連鎖或選擇壓力）。"),
        ahl: true }
    ],

    beyondSyllabus: [
      L("Epistasis and modified dihybrid ratios (9:3:4, 9:7, 12:3:1, 15:1) are not required.",
        "上位性による変則的な二遺伝子雑種比（9:3:4、9:7、12:3:1等）は試験範囲外です。",
        "不要求學習上位效應及變異雙基因比例（如 9:3:4、9:7、12:3:1）。"),
      L("Three-point test crosses and chromosome mapping calculations in centimorgans (cM) are beyond the syllabus.",
        "三点検定交雑やセンチモルガン (cM) 単位での染色体地図作成は不要です。",
        "不要求進行三點測交或以厘摩 (cM) 計算染色體基因圖譜。"),
      L("Detailed Rhesus (Rh+/Rh−) blood group genetics and haemolytic disease of the newborn are not required here.",
        "Rh式血液型の詳細な遺伝学や新生児溶血性疾患は範囲外です。",
        "此處不要求學習 Rh 血型遺傳細節或新生兒溶血症。"),
      L("Complex X-linked dominant pedigrees beyond applying general dominance rules and skewed X-inactivation are beyond the syllabus.",
        "X染色体不活性化（バー小体）の偏りなどは範囲外です。",
        "不要求學習 X 染色體失活（巴氏小體）偏差等超綱機制。")
    ],

    links: [
      { to: "D2.1", why: L("Crossing over between non-sister chromatids in prophase I creates recombinants in linked genes, while random orientation at metaphase I drives independent assortment of unlinked genes.", "減数第一分裂前期の乗換えが連鎖遺伝子の組換えを生み、中期のランダム配向が非連鎖遺伝子の独立分配を生みます。", "減數分裂前期 I 的互換在連鎖基因間產生重組體，而中期 I 隨機排列促成非連鎖基因獨立分配。") },
      { to: "D1.3", why: L("Single-base substitution mutations create SNPs and disease alleles such as the PAH mutation causing PKU and the Factor VIII mutation causing haemophilia.", "1塩基置換はSNPやPKUのPAH変異・血友病の第VIII因子変異といった対立遺伝子を生み出します。", "單鹼基置換產生 SNP 及多種等位基因，例如導致 PKU 的 PAH 突變與引致血友病的第八因子突變。") },
      { to: "D3.1", why: L("Multiple S-gene alleles in apples and other angiosperms prevent self-pollination via biochemical recognition on the stigma and style.", "リンゴなどのS遺伝子の複対立遺伝子が柱頭での自家不和合性を制御し他家受粉を促します。", "蘋果等被子植物憑藉複等位 S 基因在柱頭／花柱進行生化識別，防止自交並促進異花傳粉。") },
      { to: "C3.2", why: L("ABO blood group alleles I<sup>A</sup>, I<sup>B</sup> and i control red blood cell surface glycoprotein antigens targeted by plasma anti-A and anti-B antibodies during transfusions.", "ABO式血液型の対立遺伝子は輸血時の凝集反応に関わる赤血球膜上の糖タンパク質抗原を決定します。", "ABO 血型等位基因決定紅血球表面糖蛋白抗原，直接影響輸血時血漿抗 A 與抗 B 抗體的凝集反應。") },
      { to: "D4.1", why: L("Continuous polygenic variation and recombination during sexual reproduction provide heritable variation on which natural selection acts.", "ポリジーン変異や有性生殖での組換えが自然選択の作用対象となる遺伝的変異を供給します。", "多基因連續變異及有性生殖中的重組為自然選擇提供可遺傳的變異基礎。") }
    ],

    questions: [
      {
        id: "d3-2-q01", type: "mcq", ahl: false, difficulty: 1, ref: "D3.2.2", paper: "1A",
        stem: L("When performing a controlled genetic cross between two varieties of flowering plants, why does a breeder remove the anthers from the seed-parent flower before they release pollen?",
          "2品種の被子植物を交配する際、種子親となる花から花粉が飛ぶ前に葯を取り除く（除雄する）理由はどれか。",
          "在對兩個開花植物品種進行人工雜交時，育種人員為何要在花藥散粉前把母本花朵的花藥摘除？"),
        options: [
          L("To prevent unwanted self-pollination so only pollen transferred from the chosen male parent fertilises the ovules.",
            "望まない自家受粉を防ぎ、選んだ花粉親の花粉だけで確実に受精させるため。",
            "防止不必要的自花傳粉，確保只有來自選定父本的花粉使胚珠受精。"),
          L("To stimulate gibberellin synthesis inside the ovary prior to fertilisation.",
            "受精前に子房内部でのジベレリン合成を刺激するため。",
            "在受精前刺激子房內合成赤黴素。"),
          L("To convert haploid gametes inside the ovule into diploid somatic cells.",
            "胚珠内の単相配偶子を複相の体細胞へ変えるため。",
            "把胚珠內的單倍體配子轉化為二倍體體細胞。"),
          L("To force the plant to switch from sexual reproduction to mitosis-only cloning.",
            "植物に有性生殖をやめさせて体細胞分裂のみのクローン増殖をさせるため。",
            "迫使植物由有性生殖轉為純有絲分裂的無性繁殖。")
        ],
        answer: 0,
        explanation: L(
          "A is correct: emasculation removes the flower's own anthers before pollen shed to avoid self-pollination; the stigma is then dusted with chosen pollen and bagged. B, C and D are biologically incorrect.",
          "Aが正解です。開花前後の除雄によって自家受粉を防ぎ、目的の花粉を付けた後で袋掛けして他家受粉させます。",
          "A 正確：去雄能防止自花傳粉，讓育種者只塗抹選定父本的花粉並套袋隔離。"
        )
      },
      {
        id: "d3-2-q02", type: "match", ahl: false, difficulty: 1, ref: "D3.2.3–8", paper: "1A",
        stem: L("Match each genetic concept or example with its accurate description.",
          "遺伝学の各概念または例と、その正しい説明を組み合わせなさい。",
          "把各項遺傳概念或例子與其準確描述配對。"),
        pairs: [
          { left: L("Phenotypic plasticity", "表現型可塑性", "表型可塑性"),
            right: L("Altering gene expression in response to environment without changing DNA sequence", "DNA配列を変えずに環境に応じて遺伝子発現を変化させること", "不改變 DNA 序列而因應環境改變基因表現模式") },
          { left: L("Phenylketonuria (PKU)", "フェニルケトン尿症 (PKU)", "苯丙酮尿症 (PKU)"),
            right: L("Autosomal recessive deficiency of phenylalanine hydroxylase managed by low-Phe diet", "フェニルアラニン水酸化酵素の欠損による常染色体潜性遺伝病で食事療法により管理可能", "缺乏苯丙氨酸羥化酶的常染色體隱性遺傳病，藉低苯丙氨酸飲食控制") },
          { left: L("Single-nucleotide polymorphism (SNP)", "一塩基多型 (SNP)", "單核苷酸多態性 (SNP)"),
            right: L("Single base-pair difference present in ≥1% of a population, creating new alleles", "集団の1%以上に見られる1塩基対の違いであり新しい対立遺伝子を生む", "種群中頻率 ≥ 1% 的單鹼基差異，在基因庫形成新等位基因") },
          { left: L("Apple S-gene", "リンゴのS遺伝子", "蘋果 S 基因"),
            right: L("Multiple-allele locus preventing self-fertilisation in flowering plants", "被子植物で自家受精を防ぐ複対立遺伝子座", "防止開花植物自花受精的複等位基因座") }
        ],
        explanation: L(
          "Phenotypic plasticity changes gene expression without changing genotype; PKU is an autosomal recessive PAH enzyme defect; SNPs are single-base population variants; and the apple S-gene has multiple alleles enforcing cross-pollination.",
          "表現型可塑性はDNA配列を変えない発現調節、PKUはPAH欠損の常染色体潜性遺伝病、SNPは1塩基変異、リンゴのS遺伝子は自家不和合性の複対立遺伝子です。",
          "表型可塑性不改 DNA 序列而調節基因表現；PKU 是常染色體隱性 PAH 酶缺陷；SNP 是單鹼基群體變異；蘋果 S 基因則為防止自交的複等位基因。"
        )
      },
      {
        id: "d3-2-q03", type: "mcq", ahl: false, difficulty: 2, ref: "D3.2.7", paper: "1A",
        stem: L("Two unaffected parents (Pp × Pp) have one child diagnosed with phenylketonuria (PKU, pp) and a second child who is phenotypically healthy. What is the probability that the second, unaffected child is a heterozygous carrier (Pp)?",
          "ともに非発症の両親 (Pp × Pp) からPKU (pp) の第1子と、健康な第2子が生まれた。この健康な第2子が保因者 (Pp) である確率はいくらか。",
          "一對未患病的攜帶者夫婦 (Pp × Pp) 育有一名患苯丙酮尿症 (PKU, pp) 的孩子，以及另一名表型健康的第二名孩子。該名健康的第二名孩子為雜合攜帶者 (Pp) 的機率是多少？"),
        options: [
          L("2/3 (66.7%)", "2/3 (66.7%)", "2/3 (66.7%)"),
          L("1/2 (50.0%)", "1/2 (50.0%)", "1/2 (50.0%)"),
          L("1/4 (25.0%)", "1/4 (25.0%)", "1/4 (25.0%)"),
          L("3/4 (75.0%)", "3/4 (75.0%)", "3/4 (75.0%)")
        ],
        answer: 0,
        explanation: L(
          "A is correct: Pp × Pp produces genotypes PP : Pp : pp in a 1 : 2 : 1 ratio. Because we already know the second child is unaffected (not pp), the remaining sample space has 3 equally likely genotypes (PP, Pp, Pp), 2 of which are carriers (2/3). B (1/2) ignores the conditional information that the child is unaffected; C (1/4) is the probability of pp.",
          "Aが正解です。Pp × Pp の子は PP : Pp : pp = 1 : 2 : 1 ですが、第2子がすでに非発症（ppではない）と分かっているため、残る3通り（PP, Pp, Pp）のうち2通り（2/3）が保因者です。",
          "A 正確：Pp × Pp 的後代基因型比為 1 PP : 2 Pp : 1 pp。已知第二名孩子健康（非 pp），故只剩下 PP、Pp、Pp 三種等可能情況，其中 2/3 為攜帶者。"
        )
      },
      {
        id: "d3-2-q04", type: "multi", ahl: false, difficulty: 2, ref: "D3.2.9–10", paper: "1A",
        stem: L("Which statements accurately describe ABO blood groups and incomplete dominance? Select all that apply.",
          "ABO式血液型および不完全顕性について正しく述べているものはどれか。すべて選びなさい。",
          "下列哪些陳述準確描述 ABO 血型與不完全顯性？選出所有適用者。"),
        options: [
          L("A parent with genotype I<sup>A</sup> i and a parent with genotype I<sup>B</sup> i can have children with all four blood groups (A, B, AB and O).",
            "I<sup>A</sup> i の親と I<sup>B</sup> i の親のペアからは、A型・B型・AB型・O型の4種類すべての血液型の子が生まれ得る。",
            "基因型為 I<sup>A</sup>i 與 I<sup>B</sup>i 的雙親可生出四種血型（A、B、AB 和 O）的子女。"),
          L("In blood group AB (I<sup>A</sup> I<sup>B</sup>), both alleles are codominant and produce both A and B surface glycoproteins.",
            "AB型 (I<sup>A</sup> I<sup>B</sup>) では両対立遺伝子が共顕性であり、AとBの両方の糖タンパク質が発現する。",
            "在 AB 血型 (I<sup>A</sup>I<sup>B</sup>) 中，兩個等位基因呈共顯性，同時表現 A 與 B 表面糖蛋白。"),
          L("In Mirabilis jalapa (four o'clock plant), crossing C<sup>R</sup> C<sup>W</sup> × C<sup>R</sup> C<sup>W</sup> gives a 1 red : 2 pink : 1 white F₂ phenotypic ratio due to incomplete dominance.",
            "オシロイバナ (Mirabilis jalapa) の C<sup>R</sup> C<sup>W</sup> × C<sup>R</sup> C<sup>W</sup> の交配では、不完全顕性により 1 赤 : 2 桃 : 1 白の比になる。",
            "紫茉莉 (Mirabilis jalapa) 進行 C<sup>R</sup>C<sup>W</sup> × C<sup>R</sup>C<sup>W</sup> 雜交時，因不完全顯性產生 1 紅 : 2 粉紅 : 1 白的 F<sub>2</sub> 表型比例。"),
          L("O blood group (ii) occurs only when allele i mutates to suppress expression of I<sup>A</sup> inside a heterozygote.",
            "O型 (ii) は、ヘテロ接合体内で i 対立遺伝子が突然変異して I<sup>A</sup> の発現を抑えたときにのみ生じる。",
            "O 型血 (ii) 只在雜合子內的 i 等位基因突變並抑制 I<sup>A</sup> 表現時才出現。")
        ],
        answer: [0, 1, 2],
        explanation: L(
          "A, B and C are correct (note: I<sup>A</sup> i × I<sup>B</sup> i yields I<sup>A</sup> I<sup>B</sup> [AB], I<sup>A</sup> i [A], I<sup>B</sup> i [B], and ii [O] in equal 25% proportions). D is false because i is simply recessive to I<sup>A</sup> and I<sup>B</sup> and adds no terminal sugar; O phenotype requires homozygous ii.",
          "A・B・Cが正解です（I<sup>A</sup> i × I<sup>B</sup> i からは AB・A・B・O がそれぞれ25%ずつ生じます）。Dは誤りで、i は潜性であり I<sup>A</sup> の発現を抑えません。",
          "A、B 和 C 正確（I<sup>A</sup>i × I<sup>B</sup>i 產生各佔 25% 的 AB、A、B 及 O 型）。D 錯誤，因 i 為隱性，無法在雜合子中抑制 I<sup>A</sup>。"
        )
      },
      {
        id: "d3-2-q05", type: "mcq", ahl: false, difficulty: 2, ref: "D3.2.11–12", paper: "1A",
        stem: L("A woman who is a carrier for haemophilia (X<sup>H</sup> X<sup>h</sup>) has a child with a man who has normal blood clotting (X<sup>H</sup> Y). What is the probability that their next child is a boy who inherits haemophilia?",
          "血友病の保因者である女性 (X<sup>H</sup> X<sup>h</sup>) と正常な血液凝固をもつ男性 (X<sup>H</sup> Y) の間に子どもが生まれる。次の子が血友病を発症する男児である確率はいくらか。",
          "一名血友病攜帶者女性 (X<sup>H</sup>X<sup>h</sup>) 與一名凝血正常的男性 (X<sup>H</sup>Y) 生育下一代。下一名孩子是患血友病男嬰的機率是多少？"),
        options: [
          L("25% (1/4)", "25% (1/4)", "25% (1/4)"),
          L("50% (1/2)", "50% (1/2)", "50% (1/2)"),
          L("75% (3/4)", "75% (3/4)", "75% (3/4)"),
          L("0% (cannot inherit from an unaffected father)", "0%（非発症の父からは遺伝しない）", "0%（正常父親不會遺傳該病）")
        ],
        answer: 0,
        explanation: L(
          "A is correct: the four equally likely offspring from X<sup>H</sup> X<sup>h</sup> × X<sup>H</sup> Y are X<sup>H</sup> X<sup>H</sup> (unaffected daughter), X<sup>H</sup> X<sup>h</sup> (carrier daughter), X<sup>H</sup> Y (unaffected son), and X<sup>h</sup> Y (affected son) — so 1/4 = 25% of ALL children are affected boys (while 50% of sons are affected).",
          "Aが正解です。4通りの組み合わせ（X<sup>H</sup> X<sup>H</sup>、X<sup>H</sup> X<sup>h</sup>、X<sup>H</sup> Y、X<sup>h</sup> Y）のうち血友病の男児 (X<sup>h</sup> Y) は 1/4 = 25% です（男児に限れば50%）。",
          "A 正確：X<sup>H</sup>X<sup>h</sup> × X<sup>H</sup>Y 產生四種等可能基因型（X<sup>H</sup>X<sup>H</sup>、X<sup>H</sup>X<sup>h</sup>、X<sup>H</sup>Y、X<sup>h</sup>Y），其中患病男嬰 (X<sup>h</sup>Y) 佔全部後代的 1/4 = 25%（若僅看男嬰則佔 50%）。"
        )
      },
      {
        id: "d3-2-q06", type: "short", ahl: false, difficulty: 3, ref: "D3.2.13", paper: "1B", commandTerm: "Deduce", marks: 4,
        stem: L("The pedigree chart shows the inheritance of an inherited condition across three generations. Deduce the mode of inheritance (dominant vs recessive, and autosomal vs X-linked), justifying your conclusion using specific individuals in the pedigree.",
          "家系図はある遺伝性疾患の3世代にわたる遺伝を示している。家系図中の特定の個体を挙げて根拠を示し、遺伝様式（顕性か潜性か、常染色体かX連鎖か）を推論しなさい。",
          "譜系圖顯示某遺傳狀況在三代中的遺傳情況。利用圖中特定個體為理據，推斷其遺傳模式（顯性或隱性、常染色體或 X 連鎖）。"),
        data: L(quizPedigreeSvg("en"), quizPedigreeSvg("ja"), quizPedigreeSvg("zh")),
        markscheme: [
          L("Recessive: unaffected parents I-1 and I-2 have an affected child (II-2), so both parents must be heterozygous carriers",
            "潜性遺伝：非発症の両親 I-1・I-2 から発症した娘 II-2 が生まれているため、両親は保因者（ヘテロ）でなければならない",
            "隱性遺傳：未患病雙親 I-1 與 I-2 生出患病女兒 II-2，證明雙親皆為雜合攜帶者"),
          L("Not X-linked recessive (evidence 1): affected daughter II-2 has an unaffected father I-1 (if X-linked recessive, an XᵃXᵃ daughter must receive Xᵃ from an affected father)",
            "X連鎖潜性ではない（根拠1）：発症した娘 II-2 の父 I-1 が非発症である（X連鎖潜性なら父も発症していなければならない）",
            "排除 X 連鎖隱性（理據一）：患病女兒 II-2 的父親 I-1 未患病（若屬 X 連鎖隱性，XᵃXᵃ 女兒必須從患病父親遺傳 Xᵃ）"),
          L("Not X-linked recessive (evidence 2): affected mother II-4 has an unaffected son III-1 (if X-linked recessive, an XᵃXᵃ mother transmits Xᵃ to 100% of sons)",
            "X連鎖潜性ではない（根拠2）：発症した母 II-4 の息子 III-1 が非発症である（X連鎖潜性なら息子は全員発症する）",
            "排除 X 連鎖隱性（理據二）：患病母親 II-4 育有未患病兒子 III-1（若屬 X 連鎖隱性，XᵃXᵃ 母親所有兒子均必患病）"),
          L("Conclusion: the condition is autosomal recessive",
            "結論：この形質は常染色体潜性遺伝である",
            "結論：此狀況為常染色體隱性遺傳")
        ],
        modelAnswer: L(
          "The condition is autosomal recessive. First, unaffected parents I-1 and I-2 have an affected child (II-2), proving the allele is recessive (both parents are heterozygous carriers). Second, it cannot be X-linked recessive because affected daughter II-2 has an unaffected father (I-1) and affected mother II-4 has an unaffected son (III-1)—whereas under X-linked recessive inheritance, any homozygous affected female (XᵃXᵃ) must have an affected father and only affected sons. Therefore, the gene locus is on an autosome.",
          "この疾患は常染色体潜性遺伝である。非発症の両親 I-1・I-2 から発症の子 II-2 が生まれているため潜性であることがわかる。さらに、発症女性 II-2 の父 I-1 が非発症であり、発症した母 II-4 の息子 III-1 も非発症であることから、X連鎖潜性は否定される（X連鎖潜性なら発症女性の父と息子は必ず発症するため）。よって常染色体潜性遺伝である。",
          "此遺傳病屬常染色體隱性遺傳。首先，未患病父母 I-1 與 I-2 生出患病女兒 II-2，證明致病等位基因為隱性（雙親為攜帶者）。其次，由於患病女兒 II-2 的父親 I-1 未患病，且患病母親 II-4 的兒子 III-1 也未患病，可排除 X 連鎖隱性遺傳（否則患病女性必有患病父親及全患病兒子），故此基因位於常染色體上。"
        )
      },
      {
        id: "d3-2-q07", type: "short", ahl: false, difficulty: 2, ref: "D3.2.14", paper: "2", commandTerm: "Explain", marks: 4,
        stem: L("Explain why human adult height shows continuous variation across a population rather than discrete categories like ABO blood groups.",
          "ヒトの成人身長がABO式血液型のような不連続な区分ではなく、集団全体で連続変異を示す理由を説明しなさい。",
          "解釋為何人類成人身高在種群中呈連續變異，而非像 ABO 血型般呈不連續類別。"),
        markscheme: [
          L("Human height is controlled by polygenic inheritance (many genes at multiple loci), whereas ABO blood group is controlled by one gene",
            "身長は複数の遺伝子座が関わるポリジーン遺伝である（ABO式は単一遺伝子）",
            "人類身高受多基因遺傳（多個不同基因座的多個基因）控制，而 ABO 血型僅受單基因控制"),
          L("Each contributing allele has a small additive effect on height (e.g. a multi-gene codominant additive model gives a bell-shaped distribution)",
            "各対立遺伝子が身長に対して小さな相加的効果をもち、組み合わせによって正規分布に近い形を作る",
            "每個等位基因對身高具有微小累加效應，隨基因數目增加呈現鐘形分布"),
          L("Environmental factors (such as childhood nutrition, protein intake, health/illness) further modify phenotype across individuals",
            "環境要因（成長期の栄養状態、疾病、生活環境など）も身長に影響し、差をさらに滑らかにする",
            "環境因素（如童年營養、蛋白質攝取、健康與疾病狀況）進一步修飾個體表現型"),
          L("Together, polygenic additive alleles and environmental variation generate an unbroken range forming a normal distribution curve",
            "ポリジーンの相加効果と環境変異の組み合わせにより、切れ目のない連続分布（正規分布）が生じる",
            "多基因累加效應與環境變異共同作用，產生無間斷的連續範圍並構成常態分布曲線")
        ],
        modelAnswer: L(
          "Unlike ABO blood groups—controlled by a single gene locus producing four discrete phenotypes—adult human height is a polygenic trait controlled by many genes at different loci, each exerting a small additive effect. As more gene loci contribute, the possible genotype classes multiply into a bell-shaped binomial distribution. Environmental influences such as childhood nutrition, disease and hormone health smooth out any remaining gaps, creating an unbroken continuous distribution across the population.",
          "単一遺伝子で決まるABO式血液型と異なり、ヒトの身長は多くの遺伝子座が小さな相加的効果をもつポリジーン形質である。関わる遺伝子が多いほど取り得る遺伝子型の段階が増え、さらに成長期の栄養や健康状態といった環境要因が加わることで境界のない連続的な正規分布が形成される。",
          "與單一基因決定四個獨立類別的 ABO 血型不同，成人身高屬於多基因性狀，由不同基因座上的多個基因共同決定，每個等位基因提供微小的累加效應。隨基因數目增加，組合級別大幅增多，加上童年營養、健康與疾病等環境因素的進一步修飾，最終在種群中形成無間斷的常態分布連續變異。"
        )
      },
      {
        id: "d3-2-q08", type: "short", ahl: false, difficulty: 3, ref: "D3.2.15", paper: "1B", commandTerm: "Determine", marks: 4,
        stem: L("A biology class measured the stem lengths (in cm) of 11 bean seedlings grown in bright light and sorted the results: 12.0, 13.5, 14.0, 14.2, 14.8, 15.0, 15.5, 16.0, 16.4, 17.0, 22.5. (a) Determine the median, Q1, Q3 and interquartile range (IQR). (b) Using the 1.5 × IQR rule, determine whether 22.5 cm is an outlier, showing your working.",
          "生物の授業で明るい光の下で育てたインゲンマメの芽生え11本の茎の長さ (cm) を測定し、昇順に並べた：12.0, 13.5, 14.0, 14.2, 14.8, 15.0, 15.5, 16.0, 16.4, 17.0, 22.5。(a) 中央値・Q1・Q3・四分位範囲 (IQR) を求めなさい。(b) 1.5 × IQR ルールを用いて、22.5 cm が外れ値かどうかを計算を示して判定しなさい。",
          "生物課在強光下量度 11 株豆苗的莖長（cm）並由小至大排列：12.0, 13.5, 14.0, 14.2, 14.8, 15.0, 15.5, 16.0, 16.4, 17.0, 22.5。(a) 求中位數、Q1、Q3 及四分位距 (IQR)。(b) 運用 1.5 × IQR 規則列出算式，判斷 22.5 cm 是否為異常值。"),
        markscheme: [
          L("(a) Median (6th value) = 15.0 cm; Q1 (median of lower 5 values) = 14.0 cm; Q3 (median of upper 5 values) = 16.4 cm",
            "(a) 中央値（6番目）= 15.0 cm、Q1（下5個の中央値）= 14.0 cm、Q3（上5個の中央値）= 16.4 cm",
            "(a) 中位數（第 6 個數）= 15.0 cm；Q1（較低 5 數的中位數）= 14.0 cm；Q3（較高 5 數的中位數）= 16.4 cm"),
          L("(a) IQR = Q3 − Q1 = 16.4 − 14.0 = 2.4 cm",
            "(a) IQR = 16.4 − 14.0 = 2.4 cm",
            "(a) IQR = 16.4 − 14.0 = 2.4 cm"),
          L("(b) Upper outlier threshold = Q3 + 1.5 × IQR = 16.4 + (1.5 × 2.4) = 16.4 + 3.6 = 20.0 cm",
            "(b) 上側の外れ値境界 = 16.4 + 1.5 × 2.4 = 16.4 + 3.6 = 20.0 cm",
            "(b) 上異常值界線 = Q3 + 1.5 × IQR = 16.4 + (1.5 × 2.4) = 16.4 + 3.6 = 20.0 cm"),
          L("(b) Since 22.5 cm > 20.0 cm, 22.5 cm IS an outlier (and upper whisker stops at 17.0 cm)",
            "(b) 22.5 cm > 20.0 cm であるため外れ値である（上側のひげは 17.0 cm で止める）",
            "(b) 由於 22.5 cm > 20.0 cm，22.5 cm 是異常值（上鬚線止於 17.0 cm）")
        ],
        modelAnswer: L(
          "(a) With n = 11 sorted values, the median is the 6th value = 15.0 cm. Excluding the median, Q1 is the middle of the lower 5 values (14.0 cm) and Q3 is the middle of the upper 5 values (16.4 cm). Thus IQR = 16.4 − 14.0 = 2.4 cm. (b) Upper outlier threshold = Q3 + 1.5 × IQR = 16.4 + (1.5 × 2.4) = 20.0 cm. Because 22.5 cm > 20.0 cm, 22.5 cm is an outlier.",
          "(a) 11個のデータの6番目である中央値は 15.0 cm、下位5個の中央値 Q1 = 14.0 cm、上位5個の中央値 Q3 = 16.4 cm、よって IQR = 16.4 − 14.0 = 2.4 cm。(b) 上側の外れ値境界 = 16.4 + 1.5 × 2.4 = 20.0 cm。22.5 cm > 20.0 cm なので、22.5 cm は外れ値と判定される。",
          "(a) 11 個已排序數據的中位數為第 6 個數 15.0 cm；下 5 個數的中位數 Q1 = 14.0 cm，上 5 個數的中位數 Q3 = 16.4 cm；IQR = 16.4 − 14.0 = 2.4 cm。(b) 上異常值界線 = 16.4 + (1.5 × 2.4) = 20.0 cm。因為 22.5 cm > 20.0 cm，所以 22.5 cm 屬於異常值。"
        )
      },
      {
        id: "d3-2-q09", type: "order", ahl: false, difficulty: 2, ref: "D3.2.2", paper: "1A",
        stem: L("Arrange the practical steps for conducting a controlled cross between two homozygous pea varieties (purple-flowered P₁ × white-flowered P₂) in the correct sequence.",
          "2つの純系エンドウ品種（紫花 P₁ × 白花 P₂）で管理された交配実験を行う手順を正しい順に並べなさい。",
          "把進行兩個純合豌豆品種（紫花 P₁ × 白花 P₂）受控雜交的實驗步驟按正確順序排列。"),
        items: [
          L("Remove the immature anthers from the P₁ flowers before pollen shed (emasculation)", "花粉が飛ぶ前に P₁ の花から未熟な葯を取り除く（除雄）", "在散粉前摘除 P₁ 花朵未成熟的花藥（去雄）"),
          L("Use a clean brush to transfer pollen from P₂ anthers onto the P₁ stigma", "清潔な筆を使って P₂ の葯から花粉を P₁ の柱頭へ移す", "用乾淨毛筆將 P₂ 花藥的花粉塗於 P₁ 柱頭上"),
          L("Cover the pollinated P₁ flowers with bags to prevent stray insect or wind pollination", "他の昆虫や風による受粉を防ぐため受粉後の P₁ の花に袋を掛ける", "為已授粉的 P₁ 花朵套袋，防止昆蟲或風帶來雜花粉"),
          L("Harvest mature F₁ seeds from the pods and grow F₁ plants to score phenotypes", "さやから成熟した F₁ 種子を収穫して育て、表現型を記録する", "從豆莢採收成熟 F₁ 種子並種植 F₁ 植株以記錄表型"),
          L("Allow F₁ flowers to self-pollinate and count the F₂ phenotypes to test the 3:1 ratio", "F₁ の花を自家受粉させ、F₂ の表現型を数えて 3:1 の分離比を検証する", "讓 F₁ 花朵自花傳粉，點算 F₂ 表型以檢驗 3:1 比例")
        ],
        explanation: L(
          "Emasculation must precede pollen transfer, followed by bagging, growing the F₁ generation, and selfing F₁ to obtain and count F₂ offspring.",
          "除雄 → 人工受粉 → 袋掛け → F₁の育成と記録 → F₁の自家受粉によるF₂の計数、の順に進みます。",
          "依序為：去雄 → 人工塗抹花粉 → 套袋隔離 → 種植觀察 F₁ → F₁ 自交並統計 F₂ 比例。"
        )
      },
      {
        id: "d3-2-q10", type: "mcq", ahl: false, difficulty: 2, ref: "D3.2.5–6", paper: "1A",
        stem: L("Water buttercup (Ranunculus aquatilis) plants cloned from a single individual develop finely divided thread-like leaves when submerged, yet grow broad flat leaves on shoots rising into the air. Which statement explains this observation?",
          "同じクローン個体から育てたバイカモ（Ranunculus）は、水中では細かく裂けた糸状の葉を、空気中では平たく広い葉をつくる。この観察を説明する記述はどれか。",
          "由單一無性繁殖植株複製的水毛茛在水中長出細裂絲狀葉，但伸出水面在空氣中則長出寬扁平葉。哪項陳述解釋此現象？"),
        options: [
          L("It is phenotypic plasticity: environmental cues change gene expression patterns without altering the plant's DNA sequence.",
            "表現型可塑性であり、DNA配列を変えることなく環境刺激に応じて遺伝子発現のパターンが変わるため。",
            "這屬於表型可塑性：環境訊號在不改變植物 DNA 序列的情況下改變了基因表現模式。"),
          L("Water acts as a mutagen that causes adaptive base substitutions in submerged shoots.",
            "水が突然変異原として働き、水中の茎に適応的な塩基置換を起こすため。",
            "水作為誘變劑在浸水莖部引發適應性鹼基置換突變。"),
          L("Submerged leaves are haploid clones while aerial leaves become diploid.",
            "水中の葉は単相であり、空中の葉は複相になるため。",
            "水中葉為單倍體而空氣中的葉變為二倍體。"),
          L("A recessive allele is transcribed only in air while the dominant allele is deleted underwater.",
            "潜性対立遺伝子が空気中でのみ転写され、水中では顕性対立遺伝子が欠失するため。",
            "隱性等位基因只在空氣中轉錄，而顯性等位基因在水中被刪除。")
        ],
        answer: 0,
        explanation: L(
          "A is correct: genetically identical clones share the same DNA sequence, so different leaf forms in different environments exemplify phenotypic plasticity caused by differential gene expression. B violates randomness of mutation, and C and D are biologically false.",
          "Aが正解です。クローンは同一のゲノムをもつため、環境に応じた葉形の変化は遺伝子発現の違いによる表現型可塑性です。",
          "A 正確：無性繁殖系基因組相同，故同一基因型在不同環境呈現不同葉形正是由於差異基因表現引起的表型可塑性。"
        )
      },
      {
        id: "d3-2-q11", type: "mcq", ahl: true, difficulty: 2, ref: "D3.2.16–17", paper: "1A",
        stem: L("In garden peas, yellow seed (Y) is dominant over green (y), and round seed (R) is dominant over wrinkled (r). The two genes are unlinked. Two heterozygous plants (YyRr × YyRr) are crossed and produce 320 offspring. How many are expected to have green, round seeds?",
          "エンドウで黄色種子 (Y) は緑色 (y) に、丸形 (R) はしわ形 (r) に対して顕性であり、2遺伝子は独立である。YyRr × YyRr の交配で320個の種子が得られた場合、緑色で丸形の種子はいくつと期待されるか。",
          "在豌豆中，黃色種子 (Y) 對綠色 (y) 為顯性，圓粒 (R) 對皺粒 (r) 為顯性，兩基因非連鎖。兩株雜合子 (YyRr × YyRr) 雜交共得 320 粒後代，預期有多少粒為綠色圓粒？"),
        options: [
          L("60", "60", "60"),
          L("180", "180", "180"),
          L("20", "20", "20"),
          L("80", "80", "80")
        ],
        answer: 0,
        explanation: L(
          "A is correct: an unlinked dihybrid cross YyRr × YyRr gives a 9 : 3 : 3 : 1 ratio. Green, round (yyR_) represents 3/16 of offspring: (3/16) × 320 = 60. B (180) is 9/16 (yellow round), C (20) is 1/16 (green wrinkled), and D (80) is 1/4 (test-cross proportion).",
          "Aが正解です。9:3:3:1 のうち「緑・丸 (yyR_)」は 3/16 なので、(3/16) × 320 = 60 個になります。",
          "A 正確：非連鎖雙雜交 YyRr × YyRr 的預期比例為 9:3:3:1，綠色圓粒 (yyR_) 佔 3/16，即 (3/16) × 320 = 60。"
        )
      },
      {
        id: "d3-2-q12", type: "multi", ahl: true, difficulty: 2, ref: "D3.2.19–20", paper: "1A",
        stem: L("Two autosomal genes A/a and B/b are linked on the same chromosome in a heterozygous individual with genotype <u>AB</u> / <u>ab</u>. Which statements are correct? Select all that apply.",
          "同じ常染色体上で連鎖した2つの遺伝子 A/a と B/b をもつヘテロ接合体 <u>AB</u> / <u>ab</u> について正しい記述はどれか。すべて選びなさい。",
          "某雜合個體的兩個常染色體基因 A/a 與 B/b 連鎖於同一染色體，基因型記作 <u>AB</u> / <u>ab</u>。下列哪些陳述正確？選出所有適用者。"),
        options: [
          L("The majority of gametes formed will have the parental genotypes AB and ab.",
            "作られる配偶子の大多数は親型の AB と ab になる。",
            "所形成的大部分配子均屬親代型 AB 與 ab。"),
          L("Recombinant gametes (Ab and aB) arise only when crossing over occurs between non-sister chromatids between the two loci in prophase I.",
            "組換え型配偶子（Ab と aB）は、第一減数分裂前期に両遺伝子座の間で非姉妹染色分体間の乗換えが起きたときにのみ生じる。",
            "重組配子（Ab 與 aB）僅在減數分裂前期 I 兩基因座之間的非姊妹染色單體發生互換時才產生。"),
          L("In a test cross with <u>ab</u> / <u>ab</u>, recombinant offspring will make up significantly less than 50% of progeny.",
            "<u>ab</u> / <u>ab</u> との検定交雑では、組換え型の子孫は全体の50%より有意に少なくなる。",
            "與 <u>ab</u> / <u>ab</u> 進行測交時，重組型後代比例將顯著低於 50%。"),
          L("Independent assortment at metaphase I produces equal numbers of AB, Ab, aB and ab gametes.",
            "第一減数分裂中期での独立分配により、AB・Ab・aB・ab の配偶子が同数作られる。",
            "減數分裂中期 I 的獨立分配會產生等量的 AB、Ab、aB 和 ab 配子。")
        ],
        answer: [0, 1, 2],
        explanation: L(
          "A, B and C are all true properties of autosomal gene linkage. D is false because genes on the same chromosome do not assort independently; independent assortment applies only to genes on separate chromosomes (or very far apart).",
          "A・B・Cが正しい連鎖の特徴です。Dは非連鎖（独立分配）の記述であり誤りです。",
          "A、B 和 C 皆為常染色體連鎖的正確特徵。D 錯誤，因同一染色體上的連鎖基因不遵從獨立分配。"
        )
      },
      {
        id: "d3-2-q13", type: "mcq", ahl: true, difficulty: 3, ref: "D3.2.20", paper: "1A",
        stem: L("A test cross between a heterozygous tomato plant (AaBb) and a homozygous recessive plant (aabb) produced 1000 seedlings: 420 AB, 410 ab, 88 Ab and 82 aB. What is the percentage of recombinants, and what does this indicate?",
          "ヘテロ接合体のトマト (AaBb) と潜性ホモ接合体 (aabb) の検定交雑で1000本の芽生えが得られた：AB が 420本、ab が 410本、Ab が 88本、aB が 82本。組換え体の割合とそれが示すことは何か。",
          "雜合番茄植株 (AaBb) 與隱性純合植株 (aabb) 測交共產生 1000 株幼苗：AB 有 420 株、ab 有 410 株、Ab 有 88 株、aB 有 82 株。重組體百分比是多少，以及這顯示甚麼？"),
        options: [
          L("17.0% recombinants; indicates autosomal gene linkage between loci A and B",
            "組換え体 17.0%；遺伝子座 A と B が常染色体上で連鎖していることを示す",
            "重組體佔 17.0%；顯示基因座 A 與 B 在常染色體上連鎖"),
          L("83.0% recombinants; indicates independent assortment of unlinked genes",
            "組換え体 83.0%；非連鎖遺伝子の独立分配を示す",
            "重組體佔 83.0%；顯示非連鎖基因的獨立分配"),
          L("17.0% recombinants; indicates incomplete dominance at locus A",
            "組換え体 17.0%；遺伝子座 A における不完全顕性を示す",
            "重組體佔 17.0%；顯示基因座 A 呈現不完全顯性"),
          L("50.0% recombinants; indicates lethal alleles removed half the offspring",
            "組換え体 50.0%；致死対立遺伝子が子の半分を除いたことを示す",
            "重組體佔 50.0%；顯示致死等位基因淘汰了一半後代")
        ],
        answer: 0,
        explanation: L(
          "A is correct: the two smaller classes (88 + 82 = 170) are the recombinants out of 1000 total offspring, giving (170 / 1000) × 100 = 17.0%. Because 17.0% is far below the 50% expected from independent assortment, the two loci are linked on the same autosome (<u>AB</u> / <u>ab</u>).",
          "Aが正解です。数が少ない2群（88 + 82 = 170）が組換え体であり、170 ÷ 1000 × 100 = 17.0% です。50%を大きく下回るため常染色体上の連鎖を示します。",
          "A 正確：數量較少的兩類（88 + 82 = 170）為重組體，佔 170 / 1000 = 17.0%，遠低於獨立分配預期的 50%，顯示兩基因連鎖於同一常染色體。"
        )
      },
      {
        id: "d3-2-q14", type: "short", ahl: true, difficulty: 3, ref: "D3.2.21", paper: "1B", commandTerm: "Calculate", marks: 5,
        stem: L("A student crossed two fruit flies (AaBb × aabb) and counted 200 offspring across four phenotypic classes, testing whether the two genes assort independently. (a) State the null hypothesis (H₀) and the expected count in each phenotypic class. (b) Calculate the chi-squared (χ²) value. (c) Given that the critical value at df = 3 and p = 0.05 is 7.815, deduce the conclusion of the test.",
          "ある生徒がショウジョウバエの交雑 (AaBb × aabb) で200匹の子を4つの表現型クラスに分類し、2つの遺伝子が独立に分配されるかを検定した。(a) 帰無仮説 (H₀) と各クラスの期待値を述べなさい。(b) カイ二乗 (χ²) 値を計算しなさい。(c) df = 3、p = 0.05 の臨界値が 7.815 であることから結論を推論しなさい。",
          "一名學生進行果蠅測交 (AaBb × aabb) 並點算四種表現型共 200 隻後代，以檢驗兩個基因是否獨立分配。(a) 寫出虛無假說 (H₀) 與每個表現型類別的預期數值。(b) 計算卡方 (χ²) 值。(c) 已知 df = 3 及 p = 0.05 時臨界值為 7.815，推斷檢驗結論。"),
        data: L(
          "<table><tr><th>Phenotype</th><th>Observed (O)</th><th>Expected (E)</th></tr><tr><td>A_B_</td><td>56</td><td>?</td></tr><tr><td>A_bb</td><td>44</td><td>?</td></tr><tr><td>aaB_</td><td>48</td><td>?</td></tr><tr><td>aabb</td><td>52</td><td>?</td></tr></table>",
          "<table><tr><th>表現型</th><th>観察値 (O)</th><th>期待値 (E)</th></tr><tr><td>A_B_</td><td>56</td><td>?</td></tr><tr><td>A_bb</td><td>44</td><td>?</td></tr><tr><td>aaB_</td><td>48</td><td>?</td></tr><tr><td>aabb</td><td>52</td><td>?</td></tr></table>",
          "<table><tr><th>表現型</th><th>觀察值 (O)</th><th>預期值 (E)</th></tr><tr><td>A_B_</td><td>56</td><td>?</td></tr><tr><td>A_bb</td><td>44</td><td>?</td></tr><tr><td>aaB_</td><td>48</td><td>?</td></tr><tr><td>aabb</td><td>52</td><td>?</td></tr></table>"
        ),
        markscheme: [
          L("(a) H₀: The two genes assort independently (observed counts fit a 1:1:1:1 ratio with no significant difference)",
            "(a) H₀：2つの遺伝子は独立に分配される（観察値は 1:1:1:1 の期待比と有意差がない）",
            "(a) H₀：兩個基因獨立分配（觀察值與 1:1:1:1 比例無顯著差異）"),
          L("(a) Expected count E = 200 ÷ 4 = 50 in each of the four classes",
            "(a) 各クラスの期待値 E = 200 ÷ 4 = 50",
            "(a) 四個類別的預期值各為 E = 200 ÷ 4 = 50"),
          L("(b) (56−50)²/50 + (44−50)²/50 + (48−50)²/50 + (52−50)²/50 = 0.72 + 0.72 + 0.08 + 0.08",
            "(b) (56−50)²/50 + (44−50)²/50 + (48−50)²/50 + (52−50)²/50 = 0.72 + 0.72 + 0.08 + 0.08",
            "(b) (56−50)²/50 + (44−50)²/50 + (48−50)²/50 + (52−50)²/50 = 0.72 + 0.72 + 0.08 + 0.08"),
          L("(b) χ² = 1.60",
            "(b) χ² = 1.60",
            "(b) χ² = 1.60"),
          L("(c) Since 1.60 ≤ 7.815 (p > 0.05), fail to reject H₀; deviation is due to chance, consistent with unlinked genes assorting independently",
            "(c) 1.60 ≤ 7.815 (p > 0.05) なので H₀ を棄却できない。差は偶然の範囲内であり、2遺伝子が独立に分配される（連鎖していない）ことと矛盾しない",
            "(c) 由於 1.60 ≤ 7.815 (p > 0.05)，不能拒絕 H₀；差異純屬隨機誤差，數據符合非連鎖基因獨立分配")
        ],
        modelAnswer: L(
          "(a) H₀: The two genes assort independently, giving an expected 1:1:1:1 test-cross ratio; thus E = 200 ÷ 4 = 50 per class. (b) χ² = (56−50)²/50 + (44−50)²/50 + (48−50)²/50 + (52−50)²/50 = 36/50 + 36/50 + 4/50 + 4/50 = 0.72 + 0.72 + 0.08 + 0.08 = 1.60. (c) Since χ² = 1.60 is well below the critical value 7.815 (df = 3, p = 0.05), we fail to reject H₀. The observed variation is consistent with chance and supports independent assortment of unlinked genes.",
          "(a) H₀：2つの遺伝子は独立に分配される（期待比 1:1:1:1、各クラスの期待値 E = 50）。(b) χ² = 36/50 + 36/50 + 4/50 + 4/50 = 0.72 + 0.72 + 0.08 + 0.08 = 1.60。(c) 1.60 ≤ 7.815（df = 3、p = 0.05）であるため H₀ は棄却できず、ばらつきは偶然によるもので独立の法則と一致する。",
          "(a) H₀：兩基因獨立分配，測交預期比例為 1:1:1:1，故每類預期值 E = 200 ÷ 4 = 50。(b) χ² = (56−50)²/50 + (44−50)²/50 + (48−50)²/50 + (52−50)²/50 = 0.72 + 0.72 + 0.08 + 0.08 = 1.60。(c) 因 χ² = 1.60 遠低於臨界值 7.815（df = 3、p = 0.05），未能拒絕 H₀；偏差屬隨機波動，結果支持兩基因非連鎖並獨立分配。"
        )
      },
      {
        id: "d3-2-q15", type: "short", ahl: true, difficulty: 3, ref: "D3.2.16, D3.2.19–20", paper: "2", commandTerm: "Compare", marks: 4,
        stem: L("Compare how meiosis produces recombinant gametes when two gene loci are on different chromosomes versus when they are linked close together on the same autosome.",
          "2つの遺伝子座が異なる染色体にある場合と、同じ常染色体上で近く連鎖している場合とで、減数分裂が組換え型配偶子を生み出す仕組みを比較しなさい。",
          "比較兩個基因座分別位於不同染色體上，與緊密連鎖於同一常染色體上時，減數分裂產生重組配子的過程。"),
        markscheme: [
          L("Both processes occur during meiosis I and can generate non-parental allele combinations in haploid gametes",
            "どちらも減数第一分裂で起こり、単相配偶子に親と異なる対立遺伝子組み合わせを生じ得る",
            "兩者皆在減數分裂 I 期間發生，並可在單倍體配子產生非親代等位基因組合"),
          L("When on different chromosomes, random orientation of bivalents at metaphase I gives independent assortment and 50% recombinant gametes",
            "異なる染色体上にある場合は、第一減数分裂中期の二価染色体のランダム配向（独立分配）により組換え型が50%生じる",
            "位於不同染色體時，中期 I 二價體的隨機排列（獨立分配）產生 50% 重組配子"),
          L("When closely linked on the same autosome, alleles tend to stay together during metaphase I, so independent assortment does not occur",
            "同じ常染色体上で連鎖している場合は中期に一緒に移動するため独立分配は起こらない",
            "緊密連鎖於同一常染色體時，等位基因在中期 I 一併移動，不發生獨立分配"),
          L("For linked genes, recombinants form only by crossing over between non-sister chromatids at chiasmata in prophase I, yielding significantly fewer than 50% recombinants",
            "連鎖遺伝子では第一減数分裂前期の非姉妹染色分体間の乗換えによってのみ組換え型が生じ、割合は50%よりはるかに低くなる",
            "連鎖基因只能靠前期 I 非姊妹染色單體之間互換產生重組體，比例顯著少於 50%")
        ],
        modelAnswer: L(
          "Both unlinked and linked gene pairs can yield recombinant gametes during meiosis I, but by different mechanisms and frequencies. When two loci sit on different chromosomes, random orientation of homologous pairs at metaphase I causes independent assortment, producing 50% parental and 50% recombinant gametes. By contrast, two loci close together on the same autosome are inherited as a linkage group and cannot assort independently; recombinants arise only when crossing over exchanges segments between non-sister chromatids in prophase I, producing significantly fewer than 50% recombinants.",
          "非連鎖と連鎖のどちらも減数第一分裂で組換え型配偶子を作り得るが、機構と割合が異なる。異なる染色体にある場合は、第一分裂中期の相同染色体対のランダムな並び方（独立分配）によって親型50%・組換え型50%が生じる。一方、同じ常染色体上で近く連鎖した遺伝子座は一緒に分配されるため独立分配せず、組換え型は第一分裂前期における非姉妹染色分体間の乗換えが起きたときにのみ生じるため、50%を大きく下回る。",
          "非連鎖與連鎖基因均能在減數分裂 I 產生重組配子，但機制與比例不同。位於不同染色體的基因在中期 I 因同源染色體對隨機排列而獨立分配，產生 50% 親代型與 50% 重組配子；相反，緊密連鎖於同一常染色體的基因會共同遺傳而無法獨立分配，僅當減數分裂前期 I 非姊妹染色單體之間發生互換時才形成重組配子，因此重組體比例遠低於 50%。"
        )
      },
      {
        id: "d3-2-q16", type: "match", ahl: true, difficulty: 2, ref: "D3.2.17–21", paper: "1A",
        stem: L("Match each HL inheritance term or value with its correct meaning.",
          "HLの遺伝学用語または数値と、その正しい意味を組み合わせなさい。",
          "把各項 HL 遺傳概念或數值與其正確含義配對。"),
        pairs: [
          { left: L("9 : 3 : 3 : 1", "9 : 3 : 3 : 1", "9 : 3 : 3 : 1"),
            right: L("Expected F₂ phenotypic ratio from crossing two unlinked dihybrid heterozygotes", "非連鎖の二遺伝子ヘテロ接合体どうしの交配で期待される F₂ 表現型比", "兩個非連鎖雙雜合子自交時預期的 F₂ 表型比例") },
          { left: L("7.815", "7.815", "7.815"),
            right: L("Critical χ² value at df = 3 and p = 0.05 for a four-class dihybrid cross", "4クラス二遺伝子雑種の χ² 検定における df = 3、p = 0.05 の臨界値", "四類雙基因雜交 χ² 檢驗在 df = 3、p = 0.05 時的臨界值") },
          { left: L("<u>AB</u> / <u>ab</u>", "<u>AB</u> / <u>ab</u>", "<u>AB</u> / <u>ab</u>"),
            right: L("Genetic notation indicating A and B alleles are linked on one homologous chromosome", "A と B が同じ相同染色体上で連鎖していることを示す遺伝記号", "顯示 A 與 B 等位基因連鎖在同一條同源染色體上的遺傳記法") },
          { left: L("Gene locus (e.g. Xq28)", "遺伝子座 (例: Xq28)", "基因座 (如 Xq28)"),
            right: L("Specific physical location of a gene on a chromosome", "染色体上における遺伝子の特定の物理的位置", "基因在染色體上的特定物理位置") }
        ],
        explanation: L(
          "9:3:3:1 is the F₂ ratio for unlinked dihybrid crosses; 7.815 is the χ² critical threshold for df = 3 at p = 0.05; paired-bar notation indicates autosomal linkage; and a locus specifies a gene's chromosome position.",
          "9:3:3:1 は非連鎖F₂の期待比、7.815 は df=3・p=0.05 のχ²臨界値、横線表記は連鎖、遺伝子座は染色体上の位置を表します。",
          "9:3:3:1 為非連鎖 F₂ 比例；7.815 為 df=3、p=0.05 的 χ² 臨界值；橫線記法代表連鎖；基因座指基因在染色體上的物理位置。"
        )
      }
    ]
  });
})();
