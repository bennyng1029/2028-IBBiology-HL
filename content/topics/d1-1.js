/* D1.1 DNA replication — IB Biology (first assessment 2025). Original explanations; see docs/syllabus-d.md for the guide statements. */
(function () {
  var L = function (en, ja, zh) { return { en: en, ja: ja, zh: zh }; };

  function semiConSvg(lang) {
    var mId = "d11-sc-arr-" + lang;
    var T = {
      aria: {
        en: "Semi-conservative DNA replication showing parent helix unzipping by helicase and two daughter helices each containing one parent strand and one newly synthesised strand, with A-T (2 hydrogen bonds) and C-G (3 hydrogen bonds).",
        ja: "半保存的DNA複製を示す図。ヘリカーゼが親DNAの二重らせんをほどき、2つの娘DNAがそれぞれ親鎖1本と新生鎖1本をもち、A–T（水素結合2本）とC–G（水素結合3本）で対合している。",
        zh: "半保留 DNA 複製示意圖，顯示解旋酶解開親代雙螺旋，兩個子代雙螺旋各含一條親代鏈與一條新合成鏈，並以 A–T（2 條氫鍵）及 C–G（3 條氫鍵）互補配對。"
      },
      parent: { en: "Parent DNA duplex", ja: "親 DNA 二重らせん", zh: "親代 DNA 雙螺旋" },
      helicase: { en: "Helicase", ja: "ヘリカーゼ", zh: "解旋酶" },
      oldLbl: { en: "Original template strand", ja: "元の鋳型鎖", zh: "原有模板鏈" },
      newLbl: { en: "New daughter strand", ja: "新生鎖", zh: "新合成子鏈" },
      polLbl: { en: "DNA polymerase", ja: "DNA ポリメラーゼ", zh: "DNA 聚合酶" },
      hb2: { en: "A = T (2 H-bonds)", ja: "A = T (水素結合 2本)", zh: "A = T (2 條氫鍵)" },
      hb3: { en: "C ≡ G (3 H-bonds)", ja: "C ≡ G (水素結合 3本)", zh: "C ≡ G (3 條氫鍵)" },
      daughter: { en: "2 identical daughter helices (each 1 old + 1 new strand)", ja: "2本の同一な娘DNA（各1本の親鎖 + 1本の新生鎖）", zh: "2 個相同的子代雙螺旋（各含 1 舊鏈 + 1 新鏈）" },
      cap: {
        en: "Semi-conservative replication: helicase breaks hydrogen bonds between A–T (2 H-bonds) and C–G (3 H-bonds), exposing each original strand as a template for DNA polymerase to build two identical daughter molecules.",
        ja: "半保存的複製：ヘリカーゼが A–T（2本）と C–G（3本）の水素結合を切って親鎖を露出し、DNAポリメラーゼが各鋳型に沿って2つの同一な娘DNA分子を合成する。",
        zh: "半保留複製：解旋酶斷開 A–T（2 條氫鍵）和 C–G（3 條氫鍵）之間的氫鍵以暴露模板鏈，DNA 聚合酶沿兩條模板合成兩個完全相同的子代 DNA 分子。"
      }
    };
    var l = function (k) { return T[k][lang] || T[k].en; };
    return '<figure><svg viewBox="0 0 520 250" width="100%" role="img" aria-label="' + l("aria") + '" style="max-width:580px">' +
      '<defs><marker id="' + mId + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-2)"/></marker></defs>' +
      /* Parent duplex on left */
      '<line x1="20" y1="95" x2="150" y2="95" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="20" y1="155" x2="150" y2="155" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>' +
      /* Base pairs in parent: A-T (2 dashes) and C-G (3 dashes) */
      '<g stroke="var(--line-strong)" stroke-width="1.5" stroke-dasharray="3 2">' +
      '<line x1="45" y1="98" x2="45" y2="152"/><line x1="51" y1="98" x2="51" y2="152"/>' +
      '<line x1="85" y1="98" x2="85" y2="152"/><line x1="90" y1="98" x2="90" y2="152"/><line x1="95" y1="98" x2="95" y2="152"/>' +
      '<line x1="125" y1="98" x2="125" y2="152"/><line x1="131" y1="98" x2="131" y2="152"/>' +
      '</g>' +
      '<g font-size="10" font-weight="bold" text-anchor="middle" fill="var(--ink)">' +
      '<text x="48" y="88">A</text><text x="48" y="168">T</text>' +
      '<text x="90" y="88">C</text><text x="90" y="168">G</text>' +
      '<text x="128" y="88">T</text><text x="128" y="168">A</text>' +
      '</g>' +
      '<text x="84" y="66" font-size="11" font-weight="bold" text-anchor="middle" fill="var(--ink)">' + l("parent") + '</text>' +
      /* Forking parent strands */
      '<path d="M 150 95 C 195 95 215 45 270 45 L 495 45" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M 150 155 C 195 155 215 205 270 205 L 495 205" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>' +
      /* Helicase wedge */
      '<polygon points="154,125 198,104 198,146" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2"/>' +
      '<text x="176" y="182" font-size="10.5" font-weight="bold" text-anchor="middle" fill="var(--warn)">' + l("helicase") + '</text>' +
      '<line x1="176" y1="170" x2="176" y2="148" stroke="var(--warn)" stroke-width="1.4" marker-end="url(#' + mId + ')"/>' +
      /* New complementary daughter strands */
      '<line x1="255" y1="92" x2="495" y2="92" stroke="var(--theme-d)" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="255" y1="158" x2="495" y2="158" stroke="var(--theme-d)" stroke-width="4" stroke-linecap="round"/>' +
      /* DNA polymerases */
      '<ellipse cx="262" cy="84" rx="22" ry="13" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>' +
      '<ellipse cx="262" cy="166" rx="22" ry="13" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>' +
      '<text x="262" y="114" font-size="10" font-weight="bold" text-anchor="middle" fill="var(--accent-ink)">' + l("polLbl") + '</text>' +
      /* Top daughter H-bonds (A-T 2 lines, C-G 3 lines, T-A 2 lines, G-C 3 lines) */
      '<g stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="3 2">' +
      '<line x1="312" y1="48" x2="312" y2="89"/><line x1="318" y1="48" x2="318" y2="89"/>' +
      '<line x1="362" y1="48" x2="362" y2="89"/><line x1="367" y1="48" x2="367" y2="89"/><line x1="372" y1="48" x2="372" y2="89"/>' +
      '<line x1="422" y1="48" x2="422" y2="89"/><line x1="428" y1="48" x2="428" y2="89"/>' +
      '<line x1="467" y1="48" x2="467" y2="89"/><line x1="472" y1="48" x2="472" y2="89"/><line x1="477" y1="48" x2="477" y2="89"/>' +
      /* Bottom daughter H-bonds */
      '<line x1="312" y1="161" x2="312" y2="202"/><line x1="318" y1="161" x2="318" y2="202"/>' +
      '<line x1="362" y1="161" x2="362" y2="202"/><line x1="367" y1="161" x2="367" y2="202"/><line x1="372" y1="161" x2="372" y2="202"/>' +
      '<line x1="422" y1="161" x2="422" y2="202"/><line x1="428" y1="161" x2="428" y2="202"/>' +
      '<line x1="467" y1="161" x2="467" y2="202"/><line x1="472" y1="161" x2="472" y2="202"/><line x1="477" y1="161" x2="477" y2="202"/>' +
      '</g>' +
      /* Base letters in daughter helices */
      '<g font-size="10" font-weight="bold" text-anchor="middle">' +
      '<text x="315" y="38" fill="var(--ink)">A</text><text x="315" y="104" fill="var(--theme-d)">T</text>' +
      '<text x="367" y="38" fill="var(--ink)">C</text><text x="367" y="104" fill="var(--theme-d)">G</text>' +
      '<text x="425" y="38" fill="var(--ink)">T</text><text x="425" y="104" fill="var(--theme-d)">A</text>' +
      '<text x="472" y="38" fill="var(--ink)">G</text><text x="472" y="104" fill="var(--theme-d)">C</text>' +
      '<text x="315" y="152" fill="var(--theme-d)">A</text><text x="315" y="218" fill="var(--ink)">T</text>' +
      '<text x="367" y="152" fill="var(--theme-d)">C</text><text x="367" y="218" fill="var(--ink)">G</text>' +
      '<text x="425" y="152" fill="var(--theme-d)">T</text><text x="425" y="218" fill="var(--ink)">A</text>' +
      '<text x="472" y="152" fill="var(--theme-d)">G</text><text x="472" y="218" fill="var(--ink)">C</text>' +
      '</g>' +
      /* Labels & legend */
      '<text x="367" y="20" font-size="10.5" font-weight="bold" text-anchor="middle" fill="var(--ink)">' + l("oldLbl") + '</text>' +
      '<text x="380" y="131" font-size="10.5" font-weight="bold" text-anchor="middle" fill="var(--theme-d)">' + l("newLbl") + '</text>' +
      '<text x="367" y="238" font-size="10.5" font-weight="bold" text-anchor="middle" fill="var(--ink-2)">' + l("daughter") + '</text>' +
      '<text x="118" y="22" font-size="10" fill="var(--accent-ink)" font-weight="bold">' + l("hb2") + ' &nbsp;|&nbsp; ' + l("hb3") + '</text>' +
      '</svg><figcaption>' + l("cap") + '</figcaption></figure>';
  }

  function gelProfileSvg(lang) {
    var mId = "d11-gel-arr-" + lang;
    var T = {
      aria: {
        en: "Gel electrophoresis DNA profile comparing a DNA ladder, Child, Mother, Alleged Father 1, and Alleged Father 2, showing shorter fragments migrating further towards the positive anode.",
        ja: "DNAラダー、子ども、母親、父親候補1、父親候補2を比較したゲル電気泳動DNAプロファイルの図。短い断片ほど陽極(+)側へ遠く移動している。",
        zh: "比較 DNA 分子量標準、子女、母親、疑父 1 及疑父 2 的凝膠電泳 DNA 譜分析圖，顯示較短片段向正極 (+) 移動得較遠。"
      },
      cathode: { en: "− Cathode (wells)", ja: "− 陰極 (ウェル)", zh: "− 負極 (加樣孔)" },
      anode: { en: "+ Anode", ja: "+ 陽極", zh: "+ 正極" },
      dir1: { en: "Migration of negatively charged DNA", ja: "負に帯電した DNA の移動方向", zh: "帶負電 DNA 遷移方向" },
      dir2: { en: "(shorter moves faster)", ja: "(短い断片ほど速く移動)", zh: "(片段越短移動越快)" },
      l0: { en: "Ladder", ja: "標準", zh: "標準" },
      l1: { en: "Mother", ja: "母", zh: "母親" },
      l2: { en: "Child", ja: "子", zh: "子女" },
      l3: { en: "Father 1", ja: "父1", zh: "疑父1" },
      l4: { en: "Father 2", ja: "父2", zh: "疑父2" },
      noteM: { en: "from Mother", ja: "母由来", zh: "來自母親" },
      noteF: { en: "matches Father 2", ja: "父2と一致", zh: "與疑父2吻合" },
      cap: {
        en: "Paternity DNA profile on an electrophoresis gel (scale logarithmic by fragment length in bp). Every band in the Child (lane 3) comes from either the Mother (750 bp, 300 bp) or biological Father 2 (500 bp, 200 bp).",
        ja: "親子鑑定のゲル電気泳動DNAプロファイル（塩基対数 bp の対数スケールで作図）。子ども（レーン3）の各バンドは母親（750 bp、300 bp）または実父である父2（500 bp、200 bp）のいずれかに由来する。",
        zh: "親子鑑定凝膠電泳 DNA 譜（按片段長度 bp 對數比例繪製）。子女（第 3 泳道）的每條條帶要麼來自母親（750 bp、300 bp），要麼與親生父親疑父 2（500 bp、200 bp）完全吻合。"
      }
    };
    var l = function (k) { return T[k][lang] || T[k].en; };
    return '<figure><svg viewBox="0 0 540 264" width="100%" role="img" aria-label="' + l("aria") + '" style="max-width:580px">' +
      '<defs><marker id="' + mId + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)"/></marker></defs>' +
      /* Electrodes */
      '<text x="68" y="16" font-size="10" font-weight="bold" fill="var(--bad)">' + l("cathode") + '</text>' +
      '<text x="68" y="252" font-size="10" font-weight="bold" fill="var(--good)">' + l("anode") + '</text>' +
      '<g transform="translate(4,16)">' +
      /* Gel slab */
      '<rect x="64" y="28" width="320" height="190" rx="4" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.5"/>' +
      /* Migration arrow + wrapped vertical text */
      '<line x1="46" y1="46" x2="46" y2="202" stroke="var(--accent)" stroke-width="2" marker-end="url(#' + mId + ')"/>' +
      '<text x="16" y="124" font-size="8.5" fill="var(--accent-ink)" font-weight="bold" text-anchor="middle" transform="rotate(-90 16 124)"><tspan x="16" dy="0">' + l("dir1") + '</tspan><tspan x="16" dy="10">' + l("dir2") + '</tspan></text>' +
      /* Wells and lane headers */
      '<g font-size="10" font-weight="bold" text-anchor="middle" fill="var(--ink)">' +
      '<text x="100" y="21">' + l("l0") + '</text><rect x="85" y="34" width="30" height="6" fill="var(--line-strong)"/>' +
      '<text x="160" y="21">' + l("l1") + '</text><rect x="145" y="34" width="30" height="6" fill="var(--line-strong)"/>' +
      '<text x="220" y="21">' + l("l2") + '</text><rect x="205" y="34" width="30" height="6" fill="var(--line-strong)"/>' +
      '<text x="280" y="21">' + l("l3") + '</text><rect x="265" y="34" width="30" height="6" fill="var(--line-strong)"/>' +
      '<text x="340" y="21">' + l("l4") + '</text><rect x="325" y="34" width="30" height="6" fill="var(--line-strong)"/>' +
      '</g>' +
      /* Ladder bands + bp labels */
      '<g fill="var(--ink-2)">' +
      '<rect x="86" y="50" width="28" height="4" rx="1"/>' +
      '<rect x="86" y="69" width="28" height="4" rx="1"/>' +
      '<rect x="86" y="95" width="28" height="4" rx="1"/>' +
      '<rect x="86" y="128" width="28" height="4" rx="1"/>' +
      '<rect x="86" y="155" width="28" height="4" rx="1"/>' +
      '<rect x="86" y="200" width="28" height="4" rx="1"/>' +
      '</g>' +
      '<g font-size="9" fill="var(--muted)" text-anchor="end">' +
      '<text x="82" y="55">1000</text><text x="82" y="74">750</text><text x="82" y="100">500</text>' +
      '<text x="82" y="133">300</text><text x="82" y="160">200</text><text x="82" y="205">100 bp</text>' +
      '</g>' +
      /* Mother (750, 300) */
      '<g fill="var(--accent)">' +
      '<rect x="146" y="69" width="28" height="5" rx="1"/>' +
      '<rect x="146" y="128" width="28" height="5" rx="1"/>' +
      '</g>' +
      /* Child (750 [M], 500 [F2], 300 [M], 200 [F2]) */
      '<rect x="206" y="69" width="28" height="5" rx="1" fill="var(--accent)"/>' +
      '<rect x="206" y="95" width="28" height="5" rx="1" fill="var(--good)"/>' +
      '<rect x="206" y="128" width="28" height="5" rx="1" fill="var(--accent)"/>' +
      '<rect x="206" y="155" width="28" height="5" rx="1" fill="var(--good)"/>' +
      /* Father 1 (1000, 300) */
      '<g fill="var(--bad)">' +
      '<rect x="266" y="50" width="28" height="5" rx="1"/>' +
      '<rect x="266" y="128" width="28" height="5" rx="1"/>' +
      '</g>' +
      /* Father 2 (750, 500, 200) */
      '<g fill="var(--good)">' +
      '<rect x="326" y="69" width="28" height="5" rx="1"/>' +
      '<rect x="326" y="95" width="28" height="5" rx="1"/>' +
      '<rect x="326" y="155" width="28" height="5" rx="1"/>' +
      '</g>' +
      /* Callouts on right */
      '<g font-size="9.5" font-weight="bold">' +
      '<line x1="238" y1="71" x2="392" y2="71" stroke="var(--accent)" stroke-dasharray="3 2" stroke-width="1.2"/>' +
      '<text x="396" y="75" fill="var(--accent-ink)">750 bp: ' + l("noteM") + '</text>' +
      '<line x1="238" y1="97" x2="392" y2="97" stroke="var(--good)" stroke-dasharray="3 2" stroke-width="1.2"/>' +
      '<text x="396" y="101" fill="var(--good)">500 bp: ' + l("noteF") + '</text>' +
      '<line x1="238" y1="130" x2="392" y2="130" stroke="var(--accent)" stroke-dasharray="3 2" stroke-width="1.2"/>' +
      '<text x="396" y="134" fill="var(--accent-ink)">300 bp: ' + l("noteM") + '</text>' +
      '<line x1="238" y1="157" x2="392" y2="157" stroke="var(--good)" stroke-dasharray="3 2" stroke-width="1.2"/>' +
      '<text x="396" y="161" fill="var(--good)">200 bp: ' + l("noteF") + '</text>' +
      '</g>' +
      '</g>' +
      '</svg><figcaption>' + l("cap") + '</figcaption></figure>';
  }
  function ahlForkSvg(lang) {
    var mId = "d11-ahl-arr-" + lang;
    var T = {
      aria: {
        en: "AHL replication fork showing 5′ to 3′ synthesis on both strands: continuous leading strand towards helicase and discontinuous lagging strand Okazaki fragments away from the fork, with RNA primers, DNA Pol III, DNA Pol I, and DNA ligase.",
        ja: "AHLの複製フォークの図。ヘリカーゼ方向に連続合成されるリーディング鎖と、フォークと逆向きに不連続合成されるラギング鎖（岡崎フラグメント）、RNAプライマー、DNAポリメラーゼIII・I、DNAリガーゼが示されている。",
        zh: "AHL 複製叉示意圖：前導鏈朝向解旋酶以 5′→3′ 連續合成，滯後鏈背離複製叉以 5′→3′ 不連續合成岡崎片段，並顯示 RNA 引物、DNA 聚合酶 III、DNA 聚合酶 I 與 DNA 連接酶。"
      },
      forkDir: { en: "Fork movement (helicase)", ja: "フォーク進行方向 (ヘリカーゼ)", zh: "複製叉推進方向 (解旋酶)" },
      leading: { en: "Leading strand (continuous, 5′→3′)", ja: "リーディング鎖 (連続合成 5′→3′)", zh: "前導鏈 (連續合成，5′→3′)" },
      lagging: { en: "Lagging strand (Okazaki fragments, 5′→3′)", ja: "ラギング鎖 (岡崎フラグメント 5′→3′)", zh: "滯後鏈 (岡崎片段，5′→3′)" },
      primer: { en: "RNA primer (primase)", ja: "RNAプライマー (プライマーゼ)", zh: "RNA 引物 (引物酶)" },
      pol3: { en: "Pol III", ja: "Pol III", zh: "Pol III" },
      pol1: { en: "Pol I (replaces primer)", ja: "Pol I (プライマー置換)", zh: "Pol I (替換引物)" },
      ligase: { en: "Ligase (seals nick)", ja: "リガーゼ (隙間を連結)", zh: "連接酶 (封合缺口)" },
      cap: {
        en: "AHL replication fork: DNA polymerases only add nucleotides 5′ → 3′. The leading strand grows continuously toward the advancing fork, whereas the lagging strand is built away from the fork in Okazaki fragments requiring multiple RNA primers, Pol I replacement, and DNA ligase.",
        ja: "AHLの複製フォーク：DNAポリメラーゼは5′→3′方向にのみヌクレオチドを付加する。リーディング鎖は進行するフォークへ向かって連続的に伸びる一方、ラギング鎖はフォークから離れる向きに岡崎フラグメントとして不連続に合成され、複数のRNAプライマー、Pol Iによる置換、DNAリガーゼによる連結が必要になる。",
        zh: "AHL 複製叉：DNA 聚合酶只能沿 5′→3′ 方向加上核苷酸。前導鏈朝複製叉推進方向連續延長；滯後鏈則背離複製叉以岡崎片段不連續合成，需要多個 RNA 引物、DNA 聚合酶 I 替換引物及 DNA 連接酶封合缺口。"
      }
    };
    var l = function (k) { return T[k][lang] || T[k].en; };
    return '<figure><svg viewBox="0 0 540 260" width="100%" role="img" aria-label="' + l("aria") + '" style="max-width:600px">' +
      '<defs><marker id="' + mId + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-2)"/></marker></defs>' +
      /* Fork movement arrow at top */
      '<line x1="250" y1="22" x2="120" y2="22" stroke="var(--warn)" stroke-width="2" marker-end="url(#' + mId + ')"/>' +
      '<text x="256" y="26" font-size="10.5" font-weight="bold" fill="var(--warn)">' + l("forkDir") + '</text>' +
      /* Parent strands opening to right */
      '<path d="M 28 130 L 118 130 C 165 130 185 68 235 68 L 510 68" fill="none" stroke="var(--ink)" stroke-width="3.5"/>' +
      '<path d="M 28 150 L 118 150 C 165 150 185 212 235 212 L 510 212" fill="none" stroke="var(--ink)" stroke-width="3.5"/>' +
      '<text x="20" y="122" font-size="10" font-weight="bold" fill="var(--ink)">5′</text>' +
      '<text x="20" y="164" font-size="10" font-weight="bold" fill="var(--ink)">3′</text>' +
      '<text x="515" y="72" font-size="10" font-weight="bold" fill="var(--ink)">3′</text>' +
      '<text x="515" y="216" font-size="10" font-weight="bold" fill="var(--ink)">5′</text>' +
      /* Helicase triangle */
      '<polygon points="118,140 164,116 164,164" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2"/>' +
      /* Leading strand (top, continuous 5' -> 3' leftwards toward fork) */
      '<rect x="462" y="92" width="38" height="6" rx="2" fill="var(--bad)"/>' +
      '<line x1="462" y1="95" x2="195" y2="95" stroke="var(--theme-d)" stroke-width="4" marker-end="url(#' + mId + ')"/>' +
      '<text x="504" y="99" font-size="10" font-weight="bold" fill="var(--theme-d)">5′</text>' +
      '<text x="174" y="99" font-size="10" font-weight="bold" fill="var(--theme-d)">3′</text>' +
      '<ellipse cx="212" cy="95" rx="18" ry="11" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>' +
      '<text x="212" y="99" font-size="9.5" font-weight="bold" text-anchor="middle" fill="var(--accent-ink)">' + l("pol3") + '</text>' +
      '<text x="345" y="52" font-size="10.5" font-weight="bold" text-anchor="middle" fill="var(--theme-d)">' + l("leading") + '</text>' +
      /* Lagging strand (bottom, Okazaki fragments 5' -> 3' rightwards away from fork) */
      /* Fragment 1 (closest to fork, newest, still growing) */
      '<rect x="200" y="182" width="32" height="6" rx="2" fill="var(--bad)"/>' +
      '<line x1="232" y1="185" x2="294" y2="185" stroke="var(--theme-d)" stroke-width="4" marker-end="url(#' + mId + ')"/>' +
      '<text x="188" y="189" font-size="10" font-weight="bold" fill="var(--theme-d)">5′</text>' +
      '<text x="302" y="189" font-size="10" font-weight="bold" fill="var(--theme-d)">3′</text>' +
      '<ellipse cx="272" cy="185" rx="18" ry="11" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>' +
      '<text x="272" y="189" font-size="9.5" font-weight="bold" text-anchor="middle" fill="var(--accent-ink)">' + l("pol3") + '</text>' +
      /* Fragment 2 (middle, Pol I replacing primer) */
      '<rect x="322" y="182" width="26" height="6" rx="2" fill="var(--bad)"/>' +
      '<line x1="348" y1="185" x2="404" y2="185" stroke="var(--theme-d)" stroke-width="4"/>' +
      '<ellipse cx="335" cy="166" rx="16" ry="10" fill="var(--ahl-soft)" stroke="var(--ahl)" stroke-width="1.5"/>' +
      '<text x="335" y="152" font-size="9.5" font-weight="bold" text-anchor="middle" fill="var(--ahl)">' + l("pol1") + '</text>' +
      /* Fragment 3 (right, Ligase sealing nick) */
      '<line x1="414" y1="185" x2="500" y2="185" stroke="var(--theme-d)" stroke-width="4" marker-end="url(#' + mId + ')"/>' +
      '<text x="504" y="189" font-size="10" font-weight="bold" fill="var(--theme-d)">3′</text>' +
      '<rect x="400" y="161" width="18" height="14" rx="3" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.5"/>' +
      '<text x="454" y="152" font-size="9.5" font-weight="bold" text-anchor="middle" fill="var(--good)">' + l("ligase") + '</text>' +
      '<text x="355" y="236" font-size="10.5" font-weight="bold" text-anchor="middle" fill="var(--theme-d)">' + l("lagging") + '</text>' +
      /* Legend bottom-left */
      '<rect x="28" y="226" width="22" height="6" rx="2" fill="var(--bad)"/>' +
      '<text x="56" y="233" font-size="9.5" font-weight="bold" fill="var(--bad)">' + l("primer") + '</text>' +
      '</svg><figcaption>' + l("cap") + '</figcaption></figure>';
  }

  var DATA_GEL_Q = function (lang) {
    return gelProfileSvg(lang);
  };

  IB.registerTopic({
    id: "D1.1",
    slug: "d1-1",
    theme: "D",
    level: 1,
    ahlOnly: false,
    title: L("DNA replication", "DNA複製", "DNA 複製"),
    guidingQuestions: [
      L("How is new DNA produced?", "新しいDNAはどのようにしてつくられるか。", "新的 DNA 是如何產生的？"),
      L(
        "How has knowledge of DNA replication enabled applications in biotechnology?",
        "DNA複製に関する知識は、バイオテクノロジーの応用をどのように可能にしてきたか。",
        "對 DNA 複製的認識如何促成生物技術中的各項應用？"
      )
    ],
    summary: L(
      "Cells copy their DNA before dividing so every daughter cell receives an exact copy of the genome. Helicase unwinds the double helix and breaks hydrogen bonds, allowing DNA polymerase to build two new strands by semi-conservative complementary base pairing; the same principle powers PCR amplification and gel electrophoresis in DNA profiling. At HL, you examine 5′→3′ polymerase directionality, continuous leading versus discontinuous lagging strand synthesis (Okazaki fragments), primase, Pol III, Pol I and ligase, and proofreading.",
      "細胞は分裂の前に DNA を複製し、すべての娘細胞がゲノムの正確なコピーを受け取れるようにします。ヘリカーゼが二重らせんをほどいて水素結合を切断し、DNA ポリメラーゼが相補的塩基対合に基づく半保存的複製で2本の新生鎖を合成します。この原理は PCR 増幅やゲル電気泳動による DNA プロファイリングにも応用されています。HL では 5′→3′ の方向性、リーディング鎖とラギング鎖（岡崎フラグメント）、プライマーゼ・Pol III・Pol I・リガーゼ、および校正機能を学びます。",
      "細胞在分裂前會複製 DNA，確保每個子細胞都獲得完全相同的基因組複本。解旋酶解開雙螺旋並斷開氫鍵，讓 DNA 聚合酶透過半保留複製與互補鹼基配對合成兩條新鏈；同一原理亦用於生物技術的聚合酶鏈反應 (PCR) 與凝膠電泳 DNA 譜分析。HL 進一步探討 5′→3′ 聚合方向性、前導鏈與滯後鏈（岡崎片段）、引物酶、DNA 聚合酶 III 與 I、連接酶及校對機制。"
    ),

    sections: [
      {
        ref: "D1.1.1",
        ahl: false,
        heading: L(
          "DNA replication: producing exact copies",
          "DNA複製：正確なコピーの生成",
          "DNA 複製：產生完全相同的複本"
        ),
        body: L(
          "<p><span class=\"term\">DNA replication</span> is the process by which a cell produces exact copies of its DNA molecules with identical base sequences. Copying happens during interphase (S phase) before nuclear division so genetic continuity is preserved across cells and generations.</p>" +
          "<ul>" +
          "<li><strong>Growth and tissue repair:</strong> multicellular organisms divide by mitosis to grow and replace damaged or worn-out cells (such as skin or gut lining); each new cell needs the complete genome.</li>" +
          "<li><strong>Asexual reproduction:</strong> single-celled organisms and cloning plants or animals pass identical DNA copies to offspring.</li>" +
          "<li><strong>Gamete formation:</strong> diploid cells replicate their DNA before meiosis so chromosomes can be halved accurately into haploid gametes.</li>" +
          "</ul>",
          "<p><span class=\"term\">DNA複製 (DNA replication)</span> とは、細胞が同一の塩基配列をもつ DNA 分子の正確なコピーをつくる過程です。複製は核分裂前の間期（S期）に起こり、細胞間および世代間での遺伝的連続性を保ちます。</p>" +
          "<ul>" +
          "<li><strong>成長と組織の修復：</strong>多細胞生物は成長や傷ついた組織の置換のために体細胞分裂を行い、すべての新しい細胞が完全なゲノムを受け取る必要があります。</li>" +
          "<li><strong>無性生殖：</strong>単細胞生物や栄養生殖する植物などでは、親と同一の DNA コピーが子に受け継がれます。</li>" +
          "<li><strong>配偶子形成：</strong>二倍体細胞は減数分裂の前に DNA を複製し、その後正確に半減させて半数体の配偶子をつくります。</li>" +
          "</ul>",
          "<p><span class=\"term\">DNA 複製 (DNA replication)</span> 是細胞製造具有相同鹼基序列的精確 DNA 複本之過程。複製在核分裂前的間期（S 期）進行，以維持細胞之間及世代之間的遺傳連續性。</p>" +
          "<ul>" +
          "<li><strong>生長與組織修復：</strong>多細胞生物透過有絲分裂生長並替換受損或老化的細胞，每個新細胞都需要完整的基因組。</li>" +
          "<li><strong>無性生殖：</strong>單細胞生物及無性繁殖的植物或動物藉此把相同的 DNA 複本傳給後代。</li>" +
          "<li><strong>配子形成：</strong>二倍體細胞在減數分裂前先複製 DNA，以便準確減半並產生單倍體配子。</li>" +
          "</ul>"
        )
      },

      {
        ref: "D1.1.2",
        ahl: false,
        heading: L(
          "Semi-conservative replication and base pairing",
          "半保存的複製と相補的塩基対合",
          "半保留複製與互補鹼基配對"
        ),
        body: L(
          "<p>DNA replication is <span class=\"term\">semi-conservative</span>: after one round of replication, each of the two resulting double helices consists of <strong>one original (parent) strand</strong> conserved intact and <strong>one newly synthesised daughter strand</strong> assembled from free nucleotides.</p>" +
          "<p>Accuracy depends on <span class=\"term\">complementary base pairing</span> via hydrogen bonds:</p>" +
          "<ul>" +
          "<li><strong>Adenine (A)</strong> always pairs with <strong>thymine (T)</strong> via <strong>2 hydrogen bonds</strong>.</li>" +
          "<li><strong>Cytosine (C)</strong> always pairs with <strong>guanine (G)</strong> via <strong>3 hydrogen bonds</strong>.</li>" +
          "</ul>" +
          "<p>Because each base forms stable hydrogen bonds only with its complementary partner (purine + pyrimidine), each exposed parent strand acts as an unambiguous template specifying the exact sequence of the new strand.</p>" +
          semiConSvg("en"),
          "<p>DNA複製は <span class=\"term\">半保存的 (semi-conservative)</span> に進みます。1回の複製後にできる2つの二重らせんは、それぞれ<strong>元の（親）鎖 1本</strong>と、遊離ヌクレオチドからつくられた<strong>新しく合成された鎖 1本</strong>からなります。</p>" +
          "<p>複製の正確さは、水素結合による <span class=\"term\">相補的塩基対合 (complementary base pairing)</span> によって保証されます。</p>" +
          "<ul>" +
          "<li><strong>アデニン (A)</strong> は常に<strong>チミン (T)</strong> と<strong>2本の水素結合</strong>で対合します。</li>" +
          "<li><strong>シトシン (C)</strong> は常に<strong>グアニン (G)</strong> と<strong>3本の水素結合</strong>で対合します。</li>" +
          "</ul>" +
          "<p>各塩基は相補的な相手（プリンとピリミジン）とだけ安定した水素結合をつくるため、露出した親鎖1本が新しい鎖の配列をただ1通りに決定する鋳型となります。</p>" +
          semiConSvg("ja"),
          "<p>DNA 複製屬於 <span class=\"term\">半保留複製 (semi-conservative replication)</span>：經過一輪複製後，產生的兩個雙螺旋各由<strong>一條原本的親代鏈</strong>和<strong>一條由游離核苷酸新合成的子鏈</strong>組成。</p>" +
          "<p>複製的準確性依賴氫鍵維繫的 <span class=\"term\">互補鹼基配對 (complementary base pairing)</span>：</p>" +
          "<ul>" +
          "<li><strong>腺嘌呤 (A)</strong> 總是透過 <strong>2 條氫鍵</strong>與<strong>胸腺嘧啶 (T)</strong> 配對。</li>" +
          "<li><strong>胞嘧啶 (C)</strong> 總是透過 <strong>3 條氫鍵</strong>與<strong>鳥嘌呤 (G)</strong> 配對。</li>" +
          "</ul>" +
          "<p>由於每種鹼基只能與其互補夥伴（嘌呤配嘧啶）形成穩定的氫鍵，暴露出來的每條親代鏈都能作為明確的模板，精準決定新鏈的鹼基序列。</p>" +
          semiConSvg("zh")
        ),
        deeper: L(
          "<p><strong>Why A–T (2 H-bonds) and C–G (3 H-bonds) matter for stability and copying.</strong></p>" +
          "<ul>" +
          "<li><strong>Hydrogen-bond counting:</strong> a short double-stranded segment <code>5′-ATGCCG-3′</code> paired with <code>3′-TACGGC-5′</code> has 2 A–T pairs (2 × 2 = 4 H-bonds) and 4 C–G pairs (4 × 3 = 12 H-bonds), giving 16 hydrogen bonds in total. Regions rich in G–C pairs require more thermal energy (a higher melting temperature) to separate.</li>" +
          "<li><strong>Semi-conservative vs conservative:</strong> in a hypothetical <em>conservative</em> model, the original duplex would stay intact while a totally new duplex was built; in reality, each daughter molecule is half old and half new (verified by Meselson and Stahl using <sup>15</sup>N/<sup>14</sup>N density centrifugation in A1.2).</li>" +
          "</ul>" +
          "<p><strong>Mark-scheme phrasing:</strong> \"each new DNA molecule contains one original/parental strand and one newly synthesised strand\"; \"hydrogen bonds form between complementary bases (A–T with two, C–G with three)\".</p>",
          "<p><strong>A–T（水素結合2本）と C–G（水素結合3本）の意義。</strong></p>" +
          "<ul>" +
          "<li><strong>水素結合数の計算例：</strong>短い二本鎖 <code>5′-ATGCCG-3′</code> / <code>3′-TACGGC-5′</code> には A–T 対が 2組（2×2 = 4本）、C–G 対が 4組（4×3 = 12本）あり、合計 16本の水素結合があります。G–C 対が多い領域ほど、鎖をほどくのに高い熱エネルギーが必要です。</li>" +
          "<li><strong>半保存的 vs 保存的：</strong>もし<em>保存的複製</em>なら親の二本鎖はそのまま残り、全く新しい二本鎖が別につくられます。実際には各娘DNAは半分が旧鎖・半分が新鎖です（A1.2 のメセルソンとスタールの実験で確認）。</li>" +
          "</ul>" +
          "<p><strong>採点表現：</strong>「各娘DNAは1本の元の親鎖と1本の新生鎖からなる」「相補的な塩基間に水素結合が形成される（A–Tは2本、C–Gは3本）」。</p>",
          "<p><strong>為何 A–T（2 條氫鍵）與 C–G（3 條氫鍵）對穩定性及複製至關重要。</strong></p>" +
          "<ul>" +
          "<li><strong>計算氫鍵數目示例：</strong>一段雙鏈 DNA <code>5′-ATGCCG-3′</code> 與 <code>3′-TACGGC-5′</code> 配對時，共有 2 對 A–T（2 × 2 = 4 條氫鍵）和 4 對 C–G（4 × 3 = 12 條氫鍵），合共 16 條氫鍵。富含 G–C 對的區域需要較多熱能才能分開兩條鏈。</li>" +
          "<li><strong>半保留複製對比保留複製：</strong>在假設的<em>保留複製</em>中，原有雙螺旋保持完整，另行合成全新的雙螺旋；實際上每個子代分子都由一條舊鏈和一條新鏈組成（已於 A1.2 的梅瑟森與斯塔爾實驗驗證）。</li>" +
          "</ul>" +
          "<p><strong>評分用語：</strong>「每個子代 DNA 分子含有一條原有親代鏈和一條新合成鏈」；「互補鹼基之間形成氫鍵（A–T 兩條、C–G 三條）」。</p>"
        )
      },

      {
        ref: "D1.1.3",
        ahl: false,
        heading: L(
          "Roles of helicase and DNA polymerase",
          "ヘリカーゼとDNAポリメラーゼの役割",
          "解旋酶與 DNA 聚合酶的作用"
        ),
        body: L(
          "<p>Two core enzymes collaborate at SL to copy DNA accurately:</p>" +
          "<table>" +
          "<tr><th>Enzyme</th><th>Key action</th><th>Molecular bonds changed</th></tr>" +
          "<tr><td><strong>Helicase</strong></td><td>Unwinds the DNA double helix and separates the two antiparallel strands at the replication fork.</td><td>Breaks <strong>hydrogen bonds</strong> between complementary base pairs.</td></tr>" +
          "<tr><td><strong>DNA polymerase</strong></td><td>Moves along each exposed template strand simultaneously, pairing free nucleotides and linking them into a new sugar–phosphate backbone.</td><td>Forms strong <strong>covalent bonds</strong> between sugar and phosphate by <strong>condensation</strong> (after H-bonds align complementary bases).</td></tr>" +
          "</table>" +
          "<p>Two separate DNA polymerase enzymes operate at the same time — one on each template strand — to build the two new daughter strands concurrently.</p>",
          "<p>基礎レベル（SL）では、次の2つの主要な酵素が協力して DNA を正確に複製します。</p>" +
          "<table>" +
          "<tr><th>酵素</th><th>主な働き</th><th>変化する化学結合</th></tr>" +
          "<tr><td><strong>ヘリカーゼ (helicase)</strong></td><td>二重らせんをほどき、複製フォークで2本の逆平行な鎖を引き離す。</td><td>相補的塩基対の間の<strong>水素結合</strong>を切断する。</td></tr>" +
          "<tr><td><strong>DNAポリメラーゼ (DNA polymerase)</strong></td><td>露出した2本の鋳型鎖それぞれに沿って同時に進み、遊離ヌクレオチドを並べて新しい糖−リン酸骨格をつくる。</td><td><strong>縮合反応</strong>により糖とリン酸の間に強い<strong>共有結合</strong>を形成する（塩基対合は水素結合による）。</td></tr>" +
          "</table>" +
          "<p>2つの別々の DNA ポリメラーゼが、両方の鋳型鎖上で同時に新しい娘鎖を合成します。</p>",
          "<p>在 SL 課程中，兩種核心酶協同作用以準確複製 DNA：</p>" +
          "<table>" +
          "<tr><th>酶</th><th>主要作用</th><th>改變的化學鍵</th></tr>" +
          "<tr><td><strong>解旋酶 (helicase)</strong></td><td>解開 DNA 雙螺旋，並在複製叉處把兩條反向平行鏈分開。</td><td>斷開互補鹼基對之間的<strong>氫鍵</strong>。</td></tr>" +
          "<tr><td><strong>DNA 聚合酶 (DNA polymerase)</strong></td><td>同時沿著兩條暴露的模板鏈移動，配對游離核苷酸並把它們連成新的糖−磷酸骨架。</td><td>透過<strong>縮合反應</strong>在糖與磷酸之間形成強的<strong>共價鍵</strong>（互補鹼基先行以氫鍵對齊）。</td></tr>" +
          "</table>" +
          "<p>兩個獨立的 DNA 聚合酶會同時在兩條模板鏈上運作，並行合成兩條新的子鏈。</p>"
        ),
        examTip: L(
          "Keep the two enzymes and two bond types cleanly separated: helicase breaks weak hydrogen bonds between bases; DNA polymerase forms covalent sugar–phosphate bonds along the backbone by condensation.",
          "2つの酵素と2種類の結合を明確に区別しましょう。ヘリカーゼは塩基間の水素結合を切り、DNAポリメラーゼは縮合反応で骨格の共有結合をつくります。",
          "切勿混淆兩種酶與兩種化學鍵：解旋酶斷開鹼基之間的弱氫鍵；DNA 聚合酶則透過縮合反應形成骨架上的共價糖−磷酸鍵。"
        )
      },

      {
        ref: "D1.1.4",
        ahl: false,
        heading: L(
          "Polymerase chain reaction (PCR) and gel electrophoresis",
          "PCR（ポリメラーゼ連鎖反応）とゲル電気泳動",
          "聚合酶鏈反應 (PCR) 與凝膠電泳"
        ),
        widget: "dna-replication",
        widgetOptions: { tab: 0 },
        body: L(
          "<p>Understanding DNA replication led to two foundational biotechnology tools that copy and separate DNA in vitro:</p>" +
          "<p><strong>1. Polymerase Chain Reaction (PCR) — copying DNA exponentially:</strong></p>" +
          "<p>A thermal cycler repeats three temperature steps for 25–35 cycles in a tube containing template DNA, short synthetic <strong>primers</strong> flanking the target region, free deoxynucleotides, and heat-stable <span class=\"term\"><em>Taq</em> polymerase</span> (isolated from the thermophilic bacterium <em>Thermus aquaticus</em> living in hot springs):</p>" +
          "<ol>" +
          "<li><strong>Denaturation (~95 °C):</strong> high heat breaks hydrogen bonds between the two strands (replacing helicase), separating DNA into single templates. <em>Taq</em> polymerase does not denature at 95 °C.</li>" +
          "<li><strong>Annealing (~55–65 °C):</strong> cooling allows short single-stranded DNA primers to bind by complementary base pairing to the ends of the target sequence.</li>" +
          "<li><strong>Extension (~72 °C):</strong> optimum temperature for <em>Taq</em> polymerase to synthesise complementary strands from each primer.</li>" +
          "</ol>" +
          "<p>Each cycle doubles the number of target DNA molecules, producing exponential amplification of <strong>2<sup>n</sup></strong> copies per original template after <em>n</em> cycles.</p>" +
          "<p><strong>2. Gel electrophoresis — separating fragments by length:</strong></p>" +
          "<ul>" +
          "<li>DNA molecules carry a <strong>negative charge</strong> on their phosphate backbone groups, so when placed in wells at the negative electrode (cathode) of an electric field, fragments migrate through a porous agarose gel toward the <strong>positive anode (+)</strong>.</li>" +
          "<li>Smaller (shorter) fragments squeeze through gel pores more easily and migrate <strong>faster and further</strong> than longer fragments.</li>" +
          "<li>A reference <strong>DNA ladder</strong> of known fragment lengths lets researchers estimate the size of each unknown band after staining with fluorescent dye.</li>" +
          "</ul>" +
          "<p>Explore DNA replication, PCR cycling and gel separation interactively in the lab widget below.</p>",
          "<p>DNA複製の理解は、試験管内で DNA を増幅・分離する2つの基本技術を生み出しました。</p>" +
          "<p><strong>1. ポリメラーゼ連鎖反応 (PCR) — DNAの指数関数的増幅：</strong></p>" +
          "<p>鋳型 DNA、標的領域を挟む短い合成<strong>プライマー (primers)</strong>、遊離ヌクレオチド、および温泉の好熱菌 <em>Thermus aquaticus</em> 由来の耐熱性 <span class=\"term\">Taqポリメラーゼ (Taq polymerase)</span> を入れた反応液をサーマルサイクラーにかけ、次の3温度段階を 25〜35 サイクル繰り返します。</p>" +
          "<ol>" +
          "<li><strong>熱変性 (~95 °C)：</strong>高温により2本の鎖の間の水素結合を切断します（ヘリカーゼの役割）。<em>Taq</em>ポリメラーゼは 95 °C でも変性しません。</li>" +
          "<li><strong>アニーリング (~55–65 °C)：</strong>冷却すると、短い一本鎖 DNA プライマーが相補的塩基対合によって標的配列の両端に結合します。</li>" +
          "<li><strong>伸長 (~72 °C)：</strong><em>Taq</em>ポリメラーゼの最適温度で、各プライマーから相補鎖が合成されます。</li>" +
          "</ol>" +
          "<p>1サイクルごとに標的 DNA 分子数が倍増するため、<em>n</em> サイクル後には元の鋳型1分子あたり <strong>2<sup>n</sup></strong> 倍という指数関数的な増幅が起こります。</p>" +
          "<p><strong>2. ゲル電気泳動 (gel electrophoresis) — 長さによる断片分離：</strong></p>" +
          "<ul>" +
          "<li>DNA はリン酸基によって<strong>負の電荷</strong>を帯びているため、陰極 (−) 側のウェルに注入して電圧をかけると、多孔質なアガロースゲル中を<strong>陽極 (+)</strong> に向かって移動します。</li>" +
          "<li>短い（小さい）断片ほどゲルの網目を通り抜けやすく、長い断片よりも<strong>速く、遠くまで</strong>移動します。</li>" +
          "<li>既知サイズの <strong>DNAラダー (DNA ladder)</strong> と並べて泳動し、染色することで各バンドの塩基対数（bp）を推定できます。</li>" +
          "</ul>" +
          "<p>下のインタラクティブで DNA複製・PCRサイクル・ゲル電気泳動を試してみましょう。</p>",
          "<p>對 DNA 複製機制的理解催生了兩種在體外複製及分離 DNA 的核心生物技術工具：</p>" +
          "<p><strong>1. 聚合酶鏈反應 (PCR) — 指數級擴增 DNA：</strong></p>" +
          "<p>在含有模板 DNA、夾住目標區域的合成短<strong>引物 (primers)</strong>、游離脫氧核苷酸，以及耐熱的 <span class=\"term\"><em>Taq</em> 聚合酶 (Taq polymerase)</span>（取自溫泉嗜熱細菌 <em>Thermus aquaticus</em>）的反應管中，熱循環儀重複以下三個溫度步驟 25–35 個循環：</p>" +
          "<ol>" +
          "<li><strong>變性 (~95 °C)：</strong>高溫斷開雙鏈之間的氫鍵（取代解旋酶的作用），將雙鏈分離成單鏈模板；<em>Taq</em> 聚合酶在此高溫下不會變性。</li>" +
          "<li><strong>退火 / 黏合 (~55–65 °C)：</strong>降溫讓短單鏈 DNA 引物透過互補鹼基配對結合到目標序列兩端。</li>" +
          "<li><strong>延伸 (~72 °C)：</strong>在 <em>Taq</em> 聚合酶的最適溫度下，從每個引物開始合成互補鏈。</li>" +
          "</ol>" +
          "<p>每個循環都會令目標 DNA 數目倍增，經過 <em>n</em> 個循環後，每個原有模板可擴增至 <strong>2<sup>n</sup></strong> 個複本。</p>" +
          "<p><strong>2. 凝膠電泳 (gel electrophoresis) — 按長度分離片段：</strong></p>" +
          "<ul>" +
          "<li>DNA 骨架上的磷酸基團帶<strong>負電荷</strong>；把樣本放入負極（陰極）端加樣孔並通電後，DNA 片段會穿過多孔瓊脂糖凝膠向<strong>正極（陽極，+）</strong>遷移。</li>" +
          "<li>較短（較細）的片段較容易穿過凝膠孔隙，因此比長片段遷移得<strong>更快、更遠</strong>。</li>" +
          "<li>同時跑一條已知長度的 <strong>DNA 分子量標準 (DNA ladder)</strong> 並以螢光染料染色，即可推算未知條帶的鹼基對長度 (bp)。</li>" +
          "</ul>" +
          "<p>使用下方的互動模擬器操作 DNA 複製、PCR 循環及凝膠電泳。</p>"
        ),
        deeper: L(
          "<p><strong>Worked PCR amplification calculation.</strong> Starting with <em>N</em><sub>0</sub> double-stranded template copies, after <em>n</em> cycles the copy number is <strong><em>N</em> = <em>N</em><sub>0</sub> × 2<sup><em>n</em></sup></strong>.</p>" +
          "<table>" +
          "<tr><th>Cycles (<em>n</em>)</th><th>Copies from 1 template (2<sup><em>n</em></sup>)</th><th>Copies from 50 templates</th></tr>" +
          "<tr><td>5</td><td>32</td><td>1 600</td></tr>" +
          "<tr><td>10</td><td>1 024</td><td>51 200</td></tr>" +
          "<tr><td>20</td><td>1 048 576 (≈ 1.05 × 10<sup>6</sup>)</td><td>≈ 5.24 × 10<sup>7</sup></td></tr>" +
          "<tr><td>30</td><td>1 073 741 824 (≈ 1.07 × 10<sup>9</sup>)</td><td>≈ 5.37 × 10<sup>10</sup></td></tr>" +
          "</table>" +
          "<p>In practice, amplification slows and plateaus in late cycles once primers or free nucleotides become limiting.</p>" +
          "<p><strong>Why human DNA polymerase cannot be used in PCR:</strong> human DNA polymerase denatures irreversibly at 95 °C during step 1, so fresh enzyme would have to be added manually every single cycle. <em>Taq</em> polymerase evolved in hot-spring bacteria and retains tertiary stability at 95 °C.</p>",
          "<p><strong>PCR 増幅数の計算例。</strong>最初の二本鎖鋳型数を <em>N</em><sub>0</sub> とすると、<em>n</em> サイクル後の理論コピー数は <strong><em>N</em> = <em>N</em><sub>0</sub> × 2<sup><em>n</em></sup></strong> です。</p>" +
          "<table>" +
          "<tr><th>サイクル数 (<em>n</em>)</th><th>鋳型1分子からのコピー数 (2<sup><em>n</em></sup>)</th><th>鋳型50分子から</th></tr>" +
          "<tr><td>5</td><td>32</td><td>1 600</td></tr>" +
          "<tr><td>10</td><td>1 024</td><td>51 200</td></tr>" +
          "<tr><td>20</td><td>1 048 576 (約 1.05 × 10<sup>6</sup>)</td><td>約 5.24 × 10<sup>7</sup></td></tr>" +
          "<tr><td>30</td><td>1 073 741 824 (約 1.07 × 10<sup>9</sup>)</td><td>約 5.37 × 10<sup>10</sup></td></tr>" +
          "</table>" +
          "<p>実際には、プライマーや遊離ヌクレオチドが消費されて不足すると終盤のサイクルで増幅が頭打ちになります。</p>" +
          "<p><strong>ヒトの DNA ポリメラーゼを PCR に使えない理由：</strong>段階1の 95 °C で不可逆的に変性してしまうためです。好熱菌由来の <em>Taq</em> ポリメラーゼは 95 °C でも立体構造を保てます。</p>",
          "<p><strong>PCR 指數擴增計算示例。</strong>設起始雙鏈模板數為 <em>N</em><sub>0</sub>，經過 <em>n</em> 個循環後理論複本數為 <strong><em>N</em> = <em>N</em><sub>0</sub> × 2<sup><em>n</em></sup></strong>。</p>" +
          "<table>" +
          "<tr><th>循環數 (<em>n</em>)</th><th>1 個模板的複本數 (2<sup><em>n</em></sup>)</th><th>50 個模板的複本數</th></tr>" +
          "<tr><td>5</td><td>32</td><td>1 600</td></tr>" +
          "<tr><td>10</td><td>1 024</td><td>51 200</td></tr>" +
          "<tr><td>20</td><td>1 048 576 (約 1.05 × 10<sup>6</sup>)</td><td>約 5.24 × 10<sup>7</sup></td></tr>" +
          "<tr><td>30</td><td>1 073 741 824 (約 1.07 × 10<sup>9</sup>)</td><td>約 5.37 × 10<sup>10</sup></td></tr>" +
          "</table>" +
          "<p>實際操作中，當引物或游離核苷酸在後期循環逐漸耗盡時，擴增速率會減慢並趨於平緩。</p>" +
          "<p><strong>為何人類 DNA 聚合酶不能用於 PCR：</strong>人類酶會在第一步 95 °C 加熱時不可逆變性，無法在多個循環中持續運作；而來自溫泉細菌的 <em>Taq</em> 聚合酶在 95 °C 下仍保持結構穩定。</p>"
        )
      },

      {
        ref: "D1.1.5",
        ahl: false,
        heading: L(
          "DNA profiling and its applications",
          "DNAプロファイリングとその応用",
          "DNA 譜分析及其應用"
        ),
        body: L(
          "<p><span class=\"term\">DNA profiling</span> combines PCR and gel electrophoresis to compare the lengths of highly variable non-coding <strong>tandem repeats</strong> (short repeated base motifs scattered in the genome) across individuals. Because unrelated people inherit different numbers of repeats from their parents, each person (except identical twins) has a distinct banding pattern.</p>" +
          "<ul>" +
          "<li><strong>Biological sources:</strong> DNA can be extracted and amplified by PCR from tiny traces of <strong>blood</strong> (white blood cells, since mature mammalian red blood cells lack nuclei), <strong>saliva</strong> (cheek epithelial cells), <strong>hair follicles</strong> (root cells, not dead hair shaft), <strong>semen</strong>, or ancient bone/museum samples.</li>" +
          "<li><strong>Forensic investigations:</strong> matching crime-scene DNA profiles against suspects either excludes suspects (any unmatched band rules them out) or provides strong statistical evidence linking a suspect to a sample.</li>" +
          "<li><strong>Paternity and relatedness testing:</strong> half of a child's bands are inherited from the biological mother and the other half from the biological father — every band in the child that does not appear in the mother <em>must</em> be present in the biological father.</li>" +
          "<li><strong>Wildlife conservation:</strong> matching confiscated ivory, timber, or bushmeat profiles against geographical populations identifies poaching hotspots and verifies captive-bred versus illegally harvested animals.</li>" +
          "</ul>" +
          gelProfileSvg("en"),
          "<p><span class=\"term\">DNAプロファイリング (DNA profiling)</span> は、PCR とゲル電気泳動を組み合わせて、個人間で反復回数が大きく異なる非コード領域の <strong>タンデムリピート (tandem repeats)</strong> の長さを比較する手法です。血縁のない他人同士では両親から受け継ぐ反復回数が異なるため、一卵性双生児を除き個人ごとに固有のバンドパターンが得られます。</p>" +
          "<ul>" +
          "<li><strong>試料となる生体材料：</strong>PCR で微量から増幅できるため、<strong>血液</strong>（白血球由来；成熟した哺乳類の赤血球は無核）、<strong>唾液</strong>（口腔上皮細胞）、<strong>毛根（毛包）細胞</strong>（角化した毛幹ではなく生きた毛根）、<strong>精液</strong>、あるいは古代の骨・標本などが用いられます。</li>" +
          "<li><strong>法医学的鑑定：</strong>現場資料と容疑者のプロファイルを比較し、一致しないバンドがあれば容疑から除外でき、一致すれば強力な統計的証拠となります。</li>" +
          "<li><strong>親子鑑定・血縁調査：</strong>子どもの各バンドは半分が母親、半分が実父から受け継がれるため、母親にないバンドはすべて実父のレーンに存在しなければなりません。</li>" +
          "<li><strong>野生生物保全：</strong>押収された象牙や木材、野生動物肉の DNA プロファイルを産地集団と比較することで、密猟地域の特定や違法取引の摘発に役立てられます。</li>" +
          "</ul>" +
          gelProfileSvg("ja"),
          "<p><span class=\"term\">DNA 譜分析 (DNA profiling)</span> 結合 PCR 與凝膠電泳，比較個體之間非編碼區內高度可變的<strong>串聯重複序列 (tandem repeats)</strong> 長度。由於沒有親緣關係的人從父母繼承的重複次數不同，除同卵雙胞胎外，每個人的條帶圖譜都獨一無二。</p>" +
          "<ul>" +
          "<li><strong>生物樣本來源：</strong>由於 PCR 可擴增微量樣本，DNA 可提取自<strong>血液</strong>（來自白血球，因成熟哺乳動物紅血球無細胞核）、<strong>唾液</strong>（口腔上皮細胞）、<strong>毛囊細胞</strong>（毛根活細胞而非死掉的毛幹）、<strong>精液</strong>，或古代骨骼／博物館樣本。</li>" +
          "<li><strong>法證鑑定：</strong>把犯罪現場的 DNA 譜與疑犯比對；任何不吻合的條帶即可排除該疑犯，完全吻合則提供強有力的統計學證據。</li>" +
          "<li><strong>親子及親緣鑑定：</strong>子女一半的條帶遺傳自生母，另一半遺傳自生父——凡是不存在於母親譜中的子女條帶，<em>必須</em>出現在親生父親的泳道中。</li>" +
          "<li><strong>野生生物保育：</strong>把充公的象牙、木材或野味樣本與地理種群比對，可追蹤偷獵熱點並分辨人工繁殖與非法野外捕撈個體。</li>" +
          "</ul>" +
          gelProfileSvg("zh")
        )
      },

      {
        ref: "D1.1.6",
        ahl: true,
        heading: L(
          "Directionality of DNA polymerases (AHL)",
          "DNAポリメラーゼの方向性 (AHL)",
          "DNA 聚合酶的方向性 (AHL)"
        ),
        body: L(
          "<p>Each DNA strand is chemically asymmetric because of how carbons 1′ to 5′ are arranged in deoxyribose:</p>" +
          "<ul>" +
          "<li>The <strong>5′ end</strong> carries a free <strong>phosphate group</strong> attached to the 5′ carbon of deoxyribose.</li>" +
          "<li>The <strong>3′ end</strong> carries a free <strong>hydroxyl group (–OH)</strong> attached to the 3′ carbon of <strong>deoxyribose</strong>.</li>" +
          "</ul>" +
          "<p>DNA polymerases have an active site that fits only one chemical geometry: they can only attach the <strong>5′ phosphate group of an incoming free deoxynucleotide</strong> onto the <strong>free 3′ –OH group on the deoxyribose</strong> at the growing end of the DNA strand (forming a covalent phosphodiester bond via condensation).</p>" +
          "<p>Consequently, every new DNA strand is synthesised strictly in the <span class=\"term\">5′ → 3′ direction</span>, while DNA polymerase reads the antiparallel template strand in the 3′ → 5′ direction.</p>",
          "<p>デオキシリボースの 1′〜5′ 炭素の配置により、DNA 鎖には化学的な方向性があります。</p>" +
          "<ul>" +
          "<li><strong>5′ 末端：</strong>デオキシリボースの 5′ 炭素に結合した遊離の<strong>リン酸基</strong>があります。</li>" +
          "<li><strong>3′ 末端：</strong><strong>デオキシリボース</strong>の 3′ 炭素に結合した遊離の<strong>ヒドロキシ基 (–OH)</strong> があります。</li>" +
          "</ul>" +
          "<p>DNA ポリメラーゼの活性部位は特定の立体配置にしか適合しないため、<strong>入ってくる遊離デオキシヌクレオチドの 5′ リン酸基</strong>を、伸長中の DNA 鎖の末端にある<strong>デオキシリボース上の遊離 3′ –OH 基</strong>にしか付加できません（縮合反応でホスホジエステル結合を形成）。</p>" +
          "<p>その結果、新しい DNA 鎖は必ず <span class=\"term\">5′ → 3′ 方向 (5′ → 3′ directionality)</span> に合成され、逆平行な鋳型鎖は 3′ → 5′ 方向に読み取られます。</p>",
          "<p>由於脫氧核糖分子中 1′ 至 5′ 碳原子的排列方式，每條 DNA 鏈都具有化學方向性：</p>" +
          "<ul>" +
          "<li><strong>5′ 端：</strong>帶有連接在脫氧核糖 5′ 碳上的游離<strong>磷酸基團</strong>。</li>" +
          "<li><strong>3′ 端：</strong>帶有連接在<strong>脫氧核糖</strong> 3′ 碳上的游離<strong>羥基 (–OH)</strong>。</li>" +
          "</ul>" +
          "<p>DNA 聚合酶的活性部位只配合單一幾何方向：它只能把<strong>進入的游離脫氧核苷酸的 5′ 磷酸基團</strong>連接到正在延長的 DNA 鏈末端的<strong>脫氧核糖 3′ –OH 基團</strong>上（透過縮合反應形成共價磷酸二酯鍵）。</p>" +
          "<p>因此，所有新 DNA 鏈都嚴格沿 <span class=\"term\">5′ → 3′ 方向 (5′ → 3′ directionality)</span> 合成，而反向平行的模板鏈則沿 3′ → 5′ 方向被讀取。</p>"
        ),
        examTip: L(
          "Always specify the pentose sugar in AHL D1.1 answers: incoming 5′ phosphate joins to the 3′ –OH on <strong>deoxyribose</strong> (not ribose, which applies to transcription in D1.2).",
          "AHLのD1.1では五炭糖の名前を明記しましょう。5′リン酸が結合するのは<strong>デオキシリボース</strong>の3′ –OHです（リボースはD1.2の転写）。",
          "在 AHL D1.1 回答時必須指明五碳糖名稱：5′ 磷酸接在<strong>脫氧核糖</strong>的 3′ –OH 上（核糖則用於 D1.2 的轉錄）。"
        )
      },

      {
        ref: "D1.1.7–8",
        ahl: true,
        heading: L(
          "Leading vs lagging strand and replication enzymes (AHL)",
          "リーディング鎖とラギング鎖、および複製酵素群 (AHL)",
          "前導鏈對比滯後鏈及複製酶系統 (AHL)"
        ),
        widget: "dna-replication",
        widgetOptions: { tab: 1 },
        body: L(
          "<p>Because the two template strands of a DNA helix are antiparallel, yet DNA polymerases only build 5′→3′, the two strands at a replication fork are replicated simultaneously in opposite physical directions relative to fork movement:</p>" +
          "<ul>" +
          "<li><span class=\"term\">Leading strand</span>: the template runs 3′→5′ toward the advancing fork, so DNA polymerase III synthesises the new strand 5′→3′ <strong>continuously towards the replication fork</strong> following right behind helicase (needing only a single RNA primer).</li>" +
          "<li><span class=\"term\">Lagging strand</span>: the template runs 5′→3′ toward the fork, so new DNA must be synthesised 5′→3′ <strong>discontinuously away from the replication fork</strong> in short segments called <span class=\"term\">Okazaki fragments</span> as new template DNA becomes exposed.</li>" +
          "</ul>" +
          "<p>Four enzymes work sequentially on the lagging strand (and initiate the leading strand):</p>" +
          "<table>" +
          "<tr><th>Enzyme</th><th>Role on leading strand</th><th>Role on lagging strand</th></tr>" +
          "<tr><td><strong>DNA primase</strong></td><td>Synthesises <strong>one short RNA primer</strong> at the replication origin to provide a free 3′ –OH.</td><td>Synthesises a <strong>new RNA primer for every Okazaki fragment</strong> because Pol III cannot start a chain de novo.</td></tr>" +
          "<tr><td><strong>DNA polymerase III</strong></td><td>Extends continuously 5′→3′ from the single primer toward the fork.</td><td>Extends each Okazaki fragment 5′→3′ away from the fork until reaching the previous primer.</td></tr>" +
          "<tr><td><strong>DNA polymerase I</strong></td><td>Removes the starting RNA primer and replaces it with DNA nucleotides.</td><td>Removes <strong>every RNA primer</strong> between Okazaki fragments and replaces RNA nucleotides with complementary DNA nucleotides.</td></tr>" +
          "<tr><td><strong>DNA ligase</strong></td><td>Not needed internally once continuous synthesis finishes (except sealing ends/origins).</td><td>Joins adjacent Okazaki fragments by sealing the remaining nick in the sugar–phosphate backbone via a covalent <strong>phosphodiester bond</strong>.</td></tr>" +
          "</table>" +
          ahlForkSvg("en") +
          "<p>Switch to the AHL fork tab in the interactive widget below to step through Okazaki fragment synthesis, primer replacement, and ligation.</p>",
          "<p>DNA二重らせんの2本の鋳型鎖は逆平行であり、DNAポリメラーゼは 5′→3′ 方向にしか合成できないため、複製フォークでは両鎖がフォークの進行方向に対して互いに逆向きに同時複製されます。</p>" +
          "<ul>" +
          "<li><span class=\"term\">リーディング鎖 (leading strand)</span>：鋳型がフォーク進行方向へ 3′→5′ に走っているため、DNAポリメラーゼ III がヘリカーゼの後ろを追うように<strong>フォークへ向かって連続的に</strong> 5′→3′ 合成します（RNAプライマーは最初の1つだけ）。</li>" +
          "<li><span class=\"term\">ラギング鎖 (lagging strand)</span>：鋳型がフォークへ向かって 5′→3′ に走っているため、鋳型が露出するたびに<strong>フォークから遠ざかる向きへ不連続に</strong> 5′→3′ 合成され、<span class=\"term\">岡崎フラグメント (Okazaki fragments)</span> と呼ばれる短い断片がつくられます。</li>" +
          "</ul>" +
          "<p>複製では次の4種類の酵素が段階的に働きます。</p>" +
          "<table>" +
          "<tr><th>酵素</th><th>リーディング鎖での働き</th><th>ラギング鎖での働き</th></tr>" +
          "<tr><td><strong>DNAプライマーゼ (DNA primase)</strong></td><td>複製開始点に<strong>1本の短いRNAプライマー</strong>を合成し、遊離 3′ –OH を供給する。</td><td>Pol III が単独で鎖を始められないため、<strong>すべての岡崎フラグメントごとにRNAプライマー</strong>を合成する。</td></tr>" +
          "<tr><td><strong>DNAポリメラーゼ III (DNA polymerase III)</strong></td><td>1つのプライマーからフォークへ向かって連続的に 5′→3′ 伸長する。</td><td>各岡崎フラグメントを前のプライマーに届くまでフォークから離れる向きに 5′→3′ 伸長する。</td></tr>" +
          "<tr><td><strong>DNAポリメラーゼ I (DNA polymerase I)</strong></td><td>開始点のRNAプライマーを取り除き、DNAヌクレオチドに置き換える。</td><td>岡崎フラグメント間の<strong>すべてのRNAプライマー</strong>を取り除き、相補的な DNA ヌクレオチドに置き換える。</td></tr>" +
          "<tr><td><strong>DNAリガーゼ (DNA ligase)</strong></td><td>連続鎖の内部では通常不要（終端や開始点の連結を除く）。</td><td>隣り合う岡崎フラグメント間の糖−リン酸骨格の切れ目（ニック）に共有結合の<strong>ホスホジエステル結合</strong>をつくって連結する。</td></tr>" +
          "</table>" +
          ahlForkSvg("ja") +
          "<p>下のインタラクティブの AHL タブで、岡崎フラグメントの合成・プライマー置換・リガーゼによる連結を操作して確認しましょう。</p>",
          "<p>由於 DNA 雙螺旋的兩條模板鏈反向平行，而 DNA 聚合酶只能沿 5′→3′ 方向合成，複製叉上的兩條新鏈會相對於複製叉推進方向朝相反物理方向同時合成：</p>" +
          "<ul>" +
          "<li><span class=\"term\">前導鏈 (leading strand)</span>：模板朝複製叉推進方向呈 3′→5′ 走向，DNA 聚合酶 III 跟隨解旋酶<strong>朝複製叉方向連續地</strong>以 5′→3′ 合成新鏈（只需一個 RNA 引物）。</li>" +
          "<li><span class=\"term\">滯後鏈 (lagging strand)</span>：模板朝複製叉呈 5′→3′ 走向，隨模板逐漸暴露，新鏈必須<strong>背離複製叉方向不連續地</strong>以 5′→3′ 合成，形成稱為<span class=\"term\">岡崎片段 (Okazaki fragments)</span> 的短片段。</li>" +
          "</ul>" +
          "<p>四種酶依序完成複製（特別是在滯後鏈上）：</p>" +
          "<table>" +
          "<tr><th>酶</th><th>在前導鏈的作用</th><th>在滯後鏈的作用</th></tr>" +
          "<tr><td><strong>DNA 引物酶 (DNA primase)</strong></td><td>在複製起點合成<strong>一個短 RNA 引物</strong>，提供游離 3′ –OH 端。</td><td>由於 Pol III 不能從零開始合成新鏈，需為<strong>每段岡崎片段各合成一個 RNA 引物</strong>。</td></tr>" +
          "<tr><td><strong>DNA 聚合酶 III (DNA polymerase III)</strong></td><td>從單一引物朝複製叉連續地沿 5′→3′ 延伸。</td><td>背離複製叉沿 5′→3′ 延伸每段岡崎片段，直至碰到前一段引物。</td></tr>" +
          "<tr><td><strong>DNA 聚合酶 I (DNA polymerase I)</strong></td><td>移除起始的 RNA 引物並替換成 DNA 核苷酸。</td><td>移除岡崎片段之間的<strong>所有 RNA 引物</strong>，並替換成互補的 DNA 核苷酸。</td></tr>" +
          "<tr><td><strong>DNA 連接酶 (DNA ligase)</strong></td><td>連續鏈內部無須重複封合（末端交接處除外）。</td><td>透過形成共價<strong>磷酸二酯鍵</strong>，把相鄰岡崎片段之間的糖−磷酸骨架缺口封合。</td></tr>" +
          "</table>" +
          ahlForkSvg("zh") +
          "<p>請在下方互動工具切換至 AHL 分頁，逐步觀察岡崎片段合成、引物替換與連接酶封合過程。</p>"
        ),
        deeper: L(
          "<p><strong>Worked strand-polarity problem.</strong> A short DNA template segment near a replication fork is read 3′→5′: <code>3′-T A C G G A T C-5′</code>.</p>" +
          "<ol>" +
          "<li>Pair each base complementarily: <code>A T G C C T A G</code>.</li>" +
          "<li>Because the new strand is antiparallel to the 3′→5′ template, its synthesis runs <strong>5′ → 3′</strong>: <code>5′-A T G C C T A G-3′</code>.</li>" +
          "<li>If a short RNA primer of 3 bases was placed first by primase, those first three bases in the primer are <code>5′-A U G-3′</code> (using U instead of T) until DNA Pol I replaces them with <code>A T G</code>.</li>" +
          "</ol>" +
          "<p><strong>SL vs AHL naming trap:</strong> at SL, students simply say \"DNA polymerase\"; at AHL, distinguish <strong>DNA polymerase III</strong> (main 5′→3′ elongating and proofreading enzyme) from <strong>DNA polymerase I</strong> (removes RNA primers and replaces with DNA), and remember <strong>DNA ligase</strong> forms the final phosphodiester bond between adjacent DNA nucleotides without adding any new bases.</p>",
          "<p><strong>鎖の方向性（5′/3′）の計算例。</strong>複製フォーク付近の鋳型鎖が <code>3′-T A C G G A T C-5′</code> の場合：</p>" +
          "<ol>" +
          "<li>相補塩基を対応させる：<code>A T G C C T A G</code>。</li>" +
          "<li>新生鎖は鋳型と逆平行で <strong>5′ → 3′</strong> に伸長するため、<code>5′-A T G C C T A G-3′</code> となる。</li>" +
          "<li>最初にプライマーゼが 3 塩基の RNA プライマーをつくったなら、その部分は最初 <code>5′-A U G-3′</code>（T の代わりに U）であり、後に Pol I が DNA の <code>A T G</code> に置き換える。</li>" +
          "</ol>" +
          "<p><strong>SL と AHL の用語整理：</strong>SL では単に「DNAポリメラーゼ」と書きますが、AHL では <strong>DNAポリメラーゼ III</strong>（主鎖伸長と校正）と <strong>DNAポリメラーゼ I</strong>（RNAプライマーの除去・DNA置換）を区別し、<strong>DNAリガーゼ</strong>が新しい塩基を足さずに最後のホスホジエステル結合を閉じることを明記しましょう。</p>",
          "<p><strong>鏈方向性計算示例。</strong>設複製叉附近的一段模板鏈為 <code>3′-T A C G G A T C-5′</code>：</p>" +
          "<ol>" +
          "<li>逐個配對互補鹼基：<code>A T G C C T A G</code>。</li>" +
          "<li>新鏈與 3′→5′ 模板反向平行，沿 <strong>5′ → 3′</strong> 方向合成，因此為 <code>5′-A T G C C T A G-3′</code>。</li>" +
          "<li>若引物酶先合成一段 3 個鹼基的 RNA 引物，開首三個鹼基最初為 <code>5′-A U G-3′</code>（含 U 而非 T），隨後由 DNA 聚合酶 I 替換成 DNA 鹼基 <code>A T G</code>。</li>" +
          "</ol>" +
          "<p><strong>SL 與 AHL 命名分辨：</strong>SL 只需統稱「DNA 聚合酶」；AHL 則須明確區分 <strong>DNA 聚合酶 III</strong>（主要 5′→3′ 延伸與校對）及 <strong>DNA 聚合酶 I</strong>（移除 RNA 引物並替換成 DNA），並記住 <strong>DNA 連接酶</strong>不加添新鹼基，只負責封合最後一個磷酸二酯鍵缺口。</p>"
        )
      },

      {
        ref: "D1.1.9",
        ahl: true,
        heading: L(
          "DNA proofreading by DNA polymerase III (AHL)",
          "DNAポリメラーゼIIIによる校正 (AHL)",
          "DNA 聚合酶 III 的校對功能 (AHL)"
        ),
        body: L(
          "<p>Even though complementary base pairing is highly specific, occasional mispairings (such as G pairing transiently with T) still occur during rapid DNA synthesis. Left uncorrected, these mismatches would become permanent mutations in daughter cells.</p>" +
          "<p><span class=\"term\">DNA proofreading</span> is the self-checking mechanism carried out by <strong>DNA polymerase III</strong> during replication:</p>" +
          "<ol>" +
          "<li>Immediately after attaching a nucleotide to the 3′ end, DNA Pol III verifies that the newly formed base pair fits the regular double-helix geometry.</li>" +
          "<li>If a <strong>mismatched nucleotide</strong> is detected, Pol III stalls rather than extending the incorrect 3′ end.</li>" +
          "<li>Using its <strong>exonuclease proofreading activity</strong>, Pol III backs up and <strong>excises</strong> the mismatched nucleotide from the 3′ end.</li>" +
          "<li>Pol III then inserts the correct complementary deoxynucleotide and resumes 5′→3′ synthesis.</li>" +
          "</ol>" +
          "<p>Proofreading cuts replication error rates by orders of magnitude (from roughly 1 in 10<sup>4</sup>–10<sup>5</sup> bases to roughly 1 in 10<sup>7</sup> before post-replication repair), preserving genetic stability while still allowing rare mutations as the ultimate raw material for evolution (D1.3).</p>",
          "<p>相補的塩基対合は高い特異性をもちますが、高速な DNA 合成の最中にはまれに誤対合（たとえば G と T の一時的な対合）が起こります。これを放置すると娘細胞に永続的な突然変異として固定されてしまいます。</p>" +
          "<p><span class=\"term\">DNA校正 (DNA proofreading)</span> は、複製中に <strong>DNAポリメラーゼ III</strong> 自身が行うチェック機構です。</p>" +
          "<ol>" +
          "<li>3′ 末端にヌクレオチドを結合した直後、DNA Pol III は新しくできた塩基対が二重らせんの正常な幾何構造に合うかを確認します。</li>" +
          "<li><strong>誤対合（ミスマッチ）</strong>を検出すると、Pol III はそれ以上の伸長を停止します。</li>" +
          "<li>Pol III は自身の<strong>エキソヌクレアーゼ校正活性</strong>を使って後退し、誤って付加したヌクレオチドを 3′ 末端から<strong>切り出して除去 (excise)</strong> します。</li>" +
          "<li>その後、正しい相補デオキシヌクレオチドを挿入し、5′→3′ 方向の合成を再開します。</li>" +
          "</ol>" +
          "<p>校正機構は複製ミスを何桁も減らし（複製後修復と合わせて極めて低い誤り率に抑える）、遺伝的安定性を守りつつ進化の原動力となるわずかな変異の余地だけを残します（D1.3）。</p>",
          "<p>即使互補鹼基配對具有高度專一性，在高速 DNA 合成過程中偶爾仍會出現錯配（例如 G 暫時與 T 配對）。若不修正，錯配會在下一輪複製後成為子細胞中永久的突變。</p>" +
          "<p><span class=\"term\">DNA 校對 (DNA proofreading)</span> 是 <strong>DNA 聚合酶 III</strong> 在複製期間執行的自我檢查機制：</p>" +
          "<ol>" +
          "<li>將一個核苷酸接到 3′ 端後，DNA 聚合酶 III 隨即檢查新形成的鹼基對是否符合雙螺旋的規則幾何形狀。</li>" +
          "<li>一旦偵測到<strong>錯配核苷酸</strong>，Pol III 會暫停前進，不會繼續延長錯誤的 3′ 端。</li>" +
          "<li>Pol III 利用其<strong>外切核酸酶校對活性</strong>後退並從 3′ 端<strong>切除</strong>錯配的核苷酸。</li>" +
          "<li>隨後 Pol III 插入正確的互補脫氧核苷酸，並恢復 5′→3′ 合成。</li>" +
          "</ol>" +
          "<p>校對機制將複製錯誤率大幅降低數個數量級（結合複製後修復可達極低錯誤率），既保護遺傳穩定性，又保留極罕見突變作為演化的原始材料 (D1.3)。</p>"
        )
      }
    ],

    natureOfScience: [
      L(
        "<strong>Contamination controls and reliability in PCR:</strong> Because PCR amplifies DNA exponentially (2<sup>n</sup>), even a single skin cell or aerosol droplet from a laboratory worker can contaminate a sample and produce false bands. Forensic and clinical PCR laboratories therefore use sterile equipment, negative (no-template) controls, positive controls, and separate pre- and post-PCR workspaces.",
        "<strong>PCR におけるコンタミネーション対策と信頼性：</strong>PCR は DNA を指数関数的（2<sup>n</sup>）に増幅するため、実験者の皮膚細胞1個や微細なエアロゾルが混入しただけでも偽のバンドが現れます。そのため法医学や臨床の PCR 施設では、滅菌器具・陰性対照（鋳型なし）・陽性対照・作業区域の分離を徹底しています。",
        "<strong>PCR 中的污染控制與可靠性：</strong>由於 PCR 以指數級（2<sup>n</sup>）擴增 DNA，即使混入實驗人員的一個皮膚細胞或微細氣溶膠液滴，也足以產生假條帶。因此法證及臨床 PCR 實驗室必須使用無菌器材、陰性對照（無模板對照）、陽性對照，並把擴增前後的工作區嚴格分隔。"
      ),
      L(
        "<strong>Probabilistic interpretation of DNA profiling:</strong> A DNA profile match does not establish guilt with 100% certainty on its own; scientists report a random match probability based on tandem-repeat allele frequencies in the relevant population, and courts evaluate DNA evidence alongside independent non-genetic evidence (and consider identical twins or close biological relatives).",
        "<strong>DNA プロファイリングの確率的解釈：</strong>DNA プロファイルの一致だけでは 100% の確証とはなりません。研究者は対象集団におけるタンデムリピート対立遺伝子の頻度に基づいて偶然一致確率を算出し、一卵性双生児や近親者の可能性、および他の独立した証拠と併せて評価します。",
        "<strong>DNA 譜分析的機率詮釋：</strong>單憑 DNA 譜吻合不能獨立構成 100% 的定罪證明；科學家須根據相關族群中串聯重複等位基因的頻率計算隨機吻合機率，並結合獨立的非遺傳證據（同時考慮同卵雙胞胎或近親的可能性）作出綜合判斷。"
      )
    ],

    keyTerms: [
      {
        term: L("DNA replication", "DNA複製", "DNA 複製"),
        def: L("Production of exact copies of DNA molecules with identical base sequences prior to nuclear division.", "核分裂の前に同一の塩基配列をもつDNA分子の正確なコピーをつくる過程。", "在核分裂前產生具有完全相同鹼基序列之 DNA 複本的過程。"),
        ahl: false
      },
      {
        term: L("semi-conservative replication", "半保存的複製", "半保留複製"),
        def: L("Mode of replication in which each daughter DNA double helix contains one original parental strand and one newly synthesised strand.", "各娘DNA二重らせんが1本の元の親鎖と1本の新生鎖から構成される複製様式。", "每個子代 DNA 雙螺旋均保留一條原有親代鏈並配上一條新合成鏈的複製方式。"),
        ahl: false
      },
      {
        term: L("complementary base pairing", "相補的塩基対合", "互補鹼基配對"),
        def: L("Specific hydrogen bonding between nitrogenous bases: adenine pairs with thymine (2 H-bonds) and cytosine pairs with guanine (3 H-bonds).", "塩基間の特異的な水素結合による対合。アデニンはチミンと2本、シトシンはグアニンと3本の水素結合で対をつくる。", "含氮鹼基之間具專一性的氫鍵配對：腺嘌呤與胸腺嘧啶形成 2 條氫鍵，胞嘧啶與鳥嘌呤形成 3 條氫鍵。"),
        ahl: false
      },
      {
        term: L("helicase", "ヘリカーゼ", "解旋酶"),
        def: L("Enzyme that unwinds the DNA double helix and breaks hydrogen bonds between complementary base pairs to separate template strands.", "DNA二重らせんをほどき、相補的塩基対の間の水素結合を切断して鋳型鎖を分離する酵素。", "解開 DNA 雙螺旋並斷開互補鹼基對之間氫鍵以分離模板鏈的酶。"),
        ahl: false
      },
      {
        term: L("DNA polymerase", "DNAポリメラーゼ", "DNA 聚合酶"),
        def: L("Enzyme that aligns free nucleotides opposite a DNA template strand and links them covalently via sugar–phosphate condensation.", "鋳型鎖に相補的な遊離ヌクレオチドを並べ、糖−リン酸の縮合反応によって共有結合で連結する酵素。", "沿 DNA 模板鏈將游離核苷酸互補對齊，並藉糖−磷酸縮合反應以共價鍵連接成新鏈的酶。"),
        ahl: false
      },
      {
        term: L("polymerase chain reaction (PCR)", "ポリメラーゼ連鎖反応 (PCR)", "聚合酶鏈反應 (PCR)"),
        def: L("In vitro thermal-cycling technique (~95 °C denaturation, ~55–65 °C annealing, ~72 °C extension) that amplifies a target DNA region exponentially (2<sup>n</sup>).", "熱変性(~95 °C)・アニーリング(~55–65 °C)・伸長(~72 °C)の熱サイクルを繰り返し、標的DNAを指数関数的(2<sup>n</sup>)に増幅する技術。", "透過重複高溫變性 (~95 °C)、退火 (~55–65 °C) 及延伸 (~72 °C) 循環，在體外將目標 DNA 區域指數級擴增 (2<sup>n</sup>) 的技術。"),
        ahl: false
      },
      {
        term: L("Taq polymerase", "Taqポリメラーゼ", "Taq 聚合酶"),
        def: L("Heat-stable DNA polymerase from the thermophilic bacterium Thermus aquaticus that survives 95 °C denaturation and extends primers optimally around 72 °C.", "好熱菌 Thermus aquaticus 由来の耐熱性DNAポリメラーゼ。95 °Cの変性段階でも失活せず、約72 °Cで最適に鎖を伸長する。", "取自嗜熱細菌 Thermus aquaticus 的耐熱 DNA 聚合酶，能耐受 95 °C 變性步驟並在約 72 °C 最適溫度延伸引物。"),
        ahl: false
      },
      {
        term: L("gel electrophoresis", "ゲル電気泳動", "凝膠電泳"),
        def: L("Technique separating negatively charged DNA fragments by length as they migrate through a porous gel towards the positive anode; shorter fragments move faster.", "負電荷を帯びたDNA断片を多孔質ゲル中で陽極(+)へ移動させ、短い断片ほど速く進む性質を利用して長さ別に分離する手法。", "利用帶負電 DNA 片段在多孔凝膠中向正極 (+) 遷移時短片段走得較快的原理，按長度分離片段的技術。"),
        ahl: false
      },
      {
        term: L("DNA profiling", "DNAプロファイリング", "DNA 譜分析"),
        def: L("Comparing individuals using PCR and gel electrophoresis of variable non-coding tandem repeats for forensics, paternity testing and conservation.", "個人間で長さが異なる非コード領域のタンデムリピートをPCRと電気泳動で比較し、法医学・親子鑑定・保全に用いる手法。", "結合 PCR 與凝膠電泳比較個體間高度可變的非編碼串聯重複序列，用於法證、親子鑑定與保育的技術。"),
        ahl: false
      },
      {
        term: L("tandem repeats", "タンデムリピート", "串聯重複序列"),
        def: L("Short repeating DNA sequences in non-coding regions whose repeat counts vary widely between individuals, forming unique DNA profile bands.", "非コード領域に並んだ短い反復DNA配列で、反復回数が個人ごとに大きく異なるためDNAプロファイルの識別に使われる。", "位於非編碼區、重複次數因人而異的短重複 DNA 序列，構成具辨識度的 DNA 譜條帶。"),
        ahl: false
      },
      {
        term: L("5′ → 3′ directionality", "5′ → 3′ の方向性", "5′ → 3′ 方向性"),
        def: L("Constraint that DNA polymerases can only attach the 5′ phosphate of an incoming deoxynucleotide to the free 3′ –OH on deoxyribose of the growing strand.", "DNAポリメラーゼが入ってくるデオキシヌクレオチドの5′リン酸を伸長鎖のデオキシリボース上の遊離3′ –OHにしか結合できない制約。", "DNA 聚合酶只能把進入脫氧核苷酸的 5′ 磷酸基團接到延長鏈脫氧核糖 3′ –OH 上的方向限制。"),
        ahl: true
      },
      {
        term: L("leading strand", "リーディング鎖", "前導鏈"),
        def: L("Newly synthesised DNA strand built continuously 5′→3′ towards the replication fork from a single RNA primer.", "1つのRNAプライマーから複製フォークへ向かって5′→3′方向に連続的に合成される新生DNA鎖。", "從單一 RNA 引物開始，朝複製叉推進方向以 5′→3′ 連續合成的新 DNA 鏈。"),
        ahl: true
      },
      {
        term: L("lagging strand", "ラギング鎖", "滯後鏈"),
        def: L("Newly synthesised DNA strand built discontinuously 5′→3′ away from the replication fork as Okazaki fragments.", "複製フォークから遠ざかる向きに岡崎フラグメントとして5′→3′方向に不連続合成される新生DNA鎖。", "背離複製叉方向以 5′→3′ 不連續合成為岡崎片段的新 DNA 鏈。"),
        ahl: true
      },
      {
        term: L("Okazaki fragments", "岡崎フラグメント", "岡崎片段"),
        def: L("Short DNA segments synthesised discontinuously on the lagging strand, each initiated by its own RNA primer before being joined by DNA ligase.", "ラギング鎖上で不連続に合成される短いDNA断片。それぞれがRNAプライマーから始まり、後にDNAリガーゼで連結される。", "滯後鏈上不連續合成的短 DNA 片段，每段皆以各自的 RNA 引物起始，最後由 DNA 連接酶接合成連續鏈。"),
        ahl: true
      },
      {
        term: L("DNA primase", "DNAプライマーゼ", "DNA 引物酶"),
        def: L("Enzyme that synthesises short complementary RNA primers on DNA templates to provide a free 3′ –OH starting point for DNA polymerase III.", "DNAポリメラーゼIIIが合成を始められるよう、鋳型DNA上に遊離3′ –OHをもつ短い相補的RNAプライマーを合成する酵素。", "在 DNA 模板上合成短互補 RNA 引物，為 DNA 聚合酶 III 提供游離 3′ –OH 起點的酶。"),
        ahl: true
      },
      {
        term: L("DNA polymerase III", "DNAポリメラーゼ III", "DNA 聚合酶 III"),
        def: L("Main replicative enzyme that adds deoxynucleotides 5′→3′ from RNA primers (continuously on leading strand, Okazaki fragments on lagging strand) and proofreads mismatches.", "RNAプライマーの3′ –OHから5′→3′方向にDNA鎖を伸長（リーディング鎖は連続、ラギング鎖は岡崎フラグメント）し、塩基の誤りを校正する主複製酵素。", "主要複製酶，從 RNA 引物以 5′→3′ 延長 DNA 鏈（前導鏈連續、滯後鏈為岡崎片段）並校對錯配鹼基。"),
        ahl: true
      },
      {
        term: L("DNA polymerase I", "DNAポリメラーゼ I", "DNA 聚合酶 I"),
        def: L("Enzyme that removes RNA primers from newly synthesised DNA and replaces them with complementary DNA deoxynucleotides.", "新生DNA鎖からRNAプライマーを除去し、相補的なDNAヌクレオチドに置き換える酵素。", "負責移除新合成 DNA 上的 RNA 引物並以互補 DNA 脫氧核苷酸替換的酶。"),
        ahl: true
      },
      {
        term: L("DNA ligase", "DNAリガーゼ", "DNA 連接酶"),
        def: L("Enzyme that seals nicks between adjacent Okazaki fragments by forming a covalent phosphodiester bond in the sugar–phosphate backbone.", "隣り合う岡崎フラグメント間のニックを、糖−リン酸骨格の共有結合（ホスホジエステル結合）で連結する酵素。", "透過在糖−磷酸骨架形成共價磷酸二酯鍵來封合相鄰岡崎片段之間缺口的酶。"),
        ahl: true
      },
      {
        term: L("DNA proofreading", "DNA校正", "DNA 校對"),
        def: L("Mechanism by which DNA polymerase III checks newly paired bases, excises mismatched nucleotides via exonuclease activity, and inserts the correct nucleotide.", "DNAポリメラーゼIIIが新しく対合した塩基を確認し、ミスマッチをエキソヌクレアーゼ活性で除去して正しい塩基を入れ直す仕組み。", "DNA 聚合酶 III 檢查新配對鹼基、藉外切核酸酶活性切除錯配核苷酸並補回正確核苷酸的修正機制。"),
        ahl: true
      }
    ],

    misconceptions: [
      {
        ahl: false,
        wrong: L(
          "DNA polymerase unwinds the double helix and breaks hydrogen bonds before copying.",
          "DNAポリメラーゼが二重らせんをほどき、水素結合を切ってから複製を始める。",
          "DNA 聚合酶在複製前先解開雙螺旋並斷開氫鍵。"
        ),
        right: L(
          "<strong>Helicase</strong> unwinds the helix and breaks hydrogen bonds between base pairs; <strong>DNA polymerase</strong> aligns free nucleotides and forms covalent sugar–phosphate bonds by condensation.",
          "らせんをほどき塩基間の水素結合を切るのは<strong>ヘリカーゼ</strong>であり、<strong>DNAポリメラーゼ</strong>は遊離ヌクレオチドを並べて縮合反応で糖−リン酸の共有結合をつくります。",
          "<strong>解旋酶</strong>負責解開雙螺旋並斷開鹼基間的氫鍵；<strong>DNA 聚合酶</strong>則把游離核苷酸對齊並透過縮合反應形成共價糖−磷酸鍵。"
        )
      },
      {
        ahl: false,
        wrong: L(
          "Semi-conservative replication leaves one daughter molecule with two old strands and the other with two brand-new strands.",
          "半保存的複製では、一方の娘DNAが元の鎖2本をもち、もう一方が新しい鎖2本をもつ。",
          "半保留複製會產生一個含兩條舊鏈的子代分子，以及一個含兩條全新鏈的子代分子。"
        ),
        right: L(
          "That describes the disproved conservative model. In <strong>semi-conservative</strong> replication, each daughter double helix consists of one conserved parent strand and one newly synthesised strand.",
          "それは否定された保存的モデルです。<strong>半保存的</strong>複製では、2つの娘DNAそれぞれが親鎖1本と新生鎖1本からなります。",
          "這描述的是已被推翻的保留複製模型。在<strong>半保留複製</strong>中，每個子代雙螺旋都包含一條保留下來的親代鏈和一條新合成的鏈。"
        )
      },
      {
        ahl: false,
        wrong: L(
          "During gel electrophoresis, DNA moves towards the negative cathode, and longer fragments travel further.",
          "ゲル電気泳動では DNA は陰極(−)に向かって移動し、長い断片ほど遠くまで進む。",
          "在凝膠電泳中，DNA 向負極（陰極）移動，且較長片段移動得更遠。"
        ),
        right: L(
          "Because phosphate groups give DNA a negative charge, fragments migrate from the negative cathode towards the <strong>positive anode (+)</strong>, and <strong>shorter</strong> fragments pass through gel pores faster and travel further.",
          "リン酸基により DNA は負電荷をもつため、陰極から<strong>陽極 (+)</strong> へ移動し、<strong>短い</strong>断片ほどゲルの網目を速く通り抜けて遠くへ移動します。",
          "磷酸基團使 DNA 帶負電，因此片段會從負極向<strong>正極（陽極，+）</strong>遷移，且<strong>較短</strong>片段較易穿過凝膠孔隙而走得更遠。"
        )
      },
      {
        ahl: false,
        wrong: L(
          "A single band shared with a suspect proves guilt with 100% certainty, or all bands in a child must match one parent.",
          "容疑者と1本のバンドが一致すれば100%有罪が証明され、子どものバンドはすべて片方の親と一致するはずだ。",
          "疑犯只要有一條條帶吻合便可百分百定罪，而且子女的所有條帶都應與單方父母完全相同。"
        ),
        right: L(
          "A child inherits half its bands from the mother and half from the biological father (every non-maternal band must match the father). Forensic matches are reported as population match probabilities and can be undermined by contamination or close relatives.",
          "子どもは半分を母親、半分を実父から受け継ぐため、母にないバンドが実父と一致する必要があります。また法医学的鑑定では確率として評価され、汚染や近親者への配慮が不可欠です。",
          "子女一半條帶遺傳自母親，另一半來自親生父親（凡母親沒有的條帶必須與生父吻合）。法證比對須以族群吻合機率評估，且須排除污染或近親影響。"
        )
      },
      {
        ahl: true,
        wrong: L(
          "On the lagging strand, DNA polymerase synthesises DNA in the 3′ → 5′ direction, and DNA ligase removes RNA primers.",
          "ラギング鎖では DNA ポリメラーゼが 3′→5′ 方向に合成し、DNA リガーゼが RNA プライマーを取り除く。",
          "在滯後鏈上，DNA 聚合酶沿 3′ → 5′ 方向合成，並由 DNA 連接酶移除 RNA 引物。"
        ),
        right: L(
          "All DNA polymerases synthesise strictly <strong>5′ → 3′</strong>. On the lagging strand this happens away from the fork in Okazaki fragments; <strong>DNA polymerase I</strong> removes RNA primers and replaces them with DNA, and <strong>DNA ligase</strong> seals the remaining phosphodiester nick.",
          "すべての DNA ポリメラーゼは厳密に <strong>5′→3′</strong> 方向にしか合成できません。ラギング鎖ではフォークから遠ざかる向きに岡崎フラグメントをつくり、<strong>DNAポリメラーゼ I</strong> が RNA プライマーを DNA に置換し、<strong>DNAリガーゼ</strong>がニックを連結します。",
          "所有 DNA 聚合酶都嚴格只沿 <strong>5′ → 3′</strong> 方向合成。在滯後鏈上，這會背離複製叉形成岡崎片段；由 <strong>DNA 聚合酶 I</strong> 移除 RNA 引物並替換成 DNA，再由 <strong>DNA 連接酶</strong>封合剩餘缺口。"
        )
      },
      {
        ahl: true,
        wrong: L(
          "DNA polymerase III builds new strands by joining the 3′ –OH of an incoming nucleotide to the 5′ phosphate of the growing strand.",
          "DNAポリメラーゼ III は、入ってくるヌクレオチドの 3′ –OH を伸長鎖の 5′ リン酸につないで鎖を伸ばす。",
          "DNA 聚合酶 III 把進入核苷酸的 3′ –OH 接到延長鏈的 5′ 磷酸上來延伸新鏈。"
        ),
        right: L(
          "It is the reverse: Pol III attaches the <strong>5′ phosphate of an incoming free deoxynucleotide</strong> to the <strong>free 3′ –OH on the deoxyribose</strong> of the elongating DNA strand.",
          "逆です。Pol III は<strong>入ってくる遊離デオキシヌクレオチドの 5′ リン酸</strong>を、伸長中の DNA 鎖末端にある<strong>デオキシリボース上の遊離 3′ –OH</strong> に付加します。",
          "正好相反：Pol III 是把<strong>進入游離脫氧核苷酸的 5′ 磷酸</strong>接到正在延長 DNA 鏈末端<strong>脫氧核糖上的游離 3′ –OH</strong>。"
        )
      }
    ],

    beyondSyllabus: [
      L(
        "Detailed isotope density centrifugation steps of the <strong>Meselson–Stahl experiment</strong> (covered in A1.2, not re-examined chemically in D1.1).",
        "<strong>メセルソンとスタールの実験</strong>における塩化セシウム密度勾配遠心の化学的詳細（A1.2 で扱います）。",
        "<strong>梅瑟森與斯塔爾實驗</strong>中氯化銫密度梯度離心的詳細化學步驟（已於 A1.2 涵蓋，D1.1 不重複考核細節）。"
      ),
      L(
        "Naming <strong>single-strand binding proteins (SSBs)</strong>, <strong>DNA gyrase / topoisomerase II</strong>, or sliding clamp proteins (beta-clamp / PCNA).",
        "<strong>一本鎖結合タンパク質 (SSB)</strong>、<strong>DNAギラーゼ / トポイソメラーゼ II</strong>、スライディングクランプなどの名称。",
        "背誦<strong>單鏈結合蛋白 (SSB)</strong>、<strong>DNA 促旋酶 / 拓撲異構酶 II</strong> 或滑動夾蛋白的名稱。"
      ),
      L(
        "Eukaryotic polymerase classes (DNA polymerase alpha, delta, epsilon) — IB expects only the prokaryotic division into <strong>DNA Pol III</strong> and <strong>DNA Pol I</strong>.",
        "真核生物のポリメラーゼ分類（α、δ、ε など）。IB では <strong>DNA Pol III</strong> と <strong>DNA Pol I</strong> の役割区分を扱います。",
        "真核生物聚合酶的細分（如 α、δ、ε 聚合酶）——IB 課程只要求區分 <strong>DNA 聚合酶 III</strong> 與 <strong>DNA 聚合酶 I</strong>。"
      ),
      L(
        "Specific forensic <strong>STR locus allele names</strong> (such as CODIS locus tables) or capillary electrophoresis fluorescence peak algorithms.",
        "法医学で使われる具体的な <strong>STR 座位名</strong>や、キャピラリー電気泳動の蛍光ピーク解析アルゴリズム。",
        "背誦特定法證 <strong>STR 基因座名稱</strong>或毛細管電泳螢光峰值分析演算法。"
      ),
      L(
        "Real-time quantitative PCR (qPCR threshold cycles) and Sanger dideoxy chain-termination DNA sequencing protocols.",
        "リアルタイム定量 PCR (qPCR) やサンガー法による塩基配列決定プロトコルの詳細。",
        "實時定量 PCR (qPCR) 循環閾值曲線及桑格雙脫氧鏈終止測序步驟。"
      )
    ],

    links: [
      {
        to: "A1.2",
        why: L(
          "DNA's antiparallel double helix, 5′ and 3′ carbon numbering, and Meselson–Stahl isotope evidence form the structural foundation for D1.1 replication.",
          "DNA の逆平行二重らせん、5′・3′ 末端の定義、およびメセルソン–スタールの実験が D1.1 複製の構造的基礎になっている。",
          "DNA 的反向平行雙螺旋結構、5′ 與 3′ 端編號及梅瑟森–斯塔爾實驗證據，為 D1.1 複製機制提供基礎。"
        )
      },
      {
        to: "B1.2",
        why: L(
          "Helicase, Taq polymerase, Pol III, Pol I and ligase are globular proteins whose 3-D shapes determine substrate specificity and thermostability.",
          "ヘリカーゼ・Taqポリメラーゼ・Pol III・Pol I・リガーゼはいずれも球状タンパク質であり、立体構造が特異性と耐熱性を決める。",
          "解旋酶、Taq 聚合酶、Pol III、Pol I 及連接酶皆為球狀蛋白質，其三維結構決定專一性與耐熱性。"
        )
      },
      {
        to: "D1.2",
        why: L(
          "Both DNA replication and transcription build nucleic acid polymers 5′→3′ from 3′→5′ DNA templates, but transcription adds ribonucleotides to ribose 3′–OH rather than deoxyribose.",
          "複製と転写はいずれも 3′→5′ 鋳型から 5′→3′ へ鎖を合成するが、転写ではデオキシリボースではなくリボースの 3′–OH にリボヌクレオチドを付加する。",
          "複製與轉錄同樣沿 3′→5′ 模板以 5′→3′ 合成核酸，但轉錄是將核糖核苷酸接到核糖（而非脫氧核糖）的 3′–OH。"
        )
      },
      {
        to: "D1.3",
        why: L(
          "Rare base-pairing errors that escape DNA polymerase III proofreading become permanent gene mutations after the next round of replication.",
          "DNAポリメラーゼ III の校正をすり抜けたまれな塩基対合ミスは、次の複製を経て恒久的な遺伝子突然変異となる。",
          "逃過 DNA 聚合酶 III 校對的罕見錯配會在下一輪複製後固定為永久的基因突變。"
        )
      },
      {
        to: "D2.1",
        why: L(
          "Accurate S-phase DNA replication is a prerequisite before both mitosis (producing identical sister chromatids) and meiosis.",
          "正確な S期 DNA 複製は、有絲分裂（同一の姉妹染色分体の形成）と減数分裂の両方の前提条件である。",
          "準確的 S 期 DNA 複製是有絲分裂（形成相同姊妹染色單體）與減數分裂兩者進行前不可或缺的步驟。"
        )
      }
    ],

    questions: [
      /* q01: SL MCQ diff 1 */
      {
        id: "d1-1-q01", type: "mcq", ahl: false, difficulty: 1, ref: "D1.1.2", paper: "1A",
        stem: L(
          "Why is DNA replication described as semi-conservative?",
          "DNA複製が「半保存的」と呼ばれる理由はどれか。",
          "為何 DNA 複製被稱為「半保留」？"
        ),
        options: [
          L("Only half of the chromosome's genes are copied before each mitotic division.", "各体細胞分裂の前に染色体の遺伝子の半分だけが複製されるため。", "每次有絲分裂前只有染色體一半的基因被複製。"),
          L("Each newly formed DNA double helix consists of one original parent strand and one newly synthesised strand.", "新しく形成された各DNA二重らせんが、元の親鎖1本と新しく合成された鎖1本からなるため。", "每個新形成的 DNA 雙螺旋都由一條原有親代鏈和一條新合成鏈組成。"),
          L("One daughter molecule keeps both parent strands while the other contains two newly synthesised strands.", "一方の娘DNA分子が親鎖2本を保持し、もう一方が新生鎖2本を含むため。", "一個子代分子保留兩條親代鏈，另一個則包含兩條新合成鏈。"),
          L("Complementary base pairing occurs only on one of the two template strands.", "相補的塩基対合が2本の鋳型鎖のうち一方でのみ起こるため。", "互補鹼基配對只發生在兩條模板鏈中的其中一條。")
        ],
        answer: 1,
        explanation: L(
          "B is correct: in semi-conservative replication, each parent strand serves as a template, so each daughter double helix retains one original parent strand paired with one newly synthesised strand. C describes the disproved conservative model; A and D are false.",
          "B が正解です。半保存的複製では各親鎖が鋳型となるため、2つの娘DNAそれぞれに元の鎖1本と新生鎖1本が含まれます。C は否定された保存的モデル、A と D は誤りです。",
          "B 正確：在半保留複製中，每條親代鏈都作為模板，因此每個子代雙螺旋都保留一條原有親代鏈並配上一條新合成鏈。C 描述的是已被推翻的保留模型；A 和 D 均錯誤。"
        )
      },

      /* q02: SL MCQ diff 1 */
      {
        id: "d1-1-q02", type: "mcq", ahl: false, difficulty: 1, ref: "D1.1.3", paper: "1A",
        stem: L(
          "Which row correctly identifies the bonds broken or formed by helicase and DNA polymerase during DNA replication?",
          "DNA複製におけるヘリカーゼとDNAポリメラーゼが切断または形成する結合の正しい組み合わせはどれか。",
          "下列哪一項正確顯示解旋酶與 DNA 聚合酶在 DNA 複製時斷開或形成的化學鍵？"
        ),
        options: [
          L("Helicase: breaks hydrogen bonds between bases | DNA polymerase: forms covalent sugar–phosphate bonds", "ヘリカーゼ：塩基間の水素結合を切断 ｜ DNAポリメラーゼ：糖−リン酸の共有結合を形成", "解旋酶：斷開鹼基之間的氫鍵 ｜ DNA 聚合酶：形成共價糖−磷酸鍵"),
          L("Helicase: breaks covalent phosphodiester bonds | DNA polymerase: forms hydrogen bonds between bases", "ヘリカーゼ：共有結合を切断 ｜ DNAポリメラーゼ：塩基間の水素結合を形成", "解旋酶：斷開共價磷酸二酯鍵 ｜ DNA 聚合酶：形成鹼基之間的氫鍵"),
          L("Helicase: forms peptide bonds | DNA polymerase: breaks hydrogen bonds between strands", "ヘリカーゼ：ペプチド結合を形成 ｜ DNAポリメラーゼ：鎖間の水素結合を切断", "解旋酶：形成肽鍵 ｜ DNA 聚合酶：斷開雙鏈之間的氫鍵"),
          L("Helicase: unwinds RNA primers | DNA polymerase: joins Okazaki fragments via hydrogen bonds", "ヘリカーゼ：RNAプライマーをほどく ｜ DNAポリメラーゼ：水素結合で岡崎フラグメントを連結", "解旋酶：解開 RNA 引物 ｜ DNA 聚合酶：以氫鍵連接岡崎片段")
        ],
        answer: 0,
        explanation: L(
          "A is correct: helicase separates the two parent strands by breaking hydrogen bonds between complementary bases, while DNA polymerase links free nucleotides along the template by forming covalent sugar–phosphate bonds via condensation.",
          "A が正解です。ヘリカーゼは相補塩基間の水素結合を切って二本鎖を分離し、DNAポリメラーゼは縮合反応で糖−リン酸骨格の共有結合をつくります。",
          "A 正確：解旋酶斷開互補鹼基間的氫鍵以分開雙鏈；DNA 聚合酶則透過縮合反應在糖與磷酸之間形成共價鍵。"
        )
      },

      /* q03: SL MULTI diff 2 */
      {
        id: "d1-1-q03", type: "multi", ahl: false, difficulty: 2, ref: "D1.1.4", paper: "1A",
        stem: L(
          "Which statements accurately explain features of the polymerase chain reaction (PCR) and gel electrophoresis? Select all that apply.",
          "PCRとゲル電気泳動の特徴について正しく述べているものをすべて選べ。",
          "下列哪些陳述準確解釋聚合酶鏈反應 (PCR) 及凝膠電泳的特點？(選出所有適用者)"
        ),
        options: [
          L("Heating to ~95 °C separates the DNA strands by breaking hydrogen bonds without needing helicase.", "約95 °Cの加熱によりヘリカーゼなしで水素結合を切断し、DNA二本鎖を分離する。", "加熱至約 95 °C 可在不需解旋酶下斷開氫鍵，把 DNA 雙鏈分開。"),
          L("Taq polymerase is used because it remains functional after repeated 95 °C heating and works optimally near 72 °C.", "Taqポリメラーゼは95 °Cの繰り返しの加熱でも失活せず、約72 °Cで最適に働くため用いられる。", "使用 Taq 聚合酶是因為它能耐受反覆 95 °C 高溫並在約 72 °C 發揮最佳活性。"),
          L("During gel electrophoresis, positively charged DNA fragments move towards the negative cathode.", "ゲル電気泳動では、正電荷を帯びたDNA断片が陰極(−)に向かって移動する。", "在凝膠電泳過程中，帶正電的 DNA 片段向負極（陰極）遷移。"),
          L("Shorter DNA fragments experience less resistance in the gel matrix and travel further towards the positive anode in a given time.", "短いDNA断片ほどゲルの抵抗を受けにくく、一定時間で陽極(+)側へ遠くまで移動する。", "較短的 DNA 片段在凝膠基質中所受阻力較小，在同一時間內向正極 (+) 遷移得更遠。")
        ],
        answer: [0, 1, 3],
        explanation: L(
          "A, B and D are correct. C is incorrect because phosphate groups give DNA an overall negative charge, so DNA migrates from the negative cathode towards the positive anode (+).",
          "A・B・D が正解です。C は誤りで、DNA はリン酸基によって負電荷をもつため、陰極から陽極 (+) に向かって移動します。",
          "A、B 和 D 正確。C 錯誤，因為磷酸基團使 DNA 整體帶負電，所以 DNA 會從負極向正極 (+) 遷移。"
        )
      },

      /* q04: SL ORDER diff 2 */
      {
        id: "d1-1-q04", type: "order", ahl: false, difficulty: 2, ref: "D1.1.4", paper: "1A",
        stem: L(
          "Arrange the events of a single PCR cycle and subsequent gel electrophoresis analysis in chronological order.",
          "1回のPCRサイクルとそれに続くゲル電気泳動解析の手順を、正しい時系列順に並べよ。",
          "將單個 PCR 循環及隨後凝膠電泳分析的步驟按時間先後次序排列。"
        ),
        items: [
          L("Reaction mixture is heated to ~95 °C to break hydrogen bonds and separate DNA strands.", "反応液を約95 °Cに加熱して水素結合を切断し、DNA二本鎖を分離する。", "把反應混合物加熱至約 95 °C 以斷開氫鍵並分離 DNA 雙鏈。"),
          L("Temperature is lowered to ~55–65 °C so short DNA primers anneal to complementary target sequences.", "約55–65 °Cに冷却し、短いDNAプライマーを相補的な標的配列に結合（アニーリング）させる。", "降溫至約 55–65 °C，讓短 DNA 引物與互補的目標序列退火黏合。"),
          L("Temperature is raised to ~72 °C so Taq polymerase extends new DNA strands from the primers.", "約72 °Cに昇温し、Taqポリメラーゼがプライマーから新しいDNA鎖を伸長させる。", "升溫至約 72 °C，讓 Taq 聚合酶從引物開始延伸新 DNA 鏈。"),
          L("Amplified DNA fragments are loaded into gel wells and separated by size towards the positive anode.", "増幅されたDNA断片をゲルのウェルに注入し、陽極(+)に向かって長さ別に分離する。", "把擴增後的 DNA 片段注入凝膠加樣孔，向正極 (+) 方向按大小分離。")
        ],
        explanation: L(
          "A PCR cycle always proceeds in the order Denaturation (~95 °C) → Annealing (~55–65 °C) → Extension (~72 °C), after which amplified DNA fragments are separated by size using gel electrophoresis.",
          "PCRサイクルは必ず「熱変性(~95 °C) → アニーリング(~55–65 °C) → 伸長(~72 °C)」の順に進み、その後に増幅産物をゲル電気泳動で長さ別に分離します。",
          "PCR 循環固定依序為「變性 (~95 °C) → 退火 (~55–65 °C) → 延伸 (~72 °C)」，完成擴增後再以凝膠電泳按大小分離片段。"
        )
      },

      /* q05: SL MATCH diff 1 */
      {
        id: "d1-1-q05", type: "match", ahl: false, difficulty: 1, ref: "D1.1.3–5", paper: "1A",
        stem: L(
          "Match each biotechnology tool or replication component with its primary function.",
          "バイオテクノロジー技術または複製に関わる要素を、それぞれの主な働きと組み合わせよ。",
          "將各項生物技術工具或複製組件與其主要功能配對。"
        ),
        pairs: [
          {
            left: L("Helicase", "ヘリカーゼ", "解旋酶"),
            right: L("Unwinds double helix by breaking hydrogen bonds", "水素結合を切断して二重らせんをほどく", "斷開氫鍵以解開雙螺旋")
          },
          {
            left: L("Taq polymerase", "Taqポリメラーゼ", "Taq 聚合酶"),
            right: L("Heat-stable enzyme extending DNA at ~72 °C in PCR", "PCRで約72 °Cにおいて鎖を伸長する耐熱性酵素", "在 PCR 中於約 72 °C 延伸 DNA 鏈的耐熱酶")
          },
          {
            left: L("Gel electrophoresis", "ゲル電気泳動", "凝膠電泳"),
            right: L("Separates negatively charged DNA fragments by length", "負に帯電したDNA断片を長さによって分離する", "按長度分離帶負電的 DNA 片段")
          },
          {
            left: L("Tandem repeats", "タンデムリピート", "串聯重複序列"),
            right: L("Variable non-coding motifs used to distinguish DNA profiles", "DNAプロファイルの個人識別に用いられる可変な反復配列", "用於分辨個體 DNA 譜的可變非編碼重複序列")
          }
        ],
        explanation: L(
          "Helicase unwinds the helix by breaking H-bonds; Taq polymerase catalyses PCR extension at 72 °C; gel electrophoresis separates fragments by length toward the anode; variable tandem repeats generate distinct DNA profile bands.",
          "ヘリカーゼは水素結合切断、TaqポリメラーゼはPCRでの伸長、ゲル電気泳動は長さ別分離、タンデムリピートはプロファイル識別の根拠となる反復配列です。",
          "解旋酶斷開氫鍵；Taq 聚合酶於 72 °C 進行 PCR 延伸；凝膠電泳按長度分離片段；串聯重複序列提供 DNA 譜的個體差異。"
        )
      },

      /* q06: SL MCQ DATA CALC diff 2 */
      {
        id: "d1-1-q06", type: "mcq", ahl: false, difficulty: 2, ref: "D1.1.2", paper: "1B",
        data: L(
          "<p>A biochemist analysed a pure double-stranded DNA molecule extracted from a bacterium and found that <strong>22%</strong> of its nitrogenous bases are <strong>cytosine (C)</strong>.</p>",
          "<p>ある生化学者が細菌から抽出した純粋な二本鎖 DNA 分子を分析したところ、全塩基のうち <strong>22%</strong> が<strong>シトシン (C)</strong> であった。</p>",
          "<p>一位生物化學家分析從細菌提取的純雙鏈 DNA 分子，發現其中 <strong>22%</strong> 的含氮鹼基為<strong>胞嘧啶 (C)</strong>。</p>"
        ),
        stem: L(
          "What percentage of bases in this double-stranded DNA molecule are thymine (T), and how many hydrogen bonds link the bases in a 100-base-pair segment with the same composition?",
          "この二本鎖 DNA 分子におけるチミン (T) の割合は何%か。また、同じ組成をもつ 100 塩基対の区間には合計何本の水素結合があるか。",
          "該雙鏈 DNA 分子中胸腺嘧啶 (T) 佔多少百分比？而在相同鹼基組成的一段 100 鹼基對 DNA 中共有多少條氫鍵？"
        ),
        options: [
          L("22% thymine | 222 hydrogen bonds", "チミン 22% ｜ 水素結合 222本", "22% 胸腺嘧啶 ｜ 222 條氫鍵"),
          L("28% thymine | 244 hydrogen bonds", "チミン 28% ｜ 水素結合 244本", "28% 胸腺嘧啶 ｜ 244 條氫鍵"),
          L("28% thymine | 256 hydrogen bonds", "チミン 28% ｜ 水素結合 256本", "28% 胸腺嘧啶 ｜ 256 條氫鍵"),
          L("56% thymine | 244 hydrogen bonds", "チミン 56% ｜ 水素結合 244本", "56% 胸腺嘧啶 ｜ 244 條氫鍵")
        ],
        answer: 1,
        explanation: L(
          "B is correct: in double-stranded DNA, %C = %G = 22%, so C + G = 44%. The remaining 56% is split equally between A and T (%A = %T = 28%). In 100 base pairs, 44 pairs are C–G (3 H-bonds each → 44 × 3 = 132) and 56 pairs are A–T (2 H-bonds each → 56 × 2 = 112). Total H-bonds = 132 + 112 = 244.",
          "B が正解です。二本鎖 DNA では %C = %G = 22% より C + G = 44%、残りの 56% を A と T が等分するので %A = %T = 28% です。100 塩基対のうち 44対が C–G（各3本 → 132本）、56対が A–T（各2本 → 112本）なので、合計 132 + 112 = 244本となります。",
          "B 正確：雙鏈 DNA 中 %C = %G = 22%，故 C + G = 44%，餘下 56% 由 A 與 T 平分（%A = %T = 28%）。在 100 個鹼基對中，44 對為 C–G（每對 3 條氫鍵 → 132 條），56 對為 A–T（每對 2 條氫鍵 → 112 條），共 132 + 112 = 244 條氫鍵。"
        )
      },

      /* q07: SL SHORT Paper 1B DATA SVG GEL diff 3 */
      {
        id: "d1-1-q07", type: "short", ahl: false, difficulty: 3, ref: "D1.1.4–5", paper: "1B",
        commandTerm: "Deduce", marks: 4,
        data: L(DATA_GEL_Q("en"), DATA_GEL_Q("ja"), DATA_GEL_Q("zh")),
        stem: L(
          "(a) Deduce which man (Father 1 or Father 2) is the biological father of the child, supporting your answer with band sizes from the gel. [2] (b) Explain why the 200 bp band migrated further down the gel than the 750 bp band. [2]",
          "(a) ゲルのバンドサイズを根拠に挙げて、父1と父2のどちらが子どもの実父であるかを推定せよ。[2] (b) 200 bp のバンドが 750 bp のバンドよりゲルの下側まで遠く移動した理由を説明せよ。[2]",
          "(a) 運用凝膠上的條帶大小作為證據，推斷哪名男子（疑父 1 或疑父 2）是子女的親生父親。[2] (b) 解釋為何 200 bp 條帶比 750 bp 條帶向凝膠下方遷移得更遠。[2]"
        ),
        markscheme: [
          L("Father 2 is the biological father", "実父は父2である", "疑父 2 是親生父親"),
          L("The child's 750 bp and 300 bp bands match the mother, while the remaining non-maternal 500 bp and 200 bp bands both match Father 2 (Father 1 lacks 500 bp and 200 bp bands)", "子どもの 750 bp と 300 bp のバンドは母親に一致し、母親にない 500 bp と 200 bp のバンドはいずれも父2に一致する（父1には 500 bp と 200 bp がない）", "子女的 750 bp 和 300 bp 條帶來自母親，其餘非母源的 500 bp 與 200 bp 條帶均與疑父 2 吻合（疑父 1 缺乏 500 bp 和 200 bp 條帶）"),
          L("DNA is negatively charged (due to phosphate groups), so all fragments migrate towards the positive anode", "DNA はリン酸基により負電荷を帯びているため、すべての断片が陽極(+)へ移動する", "DNA 因磷酸基團而帶負電，故所有片段均向正極 (+) 遷移"),
          L("The shorter 200 bp fragment moves through the porous gel matrix with less resistance / faster than the longer 750 bp fragment", "短い 200 bp 断片は 750 bp 断片よりも多孔質ゲル中の抵抗が小さく速く移動するため", "較短的 200 bp 片段穿過多孔凝膠基質時所受阻力較小／速度比 750 bp 片段快")
        ],
        modelAnswer: L(
          "(a) Father 2 is the biological father. The child's 750 bp and 300 bp bands are inherited from the mother, and both non-maternal bands (500 bp and 200 bp) are present in Father 2, whereas Father 1 lacks both 500 bp and 200 bp bands. (b) Negatively charged DNA fragments migrate through the gel pores towards the positive anode; the shorter 200 bp fragment experiences less friction from the gel matrix than the 750 bp fragment, so it travels faster and further.",
          "(a) 実父は父2である。子どもの 750 bp と 300 bp のバンドは母親から受け継がれており、母親にない 500 bp と 200 bp のバンドはいずれも父2に存在するが、父1にはそのどちらもない。(b) 負に帯電した DNA 断片はゲルの網目を通って陽極(+)へ移動し、短い 200 bp の断片は 750 bp よりゲルの抵抗を受けにくいため速く遠くまで移動する。",
          "(a) 疑父 2 是親生父親。子女的 750 bp 和 300 bp 條帶遺傳自母親，而其餘兩條非母源條帶（500 bp 與 200 bp）均出現於疑父 2 泳道中；疑父 1 則缺少 500 bp 和 200 bp 條帶。(b) 帶負電的 DNA 片段穿過凝膠孔隙向正極遷移；較短的 200 bp 片段受凝膠阻力比 750 bp 片段小，因此在相同時間內遷移得更快、更遠。"
        )
      },

      /* q08: SL SHORT Paper 2 diff 2 */
      {
        id: "d1-1-q08", type: "short", ahl: false, difficulty: 2, ref: "D1.1.4", paper: "2",
        commandTerm: "Outline", marks: 4,
        stem: L(
          "Outline the three temperature stages in one cycle of the polymerase chain reaction (PCR), naming the enzyme required and explaining why a human enzyme cannot be used.",
          "PCRの1サイクルにおける3つの温度段階を概説し、必要な酵素の名称と、ヒトの酵素を使えない理由を説明せよ。",
          "概述聚合酶鏈反應 (PCR) 一個循環的三個溫度階段，指出所需的酶並解釋為何不能使用人類酵素。"
        ),
        markscheme: [
          L("Denaturation at ~95 °C breaks hydrogen bonds to separate double-stranded DNA into single template strands", "熱変性 (~95 °C)：水素結合を切って二本鎖 DNA を一本鎖の鋳型に分離する", "變性（約 95 °C）：斷開氫鍵把雙鏈 DNA 分離為單鏈模板"),
          L("Annealing at ~55–65 °C allows short synthetic primers to bind complementary sequences by base pairing", "アニーリング (~55–65 °C)：短い合成プライマーが相補配列に塩基対合して結合する", "退火（約 55–65 °C）：短合成引物透過互補鹼基配對結合至目標序列"),
          L("Extension at ~72 °C: heat-stable Taq polymerase synthesises complementary DNA strands from primers", "伸長 (~72 °C)：耐熱性の Taq ポリメラーゼがプライマーから相補 DNA 鎖を合成する", "延伸（約 72 °C）：耐熱的 Taq 聚合酶從引物開始合成互補 DNA 鏈"),
          L("Human DNA polymerase would irreversibly denature at 95 °C, whereas Taq polymerase remains stable at high temperatures", "ヒトの DNA ポリメラーゼは 95 °C で不可逆的に変性するが、Taq ポリメラーゼは高温でも安定であるため", "人類 DNA 聚合酶會在 95 °C 時不可逆變性，而 Taq 聚合酶在高溫下仍能保持結構穩定")
        ],
        modelAnswer: L(
          "In each PCR cycle: (1) Denaturation at ~95 °C breaks hydrogen bonds to separate the two DNA strands; (2) Annealing at ~55–65 °C allows complementary DNA primers to bind to the target ends; (3) Extension at ~72 °C lets heat-stable Taq polymerase link free nucleotides to copy each strand. Human DNA polymerase cannot be used because 95 °C would break weak interactions holding its 3-D active site, irreversibly denaturing it.",
          "PCR の1サイクルでは、(1) 約 95 °C の熱変性で水素結合を切り二本鎖を一本鎖に分離し、(2) 約 55–65 °C のアニーリングで相補的プライマーを標的配列に結合させ、(3) 約 72 °C の伸長で耐熱性 Taq ポリメラーゼが遊離ヌクレオチドを連結して鎖を複製する。ヒトの DNA ポリメラーゼは 95 °C で立体構造の弱い結合が切れて不可逆的に変性するため使用できない。",
          "在每個 PCR 循環中：(1) 約 95 °C 變性階段斷開氫鍵以分開兩條 DNA 鏈；(2) 約 55–65 °C 退火階段讓互補引物結合至目標兩端；(3) 約 72 °C 延伸階段由耐熱的 Taq 聚合酶連接游離核苷酸複製新鏈。人類 DNA 聚合酶不能使用，因為 95 °C 高溫會破壞維持其活性部位的弱鍵，導致不可逆變性。"
        )
      },

      /* q09: SL SHORT Paper 1B DATA TABLE CALC diff 3 */
      {
        id: "d1-1-q09", type: "short", ahl: false, difficulty: 3, ref: "D1.1.4–5", paper: "1B",
        commandTerm: "Calculate", marks: 4,
        data: L(
          "<p>A forensic biologist isolated <strong>4 double-stranded copies</strong> of a target tandem-repeat locus from a tiny hair-follicle sample and ran a PCR protocol (assuming 100% copying efficiency per cycle). After cycle 15, the reaction mixture was analysed alongside a contamination control (no template DNA added).</p>" +
          "<table><tr><th>PCR cycle</th><th>0</th><th>5</th><th>10</th><th>15</th></tr>" +
          "<tr><td><strong>Theoretical target DNA copies</strong></td><td>4</td><td>128</td><td>4 096</td><td>?</td></tr></table>",
          "<p>法医生物学者が微量の毛根サンプルから標的タンデムリピート領域の<strong>二本鎖DNAを 4 コピー</strong>単離し、PCR を行った（各サイクルの増幅効率を 100% と仮定）。15サイクル後、反応液を陰性対照（鋳型なし）とともに解析した。</p>" +
          "<table><tr><th>PCR サイクル</th><th>0</th><th>5</th><th>10</th><th>15</th></tr>" +
          "<tr><td><strong>理論上の標的 DNA コピー数</strong></td><td>4</td><td>128</td><td>4 096</td><td>?</td></tr></table>",
          "<p>法證生物學家從微量毛囊樣本中分離出 <strong>4 個雙鏈複本</strong>的目標串聯重複基因座並進行 PCR（假設每循環擴增效率為 100%）。經過 15 個循環後，與陰性對照（無模板對照）一同進行分析。</p>" +
          "<table><tr><th>PCR 循環</th><th>0</th><th>5</th><th>10</th><th>15</th></tr>" +
          "<tr><td><strong>理論目標 DNA 複本數</strong></td><td>4</td><td>128</td><td>4 096</td><td>?</td></tr></table>"
        ),
        stem: L(
          "(a) Calculate the theoretical number of target DNA copies after 15 cycles, showing your working. [2] (b) State why hair shafts cut above the scalp yield far less nuclear DNA than hair follicles, and explain why a no-template negative control must be included. [2]",
          "(a) 15サイクル後の理論上の標的 DNA コピー数を計算過程とともに求めよ。[2] (b) 頭皮より上で切った毛幹より毛根（毛包）の方が核 DNA を多く得られる理由を述べ、さらに鋳型なしの陰性対照を含める必要がある理由を説明せよ。[2]",
          "(a) 計算 15 個循環後理論上的目標 DNA 複本數，並列出計算步驟。[2] (b) 指出為何剪下的毛幹比毛囊所含的核 DNA 少得多，並解釋為何必須設立無模板陰性對照。[2]"
        ),
        markscheme: [
          L("Working shown: 4 × 2<sup>15</sup> (or 4 096 × 2<sup>5</sup> = 4 096 × 32)", "計算式を示す：4 × 2<sup>15</sup>（または 4 096 × 2<sup>5</sup> = 4 096 × 32）", "列出算式：4 × 2<sup>15</sup>（或 4 096 × 2<sup>5</sup> = 4 096 × 32）"),
          L("131 072 copies", "131 072 コピー", "131 072 個複本"),
          L("Hair follicles contain living nucleated cells with nuclear DNA, whereas cut hair shafts consist of dead keratinised cells lacking nuclei", "毛根（毛包）には核 DNA をもつ生きた有核細胞があるが、切った毛幹は核を欠く死んだ角質細胞からなるため", "毛囊含有具細胞核的活細胞及核 DNA，而剪下的毛幹主要由缺乏細胞核的死角質細胞組成"),
          L("A negative control detects reagent contamination by extraneous DNA, which would also be amplified exponentially by PCR and produce false bands", "陰性対照は試薬などへの外部 DNA の混入を検出するため（混入があると指数関数的に増幅されて偽のバンドを生じる）", "陰性對照用於偵測試劑是否受外來 DNA 污染，因微細污染同樣會被 PCR 指數級擴增並產生假條帶")
        ],
        modelAnswer: L(
          "(a) Copies = 4 × 2<sup>15</sup> = 4 × 32 768 = 131 072 copies. (b) Hair follicles contain living nucleated root cells, whereas hair shafts above the skin are made of dead keratinised cells without intact nuclei. A no-template negative control checks whether reagents were contaminated with extraneous DNA, since even a single contaminant molecule is amplified 2<sup>n</sup> times and could generate misleading gel bands.",
          "(a) コピー数 = 4 × 2<sup>15</sup> = 4 × 32 768 = 131 072 コピー。(b) 毛根には核をもつ生きた細胞があるが、毛幹は核を失った死んだ角質細胞からできている。陰性対照は試薬に外部 DNA が混入していないかを確かめるために必須であり、1分子でも混入すると 2<sup>n</sup> 倍に増幅されて誤ったバンドが出てしまうためである。",
          "(a) 複本數 = 4 × 2<sup>15</sup> = 4 × 32 768 = 131 072 個複本。(b) 毛囊含有具細胞核的活細胞，而皮膚表面的毛幹則由失去細胞核的死角質細胞構成。設立無模板陰性對照可檢查試劑是否受外來 DNA 污染，因為即使只有一個污染分子，經 2<sup>n</sup> 倍擴增後亦會產生誤導性的條帶。"
        )
      },

      /* q10: AHL MCQ diff 1 */
      {
        id: "d1-1-q10", type: "mcq", ahl: true, difficulty: 1, ref: "D1.1.6", paper: "1A",
        stem: L(
          "During DNA replication, which chemical groups are linked together when DNA polymerase III adds a new nucleotide to an elongating strand?",
          "DNA複製の際、DNAポリメラーゼIIIが伸長中の鎖に新しいヌクレオチドを付加するときに結合される化学基の正しい組み合わせはどれか。",
          "在 DNA 複製過程中，DNA 聚合酶 III 把新核苷酸加到延長鏈時，會將哪兩個化學基團連接起來？"
        ),
        options: [
          L("The 3′ –OH of the incoming nucleotide to the 5′ phosphate on ribose of the growing strand", "入ってくるヌクレオチドの 3′ –OH と、伸長鎖のリボース上の 5′ リン酸", "進入核苷酸的 3′ –OH 連到延長鏈核糖上的 5′ 磷酸"),
          L("The 5′ phosphate of an incoming deoxynucleotide to the free 3′ –OH on deoxyribose of the growing strand", "入ってくるデオキシヌクレオチドの 5′ リン酸と、伸長鎖のデオキシリボース上の遊離 3′ –OH", "進入脫氧核苷酸的 5′ 磷酸連到延長鏈脫氧核糖上的游離 3′ –OH"),
          L("The 5′ phosphate of an incoming ribonucleotide to the 3′ –OH on deoxyribose of the template strand", "入ってくるリボヌクレオチドの 5′ リン酸と、鋳型鎖のデオキシリボース上の 3′ –OH", "進入核糖核苷酸的 5′ 磷酸連到模板鏈脫氧核糖上的 3′ –OH"),
          L("The 1′ nitrogenous base of an incoming nucleotide to the 5′ phosphate of the template strand", "入ってくるヌクレオチドの 1′ 塩基と、鋳型鎖の 5′ リン酸", "進入核苷酸的 1′ 含氮鹼基連到模板鏈的 5′ 磷酸")
        ],
        answer: 1,
        explanation: L(
          "B is correct: DNA polymerase III always synthesises 5′→3′ by attaching the 5′ phosphate of an incoming free deoxynucleotide to the free 3′ –OH on the deoxyribose of the elongating DNA strand.",
          "B が正解です。DNAポリメラーゼ III は常に 5′→3′ 方向に合成し、入ってくる遊離デオキシヌクレオチドの 5′ リン酸基を、伸長中の DNA 鎖のデオキシリボース上にある遊離 3′ –OH に付加します。",
          "B 正確：DNA 聚合酶 III 總是沿 5′→3′ 合成，將進入的游離脫氧核苷酸的 5′ 磷酸接到正在延長 DNA 鏈脫氧核糖上的游離 3′ –OH。"
        )
      },

      /* q11: AHL MCQ diff 2 */
      {
        id: "d1-1-q11", type: "mcq", ahl: true, difficulty: 2, ref: "D1.1.7–8", paper: "1A",
        stem: L(
          "A mutant bacterial strain has a non-functional DNA polymerase I, although helicase, primase, DNA polymerase III and DNA ligase work normally. What molecular defect would appear in newly replicated DNA?",
          "ヘリカーゼ、プライマーゼ、DNAポリメラーゼIII、DNAリガーゼは正常だが、DNAポリメラーゼIが機能しない変異株細菌では、複製直後のDNAにどのような異常が生じるか。",
          "某突變細菌株的解旋酶、引物酶、DNA 聚合酶 III 和 DNA 連接酶都正常，唯獨 DNA 聚合酶 I 失去功能。新複製的 DNA 會出現甚麼缺陷？"
        ),
        options: [
          L("Hydrogen bonds between the parent strands would fail to break at the replication fork.", "複製フォークで親鎖間の水素結合が切れなくなる。", "複製叉處親代鏈之間的氫鍵無法斷開。"),
          L("Short RNA primers would remain embedded in the daughter strands and would not be replaced by DNA.", "短いRNAプライマーが娘鎖に残ったままになり、DNAに置き換えられなくなる。", "短 RNA 引物會殘留在子鏈中而無法被替換成 DNA。"),
          L("No RNA primers could be synthesised on the lagging strand at all.", "ラギング鎖上でRNAプライマーがまったく合成できなくなる。", "滯後鏈完全無法合成任何 RNA 引物。"),
          L("DNA polymerase III could no longer add deoxynucleotides in the 5′→3′ direction.", "DNAポリメラーゼIIIが5′→3′方向にデオキシヌクレオチドを付加できなくなる。", "DNA 聚合酶 III 再也不能沿 5′→3′ 方向加上脫氧核苷酸。")
        ],
        answer: 1,
        explanation: L(
          "B is correct: DNA polymerase I removes the RNA primers laid down by primase and replaces them with DNA nucleotides. Without Pol I, short stretches of RNA remain in the daughter DNA (and ligase cannot properly join RNA-to-DNA ends across Okazaki fragments).",
          "B が正解です。DNAポリメラーゼ I の役割は RNA プライマーを除去して DNA ヌクレオチドに置換することであるため、これが欠損すると RNA プライマーが鎖に残存します。",
          "B 正確：DNA 聚合酶 I 負責移除由引物酶合成的 RNA 引物並以 DNA 核苷酸替換；缺乏 Pol I 時，短 RNA 引物會殘留在子鏈中。"
        )
      },

      /* q12: AHL MULTI diff 2 */
      {
        id: "d1-1-q12", type: "multi", ahl: true, difficulty: 2, ref: "D1.1.7–8", paper: "1A",
        stem: L(
          "Which statements accurately compare replication on the leading strand and the lagging strand? Select all that apply.",
          "リーディング鎖とラギング鎖の複製を正しく比較しているものをすべて選べ。",
          "下列哪些陳述準確比較前導鏈與滯後鏈的複製過程？(選出所有適用者)"
        ),
        options: [
          L("Both strands are synthesised by DNA polymerase III strictly in the 5′ → 3′ direction.", "どちらの鎖も、DNAポリメラーゼIIIによって厳密に 5′ → 3′ 方向に合成される。", "兩條鏈均由 DNA 聚合酶 III 嚴格沿 5′ → 3′ 方向合成。"),
          L("The leading strand grows continuously towards the replication fork, whereas the lagging strand grows discontinuously away from it.", "リーディング鎖は複製フォークへ向かって連続的に伸びるが、ラギング鎖はフォークから遠ざかる向きに不連続に合成される。", "前導鏈朝複製叉連續延長，而滯後鏈則背離複製叉不連續地合成。"),
          L("The leading strand requires many RNA primers and DNA ligase, whereas the lagging strand requires only one primer.", "リーディング鎖は多くのRNAプライマーとDNAリガーゼを必要とし、ラギング鎖はプライマー1本だけでよい。", "前導鏈需要多個 RNA 引物與 DNA 連接酶，而滯後鏈只需一個引物。"),
          L("DNA ligase forms phosphodiester bonds to seal the backbone nicks between Okazaki fragments on the lagging strand.", "DNAリガーゼはラギング鎖の岡崎フラグメント間の切れ目をホスホジエステル結合で連結する。", "DNA 連接酶形成磷酸二酯鍵以封合滯後鏈上岡崎片段之間的骨架缺口。")
        ],
        answer: [0, 1, 3],
        explanation: L(
          "A, B and D are correct. C reverses the two strands: the continuous leading strand needs only one starting primer, whereas the discontinuous lagging strand requires a new RNA primer for every Okazaki fragment plus DNA ligase to join them.",
          "A・B・D が正解です。C は逆であり、連続合成されるリーディング鎖はプライマー1つだけでよく、不連続なラギング鎖こそ複数のプライマーとリガーゼを必要とします。",
          "A、B 和 D 正確。C 把兩者顛倒：連續合成的前導鏈只需一個起始引物，不連續的滯後鏈才需要為每段岡崎片段各設引物及連接酶。"
        )
      },

      /* q13: AHL ORDER diff 2 */
      {
        id: "d1-1-q13", type: "order", ahl: true, difficulty: 2, ref: "D1.1.8", paper: "1A",
        stem: L(
          "Arrange the steps required to synthesise and complete an Okazaki fragment on the lagging strand in chronological order.",
          "ラギング鎖上で1つの岡崎フラグメントが合成・完成するまでの段階を、正しい順に並べよ。",
          "將滯後鏈上合成並完成一段岡崎片段的步驟按正確先後次序排列。"
        ),
        items: [
          L("DNA primase synthesises a short complementary RNA primer on the exposed DNA template.", "DNAプライマーゼが露出したDNA鋳型鎖上に短い相補的RNAプライマーを合成する。", "DNA 引物酶在暴露的 DNA 模板鏈上合成一段短互補 RNA 引物。"),
          L("DNA polymerase III extends DNA 5′→3′ from the primer's 3′ –OH until reaching the previous fragment.", "DNAポリメラーゼIIIがプライマーの3′ –OHから5′→3′方向にDNAを伸長し、前の断片に到達する。", "DNA 聚合酶 III 從引物的 3′ –OH 端沿 5′→3′ 延伸 DNA，直至到達前一段片段。"),
          L("DNA polymerase I removes the RNA primer and replaces it with DNA deoxynucleotides.", "DNAポリメラーゼIがRNAプライマーを除去し、DNAデオキシヌクレオチドに置き換える。", "DNA 聚合酶 I 移除 RNA 引物並以 DNA 脫氧核苷酸替換。"),
          L("DNA ligase seals the remaining sugar–phosphate nick by forming a covalent phosphodiester bond.", "DNAリガーゼが糖−リン酸骨格の残った切れ目を共有結合（ホスホジエステル結合）で連結する。", "DNA 連接酶透過形成共價磷酸二酯鍵封合糖−磷酸骨架上的剩餘缺口。")
        ],
        explanation: L(
          "Okazaki fragment assembly runs sequentially: Primase lays down an RNA primer → Pol III synthesises the DNA fragment 5′→3′ → Pol I replaces the RNA primer with DNA → DNA ligase seals the nick with a phosphodiester bond.",
          "岡崎フラグメント形成は「プライマーゼによるRNAプライマー合成 → Pol III による5′→3′伸長 → Pol I によるDNA置換 → DNAリガーゼによるホスホジエステル結合の連結」の順で進みます。",
          "岡崎片段的組裝依序為：引物酶合成 RNA 引物 → Pol III 沿 5′→3′ 延伸 DNA → Pol I 把 RNA 引物替換為 DNA → DNA 連接酶以磷酸二酯鍵封合缺口。"
        )
      },

      /* q14: AHL SHORT Paper 2 diff 3 */
      {
        id: "d1-1-q14", type: "short", ahl: true, difficulty: 3, ref: "D1.1.6–7", paper: "2",
        commandTerm: "Explain", marks: 5,
        stem: L(
          "Explain why one new DNA strand at a replication fork is synthesised continuously while the other must be synthesised discontinuously in fragments.",
          "複製フォークで、一方の新生DNA鎖が連続的に合成されるのに対し、もう一方の鎖が断片として不連続に合成されなければならない理由を説明せよ。",
          "解釋為何在複製叉處，一條新 DNA 鏈可連續合成，而另一條卻必須以片段形式不連續合成。"
        ),
        markscheme: [
          L("The two template DNA strands are antiparallel (one runs 3′→5′ and the other 5′→3′ towards the fork)", "2本の鋳型 DNA 鎖は逆平行である（一方はフォーク方向へ 3′→5′、他方は 5′→3′ に走る）", "兩條 DNA 模板鏈反向平行（一條朝複製叉為 3′→5′，另一條為 5′→3′）"),
          L("DNA polymerases can only attach the 5′ phosphate of an incoming nucleotide to a free 3′ –OH on deoxyribose", "DNA ポリメラーゼは入ってくるヌクレオチドの 5′ リン酸をデオキシリボース上の遊離 3′ –OH にしか結合できない", "DNA 聚合酶只能把進入核苷酸的 5′ 磷酸接到脫氧核糖上的游離 3′ –OH"),
          L("Therefore DNA synthesis only proceeds in the 5′ → 3′ direction", "そのため DNA 合成は 5′ → 3′ 方向にのみ進行する", "因此 DNA 合成只能沿 5′ → 3′ 方向進行"),
          L("On the leading strand (3′→5′ template), Pol III synthesises continuously 5′→3′ towards the advancing fork", "リーディング鎖（鋳型 3′→5′）では、Pol III が進行するフォークへ向かって 5′→3′ に連続合成できる", "在前導鏈（3′→5′ 模板）上，Pol III 可朝推進中的複製叉以 5′→3′ 連續合成"),
          L("On the lagging strand (5′→3′ template), Pol III must synthesise 5′→3′ away from the fork, repeatedly restarting from new primers as template opens (Okazaki fragments)", "ラギング鎖（鋳型 5′→3′）では、Pol III はフォークから離れる向きに 5′→3′ 合成しなければならず、鋳型が開くたびに新しいプライマーから岡崎フラグメントを繰り返す", "在滯後鏈（5′→3′ 模板）上，Pol III 必須背離複製叉以 5′→3′ 合成，隨模板打開不斷從新引物重新起始（形成岡崎片段）")
        ],
        modelAnswer: L(
          "The two strands of DNA are antiparallel, running in opposite directions at the replication fork. Because DNA polymerases can only link the 5′ phosphate of an incoming deoxynucleotide to the free 3′ –OH on deoxyribose, both new strands must be synthesised strictly in the 5′→3′ direction. On the leading strand, the 3′→5′ template allows continuous 5′→3′ growth towards the unwinding fork. On the antiparallel lagging strand, the 5′→3′ template forces DNA polymerase III to synthesise 5′→3′ away from the fork, restarting repeatedly from new RNA primers as more DNA unwinds to form Okazaki fragments.",
          "DNA の2本鎖は逆平行であり、複製フォークに対して互いに逆向きに走っている。DNAポリメラーゼは入ってくるデオキシヌクレオチドの 5′ リン酸をデオキシリボース上の遊離 3′ –OH にしか結合できないため、両鎖とも厳密に 5′→3′ 方向にしか合成できない。リーディング鎖では鋳型が 3′→5′ 向きのためフォークへ向かって連続的に伸長できるが、ラギング鎖では鋳型が 5′→3′ 向きのためフォークから離れる向きに合成せざるを得ず、らせんが開くたびに新しい RNA プライマーから岡崎フラグメントを不連続に合成する。",
          "DNA 兩條鏈反向平行，在複製叉處走向相反。由於 DNA 聚合酶只能將進入脫氧核苷酸的 5′ 磷酸接到脫氧核糖的游離 3′ –OH 上，兩條新鏈都必須嚴格沿 5′→3′ 方向合成。在前導鏈上，3′→5′ 模板讓新鏈能朝推進中的複製叉連續 5′→3′ 延伸；但在滯後鏈上，5′→3′ 模板迫使 DNA 聚合酶 III 必須背離複製叉以 5′→3′ 合成，每當更多雙鏈解開便須重新從新的 RNA 引物開始，形成不連續的岡崎片段。"
        )
      },

      /* q15: AHL SHORT Paper 2 diff 3 */
      {
        id: "d1-1-q15", type: "short", ahl: true, difficulty: 3, ref: "D1.1.9", paper: "2",
        commandTerm: "Explain", marks: 3,
        stem: L(
          "Explain how DNA polymerase III maintains an extremely low error rate during DNA replication through proofreading.",
          "DNAポリメラーゼIIIが校正機能によって複製中の誤り率をきわめて低く保つ仕組みを説明せよ。",
          "解釋 DNA 聚合酶 III 如何透過校對機制在複製期間維持極低的錯誤率。"
        ),
        markscheme: [
          L("DNA polymerase III checks each newly added nucleotide for correct complementary base pairing / helix geometry", "DNAポリメラーゼIIIが新しく付加した各ヌクレオチドの相補的塩基対合・らせん形状をチェックする", "DNA 聚合酶 III 檢查每個新加上的核苷酸是否形成正確互補鹼基配對／雙螺旋幾何形狀"),
          L("If a mismatch is detected, Pol III stalls and uses its exonuclease proofreading activity to excise (remove) the incorrect nucleotide", "ミスマッチを検出すると伸長を止め、自身のエキソヌクレアーゼ校正活性で誤ったヌクレオチドを切り出して除去する", "若偵測到錯配，Pol III 會暫停並利用其外切核酸酶校對活性切除錯誤核苷酸"),
          L("Pol III then inserts the correct complementary nucleotide and resumes 5′→3′ synthesis", "正しい相補ヌクレオチドを挿入したのち、5′→3′ 方向の合成を再開する", "隨後 Pol III 插入正確的互補核苷酸並恢復 5′→3′ 合成")
        ],
        modelAnswer: L(
          "As DNA polymerase III adds nucleotides in the 5′→3′ direction, it checks whether each newly paired base matches the template geometry. When a mismatch occurs, Pol III pauses, uses its exonuclease activity to back up and excise the mismatched nucleotide from the 3′ end, and then inserts the correct complementary nucleotide before continuing synthesis.",
          "DNAポリメラーゼ III は 5′→3′ 方向にヌクレオチドを付加する際、新しく対合した塩基が鋳型と正しく相補的であるかを常に確認している。ミスマッチが生じると合成を一時停止し、エキソヌクレアーゼ校正活性によって 3′ 末端から誤ったヌクレオチドを除去したうえで正しい塩基を挿入し、合成を続ける。",
          "DNA 聚合酶 III 沿 5′→3′ 方向加上核苷酸時，會檢查新配對鹼基是否符合正確的互補雙螺旋形狀。一旦發現錯配，Pol III 會暫停前進，利用外切核酸酶校對活性從 3′ 端切除錯誤的核苷酸，補回正確的互補核苷酸後再繼續合成。"
        )
      },

      /* q16: AHL SHORT Paper 1B DATA TABLE diff 3 */
      {
        id: "d1-1-q16", type: "short", ahl: true, difficulty: 3, ref: "D1.1.8–9", paper: "1B",
        commandTerm: "Deduce", marks: 4,
        data: L(
          "<p>Researchers measured replication outcomes in four modified bacterial strains lacking activity of a single replication component each (illustrative data).</p>" +
          "<table><tr><th>Strain</th><th>Single defect observed</th><th>Leading strand product</th><th>Lagging strand product</th></tr>" +
          "<tr><td><strong>W</strong></td><td>Normal enzyme activity (control)</td><td>Full-length DNA</td><td>Full-length DNA</td></tr>" +
          "<tr><td><strong>X</strong></td><td>Unligated DNA fragments ~1 500 nt with no RNA remaining</td><td>Full-length DNA</td><td>Short DNA fragments only</td></tr>" +
          "<tr><td><strong>Y</strong></td><td>Daughter DNA still contains short 10-nt RNA stretches</td><td>Contains 1 RNA stretch</td><td>Multiple short RNA–DNA pieces</td></tr>" +
          "<tr><td><strong>Z</strong></td><td>Full-length DNA made, but mismatch rate rises 100-fold</td><td>Full-length DNA</td><td>Full-length DNA</td></tr></table>",
          "<p>研究者らは、特定の複製関連因子を1つずつ欠損させた4種類の細菌株における複製産物の状態を調べた（説明用データ）。</p>" +
          "<table><tr><th>株</th><th>観察された主な異常</th><th>リーディング鎖の産物</th><th>ラギング鎖の産物</th></tr>" +
          "<tr><td><strong>W</strong></td><td>正常な酵素活性（対照）</td><td>完全長の DNA</td><td>完全長の DNA</td></tr>" +
          "<tr><td><strong>X</strong></td><td>RNA を含まない約 1 500 nt の未連結 DNA 断片が残る</td><td>完全長の DNA</td><td>短い DNA 断片のみ</td></tr>" +
          "<tr><td><strong>Y</strong></td><td>娘 DNA に約 10 nt の短い RNA 部分が混入したまま残る</td><td>RNA 1か所を含む</td><td>多数の短い RNA–DNA 断片</td></tr>" +
          "<tr><td><strong>Z</strong></td><td>完全長 DNA は合成されるが塩基ミスマッチ率が 100 倍に上昇</td><td>完全長の DNA</td><td>完全長の DNA</td></tr></table>",
          "<p>研究人員測定四種各缺乏單一複製組件活性的改良細菌株之 DNA 複製結果（示意數據）。</p>" +
          "<table><tr><th>菌株</th><th>觀察到的單一缺陷</th><th>前導鏈產物</th><th>滯後鏈產物</th></tr>" +
          "<tr><td><strong>W</strong></td><td>正常酶活性（對照組）</td><td>全長 DNA</td><td>全長 DNA</td></tr>" +
          "<tr><td><strong>X</strong></td><td>殘留約 1 500 nt 未連接且不含 RNA 的 DNA 片段</td><td>全長 DNA</td><td>只有短 DNA 片段</td></tr>" +
          "<tr><td><strong>Y</strong></td><td>子代 DNA 仍保留約 10 nt 的短 RNA 區段</td><td>含 1 處 RNA 區段</td><td>多段短 RNA–DNA 片段</td></tr>" +
          "<tr><td><strong>Z</strong></td><td>能合成全長 DNA，但鹼基錯配率上升 100 倍</td><td>全長 DNA</td><td>全長 DNA</td></tr></table>"
        ),
        stem: L(
          "(a) Deduce which enzyme or enzymatic function is defective in Strain X, Strain Y, and Strain Z. [3] (b) Explain why the defect in Strain X strongly affects the lagging strand while leaving the leading strand intact. [1]",
          "(a) 株 X・株 Y・株 Z でそれぞれどの酵素または酵素機能が欠損しているか推定せよ。[3] (b) 株 X の異常がラギング鎖に大きく影響し、リーディング鎖がほぼ影響を受けない理由を説明せよ。[1]",
          "(a) 推斷菌株 X、菌株 Y 及菌株 Z 分別缺乏哪種酶或酶促功能。[3] (b) 解釋為何菌株 X 的缺陷嚴重影響滯後鏈，卻幾乎不影響前導鏈。[1]"
        ),
        markscheme: [
          L("Strain X: DNA ligase defective (DNA fragments have primers replaced, so Pol I worked, but backbone nicks remain unsealed)", "株 X：DNAリガーゼ欠損（プライマーは置換されており Pol I は働いているが、骨格のニックが連結されていない）", "菌株 X：DNA 連接酶缺陷（引物已替換表示 Pol I 正常，但骨架缺口未封合）"),
          L("Strain Y: DNA polymerase I defective (RNA primers are not removed and replaced with DNA)", "株 Y：DNAポリメラーゼ I 欠損（RNA プライマーが除去・DNA 置換されていない）", "菌株 Y：DNA 聚合酶 I 缺陷（RNA 引物未能被移除並替換為 DNA）"),
          L("Strain Z: DNA polymerase III exonuclease proofreading activity defective (polymerisation completes, but mismatches are not excised)", "株 Z：DNAポリメラーゼ III の校正活性欠損（鎖の伸長は完了するがミスマッチが除去されない）", "菌株 Z：DNA 聚合酶 III 校對活性缺陷（能完成延伸，但未能切除錯配核苷酸）"),
          L("Because the leading strand is synthesised continuously from one primer without internal Okazaki fragment nicks needing DNA ligase, unlike the lagging strand", "リーディング鎖は1つのプライマーから連続合成され、ラギング鎖のように岡崎フラグメント間のニックを DNA リガーゼでつなぐ必要がないため", "因為前導鏈從單一引物連續合成，不像滯後鏈那樣有大量岡崎片段之間的缺口需要 DNA 連接酶封合")
        ],
        modelAnswer: L(
          "(a) Strain X lacks DNA ligase because all RNA has already been removed by Pol I, leaving unjoined DNA-only Okazaki fragments. Strain Y lacks DNA polymerase I because 10-nt RNA primers remain embedded in both strands. Strain Z lacks the proofreading (exonuclease) activity of DNA polymerase III because full-length chains still form while base-pair mismatches rise sharply. (b) The leading strand is synthesised continuously as a single chain and does not require internal joining of Okazaki fragments by DNA ligase.",
          "(a) 株 X は DNAリガーゼ欠損（Pol I によって RNA プライマーはすでに置換されているが、岡崎フラグメントが連結されていないため）。株 Y は DNAポリメラーゼ I 欠損（約 10 nt の RNA プライマーが両鎖に残存しているため）。株 Z は DNAポリメラーゼ III の校正活性欠損（完全長鎖は合成されるがミスマッチ率が急増しているため）。(b) リーディング鎖は1本の鎖として連続合成されるため、ラギング鎖のように内部で岡崎フラグメントをリガーゼでつなぐ必要がないからである。",
          "(a) 菌株 X 缺乏 DNA 連接酶（Pol I 已把 RNA 引物替換，但純 DNA 的岡崎片段仍未接上）。菌株 Y 缺乏 DNA 聚合酶 I（約 10 nt 的 RNA 引物仍殘留在兩條鏈中）。菌株 Z 缺乏 DNA 聚合酶 III 的校對活性（能合成全長鏈，但錯配率大幅飆升）。(b) 前導鏈作為單一連續鏈合成，不像滯後鏈那樣需要 DNA 連接酶封合內部多段岡崎片段。"
        )
      }
    ]
  });
})();
