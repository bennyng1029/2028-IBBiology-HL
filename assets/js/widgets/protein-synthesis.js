/* Widget: protein-synthesis — IB Biology D1.2 Protein synthesis (SL & AHL).
   Tab 0 (SL — D1.2.1–D1.2.11):
     Transcription & Translation Workbench + Sickle Cell Toggle:
     - Choose Normal HbA (GAG -> Glu, polar negative) vs Sickle Cell HbS (GTG -> Val, non-polar hydrophobic)
     - 1. Transcription: RNA polymerase on antisense/template strand (A->U, T->A, C->G, G->C),
          sense/coding strand comparison, DNA re-annealing unchanged
     - 2. Translation: ribosome small + large subunits, E/P/A sites, tRNA anticodons H-bonding
          to mRNA codons, peptide bond elongation
     - 3. Haemoglobin & RBC (with High O2 vs Low O2 toggle): low-O2 fibre aggregation & sickling
   Tab 1 (AHL — D1.2.15, D1.2.16, D1.2.18, D1.2.19):
     (a) Pre-mRNA splicing & Alternative splicing (5' cap, 3' poly-A tail, skip Exon 2 vs Exon 3 -> Isoform A vs B)
     (b) Preproinsulin -> Proinsulin -> Mature Insulin (signal peptide cleaved -> disulfide bonds -> C-peptide excised)
     (c) Proteasome amino acid recycling (unneeded/misfolded protein hydrolysed to reusable amino acids)
*/
(function () {
  "use strict";

  var L = function (en, ja, zh, ko) { return { en: en, ja: ja, zh: zh, ko: ko }; };
  var STYLE_ID = "w-protein-synthesis-css";

  var CSS = [
    ".w-protein-synthesis{color:var(--ink);font-size:.94rem;line-height:1.45;max-width:100%;overflow-x:clip}",
    ".w-protein-synthesis,.w-protein-synthesis *{box-sizing:border-box}",
    ".w-protein-synthesis [hidden]{display:none!important}",
    ".w-protein-synthesis .wl-tabs button{min-height:40px;display:inline-flex;align-items:center;gap:.35rem}",
    ".w-protein-synthesis .wl-stage{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:.35rem;display:grid;gap:.4rem;align-content:start}",
    ".w-protein-synthesis .wl-stage svg{display:block;width:100%;height:auto;max-height:var(--stage-max);touch-action:manipulation}",
    ".w-protein-synthesis .wl-stage svg text{fill:var(--ink);font-family:inherit}",
    ".w-protein-synthesis .ps-muted{fill:var(--muted)!important}",
    ".w-protein-synthesis .ps-ink2{fill:var(--ink-2)!important}",
    ".w-protein-synthesis .ps-good{fill:var(--good)!important}",
    ".w-protein-synthesis .ps-bad{fill:var(--bad)!important}",
    ".w-protein-synthesis .ps-warn{fill:var(--warn)!important}",
    ".w-protein-synthesis .ps-acc{fill:var(--accent-ink)!important}",
    ".w-protein-synthesis .ps-ahl{fill:var(--ahl)!important}",
    ".w-protein-synthesis .ps-acid{fill:var(--r-acidic)!important}",
    ".w-protein-synthesis .ps-nonp{fill:var(--r-nonpolar)!important}",
    ".w-protein-synthesis .ps-seg2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.35rem}",
    ".w-protein-synthesis .ps-seg3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.35rem}",
    ".w-protein-synthesis .ps-row{display:flex;flex-wrap:wrap;gap:.35rem;align-items:center}",
    ".w-protein-synthesis .ps-btn{font:inherit;font-size:.83rem;font-weight:700;line-height:1.2;min-height:40px;min-width:40px;padding:.35rem .55rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.3rem;text-align:center;flex:1 1 auto}",
    ".w-protein-synthesis .ps-btn:hover:not(:disabled){background:var(--surface-2);border-color:var(--ink)}",
    ".w-protein-synthesis .ps-btn[aria-pressed='true']{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-protein-synthesis .ps-btn--hbs[aria-pressed='true']{background:var(--bad);border-color:var(--bad);color:var(--on-accent)}",
    ".w-protein-synthesis .ps-btn--prim:not(:disabled){background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-protein-synthesis .ps-btn--prim:hover:not(:disabled){background:var(--accent-ink);border-color:var(--accent-ink)}",
    ".w-protein-synthesis .ps-btn:disabled{opacity:.45;cursor:not-allowed}",
    ".w-protein-synthesis .ps-btn:focus-visible,.w-protein-synthesis [role='tab']:focus-visible,.w-protein-synthesis summary:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
    ".w-protein-synthesis .ps-card{background:var(--surface-2);border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:var(--radius);padding:.5rem .68rem;font-size:.87rem;line-height:1.45}",
    ".w-protein-synthesis .ps-card--good{background:var(--good-soft);border-color:var(--good);border-left-color:var(--good)}",
    ".w-protein-synthesis .ps-card--warn{background:var(--warn-soft);border-color:var(--warn);border-left-color:var(--warn)}",
    ".w-protein-synthesis .ps-card--bad{background:var(--bad-soft);border-color:var(--bad);border-left-color:var(--bad)}",
    ".w-protein-synthesis .ps-card--ahl{background:var(--ahl-soft);border-color:var(--ahl);border-left-color:var(--ahl)}",
    ".w-protein-synthesis .ps-card p{margin:0}",
    ".w-protein-synthesis .ps-card p+p{margin-top:.28rem}",
    ".w-protein-synthesis .ps-pill{display:inline-flex;align-items:center;gap:.3rem;font-size:.78rem;font-weight:700;padding:.15rem .45rem;border-radius:var(--radius);border:1px solid var(--line-strong);background:var(--surface)}",
    ".w-protein-synthesis .ps-pill--acid{background:var(--bad-soft);border-color:var(--r-acidic);color:var(--r-acidic)}",
    ".w-protein-synthesis .ps-pill--nonp{background:var(--warn-soft);border-color:var(--r-nonpolar);color:var(--r-nonpolar)}",
    ".w-protein-synthesis details{border:1px solid var(--line);border-radius:var(--radius);background:var(--surface);font-size:.86rem}",
    ".w-protein-synthesis details summary{cursor:pointer;font-weight:700;min-height:40px;padding:.35rem .65rem;display:flex;align-items:center;color:var(--accent-ink)}",
    ".w-protein-synthesis details p{margin:0;padding:.45rem .65rem .55rem;border-top:1px solid var(--line);color:var(--ink-2);line-height:1.45}",
    ".w-protein-synthesis .wl-exam{font-size:.84rem;line-height:1.42}",
    ".w-protein-synthesis .wl-legend{font-size:.8rem}",
    "@media (max-width:440px){.w-protein-synthesis .ps-seg3{grid-template-columns:1fr}.w-protein-synthesis .ps-btn{font-size:.8rem;padding:.3rem .42rem}}",
    "@media (prefers-reduced-motion:reduce){.w-protein-synthesis *{transition:none!important;animation:none!important}}"
  ].join("\n");

  function injectCss() {
    if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
    var s = document.createElement("style");
    s.id = STYLE_ID;
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function reducedMotion() {
    try {
      return !!(typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (e) {
      return false;
    }
  }

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function mk(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* ==================== LOCALISED COPY ==================== */
  var T = {
    tabsAria: L("Protein synthesis tabs", "タンパク質合成のタブ", "蛋白質合成分頁", "단백질 합성 탭"),
    tab0: L("Transcription, translation & HbS", "転写・翻訳と鎌状赤血球症", "轉錄、翻譯與鐮狀細胞貧血", "전사 · 번역과 낫 모양 적혈구"),
    tab1: L("Splicing, insulin & proteasome", "スプライシング・インスリン・プロテアソーム", "剪接、胰島素加工與蛋白酶體", "스플라이싱 · 인슐린 · 프로테아솜"),
    ahl: L("AHL", "AHL", "AHL", "AHL"),
    examLbl: L("Exam", "試験の要点", "考試重點", "시험 핵심"),
    moreLbl: L("More detail", "くわしく", "更多詳情", "자세히 보기"),

    /* Tab 0 */
    alleleHba: L("Normal HbA (GAG)", "正常 HbA (GAG)", "正常 HbA (GAG)", "정상 HbA (GAG)"),
    alleleHbs: L("Sickle Cell HbS (GTG)", "鎌状赤血球 HbS (GTG)", "鐮狀細胞 HbS (GTG)", "낫 모양 적혈구 HbS (GTG)"),
    stage0Btn: L("1. Transcription", "1. 転写", "1. 轉錄", "1. 전사"),
    stage1Btn: L("2. Translation", "2. 翻訳", "2. 翻譯", "2. 번역"),
    stage2Btn: L("3. Haemoglobin & RBC", "3. Hb と赤血球", "3. 血紅蛋白與紅血球", "3. 헤모글로빈과 적혈구"),
    play: L("Play", "再生", "播放", "재생"),
    pause: L("Pause", "一時停止", "暫停", "일시 정지"),
    step: L("Step codon", "コドン送り", "逐步密碼子", "코돈 단계"),
    reset: L("Reset", "リセット", "重設", "초기화"),
    o2High: L("High O₂ (lungs)", "高 O₂ (肺)", "高 O₂ (肺部)", "고산소 (폐)"),
    o2Low: L("Low O₂ (tissues)", "低 O₂ (組織)", "低 O₂ (組織)", "저산소 (조직)"),

    txAria: L("Transcription of sense and antisense DNA strands into mRNA by RNA polymerase", "RNA ポリメラーゼによる DNA 鋳型鎖からの mRNA 転写図", "RNA 聚合酶以反義模板鏈轉錄形成 mRNA 的圖解", "RNA 중합 효소가 주형 가닥에서 mRNA를 전사하는 그림"),
    trAria: L("Translation of mRNA at the ribosome with E, P and A sites and tRNA anticodons", "リボソームの E・P・A 部位と tRNA アンチコドンによる翻訳図", "核糖體 E、P、A 位點與 tRNA 反密碼子進行翻譯的圖解", "리보솜의 E·P·A 자리와 tRNA 안티코돈을 이용한 번역 그림"),
    rbcAria: L("Haemoglobin tetramers and red blood cell shape in capillary", "ヘモグロビン四量体と毛細血管内の赤血球形態の図", "血紅蛋白四聚體及毛細血管內紅血球形態圖", "헤모글로빈 사량체와 모세혈관 내 적혈구 모양 그림"),

    codingLbl: L("Sense / Coding (5′→3′)", "センス / コード鎖 (5′→3′)", "有義 / 編碼鏈 (5′→3′)", "센스 / 암호 가닥 (5′→3′)"),
    templateLbl: L("Antisense / Template (3′→5′)", "アンチセンス / 鋳型鎖 (3′→5′)", "反義 / 模板鏈 (3′→5′)", "안티센스 / 주형 가닥 (3′→5′)"),
    rnaPolLbl: L("RNA polymerase", "RNA ポリメラーゼ", "RNA 聚合酶", "RNA 중합 효소"),
    mrnaLbl: L("mRNA (5′→3′)", "mRNA (5′→3′)", "mRNA (5′→3′)", "mRNA (5′→3′)"),
    dnaReanneal: L("DNA re-anneals unchanged", "DNA は元のまま再結合", "DNA 原封不動重新配對", "DNA가 변함없이 다시 결합"),
    codon6Tag: L("Codon #6", "6番コドン", "第6密碼子", "6번 코돈"),
    largeSub: L("Large subunit", "大サブユニット", "大亞基", "대단위체"),
    smallSub: L("Small subunit", "小サブユニット", "小亞基", "소단위체"),
    trnaLbl: L("tRNA", "tRNA", "tRNA", "tRNA"),
    peptideBondLbl: L("Peptide bond", "ペプチド結合", "肽鍵", "펩타이드 결합"),
    polypepLbl: L("Polypeptide:", "ポリペプチド：", "多肽鏈：", "폴리펩타이드:"),
    aaGluTag: L("Glu (polar, −ve)", "Glu (極性・負電荷)", "Glu (極性、負電)", "Glu (극성, 음전하)"),
    aaValTag: L("Val (non-polar)", "Val (非極性・疎水性)", "Val (非極性、疏水)", "Val (비극성, 소수성)"),

    hbSoluble: L("Soluble HbA tetramers (separate)", "可溶性 HbA 四量体（分散）", "可溶 HbA 四聚體（分散）", "용해성 HbA 사량체(분산)"),
    hbHbsHigh: L("HbS oxygenated (mostly soluble)", "酸素結合型 HbS（分散）", "含氧 HbS（大致分散）", "산소 결합 HbS(분산)"),
    hbFibres: L("Rigid hydrophobic fibres (low O₂)", "疎水性繊維を形成（低 O₂）", "聚集成剛性疏水纖維（低 O₂）", "단단한 소수성 섬유 응집(저산소)"),
    rbcNormal: L("Normal biconcave RBC flows freely", "正常な両凹円盤型赤血球", "正常雙凹圓盤狀紅血球暢通", "정상 양면 오목 적혈구 원활한 흐름"),
    rbcSickle: L("Sickle RBC blocks capillary", "鎌状赤血球が毛細血管を閉塞", "鐮狀紅血球阻塞毛細血管", "낫 모양 적혈구가 모세혈관 폐쇄"),

    legCoding: L("DNA coding / template", "DNA コード鎖・鋳型鎖", "DNA 編碼鏈 / 模板鏈", "DNA 암호 / 주형 가닥"),
    legMrna: L("mRNA (A→U, T→A, C↔G)", "mRNA (A→U, T→A, C↔G)", "mRNA (A→U, T→A, C↔G)", "mRNA (A→U, T→A, C↔G)"),
    legGlu: L("Glu (polar, −ve)", "Glu (極性・負)", "Glu (極性負電)", "Glu (극성, 음전하)"),
    legVal: L("Val (non-polar hydrophobic)", "Val (非極性・疎水)", "Val (非極性疏水)", "Val (비극성, 소수성)"),

    msgTxHba: L("<strong>Transcription (Normal HbA):</strong> <strong>RNA polymerase</strong> unwinds DNA locally and pairs RNA nucleotides onto the <strong>antisense/template</strong> strand (<code>CTC</code> → mRNA <code>GAG</code>; A→U, T→A, C→G, G→C). Behind it, DNA re-anneals unchanged.", "<strong>転写（正常 HbA）：</strong><strong>RNA ポリメラーゼ</strong>が局所的に DNA をほどき、<strong>アンチセンス（鋳型）鎖</strong>に相補的な RNA ヌクレオチドを結合させます（<code>CTC</code> → mRNA <code>GAG</code>）。後方の DNA は元のまま再結合します。", "<strong>轉錄（正常 HbA）：</strong><strong>RNA 聚合酶</strong>局部解旋 DNA，按互補配對（A→U、T→A、C→G、G→C）在<strong>反義模板鏈</strong>合成 mRNA（<code>CTC</code> → <code>GAG</code>）。轉錄後 DNA 原封不動重新配對。", "<strong>전사(정상 HbA):</strong> <strong>RNA 중합 효소</strong>가 DNA를 국소적으로 풀고 <strong>안티센스 주형 가닥</strong>에 상보적 RNA 뉴클레오타이드를 붙인다(<code>CTC</code> → mRNA <code>GAG</code>). 뒤쪽 DNA는 변함없이 다시 결합한다."),
    msgTxHbs: L("<strong>Transcription (Sickle HbS):</strong> a single base substitution changes DNA coding <code>GAG → GTG</code> (template <code>CTC → CAC</code>), so RNA polymerase transcribes mRNA codon #6 as <strong><code>GUG</code></strong> instead of <code>GAG</code>.", "<strong>転写（鎌状赤血球 HbS）：</strong>1塩基置換により DNA コード鎖が <code>GAG → GTG</code>（鋳型鎖 <code>CTC → CAC</code>）に変わり、mRNA の6番コドンが <strong><code>GUG</code></strong> として転写されます。", "<strong>轉錄（鐮狀 HbS）：</strong>單鹼基置換使 DNA 編碼鏈由 <code>GAG → GTG</code>（模板鏈 <code>CTC → CAC</code>），因此轉錄出的 mRNA 第6密碼子變為 <strong><code>GUG</code></strong>。", "<strong>전사(낫 모양 HbS):</strong> 단일 염기 치환으로 DNA 암호 가닥이 <code>GAG → GTG</code>(주형 <code>CTC → CAC</code>)로 바뀌어, mRNA 6번 코돈이 <code>GAG</code> 대신 <strong><code>GUG</code></strong>로 전사된다."),
    msgTrHba: L("<strong>Translation (HbA):</strong> the <strong>small subunit</strong> binds mRNA and the <strong>large subunit</strong> moves codon-by-codon across <strong>A, P, E sites</strong>. tRNA anticodon <code>CUC</code> pairs with <code>GAG</code>, linking <strong>glutamic acid (Glu, polar −ve)</strong> by a peptide bond.", "<strong>翻訳（HbA）：</strong><strong>小サブユニット</strong>が mRNA に結合し、<strong>大サブユニット</strong>の <strong>A・P・E 部位</strong>をコドン1つずつ進みます。tRNA アンチコドン <code>CUC</code> が <code>GAG</code> と対合し、<strong>グルタミン酸 (Glu, 極性・負電荷)</strong> をペプチド結合でつなぎます。", "<strong>翻譯（HbA）：</strong>核糖體<strong>小亞基</strong>結合 mRNA，<strong>大亞基</strong>沿 <strong>A、P、E 位點</strong>逐個密碼子移動。tRNA 反密碼子 <code>CUC</code> 配對 <code>GAG</code>，以肽鍵連接<strong>谷氨酸 (Glu，極性負電)</strong>。", "<strong>번역(HbA):</strong> <strong>소단위체</strong>가 mRNA에 결합하고 <strong>대단위체</strong>의 <strong>A, P, E 자리</strong>를 따라 코돈 하나씩 이동한다. tRNA 안티코돈 <code>CUC</code>가 <code>GAG</code>와 쌍을 이루어 <strong>글루탐산(Glu, 극성 음전하)</strong>을 펩타이드 결합으로 잇는다."),
    msgTrHbs: L("<strong>Translation (HbS):</strong> mRNA codon <code>GUG</code> pairs with tRNA anticodon <code>CAC</code> carrying <strong>valine (Val, non-polar hydrophobic)</strong> at position 6 instead of Glu. Remember: 64 triplet codons code for 20 amino acids + stop signals (AUG start; UAA/UAG/UGA stop).", "<strong>翻訳（HbS）：</strong>mRNA コドン <code>GUG</code> に tRNA アンチコドン <code>CAC</code> が対合し、6番目に Glu の代わりに<strong>バリン (Val, 非極性・疎水性)</strong> が入ります（4³ = 64通りのコドンが20種のアミノ酸と終止を指定）。", "<strong>翻譯（HbS）：</strong>mRNA 密碼子 <code>GUG</code> 與攜帶<strong>纈氨酸 (Val，非極性疏水)</strong> 的 tRNA 反密碼子 <code>CAC</code> 配對，取代第 6 位的 Glu（64 個三聯體密碼子對應 20 種氨基酸及終止信號）。", "<strong>번역(HbS):</strong> mRNA 코돈 <code>GUG</code>에 tRNA 안티코돈 <code>CAC</code>가 결합하여 6번째 자리에 Glu 대신 <strong>발린(Val, 비극성 소수성)</strong>이 들어간다(64개 삼염기 코돈이 20종 아미노산과 종결 신호 지정)."),
    msgRbcHba: L("<strong>Normal HbA:</strong> polar, negatively charged <strong>Glu</strong> stays hydrophilic on the haemoglobin surface under both high and low O₂. Tetramers remain separate, keeping red blood cells smooth and biconcave.", "<strong>正常 HbA：</strong>極性で負電荷をもつ <strong>Glu</strong> が表面にあるため、低 O₂ でもヘモグロビン四量体は凝集せず可溶性を保ち、赤血球は滑らかな両凹円盤型を保ちます。", "<strong>正常 HbA：</strong>具極性帶負電的 <strong>Glu</strong> 留在表面，無論高氧或低氧下血紅蛋白四聚體都保持分散可溶，紅血球維持圓盤雙凹形。", "<strong>정상 HbA:</strong> 극성 음전하를 띤 <strong>Glu</strong>가 표면에 있어 고산소·저산소 모두에서 헤모글로빈 사량체가 서로 뭉치지 않고 적혈구가 매끄러운 원반 모양을 유지한다."),
    msgRbcHbsHigh: L("<strong>HbS in high O₂ (lungs):</strong> when oxygen is bound, haemoglobin's shape keeps most tetramers apart. Toggle <strong>Low O₂ (tissues)</strong> to see what happens when oxygen unloads!", "<strong>高 O₂ 下の HbS（肺）：</strong>酸素が結合している間は比較的分散しています。<strong>「低 O₂ (組織)」</strong>に切り替えて酸素放出後の変化を見ましょう！", "<strong>高氧下的 HbS（肺部）：</strong>結合氧氣時四聚體大致分散；切換至<strong>「低 O₂ (組織)」</strong>以觀察卸氧後的聚集！", "<strong>고산소 상태의 HbS(폐):</strong> 산소가 결합해 있을 때는 비교적 분산되어 있다. <strong>저산소(조직)</strong>로 전환해 산소를 내어준 뒤 일어나는 변화를 보자!"),
    msgRbcHbsLow: L("<strong>Sickle cell anaemia (HbS, low O₂):</strong> hydrophobic <strong>Val</strong> patches stick together when deoxygenated, forming <strong>rigid fibres</strong> that distort RBCs into <strong>sickles</strong>—blocking capillaries and breaking down early.", "<strong>鎌状赤血球症（HbS・低 O₂）：</strong>脱酸素化すると疎水性 <strong>Val</strong> どうしが結合して<strong>硬い繊維</strong>を作り、赤血球を鎌状に変形させます。これが毛細血管を詰まらせ早期破壊を起こします。", "<strong>鐮狀細胞貧血症（HbS，低 O₂）：</strong>缺氧時疏水的 <strong>Val</strong> 黏合成<strong>剛性纖維</strong>，把紅血球扭曲成<strong>鐮刀形</strong>，阻塞微血管並提早破裂溶血。", "<strong>낫 모양 적혈구 빈혈증(HbS, 저산소):</strong> 산소가 떨어지면 소수성 <strong>Val</strong> 부위가 서로 달라붙어 <strong>단단한 섬유</strong>를 만들고, 적혈구가 <strong>낫 모양</strong>으로 찌그러져 모세혈관을 막고 일찍 파괴된다."),

    det0: L("The genetic code is triplet, degenerate, non-overlapping, and nearly universal across organisms—evidence of common ancestry. Only short regions of DNA unwind temporarily during transcription, protecting the template sequence across generations.", "遺伝暗号は3塩基（トリプレット）・縮重・重複なし・ほぼ普遍的（共通祖先の証拠）です。転写では DNA の一部だけが一時的にほどけ、元の配列は壊れず保存されます。", "遺傳密碼具三聯體、簡併性、無重疊及幾近通用（共同祖先證據）的特徵。轉錄時 DNA 只局部短暫解旋，確保原本序列世代不變。", "유전 암호는 3염기, 중복성(축퇴성), 비중첩, 거의 보편적(공통 조상의 증거)이다. 전사 시 DNA의 짧은 구간만 일시적으로 풀려 원래 서열이 온전히 보존된다."),
    exam0: L("RNA pol copies antisense DNA (A→U, T→A, C↔G); ribosome E/P/A sites translate mRNA codons via tRNA anticodons. HbS (GAG→GUG) swaps polar Glu for non-polar Val, forming fibres & sickle RBCs at low O₂.", "RNA ポリメラーゼが鋳型鎖を転写 (A→U, T→A) し、リボソームの E/P/A 部位で tRNA と対合し翻訳する。HbS (GAG→GUG) は Glu→Val に変え、低 O₂ で繊維化・鎌状化を起こす。", "RNA 聚合酶轉錄反義鏈（A→U、T→A）；核糖體 E/P/A 位點經 tRNA 反密碼子翻譯。HbS（GAG→GUG）把極性 Glu 換成非極性 Val，在低氧下聚集纖維並令紅血球呈鐮刀狀。", "RNA 중합 효소가 주형 가닥을 전사하고(A→U, T→A) 리보솜 E/P/A 자리에서 tRNA와 결합해 번역한다. HbS(GAG→GUG)는 극성 Glu를 비극성 Val로 바꿔 저산소에서 섬유 응집과 낫 모양 적혈구를 일으킨다."),

    /* Tab 1 (AHL) */
    m1Aria: L("AHL post-transcriptional and post-translational modes", "AHL 転写後・翻訳後修飾モード", "AHL 轉錄後與翻譯後修飾模式", "AHL 전사 후 및 번역 후 변형 모드"),
    m1Splicing: L("(a) Splicing & isoforms", "(a) スプライシング", "(a) 剪接與異構體", "(a) 스플라이싱과 아이소형"),
    m1Insulin: L("(b) Insulin processing", "(b) インスリン加工", "(b) 胰島素加工", "(b) 인슐린 가공"),
    m1Proteasome: L("(c) Proteasome", "(c) プロテアソーム", "(c) 蛋白酶體", "(c) 프로테아솜"),

    /* 1a Splicing */
    spPre: L("Unspliced pre-mRNA", "未編集 pre-mRNA", "未剪接前體 mRNA", "스플라이싱 전 pre-mRNA"),
    spIsoA: L("Isoform A (skip Exon 3)", "アイソフォーム A (E3除去)", "異構體 A（跳過外顯子3）", "아이소형 A (엑손 3 건너뛰기)"),
    spIsoB: L("Isoform B (skip Exon 2)", "アイソフォーム B (E2除去)", "異構體 B（跳過外顯子2）", "아이소형 B (엑손 2 건너뛰기)"),
    spAll: L("All exons (1–2–3–4)", "全エクソン (1–2–3–4)", "保留全部外顯子 (1–2–3–4)", "모든 엑손 (1–2–3–4)"),
    spAria: L("Eukaryotic pre-mRNA splicing and alternative splicing of exons", "真核生物 pre-mRNA のスプライシングと選択的スプライシングの図", "真核生物前體 mRNA 剪接與選擇性剪接外顯子圖", "진핵생물 pre-mRNA 스플라이싱과 선택적 스플라이싱 그림"),
    cap5Lbl: L("5′ cap", "5′ キャップ", "5′ 帽", "5′ 모자"),
    polyALbl: L("3′ poly-A tail", "3′ ポリA鎖", "3′ poly-A 尾", "3′ 폴리A 꼬리"),
    intronLbl: L("Introns spliced out", "イントロン除去", "切除內含子", "인트론 제거"),
    matureLbl: L("Mature mRNA", "成熟 mRNA", "成熟 mRNA", "성숙 mRNA"),
    protVariant: L("Protein variant", "タンパク質変異体", "蛋白質變體", "단백질 변이체"),
    prokVsEuk: L("Prokaryotes: no nucleus/introns → translation starts immediately", "原核生物：核膜・イントロンなし → すぐ翻訳", "原核生物：無核膜/內含子 → 即時翻譯", "원핵생물: 핵막/인트론 없음 → 즉시 번역"),

    msgSpPre: L("<strong>Pre-mRNA in eukaryotic nucleus:</strong> transcription produces pre-mRNA with a <strong>5′ cap</strong>, a <strong>3′ poly-A tail</strong> (stability), coding <strong>exons</strong>, and non-coding <strong>introns</strong> that must be removed before export.", "<strong>真核細胞の核内 pre-mRNA：</strong>転写直後の pre-mRNA には <strong>5′ キャップ</strong>と <strong>3′ ポリA尾部</strong>が付加され、翻訳される<strong>エクソン (exon)</strong> の間に非コードの<strong>イントロン (intron)</strong> が含まれます。", "<strong>真核細胞核內前體 mRNA：</strong>轉錄後先加上 <strong>5′ 帽</strong>與 <strong>3′ poly-A 尾</strong>，當中夾雜必須切除的非編碼<strong>內含子 (intron)</strong> 與編碼的<strong>外顯子 (exon)</strong>。", "<strong>진핵세포 핵 내 pre-mRNA:</strong> 전사 직후 pre-mRNA에는 <strong>5′ 모자(cap)</strong>와 <strong>3′ 폴리A 꼬리</strong>가 붙고, 번역되는 <strong>엑손(exon)</strong> 사이에 비암호화 <strong>인트론(intron)</strong>이 섞여 있다."),
    msgSpA: L("<strong>Alternative splicing → Isoform A:</strong> introns are spliced out AND <strong>Exon 3 is skipped</strong>, joining Exons <code>1–2–4</code>. This yields protein variant A from the same gene.", "<strong>選択的スプライシング → アイソフォーム A：</strong>イントロンに加えて<strong>エクソン 3 も除去</strong>され、エクソン <code>1–2–4</code> が結合します。同じ1つの遺伝子から異なるタンパク質ができます。", "<strong>選擇性剪接 → 異構體 A：</strong>切除所有內含子並同時<strong>跳過外顯子 3</strong>，連接外顯子 <code>1–2–4</code>，從單一基因製造蛋白質變體 A。", "<strong>선택적 스플라이싱 → 아이소형 A:</strong> 인트론과 함께 <strong>엑손 3을 건너뛰고</strong> 엑손 <code>1–2–4</code>를 이어 한 유전자에서 단백질 변이체 A를 만든다."),
    msgSpB: L("<strong>Alternative splicing → Isoform B:</strong> introns are spliced out AND <strong>Exon 2 is skipped</strong>, joining Exons <code>1–3–4</code>. Alternative splicing explains why eukaryotic proteomes far outnumber their genes.", "<strong>選択的スプライシング → アイソフォーム B：</strong>イントロンに加えて<strong>エクソン 2 が除去</strong>され、エクソン <code>1–3–4</code> が結合します。これにより遺伝子数よりはるかに多い種類のタンパク質が生まれます。", "<strong>選擇性剪接 → 異構體 B：</strong>切除內含子並<strong>跳過外顯子 2</strong>，連接外顯子 <code>1–3–4</code>，解釋為何真核生物蛋白質組遠大於基因數目。", "<strong>선택적 스플라이싱 → 아이소형 B:</strong> 인트론과 함께 <strong>엑손 2를 건너뛰고</strong> 엑손 <code>1–3–4</code>를 잇는다. 이 덕분에 유전자 수보다 훨씬 많은 단백질이 만들어진다."),
    msgSpAll: L("<strong>Constitutive splicing (Exons 1–2–3–4):</strong> all introns are removed and all four exons join cleanly. Compare with Prokaryotes, which lack introns and translate mRNA immediately during transcription.", "<strong>全エクソン結合 (1–2–3–4)：</strong>すべてのイントロンが除去され4つのエクソンがつながります。イントロンのない原核生物ではスプライシングなしで即座に翻訳が始まります。", "<strong>保留全部外顯子 (1–2–3–4)：</strong>所有內含子被切除、四個外顯子相連。原核生物沒有內含子與核膜，可不經剪接即時開始翻譯。", "<strong>전체 엑손 연결(1–2–3–4):</strong> 모든 인트론이 제거되고 네 엑손이 모두 연결된다. 인트론과 핵막이 없는 원핵생물은 스플라이싱 없이 즉시 번역을 시작한다."),

    /* 1b Insulin */
    insStep1: L("1. Preproinsulin", "1. プレプロインスリン", "1. 前胰島素原", "1. 프리프로인슐린"),
    insStep2: L("2. Proinsulin", "2. プロインスリン", "2. 胰島素原", "2. 프로인슐린"),
    insStep3: L("3. Active Insulin", "3. 成熟インスリン", "3. 成熟胰島素", "3. 활성 인슐린"),
    insAria: L("Post-translational cleavage of preproinsulin into proinsulin and active insulin", "プレプロインスリンからプロインスリン・成熟インスリンへの翻訳後切断の図", "前胰島素原經翻譯後切割形成胰島素原及成熟胰島素的圖解", "프리프로인슐린이 프로인슐린과 활성 인슐린으로 절단·가공되는 그림"),
    sigLbl: L("Signal peptide", "シグナルペプチド", "訊號肽", "신호 펩타이드"),
    bChainLbl: L("B chain", "B鎖", "B 鏈", "B 사슬"),
    cPepLbl: L("C-peptide", "Cペプチド", "C 肽", "C-펩타이드"),
    aChainLbl: L("A chain", "A鎖", "A 鏈", "A 사슬"),
    disulfLbl: L("Disulfide bonds (—S—S—)", "ジスルフィド結合 (—S—S—)", "二硫鍵 (—S—S—)", "이황화 결합(—S—S—)"),
    cleavedLbl: L("Cleaved in ER", "小胞体で切断", "於內質網切除", "소포체에서 절단"),
    excisedLbl: L("C-peptide excised", "Cペプチド切除", "切除 C 肽", "C-펩타이드 절제"),
    msgIns0: L("<strong>1. Preproinsulin (RER ribosome):</strong> translated as a single precursor chain containing an N-terminal <strong>signal peptide</strong> (directing it into the ER), B chain, connecting C-peptide, and A chain.", "<strong>1. プレプロインスリン (preproinsulin)：</strong>粗面小胞体のリボソームで、小胞体へ導く<strong>シグナルペプチド</strong>・B鎖・Cペプチド・A鎖が1本の長い前駆体として翻訳されます。", "<strong>1. 前胰島素原 (preproinsulin)：</strong>在粗面內質網翻譯成單條前體鏈，包含引導進入內質網的<strong>訊號肽</strong>、B 鏈、連接 C 肽與 A 鏈。", "<strong>1. 프리프로인슐린(preproinsulin):</strong> 거친면 소포체 리보솜에서 소포체로 안내하는 <strong>신호 펩타이드</strong>, B 사슬, C-펩타이드, A 사슬이 하나의 긴 사슬로 번역된다."),
    msgIns1: L("<strong>2. Proinsulin (ER lumen):</strong> the signal peptide is cleaved off; the chain folds so <strong>two</strong> covalent inter-chain <strong>disulfide bonds (—S—S—)</strong> cross-link the A and B regions and <strong>one</strong> intra-chain S–S bond stabilises the A chain while C-peptide bridges them.", "<strong>2. プロインスリン (proinsulin)：</strong>小胞体内腔でシグナルペプチドが切断され、折りたたまれて A鎖と B鎖の間に<strong>2本</strong>の共有結合の<strong>ジスルフィド結合 (—S—S—)</strong>、A鎖内部に<strong>1本</strong>の鎖内結合が形成されます。", "<strong>2. 胰島素原 (proinsulin)：</strong>進入內質網腔後切去訊號肽；多肽摺疊並在 A 鏈與 B 鏈之間形成<strong>兩條</strong>共價<strong>二硫鍵 (—S—S—)</strong> 交聯，同時在 A 鏈內形成<strong>一條</strong>鏈內二硫鍵（C 肽仍相連）。", "<strong>2. 프로인슐린(proinsulin):</strong> 소포체 내강에서 신호 펩타이드가 잘려 나가고, 사슬이 접히면서 A·B 사슬 사이에 <strong>2개</strong>의 사슬 간 <strong>이황화 결합(—S—S—)</strong>과 A 사슬 내부에 <strong>1개</strong>의 사슬 내 이황화 결합이 형성된다."),
    msgIns2: L("<strong>3. Active Insulin (secretory vesicle):</strong> enzymes excise the <strong>C-peptide</strong>, leaving functional hormone insulin made of two separate chains (<strong>A + B chains</strong>) joined by disulfide bonds.", "<strong>3. 成熟インスリン (insulin)：</strong>分泌小胞内で <strong>Cペプチド</strong>が切り離され、ジスルフィド結合で結ばれた <strong>A鎖と B鎖</strong>の2本からなる機能的なインスリンが完成します。", "<strong>3. 成熟胰島素 (insulin)：</strong>蛋白酶切除中間的 <strong>C 肽</strong>，留下由二硫鍵相連的 <strong>A 鏈和 B 鏈</strong>，成為具生物活性的胰島素以備胞吐分泌。", "<strong>3. 활성 인슐린(insulin):</strong> 분비 소낭에서 <strong>C-펩타이드</strong>가 잘려 나가며, 이황화 결합으로 연결된 <strong>A 사슬과 B 사슬</strong> 두 가닥으로 된 활성 인슐린이 완성된다."),

    /* 1c Proteasome */
    prStep0: L("1. Tagged protein", "1. 標識されたタンパク質", "1. 被標記蛋白質", "1. 표지된 단백질"),
    prStep1: L("2. Proteasome breakdown", "2. プロテアソーム分解", "2. 蛋白酶體水解", "2. 프로테아솜 분해"),
    prStep2: L("3. Amino acids recycled", "3. アミノ酸の再利用", "3. 氨基酸循環再用", "3. 아미노산 재활용"),
    prAria: L("Proteasome recycling unneeded or misfolded polypeptides into free amino acids", "不要または異常なポリペプチドをプロテアソームでアミノ酸へ分解・再利用する図", "蛋白酶體把過期或錯誤摺疊蛋白質水解成游離氨基酸循環再用的圖解", "프로테아솜이 불필요하거나 잘못 접힌 단백질을 아미노산으로 분해·재활용하는 그림"),
    misfoldLbl: L("Misfolded protein", "異常タンパク質", "錯誤摺疊蛋白", "변성 단백질"),
    tagLbl: L("Breakdown tag", "分解タグ", "分解標記", "분해 표지"),
    proteasomeLbl: L("Proteasome (barrel complex)", "プロテアソーム（樽型複合体）", "蛋白酶體（桶狀複合體）", "프로테아솜(원통 복합체)"),
    hydrolysisLbl: L("Peptide bonds hydrolysed", "ペプチド結合の加水分解", "肽鍵水解", "펩타이드 결합 가수분해"),
    aaPoolLbl: L("Free amino acid pool", "遊離アミノ酸プール", "游離氨基酸庫", "유리 아미노산 풀"),
    reuseLbl: L("Reused for new translation →", "新たな翻訳に再利用 →", "重用於新蛋白質翻譯 →", "새 번역에 재사용 →"),
    msgPr0: L("<strong>1. Tagged for disposal:</strong> proteins have finite lifespans to regulate cell processes or remove misfolded/damaged polypeptides. Unneeded proteins receive molecular breakdown tags.", "<strong>1. 分解の目印：</strong>細胞調節や異常タンパク質の除去のため、タンパク質には寿命があります。不要・損傷したポリペプチドには分解用の目印が付きます。", "<strong>1. 標記待分解：</strong>細胞內蛋白質壽命有限，以調節生理過程或清除錯誤摺疊及受損多肽；不需要的蛋白質會被加上分解標記。", "<strong>1. 분해 표지 부착:</strong> 세포 과정 조절과 손상·변성 단백질 제거를 위해 단백질은 수명이 정해져 있다. 불필요한 단백질에는 분해 표지가 붙는다."),
    msgPr1: L("<strong>2. Barrel-shaped proteasome:</strong> the tagged polypeptide unfolds and enters the hollow catalytic core of the <strong>proteasome</strong>, where protease enzymes hydrolyse its peptide bonds.", "<strong>2. プロテアソーム (proteasome) での分解：</strong>目印の付いたポリペプチドが樽型のプロテアソーム内部に入り、ペプチド結合が加水分解されます。", "<strong>2. 桶狀蛋白酶體 (proteasome) 水解：</strong>受標記的多肽展開並進入蛋白酶體中空核心，肽鍵被水解酶切斷成短肽與游離氨基酸。", "<strong>2. 원통형 프로테아솜(proteasome):</strong> 표지된 폴리펩타이드가 풀려 프로테아솜의 속 빈 분해 통로로 들어가며, 펩타이드 결합이 가수 분해된다."),
    msgPr2: L("<strong>3. Amino acid recycling:</strong> free amino acids return to the cytoplasm pool so tRNA and ribosomes can reuse them to synthesise brand-new proteins without wasting nitrogen.", "<strong>3. アミノ酸の再利用：</strong>放出された遊離アミノ酸は細胞質プールに戻り、窒素や骨格を無駄にせず新たなタンパク質合成に再利用されます。", "<strong>3. 氨基酸循環再用：</strong>釋出的游離氨基酸返回細胞質氨基酸庫，供 tRNA 和核糖體重新組裝成全新蛋白質，避免浪費。", "<strong>3. 아미노산 재활용:</strong> 방출된 유리 아미노산은 세포질 풀로 돌아가 tRNA와 리보솜이 새 단백질을 합성하는 데 다시 쓰인다."),

    det1: L("Eukaryotes separate transcription (nucleus) from translation (cytoplasm), enabling pre-mRNA splicing and alternative exons. Proteins destined for secretion fold in the ER/Golgi, while old/damaged intracellular proteins are recycled by proteasomes.", "真核生物は核での転写と細胞質での翻訳を分離しているため、スプライシングによる多様化が可能です。分泌タンパク質は小胞体・ゴルジ体で加工され、不要な細胞内タンパク質はプロテアソームで再利用されます。", "真核生物分隔細胞核轉錄與細胞質翻譯，使選擇性剪接成為可能；分泌蛋白於內質網／高爾基體修飾，胞內老舊蛋白則由蛋白酶體回收。", "진핵생물은 핵의 전사와 세포질의 번역을 분리해 스플라이싱으로 다양한 단백질을 만든다. 분비 단백질은 소포체·골지체에서 가공되고, 낡은 단백질은 프로테아솜에서 재활용된다."),
    exam1: L("Eukaryotic pre-mRNA gets a 5′ cap, 3′ poly-A tail, and intron removal; alternative exon splicing yields isoforms. Preproinsulin → proinsulin (signal cleaved, S–S bonds) → insulin (C-peptide excised); proteasomes recycle amino acids.", "真核生物 pre-mRNA には 5′ キャップ・3′ ポリA・イントロン除去が起き、選択的スプライシングで変異体ができる。プレプロインスリン→プロインスリン→インスリン（Cペプチド切除）、プロテアソームはアミノ酸を再利用する。", "真核前體 mRNA 經 5′ 加帽、3′ 加尾及切除內含子；選擇性剪接產生異構體。前胰島素原→胰島素原→胰島素（切去訊號肽與 C 肽）；蛋白酶體水解並回收氨基酸。", "진핵 pre-mRNA는 5′ 모자, 3′ 폴리A 꼬리, 인트론 제거를 거치며 선택적 스플라이싱으로 아이소형을 만든다. 프리프로인슐린→프로인슐린→인슐린(C-펩타이드 제거), 프로테아솜은 아미노산을 재활용한다.")
  };

  /* β-globin codons 4–7 */
  var CODONS = {
    hba: {
      coding: ["ACT", "CCT", "GAG", "GAG"],
      template: ["TGA", "GGA", "CTC", "CTC"],
      mrna: ["ACU", "CCU", "GAG", "GAG"],
      anti: ["UGA", "GGA", "CUC", "CUC"],
      aa: ["Thr", "Pro", "Glu", "Glu"]
    },
    hbs: {
      coding: ["ACT", "CCT", "GTG", "GAG"],
      template: ["TGA", "GGA", "CAC", "CTC"],
      mrna: ["ACU", "CCU", "GUG", "GAG"],
      anti: ["UGA", "GGA", "CAC", "CUC"],
      aa: ["Thr", "Pro", "Val", "Glu"]
    }
  };

  function mount(el, ctx) {
    injectCss();
    if (el.classList && !el.classList.contains("w-protein-synthesis")) {
      el.classList.add("w-protein-synthesis");
    }

    var lang = (ctx && ctx.lang) || "en";
    var t = (ctx && typeof ctx.t === "function")
      ? ctx.t
      : function (o) {
        if (o == null) return "";
        if (typeof o === "string") return o;
        return o[lang] || o.en || "";
      };

    var uid = "ps" + Math.random().toString(36).slice(2, 7);
    var initialTab = (ctx && ctx.options && Number(ctx.options.tab) === 1) ? 1 : 0;

    var state = {
      tab: initialTab,
      allele: "hba",        // "hba" | "hbs"
      stage0: 0,            // 0=transcription, 1=translation, 2=rbc
      codonStep: 3,         // 1..4 codons completed (default 3 so codon #6 is right in action!)
      lowO2: true,          // true = low O2 (tissues), false = high O2 (lungs)
      playing: false,
      mode1: "splicing",    // "splicing" | "insulin" | "proteasome"
      spliceMode: "isoA",   // "pre" | "isoA" | "isoB" | "all"
      insulinStep: 2,       // 0=prepro, 1=pro, 2=mature
      protStep: 1           // 0=tagged, 1=hydrolysis, 2=recycled
    };

    var listeners = [];
    function on(node, ev, fn) {
      node.addEventListener(ev, fn);
      listeners.push(function () { node.removeEventListener(ev, fn); });
    }

    var rafId = null;
    var lastTs = 0;
    var isVisible = true;
    var observer = null;

    function stopAnim() {
      if (rafId != null && typeof cancelAnimationFrame === "function") {
        cancelAnimationFrame(rafId);
      }
      rafId = null;
      lastTs = 0;
      state.playing = false;
    }

    function startLoop(tickFn) {
      if (reducedMotion()) {
        tickFn(999);
        return;
      }
      if (rafId != null) cancelAnimationFrame(rafId);
      lastTs = 0;
      function frame(ts) {
        if (!isVisible) {
          rafId = requestAnimationFrame(frame);
          return;
        }
        if (!lastTs) lastTs = ts;
        var dt = Math.min(0.08, (ts - lastTs) / 1000);
        lastTs = ts;
        if (tickFn(dt)) {
          rafId = requestAnimationFrame(frame);
        } else {
          rafId = null;
        }
      }
      if (typeof requestAnimationFrame === "function") {
        rafId = requestAnimationFrame(frame);
      } else {
        tickFn(999);
      }
    }

    if (typeof IntersectionObserver === "function") {
      observer = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          isVisible = entries[i].isIntersecting;
        }
      }, { threshold: 0.05 });
      observer.observe(el);
    }

    el.innerHTML = "";

    /* ---------- Tabs ---------- */
    var tabsBar = mk("div", "wl-tabs");
    tabsBar.setAttribute("role", "tablist");
    tabsBar.setAttribute("aria-label", t(T.tabsAria));

    var tabBtn0 = mk("button", "", esc(t(T.tab0)));
    tabBtn0.type = "button";
    tabBtn0.setAttribute("role", "tab");
    tabBtn0.id = uid + "-t0";
    tabBtn0.setAttribute("aria-controls", uid + "-p0");

    var tabBtn1 = mk("button", "", esc(t(T.tab1)) + ' <span class="badge badge--ahl">' + esc(t(T.ahl)) + "</span>");
    tabBtn1.type = "button";
    tabBtn1.setAttribute("role", "tab");
    tabBtn1.id = uid + "-t1";
    tabBtn1.setAttribute("aria-controls", uid + "-p1");

    tabsBar.appendChild(tabBtn0);
    tabsBar.appendChild(tabBtn1);
    el.appendChild(tabsBar);

    /* ---------- Tab 0 View ---------- */
    var view0 = mk("div", "wl");
    view0.id = uid + "-p0";
    view0.setAttribute("role", "tabpanel");
    view0.setAttribute("aria-labelledby", tabBtn0.id);

    var stage0 = mk("div", "wl-stage");
    var svg0Host = mk("div", "");
    var leg0 = mk("ul", "wl-legend");
    stage0.appendChild(svg0Host);
    stage0.appendChild(leg0);

    var panel0 = mk("div", "wl-panel");

    /* Allele toggle */
    var alleleRow = mk("div", "ps-seg2");
    alleleRow.setAttribute("role", "group");
    var btnHba = mk("button", "ps-btn", esc(t(T.alleleHba)));
    btnHba.type = "button";
    var btnHbs = mk("button", "ps-btn ps-btn--hbs", esc(t(T.alleleHbs)));
    btnHbs.type = "button";
    alleleRow.appendChild(btnHba);
    alleleRow.appendChild(btnHbs);

    /* Stage selector */
    var stageRow = mk("div", "ps-seg3");
    stageRow.setAttribute("role", "group");
    var btnSt0 = mk("button", "ps-btn", esc(t(T.stage0Btn)));
    btnSt0.type = "button";
    var btnSt1 = mk("button", "ps-btn", esc(t(T.stage1Btn)));
    btnSt1.type = "button";
    var btnSt2 = mk("button", "ps-btn", esc(t(T.stage2Btn)));
    btnSt2.type = "button";
    stageRow.appendChild(btnSt0);
    stageRow.appendChild(btnSt1);
    stageRow.appendChild(btnSt2);

    /* Step / Play / Reset for Transcription & Translation */
    var animRow = mk("div", "ps-row");
    var btnPlay0 = mk("button", "ps-btn ps-btn--prim", esc(t(T.play)));
    btnPlay0.type = "button";
    var btnStep0 = mk("button", "ps-btn", esc(t(T.step)));
    btnStep0.type = "button";
    var btnReset0 = mk("button", "ps-btn", esc(t(T.reset)));
    btnReset0.type = "button";
    animRow.appendChild(btnPlay0);
    animRow.appendChild(btnStep0);
    animRow.appendChild(btnReset0);

    /* O2 condition toggle for Stage 2 (RBC) */
    var o2Row = mk("div", "ps-seg2");
    o2Row.setAttribute("role", "group");
    var btnO2High = mk("button", "ps-btn", esc(t(T.o2High)));
    btnO2High.type = "button";
    var btnO2Low = mk("button", "ps-btn", esc(t(T.o2Low)));
    btnO2Low.type = "button";
    o2Row.appendChild(btnO2High);
    o2Row.appendChild(btnO2Low);

    /* Codon 6 R-group summary pill row */
    var rgroupSummary = mk("div", "ps-row");
    var msg0 = mk("div", "ps-card");
    msg0.setAttribute("aria-live", "polite");
    var det0 = document.createElement("details");
    det0.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><p>" + esc(t(T.det0)) + "</p>";
    var exam0 = mk("p", "wl-exam", "<strong>" + esc(t(T.examLbl)) + ":</strong> " + esc(t(T.exam0)));

    panel0.appendChild(alleleRow);
    panel0.appendChild(stageRow);
    panel0.appendChild(animRow);
    panel0.appendChild(o2Row);
    panel0.appendChild(rgroupSummary);
    panel0.appendChild(msg0);
    panel0.appendChild(det0);
    panel0.appendChild(exam0);

    view0.appendChild(stage0);
    view0.appendChild(panel0);
    el.appendChild(view0);

    /* ---------- Tab 1 View (AHL) ---------- */
    var view1 = mk("div", "wl");
    view1.id = uid + "-p1";
    view1.setAttribute("role", "tabpanel");
    view1.setAttribute("aria-labelledby", tabBtn1.id);

    var stage1 = mk("div", "wl-stage");
    var svg1Host = mk("div", "");
    var leg1 = mk("ul", "wl-legend");
    stage1.appendChild(svg1Host);
    stage1.appendChild(leg1);

    var panel1 = mk("div", "wl-panel");
    var mode1Row = mk("div", "ps-seg3");
    mode1Row.setAttribute("role", "group");
    mode1Row.setAttribute("aria-label", t(T.m1Aria));
    var btnM1Sp = mk("button", "ps-btn", esc(t(T.m1Splicing)));
    btnM1Sp.type = "button";
    var btnM1In = mk("button", "ps-btn", esc(t(T.m1Insulin)));
    btnM1In.type = "button";
    var btnM1Pr = mk("button", "ps-btn", esc(t(T.m1Proteasome)));
    btnM1Pr.type = "button";
    mode1Row.appendChild(btnM1Sp);
    mode1Row.appendChild(btnM1In);
    mode1Row.appendChild(btnM1Pr);

    /* Splicing controls */
    var ctlSplice = mk("div", "ps-seg2");
    var spBtns = {};
    [
      ["pre", T.spPre],
      ["isoA", T.spIsoA],
      ["isoB", T.spIsoB],
      ["all", T.spAll]
    ].forEach(function (pair) {
      var b = mk("button", "ps-btn", esc(t(pair[1])));
      b.type = "button";
      spBtns[pair[0]] = b;
      ctlSplice.appendChild(b);
    });

    /* Insulin stepper */
    var ctlInsulin = mk("div", "ps-seg3");
    var insBtns = [T.insStep1, T.insStep2, T.insStep3].map(function (lbl) {
      var b = mk("button", "ps-btn", esc(t(lbl)));
      b.type = "button";
      ctlInsulin.appendChild(b);
      return b;
    });

    /* Proteasome stepper */
    var ctlProt = mk("div", "ps-seg3");
    var protBtns = [T.prStep0, T.prStep1, T.prStep2].map(function (lbl) {
      var b = mk("button", "ps-btn", esc(t(lbl)));
      b.type = "button";
      ctlProt.appendChild(b);
      return b;
    });

    var msg1 = mk("div", "ps-card ps-card--ahl");
    msg1.setAttribute("aria-live", "polite");
    var det1 = document.createElement("details");
    det1.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><p>" + esc(t(T.det1)) + "</p>";
    var exam1 = mk("p", "wl-exam", "<strong>" + esc(t(T.examLbl)) + ":</strong> " + esc(t(T.exam1)));

    panel1.appendChild(mode1Row);
    panel1.appendChild(ctlSplice);
    panel1.appendChild(ctlInsulin);
    panel1.appendChild(ctlProt);
    panel1.appendChild(msg1);
    panel1.appendChild(det1);
    panel1.appendChild(exam1);

    view1.appendChild(stage1);
    view1.appendChild(panel1);
    el.appendChild(view1);

    /* ==================== TAB 0 SVG RENDERERS ==================== */
    function renderTranscriptionSvg() {
      var W = 460, H = 296;
      var data = CODONS[state.allele];
      var isHbs = state.allele === "hbs";
      var step = state.codonStep; // 1..4
      var bubbleCenterX = 110 + (step - 1) * 86;

      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.txAria)) + '">';
      s += '<text x="230" y="20" text-anchor="middle" font-size="14.5" font-weight="800">' + esc(t(T.codingLbl)) + '</text>';

      /* RNA polymerase halo behind active codon */
      s += '<rect x="' + (bubbleCenterX - 52) + '" y="68" width="104" height="122" rx="22" fill="var(--theme-d-soft)" stroke="var(--theme-d)" stroke-width="2" opacity="0.72"/>';
      s += '<text x="' + bubbleCenterX + '" y="182" text-anchor="middle" font-size="13" font-weight="800">' + esc(t(T.rnaPolLbl)) + '</text>';

      /* Coding strand (y=46) and Template strand (y=124, bowed inside bubble) */
      for (var c = 0; c < 4; c++) {
        var cx = 110 + c * 86;
        var inBubble = c === step - 1;
        var isMutCodon = c === 2;
        var yCode = inBubble ? 36 : 48;
        var yTemp = inBubble ? 132 : 112;

        /* Codon bracket labels (#4..#7) */
        s += '<text x="' + cx + '" y="274" text-anchor="middle" font-size="13" font-weight="700" class="' + (isMutCodon && isHbs ? "ps-bad" : "ps-muted") + '">' +
          (isMutCodon ? esc(t(T.codon6Tag)) : "#" + (c + 4)) + "</text>";

        /* Coding strand triplets */
        var codStr = data.coding[c];
        var tmpStr = data.template[c];
        var mrnaStr = data.mrna[c];

        for (var k = 0; k < 3; k++) {
          var bx = cx + (k - 1) * 23;
          var mutBase = isMutCodon && k === 1 && isHbs;
          var fillC = mutBase ? "var(--bad-soft)" : "var(--theme-a-soft)";
          var strkC = mutBase ? "var(--bad)" : "var(--theme-a)";

          /* Coding base */
          s += '<rect x="' + (bx - 10) + '" y="' + yCode + '" width="20" height="22" rx="2" fill="' + fillC + '" stroke="' + strkC + '" stroke-width="1.5"/>';
          s += '<text x="' + bx + '" y="' + (yCode + 16) + '" text-anchor="middle" font-size="14" font-weight="800">' + codStr[k] + '</text>';

          /* Template base */
          s += '<rect x="' + (bx - 10) + '" y="' + yTemp + '" width="20" height="22" rx="2" fill="' + fillC + '" stroke="' + strkC + '" stroke-width="1.5"/>';
          s += '<text x="' + bx + '" y="' + (yTemp + 16) + '" text-anchor="middle" font-size="14" font-weight="800">' + tmpStr[k] + '</text>';

          /* Re-annealed DNA H-bonds outside bubble */
          if (!inBubble) {
            s += '<line x1="' + bx + '" y1="' + (yCode + 24) + '" x2="' + bx + '" y2="' + (yTemp - 2) + '" stroke="var(--hbond)" stroke-width="1.8" stroke-dasharray="2.5 2"/>';
          }

          /* Transcribed mRNA bases up to current step */
          if (c < step) {
            var yMrna = inBubble ? 88 : 212;
            if (inBubble) {
              s += '<line x1="' + bx + '" y1="' + (yMrna + 22) + '" x2="' + bx + '" y2="' + (yTemp - 2) + '" stroke="var(--hbond)" stroke-width="2" stroke-dasharray="2.5 2"/>';
            }
            var mFill = mutBase ? "var(--bad-soft)" : "var(--accent-soft)";
            var mStrk = mutBase ? "var(--bad)" : "var(--accent)";
            s += '<rect x="' + (bx - 10) + '" y="' + yMrna + '" width="20" height="22" rx="2" fill="' + mFill + '" stroke="' + mStrk + '" stroke-width="1.6"/>';
            s += '<text x="' + bx + '" y="' + (yMrna + 16) + '" text-anchor="middle" font-size="14" font-weight="800">' + mrnaStr[k] + '</text>';
          }
        }
      }

      /* Labels on left/right */
      s += '<text x="20" y="64" font-size="13.5" font-weight="800">5′</text>';
      s += '<text x="440" y="64" text-anchor="end" font-size="13.5" font-weight="800">3′</text>';
      s += '<text x="20" y="128" font-size="13.5" font-weight="800">3′</text>';
      s += '<text x="440" y="128" text-anchor="end" font-size="13.5" font-weight="800">5′</text>';
      s += '<text x="230" y="164" text-anchor="middle" font-size="13.5" font-weight="700">' + esc(t(T.templateLbl)) + '</text>';

      /* Emerging mRNA strand label & backbone */
      s += '<rect x="52" y="206" width="356" height="36" rx="4" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.2"/>';
      s += '<text x="16" y="229" font-size="13.5" font-weight="800" class="ps-acc">5′</text>';
      s += '<text x="444" y="229" text-anchor="end" font-size="13.5" font-weight="800" class="ps-acc">3′</text>';
      s += '<text x="230" y="254" text-anchor="middle" font-size="13.5" font-weight="700" class="ps-acc">' + esc(t(T.mrnaLbl)) + '</text>';

      /* Draw accumulated completed mRNA sequence inside the bottom track too */
      for (var mc = 0; mc < step; mc++) {
        var mcx = 110 + mc * 86;
        var mStr = data.mrna[mc];
        for (var mk2 = 0; mk2 < 3; mk2++) {
          var mbx = mcx + (mk2 - 1) * 23;
          var isM = mc === 2 && mk2 === 1 && isHbs;
          s += '<rect x="' + (mbx - 10) + '" y="213" width="20" height="22" rx="2" fill="' + (isM ? "var(--bad-soft)" : "var(--accent-soft)") + '" stroke="' + (isM ? "var(--bad)" : "var(--accent)") + '" stroke-width="1.5"/>';
          s += '<text x="' + mbx + '" y="229" text-anchor="middle" font-size="14" font-weight="800">' + mStr[mk2] + '</text>';
        }
      }

      if (step >= 2) {
        s += '<text x="86" y="88" text-anchor="middle" font-size="12.5" font-weight="700" class="ps-good">' + esc(t(T.dnaReanneal)) + '</text>';
      }

      s += "</svg>";
      svg0Host.innerHTML = s;
    }

    function renderTranslationSvg() {
      var W = 460, H = 296;
      var data = CODONS[state.allele];
      var isHbs = state.allele === "hbs";
      var step = state.codonStep; // 1..4 (current codon in P/A site)
      var aIdx = clamp(step - 1, 0, 3);
      var pIdx = aIdx - 1;

      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.trAria)) + '">';

      /* Ribosome Large Subunit (top dome with E, P, A pockets) */
      s += '<rect x="115" y="42" width="230" height="148" rx="48" fill="var(--theme-d-soft)" stroke="var(--theme-d)" stroke-width="2.2"/>';
      s += '<text x="230" y="61" text-anchor="middle" font-size="13.5" font-weight="800">' + esc(t(T.largeSub)) + '</text>';

      /* E, P, A pockets */
      var sites = [
        { lbl: "E", x: 162 },
        { lbl: "P", x: 230 },
        { lbl: "A", x: 298 }
      ];
      sites.forEach(function (st) {
        s += '<rect x="' + (st.x - 27) + '" y="70" width="54" height="110" rx="8" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.4" opacity="0.88"/>';
        s += '<text x="' + st.x + '" y="88" text-anchor="middle" font-size="14.5" font-weight="800" class="ps-acc">' + st.lbl + '</text>';
      });

      /* Ribosome Small Subunit (bottom cradle) */
      s += '<rect x="130" y="218" width="200" height="36" rx="16" fill="var(--theme-a-soft)" stroke="var(--theme-a)" stroke-width="2"/>';
      s += '<text x="230" y="241" text-anchor="middle" font-size="13.5" font-weight="800">' + esc(t(T.smallSub)) + '</text>';

      /* mRNA strip threaded between subunits (y=188..214) */
      s += '<line x1="22" y1="202" x2="438" y2="202" stroke="var(--accent)" stroke-width="4" stroke-linecap="round"/>';
      s += '<text x="14" y="206" text-anchor="middle" font-size="13.5" font-weight="800" class="ps-acc">5′</text>';
      s += '<text x="446" y="206" text-anchor="middle" font-size="13.5" font-weight="800" class="ps-acc">3′</text>';

      /* Render the 3 visible mRNA codons aligned under E (aIdx-2), P (aIdx-1), A (aIdx) */
      var slotCodonIdx = [aIdx - 2, aIdx - 1, aIdx];
      slotCodonIdx.forEach(function (cIdx, slot) {
        if (cIdx < 0 || cIdx >= 4) return;
        var sx = sites[slot].x;
        var cod = data.mrna[cIdx];
        var isMut = cIdx === 2 && isHbs;
        s += '<rect x="' + (sx - 25) + '" y="187" width="50" height="28" rx="3" fill="' + (isMut ? "var(--bad-soft)" : "var(--accent-soft)") + '" stroke="' + (isMut ? "var(--bad)" : "var(--accent)") + '" stroke-width="1.8"/>';
        s += '<text x="' + sx + '" y="206" text-anchor="middle" font-size="14.5" font-weight="800">' + cod + '</text>';
      });

      /* Draw tRNA in P site (pIdx >= 0) and A site (aIdx) */
      function drawTrna(x, cIdx) {
        var anti = data.anti[cIdx];
        var aa = data.aa[cIdx];
        var isGlu = aa === "Glu";
        var isVal = aa === "Val";
        var aaFill = isGlu ? "var(--bad-soft)" : (isVal ? "var(--warn-soft)" : "var(--accent-soft)");
        var aaStrk = isGlu ? "var(--r-acidic)" : (isVal ? "var(--r-nonpolar)" : "var(--accent)");

        /* H-bonds between anticodon & codon */
        for (var h = -12; h <= 12; h += 12) {
          s += '<line x1="' + (x + h) + '" y1="173" x2="' + (x + h) + '" y2="187" stroke="var(--hbond)" stroke-width="2" stroke-dasharray="2 2"/>';
        }
        /* tRNA body + anticodon foot */
        s += '<path d="M ' + (x - 20) + ' 172 L ' + (x + 20) + ' 172 L ' + (x + 14) + ' 148 L ' + (x + 5) + ' 148 L ' + (x + 5) + ' 122 L ' + (x - 5) + ' 122 L ' + (x - 5) + ' 148 L ' + (x - 14) + ' 148 Z" fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="1.6"/>';
        s += '<text x="' + x + '" y="166" text-anchor="middle" font-size="13.5" font-weight="800">' + anti + '</text>';
        /* Amino acid circle attached to top of tRNA */
        s += '<circle cx="' + x + '" cy="110" r="14" fill="' + aaFill + '" stroke="' + aaStrk + '" stroke-width="2.2"/>';
        s += '<text x="' + x + '" y="115" text-anchor="middle" font-size="13" font-weight="800">' + aa + '</text>';
      }

      if (pIdx >= 0) drawTrna(230, pIdx);
      drawTrna(298, aIdx);

      /* Growing polypeptide chain above P site / exiting leftwards */
      s += '<rect x="18" y="258" width="424" height="30" rx="4" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.2"/>';
      s += '<text x="26" y="278" font-size="13.5" font-weight="800">' + esc(t(T.polypepLbl)) + '</text>';
      var startAaX = 136;
      for (var ai = 0; ai < step; ai++) {
        var aaName = data.aa[ai];
        var ax = startAaX + ai * 76;
        var aFill = aaName === "Glu" ? "var(--bad-soft)" : (aaName === "Val" ? "var(--warn-soft)" : "var(--accent-soft)");
        var aStrk = aaName === "Glu" ? "var(--r-acidic)" : (aaName === "Val" ? "var(--r-nonpolar)" : "var(--accent)");
        if (ai > 0) {
          s += '<line x1="' + (ax - 52) + '" y1="273" x2="' + (ax - 24) + '" y2="273" stroke="var(--ink)" stroke-width="2.5"/>';
        }
        s += '<rect x="' + (ax - 24) + '" y="261" width="48" height="24" rx="12" fill="' + aFill + '" stroke="' + aStrk + '" stroke-width="1.8"/>';
        s += '<text x="' + ax + '" y="278" text-anchor="middle" font-size="13.5" font-weight="800">' + aaName + '</text>';
      }
      if (step >= 2) {
        s += '<line x1="244" y1="110" x2="284" y2="110" stroke="var(--bad)" stroke-width="2.4" stroke-dasharray="3 2"/>';
        s += '<line x1="264" y1="34" x2="264" y2="106" stroke="var(--bad)" stroke-width="1.4" stroke-dasharray="2 2"/>';
        s += '<text x="264" y="29" text-anchor="middle" font-size="13.5" font-weight="700" class="ps-acc">' + esc(t(T.peptideBondLbl)) + '</text>';
      }

      s += "</svg>";
      svg0Host.innerHTML = s;
    }

    function renderRbcSvg() {
      var W = 460, H = 296;
      var isHbs = state.allele === "hbs";
      var sickles = isHbs && state.lowO2;

      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.rbcAria)) + '">';

      /* Top Panel: Haemoglobin tetramers */
      s += '<rect x="16" y="14" width="428" height="132" rx="5" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.3"/>';
      var hbTitle = !isHbs ? t(T.hbSoluble) : (sickles ? t(T.hbFibres) : t(T.hbHbsHigh));
      s += '<text x="230" y="34" text-anchor="middle" font-size="14.5" font-weight="800" class="' + (sickles ? "ps-bad" : "ps-good") + '">' + esc(hbTitle) + '</text>';

      if (sickles) {
        /* 3 stacked HbS tetramers locked into rigid fibre via hydrophobic Val patches */
        [104, 214, 324].forEach(function (cx, idx) {
          s += '<circle cx="' + (cx - 12) + '" cy="78" r="15" fill="var(--theme-a-soft)" stroke="var(--theme-a)" stroke-width="1.8"/>';
          s += '<circle cx="' + (cx + 12) + '" cy="78" r="15" fill="var(--theme-a-soft)" stroke="var(--theme-a)" stroke-width="1.8"/>';
          s += '<circle cx="' + (cx - 12) + '" cy="102" r="15" fill="var(--warn-soft)" stroke="var(--r-nonpolar)" stroke-width="2"/>';
          s += '<circle cx="' + (cx + 12) + '" cy="102" r="15" fill="var(--warn-soft)" stroke="var(--r-nonpolar)" stroke-width="2"/>';
          s += '<text x="' + (cx + 12) + '" y="107" text-anchor="middle" font-size="13" font-weight="800" class="ps-nonp">Val</text>';
          if (idx < 2) {
            s += '<line x1="' + (cx + 27) + '" y1="102" x2="' + (cx + 83) + '" y2="102" stroke="var(--r-nonpolar)" stroke-width="4" stroke-dasharray="4 3"/>';
          }
        });
        s += '<line x1="66" y1="126" x2="394" y2="126" stroke="var(--bad)" stroke-width="3.5" stroke-linecap="round"/>';
      } else {
        /* Separate soluble tetramers */
        [104, 230, 356].forEach(function (cx) {
          var cy = cx === 230 ? 96 : 78;
          var patchCol = isHbs ? "var(--r-nonpolar)" : "var(--r-acidic)";
          var patchFill = isHbs ? "var(--warn-soft)" : "var(--bad-soft)";
          var patchTxt = isHbs ? "Val" : "Glu−";
          s += '<circle cx="' + (cx - 12) + '" cy="' + cy + '" r="14" fill="var(--theme-a-soft)" stroke="var(--theme-a)" stroke-width="1.6"/>';
          s += '<circle cx="' + (cx + 12) + '" cy="' + cy + '" r="14" fill="var(--theme-a-soft)" stroke="var(--theme-a)" stroke-width="1.6"/>';
          s += '<circle cx="' + (cx - 12) + '" cy="' + (cy + 22) + '" r="14" fill="' + patchFill + '" stroke="' + patchCol + '" stroke-width="1.8"/>';
          s += '<circle cx="' + (cx + 12) + '" cy="' + (cy + 22) + '" r="14" fill="' + patchFill + '" stroke="' + patchCol + '" stroke-width="1.8"/>';
          s += '<text x="' + (cx + 12) + '" y="' + (cy + 27) + '" text-anchor="middle" font-size="13" font-weight="800">' + patchTxt + '</text>';
        });
      }

      /* Bottom Panel: Capillary + Red Blood Cells */
      s += '<rect x="16" y="158" width="428" height="124" rx="5" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.3"/>';
      /* Capillary walls */
      s += '<line x1="28" y1="194" x2="432" y2="194" stroke="var(--bad)" stroke-width="3"/>';
      s += '<line x1="28" y1="252" x2="432" y2="252" stroke="var(--bad)" stroke-width="3"/>';

      if (sickles) {
        /* Sickle cells jammed in capillary */
        s += '<path d="M 92 204 C 118 202, 128 242, 92 246 C 106 234, 106 216, 92 204 Z" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2.4"/>';
        s += '<path d="M 192 200 C 222 208, 224 246, 188 244 C 204 232, 204 214, 192 200 Z" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2.4"/>';
        s += '<path d="M 244 248 C 216 240, 214 202, 250 202 C 236 214, 236 232, 244 248 Z" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2.4"/>';
        s += '<line x1="304" y1="210" x2="328" y2="236" stroke="var(--bad)" stroke-width="3"/>';
        s += '<line x1="328" y1="210" x2="304" y2="236" stroke="var(--bad)" stroke-width="3"/>';
        s += '<text x="230" y="274" text-anchor="middle" font-size="14" font-weight="800" class="ps-bad">' + esc(t(T.rbcSickle)) + '</text>';
      } else {
        /* Smooth biconcave RBCs flowing freely */
        [96, 218, 340].forEach(function (rx) {
          s += '<ellipse cx="' + rx + '" cy="223" rx="28" ry="15" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2.2"/>';
          s += '<ellipse cx="' + rx + '" cy="223" rx="14" ry="6" fill="var(--surface)" stroke="var(--bad)" stroke-width="1.2" opacity="0.6"/>';
        });
        s += '<text x="230" y="274" text-anchor="middle" font-size="14" font-weight="800" class="ps-good">' + esc(t(T.rbcNormal)) + '</text>';
      }

      s += "</svg>";
      svg0Host.innerHTML = s;
    }

    function renderTab0() {
      var isHbs = state.allele === "hbs";
      btnHba.setAttribute("aria-pressed", !isHbs ? "true" : "false");
      btnHbs.setAttribute("aria-pressed", isHbs ? "true" : "false");

      [btnSt0, btnSt1, btnSt2].forEach(function (b, idx) {
        b.setAttribute("aria-pressed", state.stage0 === idx ? "true" : "false");
      });

      animRow.hidden = state.stage0 === 2;
      o2Row.hidden = state.stage0 !== 2;
      btnPlay0.textContent = state.playing ? t(T.pause) : t(T.play);
      btnO2High.setAttribute("aria-pressed", !state.lowO2 ? "true" : "false");
      btnO2Low.setAttribute("aria-pressed", state.lowO2 ? "true" : "false");

      rgroupSummary.innerHTML =
        '<span class="ps-pill ' + (isHbs ? "ps-pill--nonp" : "ps-pill--acid") + '">' +
        esc(t(T.codon6Tag)) + ": " +
        (isHbs ? "GTG → GUG → " + esc(t(T.aaValTag)) : "GAG → GAG → " + esc(t(T.aaGluTag))) +
        "</span>";

      var stepIdx = clamp(state.codonStep - 1, 0, 3);
      var curD = CODONS[state.allele];
      var curPos = 4 + stepIdx;
      var curCode = curD.coding[stepIdx];
      var curTmpl = curD.template[stepIdx];
      var curMrna = curD.mrna[stepIdx];
      var curAnti = curD.anti[stepIdx];
      var curAa = curD.aa[stepIdx];
      var curPropEn = curAa === "Glu" ? "polar, −ve" : (curAa === "Val" ? "non-polar hydrophobic" : (curAa === "Thr" ? "polar uncharged" : "non-polar"));
      var curPropJa = curAa === "Glu" ? "極性・負電荷" : (curAa === "Val" ? "非極性・疎水性" : (curAa === "Thr" ? "極性・無電荷" : "非極性"));
      var curPropZh = curAa === "Glu" ? "極性負電" : (curAa === "Val" ? "非極性疏水" : (curAa === "Thr" ? "極性無電" : "非極性"));
      var curPropKo = curAa === "Glu" ? "극성 음전하" : (curAa === "Val" ? "비극성 소수성" : (curAa === "Thr" ? "극성 비전하" : "비극성"));
      var alleleTag = isHbs ? "HbS" : "HbA";
      var txDyn = L(
        "<strong>Transcription (" + alleleTag + " · Codon #" + curPos + "):</strong> RNA polymerase pairs template <code>" + curTmpl + "</code> → mRNA <code>" + curMrna + "</code> (A→U, T→A, C↔G)." + (isHbs && stepIdx === 2 ? " <strong>Sickle substitution:</strong> DNA coding <code>GAG→GTG</code> (template <code>CTC→CAC</code>) changes codon #6 to <code>GUG</code>." : " (Behind the bubble, parent DNA re-anneals unchanged.)"),
        "<strong>転写 (" + alleleTag + " · " + curPos + "番コドン)：</strong>RNA ポリメラーゼが鋳型鎖 <code>" + curTmpl + "</code> を mRNA <code>" + curMrna + "</code> へ転写（A→U, T→A, C↔G）。" + (isHbs && stepIdx === 2 ? " <strong>鎌状置換：</strong>DNA コード鎖 <code>GAG→GTG</code>（鋳型 <code>CTC→CAC</code>）で 6番コドンが <code>GUG</code> に変化。" : "（後方の DNA は元のまま再結合します。）"),
        "<strong>轉錄 (" + alleleTag + " · 第" + curPos + "密碼子)：</strong>RNA 聚合酶將模板鏈 <code>" + curTmpl + "</code> 轉錄為 mRNA <code>" + curMrna + "</code>（A→U、T→A、C↔G）。" + (isHbs && stepIdx === 2 ? " <strong>鐮狀置換：</strong>DNA 編碼鏈 <code>GAG→GTG</code>（模板 <code>CTC→CAC</code>）使第 6 密碼子變為 <code>GUG</code>。" : "（轉錄後 DNA 原封不動重新配對。）"),
        "<strong>전사 (" + alleleTag + " · " + curPos + "번 코돈):</strong> RNA 중합 효소가 주형 <code>" + curTmpl + "</code>을 mRNA <code>" + curMrna + "</code>로 전사한다(A→U, T→A, C↔G)." + (isHbs && stepIdx === 2 ? " <strong>낫 모양 치환:</strong> DNA 암호 가닥 <code>GAG→GTG</code>(주형 <code>CTC→CAC</code>)로 6번 코돈이 <code>GUG</code>로 바뀐다." : " (전사 후 DNA는 변함없이 다시 결합한다.)")
      );
      var trDyn = L(
        "<strong>Translation (" + alleleTag + " · A site = Codon #" + curPos + "):</strong> mRNA codon <code>" + curMrna + "</code> pairs with tRNA anticodon <code>" + curAnti + "</code> delivering <strong>" + curAa + " (" + curPropEn + ")</strong>." + (isHbs && stepIdx === 2 ? " Replacing Glu with hydrophobic Val creates the sticky patch of sickle cell anaemia (<code>64</code> triplet codons; AUG start, UAA/UAG/UGA stop)." : " Ribosome moves codon-by-codon across A, P, E sites (64 codons specify 20 amino acids + stop signals)."),
        "<strong>翻訳 (" + alleleTag + " · A部位 = " + curPos + "番コドン)：</strong>mRNA コドン <code>" + curMrna + "</code> が tRNA アンチコドン <code>" + curAnti + "</code> と対合し、<strong>" + curAa + " (" + curPropJa + ")</strong> を運びます。" + (isHbs && stepIdx === 2 ? " Glu が疎水性の Val に替わり鎌状赤血球症の原因となります（4³ = 64種コドン）。" : " リボソームの E・P・A 部位をコドン1つずつ進みます（64種コドン）。"),
        "<strong>翻譯 (" + alleleTag + " · A 位點 = 第" + curPos + "密碼子)：</strong>mRNA 密碼子 <code>" + curMrna + "</code> 與 tRNA 反密碼子 <code>" + curAnti + "</code> 配對，加入 <strong>" + curAa + "（" + curPropZh + "）</strong>。" + (isHbs && stepIdx === 2 ? " Val 取代極性 Glu 產生疏水黏附斑點，引致鐮狀細胞貧血（共 64 個密碼子）。" : " 核糖體沿 A、P、E 位點逐個密碼子移動（64 個密碼子對應 20 種氨基酸及終止）。"),
        "<strong>번역 (" + alleleTag + " · A 자리 = " + curPos + "번 코돈):</strong> mRNA 코돈 <code>" + curMrna + "</code>가 tRNA 안티코돈 <code>" + curAnti + "</code>와 짝을 이뤄 <strong>" + curAa + "(" + curPropKo + ")</strong>를 붙인다." + (isHbs && stepIdx === 2 ? " Glu가 소수성 Val로 바뀌어 낫 모양 적혈구 빈혈의 소수성 부위를 만든다(총 64코돈)." : " 리보솜이 A·P·E 자리를 따라 코돈 하나씩 이동한다(64코돈이 20아미노산·종결 지정).")
      );

      if (state.stage0 === 0) {
        renderTranscriptionSvg();
        leg0.innerHTML =
          '<li><i style="background:var(--theme-a-soft);border-color:var(--theme-a)"></i>' + esc(t(T.legCoding)) + '</li>' +
          '<li><i style="background:var(--accent-soft);border-color:var(--accent)"></i>' + esc(t(T.legMrna)) + '</li>' +
          '<li><i style="background:var(--bad-soft);border-color:var(--bad)"></i>' + esc(t(T.codon6Tag)) + ' (HbS)</li>';
        msg0.className = "ps-card" + (isHbs ? " ps-card--bad" : "");
        msg0.innerHTML = "<p>" + t(txDyn) + "</p>";
      } else if (state.stage0 === 1) {
        renderTranslationSvg();
        leg0.innerHTML =
          '<li><i style="background:var(--theme-d-soft);border-color:var(--theme-d)"></i>' + esc(t(T.largeSub)) + ' (E/P/A)</li>' +
          '<li><i style="background:var(--bad-soft);border-color:var(--r-acidic)"></i>' + esc(t(T.legGlu)) + '</li>' +
          '<li><i style="background:var(--warn-soft);border-color:var(--r-nonpolar)"></i>' + esc(t(T.legVal)) + '</li>';
        msg0.className = "ps-card" + (isHbs ? " ps-card--warn" : "");
        msg0.innerHTML = "<p>" + t(trDyn) + "</p>";
      } else {
        renderRbcSvg();
        leg0.innerHTML =
          '<li><i style="background:var(--bad-soft);border-color:var(--r-acidic)"></i>' + esc(t(T.legGlu)) + '</li>' +
          '<li><i style="background:var(--warn-soft);border-color:var(--r-nonpolar)"></i>' + esc(t(T.legVal)) + '</li>';
        if (!isHbs) {
          msg0.className = "ps-card ps-card--good";
          msg0.innerHTML = "<p>" + t(T.msgRbcHba) + "</p>";
        } else if (!state.lowO2) {
          msg0.className = "ps-card ps-card--warn";
          msg0.innerHTML = "<p>" + t(T.msgRbcHbsHigh) + "</p>";
        } else {
          msg0.className = "ps-card ps-card--bad";
          msg0.innerHTML = "<p>" + t(T.msgRbcHbsLow) + "</p>";
        }
      }
    }

    /* ==================== TAB 1 (AHL) SVG RENDERERS ==================== */
    function renderSplicingSvg() {
      var W = 460, H = 296;
      var sm = state.spliceMode; // "pre" | "isoA" | "isoB" | "all"
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.spAria)) + '">';

      /* Top: Pre-mRNA track (y=24..72) */
      s += '<line x1="22" y1="48" x2="438" y2="48" stroke="var(--ink-2)" stroke-width="2.5"/>';
      /* 5' cap */
      s += '<circle cx="34" cy="48" r="12" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2"/>';
      s += '<text x="16" y="26" text-anchor="start" font-size="13" font-weight="800" class="ps-warn">' + esc(t(T.cap5Lbl)) + '</text>';
      /* 3' poly-A tail */
      s += '<rect x="382" y="39" width="58" height="18" rx="3" fill="var(--theme-c-soft)" stroke="var(--theme-c)" stroke-width="1.6"/>';
      s += '<text x="411" y="53" text-anchor="middle" font-size="13" font-weight="800">AAA…</text>';
      s += '<text x="446" y="26" text-anchor="end" font-size="13" font-weight="800" class="ps-good">' + esc(t(T.polyALbl)) + '</text>';

      /* Exons & Introns on pre-mRNA */
      var blocks = [
        { lbl: "E1", x: 54, w: 46, kind: "e1", kept: true },
        { lbl: "I1", x: 100, w: 34, kind: "int", kept: sm === "pre" },
        { lbl: "E2", x: 134, w: 48, kind: "e2", kept: sm === "pre" || sm === "isoA" || sm === "all" },
        { lbl: "I2", x: 182, w: 34, kind: "int", kept: sm === "pre" },
        { lbl: "E3", x: 216, w: 48, kind: "e3", kept: sm === "pre" || sm === "isoB" || sm === "all" },
        { lbl: "I3", x: 264, w: 34, kind: "int", kept: sm === "pre" },
        { lbl: "E4", x: 298, w: 48, kind: "e4", kept: true }
      ];

      blocks.forEach(function (b) {
        var isInt = b.kind === "int";
        var fill = isInt ? "var(--surface-2)" : (b.kind === "e2" ? "var(--theme-a-soft)" : (b.kind === "e3" ? "var(--theme-d-soft)" : "var(--accent-soft)"));
        var strk = isInt ? "var(--line-strong)" : (b.kind === "e2" ? "var(--theme-a)" : (b.kind === "e3" ? "var(--theme-d)" : "var(--accent)"));
        var op = b.kept ? "1" : "0.35";
        var dash = (!b.kept && sm !== "pre") ? ' stroke-dasharray="3 3"' : "";
        s += '<rect x="' + b.x + '" y="34" width="' + b.w + '" height="28" rx="3" fill="' + fill + '" stroke="' + strk + '" stroke-width="1.8" opacity="' + op + '"' + dash + '/>';
        s += '<text x="' + (b.x + b.w / 2) + '" y="53" text-anchor="middle" font-size="13.5" font-weight="800" opacity="' + op + '">' + b.lbl + '</text>';
      });

      if (sm !== "pre") {
        s += '<text x="230" y="96" text-anchor="middle" font-size="13.5" font-weight="700" class="ps-muted">↓ ' + esc(t(T.intronLbl)) + '</text>';
      }

      /* Middle: Mature mRNA track (y=114..160) */
      var keptExons = sm === "isoA" ? ["E1", "E2", "E4"] : (sm === "isoB" ? ["E1", "E3", "E4"] : ["E1", "E2", "E3", "E4"]);
      if (sm === "pre") {
        s += '<rect x="52" y="114" width="356" height="44" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.5" stroke-dasharray="5 3"/>';
        s += '<text x="230" y="141" text-anchor="middle" font-size="14" font-weight="800" class="ps-warn">' + esc(t(T.spPre)) + '</text>';
      } else {
        s += '<text x="230" y="116" text-anchor="middle" font-size="13.5" font-weight="800" class="ps-acc">' + esc(t(T.matureLbl)) + '</text>';
        var totalExW = keptExons.length * 56;
        var startMx = 230 - totalExW / 2;
        s += '<circle cx="' + (startMx - 18) + '" cy="142" r="11" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.8"/>';
        keptExons.forEach(function (ex, i) {
          var exX = startMx + i * 56;
          var eFill = ex === "E2" ? "var(--theme-a-soft)" : (ex === "E3" ? "var(--theme-d-soft)" : "var(--accent-soft)");
          var eStrk = ex === "E2" ? "var(--theme-a)" : (ex === "E3" ? "var(--theme-d)" : "var(--accent)");
          s += '<rect x="' + exX + '" y="127" width="54" height="30" rx="3" fill="' + eFill + '" stroke="' + eStrk + '" stroke-width="2"/>';
          s += '<text x="' + (exX + 27) + '" y="147" text-anchor="middle" font-size="14" font-weight="800">' + ex + '</text>';
        });
        s += '<rect x="' + (startMx + totalExW + 4) + '" y="133" width="52" height="18" rx="3" fill="var(--theme-c-soft)" stroke="var(--theme-c)" stroke-width="1.6"/>';
        s += '<text x="' + (startMx + totalExW + 30) + '" y="147" text-anchor="middle" font-size="13" font-weight="800">AAA…</text>';

        /* Bottom Protein Variant shape */
        s += '<rect x="52" y="176" width="356" height="62" rx="5" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.3"/>';
        s += '<text x="230" y="196" text-anchor="middle" font-size="13.5" font-weight="800">' + esc(t(T.protVariant)) + ': ' + keptExons.join("–") + '</text>';
        var domX = 230 - (keptExons.length * 64) / 2;
        keptExons.forEach(function (ex, idx) {
          var dx = domX + idx * 64 + 32;
          var dFill = ex === "E2" ? "var(--theme-a-soft)" : (ex === "E3" ? "var(--theme-d-soft)" : "var(--accent-soft)");
          var dStrk = ex === "E2" ? "var(--theme-a)" : (ex === "E3" ? "var(--theme-d)" : "var(--accent)");
          if (idx > 0) s += '<line x1="' + (dx - 64) + '" y1="218" x2="' + dx + '" y2="218" stroke="var(--ink)" stroke-width="3"/>';
          if (ex === "E2") {
            s += '<rect x="' + (dx - 20) + '" y="206" width="40" height="24" rx="4" fill="' + dFill + '" stroke="' + dStrk + '" stroke-width="2"/>';
          } else if (ex === "E3") {
            s += '<polygon points="' + dx + ',203 ' + (dx + 20) + ',218 ' + dx + ',233 ' + (dx - 20) + ',218" fill="' + dFill + '" stroke="' + dStrk + '" stroke-width="2"/>';
          } else {
            s += '<circle cx="' + dx + '" cy="218" r="14" fill="' + dFill + '" stroke="' + dStrk + '" stroke-width="2"/>';
          }
          s += '<text x="' + dx + '" y="223" text-anchor="middle" font-size="13" font-weight="800">' + ex + '</text>';
        });
      }

      /* Prokaryote contrast bar at very bottom */
      s += '<rect x="16" y="254" width="428" height="28" rx="4" fill="var(--surface-2)" stroke="var(--line)" stroke-width="1"/>';
      s += '<text x="230" y="273" text-anchor="middle" font-size="13" font-weight="700" class="ps-muted">' + esc(t(T.prokVsEuk)) + '</text>';
      s += "</svg>";
      svg1Host.innerHTML = s;
    }

    function renderInsulinSvg() {
      var W = 460, H = 296;
      var st = state.insulinStep; // 0, 1, 2
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.insAria)) + '">';

      var stepTitles = [T.insStep1, T.insStep2, T.insStep3];
      s += '<text x="230" y="22" text-anchor="middle" font-size="15.5" font-weight="800">' + esc(t(stepTitles[st])) + '</text>';

      if (st === 0) {
        /* Linear Preproinsulin: Signal peptide + B chain + C-peptide + A chain */
        s += '<rect x="24" y="100" width="90" height="36" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2"/>';
        s += '<text x="69" y="123" text-anchor="middle" font-size="13" font-weight="800" class="ps-warn">' + esc(t(T.sigLbl)) + '</text>';

        s += '<rect x="122" y="100" width="94" height="36" rx="4" fill="var(--theme-a-soft)" stroke="var(--theme-a)" stroke-width="2"/>';
        s += '<text x="169" y="123" text-anchor="middle" font-size="13.5" font-weight="800">' + esc(t(T.bChainLbl)) + '</text>';

        s += '<rect x="224" y="100" width="112" height="36" rx="4" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="2"/>';
        s += '<text x="280" y="123" text-anchor="middle" font-size="13.5" font-weight="800" class="ps-muted">' + esc(t(T.cPepLbl)) + '</text>';

        s += '<rect x="344" y="100" width="92" height="36" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>';
        s += '<text x="390" y="123" text-anchor="middle" font-size="13.5" font-weight="800" class="ps-acc">' + esc(t(T.aChainLbl)) + '</text>';

        s += '<line x1="114" y1="118" x2="122" y2="118" stroke="var(--ink)" stroke-width="3"/>';
        s += '<line x1="216" y1="118" x2="224" y2="118" stroke="var(--ink)" stroke-width="3"/>';
        s += '<line x1="336" y1="118" x2="344" y2="118" stroke="var(--ink)" stroke-width="3"/>';
        s += '<text x="24" y="88" font-size="13.5" font-weight="700">N-</text>';
        s += '<text x="436" y="88" text-anchor="end" font-size="13.5" font-weight="700">-C</text>';
      } else if (st === 1) {
        /* Proinsulin: Signal peptide cleaved (faded left), A & B folded with disulfide bonds + C-peptide loop */
        s += '<rect x="22" y="108" width="76" height="32" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.5"/>';
        s += '<text x="60" y="129" text-anchor="middle" font-size="13" font-weight="700" class="ps-warn">' + esc(t(T.cleavedLbl)) + '</text>';
        s += '<line x1="108" y1="90" x2="108" y2="158" stroke="var(--bad)" stroke-width="2" stroke-dasharray="4 3"/>';

        /* Folded A chain (top) & B chain (bottom) bridged by C-peptide loop on right */
        s += '<rect x="140" y="76" width="160" height="32" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.2"/>';
        s += '<text x="220" y="97" text-anchor="middle" font-size="14" font-weight="800" class="ps-acc">' + esc(t(T.aChainLbl)) + '</text>';

        s += '<rect x="140" y="156" width="160" height="32" rx="4" fill="var(--theme-a-soft)" stroke="var(--theme-a)" stroke-width="2.2"/>';
        s += '<text x="220" y="177" text-anchor="middle" font-size="14" font-weight="800">' + esc(t(T.bChainLbl)) + '</text>';

        /* Disulfide bonds between A & B */
        [176, 264].forEach(function (dx) {
          s += '<line x1="' + dx + '" y1="108" x2="' + dx + '" y2="156" stroke="var(--disulfide)" stroke-width="3.2"/>';
          s += '<rect x="' + (dx - 20) + '" y="122" width="40" height="20" rx="3" fill="var(--surface)" stroke="var(--disulfide)" stroke-width="1.5"/>';
          s += '<text x="' + dx + '" y="137" text-anchor="middle" font-size="13" font-weight="800">S–S</text>';
        });

        /* C-peptide arch connecting right ends of B and A */
        s += '<path d="M 300 92 C 384 92, 384 172, 300 172" fill="none" stroke="var(--muted)" stroke-width="7" stroke-linecap="round"/>';
        s += '<text x="396" y="136" text-anchor="middle" font-size="13.5" font-weight="800" class="ps-muted">' + esc(t(T.cPepLbl)) + '</text>';
        s += '<path d="M 180 76 C 180 54, 240 54, 240 76" fill="none" stroke="var(--disulfide)" stroke-width="2.6"/>';
        s += '<text x="210" y="50" text-anchor="middle" font-size="13" font-weight="800">S–S</text>';
        s += '<text x="230" y="232" text-anchor="middle" font-size="14" font-weight="700">' + esc(t(T.disulfLbl)) + '</text>';
      } else {
        /* Mature Active Insulin: C-peptide excised on right, A + B chains held by S-S bonds */
        s += '<rect x="86" y="76" width="180" height="36" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.4"/>';
        s += '<text x="176" y="99" text-anchor="middle" font-size="14.5" font-weight="800" class="ps-acc">' + esc(t(T.aChainLbl)) + '</text>';

        s += '<rect x="86" y="160" width="180" height="36" rx="4" fill="var(--theme-a-soft)" stroke="var(--theme-a)" stroke-width="2.4"/>';
        s += '<text x="176" y="183" text-anchor="middle" font-size="14.5" font-weight="800">' + esc(t(T.bChainLbl)) + '</text>';

        /* 2 inter-chain S-S + 1 intra-chain S-S on A chain */
        [124, 228].forEach(function (dx) {
          s += '<line x1="' + dx + '" y1="112" x2="' + dx + '" y2="160" stroke="var(--disulfide)" stroke-width="3.4"/>';
          s += '<rect x="' + (dx - 20) + '" y="126" width="40" height="20" rx="3" fill="var(--surface)" stroke="var(--disulfide)" stroke-width="1.6"/>';
          s += '<text x="' + dx + '" y="141" text-anchor="middle" font-size="13" font-weight="800">S–S</text>';
        });
        s += '<path d="M 136 76 C 136 52, 198 52, 198 76" fill="none" stroke="var(--disulfide)" stroke-width="2.6"/>';
        s += '<text x="167" y="50" text-anchor="middle" font-size="13" font-weight="800">S–S</text>';

        /* Excised C-peptide drifting away */
        s += '<path d="M 332 96 C 392 96, 392 176, 332 176" fill="none" stroke="var(--muted)" stroke-width="6" stroke-dasharray="5 4" opacity="0.55"/>';
        s += '<text x="380" y="210" text-anchor="middle" font-size="13.5" font-weight="700" class="ps-bad">' + esc(t(T.excisedLbl)) + '</text>';

        s += '<rect x="66" y="232" width="220" height="32" rx="4" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.6"/>';
        s += '<text x="176" y="253" text-anchor="middle" font-size="14" font-weight="800" class="ps-good">' + esc(t(T.insStep3)) + '</text>';
      }

      s += "</svg>";
      svg1Host.innerHTML = s;
    }

    function renderProteasomeSvg() {
      var W = 460, H = 296;
      var st = state.protStep; // 0, 1, 2
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.prAria)) + '">';

      /* Barrel-shaped proteasome in middle */
      s += '<rect x="174" y="68" width="112" height="122" rx="18" fill="var(--ahl-soft)" stroke="var(--ahl)" stroke-width="2.4"/>';
      s += '<rect x="190" y="84" width="80" height="90" rx="8" fill="var(--surface)" stroke="var(--ahl)" stroke-width="1.6" stroke-dasharray="4 3"/>';
      /* Top/Bottom caps */
      s += '<ellipse cx="230" cy="68" rx="48" ry="11" fill="var(--theme-d-soft)" stroke="var(--theme-d)" stroke-width="2"/>';
      s += '<ellipse cx="230" cy="190" rx="48" ry="11" fill="var(--theme-d-soft)" stroke="var(--theme-d)" stroke-width="2"/>';
      s += '<text x="230" y="220" text-anchor="middle" font-size="14" font-weight="800" class="ps-ahl">' + esc(t(T.proteasomeLbl)) + '</text>';

      /* Left side: Misfolded polypeptide with disposal tags */
      if (st === 0 || st === 1) {
        var px = st === 0 ? 78 : 158;
        s += '<path d="M ' + (px - 42) + ' 112 C ' + (px - 22) + ' 76, ' + (px + 12) + ' 156, ' + (px + 34) + ' 118 C ' + (px + 44) + ' 92, ' + (px + 6) + ' 82, ' + (px - 8) + ' 134" fill="none" stroke="var(--bad)" stroke-width="4.5" stroke-linecap="round"/>';
        s += '<circle cx="' + (px - 36) + '" cy="92" r="7" fill="var(--warn)" stroke="var(--ink)" stroke-width="1.2"/>';
        s += '<circle cx="' + (px - 22) + '" cy="80" r="7" fill="var(--warn)" stroke="var(--ink)" stroke-width="1.2"/>';
        s += '<text x="' + px + '" y="168" text-anchor="middle" font-size="13.5" font-weight="700" class="ps-bad">' + esc(t(T.misfoldLbl)) + '</text>';
        s += '<text x="' + px + '" y="54" text-anchor="middle" font-size="13" font-weight="700" class="ps-warn">' + esc(t(T.tagLbl)) + '</text>';
      }

      if (st === 1) {
        s += '<text x="230" y="128" text-anchor="middle" font-size="13" font-weight="800" class="ps-bad">✂ H₂O</text>';
        s += '<text x="230" y="148" text-anchor="middle" font-size="13" font-weight="700">' + esc(t(T.hydrolysisLbl)) + '</text>';
      }

      /* Right side: Free amino acids released & recycled */
      if (st >= 1) {
        var nBeads = st === 1 ? 4 : 8;
        var cols = ["var(--r-polar)", "var(--r-acidic)", "var(--r-nonpolar)", "var(--r-basic)"];
        var coords = [
          [326, 98], [362, 86], [398, 108], [340, 140],
          [378, 134], [412, 148], [338, 174], [386, 172]
        ];
        for (var b = 0; b < nBeads; b++) {
          s += '<circle cx="' + coords[b][0] + '" cy="' + coords[b][1] + '" r="10" fill="' + cols[b % 4] + '" stroke="var(--ink)" stroke-width="1.4"/>';
        }
        s += '<text x="368" y="54" text-anchor="middle" font-size="13.5" font-weight="800" class="ps-good">' + esc(t(T.aaPoolLbl)) + '</text>';
      }

      if (st === 2) {
        s += '<rect x="78" y="242" width="304" height="34" rx="4" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.6"/>';
        s += '<text x="230" y="264" text-anchor="middle" font-size="14" font-weight="800" class="ps-good">' + esc(t(T.reuseLbl)) + '</text>';
      }

      s += "</svg>";
      svg1Host.innerHTML = s;
    }

    function renderTab1() {
      btnM1Sp.setAttribute("aria-pressed", state.mode1 === "splicing" ? "true" : "false");
      btnM1In.setAttribute("aria-pressed", state.mode1 === "insulin" ? "true" : "false");
      btnM1Pr.setAttribute("aria-pressed", state.mode1 === "proteasome" ? "true" : "false");

      ctlSplice.hidden = state.mode1 !== "splicing";
      ctlInsulin.hidden = state.mode1 !== "insulin";
      ctlProt.hidden = state.mode1 !== "proteasome";

      if (state.mode1 === "splicing") {
        Object.keys(spBtns).forEach(function (k) {
          spBtns[k].setAttribute("aria-pressed", state.spliceMode === k ? "true" : "false");
        });
        renderSplicingSvg();
        leg1.innerHTML =
          '<li><i style="background:var(--warn-soft);border-color:var(--warn)"></i>' + esc(t(T.cap5Lbl)) + '</li>' +
          '<li><i style="background:var(--theme-c-soft);border-color:var(--theme-c)"></i>' + esc(t(T.polyALbl)) + '</li>' +
          '<li><i style="background:var(--theme-a-soft);border-color:var(--theme-a)"></i>E2</li>' +
          '<li><i style="background:var(--theme-d-soft);border-color:var(--theme-d)"></i>E3</li>';
        var spMsgMap = { pre: T.msgSpPre, isoA: T.msgSpA, isoB: T.msgSpB, all: T.msgSpAll };
        msg1.className = "ps-card ps-card--ahl";
        msg1.innerHTML = "<p>" + t(spMsgMap[state.spliceMode]) + "</p>";
      } else if (state.mode1 === "insulin") {
        insBtns.forEach(function (b, idx) {
          b.setAttribute("aria-pressed", state.insulinStep === idx ? "true" : "false");
        });
        renderInsulinSvg();
        leg1.innerHTML =
          '<li><i style="background:var(--warn-soft);border-color:var(--warn)"></i>' + esc(t(T.sigLbl)) + '</li>' +
          '<li><i style="background:var(--theme-a-soft);border-color:var(--theme-a)"></i>' + esc(t(T.bChainLbl)) + '</li>' +
          '<li><i style="background:var(--accent-soft);border-color:var(--accent)"></i>' + esc(t(T.aChainLbl)) + '</li>' +
          '<li><i style="background:var(--disulfide);border-color:var(--disulfide)"></i>S–S</li>';
        var insMsgs = [T.msgIns0, T.msgIns1, T.msgIns2];
        msg1.className = "ps-card" + (state.insulinStep === 2 ? " ps-card--good" : " ps-card--ahl");
        msg1.innerHTML = "<p>" + t(insMsgs[state.insulinStep]) + "</p>";
      } else {
        protBtns.forEach(function (b, idx) {
          b.setAttribute("aria-pressed", state.protStep === idx ? "true" : "false");
        });
        renderProteasomeSvg();
        leg1.innerHTML =
          '<li><i style="background:var(--bad-soft);border-color:var(--bad)"></i>' + esc(t(T.misfoldLbl)) + '</li>' +
          '<li><i style="background:var(--ahl-soft);border-color:var(--ahl)"></i>' + esc(t(T.proteasomeLbl)) + '</li>' +
          '<li><i style="background:var(--good-soft);border-color:var(--good)"></i>' + esc(t(T.aaPoolLbl)) + '</li>';
        var prMsgs = [T.msgPr0, T.msgPr1, T.msgPr2];
        msg1.className = "ps-card" + (state.protStep === 2 ? " ps-card--good" : " ps-card--ahl");
        msg1.innerHTML = "<p>" + t(prMsgs[state.protStep]) + "</p>";
      }
    }

    function setTab(nextTab) {
      stopAnim();
      state.tab = nextTab === 1 ? 1 : 0;
      tabBtn0.setAttribute("aria-selected", state.tab === 0 ? "true" : "false");
      tabBtn1.setAttribute("aria-selected", state.tab === 1 ? "true" : "false");
      view0.hidden = state.tab !== 0;
      view1.hidden = state.tab !== 1;
      if (state.tab === 0) renderTab0();
      else renderTab1();
    }

    /* ==================== EVENT BINDINGS ==================== */
    on(tabBtn0, "click", function () { setTab(0); });
    on(tabBtn1, "click", function () { setTab(1); });
    on(tabsBar, "keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "Home" && e.key !== "End") return;
      e.preventDefault();
      var next = (e.key === "Home") ? 0 : (e.key === "End") ? 1 : (state.tab + 1) % 2;
      setTab(next);
      (next === 0 ? tabBtn0 : tabBtn1).focus();
    });

    on(btnHba, "click", function () { state.allele = "hba"; renderTab0(); });
    on(btnHbs, "click", function () { state.allele = "hbs"; renderTab0(); });
    on(btnSt0, "click", function () { stopAnim(); state.stage0 = 0; renderTab0(); });
    on(btnSt1, "click", function () { stopAnim(); state.stage0 = 1; renderTab0(); });
    on(btnSt2, "click", function () { stopAnim(); state.stage0 = 2; renderTab0(); });

    on(btnStep0, "click", function () {
      stopAnim();
      if (state.codonStep < 4) state.codonStep += 1;
      else state.codonStep = 1;
      renderTab0();
    });
    on(btnReset0, "click", function () {
      stopAnim();
      state.codonStep = 1;
      renderTab0();
    });
    on(btnPlay0, "click", function () {
      if (state.playing) {
        stopAnim();
        renderTab0();
        return;
      }
      if (state.codonStep >= 4) state.codonStep = 1;
      state.playing = true;
      var accum = 0;
      renderTab0();
      startLoop(function (dt) {
        if (!state.playing) return false;
        if (dt > 5) {
          state.codonStep = 4;
          state.playing = false;
          renderTab0();
          return false;
        }
        accum += dt;
        if (accum >= 1.0) {
          accum = 0;
          if (state.codonStep < 4) {
            state.codonStep += 1;
            renderTab0();
          } else {
            state.playing = false;
            renderTab0();
            return false;
          }
        }
        return true;
      });
    });

    on(btnO2High, "click", function () { state.lowO2 = false; renderTab0(); });
    on(btnO2Low, "click", function () { state.lowO2 = true; renderTab0(); });

    on(btnM1Sp, "click", function () { state.mode1 = "splicing"; renderTab1(); });
    on(btnM1In, "click", function () { state.mode1 = "insulin"; renderTab1(); });
    on(btnM1Pr, "click", function () { state.mode1 = "proteasome"; renderTab1(); });

    Object.keys(spBtns).forEach(function (k) {
      on(spBtns[k], "click", function () { state.spliceMode = k; renderTab1(); });
    });
    insBtns.forEach(function (b, idx) {
      on(b, "click", function () { state.insulinStep = idx; renderTab1(); });
    });
    protBtns.forEach(function (b, idx) {
      on(b, "click", function () { state.protStep = idx; renderTab1(); });
    });

    setTab(state.tab);

    return function cleanup() {
      stopAnim();
      if (observer && typeof observer.disconnect === "function") {
        observer.disconnect();
      }
      var arr = listeners.slice();
      listeners = [];
      for (var i = 0; i < arr.length; i++) {
        try { arr[i](); } catch (e) { /* ignore */ }
      }
    };
  }

  IB.registerWidget("protein-synthesis", {
    title: L("Transcription, translation & protein processing", "転写・翻訳・タンパク質加工", "轉錄、翻譯與蛋白質加工", "전사 · 번역 및 단백질 가공"),
    mount: mount
  });
})();
