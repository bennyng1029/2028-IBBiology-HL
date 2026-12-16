/* D2.2 Gene expression — AHL-only subtopic. Content written from the IB guide (first assessment 2025). */
(function () {
  var L = function (en, ja, zh) { return { en: en, ja: ja, zh: zh }; };

  /* ---- Scaled inline SVG 1: Transcriptional regulation via promoters, enhancers (DNA looping) and silencers ---- */
  function transcriptionLoopSvg(lang) {
    var T = {
      aria: {
        en: "Diagram showing an enhancer with bound activator proteins looping DNA to contact the promoter and recruit RNA polymerase, contrasted with a silencer bound by a repressor",
        ja: "活性化因子が結合したエンハンサーがDNAループ形成によってプロモーターとRNAポリメラーゼに接近し転写を促進する一方、抑制因子がサイレンサーに結合して抑制する模式図",
        zh: "顯示結合激活蛋白的增強子透過 DNA 成環接觸啟動子並招募 RNA 聚合酶以促進轉錄，而沉默子結合阻遏蛋白以抑制轉錄的示意圖"
      },
      enh: { en: "Enhancer", ja: "エンハンサー", zh: "增強子" },
      act: { en: "Activator (TF)", ja: "活性化因子 (TF)", zh: "激活因子 (TF)" },
      sil: { en: "Silencer", ja: "サイレンサー", zh: "沉默子" },
      rep: { en: "Repressor (TF)", ja: "抑制因子 (TF)", zh: "阻遏蛋白 (TF)" },
      prom: { en: "Promoter", ja: "プロモーター", zh: "啟動子" },
      rnapol: { en: "RNA polymerase", ja: "RNAポリメラーゼ", zh: "RNA 聚合酶" },
      gene: { en: "Coding region → mRNA", ja: "コード領域 → mRNA", zh: "編碼區 → mRNA" },
      loop: { en: "DNA looping", ja: "DNA ループ形成", zh: "DNA 成環" }
    };
    var mk = "d22-arr1-" + lang;
    return '<figure><svg viewBox="0 0 460 220" width="100%" style="max-width:540px;height:auto;font-family:var(--font-body,sans-serif)" role="img" aria-label="' + T.aria[lang] + '">' +
      '<defs><marker id="' + mk + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-2,#364254)"/></marker></defs>' +
      '<rect x="6" y="6" width="448" height="208" rx="6" fill="var(--surface-2,#edf1f6)" stroke="var(--line,#d3dae5)"/>' +
      /* Looped DNA strand */
      '<path d="M 24 150 L 90 150 C 55 150, 35 60, 120 44 C 200 30, 225 102, 225 130 C 225 150, 240 150, 434 150" fill="none" stroke="var(--ink-2,#364254)" stroke-width="3.2" stroke-linecap="round"/>' +
      /* Enhancer segment on loop */
      '<path d="M 96 52 C 110 46, 128 43, 148 44" fill="none" stroke="var(--good,#14724a)" stroke-width="6.5" stroke-linecap="round"/>' +
      '<text x="122" y="30" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--good,#14724a)">' + T.enh[lang] + '</text>' +
      /* Activator proteins contacting promoter complex */
      '<ellipse cx="145" cy="70" rx="22" ry="13" fill="var(--good-soft,#ddf2e6)" stroke="var(--good,#14724a)" stroke-width="1.8"/>' +
      '<text x="145" y="74" font-size="9.5" font-weight="600" text-anchor="middle" fill="var(--ink,#101826)">' + T.act[lang] + '</text>' +
      /* Silencer region on left */
      '<line x1="36" y1="150" x2="78" y2="150" stroke="var(--bad,#b93227)" stroke-width="6.5"/>' +
      '<text x="57" y="172" font-size="10" font-weight="700" text-anchor="middle" fill="var(--bad,#b93227)">' + T.sil[lang] + '</text>' +
      '<rect x="33" y="114" width="48" height="22" rx="10" fill="var(--bad-soft,#fae5e2)" stroke="var(--bad,#b93227)" stroke-width="1.6"/>' +
      '<text x="57" y="128" font-size="9" font-weight="600" text-anchor="middle" fill="var(--bad,#b93227)">' + T.rep[lang] + '</text>' +
      /* Promoter & RNA pol */
      '<line x1="218" y1="150" x2="288" y2="150" stroke="var(--accent,#0a6c7d)" stroke-width="7"/>' +
      '<text x="253" y="172" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--accent-ink,#075363)">' + T.prom[lang] + '</text>' +
      '<ellipse cx="256" cy="128" rx="44" ry="20" fill="var(--ahl-soft,#eee9fb)" stroke="var(--ahl,#6238cc)" stroke-width="2"/>' +
      '<text x="256" y="132" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--ahl,#6238cc)">' + T.rnapol[lang] + '</text>' +
      /* Interaction bridge from activator to promoter/RNApol */
      '<path d="M 167 74 C 190 88, 204 106, 214 118" fill="none" stroke="var(--good,#14724a)" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#' + mk + ')"/>' +
      '<text x="115" y="110" font-size="9.5" font-style="italic" text-anchor="middle" fill="var(--muted,#566376)">' + T.loop[lang] + '</text>' +
      /* Coding region & mRNA arrow */
      '<line x1="306" y1="150" x2="424" y2="150" stroke="var(--theme-d,#9c4808)" stroke-width="6"/>' +
      '<text x="365" y="172" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--theme-d,#9c4808)">' + T.gene[lang] + '</text>' +
      '<path d="M 304 128 L 388 128" fill="none" stroke="var(--good,#14724a)" stroke-width="2.2" marker-end="url(#' + mk + ')"/>' +
      '<text x="350" y="118" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--good,#14724a)">5′ → 3′ mRNA</text>' +
      '</svg><figcaption>' + {
        en: "Activators bound to distant enhancers contact the promoter via DNA looping to recruit RNA polymerase and boost transcription, whereas repressors binding silencers inhibit transcription.",
        ja: "離れたエンハンサーに結合した活性化因子は DNA ループ形成でプロモーターへ接触し RNA ポリメラーゼを呼び込んで転写を促進し、サイレンサーの抑制因子は転写を阻害する。",
        zh: "結合在遠端增強子上的激活因子藉 DNA 成環接觸啟動子並招募 RNA 聚合酶以提升轉錄速率；沉默子上的阻遏蛋白則抑制轉錄。"
      }[lang] + '</figcaption></figure>';
  }

  /* ---- Scaled inline SVG 2: Epigenetic chromatin states (DNA methylation + histone acetylation) ---- */
  function epigeneticChromatinSvg(lang) {
    var T = {
      aria: {
        en: "Diagram comparing active open euchromatin with acetylated histones and unmethylated promoter DNA against silenced condensed heterochromatin with methylated promoter cytosines and deacetylated histones",
        ja: "ヒストンがアセチル化されプロモーターが非メチル化の開いた活性クロマチンと、プロモーターがメチル化されヒストンが脱アセチル化された凝縮・不活性クロマチンを比較する図",
        zh: "比較組蛋白乙醯化且啟動子未甲基化的鬆散活躍染色質，與啟動子甲基化且組蛋白去乙醯化的緊密沉默染色質示意圖"
      },
      actTitle: { en: "Active gene (open chromatin)", ja: "活性遺伝子（緩んだクロマチン）", zh: "活躍基因（鬆散染色質）" },
      silTitle: { en: "Silenced gene (condensed chromatin)", ja: "抑制遺伝子（凝縮したクロマチン）", zh: "沉默基因（緊密染色質）" },
      acTag: { en: "Histone acetylation (−Ac)", ja: "ヒストンアセチル化 (−Ac)", zh: "組蛋白乙醯化 (−Ac)" },
      acDesc: { en: "Neutralises + tail charge → loose DNA", ja: "正電荷を中和 → DNA が緩む", zh: "中和正電荷 → DNA 鬆開" },
      unmeth: { en: "Unmethylated promoter: RNA pol binds", ja: "非メチル化プロモーター：RNA pol 結合", zh: "未甲基化啟動子：RNA 聚合酶結合" },
      meTag: { en: "Promoter DNA methylation (−CH₃)", ja: "プロモーターDNAメチル化 (−CH₃)", zh: "啟動子 DNA 甲基化 (−CH₃)" },
      deac: { en: "Deacetylated + histone tails", ja: "脱アセチル化 (+ 電荷ヒストン尾)", zh: "去乙醯化（帶正電組蛋白尾）" },
      blocked: { en: "Tightly wound → transcription blocked", ja: "強固に凝縮 → 転写が遮断", zh: "緊密纏繞 → 轉錄受阻" }
    };
    return '<figure><svg viewBox="0 0 460 230" width="100%" style="max-width:540px;height:auto;font-family:var(--font-body,sans-serif)" role="img" aria-label="' + T.aria[lang] + '">' +
      /* Top box: Active chromatin */
      '<rect x="6" y="6" width="448" height="104" rx="6" fill="var(--good-soft,#ddf2e6)" stroke="var(--good,#14724a)" stroke-width="1.4"/>' +
      '<text x="18" y="24" font-size="11.5" font-weight="700" fill="var(--good,#14724a)">' + T.actTitle[lang] + '</text>' +
      /* Spaced nucleosomes */
      '<circle cx="62" cy="60" r="16" fill="var(--surface,#ffffff)" stroke="var(--accent,#0a6c7d)" stroke-width="2"/>' +
      '<circle cx="192" cy="60" r="16" fill="var(--surface,#ffffff)" stroke="var(--accent,#0a6c7d)" stroke-width="2"/>' +
      '<circle cx="388" cy="60" r="16" fill="var(--surface,#ffffff)" stroke="var(--accent,#0a6c7d)" stroke-width="2"/>' +
      /* Acetyl tags on histone tails */
      '<g fill="var(--good,#14724a)" font-size="8.5" font-weight="700">' +
      '<line x1="62" y1="44" x2="62" y2="33" stroke="var(--good,#14724a)" stroke-width="1.6"/><rect x="49" y="26" width="26" height="12" rx="3" fill="var(--surface,#ffffff)" stroke="var(--good,#14724a)"/><text x="62" y="35" text-anchor="middle">Ac</text>' +
      '<line x1="192" y1="44" x2="192" y2="33" stroke="var(--good,#14724a)" stroke-width="1.6"/><rect x="179" y="26" width="26" height="12" rx="3" fill="var(--surface,#ffffff)" stroke="var(--good,#14724a)"/><text x="192" y="35" text-anchor="middle">Ac</text>' +
      '<line x1="388" y1="44" x2="388" y2="33" stroke="var(--good,#14724a)" stroke-width="1.6"/><rect x="375" y="26" width="26" height="12" rx="3" fill="var(--surface,#ffffff)" stroke="var(--good,#14724a)"/><text x="388" y="35" text-anchor="middle">Ac</text>' +
      '</g>' +
      /* Loose DNA & accessible promoter */
      '<path d="M 22 60 L 46 60 M 78 60 L 176 60 M 208 60 L 372 60 M 404 60 L 438 60" fill="none" stroke="var(--ink-2,#364254)" stroke-width="2.5"/>' +
      '<rect x="242" y="48" width="90" height="24" rx="12" fill="var(--ahl-soft,#eee9fb)" stroke="var(--ahl,#6238cc)" stroke-width="1.8"/>' +
      '<text x="287" y="64" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--ahl,#6238cc)">RNA pol</text>' +
      '<text x="128" y="96" font-size="9.5" font-weight="600" text-anchor="middle" fill="var(--ink,#101826)">' + T.acTag[lang] + ' · ' + T.acDesc[lang] + '</text>' +
      '<text x="335" y="96" font-size="9.5" font-weight="600" text-anchor="middle" fill="var(--good,#14724a)">' + T.unmeth[lang] + '</text>' +

      /* Bottom box: Silenced chromatin */
      '<rect x="6" y="120" width="448" height="104" rx="6" fill="var(--bad-soft,#fae5e2)" stroke="var(--bad,#b93227)" stroke-width="1.4"/>' +
      '<text x="18" y="138" font-size="11.5" font-weight="700" fill="var(--bad,#b93227)">' + T.silTitle[lang] + '</text>' +
      /* Tightly packed nucleosomes */
      '<circle cx="150" cy="172" r="16" fill="var(--surface,#ffffff)" stroke="var(--bad,#b93227)" stroke-width="2"/>' +
      '<circle cx="192" cy="172" r="16" fill="var(--surface,#ffffff)" stroke="var(--bad,#b93227)" stroke-width="2"/>' +
      '<circle cx="234" cy="172" r="16" fill="var(--surface,#ffffff)" stroke="var(--bad,#b93227)" stroke-width="2"/>' +
      '<circle cx="276" cy="172" r="16" fill="var(--surface,#ffffff)" stroke="var(--bad,#b93227)" stroke-width="2"/>' +
      '<circle cx="318" cy="172" r="16" fill="var(--surface,#ffffff)" stroke="var(--bad,#b93227)" stroke-width="2"/>' +
      /* Positive charges on deacetylated histones + methyl groups on DNA */
      '<g font-size="10" font-weight="700" fill="var(--bad,#b93227)" text-anchor="middle">' +
      '<text x="150" y="176">+</text><text x="192" y="176">+</text><text x="234" y="176">+</text><text x="276" y="176">+</text><text x="318" y="176">+</text>' +
      '</g>' +
      '<path d="M 60 172 L 400 172" fill="none" stroke="var(--ink-2,#364254)" stroke-width="2.5"/>' +
      '<g fill="var(--theme-d,#9c4808)" font-size="8" font-weight="700">' +
      '<rect x="164" y="146" width="28" height="13" rx="3" fill="var(--surface,#ffffff)" stroke="var(--bad,#b93227)"/><text x="178" y="156" text-anchor="middle">CH₃</text>' +
      '<rect x="242" y="146" width="28" height="13" rx="3" fill="var(--surface,#ffffff)" stroke="var(--bad,#b93227)"/><text x="256" y="156" text-anchor="middle">CH₃</text>' +
      '<rect x="284" y="146" width="28" height="13" rx="3" fill="var(--surface,#ffffff)" stroke="var(--bad,#b93227)"/><text x="298" y="156" text-anchor="middle">CH₃</text>' +
      '</g>' +
      '<text x="130" y="210" font-size="9.5" font-weight="600" text-anchor="middle" fill="var(--bad,#b93227)">' + T.meTag[lang] + '</text>' +
      '<text x="335" y="210" font-size="9.5" font-weight="600" text-anchor="middle" fill="var(--ink,#101826)">' + T.deac[lang] + ' · ' + T.blocked[lang] + '</text>' +
      '</svg><figcaption>' + {
        en: "Epigenetic tags regulate transcription without altering the DNA base sequence: histone acetylation loosens chromatin to permit RNA polymerase binding, whereas promoter DNA methylation and histone deacetylation compact chromatin and silence the gene.",
        ja: "エピジェネティック標識は DNA の塩基配列を変えずに転写を調節する。ヒストンアセチル化はクロマチンを緩めて RNA ポリメラーゼの結合を許し、プロモーター DNA のメチル化とヒストン脱アセチル化はクロマチンを凝縮させて遺伝子を沈黙させる。",
        zh: "表觀遺傳標記在不改變 DNA 鹼基序列下調控轉錄：組蛋白乙醯化令染色質鬆開以便 RNA 聚合酶結合；啟動子 DNA 甲基化與組蛋白去乙醯化則令染色質緊縮並使基因沉默。"
      }[lang] + '</figcaption></figure>';
  }

  /* ---- Scaled inline SVG 3: Paper 1B Q14 mRNA poly-A tail length & nuclease degradation graph ---- */
  function q14MrnaDecaySvg(lang) {
    var T = {
      aria: {
        en: "Line graph showing percentage of intact mRNA remaining over 8 hours for Transcript P (250-A tail), Transcript Q (25-A tail) and Transcript Q plus cytoplasmic nuclease inhibitor",
        ja: "転写産物 P（250-A 鎖）、転写産物 Q（25-A 鎖）、および細胞質ヌクレアーゼ阻害剤を加えた Q における8時間の残存 mRNA 割合（％）のグラフ",
        zh: "顯示轉錄本 P（250-A 尾）、轉錄本 Q（25-A 尾）及加入胞質核酸酶抑制劑的 Q 在 8 小時內完整 mRNA 剩餘百分率的折線圖"
      },
      yLbl: { en: "Intact mRNA remaining (%)", ja: "残存する完全な mRNA (%)", zh: "完整 mRNA 剩餘百分率 (%)" },
      xLbl: { en: "Time after stopping new transcription (h)", ja: "新規転写停止後の時間 (h)", zh: "停止新轉錄後的時間 (h)" },
      tP: { en: "Transcript P (250-A tail)", ja: "転写産物 P (250-A 鎖)", zh: "轉錄本 P (250-A 尾)" },
      tQ: { en: "Transcript Q (25-A tail)", ja: "転写産物 Q (25-A 鎖)", zh: "轉錄本 Q (25-A 尾)" },
      tQi: { en: "Q + nuclease inhibitor", ja: "Q + ヌクレアーゼ阻害剤", zh: "Q + 核酸酶抑制劑" },
      cap: {
        en: "Degradation of two mRNAs encoding identical polypeptides in mammalian cytoplasm after new transcription was blocked at t = 0 (illustrative data).",
        ja: "t = 0 で新たな転写を遮断した後の哺乳類細胞質における、同一ポリペプチドをコードする2種の mRNA の分解曲線（説明用データ）。",
        zh: "在 t = 0 阻斷新轉錄後，哺乳類細胞質內編碼同一多肽的兩種 mRNA 降解曲線（示意數據）。"
      }
    };
    /* x: 54..414 (45 px per hour, 0..8 h); y: 180 (0%) to 30 (100%), 1.5 px per % */
    return '<figure><svg viewBox="0 0 440 245" width="100%" style="max-width:520px;height:auto;font-family:var(--font-body,sans-serif)" role="img" aria-label="' + T.aria[lang] + '">' +
      '<g stroke="var(--line,#d3dae5)" stroke-width="0.9">' +
      '<line x1="54" y1="150" x2="414" y2="150"/><line x1="54" y1="120" x2="414" y2="120"/><line x1="54" y1="90" x2="414" y2="90"/><line x1="54" y1="60" x2="414" y2="60"/><line x1="54" y1="30" x2="414" y2="30"/>' +
      '<line x1="144" y1="30" x2="144" y2="180"/><line x1="234" y1="30" x2="234" y2="180"/><line x1="324" y1="30" x2="324" y2="180"/><line x1="414" y1="30" x2="414" y2="180"/>' +
      '</g>' +
      '<path d="M54 26 V180 H420" fill="none" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      /* Transcript Q + nuclease inhibitor: stays high (100->96->93->90->88) */
      '<polyline fill="none" stroke="var(--good,#14724a)" stroke-width="2.4" stroke-dasharray="2 3" points="54,30 144,36 234,40.5 324,45 414,48"/>' +
      /* Transcript P (250-A tail): half-life 6h -> t=0:100(30), 2h:78(63), 4h:62(87), 6h:50(105), 8h:40(120) */
      '<polyline fill="none" stroke="var(--accent,#0a6c7d)" stroke-width="2.6" points="54,30 144,63 234,87 324,105 414,120"/>' +
      /* Transcript Q (25-A tail): half-life 1h -> t=0:100(30), 1h=99:50(105), 2h:26(141), 4h:8(168), 6h:3(175.5), 8h:1(178.5) */
      '<polyline fill="none" stroke="var(--bad,#b93227)" stroke-width="2.5" stroke-dasharray="6 3" points="54,30 99,105 144,141 234,168 324,175.5 414,178.5"/>' +
      '<g font-size="10" fill="var(--ink,#101826)" text-anchor="end">' +
      '<text x="48" y="184">0</text><text x="48" y="154">20</text><text x="48" y="124">40</text><text x="48" y="94">60</text><text x="48" y="64">80</text><text x="48" y="34">100</text>' +
      '</g>' +
      '<g font-size="10" fill="var(--ink,#101826)" text-anchor="middle">' +
      '<text x="54" y="196">0</text><text x="144" y="196">2</text><text x="234" y="196">4</text><text x="324" y="196">6</text><text x="414" y="196">8</text>' +
      '<text x="234" y="216" font-size="10.5" font-weight="600">' + T.xLbl[lang] + '</text>' +
      '</g>' +
      '<text x="15" y="105" font-size="10.5" font-weight="600" text-anchor="middle" fill="var(--ink,#101826)" transform="rotate(-90 15 105)">' + T.yLbl[lang] + '</text>' +
      '<g font-size="9.2" font-weight="600" fill="var(--ink,#101826)">' +
      '<line x1="54" y1="14" x2="72" y2="14" stroke="var(--accent,#0a6c7d)" stroke-width="2.5"/><text x="76" y="18">' + T.tP[lang] + '</text>' +
      '<line x1="186" y1="14" x2="204" y2="14" stroke="var(--bad,#b93227)" stroke-width="2.4" stroke-dasharray="6 3"/><text x="208" y="18">' + T.tQ[lang] + '</text>' +
      '<line x1="316" y1="14" x2="334" y2="14" stroke="var(--good,#14724a)" stroke-width="2.4" stroke-dasharray="2 3"/><text x="338" y="18">' + T.tQi[lang] + '</text>' +
      '</g>' +
      '</svg><figcaption>' + T.cap[lang] + '</figcaption></figure>';
  }

  IB.registerTopic({
    id: "D2.2",
    slug: "d2-2",
    theme: "D",
    level: 2,
    ahlOnly: true,
    title: L("Gene expression", "遺伝子発現", "基因表現"),
    guidingQuestions: [
      L(
        "How is gene expression changed in a cell?",
        "細胞内の遺伝子発現はどのように変化するのか。",
        "細胞內的基因表現是如何改變的？"
      ),
      L(
        "How can patterns of gene expression be conserved through inheritance?",
        "遺伝子発現のパターンはどのようにして遺伝を通じて受け継がれるのか。",
        "基因表現的模式如何透過遺傳得以保存？"
      )
    ],
    summary: L(
      "This whole subtopic is Additional Higher Level (AHL). Gene expression converts genetic information into proteins that determine cell phenotype, and is tightly regulated at transcription by transcription factors, promoters, enhancers and silencers, as well as post-transcriptionally by mRNA degradation. Epigenetic tags (promoter DNA methylation and histone modifications) drive cell differentiation without altering DNA sequences, respond to external factors (air pollution, lactose, oestradiol), and can leave parent-of-origin imprints or twin differences.",
      "このサブトピック全体が追加高等レベル (AHL) です。遺伝子発現は遺伝情報を細胞の表現型を決めるタンパク質へと変換する仕組みであり、転写因子・プロモーター・エンハンサー・サイレンサーによる転写制御と、mRNA 分解速度による転写後制御を受けます。DNA メチル化やヒストン修飾などのエピジェネティック標識は塩基配列を変えずに細胞分化を導き、大気汚染・ラクトース・エストラジオールなどの環境・外部要因に応答し、ゲノム刷り込みや一卵性双生児の違いを生み出します。",
      "整個副課題屬於附加高階程度 (AHL)。基因表現透過轉錄和翻譯把基因資訊轉化為決定表型的蛋白質，並受轉錄因子、啟動子、增強子及沉默子的轉錄調控，以及 mRNA 降解速率的轉錄後調控。表觀遺傳標記（啟動子 DNA 甲基化與組蛋白修飾）在不改變 DNA 序列下推動細胞分化，對外部因素（空氣污染、乳糖、雌二醇）作出反應，並可透過基因組印記或同卵雙胞胎差異展現出來。"
    ),
    sections: [
      /* D2.2.1 */
      {
        ref: "D2.2.1",
        ahl: true,
        heading: L(
          "Gene expression and phenotype (AHL)",
          "遺伝子発現と表現型 (AHL)",
          "基因表現與表型 (AHL)"
        ),
        body: L(
          `<p><span class="term">Gene expression</span> is the multi-step process by which the base sequence encoded in a gene is used to produce a functional gene product (usually a protein, or a functional RNA) that influences an organism's observable traits, or <strong>phenotype</strong>.</p>
<ul>
<li><strong>Pathway to phenotype:</strong> DNA sequence (genotype) → transcription into mRNA → translation into polypeptide → folding and post-translational modification into a functional protein (enzyme, receptor, channel, hormone, structural protein) → biochemical or structural effect → cell and organism phenotype.</li>
<li>Because producing unnecessary proteins wastes ATP and amino acids, cells regulate <em>which</em> genes are expressed, <em>when</em>, and <em>at what rate</em>.</li>
</ul>`,
          `<p><span class="term">遺伝子発現 (gene expression)</span> とは、遺伝子の塩基配列に書き込まれた情報を用いて機能的な遺伝子産物（通常はタンパク質、または機能性 RNA）を合成し、生物の観察可能な特徴すなわち<strong>表現型 (phenotype)</strong> を生み出す多段階の過程です。</p>
<ul>
<li><strong>表現型への流れ：</strong>DNA 塩基配列（遺伝子型）→ mRNA への転写 → ポリペプチドへの翻訳 → 折りたたみと修飾による機能的タンパク質（酵素・受容体・輸送体・構造タンパク質など）→ 生化学的・構造的働き → 細胞と個体の表現型。</li>
<li>不要なタンパク質をつくり続けると ATP とアミノ酸を浪費するため、細胞は<em>どの</em>遺伝子を、<em>いつ</em>、<em>どれだけ</em>発現させるかを精密に調節します。</li>
</ul>`,
          `<p><span class="term">基因表現 (gene expression)</span> 是細胞把基因 DNA 鹼基序列的資訊轉化為功能性產物（通常為蛋白質，或功能性 RNA），從而影響生物可觀察性狀——即<strong>表型 (phenotype)</strong>——的多步驟過程。</p>
<ul>
<li><strong>由基因到表型的路徑：</strong>DNA 序列（基因型）→ 轉錄為 mRNA → 翻譯為多肽 → 摺疊及修飾成功能蛋白質（酶、受體、通道蛋白、結構蛋白等）→ 生化或結構效應 → 細胞與個體表型。</li>
<li>由於製造不需要的蛋白質會浪費 ATP 與氨基酸，細胞必須嚴格調控<em>哪些</em>基因表現、<em>何時</em>表現及<em>表現多少</em>。</li>
</ul>`
        )
      },

      /* D2.2.2 */
      {
        ref: "D2.2.2",
        ahl: true,
        heading: L(
          "Regulation of transcription: transcription factors, promoters, enhancers and silencers (AHL)",
          "転写調節：転写因子・プロモーター・エンハンサー・サイレンサー (AHL)",
          "轉錄調控：轉錄因子、啟動子、增強子與沉默子 (AHL)"
        ),
        body: L(
          `<p>The primary checkpoint for controlling gene expression is <strong>transcription initiation</strong>. Specific regulatory proteins called <span class="term">transcription factors</span> recognise and bind short, specific DNA base sequences (non-coding regulatory DNA; link to D1.2):</p>
<ul>
<li><strong><span class="term">Promoter</span>:</strong> a non-transcribed DNA sequence immediately upstream of a gene's coding region where general transcription factors and <strong>RNA polymerase</strong> bind to start transcription.</li>
<li><strong><span class="term">Enhancers</span> and activators:</strong> enhancers are regulatory DNA sequences located thousands of base pairs upstream or downstream of the gene. When <strong>activator</strong> transcription factors bind an enhancer, proteins bend the DNA into a <strong>DNA loop</strong> so the activators physically contact the promoter complex, stabilising RNA polymerase binding and strongly increasing transcription rate.</li>
<li><strong><span class="term">Silencers</span> and repressors:</strong> silencers are regulatory DNA sequences bound by <strong>repressor</strong> transcription factors that block activator binding, interfere with RNA polymerase recruitment at the promoter, or recruit chromatin-condensing complexes to reduce or stop transcription.</li>
</ul>` + transcriptionLoopSvg("en"),
          `<p>遺伝子発現を調節する最も重要な段階は<strong>転写の開始</strong>です。<span class="term">転写因子 (transcription factors)</span> と呼ばれる調節タンパク質が、DNA 上の特定の塩基配列（非コード調節配列、D1.2 参照）を認識して結合します。</p>
<ul>
<li><strong><span class="term">プロモーター (promoter)</span>：</strong>遺伝子のコード領域のすぐ上流にある転写されない DNA 配列で、基本転写因子と <strong>RNA ポリメラーゼ</strong>が結合して転写を開始する場所です。</li>
<li><strong><span class="term">エンハンサー (enhancer)</span> と活性化因子：</strong>エンハンサーは遺伝子から数千塩基対も離れた上流や下流にある調節配列です。<strong>活性化因子 (activator)</strong> がエンハンサーに結合すると、DNA が曲がって <strong>DNA ループ</strong>をつくり、プロモーター付近の転写複合体と直接接触して RNA ポリメラーゼを安定化し、転写速度を大きく高めます。</li>
<li><strong><span class="term">サイレンサー (silencer)</span> と抑制因子：</strong>サイレンサーは<strong>抑制因子 (repressor)</strong> が結合する配列であり、活性化因子の結合妨害や RNA ポリメラーゼのリクルート阻害、あるいはクロマチン凝縮を引き起こして転写を抑制または停止させます。</li>
</ul>` + transcriptionLoopSvg("ja"),
          `<p>基因表現最主要的控制關卡位於<strong>轉錄起始</strong>。稱為<span class="term">轉錄因子 (transcription factors)</span> 的特異性調控蛋白會辨識並結合 DNA 上的特定鹼基序列（非編碼調控序列，連結 D1.2）：</p>
<ul>
<li><strong><span class="term">啟動子 (promoter)</span>：</strong>位於基因編碼區緊鄰上游的非轉錄 DNA 序列，供通用轉錄因子與 <strong>RNA 聚合酶</strong>結合以啟動轉錄。</li>
<li><strong><span class="term">增強子 (enhancers)</span> 與激活因子：</strong>增強子是位於基因上游或下游數千個鹼基對外的調控序列。當<strong>激活因子 (activator)</strong> 轉錄因子結合增強子後，DNA 彎曲形成 <strong>DNA 環 (DNA looping)</strong>，使激活因子直接接觸啟動子複合物，穩定 RNA 聚合酶並大幅提升轉錄速率。</li>
<li><strong><span class="term">沉默子 (silencers)</span> 與阻遏蛋白：</strong>沉默子是供<strong>阻遏蛋白 (repressor)</strong> 結合的 DNA 序列，能阻礙激活因子結合、干擾啟動子招募 RNA 聚合酶，或吸引使染色質緊縮的複合物，從而降低或停止轉錄。</li>
</ul>` + transcriptionLoopSvg("zh")
        )
      },

      /* D2.2.3 */
      {
        ref: "D2.2.3",
        ahl: true,
        heading: L(
          "Control of mRNA degradation and poly-A tail length (AHL)",
          "mRNA 分解の制御とポリA鎖の長さによる翻訳調節 (AHL)",
          "mRNA 降解控制與多聚 A 尾長度 (AHL)"
        ),
        body: L(
          `<p>Even after an mRNA molecule is transcribed and exported to the cytoplasm, the cell can still regulate how much polypeptide is translated from it by controlling <strong>mRNA stability and degradation</strong>:</p>
<ul>
<li>Cytoplasmic enzymes called <span class="term">nucleases</span> (ribonucleases) continuously digest mRNA molecules from their ends, breaking phosphodiester bonds back into free ribonucleotides.</li>
<li>During eukaryotic post-transcriptional modification in the nucleus (link to D1.2), a string of adenine nucleotides — the <span class="term">3′ poly-A tail</span> — is added to the 3′ end of the mRNA.</li>
<li><strong>Longer 3′ poly-A tails</strong> bind protective proteins and take longer for cytoplasmic nucleases to chew through. As a result, the mRNA persists in the cytoplasm for longer and ribosomes can translate it repeatedly to produce <strong>many copies of the polypeptide</strong>.</li>
<li>Conversely, mRNAs with <strong>shorter poly-A tails</strong> (or tails shortened by enzymes in the cytoplasm) are rapidly degraded by nucleases, shutting off synthesis of proteins that are only needed briefly (such as cell-cycle cyclins).</li>
</ul>`,
          `<p>mRNA が転写されて細胞質へ運ばれた後でも、細胞は <strong>mRNA の安定性と分解速度</strong>を制御することによって翻訳されるポリペプチド量を調節できます。</p>
<ul>
<li>細胞質にある<span class="term">ヌクレアーゼ (nucleases)</span>（リボヌクレアーゼ）が mRNA を末端から分解し、ホスホジエステル結合を切って遊離リボヌクレオチドに戻します。</li>
<li>核内での転写後修飾（D1.2 参照）において、真核生物の mRNA の 3′ 末端にはアデニンヌクレオチドの連なりである<span class="term">3′ ポリA 鎖／ポリA テール (3′ poly-A tail)</span> が付加されます。</li>
<li><strong>長い 3′ ポリA 鎖</strong>には保護タンパク質が結合でき、ヌクレアーゼによる分解に時間がかかります。その結果、mRNA が細胞質に長くとどまり、リボソームによる繰り返し翻訳によって<strong>多数のポリペプチド</strong>が合成されます。</li>
<li>逆に、<strong>短いポリA 鎖</strong>をもつ mRNA や細胞質で鎖を短くされた mRNA はヌクレアーゼに速やかに分解され、短時間だけ必要なタンパク質（サイクリンなど）の合成を素早く止められます。</li>
</ul>`,
          `<p>即使 mRNA 已轉錄並輸出至細胞質，細胞仍可透過控制 <strong>mRNA 的穩定性與降解速率</strong>來調控最終翻譯出的多肽數量：</p>
<ul>
<li>細胞質內的<span class="term">核酸酶 (nucleases)</span>（核糖核酸酶）會從末端水解 mRNA 的磷酸二酯鍵，把它分解回游離核糖核苷酸。</li>
<li>在細胞核轉錄後修飾期間（連結 D1.2），真核生物 mRNA 的 3′ 端會加上一串腺嘌呤核苷酸，稱為<span class="term">3′ 多聚 A 尾 (3′ poly-A tail)</span>。</li>
<li><strong>較長的 3′ 多聚 A 尾</strong>可結合保護蛋白並延緩核酸酶的消化，使 mRNA 在細胞質存活更久，核糖體得以反覆翻譯同一條 mRNA，產生<strong>更多多肽複本</strong>。</li>
<li>相反，帶有<strong>較短多聚 A 尾</strong>（或在胞質中被縮短尾部）的 mRNA 會迅速被核酸酶降解，讓細胞能快速停止生產僅需短暫存在的蛋白（如細胞週期蛋白）。</li>
</ul>`
        )
      },

      /* D2.2.4 */
      {
        ref: "D2.2.4",
        ahl: true,
        heading: L(
          "Epigenesis and cell differentiation (AHL)",
          "エピジェネシス（後成発生）と細胞分化 (AHL)",
          "表觀發生（後成說）與細胞分化 (AHL)"
        ),
        body: L(
          `<p>A multicellular organism develops from a single zygote into hundreds of specialised cell types — neurons, skeletal muscle fibres, liver hepatocytes, lymphocytes — all containing essentially the <strong>exact same DNA base sequence (genome)</strong>.</p>
<ul>
<li><span class="term">Epigenesis</span> is the development of distinct patterns of cell differentiation and body structures in a multicellular organism through selective regulation of gene expression rather than discarding or mutating DNA.</li>
<li>Each differentiated cell type establishes a characteristic pattern of chemical tags attached to DNA and histone proteins without changing the nucleotide sequence; this heritable regulatory layer is the <span class="term">epigenome</span>.</li>
<li>By keeping tissue-specific genes accessible and locking unneeded genes into condensed chromatin, the epigenome ensures a skin cell behaves like a skin cell and not a neuron.</li>
</ul>`,
          `<p>多細胞生物は1つの受精卵から発生し、ニューロン・骨格筋繊維・肝細胞・リンパ球など何百種類もの分化した細胞へと発達しますが、それらは基本的に<strong>すべて同一の DNA 塩基配列（ゲノム）</strong>をもっています。</p>
<ul>
<li><span class="term">エピジェネシス (epigenesis)</span> とは、DNA を捨てたり変異させたりするのではなく、遺伝子発現の選択的制御によって多細胞生物の細胞分化と構造のパターンがつくり出される発生過程です。</li>
<li>分化した各細胞型は、塩基配列を変えずに DNA やヒストンに付けられた化学的標識の固有パターン、すなわち<span class="term">エピゲノム (epigenome)</span> を確立します。</li>
<li>必要な遺伝子を転写可能な状態に保ち、不要な遺伝子を凝縮したクロマチンに閉じ込めることで、皮膚細胞がニューロンにならず皮膚細胞としての性質を保てるのです。</li>
</ul>`,
          `<p>多細胞生物由單一受精卵發育成數百種特化細胞——例如神經元、骨骼肌纖維、肝細胞和淋巴細胞——而這些細胞基本上擁有<strong>完全相同的 DNA 鹼基序列（基因組）</strong>。</p>
<ul>
<li><span class="term">表觀發生／後成發生 (epigenesis)</span> 是指多細胞生物透過選擇性調控基因表現（而非丟棄或改變 DNA 序列），逐步建立細胞分化模式與器官結構的發育過程。</li>
<li>每種分化細胞都會在 DNA 與組蛋白上建立一套不改變核苷酸序列的化學標記模式，這個可遺傳的調控層稱為<span class="term">表觀基因組 (epigenome)</span>。</li>
<li>表觀基因組令細胞特異基因保持開放、非必要基因保持緊縮沉默，確保皮膚細胞維持皮膚細胞的特徵而不會變成神經元。</li>
</ul>`
        )
      },

      /* D2.2.5 */
      {
        ref: "D2.2.5",
        ahl: true,
        heading: L(
          "Comparing genome, transcriptome and proteome (AHL)",
          "ゲノム・トランスクリプトーム・プロテオームの違い (AHL)",
          "比較基因組、轉錄組與蛋白質組 (AHL)"
        ),
        body: L(
          `<p>Because different cells express different genes and splice or modify RNAs and proteins differently, three "-ome" concepts distinguish genetic potential from active expression:</p>
<table>
<tr><th>Term</th><th>Definition</th><th>Does it vary between cell types or conditions?</th></tr>
<tr><td><strong><span class="term">Genome</span></strong></td><td>The entirety of an organism's genetic information (all DNA base sequences in a cell).</td><td><strong>No (nearly identical)</strong> across almost all nucleated somatic cells of an individual throughout life.</td></tr>
<tr><td><strong><span class="term">Transcriptome</span></strong></td><td>The complete set of RNA transcripts (especially mRNA molecules) present in a specific cell or tissue at a specific time.</td><td><strong>Yes — varies sharply</strong> by cell type (e.g. β cell vs neuron), developmental stage and environmental signals.</td></tr>
<tr><td><strong><span class="term">Proteome</span></strong></td><td>The entire set of proteins expressed by a cell, tissue or organism at a given time.</td><td><strong>Yes — varies dynamically</strong> and is far more diverse than gene number alone due to alternative splicing, post-translational modification and protein turnover.</td></tr>
</table>`,
          `<p>細胞ごとに発現する遺伝子が異なり、RNA のスプライシングやタンパク質の修飾・分解も異なるため、遺伝的潜在力と実際の発現状態を区別する3つの概念が使われます。</p>
<table>
<tr><th>用語</th><th>定義</th><th>細胞型や環境条件によって変化するか</th></tr>
<tr><td><strong><span class="term">ゲノム (genome)</span></strong></td><td>生物がもつ全遺伝情報（細胞内の全 DNA 塩基配列）。</td><td><strong>変化しない（ほぼ同一）：</strong>同一個体のほとんどの有核体細胞で生涯ほぼ同じである。</td></tr>
<tr><td><strong><span class="term">トランスクリプトーム (transcriptome)</span></strong></td><td>特定の時刻に特定の細胞・組織に存在する全 RNA 転写産物（特に mRNA）の集合。</td><td><strong>大きく変化する：</strong>細胞型（例：膵β細胞とニューロン）、発生段階、環境シグナルにより大きく異なる。</td></tr>
<tr><td><strong><span class="term">プロテオーム (proteome)</span></strong></td><td>ある時点の細胞・組織・生物で発現している全タンパク質の集合。</td><td><strong>動的に変化する：</strong>選択的スプライシング、翻訳後修飾、分解速度の違いにより遺伝子数よりはるかに多様である。</td></tr>
</table>`,
          `<p>由於不同細胞表現不同基因，加上 RNA 剪接與蛋白質修飾各異，我們用以下三個概念區分遺傳潛能與實際表現狀態：</p>
<table>
<tr><th>術語</th><th>定義</th><th>會隨細胞類型或環境條件改變嗎？</th></tr>
<tr><td><strong><span class="term">基因組 (genome)</span></strong></td><td>生物體全部遺傳資訊的總和（細胞內所有 DNA 鹼基序列）。</td><td><strong>不會（幾乎相同）：</strong>同一個體幾乎所有有核體細胞終生維持相同基因組。</td></tr>
<tr><td><strong><span class="term">轉錄組 (transcriptome)</span></strong></td><td>特定時間內某細胞或組織中所有 RNA 轉錄本（尤其是 mRNA）的總集合。</td><td><strong>會——顯著不同：</strong>隨細胞類型（如胰島 β 細胞對神經元）、發育階段及環境訊號劇烈變化。</td></tr>
<tr><td><strong><span class="term">蛋白質組 (proteome)</span></strong></td><td>特定時間內某細胞、組織或生物體所表現的全部蛋白質總和。</td><td><strong>會——動態變化：</strong>因選擇性剪接、翻譯後修飾及降解速率差異，其多樣性遠超基因數目。</td></tr>
</table>`
        )
      },

      /* D2.2.6 */
      {
        ref: "D2.2.6",
        ahl: true,
        widget: "gene-expression",
        widgetOptions: { tab: 0 },
        heading: L(
          "Epigenetic tags: promoter DNA methylation and histone modification (AHL)",
          "エピジェネティック標識：プロモーター DNA メチル化とヒストン修飾 (AHL)",
          "表觀遺傳標記：啟動子 DNA 甲基化與組蛋白修飾 (AHL)"
        ),
        body: L(
          `<p>Cells switch chromatin between open, transcriptionally active states and tight, silenced states by adding or removing reversible chemical <strong>epigenetic tags</strong> on DNA and nucleosome histones:</p>
<ul>
<li><strong><span class="term">DNA methylation</span> at promoters:</strong> addition of methyl groups (–CH<sub>3</sub>) directly to cytosine bases in a gene's promoter region usually <strong>inhibits (silences) transcription</strong>. Methylation blocks transcription factors and RNA polymerase from binding and recruits proteins that pack chromatin tightly.</li>
<li><strong><span class="term">Histone acetylation</span>:</strong> histone proteins carry positively charged lysine amino acids in their tails that bind tightly to the negatively charged phosphate backbone of DNA. Attaching acetyl groups (–COCH<sub>3</sub>) <strong>neutralises the positive charge</strong> on histone tails, weakening their grip on DNA. Nucleosomes spread apart into loose chromatin (euchromatin), exposing promoters so transcription is <strong>activated</strong>. Removing acetyl groups (deacetylation) restores positive charge and re-condenses chromatin.</li>
<li><strong>Histone methylation:</strong> adding methyl groups directly to histone tails (unlike promoter DNA methylation) does not neutralise charge and can either <strong>activate or repress</strong> transcription depending on which specific site on the histone tail is methylated.</li>
</ul>` + epigeneticChromatinSvg("en") + `<p>Use the interactive gene-expression explorer below to toggle transcription factors, promoter methylation and histone acetylation.</p>`,
          `<p>細胞は、DNA やヌクレオソームのヒストンに可逆的な化学的<strong>エピジェネティック標識 (epigenetic tags)</strong> を付け外しすることで、クロマチンを開いた活性状態と閉じた抑制状態の間で切り替えます。</p>
<ul>
<li><strong>プロモーターの <span class="term">DNA メチル化 (DNA methylation)</span>：</strong>遺伝子のプロモーター領域のシトシン塩基にメチル基 (–CH<sub>3</sub>) が直接付加されると、通常は<strong>転写が抑制（サイレンシング）</strong>されます。メチル化は転写因子や RNA ポリメラーゼの結合を阻み、クロマチンを密に折りたたむタンパク質を呼び込みます。</li>
<li><strong><span class="term">ヒストンアセチル化 (histone acetylation)</span>：</strong>ヒストンの尾部には正電荷をもつリシンが多く、負電荷を帯びた DNA のリン酸骨格に強く引き合っています。ここにアセチル基 (–COCH<sub>3</sub>) が付くと<strong>正電荷が中和</strong>されて DNA との結合が弱まり、ヌクレオソームが緩んで（真正クロマチン）、プロモーターが露出し<strong>転写が活性化</strong>されます。脱アセチル化で正電荷が戻ると再び凝縮します。</li>
<li><strong>ヒストンメチル化：</strong>DNA メチル化とは異なり、ヒストン尾部のメチル化は電荷を中和せず、メチル化される部位によって転写を<strong>活性化する場合と抑制する場合の両方</strong>があります。</li>
</ul>` + epigeneticChromatinSvg("ja") + `<p>下のインタラクティブモデルで、転写因子・プロモーターメチル化・ヒストンアセチル化を切り替えて転写量の変化を観察しましょう。</p>`,
          `<p>細胞透過在 DNA 與核小體組蛋白上加減可逆的化學<strong>表觀遺傳標記 (epigenetic tags)</strong>，使染色質在鬆散活躍與緊密沉默兩種狀態之間切換：</p>
<ul>
<li><strong>啟動子 <span class="term">DNA 甲基化 (DNA methylation)</span>：</strong>直接在基因啟動子區的胞嘧啶鹼基加上甲基 (–CH<sub>3</sub>)，通常會<strong>抑制（沉默）轉錄</strong>，阻礙轉錄因子和 RNA 聚合酶結合並吸引使染色質緊縮的蛋白。</li>
<li><strong><span class="term">組蛋白乙醯化 (histone acetylation)</span>：</strong>組蛋白尾部的帶正電賴氨酸與帶負電的 DNA 磷酸骨架緊密吸引；接上乙醯基 (–COCH<sub>3</sub>) 會<strong>中和正電荷</strong>，削弱與 DNA 的靜電吸引，使核小體鬆開（常染色質），暴露啟動子從而<strong>激活轉錄</strong>。去乙醯化則恢復正電荷並重新緊縮染色質。</li>
<li><strong>組蛋白甲基化：</strong>與啟動子 DNA 甲基化不同，組蛋白尾部甲基化不中和電荷，視乎甲基化位置的不同可<strong>激活或抑制</strong>轉錄。</li>
</ul>` + epigeneticChromatinSvg("zh") + `<p>利用下方的互動基因表現模擬器，嘗試調校轉錄因子、啟動子甲基化與組蛋白乙醯化對轉錄的影響。</p>`
        ),
        deeper: L(
          `<p><strong>Epigenetic tag summary for Paper 2 explanations:</strong></p>
<table>
<tr><th>Modification</th><th>Target molecule</th><th>Charge / structural effect</th><th>Typical effect on transcription</th></tr>
<tr><td><strong>DNA methylation</strong></td><td>Cytosine bases at gene <strong>promoter</strong></td><td>Blocks transcription factor / RNA polymerase binding; recruits condensing proteins</td><td><strong>Silences / represses</strong> transcription</td></tr>
<tr><td><strong>Histone acetylation</strong></td><td>Positively charged lysine tails of <strong>histone</strong> proteins</td><td>Neutralises positive charge → weakens electrostatic attraction to negative DNA → chromatin loosens</td><td><strong>Activates</strong> transcription</td></tr>
<tr><td><strong>Histone methylation</strong></td><td>Specific amino acids on <strong>histone</strong> tails</td><td>Recruits either chromatin-opening or chromatin-compacting proteins</td><td>Can <strong>activate OR repress</strong> depending on site</td></tr>
</table>
<div class="note">Mark-scheme precision: always specify <em>where</em> methylation occurs — methylation of <strong>promoter DNA</strong> silences genes, whereas methylation of <strong>histones</strong> can either activate or silence.</div>`,
          `<p><strong>Paper 2 記述対策：エピジェネティック標識の整理：</strong></p>
<table>
<tr><th>修飾</th><th>標的分子</th><th>電荷・構造への影響</th><th>転写への典型的な効果</th></tr>
<tr><td><strong>DNA メチル化</strong></td><td>プロモーター上のシトシン塩基</td><td>転写因子・RNA ポリメラーゼ結合の阻害、凝縮タンパク質のリクルート</td><td>転写を<strong>抑制（サイレンシング）</strong></td></tr>
<tr><td><strong>ヒストンアセチル化</strong></td><td>ヒストン尾部の正電荷リシン</td><td>正電荷を中和 → 負電荷 DNA との静電引力が弱まりクロマチンが緩む</td><td>転写を<strong>活性化</strong></td></tr>
<tr><td><strong>ヒストンメチル化</strong></td><td>ヒストン尾部の特定アミノ酸</td><td>クロマチンを開くまたは閉じるタンパク質をリクルート</td><td>部位によって<strong>活性化にも抑制にも</strong>なる</td></tr>
</table>
<div class="note">採点の要点：どこがメチル化されるかを明記しましょう。<strong>プロモーター DNA</strong> のメチル化は抑制、<strong>ヒストン</strong>のメチル化は部位により促進・抑制の両方があり得ます。</div>`,
          `<p><strong>Paper 2 作答精要——表觀遺傳標記對照表：</strong></p>
<table>
<tr><th>修飾類型</th><th>作用對象</th><th>電荷／結構效應</th><th>對轉錄的典型影響</th></tr>
<tr><td><strong>DNA 甲基化</strong></td><td>基因<strong>啟動子</strong>上的胞嘧啶鹼基</td><td>阻擋轉錄因子與 RNA 聚合酶結合；招募緊縮染色質蛋白</td><td><strong>沉默／抑制</strong>轉錄</td></tr>
<tr><td><strong>組蛋白乙醯化</strong></td><td><strong>組蛋白</strong>尾部帶正電的賴氨酸</td><td>中和正電荷 → 減弱對負電 DNA 的吸引 → 染色質鬆開</td><td><strong>激活</strong>轉錄</td></tr>
<tr><td><strong>組蛋白甲基化</strong></td><td><strong>組蛋白</strong>尾部特定氨基酸</td><td>招募令染色質鬆開或緊縮的蛋白質</td><td>視乎修飾位點可<strong>激活或抑制</strong></td></tr>
</table>
<div class="note">評分關鍵：務必寫清楚甲基化發生的位置——<strong>啟動子 DNA</strong> 甲基化通常沉默基因，而<strong>組蛋白</strong>甲基化則可激活亦可抑制。</div>`
        )
      },

      /* D2.2.7 */
      {
        ref: "D2.2.7",
        ahl: true,
        heading: L(
          "Epigenetic inheritance through mitosis and gametes (AHL)",
          "有糸分裂および配偶子を通じたエピジェネティック遺伝 (AHL)",
          "透過有絲分裂與配子的表觀遺傳繼承 (AHL)"
        ),
        body: L(
          `<p>Unlike transient transcription-factor binding, patterns of epigenetic tags can be inherited across cell divisions — and occasionally across generations — without changing DNA sequence:</p>
<ul>
<li><strong>Mitotic <span class="term">epigenetic inheritance</span>:</strong> when a differentiated somatic cell (such as a skin cell or liver hepatocyte) divides by mitosis, maintenance enzymes copy DNA methylation and histone modification patterns onto the newly replicated DNA strands and daughter nucleosomes. Daughter cells therefore inherit the exact same cell identity.</li>
<li><strong>Reprogramming vs survival across meiosis/gametes:</strong> during sperm and egg development and again shortly after fertilisation, <strong>most epigenetic tags are erased</strong> so the early embryo resets to totipotency. However, a small subset of tags <strong>escapes erasure</strong> in gametes, transmitting parentally influenced gene expression patterns (including genomic imprints and some environmental effects) to offspring.</li>
</ul>`,
          `<p>一過性の転写因子結合とは異なり、エピジェネティック標識のパターンは DNA 塩基配列を変えずに細胞分裂を越えて — そして時には世代を越えて — 受け継がれます。</p>
<ul>
<li><strong>体細胞分裂での<span class="term">エピジェネティック遺伝 (epigenetic inheritance)</span>：</strong>分化した体細胞（皮膚細胞や肝細胞など）が有糸分裂で増える際、維持酵素が DNA メチル化やヒストン修飾のパターンを複製された新しい DNA 鎖と娘ヌクレオソームへコピーするため、娘細胞は同じ細胞アイデンティティを保ちます。</li>
<li><strong>減数分裂・配偶子での消去と残存：</strong>精子や卵の形成過程および受精直後には、胚の全能性を回復させるため<strong>ほとんどのエピジェネティック標識が消去（リプログラミング）</strong>されます。しかし、一部の標識は<strong>消去を免れて配偶子に残り</strong>、親由来の発現パターン（ゲノム刷り込みや一部の環境影響）を子へ伝えます。</li>
</ul>`,
          `<p>與短暫結合的轉錄因子不同，表觀遺傳標記模式可在不改變 DNA 序列的情況下跨細胞分裂——有時甚至跨代——遺傳：</p>
<ul>
<li><strong>有絲分裂中的<span class="term">表觀遺傳繼承 (epigenetic inheritance)</span>：</strong>分化體細胞（如皮膚細胞或肝細胞）進行有絲分裂時，維持酶會把 DNA 甲基化與組蛋白修飾模式複製到新合成的 DNA 鏈及子代核小體上，使子細胞繼承並保留同一細胞身份。</li>
<li><strong>減數分裂／配子中的清除與存留：</strong>在精子與卵子形成及受精後早期，<strong>大多數表觀遺傳標記會被清除（重編程）</strong>，讓早期胚胎恢復全能性；但仍有少數標記<strong>逃過清除</strong>留在配子內，把親代影響的表現模式（包括基因組印記及部分環境效應）傳給後代。</li>
</ul>`
        )
      },

      /* D2.2.8 */
      {
        ref: "D2.2.8",
        ahl: true,
        heading: L(
          "Environmental impacts on gene expression: air pollution and immunity (AHL)",
          "環境が遺伝子発現に与える影響：大気汚染と免疫応答 (AHL)",
          "環境對基因表現的影響：空氣污染與免疫反應 (AHL)"
        ),
        body: L(
          `<p>Epigenetic tags act as an interface between the external environment and the genome, modifying transcription without mutating DNA base sequences.</p>
<ul>
<li><strong>Required IB example — air pollution and immune genes:</strong> exposure to urban <strong>air pollution</strong> (such as fine particulate matter PM<sub>2.5</sub>, nitrogen oxides and polycyclic aromatic hydrocarbons from vehicle exhaust or smoke) alters DNA methylation and histone acetylation patterns in airway epithelial cells and white blood cells.</li>
<li>Specifically, pollution-induced epigenetic changes alter the expression of genes regulating the <strong>immune response</strong> and airway inflammation (such as pro-inflammatory cytokines and regulatory T-cell genes), increasing susceptibility to asthma, allergies and chronic respiratory inflammation.</li>
<li>Because epigenetic tags are reversible and can persist across mitotic cell divisions, early-life or prolonged pollution exposure can leave lasting immune-system effects even after air quality improves.</li>
</ul>`,
          `<p>エピジェネティック標識は外部環境とゲノムの接点として働き、DNA の塩基配列に変異を起こさずに転写を変化させます。</p>
<ul>
<li><strong>IB 必須例 — 大気汚染と免疫応答遺伝子：</strong>都市の<strong>大気汚染</strong>（微小粒子状物質 PM<sub>2.5</sub>、窒素酸化物、排気ガスや煙中の多環芳香族炭化水素など）への曝露は、気道上皮細胞や白血球における DNA メチル化およびヒストンアセチル化のパターンを変化させます。</li>
<li>特に、大気汚染によるエピジェネティック変化は<strong>免疫応答 (immune response)</strong> や気道炎症を制御する遺伝子（炎症性サイトカインや制御性 T 細胞関連遺伝子など）の発現を変化させ、喘息やアレルギー、慢性呼吸器炎症のリスクを高めます。</li>
<li>エピジェネティック標識は細胞分裂を経ても維持されうるため、幼少期や長期の大気汚染曝露は空気がきれいになった後も免疫応答に持続的な影響を残すことがあります。</li>
</ul>`,
          `<p>表觀遺傳標記猶如環境與基因組之間的橋樑，在不引發 DNA 突變的情況下改變基因轉錄。</p>
<ul>
<li><strong>IB 指定例子——空氣污染與免疫基因：</strong>接觸城市<strong>空氣污染</strong>（如細懸浮粒子 PM<sub>2.5</sub>、氮氧化物及車輛廢氣中的多環芳烴）會改變呼吸道上皮細胞與白血球中 DNA 甲基化及組蛋白乙醯化模式。</li>
<li>具體而言，污染引致的表觀遺傳改變會影響調控<strong>免疫反應 (immune response)</strong> 及氣道發炎的基因表現（例如促炎細胞因子和調節性 T 細胞基因），增加罹患哮喘、過敏及慢性呼吸道炎症的風險。</li>
<li>由於這些表觀遺傳標記可隨有絲分裂延續，生命早期或長期的污染暴露即使在空氣改善後仍可能對免疫系統留下持久影響。</li>
</ul>`
        )
      },

      /* D2.2.9 */
      {
        ref: "D2.2.9",
        ahl: true,
        widget: "gene-expression",
        widgetOptions: { tab: 1 },
        heading: L(
          "Genomic imprinting: ligers and tigons (AHL)",
          "ゲノム刷り込み（インプリンティング）：ライガーとタイゴン (AHL)",
          "基因組印記：獅虎與虎獅 (AHL)"
        ),
        body: L(
          `<p>Because a small fraction of epigenetic tags escapes erasure during sperm and egg formation, some mammalian genes carry a parent-of-origin memory. In <span class="term">genomic imprinting</span>, an epigenetic tag silences either the maternal allele or the paternal allele so that only one parent's copy is expressed in the offspring.</p>
<p><strong>Required IB example — reciprocal hybrids of lions and tigers:</strong></p>
<ul>
<li><strong>Liger (♂ lion × ♀ tiger):</strong> grows extraordinarily large — often heavier and longer than either adult lion or tiger. Male lions pass on active paternal growth-promoting alleles (evolved under mating competition where larger cubs outcompete half-siblings in the womb), while female tigers lack equivalently strong growth-suppressing maternal imprints, resulting in unrestrained growth.</li>
<li><strong>Tigon (♂ tiger × ♀ lion):</strong> grows significantly smaller than a liger (often smaller than or similar in size to its parents). Even though a tigon inherits the <strong>same nuclear species gene set</strong> (one lion haploid set + one tiger haploid set), the parent-of-origin imprints are reversed: the female lion contributes strong maternal growth-limiting imprints, while the male tiger provides weaker growth-promoting imprints.</li>
</ul>` + `<p>Explore both genomic imprinting (liger vs tigon) and external gene regulators (lactose &amp; oestradiol) on Tab 2 of the interactive widget below.</p>`,
          `<p>精子と卵の形成時にすべてのエピジェネティック標識が消去されるわけではないため、哺乳類の一部の遺伝子には「どちらの親から受け継いだか」の記憶が残ります。<span class="term">ゲノム刷り込み／ゲノムインプリンティング (genomic imprinting)</span> では、母由来または父由来の対立遺伝子のどちらか一方にサイレンシング標識が付けられ、片親のコピーのみが発現します。</p>
<p><strong>IB 必須例 — ライオンとトラの正逆交雑種：</strong></p>
<ul>
<li><strong>ライガー（♂ライオン × ♀トラ）：</strong>両親の種よりもはるかに大きく成長します。オスのライオンは成長を強く促進する父方刷り込み（複数のオスと交尾する環境で胎内の競合に勝つため進化したと考えられる）を伝える一方、メスのトラはそれに対抗するほど強い成長抑制の母方刷り込みをもたないため、過剰な成長が起こります。</li>
<li><strong>タイゴン（♂トラ × ♀ライオン）：</strong>ライガーよりはるかに小さく（親と同等かそれ以下）なります。タイゴンもライガーと<strong>同じ核遺伝子セット</strong>（ライオン 1組＋トラ 1組）をもつにもかかわらず、親の性別が逆であるため刷り込みが反転します。すなわちメスライオンが強い成長抑制の母方刷り込みを与え、オストラの成長促進効果は弱いため小型にとどまります。</li>
</ul>` + `<p>下のインタラクティブのタブ 2 で、ゲノム刷り込み（ライガー対タイゴン）と外部調節因子（ラクトースとエストラジオール）を比較してみましょう。</p>`,
          `<p>由於精子與卵子形成時並非所有表觀遺傳標記都會被清除，哺乳類部分基因保留了「親本來源記憶」。在<span class="term">基因組印記 (genomic imprinting)</span> 中，表觀遺傳標記選擇性沉默母源或父源的等位基因，令後代只表現其中一方親本的拷貝。</p>
<p><strong>IB 指定例子——獅子與老虎的正反交雜種：</strong></p>
<ul>
<li><strong>獅虎 (Liger，♂ 獅子 × ♀ 老虎)：</strong>體型極為龐大，常超過成年獅子或老虎。雄獅傳遞高度活躍的父源促生長等位基因（相信在雄性競爭與胎內競爭壓力下演化），而雌虎缺乏同等強度的母源抑生長印記去制衡，導致過度生長。</li>
<li><strong>虎獅 (Tigon，♂ 老虎 × ♀ 獅子)：</strong>體型比獅虎細小得多（常與親本相若或更小）。儘管虎獅與獅虎擁有<strong>完全相同的核基因組合</strong>（一套獅子基因＋一套老虎基因），但親本性別顛倒使印記反轉：雌獅提供強力的母源限制生長印記，而雄虎的父源促生長印記較弱。</li>
</ul>` + `<p>切換至下方互動模型的第 2 分頁，探索基因組印記（獅虎對虎獅）及外部因子（乳糖與雌二醇）如何調控基因表現。</p>`
        ),
        deeper: L(
          `<p><strong>Liger vs tigon imprinting matrix:</strong></p>
<table>
<tr><th>Hybrid</th><th>Paternal contribution (sperm)</th><th>Maternal contribution (ovum)</th><th>Nuclear genes</th><th>Resulting phenotype</th></tr>
<tr><td><strong>Liger</strong> (♂ lion × ♀ tiger)</td><td>Strong lion growth-promoting imprints active</td><td>Weak tiger growth-restraining imprints</td><td>1 set lion + 1 set tiger</td><td><strong>Very large</strong> (unrestrained growth)</td></tr>
<tr><td><strong>Tigon</strong> (♂ tiger × ♀ lion)</td><td>Moderate/weak tiger growth-promoting imprints</td><td>Strong lion growth-restraining imprints active</td><td>1 set lion + 1 set tiger</td><td><strong>Smaller</strong> (growth strongly checked)</td></tr>
</table>
<div class="note">Why this proves epigenetics: reciprocal hybrids have identical nuclear gene sets yet radically different phenotypes because epigenetic imprints depend on whether an allele came from sperm or ovum.</div>`,
          `<p><strong>ライガー対タイゴンの刷り込み対照表：</strong></p>
<table>
<tr><th>雑種</th><th>父方（精子）の寄与</th><th>母方（卵）の寄与</th><th>核の遺伝子構成</th><th>表現型</th></tr>
<tr><td><strong>ライガー</strong>（♂ライオン × ♀トラ）</td><td>強いライオンの成長促進刷り込み</td><td>弱いトラの成長抑制刷り込み</td><td>ライオン 1組＋トラ 1組</td><td><strong>きわめて大型</strong>（抑制が効かない）</td></tr>
<tr><td><strong>タイゴン</strong>（♂トラ × ♀ライオン）</td><td>弱いトラの成長促進刷り込み</td><td>強いライオンの成長抑制刷り込み</td><td>ライオン 1組＋トラ 1組</td><td><strong>小型</strong>（強く抑制される）</td></tr>
</table>
<div class="note">重要ポイント：核の遺伝子セットは同一であるにもかかわらず表現型が大きく異なるのは、一部のエピジェネティック標識が配偶子で消去されず親の性別依存で残るためです。</div>`,
          `<p><strong>獅虎與虎獅基因組印記對照矩陣：</strong></p>
<table>
<tr><th>雜交後代</th><th>父本（精子）貢獻</th><th>母本（卵子）貢獻</th><th>細胞核基因組合</th><th>最終表型</th></tr>
<tr><td><strong>獅虎 (Liger)</strong>（♂ 獅 × ♀ 虎）</td><td>強效獅父促生長印記活躍</td><td>較弱虎母抑生長印記</td><td>1 套獅基因 ＋ 1 套虎基因</td><td><strong>極為巨大</strong>（生長缺乏制衡）</td></tr>
<tr><td><strong>虎獅 (Tigon)</strong>（♂ 虎 × ♀ 獅）</td><td>較弱虎父促生長印記</td><td>強效獅母抑生長印記活躍</td><td>1 套獅基因 ＋ 1 套虎基因</td><td><strong>較細小</strong>（生長受強力抑制）</td></tr>
</table>
<div class="note">這正是表觀遺傳的經典證據：正反交後代擁有相同的細胞核基因組，卻因精子與卵子保留了不同親本來源的印記而展現截然不同的體型。</div>`
        )
      },

      /* D2.2.10 */
      {
        ref: "D2.2.10",
        ahl: true,
        heading: L(
          "Monozygotic twin studies (AHL)",
          "一卵性双生児研究 (AHL)",
          "同卵雙胞胎研究 (AHL)"
        ),
        body: L(
          `<p><span class="term">Monozygotic (identical) twins</span> form when a single fertilised zygote splits into two embryos early in development, so both twins start life with <strong>100% identical nuclear DNA sequences (genomes)</strong> and virtually identical early epigenomes.</p>
<ul>
<li>As monozygotic twins grow older — especially if they experience different diets, smoking habits, stress or air pollution — researchers measure increasing divergence in their DNA methylation and histone acetylation patterns (<strong>epigenetic drift</strong>).</li>
<li><strong>Separating nature from nurture:</strong> any phenotypic difference between identical twins (such as one developing asthma, Type 2 diabetes or an autoimmune condition while the other does not) cannot be caused by inherited DNA base-sequence differences and points directly to <strong>environmental and epigenetic regulation of gene expression</strong>.</li>
</ul>`,
          `<p><span class="term">一卵性双生児 (monozygotic twins)</span> は1つの受精卵が発生初期に2つの胚に分かれて生じるため、誕生時には<strong>100% 同一の核 DNA 配列（ゲノム）</strong>とほぼ同じ初期エピゲノムを共有しています。</p>
<ul>
<li>しかし一卵性双生児が成長し、特に食事・喫煙・ストレス・大気汚染など異なる環境を経験すると、DNA メチル化やヒストンアセチル化のパターンに次第に違い（<strong>エピジェネティック・ドリフト</strong>）が生じます。</li>
<li><strong>遺伝と環境の切り分け：</strong>一卵性双生児の間で片方だけが喘息・2型糖尿病・自己免疫疾患を発症するなどの表現型の違いが見られた場合、それは DNA 配列の違いでは説明できず、<strong>環境要因によるエピジェネティックな遺伝子発現調節</strong>の証拠となります。</li>
</ul>`,
          `<p><span class="term">同卵雙胞胎 (monozygotic twins)</span> 由單一受精合子在發育早期分裂成兩個胚胎而成，因此兩人在出生時擁有 <strong>100% 相同的細胞核 DNA 序列（基因組）</strong>與幾乎一致的早期表觀基因組。</p>
<ul>
<li>隨着年齡增長——特別是當兩人經歷不同的飲食、吸煙習慣、壓力或空氣污染時——研究人員觀察到他們的 DNA 甲基化與組蛋白乙醯化模式出現愈來愈大的分歧（<strong>表觀遺傳漂變</strong>）。</li>
<li><strong>區分遺傳與環境因素：</strong>同卵雙胞胎之間的任何表型差異（例如其中一人患上哮喘、二型糖尿病或自體免疫病而另一人沒有）都不可能源自 DNA 鹼基序列差異，而是直接指向<strong>環境與表觀遺傳對基因表現的調控</strong>。</li>
</ul>`
        )
      },

      /* D2.2.11 */
      {
        ref: "D2.2.11",
        ahl: true,
        heading: L(
          "External chemical factors regulating gene expression: lactose and oestradiol (AHL)",
          "遺伝子発現に影響する外部要因：ラクトースとエストラジオール (AHL)",
          "影響基因表現的外部化學因子：乳糖與雌二醇 (AHL)"
        ),
        body: L(
          `<p>External molecules entering cells from the environment or bloodstream can directly switch transcription factors on or off in both prokaryotes and eukaryotes. Two required IB examples illustrate this:</p>
<ul>
<li><strong>1. Lactose in <em>Escherichia coli</em> (prokaryote):</strong> <em>E. coli</em> needs lactase (β-galactosidase) and transport enzymes only when lactose is available.
  <ul>
  <li><strong>When lactose is absent:</strong> a <span class="term">repressor protein</span> binds tightly to a DNA control site called the <strong>operator</strong> (between the promoter and coding genes), physically blocking RNA polymerase from transcribing the lactose-metabolism genes — saving ATP and amino acids.</li>
  <li><strong>When lactose is present:</strong> lactose enters the bacterium and (as an isomer) binds directly to the repressor protein. Binding changes the repressor's 3-D conformation so it <strong>detaches from the operator</strong>. RNA polymerase can now transcribe the genes into mRNA, and lactase is synthesised.</li>
  </ul>
</li>
<li><strong>2. Oestradiol (oestrogen) in human endometrial cells (eukaryote; link to C2.1 &amp; D3.1):</strong>
  <ul>
  <li>Because <strong>oestradiol</strong> is a hydrophobic steroid hormone, it diffuses directly across the phospholipid bilayer of target uterine lining (endometrial) cells.</li>
  <li>Inside the cell, oestradiol binds to a specific <strong>intracellular receptor</strong> protein, inducing a conformational change.</li>
  <li>The activated <strong>oestradiol–receptor complex</strong> enters the nucleus and binds specific DNA regulatory sequences as a <strong>transcription factor</strong>, activating transcription of genes that stimulate mitosis and proliferation (thickening) of the endometrium.</li>
  </ul>
</li>
</ul>`,
          `<p>外部環境や血流から細胞内に入った化学物質は、原核生物と真核生物の双方で転写調節因子を直接オン・オフできます。IB 必須例は以下の2つです。</p>
<ul>
<li><strong>1. 大腸菌 (<em>Escherichia coli</em>) におけるラクトース（原核生物）：</strong>大腸菌がラクターゼ（β-ガラクトシダーゼ）などを必要とするのは、培地にラクトースがあるときだけです。
  <ul>
  <li><strong>ラクトースがないとき：</strong><span class="term">リプレッサー（抑制）タンパク質</span>がプロモーターと構造遺伝子の間にある <strong>オペレーター (operator)</strong> 配列に結合し、RNA ポリメラーゼによる転写を物理的に阻止して ATP とアミノ酸を節約します。</li>
  <li><strong>ラクトースがあるとき：</strong>細胞内に入ったラクトース（異性体）がリプレッサーに結合して立体構造を変化させるため、リプレッサーが<strong>オペレーターから外れます</strong>。これにより RNA ポリメラーゼが転写を進め、ラクターゼが合成されます。</li>
  </ul>
</li>
<li><strong>2. ヒト子宮内膜細胞におけるエストラジオール（エストロゲン）（真核生物、C2.1・D3.1 参照）：</strong>
  <ul>
  <li>疎水性のステロイドホルモンである<strong>エストラジオール (oestradiol)</strong> は、リン脂質二重層を直接拡散して標的の子宮内膜細胞に入ります。</li>
  <li>細胞内で特異的な<strong>細胞内受容体</strong>に結合して立体構造を変化させます。</li>
  <li>活性化した<strong>エストラジオール–受容体複合体</strong>は核に入り、<strong>転写因子</strong>として特定の DNA 調節配列に結合し、有糸分裂と子宮内膜の肥厚を促す遺伝子の転写を活性化します。</li>
  </ul>
</li>
</ul>`,
          `<p>來自環境或血液的外部化學分子進入細胞後，能在原核與真核生物中直接開啟或關閉轉錄調控蛋白。IB 指定學習以下兩個例子：</p>
<ul>
<li><strong>1. 大腸桿菌 (<em>Escherichia coli</em>) 中的乳糖（原核生物）：</strong>大腸桿菌僅在環境有乳糖時才需要合成乳糖酶（β-半乳糖苷酶）及相關轉運蛋白。
  <ul>
  <li><strong>缺乏乳糖時：</strong><span class="term">阻遏蛋白 (repressor protein)</span> 緊密結合在啟動子與編碼基因之間的<strong>操縱基因／操縱子位點 (operator)</strong>，從物理上阻擋 RNA 聚合酶轉錄乳糖代謝基因，節省 ATP 與氨基酸。</li>
  <li><strong>存在乳糖時：</strong>乳糖進入菌體並（以其異構體形式）結合阻遏蛋白，改變其三維構象使其<strong>從 operator 上脫離</strong>。RNA 聚合酶隨即能轉錄相關基因並合成乳糖酶。</li>
  </ul>
</li>
<li><strong>2. 人類子宮內膜細胞中的雌二醇／雌激素 (oestradiol)（真核生物，連結 C2.1 與 D3.1）：</strong>
  <ul>
  <li><strong>雌二醇</strong>屬於疏水性類固醇激素，能直接擴散穿過子宮內膜靶細胞的磷脂雙層。</li>
  <li>進入細胞後，雌二醇結合特異性的<strong>胞內受體</strong>蛋白並引發構象變化。</li>
  <li>活化的<strong>雌二醇–受體複合物</strong>進入細胞核，作為<strong>轉錄因子</strong>結合特定 DNA 調控序列，激活推動有絲分裂及子宮內膜增厚的基因轉錄。</li>
  </ul>
</li>
</ul>`
        ),
        deeper: L(
          `<p><strong>Comparing external control in <em>E. coli</em> (lactose) vs human endometrium (oestradiol):</strong></p>
<table>
<tr><th>Feature</th><th>Lactose in <em>E. coli</em> (prokaryote)</th><th>Oestradiol in endometrial cells (eukaryote)</th></tr>
<tr><td><strong>External signal molecule</strong></td><td>Lactose (hydrophilic disaccharide imported via permease)</td><td>Oestradiol (hydrophobic steroid hormone diffusing across bilayer)</td></tr>
<tr><td><strong>Protein bound</strong></td><td><strong>Repressor protein</strong> (negatively blocks transcription until removed)</td><td><strong>Intracellular steroid receptor</strong> (becomes an active transcription factor)</td></tr>
<tr><td><strong>Effect of binding DNA</strong></td><td>Without lactose, repressor binds <strong>operator</strong> to block RNA pol; lactose causes repressor to <strong>detach</strong></td><td>Oestradiol–receptor complex <strong>binds</strong> DNA regulatory sequences to <strong>recruit</strong> RNA pol</td></tr>
<tr><td><strong>Biological outcome</strong></td><td>Lactase / lactose-use enzymes synthesised only when substrate is present</td><td>Genes driving mitosis and endometrial thickening expressed during menstrual cycle</td></tr>
</table>`,
          `<p><strong>外部因子による制御の比較（大腸菌ラクトース vs ヒト子宮内膜エストラジオール）：</strong></p>
<table>
<tr><th>特徴</th><th>大腸菌のラクトース（原核）</th><th>子宮内膜細胞のエストラジオール（真核）</th></tr>
<tr><td><strong>外部シグナル分子</strong></td><td>ラクトース（膜透過酵素で取り込まれる親水性二糖）</td><td>エストラジオール（脂質二重層を拡散通過する疎水性ステロイド）</td></tr>
<tr><td><strong>結合するタンパク質</strong></td><td><strong>リプレッサー</strong>（外れるまで転写を遮断）</td><td><strong>細胞内ステロイド受容体</strong>（活性化して転写因子として働く）</td></tr>
<tr><td><strong>DNA への作用</strong></td><td>ラクトース不在時はリプレッサーが<strong>オペレーター</strong>に結合して阻止、結合すると<strong>解離</strong>する</td><td>ホルモン–受容体複合体が DNA 調節配列に<strong>結合</strong>し RNA ポリメラーゼの転写を<strong>促進</strong>する</td></tr>
<tr><td><strong>生物学的意義</strong></td><td>基質があるときだけラクターゼ等を合成し ATP を節約</td><td>月経周期で子宮内膜の細胞分裂と増殖遺伝子を発現</td></tr>
</table>`,
          `<p><strong>比較外部因子調控機制（大腸桿菌乳糖 vs 人類子宮內膜雌二醇）：</strong></p>
<table>
<tr><th>特徵</th><th>大腸桿菌中的乳糖（原核）</th><th>子宮內膜細胞中的雌二醇（真核）</th></tr>
<tr><td><strong>外部訊號分子</strong></td><td>乳糖（親水性雙糖，經透過酶進入細胞）</td><td>雌二醇（疏水性類固醇激素，直接擴散穿過磷脂雙層）</td></tr>
<tr><td><strong>結合的蛋白質</strong></td><td><strong>阻遏蛋白</strong>（脫離前一直阻礙轉錄）</td><td><strong>胞內類固醇受體</strong>（活化後成為活性轉錄因子）</td></tr>
<tr><td><strong>對 DNA 結合的效應</strong></td><td>無乳糖時阻遏蛋白結合 <strong>operator</strong> 阻擋 RNA 聚合酶；結合乳糖後<strong>脫離</strong></td><td>雌二醇–受體複合物<strong>結合</strong> DNA 調控序列並<strong>促進</strong> RNA 聚合酶轉錄</td></tr>
<tr><td><strong>生物學結果</strong></td><td>只在有底物時合成乳糖酶等，避免浪費能量</td><td>於月經週期開啟有絲分裂與子宮內膜增生相關基因</td></tr>
</table>`
        ),
        examTip: L(
          "For <em>E. coli</em> lactose regulation, avoid writing that lactose binds the operator DNA directly. State accurately: <strong>lactose binds the repressor protein</strong>, changing its shape so the repressor detaches from the operator.",
          "大腸菌のラクトース調節では「ラクトースがオペレーター DNA に直接結合する」と書かないように注意。正確には<strong>「ラクトースがリプレッサーに結合し、構造変化によってリプレッサーがオペレーターから外れる」</strong>と書きます。",
          "回答大腸桿菌乳糖調控題時，切勿寫成「乳糖直接結合操縱基因 DNA」。必須準確寫出：<strong>乳糖結合阻遏蛋白</strong>，改變其形狀使其從 operator 脫離。"
        )
      }
    ],

    natureOfScience: [
      L(
        "<strong>Separating genetic and environmental causation with twin studies:</strong> Monozygotic twins provide a natural controlled comparison because their nuclear DNA sequences are identical. Tracking phenotypic and epigenetic differences between identical twins raised together or apart isolates environmental and epigenetic causes from genetic inheritance.",
        "<strong>双生児研究による遺伝的要因と環境要因の分離：</strong>一卵性双生児は核の DNA 配列が同一であるため、自然の対照実験として機能します。共に育った、あるいは別々の環境で育った双生児間の表現型やエピゲノムの違いを調べることで、遺伝的要因から環境・エピジェネティック要因を切り離して検証できます。",
        "<strong>利用雙胞胎研究區分遺傳與環境因果：</strong>同卵雙胞胎擁有完全相同的細胞核 DNA 序列，構成天然對照比較；追蹤同住或分開成長的雙胞胎在表型與表觀基因組上的差異，能把環境與表觀遺傳效應從DNA遺傳中分離出來。"
      ),
      L(
        "<strong>Epigenetics and neo-Darwinism:</strong> Inherited epigenetic tags allow rapid, reversible modulation of gene expression in response to environment without rewriting DNA sequences. Rather than refuting neo-Darwinian evolution by natural selection on DNA mutations, epigenetics expands our understanding of inheritance and phenotypic plasticity.",
        "<strong>エピジェネティクスとネオダーウィニズム：</strong>遺伝するエピジェネティック標識は、DNA 配列を書き換えずに環境へ応答した可逆的な遺伝子発現調節を可能にします。これは DNA 変異に対する自然選択というネオダーウィニズムを否定するのではなく、遺伝と表現型可塑性の理解を拡張するものです。",
        "<strong>表觀遺傳與新達爾文主義：</strong>可遺傳的表觀遺傳標記在不改寫 DNA 序列的情況下，讓細胞對環境變化作出快速且可逆的基因表現調節；這並非推翻基於 DNA 突變與自然選擇的新達爾文主義，而是擴展我們對遺傳與表型可塑性的認識。"
      )
    ],

    keyTerms: [
      {
        term: L("gene expression", "遺伝子発現", "基因表現"),
        def: L(
          "Process by which information encoded in a gene is transcribed and translated into a functional product affecting phenotype.",
          "遺伝子の情報が転写・翻訳されて機能的産物がつくられ、表現型に影響を与える過程。",
          "基因內的資訊經轉錄與翻譯產生功能性產物從而影響表型的過程。"
        ),
        ahl: true
      },
      {
        term: L("transcription factor", "転写因子", "轉錄因子"),
        def: L(
          "A regulatory protein (activator or repressor) that binds specific DNA sequences to increase or decrease transcription by RNA polymerase.",
          "特定の DNA 配列に結合して RNA ポリメラーゼによる転写を促進または抑制する調節タンパク質（活性化因子または抑制因子）。",
          "結合特定 DNA 序列以促進或抑制 RNA 聚合酶進行轉錄的調控蛋白（激活因子或阻遏蛋白）。"
        ),
        ahl: true
      },
      {
        term: L("promoter", "プロモーター", "啟動子"),
        def: L(
          "Non-transcribed DNA sequence upstream of a gene where RNA polymerase and transcription factors bind to initiate transcription.",
          "遺伝子の上流にある転写されない DNA 配列で、RNA ポリメラーゼと転写因子が結合して転写を開始する部位。",
          "位於基因上游的非轉錄 DNA 序列，供 RNA 聚合酶與轉錄因子結合以啟動轉錄。"
        ),
        ahl: true
      },
      {
        term: L("enhancer", "エンハンサー", "增強子"),
        def: L(
          "Distant DNA regulatory sequence bound by activator proteins that contact the promoter via DNA looping to boost transcription.",
          "活性化因子が結合し、DNA ループ形成によりプロモーターと接触して転写を促進する遠位の DNA 調節配列。",
          "遠端 DNA 調控序列，結合激活因子後透過 DNA 成環接觸啟動子以大幅提高轉錄速率。"
        ),
        ahl: true
      },
      {
        term: L("silencer", "サイレンサー", "沉默子"),
        def: L(
          "DNA regulatory sequence bound by repressor proteins to inhibit transcription of a target gene.",
          "抑制因子が結合して標的遺伝子の転写を阻害する DNA 調節配列。",
          "供阻遏蛋白結合以抑制靶基因轉錄的 DNA 調控序列。"
        ),
        ahl: true
      },
      {
        term: L("nuclease", "ヌクレアーゼ", "核酸酶"),
        def: L(
          "Cytoplasmic enzyme that digests mRNA molecules, regulating how long mRNA remains available for translation.",
          "mRNA 分子を分解し、翻訳に利用できる時間（寿命）を調節する細胞質の酵素。",
          "消化 mRNA 分子的胞質酶，調控 mRNA 留存於細胞質供翻譯的時間。"
        ),
        ahl: true
      },
      {
        term: L("3′ poly-A tail", "3′ ポリA鎖", "3′ 多聚 A 尾"),
        def: L(
          "String of adenine nucleotides at the 3′ end of eukaryotic mRNA whose length slows degradation by cytoplasmic nucleases.",
          "真核生物 mRNA の 3′ 末端にあるアデニン配列で、長いほど細胞質ヌクレアーゼによる分解が遅れる。",
          "真核生物 mRNA 3′ 端的一串腺嘌呤核苷酸，較長的多聚 A 尾能延緩胞質核酸酶降解。"
        ),
        ahl: true
      },
      {
        term: L("epigenesis", "エピジェネシス（後成発生）", "表觀發生"),
        def: L(
          "Development of distinct patterns of cell differentiation in multicellular organisms through regulated gene expression rather than DNA sequence change.",
          "DNA 塩基配列の変化ではなく、遺伝子発現の調節によって多細胞生物の細胞分化パターンが形成される過程。",
          "多細胞生物透過調控基因表現（而非改變 DNA 序列）發展出不同細胞分化模式的過程。"
        ),
        ahl: true
      },
      {
        term: L("epigenome", "エピゲノム", "表觀基因組"),
        def: L(
          "The complete set of chemical tags (such as DNA methylation and histone modifications) attached to DNA and histones in a cell.",
          "細胞内の DNA やヒストンに付加された化学的標識（DNA メチル化やヒストン修飾など）の全体。",
          "細胞內附着於 DNA 與組蛋白上的所有化學標記（如 DNA 甲基化與組蛋白修飾）之總稱。"
        ),
        ahl: true
      },
      {
        term: L("genome", "ゲノム", "基因組"),
        def: L(
          "The entirety of an organism's DNA base sequence, remaining essentially identical across somatic cells.",
          "生物がもつすべての DNA 塩基配列の総体で、体細胞間でほぼ同一である。",
          "生物體全部 DNA 鹼基序列的總和，在體細胞之間幾乎完全相同。"
        ),
        ahl: true
      },
      {
        term: L("transcriptome", "トランスクリプトーム", "轉錄組"),
        def: L(
          "The complete set of RNA transcripts (especially mRNA) present in a specific cell or tissue at a given time.",
          "ある時点の特定の細胞や組織に存在する全 RNA 転写産物（特に mRNA）の集合。",
          "特定時刻某個細胞或組織內全部 RNA 轉錄本（尤其是 mRNA）的總集合。"
        ),
        ahl: true
      },
      {
        term: L("proteome", "プロテオーム", "蛋白質組"),
        def: L(
          "The full set of proteins expressed by a cell, tissue or organism under specific conditions.",
          "特定の条件下で細胞・組織・生物によって発現されている全タンパク質の集合。",
          "細胞、組織或生物體在特定條件下所表現的全部蛋白質總和。"
        ),
        ahl: true
      },
      {
        term: L("DNA methylation", "DNA メチル化", "DNA 甲基化"),
        def: L(
          "Addition of methyl groups (–CH₃) to cytosine bases in promoters, typically silencing gene transcription.",
          "プロモーターのシトシン塩基にメチル基 (–CH₃) を付加し、通常は遺伝子転写を抑制する修飾。",
          "在啟動子胞嘧啶鹼基加上甲基 (–CH₃) 的修飾，通常使基因轉錄沉默。"
        ),
        ahl: true
      },
      {
        term: L("histone acetylation", "ヒストンアセチル化", "組蛋白乙醯化"),
        def: L(
          "Addition of acetyl groups to positively charged histone tails, neutralising charge to loosen chromatin and activate transcription.",
          "正電荷をもつヒストン尾部にアセチル基を付加し、電荷を中和してクロマチンを緩め転写を活性化する修飾。",
          "在帶正電組蛋白尾部加上乙醯基以中和電荷，令染色質鬆開並激活轉錄的修飾。"
        ),
        ahl: true
      },
      {
        term: L("epigenetic inheritance", "エピジェネティック遺伝", "表觀遺傳繼承"),
        def: L(
          "Transmission of gene-expression patterns via epigenetic tags through mitosis (maintaining cell identity) and partially via gametes.",
          "エピジェネティック標識を介した遺伝子発現パターンの伝達（有糸分裂での細胞同一性維持および配偶子を通じた一部伝達）。",
          "基因表現模式透過表觀遺傳標記經有絲分裂（維持細胞身份）及部分經配子傳遞的現象。"
        ),
        ahl: true
      },
      {
        term: L("genomic imprinting", "ゲノム刷り込み", "基因組印記"),
        def: L(
          "Parent-of-origin-specific silencing of alleles due to incomplete erasure of epigenetic tags in gametes (e.g. ligers vs tigons).",
          "配偶子形成時に一部のエピジェネティック標識が消去されないことで生じる親の性別依存的な対立遺伝子抑制（例：ライガーとタイゴン）。",
          "由於配子中部分表觀遺傳標記未被清除而造成的親本來源特異性等位基因沉默（例如獅虎與虎獅）。"
        ),
        ahl: true
      },
      {
        term: L("monozygotic twins", "一卵性双生児", "同卵雙胞胎"),
        def: L(
          "Twins developed from one zygote with identical genomes, used to study how environmental factors alter the epigenome and phenotype.",
          "1つの受精卵から発生し同一のゲノムをもつ双生児で、環境要因によるエピゲノムと表現型の変化を調べる研究に用いられる。",
          "由單一合子發育而成、擁有相同基因組的雙胞胎，用以研究環境因素如何改變表觀基因組與表型。"
        ),
        ahl: true
      }
    ],

    misconceptions: [
      {
        wrong: L(
          "Epigenetic tags change the DNA nucleotide base sequence (A, T, C, G) of differentiated cells.",
          "エピジェネティック標識は分化した細胞の DNA 塩基配列（A・T・C・G）を書き換える。",
          "表觀遺傳標記會改變分化細胞的 DNA 鹼基序列（A、T、C、G）。"
        ),
        right: L(
          "Epigenetic modifications (DNA methylation and histone acetylation/methylation) attach chemical tags <em>onto</em> DNA or histones to control chromatin accessibility <strong>without altering the DNA base sequence</strong>.",
          "エピジェネティック修飾は塩基配列を<strong>変えることなく</strong>、DNA やヒストンに化学的標識を付けてクロマチンの開き具合を調節します。",
          "表觀遺傳修飾（DNA 甲基化及組蛋白乙醯化／甲基化）是在 DNA 或組蛋白上加上化學標記以調節染色質開放度，<strong>完全不改變 DNA 鹼基序列</strong>。"
        ),
        ahl: true
      },
      {
        wrong: L(
          "Differentiated cells such as liver cells delete the genes they do not use (e.g. haemoglobin genes), keeping a smaller genome.",
          "肝細胞などの分化した細胞は使わない遺伝子（ヘモグロビン遺伝子など）を削除しており、より小さなゲノムをもつ。",
          "肝細胞等分化細胞會刪除不使用的基因（如血紅蛋白基因），只保留較小的基因組。"
        ),
        right: L(
          "Virtually all nucleated somatic cells retain the <strong>same complete genome</strong>; cell differentiation occurs because each cell expresses a distinct <strong>transcriptome and proteome</strong> controlled by its epigenome and transcription factors.",
          "有核体細胞は原則として<strong>すべて同じ完全なゲノム</strong>を保持しており、エピゲノムと転写因子の制御によって異なる<strong>トランスクリプトームとプロテオーム</strong>を発現することで分化します。",
          "幾乎所有有核體細胞都保留<strong>完全相同的基因組</strong>；細胞分化是因為各細胞受表觀基因組與轉錄因子調控，表現出不同的<strong>轉錄組與蛋白質組</strong>。"
        ),
        ahl: true
      },
      {
        wrong: L(
          "Histone methylation always silences genes just like promoter DNA methylation.",
          "ヒストンのメチル化は、プロモーター DNA のメチル化とまったく同様に常に遺伝子を抑制する。",
          "組蛋白甲基化和啟動子 DNA 甲基化一樣，總是使基因沉默。"
        ),
        right: L(
          "Promoter DNA methylation typically silences transcription, and histone acetylation opens chromatin to activate transcription, whereas <strong>histone methylation can either activate or repress transcription</strong> depending on which histone tail residue is methylated.",
          "プロモーター DNA メチル化は通常抑制、ヒストンアセチル化は活性化ですが、<strong>ヒストンメチル化は修飾される部位によって活性化と抑制のどちらにもなり得ます</strong>。",
          "啟動子 DNA 甲基化通常抑制轉錄，組蛋白乙醯化打開染色質激活轉錄，但<strong>組蛋白甲基化視乎修飾位點不同可激活或抑制轉錄</strong>。"
        ),
        ahl: true
      },
      {
        wrong: L(
          "All epigenetic tags are completely erased during sperm and egg formation, so none can ever pass to offspring.",
          "精子と卵の形成中にすべてのエピジェネティック標識が完全に消去されるため、子へ伝わることは決してない。",
          "精子與卵子形成時所有表觀遺傳標記均被完全清除，絕不會遺傳給後代。"
        ),
        right: L(
          "Most epigenetic tags are erased during gametogenesis and early embryogenesis, but a small fraction <strong>escapes erasure</strong>, producing <strong>genomic imprinting</strong> (seen in ligers vs tigons) and occasional transgenerational epigenetic inheritance.",
          "ほとんどの標識は消去されますが、ごく一部は<strong>消去を免れて</strong>配偶子に残り、ライガーとタイゴンの違いのような<strong>ゲノム刷り込み</strong>などを生み出します。",
          "大部分標記確會被清除，但少數會<strong>逃過清除</strong>留在配子中，產生<strong>基因組印記</strong>（見於獅虎與虎獅）及偶發的跨代表觀遺傳。"
        ),
        ahl: true
      },
      {
        wrong: L(
          "Ligers are larger than tigons because ligers inherit different species' genes than tigons do.",
          "ライガーがタイゴンより大きいのは、受け継ぐライオンとトラの遺伝子種類が異なるからである。",
          "獅虎比虎獅大是因為牠們繼承了不同物種的基因組合。"
        ),
        right: L(
          "Both ligers and tigons inherit one haploid set of lion nuclear chromosomes and one haploid set of tiger nuclear chromosomes; they differ because <strong>genomic imprinting</strong> silences alleles differently depending on whether each gene set came from the mother or the father.",
          "ライガーもタイゴンもライオンとトラの核染色体を1組ずつ受け継ぎますが、<strong>ゲノム刷り込み</strong>により父親由来か母親由来かで発現する成長関連遺伝子が逆転するため体格差が生じます。",
          "獅虎與虎獅同樣繼承一套獅子與一套老虎的細胞核染色體；兩者體型差異是因為<strong>基因組印記</strong>視乎基因來自父本還是母本而作不同調控。"
        ),
        ahl: true
      },
      {
        wrong: L(
          "In <em>E. coli</em>, lactose binds directly to the promoter to turn on RNA polymerase.",
          "大腸菌において、ラクトースはプロモーターに直接結合して RNA ポリメラーゼを活性化する。",
          "在大腸桿菌中，乳糖直接結合啟動子以啟動 RNA 聚合酶。"
        ),
        right: L(
          "Lactose binds the <strong>repressor protein</strong> (not DNA), causing a conformational change so the repressor detaches from the <strong>operator</strong>, freeing the path for RNA polymerase.",
          "ラクトースが結合するのは DNA ではなく<strong>リプレッサータンパク質</strong>です。これによりリプレッサーの形が変わって<strong>オペレーター</strong>から外れ、RNA ポリメラーゼが転写できるようになります。",
          "乳糖結合的是<strong>阻遏蛋白</strong>而非 DNA；結合引發構象變化令阻遏蛋白從<strong>操縱位點 (operator)</strong> 脫離，讓 RNA 聚合酶順利轉錄。"
        ),
        ahl: true
      }
    ],

    beyondSyllabus: [
      L(
        "You do not need to learn cAMP–CAP positive activation mechanics of the <em>lac</em> operon or tryptophan (<em>trp</em>) operon attenuation.",
        "ラクトースオペロンにおける cAMP–CAP による正の制御やトリプトファンオペロンのアテニュエーションは不要です。",
        "你不需要學習 <em>lac</em> 操縱子的 cAMP–CAP 正調控機制或色氨酸 (<em>trp</em>) 操縱子的衰減調控。"
      ),
      L(
        "You do not need to memorise specific histone residue nomenclature such as H3K4me3, H3K9ac or H3K27me3, or enzyme names such as DNMT1, HAT or HDAC.",
        "H3K4me3・H3K27me3 といった具体的なヒストン残基番号や、DNMT1・HAT・HDAC などの酵素名は暗記不要です。",
        "你不需要背誦具體組蛋白修飾位點編號（如 H3K4me3、H3K27me3）或具體酶類名稱（如 DNMT、HAT、HDAC）。"
      ),
      L(
        "You do not need to study X-chromosome inactivation (Barr body formation / <em>XIST</em> RNA) or microRNA / siRNA RISC-complex interference mechanisms.",
        "X染色体不活性化（バー小体・<em>XIST</em> RNA）や miRNA・siRNA の RISC 複合体による機構は範囲外です。",
        "你不需要學習 X 染色體失活（巴氏小體／<em>XIST</em> RNA）或 miRNA／siRNA 經 RISC 複合物的干擾機制。"
      ),
      L(
        "You do not need to name the individual enzymes of the <em>lac</em> operon (<em>lacZ</em>, <em>lacY</em>, <em>lacA</em>) beyond knowing that genes for lactose metabolism/lactase are transcribed when lactose removes the repressor.",
        "<em>lacZ・lacY・lacA</em> などの個別遺伝子名は不要です（ラクトースがリプレッサーを外して乳糖分解酵素遺伝子の転写を許す仕組みを押さえれば十分です）。",
        "除了知道乳糖移走阻遏蛋白後能轉錄乳糖代謝／乳糖酶基因外，你不需要背誦 <em>lacZ、lacY、lacA</em> 等個別基因名稱。"
      ),
      L(
        "You do not need to name specific imprinted genes (such as <em>IGF2</em> or <em>IGF2R</em>) when explaining liger and tigon differences.",
        "ライガーとタイゴンの解説で具体的な刷り込み遺伝子名（<em>IGF2</em> や <em>IGF2R</em> など）を暗記する必要はありません。",
        "解釋獅虎與虎獅體型差異時，不需要記誦具體的印記基因名稱（如 <em>IGF2</em> 或 <em>IGF2R</em>）。"
      )
    ],

    links: [
      {
        to: "B1.2",
        why: L(
          "Transcription factors, steroid receptors, histones and cytoplasmic nucleases all depend on specific 3-D protein conformations that change when ligands or acetyl groups bind.",
          "転写因子・ステロイド受容体・ヒストン・ヌクレアーゼはいずれも、リガンドや修飾基の結合に応じて変化する固有の立体構造に依存している。",
          "轉錄因子、類固醇受體、組蛋白與核酸酶均依賴受配體或修飾基結合而改變的三維蛋白質構象發揮功能。"
        )
      },
      {
        to: "C2.1",
        why: L(
          "Hydrophobic steroid hormones such as oestradiol cross the plasma membrane and bind intracellular receptors that act directly as transcription factors in the nucleus.",
          "エストラジオールなどの疎水性ステロイドホルモンは細胞膜を通過し、核内で直接転写因子として働く細胞内受容体に結合する。",
          "雌二醇等疏水性類固醇激素能直接穿過質膜並結合胞內受體，複合物在核內直接作為轉錄因子調控基因表現。"
        )
      },
      {
        to: "D1.2",
        why: L(
          "Pre-mRNA transcription from promoters, addition of the 3′ poly-A tail, alternative splicing and translation on ribosomes link directly to post-transcriptional mRNA degradation and proteome diversity.",
          "プロモーターからの転写、3′ ポリA 鎖付加、選択的スプライシング、リボソームでの翻訳は、mRNA 分解制御やプロテオームの多様性と直接つながっている。",
          "從啟動子轉錄、加上 3′ 多聚 A 尾、選擇性剪接及核糖體翻譯，與轉錄後 mRNA 降解調控及蛋白質組多樣性緊密相連。"
        )
      },
      {
        to: "D2.1",
        why: L(
          "Mitotic epigenetic inheritance ensures that daughter cells produced by mitosis retain the differentiated identity of the parent cell.",
          "有糸分裂におけるエピジェネティック遺伝により、分裂で生じた娘細胞が親細胞の分化した性質を維持できる。",
          "有絲分裂中的表觀遺傳繼承確保分裂產生的子細胞保留親細胞的分化身份。"
        )
      },
      {
        to: "D3.1",
        why: L(
          "Oestradiol regulates gene expression in endometrial cells to stimulate thickening of the uterine lining during the human menstrual cycle.",
          "エストラジオールはヒトの月経周期において子宮内膜細胞の遺伝子発現を調節し、子宮内膜の肥厚を引き起こす。",
          "雌二醇在人類月經週期中調控子宮內膜細胞的基因表現，促進子宮內膜增厚。"
        )
      },
      {
        to: "D3.2",
        why: L(
          "Phenotypic plasticity allows an organism with a fixed genotype to develop different traits in different environments through altered patterns of gene expression.",
          "表現型可塑性では、同じ遺伝子型をもつ生物が環境に応じた遺伝子発現パターンの変化によって異なる形質を発達させる。",
          "表型可塑性使擁有固定基因型的生物能因應不同環境改變基因表現模式，發育出不同性狀。"
        )
      }
    ],

    questions: [
      /* Q01: AHL MCQ (diff 1) */
      {
        id: "d2-2-q01",
        type: "mcq",
        ahl: true,
        difficulty: 1,
        ref: "D2.2.2",
        paper: "1A",
        stem: L(
          "How can an enhancer sequence located 10 000 base pairs upstream of a gene stimulate transcription at the promoter?",
          "ある遺伝子の上流 10,000塩基対も離れた位置にあるエンハンサー配列は、どのようにしてプロモーターでの転写を促進できるのか。",
          "位於基因上游 10 000 個鹼基對外的增強子序列，如何刺激啟動子處的轉錄作用？"
        ),
        options: [
          L(
            "Activator transcription factors bind the enhancer and DNA looping brings them into contact with proteins at the promoter to recruit RNA polymerase.",
            "活性化因子（転写因子）がエンハンサーに結合し、DNA のループ形成によってプロモーター上のタンパク質と接触し RNA ポリメラーゼを呼び込む。",
            "激活因子轉錄因子結合增強子，透過 DNA 成環與啟動子上的蛋白接觸並招募 RNA 聚合酶。"
          ),
          L(
            "The enhancer is transcribed into mRNA first and then translated into a primer for RNA polymerase.",
            "エンハンサーが先に mRNA へ転写され、RNA ポリメラーゼのプライマーへと翻訳される。",
            "增強子先轉錄為 mRNA，再翻譯成 RNA 聚合酶的引物。"
          ),
          L(
            "The intervening 10 000 base pairs are permanently deleted from the chromosome during differentiation.",
            "分化の過程で、間にある 10,000塩基対が染色体から永久に欠失する。",
            "細胞分化期間，中間相隔的 10 000 個鹼基對會從染色體永久刪除。"
          ),
          L(
            "Enhancers act as cytoplasmic nucleases that lengthen the 3′ poly-A tail of pre-mRNA.",
            "エンハンサーは細胞質のヌクレアーゼとして働き、pre-mRNA の 3′ ポリA 鎖を伸ばす。",
            "增強子作為胞質核酸酶，延長前體 mRNA 的 3′ 多聚 A 尾。"
          )
        ],
        answer: 0,
        explanation: L(
          "A is correct: activator proteins bind distant enhancers and bend the intervening DNA into a loop (DNA looping) so they interact with the promoter and RNA polymerase. Enhancers are non-coding DNA (B wrong), DNA is not deleted (C wrong), and nucleases digest mRNA in the cytoplasm (D wrong).",
          "A が正解。活性化因子が遠位のエンハンサーに結合し、間の DNA がループ状に折れ曲がる（DNA ループ形成）ことでプロモーターと RNA ポリメラーゼに接触して転写を活性化します。B・C・D は誤りです。",
          "A 正確：激活因子結合遠端增強子後藉 DNA 成環接觸啟動子與 RNA 聚合酶。增強子屬非編碼 DNA (B 錯)；分化不會刪除 DNA (C 錯)；核酸酶在胞質降解 mRNA (D 錯)。"
        )
      },

      /* Q02: AHL MCQ (diff 1) */
      {
        id: "d2-2-q02",
        type: "mcq",
        ahl: true,
        difficulty: 1,
        ref: "D2.2.5",
        paper: "1A",
        stem: L(
          "Which row accurately compares the genome, transcriptome and proteome between an adult human pancreatic β cell and a skeletal muscle fibre from the same individual?",
          "同一人物の成体における膵β細胞と骨格筋繊維の間で、ゲノム・トランスクリプトーム・プロテオームを正しく比較している行はどれか。",
          "下列哪一行準確比較同一個成年人體內的胰島 β 細胞與骨骼肌纖維之間的基因組、轉錄組及蛋白質組？"
        ),
        options: [
          L("Genome: identical | Transcriptome: different | Proteome: different", "ゲノム：同一 ｜ トランスクリプトーム：異なる ｜ プロテオーム：異なる", "基因組：相同 ｜ 轉錄組：不同 ｜ 蛋白質組：不同"),
          L("Genome: different | Transcriptome: identical | Proteome: different", "ゲノム：異なる ｜ トランスクリプトーム：同一 ｜ プロテオーム：異なる", "基因組：不同 ｜ 轉錄組：相同 ｜ 蛋白質組：不同"),
          L("Genome: identical | Transcriptome: identical | Proteome: different", "ゲノム：同一 ｜ トランスクリプトーム：同一 ｜ プロテオーム：異なる", "基因組：相同 ｜ 轉錄組：相同 ｜ 蛋白質組：不同"),
          L("Genome: different | Transcriptome: different | Proteome: different", "ゲノム：異なる ｜ トランスクリプトーム：異なる ｜ プロテオーム：異なる", "基因組：不同 ｜ 轉錄組：不同 ｜ 蛋白質組：不同")
        ],
        answer: 0,
        explanation: L(
          "Both cells arise by mitosis from the same zygote, so their nuclear genomes are identical (except rare somatic mutations). Because each cell type expresses a specialised subset of genes (e.g. insulin in β cells vs actin/myosin in muscle), both their transcriptomes and their proteomes differ sharply.",
          "どちらの細胞も同じ受精卵から体細胞分裂で生じるため核ゲノムは同一ですが、分化により発現する遺伝子群が異なるため（β細胞ではインスリン、筋細胞ではアクチン・ミオシンなど）、トランスクリプトームもプロテオームも大きく異なります。",
          "兩種細胞均源自同一受精卵的有絲分裂，故細胞核基因組相同；但因分別特化並表現不同基因組合（如 β 細胞表現胰島素、肌纖維表現肌動蛋白／肌球蛋白），兩者的轉錄組與蛋白質組均截然不同。"
        )
      },

      /* Q03: AHL MULTI (diff 2) */
      {
        id: "d2-2-q03",
        type: "multi",
        ahl: true,
        difficulty: 2,
        ref: "D2.2.3, D2.2.6",
        paper: "1A",
        stem: L(
          "Select ALL molecular changes that typically INCREASE the rate of protein production from a specific eukaryotic gene.",
          "特定の真核生物遺伝子からのタンパク質産生速度を通常「増加させる」分子変化をすべて選べ。",
          "選出所有通常會「增加」某特定真核基因蛋白質產量速率的分子變化。"
        ),
        options: [
          L(
            "Acetylation of positively charged lysine tails on histone proteins associated with the gene.",
            "その遺伝子付近のヒストンタンパク質の正電荷をもつリシン尾部へのアセチル化。",
            "與該基因相關組蛋白尾部帶正電賴氨酸的乙醯化。"
          ),
          L(
            "Addition of methyl groups to cytosine bases across the gene's promoter sequence.",
            "その遺伝子のプロモーター配列のシトシン塩基へのメチル基の付加。",
            "在該基因啟動子序列的胞嘧啶鹼基上加上甲基。"
          ),
          L(
            "Binding of an activator transcription factor to an enhancer followed by DNA looping.",
            "エンハンサーへの活性化転写因子の結合とそれに続く DNA ループ形成。",
            "激活轉錄因子結合增強子並隨之發生 DNA 成環。"
          ),
          L(
            "Increasing the length of the 3′ poly-A tail on the gene's mRNA transcript.",
            "その遺伝子の mRNA 転写産物の 3′ ポリA 鎖を長くすること。",
            "延長該基因 mRNA 轉錄本上的 3′ 多聚 A 尾長度。"
          ),
          L(
            "Binding of a repressor protein to a silencer sequence upstream of the gene.",
            "遺伝子上流のサイレンサー配列への抑制タンパク質の結合。",
            "阻遏蛋白結合該基因上游的沉默子序列。"
          )
        ],
        answer: [0, 2, 3],
        explanation: L(
          "A (histone acetylation loosens chromatin), C (enhancer + activator looping boosts transcription) and D (longer 3′ poly-A tail delays nuclease degradation so more translation occurs) all increase protein output. B (promoter DNA methylation) and E (repressor on silencer) both decrease transcription.",
          "A（ヒストンアセチル化によるクロマチン弛緩）、C（エンハンサーと活性化因子のループ形成による転写促進）、D（長い 3′ ポリA 鎖による mRNA 寿命延長）はいずれもタンパク質産生を増やします。B（プロモーターメチル化）と E（サイレンサーへの抑制因子結合）は転写を低下させます。",
          "A（組蛋白乙醯化鬆開染色質）、C（增強子與激活因子成環促進轉錄）及 D（較長 3′ 多聚 A 尾延緩核酸酶降解以增加翻譯次數）均會提高蛋白產量；B（啟動子甲基化）與 E（阻遏蛋白結合沉默子）則抑制轉錄。"
        )
      },

      /* Q04: AHL MATCH (diff 2) */
      {
        id: "d2-2-q04",
        type: "match",
        ahl: true,
        difficulty: 2,
        ref: "D2.2.2, D2.2.6",
        paper: "1A",
        stem: L(
          "Match each regulatory element or epigenetic modification to its direct molecular mechanism.",
          "各調節配列またはエピジェネティック修飾を、その直接の分子機構と対応させよ。",
          "把每個調控元件或表觀遺傳修飾與其直接分子機制配對。"
        ),
        pairs: [
          {
            left: L("Promoter DNA methylation", "プロモーター DNA メチル化", "啟動子 DNA 甲基化"),
            right: L(
              "Methyl groups on cytosines block transcription factor binding and silence transcription",
              "シトシン上のメチル基が転写因子の結合を阻み転写を抑制する",
              "胞嘧啶上的甲基阻擋轉錄因子結合並使轉錄沉默"
            )
          },
          {
            left: L("Histone acetylation", "ヒストンアセチル化", "組蛋白乙醯化"),
            right: L(
              "Neutralises positive histone tails so DNA loosens and RNA polymerase gains access",
              "正電荷をもつヒストン尾部を中和し DNA を緩めて RNA ポリメラーゼを近づける",
              "中和組蛋白尾部正電荷使 DNA 鬆開並讓 RNA 聚合酶接觸啟動子"
            )
          },
          {
            left: L("3′ poly-A tail", "3′ ポリA 鎖", "3′ 多聚 A 尾"),
            right: L(
              "Protects cytoplasmic mRNA against rapid digestion by nucleases",
              "細胞質の mRNA がヌクレアーゼにより素早く分解されるのを防ぐ",
              "保護胞質 mRNA 免被核酸酶迅速消化分解"
            )
          },
          {
            left: L("Silencer sequence", "サイレンサー配列", "沉默子序列"),
            right: L(
              "DNA regulatory site bound by repressor proteins to inhibit gene transcription",
              "抑制タンパク質が結合して標的遺伝子の転写を阻害する DNA 調節部位",
              "供阻遏蛋白結合以抑制靶基因轉錄的 DNA 調控位點"
            )
          }
        ],
        explanation: L(
          "Promoter DNA methylation silences transcription; histone acetylation neutralises lysine positive charge to loosen chromatin; the 3′ poly-A tail slows nuclease decay; silencers bind repressor transcription factors.",
          "プロモーター DNA メチル化は抑制、ヒストンアセチル化は正電荷中和によるクロマチン弛緩、3′ ポリA 鎖はヌクレアーゼ分解の遅延、サイレンサーは抑制因子の結合部位です。",
          "啟動子 DNA 甲基化沉默轉錄；組蛋白乙醯化中和正電荷鬆開染色質；3′ 多聚 A 尾延緩核酸酶降解；沉默子結合阻遏蛋白。"
        )
      },

      /* Q05: AHL ORDER (diff 1) */
      {
        id: "d2-2-q05",
        type: "order",
        ahl: true,
        difficulty: 1,
        ref: "D2.2.11",
        paper: "1A",
        stem: L(
          "Arrange the events in the correct order when lactose is added to an <em>E. coli</em> culture previously grown without lactose.",
          "ラクトースを含まない培地で培養されていた大腸菌 (<em>E. coli</em>) にラクトースを添加したときに起こる反応を正しい順に並べよ。",
          "把在不含乳糖培養基生長的大腸桿菌 (<em>E. coli</em>) 加入乳糖後發生的事件按正確順序排列。"
        ),
        items: [
          L(
            "Prior to adding lactose, a repressor protein is bound to the operator, blocking RNA polymerase.",
            "ラクトース添加前は、リプレッサータンパク質がオペレーターに結合し RNA ポリメラーゼを遮断している。",
            "加入乳糖前，阻遏蛋白結合在操縱位點 (operator) 上，阻擋 RNA 聚合酶。"
          ),
          L(
            "Lactose enters the bacterial cell and binds directly to the repressor protein.",
            "ラクトースが細菌細胞内に入り、リプレッサータンパク質に直接結合する。",
            "乳糖進入細菌細胞並直接結合阻遏蛋白。"
          ),
          L(
            "Conformational change causes the repressor protein to detach from the operator.",
            "立体構造の変化により、リプレッサータンパク質がオペレーターから離れる。",
            "構象變化導致阻遏蛋白從 operator 上脫離。"
          ),
          L(
            "RNA polymerase binds the promoter freely and transcribes genes needed for lactose metabolism into mRNA.",
            "RNA ポリメラーゼがプロモーターから自由に転写を行い、ラクトース代謝に必要な遺伝子の mRNA を合成する。",
            "RNA 聚合酶順利沿啟動子轉錄乳糖代謝基因並產生 mRNA。"
          )
        ],
        explanation: L(
          "In E. coli, the repressor blocks transcription at the operator until lactose binds the repressor itself, triggering a shape change that releases the repressor and permits RNA polymerase to transcribe.",
          "大腸菌ではリプレッサーがオペレーターで転写を止めていますが、ラクトースがリプレッサー自体に結合して形を変えることでオペレーターから外れ、転写が始まります。",
          "在大腸桿菌中，阻遏蛋白一直結合 operator 阻礙轉錄，直至乳糖結合阻遏蛋白本身並引發構象變化使其脫離，RNA 聚合酶方能進行轉錄。"
        )
      },

      /* Q06: AHL MCQ (diff 2) */
      {
        id: "d2-2-q06",
        type: "mcq",
        ahl: true,
        difficulty: 2,
        ref: "D2.2.11",
        paper: "1A",
        stem: L(
          "How does the steroid hormone oestradiol stimulate proliferation of human uterine endometrial cells?",
          "ステロイドホルモンであるエストラジオールは、どのようにしてヒトの子宮内膜細胞の増殖を刺激するか。",
          "類固醇激素雌二醇如何刺激人類子宮內膜細胞增生？"
        ),
        options: [
          L(
            "It diffuses across the plasma membrane, binds an intracellular receptor, and the complex acts as a transcription factor to activate uterine-lining growth genes.",
            "細胞膜を拡散通過して細胞内受容体に結合し、その複合体が転写因子として働いて子宮内膜の成長遺伝子の転写を活性化する。",
            "它擴散穿過質膜並結合胞內受體，複合物作為轉錄因子激活促進子宮內膜生長的基因轉錄。"
          ),
          L(
            "It binds a G-protein-coupled receptor on the outer cell surface to open Na⁺ channels without entering the cell.",
            "細胞内には入らず、細胞表面の Gタンパク質共役受容体に結合して Na⁺ チャネルを開く。",
            "它不進入細胞，而是結合細胞表面的 G 蛋白偶聯受體以打開 Na⁺ 通道。"
          ),
          L(
            "It acts as a cytoplasmic nuclease that digests progesterone mRNA.",
            "細胞質のヌクレアーゼとして働き、プロゲステロン mRNA を分解する。",
            "它作為胞質核酸酶，消化分解孕酮 mRNA。"
          ),
          L(
            "It methylates the promoter of every mitotic cyclin gene to arrest cells in G₀.",
            "すべての有糸分裂サイクリン遺伝子のプロモーターをメチル化して細胞を G₀ 期に停止させる。",
            "它使所有有絲分裂週期蛋白基因的啟動子甲基化，令細胞停留在 G₀ 期。"
          )
        ],
        answer: 0,
        explanation: L(
          "A is correct: oestradiol is hydrophobic, so it crosses the phospholipid bilayer and binds an intracellular receptor. The hormone–receptor complex enters the nucleus and acts as a transcription factor regulating target gene expression (link to C2.1). B describes hydrophilic hormones/neurotransmitters; C and D are false.",
          "A が正解。エストラジオールは疎水性のため細胞膜を通過して細胞内受容体に結合し、その複合体が核内で転写因子として働いて遺伝子発現を調節します（C2.1 参照）。B は親水性リガンド、C・D は誤りです。",
          "A 正確：雌二醇為疏水性分子，能穿過磷脂雙層結合胞內受體，激素–受體複合物進入細胞核作為轉錄因子調控靶基因表現（連結 C2.1）。B 描述親水性分子，C 與 D 皆誤。"
        )
      },

      /* Q07: AHL SHORT Paper 2 (diff 2) */
      {
        id: "d2-2-q07",
        type: "short",
        ahl: true,
        difficulty: 2,
        ref: "D2.2.6",
        paper: "2",
        commandTerm: "Distinguish",
        marks: 4,
        stem: L(
          "Distinguish between the effects of promoter DNA methylation and histone acetylation on chromatin structure and gene transcription.",
          "プロモーター DNA のメチル化とヒストンのアセチル化について、クロマチン構造および遺伝子転写への影響の違いを区別して説明せよ。",
          "區分啟動子 DNA 甲基化與組蛋白乙醯化對染色質結構及基因轉錄的影響。"
        ),
        markscheme: [
          L(
            "Promoter DNA methylation adds methyl groups (–CH₃) to cytosine bases in the DNA promoter",
            "プロモーター DNA メチル化は、DNA プロモーターのシトシン塩基にメチル基 (–CH₃) を付加する",
            "啟動子 DNA 甲基化在 DNA 啟動子的胞嘧啶鹼基加上甲基 (–CH₃)"
          ),
          L(
            "DNA methylation typically silences / decreases transcription by blocking transcription factor or RNA polymerase binding and promoting tight chromatin packing",
            "DNA メチル化は転写因子や RNA ポリメラーゼの結合を妨げクロマチンを凝縮させるため、通常は転写を抑制（サイレンシング）する",
            "DNA 甲基化阻礙轉錄因子與 RNA 聚合酶結合並促使染色質緊縮，通常沉默／抑制轉錄"
          ),
          L(
            "Histone acetylation adds acetyl groups to positively charged lysine tails of histones, neutralising their positive charge",
            "ヒストンアセチル化はヒストン尾部の正電荷リシンにアセチル基を付加して正電荷を中和する",
            "組蛋白乙醯化在組蛋白尾部帶正電賴氨酸加上乙醯基以中和正電荷"
          ),
          L(
            "This weakens attraction to negatively charged DNA, loosening chromatin (euchromatin) so RNA polymerase accesses the promoter and transcription increases",
            "これにより負電荷の DNA との引力が弱まりクロマチンが緩んで RNA ポリメラーゼが結合しやすくなり、転写が活性化される",
            "這削弱與帶負電 DNA 的靜電吸引，令染色質鬆開以便 RNA 聚合酶接觸啟動子，從而激活轉錄"
          )
        ],
        modelAnswer: L(
          "Promoter DNA methylation attaches methyl groups directly to cytosine bases in a gene's promoter, which typically blocks transcription-factor and RNA polymerase binding and recruits chromatin-condensing proteins to silence transcription. In contrast, histone acetylation attaches acetyl groups to positively charged lysine tails on histone proteins, neutralising their positive charge; this weakens electrostatic attraction to the negatively charged DNA backbone, loosening chromatin so transcription factors and RNA polymerase can bind and activate transcription.",
          "プロモーター DNA のメチル化ではプロモーター領域のシトシン塩基に直接メチル基が付加され、転写因子や RNA ポリメラーゼの結合を阻んでクロマチンを凝縮させ、通常は転写を抑制する。これに対し、ヒストンのアセチル化ではヒストン尾部の正電荷をもつリシンにアセチル基が付加されて正電荷が中和されるため、負電荷の DNA との引力が弱まってクロマチンが緩み、転写因子や RNA ポリメラーゼが結合して転写が活性化される。",
          "啟動子 DNA 甲基化直接把甲基加到基因啟動子的胞嘧啶上，阻礙轉錄因子與 RNA 聚合酶結合並吸引緊縮染色質的蛋白，通常使轉錄沉默。相反，組蛋白乙醯化把乙醯基加到組蛋白尾部帶正電的賴氨酸上，中和正電荷以削弱與負電 DNA 的吸引，令染色質鬆開並讓轉錄因子和 RNA 聚合酶結合，從而激活轉錄。"
        )
      },

      /* Q08: AHL SHORT Paper 2 (diff 2) */
      {
        id: "d2-2-q08",
        type: "short",
        ahl: true,
        difficulty: 2,
        ref: "D2.2.7–8",
        paper: "2",
        commandTerm: "Explain",
        marks: 4,
        stem: L(
          "Explain how exposure to urban air pollution can increase long-term risk of inflammatory respiratory disease even without causing mutations in immune-system genes.",
          "都市の大気汚染への曝露が、免疫系遺伝子に突然変異を起こさなくても、長期的な炎症性呼吸器疾患のリスクを高めうる仕組みを説明せよ。",
          "解釋接觸城市空氣污染即使沒有在免疫系統基因引發突變，為何仍能增加長期發炎性呼吸系統疾病的風險。"
        ),
        markscheme: [
          L(
            "Air pollutants act as environmental factors that alter epigenetic tags (DNA methylation and/or histone modifications) without changing DNA base sequences",
            "大気汚染物質は DNA 塩基配列を変えずにエピジェネティック標識（DNA メチル化やヒストン修飾）を変化させる環境要因として働く",
            "空氣污染物作為環境因素，在不改變 DNA 鹼基序列下改變表觀遺傳標記（DNA 甲基化與／或組蛋白修飾）"
          ),
          L(
            "These epigenetic changes alter the transcription / expression of genes controlling immune responses and airway inflammation",
            "このエピジェネティック変化が免疫応答や気道炎症を制御する遺伝子の転写・発現を変化させる",
            "這些表觀遺傳變化改變調控免疫反應與氣道發炎基因的轉錄與表現"
          ),
          L(
            "For example, hypomethylation or histone acetylation of pro-inflammatory genes increases inflammatory cytokine production (or hypermethylation silences anti-inflammatory/regulatory genes)",
            "例えば炎症促進遺伝子の脱メチル化やヒストンアセチル化で炎症性サイトカイン産生が増える（または抑制遺伝子の過剰メチル化で抑えられる）",
            "例如促炎基因低甲基化或組蛋白乙醯化增加發炎細胞因子產生（或抑炎調控基因被過度甲基化沉默）"
          ),
          L(
            "Epigenetic tags are copied through mitotic cell divisions (mitotic epigenetic inheritance), maintaining altered immune reactivity long after exposure",
            "エピジェネティック標識は体細胞分裂（有糸分裂でのエピジェネティック遺伝）を通じてコピーされるため、曝露後も変化した免疫反応が持続する",
            "表觀遺傳標記可經有絲分裂複製傳給子細胞（有絲分裂表觀遺傳繼承），使改變了的免疫反應在暴露後長期持續"
          )
        ],
        modelAnswer: L(
          "Components of urban air pollution trigger changes in epigenetic tags—such as DNA methylation and histone modifications—without altering DNA base sequences. These tags modify chromatin accessibility at genes regulating immune responses and inflammation (for example, upregulating pro-inflammatory genes or silencing anti-inflammatory regulators). Because epigenetic tag patterns are copied during mitosis (epigenetic inheritance), dividing airway and immune cells retain the altered expression profile long after pollution exposure.",
          "都市の大気汚染物質は、DNA 塩基配列を変えずに DNA メチル化やヒストン修飾などのエピジェネティック標識を変化させる。これにより免疫応答や炎症を制御する遺伝子のクロマチン構造が変化し、炎症性サイトカイン遺伝子の発現亢進や制御遺伝子の抑制が生じる。こうしたエピジェネティック標識は有糸分裂の際に娘細胞へ受け継がれる（エピジェネティック遺伝）ため、汚染曝露の後も気道や免疫細胞の変化した応答が長く持続する。",
          "城市空氣污染物可在不改變 DNA 鹼基序列的情況下，誘發 DNA 甲基化與組蛋白修飾等表觀遺傳標記改變。這些標記改變調控免疫反應與發炎基因的染色質開放度（例如上調促炎基因或沉默抗炎調控基因）。由於表觀遺傳標記會在有絲分裂時複製傳給子細胞（表觀遺傳繼承），分裂中的氣道與免疫細胞會在暴露過後仍長期保留異常的免疫表現。"
        )
      },

      /* Q09: AHL MCQ (diff 3) */
      {
        id: "d2-2-q09",
        type: "mcq",
        ahl: true,
        difficulty: 3,
        ref: "D2.2.9",
        paper: "1A",
        stem: L(
          "A male lion and female tiger produce a liger (remarkably large), whereas a male tiger and female lion produce a tigon (much smaller). What best accounts for this difference?",
          "オスのライオンとメスのトラの交雑種であるライガーは非常に大きくなる一方、オスのトラとメスのライオンから生まれるタイゴンはかなり小さい。この違いを最もよく説明するものはどれか。",
          "雄獅與雌虎產下的獅虎體型極為龐大，而雄虎與雌獅產下的虎獅卻細小得多。甚麼最能解釋這項差異？"
        ),
        options: [
          L(
            "Incomplete erasure of epigenetic tags in gametes produces parent-of-origin genomic imprinting, so growth genes are expressed differently depending on whether each species' chromosomes came from sperm or ovum.",
            "配偶子におけるエピジェネティック標識の不完全な消去が親由来特異的なゲノム刷り込みを生み、各種の染色体が精子由来か卵由来かによって成長遺伝子の発現が異なるため。",
            "配子中表觀遺傳標記清除不完全產生親本來源特異的基因組印記，使生長基因因各自來自精子或卵子而有不同表現。"
          ),
          L(
            "Male lions pass twice as many nuclear chromosomes to their offspring as female lions do.",
            "オスのライオンはメスのライオンの2倍の数の核染色体を子に伝えるため。",
            "雄獅傳給後代的細胞核染色體數目是雌獅的兩倍。"
          ),
          L(
            "Tiger sperm carry extra chlorophyll-like plastid genes that inhibit mitosis.",
            "トラの精子には有糸分裂を阻害する葉緑体様の細胞小器官遺伝子が含まれるため。",
            "老虎精子攜帶抑制有絲分裂的額外質體基因。"
          ),
          L(
            "Lions and tigers use completely different genetic codes (codons) for amino acids.",
            "ライオンとトラではアミノ酸を指定する遺伝暗号（コドン）がまったく異なるため。",
            "獅子與老虎使用完全不同的氨基酸遺傳密碼子。"
          )
        ],
        answer: 0,
        explanation: L(
          "A is correct: reciprocal hybrids (liger vs tigon) carry matching nuclear gene sets (one lion set + one tiger set), proving the size difference is driven by genomic imprinting — incomplete erasure of parental epigenetic tags in sperm and ova. B, C and D are factually wrong (both sexes contribute haploid chromosome sets, animals have no plastids, and the genetic code is universal).",
          "A が正解。ライガーとタイゴンはどちらもライオンとトラの染色体を1組ずつもつため、体格差は配偶子で一部のエピジェネティック標識が消去されず親の性別依存で残るゲノム刷り込みによって説明されます。B・C・D は誤りです。",
          "A 正確：獅虎與虎獅擁有同等的獅子與老虎核基因組合，證實差異源自基因組印記——精子與卵子中部分親本表觀遺傳標記未被清除而決定哪方等位基因表現。其餘選項均違背基本生物事實。"
        )
      },

      /* Q10: AHL MCQ (diff 2) */
      {
        id: "d2-2-q10",
        type: "mcq",
        ahl: true,
        difficulty: 2,
        ref: "D2.2.10",
        paper: "1A",
        stem: L(
          "Why are monozygotic (identical) twins especially valuable for studying epigenetic regulation in humans?",
          "ヒトにおけるエピジェネティック制御の研究において、一卵性双生児が特に有用である理由はどれか。",
          "為何同卵雙胞胎對於研究人類表觀遺傳調控特別有價值？"
        ),
        options: [
          L(
            "Because they share identical nuclear DNA sequences, phenotypic and methylation differences that appear with age or divergent lifestyles isolate environmental and epigenetic effects.",
            "同一の核 DNA 塩基配列を共有しているため、加齢や異なる生活習慣に伴って現れる表現型・メチル化の差から環境要因とエピジェネティック効果を分離できるため。",
            "因為他們擁有完全相同的細胞核 DNA 序列，隨年齡或不同生活環境出現的表型與甲基化差異能分離出環境與表觀遺傳效應。"
          ),
          L(
            "Because monozygotic twins arise from two separate fertilised eggs, providing genetic diversity.",
            "一卵性双生児は2つの別々の受精卵から生じるため遺伝的多様性があるから。",
            "因為同卵雙胞胎源自兩顆各自受精的卵子，提供遺傳多樣性。"
          ),
          L(
            "Because monozygotic twins do not undergo epigenetic reprogramming in gametes.",
            "一卵性双生児は配偶子形成時にエピジェネティックのリプログラミングを受けないから。",
            "因為同卵雙胞胎在配子形成時不會進行表觀遺傳重編程。"
          ),
          L(
            "Because one twin inherits only maternal DNA and the other inherits only paternal DNA.",
            "一方の双子は母親の DNA のみを、もう一方は父親の DNA のみを受け継ぐから。",
            "因為其中一個雙胞胎只繼承母方 DNA，另一個只繼承父方 DNA。"
          )
        ],
        answer: 0,
        explanation: L(
          "A is correct: monozygotic twins are genetically identical at conception (arising from one zygote), so any divergence in disease risk or gene expression over time reflects environmental influences on the epigenome rather than DNA-sequence variation. B describes dizygotic twins; C and D are false.",
          "A が正解。一卵性双生児は1つの受精卵から生じるためゲノムが同一であり、年齢や環境の違いに伴って生じる表現型や遺伝子発現の差は DNA 変異ではなく環境によるエピゲノム変化を示します。B は二卵性双生児、C・D は誤りです。",
          "A 正確：同卵雙胞胎來自同一合子而基因組相同，故隨時間出現的疾病風險或基因表現差異反映的是環境對表觀基因組的影響而非 DNA 序列變異。B 指異卵雙胞胎；C 與 D 皆誤。"
        )
      },

      /* Q11: AHL MULTI (diff 3) */
      {
        id: "d2-2-q11",
        type: "multi",
        ahl: true,
        difficulty: 3,
        ref: "D2.2.4, D2.2.7, D2.2.9",
        paper: "1A",
        stem: L(
          "Which statements accurately describe epigenetic inheritance across mitosis and meiosis in mammals? Select all that apply.",
          "哺乳類における有糸分裂および減数分裂を通じたエピジェネティック遺伝について正しい記述をすべて選べ。",
          "下列哪些陳述準確描述哺乳類在有絲分裂與減數分裂期間的表觀遺傳繼承？（選出所有適用者）"
        ),
        options: [
          L(
            "During mitosis of differentiated somatic cells, epigenetic tags are replicated onto daughter chromatin to maintain cell identity.",
            "分化した体細胞の有糸分裂では、細胞のアイデンティティを保つためにエピジェネティック標識が娘クロマチンへ複製される。",
            "分化體細胞進行有絲分裂時，表觀遺傳標記會被複製到子代染色質上以維持細胞身份。"
          ),
          L(
            "Most epigenetic tags are erased during gamete formation and early embryogenesis so the zygote can form all cell types.",
            "配偶子形成と初期胚発生では、受精卵がすべての細胞型に分化できるようほとんどのエピジェネティック標識が消去される。",
            "配子形成與早期胚胎發育時大部分表觀遺傳標記會被清除，使合子能發育成各種細胞類型。"
          ),
          L(
            "Because some tags escape erasure in ova and sperm, parent-of-origin imprinting can affect offspring growth.",
            "卵と精子で一部の標識が消去を免れるため、親の性別依存的な刷り込みが子の成長に影響を与えうる。",
            "由於部分標記在卵子與精子中逃過清除，親本來源印記可影響後代生長。"
          ),
          L(
            "Epigenetic tags permanently mutate the DNA triplet codons inside gametes before fertilisation.",
            "エピジェネティック標識は受精前に配偶子内の DNA コドン塩基配列を永久に変異させる。",
            "表觀遺傳標記會在受精前永久突變配子內的 DNA 密碼子序列。"
          )
        ],
        answer: [0, 1, 2],
        explanation: L(
          "A, B and C are all accurate: mitotic maintenance preserves differentiated lineages, most tags are wiped for totipotency in gametes/zygote, and incomplete erasure leaves imprinted genes. D is wrong because epigenetic tags never mutate the DNA base sequence.",
          "A・B・C が正解です。D はエピジェネティック標識が DNA 塩基配列を変えないため誤りです。",
          "A、B 與 C 皆準確：有絲分裂複製標記維持分化細胞系，配子與合子清除大部分標記以恢復全能性，未完全清除則留下印記。D 錯因表觀遺傳標記絕不改變 DNA 鹼基序列。"
        )
      },

      /* Q12: AHL MATCH (diff 3) */
      {
        id: "d2-2-q12",
        type: "match",
        ahl: true,
        difficulty: 3,
        ref: "D2.2.1–2, D2.2.8, D2.2.11",
        paper: "1A",
        stem: L(
          "Match each biological scenario to the primary level or mechanism of gene-expression control involved.",
          "各生物学的状況と、主に関与する遺伝子発現制御の段階・仕組みを対応させよ。",
          "把每個生物學情境與主要涉及的基因表現調控層面或機制配對。"
        ),
        pairs: [
          {
            left: L("E. coli switching on lactase when milk sugar is present", "乳糖存在下で大腸菌がラクターゼ合成をオンにする", "乳糖存在時大腸桿菌開啟乳糖酶合成"),
            right: L(
              "External metabolite binds and detaches a repressor from the operator",
              "外部代謝物がリプレッサーに結合してオペレーターから外す",
              "外部代謝物結合阻遏蛋白並使其從 operator 脫離"
            )
          },
          {
            left: L("Oestradiol thickening human uterine lining", "エストラジオールによるヒト子宮内膜の肥厚", "雌二醇促進人類子宮內膜增厚"),
            right: L(
              "Steroid hormone–intracellular receptor complex acts as nuclear transcription factor",
              "ステロイドホルモン–細胞内受容体複合体が核内転写因子として働く",
              "類固醇激素–胞內受體複合物作為核內轉錄因子作用"
            )
          },
          {
            left: L("Rapid shut-off of cyclin protein synthesis after mitosis", "有糸分裂後のサイクリン合成の迅速な停止", "有絲分裂後迅速停止合成週期蛋白"),
            right: L(
              "Shortened 3′ poly-A tail triggers fast mRNA digestion by cytoplasmic nucleases",
              "短い 3′ ポリA 鎖により細胞質ヌクレアーゼが mRNA を素早く分解する",
              "較短 3′ 多聚 A 尾觸發胞質核酸酶迅速降解 mRNA"
            )
          },
          {
            left: L("Chronic urban air pollution raising asthma risk", "都市の大気汚染による喘息リスク上昇", "長期城市空氣污染提高哮喘風險"),
            right: L(
              "Environmental shifts in methylation/histone tags on immune-response genes",
              "免疫応答遺伝子のメチル化・ヒストン標識の環境的変化",
              "環境引致免疫反應基因的甲基化與組蛋白標記改變"
            )
          }
        ],
        explanation: L(
          "Each case exemplifies a distinct D2.2 mechanism: bacterial repressor detachment (D2.2.11), eukaryotic intracellular steroid receptor transcription factor (D2.2.11), post-transcriptional mRNA poly-A tail decay (D2.2.3), and environmental epigenetic alteration of immune genes (D2.2.8).",
          "それぞれ、大腸菌のリプレッサー解離 (D2.2.11)、真核細胞のステロイド受容体 (D2.2.11)、3′ ポリA 鎖による mRNA 分解 (D2.2.3)、環境による免疫遺伝子のエピジェネティック変化 (D2.2.8) に対応します。",
          "四種情境分別對應細菌阻遏蛋白脫離 (D2.2.11)、真核類固醇受體轉錄因子 (D2.2.11)、多聚 A 尾調控 mRNA 降解 (D2.2.3) 及環境改變免疫基因表觀遺傳標記 (D2.2.8)。"
        )
      },

      /* Q13: AHL SHORT Paper 2 (diff 3) */
      {
        id: "d2-2-q13",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "D2.2.11",
        paper: "2",
        commandTerm: "Compare and contrast",
        marks: 4,
        stem: L(
          "Compare and contrast how lactose in <em>E. coli</em> and oestradiol in human endometrial cells regulate gene expression.",
          "大腸菌におけるラクトースと、ヒト子宮内膜細胞におけるエストラジオールが遺伝子発現を調節する仕組みを比較対照せよ。",
          "比較及對比大腸桿菌中的乳糖與人類子宮內膜細胞中的雌二醇如何調控基因表現。"
        ),
        markscheme: [
          L(
            "Similarity: both are external chemical factors that enter the cell and alter transcription of specific target genes into mRNA by affecting DNA-binding regulatory proteins",
            "類似点：どちらも外部の化学物質が細胞内に入り、DNA 結合性の調節タンパク質に作用して特定標的遺伝子の mRNA への転写を変化させる",
            "相同點：兩者均為進入細胞的外部化學因子，透過影響結合 DNA 的調控蛋白來改變特定靶基因轉錄成 mRNA"
          ),
          L(
            "Difference in mechanism: in E. coli, lactose binds a repressor protein, causing it to detach from the operator so RNA polymerase can transcribe lactose-metabolism genes",
            "相違点（機構）：大腸菌ではラクトースがリプレッサータンパク質に結合してオペレーターから外すことで、RNA ポリメラーゼの転写を許す",
            "相異點（機制）：在大腸桿菌中，乳糖結合阻遏蛋白使其從 operator 脫離，解除對 RNA 聚合酶的阻擋"
          ),
          L(
            "Difference in mechanism: in endometrial cells, hydrophobic oestradiol binds an intracellular receptor, and the complex itself binds DNA regulatory sequences as an activator transcription factor",
            "相違点（機構）：子宮内膜細胞では疎水性のエストラジオールが細胞内受容体に結合し、その複合体自体が転写因子として DNA 調節配列に結合し転写を活性化する",
            "相異點（機制）：在子宮內膜細胞中，疏水性雌二醇結合胞內受體，複合物自身作為激活轉錄因子結合 DNA 調控序列"
          ),
          L(
            "Difference in cell/organisation: E. coli lacks a nucleus/chromatin and uses an operator directly beside the promoter, whereas human endometrial cells transport the complex into the nucleus (and involve eukaryotic chromatin/enhancers)",
            "相違点（細胞構造）：大腸菌は核膜をもたずプロモーター直下のオペレーターを用いるが、ヒト細胞では複合体が核内へ移動して作用する",
            "相異點（細胞結構）：大腸桿菌無細胞核且使用緊鄰啟動子的 operator，而人類細胞需把複合物轉運入細胞核內調控染色質上的基因"
          )
        ],
        modelAnswer: L(
          "Both lactose and oestradiol are external chemical signals that enter target cells and bind specific intracellular regulatory proteins to alter transcription of specific genes into mRNA. However, in the prokaryote E. coli, lactose binds a repressor protein, changing its shape so it detaches from the operator DNA and removes the block on RNA polymerase. In eukaryotic endometrial cells, hydrophobic oestradiol crosses the plasma membrane and nuclear envelope to bind an intracellular receptor; the oestradiol–receptor complex itself binds DNA regulatory sequences as a transcription factor to activate genes promoting endometrial proliferation.",
          "ラクトースもエストラジオールも、外部から標的細胞に入り特定の調節タンパク質に結合して標的遺伝子の転写量を変化させる点は共通している。しかし原核生物の大腸菌では、ラクトースはリプレッサータンパク質に結合してオペレーターから外れさせ、RNA ポリメラーゼの遮断を解除する。これに対し真核生物の子宮内膜細胞では、疎水性のエストラジオールが細胞膜・核膜を通過して細胞内受容体に結合し、その複合体自体が転写因子として DNA 調節配列に結合して増殖関連遺伝子の転写を活性化する。",
          "乳糖與雌二醇兩者均為進入靶細胞並結合胞內調控蛋白以改變特定基因轉錄成 mRNA 的外部化學因子。然而在原核大腸桿菌中，乳糖結合阻遏蛋白並使其從 operator 上脫離，解除對 RNA 聚合酶的阻擋；而在真核子宮內膜細胞中，疏水性雌二醇穿膜進入細胞核結合胞內受體，由激素–受體複合物直接作為轉錄因子結合 DNA 調控序列並激活子宮內膜增生基因。"
        )
      },

      /* Q14: AHL SHORT Paper 1B DATA SVG GRAPH (diff 3) */
      {
        id: "d2-2-q14",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "D2.2.3",
        paper: "1B",
        commandTerm: "Deduce",
        marks: 4,
        data: L(q14MrnaDecaySvg("en"), q14MrnaDecaySvg("ja"), q14MrnaDecaySvg("zh")),
        stem: L(
          "Two mRNA transcripts (P and Q) encoding the same polypeptide differ only in the length of their 3′ poly-A tail (250 vs 25 adenine nucleotides). After blocking new transcription at t = 0 h, intact mRNA was measured over 8 hours. (a) Determine the half-life (time to fall to 50%) of Transcript P and Transcript Q. [1] (b) Explain the difference between the curves for Transcript P and Transcript Q. [2] (c) Deduce what the curve 'Q + nuclease inhibitor' proves about the mechanism of mRNA loss. [1]",
          "同じポリペプチドをコードするが 3′ ポリA 鎖の長さだけが異なる2種類の mRNA（P：250 A、Q：25 A）について、t = 0 h で新規転写を止めた後の残存率を 8時間測定した。(a) 転写産物 P と Q の半減期（50% に減るまでの時間）をそれぞれ求めよ。[1] (b) P と Q の曲線の違いを説明せよ。[2] (c)「Q + ヌクレアーゼ阻害剤」の曲線から、mRNA 減少の機構について何が推論できるか。[1]",
          "兩種編碼同一多肽的 mRNA 轉錄本（P 與 Q）僅在 3′ 多聚 A 尾長度上不同（250 個對 25 個腺嘌呤核苷酸）。在 t = 0 h 阻斷新轉錄後追蹤 8 小時內完整 mRNA 的剩餘比例。(a) 確定轉錄本 P 與 Q 的半衰期（降至 50% 所需時間）。[1] (b) 解釋 P 與 Q 曲線差異的原因。[2] (c) 根據「Q + 核酸酶抑制劑」曲線，推斷 mRNA 減少的機制。[1]"
        ),
        markscheme: [
          L(
            "(a) Transcript P half-life = 6.0 h; Transcript Q half-life = 1.0 h",
            "(a) 転写産物 P の半減期 = 6.0 h、転写産物 Q の半減期 = 1.0 h",
            "(a) 轉錄本 P 半衰期 = 6.0 h；轉錄本 Q 半衰期 = 1.0 h"
          ),
          L(
            "(b) Transcript P has a much longer 3′ poly-A tail (250 vs 25 nucleotides), which delays degradation by cytoplasmic nucleases",
            "(b) 転写産物 P は 3′ ポリA 鎖がはるかに長い（250 vs 25 ヌクレオチド）ため、細胞質ヌクレアーゼによる分解が遅れる",
            "(b) 轉錄本 P 擁有長得多的 3′ 多聚 A 尾（250 對 25 個核苷酸），能延緩胞質核酸酶的降解"
          ),
          L(
            "(b) Transcript P therefore persists much longer in the cytoplasm and yields more polypeptide copies via translation",
            "(b) その結果 P は細胞質に長く残り、翻訳により多くのポリペプチドを生み出せる",
            "(b) 因此轉錄本 P 在細胞質中存留更久，可經翻譯產生更多多肽複本"
          ),
          L(
            "(c) Blocking cytoplasmic nucleases keeps Q intact (88% at 8 h vs 1%), proving that cytoplasmic nucleases actively cause the rapid degradation of mRNA",
            "(c) ヌクレアーゼ阻害剤で Q がほぼ保たれる（8 h で 1% に対し 88%）ことから、mRNA の急速な減少は細胞質ヌクレアーゼによる酵素的分解が原因であると証明される",
            "(c) 抑制胞質核酸酶後 Q 幾乎保持完整（8 h 時 88% 對 1%），證明 mRNA 快速減少是由胞質核酸酶消化所致"
          )
        ],
        modelAnswer: L(
          "(a) Half-life of Transcript P is 6.0 h; half-life of Transcript Q is 1.0 h. (b) Transcript P persists six times longer because its 250-nucleotide 3′ poly-A tail protects the coding sequence longer from cytoplasmic nuclease digestion, allowing more rounds of translation into polypeptides than the short 25-nucleotide tail of Q. (c) Because adding a nuclease inhibitor keeps Transcript Q at 88% after 8 hours instead of 1%, the curve proves that rapid mRNA degradation is catalysed by cytoplasmic nucleases.",
          "(a) P の半減期は 6.0 h、Q の半減期は 1.0 h。(b) P の 250塩基からなる長い 3′ ポリA 鎖が細胞質ヌクレアーゼによる分解を遅らせるため、25塩基しかなくすぐに分解される Q よりも 6倍長く安定して残り、より多くのポリペプチドへ翻訳される。(c) ヌクレアーゼ阻害剤を加えると 8時間後も Q が 1% ではなく 88% 残ることから、mRNA の急速な減少は細胞質ヌクレアーゼによる分解反応であることが証明される。",
          "(a) 轉錄本 P 的半衰期為 6.0 h，轉錄本 Q 為 1.0 h。(b) 轉錄本 P 較長的 250 核苷酸 3′ 多聚 A 尾能更持久地抵禦胞質核酸酶消化，使其半衰期長 6 倍並能翻譯出更多多肽；而 Q 僅得 25 核苷酸尾部，故迅速被降解。(c) 加入核酸酶抑制劑後 8 小時 Q 仍保留 88%（而非 1%），證明 mRNA 的快速消失正是由胞質核酸酶催化水解所致。"
        )
      },

      /* Q15: AHL SHORT Paper 1B DATA TABLE (diff 3) */
      {
        id: "d2-2-q15",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "D2.2.8, D2.2.10",
        paper: "1B",
        commandTerm: "Deduce",
        marks: 4,
        data: L(
          `<table><tr><th>Monozygotic twin group (age 48)</th><th>Mean difference in blood-cell promoter methylation (%)</th><th>Mean difference in inflammatory cytokine mRNA expression (%)</th></tr><tr><td>Twins living in same low-pollution rural town</td><td>3.2</td><td>4.5</td></tr><tr><td>Twins living in separate cities (one low, one high air pollution)</td><td>21.8</td><td>48.0</td></tr></table><p><em>(illustrative epidemiological twin study)</em></p>`,
          `<table><tr><th>一卵性双生児群（48歳）</th><th>血球細胞プロモーターメチル化差の平均 (%)</th><th>炎症性サイトカイン mRNA 発現差の平均 (%)</th></tr><tr><td>大気汚染の少ない同じ地方都市で暮らす双生児</td><td>3.2</td><td>4.5</td></tr><tr><td>別々の都市で暮らす双生児（低汚染 vs 高汚染）</td><td>21.8</td><td>48.0</td></tr></table><p><em>（説明用の双生児疫学データ）</em></p>`,
          `<table><tr><th>同卵雙胞胎組別（48 歲）</th><th>血細胞啟動子甲基化平均差異 (%)</th><th>發炎細胞因子 mRNA 表現平均差異 (%)</th></tr><tr><td>同居於低污染鄉鎮的雙胞胎</td><td>3.2</td><td>4.5</td></tr><tr><td>分居不同城市（一低污染、一高空氣污染）</td><td>21.8</td><td>48.0</td></tr></table><p><em>（示意同卵雙胞胎流行病學數據）</em></p>`
        ),
        stem: L(
          "Researchers measured promoter methylation and inflammatory cytokine mRNA levels in immune cells of 48-year-old monozygotic twin pairs. (a) Calculate how many times greater the promoter methylation difference is in twins living in different pollution environments compared with twins in the same rural town. [1] (b) Explain why monozygotic twin pairs living in different pollution conditions differ in cytokine gene expression despite having identical genomes. [3]",
          "48歳の一卵性双生児の免疫細胞におけるプロモーターメチル化と炎症性サイトカイン mRNA 発現を測定した。(a) 異なる汚染環境で暮らす双生児のプロモーターメチル化差は、同じ低汚染の町で暮らす双生児の何倍か計算せよ。[1] (b) ゲノムが同一であるにもかかわらず、異なる汚染条件下の双生児でサイトカイン遺伝子発現に差が生じる理由を説明せよ。[3]",
          "研究人員量度 48 歲同卵雙胞胎免疫細胞中啟動子甲基化與發炎細胞因子 mRNA 表現量。(a) 計算分居不同空氣污染環境的雙胞胎其啟動子甲基化差異是同居低污染鄉鎮雙胞胎的多少倍。[1] (b) 解釋為何這對基因組完全相同的雙胞胎在不同污染條件下會出現細胞因子基因表現差異。[3]"
        ),
        markscheme: [
          L(
            "(a) 21.8 ÷ 3.2 = 6.8 times (accept 6.81)",
            "(a) 21.8 ÷ 3.2 = 6.8倍（6.81倍も可）",
            "(a) 21.8 ÷ 3.2 = 6.8 倍（接受 6.81）"
          ),
          L(
            "(b) Monozygotic twins share the exact same DNA sequence (genome), ruling out genetic sequence differences as the cause",
            "(b) 一卵性双生児はまったく同じ DNA 塩基配列（ゲノム）を共有しているため、遺伝的配列の違いは原因から除外される",
            "(b) 同卵雙胞胎擁有完全相同的 DNA 序列（基因組），可排除基因序列差異作為原因"
          ),
          L(
            "(b) Higher air pollution acts as an environmental factor altering epigenetic tags (promoter methylation: 21.8% difference vs 3.2%) on immune-response genes",
            "(b) 高い大気汚染が環境要因として免疫応答遺伝子のエピジェネティック標識（プロモーターメチル化差 21.8% vs 3.2%）を変化させた",
            "(b) 較嚴重的空氣污染作為環境因子改變了免疫反應基因的表觀遺傳標記（啟動子甲基化差異 21.8% 對 3.2%）"
          ),
          L(
            "(b) Altered promoter methylation changes transcription factor/RNA polymerase access, causing large differences in inflammatory cytokine mRNA transcription (48.0% vs 4.5%)",
            "(b) プロモーターメチル化の変化が転写因子や RNA ポリメラーゼの結合性を変え、炎症性サイトカイン mRNA の転写量に大きな差（48.0% vs 4.5%）をもたらす",
            "(b) 啟動子甲基化改變影響轉錄因子與 RNA 聚合酶結合，造成發炎細胞因子 mRNA 轉錄量顯著差異（48.0% 對 4.5%）"
          )
        ],
        modelAnswer: L(
          "(a) 21.8 ÷ 3.2 = 6.8 times greater. (b) Because monozygotic twins start with identical nuclear genomes, the 48.0% difference in cytokine mRNA expression cannot be explained by DNA sequence differences. Instead, exposure to different levels of air pollution alters epigenetic tags—shown by the 21.8% divergence in promoter DNA methylation—which alters transcription factor and RNA polymerase binding at immune-response genes.",
          "(a) 21.8 ÷ 3.2 = 6.8倍。(b) 一卵性双生児は核のゲノムが同一であるため、サイトカイン mRNA 発現の 48.0% の差は塩基配列の違いでは説明できない。大気汚染レベルの違いという環境要因が、免疫応答遺伝子のプロモーター DNA メチル化差（21.8%）などのエピジェネティック標識を変化させ、転写因子や RNA ポリメラーゼの結合を調節した結果である。",
          "(a) 21.8 ÷ 3.2 = 6.8 倍。(b) 由於同卵雙胞胎的細胞核基因組完全相同，48.0% 的細胞因子 mRNA 表現差異不可能源自 DNA 序列不同。不同程度的空氣污染作為環境因素改變了免疫反應基因的啟動子 DNA 甲基化等表觀遺傳標記（差異達 21.8%），進而影響轉錄因子與 RNA 聚合酶的結合及轉錄速率。"
        )
      },

      /* Q16: AHL SHORT Paper 1B DATA TABLE (diff 3) */
      {
        id: "d2-2-q16",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "D2.2.11",
        paper: "1B",
        commandTerm: "Deduce",
        marks: 4,
        data: L(
          `<table><tr><th><em>E. coli</em> strain</th><th>Lactase (β-galactosidase) activity without lactose (a.u.)</th><th>Lactase activity with lactose added (a.u.)</th></tr><tr><td><strong>Wild type</strong></td><td>2</td><td>100</td></tr><tr><td><strong>Mutant 1</strong></td><td>98</td><td>100</td></tr><tr><td><strong>Mutant 2</strong></td><td>1</td><td>2</td></tr></table><p><em>(illustrative bacterial culture data)</em></p>`,
          `<table><tr><th>大腸菌株</th><th>ラクトースなしでのラクターゼ活性 (a.u.)</th><th>ラクトース添加時のラクターゼ活性 (a.u.)</th></tr><tr><td><strong>野生型</strong></td><td>2</td><td>100</td></tr><tr><td><strong>変異株 1</strong></td><td>98</td><td>100</td></tr><tr><td><strong>変異株 2</strong></td><td>1</td><td>2</td></tr></table><p><em>（説明用の大腸菌培養データ）</em></p>`,
          `<table><tr><th>大腸桿菌株</th><th>無乳糖時乳糖酶活性 (a.u.)</th><th>加入乳糖後乳糖酶活性 (a.u.)</th></tr><tr><td><strong>野生型</strong></td><td>2</td><td>100</td></tr><tr><td><strong>突變株 1</strong></td><td>98</td><td>100</td></tr><tr><td><strong>突變株 2</strong></td><td>1</td><td>2</td></tr></table><p><em>（示意細菌培養數據）</em></p>`
        ),
        stem: L(
          "The table shows lactase enzyme activity in wild-type and two mutant strains of <em>E. coli</em> grown with or without lactose. (a) Explain the results for the wild-type strain. [2] (b) Deduce the molecular defect in Mutant 1 and in Mutant 2 affecting the repressor or operator. [2]",
          "表は、野生型および2種類の変異大腸菌株におけるラクトース有無でのラクターゼ活性を示している。(a) 野生型の結果を説明せよ。[2] (b) 変異株 1 と変異株 2 について、リプレッサーまたはオペレーターに生じた分子レベルの異常をそれぞれ推論せよ。[2]",
          "上表顯示野生型及兩種突變大腸桿菌株在有或無乳糖時的乳糖酶活性。(a) 解釋野生型菌株的結果。[2] (b) 推斷突變株 1 與突變株 2 在阻遏蛋白或操縱位點 (operator) 上的分子缺陷。[2]"
        ),
        markscheme: [
          L(
            "(a) Wild type without lactose: repressor binds the operator, blocking RNA polymerase transcription (activity stays very low at 2 a.u.)",
            "(a) 野生型・ラクトースなし：リプレッサーがオペレーターに結合し RNA ポリメラーゼの転写を妨げるため活性がきわめて低い（2 a.u.）",
            "(a) 野生型無乳糖時：阻遏蛋白結合 operator 阻礙 RNA 聚合酶轉錄（活性維持極低，2 a.u.）"
          ),
          L(
            "(a) Wild type with lactose: lactose binds the repressor so it detaches from the operator, allowing RNA polymerase to transcribe lactase genes (100 a.u.)",
            "(a) 野生型・ラクトースあり：ラクトースがリプレッサーに結合してオペレーターから外れ、RNA ポリメラーゼがラクターゼ遺伝子を転写する（100 a.u.）",
            "(a) 野生型有乳糖時：乳糖結合阻遏蛋白使其從 operator 脫離，讓 RNA 聚合酶轉錄乳糖酶基因（100 a.u.）"
          ),
          L(
            "(b) Mutant 1: transcription is permanently ON even without lactose (98 a.u.) — repressor cannot bind the operator (or operator sequence mutated so repressor cannot bind)",
            "(b) 変異株 1：ラクトースなしでも常時発現（98 a.u.）— リプレッサーがオペレーターに結合できない（またはオペレーター変異で結合できない）",
            "(b) 突變株 1：無乳糖時仍持續表現（98 a.u.）——阻遏蛋白無法結合 operator（或 operator 突變令阻遏蛋白不能結合）"
          ),
          L(
            "(b) Mutant 2: transcription stays OFF even with lactose (2 a.u.) — repressor mutated so lactose cannot bind it (repressor stays permanently stuck on the operator, or promoter/lactase gene broken)",
            "(b) 変異株 2：ラクトースを加えても発現しない（2 a.u.）— リプレッサーのラクトース結合部位が変異し、オペレーターから外れられない",
            "(b) 突變株 2：加入乳糖後仍保持關閉（2 a.u.）——阻遏蛋白突變導致乳糖無法結合，因而永久卡在 operator 上阻礙轉錄"
          )
        ],
        modelAnswer: L(
          "(a) In wild-type E. coli without lactose, the repressor protein binds the operator and prevents RNA polymerase from transcribing lactase genes (2 a.u.). Adding lactose causes lactose to bind the repressor and detach it from the operator, activating transcription (100 a.u.). (b) In Mutant 1, lactase is produced continuously without lactose (98 a.u.), indicating either a defective repressor that cannot bind the operator or a mutated operator that no longer binds repressor. In Mutant 2, expression remains blocked even when lactose is present (2 a.u.), indicating a mutant repressor that cannot bind lactose and therefore stays locked onto the operator.",
          "(a) 野生型ではラクトース不在時にリプレッサーがオペレーターに結合して RNA ポリメラーゼの転写を阻止する（2 a.u.）。ラクトースを加えるとリプレッサーに結合してオペレーターから外れるため、転写がオンになる（100 a.u.）。(b) 変異株 1 ではラクトースなしでも高発現（98 a.u.）するため、リプレッサーがオペレーターに結合できないか、オペレーター配列が変異してリプレッサーが結合できない状態である。変異株 2 ではラクトースを加えてもオフのまま（2 a.u.）なので、ラクトースを結合できずにオペレーターへ結合し続ける変異リプレッサーが考えられる。",
          "(a) 野生型無乳糖時，阻遏蛋白結合 operator 阻礙 RNA 聚合酶轉錄乳糖酶基因（2 a.u.）；加入乳糖後，乳糖結合阻遏蛋白使其從 operator 脫離，開啟轉錄（100 a.u.）。(b) 突變株 1 在無乳糖時仍持續高度表現（98 a.u.），顯示阻遏蛋白失去結合 operator 的能力或 operator 突變；突變株 2 即使加入乳糖仍維持關閉（2 a.u.），顯示阻遏蛋白突變而無法結合乳糖，因此一直鎖死在 operator 上。"
        )
      }
    ]
  });
})();
