/* D1.2 Protein synthesis — IB Biology (first assessment 2025). Original explanations; see docs/syllabus-d.md for the guide statements. */
(function () {
  var L = function (en, ja, zh) { return { en: en, ja: ja, zh: zh }; };

  function ribosomeSvg(lang) {
    var mId = "d12-rib-arr-" + lang;
    var T = {
      aria: {
        en: "Translation on a ribosome showing large and small subunits, E, P and A sites, 5′ to 3′ mRNA, codon-anticodon hydrogen bonding, growing polypeptide chain at the P site, and exiting uncharged tRNA at the E site.",
        ja: "リボソームでの翻訳の図。大小サブユニット、E・P・A部位、5′→3′のmRNA、コドンとアンチコドンの水素結合、P部位の伸長中のポリペプチド鎖、E部位から離れるtRNAを示す。",
        zh: "核糖體翻譯示意圖，顯示大亞基與小亞基、E/P/A 位點、5′→3′ 方向的 mRNA、密碼子與反密碼子之間的氫鍵、P 位點上延長中的多肽鏈，以及從 E 位點離開的空載 tRNA。"
      },
      largeSub: { en: "Large ribosomal subunit", ja: "リボソーム大サブユニット", zh: "核糖體大亞基" },
      smallSub: { en: "Small ribosomal subunit", ja: "リボソーム小サブユニット", zh: "核糖體小亞基" },
      poly: { en: "Growing polypeptide", ja: "伸長中のポリペプチド", zh: "延長中的多肽鏈" },
      peptideBond: { en: "Peptide bond", ja: "ペプチド結合", zh: "肽鍵" },
      exiting: { en: "Uncharged tRNA exits", ja: "アミノ酸を放したtRNAが離脱", zh: "空載 tRNA 離開" },
      incoming: { en: "Incoming aminoacyl-tRNA", ja: "進入するアミノアシルtRNA", zh: "進入的氨醯 tRNA" },
      hbonds: { en: "Codon–anticodon H-bonds", ja: "コドン–アンチコドン間の水素結合", zh: "密碼子–反密碼子氫鍵" },
      move: { en: "Ribosome moves 5′ → 3′ along mRNA", ja: "リボソームは mRNA に沿って 5′ → 3′ へ移動", zh: "核糖體沿 mRNA 由 5′ → 3′ 移動" },
      cap: {
        en: "Translation at a ribosome: the small subunit binds mRNA while the large subunit provides E (exit), P (peptidyl) and A (aminoacyl) sites. Complementary codon–anticodon hydrogen bonding ensures the right amino acid is linked by a peptide bond before translocation shifts each tRNA one site over.",
        ja: "リボソームでの翻訳：小サブユニットが mRNA に結合し、大サブユニットが E（排出）・P（ペプチジル）・A（アミノアシル）部位を提供する。コドンとアンチコドンの相補的水素結合によって正しいアミノ酸がペプチド結合で連結され、リボソームが1コドン分移動する。",
        zh: "核糖體上的翻譯：小亞基結合 mRNA，大亞基提供 E（出口）、P（肽醯）及 A（氨醯）位點。密碼子與反密碼子透過互補氫鍵配對確保正確氨基酸藉肽鍵相連，隨後核糖體沿 mRNA 推進一個密碼子。"
      }
    };
    var l = function (k) { return T[k][lang] || T[k].en; };
    return '<figure><svg viewBox="0 0 540 270" width="100%" role="img" aria-label="' + l("aria") + '" style="max-width:600px">' +
      '<defs><marker id="' + mId + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-2)"/></marker></defs>' +
      /* Large ribosomal subunit */
      '<path d="M 110 160 C 105 55 170 30 270 30 C 370 30 435 55 430 160 Z" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="2"/>' +
      '<text x="270" y="22" font-size="11" font-weight="bold" text-anchor="middle" fill="var(--ink)">' + l("largeSub") + '</text>' +
      /* E, P, A site pockets */
      '<rect x="148" y="68" width="66" height="92" rx="8" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 2"/>' +
      '<rect x="237" y="68" width="66" height="92" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>' +
      '<rect x="326" y="68" width="66" height="92" rx="8" fill="var(--theme-d-soft)" stroke="var(--theme-d)" stroke-width="1.5"/>' +
      '<g font-size="12" font-weight="bold" text-anchor="middle">' +
      '<text x="181" y="86" fill="var(--muted)">E</text>' +
      '<text x="270" y="86" fill="var(--accent-ink)">P</text>' +
      '<text x="359" y="86" fill="var(--theme-d)">A</text>' +
      '</g>' +
      /* Small ribosomal subunit */
      '<path d="M 122 182 L 418 182 C 412 225 360 236 270 236 C 180 236 128 225 122 182 Z" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="2"/>' +
      '<text x="270" y="224" font-size="10.5" font-weight="bold" text-anchor="middle" fill="var(--ink)">' + l("smallSub") + '</text>' +
      /* mRNA strand passing between subunits */
      '<rect x="26" y="164" width="488" height="18" rx="3" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.8"/>' +
      '<text x="16" y="177" font-size="10.5" font-weight="bold" text-anchor="middle" fill="var(--ink)">5′</text>' +
      '<text x="525" y="177" font-size="10.5" font-weight="bold" text-anchor="middle" fill="var(--ink)">3′</text>' +
      /* Codons on mRNA */
      '<g font-size="10.5" font-weight="bold" text-anchor="middle" fill="var(--ink)" font-family="var(--font-mono)">' +
      '<text x="72" y="177">AUG</text>' +
      '<text x="181" y="177">GGU</text>' +
      '<text x="270" y="177">GCC</text>' +
      '<text x="359" y="177">UUC</text>' +
      '<text x="456" y="177">UAA</text>' +
      '</g>' +
      /* E-site exiting tRNA */
      '<path d="M 181 142 L 181 108 M 168 118 L 194 118" stroke="var(--muted)" stroke-width="3" stroke-linecap="round"/>' +
      '<text x="181" y="154" font-size="10" font-weight="bold" text-anchor="middle" fill="var(--muted)" font-family="var(--font-mono)">CCA</text>' +
      '<line x1="158" y1="108" x2="108" y2="86" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#' + mId + ')"/>' +
      '<text x="58" y="78" font-size="9.5" font-weight="bold" text-anchor="middle" fill="var(--muted)">' + l("exiting") + '</text>' +
      /* P-site tRNA + polypeptide chain */
      '<path d="M 270 142 L 270 104 M 256 116 L 284 116" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round"/>' +
      '<text x="270" y="154" font-size="10" font-weight="bold" text-anchor="middle" fill="var(--accent-ink)" font-family="var(--font-mono)">CGG</text>' +
      /* H-bonds P site */
      '<g stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="2 2">' +
      '<line x1="261" y1="157" x2="261" y2="165"/><line x1="270" y1="157" x2="270" y2="165"/><line x1="279" y1="157" x2="279" y2="165"/>' +
      '</g>' +
      /* Polypeptide beads from P site */
      '<circle cx="270" cy="96" r="8" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.5"/>' +
      '<text x="270" y="99" font-size="7.5" font-weight="bold" text-anchor="middle" fill="var(--good)">Ala</text>' +
      '<line x1="264" y1="89" x2="253" y2="75" stroke="var(--ink)" stroke-width="1.8"/>' +
      '<circle cx="248" cy="69" r="8" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.5"/>' +
      '<text x="248" y="72" font-size="7.5" font-weight="bold" text-anchor="middle" fill="var(--good)">Gly</text>' +
      '<line x1="242" y1="62" x2="231" y2="49" stroke="var(--ink)" stroke-width="1.8"/>' +
      '<circle cx="226" cy="43" r="8" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.5"/>' +
      '<text x="226" y="46" font-size="7.5" font-weight="bold" text-anchor="middle" fill="var(--good)">Met</text>' +
      '<text x="212" y="46" font-size="9.5" font-weight="bold" text-anchor="end" fill="var(--good)">' + l("poly") + '</text>' +
      /* A-site incoming tRNA + Phe */
      '<path d="M 359 142 L 359 104 M 345 116 L 373 116" stroke="var(--theme-d)" stroke-width="3.5" stroke-linecap="round"/>' +
      '<text x="359" y="154" font-size="10" font-weight="bold" text-anchor="middle" fill="var(--theme-d)" font-family="var(--font-mono)">AAG</text>' +
      '<g stroke="var(--theme-d)" stroke-width="1.4" stroke-dasharray="2 2">' +
      '<line x1="350" y1="157" x2="350" y2="165"/><line x1="359" y1="157" x2="359" y2="165"/><line x1="368" y1="157" x2="368" y2="165"/>' +
      '</g>' +
      '<circle cx="359" cy="96" r="8" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.5"/>' +
      '<text x="359" y="99" font-size="7.5" font-weight="bold" text-anchor="middle" fill="var(--warn)">Phe</text>' +
      '<text x="458" y="78" font-size="9.5" font-weight="bold" text-anchor="middle" fill="var(--theme-d)">' + l("incoming") + '</text>' +
      '<line x1="422" y1="84" x2="378" y2="96" stroke="var(--theme-d)" stroke-width="1.4" marker-end="url(#' + mId + ')"/>' +
      /* Peptide bond arrow between P Ala and A Phe */
      '<path d="M 280 94 Q 315 80 349 94" fill="none" stroke="var(--bad)" stroke-width="1.4" stroke-dasharray="3 2" marker-end="url(#' + mId + ')"/>' +
      '<text x="315" y="74" font-size="8.5" font-weight="bold" text-anchor="middle" fill="var(--bad)">' + l("peptideBond") + '</text>' +
      /* Callout & translocation arrow */
      '<text x="448" y="156" font-size="9" font-weight="bold" fill="var(--accent-ink)">' + l("hbonds") + '</text>' +
      '<line x1="170" y1="252" x2="370" y2="252" stroke="var(--accent)" stroke-width="2" marker-end="url(#' + mId + ')"/>' +
      '<text x="270" y="266" font-size="10" font-weight="bold" text-anchor="middle" fill="var(--accent-ink)">' + l("move") + '</text>' +
      '</svg><figcaption>' + l("cap") + '</figcaption></figure>';
  }

  function insulinSvg(lang) {
    var mId = "d12-ins-arr-" + lang;
    var T = {
      aria: {
        en: "Post-translational modification of preproinsulin to proinsulin (signal peptide cleaved) and then to active insulin (disulfide bonds formed and C-peptide excised, leaving A and B chains).",
        ja: "プレプロインスリンからシグナルペプチドが切断されてプロインスリンになり、ジスルフィド結合の形成とCペプチドの切り出しを経て、A鎖とB鎖からなる活性インスリンになる翻訳後修飾の図。",
        zh: "翻譯後修飾示意圖：前胰島素原切除訊號肽形成胰島素原，經形成二硫鍵並切除 C 肽後，成為由 A 鏈與 B 鏈構成的活性胰島素。"
      },
      st1: { en: "1. Preproinsulin (single nascent chain)", ja: "1. プレプロインスリン (1本のポリペプチド)", zh: "1. 前胰島素原 (單條新生多肽鏈)" },
      sig: { en: "Signal peptide", ja: "シグナルペプチド", zh: "訊號肽" },
      bChain: { en: "B chain", ja: "B鎖", zh: "B 鏈" },
      cPep: { en: "C-peptide", ja: "Cペプチド", zh: "C 肽" },
      aChain: { en: "A chain", ja: "A鎖", zh: "A 鏈" },
      step12: { en: "Signal peptide cleaved in ER", ja: "ER内でシグナルペプチド切断", zh: "在內質網切除訊號肽" },
      st2: { en: "2. Proinsulin (folds; S–S bonds form)", ja: "2. プロインスリン (折りたたみ・S–S結合形成)", zh: "2. 胰島素原 (摺疊並形成二硫鍵)" },
      step23: { en: "C-peptide excised by protease", ja: "プロテアーゼでCペプチド切除", zh: "蛋白酶切除 C 肽" },
      st3: { en: "3. Functional insulin (A + B chains)", ja: "3. 活性インスリン (A鎖 + B鎖)", zh: "3. 具功能的活性胰島素 (A + B 鏈)" },
      cap: {
        en: "Conversion of preproinsulin to functional insulin: (1) removal of the N-terminal signal peptide yields proinsulin; (2) folding brings cysteine residues together to form covalent disulfide bridges (S–S); (3) cleavage of the connecting C-peptide leaves the mature two-chain hormone.",
        ja: "プレプロインスリンから活性インスリンへの変換：(1) N末端のシグナルペプチドが除去されてプロインスリンになり、(2) 折りたたみに伴いシステイン間に共有結合のジスルフィド結合 (S–S) が形成され、(3) Cペプチドが切り出されてA鎖・B鎖の成熟ホルモンとなる。",
        zh: "前胰島素原轉化為活性胰島素：(1) 切除 N 端訊號肽產生胰島素原；(2) 摺疊使半胱氨酸殘基靠近並形成共價二硫鍵 (S–S)；(3) 切除中間的 C 肽，留下由兩條鏈組成的成熟胰島素。"
      }
    };
    var l = function (k) { return T[k][lang] || T[k].en; };
    return '<figure><svg viewBox="0 0 540 240" width="100%" role="img" aria-label="' + l("aria") + '" style="max-width:600px">' +
      '<defs><marker id="' + mId + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-2)"/></marker></defs>' +
      /* Stage 1: Preproinsulin (top horizontal bar) */
      '<text x="20" y="24" font-size="11" font-weight="bold" fill="var(--ink)">' + l("st1") + '</text>' +
      '<rect x="20" y="34" width="90" height="22" rx="4" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.6"/>' +
      '<text x="65" y="49" font-size="9.5" font-weight="bold" text-anchor="middle" fill="var(--bad)">' + l("sig") + '</text>' +
      '<rect x="112" y="34" width="130" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>' +
      '<text x="177" y="49" font-size="10" font-weight="bold" text-anchor="middle" fill="var(--accent-ink)">' + l("bChain") + '</text>' +
      '<rect x="244" y="34" width="160" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.6"/>' +
      '<text x="324" y="49" font-size="10" font-weight="bold" text-anchor="middle" fill="var(--warn)">' + l("cPep") + '</text>' +
      '<rect x="406" y="34" width="110" height="22" rx="4" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.6"/>' +
      '<text x="461" y="49" font-size="10" font-weight="bold" text-anchor="middle" fill="var(--good)">' + l("aChain") + '</text>' +
      /* Arrow 1 -> 2 */
      '<line x1="150" y1="62" x2="150" y2="94" stroke="var(--ink-2)" stroke-width="1.8" marker-end="url(#' + mId + ')"/>' +
      '<text x="160" y="83" font-size="10" font-weight="bold" fill="var(--bad)">' + l("step12") + '</text>' +
      /* Stage 2: Proinsulin (left bottom) */
      '<text x="20" y="114" font-size="11" font-weight="bold" fill="var(--ink)">' + l("st2") + '</text>' +
      '<rect x="25" y="130" width="120" height="20" rx="4" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.6"/>' +
      '<text x="85" y="144" font-size="9.5" font-weight="bold" text-anchor="middle" fill="var(--good)">' + l("aChain") + '</text>' +
      '<rect x="25" y="182" width="140" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>' +
      '<text x="95" y="196" font-size="9.5" font-weight="bold" text-anchor="middle" fill="var(--accent-ink)">' + l("bChain") + '</text>' +
      /* Disulfide bridges S-S */
      '<line x1="60" y1="150" x2="60" y2="182" stroke="var(--theme-d)" stroke-width="2.2"/>' +
      '<text x="64" y="170" font-size="9" font-weight="bold" fill="var(--theme-d)">S–S</text>' +
      '<line x1="122" y1="150" x2="122" y2="182" stroke="var(--theme-d)" stroke-width="2.2"/>' +
      '<text x="126" y="170" font-size="9" font-weight="bold" fill="var(--theme-d)">S–S</text>' +
      /* Loop C-peptide */
      '<path d="M 145 140 C 215 140 215 192 165 192" fill="none" stroke="var(--warn)" stroke-width="5" stroke-linecap="round"/>' +
      '<text x="208" y="168" font-size="9.5" font-weight="bold" fill="var(--warn)">' + l("cPep") + '</text>' +
      /* Arrow 2 -> 3 */
      '<line x1="255" y1="166" x2="325" y2="166" stroke="var(--ink-2)" stroke-width="1.8" marker-end="url(#' + mId + ')"/>' +
      '<text x="290" y="152" font-size="9.5" font-weight="bold" text-anchor="middle" fill="var(--warn)">' + l("step23") + '</text>' +
      /* Stage 3: Active insulin (right bottom) */
      '<text x="340" y="114" font-size="11" font-weight="bold" fill="var(--ink)">' + l("st3") + '</text>' +
      '<rect x="355" y="130" width="120" height="20" rx="4" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.6"/>' +
      '<text x="415" y="144" font-size="9.5" font-weight="bold" text-anchor="middle" fill="var(--good)">' + l("aChain") + ' (21 aa)</text>' +
      '<rect x="355" y="182" width="140" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>' +
      '<text x="425" y="196" font-size="9.5" font-weight="bold" text-anchor="middle" fill="var(--accent-ink)">' + l("bChain") + ' (30 aa)</text>' +
      '<line x1="390" y1="150" x2="390" y2="182" stroke="var(--theme-d)" stroke-width="2.2"/>' +
      '<text x="394" y="170" font-size="9" font-weight="bold" fill="var(--theme-d)">S–S</text>' +
      '<line x1="452" y1="150" x2="452" y2="182" stroke="var(--theme-d)" stroke-width="2.2"/>' +
      '<text x="456" y="170" font-size="9" font-weight="bold" fill="var(--theme-d)">S–S</text>' +
      '</svg><figcaption>' + l("cap") + '</figcaption></figure>';
  }

  /* Clean 4-row standard mRNA codon table builder */
  function buildCodonTable(lang) {
    var T = {
      h1: { en: "1st base (5′)", ja: "第1塩基 (5′)", zh: "第1鹼基 (5′)" },
      h2: { en: "2nd base", ja: "第2塩基", zh: "第2鹼基" },
      h3: { en: "3rd base (3′)", ja: "第3塩基 (3′)", zh: "第3鹼基 (3′)" },
      start: { en: "Start", ja: "開始", zh: "起始" },
      stop: { en: "STOP", ja: "終止", zh: "終止" }
    };
    var l = function (k) { return T[k][lang] || T[k].en; };
    return '<table>' +
      '<tr><th>' + l("h1") + '</th><th>U (' + l("h2") + ')</th><th>C (' + l("h2") + ')</th><th>A (' + l("h2") + ')</th><th>G (' + l("h2") + ')</th><th>' + l("h3") + '</th></tr>' +
      '<tr><th>U</th>' +
      '<td><code>UUU</code> Phe<br><code>UUC</code> Phe<br><code>UUA</code> Leu<br><code>UUG</code> Leu</td>' +
      '<td><code>UCU</code> Ser<br><code>UCC</code> Ser<br><code>UCA</code> Ser<br><code>UCG</code> Ser</td>' +
      '<td><code>UAU</code> Tyr<br><code>UAC</code> Tyr<br><strong><code>UAA</code> ' + l("stop") + '</strong><br><strong><code>UAG</code> ' + l("stop") + '</strong></td>' +
      '<td><code>UGU</code> Cys<br><code>UGC</code> Cys<br><strong><code>UGA</code> ' + l("stop") + '</strong><br><code>UGG</code> Trp</td>' +
      '<th>U<br>C<br>A<br>G</th></tr>' +
      '<tr><th>C</th>' +
      '<td><code>CUU</code> Leu<br><code>CUC</code> Leu<br><code>CUA</code> Leu<br><code>CUG</code> Leu</td>' +
      '<td><code>CCU</code> Pro<br><code>CCC</code> Pro<br><code>CCA</code> Pro<br><code>CCG</code> Pro</td>' +
      '<td><code>CAU</code> His<br><code>CAC</code> His<br><code>CAA</code> Gln<br><code>CAG</code> Gln</td>' +
      '<td><code>CGU</code> Arg<br><code>CGC</code> Arg<br><code>CGA</code> Arg<br><code>CGG</code> Arg</td>' +
      '<th>U<br>C<br>A<br>G</th></tr>' +
      '<tr><th>A</th>' +
      '<td><code>AUU</code> Ile<br><code>AUC</code> Ile<br><code>AUA</code> Ile<br><strong><code>AUG</code> Met (' + l("start") + ')</strong></td>' +
      '<td><code>ACU</code> Thr<br><code>ACC</code> Thr<br><code>ACA</code> Thr<br><code>ACG</code> Thr</td>' +
      '<td><code>AAU</code> Asn<br><code>AAC</code> Asn<br><code>AAA</code> Lys<br><code>AAG</code> Lys</td>' +
      '<td><code>AGU</code> Ser<br><code>AGC</code> Ser<br><code>AGA</code> Arg<br><code>AGG</code> Arg</td>' +
      '<th>U<br>C<br>A<br>G</th></tr>' +
      '<tr><th>G</th>' +
      '<td><code>GUU</code> Val<br><code>GUC</code> Val<br><code>GUA</code> Val<br><code>GUG</code> Val</td>' +
      '<td><code>GCU</code> Ala<br><code>GCC</code> Ala<br><code>GCA</code> Ala<br><code>GCG</code> Ala</td>' +
      '<td><code>GAU</code> Asp<br><code>GAC</code> Asp<br><code>GAA</code> Glu<br><code>GAG</code> Glu</td>' +
      '<td><code>GGU</code> Gly<br><code>GGC</code> Gly<br><code>GGA</code> Gly<br><code>GGG</code> Gly</td>' +
      '<th>U<br>C<br>A<br>G</th></tr>' +
      '</table>';
  }

  IB.registerTopic({
    id: "D1.2",
    slug: "d1-2",
    theme: "D",
    level: 1,
    ahlOnly: false,
    title: L("Protein synthesis", "タンパク質合成", "蛋白質合成"),
    guidingQuestions: [
      L(
        "How does a cell produce a sequence of amino acids from a sequence of DNA bases?",
        "細胞はどのようにして DNA の塩基配列からアミノ酸配列をつくり出すか。",
        "細胞如何從 DNA 鹼基序列產生氨基酸序列？"
      ),
      L(
        "How is the reliability of protein synthesis ensured?",
        "タンパク質合成の正確さ（信頼性）はどのように保証されているか。",
        "蛋白質合成的準確性與可靠性是如何確保的？"
      )
    ],
    summary: L(
      "Cells turn DNA instructions into functional proteins in two stages: transcription copies one template strand of a gene into complementary mRNA without damaging the DNA, and translation decodes mRNA triplets on ribosomes using tRNA anticodons and the universal genetic code — a process illustrated dramatically when a single base change causes sickle cell anaemia. At HL, you investigate 5′→3′ directionality on ribose, promoters and transcription factors, five roles of non-coding DNA, eukaryotic splicing and alternative splicing, translation initiation, preproinsulin processing into insulin, and amino acid recycling by proteasomes.",
      "細胞は DNA の指示を2段階で機能的なタンパク質に変換します。転写 (transcription) は DNA を傷つけずに遺伝子の鋳型鎖から相補的 mRNA を合成し、翻訳 (translation) はリボソーム上で tRNA のアンチコドンと普遍的な遺伝暗号を用いて mRNA のコドンをポリペプチドへと解読します（1塩基置換による鎌状赤血球症がその具体例です）。HL では、リボース上の 5′→3′ 方向性、プロモーターと転写因子、非コード DNA の5つの機能、真核生物の mRNA スプライシングと選択的スプライシング、翻訳開始、プレプロインスリンからインスリンへの成熟、およびプロテアソームによるアミノ酸のリサイクルを学びます。",
      "細胞透過兩個階段把 DNA 指令轉化為功能性蛋白質：轉錄 (transcription) 在不損傷 DNA 下把基因的模板鏈抄寫成互補 mRNA，翻譯 (translation) 則在核糖體上利用 tRNA 反密碼子及通用遺傳密碼將 mRNA 三聯體解碼成多肽鏈（單一鹼基突變導致鐮狀細胞貧血正是經典例子）。HL 進一步涵蓋核糖上的 5′→3′ 方向性、啟動子與轉錄因子、非編碼 DNA 的五大功能、真核生物剪接與選擇性剪接、翻譯起始、前胰島素原加工成胰島素，以及蛋白酶體回收氨基酸的機制。"
    ),

    sections: [
      {
        ref: "D1.2.1–2",
        ahl: false,
        heading: L(
          "Transcription: sense vs antisense strands and RNA polymerase",
          "転写：センス鎖・アンチセンス鎖と RNA ポリメラーゼ",
          "轉錄：有義鏈與反義鏈及 RNA 聚合酶"
        ),
        body: L(
          "<p><span class=\"term\">Transcription</span> is the synthesis of single-stranded RNA using a DNA gene sequence as a template. Inside the nucleus (in eukaryotes) or nucleoid (in prokaryotes), the enzyme <span class=\"term\">RNA polymerase</span> binds to the gene, unwinds a short region of the DNA double helix, and links free RNA nucleotides by covalent condensation into an RNA strand.</p>" +
          "<p>Complementary base pairing via hydrogen bonds determines every RNA base inserted:</p>" +
          "<ul>" +
          "<li>DNA <strong>A</strong> pairs with <strong>U</strong> (uracil) in RNA;</li>" +
          "<li>DNA <strong>T</strong> pairs with <strong>A</strong>;</li>" +
          "<li>DNA <strong>C</strong> pairs with <strong>G</strong>, and DNA <strong>G</strong> pairs with <strong>C</strong>.</li>" +
          "</ul>" +
          "<p>Only <strong>one</strong> of the two DNA strands at a given gene locus is transcribed:</p>" +
          "<table>" +
          "<tr><th>DNA strand</th><th>Alternative name</th><th>Transcribed by RNA polymerase?</th><th>Relationship to mRNA sequence</th></tr>" +
          "<tr><td><strong>Antisense strand</strong></td><td>Template strand</td><td><strong>Yes</strong> — RNA polymerase reads its bases.</td><td><strong>Complementary</strong> to the mRNA (T→A, A→U, C→G, G→C).</td></tr>" +
          "<tr><td><strong>Sense strand</strong></td><td>Coding strand</td><td><strong>No</strong> — stays unpaired during transcription.</td><td><strong>Identical</strong> to the mRNA sequence in the same direction, except <strong>T replaces U</strong>.</td></tr>" +
          "</table>",
          "<p><span class=\"term\">転写 (transcription)</span> は、DNA の遺伝子配列を鋳型として一本鎖の RNA を合成する過程です。真核生物の核（原核生物では核様体）の中で、<span class=\"term\">RNAポリメラーゼ (RNA polymerase)</span> が遺伝子に結合して二重らせんを局所的にほどき、遊離 RNA ヌクレオチドを縮合反応で連結して一本鎖 RNA をつくります。</p>" +
          "<p>挿入される RNA 塩基は水素結合による相補的塩基対合で決まります。</p>" +
          "<ul>" +
          "<li>DNA の <strong>A</strong> には RNA の <strong>U (ウラシル)</strong> が対合；</li>" +
          "<li>DNA の <strong>T</strong> には <strong>A</strong> が対合；</li>" +
          "<li>DNA の <strong>C</strong> には <strong>G</strong>、DNA の <strong>G</strong> には <strong>C</strong> が対合。</li>" +
          "</ul>" +
          "<p>ある遺伝子で転写されるのは2本の DNA 鎖のうち<strong>片方だけ</strong>です。</p>" +
          "<table>" +
          "<tr><th>DNA 鎖</th><th>別名</th><th>RNA ポリメラーゼに転写されるか</th><th>mRNA 配列との関係</th></tr>" +
          "<tr><td><strong>アンチセンス鎖 (antisense strand)</strong></td><td>鋳型鎖 (template strand)</td><td><strong>はい</strong> — RNA ポリメラーゼが塩基を読み取る。</td><td>mRNA と<strong>相補的</strong> (T→A, A→U, C→G, G→C)。</td></tr>" +
          "<tr><td><strong>センス鎖 (sense strand)</strong></td><td>コード鎖 (coding strand)</td><td><strong>いいえ</strong> — 転写中は対合せず待機する。</td><td>U の代わりに <strong>T</strong> が入る点を除き、同じ向きで mRNA と<strong>同じ配列</strong>。</td></tr>" +
          "</table>",
          "<p><span class=\"term\">轉錄 (transcription)</span> 是利用 DNA 基因序列作為模板合成單鏈 RNA 的過程。在真核細胞的細胞核（或原核細胞的擬核區）中，<span class=\"term\">RNA 聚合酶 (RNA polymerase)</span> 結合到基因上，局部解開 DNA 雙螺旋，並透過縮合反應把游離 RNA 核苷酸連成單鏈 RNA。</p>" +
          "<p>透過氫鍵進行的互補鹼基配對決定了每個加入的 RNA 鹼基：</p>" +
          "<ul>" +
          "<li>DNA 的 <strong>A</strong> 與 RNA 的 <strong>U（尿嘧啶）</strong>配對；</li>" +
          "<li>DNA 的 <strong>T</strong> 與 <strong>A</strong> 配對；</li>" +
          "<li>DNA 的 <strong>C</strong> 與 <strong>G</strong> 配對，DNA 的 <strong>G</strong> 與 <strong>C</strong> 配對。</li>" +
          "</ul>" +
          "<p>在特定基因位置上，兩條 DNA 鏈中只有<strong>其中一條</strong>會被轉錄：</p>" +
          "<table>" +
          "<tr><th>DNA 鏈</th><th>別稱</th><th>是否被 RNA 聚合酶轉錄？</th><th>與 mRNA 序列的關係</th></tr>" +
          "<tr><td><strong>反義鏈 (antisense strand)</strong></td><td>模板鏈 (template strand)</td><td><strong>是</strong> — RNA 聚合酶讀取其鹼基。</td><td>與 mRNA <strong>互補</strong> (T→A, A→U, C→G, G→C)。</td></tr>" +
          "<tr><td><strong>有義鏈 (sense strand)</strong></td><td>編碼鏈 (coding strand)</td><td><strong>否</strong> — 轉錄時不作模板。</td><td>除將 U 換成 <strong>T</strong> 外，在同方向上與 mRNA 序列<strong>完全相同</strong>。</td></tr>" +
          "</table>"
        )
      },

      {
        ref: "D1.2.3–4",
        ahl: false,
        heading: L(
          "DNA template stability, gene expression and differentiation",
          "DNA鋳型の安定性と遺伝子発現・細胞分化",
          "DNA 模板穩定性、基因表現與細胞分化"
        ),
        body: L(
          "<p><strong>Why DNA templates remain intact (D1.2.3):</strong> RNA polymerase opens only a short transcription bubble (~10–20 base pairs) at a time. As the enzyme moves forward, the newly made RNA peels away and hydrogen bonds immediately re-form between the two original DNA strands, restoring the stable double helix completely unchanged. Because DNA is never consumed or permanently altered during transcription, the same gene can be transcribed thousands of times while preserving the original sequence across generations.</p>" +
          "<p><strong>Gene expression and cell differentiation (D1.2.4):</strong> almost every cell in a multicellular organism contains the entire genome, yet cells look and act very differently. Transcription is the first essential step of <span class=\"term\">gene expression</span>: each specialised cell type transcribes only the specific subset of genes needed for its role — for instance, pancreatic beta cells express the insulin gene, whereas red blood cell precursors express haemoglobin genes — driving <span class=\"term\">cell differentiation</span>.</p>",
          "<p><strong>DNA 鋳型が保たれる理由 (D1.2.3)：</strong>RNA ポリメラーゼが一度にほどくのは DNA 全体のわずかな領域（約 10〜20 塩基対）だけです。酵素が前進すると新しくできた RNA はすぐ離れ、元の DNA の2本の鎖は再び水素結合をつくって元の二重らせんに戻ります。転写で DNA が消費されたり改変されたりしないため、同じ遺伝子を何千回も転写しても元の配列が世代を超えて守られます。</p>" +
          "<p><strong>遺伝子発現と細胞分化 (D1.2.4)：</strong>多細胞生物のほぼすべての体細胞は同じ全ゲノムをもちますが、細胞ごとに形や働きは大きく異なります。転写は <span class=\"term\">遺伝子発現 (gene expression)</span> に必須の最初の段階であり、各細胞は自分の機能に必要な一部の遺伝子セットだけを転写して特定の mRNA とタンパク質をつくることで <span class=\"term\">細胞分化 (cell differentiation)</span> を遂げます（例：膵臓のβ細胞はインスリン遺伝子、赤血球前駆細胞はヘモグロビン遺伝子を発現）。</p>",
          "<p><strong>為何 DNA 模板能保持穩定 (D1.2.3)：</strong>RNA 聚合酶每次只局部解開極短一段 DNA（約 10–20 個鹼基對）。當酶向前移動時，新合成的 RNA 脫離，兩條原有 DNA 鏈隨即重新形成氫鍵並恢復完整的雙螺旋。由於 DNA 在轉錄過程中不會被消耗或永久改變，同一基因可重複轉錄數千次，同時把完整序列代代相傳。</p>" +
          "<p><strong>基因表現與細胞分化 (D1.2.4)：</strong>多細胞生物幾乎每個體細胞都擁有相同的全套基因組，但不同細胞的形態與功能卻截然不同。轉錄是<span class=\"term\">基因表現 (gene expression)</span> 不可或缺的第一步：每種特化細胞只轉錄其功能所需的一部分基因（例如胰臟 β 細胞表現胰島素基因，紅血球前體表現血紅蛋白基因），產生特定 mRNA 與蛋白質，從而推動<span class=\"term\">細胞分化 (cell differentiation)</span>。</p>"
        )
      },

      {
        ref: "D1.2.5–7",
        ahl: false,
        heading: L(
          "Translation: mRNA, ribosomes and tRNA",
          "翻訳：mRNA・リボソーム・tRNAの役割",
          "翻譯：mRNA、核糖體與 tRNA 的角色"
        ),
        body: L(
          "<p><span class=\"term\">Translation</span> is the synthesis of polypeptides from an mRNA template, occurring on ribosomes free in the cytoplasm (for intracellular proteins) or bound to the rough endoplasmic reticulum (for secreted or membrane proteins).</p>" +
          "<ul>" +
          "<li><strong>mRNA (messenger RNA):</strong> single-stranded RNA carrying the base sequence copied from a gene, read in three-base units called <span class=\"term\">codons</span>.</li>" +
          "<li><strong>Ribosome:</strong> molecular machine made of rRNA and proteins with two subunits: a <strong>small subunit</strong> that binds and threads the mRNA, and a <strong>large subunit</strong> containing three tRNA binding pockets (<strong>E</strong> exit, <strong>P</strong> peptidyl, <strong>A</strong> aminoacyl sites) plus catalytic peptidyl-transferase activity to form peptide bonds.</li>" +
          "<li><strong>tRNA (transfer RNA):</strong> folded single-stranded RNA adapter carrying a specific <strong>amino acid</strong> at one end and a complementary three-base <span class=\"term\">anticodon</span> at the other.</li>" +
          "</ul>" +
          "<p><strong>Ensuring accuracy (D1.2.7):</strong> each tRNA enters the ribosome and forms <strong>hydrogen bonds between its 3-base anticodon and the complementary 3-base codon on mRNA</strong>. Only a tRNA whose anticodon matches the exposed mRNA codon stays bound long enough for its amino acid to be added, ensuring the correct primary amino acid sequence.</p>" +
          ribosomeSvg("en"),
          "<p><span class=\"term\">翻訳 (translation)</span> は、mRNA を鋳型としてポリペプチドを合成する過程で、細胞質基質中の遊離リボソーム（細胞内タンパク質用）または粗面小胞体上のリボソーム（分泌・膜タンパク質用）で行われます。</p>" +
          "<ul>" +
          "<li><strong>mRNA (伝令 RNA)：</strong>遺伝子から写し取られた塩基配列を運ぶ一本鎖 RNA で、3塩基ずつの単位である <span class=\"term\">コドン (codon)</span> として読まれます。</li>" +
          "<li><strong>リボソーム (ribosome)：</strong>rRNA とタンパク質からなる複合体で、mRNA を挟み込む<strong>小サブユニット</strong>と、3つの tRNA 結合部位（<strong>E</strong> 排出・<strong>P</strong> ペプチジル・<strong>A</strong> アミノアシル部位）およびペプチド結合を形成する触媒部位をもつ<strong>大サブユニット</strong>からなります。</li>" +
          "<li><strong>tRNA (転移 RNA)：</strong>特定の<strong>アミノ酸</strong>を結合する部位と、反対側の3塩基配列である <span class=\"term\">アンチコドン (anticodon)</span> をもつアダプター分子です。</li>" +
          "</ul>" +
          "<p><strong>正確さの保証 (D1.2.7)：</strong>リボソーム内で、<strong>tRNA のアンチコドンと mRNA のコドンが水素結合による相補的塩基対合</strong>を行います。露出したコドンに相補的なアンチコドンをもつ tRNA だけが安定に結合するため、アミノ酸が正しい順序で連結されます。</p>" +
          ribosomeSvg("ja"),
          "<p><span class=\"term\">翻譯 (translation)</span> 是以 mRNA 為模板合成多肽鏈的過程，在細胞質中的游離核糖體（製造胞內蛋白）或附於粗面內質網的核糖體（製造分泌或膜蛋白）上進行。</p>" +
          "<ul>" +
          "<li><strong>mRNA（信使 RNA）：</strong>攜帶從基因抄寫出來的單鏈鹼基序列，以每三個鹼基為一組的<span class=\"term\">密碼子 (codon)</span> 形式被讀取。</li>" +
          "<li><strong>核糖體 (ribosome)：</strong>由 rRNA 和蛋白質構成，包括結合 mRNA 的<strong>小亞基</strong>，以及帶有三個 tRNA 結合位點（<strong>E</strong> 出口位、<strong>P</strong> 肽醯位、<strong>A</strong> 氨醯位）和催化形成肽鍵活性部位的<strong>大亞基</strong>。</li>" +
          "<li><strong>tRNA（轉運 RNA）：</strong>摺疊的單鏈適配分子，一端攜帶特定<strong>氨基酸</strong>，另一端帶有三個鹼基組成的<span class=\"term\">反密碼子 (anticodon)</span>。</li>" +
          "</ul>" +
          "<p><strong>確保準確性 (D1.2.7)：</strong>進入核糖體的 tRNA 透過其<strong>反密碼子與 mRNA 密碼子之間形成互補氫鍵</strong>來配對。只有反密碼子與當前密碼子互補的 tRNA 才能穩定結合，確保把正確的氨基酸接上成長中的多肽鏈。</p>" +
          ribosomeSvg("zh")
        )
      },

      {
        ref: "D1.2.8–10",
        ahl: false,
        heading: L(
          "The genetic code, mRNA codon table and ribosome translocation",
          "遺伝暗号・mRNA コドン表・リボソームの段階的移動",
          "遺傳密碼、mRNA 密碼子表與核糖體逐步移動"
        ),
        widget: "protein-synthesis",
        widgetOptions: { tab: 0 },
        body: L(
          "<p><strong>Features of the genetic code (D1.2.8):</strong></p>" +
          "<ul>" +
          "<li><strong>Triplet code (4<sup>3</sup> = 64):</strong> with 4 RNA bases and 20 standard amino acids, 1-base words give only 4 combinations and 2-base words give 4<sup>2</sup> = 16 (still too few), so at least 3 bases per codon are needed: <strong>4<sup>3</sup> = 64 codons</strong> (61 specifying amino acids + 3 stop codons).</li>" +
          "<li><strong>Degenerate:</strong> because 61 sense codons code for 20 amino acids, most amino acids are specified by more than one codon (e.g. GGU, GGC, GGA, GGG all specify glycine), buffering many base mutations.</li>" +
          "<li><strong>Universal (nearly universal):</strong> the same codons encode the same amino acids in almost all organisms from bacteria to humans, providing strong evidence of a single common ancestor and enabling human genes (e.g. insulin) to be expressed in bacteria.</li>" +
          "<li><strong>Non-overlapping:</strong> codons are read consecutively three bases at a time without sharing bases between adjacent codons.</li>" +
          "</ul>" +
          "<p><strong>mRNA codon reference table (D1.2.9):</strong></p>" +
          buildCodonTable("en") +
          "<p><strong>Worked example using the table:</strong></p>" +
          "<ul>" +
          "<li>Given DNA antisense (template) strand: <code>3′-TAC CCA CGG AAG ATT-5′</code></li>" +
          "<li>Complementary mRNA: <code>5′-AUG GGU GCC UUC UAA-3′</code> (same as DNA sense strand <code>5′-ATG GGT GCC TTC TAA-3′</code> with U replacing T)</li>" +
          "<li>Decode each mRNA codon in the table: <code>AUG</code> (<strong>Met</strong>, Start) – <code>GGU</code> (<strong>Gly</strong>) – <code>GCC</code> (<strong>Ala</strong>) – <code>UUC</code> (<strong>Phe</strong>) – <code>UAA</code> (<strong>STOP</strong>) → polypeptide <strong>Met–Gly–Ala–Phe</strong> (4 amino acids).</li>" +
          "</ul>" +
          "<p><strong>Stepwise elongation and translocation (D1.2.10):</strong></p>" +
          "<ol>" +
          "<li>With the growing chain attached to the tRNA in the <strong>P site</strong>, the next aminoacyl-tRNA binds its complementary codon at the open <strong>A site</strong> via hydrogen bonds.</li>" +
          "<li>The ribosome catalyses a <strong>peptide bond</strong> transferring the growing polypeptide from the P-site tRNA onto the amino acid in the A site.</li>" +
          "<li>The ribosome <strong>translocates</strong> by exactly one codon (3 bases) along the mRNA: the empty P-site tRNA moves to the <strong>E site</strong> and exits, while the peptidyl-tRNA shifts from A to <strong>P</strong>, opening the A site for the next codon.</li>" +
          "<li>This cycle repeats until a <strong>stop codon (UAA, UAG, or UGA)</strong> enters the A site, releasing the completed polypeptide.</li>" +
          "</ol>" +
          "<p>Practise transcription, codon–anticodon matching and stepwise translation interactively below.</p>",
          "<p><strong>遺伝暗号の特徴 (D1.2.8)：</strong></p>" +
          "<ul>" +
          "<li><strong>トリプレット暗号 (4<sup>3</sup> = 64)：</strong>4種類の塩基で 20 種類のアミノ酸を指定するには、1塩基では 4 通り、2塩基でも 4<sup>2</sup> = 16 通りで不足するため、3塩基の組（<strong>4<sup>3</sup> = 64 通りのコドン</strong>：アミノ酸指定 61 種 + 終止コドン 3 種）が必要です。</li>" +
          "<li><strong>縮重 (degenerate)：</strong>61 通りのコドンが 20 種類のアミノ酸をコードするため、ほとんどのアミノ酸に複数のコドンが割り当てられており、一部の塩基変異の影響を和らげます。</li>" +
          "<li><strong>普遍的 (ほぼ普遍的, universal)：</strong>細菌から植物・ヒトまでほぼすべての生物が同じコドン表を使います。これは共通祖先の強力な証拠であり、ヒトの遺伝子（インスリンなど）を細菌で発現させることも可能にします。</li>" +
          "<li><strong>重複しない (non-overlapping)：</strong>mRNA は塩基を共有せず 3塩基ずつ順に読み取られます。</li>" +
          "</ul>" +
          "<p><strong>mRNA コドン表 (D1.2.9)：</strong></p>" +
          buildCodonTable("ja") +
          "<p><strong>コドン表を用いた計算例：</strong></p>" +
          "<ul>" +
          "<li>DNA アンチセンス鎖 (鋳型鎖)：<code>3′-TAC CCA CGG AAG ATT-5′</code></li>" +
          "<li>相補的な mRNA：<code>5′-AUG GGU GCC UUC UAA-3′</code>（DNA センス鎖 <code>5′-ATG GGT GCC TTC TAA-3′</code> の T を U にしたものと同じ）</li>" +
          "<li>表で各 mRNA コドンを解読すると、<code>AUG</code> (<strong>Met</strong>, 開始) – <code>GGU</code> (<strong>Gly</strong>) – <code>GCC</code> (<strong>Ala</strong>) – <code>UUC</code> (<strong>Phe</strong>) – <code>UAA</code> (<strong>終止</strong>) → ポリペプチド <strong>Met–Gly–Ala–Phe</strong>（アミノ酸 4 個）が得られます。</li>" +
          "</ul>" +
          "<p><strong>リボソームの段階的移動とペプチド伸長 (D1.2.10)：</strong></p>" +
          "<ol>" +
          "<li><strong>P 部位</strong>の tRNA にポリペプチド鎖がついた状態で、次のアミノアシル tRNA が開いた <strong>A 部位</strong>のコドンに水素結合で結合する。</li>" +
          "<li>リボソームが<strong>ペプチド結合</strong>を触媒し、P 部位の鎖を A 部位の tRNA 上のアミノ酸へ受け渡す。</li>" +
          "<li>リボソームが mRNA に沿って 1 コドン分（3塩基）移動（転座, translocation）し、空になった P 部位の tRNA は <strong>E 部位</strong>から離脱、A 部位の tRNA は P 部位へ移り、空いた A 部位で次のコドンを待つ。</li>" +
          "<li>A 部位に<strong>終止コドン (UAA, UAG, UGA)</strong> が入るまで繰り返し、完成したポリペプチドが遊離する。</li>" +
          "</ol>" +
          "<p>下のインタラクティブで転写・コドン解読・翻訳ステップを試してみましょう。</p>",
          "<p><strong>遺傳密碼的特徵 (D1.2.8)：</strong></p>" +
          "<ul>" +
          "<li><strong>三聯體密碼 (4<sup>3</sup> = 64)：</strong>只有 4 種鹼基卻要編碼 20 種氨基酸；1 鹼基只有 4 種組合，2 鹼基只有 4<sup>2</sup> = 16 種組合，均不足夠，故至少需 3 個鹼基組成密碼子：<strong>4<sup>3</sup> = 64 個密碼子</strong>（61 個編碼氨基酸 + 3 個終止密碼子）。</li>" +
          "<li><strong>簡併性 (degenerate)：</strong>61 個有義密碼子對應 20 種氨基酸，因此大多數氨基酸由多個密碼子編碼（例如 GGU、GGC、GGA、GGG 都編碼甘氨酸），能緩衝部分鹼基突變的影響。</li>" +
          "<li><strong>通用性 / 近乎普遍 (universal)：</strong>從細菌到人類，幾乎所有生物都使用同一套密碼子對應表，是共同祖先的有力證據，亦使人類基因（如胰島素）可在細菌中表現。</li>" +
          "<li><strong>不重疊 (non-overlapping)：</strong>密碼子每三個鹼基順讀一次，相鄰密碼子不共用鹼基。</li>" +
          "</ul>" +
          "<p><strong>mRNA 密碼子參考表 (D1.2.9)：</strong></p>" +
          buildCodonTable("zh") +
          "<p><strong>查表翻譯例題：</strong></p>" +
          "<ul>" +
          "<li>已知 DNA 反義（模板）鏈：<code>3′-TAC CCA CGG AAG ATT-5′</code></li>" +
          "<li>互補 mRNA：<code>5′-AUG GGU GCC UUC UAA-3′</code>（與 DNA 有義鏈 <code>5′-ATG GGT GCC TTC TAA-3′</code> 同向，只是 T 換成 U）</li>" +
          "<li>查表解讀每個 mRNA 密碼子：<code>AUG</code> (<strong>Met</strong>，起始) – <code>GGU</code> (<strong>Gly</strong>) – <code>GCC</code> (<strong>Ala</strong>) – <code>UUC</code> (<strong>Phe</strong>) – <code>UAA</code> (<strong>終止</strong>) → 多肽序列為 <strong>Met–Gly–Ala–Phe</strong>（共 4 個氨基酸）。</li>" +
          "</ul>" +
          "<p><strong>核糖體逐步推進與延長 (D1.2.10)：</strong></p>" +
          "<ol>" +
          "<li>成長中的多肽鏈連在 <strong>P 位點</strong>的 tRNA 上時，下一個氨醯 tRNA 透過氫鍵結合到空出的 <strong>A 位點</strong>密碼子上。</li>" +
          "<li>核糖體催化形成<strong>肽鍵</strong>，把整條多肽鏈轉移到 A 位點 tRNA 所載的氨基酸上。</li>" +
          "<li>核糖體沿 mRNA 向前移動剛好一個密碼子（3 個鹼基）：空載的 tRNA 從 P 位點移至 <strong>E 位點</strong>並脫離，載有多肽的 tRNA 由 A 位點移入 <strong>P 位點</strong>，使 A 位點再次空出。</li>" +
          "<li>此循環重複直至 <strong>終止密碼子 (UAA、UAG 或 UGA)</strong> 進入 A 位點，多肽鏈隨即釋放。</li>" +
          "</ol>" +
          "<p>請在下方的互動工具練習轉錄、密碼子配對與核糖體逐步翻譯。</p>"
        ),
        deeper: L(
          "<p><strong>Worked 4-step decoding chain (avoiding the tRNA anticodon trap!).</strong> Suppose a question gives the <strong>DNA sense (coding) strand</strong> <code>5′-ATG GAA TGT TAG-3′</code>:</p>" +
          "<table>" +
          "<tr><th>Step / Molecule</th><th>Sequence (check polarity!)</th></tr>" +
          "<tr><td>DNA sense (coding) strand</td><td><code>5′-ATG GAA TGT TAG-3′</code></td></tr>" +
          "<tr><td>DNA antisense (template) strand</td><td><code>3′-TAC CTT ACA ATC-5′</code></td></tr>" +
          "<tr><td>mRNA codons (5′→3′)</td><td><code>5′-AUG GAA UGU UAG-3′</code></td></tr>" +
          "<tr><td>tRNA anticodons (3′→5′)</td><td><code>3′-UAC-5′</code> · <code>3′-CUU-5′</code> · <code>3′-ACA-5′</code> · (none for stop)</td></tr>" +
          "<tr><td>Amino acid sequence</td><td><strong>Met – Glu – Cys</strong> (<code>UAG</code> = STOP)</td></tr>" +
          "</table>" +
          "<p><strong>Critical exam rule:</strong> ALWAYS look up the <strong>mRNA codon</strong> (never the tRNA anticodon and never the DNA antisense triplet) in an mRNA codon table! Notice that <code>UAC</code> in the codon table means Tyr, NOT Met — <code>UAC</code> is the tRNA anticodon complementary to the <code>AUG</code> start codon (Met).</p>",
          "<p><strong>4段階の解読練習（tRNA アンチコドンの罠を避ける！）。</strong>DNA の<strong>センス鎖（コード鎖）</strong>が <code>5′-ATG GAA TGT TAG-3′</code> として与えられた場合：</p>" +
          "<table>" +
          "<tr><th>段階 / 分子</th><th>配列（向きを確認！）</th></tr>" +
          "<tr><td>DNA センス鎖（コード鎖）</td><td><code>5′-ATG GAA TGT TAG-3′</code></td></tr>" +
          "<tr><td>DNA アンチセンス鎖（鋳型鎖）</td><td><code>3′-TAC CTT ACA ATC-5′</code></td></tr>" +
          "<tr><td>mRNA コドン (5′→3′)</td><td><code>5′-AUG GAA UGU UAG-3′</code></td></tr>" +
          "<tr><td>tRNA アンチコドン (3′→5′)</td><td><code>3′-UAC-5′</code> · <code>3′-CUU-5′</code> · <code>3′-ACA-5′</code> · （終止コドンにはなし）</td></tr>" +
          "<tr><td>アミノ酸配列</td><td><strong>Met – Glu – Cys</strong>（<code>UAG</code> = 終止）</td></tr>" +
          "</table>" +
          "<p><strong>試験の鉄則：</strong>mRNA コドン表で引くのは必ず <strong>mRNA コドン</strong>であり、tRNA アンチコドンや DNA 鋳型鎖ではありません。コドン表の <code>UAC</code> は Tyr を指しますが、<code>AUG</code> 開始コドンに対合するアンチコドン <code>UAC</code> が運ぶのは Met です。</p>",
          "<p><strong>四步解碼練習（避開直接用 tRNA 反密碼子查表的陷阱！）。</strong>設題目給出 <strong>DNA 有義（編碼）鏈</strong> <code>5′-ATG GAA TGT TAG-3′</code>：</p>" +
          "<table>" +
          "<tr><th>步驟／分子</th><th>序列（核對方向！）</th></tr>" +
          "<tr><td>DNA 有義（編碼）鏈</td><td><code>5′-ATG GAA TGT TAG-3′</code></td></tr>" +
          "<tr><td>DNA 反義（模板）鏈</td><td><code>3′-TAC CTT ACA ATC-5′</code></td></tr>" +
          "<tr><td>mRNA 密碼子 (5′→3′)</td><td><code>5′-AUG GAA UGU UAG-3′</code></td></tr>" +
          "<tr><td>tRNA 反密碼子 (3′→5′)</td><td><code>3′-UAC-5′</code> · <code>3′-CUU-5′</code> · <code>3′-ACA-5′</code> · （終止密碼子無 tRNA）</td></tr>" +
          "<tr><td>氨基酸序列</td><td><strong>Met – Glu – Cys</strong>（<code>UAG</code> = 終止）</td></tr>" +
          "</table>" +
          "<p><strong>考試黃金法則：</strong>查閱 mRNA 密碼子表時必須用 <strong>mRNA 密碼子</strong>，切勿直接用 tRNA 反密碼子或 DNA 模板鏈去查表！表中的 <code>UAC</code> 代表酪氨酸 Tyr，但配對起始密碼子 <code>AUG</code> 的反密碼子 <code>UAC</code> 攜帶的是甲硫氨酸 Met。</p>"
        )
      },

      {
        ref: "D1.2.11",
        ahl: false,
        heading: L(
          "How a single mutation alters protein structure: sickle cell anaemia",
          "1塩基変異によるタンパク質構造の変化：鎌状赤血球症",
          "單一突變如何改變蛋白質結構：鐮狀細胞貧血"
        ),
        body: L(
          "<p>A single base change in DNA can alter an mRNA codon, swap one amino acid R-group, and drastically change a protein's 3-D folding and function. The required IB example is <span class=\"term\">sickle cell anaemia</span>, caused by a point mutation in the gene for the β-globin polypeptide of haemoglobin (Hb<sup>A</sup> → Hb<sup>S</sup>):</p>" +
          "<table>" +
          "<tr><th>Level</th><th>Normal allele (Hb<sup>A</sup>)</th><th>Sickle allele (Hb<sup>S</sup>)</th></tr>" +
          "<tr><td>DNA sense (coding) strand</td><td><code>GAG</code></td><td><code>GTG</code> (A → T substitution)</td></tr>" +
          "<tr><td>DNA antisense (template) strand</td><td><code>CTC</code></td><td><code>CAC</code> (T → A substitution)</td></tr>" +
          "<tr><td>mRNA codon (6th codon)</td><td><code>GAG</code></td><td><code>GUG</code></td></tr>" +
          "<tr><td>6th amino acid of β-globin</td><td><strong>Glutamic acid (Glu)</strong></td><td><strong>Valine (Val)</strong></td></tr>" +
          "<tr><td>R-group chemical property</td><td><strong>Polar, negatively charged</strong> (hydrophilic; stays stably exposed to aqueous cytoplasm)</td><td><strong>Non-polar, hydrophobic</strong> (creates a sticky hydrophobic patch on the protein surface)</td></tr>" +
          "</table>" +
          "<p><strong>Consequences at low oxygen concentration:</strong> when Hb<sup>S</sup> releases O<sub>2</sub> in respiring tissues, its conformational change exposes the hydrophobic valine patch. Deoxyhaemoglobin tetramers stick to one another via hydrophobic interactions, polymerising into <strong>rigid insoluble fibres</strong> that distort flexible biconcave red blood cells into rigid <strong>sickle shapes</strong>. Sickled cells block narrow capillaries (reducing tissue oxygen delivery and causing pain/organ damage) and break down prematurely, causing anaemia.</p>",
          "<p>DNA のたった 1 塩基の変異が mRNA コドンを変え、アミノ酸 R 基の性質を変化させてタンパク質の立体構造と機能を劇的に損なうことがあります。IB の必須例が、ヘモグロビン β鎖遺伝子の点突然変異によって起こる <span class=\"term\">鎌状赤血球症 (sickle cell anaemia)</span> (Hb<sup>A</sup> → Hb<sup>S</sup>) です。</p>" +
          "<table>" +
          "<tr><th>段階</th><th>正常対立遺伝子 (Hb<sup>A</sup>)</th><th>鎌状赤血球対立遺伝子 (Hb<sup>S</sup>)</th></tr>" +
          "<tr><td>DNA センス鎖 (コード鎖)</td><td><code>GAG</code></td><td><code>GTG</code> (A → T 置換)</td></tr>" +
          "<tr><td>DNA アンチセンス鎖 (鋳型鎖)</td><td><code>CTC</code></td><td><code>CAC</code> (T → A 置換)</td></tr>" +
          "<tr><td>mRNA コドン (6番目)</td><td><code>GAG</code></td><td><code>GUG</code></td></tr>" +
          "<tr><td>βグロビン鎖の 6番目のアミノ酸</td><td><strong>グルタミン酸 (Glu)</strong></td><td><strong>バリン (Val)</strong></td></tr>" +
          "<tr><td>R 基の化学的性質</td><td><strong>極性・負電荷</strong>（親水性で、水性の細胞質に安定して面する）</td><td><strong>無極性・疎水性</strong>（分子表面に疎水性の「粘着斑」を生じる）</td></tr>" +
          "</table>" +
          "<p><strong>低酸素状態での影響：</strong>Hb<sup>S</sup> が組織で O<sub>2</sub> を放出すると、立体構造の変化により表面の疎水性バリン部分が露出し、デオキシヘモグロビン同士が疎水性相互作用でくっついて<strong>硬く不溶性の繊維</strong>を形成します。これにより赤血球が柔軟な円盤形から硬い<strong>鎌状</strong>に変形し、毛細血管を詰まらせて組織への酸素供給を妨げるとともに、早期に破壊されて貧血を引き起こします。</p>",
          "<p>DNA 中僅一個鹼基的改變便能更改 mRNA 密碼子，換走一個氨基酸 R 基，並劇烈改變蛋白質的三維摺疊與功能。IB 指定的必學例子是<span class=\"term\">鐮狀細胞貧血 (sickle cell anaemia)</span>，源於編碼血紅蛋白 β-珠蛋白鏈基因的點突變 (Hb<sup>A</sup> → Hb<sup>S</sup>)：</p>" +
          "<table>" +
          "<tr><th>層次</th><th>正常等位基因 (Hb<sup>A</sup>)</th><th>鐮狀等位基因 (Hb<sup>S</sup>)</th></tr>" +
          "<tr><td>DNA 有義（編碼）鏈</td><td><code>GAG</code></td><td><code>GTG</code>（A → T 置換）</td></tr>" +
          "<tr><td>DNA 反義（模板）鏈</td><td><code>CTC</code></td><td><code>CAC</code>（T → A 置換）</td></tr>" +
          "<tr><td>mRNA 密碼子（第 6 個）</td><td><code>GAG</code></td><td><code>GUG</code></td></tr>" +
          "<tr><td>β-珠蛋白第 6 個氨基酸</td><td><strong>谷氨酸 (Glu)</strong></td><td><strong>纈氨酸 (Val)</strong></td></tr>" +
          "<tr><td>R 基化學性質</td><td><strong>極性、帶負電荷</strong>（親水，可穩定暴露於水性細胞質）</td><td><strong>非極性、疏水</strong>（在蛋白質表面形成具黏附性的疏水斑塊）</td></tr>" +
          "</table>" +
          "<p><strong>低氧環境下的後果：</strong>當 Hb<sup>S</sup> 在呼吸組織釋出 O<sub>2</sub> 時，其構象變化使疏水的纈氨酸區域暴露在外。去氧血紅蛋白四聚體透過疏水相互作用互相黏合，聚合成<strong>堅硬而不溶的纖維</strong>，將原本柔韌的雙凹圓盤紅血球扭曲成僵硬的<strong>鐮刀狀</strong>。鐮狀紅血球會堵塞微血管（阻礙組織供氧並引起劇痛與器官損傷），且極易提早破裂而造成貧血。</p>"
        ),
        deeper: L(
          "<p><strong>Connecting D1.2 to B1.2 in a 5-mark Paper 2 answer on sickle cell anaemia:</strong></p>" +
          "<ol>" +
          "<li><strong>DNA mutation:</strong> single base substitution in β-globin gene (DNA coding <code>GAG → GTG</code>; template <code>CTC → CAC</code>).</li>" +
          "<li><strong>mRNA change:</strong> 6th mRNA codon changes from <code>GAG</code> to <code>GUG</code>.</li>" +
          "<li><strong>Amino acid change:</strong> 6th amino acid changes from polar/negatively charged <strong>glutamic acid</strong> to non-polar/hydrophobic <strong>valine</strong>.</li>" +
          "<li><strong>Molecular aggregation:</strong> under low O<sub>2</sub> concentration, exposed hydrophobic valine patches cause haemoglobin molecules to stick together into rigid fibres.</li>" +
          "<li><strong>Cellular & physiological effect:</strong> red blood cells distort into sickle shapes, blocking capillaries (impaired O<sub>2</sub> transport) and lysing early (anaemia).</li>" +
          "</ol>",
          "<p><strong>鎌状赤血球症に関する Paper 2 (5点) の解答構成（D1.2 と B1.2 の統合）：</strong></p>" +
          "<ol>" +
          "<li><strong>DNA 変異：</strong>βグロビン遺伝子の1塩基置換（コード鎖 <code>GAG → GTG</code>、鋳型鎖 <code>CTC → CAC</code>）。</li>" +
          "<li><strong>mRNA の変化：</strong>6番目のコドンが <code>GAG</code> から <code>GUG</code> に変わる。</li>" +
          "<li><strong>アミノ酸の変化：</strong>6番目のアミノ酸が極性・負電荷の<strong>グルタミン酸</strong>から無極性・疎水性の<strong>バリン</strong>に変わる。</li>" +
          "<li><strong>分子の凝集：</strong>低 O<sub>2</sub> 濃度下で露出した疎水性バリン領域により、ヘモグロビン分子同士が結合して硬い繊維をつくる。</li>" +
          "<li><strong>細胞・生理的影響：</strong>赤血球が鎌状に変形して毛細血管を塞ぎ（O<sub>2</sub> 運搬障害）、早期に破壊される（貧血）。</li>" +
          "</ol>",
          "<p><strong>連結 D1.2 與 B1.2 的鐮狀細胞貧血 Paper 2（5 分）答題架構：</strong></p>" +
          "<ol>" +
          "<li><strong>DNA 突變：</strong>β-珠蛋白基因單鹼基置換（編碼鏈 <code>GAG → GTG</code>；模板鏈 <code>CTC → CAC</code>）。</li>" +
          "<li><strong>mRNA 改變：</strong>第 6 個密碼子由 <code>GAG</code> 變為 <code>GUG</code>。</li>" +
          "<li><strong>氨基酸改變：</strong>第 6 個氨基酸由極性帶負電的<strong>谷氨酸</strong>替換為非極性疏水的<strong>纈氨酸</strong>。</li>" +
          "<li><strong>分子聚合：</strong>在低 O<sub>2</sub> 濃度下，暴露的疏水纈氨酸使血紅蛋白分子彼此黏合成僵硬纖維。</li>" +
          "<li><strong>細胞與生理影響：</strong>紅血球扭曲成鐮刀狀，阻塞微血管（損害 O<sub>2</sub> 運輸）並提早破裂（貧血）。</li>" +
          "</ol>"
        ),
        examTip: L(
          "Know the exact triplet switch for sickle cell anaemia: DNA coding GAG→GTG (template CTC→CAC), mRNA GAG→GUG, 6th amino acid glutamic acid (polar/charged) → valine (non-polar/hydrophobic), sticking together into fibres when O<sub>2</sub> is low.",
          "鎌状赤血球症の正確な配列変化を覚えましょう：DNAコード鎖 GAG→GTG（鋳型 CTC→CAC）、mRNA GAG→GUG、6番目のグルタミン酸（極性）→ バリン（無極性）、低酸素時に繊維状に凝集。",
          "牢記鐮狀細胞貧血的準確改變：DNA 編碼鏈 GAG→GTG（模板鏈 CTC→CAC）、mRNA GAG→GUG、第 6 個氨基酸谷氨酸（極性帶電）→ 纈氨酸（非極性疏水），在低氧下黏合成纖維。"
        )
      },

      {
        ref: "D1.2.12–13",
        ahl: true,
        heading: L(
          "Directionality (5′ → 3′) and initiation at the promoter (AHL)",
          "転写・翻訳の方向性 (5′ → 3′) とプロモーターでの開始 (AHL)",
          "方向性 (5′ → 3′) 與啟動子上的轉錄起始 (AHL)"
        ),
        body: L(
          "<p><strong>Directionality of transcription and translation (D1.2.12):</strong></p>" +
          "<ul>" +
          "<li><strong>Transcription (5′ → 3′):</strong> RNA polymerase reads the DNA antisense template strand in the <strong>3′ → 5′</strong> direction and synthesises the new RNA strand strictly in the <strong>5′ → 3′</strong> direction by attaching the <strong>5′ phosphate of an incoming free ribonucleotide</strong> to the <strong>free 3′ –OH on the ribose</strong> (note: <em>ribose</em>, NOT deoxyribose!) at the growing 3′ end of the RNA molecule.</li>" +
          "<li><strong>Translation (5′ → 3′):</strong> ribosomes bind near the 5′ end of mRNA and move along the mRNA in the <strong>5′ → 3′</strong> direction, synthesising the polypeptide from its amino (N) terminus to its carboxyl (C) terminus.</li>" +
          "</ul>" +
          "<p><strong>Initiation of transcription at the promoter (D1.2.13):</strong></p>" +
          "<ul>" +
          "<li>A <span class=\"term\">promoter</span> is a <strong>non-transcribed DNA base sequence located immediately upstream (5′ side) of a gene</strong> that marks where transcription should begin and which DNA strand serves as the template.</li>" +
          "<li>RNA polymerase does not locate genes effectively on its own in eukaryotes; proteins called <span class=\"term\">transcription factors</span> bind specifically to the promoter (and nearby enhancers/silencers).</li>" +
          "<li><strong>Activators</strong> help recruit and position RNA polymerase at the promoter to switch transcription on, whereas <strong>repressors</strong> bind regulatory sequences to block RNA polymerase binding and prevent transcription.</li>" +
          "</ul>",
          "<p><strong>転写と翻訳の方向性 (D1.2.12)：</strong></p>" +
          "<ul>" +
          "<li><strong>転写 (5′ → 3′)：</strong>RNA ポリメラーゼは DNA 鋳型鎖を <strong>3′ → 5′</strong> 方向に読み取り、伸長中の RNA 末端の <strong>リボース上の遊離 3′ –OH</strong>（デオキシリボースではない点に注意！）に<strong>入ってくる遊離リボヌクレオチドの 5′ リン酸</strong>を結合させるため、RNA は厳密に <strong>5′ → 3′</strong> 方向に合成される。</li>" +
          "<li><strong>翻訳 (5′ → 3′)：</strong>リボソームは mRNA の 5′ 末端付近に結合して <strong>5′ → 3′</strong> 方向に進み、ポリペプチドを N 末端から C 末端へと合成する。</li>" +
          "</ul>" +
          "<p><strong>プロモーターでの転写開始 (D1.2.13)：</strong></p>" +
          "<ul>" +
          "<li><span class=\"term\">プロモーター (promoter)</span> は<strong>遺伝子のすぐ上流（5′側）にある転写されない DNA 配列</strong>であり、転写の開始位置とどちらの鎖が鋳型かを指定する。</li>" +
          "<li>真核生物では RNA ポリメラーゼ単独では効率よく開始できず、<span class=\"term\">転写因子 (transcription factors)</span> と呼ばれるタンパク質がプロモーター（やエンハンサー／サイレンサー）に特異的に結合する。</li>" +
          "<li><strong>活性化因子 (activators)</strong> は RNA ポリメラーゼをプロモーターに呼び込んで転写を促進し、<strong>抑制因子 (repressors)</strong> は制御配列に結合して RNA ポリメラーゼの結合を妨げ、転写を止める。</li>" +
          "</ul>",
          "<p><strong>轉錄與翻譯的方向性 (D1.2.12)：</strong></p>" +
          "<ul>" +
          "<li><strong>轉錄 (5′ → 3′)：</strong>RNA 聚合酶沿 <strong>3′ → 5′</strong> 方向讀取 DNA 模板鏈，並把<strong>進入游離核糖核苷酸的 5′ 磷酸</strong>接到正在延長的 RNA 分子末端<strong>核糖上的游離 3′ –OH</strong>（注意是<em>核糖</em>而非脫氧核糖！），因此 RNA 嚴格沿 <strong>5′ → 3′</strong> 方向合成。</li>" +
          "<li><strong>翻譯 (5′ → 3′)：</strong>核糖體結合於 mRNA 的 5′ 端附近並沿 <strong>5′ → 3′</strong> 方向讀取密碼子，從氨基端（N 端）向羧基端（C 端）合成多肽鏈。</li>" +
          "</ul>" +
          "<p><strong>啟動子上的轉錄起始 (D1.2.13)：</strong></p>" +
          "<ul>" +
          "<li><span class=\"term\">啟動子 (promoter)</span> 是位於<strong>基因上游（5′ 側）的一段不被轉錄的 DNA 序列</strong>，標示轉錄的起點及指定哪條鏈作模板。</li>" +
          "<li>在真核生物中，稱為<span class=\"term\">轉錄因子 (transcription factors)</span> 的蛋白質會專一性地結合到啟動子（及鄰近增強子／沉默子）上。</li>" +
          "<li><strong>激活因子 (activators)</strong> 協助招募並定位 RNA 聚合酶到啟動子以啟動轉錄；<strong>阻遏因子 (repressors)</strong> 則結合調控序列阻擋 RNA 聚合酶，抑制轉錄。</li>" +
          "</ul>"
        )
      },

      {
        ref: "D1.2.14",
        ahl: true,
        heading: L(
          "Five functions of non-coding DNA sequences (AHL)",
          "非コード DNA 配列の 5 つの機能 (AHL)",
          "非編碼 DNA 序列的五大功能 (AHL)"
        ),
        body: L(
          "<p>Only a small fraction of a eukaryotic genome (under 2% in humans) codes directly for polypeptides. <span class=\"term\">Non-coding DNA</span> is far from useless — IB requires you to know <strong>five distinct functions</strong>:</p>" +
          "<table>" +
          "<tr><th>Non-coding DNA class</th><th>Biological function</th></tr>" +
          "<tr><td><strong>1. Regulatory sequences</strong> (promoters, enhancers, silencers)</td><td>Binding sites for transcription factors and RNA polymerase that switch genes on/off and tune transcription rates.</td></tr>" +
          "<tr><td><strong>2. Introns</strong></td><td>Intervening non-coding sequences inside eukaryotic genes; removed from pre-mRNA during splicing, enabling alternative splicing and regulatory control.</td></tr>" +
          "<tr><td><strong>3. Telomeres</strong></td><td>Repetitive DNA caps at the ends of linear eukaryotic chromosomes that protect coding genes from progressive shortening during DNA replication and prevent chromosome fusion.</td></tr>" +
          "<tr><td><strong>4. Genes for non-translated RNAs</strong></td><td>DNA genes transcribed into functional RNAs that are never translated into polypeptides — notably <strong>tRNA</strong> and <strong>rRNA</strong> essential for translation.</td></tr>" +
          "<tr><td><strong>5. Tandem repeats</strong></td><td>Short repeating DNA motifs whose variable copy numbers distinguish individuals in DNA profiling (D1.1.5) and maintain centromeric/structural chromosome regions.</td></tr>" +
          "</table>",
          "<p>真核生物ゲノムのうち、ポリペプチドを直接コードする領域はごくわずか（ヒトでは 2% 未満）です。<span class=\"term\">非コード DNA (non-coding DNA)</span> は不要な配列ではなく、IB では次の <strong>5 つの機能</strong>が求められます。</p>" +
          "<table>" +
          "<tr><th>非コード DNA の種類</th><th>生物学的機能</th></tr>" +
          "<tr><td><strong>1. 制御配列</strong>（プロモーター・エンハンサー・サイレンサー）</td><td>転写因子や RNA ポリメラーゼが結合し、遺伝子のオン・オフや転写速度を調節する。</td></tr>" +
          "<tr><td><strong>2. イントロン (introns)</strong></td><td>真核生物遺伝子内の介在配列。スプライシングで除去され、選択的スプライシングや遺伝子発現調節を可能にする。</td></tr>" +
          "<tr><td><strong>3. テロメア (telomeres)</strong></td><td>線状の真核生物染色体末端にある反復配列の保護キャップ。DNA複製に伴う末端短縮からコード領域を守り、染色体末端同士の融合を防ぐ。</td></tr>" +
          "<tr><td><strong>4. 翻訳されない RNA の遺伝子</strong></td><td>ポリペプチドへ翻訳されずに機能する RNA、とくに翻訳に不可欠な <strong>tRNA</strong> や <strong>rRNA</strong> を転写する遺伝子。</td></tr>" +
          "<tr><td><strong>5. タンデムリピート (tandem repeats)</strong></td><td>反復回数の個人差が DNA プロファイリング（D1.1.5）の識別マーカーとなり、動原体や染色体構造の維持にも関わる。</td></tr>" +
          "</table>",
          "<p>真核生物基因組中只有極少部分（在人類少於 2%）直接編碼多肽。<span class=\"term\">非編碼 DNA (non-coding DNA)</span> 絕非無用，IB 課程要求掌握其<strong>五種重要功能</strong>：</p>" +
          "<table>" +
          "<tr><th>非編碼 DNA 類別</th><th>生物學功能</th></tr>" +
          "<tr><td><strong>1. 調控序列</strong>（啟動子、增強子、沉默子）</td><td>供轉錄因子與 RNA 聚合酶結合，控制基因開關及調節轉錄速率。</td></tr>" +
          "<tr><td><strong>2. 內含子 (introns)</strong></td><td>真核基因內部不編碼氨基酸的間隔序列；剪接時從前體 mRNA 移除，使選擇性剪接與基因調控得以進行。</td></tr>" +
          "<tr><td><strong>3. 端粒 (telomeres)</strong></td><td>位於真核線性染色體末端的重複序列保護帽，保護編碼基因免在 DNA 複製時逐漸縮短，並防止染色體末端融合。</td></tr>" +
          "<tr><td><strong>4. 非翻譯 RNA 基因</strong></td><td>轉錄成有功能但永不翻譯成多肽的 RNA 分子，最主要是翻譯必需的 <strong>tRNA</strong> 與 <strong>rRNA</strong>。</td></tr>" +
          "<tr><td><strong>5. 串聯重複序列 (tandem repeats)</strong></td><td>重複次數因人而異，用於 DNA 譜分析 (D1.1.5) 作個體識別，並維持著絲粒等染色體結構。</td></tr>" +
          "</table>"
        )
      },

      {
        ref: "D1.2.15–17",
        ahl: true,
        heading: L(
          "Post-transcriptional modification, alternative splicing and translation initiation (AHL)",
          "転写後修飾・選択的スプライシング・翻訳開始 (AHL)",
          "轉錄後修飾、選擇性剪接與翻譯起始 (AHL)"
        ),
        body: L(
          "<p><strong>1. Post-transcriptional modification in eukaryotes (D1.2.15):</strong> transcription in eukaryotic nuclei initially produces <strong>pre-mRNA</strong>, which undergoes three nuclear processing steps before export through nuclear pores to cytoplasm:</p>" +
          "<ul>" +
          "<li><strong>5′ cap</strong> added (modified guanine nucleotide protecting the 5′ end from nuclease digestion and aiding ribosome attachment).</li>" +
          "<li><strong>3′ poly-A tail</strong> added (chain of ~100–250 adenine nucleotides protecting the 3′ end from cytoplasmic enzymatic degradation and extending mRNA lifespan).</li>" +
          "<li><strong>RNA splicing:</strong> non-coding <span class=\"term\">introns</span> are excised and coding <span class=\"term\">exons</span> are joined together into mature mRNA. <em>Contrast with prokaryotes:</em> prokaryotic mRNAs typically lack introns, require no nuclear splicing or capping, and ribosomes begin translating mRNA immediately even while transcription is still finishing.</li>" +
          "</ul>" +
          "<p><strong>2. Alternative splicing (D1.2.16):</strong> different cells can splice the same pre-mRNA in different ways, including or skipping specific exons to produce multiple distinct mature mRNAs and protein <strong>variants (isoforms)</strong> from a single gene. This explains why the human proteome (~100 000+ proteins) is far larger than the ~20 000 protein-coding genes in the genome.</p>" +
          "<p><strong>3. Initiation of translation (D1.2.17):</strong></p>" +
          "<ol>" +
          "<li>The <strong>small ribosomal subunit</strong> binds the 5′ cap / 5′ region of mature mRNA and scans 5′→3′ until reaching the start codon <strong>AUG</strong>.</li>" +
          "<li>The <strong>initiator tRNA</strong> (carrying methionine, anticodon <code>3′-UAC-5′</code>) pairs via hydrogen bonds with <code>AUG</code> directly at the <strong>P site</strong>.</li>" +
          "<li>The <strong>large ribosomal subunit</strong> joins to complete the translation initiation complex, leaving the <strong>A site</strong> open for the second aminoacyl-tRNA.</li>" +
          "</ol>",
          "<p><strong>1. 真核生物における転写後修飾 (D1.2.15)：</strong>真核生物の核内で転写された直後の <strong>pre-mRNA (mRNA前駆体)</strong> は、核膜孔を通って細胞質へ出る前に3つの加工を受けます。</p>" +
          "<ul>" +
          "<li><strong>5′ キャップ (5′ cap) の付加：</strong>修飾グアニンヌクレオチドが 5′ 末端に付き、分解酵素から守るとともにリボソームの結合を助ける。</li>" +
          "<li><strong>3′ ポリAテール (3′ poly-A tail) の付加：</strong>多数のアデニンが 3′ 末端に付加され、細胞質での分解を遅らせて mRNA の寿命を延ばす。</li>" +
          "<li><strong>RNA スプライシング (RNA splicing)：</strong>非コード配列である <span class=\"term\">イントロン (introns)</span> を切り出し、コード配列である <span class=\"term\">エキソン (exons)</span> をつなぎ合わせて成熟 mRNA をつくる。<em>原核生物との対比：</em>原核生物には通常イントロンがなく核膜もないため、スプライシングを経ずに転写中の mRNA へ即座にリボソームが結合して翻訳を始めます。</li>" +
          "</ul>" +
          "<p><strong>2. 選択的スプライシング (D1.2.16)：</strong>細胞の種類によって同じ pre-mRNA から特定のエキソンを残したり除いたりすることで、1つの遺伝子から複数の異なる成熟 mRNA とタンパク質<strong>バリアント（アイソフォーム）</strong>がつくられます。これにより、ヒトの遺伝子数（約2万個）よりもはるかに多いタンパク質（プロテオーム）が生み出されます。</p>" +
          "<p><strong>3. 翻訳の開始 (D1.2.17)：</strong></p>" +
          "<ol>" +
          "<li><strong>リボソーム小サブユニット</strong>が mRNA の 5′ キャップ付近に結合し、5′→3′ 方向に走査して開始コドン <strong>AUG</strong> を見つける。</li>" +
          "<li>メチオニンを運ぶ<strong>開始 tRNA</strong>（アンチコドン <code>3′-UAC-5′</code>）が、<strong>P 部位</strong>の位置で <code>AUG</code> に水素結合で対合する。</li>" +
          "<li><strong>リボソーム大サブユニット</strong>が合流して開始複合体が完成し、空いた <strong>A 部位</strong>に2番目のアミノアシル tRNA が入る準備が整う。</li>" +
          "</ol>",
          "<p><strong>1. 真核生物的轉錄後修飾 (D1.2.15)：</strong>真核細胞核內剛轉錄出來的 <strong>前體 mRNA (pre-mRNA)</strong> 在通過核孔運往細胞質前，須經過三項加工步驟：</p>" +
          "<ul>" +
          "<li>加上 <strong>5′ 端帽 (5′ cap)</strong>：在 5′ 端接上經修飾的鳥嘌呤核苷酸，防止酶促降解並幫助核糖體結合。</li>" +
          "<li>加上 <strong>3′ 多聚腺苷酸尾 (3′ poly-A tail)</strong>：在 3′ 端接上長串腺嘌呤核苷酸，保護 mRNA 免在細胞質迅速降解並延長壽命。</li>" +
          "<li><strong>RNA 剪接 (RNA splicing)：</strong>切除不編碼氨基酸的<span class=\"term\">內含子 (introns)</span>，並把編碼的<span class=\"term\">外顯子 (exons)</span> 連接成成熟 mRNA。<em>與原核生物對比：</em>原核生物一般沒有內含子及核膜，不需剪接或加帽，轉錄未完時核糖體已可立即結合並開始翻譯。</li>" +
          "</ul>" +
          "<p><strong>2. 選擇性剪接 (D1.2.16)：</strong>不同細胞可對同一條 pre-mRNA 採用不同剪接方式（保留或跳過特定外顯子），從單一基因產生多種不同的成熟 mRNA 與蛋白質<strong>異構體 (isoforms)</strong>。這解釋了為何真核生物的蛋白質組（超過十萬種蛋白）遠大於其基因數目（約兩萬個蛋白編碼基因）。</p>" +
          "<p><strong>3. 翻譯的起始 (D1.2.17)：</strong></p>" +
          "<ol>" +
          "<li><strong>核糖體小亞基</strong>結合到成熟 mRNA 的 5′ 端帽區域，沿 5′→3′ 掃描直至找到起始密碼子 <strong>AUG</strong>。</li>" +
          "<li>攜帶甲硫氨酸的<strong>起始 tRNA</strong>（反密碼子 <code>3′-UAC-5′</code>）直接在 <strong>P 位點</strong>透過氫鍵與 <code>AUG</code> 配對。</li>" +
          "<li><strong>核糖體大亞基</strong>隨後結合並完成起始複合體組裝，令 <strong>A 位點</strong>空出等待第二個氨醯 tRNA 進入。</li>" +
          "</ol>"
        )
      },

      {
        ref: "D1.2.18–19",
        ahl: true,
        heading: L(
          "Polypeptide processing (insulin) and amino acid recycling by proteasomes (AHL)",
          "ポリペプチドの翻訳後修飾（インスリン）とプロテアソームによる分解再利用 (AHL)",
          "多肽修飾（胰島素）與蛋白酶體回收氨基酸 (AHL)"
        ),
        widget: "protein-synthesis",
        widgetOptions: { tab: 1 },
        body: L(
          "<p><strong>1. Post-translational modification: preproinsulin → proinsulin → insulin (D1.2.18):</strong> newly translated polypeptides are frequently inactive until chemically modified and folded into their functional 3-D shapes. A classic IB example is the hormone <span class=\"term\">insulin</span> in pancreatic beta cells:</p>" +
          "<ol>" +
          "<li>Translation on the rough ER produces a single precursor chain called <span class=\"term\">preproinsulin</span>, starting with an N-terminal <strong>signal peptide</strong> that guides the nascent polypeptide into the ER lumen.</li>" +
          "<li>Inside the ER lumen, the <strong>signal peptide is cleaved off</strong>, leaving <span class=\"term\">proinsulin</span>.</li>" +
          "<li>Proinsulin folds so cysteine R-groups align and form covalent <strong>disulfide bridges (S–S)</strong> linking two regions of the chain.</li>" +
          "<li>As secretory vesicles mature from the Golgi apparatus, proteases excise the middle <strong>C-peptide</strong>, producing mature functional <strong>insulin</strong> consisting of an <strong>A chain</strong> (21 amino acids) and a <strong>B chain</strong> (30 amino acids) held together by disulfide bonds.</li>" +
          "</ol>" +
          "<p>Other proteins undergo folding by chaperones, chemical group addition (e.g. phosphorylation/glycosylation), or assembly into quaternary complexes.</p>" +
          insulinSvg("en") +
          "<p><strong>2. Recycling of amino acids by proteasomes (D1.2.19):</strong> intracellular proteins have finite lifespans. Cells must degrade misfolded or damaged proteins and break down regulatory proteins (such as cyclins in D2.1) once their signalling role is finished. Tagged intracellular proteins enter a barrel-shaped protein complex called a <span class=\"term\">proteasome</span>, which breaks peptide bonds by hydrolysis into short peptides and <strong>free amino acids</strong> that are recycled by ribosomes to synthesise new polypeptides.</p>" +
          "<p>Switch to the AHL processing tab in the interactive widget below to test pre-mRNA splicing, preproinsulin cleavage, and proteasome recycling.</p>",
          "<p><strong>1. 翻訳後修飾：プレプロインスリン → プロインスリン → インスリン (D1.2.18)：</strong>翻訳されたばかりのポリペプチドは、そのままでは不活性であることが多く、化学修飾や折りたたみを受けて初めて機能的な立体構造になります。IB の代表例が膵臓β細胞での <span class=\"term\">インスリン (insulin)</span> の成熟過程です。</p>" +
          "<ol>" +
          "<li>粗面小胞体上のリボソームで <span class=\"term\">プレプロインスリン (preproinsulin)</span> という1本の前駆体鎖が翻訳され、N末端の<strong>シグナルペプチド</strong>が鎖を小胞体内腔へ導く。</li>" +
          "<li>小胞体内腔で<strong>シグナルペプチドが切断</strong>され、<span class=\"term\">プロインスリン (proinsulin)</span> になる。</li>" +
          "<li>プロインスリンが折りたたまれてシステイン残基同士が近づき、共有結合の<strong>ジスルフィド結合 (S–S)</strong> が形成される。</li>" +
          "<li>ゴルジ体から分泌小胞へ移行する過程でプロテアーゼが中央の <strong>Cペプチド (C-peptide)</strong> を切り出し、ジスルフィド結合で結ばれた <strong>A鎖 (21アミノ酸)</strong> と <strong>B鎖 (30アミノ酸)</strong> からなる活性型インスリンが完成する。</li>" +
          "</ol>" +
          "<p>他の多くのタンパク質でも、折りたたみ、化学基の付加、あるいは四次構造への集合などの翻訳後修飾が起こります。</p>" +
          insulinSvg("ja") +
          "<p><strong>2. プロテアソームによるアミノ酸の再利用 (D1.2.19)：</strong>細胞内のタンパク質には限られた寿命があります。役割を終えた調節タンパク質（D2.1 のサイクリンなど）や、折りたたみに失敗して傷ついたタンパク質を除去するために、標識を付けられたタンパク質はたる状の複合体 <span class=\"term\">プロテアソーム (proteasome)</span> の内部へ取り込まれ、加水分解によってペプチド結合を切断されて<strong>遊離アミノ酸</strong>へ戻り、新しいポリペプチド合成に再利用されます。</p>" +
          "<p>下のインタラクティブの AHL タブで、スプライシング・インスリン前駆体の切断・プロテアソームによる分解再利用を確認しましょう。</p>",
          "<p><strong>1. 翻譯後修飾：前胰島素原 → 胰島素原 → 活性胰島素 (D1.2.18)：</strong>剛翻譯出來的多肽往往未具活性，須經過化學修飾與摺疊才能成為具功能的三維蛋白。IB 必學例子是胰臟 β 細胞中<span class=\"term\">胰島素 (insulin)</span> 的成熟過程：</p>" +
          "<ol>" +
          "<li>粗面內質網上的翻譯先產生單條前體鏈，稱為<span class=\"term\">前胰島素原 (preproinsulin)</span>，其 N 端帶有<strong>訊號肽</strong>引導新鏈進入內質網腔。</li>" +
          "<li>在內質網腔內，<strong>訊號肽被切除</strong>，剩下<span class=\"term\">胰島素原 (proinsulin)</span>。</li>" +
          "<li>胰島素原摺疊使半胱氨酸 R 基靠攏，形成共價<strong>二硫鍵 (S–S)</strong> 連結分子不同部位。</li>" +
          "<li>在高爾基體形成的分泌囊泡成熟過程中，蛋白酶切除中間的 <strong>C 肽 (C-peptide)</strong>，留下由二硫鍵相連的 <strong>A 鏈（21 個氨基酸）</strong>和 <strong>B 鏈（30 個氨基酸）</strong>，形成成熟的活性胰島素。</li>" +
          "</ol>" +
          "<p>其他蛋白質亦會經歷摺疊、加添化學基團或組裝成四級結構等翻譯後修飾。</p>" +
          insulinSvg("zh") +
          "<p><strong>2. 蛋白酶體回收氨基酸 (D1.2.19)：</strong>細胞內蛋白質均有有限壽命。細胞必須清除摺疊錯誤或受損的蛋白，並在調控蛋白（例如 D2.1 的細胞週期蛋白）完成訊號任務後將其降解。被標記的胞內蛋白質會進入桶狀複合體<span class=\"term\">蛋白酶體 (proteasome)</span>，透過水解斷開肽鍵並分解回<strong>游離氨基酸</strong>，供核糖體循環再用於合成新多肽。</p>" +
          "<p>請切換至下方互動工具的 AHL 分頁，操作剪接、前胰島素原切割及蛋白酶體循環回收。</p>"
        ),
        deeper: L(
          "<p><strong>Comparing 5′→3′ chemistry across D1.1 and D1.2 (plus proteome expansion):</strong></p>" +
          "<table>" +
          "<tr><th>Process</th><th>Enzyme / Machine</th><th>Template read</th><th>Incoming monomer & sugar target</th></tr>" +
          "<tr><td>DNA replication (D1.1)</td><td>DNA polymerase III</td><td>DNA (3′→5′)</td><td>5′ phosphate of free deoxynucleotide → 3′ –OH on <strong>deoxyribose</strong></td></tr>" +
          "<tr><td>Transcription (D1.2)</td><td>RNA polymerase</td><td>DNA antisense (3′→5′)</td><td>5′ phosphate of free ribonucleotide → 3′ –OH on <strong>ribose</strong></td></tr>" +
          "<tr><td>Translation (D1.2)</td><td>Ribosome</td><td>mRNA (5′→3′)</td><td>Aminoacyl-tRNA at A site; peptide bond grows N-terminus → C-terminus</td></tr>" +
          "</table>" +
          "<p><strong>Why proteome &gt;&gt; genome:</strong> alternative splicing (combining different exons from one gene) + post-translational modifications (cleavage such as proinsulin → insulin, phosphorylation, disulfide bridging) enable ~20 000 human genes to produce well over 100 000 distinct functional proteins.</p>",
          "<p><strong>D1.1 と D1.2 における 5′→3′ 化学反応の比較（およびプロテオームの拡大）：</strong></p>" +
          "<table>" +
          "<tr><th>過程</th><th>酵素 / 装置</th><th>鋳型の読み取り向き</th><th>結合される単量体と糖の種類</th></tr>" +
          "<tr><td>DNA 複製 (D1.1)</td><td>DNA ポリメラーゼ III</td><td>DNA (3′→5′)</td><td>遊離デオキシヌクレオチドの 5′ リン酸 → <strong>デオキシリボース</strong>の 3′ –OH</td></tr>" +
          "<tr><td>転写 (D1.2)</td><td>RNA ポリメラーゼ</td><td>DNA アンチセンス鎖 (3′→5′)</td><td>遊離リボヌクレオチドの 5′ リン酸 → <strong>リボース</strong>の 3′ –OH</td></tr>" +
          "<tr><td>翻訳 (D1.2)</td><td>リボソーム</td><td>mRNA (5′→3′)</td><td>A 部位のアミノアシル tRNA；N 末端から C 末端へ伸長</td></tr>" +
          "</table>" +
          "<p><strong>プロテオームが遺伝子数を上回る理由：</strong>選択的スプライシング（エキソンの組み合わせ変更）と翻訳後修飾（プロインスリン→インスリンの切断、リン酸化、ジスルフィド架橋など）により、約 2 万個のヒト遺伝子から 10 万種以上の多様な機能性タンパク質が生み出されます。</p>",
          "<p><strong>比較 D1.1 與 D1.2 的 5′→3′ 化學機制（及蛋白質組擴增）：</strong></p>" +
          "<table>" +
          "<tr><th>過程</th><th>酶／機器</th><th>讀取模板方向</th><th>進入單體與目標五碳糖</th></tr>" +
          "<tr><td>DNA 複製 (D1.1)</td><td>DNA 聚合酶 III</td><td>DNA (3′→5′)</td><td>游離脫氧核苷酸 5′ 磷酸 → <strong>脫氧核糖</strong> 3′ –OH</td></tr>" +
          "<tr><td>轉錄 (D1.2)</td><td>RNA 聚合酶</td><td>DNA 反義鏈 (3′→5′)</td><td>游離核糖核苷酸 5′ 磷酸 → <strong>核糖</strong> 3′ –OH</td></tr>" +
          "<tr><td>翻譯 (D1.2)</td><td>核糖體</td><td>mRNA (5′→3′)</td><td>A 位點氨醯 tRNA；多肽由 N 端向 C 端延長</td></tr>" +
          "</table>" +
          "<p><strong>為何蛋白質組遠大於基因組基因數：</strong>選擇性剪接（從同一基因組合不同外顯子）加上翻譯後修飾（如胰島素原切除 C 肽成為胰島素、磷酸化、二硫鍵橋接），使約 2 萬個人類基因可產生超過 10 萬種功能各異的蛋白質。</p>"
        )
      }
    ],

    natureOfScience: [
      L(
        "<strong>Universality of the genetic code and common ancestry:</strong> Virtually every organism on Earth uses the same 64 codons to encode the same 20 amino acids and stop signals. Because many arbitrary codon assignments could work equally well chemically, sharing one specific code strongly supports inheritance from a universal common ancestor — and allows biotechnology to express human genes such as insulin inside bacteria.",
        "<strong>遺伝暗号の普遍性と共通祖先：</strong>地球上のほぼすべての生物が、同じ 64 通りのコドンで同じ 20 種のアミノ酸と終止信号を指定します。化学的には別の割り当ても同等に機能しうるにもかかわらず全生物が同じ暗号を共有していることは、共通の祖先 (LUCA) から受け継いだ強力な証拠であり、ヒトのインスリン遺伝子を大腸菌で発現させる技術も支えています。",
        "<strong>遺傳密碼的通用性與共同祖先：</strong>地球上幾乎所有生物都用同一套 64 個密碼子編碼相同的 20 種氨基酸和終止訊號。由於化學上許多不同的密碼分配方案同樣可行，所有生物共用同一套密碼強力支持全體生命承繼自單一共同祖先，並使生物技術得以在細菌中表現人類胰島素基因。"
      ),
      L(
        "<strong>Exceptions illustrating limits of biological generalisations:</strong> A few minor variations exist — for instance, certain ciliates and animal mitochondria reassign specific codons such as UGA (normally stop, coding for Trp in mammalian mitochondria). Recognising that the code is \"nearly universal\" rather than strictly exceptionless illustrates how scientific generalisations remain useful models alongside documented exceptions.",
        "<strong>例外が示す生物学的法則の限界：</strong>一部の繊毛虫や動物のミトコンドリアでは、通常は終止コドンである UGA がトリプトファン (Trp) を指定するなどのわずかな例外が存在します。遺伝暗号を「ほぼ普遍的」と表現することは、例外が存在しても科学的モデルが有効であることを示しています。",
        "<strong>例外情況反映生物學通則的邊界：</strong>自然界存在少數細微例外，例如部分纖毛蟲和動物線粒體會重新分配個別密碼子（例如哺乳動物線粒體中 UGA 不作終止而編碼色氨酸 Trp）。認識到遺傳密碼是「近乎通用」而非毫無例外，正體現科學通則如何在容納已知例外下仍具高度解釋力。"
      )
    ],

    keyTerms: [
      {
        term: L("transcription", "転写", "轉錄"),
        def: L("Synthesis of a single-stranded RNA molecule (such as mRNA) using one DNA strand as a template, catalysed by RNA polymerase.", "RNAポリメラーゼの働きにより、DNAの片方の鎖を鋳型として一本鎖RNA（mRNAなど）を合成する過程。", "由 RNA 聚合酶催化，以其中一條 DNA 鏈為模板合成單鏈 RNA（如 mRNA）的過程。"),
        ahl: false
      },
      {
        term: L("RNA polymerase", "RNAポリメラーゼ", "RNA 聚合酶"),
        def: L("Enzyme that unwinds DNA locally at a gene and joins free ribonucleotides into an RNA strand by complementary base pairing.", "遺伝子の位置でDNAを局所的にほどき、相補的塩基対合によって遊離リボヌクレオチドをRNA鎖に連結する酵素。", "在基因位置局部解開 DNA 雙鏈並藉互補鹼基配對把游離核糖核苷酸連成 RNA 鏈的酶。"),
        ahl: false
      },
      {
        term: L("antisense strand", "アンチセンス鎖（鋳型鎖）", "反義鏈（模板鏈）"),
        def: L("The DNA strand transcribed by RNA polymerase (template strand), complementary in sequence to the synthesised mRNA.", "RNAポリメラーゼによって転写される側のDNA鎖（鋳型鎖）。合成されるmRNAと相補的な配列をもつ。", "被 RNA 聚合酶讀取並轉錄的那條 DNA 鏈（模板鏈），與生成的 mRNA 序列互補。"),
        ahl: false
      },
      {
        term: L("sense strand", "センス鎖（コード鎖）", "有義鏈（編碼鏈）"),
        def: L("The non-transcribed DNA strand (coding strand) whose base sequence matches the mRNA sequence (with T instead of U).", "転写されない側のDNA鎖（コード鎖）。UがTである点を除き、mRNAと同じ配列をもつ。", "不被轉錄的那條 DNA 鏈（編碼鏈），除了以 T 代替 U 外與 mRNA 序列相同。"),
        ahl: false
      },
      {
        term: L("translation", "翻訳", "翻譯"),
        def: L("Synthesis of a polypeptide from an mRNA base sequence on ribosomes using tRNA molecules.", "リボソーム上でtRNAを用いて、mRNAの塩基配列からポリペプチド鎖を合成する過程。", "在核糖體上利用 tRNA 把 mRNA 鹼基序列轉譯並合成多肽鏈的過程。"),
        ahl: false
      },
      {
        term: L("mRNA", "伝令RNA (mRNA)", "信使 RNA (mRNA)"),
        def: L("Single-stranded RNA carrying codons copied from a gene to a ribosome to specify an amino acid sequence.", "遺伝子から写し取ったコドン配列をリボソームへ運び、アミノ酸配列を指定する一本鎖RNA。", "將基因序列抄寫並以密碼子形式運送至核糖體以決定氨基酸序列的單鏈 RNA。"),
        ahl: false
      },
      {
        term: L("tRNA", "転移RNA (tRNA)", "轉運 RNA (tRNA)"),
        def: L("Adapter RNA carrying a specific amino acid and a 3-base anticodon that hydrogen-bonds to a complementary mRNA codon.", "特定のアミノ酸と、相補的mRNAコドンに水素結合する3塩基のアンチコドンをもつアダプターRNA。", "攜帶特定氨基酸及三個鹼基反密碼子的適配 RNA 分子，藉氫鍵與互補 mRNA 密碼子配對。"),
        ahl: false
      },
      {
        term: L("codon", "コドン", "密碼子"),
        def: L("A sequence of three consecutive bases on mRNA specifying one amino acid or a stop signal.", "mRNA上の連続する3つの塩基の組で、1つのアミノ酸または終止信号を指定する。", "mRNA 上三個連續鹼基的組合，編碼一種氨基酸或終止訊號。"),
        ahl: false
      },
      {
        term: L("anticodon", "アンチコドン", "反密碼子"),
        def: L("A sequence of three bases on a tRNA molecule complementary to an mRNA codon.", "mRNAのコドンと相補的に対合する、tRNA上の3塩基の配列。", "tRNA 分子上與 mRNA 密碼子互補配對的三個鹼基序列。"),
        ahl: false
      },
      {
        term: L("degenerate genetic code", "遺伝暗号の縮重", "遺傳密碼簡併性"),
        def: L("Property whereby multiple codons (out of 61 sense codons) specify the same amino acid (among 20 amino acids).", "61通りのアミノ酸指定コドンが20種のアミノ酸に対応するため、同じアミノ酸を複数のコドンが指定する性質。", "61 個有義密碼子對應 20 種氨基酸，令大多數氨基酸可由多於一個密碼子編碼的特性。"),
        ahl: false
      },
      {
        term: L("sickle cell anaemia", "鎌状赤血球症", "鐮狀細胞貧血"),
        def: L("Genetic disorder caused by a point mutation (GAG→GTG in coding DNA; Glu→Val at position 6 of β-globin) making HbS form fibres at low O<sub>2</sub>.", "βグロビン6番目のグルタミン酸がバリンに置換する点突然変異(GAG→GTG)により、低酸素下でHbSが繊維化して赤血球が鎌状になる遺伝病。", "由點突變（編碼鏈 GAG→GTG，使 β-珠蛋白第 6 位 Glu 變 Val）引起，導致 HbS 在低氧下聚合成纖維並使紅血球成鐮刀狀的遺傳病。"),
        ahl: false
      },
      {
        term: L("promoter", "プロモーター", "啟動子"),
        def: L("Non-transcribed DNA regulatory sequence upstream of a gene where transcription factors and RNA polymerase bind to initiate transcription.", "遺伝子の上流にある転写されないDNA制御配列で、転写因子とRNAポリメラーゼが結合して転写を開始させる場所。", "位於基因上游不被轉錄的 DNA 調控序列，供轉錄因子與 RNA 聚合酶結合以啟動轉錄。"),
        ahl: true
      },
      {
        term: L("transcription factor", "転写因子", "轉錄因子"),
        def: L("Regulatory protein (activator or repressor) that binds DNA promoters or enhancers/silencers to promote or block transcription.", "プロモーターやエンハンサー・サイレンサーに結合し、転写を促進（活性化因子）または阻止（抑制因子）する調節タンパク質。", "結合啟動子、增強子或沉默子以促進（激活因子）或阻礙（阻遏因子）轉錄的調控蛋白質。"),
        ahl: true
      },
      {
        term: L("non-coding DNA", "非コード DNA", "非編碼 DNA"),
        def: L("DNA not specifying polypeptides: regulatory sequences, introns, telomeres, tRNA/rRNA genes and tandem repeats.", "ポリペプチドをコードしないDNA領域（制御配列、イントロン、テロメア、tRNA/rRNA遺伝子、タンデムリピート）。", "不編碼多肽的 DNA，包括調控序列、內含子、端粒、tRNA/rRNA 基因及串聯重複序列。"),
        ahl: true
      },
      {
        term: L("intron / exon", "イントロン / エキソン", "內含子 / 外顯子"),
        def: L("Introns are non-coding regions spliced out of eukaryotic pre-mRNA; exons are coding sequences joined together to form mature mRNA.", "イントロンは真核pre-mRNAから切り出される非コード配列、エキソンは連結されて成熟mRNAに残る配列。", "內含子是在真核前體 mRNA 剪接時被切除的非編碼段；外顯子則是被連接保留在成熟 mRNA 中的編碼段。"),
        ahl: true
      },
      {
        term: L("alternative splicing", "選択的スプライシング", "選擇性剪接"),
        def: L("Joining different combinations of exons from one pre-mRNA to produce multiple protein isoforms from a single gene.", "1つのpre-mRNAから異なるエキソンの組み合わせで成熟mRNAをつくり、単一遺伝子から多様なタンパク質アイソフォームを生み出す仕組み。", "對同一前體 mRNA 採用不同外顯子組合進行剪接，從單一基因產生多種蛋白質異構體的機制。"),
        ahl: true
      },
      {
        term: L("preproinsulin", "プレプロインスリン", "前胰島素原"),
        def: L("Initial translated precursor of insulin containing a signal peptide (cleaved to proinsulin) and C-peptide (excised to yield active A+B insulin).", "シグナルペプチド（切断されてプロインスリンへ）とCペプチド（切り出されてA鎖・B鎖の活性インスリンへ）を含む初期翻訳前駆体。", "胰島素最初翻譯出的前體多肽，切除訊號肽後成為胰島素原，再形成二硫鍵並切除 C 肽得出活性 A+B 鏈胰島素。"),
        ahl: true
      },
      {
        term: L("proteasome", "プロテアソーム", "蛋白酶體"),
        def: L("Barrel-shaped enzyme complex that hydrolyses tagged intracellular proteins back into free amino acids for recycling.", "標識された細胞内タンパク質を加水分解して遊離アミノ酸へ分解し、再利用可能にするたる状の複合体。", "桶狀酶複合體，負責把標記的細胞內蛋白質水解為游離氨基酸以供循環再用。"),
        ahl: true
      }
    ],

    misconceptions: [
      {
        ahl: false,
        wrong: L(
          "During transcription, RNA polymerase copies both strands of DNA permanently and uses thymine (T).",
          "転写では RNA ポリメラーゼが DNA の両方の鎖を恒久的にコピーし、塩基 T を使う。",
          "轉錄時 RNA 聚合酶會永久抄寫兩條 DNA 鏈，並使用胸腺嘧啶 (T)。"
        ),
        right: L(
          "RNA polymerase transcribes only the <strong>antisense (template) strand</strong>, inserts <strong>uracil (U)</strong> opposite DNA A, and allows the two parent DNA strands to re-anneal unchanged.",
          "RNA ポリメラーゼが転写するのは<strong>アンチセンス鎖（鋳型鎖）</strong>の片側だけで、DNA の A に対して<strong>ウラシル (U)</strong> を入れ、元の DNA 二重らせんは変化せず元に戻ります。",
          "RNA 聚合酶只轉錄<strong>反義（模板）鏈</strong>，以<strong>尿嘧啶 (U)</strong> 配對 DNA 的 A，轉錄後兩條原有 DNA 鏈會無損重新復合。"
        )
      },
      {
        ahl: false,
        wrong: L(
          "To decode an amino acid sequence from an mRNA codon table, look up the tRNA anticodon or DNA template sequence directly.",
          "mRNA コドン表からアミノ酸を読み取るときは、tRNA のアンチコドンや DNA 鋳型鎖をそのまま表で引けばよい。",
          "使用 mRNA 密碼子表解讀氨基酸時，可直接用 tRNA 反密碼子或 DNA 模板序列去查表。"
        ),
        right: L(
          "Always convert to the <strong>5′ → 3′ mRNA codons</strong> first, and look up only the mRNA codons in the mRNA codon table.",
          "必ず最初に <strong>5′ → 3′ の mRNA コドン</strong>に変換し、mRNA コドンだけを表で探してください。",
          "必須先轉換成 <strong>5′ → 3′ 的 mRNA 密碼子</strong>，且只可以用 mRNA 密碼子查閱 mRNA 密碼子表。"
        )
      },
      {
        ahl: false,
        wrong: L(
          "Each amino acid has only one codon, and calling the genetic code 'degenerate' means it decays with age.",
          "各アミノ酸にはコドンが1つしかなく、遺伝暗号が「縮重 (degenerate)」というのは老化で劣化するという意味だ。",
          "每種氨基酸只有一個密碼子，而遺傳密碼「簡併」是指隨年齡退化。"
        ),
        right: L(
          "<strong>Degenerate</strong> means redundancy: 61 sense codons encode 20 amino acids, so most amino acids have 2–6 synonymous codons.",
          "<strong>縮重</strong>とは冗長性があるという意味で、61通りのアミノ酸コドンが 20種のアミノ酸を指定するため、ほとんどのアミノ酸に複数のコドンがあります。",
          "<strong>簡併性</strong>是指冗餘度：61 個有義密碼子對應 20 種氨基酸，因此大多數氨基酸都有 2 至 6 個同義密碼子。"
        )
      },
      {
        ahl: false,
        wrong: L(
          "Sickle cell anaemia is caused by iron deficiency or missing an entire haemoglobin subunit.",
          "鎌状赤血球症は鉄分不足、あるいはヘモグロビンのサブユニット1本が丸ごと欠けることで起こる。",
          "鐮狀細胞貧血是由缺鐵或整條血紅蛋白亞基缺失引起。"
        ),
        right: L(
          "It results from a single-base substitution (coding <code>GAG→GTG</code>; mRNA <code>GAG→GUG</code>) replacing polar <strong>glutamic acid</strong> at position 6 with hydrophobic <strong>valine</strong>, causing Hb<sup>S</sup> tetramers to stick into fibres at low O<sub>2</sub>.",
          "コード鎖 <code>GAG→GTG</code>（mRNA <code>GAG→GUG</code>）という1塩基置換により6番目の極性グルタミン酸が疎水性バリンに変わり、低酸素時に Hb<sup>S</sup> 分子同士が繊維状に凝集するためです。",
          "它源於單鹼基置換（編碼鏈 <code>GAG→GTG</code>；mRNA <code>GAG→GUG</code>），把第 6 位極性<strong>谷氨酸</strong>換成疏水<strong>纈氨酸</strong>，使 Hb<sup>S</sup> 在低氧下黏合成纖維。"
        )
      },
      {
        ahl: true,
        wrong: L(
          "RNA polymerase builds RNA 5′→3′ by adding ribonucleotides onto the 3′ –OH of deoxyribose.",
          "RNA ポリメラーゼは、デオキシリボースの 3′ –OH にリボヌクレオチドを付加して 5′→3′ に RNA を合成する。",
          "RNA 聚合酶把核糖核苷酸接到脫氧核糖的 3′ –OH 上來沿 5′→3′ 合成 RNA。"
        ),
        right: L(
          "RNA strands contain <strong>ribose</strong>, not deoxyribose. RNA polymerase joins the 5′ phosphate of an incoming ribonucleotide to the <strong>3′ –OH on ribose</strong> of the growing RNA strand.",
          "RNA の糖はデオキシリボースではなく<strong>リボース</strong>です。RNA ポリメラーゼは、入ってくるリボヌクレオチドの 5′ リン酸を伸長中の RNA の<strong>リボース上の 3′ –OH</strong> に結合します。",
          "RNA 含的是<strong>核糖</strong>而非脫氧核糖。RNA 聚合酶是把進入核糖核苷酸的 5′ 磷酸接到延長中 RNA 鏈的<strong>核糖 3′ –OH</strong> 上。"
        )
      },
      {
        ahl: true,
        wrong: L(
          "Proteasomes destroy proteins permanently as waste and digest extracellular food proteins in the gut.",
          "プロテアソームはタンパク質を廃棄物として完全破壊し、消化管で食物タンパク質を消化する働きをする。",
          "蛋白酶體將蛋白質當作廢物永久破壞，並負責在消化道消化食物蛋白質。"
        ),
        right: L(
          "Proteasomes act inside cells on tagged intracellular proteins (misfolded or finished regulators), hydrolysing them into <strong>free amino acids</strong> that are recycled into new proteins.",
          "プロテアソームは細胞内で標識された不要・変性タンパク質を<strong>遊離アミノ酸</strong>へと加水分解し、新しいタンパク質合成にリサイクルします。",
          "蛋白酶體在細胞內分解被標記的胞內蛋白質（摺疊錯誤或完成任務的調控蛋白），將其水解成<strong>游離氨基酸</strong>循環再用於合成新蛋白。"
        )
      }
    ],

    beyondSyllabus: [
      L(
        "Naming specific eukaryotic general transcription factor complexes (TFIID, TATA-binding protein, Mediator) or RNA polymerase subtypes (Pol I, II, III).",
        "真核生物の具体的な基本転写因子複合体（TFIID・TATA結合タンパク質・メディエーター）や RNA ポリメラーゼ I・II・III の詳細分類。",
        "背誦真核生物特定轉錄因子複合體（TFIID、TATA 結合蛋白、中介體）或 RNA 聚合酶 I/II/III 的細分名稱。"
      ),
      L(
        "Spliceosome snRNA subunit names (U1–U6) or lariat-intermediate splicing reaction mechanisms.",
        "スプライソソームを構成する核内低分子 RNA (U1〜U6 snRNA) の名称やラリアット中間体の反応機構。",
        "剪接體 snRNA 亞基名稱（U1–U6）或套索狀中間體剪接反應機制。"
      ),
      L(
        "Prokaryotic Shine–Dalgarno ribosome-binding sequences, formyl-methionine (fMet) chemistry, and elongation factor GTPase names (EF-Tu, EF-G).",
        "原核生物のシャイン–ダルガーノ配列、ホルミルメチオニン (fMet) の化学構造、伸長因子 EF-Tu・EF-G の名称。",
        "原核生物的 Shine–Dalgarno 序列、甲醯甲硫氨酸 (fMet) 化學結構，或延伸因子 EF-Tu／EF-G 詳情。"
      ),
      L(
        "Biochemical steps of the ubiquitin-activating E1–E2–E3 enzyme cascade that tags proteins prior to proteasome entry.",
        "プロテアソーム分解の前にタンパク質を標識するユビキチン化酵素カスケード (E1・E2・E3) の反応化学。",
        "蛋白進入蛋白酶體前進行泛素標記的 E1–E2–E3 酶級聯反應細節。"
      ),
      L(
        "Memorising the 64-codon genetic code table (a codon table is always supplied when needed in IB exams; students should only recognise <code>AUG</code> as start and know stop codons exist).",
        "64 通りのコドン表を丸暗記すること（試験では必要なときに表が与えられます。<code>AUG</code> が開始コドンであり、終止コドンが存在することの理解は必要）。",
        "死背 64 個密碼子的遺傳密碼表（IB 考試需要時定會提供密碼子表；學生只需認得 <code>AUG</code> 為起始密碼子並知道存在終止密碼子）。"
      )
    ],

    links: [
      {
        to: "A1.2",
        why: L(
          "The structural differences between DNA (deoxyribose, T) and RNA (ribose, U), plus the near-universal genetic code as common-ancestry evidence, underpin D1.2.",
          "DNA（デオキシリボース・T）と RNA（リボース・U）の構造の違いと、共通祖先の証拠としての普遍的遺伝暗号が D1.2 の基礎にある。",
          "DNA（脫氧核糖、T）與 RNA（核糖、U）的結構差異，以及作為共同祖先證據的近乎通用遺傳密碼，均為 D1.2 的基礎。"
        )
      },
      {
        to: "B1.2",
        why: L(
          "Amino acid sequence determines R-group positions, folding, disulfide bridges (as in insulin), and why Glu→Val alters haemoglobin quaternary packing.",
          "アミノ酸配列が R 基の配置・折りたたみ・ジスルフィド結合（インスリンなど）を決め、Glu→Val がヘモグロビンの四次構造集合を変える理由につながる。",
          "氨基酸序列決定 R 基位置、摺疊、二硫鍵（如胰島素）及為何 Glu→Val 會改變血紅蛋白四級聚集。"
        )
      },
      {
        to: "B2.2",
        why: L(
          "Free cytoplasmic ribosomes synthesise proteins retained for use within the cell, whereas RER-bound ribosomes synthesise proteins (such as preproinsulin) destined for secretion or intracellular transport (B2.2.7).",
          "細胞質基質の遊離リボソームは細胞内で機能するタンパク質を、粗面小胞体 (RER) に結合したリボソームは分泌・細胞内輸送用タンパク質（プレプロインスリンなど）を合成する（B2.2.7）。",
          "游離於細胞質中的核糖體合成留存於細胞內使用的蛋白質，而附著於粗面內質網 (RER) 的核糖體則合成用於分泌或胞內運輸的蛋白質（如前胰島素原，B2.2.7）。"
        )
      },
      {
        to: "C2.1",
        why: L(
          "Mature insulin synthesised and processed in beta cells acts as an extracellular hormone activating receptor tyrosine kinases on muscle and liver cells.",
          "β細胞で成熟したインスリンはホルモンとして分泌され、筋細胞・肝細胞の受容体チロシンキナーゼを活性化する。",
          "在 β 細胞成熟並分泌的胰島素作為激素，會啟動肌肉與肝細胞上的受體酪氨酸激酶。"
        )
      },
      {
        to: "D1.1",
        why: L(
          "Both DNA replication and transcription extend 5′→3′ along 3′→5′ DNA templates, yet differ in substrate sugar (deoxyribose vs ribose) and strand permanence.",
          "複製と転写はいずれも 3′→5′ 鋳型から 5′→3′ へ伸長するが、使われる五炭糖（デオキシリボース対リボース）と鋳型保持の仕組みが異なる。",
          "DNA 複製與轉錄同樣沿 3′→5′ 模板以 5′→3′ 延伸，但在五碳糖（脫氧核糖對核糖）和產物用途上截然不同。"
        )
      },
      {
        to: "D1.3",
        why: L(
          "Codon degeneracy explains why some base substitutions are silent whereas others cause missense (sickle cell) or nonsense truncation.",
          "コドンの縮重により一部の塩基置換はサイレントになる一方、ミスセンス（鎌状赤血球症）やナンセンス変異を引き起こす仕組みが理解できる。",
          "密碼子簡併性解釋為何部分鹼基置換屬於靜默突變，而另一些則引致錯義（鐮狀細胞貧血）或無義截斷。"
        )
      },
      {
        to: "D2.2",
        why: L(
          "Promoters, activators/repressors, epigenetic histone/DNA tags and mRNA poly-A tail length regulate differential gene expression across cell types.",
          "プロモーター・活性化/抑制因子・エピジェネティック修飾・ポリAテール長などが細胞種ごとの遺伝子発現制御を詳しく担う。",
          "啟動子、激活／阻遏因子、表觀遺傳標記及 poly-A 尾長度進一步調控不同細胞類型的差異性基因表現。"
        )
      }
    ],

    questions: [
      /* q01: SL MCQ diff 1 */
      {
        id: "d1-2-q01", type: "mcq", ahl: false, difficulty: 1, ref: "D1.2.2", paper: "1A",
        stem: L(
          "A short segment of the DNA antisense (template) strand has the base sequence <code>3′-T A C G G A-5′</code>. What is the complementary mRNA sequence produced by transcription?",
          "DNA のアンチセンス鎖（鋳型鎖）の短い配列が <code>3′-T A C G G A-5′</code> であるとき、転写によって生じる相補的な mRNA 配列はどれか。",
          "一段 DNA 反義（模板）鏈的鹼基序列為 <code>3′-T A C G G A-5′</code>。轉錄產生的互補 mRNA 序列為何？"
        ),
        options: [
          L("5′-A T G C C T-3′", "5′-A T G C C T-3′", "5′-A T G C C T-3′"),
          L("5′-A U G C C U-3′", "5′-A U G C C U-3′", "5′-A U G C C U-3′"),
          L("5′-U A C G G A-3′", "5′-U A C G G A-3′", "5′-U A C G G A-3′"),
          L("5′-A U G G C U-3′", "5′-A U G G C U-3′", "5′-A U G G C U-3′")
        ],
        answer: 1,
        explanation: L(
          "B is correct: RNA pairs T→A, A→U, C→G, G→C, giving 5′-A U G C C U-3′. A contains T instead of U; C copies the sense strand without complementing; D reverses C and G at positions 4–5.",
          "B が正解です。RNA では T→A、A→U、C→G、G→C と対合するため 5′-A U G C C U-3′ になります。A は T を含み、C はセンス鎖そのもの、D は 4〜5 番目の塩基が誤りです。",
          "B 正確：RNA 配對規則為 T→A、A→U、C→G、G→C，得出 5′-A U G C C U-3′。A 含 DNA 鹼基 T；C 只是抄寫有義鏈而未互補配對；D 在第 4–5 位出錯。"
        )
      },

      /* q02: SL MCQ diff 1 */
      {
        id: "d1-2-q02", type: "mcq", ahl: false, difficulty: 1, ref: "D1.2.6–7", paper: "1A",
        stem: L(
          "Which statement accurately describes the interaction between mRNA, tRNA and a ribosome during translation?",
          "翻訳における mRNA・tRNA・リボソームの相互作用を正しく述べているものはどれか。",
          "下列哪項陳述準確描述翻譯期間 mRNA、tRNA 與核糖體之間的相互作用？"
        ),
        options: [
          L("A tRNA codon forms covalent peptide bonds with a complementary mRNA anticodon inside the small ribosomal subunit.", "tRNA のコドンが小サブユニット内で mRNA のアンチコドンと共有結合のペプチド結合をつくる。", "tRNA 密碼子在小亞基內與互補 mRNA 反密碼子形成共價肽鍵。"),
          L("The tRNA anticodon pairs with its complementary mRNA codon via hydrogen bonds inside the ribosome so the correct amino acid is positioned for peptide bonding.", "リボソーム内で tRNA のアンチコドンが相補的な mRNA コドンと水素結合し、正しいアミノ酸がペプチド結合の位置に配置される。", "tRNA 的反密碼子在核糖體內藉氫鍵與互補 mRNA 密碼子配對，把正確的氨基酸定位以形成肽鍵。"),
          L("The ribosome moves along the DNA antisense strand, reading one codon at a time in the E, P and A sites.", "リボソームは DNA のアンチセンス鎖に沿って移動し、E・P・A 部位で1コドンずつ読み取る。", "核糖體沿 DNA 反義鏈移動，在 E、P、A 位點逐個讀取密碼子。"),
          L("Each tRNA carries three different amino acids matching the three bases of its anticodon.", "各 tRNA はアンチコドンの3塩基に対応する3種類の異なるアミノ酸を同時に運ぶ。", "每個 tRNA 同時攜帶三個分別對應其反密碼子三個鹼基的不同氨基酸。")
        ],
        answer: 1,
        explanation: L(
          "B is correct: hydrogen bonds form between the 3-base mRNA codon and the complementary 3-base tRNA anticodon inside the ribosome, ensuring the right amino acid is linked by a peptide bond. A swaps codon/anticodon and bond type; C confuses mRNA with DNA; D is false because each tRNA carries one specific amino acid.",
          "B が正解です。リボソーム内で mRNA コドンと tRNA アンチコドンが水素結合によって対合し、正しいアミノ酸がペプチド結合で連結されます。A は用語と結合が逆、C は mRNA と DNA の混同、D は tRNA が1分子につき1個のアミノ酸しか運ばないため誤りです。",
          "B 正確：在核糖體內，mRNA 密碼子與 tRNA 反密碼子之間藉氫鍵互補配對，確保正確的氨基酸透過肽鍵相連。A 顛倒了密碼子與反密碼子及化學鍵類型；C 把 mRNA 與 DNA 混淆；D 錯誤，因為每個 tRNA 只攜帶一個特定氨基酸。"
        )
      },

      /* q03: SL MULTI diff 2 */
      {
        id: "d1-2-q03", type: "multi", ahl: false, difficulty: 2, ref: "D1.2.3–4, D1.2.8", paper: "1A",
        stem: L(
          "Which statements about transcription and the genetic code are correct? Select all that apply.",
          "転写と遺伝暗号について正しい記述をすべて選べ。",
          "下列哪些關於轉錄與遺傳密碼的陳述正確？(選出所有適用者)"
        ),
        options: [
          L("Only a short region of DNA unwinds temporarily during transcription, and the two parent DNA strands re-anneal unchanged afterwards.", "転写の際には DNA の短い領域だけが一時的にほどけ、終了後は親鎖同士が変化せず再び対合する。", "轉錄時只有短一段 DNA 暫時解開，之後兩條親代鏈會無損重新復合。"),
          L("At least three bases per codon are required because 4² = 16 two-base combinations are insufficient for 20 amino acids, whereas 4³ = 64 triplets provide enough.", "2塩基では 4² = 16 通りで 20 種のアミノ酸に足りないため、4³ = 64 通りの 3 塩基コドンが必要である。", "每個密碼子至少需要三個鹼基，因為 4² = 16 種二鹼基組合不足以對應 20 種氨基酸，而 4³ = 64 種三聯體則足夠。"),
          L("Because the genetic code is degenerate, every single amino acid can only be coded by one unique triplet.", "遺伝暗号は縮重しているため、どのアミノ酸もただ1種類のコドンによってのみ指定される。", "由於遺傳密碼具簡併性，每種氨基酸只能由單一專屬三聯體編碼。"),
          L("Cell differentiation relies on cells transcribing and translating different subsets of genes from the same genome.", "細胞分化は、同じゲノムをもつ細胞が互いに異なる遺伝子セットを転写・翻訳することに依存している。", "細胞分化依賴擁有相同基因組的細胞轉錄並翻譯不同子集的基因。")
        ],
        answer: [0, 1, 3],
        explanation: L(
          "A, B and D are correct (D1.2.3, D1.2.4, D1.2.8). C gets degeneracy backwards: degenerate means most amino acids are specified by multiple synonymous codons (61 sense codons for 20 amino acids).",
          "A・B・D が正解です (D1.2.3, D1.2.4, D1.2.8)。C は縮重の意味が逆で、縮重とは多くのアミノ酸が複数のコドンで指定される性質を指します。",
          "A、B 和 D 正確 (D1.2.3、D1.2.4、D1.2.8)。C 把簡併性的定義弄反：簡併性是指大多數氨基酸由多個同義密碼子編碼。"
        )
      },

      /* q04: SL ORDER diff 2 */
      {
        id: "d1-2-q04", type: "order", ahl: false, difficulty: 2, ref: "D1.2.10", paper: "1A",
        stem: L(
          "Arrange the events of a single elongation cycle during translation on a ribosome in chronological order.",
          "リボソームでの翻訳における1回のポリペプチド鎖伸長サイクルの出来事を、正しい時系列順に並べよ。",
          "將核糖體翻譯過程中單次延長循環的事件按正確時間先後排列。"
        ),
        items: [
          L("An aminoacyl-tRNA with a complementary anticodon pairs via hydrogen bonds with the mRNA codon exposed at the A site.", "相補的なアンチコドンをもつアミノアシル tRNA が、A 部位に露出した mRNA コドンと水素結合で対合する。", "帶有互補反密碼子的氨醯 tRNA 透過氫鍵與暴露在 A 位點的 mRNA 密碼子配對。"),
          L("A peptide bond forms, transferring the growing polypeptide from the P-site tRNA onto the amino acid in the A site.", "ペプチド結合が形成され、P 部位の tRNA についていたポリペプチド鎖が A 部位の tRNA 上のアミノ酸へ渡される。", "形成肽鍵，把原本連在 P 位點 tRNA 的多肽鏈轉移至 A 位點 tRNA 所載的氨基酸上。"),
          L("The ribosome translocates by one codon along mRNA, moving the empty tRNA to E and the peptidyl-tRNA to P.", "リボソームが mRNA に沿って 1 コドン分移動し、空の tRNA は E 部位へ、鎖のついた tRNA は P 部位へ移る。", "核糖體沿 mRNA 推進一個密碼子，把空載 tRNA 移至 E 位點並把肽醯 tRNA 移至 P 位點。"),
          L("The uncharged tRNA leaves from the E site while the open A site awaits the next complementary aminoacyl-tRNA.", "アミノ酸を放した tRNA が E 部位から離脱し、空いた A 部位が次の相補的 tRNA を受け入れる準備が整う。", "空載 tRNA 從 E 位點脫離，空出的 A 位點等待下一個互補氨醯 tRNA 進入。")
        ],
        explanation: L(
          "During each elongation cycle: codon recognition at the A site → peptide bond formation transferring the chain to A-site tRNA → translocation shifting tRNAs P→E and A→P → exit of empty tRNA from E site.",
          "伸長サイクルは「A部位でのコドン認識 → ペプチド結合形成による鎖の受け渡し → 1コドン分の転座(P→E, A→P) → E部位からの空tRNA離脱」の順に進みます。",
          "每個延長循環依序為：A 位點密碼子辨識 → 形成肽鍵轉移多肽鏈 → 核糖體推進一個密碼子（P→E 及 A→P）→ 空載 tRNA 自 E 位點離開。"
        )
      },

      /* q05: SL MATCH diff 1 */
      {
        id: "d1-2-q05", type: "match", ahl: false, difficulty: 1, ref: "D1.2.1–6", paper: "1A",
        stem: L(
          "Match each nucleic acid strand or molecule with its accurate role in protein synthesis.",
          "タンパク質合成に関わる各分子・鎖を、それぞれの正確な役割と組み合わせよ。",
          "將蛋白質合成中的各分子或核酸鏈與其準確角色配對。"
        ),
        pairs: [
          {
            left: L("RNA polymerase", "RNAポリメラーゼ", "RNA 聚合酶"),
            right: L("Unwinds DNA locally and links ribonucleotides into mRNA", "DNAを局所的にほどき、リボヌクレオチドをmRNAへ連結する", "局部解開 DNA 並將核糖核苷酸連成 mRNA")
          },
          {
            left: L("Antisense DNA strand", "アンチセンス DNA 鎖", "反義 DNA 鏈"),
            right: L("Template read by RNA polymerase during transcription", "転写時にRNAポリメラーゼによって読み取られる鋳型鎖", "轉錄時被 RNA 聚合酶讀取的模板鏈")
          },
          {
            left: L("Ribosomal small subunit", "リボソーム小サブユニット", "核糖體小亞基"),
            right: L("Binds mRNA and positions codons for translation", "mRNAに結合し、翻訳のためにコドンを配置する", "結合 mRNA 並固定密碼子以進行翻譯")
          },
          {
            left: L("tRNA anticodon", "tRNA アンチコドン", "tRNA 反密碼子"),
            right: L("Hydrogen-bonds to mRNA codon to deliver the right amino acid", "mRNAコドンと水素結合し、正しいアミノ酸を届ける", "與 mRNA 密碼子形成氫鍵以遞送正確氨基酸")
          }
        ],
        explanation: L(
          "RNA polymerase builds RNA from the antisense DNA template; the small ribosomal subunit binds mRNA; tRNA anticodons pair by hydrogen bonding with mRNA codons.",
          "RNA ポリメラーゼはアンチセンス DNA 鋳型から RNA を合成し、リボソーム小サブユニットは mRNA に結合し、tRNA アンチコドンは mRNA コドンと水素結合で対合します。",
          "RNA 聚合酶讀取反義 DNA 模板合成 RNA；核糖體小亞基結合 mRNA；tRNA 反密碼子藉氫鍵與 mRNA 密碼子配對。"
        )
      },

      /* q06: SL MCQ DATA CODON TABLE diff 2 */
      {
        id: "d1-2-q06", type: "mcq", ahl: false, difficulty: 2, ref: "D1.2.9", paper: "1B",
        data: L(
          "<p>Use the mRNA codon table in section D1.2.8–10 above (or this extract: <code>AUG</code> = Met, <code>UGG</code> = Trp, <code>UAC</code> = Tyr, <code>CAG</code> = Gln, <code>GUC</code> = Val, <code>UGA</code> = STOP) to analyse the following <strong>DNA sense (coding) strand</strong>:</p>" +
          "<p><code>5′-ATG CAG TGG TGA-3′</code></p>",
          "<p>上の D1.2.8–10 の mRNA コドン表（または抜粋：<code>AUG</code> = Met, <code>UGG</code> = Trp, <code>UAC</code> = Tyr, <code>CAG</code> = Gln, <code>GUC</code> = Val, <code>UGA</code> = 終止）を用いて、次の <strong>DNA センス鎖（コード鎖）</strong>を解読せよ。</p>" +
          "<p><code>5′-ATG CAG TGG TGA-3′</code></p>",
          "<p>利用上方 D1.2.8–10 的 mRNA 密碼子表（或節錄：<code>AUG</code> = Met、<code>UGG</code> = Trp、<code>UAC</code> = Tyr、<code>CAG</code> = Gln、<code>GUC</code> = Val、<code>UGA</code> = 終止），分析以下 <strong>DNA 有義（編碼）鏈</strong>：</p>" +
          "<p><code>5′-ATG CAG TGG TGA-3′</code></p>"
        ),
        stem: L(
          "What amino acid sequence is translated from this gene segment?",
          "この遺伝子配列から翻訳されるアミノ酸配列はどれか。",
          "此基因片段會翻譯出哪條氨基酸序列？"
        ),
        options: [
          L("Tyr – Val – Thr", "Tyr – Val – Thr", "Tyr – Val – Thr"),
          L("Met – Gln – Trp", "Met – Gln – Trp", "Met – Gln – Trp"),
          L("Met – Val – Trp", "Met – Val – Trp", "Met – Val – Trp"),
          L("Met – Gln – Trp – Stop (4 amino acids)", "Met – Gln – Trp – Stop (アミノ酸4個)", "Met – Gln – Trp – 終止 (4 個氨基酸)")
        ],
        answer: 1,
        explanation: L(
          "B is correct: the DNA sense (coding) strand has the same base sequence as mRNA with U replacing T: 5′-AUG CAG UGG UGA-3′. Decoding gives Met (AUG) – Gln (CAG) – Trp (UGG) – STOP (UGA). Stop codons do not add an amino acid, so the chain has 3 amino acids (Met–Gln–Trp). A wrongly translates the DNA antisense template directly.",
          "B が正解です。DNA センス鎖の T を U に置き換えると mRNA <code>5′-AUG CAG UGG UGA-3′</code> が得られ、Met – Gln – Trp – 終止（アミノ酸 3 個）となります。A はアンチセンス鎖をそのまま読んだ誤り、D は終止コドンをアミノ酸と数えてしまった誤りです。",
          "B 正確：DNA 有義（編碼）鏈只需把 T 換成 U 即得 mRNA <code>5′-AUG CAG UGG UGA-3′</code>，查表為 Met – Gln – Trp – 終止（共 3 個氨基酸，終止密碼子不編碼氨基酸）。A 誤把反義鏈直接查表；D 誤把終止密碼子算作氨基酸。"
        )
      },

      /* q07: SL SHORT Paper 2 SICKLE CELL diff 3 */
      {
        id: "d1-2-q07", type: "short", ahl: false, difficulty: 3, ref: "D1.2.11", paper: "2",
        commandTerm: "Explain", marks: 5,
        stem: L(
          "Explain how a single-base substitution in the β-globin gene causes sickle cell anaemia.",
          "βグロビン遺伝子の1塩基置換がどのようにして鎌状赤血球症を引き起こすか説明せよ。",
          "解釋 β-珠蛋白基因中的單鹼基置換如何引致鐮狀細胞貧血。"
        ),
        markscheme: [
          L("A single-base substitution changes DNA coding GAG to GTG (or antisense template CTC to CAC)", "1塩基置換により DNA コード鎖の GAG が GTG に（鋳型鎖の CTC が CAC に）変わる", "單鹼基置換令 DNA 編碼鏈的 GAG 變成 GTG（或反義模板鏈 CTC 變成 CAC）"),
          L("This changes the 6th mRNA codon from GAG to GUG", "これにより 6番目の mRNA コドンが GAG から GUG に変化する", "這使第 6 個 mRNA 密碼子由 GAG 變為 GUG"),
          L("The 6th amino acid changes from polar/negatively charged glutamic acid (Glu) to non-polar/hydrophobic valine (Val)", "6番目のアミノ酸が極性・負電荷のグルタミン酸から無極性・疎水性のバリンに置き換わる", "第 6 個氨基酸由極性帶負電的谷氨酸 (Glu) 變成非極性疏水的纈氨酸 (Val)"),
          L("At low O<sub>2</sub> concentration, hydrophobic valine patches cause Hb<sup>S</sup> tetramers to stick together into rigid insoluble fibres", "低 O<sub>2</sub> 濃度下では疎水性バリン部分を介して Hb<sup>S</sup> 分子同士が凝集し、硬い不溶性繊維をつくる", "在低 O<sub>2</sub> 濃度下，暴露的疏水纈氨酸使 Hb<sup>S</sup> 四聚體彼此黏合，聚合成僵硬而不溶的纖維"),
          L("Red blood cells deform into sickle shapes, blocking capillaries (reducing O<sub>2</sub> delivery) and breaking down prematurely (anaemia)", "赤血球が鎌状に変形して毛細血管を塞ぎ（O<sub>2</sub> 供給低下）、早期に破壊されて貧血を引き起こす", "紅血球扭曲成鐮刀狀，堵塞微血管（減少供氧）並提早破裂而導致貧血")
        ],
        modelAnswer: L(
          "In sickle cell anaemia, a single base substitution changes the β-globin coding DNA from GAG to GTG (template CTC to CAC), altering the 6th mRNA codon from GAG to GUG. Consequently, polar, negatively charged glutamic acid is replaced by non-polar, hydrophobic valine. Under low O<sub>2</sub> conditions, the exposed hydrophobic valine patch causes haemoglobin (Hb<sup>S</sup>) molecules to stick together via hydrophobic interactions into rigid fibres. This distorts red blood cells into sickle shapes that block capillaries and rupture prematurely, causing anaemia.",
          "鎌状赤血球症では、1塩基置換によって βグロビン遺伝子のコード鎖が GAG から GTG（鋳型鎖 CTC から CAC）に変わり、6番目の mRNA コドンが GAG から GUG になる。その結果、極性で負電荷をもつグルタミン酸が無極性で疎水性のバリンに置換される。低酸素条件下で疎水性のバリン部分が表面に露出すると、Hb<sup>S</sup> 分子同士が疎水性相互作用で結合して硬い繊維をつくり、赤血球が鎌状に変形して毛細血管を塞ぐとともに早期に破壊されて貧血が生じる。",
          "在鐮狀細胞貧血中，單鹼基置換把 β-珠蛋白編碼 DNA 從 GAG 變為 GTG（模板鏈 CTC 變為 CAC），令第 6 個 mRNA 密碼子由 GAG 改為 GUG，從而以非極性疏水的纈氨酸取代極性帶負電的谷氨酸。在低氧條件下，暴露的疏水纈氨酸區域使血紅蛋白 (Hb<sup>S</sup>) 分子藉疏水相互作用黏合成僵硬纖維，將紅血球扭曲成鐮刀狀並堵塞微血管及提早破裂，造成貧血。"
        )
      },

      /* q08: SL SHORT Paper 2 TRANSCRIPTION VS REPLICATION diff 2 */
      {
        id: "d1-2-q08", type: "short", ahl: false, difficulty: 2, ref: "D1.2.1–3", paper: "2",
        commandTerm: "Compare and contrast", marks: 4,
        stem: L(
          "Compare and contrast DNA transcription with DNA replication.",
          "DNA の転写と DNA 複製を比較対照せよ。",
          "比較及對比 DNA 轉錄與 DNA 複製。"
        ),
        markscheme: [
          L("Similarity: both unwind the DNA double helix by breaking hydrogen bonds and use complementary base pairing on DNA templates", "類似点：どちらも水素結合を切って DNA 二重らせんをほどき、DNA 鋳型上で相補的塩基対合を用いる", "相同點：兩者均需斷開氫鍵解開 DNA 雙螺旋，並在 DNA 模板上進行互補鹼基配對"),
          L("Similarity: both polymerise nucleotides via condensation forming covalent sugar–phosphate backbones (5′→3′ at HL)", "類似点：どちらも縮合反応でヌクレオチドを連結し共有結合の糖−リン酸骨格をつくる（HL では 5′→3′）", "相同點：兩者均透過縮合反應連接核苷酸以形成共價糖−磷酸骨架（HL 均為 5′→3′）"),
          L("Difference: transcription copies only one strand (antisense/template) of one gene into single-stranded RNA using RNA polymerase and uracil (U), whereas replication copies both strands of the entire genome into double-stranded DNA using DNA polymerase and thymine (T)", "相違点：転写は RNA ポリメラーゼが特定遺伝子の片側鎖だけを U を含む一本鎖 RNA に写し取るのに対し、複製は DNA ポリメラーゼが全ゲノムの両鎖を T を含む二本鎖 DNA に複製する", "相異點：轉錄由 RNA 聚合酶把單一基因的一條鏈抄寫成含 U 的單鏈 RNA；複製則由 DNA 聚合酶把全基因組兩條鏈複製成含 T 的雙鏈 DNA"),
          L("Difference: after transcription parent DNA strands re-anneal together unchanged, whereas replication is semi-conservative (each parent strand stays paired with a new DNA strand)", "相違点：転写後は元の DNA 2本鎖がそのまま再び結合し戻るのに対し、複製では各親鎖が新生鎖と対になったまま残る（半保存的）", "相異點：轉錄後原有兩條 DNA 鏈無損重新復合；複製則屬半保留，每條親代鏈與新鏈配對保留在子代雙螺旋中")
        ],
        modelAnswer: L(
          "Both transcription and DNA replication separate DNA strands by breaking hydrogen bonds, pair incoming nucleotides complementarily along a DNA template, and link nucleotides covalently by condensation. However, replication uses DNA polymerase and thymine (T) to copy both strands of the whole genome semi-conservatively into double-stranded DNA, whereas transcription uses RNA polymerase and uracil (U) to copy only the antisense strand of selected genes into single-stranded RNA, after which the parent DNA strands re-anneal unchanged.",
          "転写と DNA 複製はいずれも水素結合を切って DNA 鎖を分離し、DNA 鋳型に相補的塩基を対合させて縮合反応で共有結合をつくる点で共通している。一方、DNA 複製は DNA ポリメラーゼと T を用いて全ゲノムの両鎖を半保存的に二本鎖 DNA として複製するのに対し、転写は RNA ポリメラーゼと U を用いて特定の遺伝子のアンチセンス鎖だけを一本鎖 RNA に写し取り、元の DNA 二重らせんは変化せず再び閉じる。",
          "轉錄與 DNA 複製同樣透過斷開氫鍵分開 DNA 雙鏈，按互補鹼基配對原則沿模板鏈藉縮合反應形成共價骨架。然而，DNA 複製利用 DNA 聚合酶和胸腺嘧啶 (T) 半保留地將全基因組兩條鏈複製為雙鏈 DNA；轉錄則利用 RNA 聚合酶和尿嘧啶 (U) 只抄寫選定基因的反義鏈成單鏈 RNA，且兩條親代 DNA 鏈會無損重新復合。"
        )
      },

      /* q09: SL SHORT Paper 1B DATA TABLE CODON diff 3 */
      {
        id: "d1-2-q09", type: "short", ahl: false, difficulty: 3, ref: "D1.2.8–11", paper: "1B",
        commandTerm: "Deduce", marks: 4,
        data: L(
          "<p>A researcher sequenced part of a β-globin gene coding region in three individuals (P, Q, R). Only the <strong>DNA sense (coding) strand</strong> triplets for codons 4–7 are shown (illustrative diagnostic data). Relevant mRNA codons: <code>ACU</code> = Thr, <code>CCU</code> = Pro, <code>GAA</code> = Glu, <code>GAG</code> = Glu, <code>GUG</code> = Val.</p>" +
          "<table><tr><th>Individual</th><th>DNA sense strand (5′ → 3′), codons 4–7</th></tr>" +
          "<tr><td><strong>P</strong></td><td><code>ACT – CCT – GAG – GAG</code></td></tr>" +
          "<tr><td><strong>Q</strong></td><td><code>ACT – CCT – GAA – GAG</code></td></tr>" +
          "<tr><td><strong>R</strong></td><td><code>ACT – CCT – GTG – GAG</code></td></tr></table>",
          "<p>研究者が 3 名（P・Q・R）の βグロビン遺伝子コード領域（4〜7番目のコドンに相当する <strong>DNA センス鎖</strong>）を解析した（説明用データ）。関連コドン：<code>ACU</code> = Thr, <code>CCU</code> = Pro, <code>GAA</code> = Glu, <code>GAG</code> = Glu, <code>GUG</code> = Val。</p>" +
          "<table><tr><th>被験者</th><th>DNA センス鎖 (5′ → 3′)、コドン 4〜7</th></tr>" +
          "<tr><td><strong>P</strong></td><td><code>ACT – CCT – GAG – GAG</code></td></tr>" +
          "<tr><td><strong>Q</strong></td><td><code>ACT – CCT – GAA – GAG</code></td></tr>" +
          "<tr><td><strong>R</strong></td><td><code>ACT – CCT – GTG – GAG</code></td></tr></table>",
          "<p>研究人員測定三名人士（P、Q、R）β-珠蛋白基因第 4–7 個密碼子對應的 <strong>DNA 有義（編碼）鏈</strong>序列（示意診斷數據）。相關 mRNA 密碼子：<code>ACU</code> = Thr、<code>CCU</code> = Pro、<code>GAA</code> = Glu、<code>GAG</code> = Glu、<code>GUG</code> = Val。</p>" +
          "<table><tr><th>個體</th><th>DNA 有義鏈 (5′ → 3′)，密碼子 4–7</th></tr>" +
          "<tr><td><strong>P</strong></td><td><code>ACT – CCT – GAG – GAG</code></td></tr>" +
          "<tr><td><strong>Q</strong></td><td><code>ACT – CCT – GAA – GAG</code></td></tr>" +
          "<tr><td><strong>R</strong></td><td><code>ACT – CCT – GTG – GAG</code></td></tr></table>"
        ),
        stem: L(
          "(a) Deduce the amino acid sequence (positions 4–7) for Individual P and Individual Q. [2] (b) Identify which individual would suffer from sickle cell anaemia if homozygous for their allele, and explain why Individual Q's haemoglobin stays normal despite a base difference from P. [2]",
          "(a) 被験者 P と Q のアミノ酸配列（4〜7番目）を推定せよ。[2] (b) ホモ接合の場合に鎌状赤血球症を発症する人物を特定し、Q は P と塩基配列が異なるのにヘモグロビンが正常に保たれる理由を説明せよ。[2]",
          "(a) 推斷個體 P 與個體 Q 第 4–7 位的氨基酸序列。[2] (b) 指出若屬純合子，哪名個體會患上鐮狀細胞貧血，並解釋為何 Q 的 DNA 序列與 P 不同但血紅蛋白仍維持正常。[2]"
        ),
        markscheme: [
          L("Individual P: Thr – Pro – Glu – Glu (mRNA ACU – CCU – GAG – GAG)", "P：Thr – Pro – Glu – Glu (mRNA ACU – CCU – GAG – GAG)", "個體 P：Thr – Pro – Glu – Glu（mRNA ACU – CCU – GAG – GAG）"),
          L("Individual Q: Thr – Pro – Glu – Glu (mRNA ACU – CCU – GAA – GAG)", "Q：Thr – Pro – Glu – Glu (mRNA ACU – CCU – GAA – GAG)", "個體 Q：Thr – Pro – Glu – Glu（mRNA ACU – CCU – GAA – GAG）"),
          L("Individual R has the sickle cell allele (6th codon GTG → mRNA GUG → Val replacing Glu)", "R が鎌状赤血球症の対立遺伝子をもつ（6番目が GTG → mRNA GUG → Val に変化）", "個體 R 帶有鐮狀細胞等位基因（第 6 個密碼子 GTG → mRNA GUG → 變成 Val）"),
          L("Because the genetic code is degenerate, both GAG and GAA code for glutamic acid, so Q's primary amino acid sequence and protein folding remain unchanged", "遺伝暗号の縮重により GAG と GAA の両方がグルタミン酸を指定するため、Q の一次配列と立体構造は変化しない", "由於遺傳密碼具簡併性，GAG 與 GAA 均編碼谷氨酸，故 Q 的氨基酸一級序列與摺疊結構維持不變")
        ],
        modelAnswer: L(
          "(a) Converting DNA sense T→U gives mRNA <code>ACU–CCU–GAG–GAG</code> for P and <code>ACU–CCU–GAA–GAG</code> for Q; both translate to <strong>Thr – Pro – Glu – Glu</strong>. (b) Individual R carries the sickle cell allele (<code>GTG</code> → mRNA <code>GUG</code> → hydrophobic Val at position 6). Individual Q's haemoglobin remains completely normal because the genetic code is degenerate: both <code>GAG</code> and <code>GAA</code> specify glutamic acid, leaving the primary amino acid sequence identical.",
          "(a) DNA センス鎖の T を U に換えると、P は <code>ACU–CCU–GAG–GAG</code>、Q は <code>ACU–CCU–GAA–GAG</code> となり、どちらも <strong>Thr – Pro – Glu – Glu</strong> を指定する。(b) ホモ接合で鎌状赤血球症になるのは R（6番目が <code>GTG</code> → mRNA <code>GUG</code> で疎水性バリンになる）である。Q は遺伝暗号の縮重により <code>GAA</code> も <code>GAG</code> と同じくグルタミン酸を指定するため、アミノ酸配列も立体構造も変わらない。",
          "(a) 把 DNA 有義鏈的 T 換成 U 後，P 的 mRNA 為 <code>ACU–CCU–GAG–GAG</code>，Q 為 <code>ACU–CCU–GAA–GAG</code>；兩者均翻譯為 <strong>Thr – Pro – Glu – Glu</strong>。(b) 若為純合子，個體 R 會患鐮狀細胞貧血（第 6 個密碼子 <code>GTG</code> → mRNA <code>GUG</code> → 變成疏水纈氨酸）。個體 Q 的血紅蛋白維持正常，是因為遺傳密碼具簡併性，<code>GAA</code> 與 <code>GAG</code> 同樣編碼谷氨酸，使一級結構完全不變。"
        )
      },

      /* q10: AHL MCQ diff 1 */
      {
        id: "d1-2-q10", type: "mcq", ahl: true, difficulty: 1, ref: "D1.2.12", paper: "1A",
        stem: L(
          "During eukaryotic transcription, where does RNA polymerase attach each incoming free ribonucleotide?",
          "真核生物の転写において、RNAポリメラーゼは入ってくる遊離リボヌクレオチドをどこに結合させるか。",
          "在真核生物轉錄過程中，RNA 聚合酶把每個進入的游離核糖核苷酸連接到哪個位置？"
        ),
        options: [
          L("By joining the 3′ –OH of the incoming ribonucleotide to the 5′ phosphate on deoxyribose of the growing RNA strand", "入ってくるリボヌクレオチドの 3′ –OH を、伸長中の RNA 鎖のデオキシリボース上の 5′ リン酸につなぐ", "把進入核糖核苷酸的 3′ –OH 連到延長中 RNA 鏈脫氧核糖上的 5′ 磷酸"),
          L("By joining the 5′ phosphate of the incoming ribonucleotide to the free 3′ –OH on ribose of the growing RNA strand", "入ってくるリボヌクレオチドの 5′ リン酸を、伸長中の RNA 鎖のリボース上の遊離 3′ –OH につなぐ", "把進入核糖核苷酸的 5′ 磷酸連到延長中 RNA 鏈核糖上的游離 3′ –OH"),
          L("By joining the 5′ phosphate of the incoming ribonucleotide to the 3′ –OH on deoxyribose of the growing RNA strand", "入ってくるリボヌクレオチドの 5′ リン酸を、伸長中の RNA 鎖のデオキシリボース上の 3′ –OH につなぐ", "把進入核糖核苷酸的 5′ 磷酸連到延長中 RNA 鏈脫氧核糖上的 3′ –OH"),
          L("By joining the 1′ nitrogenous base to the 3′ –OH of the promoter sequence", "1′ 塩基をプロモーター配列の 3′ –OH に直接つなぐ", "把 1′ 含氮鹼基連到啟動子序列的 3′ –OH 上")
        ],
        answer: 1,
        explanation: L(
          "B is correct: RNA polymerase synthesises RNA 5′→3′ by attaching the 5′ phosphate of an incoming ribonucleotide to the free 3′ –OH on the ribose sugar of the elongating RNA chain. C wrongly says deoxyribose (which applies to DNA replication).",
          "B が正解です。RNA ポリメラーゼは 5′→3′ 方向に合成し、入ってくるリボヌクレオチドの 5′ リン酸を伸長中の RNA 鎖の<strong>リボース</strong>上の遊離 3′ –OH に付加します。C はデオキシリボースとしている点が誤りです。",
          "B 正確：RNA 聚合酶沿 5′→3′ 合成，將進入核糖核苷酸的 5′ 磷酸接到正在延長 RNA 鏈<strong>核糖</strong>上的游離 3′ –OH。C 錯寫成脫氧核糖（那只適用於 DNA 複製）。"
        )
      },

      /* q11: AHL MULTI diff 2 */
      {
        id: "d1-2-q11", type: "multi", ahl: true, difficulty: 2, ref: "D1.2.14", paper: "1A",
        stem: L(
          "Which sequences are functional examples of non-coding DNA in eukaryotic genomes? Select all that apply.",
          "真核生物のゲノムにおいて機能をもつ非コード DNA の例として正しいものをすべて選べ。",
          "下列哪些是真核生物基因組中具有功能的非編碼 DNA 例子？(選出所有適用者)"
        ),
        options: [
          L("Promoters, enhancers and silencers that bind transcription factors to regulate gene expression", "転写因子が結合して遺伝子発現を調節するプロモーター・エンハンサー・サイレンサー", "結合轉錄因子以調控基因表現的啟動子、增強子和沉默子"),
          L("Telomeres protecting the ends of linear chromosomes during DNA replication", "DNA複製に伴う短縮から線状染色体の末端を保護するテロメア", "在 DNA 複製期間保護線性染色體末端的端粒"),
          L("Genes transcribed into tRNA and rRNA molecules for translation", "翻訳のために tRNA や rRNA 分子へと転写される遺伝子", "轉錄成翻譯所需的 tRNA 與 rRNA 分子之基因"),
          L("Exon triplets translated into the A and B chains of insulin", "インスリンの A 鎖と B 鎖へと翻訳されるエキソンの塩基配列", "翻譯成胰島素 A 鏈與 B 鏈的外顯子三聯體")
        ],
        answer: [0, 1, 2],
        explanation: L(
          "A, B and C are three of the five syllabus functions of non-coding DNA (alongside introns and tandem repeats). D describes protein-coding exons, not non-coding DNA.",
          "A・B・C はいずれも非コード DNA の 5 つの機能のうちの 3 つです（残り2つはイントロンとタンデムリピート）。D はポリペプチドをコードするエキソンなので誤りです。",
          "A、B 和 C 是非編碼 DNA 五大功能中的三項（其餘兩項為內含子與串聯重複序列）。D 描述的是編碼蛋白質的外顯子，不屬非編碼 DNA。"
        )
      },

      /* q12: AHL MCQ diff 2 */
      {
        id: "d1-2-q12", type: "mcq", ahl: true, difficulty: 2, ref: "D1.2.15–17", paper: "1A",
        stem: L(
          "During the initiation of translation in a eukaryotic cell, which event occurs directly at the ribosomal P site?",
          "真核細胞における翻訳開始の際、リボソームの P 部位で直接起こる出来事はどれか。",
          "在真核細胞翻譯起始過程中，哪項事件直接在核糖體 P 位點發生？"
        ),
        options: [
          L("RNA polymerase binds to the promoter sequence upstream of the gene.", "RNA ポリメラーゼが遺伝子上流のプロモーター配列に結合する。", "RNA 聚合酶結合到基因上游的啟動子序列。"),
          L("The initiator tRNA carrying methionine pairs with the start codon AUG before the large subunit completes the complex.", "メチオニンを運ぶ開始 tRNA が開始コドン AUG に結合し、その後大サブユニットが結合して開始複合体が完成する。", "攜帶甲硫氨酸的起始 tRNA 與起始密碼子 AUG 配對，隨後大亞基結合完成複合體組裝。"),
          L("Introns are excised from pre-mRNA and exons are spliced together.", "pre-mRNA からイントロンが切り出され、エキソンが連結される。", "內含子從前體 mRNA 被切除，外顯子接合成成熟 mRNA。"),
          L("A stop codon (UAG) binds a tRNA carrying C-peptide to release the polypeptide.", "終止コドン (UAG) に C ペプチドを運ぶ tRNA が結合してポリペプチドが遊離する。", "終止密碼子 (UAG) 與攜帶 C 肽的 tRNA 結合並釋出多肽。")
        ],
        answer: 1,
        explanation: L(
          "B is correct: after the small ribosomal subunit scans to AUG, the initiator tRNA (Met) binds directly into the P site, and the large ribosomal subunit joins to complete initiation. A and C are nuclear transcription/processing events; D is false because stop codons have no tRNA.",
          "B が正解です。小サブユニットが AUG を認識すると、メチオニンを運ぶ開始 tRNA が直接 P 部位に入り、続いて大サブユニットが結合します。A と C は核内の現象、D は終止コドンに tRNA が対応しないため誤りです。",
          "B 正確：小亞基掃描找到 AUG 後，攜帶甲硫氨酸的起始 tRNA 直接結合在 P 位點，然後大亞基加入完成起始複合體。A 和 C 發生在細胞核內；D 錯誤，因終止密碼子沒有對應的 tRNA。"
        )
      },

      /* q13: AHL ORDER diff 2 */
      {
        id: "d1-2-q13", type: "order", ahl: true, difficulty: 2, ref: "D1.2.18", paper: "1A",
        stem: L(
          "Arrange the stages converting newly translated preproinsulin into active secreted insulin in chronological order.",
          "翻訳されたばかりのプレプロインスリンが活性型インスリンに変換される過程を、正しい順に並べよ。",
          "將剛翻譯出的前胰島素原轉化為具活性胰島素的步驟按正確時間先後排列。"
        ),
        items: [
          L("Preproinsulin is translated as a single polypeptide with an N-terminal signal peptide entering the ER lumen.", "N末端のシグナルペプチドをもつ1本鎖のプレプロインスリンが翻訳され、小胞体内腔に入る。", "翻譯出帶有 N 端訊號肽的單鏈前胰島素原並進入內質網腔。"),
          L("The signal peptide is cleaved off inside the ER lumen, converting preproinsulin into proinsulin.", "小胞体内腔でシグナルペプチドが切断され、プロインスリンになる。", "在內質網腔內切除訊號肽，使其轉化為胰島素原。"),
          L("Proinsulin folds and forms covalent disulfide bridges (S–S) between cysteine residues.", "プロインスリンが折りたたまれ、システイン残基間に共有結合のジスルフィド結合 (S–S) が形成される。", "胰島素原摺疊並在半胱氨酸殘基之間形成共價二硫鍵 (S–S)。"),
          L("The middle C-peptide is excised by proteases, leaving functional insulin composed of linked A and B chains.", "中央の C ペプチドがプロテアーゼで切り出され、A鎖とB鎖からなる活性型インスリンが完成する。", "蛋白酶切除中間的 C 肽，留下由二硫鍵相連的 A 鏈與 B 鏈組成活性胰島素。")
        ],
        explanation: L(
          "Insulin maturation proceeds sequentially: preproinsulin enters ER via signal peptide → signal peptide cleaved to proinsulin → folding & disulfide bridges form → C-peptide excised to yield active A + B chain insulin.",
          "インスリンの成熟は「プレプロインスリン合成 → シグナルペプチド切断でプロインスリンへ → 折りたたみとジスルフィド結合形成 → Cペプチド切除で活性型インスリン完成」の順に進みます。",
          "胰島素成熟依序為：前胰島素原藉訊號肽進入內質網 → 切除訊號肽得胰島素原 → 摺疊並形成二硫鍵 → 切除 C 肽得出 A + B 鏈活性胰島素。"
        )
      },

      /* q14: AHL SHORT Paper 2 diff 3 */
      {
        id: "d1-2-q14", type: "short", ahl: true, difficulty: 3, ref: "D1.2.15–16", paper: "2",
        commandTerm: "Explain", marks: 5,
        stem: L(
          "Explain how eukaryotic cells process pre-mRNA into mature mRNA, and how one eukaryotic gene can give rise to several different polypeptides.",
          "真核細胞が pre-mRNA を成熟 mRNA へ加工する仕組みと、1つの真核生物遺伝子から複数の異なるポリペプチドがつくられる仕組みを説明せよ。",
          "解釋真核細胞如何把前體 mRNA 加工成成熟 mRNA，以及單一真核基因如何產生多種不同的多肽。"
        ),
        markscheme: [
          L("A 5′ cap (modified guanine nucleotide) is added to protect the 5′ end and aid ribosome attachment", "5′ 末端に 5′ キャップ（修飾グアニン）が付加され、分解保護とリボソーム結合を助ける", "在 5′ 端加上 5′ 端帽（修飾鳥嘌呤核苷酸）以保護 mRNA 並協助核糖體結合"),
          L("A 3′ poly-A tail is added to protect against cytoplasmic nuclease digestion / extend mRNA lifespan", "3′ 末端にポリ A テールが付加され、細胞質での分解を防ぎ寿命を延ばす", "在 3′ 端加上多聚腺苷酸尾 (poly-A tail) 以抵抗胞質核酸酶降解及延長壽命"),
          L("RNA splicing inside the nucleus removes non-coding introns and joins exons together", "核内での RNA スプライシングにより非コードのイントロンが除去され、エキソン同士が連結される", "細胞核內的 RNA 剪接切除不編碼的內含子並連接外顯子"),
          L("Alternative splicing joins different combinations of exons (skipping or retaining particular exons) from the same pre-mRNA", "選択的スプライシングにより、同じ pre-mRNA から異なるエキソンの組み合わせで成熟 mRNA がつくられる", "選擇性剪接會從同一前體 mRNA 保留或跳過不同外顯子並接合成不同組合"),
          L("This produces distinct mature mRNAs that translate into multiple protein variants / isoforms", "これにより複数の異なる成熟 mRNA が生じ、それぞれ異なるタンパク質アイソフォームへと翻訳される", "從而產生多種不同的成熟 mRNA，翻譯出多個蛋白質異構體 (isoforms)")
        ],
        modelAnswer: L(
          "Inside the eukaryotic nucleus, pre-mRNA undergoes three post-transcriptional modifications: a 5′ cap is added to aid ribosome binding and prevent 5′ decay, a 3′ poly-A tail is added to slow cytoplasmic degradation, and RNA splicing removes non-coding introns while joining exons. Through alternative splicing, cells can include or skip specific exons in different combinations from the same pre-mRNA, generating multiple distinct mature mRNAs that are translated into different protein isoforms.",
          "真核細胞の核内では、pre-mRNA に 3 つの転写後修飾が起こる。5′ 末端に 5′ キャップが付加されて分解を防ぎリボソーム結合を助け、3′ 末端にポリ A テールが付加されて細胞質での分解を遅らせ、さらに RNA スプライシングによって非コードのイントロンが切り出されてエキソンが連結される。選択的スプライシングにより同じ pre-mRNA からエキソンの組み合わせを変えることで、1つの遺伝子から複数の異なる成熟 mRNA と多様なタンパク質アイソフォームがつくられる。",
          "在真核細胞核內，前體 mRNA 會經歷三項轉錄後修飾：5′ 端加上 5′ 端帽以防降解並促進核糖體結合；3′ 端加上多聚腺苷酸尾以延緩胞質降解；並透過 RNA 剪接切除內含子、連接外顯子。藉選擇性剪接，細胞可按不同組合保留或跳過同一前體 mRNA 的特定外顯子，產生多條不同的成熟 mRNA 並翻譯成多種蛋白質異構體。"
        )
      },

      /* q15: AHL SHORT Paper 1B DATA TABLE ALTERNATIVE SPLICING diff 3 */
      {
        id: "d1-2-q15", type: "short", ahl: true, difficulty: 3, ref: "D1.2.15–16", paper: "1B",
        commandTerm: "Deduce", marks: 4,
        data: L(
          "<p>A single eukaryotic gene contains <strong>4 exons</strong> (E1–E4) separated by <strong>3 introns</strong> (I1–I3). Lengths in nucleotides (nt) are shown below alongside mature mRNAs isolated from liver and brain cells (illustrative data).</p>" +
          "<table><tr><th>Region</th><th>E1</th><th>I1</th><th>E2</th><th>I2</th><th>E3</th><th>I3</th><th>E4</th></tr>" +
          "<tr><td><strong>Length / nt</strong></td><td>150</td><td>800</td><td>240</td><td>1 200</td><td>180</td><td>600</td><td>330</td></tr></table>" +
          "<table><tr><th>Tissue</th><th>Mature coding sequence length (excluding 5′ cap & 3′ poly-A)</th><th>Exons detected</th></tr>" +
          "<tr><td><strong>Liver</strong></td><td>720 nt</td><td>E1, E2, E4</td></tr>" +
          "<tr><td><strong>Brain</strong></td><td>660 nt</td><td>?</td></tr></table>",
          "<p>ある真核生物の単一遺伝子は、<strong>3 つのイントロン</strong> (I1–I3) で隔てられた <strong>4 つのエキソン</strong> (E1–E4) からなる。各領域の長さ（ヌクレオチド数 nt）と、肝臓・脳細胞から得られた成熟 mRNA のデータを示す（説明用データ）。</p>" +
          "<table><tr><th>領域</th><th>E1</th><th>I1</th><th>E2</th><th>I2</th><th>E3</th><th>I3</th><th>E4</th></tr>" +
          "<tr><td><strong>長さ / nt</strong></td><td>150</td><td>800</td><td>240</td><td>1 200</td><td>180</td><td>600</td><td>330</td></tr></table>" +
          "<table><tr><th>組織</th><th>成熟コード配列長 (5′キャップ・ポリAテール除く)</th><th>検出されたエキソン</th></tr>" +
          "<tr><td><strong>肝臓</strong></td><td>720 nt</td><td>E1, E2, E4</td></tr>" +
          "<tr><td><strong>脳</strong></td><td>660 nt</td><td>?</td></tr></table>",
          "<p>某單一真核基因含有被 <strong>3 個內含子</strong> (I1–I3) 分隔的 <strong>4 個外顯子</strong> (E1–E4)。下表列出各段長度（核苷酸數 nt）及從肝臟與腦細胞分離出的成熟 mRNA 數據（示意數據）。</p>" +
          "<table><tr><th>區段</th><th>E1</th><th>I1</th><th>E2</th><th>I2</th><th>E3</th><th>I3</th><th>E4</th></tr>" +
          "<tr><td><strong>長度 / nt</strong></td><td>150</td><td>800</td><td>240</td><td>1 200</td><td>180</td><td>600</td><td>330</td></tr></table>" +
          "<table><tr><th>組織</th><th>成熟編碼序列長度（不含 5′ 端帽與 3′ poly-A）</th><th>檢測到的外顯子</th></tr>" +
          "<tr><td><strong>肝臟</strong></td><td>720 nt</td><td>E1, E2, E4</td></tr>" +
          "<tr><td><strong>腦</strong></td><td>660 nt</td><td>?</td></tr></table>"
        ),
        stem: L(
          "(a) Calculate the total length of the unspliced pre-mRNA (excluding 5′ cap and poly-A tail), and identify which exons are present in the Brain mature mRNA. [2] (b) Explain why Liver and Brain cells transcribe the same gene yet produce mature mRNAs of different lengths. [2]",
          "(a) スプライシング前の pre-mRNA 全長（5′キャップとポリAテール除く）を計算し、脳の成熟 mRNA に含まれるエキソンを特定せよ。[2] (b) 肝臓と脳の細胞が同じ遺伝子を転写しながら異なる長さの成熟 mRNA をつくる理由を説明せよ。[2]",
          "(a) 計算未剪接前體 mRNA 的總長度（不含 5′ 端帽與 poly-A 尾），並推斷腦細胞成熟 mRNA 中含有哪些外顯子。[2] (b) 解釋為何肝臟與腦細胞轉錄同一基因卻產生不同長度的成熟 mRNA。[2]"
        ),
        markscheme: [
          L("Pre-mRNA length = 150 + 800 + 240 + 1 200 + 180 + 600 + 330 = 3 500 nt", "pre-mRNA 全長 = 150 + 800 + 240 + 1 200 + 180 + 600 + 330 = 3 500 nt", "前體 mRNA 長度 = 150 + 800 + 240 + 1 200 + 180 + 600 + 330 = 3 500 nt"),
          L("Brain mature mRNA contains exons E1, E3 and E4 (150 + 180 + 330 = 660 nt; E2 skipped)", "脳の成熟 mRNA に含まれるエキソンは E1, E3, E4（150 + 180 + 330 = 660 nt；E2 が除かれている）", "腦細胞成熟 mRNA 含外顯子 E1、E3 和 E4（150 + 180 + 330 = 660 nt；跳過了 E2）"),
          L("All introns (I1, I2, I3) are removed during RNA splicing in both tissues", "どちらの組織でも RNA スプライシングですべてのイントロン (I1–I3) が除去される", "兩種組織在 RNA 剪接時均會切除所有內含子 (I1–I3)"),
          L("Alternative splicing retains different combinations of exons (E2 kept in liver, E3 kept in brain) to produce tissue-specific protein isoforms", "選択的スプライシングにより組織ごとに残すエキソンの組み合わせが異なるため（肝臓は E2、脳は E3）、組織特異的なタンパク質アイソフォームがつくられる", "藉選擇性剪接，不同組織保留不同外顯子組合（肝保留 E2、腦保留 E3），從而產生組織特異的蛋白質異構體")
        ],
        modelAnswer: L(
          "(a) Pre-mRNA length = 150 + 800 + 240 + 1 200 + 180 + 600 + 330 = 3 500 nt. For Brain mRNA (660 nt), 150 + 180 + 330 = 660 nt, so it contains exons E1, E3 and E4 (with E2 excluded). (b) During nuclear processing, both cell types remove all three introns by RNA splicing, but alternative splicing combines different exons (retaining E2 in liver versus E3 in brain) to generate distinct mature mRNAs and protein isoforms suited to each tissue.",
          "(a) pre-mRNA 全長 = 150 + 800 + 240 + 1 200 + 180 + 600 + 330 = 3 500 nt。脳の成熟 mRNA（660 nt）は 150 + 180 + 330 = 660 nt となるため、エキソン E1・E3・E4 からなる（E2 をスキップ）。(b) どちらの組織でもすべてのイントロンがスプライシングで除去されるが、選択的スプライシングによって残すエキソンの組み合わせ（肝臓では E2、脳では E3）を変えることで、組織の働きに適した異なる長さの mRNA とタンパク質アイソフォームが生じる。",
          "(a) 前體 mRNA 總長 = 150 + 800 + 240 + 1 200 + 180 + 600 + 330 = 3 500 nt。腦細胞成熟 mRNA（660 nt）剛好為 150 + 180 + 330 = 660 nt，故含外顯子 E1、E3 及 E4（跳過了 E2）。(b) 兩種組織雖都會藉 RNA 剪接切除全部三個內含子，但透過選擇性剪接各自保留不同外顯子組合（肝臟保留 E2，腦部保留 E3），從而產生適合不同組織的成熟 mRNA 與蛋白質異構體。"
        )
      },

      /* q16: AHL SHORT Paper 2 PROTEASOME + PROMOTER diff 3 */
      {
        id: "d1-2-q16", type: "short", ahl: true, difficulty: 3, ref: "D1.2.13, D1.2.19", paper: "2",
        commandTerm: "Explain", marks: 4,
        stem: L(
          "Explain how cells regulate protein levels both at the start of transcription (promoters and transcription factors) and after proteins have served their function (proteasomes).",
          "細胞がタンパク質の発現量を、転写開始段階（プロモーターと転写因子）および役割を終えた後の段階（プロテアソーム）の両方で調節する仕組みを説明せよ。",
          "解釋細胞如何同時在轉錄起始階段（啟動子與轉錄因子）以及蛋白質完成任務之後（蛋白酶體）調控蛋白質水平。"
        ),
        markscheme: [
          L("At transcription initiation, activator or repressor transcription factors bind to the non-transcribed promoter (or regulatory sequences) upstream of a gene", "転写開始段階では、活性化因子または抑制因子などの転写因子が遺伝子上流の非転写プロモーター（や制御配列）に結合する", "在轉錄起始時，激活因子或阻遏因子等轉錄因子結合至基因上游不被轉錄的啟動子（或調控序列）"),
          L("Activators recruit RNA polymerase to increase mRNA synthesis, whereas repressors block RNA polymerase binding to switch transcription off", "活性化因子は RNA ポリメラーゼを呼び込んで mRNA 合成を増やし、抑制因子は結合を阻害して転写を止める", "激活因子招募 RNA 聚合酶以增加 mRNA 合成，阻遏因子則阻擋其結合以關閉轉錄"),
          L("Once proteins are misfolded, damaged, or no longer needed, tagged intracellular proteins enter barrel-shaped proteasomes", "折りたたみに失敗したタンパク質や役割を終えた細胞内タンパク質は、標識されてたる状のプロテアソームに取り込まれる", "當胞內蛋白質摺疊錯誤、受損或不再需要時，被標記的蛋白質會進入桶狀蛋白酶體"),
          L("Proteasomes hydrolyse peptide bonds back into free amino acids, removing the protein and recycling amino acids for new polypeptide synthesis", "プロテアソームがペプチド結合を加水分解して遊離アミノ酸に戻すことでタンパク質を除去し、新しいポリペプチド合成にアミノ酸を再利用する", "蛋白酶體水解斷開肽鍵並分解回游離氨基酸，藉此移除舊蛋白並回收氨基酸以合成新多肽")
        ],
        modelAnswer: L(
          "At the start of gene expression, transcription factors bind to the non-transcribed promoter sequence upstream of a gene: activator proteins help recruit RNA polymerase to increase transcription, whereas repressor proteins block RNA polymerase to keep the gene switched off. Once proteins become damaged or finish a temporary regulatory task, they are tagged and fed into barrel-shaped proteasomes, which hydrolyse their peptide bonds back into free amino acids so protein concentration drops rapidly and amino acids can be recycled into new polypeptides.",
          "遺伝子発現の開始段階では、転写因子が遺伝子上流の非転写プロモーターに結合し、活性化因子は RNA ポリメラーゼを呼び込んで転写を促進する一方、抑制因子は結合を妨げて転写を抑える。一方、役割を終えた調節タンパク質や損傷したタンパク質は、標識を付けられてたる状のプロテアソーム内へ取り込まれ、ペプチド結合が加水分解されて遊離アミノ酸へ戻る。これにより不要なタンパク質の量が速やかに下がるとともに、アミノ酸が新しいタンパク質合成に再利用される。",
          "在基因表現的起始階段，轉錄因子結合至基因上游不被轉錄的啟動子：激活因子招募 RNA 聚合酶以促進轉錄，阻遏因子則阻擋 RNA 聚合酶令基因維持關閉。另一方面，當蛋白質受損或完成暫時性調控任務後，會被標記並送入桶狀蛋白酶體，其肽鍵被水解回游離氨基酸，從而迅速降低該蛋白濃度並回收氨基酸供核糖體合成新多肽。"
        )
      }
    ]
  });
})();
