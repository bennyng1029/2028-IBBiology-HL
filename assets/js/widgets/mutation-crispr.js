/* Widget: mutation-crispr — IB Biology D1.3 Mutation and gene editing (SL & AHL).
   Tab 0 (SL — D1.3.1–D1.3.3, D1.3.6):
     Mutation Impact Simulator on 15-nt DNA coding sequence (ATG GCT GAA TGT TAA):
     - Toggle Normal, Silent substitution (degeneracy), Missense substitution,
       Nonsense substitution (premature STOP UAA/UAG/UGA), +1 Insertion frameshift,
       -1 Deletion frameshift, and 3-bp In-frame deletion
     - Clickable bases on Codon 3 (GAA) to test custom point mutations with full 64-codon lookup
     - Somatic cell vs Germ-cell consequence toggle (mitotic clone vs inherited in all offspring cells)
   Tab 1 (AHL — D1.3.8–D1.3.10):
     (a) CRISPR-Cas9 & Gene Knockout (20-nt synthetic gRNA, Cas9 double-strand cut,
         Gene knockout loss-of-function vs Precision template edit, off-target risk selector)
     (b) Conserved Sequences (Human / Mouse / Yeast Histone H4 vs non-conserved intron;
         Hypothesis 1: Purifying natural selection vs Hypothesis 2: Slower local mutation rate)
*/
(function () {
  "use strict";

  var L = function (en, ja, zh, ko) { return { en: en, ja: ja, zh: zh, ko: ko }; };
  var STYLE_ID = "w-mutation-crispr-css";

  var CSS = [
    ".w-mutation-crispr{color:var(--ink);font-size:.94rem;line-height:1.45;max-width:100%;overflow-x:clip}",
    ".w-mutation-crispr,.w-mutation-crispr *{box-sizing:border-box}",
    ".w-mutation-crispr [hidden]{display:none!important}",
    ".w-mutation-crispr .wl-tabs button{min-height:40px;display:inline-flex;align-items:center;gap:.35rem}",
    ".w-mutation-crispr .wl-stage{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:.35rem;display:grid;gap:.4rem;align-content:start}",
    ".w-mutation-crispr .wl-stage svg{display:block;width:100%;height:auto;max-height:var(--stage-max);touch-action:manipulation}",
    ".w-mutation-crispr .wl-stage svg text{fill:var(--ink);font-family:inherit}",
    ".w-mutation-crispr .mc-muted{fill:var(--muted)!important}",
    ".w-mutation-crispr .mc-ink2{fill:var(--ink-2)!important}",
    ".w-mutation-crispr .mc-good{fill:var(--good)!important}",
    ".w-mutation-crispr .mc-bad{fill:var(--bad)!important}",
    ".w-mutation-crispr .mc-warn{fill:var(--warn)!important}",
    ".w-mutation-crispr .mc-acc{fill:var(--accent-ink)!important}",
    ".w-mutation-crispr .mc-ahl{fill:var(--ahl)!important}",
    ".w-mutation-crispr .mc-seg2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.35rem}",
    ".w-mutation-crispr .mc-seg3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.35rem}",
    ".w-mutation-crispr .mc-mut-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.35rem}",
    ".w-mutation-crispr .mc-mut-grid .mc-btn:first-child{grid-column:1 / -1}",
    ".w-mutation-crispr .mc-btn{font:inherit;font-size:.82rem;font-weight:700;line-height:1.2;min-height:40px;min-width:40px;padding:.32rem .55rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.3rem;text-align:center;flex:1 1 auto}",
    ".w-mutation-crispr .mc-btn:hover:not(:disabled){background:var(--surface-2);border-color:var(--ink)}",
    ".w-mutation-crispr .mc-btn[aria-pressed='true']{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-mutation-crispr .mc-btn--bad[aria-pressed='true']{background:var(--bad);border-color:var(--bad);color:var(--on-accent)}",
    ".w-mutation-crispr .mc-btn--warn[aria-pressed='true']{background:var(--warn);border-color:var(--warn);color:var(--on-accent)}",
    ".w-mutation-crispr .mc-btn--prim:not(:disabled){background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-mutation-crispr .mc-btn:disabled{opacity:.45;cursor:not-allowed}",
    ".w-mutation-crispr .mc-btn:focus-visible,.w-mutation-crispr input:focus-visible,.w-mutation-crispr [role='tab']:focus-visible,.w-mutation-crispr [data-base-idx]:focus-visible,.w-mutation-crispr summary:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
    ".w-mutation-crispr [data-base-idx]{cursor:pointer}",
    ".w-mutation-crispr .mc-sl{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.15rem .5rem;align-items:center;padding:.4rem .6rem;background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius)}",
    ".w-mutation-crispr .mc-sl label{font-size:.84rem;font-weight:700;color:var(--ink)}",
    ".w-mutation-crispr .mc-sl output{font-variant-numeric:tabular-nums;font-weight:800;font-size:.86rem;color:var(--accent-ink);white-space:nowrap}",
    ".w-mutation-crispr .mc-sl input[type='range']{grid-column:1 / -1;width:100%;min-height:40px;margin:0;accent-color:var(--accent);cursor:pointer}",
    ".w-mutation-crispr .mc-card{background:var(--surface-2);border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:var(--radius);padding:.5rem .68rem;font-size:.87rem;line-height:1.45}",
    ".w-mutation-crispr .mc-card--good{background:var(--good-soft);border-color:var(--good);border-left-color:var(--good)}",
    ".w-mutation-crispr .mc-card--warn{background:var(--warn-soft);border-color:var(--warn);border-left-color:var(--warn)}",
    ".w-mutation-crispr .mc-card--bad{background:var(--bad-soft);border-color:var(--bad);border-left-color:var(--bad)}",
    ".w-mutation-crispr .mc-card--ahl{background:var(--ahl-soft);border-color:var(--ahl);border-left-color:var(--ahl)}",
    ".w-mutation-crispr .mc-card p{margin:0}",
    ".w-mutation-crispr .mc-card p+p{margin-top:.28rem}",
    ".w-mutation-crispr .mc-grp-lbl{font-size:.8rem;font-weight:700;color:var(--ink-2)}",
    ".w-mutation-crispr details{border:1px solid var(--line);border-radius:var(--radius);background:var(--surface);font-size:.86rem}",
    ".w-mutation-crispr details summary{cursor:pointer;font-weight:700;min-height:40px;padding:.35rem .65rem;display:flex;align-items:center;color:var(--accent-ink)}",
    ".w-mutation-crispr details p{margin:0;padding:.45rem .65rem .55rem;border-top:1px solid var(--line);color:var(--ink-2);line-height:1.45}",
    ".w-mutation-crispr .wl-exam{font-size:.84rem;line-height:1.42}",
    ".w-mutation-crispr .wl-legend{font-size:.8rem}",
    "@media (max-width:440px){.w-mutation-crispr .mc-seg3{grid-template-columns:1fr}.w-mutation-crispr .mc-btn{font-size:.79rem;padding:.28rem .42rem}}",
    "@media (prefers-reduced-motion:reduce){.w-mutation-crispr *{transition:none!important;animation:none!important}}"
  ].join("\n");

  function injectCss() {
    if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
    var s = document.createElement("style");
    s.id = STYLE_ID;
    s.textContent = CSS;
    document.head.appendChild(s);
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

  /* Complete 64-codon standard genetic code */
  var CODON_TABLE = {
    UUU:"Phe", UUC:"Phe", UUA:"Leu", UUG:"Leu", CUU:"Leu", CUC:"Leu", CUA:"Leu", CUG:"Leu",
    AUU:"Ile", AUC:"Ile", AUA:"Ile", AUG:"Met", GUU:"Val", GUC:"Val", GUA:"Val", GUG:"Val",
    UCU:"Ser", UCC:"Ser", UCA:"Ser", UCG:"Ser", CCU:"Pro", CCC:"Pro", CCA:"Pro", CCG:"Pro",
    ACU:"Thr", ACC:"Thr", ACA:"Thr", ACG:"Thr", GCU:"Ala", GCC:"Ala", GCA:"Ala", GCG:"Ala",
    UAU:"Tyr", UAC:"Tyr", UAA:"STOP", UAG:"STOP", CAU:"His", CAC:"His", CAA:"Gln", CAG:"Gln",
    AAU:"Asn", AAC:"Asn", AAA:"Lys", AAG:"Lys", GAU:"Asp", GAC:"Asp", GAA:"Glu", GAG:"Glu",
    UGU:"Cys", UGC:"Cys", UGA:"STOP", UGG:"Trp", CGU:"Arg", CGC:"Arg", CGA:"Arg", CGG:"Arg",
    AGU:"Ser", AGC:"Ser", AGA:"Arg", AGG:"Arg", GGU:"Gly", GGC:"Gly", GGA:"Gly", GGG:"Gly"
  };

  var T = {
    tabsAria: L("Mutation and gene editing tabs", "突然変異と遺伝子編集のタブ", "突變與基因編輯分頁", "돌연변이와 유전자 편집 탭"),
    tab0: L("Mutation impact simulator", "突然変異の影響シミュレーター", "突變影響模擬器", "돌연변이 영향 시뮬레이터"),
    tab1: L("CRISPR–Cas9 & conserved DNA", "CRISPR–Cas9・ノックアウト・保存配列", "CRISPR–Cas9、基因敲除與保守序列", "CRISPR-Cas9 · 녹아웃 · 보존 서열"),
    ahl: L("AHL", "AHL", "AHL", "AHL"),
    examLbl: L("Exam", "試験の要点", "考試重點", "시험 핵심"),
    moreLbl: L("More detail", "くわしく", "更多詳情", "자세히 보기"),

    /* Tab 0 */
    mutAria: L("Interactive DNA coding sequence, mRNA codons, polypeptide chain and somatic vs germ-cell effect", "DNA 配列・mRNA コドン・ポリペプチドと体細胞/生殖細胞の影響の図", "互動 DNA 編碼序列、mRNA 密碼子、多肽鏈及體細胞對比生殖細胞影響圖", "DNA 서열, mRNA 코돈, 폴리펩타이드 및 체세포/생식 세포 영향 그림"),
    mutNormal: L("Normal (Wild type)", "正常（野生型）", "正常（野生型）", "정상(야생형)"),
    mutSilent: L("Silent substitution", "サイレント変異（同義置換）", "沉默突變（同義置換）", "침묵 치환"),
    mutMissense: L("Missense substitution", "ミスセンス変異", "錯義突變", "미스센스 치환"),
    mutNonsense: L("Nonsense (STOP)", "ナンセンス変異（終止）", "無義突變（提前終止）", "넌센스 치환(종결)"),
    mutIns1: L("+1 Insertion frameshift", "+1 挿入フレームシフト", "+1 插入移碼突變", "+1 삽입 틀 이동"),
    mutDel1: L("−1 Deletion frameshift", "−1 欠失フレームシフト", "−1 缺失移碼突變", "−1 결실 틀 이동"),
    mutDel3: L("3-bp In-frame deletion", "3塩基 インフレーム欠失", "3 鹼基整碼缺失", "3염기 인프레임 결실"),

    cellTypeLbl: L("Cell type affected (D1.3.6)", "変異が起きた細胞 (D1.3.6)", "受影響細胞類型 (D1.3.6)", "돌연변이가 발생한 세포 (D1.3.6)"),
    cellSomatic: L("Somatic cell (body)", "体細胞 (somatic)", "體細胞 (somatic)", "체세포(somatic)"),
    cellGerm: L("Germ cell (gamete)", "生殖細胞 (germ cell)", "生殖細胞 (germ cell)", "생식 세포(germ cell)"),

    dnaRowLbl: L("DNA coding (5′→3′)", "DNA コード鎖 (5′→3′)", "DNA 編碼鏈 (5′→3′)", "DNA 암호 가닥 (5′→3′)"),
    mrnaRowLbl: L("mRNA codons", "mRNA コドン", "mRNA 密碼子", "mRNA 코돈"),
    polyRowLbl: L("Polypeptide", "ポリペプチド", "多肽鏈", "폴리펩타이드"),
    tapTip: L("(Click codon #3 bases to test)", "（コドン3の塩基をクリック可）", "（可點按第3密碼子鹼基測試）", "(3번 코돈 염기 클릭 가능)"),

    statFunc: L("Functional protein (4 aa)", "機能的なタンパク質 (4 aa)", "具功能蛋白質 (4 aa)", "정상 기능 단백질 (4 aa)"),
    statAlt: L("Altered protein (1 aa changed)", "構造変化（アミノ酸1個変化）", "蛋白質改變（1 個氨基酸變化）", "변형된 단백질(아미노산 1개 변화)"),
    statTrunc: L("Truncated non-functional (early STOP)", "途中で切断・機能喪失", "提前截短無功能", "조기 종결로 기능 상실"),
    statFrame: L("Frameshift non-functional (all downstream changed)", "フレームシフト・下流すべて変化", "移碼突變（下游全變）無功能", "틀 이동 돌연변이(하위 코돈 전체 변화)"),
    statInFrame: L("1 amino acid deleted (downstream in-frame)", "1アミノ酸欠失（下流の枠は維持）", "缺失 1 個氨基酸（下游閱讀框不變）", "아미노산 1개 결실(하위 읽기 틀 유지)"),

    somTitle: L("Somatic cell: Mitotic clone only — NOT inherited", "体細胞変異：分裂した細胞群のみ・子に遺伝しない", "體細胞突變：只影響有絲分裂細胞群，不會遺傳", "체세포 돌연변이: 체세포 분열 클론만 영향 · 자손에게 유전 안 됨"),
    somSub: L("Limited to 1 tissue patch (can cause cancer).", "組織の一部のみ（がんの原因となる場合あり）。", "只限於某組織細胞群（可引致癌症）。", "한 조직 부위에만 국한(암 유발 가능)."),
    germTitle: L("Germ cell: Inherited — present in EVERY cell of offspring", "生殖細胞変異：子へ遺伝し、子のすべての細胞に存在", "生殖細胞突變：會遺傳給後代，存在於子代每個細胞", "생식 세포 돌연변이: 자손에게 유전되어 자손의 모든 세포에 존재"),
    germSub: L("Passed via gamete at fertilisation to the next generation.", "配偶子を通じて受精時に次世代へ受け継がれる。", "透過配子受精傳遞給下一代。", "생식 세포 수정을 통해 다음 세대로 전달됨."),

    legNormal: L("Unchanged codon", "変化なし", "未變密碼子", "변화 없음"),
    legMutGood: L("Silent (degeneracy)", "同義置換（縮重）", "沉默（簡併性）", "침묵(축퇴성)"),
    legMutWarn: L("Missense / in-frame change", "ミスセンス・枠内変化", "錯義 / 整碼改變", "미스센스 / 인프레임 변화"),
    legMutBad: L("Frameshift / premature STOP", "フレームシフト・早期終止", "移碼 / 提前終止", "틀 이동 / 조기 종결"),
    del3Tag: L("(del 3 bp)", "(3塩基欠失)", "(缺失 3 鹼基)", "(3염기 결실)"),
    baseLbl: L("Base", "塩基", "鹼基", "염기"),
    templateTag: L("✓ DNA template", "✓ 鋳型修復", "✓ 模板修復", "✓ 주형 수선"),
    legSilentDiff: L("Silent DNA diff.", "同義置換の違い", "同義鹼基差異", "침묵 염기 차이"),
    legDivergent: L("Divergent seq.", "多様な変異配列", "分歧差異序列", "분화된 변이 서열"),

    msgNormal: L("<strong>Normal (wild type):</strong> <code>ATG GCT GAA TGT TAA</code> transcribes to mRNA <code>AUG GCU GAA UGU UAA</code>, translating 4 amino acids (<code>Met–Ala–Glu–Cys</code>) up to the normal <code>UAA</code> stop codon.", "<strong>正常型：</strong><code>ATG GCT GAA TGT TAA</code> は mRNA <code>AUG GCU GAA UGU UAA</code> に転写され、通常の終止コドン <code>UAA</code> まで4個のアミノ酸を翻訳します。", "<strong>正常型：</strong><code>ATG GCT GAA TGT TAA</code> 轉錄為 mRNA <code>AUG GCU GAA UGU UAA</code>，正常翻譯至 <code>UAA</code> 終止密碼子。", "<strong>정상(야생형):</strong> <code>ATG GCT GAA TGT TAA</code>는 mRNA <code>AUG GCU GAA UGU UAA</code>로 전사되어 정상 종결 코돈 <code>UAA</code>까지 4개 아미노산을 번역한다."),
    msgSilent: L("<strong>Silent substitution (degeneracy):</strong> <code>GAA → GAG</code> changes the mRNA codon, but because the genetic code is <strong>degenerate</strong>, both encode <strong>Glu</strong>. The polypeptide and protein function are unchanged.", "<strong>サイレント変異（遺伝暗号の縮重）：</strong><code>GAA → GAG</code> に変わっても、同じ <strong>Glu</strong> を指定するため、ポリペプチドやタンパク質機能は変わりません。", "<strong>沉默突變（簡併性）：</strong><code>GAA → GAG</code> 雖改變密碼子，但因遺傳密碼具<strong>簡併性 (degenerate)</strong>，兩者皆編碼 <strong>Glu</strong>，蛋白質不變。", "<strong>침묵 치환(유전 암호의 중복성):</strong> <code>GAA → GAG</code>로 코돈이 바뀌어도 <strong>Glu</strong>를 지정하므로 폴리펩타이드와 단백질 기능이 변하지 않는다."),
    msgMissense: L("<strong>Missense substitution:</strong> a single base change turns codon #3 into <strong>{aa}</strong> instead of Glu. Depending on R-group properties, this may alter protein folding (as in sickle cell anaemia).", "<strong>ミスセンス変異：</strong>1塩基置換により3番コドンが Glu から <strong>{aa}</strong> に変わりました。側鎖の性質によっては立体構造と機能が変化します（例：鎌状赤血球症）。", "<strong>錯義突變：</strong>單鹼基置換令第 3 密碼子由 Glu 變成 <strong>{aa}</strong>，視乎 R 基性質，可能改變蛋白質摺疊與功能（例如鐮狀細胞貧血）。", "<strong>미스센스 치환:</strong> 단일 염기 치환으로 3번 코돈이 Glu에서 <strong>{aa}</strong>로 바뀌었다. R기 성질에 따라 단백질 접힘과 기능이 달라질 수 있다."),
    msgNonsense: L("<strong>Nonsense substitution:</strong> codon #3 changes to a premature <strong>STOP codon</strong> (<code>UAA</code>, <code>UAG</code>, or <code>UGA</code>), halting translation early and producing a truncated, non-functional protein.", "<strong>ナンセンス変異：</strong>3番コドンが途中の<strong>終止コドン</strong>（<code>UAA</code>, <code>UAG</code>, <code>UGA</code>）に変わり、翻訳が早期停止して短い機能不全タンパク質になります。", "<strong>無義突變：</strong>第 3 密碼子變成提前<strong>終止密碼子</strong>（<code>UAA</code>、<code>UAG</code> 或 <code>UGA</code>），令翻譯提前中止，產生截短且無功能的蛋白質。", "<strong>넌센스 치환:</strong> 3번 코돈이 조기 <strong>종결 코돈</strong>(<code>UAA</code>, <code>UAG</code>, <code>UGA</code>)으로 바뀌어 번역이 일찍 멈추고 잘린 무기능 단백질이 된다."),
    msgIns1: L("<strong>+1 Insertion frameshift:</strong> inserting 1 base (not a multiple of 3) shifts the triplet reading frame for <strong>every downstream codon</strong>, altering all remaining amino acids and losing the stop signal.", "<strong>+1 挿入フレームシフト：</strong>3の倍数ではない1塩基の挿入により、以降の<strong>すべてのコドンの読み枠がずれ</strong>、下流のアミノ酸配列と終止位置が完全に変わります。", "<strong>+1 插入移碼突變：</strong>插入非 3 倍數的 1 個鹼基會使<strong>其後所有閱讀框移位</strong>，改變下游全部氨基酸並失去正常終止信號。", "<strong>+1 삽입 틀 이동:</strong> 3의 배수가 아닌 1개 염기가 삽입되면 <strong>이후 모든 코돈의 읽기 틀이 밀려</strong> 나머지 아미노산과 종결 신호가 전부 바뀐다."),
    msgDel1: L("<strong>−1 Deletion frameshift:</strong> deleting 1 base shifts the triplet reading frame for <strong>every downstream codon</strong>, altering all amino acids downstream of the deletion (upstream codons Met–Ala remain unchanged) and yielding a non-functional polypeptide.", "<strong>−1 欠失フレームシフト：</strong>1塩基の欠失によって欠失部位より下流の<strong>すべてのコドンの読み枠がずれ</strong>、下流のアミノ酸のみ変化します（上流のコドン Met–Ala は変わりません）。", "<strong>−1 缺失移碼突變：</strong>缺失 1 個鹼基令缺失位置下游<strong>所有密碼子閱讀框移位</strong>，改變下游氨基酸並產生無功能多肽（上游密碼子 Met–Ala 維持不變）。", "<strong>−1 결실 틀 이동:</strong> 염기 1개가 빠지면 결실 부위 아래쪽 <strong>모든 코돈의 읽기 틀이 어긋나</strong> 하위 아미노산이 모두 바뀌고 무기능 폴리펩타이드가 된다(상위 코돈 Met–Ala는 변하지 않는다)."),
    msgDel3: L("<strong>3-bp In-frame deletion (−3):</strong> removing a multiple of 3 bases deletes codon #3 (<strong>Glu</strong>) while keeping downstream codons (<code>UGU → Cys</code>, <code>UAA → STOP</code>) in their original reading frame.", "<strong>3塩基のインフレーム欠失 (−3)：</strong>3の倍数（3塩基）の欠失では Glu が1つ抜けるだけで、下流の読み枠（<code>UGU → Cys</code>、<code>UAA → STOP</code>）はそのまま保たれます。", "<strong>3 鹼基整碼缺失 (−3)：</strong>缺失 3 的倍數個鹼基只會刪去第 3 個氨基酸 (<strong>Glu</strong>)，下游密碼子（<code>UGU → Cys</code>、<code>UAA → STOP</code>）仍保持原本閱讀框。", "<strong>3염기 인프레임 결실(−3):</strong> 3의 배수인 3개 염기가 빠지면 Glu 하나만 사라지고 하위 코돈(<code>UGU → Cys</code>, <code>UAA → STOP</code>)의 읽기 틀은 그대로 유지된다."),

    det0: L("Mutations arise randomly from DNA replication/repair errors or mutagens (UV, X-rays, gamma rays, tobacco tar, ROS)—never deliberately in response to need. Mutation is the original source of all new alleles and genetic variation.", "突然変異は複製ミスや変異原（紫外線・X線・タバコタール・活性酸素など）によってランダムに生じ、必要に応じて狙って起きることはありません。突然変異はすべての新しい対立遺伝子と遺伝的多様性の源です。", "突變由複製錯誤或誘變劑（紫外線、X 射線、煙草焦油、活性氧等）隨機引起，不會因應需求而定向產生，是一切新等位基因與遺傳變異的原始來源。", "돌연변이는 복제 오류나 돌연변이원(자외선, X선, 담배 타르, 활성 산소 등)에 의해 무작위로 생기며 필요에 맞춰 일어나지 않는다. 돌연변이는 모든 새 대립유전자와 유전적 변이의 근원이다."),
    exam0: L("Base substitutions can be silent (code degeneracy), missense, or nonsense (early STOP). Insertions/deletions not in multiples of 3 cause frameshifts; germ-cell mutations are inherited in every offspring cell, whereas somatic mutations are not.", "塩基置換にはサイレント・ミスセンス・ナンセンスがある。3の倍数以外の挿入・欠失はフレームシフトを起こす。生殖細胞変異は子に遺伝するが、体細胞変異は遺伝しない。", "鹼基置換可為沉默、錯義或無義突變。非 3 的倍數之插入/缺失會導致移碼突變；生殖細胞突變會遺傳予子代所有細胞，體細胞突變則不會。", "염기 치환은 침묵·미스센스·넌센스로 나뉜다. 3의 배수가 아닌 삽입·결실은 틀 이동을 일으킨다. 생식 세포 돌연변이는 자손의 모든 세포에 유전되지만 체세포 돌연변이는 유전되지 않는다."),

    /* Tab 1 (AHL) */
    m1Aria: L("AHL CRISPR-Cas9 and conserved sequences modes", "AHL CRISPR-Cas9 と保存配列モード", "AHL CRISPR-Cas9 與保守序列模式", "AHL CRISPR-Cas9 및 보존 서열 모드"),
    m1Crispr: L("(a) CRISPR–Cas9 & knockout", "(a) CRISPR–Cas9・ノックアウト", "(a) CRISPR–Cas9 與敲除", "(a) CRISPR-Cas9 · 녹아웃"),
    m1Conserved: L("(b) Conserved sequences", "(b) 保存配列 (D1.3.10)", "(b) 保守序列 (D1.3.10)", "(b) 보존 서열 (D1.3.10)"),

    /* 1a CRISPR */
    crAria: L("CRISPR-Cas9 complex with synthetic 20-nt guide RNA cutting target DNA and repair outcomes", "20塩基の合成ガイド RNA と Cas9 による DNA 切断・修復結果の図", "含有 20 核苷酸合成引導 RNA 的 CRISPR-Cas9 切割目標 DNA 及修復結果圖", "20뉴클레오타이드 합성 가이드 RNA와 Cas9이 표적 DNA를 자르고 수선하는 그림"),
    crStep0: L("1. gRNA targets DNA", "1. gRNA 結合", "1. gRNA 靶向配對", "1. gRNA 표적 결합"),
    crStep1: L("2. Cas9 cuts both strands", "2. Cas9 二本鎖切断", "2. Cas9 雙鏈切割", "2. Cas9 이중 가닥 절단"),
    crStep2: L("3. Repair & phenotype", "3. 修復と表現型", "3. 修復與表現型", "3. 수선 및 표현형"),
    crOutLbl: L("Repair outcome", "修復結果の選択", "修復結果選擇", "수선 결과 선택"),
    crKnockout: L("Gene knockout (loss of function)", "遺伝子ノックアウト（機能喪失）", "基因敲除（功能喪失）", "유전자 녹아웃(기능 상실)"),
    crEdit: L("Precision edit (template repair)", "精密編集（鋳型による修復）", "精準編輯（模板修復）", "정밀 편집(주형 수선)"),
    crMisLbl: L("gRNA sequence mismatches (off-target risk)", "gRNA ミスマッチ数（オフターゲット危険度）", "gRNA 錯配數（脫靶風險）", "gRNA 불일치 수(표적 이탈 위험)"),
    crRiskLow: L("Low risk (20/20 match)", "低リスク (20/20 一致)", "低風險 (20/20 吻合)", "낮은 위험 (20/20 일치)"),
    crRiskMed: L("Moderate risk (18/20)", "中リスク (18/20)", "中等風險 (18/20)", "중간 위험 (18/20)"),
    crRiskHigh: L("High off-target risk (16/20)", "高リスク (16/20 一致)", "高脫靶風險 (16/20)", "높은 표적 이탈 위험 (16/20)"),

    cas9Lbl: L("Cas9 endonuclease", "Cas9 エンドヌクレアーゼ", "Cas9 內切核酸酶", "Cas9 엔도뉴클레아제"),
    grnaLbl: L("20-nt synthetic guide RNA", "20塩基 合成ガイド RNA", "20 核苷酸合成引導 RNA", "20 nt 합성 가이드 RNA"),
    targetDnaLbl: L("Target DNA", "標的 DNA", "目標 DNA", "표적 DNA"),
    dsbLbl: L("Double-strand break", "二本鎖切断", "雙鏈斷裂", "이중 가닥 절단"),
    wtTitle: L("Wild-type", "野生型", "野生型", "야생형"),
    wtSub: L("Gene ON (brown)", "遺伝子ON（有色）", "基因開啟（有色）", "유전자 ON (갈색)"),
    koTitle: L("Knockout", "ノックアウト", "基因敲除體", "녹아웃"),
    koSub: L("Gene OFF (white)", "遺伝子OFF（白色）", "基因失效（白色）", "유전자 OFF (흰색)"),
    edTitle: L("Precision edit", "精密編集", "精準編輯", "정밀 편집"),
    edSub: L("Faulty base fixed", "変異を修復", "突變已修復", "돌연변이 교정"),
    offWarnBox: L("Off-target cut risk!", "オフターゲット切断の危険!", "脫靶切割風險！", "표적 이탈 절단 위험!"),

    msgCr0: L("<strong>1. Target recognition:</strong> a synthetic ~20-base <strong>guide RNA (gRNA)</strong> directs the bacterial <strong>Cas9</strong> endonuclease to a matching target DNA sequence via complementary base pairing.", "<strong>1. 標的認識：</strong>約20塩基の合成<strong>ガイド RNA (gRNA)</strong> が相補的塩基対合によって <strong>Cas9</strong> エンドヌクレアーゼを特定の DNA 配列へ導きます。", "<strong>1. 靶向識別：</strong>約 20 鹼基的合成<strong>引導 RNA (gRNA)</strong> 透過互補鹼基配對，引導細菌來源的 <strong>Cas9</strong> 內切核酸酶定位至目標 DNA 序列。", "<strong>1. 표적 인식:</strong> 약 20염기 길이의 합성 <strong>가이드 RNA(gRNA)</strong>가 상보적 염기 쌍 형성으로 <strong>Cas9</strong> 엔도뉴클레아제를 일치하는 표적 DNA 서열로 안내한다."),
    msgCr1: L("<strong>2. Targeted double-strand cut:</strong> once gRNA binds the matching sequence, Cas9 cleaves both strands of the DNA sugar–phosphate backbone. (Mismatches can cause unintended <strong>off-target cuts</strong> elsewhere.)", "<strong>2. 二本鎖切断：</strong>gRNA が結合すると Cas9 が DNA の両鎖を切断します（ミスマッチがあると別の場所で<strong>オフターゲット変異</strong>が起きる恐れがあります）。", "<strong>2. 雙鏈精準切割：</strong>結合後 Cas9 同時切斷兩條 DNA 鏈。（若出現錯配，可能引發非預期的<strong>脫靶切割</strong>。）", "<strong>2. 이중 가닥 절단:</strong> gRNA가 결합하면 Cas9이 DNA 양쪽 가닥을 모두 자른다(염기 불일치가 있으면 다른 부위를 자르는 <strong>표적 이탈</strong> 위험이 커진다)."),
    msgCr2Ko: L("<strong>3. Gene knockout (D1.3.8):</strong> error-prone cell repair inserts/deletes bases, disrupting the reading frame so the gene becomes inoperative. Comparing <strong>knockout vs wild-type</strong> organisms reveals the gene's normal function.", "<strong>3. 遺伝子ノックアウト (D1.3.8)：</strong>細胞の修復エラーにより配列が壊れて遺伝子が働かなくなります。<strong>野生型とノックアウト個体の比較</strong>から遺伝子の本来の働きを解明できます。", "<strong>3. 基因敲除 (D1.3.8)：</strong>細胞修復引入錯誤而破壞基因閱讀框，使其失去功能。對比<strong>基因敲除與野生型</strong>性狀即可推斷該基因的功能。", "<strong>3. 유전자 녹아웃(D1.3.8):</strong> 세포 수선 과정에서 오류가 생겨 유전자 기능이 꺼진다. <strong>야생형과 녹아웃 생물</strong>의 표현형을 비교하면 그 유전자의 원래 기능을 밝힐 수 있다."),
    msgCr2Ed: L("<strong>3. Precision edit (D1.3.9):</strong> supplying a donor DNA template lets cell repair replace the faulty sequence accurately—useful in medicine (e.g. correcting somatic disease alleles) and agriculture.", "<strong>3. 精密編集 (D1.3.9)：</strong>修復用の鋳型 DNA を同時に与えると、狙った塩基配列へ正確に書き換えることができます（体細胞遺伝子治療や品種改良に応用）。", "<strong>3. 精準編輯 (D1.3.9)：</strong>同時提供供體模板 DNA，可精準修正致病突變（應用於體細胞基因治療及農業育種）。", "<strong>3. 정밀 편집(D1.3.9):</strong> 교정용 주형 DNA를 함께 넣으면 결함 서열을 정확히 고칠 수 있어 의학(체세포 치료)과 농업에 활용된다."),

    /* 1b Conserved Sequences */
    csAria: L("Cross-species sequence comparison of conserved histone H4 versus non-conserved intron DNA and evolutionary hypotheses", "種間でのヒストン H4 保存配列とイントロン配列の比較・進化的仮説の図", "跨物種保守組蛋白 H4 與非保守內含子序列比較及演化假說圖", "인간·생쥐·효모 간 히스톤 H4 보존 서열과 비보존 인트론 비교 및 가설 그림"),
    csRegionLbl: L("Compare DNA region", "比較する領域", "比較 DNA 區域", "비교할 DNA 영역"),
    csHistone: L("Histone H4 (conserved)", "ヒストン H4（高度に保存）", "組蛋白 H4（高度保守）", "히스톤 H4 (고도로 보존)"),
    csIntron: L("Non-coding intron (divergent)", "非コード イントロン（変異多）", "非編碼內含子（差異大）", "비암호화 인트론 (변이 많음)"),
    csHypLbl: L("Hypotheses for conservation (D1.3.10)", "保存配列を説明する2つの仮説 (D1.3.10)", "解釋保守序列的兩項假說 (D1.3.10)", "보존 서열을 설명하는 두 가설 (D1.3.10)"),
    csHyp1: L("H1: Purifying natural selection", "仮説1：純化選択", "假說1：純化自然選擇", "가설1: 정화 자연 선택"),
    csHyp2: L("H2: Slower local mutation rate", "仮説2：低い局所変異率", "假說2：較低局部突變率", "가설2: 낮은 국소 돌연변이율"),

    spHuman: L("Human", "ヒト", "人類", "인간"),
    spMouse: L("Mouse", "マウス", "小鼠", "생쥐"),
    spYeast: L("Yeast", "酵母", "酵母", "효모"),
    idHistone: L("Amino acid identity: 100% conserved", "アミノ酸一致率：100% 保存", "氨基酸一致性：100% 保守", "아미노산 일치율: 100% 보존"),
    idIntron: L("Sequence identity: ~42% (diverged)", "塩基一致率：約 42%（多様化）", "序列一致性：約 42%（已分化）", "염기 서열 일치율: 약 42% (분화됨)"),
    h1BoxTitle: L("Purifying selection eliminates harmful variants", "純化選択：有害な変異個体が淘汰される", "純化選擇：淘汰有害突變個體", "정화 선택: 해로운 변이 개체가 도태됨"),
    h1Pass: L("Wild-type → survives", "正常型 → 生存", "野生型 → 存活", "야생형 → 생존"),
    h1Fail: L("Variant → eliminated", "変異型 → 淘汰", "突變型 → 被淘汰", "변이형 → 도태"),
    h2BoxTitle: L("Slower local mutation rate at protected loci", "保護された領域では突然変異の発生率自体が低い", "受保護區域局部突變產生率較低", "보호된 염색체 구간의 낮은 돌연변이 발생률"),
    h2Norm: L("Typical DNA: frequent mutations", "通常領域：変異が多い", "一般 DNA：突變頻繁", "일반 DNA: 돌연변이 잦음"),
    h2Slow: L("Conserved locus: rare mutations", "保存領域：変異がまれ", "保守區域：突變極少", "보존 유전자좌: 돌연변이 드묾"),

    msgCsHistH1: L("<strong>Histone H4 + Purifying selection:</strong> Histone H4 packages DNA identically across Human, Mouse, and Yeast. Mutations occur randomly, but any variant altering histone structure is lethal and removed by <strong>purifying selection</strong>.", "<strong>ヒストン H4 × 純化選択：</strong>ヒストン H4 のアミノ酸配列はヒト・マウス・酵母でほぼ同一です。変異は起きますが、機能を変える変異体は生存できず<strong>純化自然選択</strong>で除かれます。", "<strong>組蛋白 H4 + 純化選擇：</strong>人類、小鼠與酵母的組蛋白 H4 氨基酸序列幾乎完全一致。隨機突變雖會發生，但破壞染色質包裝的變體會被<strong>純化自然選擇</strong>淘汰。", "<strong>히스톤 H4 + 정화 선택:</strong> 히스톤 H4는 인간·생쥐·효모에서 아미노산 서열이 100% 보존된다. 무작위 돌연변이가 생겨도 기능에 해로운 변이는 <strong>정화 자연 선택</strong>으로 제거된다."),
    msgCsHistH2: L("<strong>Histone H4 + Slower mutation rate:</strong> Hypothesis 2 proposes that certain chromosomal loci experience <strong>lower spontaneous mutation rates</strong> (or stronger local DNA repair), keeping sequences conserved.", "<strong>ヒストン H4 × 低い変異率：</strong>仮説2は、特定の染色体領域で<strong>局所的な突然変異率自体が低い</strong>（あるいは修復が強い）ため配列が保たれると説明します。", "<strong>組蛋白 H4 + 較低局部突變率：</strong>假說 2 認為某些染色體區域本身的<strong>自發突變率較低</strong>（或修復機制較強），令序列得以長期保守。", "<strong>히스톤 H4 + 낮은 국소 돌연변이율:</strong> 가설 2는 특정 염색체 구간에서 <strong>돌연변이 발생률 자체가 낮아</strong>(또는 수선이 강해) 서열이 보존된다고 설명한다."),
    msgCsIntron: L("<strong>Non-coding intron DNA:</strong> because most intron bases are under weak selection and normal mutation rates, substitutions and indels accumulate freely across evolutionary time—creating stark divergence between species.", "<strong>非コード イントロン：</strong>多くのイントロン配列は選択圧が弱いため、種が分岐した後に突然変異が蓄積し、ヒト・マウス・酵母の間で大きく異なります。", "<strong>非編碼內含子 DNA：</strong>大部分內含子不受強純化選擇限制，突變持續累積，導致人類、小鼠與酵母之間的序列大幅分歧。", "<strong>비암호화 인트론 DNA:</strong> 대부분의 인트론 구간은 강한 정화 선택을 받지 않아 세대가 지나며 치환과 삽입·결실이 축적되어 종 간 서열 차이가 크다."),

    det1: L("Ethical issues with CRISPR–Cas9 (D1.3.9 NOS): somatic edits affect only the patient, whereas germline edits are inherited by future generations; off-target cuts and unequal global access require strict regulation and the precautionary principle.", "CRISPR–Cas9 の倫理的課題：体細胞編集は本人のみに影響しますが、生殖細胞系編集は子孫へ受け継がれます。オフターゲット変異や医療格差に対し予防原則に基づく慎重な議論が必要です。", "CRISPR–Cas9 的倫理議題：體細胞編輯只影響患者本人，生殖系編輯則遺傳後代；脫靶風險及醫療資源公平性要求遵循預防原則與嚴格監管。", "CRISPR-Cas9 윤리 쟁점: 체세포 편집은 당사자에게만 적용되나 생식계열 편집은 후대에 유전된다. 표적 이탈 돌연변이와 형평성 문제에 사전 예방 원칙이 요구된다."),
    exam1: L("Gene knockout inactivates a gene to deduce its function. CRISPR–Cas9 uses a ~20-nt synthetic gRNA to guide Cas9 double-strand cuts (watch off-target risk). Conserved sequences arise via purifying selection and/or slower local mutation rates.", "遺伝子ノックアウトは遺伝子を壊して機能を調べる。CRISPR–Cas9 は約20塩基の gRNA で Cas9 を導き二本鎖切断する。保存配列は純化選択と低い変異率の2仮説で説明される。", "基因敲除使基因失活以推斷功能；CRISPR–Cas9 利用約 20 核苷酸 gRNA 引導 Cas9 雙鏈切割（須防脫靶）。保守序列可用純化選擇及／或較低局部突變率解釋。", "유전자 녹아웃은 유전자를 꺼 기능을 규명한다. CRISPR-Cas9은 약 20 nt gRNA로 Cas9의 이중 가닥 절단을 유도한다(표적 이탈 위험 주의). 보존 서열은 정화 선택과 낮은 국소 돌연변이율 가설로 설명한다.")
  };

  /* Wild-type 15-nt coding sequence: ATG GCT GAA TGT TAA */
  var WT_SEQ = "ATGGCTGAATGTTAA";

  function computeMutation(mode, customCodon3) {
    var dnaStr = WT_SEQ;
    var mutNote = mode;
    var changedPositions = []; // 0-based indices in mutated string
    var gapAt = -1;

    if (mode === "normal") {
      dnaStr = WT_SEQ;
    } else if (mode === "silent") {
      dnaStr = "ATGGCTGAGTGTTAA";
      changedPositions = [8];
    } else if (mode === "missense") {
      if (customCodon3 && customCodon3 !== "GAA") {
        dnaStr = "ATGGCT" + customCodon3 + "TGTTAA";
        for (var k = 0; k < 3; k++) {
          if (customCodon3[k] !== "GAA"[k]) changedPositions.push(6 + k);
        }
      } else {
        dnaStr = "ATGGCTGTATGTTAA";
        changedPositions = [7];
      }
    } else if (mode === "nonsense") {
      dnaStr = "ATGGCTTAATGTTAA";
      changedPositions = [6];
    } else if (mode === "ins1") {
      dnaStr = "ATGGCTCGAATGTTAA"; // +C at index 6
      changedPositions = [6];
    } else if (mode === "del1") {
      dnaStr = "ATGGCTAATGTTAA"; // -G at index 6
      changedPositions = [6];
    } else if (mode === "del3") {
      dnaStr = "ATGGCTTGTTAA"; // -GAA (3 bp)
      gapAt = 6;
    }

    if (mode === "custom" && customCodon3) {
      dnaStr = "ATGGCT" + customCodon3 + "TGTTAA";
      for (var j = 0; j < 3; j++) {
        if (customCodon3[j] !== "GAA"[j]) changedPositions.push(6 + j);
      }
    }

    var mrnaStr = dnaStr.replace(/T/g, "U");
    var codons = [];
    for (var i = 0; i + 2 < mrnaStr.length; i += 3) {
      var cod = mrnaStr.slice(i, i + 3);
      var aa = CODON_TABLE[cod] || "?";
      codons.push({
        dna: dnaStr.slice(i, i + 3),
        mrna: cod,
        aa: aa,
        startIdx: i
      });
      if (aa === "STOP") break;
    }
    /* Keep any trailing incomplete bases if frameshift truncated */
    var rem = mrnaStr.length % 3;
    var tail = (codons.length && codons[codons.length - 1].aa === "STOP") ? "" : (rem ? mrnaStr.slice(mrnaStr.length - rem) : "");

    /* Classify custom codon 3 */
    var kind = mode;
    if (mode === "custom") {
      var aa3 = CODON_TABLE[customCodon3.replace(/T/g, "U")] || "?";
      if (customCodon3 === "GAA") kind = "normal";
      else if (aa3 === "Glu") kind = "silent";
      else if (aa3 === "STOP") kind = "nonsense";
      else kind = "missense";
    }

    return {
      kind: kind,
      dna: dnaStr,
      mrna: mrnaStr,
      codons: codons,
      tail: tail,
      changedPositions: changedPositions,
      gapAt: gapAt,
      codon3Aa: codons[2] ? codons[2].aa : "—"
    };
  }

  function mount(el, ctx) {
    injectCss();
    if (el.classList && !el.classList.contains("w-mutation-crispr")) {
      el.classList.add("w-mutation-crispr");
    }

    var lang = (ctx && ctx.lang) || "en";
    var t = (ctx && typeof ctx.t === "function")
      ? ctx.t
      : function (o) {
        if (o == null) return "";
        if (typeof o === "string") return o;
        return o[lang] || o.en || "";
      };

    var uid = "mc" + Math.random().toString(36).slice(2, 7);
    var initialTab = (ctx && ctx.options && Number(ctx.options.tab) === 1) ? 1 : 0;

    var state = {
      tab: initialTab,
      mutMode: "normal",      // normal | silent | missense | nonsense | ins1 | del1 | del3 | custom
      customCodon3: "GAA",
      cellType: "somatic",    // "somatic" | "germ"
      mode1: "crispr",        // "crispr" | "conserved"
      crisprStep: 2,          // 0=scan, 1=cut, 2=repair
      crisprOutcome: "knockout", // "knockout" | "edit"
      mismatches: 0,          // 0 | 2 | 4
      consRegion: "histone",  // "histone" | "intron"
      consHyp: 1              // 1 | 2
    };

    var listeners = [];
    function on(node, ev, fn) {
      node.addEventListener(ev, fn);
      listeners.push(function () { node.removeEventListener(ev, fn); });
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
    leg0.innerHTML =
      '<li><i style="background:var(--theme-a-soft);border-color:var(--theme-a)"></i>' + esc(t(T.legNormal)) + '</li>' +
      '<li><i style="background:var(--good-soft);border-color:var(--good)"></i>' + esc(t(T.legMutGood)) + '</li>' +
      '<li><i style="background:var(--warn-soft);border-color:var(--warn)"></i>' + esc(t(T.legMutWarn)) + '</li>' +
      '<li><i style="background:var(--bad-soft);border-color:var(--bad)"></i>' + esc(t(T.legMutBad)) + '</li>';
    stage0.appendChild(svg0Host);
    stage0.appendChild(leg0);

    var panel0 = mk("div", "wl-panel");

    var mutGrid = mk("div", "mc-mut-grid");
    mutGrid.setAttribute("role", "group");
    var mutBtns = {};
    [
      ["normal", T.mutNormal, ""],
      ["silent", T.mutSilent, ""],
      ["missense", T.mutMissense, "mc-btn--warn"],
      ["nonsense", T.mutNonsense, "mc-btn--bad"],
      ["ins1", T.mutIns1, "mc-btn--bad"],
      ["del1", T.mutDel1, "mc-btn--bad"],
      ["del3", T.mutDel3, "mc-btn--warn"]
    ].forEach(function (cfg) {
      var b = mk("button", "mc-btn " + cfg[2], esc(t(cfg[1])));
      b.type = "button";
      mutBtns[cfg[0]] = b;
      mutGrid.appendChild(b);
    });

    var cellHead = mk("div", "mc-grp-lbl", esc(t(T.cellTypeLbl)));
    var cellRow = mk("div", "mc-seg2");
    cellRow.setAttribute("role", "group");
    var btnSomatic = mk("button", "mc-btn", esc(t(T.cellSomatic)));
    btnSomatic.type = "button";
    var btnGerm = mk("button", "mc-btn", esc(t(T.cellGerm)));
    btnGerm.type = "button";
    cellRow.appendChild(btnSomatic);
    cellRow.appendChild(btnGerm);

    var msg0 = mk("div", "mc-card");
    msg0.setAttribute("aria-live", "polite");
    var det0 = document.createElement("details");
    det0.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><p>" + esc(t(T.det0)) + "</p>";
    var exam0 = mk("p", "wl-exam", "<strong>" + esc(t(T.examLbl)) + ":</strong> " + esc(t(T.exam0)));

    panel0.appendChild(mutGrid);
    panel0.appendChild(cellHead);
    panel0.appendChild(cellRow);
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

    var m1Row = mk("div", "mc-seg2");
    m1Row.setAttribute("role", "group");
    m1Row.setAttribute("aria-label", t(T.m1Aria));
    var btnM1Cr = mk("button", "mc-btn", esc(t(T.m1Crispr)));
    btnM1Cr.type = "button";
    var btnM1Cs = mk("button", "mc-btn", esc(t(T.m1Conserved)));
    btnM1Cs.type = "button";
    m1Row.appendChild(btnM1Cr);
    m1Row.appendChild(btnM1Cs);

    /* CRISPR controls */
    var ctlCrispr = mk("div", "wl-panel");
    var crStepRow = mk("div", "mc-seg3");
    var crStepBtns = [T.crStep0, T.crStep1, T.crStep2].map(function (lbl) {
      var b = mk("button", "mc-btn", esc(t(lbl)));
      b.type = "button";
      crStepRow.appendChild(b);
      return b;
    });

    var crOutLbl = mk("div", "mc-grp-lbl", esc(t(T.crOutLbl)));
    var crOutRow = mk("div", "mc-seg2");
    var btnCrKo = mk("button", "mc-btn mc-btn--warn", esc(t(T.crKnockout)));
    btnCrKo.type = "button";
    var btnCrEd = mk("button", "mc-btn", esc(t(T.crEdit)));
    btnCrEd.type = "button";
    crOutRow.appendChild(btnCrKo);
    crOutRow.appendChild(btnCrEd);

    var crMisBox = mk("div", "mc-sl");
    var crMisLbl = mk("label", "", esc(t(T.crMisLbl)));
    crMisLbl.setAttribute("for", uid + "-mis-sl");
    var crMisOut = mk("output", "", esc(t(T.crRiskLow)));
    crMisOut.setAttribute("for", uid + "-mis-sl");
    var crMisInp = document.createElement("input");
    crMisInp.type = "range";
    crMisInp.id = uid + "-mis-sl";
    crMisInp.min = "0";
    crMisInp.max = "4";
    crMisInp.step = "2";
    crMisInp.value = "0";
    crMisBox.appendChild(crMisLbl);
    crMisBox.appendChild(crMisOut);
    crMisBox.appendChild(crMisInp);

    ctlCrispr.appendChild(crStepRow);
    ctlCrispr.appendChild(crOutLbl);
    ctlCrispr.appendChild(crOutRow);
    ctlCrispr.appendChild(crMisBox);

    /* Conserved controls */
    var ctlCons = mk("div", "wl-panel");
    var csRegLbl = mk("div", "mc-grp-lbl", esc(t(T.csRegionLbl)));
    var csRegRow = mk("div", "mc-seg2");
    var btnCsHist = mk("button", "mc-btn", esc(t(T.csHistone)));
    btnCsHist.type = "button";
    var btnCsInt = mk("button", "mc-btn", esc(t(T.csIntron)));
    btnCsInt.type = "button";
    csRegRow.appendChild(btnCsHist);
    csRegRow.appendChild(btnCsInt);

    var csHypLbl = mk("div", "mc-grp-lbl", esc(t(T.csHypLbl)));
    var csHypRow = mk("div", "mc-seg2");
    var btnHyp1 = mk("button", "mc-btn", esc(t(T.csHyp1)));
    btnHyp1.type = "button";
    var btnHyp2 = mk("button", "mc-btn", esc(t(T.csHyp2)));
    btnHyp2.type = "button";
    csHypRow.appendChild(btnHyp1);
    csHypRow.appendChild(btnHyp2);

    ctlCons.appendChild(csRegLbl);
    ctlCons.appendChild(csRegRow);
    ctlCons.appendChild(csHypLbl);
    ctlCons.appendChild(csHypRow);

    var msg1 = mk("div", "mc-card mc-card--ahl");
    msg1.setAttribute("aria-live", "polite");
    var det1 = document.createElement("details");
    det1.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><p>" + esc(t(T.det1)) + "</p>";
    var exam1 = mk("p", "wl-exam", "<strong>" + esc(t(T.examLbl)) + ":</strong> " + esc(t(T.exam1)));

    panel1.appendChild(m1Row);
    panel1.appendChild(ctlCrispr);
    panel1.appendChild(ctlCons);
    panel1.appendChild(msg1);
    panel1.appendChild(det1);
    panel1.appendChild(exam1);

    view1.appendChild(stage1);
    view1.appendChild(panel1);
    el.appendChild(view1);

    /* ==================== TAB 0 RENDERER ==================== */
    function renderTab0() {
      var res = computeMutation(state.mutMode, state.customCodon3);
      var k = res.kind;

      Object.keys(mutBtns).forEach(function (key) {
        mutBtns[key].setAttribute("aria-pressed", state.mutMode === key ? "true" : "false");
      });
      btnSomatic.setAttribute("aria-pressed", state.cellType === "somatic" ? "true" : "false");
      btnGerm.setAttribute("aria-pressed", state.cellType === "germ" ? "true" : "false");

      var W = 460, H = 296;
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.mutAria)) + '">';

      /* Top DNA / mRNA / Polypeptide Panel */
      s += '<text x="16" y="21" font-size="13.5" font-weight="800">' + esc(t(T.dnaRowLbl)) + '</text>';
      s += '<text x="444" y="21" text-anchor="end" font-size="12.5" font-weight="600" class="mc-muted">' + esc(t(T.tapTip)) + '</text>';

      /* Draw 5 codon groups */
      var startX = 20, slotW = 86;
      for (var c = 0; c < 5; c++) {
        var cx = startX + c * slotW;
        var codObj = res.codons[c];

        if (k === "del3" && c === 2) {
          /* Show deleted 3-bp codon slot */
          s += '<rect x="' + cx + '" y="30" width="76" height="28" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.8" stroke-dasharray="4 3"/>';
          s += '<text x="' + (cx + 38) + '" y="49" text-anchor="middle" font-size="14" font-weight="800" class="mc-warn">− − −</text>';
          s += '<text x="' + (cx + 38) + '" y="96" text-anchor="middle" font-size="13.5" font-weight="700" class="mc-warn">' + esc(t(T.del3Tag)) + '</text>';
          continue;
        }

        /* Map codon index for del3 shifted visual alignment */
        var effObj = (k === "del3" && c > 2) ? res.codons[c - 1] : codObj;
        if (!effObj) continue;

        var isMut = false;
        if (c === 2 && k !== "normal") isMut = true;
        if ((k === "ins1" || k === "del1") && c >= 2) isMut = true;

        var fillCol = "var(--theme-a-soft)", strkCol = "var(--theme-a)";
        if (isMut) {
          if (k === "silent") { fillCol = "var(--good-soft)"; strkCol = "var(--good)"; }
          else if (k === "missense") { fillCol = "var(--warn-soft)"; strkCol = "var(--warn)"; }
          else { fillCol = "var(--bad-soft)"; strkCol = "var(--bad)"; }
        }

        /* DNA triplet letters (codon #3 clickable to test point mutations!) */
        for (var b = 0; b < 3; b++) {
          var bx = cx + b * 25;
          var posIdx = effObj.startIdx + b;
          var isBaseChanged = res.changedPositions.indexOf(posIdx) >= 0;
          var bFill = isBaseChanged ? (k === "silent" ? "var(--good-soft)" : (k === "missense" ? "var(--warn-soft)" : "var(--bad-soft)")) : "var(--surface-2)";
          var bStrk = isBaseChanged ? (k === "silent" ? "var(--good)" : (k === "missense" ? "var(--warn)" : "var(--bad)")) : "var(--line-strong)";
          var clickAttr = (c === 2 && (k === "normal" || k === "silent" || k === "missense" || k === "nonsense"))
            ? ' role="button" tabindex="0" data-base-idx="' + b + '" aria-label="' + esc(t(T.baseLbl)) + ' ' + (b + 1) + ': ' + effObj.dna[b] + '"'
            : "";
          s += '<g' + clickAttr + '>';
          s += '<rect x="' + bx + '" y="30" width="23" height="28" rx="3" fill="' + bFill + '" stroke="' + bStrk + '" stroke-width="' + (isBaseChanged ? "2" : "1.3") + '"/>';
          s += '<text x="' + (bx + 11.5) + '" y="49" text-anchor="middle" font-size="14.5" font-weight="800">' + effObj.dna[b] + '</text>';
          s += '</g>';
        }

        /* mRNA codon pill */
        s += '<rect x="' + cx + '" y="76" width="76" height="26" rx="3" fill="' + fillCol + '" stroke="' + strkCol + '" stroke-width="1.6"/>';
        s += '<text x="' + (cx + 38) + '" y="94" text-anchor="middle" font-size="14" font-weight="800">' + effObj.mrna + '</text>';

        /* Arrow DNA -> mRNA */
        s += '<line x1="' + (cx + 38) + '" y1="60" x2="' + (cx + 38) + '" y2="74" stroke="var(--muted)" stroke-width="1.5"/>';

        /* Amino acid bead */
        var isStop = effObj.aa === "STOP";
        var aaFill = isStop ? "var(--bad-soft)" : fillCol;
        var aaStrk = isStop ? "var(--bad)" : strkCol;
        if (c > 0 && !(k === "del3" && c === 3)) {
          s += '<line x1="' + (cx - 10) + '" y1="131" x2="' + cx + '" y2="131" stroke="var(--ink)" stroke-width="2.5"/>';
        } else if (k === "del3" && c === 3) {
          s += '<line x1="' + (cx - 96) + '" y1="131" x2="' + cx + '" y2="131" stroke="var(--warn)" stroke-width="2.5" stroke-dasharray="4 3"/>';
        }
        s += '<rect x="' + cx + '" y="116" width="76" height="30" rx="' + (isStop ? "4" : "15") + '" fill="' + aaFill + '" stroke="' + aaStrk + '" stroke-width="2"/>';
        s += '<text x="' + (cx + 38) + '" y="136" text-anchor="middle" font-size="14" font-weight="800">' + effObj.aa + '</text>';
      }

      /* Protein status banner */
      var statTxt = t(T.statFunc), statCls = "mc-good", statBg = "var(--good-soft)", statBrd = "var(--good)";
      if (k === "missense") { statTxt = t(T.statAlt); statCls = "mc-warn"; statBg = "var(--warn-soft)"; statBrd = "var(--warn)"; }
      else if (k === "nonsense") { statTxt = t(T.statTrunc); statCls = "mc-bad"; statBg = "var(--bad-soft)"; statBrd = "var(--bad)"; }
      else if (k === "ins1" || k === "del1") { statTxt = t(T.statFrame); statCls = "mc-bad"; statBg = "var(--bad-soft)"; statBrd = "var(--bad)"; }
      else if (k === "del3") { statTxt = t(T.statInFrame); statCls = "mc-warn"; statBg = "var(--warn-soft)"; statBrd = "var(--warn)"; }

      s += '<rect x="16" y="158" width="428" height="28" rx="4" fill="' + statBg + '" stroke="' + statBrd + '" stroke-width="1.5"/>';
      s += '<text x="230" y="177" text-anchor="middle" font-size="14" font-weight="800" class="' + statCls + '">' + esc(statTxt) + '</text>';

      /* Bottom Panel: Somatic vs Germ cell consequence (D1.3.6) */
      var isGerm = state.cellType === "germ";
      s += '<rect x="16" y="198" width="428" height="86" rx="5" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.3"/>';
      s += '<text x="230" y="219" text-anchor="middle" font-size="14" font-weight="800" class="' + (isGerm ? "mc-bad" : "mc-acc") + '">' + esc(t(isGerm ? T.germTitle : T.somTitle)) + '</text>';

      if (!isGerm) {
        /* Somatic tissue grid: only 2 mutated cells in patch */
        for (var ci = 0; ci < 6; ci++) {
          var cx2 = 72 + ci * 62;
          var mutC = ci === 2 || ci === 3;
          s += '<circle cx="' + cx2 + '" cy="245" r="14" fill="' + (mutC ? "var(--warn-soft)" : "var(--surface)") + '" stroke="' + (mutC ? "var(--warn)" : "var(--line-strong)") + '" stroke-width="2"/>';
          s += '<circle cx="' + cx2 + '" cy="245" r="4.5" fill="' + (mutC ? "var(--warn)" : "var(--muted)") + '"/>';
        }
        s += '<text x="230" y="276" text-anchor="middle" font-size="13" font-weight="600" class="mc-muted">' + esc(t(T.somSub)) + '</text>';
      } else {
        /* Germ cell -> Fertilisation -> ALL offspring cells carry mutation */
        s += '<circle cx="64" cy="244" r="14" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2"/>';
        s += '<circle cx="64" cy="244" r="4.5" fill="var(--bad)"/>';
        s += '<text x="95" y="249" font-size="15" font-weight="800">→</text>';
        for (var oi = 0; oi < 5; oi++) {
          var ox = 138 + oi * 62;
          s += '<circle cx="' + ox + '" cy="244" r="14" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2"/>';
          s += '<circle cx="' + ox + '" cy="244" r="4.5" fill="var(--bad)"/>';
        }
        s += '<text x="230" y="276" text-anchor="middle" font-size="13" font-weight="600" class="mc-muted">' + esc(t(T.germSub)) + '</text>';
      }

      s += "</svg>";
      svg0Host.innerHTML = s;

      /* Explanation card */
      var cardCls = "mc-card";
      var msgHtml = "";
      if (k === "normal") { msgHtml = t(T.msgNormal); cardCls += " mc-card--good"; }
      else if (k === "silent") { msgHtml = t(T.msgSilent); cardCls += " mc-card--good"; }
      else if (k === "missense") { msgHtml = t(T.msgMissense).replace("{aa}", res.codon3Aa); cardCls += " mc-card--warn"; }
      else if (k === "nonsense") { msgHtml = t(T.msgNonsense); cardCls += " mc-card--bad"; }
      else if (k === "ins1") { msgHtml = t(T.msgIns1); cardCls += " mc-card--bad"; }
      else if (k === "del1") { msgHtml = t(T.msgDel1); cardCls += " mc-card--bad"; }
      else if (k === "del3") { msgHtml = t(T.msgDel3); cardCls += " mc-card--warn"; }

      msg0.className = cardCls;
      msg0.innerHTML = "<p>" + msgHtml + "</p>";
    }

    /* ==================== TAB 1 (AHL) RENDERER ==================== */
    function renderCrisprSvg() {
      var W = 460, H = 296;
      var st = state.crisprStep; // 0, 1, 2
      var isKo = state.crisprOutcome === "knockout";
      var mis = state.mismatches; // 0, 2, 4

      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.crAria)) + '">';

      /* Cas9 protein envelope */
      s += '<rect x="78" y="34" width="304" height="148" rx="34" fill="var(--theme-d-soft)" stroke="var(--theme-d)" stroke-width="2.2" opacity="0.88"/>';
      s += '<text x="230" y="54" text-anchor="middle" font-size="14.5" font-weight="800">' + esc(t(T.cas9Lbl)) + '</text>';

      /* Synthetic 20-nt guide RNA */
      s += '<rect x="106" y="64" width="248" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>';
      s += '<text x="230" y="82" text-anchor="middle" font-size="13.5" font-weight="800" class="mc-acc">' + esc(t(T.grnaLbl)) + ' (20 nt)</text>';

      /* Target DNA strands */
      var cutGap = st >= 1 ? 14 : 0;
      if (st < 2) {
        /* Left & right duplex segments around cut site x=290 */
        s += '<line x1="26" y1="118" x2="' + (290 - cutGap) + '" y2="118" stroke="var(--theme-a)" stroke-width="4" stroke-linecap="round"/>';
        s += '<line x1="' + (290 + cutGap) + '" y1="118" x2="434" y2="118" stroke="var(--theme-a)" stroke-width="4" stroke-linecap="round"/>';
        s += '<line x1="26" y1="146" x2="' + (290 - cutGap) + '" y2="146" stroke="var(--theme-a)" stroke-width="4" stroke-linecap="round"/>';
        s += '<line x1="' + (290 + cutGap) + '" y1="146" x2="434" y2="146" stroke="var(--theme-a)" stroke-width="4" stroke-linecap="round"/>';

        /* gRNA-DNA pairing dashes across 20-nt zone x=116..340 */
        for (var p = 0; p < 10; p++) {
          var px = 122 + p * 23;
          var isMis = (mis >= 2 && p >= 8) || (mis >= 4 && p >= 6);
          s += '<line x1="' + px + '" y1="90" x2="' + px + '" y2="116" stroke="' + (isMis ? "var(--bad)" : "var(--hbond)") + '" stroke-width="2" stroke-dasharray="' + (isMis ? "2 3" : "2.5 2") + '"/>';
          if (isMis) {
            s += '<circle cx="' + px + '" cy="103" r="4.5" fill="var(--bad)"/>';
          }
        }
      } else {
        /* Step 3: Repair outcome */
        if (isKo) {
          /* Disrupted gene with deletion/indel scar */
          s += '<line x1="26" y1="118" x2="262" y2="118" stroke="var(--theme-a)" stroke-width="4"/>';
          s += '<line x1="316" y1="118" x2="434" y2="118" stroke="var(--theme-a)" stroke-width="4"/>';
          s += '<line x1="26" y1="146" x2="262" y2="146" stroke="var(--theme-a)" stroke-width="4"/>';
          s += '<line x1="316" y1="146" x2="434" y2="146" stroke="var(--theme-a)" stroke-width="4"/>';
          s += '<rect x="262" y="109" width="54" height="46" rx="4" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2" stroke-dasharray="4 3"/>';
          s += '<text x="289" y="137" text-anchor="middle" font-size="13.5" font-weight="800" class="mc-bad">INDEL</text>';
        } else {
          /* Precision repair patch from donor template */
          s += '<line x1="26" y1="118" x2="254" y2="118" stroke="var(--theme-a)" stroke-width="4"/>';
          s += '<line x1="254" y1="118" x2="326" y2="118" stroke="var(--good)" stroke-width="5"/>';
          s += '<line x1="326" y1="118" x2="434" y2="118" stroke="var(--theme-a)" stroke-width="4"/>';
          s += '<line x1="26" y1="146" x2="254" y2="146" stroke="var(--theme-a)" stroke-width="4"/>';
          s += '<line x1="254" y1="146" x2="326" y2="146" stroke="var(--good)" stroke-width="5"/>';
          s += '<line x1="326" y1="146" x2="434" y2="146" stroke="var(--theme-a)" stroke-width="4"/>';
          s += '<text x="290" y="108" text-anchor="middle" font-size="13" font-weight="800" class="mc-good">' + esc(t(T.templateTag)) + '</text>';
        }
      }

      if (st === 1) {
        s += '<line x1="290" y1="100" x2="290" y2="164" stroke="var(--bad)" stroke-width="2.4" stroke-dasharray="4 3"/>';
        s += '<text x="290" y="174" text-anchor="middle" font-size="13.5" font-weight="800" class="mc-bad">✂ ' + esc(t(T.dsbLbl)) + '</text>';
      } else {
        s += '<text x="230" y="172" text-anchor="middle" font-size="13.5" font-weight="700">' + esc(t(T.targetDnaLbl)) + '</text>';
      }

      /* Off-target warning pill if mismatches > 0 */
      if (mis > 0) {
        s += '<rect x="134" y="190" width="192" height="24" rx="4" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.5"/>';
        s += '<text x="230" y="207" text-anchor="middle" font-size="13" font-weight="800" class="mc-bad">⚠ ' + esc(t(T.offWarnBox)) + '</text>';
      }

      /* Bottom comparison: Wild-type vs Knockout / Edited phenotype */
      s += '<rect x="16" y="222" width="208" height="60" rx="5" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.3"/>';
      s += '<circle cx="38" cy="252" r="12" fill="var(--theme-d)" stroke="var(--ink)" stroke-width="1.5"/>';
      s += '<text x="58" y="248" font-size="13" font-weight="700">' + esc(t(T.wtTitle)) + '</text>';
      s += '<text x="58" y="266" font-size="12.5" class="mc-muted">' + esc(t(T.wtSub)) + '</text>';

      var rightBg = st === 2 ? (isKo ? "var(--warn-soft)" : "var(--good-soft)") : "var(--surface-2)";
      var rightStrk = st === 2 ? (isKo ? "var(--warn)" : "var(--good)") : "var(--line-strong)";
      var rTitle = st < 2 ? t(T.wtTitle) : (isKo ? t(T.koTitle) : t(T.edTitle));
      var rSub = st < 2 ? t(T.wtSub) : (isKo ? t(T.koSub) : t(T.edSub));
      var rightDot = (st === 2 && isKo) ? "var(--surface)" : "var(--theme-d)";
      s += '<rect x="236" y="222" width="208" height="60" rx="5" fill="' + rightBg + '" stroke="' + rightStrk + '" stroke-width="1.5"/>';
      s += '<circle cx="258" cy="252" r="12" fill="' + rightDot + '" stroke="var(--ink)" stroke-width="1.5"/>';
      s += '<text x="278" y="248" font-size="13" font-weight="700">' + esc(rTitle) + '</text>';
      s += '<text x="278" y="266" font-size="12.5" class="mc-muted">' + esc(rSub) + '</text>';

      s += "</svg>";
      svg1Host.innerHTML = s;
    }

    function renderConservedSvg() {
      var W = 460, H = 296;
      var isHist = state.consRegion === "histone";
      var hyp = state.consHyp; // 1 or 2

      var rows = isHist
        ? [
            { sp: t(T.spHuman), seq: "ATG TCT GGC CGC GGT AAG" },
            { sp: t(T.spMouse), seq: "ATG TCC GGT CGC GGT AAG" },
            { sp: t(T.spYeast), seq: "ATG TCT GGT AGA GGT AAG" }
          ]
        : [
            { sp: t(T.spHuman), seq: "GTA AGT CTT GCA TGG TCA" },
            { sp: t(T.spMouse), seq: "GTA GGT CTA ACC TTG GCA" },
            { sp: t(T.spYeast), seq: "GTC ACT TAG CTA AAG TTT" }
          ];

      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.csAria)) + '">';

      /* Top Alignment Box */
      s += '<rect x="16" y="14" width="428" height="148" rx="5" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.3"/>';
      s += '<text x="230" y="34" text-anchor="middle" font-size="14" font-weight="800" class="' + (isHist ? "mc-good" : "mc-warn") + '">' + esc(t(isHist ? T.idHistone : T.idIntron)) + '</text>';

      var refSeq = rows[0].seq.replace(/\s+/g, "");
      rows.forEach(function (r, rIdx) {
        var ry = 58 + rIdx * 34;
        var clean = r.seq.replace(/\s+/g, "");
        s += '<text x="24" y="' + (ry + 14) + '" font-size="13.5" font-weight="800">' + esc(r.sp) + '</text>';
        for (var i = 0; i < clean.length; i += 3) {
          var trip = clean.slice(i, i + 3);
          var refTrip = refSeq.slice(i, i + 3);
          var diff = trip !== refTrip;
          var bx = 94 + (i / 3) * 56;
          var fillC = !diff ? "var(--good-soft)" : (isHist ? "var(--accent-soft)" : "var(--bad-soft)");
          var strkC = !diff ? "var(--good)" : (isHist ? "var(--accent)" : "var(--bad)");
          s += '<rect x="' + bx + '" y="' + (ry - 3) + '" width="50" height="24" rx="3" fill="' + fillC + '" stroke="' + strkC + '" stroke-width="1.4"/>';
          s += '<text x="' + (bx + 25) + '" y="' + (ry + 14) + '" text-anchor="middle" font-size="13.5" font-weight="800">' + trip + '</text>';
        }
      });

      /* Bottom Hypothesis Model Box */
      s += '<rect x="16" y="174" width="428" height="108" rx="5" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.3"/>';
      if (hyp === 1) {
        s += '<text x="230" y="196" text-anchor="middle" font-size="14" font-weight="800" class="mc-acc">' + esc(t(T.h1BoxTitle)) + '</text>';
        /* Wild type survives, variants crossed out */
        s += '<rect x="34" y="212" width="176" height="54" rx="4" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.6"/>';
        s += '<text x="122" y="244" text-anchor="middle" font-size="13.5" font-weight="800" class="mc-good">✓ ' + esc(t(T.h1Pass)) + '</text>';

        s += '<rect x="250" y="212" width="176" height="54" rx="4" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.6" stroke-dasharray="4 3"/>';
        s += '<text x="338" y="244" text-anchor="middle" font-size="13.5" font-weight="800" class="mc-bad">✕ ' + esc(t(T.h1Fail)) + '</text>';
      } else {
        s += '<text x="230" y="196" text-anchor="middle" font-size="14" font-weight="800" class="mc-ahl">' + esc(t(T.h2BoxTitle)) + '</text>';
        /* Track 1: Typical locus with 5 mutation sparks */
        s += '<line x1="36" y1="224" x2="210" y2="224" stroke="var(--ink-2)" stroke-width="3.5"/>';
        [54, 88, 122, 156, 190].forEach(function (mx) {
          s += '<circle cx="' + mx + '" cy="224" r="5" fill="var(--bad)"/>';
        });
        s += '<text x="123" y="254" text-anchor="middle" font-size="13" font-weight="700" class="mc-bad">' + esc(t(T.h2Norm)) + '</text>';

        /* Track 2: Conserved locus with 1 rare mutation */
        s += '<line x1="250" y1="224" x2="424" y2="224" stroke="var(--good)" stroke-width="3.5"/>';
        s += '<circle cx="337" cy="224" r="5" fill="var(--warn)"/>';
        s += '<text x="337" y="254" text-anchor="middle" font-size="13" font-weight="700" class="mc-good">' + esc(t(T.h2Slow)) + '</text>';
      }

      s += "</svg>";
      svg1Host.innerHTML = s;
    }

    function renderTab1() {
      btnM1Cr.setAttribute("aria-pressed", state.mode1 === "crispr" ? "true" : "false");
      btnM1Cs.setAttribute("aria-pressed", state.mode1 === "conserved" ? "true" : "false");
      ctlCrispr.hidden = state.mode1 !== "crispr";
      ctlCons.hidden = state.mode1 !== "conserved";

      if (state.mode1 === "crispr") {
        crStepBtns.forEach(function (b, idx) {
          b.setAttribute("aria-pressed", state.crisprStep === idx ? "true" : "false");
        });
        btnCrKo.setAttribute("aria-pressed", state.crisprOutcome === "knockout" ? "true" : "false");
        btnCrEd.setAttribute("aria-pressed", state.crisprOutcome === "edit" ? "true" : "false");
        crMisInp.value = String(state.mismatches);
        crMisOut.textContent = state.mismatches === 0 ? t(T.crRiskLow) : (state.mismatches === 2 ? t(T.crRiskMed) : t(T.crRiskHigh));
        renderCrisprSvg();
        leg1.innerHTML =
          '<li><i style="background:var(--theme-d-soft);border-color:var(--theme-d)"></i>' + esc(t(T.cas9Lbl)) + '</li>' +
          '<li><i style="background:var(--accent-soft);border-color:var(--accent)"></i>' + esc(t(T.grnaLbl)) + '</li>' +
          '<li><i style="background:var(--bad-soft);border-color:var(--bad)"></i>' + esc(t(T.dsbLbl)) + '</li>';

        if (state.crisprStep === 0) {
          msg1.className = "mc-card mc-card--ahl";
          msg1.innerHTML = "<p>" + t(T.msgCr0) + "</p>";
        } else if (state.crisprStep === 1) {
          msg1.className = "mc-card" + (state.mismatches > 0 ? " mc-card--bad" : " mc-card--warn");
          msg1.innerHTML = "<p>" + t(T.msgCr1) + "</p>";
        } else {
          msg1.className = "mc-card" + (state.crisprOutcome === "knockout" ? " mc-card--warn" : " mc-card--good");
          msg1.innerHTML = "<p>" + t(state.crisprOutcome === "knockout" ? T.msgCr2Ko : T.msgCr2Ed) + "</p>";
        }
      } else {
        btnCsHist.setAttribute("aria-pressed", state.consRegion === "histone" ? "true" : "false");
        btnCsInt.setAttribute("aria-pressed", state.consRegion === "intron" ? "true" : "false");
        btnHyp1.setAttribute("aria-pressed", state.consHyp === 1 ? "true" : "false");
        btnHyp2.setAttribute("aria-pressed", state.consHyp === 2 ? "true" : "false");
        renderConservedSvg();
        leg1.innerHTML =
          '<li><i style="background:var(--good-soft);border-color:var(--good)"></i>' + esc(t(T.legNormal)) + '</li>' +
          '<li><i style="background:var(--accent-soft);border-color:var(--accent)"></i>' + esc(t(T.legSilentDiff)) + '</li>' +
          '<li><i style="background:var(--bad-soft);border-color:var(--bad)"></i>' + esc(t(T.legDivergent)) + '</li>';

        msg1.className = "mc-card" + (state.consRegion === "histone" ? " mc-card--ahl" : " mc-card--warn");
        var csMsg = state.consRegion === "intron" ? T.msgCsIntron : (state.consHyp === 1 ? T.msgCsHistH1 : T.msgCsHistH2);
        msg1.innerHTML = "<p>" + t(csMsg) + "</p>";
      }
    }

    function setTab(nextTab) {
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

    Object.keys(mutBtns).forEach(function (key) {
      on(mutBtns[key], "click", function () {
        state.mutMode = key;
        if (key === "normal") state.customCodon3 = "GAA";
        else if (key === "silent") state.customCodon3 = "GAG";
        else if (key === "missense") state.customCodon3 = "GTA";
        else if (key === "nonsense") state.customCodon3 = "TAA";
        renderTab0();
      });
    });

    function cycleBaseAt(idx) {
      var bases = ["A", "T", "G", "C"];
      var arr = state.customCodon3.split("");
      var cur = arr[idx] || "G";
      arr[idx] = bases[(bases.indexOf(cur) + 1) % 4];
      state.customCodon3 = arr.join("");
      state.mutMode = "custom";
      renderTab0();
    }

    on(svg0Host, "click", function (e) {
      var g = e.target && e.target.closest ? e.target.closest("[data-base-idx]") : null;
      if (!g) return;
      cycleBaseAt(parseInt(g.getAttribute("data-base-idx"), 10) || 0);
    });
    on(svg0Host, "keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var g = e.target && e.target.closest ? e.target.closest("[data-base-idx]") : null;
      if (!g) return;
      e.preventDefault();
      cycleBaseAt(parseInt(g.getAttribute("data-base-idx"), 10) || 0);
    });

    on(btnSomatic, "click", function () { state.cellType = "somatic"; renderTab0(); });
    on(btnGerm, "click", function () { state.cellType = "germ"; renderTab0(); });

    on(btnM1Cr, "click", function () { state.mode1 = "crispr"; renderTab1(); });
    on(btnM1Cs, "click", function () { state.mode1 = "conserved"; renderTab1(); });

    crStepBtns.forEach(function (b, idx) {
      on(b, "click", function () { state.crisprStep = idx; renderTab1(); });
    });
    on(btnCrKo, "click", function () { state.crisprOutcome = "knockout"; state.crisprStep = 2; renderTab1(); });
    on(btnCrEd, "click", function () { state.crisprOutcome = "edit"; state.crisprStep = 2; renderTab1(); });
    on(crMisInp, "input", function () {
      state.mismatches = clamp(parseInt(crMisInp.value, 10) || 0, 0, 4);
      renderTab1();
    });

    on(btnCsHist, "click", function () { state.consRegion = "histone"; renderTab1(); });
    on(btnCsInt, "click", function () { state.consRegion = "intron"; renderTab1(); });
    on(btnHyp1, "click", function () { state.consHyp = 1; renderTab1(); });
    on(btnHyp2, "click", function () { state.consHyp = 2; renderTab1(); });

    setTab(state.tab);

    return function cleanup() {
      var arr = listeners.slice();
      listeners = [];
      for (var i = 0; i < arr.length; i++) {
        try { arr[i](); } catch (e) { /* ignore */ }
      }
    };
  }

  IB.registerWidget("mutation-crispr", {
    title: L("Mutation impact, CRISPR–Cas9 & conserved DNA", "突然変異・CRISPR–Cas9・保存配列", "突變影響、CRISPR–Cas9 與保守序列", "돌연변이 영향, CRISPR-Cas9 및 보존 서열"),
    mount: mount
  });
})();
