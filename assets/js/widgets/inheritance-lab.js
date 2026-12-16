/* Widget: inheritance-lab — IB Biology D3.2 Inheritance.
   Tab 0 (SL): Monohybrid Punnett grids for 4 IB presets — PKU (autosomal recessive),
     ABO blood groups (multiple alleles & codominance), Mirabilis jalapa (incomplete dominance),
     and Haemophilia (X-linked recessive) — plus an interactive Pedigree Deduction Checker (D3.2.7–D3.2.13).
   Tab 1 (AHL): Dihybrid crosses (AaBb x AaBb 9:3:3:1 & AaBb x aabb 1:1:1:1) vs autosomal linked
     test cross (AB/ab x ab/ab) with crossover frequency slider (0–50%), parental vs recombinant
     gametes/offspring, and live chi-squared (χ²) test against H₀ with df = 3, critical = 7.815 (D3.2.16–D3.2.21).
   Honours ctx.options.tab (0 | 1). Uses only main.css CSS tokens. */
(function () {
  "use strict";

  var L = function (en, ja, zh, ko) { return { en: en, ja: ja, zh: zh, ko: ko }; };
  var CSS_ID = "w-inheritance-lab-css";

  var CSS = [
    ".w-inheritance-lab{color:var(--ink);font-size:.94rem;line-height:1.45;max-width:100%;overflow-x:clip}",
    ".w-inheritance-lab,.w-inheritance-lab *{box-sizing:border-box}",
    ".w-inheritance-lab [hidden]{display:none!important}",
    ".w-inheritance-lab .wl-tabs button,.w-inheritance-lab .wl-tabs [role=tab]{min-height:40px;display:inline-flex;align-items:center;gap:.35rem}",
    ".w-inheritance-lab .il-ahl{display:inline-block;padding:.05rem .35rem;border-radius:var(--radius);background:var(--ahl-soft);color:var(--ahl);border:1px solid var(--ahl);font-size:.68rem;font-weight:700;line-height:1.25;letter-spacing:.04em}",
    ".w-inheritance-lab .wl-stage{display:grid;gap:.45rem;align-content:start;border-radius:var(--radius);padding:.35rem}",
    ".w-inheritance-lab .wl-stage svg{display:block;width:100%;height:auto;max-height:var(--stage-max);touch-action:manipulation}",
    ".w-inheritance-lab .wl-stage svg text{fill:var(--ink);font-family:inherit}",
    ".w-inheritance-lab .wl-panel{gap:.52rem}",
    ".w-inheritance-lab .il-row{display:flex;flex-wrap:wrap;gap:.38rem;align-items:center}",
    ".w-inheritance-lab .il-btn{font:inherit;font-size:.83rem;font-weight:700;min-height:40px;min-width:40px;padding:.34rem .64rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;line-height:1.2;display:inline-flex;align-items:center;justify-content:center;gap:.3rem;flex:1 1 auto;text-align:center}",
    ".w-inheritance-lab .il-btn:hover:not(:disabled){background:var(--surface-2);border-color:var(--ink)}",
    ".w-inheritance-lab .il-btn[aria-pressed='true']{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-inheritance-lab .il-btn--sm{font-size:.79rem;padding:.28rem .5rem;flex:0 1 auto}",
    ".w-inheritance-lab .il-pill{font:inherit;font-size:.79rem;font-weight:700;min-height:40px;min-width:40px;padding:.24rem .54rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;line-height:1.2}",
    ".w-inheritance-lab .il-pill[aria-pressed='true']{background:var(--theme-d-soft);border-color:var(--theme-d);color:var(--theme-d)}",
    ".w-inheritance-lab button:focus-visible,.w-inheritance-lab select:focus-visible,.w-inheritance-lab input:focus-visible,.w-inheritance-lab summary:focus-visible,.w-inheritance-lab [tabindex]:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
    ".w-inheritance-lab .il-parents{display:grid;grid-template-columns:1fr 1fr;gap:.45rem}",
    ".w-inheritance-lab .il-field{display:grid;gap:.2rem;min-width:0}",
    ".w-inheritance-lab .il-field label{font-size:.78rem;font-weight:700;color:var(--ink-2)}",
    ".w-inheritance-lab .il-field select{width:100%;min-height:40px;font:inherit;font-size:.86rem;font-weight:700;padding:.3rem .45rem;border:1.5px solid var(--line-strong);border-radius:var(--radius);background:var(--surface);color:var(--ink)}",
    ".w-inheritance-lab .il-slider{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.12rem .5rem;align-items:center;padding:.4rem .55rem;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius)}",
    ".w-inheritance-lab .il-slider label{font-size:.85rem;font-weight:700;color:var(--ink)}",
    ".w-inheritance-lab .il-slider output{font-variant-numeric:tabular-nums;font-weight:800;color:var(--accent-ink);white-space:nowrap;font-size:.86rem}",
    ".w-inheritance-lab .il-slider input[type='range']{grid-column:1/-1;width:100%;min-height:40px;margin:0;accent-color:var(--accent);cursor:pointer}",
    ".w-inheritance-lab .il-card{background:var(--surface-2);border:1px solid var(--line);border-left:4px solid var(--theme-d);border-radius:var(--radius);padding:.48rem .65rem;font-size:.86rem;line-height:1.44}",
    ".w-inheritance-lab .il-card--accent{background:var(--accent-soft);border-color:var(--accent);border-left-color:var(--accent)}",
    ".w-inheritance-lab .il-card--good{background:var(--good-soft);border-color:var(--good);border-left-color:var(--good)}",
    ".w-inheritance-lab .il-card--warn{background:var(--warn-soft);border-color:var(--warn);border-left-color:var(--warn)}",
    ".w-inheritance-lab .il-card--bad{background:var(--bad-soft);border-color:var(--bad);border-left-color:var(--bad)}",
    ".w-inheritance-lab .il-card p{margin:0}",
    ".w-inheritance-lab .il-table-wrap{overflow-x:auto;max-width:100%;border:1px solid var(--line-strong);border-radius:var(--radius);background:var(--surface)}",
    ".w-inheritance-lab .il-table{width:100%;border-collapse:collapse;font-size:.79rem;font-variant-numeric:tabular-nums;margin:0}",
    ".w-inheritance-lab .il-table th,.w-inheritance-lab .il-table td{padding:.28rem .38rem;border-bottom:1px solid var(--line);text-align:right;white-space:nowrap}",
    ".w-inheritance-lab .il-table th:first-child,.w-inheritance-lab .il-table td:first-child{text-align:left;white-space:normal}",
    ".w-inheritance-lab .il-table th{background:var(--surface-2);font-weight:700;color:var(--ink)}",
    ".w-inheritance-lab .il-table tr:last-child td{border-bottom:0;font-weight:800;background:var(--surface-2)}",
    ".w-inheritance-lab .il-hit{cursor:pointer}",
    ".w-inheritance-lab .wl-exam{font-size:.84rem;line-height:1.42}",
    ".w-inheritance-lab details{border:1px solid var(--line);border-radius:var(--radius);background:var(--surface);font-size:.84rem}",
    ".w-inheritance-lab details summary{cursor:pointer;font-weight:700;color:var(--accent-ink);min-height:40px;padding:.35rem .65rem;display:flex;align-items:center}",
    ".w-inheritance-lab details p{margin:0;padding:.4rem .65rem .55rem;border-top:1px solid var(--line);line-height:1.44;color:var(--ink-2)}",
    ".w-inheritance-lab .il-ref{font-size:.74rem;color:var(--muted);margin:0}",
    "@media(max-width:460px){.w-inheritance-lab .il-parents{grid-template-columns:1fr}.w-inheritance-lab .il-btn{font-size:.79rem;padding:.28rem .42rem}}",
    "@media(prefers-reduced-motion:reduce){.w-inheritance-lab *{transition:none!important;animation:none!important}}"
  ].join("\n");

  var T = {
    tabsAria: L("Inheritance lab tabs", "遺伝ラボのタブ", "遺傳實驗室分頁", "유전 실험실 탭"),
    tab0: L("1. Monohybrid & pedigree", "1. 単性雑種・家系図", "1. 單基因雜交與譜系圖", "1. 단일 유전과 가계도"),
    tab1: L("2. Dihybrid, linkage & χ²", "2. 二遺伝子雑種・連鎖・χ²", "2. 雙基因雜交、連鎖與 χ²", "2. 양성 잡종, 연관 및 χ²"),
    ahl: L("AHL", "AHL", "AHL", "AHL"),
    exam: L("Exam", "試験の要点", "考試要點", "시험 핵심"),
    more: L("More detail", "くわしく見る", "更多資料", "자세히 보기"),

    /* ---- Tab 0 ---- */
    modeCross: L("Punnett crosses", "交配表 (Punnett)", "龐氏方格交配", "퍼넷 사각형 교배"),
    modePed: L("Pedigree checker", "家系図判定", "譜系圖推論測驗", "가계도 판별기"),
    p1Lbl: L("Parent 1 genotype", "親1の遺伝子型", "親代 1 基因型", "부모 1 유전자형"),
    p2Lbl: L("Parent 2 genotype", "親2の遺伝子型", "親代 2 基因型", "부모 2 유전자형"),
    p1Gam: L("Parent 1 gametes", "親1の配偶子", "親代 1 配子", "부모 1 생식세포"),
    p2Gam: L("Parent 2 gametes", "親2の配偶子", "親代 2 配子", "부모 2 생식세포"),
    phenoRatio: L("Phenotype ratios", "表現型比", "表現型比例", "표현형 비율"),
    genoRatio: L("Genotype ratios", "遺伝子型比", "基因型比例", "유전자형 비율"),
    aria0Cross: L("2 by 2 Punnett square and offspring phenotype ratio chart", "2×2パネットの方形と表現型比グラフ", "2×2 龐氏方格與子代表現型比例圖", "2×2 퍼넷 사각형과 자손 표현형 비율 그래프"),
    aria0Ped: L("Interactive pedigree chart for deducing mode of inheritance", "遺伝様式を推定する家系図チャート", "互動式譜系圖用於推論遺傳模式", "유전 방식을 추론하는 대화형 가계도"),

    presets: {
      pku: {
        btn: L("PKU (recessive)", "PKU (潜性)", "苯丙酮尿症 (隱性)", "PKU (열성)"),
        desc: L("<b>Phenylketonuria (PKU — autosomal recessive, D3.2.7):</b> Allele <b>P</b> codes for functional phenylalanine hydroxylase; <b>pp</b> causes accumulation of phenylalanine unless treated with a low-phenylalanine diet.", "<b>フェニルケトン尿症（PKU・常染色体潜性遺伝、D3.2.7）：</b>対立遺伝子 <b>P</b> は正常な酵素をつくり、<b>pp</b> のときフェニルアラニンが蓄積します（食事療法で予防可能）。", "<b>苯丙酮尿症（PKU，常染色體隱性，D3.2.7）：</b>等位基因 <b>P</b> 編碼正常苯丙氨酸羥化酶；純合隱性 <b>pp</b> 需以低苯丙氨酸飲食預防腦損傷。", "<b>페닐케톤뇨증(PKU, 상염색체 열성, D3.2.7):</b> 대립 유전자 <b>P</b>는 정상 효소를 만들며, 열성 동형접합 <b>pp</b>는 저페닐알라닌 식단으로 관리한다.")
      },
      abo: {
        btn: L("ABO blood", "ABO式血液型", "ABO 血型", "ABO 혈액형"),
        desc: L("<b>ABO blood groups (multiple alleles &amp; codominance, D3.2.9):</b> Three alleles exist (<b>Iᴬ, Iᴮ, i</b>). Iᴬ and Iᴮ are completely dominant over i, and <b>codominant</b> with each other (IᴬIᴮ expresses both A and B glycoproteins).", "<b>ABO式血液型（複対立遺伝子と共顕性、D3.2.9）：</b>3つの対立遺伝子（<b>Iᴬ, Iᴮ, i</b>）があり、Iᴬ・Iᴮはiに対して顕性、IᴬとIᴮは<b>共顕性 (codominance)</b> です。", "<b>ABO 血型（複等位基因與共顯性，D3.2.9）：</b>基因庫有三個等位基因（<b>Iᴬ, Iᴮ, i</b>）。Iᴬ 與 Iᴮ 對 i 為完全顯性，彼此之間呈<b>共顯性 (codominance)</b>，IᴬIᴮ 同時表現 A 與 B 抗原。", "<b>ABO 혈액형(복대립 유전과 공동 우성, D3.2.9):</b> 세 대립 유전자(<b>Iᴬ, Iᴮ, i</b>)가 있으며 Iᴬ와 Iᴮ는 i에 대해 완전 우성이고 서로 <b>공동 우성(codominance)</b>이다.")
      },
      mir: {
        btn: L("Mirabilis (incomplete)", "オシロイバナ (不完全)", "紫茉莉 (不完全顯性)", "분꽃 (불완전 우성)"),
        desc: L("<b><i>Mirabilis jalapa</i> (incomplete dominance, D3.2.10):</b> Heterozygote <b>CᴿCᵂ</b> has an intermediate <b>pink</b> petal phenotype between homozygous red (CᴿCᴿ) and white (CᵂCᵂ).", "<b>オシロイバナ（不完全顕性、D3.2.10）：</b>ヘテロ接合体 <b>CᴿCᵂ</b> は赤 (CᴿCᴿ) と白 (CᵂCᵂ) の中間である<b>ピンク</b>の花になります。", "<b>紫茉莉（<i>Mirabilis jalapa</i>，不完全顯性，D3.2.10）：</b>雜合子 <b>CᴿCᵂ</b> 呈介於紅花 (CᴿCᴿ) 與白花 (CᵂCᵂ) 之間的<b>粉紅色</b>中間表型。", "<b>분꽃(<i>Mirabilis jalapa</i>, 불완전 우성, D3.2.10):</b> 이형접합 <b>CᴿCᵂ</b>는 빨간색(CᴿCᴿ)과 흰색(CᵂCᵂ)의 중간인 <b>분홍색</b> 표현형을 나타낸다.")
      },
      haem: {
        btn: L("Haemophilia (X-linked)", "血友病 (伴性)", "血友病 (X 連鎖)", "혈우병 (반성 유전)"),
        desc: L("<b>Haemophilia (X-linked recessive, D3.2.12):</b> Clotting Factor VIII gene is on the X chromosome (<b>Xᴴ, Xʰ</b>). Males have one X (hemizygous), so carrier mothers (XᴴXʰ) pass haemophilia to 50% of sons.", "<b>血友病（X連鎖潜性遺伝、D3.2.12）：</b>凝固第VIII因子遺伝子はX染色体上にあります（<b>Xᴴ, Xʰ</b>）。男性はXを1本しかもたないため、保因者の母から息子の50%に遺伝します。", "<b>血友病（X 連鎖隱性，D3.2.12）：</b>凝血因子 VIII 基因位於 X 染色體上（<b>Xᴴ, Xʰ</b>）。男性只有一條 X 染色體，因此攜帶者母親（XᴴXʰ）有 50% 機會將血友病傳給兒子。", "<b>혈우병(X 염색체 연관 열성, D3.2.12):</b> 혈액 응고 인자 VIII 유전자가 X 염색체에 있다(<b>Xᴴ, Xʰ</b>). 남성은 X 염색체가 1개뿐이므로 보인자 어머니가 아들의 50%에게 전달한다.")
      }
    },

    /* Phenotype labels */
    phUnaff: L("Unaffected", "非発症", "未患病", "정상"),
    phCarr: L("Carrier", "保因者", "攜帶者", "보인자"),
    phAff: L("Affected (PKU)", "発症 (PKU)", "患病 (PKU)", "발현 (PKU)"),
    phBloodA: L("Type A", "A型", "A 型", "A형"),
    phBloodB: L("Type B", "B型", "B 型", "B형"),
    phBloodAB: L("Type AB", "AB型", "AB 型", "AB형"),
    phBloodO: L("Type O", "O型", "O 型", "O형"),
    phRed: L("Red", "赤", "紅花", "빨강"),
    phPink: L("Pink", "ピンク", "粉紅花", "분홍"),
    phWhite: L("White", "白", "白花", "흰색"),
    phHaemUnaffF: L("Unaffected ♀", "非発症 ♀", "正常女性 ♀", "정상 딸 ♀"),
    phHaemCarrF: L("Carrier ♀", "保因者 ♀", "攜帶者女性 ♀", "보인자 딸 ♀"),
    phHaemAffF: L("Affected ♀", "発症 ♀", "患病女性 ♀", "혈우병 딸 ♀"),
    phHaemUnaffM: L("Unaffected ♂", "非発症 ♂", "正常男性 ♂", "정상 아들 ♂"),
    phHaemAffM: L("Affected ♂", "発症 ♂", "患病男性 ♂", "혈우병 아들 ♂"),

    /* Pedigree Checker */
    pedBtns: [
      L("Sample A", "家系図 A", "譜系圖 A", "가계도 A"),
      L("Sample B", "家系図 B", "譜系圖 B", "가계도 B"),
      L("Sample C", "家系図 C", "譜系圖 C", "가계도 C")
    ],
    pedPrompt: L("Deduce the inheritance mode (click any individual to inspect):", "遺伝様式を判定しよう（各個人をクリックして遺伝子型を確認）：", "推論遺傳模式（點擊任何個體查看基因型）：", "유전 방식을 추론해 보세요(각 개체를 클릭해 유전자형 확인):"),
    modeAD: L("Autosomal dominant", "常染色体顕性", "常染色體顯性", "상염색체 우성"),
    modeAR: L("Autosomal recessive", "常染色体潜性", "常染色體隱性", "상염색체 열성"),
    modeXR: L("X-linked recessive", "X連鎖潜性", "X 連鎖隱性", "X 연관 열성"),
    pedLegM: L("Male □ / Female ○", "男性 □ / 女性 ○", "男性 □ / 女性 ○", "남성 □ / 여성 ○"),
    pedLegAff: L("Shaded = affected", "塗りつぶし = 発症", "實心 = 患病", "색칠 = 형질 발현"),
    pedSelGeno: L("Individual {id}: {g}", "個体 {id}: {g}", "個體 {id}：{g}", "개체 {id}: {g}"),
    pedA: {
      correct: "ar",
      feedback: {
        ar: L("<b>Correct — Autosomal recessive!</b> Unaffected parents <b>I-1 &amp; I-2</b> have an affected daughter <b>II-2</b>, proving the trait is <b>recessive</b> (both parents are Aa carriers). Because <b>II-2</b> is an affected female with an unaffected father (<b>I-1</b>), X-linked recessive is ruled out.", "<b>正解 — 常染色体潜性遺伝！</b>非発症の両親 <b>I-1・I-2</b> から発症した娘 <b>II-2</b> が生まれているため<b>潜性</b>です（両親ともAa）。父 I-1 が非発症なのでX連鎖潜性ではありません。", "<b>正確 — 常染色體隱性遺傳！</b>未患病父母 <b>I-1 與 I-2</b> 生出患病女兒 <b>II-2</b>，證明為<b>隱性</b>（父母皆為 Aa 攜帶者）。患病女兒 II-2 的父親 I-1 正常，排除 X 連鎖隱性。", "<b>정답 — 상염색체 열성 유전!</b> 정상 부모 <b>I-1과 I-2</b>에게서 발현 딸 <b>II-2</b>가 태어났으므로 <b>열성</b>이다(부모 모두 Aa). 딸 II-2의 아버지 I-1이 정상이므로 X 연관 열성은 아니다."),
        ad: L("<b>Ruled out (Autosomal dominant):</b> If it were dominant, affected child <b>II-2</b> would need at least one affected parent, yet both <b>I-1 &amp; I-2</b> are unaffected.", "<b>否定（常染色体顕性）：</b>顕性なら発症した子 <b>II-2</b> の親のどちらかが発症しているはずですが、両親とも非発症です。", "<b>排除（常染色體顯性）：</b>若為顯性，患病子女 <b>II-2</b> 至少有一方親代必須患病，但父母皆正常。", "<b>기각(상염색체 우성):</b> 우성이라면 발현 자녀 <b>II-2</b>의 부모 중 최소 한 명이 발현되어야 하지만 둘 다 정상이다."),
        xr: L("<b>Ruled out (X-linked recessive):</b> An affected daughter (<b>II-2</b>, XᵃXᵃ) must inherit one Xᵃ from her father <b>I-1</b>, so <b>I-1</b> would have to be affected — yet he is unaffected.", "<b>否定（X連鎖潜性）：</b>発症した娘 <b>II-2 (XᵃXᵃ)</b> は父 <b>I-1</b> からもXᵃを受け取るため父が発症するはずですが、I-1は非発症です。", "<b>排除（X 連鎖隱性）：</b>患病女兒 <b>II-2 (XᵃXᵃ)</b> 必須從父親 <b>I-1</b> 遺傳一條 Xᵃ，父親理應患病，但 I-1 正常。", "<b>기각(X 연관 열성):</b> 발현 딸 <b>II-2(XᵃXᵃ)</b>는 아버지 <b>I-1</b>에게서도 Xᵃ를 받아야 하므로 아버지가 발현되어야 하지만 정상이므로 모순이다.")
      }
    },
    pedB: {
      correct: "ad",
      feedback: {
        ad: L("<b>Correct — Autosomal dominant!</b> Affected parents <b>I-1 &amp; I-2</b> have an unaffected daughter (<b>II-2</b>, aa) and unaffected son (<b>II-4</b>), proving both parents carry a hidden recessive allele (Aa × Aa) and the trait is <b>dominant</b>.", "<b>正解 — 常染色体顕性遺伝！</b>発症した両親 <b>I-1・I-2</b> から非発症の子 <b>II-2・II-4</b> (aa) が生まれているため、両親ともAaで形質は<b>顕性</b>です。", "<b>正確 — 常染色體顯性遺傳！</b>患病父母 <b>I-1 與 I-2</b> 生出未患病子女（<b>II-2</b> 與 <b>II-4</b>，aa），證明父母皆為 Aa 雜合子，性狀為<b>顯性</b>。", "<b>정답 — 상염색체 우성 유전!</b> 발현 부모 <b>I-1과 I-2</b>에게서 정상 자녀(<b>II-2, II-4</b>, aa)가 태어났으므로 두 부모 모두 Aa이며 형질은 <b>우성</b>이다."),
        ar: L("<b>Ruled out (Autosomal recessive):</b> If it were recessive, two affected parents (<b>I-1 &amp; I-2</b>, aa × aa) could only have affected children — yet <b>II-2 &amp; II-4</b> are unaffected.", "<b>否定（常染色体潜性）：</b>潜性なら発症した両親（aa × aa）から生まれる子は全員発症するはずですが、II-2・II-4は非発症です。", "<b>排除（常染色體隱性）：</b>若為隱性，兩位患病父母（aa × aa）只可能生出患病子女，與正常的 II-2 和 II-4 矛盾。", "<b>기각(상염색체 열성):</b> 열성이라면 발현 부모(aa × aa) 사이에서는 모두 발현 자녀만 나와야 하지만 II-2, II-4가 정상이다."),
        xr: L("<b>Ruled out (X-linked recessive):</b> Two affected parents (XᵃY × XᵃXᵃ) cannot have unaffected offspring, yet <b>II-2 &amp; II-4</b> are unaffected.", "<b>否定（X連鎖潜性）：</b>発症した両親（XᵃY × XᵃXᵃ）から非発症の子 II-2・II-4 は生まれません。", "<b>排除（X 連鎖隱性）：</b>兩位患病父母（XᵃY × XᵃXᵃ）不可能生出正常子女。", "<b>기각(X 연관 열성):</b> X 연관 열성 부모(XᵃY × XᵃXᵃ)에게서는 정상 자녀가 나올 수 없다.")
      }
    },
    pedC: {
      correct: "xr",
      feedback: {
        xr: L("<b>Correct — X-linked recessive!</b> Unaffected parents <b>I-1 &amp; I-2</b> have affected son <b>II-2</b> (proving recessive). Only males are affected (<b>II-2, III-2</b>), transmitted through unaffected carrier mothers (<b>I-2, II-3</b>: XᴴXʰ).", "<b>正解 — X連鎖潜性遺伝！</b>非発症の両親から発症した息子 <b>II-2</b> が生まれているため潜性です。発症は男性のみ（<b>II-2, III-2</b>）で、非発症の保因者母（<b>I-2, II-3</b>）を介して伝わっています。", "<b>正確 — X 連鎖隱性遺傳！</b>正常父母生出患病兒子 <b>II-2</b>（證明隱性），且所有患病者均為男性（<b>II-2、III-2</b>），經由正常攜帶者母親（<b>I-2、II-3</b>：XᴴXʰ）遺傳。", "<b>정답 — X 연관 열성 유전!</b> 정상 부모에게서 발현 아들 <b>II-2</b>가 태어나 열성이며, 모든 발현자가 남성(<b>II-2, III-2</b>)이고 정상 보인자 어머니(<b>I-2, II-3</b>: XᴴXʰ)를 거쳐 전달된다."),
        ad: L("<b>Ruled out (Autosomal dominant):</b> Affected son <b>II-2</b> has two unaffected parents (<b>I-1 &amp; I-2</b>), impossible for a dominant allele.", "<b>否定（常染色体顕性）：</b>発症した子 <b>II-2</b> の両親がともに非発症なので顕性ではありません。", "<b>排除（常染色體顯性）：</b>患病兒子 <b>II-2</b> 的雙親皆正常，不可能是顯性遺傳。", "<b>기각(상염색체 우성):</b> 발현 아들 <b>II-2</b>의 두 부모가 모두 정상이므로 우성이 될 수 없다."),
        ar: L("<b>Less likely than X-linked recessive:</b> While autosomal recessive cannot be 100% ruled out without testing, all affected individuals are male (<b>II-2, III-2</b>) skipping generations via unaffected mothers (<b>I-2, II-3</b>) — the classic X-linked recessive pattern.", "<b>X連鎖潜性のほうが典型的：</b>理論上は常染色体潜性も完全には否定できませんが、発症者が男性のみ（II-2, III-2）で保因者の母（I-2, II-3）経由で隔世遺伝する典型的なX連鎖潜性パターンです。", "<b>較符合 X 連鎖隱性：</b>雖理論上常染色體隱性無法完全排除，但患病者全為男性（II-2、III-2）且經正常母親（I-2、II-3）隔代傳遞，正是典型的 X 連鎖隱性模式。", "<b>X 연관 열성이 더 전형적:</b> 상염색체 열성 가능성을 이론상 완전히 배제할 수는 없으나, 발현자가 모두 남성(II-2, III-2)이며 비발현 어머니(I-2, II-3)를 거쳐 세대를 건너뛰는 전형적 X 연관 열성 양상이다.")
      }
    },
    ex0: L("Use correct superscript notation: IᴬIᴮ (codominant), CᴿCᵂ (incomplete dominance), XᴴXʰ (X-linked). In pedigrees, unaffected parents having an affected child proves recessive; an affected female with an unaffected father rules out X-linked recessive.", "上付き表記を正確に：IᴬIᴮ（共顕性）、CᴿCᵂ（不完全顕性）、XᴴXʰ（X連鎖）。家系図では、非発症の両親から発症子→潜性、発症娘の父が非発症→X連鎖潜性を否定。", "正確使用上標：IᴬIᴮ（共顯性）、CᴿCᵂ（不完全顯性）、XᴴXʰ（X 連鎖）。譜系圖中，正常雙親生出患病子女＝隱性；患病女兒的父親正常＝排除 X 連鎖隱性。", "위첨자 표기를 정확히 쓰자(IᴬIᴮ 공동 우성, CᴿCᵂ 불완전 우성, XᴴXʰ 반성 유전). 가계도에서 정상 부모→발현 자녀는 열성, 발현 딸의 아버지가 정상이면 X 연관 열성을 기각한다."),
    md0: L("PKU is caused by a recessive loss-of-function allele: one dominant P allele produces sufficient phenylalanine hydroxylase enzyme to avoid symptoms. In ABO blood groups, Iᴬ and Iᴮ add different terminal sugars to red-cell glycoproteins whereas i adds neither.", "PKUは機能喪失型の潜性遺伝子が原因で、正常なPが1つあれば十分な酵素がつくられます。ABO式ではIᴬとIᴮが異なる糖鎖を赤血球膜タンパク質に付加し、iは付加しません。", "苯丙酮尿症源自隱性功能喪失等位基因，只要有一個顯性 P 基因即可合成足夠酶。ABO 血型中，Iᴬ 與 Iᴮ 分別在紅血球糖蛋白加上不同末端糖，i 則不添加。", "PKU는 열성 기능 상실 대립 유전자 때문이며 우성 대립 유전자 P가 하나만 있어도 정상 효소량이 충분하다. ABO 혈액형에서 Iᴬ와 Iᴮ는 적혈구 당단백질에 서로 다른 당을 붙인다."),
    ref0: L("Syllabus D3.2.7, D3.2.9, D3.2.10, D3.2.12, D3.2.13 (SL)", "シラバス D3.2.7, D3.2.9, D3.2.10, D3.2.12, D3.2.13 (SL)", "課程大綱 D3.2.7, D3.2.9, D3.2.10, D3.2.12, D3.2.13 (SL)", "교육과정 D3.2.7, D3.2.9, D3.2.10, D3.2.12, D3.2.13 (SL)"),

    /* ---- Tab 1: Dihybrid, Linkage & Chi-squared (AHL) ---- */
    modeF2: L("Unlinked F₂ (9:3:3:1)", "独立 F₂ (9:3:3:1)", "獨立 F₂ (9:3:3:1)", "독립 F₂ (9:3:3:1)"),
    modeUnlTC: L("Unlinked test cross (1:1:1:1)", "独立 検定交雑 (1:1:1:1)", "獨立測交 (1:1:1:1)", "독립 검정교배 (1:1:1:1)"),
    modeLinkTC: L("Linked test cross (AB/ab)", "連鎖 検定交雑 (AB/ab)", "連鎖測交 (AB/ab)", "연관 검정교배 (AB/ab)"),
    aria1F2: L("4 by 4 dihybrid Punnett square showing 9 to 3 to 3 to 1 ratio and chi-squared gauge", "二遺伝子雑種4×4交配表（9:3:3:1）とχ²グラフ", "4×4 雙基因龐氏方格（9:3:3:1）與卡方檢驗圖", "4×4 양성 잡종 퍼넷 사각형(9:3:3:1)과 카이제곱 그래프"),
    aria1TC: L("Chromosome assortment or crossing over diagram with observed vs expected offspring and chi-squared bar", "染色体の独立分配・乗換え図と観測値・期待値およびχ²棒グラフ", "染色體獨立分配或互換圖、觀察與期望後代及卡方檢驗柱狀圖", "염색체 독립 분배 또는 교차 그림과 관측·기대 자손 수 및 카이제곱 막대"),
    recombSl: L("Crossover / recombinant frequency", "組換え価 (crossover frequency)", "重組 / 互換頻率", "교차 / 재조합 빈도"),
    resampleBtn: L("Draw random sample", "無作為標本を抽出", "抽取隨機樣本", "무작위 표본 뽑기"),
    sampleSizeLbl: L("Total offspring N:", "総個体数 N:", "總後代數 N:", "전체 자손 수 N:"),
    parTag: L("Parental", "親型", "親本型", "부모형"),
    recTag: L("Recombinant", "組換え型", "重組型", "재조합형"),
    thClass: L("Class", "表現型", "類別", "표현형"),
    thType: L("Type", "型", "類型", "유형"),
    thO: L("O", "O", "O", "O"),
    thE: L("E", "E", "E", "E"),
    thC: L("(O−E)²/E", "(O−E)²/E", "(O−E)²/E", "(O−E)²/E"),
    totalRow: L("Total", "合計", "總計", "합계"),
    statLine: L("df = 3 · Critical value (p = 0.05) = 7.815", "df = 3 · 臨界値 (p = 0.05) = 7.815", "自由度 df = 3 · 臨界值 (p = 0.05) = 7.815", "자유도 df = 3 · 임계값 (p = 0.05) = 7.815"),
    critLbl: L("Crit = 7.815", "臨界値 = 7.815", "臨界值 = 7.815", "임계값 = 7.815"),
    critShort: L("crit 7.815", "臨界 7.815", "臨界 7.815", "임계 7.815"),
    decReject: L("χ² > 7.815 · Reject H₀", "χ² > 7.815 · H₀ 棄却", "χ² > 7.815 · 拒絕 H₀", "χ² > 7.815 · H₀ 기각"),
    decAccept: L("χ² ≤ 7.815 · Do not reject H₀", "χ² ≤ 7.815 · H₀ を棄却しない", "χ² ≤ 7.815 · 不拒絕 H₀", "χ² ≤ 7.815 · H₀ 기각 안 함"),
    meiosisUnlinked: L("2 chromosome pairs → independent assortment", "2対の染色体 → 独立の法則 (50%組換え)", "2 對染色體 → 獨立分配 (50% 重組)", "2쌍의 염색체 → 독립 분배 (재조합 50%)"),
    meiosisLinked: L("1 chromosome pair (AB/ab) → {r}% crossover", "1対の連鎖染色体 (AB/ab) → 組換え率 {r}%", "1 對連鎖染色體 (AB/ab) → 互換率 {r}%", "1쌍의 연관 염색체 (AB/ab) → 교차율 {r}%"),
    vRejectLink: L("<b>Reject H₀ (p &lt; 0.05):</b> χ² = {chi} &gt; 7.815 (df = 3). Observed counts deviate significantly from 1:1:1:1 — parental classes greatly exceed <b>recombinants ({r}%)</b>, indicating <b>autosomal gene linkage</b>.", "<b>帰無仮説 H₀ を棄却 (p &lt; 0.05)：</b>χ² = {chi} &gt; 7.815 (df = 3)。1:1:1:1 と有意に異なり、親型が<b>組換え型 ({r}%)</b> を大きく上回るため<b>常染色体連鎖 (autosomal linkage)</b> を示します。", "<b>拒絕虛無假說 H₀ (p &lt; 0.05)：</b>χ² = {chi} &gt; 7.815 (df = 3)。觀察值顯著偏離 1:1:1:1 —— 親本型遠多於<b>重組型 ({r}%)</b>，支持兩基因位於同一對染色體上（<b>常染色體連鎖</b>）。", "<b>귀무 가설 H₀ 기각(p &lt; 0.05):</b> χ² = {chi} &gt; 7.815 (df = 3). 관측값이 1:1:1:1에서 유의하게 벗어나 부모형이 <b>재조합형({r}%)</b>보다 훨씬 많으므로 <b>상염색체 연관(autosomal linkage)</b>을 시사한다."),
    vAcceptInd: L("<b>Do not reject H₀ (p &gt; 0.05):</b> χ² = {chi} ≤ 7.815 (df = 3). Observed counts are consistent with the expected Mendelian ratio under <b>independent assortment</b> (~{r}% recombinants).", "<b>H₀ を棄却できない (p &gt; 0.05)：</b>χ² = {chi} ≤ 7.815 (df = 3)。観測値は<b>独立の法則</b>（組換え型約{r}%）による期待比と矛盾しません。", "<b>未能拒絕 H₀ (p &gt; 0.05)：</b>χ² = {chi} ≤ 7.815 (df = 3)。觀察數據符合孟德爾<b>獨立分配定律</b>的期望比例（重組率約 {r}%）。", "<b>H₀ 기각 불가(p &gt; 0.05):</b> χ² = {chi} ≤ 7.815 (df = 3). 관측값은 <b>독립의 법칙</b>에 따른 기대 비율과 일치한다(재조합형 ~{r}%)."),
    vRejectF2: L("<b>Reject H₀ (p &lt; 0.05):</b> χ² = {chi} &gt; 7.815 (df = 3). Significant deviation from 9:3:3:1.", "<b>H₀ を棄却 (p &lt; 0.05)：</b>χ² = {chi} &gt; 7.815 (df = 3)。9:3:3:1 から有意に逸脱しています。", "<b>拒絕 H₀ (p &lt; 0.05)：</b>χ² = {chi} &gt; 7.815 (df = 3)。結果顯著偏離 9:3:3:1。", "<b>H₀ 기각(p &lt; 0.05):</b> χ² = {chi} &gt; 7.815 (df = 3). 9:3:3:1 비율에서 유의하게 벗어난다."),
    vAcceptF2: L("<b>Do not reject H₀ (p &gt; 0.05):</b> χ² = {chi} ≤ 7.815 (df = 3). Observed counts fit the expected <b>9:3:3:1</b> ratio from <b>independent assortment</b>.", "<b>H₀ を棄却できない (p &gt; 0.05)：</b>χ² = {chi} ≤ 7.815 (df = 3)。観測値は<b>独立の法則</b>による <b>9:3:3:1</b> の期待比に一致します。", "<b>未能拒絕 H₀ (p &gt; 0.05)：</b>χ² = {chi} ≤ 7.815 (df = 3)。觀察數據符合<b>獨立分配定律</b>預期的 <b>9:3:3:1</b> 比例。", "<b>H₀ 기각 불가(p &gt; 0.05):</b> χ² = {chi} ≤ 7.815 (df = 3). 관측값이 <b>독립의 법칙</b>에 따른 <b>9:3:3:1</b> 기대 비율에 부합한다."),
    ex1: L("Unlinked dihybrid crosses give 9:3:3:1 (F₂) or 1:1:1:1 (test cross; 50% recombinants). Linked genes (AB/ab) yield >50% parental and <50% recombinant offspring via crossing over. Use df = 3 and critical χ² = 7.815 (p = 0.05).", "独立二遺伝子雑種は 9:3:3:1（F₂）または 1:1:1:1（検定交雑・組換え50%）。連鎖遺伝子 (AB/ab) では親型 > 50%・組換え型 < 50% になる。検定は df = 3・臨界値 7.815 (p = 0.05)。", "非連鎖雙基因雜交產生 9:3:3:1（F₂）或 1:1:1:1（測交，重組型占 50%）。連鎖基因 (AB/ab) 經互換產生多於 50% 親本型與少於 50% 重組型。卡方檢驗以 df = 3、臨界值 7.815 (p = 0.05) 判斷。", "연관되지 않은 양성 잡종은 9:3:3:1(F₂) 또는 1:1:1:1(검정교배, 재조합 50%)을 보인다. 연관 유전자(AB/ab)는 교차에 의해 부모형 > 50%, 재조합형 < 50%가 된다. 카이제곱 검정은 df = 3, 임계값 7.815(p = 0.05)를 사용한다."),
    md1: L("In a linked test cross (AB/ab × ab/ab), crossing over between non-sister chromatids in prophase I exchanges segments between loci A and B, forming recombinant Ab and aB gametes. When loci are far apart or unlinked, recombinant frequency approaches 50%, making χ² drop below 7.815 so independent assortment cannot be rejected.", "連鎖した検定交雑（AB/ab × ab/ab）では、第一減数分裂前期の非姉妹染色分体間の乗換えによって組換え型配偶子（Ab, aB）が生じます。遺伝子座間が離れると組換え率は50%に近づき、χ² < 7.815 となって独立分配と区別できなくなります。", "在連鎖測交（AB/ab × ab/ab）中，減數分裂前期 I 非姊妹染色單體之間的互換產生重組配子 Ab 與 aB。若基因座距離較遠，重組率趨近 50%，χ² 降至 7.815 以下，便無法拒絕獨立分配的虛無假說。", "연관 검정교배(AB/ab × ab/ab)에서는 감수 1분열 전기 비자매 염색분체 간 교차로 재조합 생식세포(Ab, aB)가 생긴다. 두 유전자좌가 멀수록 재조합 빈도가 50%에 가까워져 χ²가 7.815 미만으로 내려간다."),
    ref1: L("Syllabus D3.2.16, D3.2.17, D3.2.19, D3.2.20, D3.2.21 (AHL)", "シラバス D3.2.16, D3.2.17, D3.2.19, D3.2.20, D3.2.21 (AHL)", "課程大綱 D3.2.16, D3.2.17, D3.2.19, D3.2.20, D3.2.21 (AHL)", "교육과정 D3.2.16, D3.2.17, D3.2.19, D3.2.20, D3.2.21 (AHL)")
  };

  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function f1(x) { return Math.round(x * 10) / 10; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fmt(s, v) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return v && v[k] != null ? v[k] : m; }); }
  function mk(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* Format genotype strings with clean Unicode superscripts or SVG tspans */
  function svgAllele(txt) {
    return esc(dispGeno(txt));
  }

  function dispGeno(g) {
    return g.replace(/IA/g, "Iᴬ").replace(/IB/g, "Iᴮ").replace(/CR/g, "Cᴿ").replace(/CW/g, "Cᵂ").replace(/XH/g, "Xᴴ").replace(/Xh/g, "Xʰ");
  }

  var CROSS_DATA = {
    pku: {
      p1List: ["PP", "Pp", "pp"],
      p2List: ["PP", "Pp", "pp"],
      gametes: function (g) { return [g.slice(0, 1), g.slice(1, 2)]; },
      combine: function (a, b) {
        var pair = [a, b].sort(); // 'P' < 'p'
        return pair[0] + pair[1];
      },
      pheno: function (g) {
        if (g === "PP") return { key: "unaff", lbl: T.phUnaff, fill: "var(--good-soft)", stroke: "var(--good)" };
        if (g === "Pp") return { key: "carr", lbl: T.phCarr, fill: "var(--warn-soft)", stroke: "var(--warn)" };
        return { key: "aff", lbl: T.phAff, fill: "var(--bad-soft)", stroke: "var(--bad)" };
      }
    },
    abo: {
      p1List: ["IAIA", "IAi", "IBIB", "IBi", "IAIB", "ii"],
      p2List: ["IAIA", "IAi", "IBIB", "IBi", "IAIB", "ii"],
      gametes: function (g) {
        if (g === "IAIA") return ["IA", "IA"];
        if (g === "IAi") return ["IA", "i"];
        if (g === "IBIB") return ["IB", "IB"];
        if (g === "IBi") return ["IB", "i"];
        if (g === "IAIB") return ["IA", "IB"];
        return ["i", "i"];
      },
      combine: function (a, b) {
        var ord = { IA: 0, IB: 1, i: 2 };
        var arr = [a, b].sort(function (u, v) { return ord[u] - ord[v]; });
        return arr[0] + arr[1];
      },
      pheno: function (g) {
        if (g === "IAIA" || g === "IAi") return { key: "A", lbl: T.phBloodA, fill: "var(--theme-a-soft)", stroke: "var(--theme-a)" };
        if (g === "IBIB" || g === "IBi") return { key: "B", lbl: T.phBloodB, fill: "var(--theme-c-soft)", stroke: "var(--theme-c)" };
        if (g === "IAIB") return { key: "AB", lbl: T.phBloodAB, fill: "var(--ahl-soft)", stroke: "var(--ahl)" };
        return { key: "O", lbl: T.phBloodO, fill: "var(--surface-2)", stroke: "var(--line-strong)" };
      }
    },
    mir: {
      p1List: ["CRCR", "CRCW", "CWCW"],
      p2List: ["CRCR", "CRCW", "CWCW"],
      gametes: function (g) { return [g.slice(0, 2), g.slice(2, 4)]; },
      combine: function (a, b) {
        var ord = { CR: 0, CW: 1 };
        var arr = [a, b].sort(function (u, v) { return ord[u] - ord[v]; });
        return arr[0] + arr[1];
      },
      pheno: function (g) {
        if (g === "CRCR") return { key: "red", lbl: T.phRed, fill: "var(--theme-b-soft)", stroke: "var(--theme-b)" };
        if (g === "CRCW") return { key: "pink", lbl: T.phPink, fill: "var(--ahl-soft)", stroke: "var(--ahl)" };
        return { key: "white", lbl: T.phWhite, fill: "var(--surface)", stroke: "var(--line-strong)" };
      }
    },
    haem: {
      p1List: ["XHXH", "XHXh", "XhXh"],
      p2List: ["XHY", "XhY"],
      gametes: function (g) {
        if (g === "XHY") return ["XH", "Y"];
        if (g === "XhY") return ["Xh", "Y"];
        return [g.slice(0, 2), g.slice(2, 4)];
      },
      combine: function (a, b) {
        var ord = { XH: 0, Xh: 1, Y: 2 };
        var arr = [a, b].sort(function (u, v) { return ord[u] - ord[v]; });
        return arr[0] + arr[1];
      },
      pheno: function (g) {
        if (g === "XHXH") return { key: "uf", lbl: T.phHaemUnaffF, fill: "var(--good-soft)", stroke: "var(--good)" };
        if (g === "XHXh") return { key: "cf", lbl: T.phHaemCarrF, fill: "var(--warn-soft)", stroke: "var(--warn)" };
        if (g === "XhXh") return { key: "af", lbl: T.phHaemAffF, fill: "var(--bad-soft)", stroke: "var(--bad)" };
        if (g === "XHY") return { key: "um", lbl: T.phHaemUnaffM, fill: "var(--good-soft)", stroke: "var(--good)" };
        return { key: "am", lbl: T.phHaemAffM, fill: "var(--bad-soft)", stroke: "var(--bad)" };
      }
    }
  };

  var PEDS = {
    a: {
      nodes: [
        { id: "I-1", x: 145, y: 58, sex: "M", aff: false, g: "Aa" },
        { id: "I-2", x: 245, y: 58, sex: "F", aff: false, g: "Aa" },
        { id: "II-1", x: 95, y: 144, sex: "M", aff: false, g: "AA / Aa" },
        { id: "II-2", x: 175, y: 144, sex: "F", aff: true, g: "aa" },
        { id: "II-3", x: 255, y: 144, sex: "F", aff: false, g: "AA / Aa" },
        { id: "II-4", x: 345, y: 144, sex: "M", aff: false, g: "AA / Aa" },
        { id: "III-1", x: 265, y: 226, sex: "F", aff: false, g: "AA / Aa" },
        { id: "III-2", x: 335, y: 226, sex: "M", aff: false, g: "AA / Aa" }
      ],
      marriages: [["I-1", "I-2"], ["II-3", "II-4"]],
      children: [
        { parents: ["I-1", "I-2"], kids: ["II-1", "II-2", "II-3"] },
        { parents: ["II-3", "II-4"], kids: ["III-1", "III-2"] }
      ]
    },
    b: {
      nodes: [
        { id: "I-1", x: 145, y: 58, sex: "M", aff: true, g: "Aa" },
        { id: "I-2", x: 245, y: 58, sex: "F", aff: true, g: "Aa" },
        { id: "II-1", x: 95, y: 144, sex: "M", aff: true, g: "Aa" },
        { id: "II-2", x: 175, y: 144, sex: "F", aff: false, g: "aa" },
        { id: "II-3", x: 255, y: 144, sex: "F", aff: true, g: "AA / Aa" },
        { id: "II-4", x: 345, y: 144, sex: "M", aff: false, g: "aa" },
        { id: "II-0", x: 40, y: 144, sex: "F", aff: false, g: "aa" },
        { id: "III-1", x: 48, y: 226, sex: "F", aff: true, g: "Aa" },
        { id: "III-2", x: 108, y: 226, sex: "M", aff: false, g: "aa" }
      ],
      marriages: [["I-1", "I-2"], ["II-0", "II-1"]],
      children: [
        { parents: ["I-1", "I-2"], kids: ["II-1", "II-2", "II-3", "II-4"] },
        { parents: ["II-0", "II-1"], kids: ["III-1", "III-2"] }
      ]
    },
    c: {
      nodes: [
        { id: "I-1", x: 145, y: 58, sex: "M", aff: false, g: "XᴴY" },
        { id: "I-2", x: 245, y: 58, sex: "F", aff: false, g: "XᴴXʰ" },
        { id: "II-1", x: 100, y: 144, sex: "M", aff: false, g: "XᴴY" },
        { id: "II-2", x: 178, y: 144, sex: "M", aff: true, g: "XʰY" },
        { id: "II-3", x: 256, y: 144, sex: "F", aff: false, g: "XᴴXʰ" },
        { id: "II-4", x: 345, y: 144, sex: "M", aff: false, g: "XᴴY" },
        { id: "III-1", x: 265, y: 226, sex: "F", aff: false, g: "XᴴXᴴ / XᴴXʰ" },
        { id: "III-2", x: 335, y: 226, sex: "M", aff: true, g: "XʰY" }
      ],
      marriages: [["I-1", "I-2"], ["II-3", "II-4"]],
      children: [
        { parents: ["I-1", "I-2"], kids: ["II-1", "II-2", "II-3"] },
        { parents: ["II-3", "II-4"], kids: ["III-1", "III-2"] }
      ]
    }
  };

  function injectCss() {
    if (typeof document === "undefined") return;
    if (document.getElementById && document.getElementById(CSS_ID)) return;
    var head = document.head || (document.getElementsByTagName && document.getElementsByTagName("head")[0]) || document.documentElement;
    if (!head) return;
    var st = document.createElement("style");
    st.id = CSS_ID;
    st.textContent = CSS;
    head.appendChild(st);
  }

  function mount(el, ctx) {
    injectCss();
    if (el.classList) el.classList.add("w-inheritance-lab");
    else el.className = (el.className ? el.className + " " : "") + "w-inheritance-lab";

    var lang = (ctx && ctx.lang) || "en";
    var t = (ctx && typeof ctx.t === "function") ? ctx.t : function (o) {
      if (o == null) return "";
      if (typeof o === "string") return o;
      return o[lang] || o.en || "";
    };
    var opt = (ctx && ctx.options) || {};
    var tab = (typeof opt.tab === "number" && opt.tab >= 0 && opt.tab <= 1) ? Math.floor(opt.tab) : 0;
    var dead = false;

    /* State Tab 0 */
    var t0Mode = "cross"; // "cross" | "ped"
    var t0Preset = "pku";
    var t0P1 = "Pp", t0P2 = "Pp";
    var t0Ped = "a";
    var t0PedGuess = null;
    var t0SelNode = "II-2";

    /* State Tab 1 */
    var t1Mode = "linked"; // "f2" | "unlinked" | "linked"
    var t1Recomb = 16; // 0..50 %
    var t1N = 200; // 100 | 200 | 400
    var t1UnlSample = [52, 47, 53, 48];
    var t1F2Sample = [114, 38, 35, 13];

    el.innerHTML = "";
    var wl = mk("div", "wl");
    el.appendChild(wl);

    var tablist = mk("div", "wl-tabs");
    tablist.setAttribute("role", "tablist");
    tablist.setAttribute("aria-label", t(T.tabsAria));
    wl.appendChild(tablist);

    var stage = mk("div", "wl-stage");
    var svgHost = mk("div", "");
    var leg = mk("ul", "wl-legend");
    stage.appendChild(svgHost);
    stage.appendChild(leg);
    wl.appendChild(stage);

    var panel = mk("div", "wl-panel");
    wl.appendChild(panel);

    var tabDefs = [
      { label: t(T.tab0), ahl: false },
      { label: t(T.tab1), ahl: true }
    ];
    var tabBtns = tabDefs.map(function (td, i) {
      var b = mk("button", "");
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", i === tab ? "true" : "false");
      b.setAttribute("tabindex", i === tab ? "0" : "-1");
      var sp = mk("span", "");
      sp.textContent = td.label;
      b.appendChild(sp);
      if (td.ahl) {
        var badge = mk("span", "il-ahl");
        badge.textContent = t(T.ahl);
        b.appendChild(badge);
      }
      b.addEventListener("click", function () { setTab(i); });
      tablist.appendChild(b);
      return b;
    });

    function onTabKey(e) {
      var k = e && e.key;
      var nx = -1;
      if (k === "ArrowRight" || k === "ArrowLeft") nx = (tab + 1) % 2;
      else if (k === "Home") nx = 0;
      else if (k === "End") nx = 1;
      if (nx >= 0) {
        if (e.preventDefault) e.preventDefault();
        setTab(nx);
        if (tabBtns[nx] && tabBtns[nx].focus) tabBtns[nx].focus();
      }
    }
    tablist.addEventListener("keydown", onTabKey);

    function legSolid(col, text) {
      var li = mk("li", "");
      li.innerHTML = '<i style="background:' + col + ';border-color:var(--line-strong)"></i><span>' + esc(text) + "</span>";
      return li;
    }

    var E = {};

    function applyPresetDefaults(pk) {
      t0Preset = pk;
      if (pk === "pku") { t0P1 = "Pp"; t0P2 = "Pp"; }
      else if (pk === "abo") { t0P1 = "IAi"; t0P2 = "IBi"; }
      else if (pk === "mir") { t0P1 = "CRCW"; t0P2 = "CRCW"; }
      else { t0P1 = "XHXh"; t0P2 = "XHY"; }
    }

    /* ==================== TAB 0 ==================== */
    function buildTab0Panel() {
      panel.innerHTML = "";
      E = {};

      var modeRow = mk("div", "il-row");
      var bCross = mk("button", "il-btn", esc(t(T.modeCross))); bCross.type = "button";
      var bPed = mk("button", "il-btn", esc(t(T.modePed))); bPed.type = "button";
      bCross.addEventListener("click", function () { t0Mode = "cross"; buildTab0Panel(); drawTab0(); });
      bPed.addEventListener("click", function () { t0Mode = "ped"; buildTab0Panel(); drawTab0(); });
      modeRow.appendChild(bCross); modeRow.appendChild(bPed);
      panel.appendChild(modeRow);
      E.bCross = bCross; E.bPed = bPed;

      if (t0Mode === "cross") {
        var preRow = mk("div", "il-row");
        E.preBtns = {};
        ["pku", "abo", "mir", "haem"].forEach(function (pk) {
          var b = mk("button", "il-pill", esc(t(T.presets[pk].btn)));
          b.type = "button";
          b.addEventListener("click", function () {
            applyPresetDefaults(pk);
            buildTab0Panel();
            drawTab0();
          });
          preRow.appendChild(b);
          E.preBtns[pk] = b;
        });
        panel.appendChild(preRow);

        var parBox = mk("div", "il-parents");
        var cfg = CROSS_DATA[t0Preset];

        function mkSel(lblText, list, curVal, onChg) {
          var wrap = mk("div", "il-field");
          var l = mk("label", ""); l.textContent = lblText;
          var sel = document.createElement("select");
          sel.setAttribute("aria-label", lblText);
          list.forEach(function (g) {
            var o = document.createElement("option");
            o.value = g;
            o.textContent = dispGeno(g);
            if (g === curVal) o.selected = true;
            sel.appendChild(o);
          });
          sel.addEventListener("change", function () { onChg(sel.value); });
          wrap.appendChild(l); wrap.appendChild(sel);
          return { wrap: wrap, sel: sel };
        }
        var s1 = mkSel(t(T.p1Lbl), cfg.p1List, t0P1, function (v) { t0P1 = v; drawTab0(); });
        var s2 = mkSel(t(T.p2Lbl), cfg.p2List, t0P2, function (v) { t0P2 = v; drawTab0(); });
        parBox.appendChild(s1.wrap); parBox.appendChild(s2.wrap);
        panel.appendChild(parBox);

        var desc = mk("div", "il-card il-card--accent");
        desc.setAttribute("aria-live", "polite");
        panel.appendChild(desc);
        E.desc = desc;
      } else {
        var pedRow = mk("div", "il-row");
        E.pedBtns = {};
        ["a", "b", "c"].forEach(function (pk, i) {
          var b = mk("button", "il-pill", esc(t(T.pedBtns[i]))); b.type = "button";
          b.addEventListener("click", function () {
            t0Ped = pk; t0PedGuess = null;
            t0SelNode = PEDS[pk].nodes[3].id;
            drawTab0();
          });
          pedRow.appendChild(b);
          E.pedBtns[pk] = b;
        });
        panel.appendChild(pedRow);

        var pr = mk("p", ""); pr.style.fontSize = ".84rem"; pr.style.fontWeight = "700";
        pr.textContent = t(T.pedPrompt);
        panel.appendChild(pr);

        var gRow = mk("div", "il-row");
        E.guessBtns = {};
        [["ad", T.modeAD], ["ar", T.modeAR], ["xr", T.modeXR]].forEach(function (pair) {
          var b = mk("button", "il-btn il-btn--sm", esc(t(pair[1]))); b.type = "button";
          b.addEventListener("click", function () { t0PedGuess = pair[0]; drawTab0(); });
          gRow.appendChild(b);
          E.guessBtns[pair[0]] = b;
        });
        panel.appendChild(gRow);

        var pedInfo = mk("div", "il-card");
        pedInfo.setAttribute("aria-live", "polite");
        panel.appendChild(pedInfo);
        E.pedInfo = pedInfo;

        var fbBox = mk("div", "il-card");
        fbBox.setAttribute("aria-live", "polite");
        panel.appendChild(fbBox);
        E.fbBox = fbBox;
      }

      var ex = mk("p", "wl-exam");
      ex.innerHTML = "<strong>" + esc(t(T.exam)) + ":</strong> " + esc(t(T.ex0));
      panel.appendChild(ex);

      var det = mk("details", "");
      det.innerHTML = "<summary>" + esc(t(T.more)) + "</summary><p>" + esc(t(T.md0)) + "</p>";
      panel.appendChild(det);

      var ref = mk("p", "il-ref"); ref.textContent = t(T.ref0);
      panel.appendChild(ref);
    }

    function drawTab0() {
      if (dead || tab !== 0) return;
      E.bCross.setAttribute("aria-pressed", t0Mode === "cross" ? "true" : "false");
      E.bPed.setAttribute("aria-pressed", t0Mode === "ped" ? "true" : "false");

      var W = 440, H = 288;
      if (t0Mode === "cross") {
        Object.keys(E.preBtns).forEach(function (pk) {
          E.preBtns[pk].setAttribute("aria-pressed", pk === t0Preset ? "true" : "false");
        });
        E.desc.innerHTML = "<p>" + t(T.presets[t0Preset].desc) + "</p>";

        var cfg = CROSS_DATA[t0Preset];
        var g1 = cfg.gametes(t0P1);
        var g2 = cfg.gametes(t0P2);
        var cells = [];
        var phenoCounts = {};
        var genoCounts = {};
        for (var r = 0; r < 2; r++) {
          for (var c = 0; c < 2; c++) {
            var geno = cfg.combine(g1[r], g2[c]);
            var ph = cfg.pheno(geno);
            cells.push({ r: r, c: c, geno: geno, ph: ph });
            if (!phenoCounts[ph.key]) phenoCounts[ph.key] = { lbl: ph.lbl, fill: ph.fill, stroke: ph.stroke, n: 0 };
            phenoCounts[ph.key].n += 1;
            genoCounts[geno] = (genoCounts[geno] || 0) + 1;
          }
        }

        leg.innerHTML = "";
        Object.keys(phenoCounts).forEach(function (pk) {
          leg.appendChild(legSolid(phenoCounts[pk].fill, t(phenoCounts[pk].lbl)));
        });

        var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.aria0Cross)) + '">';
        /* Left: 2x2 Punnett grid */
        s += '<text x="150" y="20" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:var(--muted)">' + esc(t(T.p2Gam)) + ' (' + svgAllele(t0P2) + ')</text>';
        s += '<text x="18" y="156" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:var(--muted)" transform="rotate(-90 18 156)">' + esc(t(T.p1Gam)) + ' (' + svgAllele(t0P1) + ')</text>';

        var gx = 68, gy = 60, cw = 84, ch = 96;
        /* Gamete headers */
        for (var c = 0; c < 2; c++) {
          var hx = gx + c * cw;
          s += '<rect x="' + hx + '" y="28" width="' + cw + '" height="28" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.3"/>';
          s += '<text x="' + (hx + cw / 2) + '" y="47" text-anchor="middle" font-size="14" font-weight="800">' + svgAllele(g2[c]) + '</text>';
        }
        for (var r = 0; r < 2; r++) {
          var hy = gy + r * ch;
          s += '<rect x="34" y="' + hy + '" width="30" height="' + ch + '" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.3"/>';
          s += '<text x="49" y="' + (hy + ch / 2 + 5) + '" text-anchor="middle" font-size="14" font-weight="800">' + svgAllele(g1[r]) + '</text>';
        }

        /* Offspring cells */
        cells.forEach(function (cell) {
          var cx = gx + cell.c * cw, cy = gy + cell.r * ch;
          s += '<rect x="' + cx + '" y="' + cy + '" width="' + cw + '" height="' + ch + '" fill="' + cell.ph.fill + '" stroke="' + cell.ph.stroke + '" stroke-width="2"/>';
          s += '<text x="' + (cx + cw / 2) + '" y="' + (cy + 44) + '" text-anchor="middle" font-size="16" font-weight="800">' + svgAllele(cell.geno) + '</text>';
          s += '<text x="' + (cx + cw / 2) + '" y="' + (cy + 68) + '" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:var(--ink-2)">' + esc(t(cell.ph.lbl)) + '</text>';
        });

        /* Right: Phenotype & Genotype ratio bars */
        s += '<rect x="250" y="24" width="176" height="242" rx="4" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.3"/>';
        s += '<text x="262" y="45" font-size="12.5" font-weight="800">' + esc(t(T.phenoRatio)) + '</text>';
        var pKeys = Object.keys(phenoCounts);
        pKeys.forEach(function (pk, idx) {
          var pObj = phenoCounts[pk];
          var pct = (pObj.n / 4) * 100;
          var ry = 56 + idx * 32;
          s += '<text x="262" y="' + (ry + 11) + '" font-size="11" font-weight="700">' + esc(t(pObj.lbl)) + ' (' + pct + '%)</text>';
          s += '<rect x="262" y="' + (ry + 15) + '" width="150" height="10" rx="2" fill="var(--surface-2)" stroke="var(--line)"/>';
          s += '<rect x="262" y="' + (ry + 15) + '" width="' + f1(150 * (pObj.n / 4)) + '" height="10" rx="2" fill="' + pObj.stroke + '" opacity="0.85"/>';
        });

        /* Genotype summary at bottom of right card */
        var gTop = 192;
        s += '<line x1="262" y1="' + (gTop - 6) + '" x2="414" y2="' + (gTop - 6) + '" stroke="var(--line)"/>';
        s += '<text x="262" y="' + (gTop + 10) + '" font-size="12" font-weight="800">' + esc(t(T.genoRatio)) + '</text>';
        var gKeys = Object.keys(genoCounts);
        gKeys.forEach(function (gk, idx) {
          var col = idx % 2, row = Math.floor(idx / 2);
          s += '<text x="' + (262 + col * 78) + '" y="' + (gTop + 28 + row * 17) + '" font-size="11.5" font-weight="700">' + svgAllele(gk) + ': ' + genoCounts[gk] + '/4</text>';
        });
        s += "</svg>";
        svgHost.innerHTML = s;
      } else {
        /* Pedigree Deduction Checker */
        Object.keys(E.pedBtns).forEach(function (pk) {
          E.pedBtns[pk].setAttribute("aria-pressed", pk === t0Ped ? "true" : "false");
        });
        Object.keys(E.guessBtns).forEach(function (gk) {
          E.guessBtns[gk].setAttribute("aria-pressed", gk === t0PedGuess ? "true" : "false");
        });

        var ped = PEDS[t0Ped];
        var pedTxt = t0Ped === "a" ? T.pedA : (t0Ped === "b" ? T.pedB : T.pedC);
        var selObj = ped.nodes.filter(function (n) { return n.id === t0SelNode; })[0] || ped.nodes[0];
        E.pedInfo.className = "il-card";
        E.pedInfo.innerHTML = "<p><strong>" + esc(fmt(t(T.pedSelGeno), { id: selObj.id, g: selObj.g })) + "</strong></p>";

        if (!t0PedGuess) {
          E.fbBox.className = "il-card";
          E.fbBox.innerHTML = "<p>" + esc(t(T.pedPrompt)) + "</p>";
        } else {
          var isRight = t0PedGuess === pedTxt.correct;
          E.fbBox.className = isRight ? "il-card il-card--good" : "il-card il-card--bad";
          E.fbBox.innerHTML = "<p>" + t(pedTxt.feedback[t0PedGuess]) + "</p>";
        }

        leg.innerHTML = "";
        leg.appendChild(legSolid("var(--surface)", t(T.pedLegM)));
        leg.appendChild(legSolid("var(--theme-d)", t(T.pedLegAff)));

        var nodeMap = {};
        ped.nodes.forEach(function (n) { nodeMap[n.id] = n; });

        var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.aria0Ped)) + '">';
        s += '<text x="20" y="42" font-size="12" font-weight="800" style="fill:var(--muted)">I</text>';
        s += '<text x="20" y="130" font-size="12" font-weight="800" style="fill:var(--muted)">II</text>';
        s += '<text x="20" y="212" font-size="12" font-weight="800" style="fill:var(--muted)">III</text>';

        /* Marriage lines */
        ped.marriages.forEach(function (m) {
          var a = nodeMap[m[0]], b = nodeMap[m[1]];
          s += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="var(--ink-2)" stroke-width="2"/>';
        });

        /* Parent-to-children descent lines */
        ped.children.forEach(function (grp) {
          var p1 = nodeMap[grp.parents[0]], p2 = nodeMap[grp.parents[1]];
          var mx = (p1.x + p2.x) / 2, my = p1.y;
          var dropY = my + 38;
          var xs = grp.kids.map(function (k) { return nodeMap[k].x; });
          var minX = Math.min.apply(null, xs), maxX = Math.max.apply(null, xs);
          s += '<line x1="' + f1(mx) + '" y1="' + my + '" x2="' + f1(mx) + '" y2="' + dropY + '" stroke="var(--ink-2)" stroke-width="1.8"/>';
          s += '<line x1="' + minX + '" y1="' + dropY + '" x2="' + maxX + '" y2="' + dropY + '" stroke="var(--ink-2)" stroke-width="1.8"/>';
          grp.kids.forEach(function (kidId) {
            var kn = nodeMap[kidId];
            s += '<line x1="' + kn.x + '" y1="' + dropY + '" x2="' + kn.x + '" y2="' + (kn.y - 16) + '" stroke="var(--ink-2)" stroke-width="1.8"/>';
          });
        });

        /* Individual symbols */
        ped.nodes.forEach(function (n) {
          var isSel = n.id === t0SelNode;
          var fill = n.aff ? "var(--theme-d)" : "var(--surface)";
          var stroke = isSel ? "var(--accent)" : "var(--ink)";
          var sw = isSel ? "3.2" : "2";
          s += '<g class="il-hit" data-ped-node="' + n.id + '" tabindex="0" role="button" aria-label="' + esc(n.id) + '">';
          if (n.sex === "M") {
            s += '<rect x="' + (n.x - 15) + '" y="' + (n.y - 15) + '" width="30" height="30" rx="2" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>';
          } else {
            s += '<circle cx="' + n.x + '" cy="' + n.y + '" r="15.5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>';
          }
          s += '<text x="' + n.x + '" y="' + (n.y + 30) + '" text-anchor="middle" font-size="11.5" font-weight="700">' + n.id + '</text>';
          s += '</g>';
        });

        /* Selected genotype badge at bottom */
        s += '<rect x="44" y="256" width="352" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.2"/>';
        s += '<text x="220" y="272" text-anchor="middle" font-size="12" font-weight="800">' + esc(fmt(t(T.pedSelGeno), { id: selObj.id, g: selObj.g })) + '</text>';
        s += "</svg>";
        svgHost.innerHTML = s;

        [].forEach.call(svgHost.querySelectorAll("[data-ped-node]"), function (node) {
          node.addEventListener("click", function () {
            t0SelNode = node.getAttribute("data-ped-node");
            drawTab0();
          });
          node.addEventListener("keydown", function (ev) {
            if (ev.key === "Enter" || ev.key === " ") {
              ev.preventDefault();
              t0SelNode = node.getAttribute("data-ped-node");
              drawTab0();
            }
          });
        });
      }
    }

    /* ==================== TAB 1: DIHYBRID, LINKAGE & CHI-SQUARED (AHL) ==================== */
    function drawRandomMultinomial(probs, totalN) {
      var counts = [0, 0, 0, 0];
      for (var i = 0; i < totalN; i++) {
        var r = Math.random(), acc = 0;
        for (var k = 0; k < 4; k++) {
          acc += probs[k];
          if (r <= acc || k === 3) { counts[k]++; break; }
        }
      }
      return counts;
    }

    function chi2Test(obs, expProbs, totalN) {
      var rows = [], chi2 = 0;
      for (var i = 0; i < 4; i++) {
        var O = obs[i];
        var E = totalN * expProbs[i];
        var c = ((O - E) * (O - E)) / E;
        chi2 += c;
        rows.push({ O: O, E: E, c: c });
      }
      return { rows: rows, chi2: chi2, reject: chi2 > 7.815 };
    }

    function buildTab1Panel() {
      panel.innerHTML = "";
      E = {};

      var modeRow = mk("div", "il-row");
      E.mBtns = {};
      [["f2", T.modeF2], ["unlinked", T.modeUnlTC], ["linked", T.modeLinkTC]].forEach(function (pair) {
        var b = mk("button", "il-btn il-btn--sm", esc(t(pair[1]))); b.type = "button";
        b.addEventListener("click", function () { t1Mode = pair[0]; buildTab1Panel(); drawTab1(); });
        modeRow.appendChild(b);
        E.mBtns[pair[0]] = b;
      });
      panel.appendChild(modeRow);

      if (t1Mode === "linked") {
        var sl = mk("div", "il-slider");
        var lbl = mk("label", ""); lbl.textContent = t(T.recombSl);
        var out = mk("output", "mono");
        var inp = document.createElement("input");
        inp.type = "range"; inp.min = "0"; inp.max = "50"; inp.step = "1";
        inp.value = String(t1Recomb);
        inp.setAttribute("aria-label", t(T.recombSl));
        inp.addEventListener("input", function () {
          t1Recomb = clamp(parseInt(inp.value, 10) || 0, 0, 50);
          drawTab1();
        });
        sl.appendChild(lbl); sl.appendChild(out); sl.appendChild(inp);
        panel.appendChild(sl);
        E.slInp = inp; E.slOut = out;
      } else {
        var sRow = mk("div", "il-row");
        var bSample = mk("button", "il-btn il-btn--sm", "↻ " + esc(t(T.resampleBtn))); bSample.type = "button";
        bSample.addEventListener("click", function () {
          if (t1Mode === "f2") t1F2Sample = drawRandomMultinomial([9 / 16, 3 / 16, 3 / 16, 1 / 16], t1N);
          else t1UnlSample = drawRandomMultinomial([0.25, 0.25, 0.25, 0.25], t1N);
          drawTab1();
        });
        sRow.appendChild(bSample);
        panel.appendChild(sRow);
      }

      /* Sample size selector */
      var nRow = mk("div", "il-row");
      var nLbl = mk("span", ""); nLbl.style.fontSize = ".8rem"; nLbl.style.fontWeight = "700";
      nLbl.textContent = t(T.sampleSizeLbl);
      nRow.appendChild(nLbl);
      E.nBtns = {};
      [100, 200, 400].forEach(function (nv) {
        var b = mk("button", "il-pill", "N=" + nv); b.type = "button";
        b.addEventListener("click", function () {
          t1N = nv;
          t1F2Sample = nv === 200 ? [114, 38, 35, 13] : drawRandomMultinomial([9 / 16, 3 / 16, 3 / 16, 1 / 16], nv);
          t1UnlSample = nv === 200 ? [52, 47, 53, 48] : drawRandomMultinomial([0.25, 0.25, 0.25, 0.25], nv);
          drawTab1();
        });
        nRow.appendChild(b);
        E.nBtns[nv] = b;
      });
      panel.appendChild(nRow);

      var tblWrap = mk("div", "il-table-wrap");
      var tbl = mk("table", "il-table");
      tblWrap.appendChild(tbl);
      panel.appendChild(tblWrap);
      E.tbl = tbl;

      var statLine = mk("p", "mono");
      statLine.style.fontSize = ".78rem"; statLine.style.color = "var(--ink-2)";
      statLine.textContent = t(T.statLine);
      panel.appendChild(statLine);

      var verdict = mk("div", "il-card");
      verdict.setAttribute("aria-live", "polite");
      panel.appendChild(verdict);
      E.verdict = verdict;

      var ex = mk("p", "wl-exam");
      ex.innerHTML = "<strong>" + esc(t(T.exam)) + ":</strong> " + esc(t(T.ex1));
      panel.appendChild(ex);

      var det = mk("details", "");
      det.innerHTML = "<summary>" + esc(t(T.more)) + "</summary><p>" + esc(t(T.md1)) + "</p>";
      panel.appendChild(det);

      var ref = mk("p", "il-ref"); ref.textContent = t(T.ref1);
      panel.appendChild(ref);
    }

    function drawTab1() {
      if (dead || tab !== 1) return;
      Object.keys(E.mBtns).forEach(function (mkKey) {
        E.mBtns[mkKey].setAttribute("aria-pressed", mkKey === t1Mode ? "true" : "false");
      });
      Object.keys(E.nBtns).forEach(function (nv) {
        E.nBtns[nv].setAttribute("aria-pressed", Number(nv) === t1N ? "true" : "false");
      });

      var obs, expProbs, labels, types, recPct;
      if (t1Mode === "f2") {
        obs = t1F2Sample;
        expProbs = [9 / 16, 3 / 16, 3 / 16, 1 / 16];
        labels = ["A_B_ (9)", "A_bb (3)", "aaB_ (3)", "aabb (1)"];
        types = ["—", "—", "—", "—"];
        recPct = 50;
      } else if (t1Mode === "unlinked") {
        obs = t1UnlSample;
        expProbs = [0.25, 0.25, 0.25, 0.25];
        labels = ["AaBb", "aabb", "Aabb", "aaBb"];
        types = [t(T.parTag), t(T.parTag), t(T.recTag), t(T.recTag)];
        recPct = Math.round(((obs[2] + obs[3]) / t1N) * 100);
      } else {
        if (E.slInp) {
          E.slInp.value = String(t1Recomb);
          E.slOut.textContent = t1Recomb + "%";
        }
        var recTot = Math.round(t1N * (t1Recomb / 100));
        var r1 = Math.floor(recTot / 2), r2 = recTot - r1;
        var parTot = t1N - recTot;
        var p1 = Math.floor(parTot / 2), p2 = parTot - p1;
        obs = [p1, p2, r1, r2];
        expProbs = [0.25, 0.25, 0.25, 0.25];
        labels = ["AB/ab", "ab/ab", "Ab/ab", "aB/ab"];
        types = [t(T.parTag), t(T.parTag), t(T.recTag), t(T.recTag)];
        recPct = t1Recomb;
      }

      var res = chi2Test(obs, expProbs, t1N);
      var chiStr = res.chi2.toFixed(2);

      /* Chi-squared table */
      var html = "<thead><tr><th>" + esc(t(T.thClass)) + "</th><th>" + esc(t(T.thType)) + "</th><th>" + esc(t(T.thO)) + "</th><th>" + esc(t(T.thE)) + "</th><th>" + esc(t(T.thC)) + "</th></tr></thead><tbody>";
      for (var i = 0; i < 4; i++) {
        var r = res.rows[i];
        html += "<tr><td>" + esc(labels[i]) + "</td><td>" + esc(types[i]) + "</td><td>" + r.O + "</td><td>" + r.E.toFixed(1) + "</td><td>" + r.c.toFixed(2) + "</td></tr>";
      }
      html += "<tr><td>" + esc(t(T.totalRow)) + "</td><td></td><td>" + t1N + "</td><td>" + t1N.toFixed(1) + "</td><td>χ² = " + chiStr + "</td></tr></tbody>";
      E.tbl.innerHTML = html;

      if (t1Mode === "f2") {
        E.verdict.className = res.reject ? "il-card il-card--bad" : "il-card il-card--good";
        E.verdict.innerHTML = "<p>" + fmt(t(res.reject ? T.vRejectF2 : T.vAcceptF2), { chi: chiStr }) + "</p>";
      } else {
        E.verdict.className = res.reject ? "il-card il-card--warn" : "il-card il-card--good";
        E.verdict.innerHTML = "<p>" + fmt(t(res.reject ? T.vRejectLink : T.vAcceptInd), { chi: chiStr, r: recPct }) + "</p>";
      }

      /* SVG Stage */
      var W = 440, H = 288;
      leg.innerHTML = "";
      if (t1Mode === "f2") {
        leg.appendChild(legSolid("var(--good-soft)", "9 A_B_"));
        leg.appendChild(legSolid("var(--accent-soft)", "3 A_bb"));
        leg.appendChild(legSolid("var(--warn-soft)", "3 aaB_"));
        leg.appendChild(legSolid("var(--bad-soft)", "1 aabb"));

        var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.aria1F2)) + '">';
        var gams = ["AB", "Ab", "aB", "ab"];
        var gx = 52, gy = 48, cs = 50;
        s += '<text x="' + (gx + 2 * cs) + '" y="18" text-anchor="middle" font-size="12" font-weight="800">AaBb × AaBb</text>';
        for (var k = 0; k < 4; k++) {
          s += '<rect x="' + (gx + k * cs) + '" y="26" width="' + cs + '" height="20" fill="var(--surface-2)" stroke="var(--line-strong)"/>';
          s += '<text x="' + (gx + k * cs + cs / 2) + '" y="40" text-anchor="middle" font-size="11.5" font-weight="800">' + gams[k] + '</text>';
          s += '<rect x="20" y="' + (gy + k * cs) + '" width="30" height="' + cs + '" fill="var(--surface-2)" stroke="var(--line-strong)"/>';
          s += '<text x="35" y="' + (gy + k * cs + 30) + '" text-anchor="middle" font-size="11.5" font-weight="800">' + gams[k] + '</text>';
        }
        for (var r = 0; r < 4; r++) {
          for (var c = 0; c < 4; c++) {
            var gr = gams[r], gc = gams[c];
            var A = (gr[0] === "A" || gc[0] === "A");
            var B = (gr[1] === "B" || gc[1] === "B");
            var gStr = (gr[0] < gc[0] ? gr[0] + gc[0] : gc[0] + gr[0]) + (gr[1] < gc[1] ? gr[1] + gc[1] : gc[1] + gr[1]);
            var fill = (A && B) ? "var(--good-soft)" : (A ? "var(--accent-soft)" : (B ? "var(--warn-soft)" : "var(--bad-soft)"));
            var bd = (A && B) ? "var(--good)" : (A ? "var(--accent)" : (B ? "var(--warn)" : "var(--bad)"));
            var cx = gx + c * cs, cy = gy + r * cs;
            s += '<rect x="' + cx + '" y="' + cy + '" width="' + cs + '" height="' + cs + '" fill="' + fill + '" stroke="' + bd + '" stroke-width="1.2"/>';
            s += '<text x="' + (cx + cs / 2) + '" y="' + (cy + 30) + '" text-anchor="middle" font-size="11.5" font-weight="700">' + gStr + '</text>';
          }
        }
        /* Right: O vs E + chi2 bar */
        s += '<rect x="264" y="24" width="162" height="238" rx="4" fill="var(--surface)" stroke="var(--line-strong)"/>';
        s += '<text x="345" y="44" text-anchor="middle" font-size="12" font-weight="800">9 : 3 : 3 : 1 (N=' + t1N + ')</text>';
        var maxV = Math.max(t1N * 0.65, res.rows[0].O);
        ["A_B_", "A_bb", "aaB_", "aabb"].forEach(function (nm, idx) {
          var ry = 60 + idx * 34;
          var eVal = res.rows[idx].E;
          var eLbl = (eVal % 1 === 0) ? String(eVal) : eVal.toFixed(1);
          var oW = (res.rows[idx].O / maxV) * 114;
          var eX = 276 + (eVal / maxV) * 114;
          s += '<text x="276" y="' + ry + '" font-size="11" font-weight="700">' + nm + ' (O=' + res.rows[idx].O + ', E=' + eLbl + ')</text>';
          s += '<rect x="276" y="' + (ry + 5) + '" width="134" height="10" rx="2" fill="var(--surface-2)"/>';
          s += '<rect x="276" y="' + (ry + 5) + '" width="' + f1(oW) + '" height="10" rx="2" fill="var(--accent)"/>';
          s += '<line x1="' + f1(eX) + '" y1="' + (ry + 3) + '" x2="' + f1(eX) + '" y2="' + (ry + 17) + '" stroke="var(--ink)" stroke-width="2"/>';
        });
        /* Chi2 gauge */
        var cMax = Math.max(12, res.chi2 * 1.15);
        s += '<text x="276" y="216" font-size="11.5" font-weight="800">χ² = ' + chiStr + ' (' + esc(t(T.critShort)) + ')</text>';
        s += '<rect x="276" y="224" width="136" height="16" rx="2" fill="var(--surface-2)" stroke="var(--line-strong)"/>';
        s += '<rect x="276" y="224" width="' + f1(clamp(res.chi2 / cMax, 0, 1) * 136) + '" height="16" rx="2" fill="' + (res.reject ? "var(--bad)" : "var(--good)") + '"/>';
        var critX = 276 + (7.815 / cMax) * 136;
        s += '<line x1="' + f1(critX) + '" y1="220" x2="' + f1(critX) + '" y2="244" stroke="var(--warn)" stroke-width="2.5"/>';
        s += "</svg>";
        svgHost.innerHTML = s;
      } else {
        leg.appendChild(legSolid("var(--theme-a)", t(T.parTag)));
        leg.appendChild(legSolid("var(--warn)", t(T.recTag)));

        var isLinked = t1Mode === "linked";
        var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.aria1TC)) + '">';

        /* Left panel: Chromosome & gamete formation diagram */
        s += '<rect x="14" y="16" width="194" height="256" rx="4" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.3"/>';
        var mTxt = isLinked ? fmt(t(T.meiosisLinked), { r: t1Recomb }) : t(T.meiosisUnlinked);
        var mParts = mTxt.split(" → ");
        if (mParts.length === 2) {
          s += '<text x="111" y="31" text-anchor="middle" font-size="10.2" font-weight="800"><tspan x="111" dy="0">' + esc(mParts[0]) + '</tspan><tspan x="111" dy="13">→ ' + esc(mParts[1]) + '</tspan></text>';
        } else {
          s += '<text x="111" y="36" text-anchor="middle" font-size="10.5" font-weight="800">' + esc(mTxt) + '</text>';
        }

        if (!isLinked) {
          /* 2 separate chromosome pairs */
          s += '<rect x="46" y="54" width="14" height="62" rx="6" fill="var(--theme-a-soft)" stroke="var(--theme-a)" stroke-width="1.8"/>';
          s += '<text x="53" y="88" text-anchor="middle" font-size="12" font-weight="800">A</text>';
          s += '<rect x="70" y="54" width="14" height="62" rx="6" fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="1.8"/>';
          s += '<text x="77" y="88" text-anchor="middle" font-size="12" font-weight="800">a</text>';

          s += '<rect x="132" y="54" width="14" height="62" rx="6" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.8"/>';
          s += '<text x="139" y="88" text-anchor="middle" font-size="12" font-weight="800">B</text>';
          s += '<rect x="156" y="54" width="14" height="62" rx="6" fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="1.8"/>';
          s += '<text x="163" y="88" text-anchor="middle" font-size="12" font-weight="800">b</text>';
        } else {
          /* Single homologous pair with A, B linked + crossing over indicator */
          s += '<rect x="66" y="52" width="16" height="86" rx="7" fill="var(--theme-a-soft)" stroke="var(--theme-a)" stroke-width="2"/>';
          s += '<text x="74" y="72" text-anchor="middle" font-size="12" font-weight="800">A</text>';
          s += '<text x="74" y="122" text-anchor="middle" font-size="12" font-weight="800">B</text>';

          s += '<rect x="140" y="52" width="16" height="86" rx="7" fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="2"/>';
          s += '<text x="148" y="72" text-anchor="middle" font-size="12" font-weight="800">a</text>';
          s += '<text x="148" y="122" text-anchor="middle" font-size="12" font-weight="800">b</text>';

          if (t1Recomb > 0) {
            s += '<path d="M 82 95 L 140 95" stroke="var(--warn)" stroke-width="' + f1(1.4 + (t1Recomb / 50) * 2.5) + '" stroke-dasharray="4 2"/>';
            s += '<circle cx="111" cy="95" r="9" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.6"/>';
            s += '<text x="111" y="99" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--warn)">×</text>';
          }
        }

        /* Resulting gametes percentages */
        var pPct = 100 - recPct;
        s += '<rect x="26" y="156" width="170" height="44" rx="4" fill="var(--theme-a-soft)" stroke="var(--theme-a)" stroke-width="1.5"/>';
        s += '<text x="111" y="175" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--theme-a)">' + esc(t(T.parTag)) + ': AB, ab</text>';
        s += '<text x="111" y="192" text-anchor="middle" font-size="12" font-weight="800">' + pPct + '%</text>';

        s += '<rect x="26" y="210" width="170" height="44" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.5"/>';
        s += '<text x="111" y="229" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--warn)">' + esc(t(T.recTag)) + ': Ab, aB</text>';
        s += '<text x="111" y="246" text-anchor="middle" font-size="12" font-weight="800">' + recPct + '%</text>';

        /* Right panel: 4 offspring bars vs E (1:1:1:1) & chi2 bar */
        s += '<rect x="218" y="16" width="208" height="256" rx="4" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.3"/>';
        s += '<text x="322" y="36" text-anchor="middle" font-size="12" font-weight="800">O vs E (H₀ 1:1:1:1, E=' + (t1N / 4) + ')</text>';

        var maxBar = Math.max(t1N * 0.55, Math.max.apply(null, obs));
        var barCols = ["var(--theme-a)", "var(--theme-a)", "var(--warn)", "var(--warn)"];
        for (var i = 0; i < 4; i++) {
          var ry = 52 + i * 36;
          var ow = (obs[i] / maxBar) * 172;
          var exPos = 236 + ((t1N / 4) / maxBar) * 172;
          s += '<text x="236" y="' + ry + '" font-size="11.5" font-weight="700">' + labels[i] + ' · O=' + obs[i] + '</text>';
          s += '<rect x="236" y="' + (ry + 5) + '" width="172" height="12" rx="2" fill="var(--surface-2)"/>';
          s += '<rect x="236" y="' + (ry + 5) + '" width="' + f1(ow) + '" height="12" rx="2" fill="' + barCols[i] + '" opacity="0.88"/>';
          s += '<line x1="' + f1(exPos) + '" y1="' + (ry + 2) + '" x2="' + f1(exPos) + '" y2="' + (ry + 20) + '" stroke="var(--ink)" stroke-width="2" stroke-dasharray="2 2"/>';
        }

        /* Bottom right: Chi-squared bar vs 7.815 */
        var cScale = Math.max(15, res.chi2 * 1.15);
        var chiW = clamp(res.chi2 / cScale, 0, 1) * 172;
        var critX2 = 236 + (7.815 / cScale) * 172;
        s += '<text x="236" y="216" font-size="12.5" font-weight="800">χ² = ' + chiStr + '</text>';
        s += '<text x="408" y="216" text-anchor="end" font-size="11" font-weight="700" style="fill:var(--warn)">' + esc(t(T.critLbl)) + '</text>';
        s += '<rect x="236" y="224" width="172" height="18" rx="2" fill="var(--surface-2)" stroke="var(--line-strong)"/>';
        s += '<rect x="236" y="224" width="' + f1(chiW) + '" height="18" rx="2" fill="' + (res.reject ? "var(--bad)" : "var(--good)") + '"/>';
        s += '<line x1="' + f1(critX2) + '" y1="220" x2="' + f1(critX2) + '" y2="246" stroke="var(--warn)" stroke-width="2.5"/>';
        s += '<text x="322" y="262" text-anchor="middle" font-size="11.5" font-weight="800" style="fill:' + (res.reject ? "var(--bad)" : "var(--good)") + '">' + esc(t(res.reject ? T.decReject : T.decAccept)) + '</text>';
        s += "</svg>";
        svgHost.innerHTML = s;
      }
    }

    function setTab(nextTab) {
      tab = nextTab === 1 ? 1 : 0;
      tabBtns.forEach(function (b, i) {
        b.setAttribute("aria-selected", i === tab ? "true" : "false");
        b.setAttribute("tabindex", i === tab ? "0" : "-1");
      });
      if (tab === 0) { buildTab0Panel(); drawTab0(); }
      else { buildTab1Panel(); drawTab1(); }
    }

    setTab(tab);

    return function cleanup() {
      dead = true;
      tablist.removeEventListener("keydown", onTabKey);
    };
  }

  IB.registerWidget("inheritance-lab", {
    title: L("Inheritance, Punnett & χ² lab", "遺伝・交配表・カイ二乗検定ラボ", "遺傳、龐氏方格與卡方檢驗實驗室", "유전, 퍼넷 사각형 및 카이제곱 실험실"),
    mount: mount
  });
})();
