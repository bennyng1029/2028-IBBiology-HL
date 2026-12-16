/* Widget: dna-replication — IB Biology D1.1 DNA replication (SL & AHL).
   Tab 0 (SL — D1.1.1–D1.1.5):
     (a) Semi-conservative fork (helicase breaking H-bonds, A=T 2 H-bonds / C≡G 3 H-bonds,
         two DNA polymerases synthesising complementary strands -> 1 old + 1 new strand)
     (b) PCR thermal cycler (cycle slider 0–6 showing 2^n copies; 95 °C denaturation ->
         58 °C primer annealing -> 72 °C Taq polymerase extension)
     (c) Gel electrophoresis DNA profiling (negative DNA pulled to positive anode; shorter
         bands travel further; Crime Scene vs Suspects A/B/C and Paternity testing)
   Tab 1 (AHL — D1.1.6–D1.1.9):
     Leading vs lagging strand (5'->3' polarity: 5' phosphate added to 3' deoxyribose -OH),
     continuous leading strand (1 RNA primer) vs discontinuous Okazaki fragments (multiple
     primers), 4-enzyme stepper (DNA primase -> DNA Pol III -> DNA Pol I -> DNA ligase),
     and interactive DNA Pol III proofreading mismatch toggle (G-T mismatch -> excise -> G-C).
*/
(function () {
  "use strict";

  var L = function (en, ja, zh, ko) { return { en: en, ja: ja, zh: zh, ko: ko }; };
  var STYLE_ID = "w-dna-replication-css";

  var CSS = [
    ".w-dna-replication{color:var(--ink);font-size:.94rem;line-height:1.45;max-width:100%;overflow-x:clip}",
    ".w-dna-replication,.w-dna-replication *{box-sizing:border-box}",
    ".w-dna-replication [hidden]{display:none!important}",
    ".w-dna-replication .wl-tabs button{min-height:40px;display:inline-flex;align-items:center;gap:.35rem}",
    ".w-dna-replication .wl-stage{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:.35rem;display:grid;gap:.4rem;align-content:start}",
    ".w-dna-replication .wl-stage svg{display:block;width:100%;height:auto;max-height:var(--stage-max);touch-action:manipulation}",
    ".w-dna-replication .wl-stage svg text{fill:var(--ink);font-family:inherit}",
    ".w-dna-replication .dr-muted{fill:var(--muted)!important}",
    ".w-dna-replication .dr-ink2{fill:var(--ink-2)!important}",
    ".w-dna-replication .dr-onacc{fill:var(--on-accent)!important}",
    ".w-dna-replication .dr-good{fill:var(--good)!important}",
    ".w-dna-replication .dr-bad{fill:var(--bad)!important}",
    ".w-dna-replication .dr-warn{fill:var(--warn)!important}",
    ".w-dna-replication .dr-acc{fill:var(--accent-ink)!important}",
    ".w-dna-replication .dr-ahl{fill:var(--ahl)!important}",
    ".w-dna-replication .dr-seg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.35rem}",
    ".w-dna-replication .dr-seg2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.35rem}",
    ".w-dna-replication .dr-steps4{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.35rem}",
    ".w-dna-replication .dr-row{display:flex;flex-wrap:wrap;gap:.35rem;align-items:center}",
    ".w-dna-replication .dr-btn{font:inherit;font-size:.84rem;font-weight:700;line-height:1.2;min-height:40px;min-width:40px;padding:.35rem .6rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.3rem;text-align:center;flex:1 1 auto}",
    ".w-dna-replication .dr-btn:hover:not(:disabled){background:var(--surface-2);border-color:var(--ink)}",
    ".w-dna-replication .dr-btn[aria-pressed='true']{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-dna-replication .dr-btn--prim:not(:disabled){background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-dna-replication .dr-btn--prim:hover:not(:disabled){background:var(--accent-ink);border-color:var(--accent-ink)}",
    ".w-dna-replication .dr-btn--warn[aria-pressed='true']{background:var(--bad);border-color:var(--bad);color:var(--on-accent)}",
    ".w-dna-replication .dr-btn:disabled{opacity:.45;cursor:not-allowed}",
    ".w-dna-replication .dr-btn:focus-visible,.w-dna-replication input:focus-visible,.w-dna-replication [role='tab']:focus-visible,.w-dna-replication summary:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
    ".w-dna-replication .dr-sl{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.15rem .5rem;align-items:center;padding:.4rem .6rem;background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius)}",
    ".w-dna-replication .dr-sl label{font-size:.85rem;font-weight:700;color:var(--ink)}",
    ".w-dna-replication .dr-sl output{font-variant-numeric:tabular-nums;font-weight:800;font-size:.88rem;color:var(--accent-ink);white-space:nowrap}",
    ".w-dna-replication .dr-sl input[type='range']{grid-column:1 / -1;width:100%;min-height:40px;margin:0;accent-color:var(--accent);cursor:pointer}",
    ".w-dna-replication .dr-card{background:var(--surface-2);border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:var(--radius);padding:.5rem .68rem;font-size:.87rem;line-height:1.45}",
    ".w-dna-replication .dr-card--good{background:var(--good-soft);border-color:var(--good);border-left-color:var(--good)}",
    ".w-dna-replication .dr-card--warn{background:var(--warn-soft);border-color:var(--warn);border-left-color:var(--warn)}",
    ".w-dna-replication .dr-card--bad{background:var(--bad-soft);border-color:var(--bad);border-left-color:var(--bad)}",
    ".w-dna-replication .dr-card--ahl{background:var(--ahl-soft);border-color:var(--ahl);border-left-color:var(--ahl)}",
    ".w-dna-replication .dr-card p{margin:0}",
    ".w-dna-replication .dr-card p+p{margin-top:.28rem}",
    ".w-dna-replication .dr-kpi-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.35rem}",
    ".w-dna-replication .dr-kpi{padding:.35rem .55rem;background:var(--surface);border:1px solid var(--line-strong);border-radius:var(--radius);display:grid;gap:.1rem}",
    ".w-dna-replication .dr-kpi span{font-size:.74rem;color:var(--muted);font-weight:700}",
    ".w-dna-replication .dr-kpi b{font-size:.94rem;font-variant-numeric:tabular-nums;color:var(--ink)}",
    ".w-dna-replication details{border:1px solid var(--line);border-radius:var(--radius);background:var(--surface);font-size:.86rem}",
    ".w-dna-replication details summary{cursor:pointer;font-weight:700;min-height:40px;padding:.35rem .65rem;display:flex;align-items:center;color:var(--accent-ink)}",
    ".w-dna-replication details p{margin:0;padding:.45rem .65rem .55rem;border-top:1px solid var(--line);color:var(--ink-2);line-height:1.45}",
    ".w-dna-replication .wl-exam{font-size:.84rem;line-height:1.42}",
    ".w-dna-replication .wl-legend{font-size:.8rem}",
    "@media (max-width:440px){.w-dna-replication .dr-seg{grid-template-columns:1fr}.w-dna-replication .dr-btn{font-size:.8rem;padding:.3rem .45rem}}",
    "@media (prefers-reduced-motion:reduce){.w-dna-replication *{transition:none!important;animation:none!important}}"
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
  function fmt(s, vars) {
    return String(s).replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] != null ? vars[k] : m; });
  }
  function mk(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* ==================== LOCALISED COPY ==================== */
  var T = {
    tabsAria: L("DNA replication tabs", "DNA 複製のタブ", "DNA 複製分頁", "DNA 복제 탭"),
    tab0: L("Replication, PCR & profiling", "半保存的複製・PCR・DNA型鑑定", "半保留複製、PCR 與 DNA 圖譜", "반보존적 복제 · PCR · DNA 프로파일링"),
    tab1: L("Leading/lagging & proofreading", "リーディング鎖・ラギング鎖と校正", "前導鏈、滯後鏈與校對修復", "선도/지연 가닥과 교정"),
    ahl: L("AHL", "AHL", "AHL", "AHL"),
    examLbl: L("Exam", "試験の要点", "考試重點", "시험 핵심"),
    moreLbl: L("More detail", "くわしく", "更多詳情", "자세히 보기"),

    /* Tab 0 sub-modes */
    modesAria: L("D1.1 SL sub-modes", "D1.1 SL モード選択", "D1.1 SL 模式選擇", "D1.1 SL 하위 모드"),
    modeFork: L("(a) Replication fork", "(a) 複製フォーク", "(a) 複製叉", "(a) 복제 분기점"),
    modePcr: L("(b) PCR cycler", "(b) PCR サーマルサイクラー", "(b) PCR 熱循環儀", "(b) PCR 열순환기"),
    modeGel: L("(c) Gel electrophoresis", "(c) ゲル電気泳動", "(c) 凝膠電泳", "(c) 겔 전기 영동"),

    /* Play / Step / Reset */
    play: L("Play", "再生", "播放", "재생"),
    pause: L("Pause", "一時停止", "暫停", "일시 정지"),
    step: L("Step", "ステップ", "逐步", "단계"),
    reset: L("Reset", "リセット", "重設", "초기화"),

    /* Mode 0a: Semi-conservative fork */
    forkAria: L("Semi-conservative DNA replication fork showing helicase and two DNA polymerases", "ヘリカーゼと2つの DNA ポリメラーゼによる半保存的 DNA 複製フォーク", "解旋酶與兩個 DNA 聚合酶進行半保留 DNA 複製叉的圖解", "헬리케이스와 두 개의 DNA 중합 효소가 작동하는 반보존적 DNA 복제 분기점"),
    forkTitle: L("Semi-conservative DNA replication", "半保存的複製 (semi-conservative replication)", "半保留複製 (semi-conservative replication)", "반보존적 복제(semi-conservative replication)"),
    forkProgressLbl: L("Fork progress", "複製の進行", "複製進度", "복제 진행도"),
    parentLbl: L("Parent DNA", "親 DNA", "親代 DNA", "모 DNA"),
    helicaseLbl: L("Helicase", "ヘリカーゼ", "解旋酶", "헬리케이스"),
    polLbl: L("DNA Pol", "DNA ポリメラーゼ", "DNA 聚合酶", "DNA 중합 효소"),
    hbBreaksLbl: L("H-bonds broken", "水素結合を切断", "氫鍵斷裂", "수소 결합 끊어짐"),
    daughter1: L("Daughter 1 (1 old + 1 new)", "娘 DNA 1 (旧1本+新1本)", "子代 DNA 1 (1 舊 + 1 新)", "딸 DNA 1 (기존 1 + 새 1)"),
    daughter2: L("Daughter 2 (1 old + 1 new)", "娘 DNA 2 (旧1本+新1本)", "子代 DNA 2 (1 舊 + 1 新)", "딸 DNA 2 (기존 1 + 새 1)"),
    hbondNote: L("A=T (2 H-bonds) · C≡G (3 H-bonds)", "A=T (水素結合 2本) · C≡G (3本)", "A=T (2 氫鍵) · C≡G (3 氫鍵)", "A=T (수소 결합 2개) · C≡G (3개)"),
    legParent: L("Parent template strand", "親の鋳型鎖 (parent)", "親代模板鏈 (parent)", "모 주형 가닥(parent)"),
    legNew: L("New complementary strand", "新しい相補鎖 (new)", "新互補鏈 (new)", "새 상보적 가닥(new)"),
    legHel: L("Helicase", "ヘリカーゼ (helicase)", "解旋酶 (helicase)", "헬리케이스(helicase)"),
    legPol: L("DNA polymerase", "DNA ポリメラーゼ (DNA polymerase)", "DNA 聚合酶 (DNA polymerase)", "DNA 중합 효소(DNA polymerase)"),
    legHb: L("Hydrogen bonds", "水素結合 (H-bonds)", "氫鍵 (H-bonds)", "수소 결합(H-bonds)"),
    msgFork0: L("<strong>Before replication:</strong> the parent double helix holds two complementary strands joined by hydrogen bonds (A=T has 2, C≡G has 3) along strong covalent sugar–phosphate backbones.", "<strong>複製前：</strong>親 DNA 二重らせんは、共有結合の糖−リン酸骨格の内側で相補的塩基対が水素結合（A=T は2本、C≡G は3本）により結ばれています。", "<strong>複製前：</strong>親代雙螺旋由共價糖−磷酸骨架支撐，兩條互補鏈之間以氫鍵相連（A=T 兩個、C≡G 三個）。", "<strong>복제 전:</strong> 모 DNA 이중 나선은 단단한 공유 결합 당-인산 골격 안쪽에서 상보적 염기쌍이 수소 결합(A=T 2개, C≡G 3개)으로 이어져 있다."),
    msgForkMid: L("<strong>Unwinding &amp; pairing:</strong> <strong>helicase</strong> breaks hydrogen bonds at the fork. Two separate <strong>DNA polymerases</strong> add free nucleotides (A–T, C–G) and link them covalently along both templates.", "<strong>開裂と塩基対合：</strong><strong>ヘリカーゼ (helicase)</strong> が複製フォークで水素結合を切ります。2つの <strong>DNA ポリメラーゼ (DNA polymerase)</strong> が遊離ヌクレオチドを A–T・C–G で対合させ、共有結合で鎖を伸ばします。", "<strong>解旋與配對：</strong><strong>解旋酶 (helicase)</strong> 在複製叉處切斷氫鍵；兩個獨立的 <strong>DNA 聚合酶 (DNA polymerase)</strong> 按 A–T、C–G 原則把游離核苷酸以共價鍵連成新鏈。", "<strong>풀림과 염기 쌍 형성:</strong> <strong>헬리케이스(helicase)</strong>가 복제 분기점에서 수소 결합을 끊는다. 두 개의 <strong>DNA 중합 효소(DNA polymerase)</strong>가 주형 가닥을 따라 유리 뉴클레오타이드(A–T, C–G)를 공유 결합으로 잇는다."),
    msgForkDone: L("<strong>Semi-conservative result:</strong> two identical DNA double helices form. Each keeps <strong>1 original parent strand + 1 newly synthesised strand</strong>, preserving exact genetic sequence.", "<strong>半保存的複製 (semi-conservative replication) の完了：</strong>塩基配列が完全に同じ2本の娘 DNA が生じます。各らせんは<strong>元の親鎖1本＋新しい鎖1本</strong>からなります。", "<strong>半保留複製完成：</strong>形成兩個鹼基序列完全相同的子代 DNA 雙螺旋，每個都保留<strong>1 條親代舊鏈 + 1 條新合成鏈</strong>。", "<strong>반보존적 복제 완료:</strong> 염기 서열이 똑같은 두 개의 딸 DNA 이중 나선이 만들어졌다. 각 나선은 <strong>원래 모 가닥 1개 + 새로 합성된 가닥 1개</strong>로 이루어진다."),
    detFork: L("DNA replication occurs before mitosis and meiosis (S phase) so new cells inherit identical DNA. Hydrogen bonds allow strands to separate reversibly, while covalent sugar–phosphate condensation builds stable daughter backbones.", "DNA 複製は体細胞分裂や減数分裂の前（S 期）に起こり、同じ遺伝情報を伝えます。水素結合がほどけ、糖−リン酸骨格の共有結合が脱水縮合で形成されます。", "DNA 複製發生在有絲分裂和減數分裂前（S 期），確保子細胞獲得相同 DNA。氫鍵可逆地斷開讓兩鏈分離，共價糖−磷酸縮合則建成穩定骨架。", "DNA 복제는 체세포 분열과 감수 분열 전(S기)에 일어나 동일한 DNA가 전달되도록 한다. 수소 결합이 끊어지며 가닥이 분리되고, 공유 결합 당-인산 축합으로 새 골격이 형성된다."),
    examFork: L("Helicase breaks hydrogen bonds; two DNA polymerases build complementary strands (A–T, C–G) by covalent condensation, giving semi-conservative daughter helices (1 old + 1 new strand).", "ヘリカーゼが水素結合を切り、2つの DNA ポリメラーゼが相補鎖 (A–T, C–G) を共有結合で合成するため、各娘 DNA は親鎖1本と新鎖1本をもつ半保存的複製となる。", "解旋酶切斷氫鍵；兩個 DNA 聚合酶以共價縮合合成互補鏈（A–T、C–G），產生各含 1 舊鏈及 1 新鏈的半保留子代 DNA。", "헬리케이스가 수소 결합을 끊고 두 DNA 중합 효소가 공유 축합으로 상보적 가닥(A–T, C–G)을 합성하여 각 딸 DNA는 기존 가닥 1개 + 새 가닥 1개인 반보존적 복제가 된다."),

    /* Mode 0b: PCR */
    pcrAria: L("PCR thermal cycler diagram showing 95, 58 and 72 degrees Celsius stages and 2 to the n copies", "95 °C・58 °C・72 °C の PCR 温度サイクルと 2^n 倍増幅の図", "顯示 95 °C、58 °C、72 °C 步驟及 2^n 複本擴增的 PCR 熱循環圖", "95 °C, 58 °C, 72 °C 단계와 2^n 복제본 증폭을 보여 주는 PCR 열순환기 그림"),
    pcrCycleLbl: L("PCR cycles completed (n)", "完了サイクル数 (n)", "完成的 PCR 循環數 (n)", "완료된 PCR 주기 수 (n)"),
    pcrStage0: L("95 °C Denature", "95 °C 熱変性", "95 °C 變性", "95 °C 변성"),
    pcrStage1: L("58 °C Anneal", "58 °C アニーリング", "58 °C 退火結合", "58 °C 프라이머 결합"),
    pcrStage2: L("72 °C Taq extend", "72 °C Taq 伸長", "72 °C Taq 延伸", "72 °C Taq 신장"),
    pcrCopiesK: L("DNA copies (2ⁿ)", "DNA コピー数 (2ⁿ)", "DNA 複本數 (2ⁿ)", "DNA 복제본 수 (2ⁿ)"),
    pcrTempK: L("Thermal stage", "現在の温度段階", "當前溫度階段", "현재 온도 단계"),
    pcrTempCurve: L("Temperature profile", "温度プロファイル", "溫度曲線", "온도 변화 그래프"),
    pcrPoolTitle: L("Amplicon copies: 2ⁿ = {c}", "増幅コピー数：2ⁿ = {c}", "擴增複本：2ⁿ = {c}", "증폭된 복제본: 2ⁿ = {c}"),
    pcrPrimerLbl: L("Primer", "プライマー", "引物", "프라이머"),
    pcrTaqLbl: L("Taq pol", "Taq ポリメラーゼ", "Taq 聚合酶", "Taq 중합 효소"),
    pcrSepLbl: L("H-bonds broken", "水素結合切断", "氫鍵斷裂", "수소 결합 끊어짐"),
    legPrimer: L("DNA primer", "DNA プライマー (primer)", "DNA 引物 (primer)", "DNA 프라이머(primer)"),
    legTaq: L("Taq polymerase (heat-stable)", "耐熱性 Taq ポリメラーゼ", "耐熱 Taq 聚合酶", "내열성 Taq 중합 효소"),
    msgPcr0: L("<strong>1. Denaturation (~95 °C):</strong> high heat breaks hydrogen bonds between DNA base pairs, separating the target double helix into two single template strands.", "<strong>1. 熱変性 (~95 °C)：</strong>高温により塩基対間の水素結合が切れ、2本鎖 DNA が1本鎖の鋳型に分かれます。", "<strong>1. 變性 (~95 °C)：</strong>高溫破壞鹼基對之間的氫鍵，將目標雙鏈 DNA 分離為兩條單鏈模板。", "<strong>1. 변성(~95 °C):</strong> 고온이 염기쌍 사이의 수소 결합을 끊어 표적 이중 가닥 DNA를 두 개의 단일 주형 가닥으로 분리한다."),
    msgPcr1: L("<strong>2. Primer annealing (~58 °C):</strong> cooling allows short synthetic DNA primers to bind by complementary base pairing to the target region boundaries.", "<strong>2. アニーリング (~58 °C)：</strong>冷却すると、短い合成 DNA プライマー (primer) が相補的塩基対合によって標的領域の端に結合します。", "<strong>2. 引物退火結合 (~58 °C)：</strong>降溫使短合成 DNA 引物 (primer) 透過互補鹼基配對結合至目標區域兩端。", "<strong>2. 프라이머 결합(~58 °C):</strong> 온도를 낮추면 짧은 합성 DNA 프라이머(primer)가 상보적 염기 쌍 형성으로 표적 부위 양끝에 결합한다."),
    msgPcr2: L("<strong>3. Extension (~72 °C):</strong> heat-stable <em>Taq</em> polymerase (from hot-spring <em>Thermus aquaticus</em>) extends new DNA strands from primers, doubling copies each cycle (2<sup>{n}</sup> = {c}).", "<strong>3. 伸長 (~72 °C)：</strong>耐熱性の <em>Taq</em> ポリメラーゼ (<em>Taq</em> polymerase) がプライマーから新鎖を合成し、1サイクルごとに DNA が倍増します (2<sup>{n}</sup> = {c})。", "<strong>3. 延伸 (~72 °C)：</strong>耐熱 <em>Taq</em> 聚合酶 (<em>Taq</em> polymerase) 從引物起合成新鏈，每個循環令複本數翻倍 (2<sup>{n}</sup> = {c})。", "<strong>3. 신장(~72 °C):</strong> 내열성 <em>Taq</em> 중합 효소(<em>Taq</em> polymerase)가 프라이머에서 새 DNA 가닥을 합성하여 매 주기마다 복제본이 2배로 증가한다(2<sup>{n}</sup> = {c})."),
    detPcr: L("Taq polymerase comes from Thermus aquaticus living in hot springs, so it does not denature at 95 °C during repeated cycles. After 30 cycles, a single DNA molecule amplifies to 2³⁰ (>1 billion) copies for medical diagnostics, forensics, or ancient DNA.", "Taq ポリメラーゼは温泉細菌 Thermus aquaticus 由来のため 95 °C でも変性しません。30サイクルで 2³⁰（10億以上）コピーに増幅でき、医療検査・科学捜査・古代 DNA 解析に使われます。", "Taq 聚合酶來自溫泉細菌水生棲熱菌 (Thermus aquaticus)，在 95 °C 下不會變性。經過 30 個循環可擴增至 2³⁰（逾十億）份，用於醫療檢測、法醫或古 DNA 分析。", "Taq 중합 효소는 온천 세균(Thermus aquaticus)에서 얻어 95 °C에서도 변성되지 않는다. 30주기를 거치면 2³⁰(10억 이상)개로 증폭되어 의학 진단, 법의학, 고대 DNA 연구에 쓰인다."),
    examPcr: L("PCR cycles 95 °C denaturation → 55–65 °C primer annealing → 72 °C extension with heat-stable Taq polymerase, giving exponential 2ⁿ amplification.", "PCR は 95 °C 熱変性 → 55–65 °C プライマー結合 → 72 °C 耐熱性 Taq ポリメラーゼによる伸長を繰り返し、2ⁿ で指数的に増幅する。", "PCR 循環為 95 °C 變性 → 55–65 °C 引物結合 → 72 °C 耐熱 Taq 聚合酶延伸，達致 2ⁿ 指數級擴增。", "PCR은 95 °C 변성 → 55–65 °C 프라이머 결합 → 72 °C 내열성 Taq 중합 효소 신장을 반복해 2ⁿ으로 지수 증폭시킨다."),

    /* Mode 0c: Gel Electrophoresis */
    gelAria: L("Gel electrophoresis DNA profiling lanes comparing fragment sizes", "ゲル電気泳動による DNA プロファイリングのバンド比較図", "比較凝膠電泳 DNA 條帶圖譜的圖解", "DNA 절편 크기를 비교하는 겔 전기 영동 DNA 프로파일링 그림"),
    scenForensic: L("Forensic (Crime scene)", "科学捜査（犯行現場）", "法醫鑑定（罪案現場）", "법의학(범죄 현장)"),
    scenPaternity: L("Paternity testing", "親子鑑定", "親子鑑定", "친자 확인"),
    runGel: L("Run electrophoresis", "電気泳動を開始", "進行電泳", "전기 영동 실행"),
    gelReset: L("Load wells", "ウェルに戻す", "重置於樣本槽", "홈으로 초기화"),
    cathodeLbl: L("− Cathode (Wells)", "− 陰極（ウェル）", "− 負極（樣本槽）", "− 음극(샘플 홈)"),
    anodeLbl: L("+ Anode", "+ 陽極", "+ 正極", "+ 양극"),
    sizeDir: L("Shorter DNA moves further →", "短い DNA ほど遠くへ移動 →", "較短 DNA 移動較遠 →", "짧은 DNA가 더 멀리 이동 →"),
    laneLadder: L("Ladder", "マーカー", "標準梯", "크기 표준"),
    laneCrime: L("Crime", "現場", "現場", "현장"),
    laneSuspA: L("Susp. A", "容疑者A", "疑犯A", "용의자A"),
    laneSuspB: L("Susp. B", "容疑者B", "疑犯B", "용의자B"),
    laneSuspC: L("Susp. C", "容疑者C", "疑犯C", "용의자C"),
    laneMother: L("Mother", "母", "母親", "어머니"),
    laneChild: L("Child", "子", "孩子", "자녀"),
    laneFather1: L("Father 1", "男性1", "疑父1", "남성1"),
    laneFather2: L("Father 2", "男性2", "疑父2", "남성2"),
    legNegDna: L("DNA band (negatively charged)", "DNA バンド（負電荷）", "DNA 條帶（帶負電）", "DNA 띠(음전하)"),
    legMatch: L("Exact profile match", "一致するバンド", "吻合條帶", "일치하는 띠"),
    msgGelWait: L("<strong>Loaded at wells (− cathode):</strong> DNA has negatively charged phosphate groups, so when current is switched on, fragments migrate toward the positive anode (+). Click <strong>Run electrophoresis</strong>.", "<strong>ウェル（陰極 −）に注入：</strong>DNA はリン酸基により負に帯電しているため、電流を流すと陽極（+）へ向かって移動します。<strong>「電気泳動を開始」</strong>を押しましょう。", "<strong>樣本已注入負極 (−) 樣本槽：</strong>DNA 骨架的磷酸基帶負電，通電後會向正極 (+) 移動。請點按<strong>「進行電泳」</strong>。", "<strong>음극(−) 홈에 시료 주입:</strong> DNA의 인산기가 음전하를 띠므로 전류를 흘리면 양극(+) 쪽으로 이동한다. <strong>전기 영동 실행</strong>을 누르시오."),
    msgGelForensic: L("<strong>Forensic match — Suspect B:</strong> shorter fragments travel faster through the gel pores toward the (+) anode. Suspect B shares <strong>every band</strong> with the Crime Scene sample (Suspects A and C do not match).", "<strong>犯行現場と一致 — 容疑者 B：</strong>短い断片ほどゲルを通って陽極 (+) 側へ速く移動します。現場サンプルの<strong>すべてのバンド</strong>と一致するのは容疑者 B だけです。", "<strong>罪案現場吻合 — 疑犯 B：</strong>較短片段穿過凝膠孔隙向正極 (+) 移動得更快。疑犯 B 與罪案現場樣本的<strong>所有條帶完全吻合</strong>（疑犯 A 和 C 不吻合）。", "<strong>범죄 현장 일치 — 용의자 B:</strong> 짧은 절편일수록 겔 구멍을 빠르게 통과해 양극(+) 쪽으로 더 멀리 이동한다. 용의자 B만 범죄 현장 시료의 <strong>모든 띠</strong>와 일치한다."),
    msgGelPaternity: L("<strong>Paternity match — Father 2:</strong> half of the Child's bands come from the Mother, and every remaining paternal band (highlighted) matches <strong>Father 2</strong> (Father 1 lacks those bands).", "<strong>生物学的父と一致 — 男性 2：</strong>子のバンドの半分は母に由来し、残りの父親由来のバンド（強調表示）はすべて<strong>男性 2</strong> と一致します（男性 1 には見られません）。", "<strong>親緣吻合 — 疑父 2：</strong>孩子的條帶一半來自母親，而其餘所有非母源條帶（高亮）均與<strong>疑父 2</strong> 吻合（疑父 1 缺少這些條帶）。", "<strong>친부 일치 — 남성 2:</strong> 자녀의 띠 중 절반은 어머니에게서 왔고, 나머지 부계 띠(강조 표시)는 모두 <strong>남성 2</strong>와 일치한다(남성 1에는 해당 띠가 없음)."),
    detGel: L("DNA profiles amplify variable tandem repeat regions by PCR from tiny biological traces (blood, saliva, hair follicles, semen), then separate fragments by size on an agarose gel. Contamination controls and repeat loci prevent false matches.", "DNA プロファイリングでは血液・唾液・毛根などの微量試料から縦列反復配列を PCR で増幅し、電気泳動で長さ別に分離します。コンタミネーション対策が信頼性を保ちます。", "DNA 圖譜分析可從微量血跡、唾液或毛囊樣本以 PCR 擴增串聯重複區域，再經凝膠電泳按長度分離。嚴格的防污染控制確保證據可靠。", "DNA 프로파일링은 혈액, 침, 모근 등 미량 시료에서 연쇄 반복 구간을 PCR로 증폭한 뒤 전기 영동으로 크기별로 분리한다. 오염 통제가 신뢰성을 보장한다."),
    examGel: L("Negatively charged DNA migrates toward the (+) anode; shorter fragments travel further. Every crime-scene band must match a suspect, and non-maternal child bands must come from the biological father.", "負に帯電した DNA は陽極 (+) へ移動し、短い断片ほど遠くへ進む。科学捜査では全バンド一致が必要で、親子鑑定では母にない子のバンドが実父と一致する。", "帶負電的 DNA 向正極 (+) 移動，較短片段走得更遠。法醫鑑定須全數條帶吻合；親子鑑定中孩子非來自母親的條帶必須來自生父。", "음전하를 띤 DNA는 양극(+)으로 이동하며 짧은 절편이 더 멀리 간다. 범죄 감식은 모든 띠가 일치해야 하고, 친자 확인은 어머니에게 없는 자녀의 띠가 친부와 일치해야 한다."),

    /* Tab 1: AHL Leading / Lagging & Proofreading */
    forkAhlAria: L("Leading and lagging strand DNA replication fork with RNA primers, Okazaki fragments, enzymes and proofreading", "リーディング鎖・ラギング鎖・RNAプライマー・岡崎フラグメント・酵素群と校正の図", "前導鏈、滯後鏈、RNA 引物、岡崎片段、複製酶及校對修復圖解", "선도 가닥, 지연 가닥, RNA 프라이머, 오카자키 절편, 복제 효소 및 교정 그림"),
    enzStepLbl: L("Enzyme stepper (D1.1.8)", "酵素ステップ (D1.1.8)", "酶步驟 (D1.1.8)", "효소 단계 (D1.1.8)"),
    enz1: L("1. DNA primase", "1. DNA プライマーゼ", "1. DNA 引物酶", "1. DNA 프라이메이스"),
    enz2: L("2. DNA Pol III", "2. DNA Pol III", "2. DNA 聚合酶 III", "2. DNA 중합 효소 III"),
    enz3: L("3. DNA Pol I", "3. DNA Pol I", "3. DNA 聚合酶 I", "3. DNA 중합 효소 I"),
    enz4: L("4. DNA ligase", "4. DNA リガーゼ", "4. DNA 連接酶", "4. DNA 연결 효소"),
    proofLbl: L("Proofreading (D1.1.9)", "校正機能 (D1.1.9)", "校對功能 (D1.1.9)", "교정 기능 (D1.1.9)"),
    proofInject: L("Simulate G–T mismatch", "G–T ミスマッチ発生", "模擬 G–T 錯配", "G–T 불일치 발생"),
    proofFix: L("Pol III excise & replace (G≡C)", "Pol III が除去・修復 (G≡C)", "Pol III 切除並替換 (G≡C)", "Pol III 제거 및 교체 (G≡C)"),
    proofReset: L("Normal pairing", "正常対合に戻す", "恢復正常配對", "정상 쌍으로 복귀"),
    leadLbl: L("Leading strand (continuous →)", "リーディング鎖（連続合成 →）", "前導鏈（連續合成 →）", "선도 가닥(연속 합성 →)"),
    lagLbl: L("Lagging strand (Okazaki ←)", "ラギング鎖（岡崎断片 ←）", "滯後鏈（岡崎片段 ←）", "지연 가닥(오카자키 ←)"),
    forkMoveLbl: L("Fork →", "フォーク進行 →", "複製叉方向 →", "분기점 진행 →"),
    primerTag: L("RNA primer", "RNA プライマー", "RNA 引物", "RNA 프라이머"),
    okazakiTag: L("Okazaki fragments", "岡崎フラグメント", "岡崎片段", "오카자키 절편"),
    nickTag: L("Backbone nick", "骨格の切れ目", "骨架缺口", "골격 틈"),
    sealedTag: L("Phosphodiester sealed", "ホスホジエステル結合修復", "磷酸二酯鍵封口", "인산다이에스터 결합 연결"),
    insetChemTitle: L("5′→3′ bond: 5′-P joins 3′-OH", "5′→3′ 方向: 5′-P が 3′-OH に結合", "5′→3′ 方向：5′-P 接至 3′-OH", "5′→3′ 방향: 5′-P가 3′-OH에 결합"),
    insetProofTitle: L("Pol III exonuclease proofreading", "DNA Pol III のエキソヌクレアーゼ校正", "DNA Pol III 核酸外切酶校對", "DNA Pol III 엑소뉴클레아제 교정"),
    mismatchTag: L("G–T mismatch!", "G–T ミスマッチ!", "G–T 錯配！", "G–T 불일치!"),
    excisedTag: L("T excised → C added", "T を除去 → C 挿入", "切除 T → 插入 C", "T 제거 → C 삽입"),
    legLead: L("Leading / DNA Pol III", "DNA (5′→3′ 合成)", "DNA（5′→3′ 合成）", "DNA (5′→3′ 합성)"),
    legPrimerRna: L("RNA primer (primase)", "RNA プライマー (primase)", "RNA 引物 (primase)", "RNA 프라이머(primase)"),
    legPolI: L("DNA Pol I replacement", "DNA Pol I による置換", "DNA Pol I 替換段", "DNA Pol I 교체 구간"),
    legLigase: L("DNA ligase / H-bond", "DNA リガーゼ / 結合", "DNA 連接酶 / 封口", "DNA 연결 효소 / 봉합"),
    legErr: L("Mismatch (G–T)", "ミスマッチ (G–T)", "錯配 (G–T)", "염기 불일치 (G–T)"),
    msgEnz0: L("<strong>1. DNA primase:</strong> enzymes can only extend an existing 3′ –OH. Primase synthesises short <strong>RNA primers</strong> — <strong>1 primer</strong> on the leading strand, and <strong>a new primer for each Okazaki fragment</strong> on the lagging strand.", "<strong>1. DNA プライマーゼ (DNA primase)：</strong>DNA ポリメラーゼは既存の 3′ –OH にしか結合できません。プライマーゼは短い <strong>RNA プライマー</strong>を合成します（リーディング鎖に1つ、ラギング鎖の各岡崎フラグメントごとに1つ）。", "<strong>1. DNA 引物酶 (DNA primase)：</strong>聚合酶只能在現有 3′ –OH 端延伸，因此引物酶先合成短 <strong>RNA 引物</strong>——前導鏈僅需 1 個，滯後鏈每個岡崎片段都需要 1 個。", "<strong>1. DNA 프라이메이스(DNA primase):</strong> 중합 효소는 기존의 3′ –OH 끝에만 붙일 수 있어, 프라이메이스가 짧은 <strong>RNA 프라이머</strong>를 만든다(선도 가닥에 1개, 지연 가닥의 각 오카자키 절편마다 1개)."),
    msgEnz1: L("<strong>2. DNA polymerase III:</strong> links the <strong>5′ phosphate</strong> of free dNTPs to the <strong>3′ –OH</strong> of deoxyribose (always <strong>5′ → 3′</strong>). Leading strand grows <strong>continuously towards</strong> the fork; lagging strand grows <strong>discontinuously away</strong> from it as <strong>Okazaki fragments</strong>.", "<strong>2. DNA ポリメラーゼ III (DNA Pol III)：</strong>遊離ヌクレオチドの <strong>5′ リン酸</strong>を伸長鎖のデオキシリボース上の <strong>3′ –OH</strong> に付加し（常に <strong>5′ → 3′</strong>）、リーディング鎖は複製フォーク向きに<strong>連続合成</strong>、ラギング鎖は逆向きに<strong>岡崎フラグメント</strong>として<strong>不連続合成</strong>します。", "<strong>2. DNA 聚合酶 III (DNA Pol III)：</strong>把游離核苷酸的 <strong>5′ 磷酸</strong>接上正在延長鏈脫氧核糖的 <strong>3′ –OH</strong>（只沿 <strong>5′ → 3′</strong> 方向）。前導鏈朝複製叉<strong>連續合成</strong>；滯後鏈背離複製叉<strong>不連續</strong>形成<strong>岡崎片段</strong>。", "<strong>2. DNA 중합 효소 III (DNA Pol III):</strong> 새 뉴클레오타이드의 <strong>5′ 인산</strong>을 사슬 디옥시리보스의 <strong>3′ –OH</strong>에 붙여 항상 <strong>5′ → 3′</strong> 방향으로 합성한다. 선도 가닥은 분기점 쪽으로 <strong>연속</strong>, 지연 가닥은 반대쪽으로 <strong>오카자키 절편</strong>으로 <strong>불연속</strong> 합성된다."),
    msgEnz2: L("<strong>3. DNA polymerase I:</strong> moves along the strands to <strong>remove the RNA primers</strong> and replace those nucleotides with matching <strong>DNA nucleotides</strong> (synthesising 5′ → 3′), leaving a small nick between fragments.", "<strong>3. DNA ポリメラーゼ I (DNA Pol I)：</strong><strong>RNA プライマーを除去</strong>し、相補的な <strong>DNA ヌクレオチド</strong>に置き換えます（5′ → 3′）。断片どうしの糖−リン酸骨格にはまだ切れ目（ニック）が残ります。", "<strong>3. DNA 聚合酶 I (DNA Pol I)：</strong>移除各處的 <strong>RNA 引物</strong>並以對應的 <strong>DNA 核苷酸</strong>取代（5′ → 3′ 合成），相鄰片段之間仍留有骨架缺口。", "<strong>3. DNA 중합 효소 I (DNA Pol I):</strong> <strong>RNA 프라이머를 제거</strong>하고 그 자리를 상보적 <strong>DNA 뉴클레오타이드</strong>로 대체한다(5′ → 3′). 절편 사이의 골격에는 아직 작은 틈이 남아 있다."),
    msgEnz3: L("<strong>4. DNA ligase:</strong> seals the remaining nicks in the sugar–phosphate backbone by catalysing a covalent <strong>phosphodiester bond</strong>, uniting the Okazaki fragments into a single continuous lagging strand.", "<strong>4. DNA リガーゼ (DNA ligase)：</strong>糖−リン酸骨格の切れ目に共有結合の<strong>ホスホジエステル結合 (phosphodiester bond)</strong> を形成して封鎖し、岡崎フラグメントを1本の連続したラギング鎖につなぎます。", "<strong>4. DNA 連接酶 (DNA ligase)：</strong>催化形成共價<strong>磷酸二酯鍵 (phosphodiester bond)</strong>，將糖−磷酸骨架上的缺口封合，把岡崎片段連成完整連續的滯後鏈。", "<strong>4. DNA 연결 효소(DNA ligase):</strong> 당-인산 골격의 틈을 공유 결합인 <strong>인산다이에스터 결합(phosphodiester bond)</strong>으로 봉합하여 오카자키 절편들을 하나의 연속된 지연 가닥으로 잇는다."),
    msgProofBad: L("<strong>Mismatch detected (G–T):</strong> an incorrect T was added opposite template G, distorting the helix. <strong>DNA Pol III pauses</strong> and uses its exonuclease proofreading activity to remove the wrong nucleotide.", "<strong>ミスマッチ検出 (G–T)：</strong>鋳型 G に対して誤った T が組み込まれらせんが歪みました。<strong>DNA Pol III は一時停止</strong>し、エキソヌクレアーゼ校正機能で誤った塩基を切り出します。", "<strong>偵測到錯配 (G–T)：</strong>模板 G 對面錯配了 T 令螺旋變形。<strong>DNA Pol III 暫停前進</strong>，準備利用核酸外切酶校對功能切除錯誤核苷酸。", "<strong>염기 불일치 감지(G–T):</strong> 주형 G 맞은편에 잘못된 T가 끼어들어 나선이 뒤틀렸다. <strong>DNA Pol III가 멈추고</strong> 엑소뉴클레아제 교정 기능으로 잘못된 뉴클레오타이드를 잘라낼 준비를 한다."),
    msgProofFixed: L("<strong>Proofreading repaired (G≡C):</strong> DNA Pol III excised the mismatched T, inserted the correct complementary C (3′–OH restored), and resumed 5′ → 3′ synthesis — keeping replication error rates tiny.", "<strong>校正修復完了 (G≡C)：</strong>DNA Pol III が誤った T を切り出して正しい C を挿入し、再び 5′ → 3′ 合成を続けます。これにより複製の誤り率は極めて低く保たれます。", "<strong>校對修復完成 (G≡C)：</strong>DNA Pol III 切除了錯配的 T 並補回正確互補的 C，隨後繼續 5′ → 3′ 合成，使複製錯誤率維持極低水平。", "<strong>교정 수선 완료(G≡C):</strong> DNA Pol III가 불일치한 T를 제거하고 올바른 상보적 염기 C를 넣은 뒤 5′ → 3′ 합성을 이어가 복제 오류율을 극도로 낮게 유지한다."),
    detAhl: L("Both strands are replicated simultaneously by the enzyme complex at the replication fork. Because template strands are antiparallel while DNA Pol III only builds 5′→3′, the lagging strand must loop back and synthesise discontinuously in short Okazaki fragments.", "2本の鎖は複製フォークで同時に複製されます。鋳型鎖が逆平行である一方、DNA Pol III は 5′→3′ 方向にしか合成できないため、ラギング鎖は岡崎フラグメントとして不連続に合成されます。", "兩條鏈在複製叉同步複製。由於兩條模板鏈反向平行而 DNA Pol III 只能 5′→3′ 合成，滯後鏈必須以短的岡崎片段不連續地合成。", "두 가닥은 복제 분기점에서 동시에 복제된다. 주형 가닥은 역평행이지만 DNA Pol III는 5′→3′ 방향으로만 합성하므로 지연 가닥은 짧은 오카자키 절편으로 불연속 합성된다."),
    examAhl: L("DNA Pol III adds 5′-P to 3′-OH (5′→3′ only): continuous leading strand vs Okazaki fragments on lagging strand. Primase lays RNA primers, Pol I swaps RNA→DNA, ligase seals nicks, Pol III proofreads mismatches.", "DNA Pol III は 3′-OH に 5′-P を結合（5′→3′ のみ）。リーディング鎖は連続、ラギング鎖は岡崎フラグメント。プライマーゼ→Pol III→Pol I (RNA置換)→リガーゼ (結合)、Pol III が校正も担う。", "DNA Pol III 只把 5′-P 接上 3′-OH（僅 5′→3′ 合成）：前導鏈連續，滯後鏈成岡崎片段。引物酶放引物、Pol I 換走 RNA、連接酶封口，Pol III 同時負責校對錯配。", "DNA Pol III는 5′-P를 3′-OH에만 붙여 5′→3′로 합성한다: 선도 가닥은 연속, 지연 가닥은 오카자키 절편. 프라이메이스(RNA 프라이머) → Pol III → Pol I(DNA 치환) → 연결 효소(틈 봉합) 순이며 Pol III가 교정한다.")
  };

  var SEQ_TOP = ["A", "C", "G", "T", "A", "G", "C", "T"];
  var COMP_MAP = { A: "T", T: "A", C: "G", G: "C" };
  var HB_COUNT = { A: 2, T: 2, C: 3, G: 3 };

  /* Gel electrophoresis bands (fragment sizes in bp; smaller = larger migration 0..1) */
  var GEL_DATA = {
    forensic: {
      lanes: [T.laneLadder, T.laneCrime, T.laneSuspA, T.laneSuspB, T.laneSuspC],
      matchLane: 3, // Suspect B
      matchLabel: [800, 500, 300, 150],
      bands: [
        [800, 620, 450, 300, 150], // Ladder
        [700, 480, 310, 190],      // Crime Scene
        [760, 540, 260],           // Suspect A
        [700, 480, 310, 190],      // Suspect B (match)
        [620, 480, 230, 155]       // Suspect C
      ],
      highlightSizes: [700, 480, 310, 190]
    },
    paternity: {
      lanes: [T.laneLadder, T.laneMother, T.laneChild, T.laneFather1, T.laneFather2],
      matchLane: 4, // Father 2
      bands: [
        [800, 620, 450, 300, 150], // Ladder
        [740, 500, 280],           // Mother
        [740, 580, 280, 195],      // Child (580 & 195 must come from biological father)
        [660, 440, 250],           // Alleged Father 1
        [580, 410, 195]            // Alleged Father 2 (match)
      ],
      highlightSizes: [580, 195]
    }
  };

  function bpToFraction(bp) {
    /* Log-linear migration: 800 bp -> 0.14, 150 bp -> 0.88 */
    var minL = Math.log(140), maxL = Math.log(880);
    var u = (maxL - Math.log(clamp(bp, 140, 880))) / (maxL - minL);
    return clamp(0.10 + u * 0.80, 0.08, 0.92);
  }

  function mount(el, ctx) {
    injectCss();
    if (el.classList && !el.classList.contains("w-dna-replication")) {
      el.classList.add("w-dna-replication");
    }

    var lang = (ctx && ctx.lang) || "en";
    var t = (ctx && typeof ctx.t === "function")
      ? ctx.t
      : function (o) {
        if (o == null) return "";
        if (typeof o === "string") return o;
        return o[lang] || o.en || "";
      };

    var uid = "dr" + Math.random().toString(36).slice(2, 7);
    var initialTab = (ctx && ctx.options && Number(ctx.options.tab) === 1) ? 1 : 0;
    var initialMode = (ctx && ctx.options && (ctx.options.mode === "pcr" || ctx.options.mode === "gel")) ? ctx.options.mode : "fork";

    var state = {
      tab: initialTab,
      mode0: initialMode,       // "fork" | "pcr" | "gel"
      forkP: 0.62,              // 0..1
      forkPlaying: false,
      pcrCycles: 3,             // 0..6
      pcrStage: 2,              // 0=95, 1=58, 2=72
      pcrPlaying: false,
      gelScen: "forensic",      // "forensic" | "paternity"
      gelP: 1.0,                // 0..1 (1.0 at rest so bands are readable immediately)
      gelPlaying: false,
      enzStep: 1,               // 0=primase, 1=Pol III, 2=Pol I, 3=ligase
      proofState: 0             // 0=normal, 1=mismatch G-T, 2=excised & replaced G-C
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
      state.forkPlaying = false;
      state.pcrPlaying = false;
      state.gelPlaying = false;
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
        var keepGoing = tickFn(dt);
        if (keepGoing) {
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

    /* Tab 0 sub-mode switch */
    var modeRow = mk("div", "dr-seg");
    modeRow.setAttribute("role", "group");
    modeRow.setAttribute("aria-label", t(T.modesAria));
    var btnFork = mk("button", "dr-btn", esc(t(T.modeFork)));
    btnFork.type = "button";
    var btnPcr = mk("button", "dr-btn", esc(t(T.modePcr)));
    btnPcr.type = "button";
    var btnGel = mk("button", "dr-btn", esc(t(T.modeGel)));
    btnGel.type = "button";
    modeRow.appendChild(btnFork);
    modeRow.appendChild(btnPcr);
    modeRow.appendChild(btnGel);
    panel0.appendChild(modeRow);

    /* Fork controls */
    var ctlFork = mk("div", "wl-panel");
    var forkActRow = mk("div", "dr-row");
    var btnForkPlay = mk("button", "dr-btn dr-btn--prim", esc(t(T.play)));
    btnForkPlay.type = "button";
    var btnForkStep = mk("button", "dr-btn", esc(t(T.step)));
    btnForkStep.type = "button";
    var btnForkReset = mk("button", "dr-btn", esc(t(T.reset)));
    btnForkReset.type = "button";
    forkActRow.appendChild(btnForkPlay);
    forkActRow.appendChild(btnForkStep);
    forkActRow.appendChild(btnForkReset);

    var forkSliderBox = mk("div", "dr-sl");
    var forkSlLbl = mk("label", "", esc(t(T.forkProgressLbl)));
    forkSlLbl.setAttribute("for", uid + "-fork-sl");
    var forkSlOut = mk("output", "mono", "62%");
    forkSlOut.setAttribute("for", uid + "-fork-sl");
    var forkSlInp = document.createElement("input");
    forkSlInp.type = "range";
    forkSlInp.id = uid + "-fork-sl";
    forkSlInp.min = "0";
    forkSlInp.max = "100";
    forkSlInp.step = "1";
    forkSlInp.value = "62";
    forkSliderBox.appendChild(forkSlLbl);
    forkSliderBox.appendChild(forkSlOut);
    forkSliderBox.appendChild(forkSlInp);

    ctlFork.appendChild(forkActRow);
    ctlFork.appendChild(forkSliderBox);

    /* PCR controls */
    var ctlPcr = mk("div", "wl-panel");
    var pcrSlBox = mk("div", "dr-sl");
    var pcrSlLbl = mk("label", "", esc(t(T.pcrCycleLbl)));
    pcrSlLbl.setAttribute("for", uid + "-pcr-sl");
    var pcrSlOut = mk("output", "mono", "3 → 8");
    pcrSlOut.setAttribute("for", uid + "-pcr-sl");
    var pcrSlInp = document.createElement("input");
    pcrSlInp.type = "range";
    pcrSlInp.id = uid + "-pcr-sl";
    pcrSlInp.min = "0";
    pcrSlInp.max = "6";
    pcrSlInp.step = "1";
    pcrSlInp.value = String(state.pcrCycles);
    pcrSlBox.appendChild(pcrSlLbl);
    pcrSlBox.appendChild(pcrSlOut);
    pcrSlBox.appendChild(pcrSlInp);

    var pcrStageRow = mk("div", "dr-seg");
    pcrStageRow.setAttribute("role", "group");
    var btnPcrS0 = mk("button", "dr-btn", esc(t(T.pcrStage0)));
    btnPcrS0.type = "button";
    var btnPcrS1 = mk("button", "dr-btn", esc(t(T.pcrStage1)));
    btnPcrS1.type = "button";
    var btnPcrS2 = mk("button", "dr-btn", esc(t(T.pcrStage2)));
    btnPcrS2.type = "button";
    pcrStageRow.appendChild(btnPcrS0);
    pcrStageRow.appendChild(btnPcrS1);
    pcrStageRow.appendChild(btnPcrS2);

    var pcrActRow = mk("div", "dr-row");
    var btnPcrPlay = mk("button", "dr-btn dr-btn--prim", esc(t(T.play)));
    btnPcrPlay.type = "button";
    var btnPcrStep = mk("button", "dr-btn", esc(t(T.step)));
    btnPcrStep.type = "button";
    pcrActRow.appendChild(btnPcrPlay);
    pcrActRow.appendChild(btnPcrStep);

    var pcrKpiRow = mk("div", "dr-kpi-row");
    var pcrKpiC = mk("div", "dr-kpi", "<span>" + esc(t(T.pcrCopiesK)) + "</span><b class='mono'>2³ = 8</b>");
    var pcrKpiT = mk("div", "dr-kpi", "<span>" + esc(t(T.pcrTempK)) + "</span><b>72 °C</b>");
    pcrKpiRow.appendChild(pcrKpiC);
    pcrKpiRow.appendChild(pcrKpiT);

    ctlPcr.appendChild(pcrSlBox);
    ctlPcr.appendChild(pcrStageRow);
    ctlPcr.appendChild(pcrActRow);
    ctlPcr.appendChild(pcrKpiRow);

    /* Gel controls */
    var ctlGel = mk("div", "wl-panel");
    var gelScenRow = mk("div", "dr-seg2");
    gelScenRow.setAttribute("role", "group");
    var btnGelFor = mk("button", "dr-btn", esc(t(T.scenForensic)));
    btnGelFor.type = "button";
    var btnGelPat = mk("button", "dr-btn", esc(t(T.scenPaternity)));
    btnGelPat.type = "button";
    gelScenRow.appendChild(btnGelFor);
    gelScenRow.appendChild(btnGelPat);

    var gelActRow = mk("div", "dr-row");
    var btnGelRun = mk("button", "dr-btn dr-btn--prim", esc(t(T.runGel)));
    btnGelRun.type = "button";
    var btnGelReset = mk("button", "dr-btn", esc(t(T.gelReset)));
    btnGelReset.type = "button";
    gelActRow.appendChild(btnGelRun);
    gelActRow.appendChild(btnGelReset);

    ctlGel.appendChild(gelScenRow);
    ctlGel.appendChild(gelActRow);

    var msg0 = mk("div", "dr-card");
    msg0.setAttribute("aria-live", "polite");
    var det0 = document.createElement("details");
    var det0Sum = mk("summary", "", esc(t(T.moreLbl)));
    var det0Body = mk("p", "", "");
    det0.appendChild(det0Sum);
    det0.appendChild(det0Body);
    var exam0 = mk("p", "wl-exam", "");

    panel0.appendChild(ctlFork);
    panel0.appendChild(ctlPcr);
    panel0.appendChild(ctlGel);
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
    leg1.innerHTML =
      '<li><i style="background:var(--theme-a);border-color:var(--theme-a)"></i>' + esc(t(T.legParent)) + '</li>' +
      '<li><i style="background:var(--accent);border-color:var(--accent)"></i>' + esc(t(T.legLead)) + '</li>' +
      '<li><i style="background:var(--warn);border-color:var(--warn)"></i>' + esc(t(T.legPrimerRna)) + '</li>' +
      '<li><i style="background:var(--theme-c);border-color:var(--theme-c)"></i>' + esc(t(T.legPolI)) + '</li>' +
      '<li><i style="background:var(--bad);border-color:var(--bad)"></i>' + esc(t(T.legErr)) + '</li>';
    stage1.appendChild(svg1Host);
    stage1.appendChild(leg1);

    var panel1 = mk("div", "wl-panel");

    var enzHead = mk("div", "", "<strong style='font-size:.82rem;color:var(--ink-2)'>" + esc(t(T.enzStepLbl)) + "</strong>");
    var enzGrid = mk("div", "dr-steps4");
    enzGrid.setAttribute("role", "group");
    var enzBtns = [T.enz1, T.enz2, T.enz3, T.enz4].map(function (lbl) {
      var b = mk("button", "dr-btn", esc(t(lbl)));
      b.type = "button";
      enzGrid.appendChild(b);
      return b;
    });

    var proofHead = mk("div", "", "<strong style='font-size:.82rem;color:var(--ink-2)'>" + esc(t(T.proofLbl)) + "</strong>");
    var proofRow = mk("div", "dr-seg2");
    var btnProofInject = mk("button", "dr-btn dr-btn--warn", esc(t(T.proofInject)));
    btnProofInject.type = "button";
    var btnProofFix = mk("button", "dr-btn", esc(t(T.proofFix)));
    btnProofFix.type = "button";
    proofRow.appendChild(btnProofInject);
    proofRow.appendChild(btnProofFix);

    var msg1 = mk("div", "dr-card dr-card--ahl");
    msg1.setAttribute("aria-live", "polite");

    var det1 = document.createElement("details");
    det1.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><p>" + esc(t(T.detAhl)) + "</p>";

    var exam1 = mk("p", "wl-exam", "<strong>" + esc(t(T.examLbl)) + ":</strong> " + esc(t(T.examAhl)));

    panel1.appendChild(enzHead);
    panel1.appendChild(enzGrid);
    panel1.appendChild(proofHead);
    panel1.appendChild(proofRow);
    panel1.appendChild(msg1);
    panel1.appendChild(det1);
    panel1.appendChild(exam1);

    view1.appendChild(stage1);
    view1.appendChild(panel1);
    el.appendChild(view1);

    /* ==================== SVG RENDERERS ==================== */
    function renderForkSvg() {
      var W = 460, H = 296;
      var p = state.forkP;
      var forkX = 88 + p * 276; // 88 .. 364
      var yMidTop = 136, yMidBot = 160;
      var yTop = 66, yBot = 230;
      var startX = 46, endX = 414;
      var nBases = 8;
      var stepX = (endX - startX) / (nBases - 1);

      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.forkAria)) + '">';
      s += '<text x="230" y="21" text-anchor="middle" font-size="15.5" font-weight="800">' + esc(t(T.forkTitle)) + '</text>';
      s += '<text x="230" y="39" text-anchor="middle" font-size="13.5" class="dr-muted">' + esc(t(T.hbondNote)) + '</text>';

      /* Compute Y coordinate of top & bottom parent templates at x */
      function yParentTop(x) {
        if (x >= forkX) return yMidTop;
        var u = clamp((forkX - x) / 68, 0, 1);
        var ease = u * u * (3 - 2 * u);
        return yMidTop - (yMidTop - yTop) * ease;
      }
      function yParentBot(x) {
        if (x >= forkX) return yMidBot;
        var u = clamp((forkX - x) / 68, 0, 1);
        var ease = u * u * (3 - 2 * u);
        return yMidBot + (yBot - yMidBot) * ease;
      }

      /* Build smooth parent backbone paths */
      var ptsT = [], ptsB = [];
      for (var xs = 26; xs <= 434; xs += 8) {
        ptsT.push(xs + "," + yParentTop(xs).toFixed(1));
        ptsB.push(xs + "," + yParentBot(xs).toFixed(1));
      }
      s += '<polyline fill="none" stroke="var(--theme-a)" stroke-width="4" stroke-linecap="round" points="' + ptsT.join(" ") + '"/>';
      s += '<polyline fill="none" stroke="var(--theme-a)" stroke-width="4" stroke-linecap="round" points="' + ptsB.join(" ") + '"/>';

      /* Synthesis progress behind fork */
      var polX = Math.max(26, forkX - 54);
      if (p > 0.10) {
        var newTopPts = [], newBotPts = [];
        for (var xn = 26; xn <= polX; xn += 8) {
          newTopPts.push(xn + "," + (yParentTop(xn) + 28).toFixed(1));
          newBotPts.push(xn + "," + (yParentBot(xn) - 28).toFixed(1));
        }
        if (newTopPts.length > 1) {
          s += '<polyline fill="none" stroke="var(--accent)" stroke-width="4" stroke-linecap="round" points="' + newTopPts.join(" ") + '"/>';
          s += '<polyline fill="none" stroke="var(--accent)" stroke-width="4" stroke-linecap="round" points="' + newBotPts.join(" ") + '"/>';
        }
      }

      /* Draw bases and H-bonds */
      for (var i = 0; i < nBases; i++) {
        var bx = startX + i * stepX;
        var bTop = SEQ_TOP[i];
        var bBot = COMP_MAP[bTop];
        var hb = HB_COUNT[bTop];
        var yt = yParentTop(bx);
        var yb = yParentBot(bx);

        /* Parent base pills */
        s += '<line x1="' + bx.toFixed(1) + '" y1="' + yt.toFixed(1) + '" x2="' + bx.toFixed(1) + '" y2="' + (yt + 9).toFixed(1) + '" stroke="var(--theme-a)" stroke-width="2"/>';
        s += '<line x1="' + bx.toFixed(1) + '" y1="' + yb.toFixed(1) + '" x2="' + bx.toFixed(1) + '" y2="' + (yb - 9).toFixed(1) + '" stroke="var(--theme-a)" stroke-width="2"/>';

        if (bx >= forkX + 8) {
          /* Intact parent duplex */
          for (var h = 0; h < hb; h++) {
            var hx = bx - (hb - 1) * 3 + h * 6;
            s += '<line x1="' + hx.toFixed(1) + '" y1="' + (yt + 9).toFixed(1) + '" x2="' + hx.toFixed(1) + '" y2="' + (yb - 9).toFixed(1) + '" stroke="var(--hbond)" stroke-width="1.8" stroke-dasharray="2.5 2"/>';
          }
          s += '<rect x="' + (bx - 9).toFixed(1) + '" y="' + (yt - 1).toFixed(1) + '" width="18" height="14" rx="2" fill="var(--theme-a-soft)" stroke="var(--theme-a)" stroke-width="1.4"/>';
          s += '<text x="' + bx.toFixed(1) + '" y="' + (yt + 10.5).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="800">' + bTop + '</text>';
          s += '<rect x="' + (bx - 9).toFixed(1) + '" y="' + (yb - 13).toFixed(1) + '" width="18" height="14" rx="2" fill="var(--theme-a-soft)" stroke="var(--theme-a)" stroke-width="1.4"/>';
          s += '<text x="' + bx.toFixed(1) + '" y="' + (yb - 1.5).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="800">' + bBot + '</text>';
        } else {
          /* Separated parent bases */
          s += '<rect x="' + (bx - 9).toFixed(1) + '" y="' + (yt - 2).toFixed(1) + '" width="18" height="14" rx="2" fill="var(--theme-a-soft)" stroke="var(--theme-a)" stroke-width="1.4"/>';
          s += '<text x="' + bx.toFixed(1) + '" y="' + (yt + 9.5).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="800">' + bTop + '</text>';
          s += '<rect x="' + (bx - 9).toFixed(1) + '" y="' + (yb - 12).toFixed(1) + '" width="18" height="14" rx="2" fill="var(--theme-a-soft)" stroke="var(--theme-a)" stroke-width="1.4"/>';
          s += '<text x="' + bx.toFixed(1) + '" y="' + (yb - 0.5).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="800">' + bBot + '</text>';

          /* New complementary bases synthesised behind Pol */
          if (bx <= polX + 2) {
            var yNewT = yt + 28;
            var yNewB = yb - 28;
            for (var h2 = 0; h2 < hb; h2++) {
              var hx2 = bx - (hb - 1) * 3 + h2 * 6;
              s += '<line x1="' + hx2.toFixed(1) + '" y1="' + (yt + 12).toFixed(1) + '" x2="' + hx2.toFixed(1) + '" y2="' + (yNewT - 10).toFixed(1) + '" stroke="var(--hbond)" stroke-width="1.6" stroke-dasharray="2 2"/>';
              s += '<line x1="' + hx2.toFixed(1) + '" y1="' + (yb - 12).toFixed(1) + '" x2="' + hx2.toFixed(1) + '" y2="' + (yNewB + 10).toFixed(1) + '" stroke="var(--hbond)" stroke-width="1.6" stroke-dasharray="2 2"/>';
            }
            s += '<rect x="' + (bx - 9).toFixed(1) + '" y="' + (yNewT - 10).toFixed(1) + '" width="18" height="14" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4"/>';
            s += '<text x="' + bx.toFixed(1) + '" y="' + (yNewT + 1.5).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="800">' + bBot + '</text>';
            s += '<rect x="' + (bx - 9).toFixed(1) + '" y="' + (yNewB - 4).toFixed(1) + '" width="18" height="14" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4"/>';
            s += '<text x="' + bx.toFixed(1) + '" y="' + (yNewB + 7.5).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="800">' + bTop + '</text>';
          }
        }
      }

      /* Helicase wedge at fork (unless completed) */
      if (p < 0.98) {
        s += '<polygon points="' + (forkX - 18).toFixed(1) + ',148 ' + (forkX + 16).toFixed(1) + ',125 ' + (forkX + 16).toFixed(1) + ',171" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2.2" stroke-linejoin="round"/>';
        s += '<text x="' + (forkX + 4).toFixed(1) + '" y="153" text-anchor="middle" font-size="13" font-weight="800" class="dr-warn">H</text>';
        if (forkX < 340) {
          s += '<text x="' + Math.min(390, forkX + 22).toFixed(1) + '" y="191" text-anchor="start" font-size="13.5" font-weight="700" class="dr-warn">' + esc(t(T.helicaseLbl)) + ' →</text>';
        } else {
          s += '<text x="' + (forkX - 24).toFixed(1) + '" y="153" text-anchor="end" font-size="13.5" font-weight="700" class="dr-warn">' + esc(t(T.helicaseLbl)) + ' →</text>';
        }
      }

      /* Two DNA Polymerases */
      if (p > 0.08 && p < 0.98) {
        var pyT = yParentTop(polX) + 28;
        var pyB = yParentBot(polX) - 28;
        s += '<rect x="' + (polX - 15).toFixed(1) + '" y="' + (pyT - 11).toFixed(1) + '" width="30" height="22" rx="9" fill="var(--theme-d-soft)" stroke="var(--theme-d)" stroke-width="2"/>';
        s += '<text x="' + polX.toFixed(1) + '" y="' + (pyT + 4).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="800">Pol</text>';
        s += '<rect x="' + (polX - 15).toFixed(1) + '" y="' + (pyB - 11).toFixed(1) + '" width="30" height="22" rx="9" fill="var(--theme-d-soft)" stroke="var(--theme-d)" stroke-width="2"/>';
        s += '<text x="' + polX.toFixed(1) + '" y="' + (pyB + 4).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="800">Pol</text>';
        s += '<text x="' + Math.max(70, Math.min(340, polX)).toFixed(1) + '" y="58" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--theme-d)">' + esc(t(T.polLbl)) + '</text>';
      }

      /* Bottom summary badges */
      if (p >= 0.96) {
        s += '<rect x="18" y="254" width="206" height="28" rx="4" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.5"/>';
        s += '<text x="121" y="273" text-anchor="middle" font-size="13.5" font-weight="700" class="dr-good">' + esc(t(T.daughter1)) + '</text>';
        s += '<rect x="236" y="254" width="206" height="28" rx="4" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.5"/>';
        s += '<text x="339" y="273" text-anchor="middle" font-size="13.5" font-weight="700" class="dr-good">' + esc(t(T.daughter2)) + '</text>';
      } else if (p < 0.1) {
        s += '<rect x="125" y="254" width="210" height="28" rx="4" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.5"/>';
        s += '<text x="230" y="273" text-anchor="middle" font-size="14" font-weight="700">' + esc(t(T.parentLbl)) + '</text>';
      } else {
        s += '<rect x="70" y="254" width="320" height="28" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>';
        s += '<text x="230" y="273" text-anchor="middle" font-size="13.5" font-weight="700" class="dr-acc">' + esc(t(T.daughter1)) + '</text>';
      }

      s += "</svg>";
      svg0Host.innerHTML = s;
    }

    function renderPcrSvg() {
      var W = 460, H = 296;
      var st = state.pcrStage; // 0=95, 1=58, 2=72
      var copies = Math.pow(2, state.pcrCycles);

      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.pcrAria)) + '">';

      /* Left side: Temperature profile (top) + Molecular step (bottom) */
      s += '<text x="128" y="20" text-anchor="middle" font-size="14.5" font-weight="800">' + esc(t(T.pcrTempCurve)) + '</text>';
      s += '<rect x="14" y="28" width="228" height="82" rx="4" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.2"/>';

      /* Temperature step profile lines: 95 at y=48, 58 at y=92, 72 at y=74 */
      s += '<line x1="22" y1="48" x2="234" y2="48" stroke="var(--line)" stroke-width="1" stroke-dasharray="3 3"/>';
      s += '<line x1="22" y1="74" x2="234" y2="74" stroke="var(--line)" stroke-width="1" stroke-dasharray="3 3"/>';
      s += '<line x1="22" y1="92" x2="234" y2="92" stroke="var(--line)" stroke-width="1" stroke-dasharray="3 3"/>';
      s += '<polyline fill="none" stroke="var(--ink-2)" stroke-width="2.5" stroke-linejoin="round" points="28,48 84,48 102,92 158,92 174,74 232,74"/>';

      var stageMeta = [
        { x1: 28, x2: 84, y: 48, col: "var(--bad)", txt: "95 °C" },
        { x1: 102, x2: 158, y: 92, col: "var(--warn)", txt: "58 °C" },
        { x1: 174, x2: 232, y: 74, col: "var(--accent)", txt: "72 °C" }
      ];
      var sm = stageMeta[st];
      s += '<line x1="' + sm.x1 + '" y1="' + sm.y + '" x2="' + sm.x2 + '" y2="' + sm.y + '" stroke="' + sm.col + '" stroke-width="5" stroke-linecap="round"/>';
      s += '<circle cx="' + ((sm.x1 + sm.x2) / 2) + '" cy="' + sm.y + '" r="6" fill="' + sm.col + '" stroke="var(--surface)" stroke-width="1.5"/>';
      s += '<text x="56" y="42" text-anchor="middle" font-size="13.5" font-weight="800" class="' + (st === 0 ? "dr-bad" : "dr-muted") + '">95 °C</text>';
      s += '<text x="130" y="106" text-anchor="middle" font-size="13.5" font-weight="800" class="' + (st === 1 ? "dr-warn" : "dr-muted") + '">58 °C</text>';
      s += '<text x="203" y="67" text-anchor="middle" font-size="13.5" font-weight="800" class="' + (st === 2 ? "dr-acc" : "dr-muted") + '">72 °C</text>';

      /* Molecular view in bottom-left box */
      s += '<rect x="14" y="120" width="228" height="162" rx="4" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.2"/>';
      var sep = st === 0 ? 34 : 30;
      var yTopStr = 192 - sep;
      var yBotStr = 192 + sep;

      /* Target template strands */
      s += '<line x1="28" y1="' + yTopStr + '" x2="228" y2="' + yTopStr + '" stroke="var(--theme-a)" stroke-width="4" stroke-linecap="round"/>';
      s += '<line x1="28" y1="' + yBotStr + '" x2="228" y2="' + yBotStr + '" stroke="var(--theme-a)" stroke-width="4" stroke-linecap="round"/>';
      s += '<text x="26" y="' + (yTopStr - 8) + '" font-size="13.5" font-weight="700">3′</text>';
      s += '<text x="229" y="' + (yTopStr - 8) + '" text-anchor="end" font-size="13.5" font-weight="700">5′</text>';
      s += '<text x="26" y="' + (yBotStr + 17) + '" font-size="13.5" font-weight="700">5′</text>';
      s += '<text x="229" y="' + (yBotStr + 17) + '" text-anchor="end" font-size="13.5" font-weight="700">3′</text>';

      if (st === 0) {
        s += '<text x="128" y="197" text-anchor="middle" font-size="14" font-weight="800" class="dr-bad">' + esc(t(T.pcrSepLbl)) + '</text>';
        for (var k = 50; k <= 206; k += 26) {
          s += '<line x1="' + k + '" y1="' + (yTopStr + 8) + '" x2="' + k + '" y2="' + (yBotStr - 8) + '" stroke="var(--bad)" stroke-width="1.4" stroke-dasharray="2 4" opacity="0.55"/>';
        }
      } else if (st === 1) {
        /* Primers bind 3' sides */
        s += '<line x1="34" y1="' + (yTopStr + 12) + '" x2="78" y2="' + (yTopStr + 12) + '" stroke="var(--warn)" stroke-width="5" stroke-linecap="round"/>';
        s += '<line x1="178" y1="' + (yBotStr - 12) + '" x2="222" y2="' + (yBotStr - 12) + '" stroke="var(--warn)" stroke-width="5" stroke-linecap="round"/>';
        s += '<text x="128" y="197" text-anchor="middle" font-size="14" font-weight="700" class="dr-warn">' + esc(t(T.pcrPrimerLbl)) + '</text>';
      } else {
        /* Taq extends from primers */
        s += '<line x1="34" y1="' + (yTopStr + 12) + '" x2="78" y2="' + (yTopStr + 12) + '" stroke="var(--warn)" stroke-width="5" stroke-linecap="round"/>';
        s += '<line x1="78" y1="' + (yTopStr + 12) + '" x2="210" y2="' + (yTopStr + 12) + '" stroke="var(--accent)" stroke-width="4" stroke-linecap="round"/>';
        s += '<line x1="178" y1="' + (yBotStr - 12) + '" x2="222" y2="' + (yBotStr - 12) + '" stroke="var(--warn)" stroke-width="5" stroke-linecap="round"/>';
        s += '<line x1="46" y1="' + (yBotStr - 12) + '" x2="178" y2="' + (yBotStr - 12) + '" stroke="var(--accent)" stroke-width="4" stroke-linecap="round"/>';
        s += '<rect x="196" y="' + (yTopStr + 2) + '" width="26" height="20" rx="7" fill="var(--theme-d-soft)" stroke="var(--theme-d)" stroke-width="1.8"/>';
        s += '<text x="209" y="' + (yTopStr + 16) + '" text-anchor="middle" font-size="13" font-weight="800">Taq</text>';
        s += '<rect x="34" y="' + (yBotStr - 22) + '" width="26" height="20" rx="7" fill="var(--theme-d-soft)" stroke="var(--theme-d)" stroke-width="1.8"/>';
        s += '<text x="47" y="' + (yBotStr - 8) + '" text-anchor="middle" font-size="13" font-weight="800">Taq</text>';
        s += '<text x="128" y="197" text-anchor="middle" font-size="13.5" font-weight="800" class="dr-acc">' + esc(t(T.pcrTaqLbl)) + ' (5′→3′)</text>';
      }

      /* Right side: 2^n copy grid (up to 64 amplicons in 8x8) */
      s += '<text x="350" y="20" text-anchor="middle" font-size="14.5" font-weight="800">' + esc(fmt(t(T.pcrPoolTitle), { c: copies })) + '</text>';
      s += '<rect x="254" y="28" width="192" height="254" rx="4" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.2"/>';

      var cols = copies <= 4 ? 2 : (copies <= 16 ? 4 : 8);
      var rows = Math.ceil(copies / cols);
      var gridPad = 12;
      var availW = 192 - gridPad * 2;
      var availH = 224 - gridPad * 2;
      var cw = availW / cols;
      var ch = Math.min(44, availH / Math.max(rows, 1));
      var barW = Math.max(12, cw * 0.72);
      var gapY = cols === 8 ? 5 : 8;

      for (var c = 0; c < copies; c++) {
        var col = c % cols;
        var row = Math.floor(c / cols);
        var cx = 254 + gridPad + col * cw + (cw - barW) / 2;
        var cy = 40 + row * ch + ch / 2;
        var col1 = c === 0 ? "var(--theme-a)" : "var(--accent)";
        var col2 = c <= 1 ? "var(--theme-a)" : "var(--accent)";
        s += '<line x1="' + cx.toFixed(1) + '" y1="' + (cy - gapY / 2).toFixed(1) + '" x2="' + (cx + barW).toFixed(1) + '" y2="' + (cy - gapY / 2).toFixed(1) + '" stroke="' + col1 + '" stroke-width="2.6" stroke-linecap="round"/>';
        s += '<line x1="' + cx.toFixed(1) + '" y1="' + (cy + gapY / 2).toFixed(1) + '" x2="' + (cx + barW).toFixed(1) + '" y2="' + (cy + gapY / 2).toFixed(1) + '" stroke="' + col2 + '" stroke-width="2.6" stroke-linecap="round"/>';
      }
      s += '<text x="350" y="272" text-anchor="middle" font-size="14" font-weight="800" class="dr-acc">2^' + state.pcrCycles + ' = ' + copies + '</text>';

      s += "</svg>";
      svg0Host.innerHTML = s;
    }

    function renderGelSvg() {
      var W = 460, H = 296;
      var data = GEL_DATA[state.gelScen];
      var prog = state.gelP;

      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.gelAria)) + '">';

      /* Cathode top bar */
      s += '<rect x="58" y="14" width="380" height="22" rx="3" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.5"/>';
      s += '<text x="248" y="30" text-anchor="middle" font-size="13.5" font-weight="800" class="dr-bad">' + esc(t(T.cathodeLbl)) + '</text>';

      /* Gel slab */
      var gX = 58, gY = 44, gW = 380, gH = 210;
      s += '<rect x="' + gX + '" y="' + gY + '" width="' + gW + '" height="' + gH + '" rx="4" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.5"/>';

      /* Anode bottom bar */
      s += '<rect x="58" y="262" width="380" height="22" rx="3" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.5"/>';
      s += '<text x="248" y="278" text-anchor="middle" font-size="13.5" font-weight="800" class="dr-good">' + esc(t(T.anodeLbl)) + '</text>';

      /* Left size migration guide */
      s += '<text x="20" y="149" text-anchor="middle" font-size="13.5" font-weight="700" class="dr-muted" transform="rotate(-90 20 149)">' + esc(t(T.sizeDir)) + '</text>';

      var nLanes = 5;
      var laneW = gW / nLanes;
      for (var i = 0; i < nLanes; i++) {
        var lx = gX + i * laneW;
        var midX = lx + laneW / 2;
        if (i > 0) {
          s += '<line x1="' + lx.toFixed(1) + '" y1="' + gY + '" x2="' + lx.toFixed(1) + '" y2="' + (gY + gH) + '" stroke="var(--line)" stroke-width="1"/>';
        }
        /* Highlight matching lane background when resolved */
        if (prog >= 0.96 && i === data.matchLane) {
          s += '<rect x="' + (lx + 2).toFixed(1) + '" y="' + (gY + 2) + '" width="' + (laneW - 4).toFixed(1) + '" height="' + (gH - 4) + '" fill="var(--good-soft)" opacity="0.55"/>';
        }
        /* Lane header */
        s += '<text x="' + midX.toFixed(1) + '" y="' + (gY + 16) + '" text-anchor="middle" font-size="13.5" font-weight="800">' + esc(t(data.lanes[i])) + '</text>';
        /* Sample well */
        s += '<rect x="' + (midX - 18).toFixed(1) + '" y="' + (gY + 23) + '" width="36" height="8" rx="1.5" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="1.4"/>';

        /* Bands */
        var wellY = gY + 27;
        var maxTravel = gH - 40;
        var arr = data.bands[i];
        for (var b = 0; b < arr.length; b++) {
          var bp = arr[b];
          var frac = bpToFraction(bp);
          var by = wellY + prog * frac * maxTravel;
          var isHi = prog >= 0.96 && i !== 0 && data.highlightSizes.indexOf(bp) >= 0 &&
            (i === data.matchLane || i === 1 || (state.gelScen === "paternity" && i === 2));
          var fillCol = i === 0 ? "var(--ink-2)" : (isHi ? "var(--good)" : "var(--accent)");
          s += '<rect x="' + (midX - 20).toFixed(1) + '" y="' + (by - 3).toFixed(1) + '" width="40" height="6.5" rx="2" fill="' + fillCol + '"/>';
          if (i === 0 && prog >= 0.96) {
            s += '<text x="' + (gX - 5) + '" y="' + (by + 4).toFixed(1) + '" text-anchor="end" font-size="13" font-weight="700" class="dr-muted">' + bp + '</text>';
          }
        }
      }

      s += "</svg>";
      svg0Host.innerHTML = s;
    }

    function renderTab0() {
      btnFork.setAttribute("aria-pressed", state.mode0 === "fork" ? "true" : "false");
      btnPcr.setAttribute("aria-pressed", state.mode0 === "pcr" ? "true" : "false");
      btnGel.setAttribute("aria-pressed", state.mode0 === "gel" ? "true" : "false");

      ctlFork.hidden = state.mode0 !== "fork";
      ctlPcr.hidden = state.mode0 !== "pcr";
      ctlGel.hidden = state.mode0 !== "gel";

      if (state.mode0 === "fork") {
        forkSlInp.value = String(Math.round(state.forkP * 100));
        forkSlOut.textContent = Math.round(state.forkP * 100) + "%";
        btnForkPlay.textContent = state.forkPlaying ? t(T.pause) : t(T.play);
        renderForkSvg();
        leg0.innerHTML =
          '<li><i style="background:var(--theme-a);border-color:var(--theme-a)"></i>' + esc(t(T.legParent)) + '</li>' +
          '<li><i style="background:var(--accent);border-color:var(--accent)"></i>' + esc(t(T.legNew)) + '</li>' +
          '<li><i style="background:var(--warn-soft);border-color:var(--warn)"></i>' + esc(t(T.legHel)) + '</li>' +
          '<li><i style="background:var(--theme-d-soft);border-color:var(--theme-d)"></i>' + esc(t(T.legPol)) + '</li>' +
          '<li><i style="background:var(--hbond);border-color:var(--hbond)"></i>' + esc(t(T.legHb)) + '</li>';

        var msgKey = state.forkP < 0.12 ? T.msgFork0 : (state.forkP >= 0.96 ? T.msgForkDone : T.msgForkMid);
        msg0.className = "dr-card" + (state.forkP >= 0.96 ? " dr-card--good" : "");
        msg0.innerHTML = "<p>" + t(msgKey) + "</p>";
        det0Body.textContent = t(T.detFork);
        exam0.innerHTML = "<strong>" + esc(t(T.examLbl)) + ":</strong> " + esc(t(T.examFork));
      } else if (state.mode0 === "pcr") {
        var copies = Math.pow(2, state.pcrCycles);
        pcrSlInp.value = String(state.pcrCycles);
        pcrSlOut.textContent = state.pcrCycles + " → " + copies;
        [btnPcrS0, btnPcrS1, btnPcrS2].forEach(function (b, idx) {
          b.setAttribute("aria-pressed", state.pcrStage === idx ? "true" : "false");
        });
        btnPcrPlay.textContent = state.pcrPlaying ? t(T.pause) : t(T.play);
        pcrKpiC.innerHTML = "<span>" + esc(t(T.pcrCopiesK)) + "</span><b class='mono'>2^" + state.pcrCycles + " = " + copies + "</b>";
        var stageTempTxt = [t(T.pcrStage0), t(T.pcrStage1), t(T.pcrStage2)][state.pcrStage];
        pcrKpiT.innerHTML = "<span>" + esc(t(T.pcrTempK)) + "</span><b>" + esc(stageTempTxt) + "</b>";
        renderPcrSvg();
        leg0.innerHTML =
          '<li><i style="background:var(--theme-a);border-color:var(--theme-a)"></i>' + esc(t(T.legParent)) + '</li>' +
          '<li><i style="background:var(--warn);border-color:var(--warn)"></i>' + esc(t(T.legPrimer)) + '</li>' +
          '<li><i style="background:var(--accent);border-color:var(--accent)"></i>' + esc(t(T.legNew)) + '</li>' +
          '<li><i style="background:var(--theme-d-soft);border-color:var(--theme-d)"></i>' + esc(t(T.legTaq)) + '</li>';

        msg0.className = "dr-card" + (state.pcrStage === 2 ? " dr-card--good" : (state.pcrStage === 0 ? " dr-card--bad" : " dr-card--warn"));
        var rawMsg = state.pcrStage === 0 ? t(T.msgPcr0) : (state.pcrStage === 1 ? t(T.msgPcr1) : fmt(t(T.msgPcr2), { n: state.pcrCycles, c: copies }));
        msg0.innerHTML = "<p>" + rawMsg + "</p>";
        det0Body.textContent = t(T.detPcr);
        exam0.innerHTML = "<strong>" + esc(t(T.examLbl)) + ":</strong> " + esc(t(T.examPcr));
      } else {
        btnGelFor.setAttribute("aria-pressed", state.gelScen === "forensic" ? "true" : "false");
        btnGelPat.setAttribute("aria-pressed", state.gelScen === "paternity" ? "true" : "false");
        renderGelSvg();
        leg0.innerHTML =
          '<li><i style="background:var(--accent);border-color:var(--accent)"></i>' + esc(t(T.legNegDna)) + '</li>' +
          '<li><i style="background:var(--good);border-color:var(--good)"></i>' + esc(t(T.legMatch)) + '</li>';
        if (state.gelP < 0.96) {
          msg0.className = "dr-card";
          msg0.innerHTML = "<p>" + t(T.msgGelWait) + "</p>";
        } else {
          msg0.className = "dr-card dr-card--good";
          msg0.innerHTML = "<p>" + t(state.gelScen === "forensic" ? T.msgGelForensic : T.msgGelPaternity) + "</p>";
        }
        det0Body.textContent = t(T.detGel);
        exam0.innerHTML = "<strong>" + esc(t(T.examLbl)) + ":</strong> " + esc(t(T.examGel));
      }
    }

    /* ==================== TAB 1 (AHL) RENDERER ==================== */
    function renderTab1() {
      enzBtns.forEach(function (b, idx) {
        b.setAttribute("aria-pressed", state.enzStep === idx ? "true" : "false");
      });
      btnProofInject.setAttribute("aria-pressed", state.proofState === 1 ? "true" : "false");
      btnProofFix.disabled = state.proofState !== 1;
      btnProofFix.setAttribute("aria-pressed", state.proofState === 2 ? "true" : "false");

      var W = 460, H = 296;
      var st = state.enzStep; // 0=primase, 1=Pol III, 2=Pol I, 3=ligase
      var pr = state.proofState; // 0=normal, 1=mismatch, 2=repaired

      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.forkAhlAria)) + '">';

      /* Fork geometry: intact on right (x=370..432), opens leftwards */
      s += '<polyline fill="none" stroke="var(--theme-a)" stroke-width="4" stroke-linecap="round" points="28,60 326,60 374,104 432,104"/>';
      s += '<polyline fill="none" stroke="var(--theme-a)" stroke-width="4" stroke-linecap="round" points="28,176 326,176 374,132 432,132"/>';

      /* Polarity labels on templates */
      s += '<text x="16" y="65" text-anchor="middle" font-size="14" font-weight="800" class="dr-acc">3′</text>';
      s += '<text x="437" y="108" text-anchor="start" font-size="13.5" font-weight="800" class="dr-acc">5′</text>';
      s += '<text x="16" y="181" text-anchor="middle" font-size="14" font-weight="800" class="dr-acc">5′</text>';
      s += '<text x="437" y="137" text-anchor="start" font-size="13.5" font-weight="800" class="dr-acc">3′</text>';

      /* Intact parent base rungs on right */
      for (var rx = 386; rx <= 426; rx += 16) {
        s += '<line x1="' + rx + '" y1="106" x2="' + rx + '" y2="130" stroke="var(--hbond)" stroke-width="2" stroke-dasharray="2.5 2"/>';
      }

      /* Helicase at fork vertex */
      s += '<polygon points="348,118 378,98 378,138" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2" stroke-linejoin="round"/>';
      s += '<text x="452" y="88" text-anchor="end" font-size="13.5" font-weight="700" class="dr-warn">' + esc(t(T.forkMoveLbl)) + '</text>';

      /* ---- Top Leading Strand (synthesised 5'->3' left to right towards fork) ---- */
      var leadCol = st >= 2 ? "var(--theme-c)" : "var(--warn)";
      /* Primer at x=42..96 */
      s += '<line x1="42" y1="86" x2="96" y2="86" stroke="' + leadCol + '" stroke-width="4.5" stroke-linecap="round"/>';
      s += '<text x="32" y="90" text-anchor="end" font-size="13.5" font-weight="800">5′</text>';
      if (st >= 1) {
        /* DNA Pol III extension x=96..328 */
        s += '<line x1="98" y1="86" x2="328" y2="86" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round"/>';
        s += '<polygon points="334,86 324,81 324,91" fill="var(--accent)"/>';
        s += '<text x="342" y="90" font-size="13.5" font-weight="800">3′</text>';
        if (st === 1) {
          s += '<rect x="302" y="71" width="32" height="24" rx="8" fill="var(--theme-d-soft)" stroke="var(--theme-d)" stroke-width="1.8"/>';
          s += '<text x="318" y="88" text-anchor="middle" font-size="13" font-weight="800">III</text>';
        }
      }
      s += '<text x="180" y="45" text-anchor="middle" font-size="14" font-weight="800">' + esc(t(T.leadLbl)) + '</text>';

      /* ---- Bottom Lagging Strand (Okazaki fragments synthesised 5'->3' right to left away from fork) ---- */
      s += '<text x="180" y="200" text-anchor="middle" font-size="14" font-weight="800">' + esc(t(T.lagLbl)) + '</text>';

      /* Two Okazaki fragments: Frag 1 (x=166 down to x=44), Frag 2 (x=316 down to x=188) */
      var frags = [
        { pEnd: 170, pStart: 142, dEnd: 140, dStart: 44 },
        { pEnd: 318, pStart: 290, dEnd: 288, dStart: 192 }
      ];
      frags.forEach(function (f) {
        var pCol = st >= 2 ? "var(--theme-c)" : "var(--warn)";
        s += '<line x1="' + f.pStart + '" y1="150" x2="' + f.pEnd + '" y2="150" stroke="' + pCol + '" stroke-width="4.5" stroke-linecap="round"/>';
        if (st >= 1) {
          s += '<line x1="' + f.dStart + '" y1="150" x2="' + f.dEnd + '" y2="150" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round"/>';
          s += '<polygon points="' + (f.dStart - 5) + ',150 ' + (f.dStart + 4) + ',145 ' + (f.dStart + 4) + ',155" fill="var(--accent)"/>';
        }
      });

      if (st === 0) {
        s += '<text x="180" y="136" text-anchor="middle" font-size="13.5" font-weight="700" class="dr-warn">' + esc(t(T.primerTag)) + '</text>';
      } else if (st === 1) {
        s += '<rect x="190" y="137" width="32" height="24" rx="8" fill="var(--theme-d-soft)" stroke="var(--theme-d)" stroke-width="1.8"/>';
        s += '<text x="206" y="154" text-anchor="middle" font-size="13" font-weight="800">III</text>';
      } else if (st === 2) {
        /* DNA Pol I + nick visible at x=180 */
        s += '<rect x="284" y="137" width="40" height="24" rx="8" fill="var(--theme-c-soft)" stroke="var(--theme-c)" stroke-width="1.8"/>';
        s += '<text x="304" y="154" text-anchor="middle" font-size="13" font-weight="800">Pol I</text>';
        s += '<circle cx="181" cy="150" r="6" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2" stroke-dasharray="2 2"/>';
        s += '<text x="181" y="135" text-anchor="middle" font-size="13.5" font-weight="800" class="dr-bad">' + esc(t(T.nickTag)) + '</text>';
      } else if (st === 3) {
        /* DNA ligase seals nick into continuous phosphodiester bond */
        s += '<line x1="170" y1="150" x2="192" y2="150" stroke="var(--good)" stroke-width="5" stroke-linecap="round"/>';
        s += '<circle cx="181" cy="150" r="10" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.8"/>';
        s += '<text x="181" y="134" text-anchor="middle" font-size="13.5" font-weight="800" class="dr-good">' + esc(t(T.sealedTag)) + '</text>';
      }

      /* ---- Bottom Inset Box: Either 5'->3' Chemistry OR Pol III Proofreading ---- */
      s += '<rect x="16" y="212" width="428" height="72" rx="5" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.4"/>';
      if (pr === 0) {
        /* 5' phosphate -> 3' OH chemistry inset */
        s += '<text x="230" y="231" text-anchor="middle" font-size="14" font-weight="800" class="dr-acc">' + esc(t(T.insetChemTitle)) + '</text>';
        /* Existing nucleotide sugar with 3'-OH */
        s += '<polygon points="108,242 128,252 122,272 94,272 88,252" fill="var(--theme-a-soft)" stroke="var(--theme-a)" stroke-width="2"/>';
        s += '<text x="108" y="264" text-anchor="middle" font-size="13" font-weight="700">C3′</text>';
        s += '<rect x="132" y="252" width="46" height="22" rx="3" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.5"/>';
        s += '<text x="155" y="268" text-anchor="middle" font-size="13.5" font-weight="800" class="dr-good">3′-OH</text>';
        /* Covalent arrow */
        s += '<line x1="184" y1="263" x2="232" y2="263" stroke="var(--ink)" stroke-width="2.4"/>';
        s += '<polygon points="237,263 227,258 227,268" fill="var(--ink)"/>';
        /* Incoming dNTP 5'-P */
        s += '<circle cx="256" cy="263" r="14" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2"/>';
        s += '<text x="256" y="268" text-anchor="middle" font-size="13.5" font-weight="800" class="dr-warn">5′-P</text>';
        s += '<line x1="270" y1="263" x2="290" y2="263" stroke="var(--ink-2)" stroke-width="2"/>';
        s += '<polygon points="310,242 330,252 324,272 296,272 290,252" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>';
        s += '<text x="310" y="264" text-anchor="middle" font-size="13" font-weight="700">dNTP</text>';
        s += '<text x="344" y="268" font-size="14" font-weight="800" class="dr-acc">5′ → 3′</text>';
      } else if (pr === 1) {
        /* G-T mismatch distortion */
        s += '<text x="230" y="231" text-anchor="middle" font-size="14" font-weight="800" class="dr-bad">' + esc(t(T.insetProofTitle)) + '</text>';
        s += '<rect x="76" y="242" width="48" height="30" rx="3" fill="var(--theme-a-soft)" stroke="var(--theme-a)" stroke-width="1.8"/>';
        s += '<text x="100" y="262" text-anchor="middle" font-size="15" font-weight="800">G</text>';
        s += '<line x1="128" y1="257" x2="156" y2="257" stroke="var(--bad)" stroke-width="2.5" stroke-dasharray="3 3"/>';
        s += '<rect x="160" y="240" width="48" height="30" rx="3" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2.2" transform="rotate(-7 184 255)"/>';
        s += '<text x="184" y="261" text-anchor="middle" font-size="15" font-weight="800" class="dr-bad">T</text>';
        s += '<text x="228" y="262" font-size="14.5" font-weight="800" class="dr-bad">' + esc(t(T.mismatchTag)) + '</text>';
      } else {
        /* Repaired G-C */
        s += '<text x="230" y="231" text-anchor="middle" font-size="14" font-weight="800" class="dr-good">' + esc(t(T.insetProofTitle)) + '</text>';
        s += '<rect x="76" y="242" width="48" height="30" rx="3" fill="var(--theme-a-soft)" stroke="var(--theme-a)" stroke-width="1.8"/>';
        s += '<text x="100" y="262" text-anchor="middle" font-size="15" font-weight="800">G</text>';
        s += '<line x1="128" y1="251" x2="156" y2="251" stroke="var(--good)" stroke-width="2"/>';
        s += '<line x1="128" y1="257" x2="156" y2="257" stroke="var(--good)" stroke-width="2"/>';
        s += '<line x1="128" y1="263" x2="156" y2="263" stroke="var(--good)" stroke-width="2"/>';
        s += '<rect x="160" y="242" width="48" height="30" rx="3" fill="var(--good-soft)" stroke="var(--good)" stroke-width="2.2"/>';
        s += '<text x="184" y="262" text-anchor="middle" font-size="15" font-weight="800" class="dr-good">C</text>';
        s += '<text x="224" y="262" font-size="14" font-weight="800" class="dr-good">' + esc(t(T.excisedTag)) + '</text>';
      }

      s += "</svg>";
      svg1Host.innerHTML = s;

      if (pr === 1) {
        msg1.className = "dr-card dr-card--bad";
        msg1.innerHTML = "<p>" + t(T.msgProofBad) + "</p>";
      } else if (pr === 2) {
        msg1.className = "dr-card dr-card--good";
        msg1.innerHTML = "<p>" + t(T.msgProofFixed) + "</p>";
      } else {
        msg1.className = "dr-card dr-card--ahl";
        var enzMsgs = [T.msgEnz0, T.msgEnz1, T.msgEnz2, T.msgEnz3];
        msg1.innerHTML = "<p>" + t(enzMsgs[st]) + "</p>";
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

    on(btnFork, "click", function () { stopAnim(); state.mode0 = "fork"; renderTab0(); });
    on(btnPcr, "click", function () { stopAnim(); state.mode0 = "pcr"; renderTab0(); });
    on(btnGel, "click", function () { stopAnim(); state.mode0 = "gel"; renderTab0(); });

    on(btnForkPlay, "click", function () {
      if (state.forkPlaying) {
        stopAnim();
        renderTab0();
        return;
      }
      if (state.forkP >= 0.99) state.forkP = 0;
      state.forkPlaying = true;
      renderTab0();
      startLoop(function (dt) {
        if (!state.forkPlaying) return false;
        state.forkP = clamp(state.forkP + dt * 0.24, 0, 1);
        if (state.forkP >= 1) {
          state.forkPlaying = false;
          renderTab0();
          return false;
        }
        renderTab0();
        return true;
      });
    });

    on(btnForkStep, "click", function () {
      stopAnim();
      var stops = [0, 0.35, 0.65, 1.0];
      var next = stops[0];
      for (var i = 0; i < stops.length; i++) {
        if (state.forkP < stops[i] - 0.03) { next = stops[i]; break; }
      }
      if (state.forkP >= 0.97) next = 0;
      state.forkP = next;
      renderTab0();
    });

    on(btnForkReset, "click", function () {
      stopAnim();
      state.forkP = 0;
      renderTab0();
    });

    on(forkSlInp, "input", function () {
      stopAnim();
      state.forkP = clamp(parseInt(forkSlInp.value, 10) / 100, 0, 1);
      renderTab0();
    });

    on(pcrSlInp, "input", function () {
      stopAnim();
      state.pcrCycles = clamp(parseInt(pcrSlInp.value, 10) || 0, 0, 6);
      renderTab0();
    });

    [btnPcrS0, btnPcrS1, btnPcrS2].forEach(function (b, idx) {
      on(b, "click", function () {
        stopAnim();
        state.pcrStage = idx;
        renderTab0();
      });
    });

    on(btnPcrStep, "click", function () {
      stopAnim();
      if (state.pcrStage < 2) {
        state.pcrStage += 1;
      } else {
        state.pcrStage = 0;
        if (state.pcrCycles < 6) state.pcrCycles += 1;
        else state.pcrCycles = 1;
      }
      renderTab0();
    });

    on(btnPcrPlay, "click", function () {
      if (state.pcrPlaying) {
        stopAnim();
        renderTab0();
        return;
      }
      state.pcrPlaying = true;
      var accum = 0;
      renderTab0();
      startLoop(function (dt) {
        if (!state.pcrPlaying) return false;
        accum += dt;
        if (dt > 5) {
          state.pcrStage = 2;
          state.pcrCycles = Math.min(6, state.pcrCycles + 1);
          state.pcrPlaying = false;
          renderTab0();
          return false;
        }
        if (accum >= 1.1) {
          accum = 0;
          if (state.pcrStage < 2) {
            state.pcrStage += 1;
          } else {
            if (state.pcrCycles >= 6) {
              state.pcrPlaying = false;
              renderTab0();
              return false;
            }
            state.pcrStage = 0;
            state.pcrCycles += 1;
          }
          renderTab0();
        }
        return true;
      });
    });

    on(btnGelFor, "click", function () { stopAnim(); state.gelScen = "forensic"; state.gelP = 1; renderTab0(); });
    on(btnGelPat, "click", function () { stopAnim(); state.gelScen = "paternity"; state.gelP = 1; renderTab0(); });
    on(btnGelReset, "click", function () { stopAnim(); state.gelP = 0; renderTab0(); });
    on(btnGelRun, "click", function () {
      stopAnim();
      state.gelP = 0;
      state.gelPlaying = true;
      renderTab0();
      startLoop(function (dt) {
        if (!state.gelPlaying) return false;
        state.gelP = clamp(state.gelP + dt * 0.55, 0, 1);
        if (state.gelP >= 1) {
          state.gelPlaying = false;
          renderTab0();
          return false;
        }
        renderTab0();
        return true;
      });
    });

    enzBtns.forEach(function (b, idx) {
      on(b, "click", function () {
        state.enzStep = idx;
        state.proofState = 0;
        renderTab1();
      });
    });

    on(btnProofInject, "click", function () {
      state.proofState = state.proofState === 1 ? 0 : 1;
      renderTab1();
    });
    on(btnProofFix, "click", function () {
      if (state.proofState === 1) {
        state.proofState = 2;
        renderTab1();
      }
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

  IB.registerWidget("dna-replication", {
    title: L("DNA replication, PCR & profiling", "DNA複製・PCR・電気泳動", "DNA 複製、PCR 與電泳圖譜", "DNA 복제, PCR 및 프로파일링"),
    mount: mount
  });
})();
