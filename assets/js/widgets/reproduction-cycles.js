/* Widget: reproduction-cycles — IB Biology D3.1 Reproduction.
   Tab 0 (SL): Menstrual cycle hormones (FSH, LH, oestradiol, progesterone), ovarian/uterine sync,
     negative vs positive feedback (LH surge), plus IVF protocol mode (D3.1.5, D3.1.7).
   Tab 1 (SL): Insect-pollinated flower structure/function, pollination vs fertilisation & S-allele
     self-incompatibility, plus Seed Germination Lab (water, oxygen, warmth, gibberellin -> amylase) (D3.1.9, D3.1.11, D3.1.12).
   Tab 2 (AHL): Acrosome & cortical reactions (polyspermy block) & blastocyst, hCG monoclonal antibody
     pregnancy test strip, and childbirth oxytocin positive feedback loop (D3.1.15, D3.1.16, D3.1.17, D3.1.19).
   Honours ctx.options.tab (0 | 1 | 2). Uses only main.css CSS tokens. */
(function () {
  "use strict";

  var L = function (en, ja, zh, ko) { return { en: en, ja: ja, zh: zh, ko: ko }; };
  var CSS_ID = "w-reproduction-cycles-css";

  var CSS = [
    ".w-reproduction-cycles{color:var(--ink);font-size:.94rem;line-height:1.45;max-width:100%;overflow-x:clip}",
    ".w-reproduction-cycles,.w-reproduction-cycles *{box-sizing:border-box}",
    ".w-reproduction-cycles [hidden]{display:none!important}",
    ".w-reproduction-cycles .wl-tabs button,.w-reproduction-cycles .wl-tabs [role=tab]{min-height:40px;display:inline-flex;align-items:center;gap:.35rem}",
    ".w-reproduction-cycles .rc-ahl{display:inline-block;padding:.05rem .35rem;border-radius:var(--radius);background:var(--ahl-soft);color:var(--ahl);border:1px solid var(--ahl);font-size:.68rem;font-weight:700;line-height:1.25;letter-spacing:.04em}",
    ".w-reproduction-cycles .wl-stage{display:grid;gap:.45rem;align-content:start;border-radius:var(--radius);padding:.35rem}",
    ".w-reproduction-cycles .wl-stage svg{display:block;width:100%;height:auto;max-height:var(--stage-max);touch-action:manipulation}",
    ".w-reproduction-cycles .wl-stage svg text{fill:var(--ink);font-family:inherit}",
    ".w-reproduction-cycles .wl-panel{gap:.52rem}",
    ".w-reproduction-cycles .rc-row{display:flex;flex-wrap:wrap;gap:.38rem;align-items:center}",
    ".w-reproduction-cycles .rc-btn{font:inherit;font-size:.84rem;font-weight:700;min-height:40px;min-width:40px;padding:.34rem .68rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;line-height:1.2;display:inline-flex;align-items:center;justify-content:center;gap:.3rem;flex:1 1 auto;text-align:center}",
    ".w-reproduction-cycles .rc-btn:hover:not(:disabled){background:var(--surface-2);border-color:var(--ink)}",
    ".w-reproduction-cycles .rc-btn[aria-pressed='true']{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-reproduction-cycles .rc-btn--sm{font-size:.8rem;padding:.28rem .5rem;flex:0 1 auto}",
    ".w-reproduction-cycles .rc-btn:disabled{opacity:.45;cursor:not-allowed}",
    ".w-reproduction-cycles button:focus-visible,.w-reproduction-cycles input:focus-visible,.w-reproduction-cycles summary:focus-visible,.w-reproduction-cycles [tabindex]:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
    ".w-reproduction-cycles .rc-slider{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.12rem .5rem;align-items:center;padding:.4rem .55rem;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius)}",
    ".w-reproduction-cycles .rc-slider label{font-size:.85rem;font-weight:700;color:var(--ink)}",
    ".w-reproduction-cycles .rc-slider output{font-variant-numeric:tabular-nums;font-weight:800;color:var(--accent-ink);white-space:nowrap;font-size:.86rem}",
    ".w-reproduction-cycles .rc-slider input[type='range']{grid-column:1/-1;width:100%;min-height:40px;margin:0;accent-color:var(--accent);cursor:pointer}",
    ".w-reproduction-cycles .rc-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.38rem}",
    ".w-reproduction-cycles .rc-stat{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:.35rem .5rem;min-width:0}",
    ".w-reproduction-cycles .rc-stat-k{display:block;font-size:.73rem;color:var(--muted);line-height:1.2}",
    ".w-reproduction-cycles .rc-stat-v{display:block;font-size:.88rem;font-weight:700;line-height:1.25;margin-top:.1rem;overflow-wrap:break-word;font-variant-numeric:tabular-nums}",
    ".w-reproduction-cycles .rc-card{background:var(--surface-2);border:1px solid var(--line);border-left:4px solid var(--theme-d);border-radius:var(--radius);padding:.48rem .65rem;font-size:.86rem;line-height:1.44}",
    ".w-reproduction-cycles .rc-card--accent{background:var(--accent-soft);border-color:var(--accent);border-left-color:var(--accent)}",
    ".w-reproduction-cycles .rc-card--good{background:var(--good-soft);border-color:var(--good);border-left-color:var(--good)}",
    ".w-reproduction-cycles .rc-card--warn{background:var(--warn-soft);border-color:var(--warn);border-left-color:var(--warn)}",
    ".w-reproduction-cycles .rc-card--bad{background:var(--bad-soft);border-color:var(--bad);border-left-color:var(--bad)}",
    ".w-reproduction-cycles .rc-card p{margin:0}",
    ".w-reproduction-cycles .rc-part-grid{display:flex;flex-wrap:wrap;gap:.3rem}",
    ".w-reproduction-cycles .rc-pill{font:inherit;font-size:.78rem;font-weight:700;min-height:40px;min-width:40px;padding:.24rem .52rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;line-height:1.2}",
    ".w-reproduction-cycles .rc-pill[aria-pressed='true']{background:var(--theme-d-soft);border-color:var(--theme-d);color:var(--theme-d)}",
    ".w-reproduction-cycles .rc-hit{cursor:pointer}",
    ".w-reproduction-cycles .wl-legend i.rc-sw-line{width:1.25rem;height:0;border:0;border-radius:0;border-top:3px solid var(--ink)}",
    ".w-reproduction-cycles .wl-exam{font-size:.84rem;line-height:1.42}",
    ".w-reproduction-cycles details{border:1px solid var(--line);border-radius:var(--radius);background:var(--surface);font-size:.84rem}",
    ".w-reproduction-cycles details summary{cursor:pointer;font-weight:700;color:var(--accent-ink);min-height:40px;padding:.35rem .65rem;display:flex;align-items:center}",
    ".w-reproduction-cycles details p{margin:0;padding:.4rem .65rem .55rem;border-top:1px solid var(--line);line-height:1.44;color:var(--ink-2)}",
    ".w-reproduction-cycles .rc-ref{font-size:.74rem;color:var(--muted);margin:0}",
    "@media(max-width:460px){.w-reproduction-cycles .rc-stats{grid-template-columns:1fr}.w-reproduction-cycles .rc-btn{font-size:.8rem;padding:.3rem .45rem}}",
    "@media(prefers-reduced-motion:reduce){.w-reproduction-cycles *{transition:none!important;animation:none!important}}"
  ].join("\n");

  var T = {
    tabsAria: L("Reproduction cycle tabs", "生殖周期のタブ", "生殖週期分頁", "생식 주기 탭"),
    tab0: L("1. Menstrual cycle & IVF", "1. 月経周期と体外受精", "1. 月經週期與體外受精", "1. 월경 주기와 체외 수정"),
    tab1: L("2. Flowers & germination", "2. 花の生殖と種子発芽", "2. 開花植物與種子萌發", "2. 꽃의 생식과 종자 발아"),
    tab2: L("3. Fertilisation, hCG & birth", "3. 受精・hCG・分娩", "3. 受精、hCG 驗孕與分娩", "3. 수정, hCG 검사 및 분만"),
    ahl: L("AHL", "AHL", "AHL", "AHL"),
    exam: L("Exam", "試験の要点", "考試要點", "시험 핵심"),
    more: L("More detail", "くわしく見る", "更多資料", "자세히 보기"),
    play: L("Play", "再生", "播放", "재생"),
    pause: L("Pause", "一時停止", "暫停", "일시 정지"),
    prev: L("Prev", "前へ", "上一步", "이전"),
    next: L("Next", "次へ", "下一步", "다음"),

    /* ---- Tab 0: Menstrual Cycle & IVF ---- */
    modeNat: L("Natural cycle (D3.1.5)", "自然周期 (D3.1.5)", "自然週期 (D3.1.5)", "자연 주기 (D3.1.5)"),
    modeIvf: L("IVF protocol (D3.1.7)", "体外受精 IVF (D3.1.7)", "體外受精 IVF (D3.1.7)", "체외 수정 IVF (D3.1.7)"),
    dayLbl: L("Cycle day", "周期の日数", "週期日數", "주기 일수"),
    dayUnit: L("Day {d}", "第 {d} 日", "第 {d} 天", "{d}일째"),
    jMens: L("Day 3", "3日目", "第3天", "3일"),
    jNeg1: L("Day 9", "9日目", "第9天", "9일"),
    jSurge: L("Day 14", "14日目", "第14天", "14일"),
    jLut: L("Day 21", "21日目", "第21天", "21일"),
    aria0Nat: L("Menstrual cycle hormone curves, ovarian follicle and endometrium thickness", "月経周期のホルモン曲線・卵巣・子宮内膜の厚さの図", "月經週期激素曲線、卵巢卵泡及子宮內膜厚度圖", "월경 주기 호르몬 곡선, 난소 여포 및 자궁 내막 두께 그림"),
    aria0Ivf: L("Five-step in vitro fertilisation hormone protocol diagram", "体外受精 (IVF) の5段階ホルモン治療図", "體外受精 (IVF) 五階段激素療程圖", "체외 수정(IVF) 5단계 호르몬 요법 그림"),
    yHormone: L("Hormone level", "ホルモン濃度", "激素濃度", "호르몬 농도"),
    xDay: L("Day", "日", "日", "일"),
    ovaryTitle: L("Ovary", "卵巣 (ovary)", "卵巢 (ovary)", "난소 (ovary)"),
    endoTitle: L("Endometrium lining", "子宮内膜 (endometrium)", "子宮內膜 (endometrium)", "자궁 내막 (endometrium)"),
    negTag: L("− Feedback", "負のFB", "負反饋", "음성 FB"),
    posTag: L("+ LH surge", "正のFB (LH)", "正反饋 (LH)", "양성 FB (LH)"),
    ovulTag: L("Ovulation", "排卵", "排卵", "배란"),
    kPhase: L("Cycle phase", "周期の時期", "週期階段", "주기 단계"),
    kFeedback: L("Feedback state", "フィードバック", "反饋機制", "피드백 상태"),
    phMens: L("Menstruation (Days 1–4)", "月経期 (1〜4日目)", "月經期 (第1–4天)", "월경기 (1–4일)"),
    phFoll: L("Follicular phase (Days 5–13)", "卵胞期 (5〜13日目)", "卵泡期 (第5–13天)", "여포기 (5–13일)"),
    phOvul: L("Ovulation (Day 14)", "排卵 (14日目)", "排卵 (第14天)", "배란 (14일)"),
    phLut: L("Luteal phase (Days 15–25)", "黄体期 (15〜25日目)", "黃體期 (第15–25天)", "황체기 (15–25일)"),
    phLate: L("Hormone drop (Days 26–28)", "黄体退行 (26〜28日目)", "黃體退化 (第26–28天)", "황체 퇴화 (26–28일)"),
    fbWithdraw: L("Low steroids → FSH rises", "低ステロイド → FSH上昇", "類固醇低 → FSH 回升", "낮은 스테로이드 → FSH 상승"),
    fbNegFoll: L("Negative feedback (Days 5–11)", "負のフィードバック (5〜11日)", "負反饋抑制 FSH/LH (第5–11天)", "음성 피드백 (5–11일)"),
    fbPosSurge: L("Positive feedback → LH surge!", "正のフィードバック → LHサージ!", "正反饋 → LH 高峰!", "양성 피드백 → LH 급등!"),
    fbNegLut: L("Negative feedback (Days 16–25)", "負のフィードバック (16〜25日)", "負反饋抑制排卵 (第16–25天)", "음성 피드백 (16–25일)"),
    ovPrim: L("Primary follicles growing", "一次卵胞の発育", "初級卵泡發育", "원시 여포 성장"),
    ovGraaf: L("Mature Graafian follicle", "成熟卵胞 (グラーフ卵胞)", "成熟格拉夫卵泡", "성숙 여포"),
    ovEgg: L("Secondary oocyte released!", "二次卵母細胞の排卵!", "排出次級卵母細胞!", "이차 난모세포 배란!"),
    ovCL: L("Corpus luteum (secretory)", "黄体 (corpus luteum)", "黃體 (corpus luteum)", "황체 (corpus luteum)"),
    ovDeg: L("Corpus luteum degenerating", "黄体の退行", "黃體退化", "황체 퇴화"),
    msgMens: L("<b>Days 1–4 (Menstruation):</b> Low progesterone &amp; oestradiol cause the endometrium to shed. Without negative feedback, pituitary <b>FSH</b> rises to recruit new ovarian follicles.", "<b>1〜4日目（月経）：</b>プロゲステロンとエストラジオールの低下により子宮内膜が剥がれます。負のフィードバックが解除され<b>FSH</b>が上昇して新しい卵胞が育ち始めます。", "<b>第 1–4 天（月經）：</b>孕酮 (progesterone) 與雌二醇 (oestradiol) 下降，子宮內膜脫落。負反饋解除使 <b>FSH</b> 回升，刺激新卵泡發育。", "<b>1–4일(월경):</b> 프로게스테론과 에스트라다이올 감소로 자궁 내막이 탈락한다. 음성 피드백이 풀리며 <b>FSH</b>가 상승해 새 여포를 자극한다."),
    msgNeg1: L("<b>Days 5–11 (Negative feedback):</b> Growing follicle secretes <b>oestradiol</b>, thickening the endometrium while exerting <b>negative feedback</b> on FSH &amp; LH so only one follicle matures.", "<b>5〜11日目（負のフィードバック）：</b>発育中の卵胞が<b>エストラジオール (oestradiol)</b> を分泌して子宮内膜を厚くし、同時にFSH・LHを<b>負のフィードバック</b>で抑えます。", "<b>第 5–11 天（負反饋）：</b>發育中的卵泡分泌<b>雌二醇 (oestradiol)</b> 令子宮內膜增厚，同時對 FSH 和 LH 進行<b>負反饋</b>抑制，確保只有單一卵泡成熟。", "<b>5–11일(음성 피드백):</b> 자라는 여포가 <b>에스트라다이올(oestradiol)</b>을 분비해 내막을 두껍게 하고, FSH와 LH를 <b>음성 피드백</b>으로 억제한다."),
    msgPos: L("<b>Days 12–14 (Positive feedback &amp; LH surge):</b> High oestradiol flips to <b>positive feedback</b>, triggering a sharp <b>LH surge</b> (+ smaller FSH peak) that ruptures the mature follicle at Day 14 (<b>ovulation</b>).", "<b>12〜14日目（正のフィードバックとLHサージ）：</b>高濃度のエストラジオールが<b>正のフィードバック</b>へ切り替わり、急激な<b>LHサージ</b>を引き起こして14日目に<b>排卵 (ovulation)</b> が起こります。", "<b>第 12–14 天（正反饋與 LH 高峰）：</b>高濃度雌二醇轉為<b>正反饋</b>，觸發劇烈的 <b>LH 高峰 (LH surge)</b>（伴隨較小的 FSH 峰），在第 14 天引發<b>排卵 (ovulation)</b>。", "<b>12–14일(양성 피드백과 LH 급등):</b> 고농도 에스트라다이올이 <b>양성 피드백</b>으로 전환되어 급격한 <b>LH 급등(LH surge)</b>을 일으키고 14일째 <b>배란(ovulation)</b>을 유발한다."),
    msgNeg2: L("<b>Days 15–25 (Corpus luteum negative feedback):</b> Ruptured follicle becomes the <b>corpus luteum</b>, secreting high <b>progesterone</b> + oestradiol to maintain the vascular endometrium and inhibit FSH/LH via <b>negative feedback</b>.", "<b>15〜25日目（黄体期の負のフィードバック）：</b>排卵後の卵胞が<b>黄体 (corpus luteum)</b> になり、多量の<b>プロゲステロン</b>とエストラジオールを分泌して子宮内膜を維持し、FSH・LHを負のフィードバックで抑えます。", "<b>第 15–25 天（黃體期負反饋）：</b>排卵後的卵泡轉為<b>黃體 (corpus luteum)</b>，分泌高量<b>孕酮</b>與雌二醇維持血管豐富的子宮內膜，並以<b>負反饋</b>抑制 FSH 與 LH。", "<b>15–25일(황체기 음성 피드백):</b> 배란된 여포가 <b>황체(corpus luteum)</b>로 변해 다량의 <b>프로게스테론</b>과 에스트라다이올을 분비해 내막을 유지하고 FSH/LH를 음성 피드백으로 억제한다."),
    msgLate: L("<b>Days 26–28 (Corpus luteum breakdown):</b> Without hCG from an embryo, the corpus luteum degenerates. Falling progesterone and oestradiol trigger spiral artery constriction, preparing for menstruation.", "<b>26〜28日目（黄体の退行）：</b>胚からのhCGがないため黄体が退行し、プロゲステロンとエストラジオールが急減して月経が始まります。", "<b>第 26–28 天（黃體退化）：</b>沒有胚胎分泌 hCG 時黃體退化，孕酮與雌二醇驟降，準備進入下一次月經。", "<b>26–28일(황체 퇴화):</b> 배아의 hCG가 없으면 황체가 퇴화하여 프로게스테론과 에스트라다이올이 급감하며 월경이 시작된다."),
    legFsh: L("FSH", "FSH (卵胞刺激ホルモン)", "FSH (促卵泡激素)", "FSH (여포 자극 호르몬)"),
    legLh: L("LH", "LH (黄体形成ホルモン)", "LH (黃體生成素)", "LH (황체 형성 호르몬)"),
    legE2: L("Oestradiol", "エストラジオール (oestradiol)", "雌二醇 (oestradiol)", "에스트라다이올 (oestradiol)"),
    legP4: L("Progesterone", "プロゲステロン (progesterone)", "孕酮 (progesterone)", "프로게스테론 (progesterone)"),
    ivfSteps: [
      {
        pill: L("1. Down-reg", "1. 抑制", "1. 降調節", "1. 하향 조절"),
        title: L("1. Down-regulation (GnRH blocker)", "1. ダウンレギュレーション (GnRH抑制)", "1. 降調節（抑制自然週期）", "1. 하향 조절 (자연 주기 억제)"),
        short: L("Halt natural FSH/LH", "自然FSH/LHを停止", "暫停自身 FSH/LH", "자연 FSH/LH 억제"),
        msg: L("<b>Step 1 — Down-regulation:</b> A synthetic GnRH drug suppresses the pituitary gland, halting natural FSH/LH pulses and premature ovulation so clinicians control cycle timing.", "<b>段階1（ダウンレギュレーション）：</b>GnRH製剤で下垂体を抑え、自然なFSH/LH分泌と早すぎる排卵を止めて周期を管理します。", "<b>步驟 1 — 降調節：</b>使用 GnRH 藥物抑制垂體分泌自身的 FSH 與 LH，防止過早排卵以便臨床精準控制週期。", "<b>1단계 — 하향 조절:</b> GnRH 약물로 뇌하수체의 자연 FSH/LH 분비와 조기 배란을 억제해 의료진이 주기 시점을 조절한다.")
      },
      {
        pill: L("2. Superovulation", "2. 過排卵", "2. 超排卵", "2. 과배란 유도"),
        title: L("2. Superovulation (high FSH)", "2. 過排卵刺激 (高用量FSH)", "2. 超排卵刺激（高劑量 FSH）", "2. 과배란 유도 (고용량 FSH)"),
        short: L("Multiple follicles mature", "複数卵胞が同時に成熟", "多個卵泡同時成熟", "여러 여포 동시 성숙"),
        msg: L("<b>Step 2 — Superovulation:</b> Daily high-dose <b>FSH</b> injections stimulate many ovarian follicles to mature together (producing multiple eggs instead of one).", "<b>段階2（過排卵刺激）：</b>連日の高用量<b>FSH</b>注射により、1個ではなく複数の卵胞を同時に成熟させます。", "<b>步驟 2 — 超排卵：</b>每日注射高劑量 <b>FSH</b>，促使卵巢內多個卵泡同時成熟（取得多顆卵子而非單一卵子）。", "<b>2단계 — 과배란 유도:</b> 매일 고용량 <b>FSH</b>를 주사해 난소에서 하나의 여포 대신 여러 여포가 함께 성숙하도록 자극한다.")
      },
      {
        pill: L("3. Egg retrieval", "3. 採卵", "3. 取卵", "3. 난자 채취"),
        title: L("3. hCG trigger & egg retrieval", "3. hCG投与と採卵", "3. 觸發排卵與取卵", "3. hCG 투여 및 난자 채취"),
        short: L("Aspirate mature ova", "成熟卵子を吸引採取", "吸取成熟卵母細胞", "성숙 난자 흡입 채취"),
        msg: L("<b>Step 3 — Egg retrieval:</b> An <b>hCG</b> injection (mimicking the LH surge) completes egg maturation; mature ova are aspirated from follicles and sperm are collected.", "<b>段階3（採卵）：</b>LHサージを模倣する<b>hCG</b>注射で成熟を完了させ、針で卵胞から卵子を採取し、精子も準備します。", "<b>步驟 3 — 取卵：</b>注射模擬 LH 高峰的 <b>hCG</b> 完成卵子最後成熟，再用穿刺針抽吸成熟卵母細胞並採集精子。", "<b>3단계 — 난자 채취:</b> LH 급등을 모방하는 <b>hCG</b> 주사로 최종 성숙을 유도한 뒤 여포에서 성숙 난자를 채취하고 정자를 준비한다.")
      },
      {
        pill: L("4. Fertilisation", "4. 体外受精", "4. 體外受精", "4. 체외 수정"),
        title: L("4. External fertilisation (in vitro)", "4. 体外受精と初期胚培養", "4. 體外受精與胚胎培養", "4. 체외 수정 및 배아 배양"),
        short: L("Mix ova + sperm in dish", "培養皿で受精・胚発生", "培養皿內受精並發育", "배양 접시에서 수정·분열"),
        msg: L("<b>Step 4 — Fertilisation in vitro:</b> Washed sperm are mixed with eggs in a temperature-controlled culture dish; fertilised zygotes divide by mitosis to form embryos.", "<b>段階4（体外受精）：</b>培養皿内で卵子と洗浄した精子を混ぜて受精させ、受精卵の分裂・初期発生を観察します。", "<b>步驟 4 — 體外受精：</b>將處理後的精子與卵子在培養皿中混合完成受精，受精卵進行有絲分裂發育為早期胚胎。", "<b>4단계 — 체외 수정:</b> 배양 접시에서 난자와 정자를 섞어 수정시키고, 수정란이 유사분열로 배아로 자라는 과정을 관찰한다.")
      },
      {
        pill: L("5. Transfer", "5. 胚移植", "5. 胚胎移植", "5. 배아 이식"),
        title: L("5. Oestradiol/progesterone support & transfer", "5. ホルモン補充と胚移植", "5. 孕酮/雌二醇支持與移植", "5. 호르몬 보충 및 배아 이식"),
        short: L("Prepare endometrium", "子宮内膜を整えて着床へ", "維持子宮內膜利於著床", "자궁 내막 유지 및 착상"),
        msg: L("<b>Step 5 — Hormone support &amp; embryo transfer:</b> <b>Progesterone</b> (and <b>oestradiol</b>) thicken and maintain the endometrium because natural corpus luteum support was suppressed; selected embryo(s) are transferred to the uterus.", "<b>段階5（ホルモン補充と胚移植）：</b><b>プロゲステロン</b>と<b>エストラジオール</b>を補充して子宮内膜を着床可能な状態に維持し、選んだ胚を子宮へ移植します。", "<b>步驟 5 — 激素支持與胚胎移植：</b>補充<b>孕酮</b>與<b>雌二醇</b>令子宮內膜增厚並維持分泌期狀態，再將篩選出的胚胎移植入子宮。", "<b>5단계 — 호르몬 보충 및 배아 이식:</b> <b>프로게스테론</b>과 <b>에스트라다이올</b>을 투여해 자궁 내막을 두껍고 안정적으로 유지한 뒤 선별된 배아를 자궁에 이식한다.")
      }
    ],
    ex0: L("Days 5–11 & 16–25: negative feedback keeps FSH/LH low. Days 12–14: high oestradiol triggers positive feedback → LH surge → ovulation. IVF uses FSH (superovulation) and progesterone/oestradiol (endometrium).", "5〜11日・16〜25日は負のフィードバックでFSH/LHを抑制。12〜14日は高エストラジオールの正のフィードバックでLHサージ・排卵。IVFはFSHで過排卵、黄体ホルモンで内膜を維持。", "第 5–11 及 16–25 天以負反饋抑制 FSH/LH；第 12–14 天高雌二醇觸發正反饋引致 LH 高峰及排卵。IVF 以 FSH 促超排卵，並用孕酮與雌二醇支持子宮內膜。", "5–11일 및 16–25일은 음성 피드백으로 FSH/LH를 억제하고, 12–14일은 고농도 에스트라다이올이 양성 피드백(LH 급등)으로 배란을 일으킨다. IVF는 FSH로 과배란을, 프로게스테론/에스트라다이올로 내막 유지를 돕는다."),
    md0: L("Oestradiol switches from negative feedback (at moderate levels) to positive feedback once it remains above threshold for ~36–48 h, sensitising the anterior pituitary to GnRH and causing the LH surge. In IVF, down-regulation prevents a premature spontaneous LH surge before multiple follicles are ready.", "エストラジオールは低〜中濃度では負のフィードバックを働かせますが、高濃度が持続すると下垂体前葉のGnRH感受性を高めて正のフィードバック（LHサージ）を起こします。体外受精ではダウンレギュレーションにより早発LHサージを防ぎます。", "雌二醇在低至中等水平時產生負反饋，但當高濃度持續超過閾值約 36–48 小時，會轉而提高垂體對 GnRH 的敏感度，觸發正反饋與 LH 高峰。在 IVF 中，降調節可防止多個卵泡尚未成熟便發生自發性 LH 高峰。", "에스트라다이올은 중저농도에서 음성 피드백을 보이지만, 역치 이상의 고농도가 지속되면 뇌하수체 전엽의 GnRH 민감도를 높여 양성 피드백(LH 급등)을 일으킨다. IVF에서 하향 조절은 조기 자연 배란을 막는다."),
    ref0: L("Syllabus D3.1.5, D3.1.7 (SL)", "シラバス D3.1.5, D3.1.7 (SL)", "課程大綱 D3.1.5, D3.1.7 (SL)", "교육과정 D3.1.5, D3.1.7 (SL)"),

    /* ---- Tab 1: Flower & Seed Germination ---- */
    modeFlower: L("Flower & S-alleles (D3.1.9, .11)", "花と自家不和合性 (D3.1.9, .11)", "花結構與自交不親和 (D3.1.9, .11)", "꽃 구조와 자가 불화합성 (D3.1.9, .11)"),
    modeSeed: L("Seed germination (D3.1.12)", "種子発芽実験 (D3.1.12)", "種子萌發實驗 (D3.1.12)", "종자 발아 실험 (D3.1.12)"),
    aria1Fl: L("Cross-section of an insect-pollinated flower and S-allele self-incompatibility panel", "虫媒花の断面図とS対立遺伝子による自家不和合性の図", "蟲媒花縱切面及 S 等位基因自交不親和性圖解", "충매화 단면도 및 S 대립 유전자 자가 불화합성 그림"),
    aria1Sd: L("Germinating seed cross-section showing germination requirements and gibberellin-amylase cascade", "発芽中の種子の発芽条件とジベレリン・アミラーゼ経路の図", "萌發種子切面及赤黴素—澱粉酶級聯圖", "발아 중인 종자 단면도와 지베렐린-아밀레이스 발아 경로 그림"),
    flParts: {
      sepal: {
        name: L("Sepal", "がく片 (sepal)", "萼片 (sepal)", "꽃받침 (sepal)"),
        desc: L("<b>Sepal:</b> Protective leaf-like outer whorl that encloses and shields the developing flower bud before opening.", "<b>がく片 (sepal):</b> 開花前のつぼみを包み込み、乾燥や物理的損傷から保護する外側の葉状構造です。", "<b>萼片 (sepal)：</b>位於最外層的葉狀保護結構，在花蕾綻放前包覆並保護內部花器。", "<b>꽃받침(sepal):</b> 꽃봉오리가 피기 전에 내부 기관을 감싸 보호하는 바깥쪽 잎 모양 구조이다.")
      },
      petal: {
        name: L("Petal", "花弁 (petal)", "花瓣 (petal)", "꽃잎 (petal)"),
        desc: L("<b>Petal (insect-pollinated):</b> Large, brightly coloured and scented with nectar guides to attract insect pollinators visually and chemically.", "<b>花弁 (petal・虫媒花):</b> 大きく鮮やかな色と香り・蜜標をもち、視覚と嗅覚で昆虫を誘引します。", "<b>花瓣 (petal，蟲媒花)：</b>大型、色彩鮮豔並帶氣味與蜜源導引線，吸引昆蟲前來傳粉。", "<b>꽃잎(petal, 충매화):</b> 크고 화려한 색과 향기, 꿀 안내 무늬로 곤충 매개자를 유인한다.")
      },
      anther: {
        name: L("Anther (stamen)", "葯 (anther・雄しべ)", "花藥 (anther，雄蕊)", "꽃밥 (anther, 수술)"),
        desc: L("<b>Anther (part of stamen):</b> Site of meiosis producing haploid <b>pollen grains</b>; positioned inside the flower where foraging insects brush past.", "<b>葯 (anther・雄しべの一部):</b> 減数分裂によって半数体の<b>花粉粒</b>をつくる器官です。", "<b>花藥 (anther，雄蕊一部分)：</b>進行減數分裂產生單倍體<b>花粉粒</b>，位置恰好讓覓食昆蟲接觸。", "<b>꽃밥(anther, 수술 일부):</b> 감수 분열로 반수체 <b>꽃가루(pollen)</b>를 생산하는 부분이다.")
      },
      filament: {
        name: L("Filament (stamen)", "花糸 (filament・雄しべ)", "花絲 (filament，雄蕊)", "수술대 (filament, 수술)"),
        desc: L("<b>Filament (part of stamen):</b> Stalk that supports the anther at the right height and angle for insects to pick up pollen.", "<b>花糸 (filament・雄しべの一部):</b> 昆虫が花粉に触れやすい高さ・角度に葯を支える柄です。", "<b>花絲 (filament，雄蕊一部分)：</b>支撐花藥的細柄，使其置於適合昆蟲沾附花粉的位置。", "<b>수술대(filament, 수술 일부):</b> 곤충이 꽃가루를 묻히기 알맞은 위치에 꽃밥을 받쳐 주는 자루이다.")
      },
      pollen: {
        name: L("Pollen grain", "花粉粒 (pollen)", "花粉粒 (pollen)", "꽃가루 (pollen)"),
        desc: L("<b>Pollen grain:</b> Sticky/spiky outer wall adheres to insects. <b>Pollination</b> is pollen transfer from anther to stigma — distinct from <b>fertilisation</b>!", "<b>花粉粒 (pollen):</b> 粘着性やトゲのある外壁で昆虫に付着します。<b>受粉 (pollination)</b> は葯から柱頭への移動であり、<b>受精 (fertilisation)</b> とは別です。", "<b>花粉粒 (pollen)：</b>表面帶黏性或刺突，易附著於昆蟲身體。<b>傳粉 (pollination)</b> 是花粉由花藥轉移至柱頭，不同於<b>受精 (fertilisation)</b>。", "<b>꽃가루(pollen):</b> 끈적이거나 돌기가 있는 외벽으로 곤충에 잘 붙는다. <b>수분(pollination)</b>은 꽃가루가 암술머리로 옮겨지는 과정으로 <b>수정(fertilisation)</b>과 구분된다.")
      },
      stigma: {
        name: L("Stigma (carpel)", "柱頭 (stigma・雌しべ)", "柱頭 (stigma，雌蕊)", "암술머리 (stigma, 암술)"),
        desc: L("<b>Stigma (part of carpel):</b> Sticky receptive tip inside the flower that traps pollen from visiting insects and checks <b>S-allele</b> compatibility.", "<b>柱頭 (stigma・雌しべの一部):</b> 粘着性のある先端で昆虫から花粉を受け取り、<b>S対立遺伝子</b>の適合性を識別します。", "<b>柱頭 (stigma，雌蕊一部分)：</b>黏性頂端，負責黏附昆蟲帶來的花粉並辨識 <b>S 等位基因</b>是否親和。", "<b>암술머리(stigma, 암술 일부):</b> 끈적한 끝부분으로 곤충이 옮긴 꽃가루를 받아 <b>S 대립 유전자</b> 적합성을 판별한다.")
      },
      style: {
        name: L("Style (carpel)", "花柱 (style・雌しべ)", "花柱 (style，雌蕊)", "암술대 (style, 암술)"),
        desc: L("<b>Style (part of carpel):</b> Supportive stalk elevating the stigma and forming the biochemical pathway down which a compatible pollen tube grows.", "<b>花柱 (style・雌しべの一部):</b> 柱頭を支え、適合した花粉管が胚珠へ向かって伸びる経路となります。", "<b>花柱 (style，雌蕊一部分)：</b>連接柱頭與子房，為親和花粉管向下生長進入胚珠提供通道。", "<b>암술대(style, 암술 일부):</b> 암술머리를 받치고 적합 판정을 받은 꽃가루관이 배주로 자라 내려가는 통로이다.")
      },
      ovary: {
        name: L("Ovary (carpel)", "子房 (ovary・雌しべ)", "子房 (ovary，雌蕊)", "씨방 (ovary, 암술)"),
        desc: L("<b>Ovary (part of carpel):</b> Encloses and protects one or more ovules (and often secretes nectar at its base); develops into the fruit after fertilisation.", "<b>子房 (ovary・雌しべの一部):</b> 胚珠を保護し（基部に蜜腺をもつことが多い）、受精後に果実へと発達します。", "<b>子房 (ovary，雌蕊一部分)：</b>包圍並保護胚珠（基部常有蜜腺），受精後發育成為果實。", "<b>씨방(ovary, 암술 일부):</b> 밑씨(배주)를 감싸 보호하며(기부에 꿀샘 위치), 수정 후 열매로 자란다.")
      },
      ovule: {
        name: L("Ovule (carpel)", "胚珠 (ovule・雌しべ)", "胚珠 (ovule，雌蕊)", "밑씨 / 배주 (ovule, 암술)"),
        desc: L("<b>Ovule:</b> Houses the haploid female gamete. <b>Fertilisation</b> occurs here when the male gamete nucleus from the pollen tube fuses with the egg nucleus, forming a seed.", "<b>胚珠 (ovule):</b> 半数体の卵細胞を含みます。花粉管から運ばれた雄性配偶子の核が卵核と融合する<b>受精 (fertilisation)</b> が起き、種子になります。", "<b>胚珠 (ovule)：</b>內含單倍體雌配子。花粉管送入的雄配子細胞核在此與卵細胞核融合完成<b>受精 (fertilisation)</b>，隨後發育為種子。", "<b>밑씨(ovule):</b> 반수체 난세포를 품고 있다. 꽃가루관이 전달한 웅성 배우자 핵과 난핵이 융합하는 <b>수정(fertilisation)</b>이 일어나 종자로 발달한다.")
      }
    },
    sTestLbl: L("Self-incompatibility check (Carpel S₁S₂)", "自家不和合性テスト (雌しべ S₁S₂)", "自交不親和測試（雌蕊基因型 S₁S₂）", "자가 불화합성 검사 (암술 S₁S₂)"),
    s1Btn: L("Pollen S₁ (self)", "花粉 S₁ (自家)", "花粉 S₁ (自交)", "꽃가루 S₁ (자가)"),
    s2Btn: L("Pollen S₂ (self)", "花粉 S₂ (自家)", "花粉 S₂ (自交)", "꽃가루 S₂ (자가)"),
    s3Btn: L("Pollen S₃ (cross)", "花粉 S₃ (他家)", "花粉 S₃ (異交)", "꽃가루 S₃ (타가)"),
    sTitleSvg: L("S-allele check", "S対立遺伝子判定", "S 基因型判定", "S 대립 유전자 판별"),
    sCarpelSvg: L("Carpel: S₁S₂", "雌しべ: S₁S₂", "雌蕊：S₁S₂", "암술: S₁S₂"),
    sBlockedSvg: L("Blocked!", "伸長停止!", "受阻!", "차단됨!"),
    sFertSvg: L("Fertilisation!", "受精完了!", "完成受精!", "수정 성공!"),
    sPollSvg: L("Pollination", "受粉", "傳粉", "수분"),
    sMsgBlocked: L("<b>Self-incompatibility (Pollen {p} on Carpel S₁S₂):</b> Because {p} matches an S-allele in the maternal carpel, biochemical recognition on the stigma/style blocks pollen tube growth. <b>Pollination</b> occurred, but <b>fertilisation</b> is prevented — promoting cross-pollination and genetic variation!", "<b>自家不和合性（花粉 {p} × 雌しべ S₁S₂）：</b>花粉の {p} が雌しべのS対立遺伝子と一致するため、生化学的認識により花粉管の伸長が阻害されます。<b>受粉</b>は起きても<b>受精</b>は防がれ、他家受粉による遺伝的多様性が高まります。", "<b>自交不親和（花粉 {p} 落在雌蕊 S₁S₂）：</b>花粉的 {p} 與母本雌蕊的 S 等位基因相同，柱頭/花柱的生化識別會阻斷花粉管生長。雖已完成<b>傳粉</b>，但阻止了<b>受精</b>，藉此促進異花傳粉與遺傳變異！", "<b>자가 불화합성(꽃가루 {p} × 암술 S₁S₂):</b> 꽃가루 {p}가 암술의 S 대립 유전자와 일치하므로 암술머리/암술대의 생화학적 인식이 꽃가루관 생장을 막는다. <b>수분</b>은 일어났지만 <b>수정</b>은 차단되어 타가 수분과 유전적 다양성을 촉진한다!"),
    sMsgCross: L("<b>Compatible cross-pollination (Pollen S₃ on Carpel S₁S₂):</b> {p} carries a different S-allele from the maternal plant. The pollen tube grows down the style into the ovule so the male and female gamete nuclei fuse (<b>fertilisation</b>) → diploid zygote &amp; seed!", "<b>和合性の他家受粉（花粉 S₃ × 雌しべ S₁S₂）：</b>異なるS対立遺伝子をもつため花粉管が花柱を伸びて胚珠へ達し、雄・雌配偶子の核が融合して<b>受精 (fertilisation)</b> が起こり、種子へと発達します！", "<b>親和性異花傳粉（花粉 S₃ 落在雌蕊 S₁S₂）：</b>{p} 攜帶與母本不同的 S 等位基因。花粉管順利穿過花柱進入胚珠，雌雄配子核融合完成<b>受精 (fertilisation)</b>，發育出二倍體合子與種子！", "<b>화합성 타가 수분(꽃가루 S₃ × 암술 S₁S₂):</b> {p}는 모체와 다른 S 대립 유전자이므로 꽃가루관이 암술대를 타고 밑씨까지 자라 웅성·자성 배우자 핵이 융합(<b>수정</b>)하여 배수체 접합자와 종자를 만든다!"),
    /* Seed germination */
    sdWater: L("Water", "水 (water)", "水分 (water)", "물 (water)"),
    sdOxygen: L("Oxygen (O₂)", "酸素 (O₂)", "氧氣 (O₂)", "산소 (O₂)"),
    sdWarmth: L("Warmth (25 °C)", "適温 (25 °C)", "適宜溫度 (25 °C)", "적정 온도 (25 °C)"),
    sdGA: L("Gibberellin", "ジベレリン (gibberellin)", "赤黴素 (gibberellin)", "지베렐린 (gibberellin)"),
    sdStarchSvg: L("Starch store", "デンプン貯蔵", "澱粉儲備", "녹말 저장"),
    sdAmylSvg: L("Amylase", "アミラーゼ", "澱粉酶", "아밀레이스"),
    sdSugarSvg: L("Maltose / Glucose", "マルトース/グルコース", "麥芽糖 / 葡萄糖", "엿당 / 포도당"),
    sdRadSvg: L("Radicle (root)", "幼根 (radicle)", "胚根 (radicle)", "어린뿌리 (radicle)"),
    sdPlumSvg: L("Plumule (shoot)", "幼芽 (plumule)", "胚芽 (plumule)", "어린줄기 (plumule)"),
    sdStep1: L("1. Water imbibition", "1. 吸水", "1. 吸水膨脹", "1. 수분 흡수"),
    sdStep2: L("2. Gibberellin → amylase", "2. ジベレリン → アミラーゼ", "2. 赤黴素 → 澱粉酶", "2. 지베렐린 → 아밀레이스"),
    sdStep3: L("3. Starch → maltose/glucose", "3. デンプン → 糖へ分解", "3. 澱粉 → 麥芽糖/葡萄糖", "3. 녹말 → 엿당/포도당"),
    sdStep4: L("4. O₂ respiration → growth", "4. 好気呼吸 → 成長", "4. 有氧呼吸 → 胚生長", "4. 산소 호흡 → 생장"),
    sdMsgOk: L("<b>Germination active!</b> Water hydrates tissues and lets the embryo release <b>gibberellin</b>, which induces <b>amylase</b> production to hydrolyse insoluble <b>starch → maltose &amp; glucose</b>. With <b>O₂</b> and <b>warmth</b>, aerobic respiration generates ATP for <b>radicle</b> (root) and <b>plumule</b> (shoot) growth.", "<b>発芽進行中！</b>吸水により胚が<b>ジベレリン (gibberellin)</b> を分泌し、<b>アミラーゼ (amylase)</b> が合成されて不溶性の<b>デンプンをマルトース・グルコース</b>へ加水分解します。<b>酸素</b>と<b>適温</b>により好気呼吸でATPをつくり、<b>幼根 (radicle)</b> と<b>幼芽 (plumule)</b> が伸びます。", "<b>種子成功萌發！</b>吸水後胚胎釋出<b>赤黴素 (gibberellin)</b>，誘導合成<b>澱粉酶 (amylase)</b> 將不溶性<b>澱粉水解為麥芽糖與葡萄糖</b>；配合<b>氧氣</b>與<b>適宜溫度</b>進行有氧呼吸提供 ATP，推動<b>胚根 (radicle)</b> 與<b>胚芽 (plumule)</b> 生長。", "<b>발아 진행 중!</b> 수분이 흡수되면 배가 <b>지베렐린(gibberellin)</b>을 분비해 <b>아밀레이스(amylase)</b> 합성을 유도하고, 불용성 <b>녹말을 엿당과 포도당</b>으로 가수분해한다. <b>산소</b>와 <b>적정 온도</b>에서 산소 호흡으로 ATP를 만들어 <b>어린뿌리(radicle)</b>와 <b>어린줄기(plumule)</b>가 자란다."),
    sdMsgNoW: L("<b>Dormant (No water):</b> Dry seed tissues have immobile enzymes and no hydrolysis medium; the testa cannot split and gibberellin signalling cannot proceed.", "<b>休眠中（水不足）：</b>乾燥状態では酵素が働けず、種皮も破れません。吸水がないとジベレリン誘導も進みません。", "<b>休眠（缺水）：</b>乾燥組織內酶無法活化，種皮不能破裂，赤黴素訊號與水解反應也無法展開。", "<b>휴면 상태(물 부족):</b> 건조한 조직에서는 효소가 작동하지 못하고 종피가 터지지 않으며 지베렐린 신호도 진행되지 않는다."),
    sdMsgNoGA: L("<b>Starch locked (No gibberellin):</b> Even with water, O₂, and warmth, without <b>gibberellin</b> the seed's aleurone/storage cells do not produce <b>amylase</b>, so starch stays unhydrolysed and the embryo lacks soluble sugar.", "<b>発芽停止（ジベレリンなし）：</b>水・酸素・温度があっても、<b>ジベレリン</b>がなければ<b>アミラーゼ</b>がつくられず、デンプンを糖に分解できません。", "<b>無法動員養分（缺赤黴素）：</b>即使有水、氧氣和溫度，缺少<b>赤黴素</b>就無法合成<b>澱粉酶</b>，澱粉不能水解為可溶糖，胚芽與胚根缺乏燃料。", "<b>발아 정지(지베렐린 없음):</b> 물, 산소, 온도가 있어도 <b>지베렐린</b>이 없으면 <b>아밀레이스</b>가 생성되지 않아 녹말이 당으로 분해되지 않는다."),
    sdMsgNoO2: L("<b>Blocked (No oxygen):</b> Amylase hydrolyses starch to sugar, but without <b>O₂</b> aerobic respiration cannot supply sufficient ATP for mitosis and radicle/plumule emergence.", "<b>成長停止（酸素不足）：</b>糖ができても<b>酸素</b>がないため好気呼吸で十分なATPを合成できず、幼根や幼芽が伸びられません。", "<b>生長受阻（缺氧）：</b>即使澱粉已被水解成糖，但缺少<b>氧氣</b>便無法進行有氧呼吸產生足夠 ATP 供細胞分裂與胚根伸長。", "<b>생장 차단(산소 부족):</b> 당이 생성되어도 <b>산소</b>가 부족해 산소 호흡으로 충분한 ATP를 만들지 못하므로 어린뿌리와 어린줄기가 자라지 못한다."),
    sdMsgNoT: L("<b>Too cold (Lack of warmth):</b> Low kinetic energy slows gibberellin synthesis, amylase catalysis, and respiratory enzymes far below the rate needed for germination.", "<b>低温停止（温度不足）：</b>分子の運動エネルギーが低く、アミラーゼや呼吸酵素の反応速度が極めて遅いため発芽しません。", "<b>低溫休眠（缺乏適宜溫度）：</b>分子動能太低，令澱粉酶與呼吸酶催化速率過慢，無法啟動萌發。", "<b>저온 정지(온도 부족):</b> 분자 운동 에너지가 낮아 아밀레이스와 호흡 효소 반응 속도가 너무 느리므로 발아하지 못한다."),
    ex1: L("Distinguish pollination (pollen transfer) from fertilisation (gamete fusion in ovule). Self-incompatibility (S-alleles) blocks self pollen tubes. Seed germination needs water, O₂, warmth & gibberellin → amylase → starch to maltose/glucose.", "受粉（花粉の移動）と受精（胚珠内での配偶子融合）を区別。S対立遺伝子による自家不和合性は他家受粉を促す。発芽には水・O₂・適温とジベレリン→アミラーゼ→デンプン加水分解が必要。", "區分傳粉（花粉轉移）與受精（胚珠內配子融合）；S 等位基因自交不親和促進異交。萌發需要水、氧氣、適溫，以及赤黴素誘導澱粉酶將澱粉水解成麥芽糖/葡萄糖。", "수분(꽃가루 이동)과 수정(밑씨 내 배우자 융합)을 구분한다. S 대립 유전자 자가 불화합성은 타가 수분을 촉진하며, 발아는 물·O₂·적정 온도 및 지베렐린→아밀레이스→녹말 분해가 필요하다."),
    md1: L("Pollen dispersal/pollination moves male gametophytes between flowers, whereas seed dispersal moves fertilised seeds away from the parent plant to reduce competition. During germination, embryo-derived gibberellin induces transcription of the amylase gene so stored starch becomes mobile respiratory substrate.", "受粉と種子散布（親植物との競争回避）も区別しましょう。発芽時には胚が放出したジベレリンがアミラーゼ遺伝子の転写を誘導し、貯蔵デンプンを呼吸基質（マルトース・グルコース）に変えます。", "注意區分傳粉與種子散播（減少與親代競爭）。種子萌發時，胚胎分泌的赤黴素誘導糊粉層轉錄澱粉酶基因，將不溶澱粉轉化為可運輸的呼吸受質。", "수분과 종자 산포(모체와의 경쟁 감소)도 구분해야 한다. 발아 중 배가 방출한 지베렐린은 아밀레이스 유전자 발현을 유도해 저장 녹말을 호흡 기질로 바꾼다."),
    ref1: L("Syllabus D3.1.8, D3.1.9, D3.1.11, D3.1.12 (SL)", "シラバス D3.1.8, D3.1.9, D3.1.11, D3.1.12 (SL)", "課程大綱 D3.1.8, D3.1.9, D3.1.11, D3.1.12 (SL)", "교육과정 D3.1.8, D3.1.9, D3.1.11, D3.1.12 (SL)"),

    /* ---- Tab 2: Polyspermy, hCG, Childbirth (AHL) ---- */
    modePoly: L("Polyspermy & blastocyst", "多精拒否と胚盤胞", "防多精與囊胚", "다수정 방지·포배"),
    modeHcg: L("hCG pregnancy test", "hCG 妊娠検査", "hCG 驗孕試紙", "hCG 임신 진단"),
    modeBirth: L("Childbirth feedback", "分娩の正のFB", "分娩正反饋", "분만 양성 피드백"),
    aria2Poly: L("Acrosome reaction, cortical reaction polyspermy block and blastocyst diagram", "先体反応・表層反応による多精拒否と胚盤胞の図", "頂體反應、皮層反應防止多精入卵及囊胚結構圖", "첨체 반응, 피질 반응 다수정 차단 및 포배 그림"),
    aria2Hcg: L("hCG monoclonal antibody lateral-flow pregnancy test strip", "モノクローナル抗体を用いたhCG妊娠検査薬の図", "使用單克隆抗體的 hCG 側向流驗孕試紙圖解", "단일 클론 항체를 이용한 hCG 임신 진단 스트립 그림"),
    aria2Birth: L("Positive feedback loop of oxytocin and uterine contractions during childbirth", "分娩時のオキシトシン分泌と子宮収縮の正のフィードバック図", "分娩時催產素與子宮收縮的正反饋迴路圖", "분만 시 옥시토신과 자궁 수축의 양성 피드백 고리 그림"),
    polySteps: [
      {
        pill: L("1. Bind", "1. 結合", "1. 結合", "1. 결합"),
        svgLbl: L("1. Sperm binds zona pellucida", "1. 透明帯への結合", "1. 精子結合透明帶", "1. 정자-투명대 결합"),
        msg: L("<b>1. Zona pellucida binding:</b> Capacitated sperm reach the secondary oocyte and bind glycoprotein receptors on the outer <b>zona pellucida</b>.", "<b>1. 透明帯への結合：</b>受精能を獲得した精子が卵子の外側にある<b>透明帯 (zona pellucida)</b> の糖タンパク質受容体に結合します。", "<b>1. 結合透明帶：</b>獲得受精能力的精子到達次級卵母細胞外層，結合<b>透明帶 (zona pellucida)</b> 上的糖蛋白受體。", "<b>1. 투명대 결합:</b> 수정능을 획득한 정자가 난자 바깥쪽 <b>투명대(zona pellucida)</b>의 당단백질 수용체에 결합한다.")
      },
      {
        pill: L("2. Acrosome", "2. 先体反応", "2. 頂體反應", "2. 첨체 반응"),
        svgLbl: L("2. Acrosome enzymes digest path", "2. 先体酵素が透明帯を分解", "2. 頂體酶消化通道", "2. 첨체 효소가 경로 소화"),
        msg: L("<b>2. Acrosome reaction:</b> Exocytosis of the sperm <b>acrosome</b> releases hydrolytic enzymes (proteases) that digest a narrow tunnel through the zona pellucida.", "<b>2. 先体反応 (acrosome reaction)：</b>精子の<b>先体</b>がエキソサイトーシスで加水分解酵素を放出し、透明帯を溶かして進みます。", "<b>2. 頂體反應 (acrosome reaction)：</b>精子頭部的<b>頂體</b>經胞吐釋出水解酶，在透明帶中消化出一條通道。", "<b>2. 첨체 반응(acrosome reaction):</b> 정자의 <b>첨체</b>가 세포 외 배출로 가수분해 효소를 방출해 투명대를 뚫고 지나간다.")
      },
      {
        pill: L("3. Fusion", "3. 膜融合", "3. 膜融合", "3. 막 융합"),
        svgLbl: L("3. First sperm fuses with egg", "3. 最初の精子が卵細胞膜と融合", "3. 首枚精子與卵膜融合", "3. 첫 정자와 난자 막 융합"),
        msg: L("<b>3. Plasma membrane fusion:</b> The first sperm reaches and fuses with the oocyte plasma membrane, delivering its haploid nucleus (n) into the cytoplasm.", "<b>3. 細胞膜の融合：</b>最初に到達した精子の膜が卵細胞膜と融合し、半数体核 (n) が卵細胞質へ入ります。", "<b>3. 細胞膜融合：</b>首枚到達卵細胞膜的精子發生膜融合，將單倍體精子細胞核 (n) 送入卵細胞質。", "<b>3. 원형질막 융합:</b> 가장 먼저 도달한 정자의 막이 난자 세포막과 융합하여 반수체 핵(n)이 세포질로 들어간다.")
      },
      {
        pill: L("4. Cortical", "4. 表層反応", "4. 皮層反應", "4. 피질 반응"),
        svgLbl: L("4. Cortical reaction blocks polyspermy!", "4. 表層反応で透明帯が硬化・多精拒否!", "4. 皮層反應硬化透明帶，阻擋多精!", "4. 피질 반응으로 투명대 경화·다수정 차단!"),
        msg: L("<b>4. Cortical reaction (polyspermy block):</b> Cortical granules inside the egg fuse with the plasma membrane and release enzymes that harden/cross-link the zona pellucida and destroy sperm receptors — preventing <b>polyspermy</b> (lethal polyploidy).", "<b>4. 表層反応 (cortical reaction・多精拒否)：</b>卵表層の表層顆粒が酵素を放出して透明帯を硬化・受容体を分解し、2匹目以降の侵入（<b>多精</b>）を防ぎます。", "<b>4. 皮層反應 (cortical reaction，防止多精)：</b>卵細胞內的皮層顆粒經胞吐釋出酶，使透明帶硬化並破壞精子受體，徹底阻止第二枚精子進入（避免多倍體致死）。", "<b>4. 피질 반응(cortical reaction, 다수정 차단):</b> 난자 피질 과립이 효소를 방출해 투명대를 단단히 경화시키고 수용체를 파괴함으로써 추가 정자 침입(<b>다수정</b>)을 막는다.")
      },
      {
        pill: L("5. Blastocyst", "5. 胚盤胞", "5. 囊胚", "5. 포배"),
        svgLbl: L("5. Blastocyst & inner cell mass", "5. 胚盤胞と内細胞塊", "5. 囊胚與內細胞團", "5. 포배와 속세포덩어리"),
        msg: L("<b>5. Blastocyst formation (~Day 5–7):</b> Mitotic cleavage forms a hollow <b>blastocyst</b> with an <b>inner cell mass</b> (becomes the embryo), fluid cavity, and outer <b>trophoblast</b> (implants into endometrium and secretes <b>hCG</b>).", "<b>5. 胚盤胞の形成：</b>卵割により、<b>内細胞塊 (inner cell mass)</b>・胞胚腔・外側の<b>栄養芽層 (trophoblast)</b> からなる<b>胚盤胞 (blastocyst)</b> になり、子宮内膜へ着床して<b>hCG</b>を分泌します。", "<b>5. 囊胚發育（約第 5–7 天）：</b>受精卵經有絲分裂形成中空<b>囊胚 (blastocyst)</b>，包含發育為胚胎的<b>內細胞團 (inner cell mass)</b>、囊胚腔，以及著床並分泌 <b>hCG</b> 的<b>滋養層 (trophoblast)</b>。", "<b>5. 포배 형성(~5–7일):</b> 수정란이 난할을 거쳐 <b>속세포덩어리(inner cell mass)</b>, 액체 강, 자궁 내막에 착상하며 <b>hCG</b>를 분비하는 바깥 <b>영양막(trophoblast)</b>을 갖춘 <b>포배(blastocyst)</b>가 된다.")
      }
    ],
    zonaLbl: L("Zona pellucida", "透明帯", "透明帶", "투명대"),
    cortLbl: L("Cortical granules", "表層顆粒", "皮層顆粒", "피질 과립"),
    icmLbl: L("Inner cell mass", "内細胞塊", "內細胞團", "속세포덩어리"),
    trophLbl: L("Trophoblast (→ hCG)", "栄養芽層 (→ hCG)", "滋養層 (→ hCG)", "영양막 (→ hCG)"),
    /* hCG strip */
    hcgPosBtn: L("Pregnant sample (+hCG)", "妊娠尿 (+hCG)", "懷孕尿液樣本 (+hCG)", "임신 소변 (+hCG)"),
    hcgNegBtn: L("Non-pregnant (−hCG)", "非妊娠尿 (−hCG)", "未懷孕尿液樣本 (−hCG)", "비임신 소변 (−hCG)"),
    hcgFlowLbl: L("Capillary flow progress", "展開の進行", "層析流動進度", "모세관 전개 진행도"),
    hcgPad: L("Sample", "試料", "樣本區", "시료"),
    hcgConj: L("Mobile Ab*", "標識抗体*", "標記抗體*", "표지 항체*"),
    hcgTest: L("Test (T)", "判定線 T", "測試線 T", "검사선 T"),
    hcgCtrl: L("Control (C)", "対照線 C", "控制線 C", "대조선 C"),
    hcgResPos: L("2 lines (T + C) → POSITIVE", "2本線 (T + C) → 陽性", "兩條線 (T + C) → 陽性", "2줄 (T + C) → 양성"),
    hcgResNeg: L("1 line (C only) → NEGATIVE", "1本線 (Cのみ) → 陰性", "一條線 (僅 C) → 陰性", "1줄 (C만) → 음성"),
    noHcgTag: L("No hCG", "hCG なし", "無 hCG", "hCG 없음"),
    ivfSvgBlock: L("GnRH blocker", "GnRH抑制薬", "GnRH 抑制劑", "GnRH 억제제"),
    ivfSvgLow: L("FSH / LH = low", "FSH / LH 低下", "FSH / LH 降低", "FSH / LH 저하"),
    ivfSvgOva: L("Ova", "卵子", "卵母細胞", "난자"),
    ivfSvgEmb: L("2n zygotes → embryos", "2n 受精卵 → 胚", "2n 合子 → 胚胎", "2n 수정란 → 배아"),
    ivfSvgP4: L("Progesterone ↑", "プロゲステロン ↑", "孕酮 ↑", "프로게스테론 ↑"),
    ivfSvgE2: L("Oestradiol ↑", "エストラジオール ↑", "雌二醇 ↑", "에스트라다이올 ↑"),
    hcgMsgPos: L("<b>Positive (+hCG):</b> Embryo trophoblast secretes <b>hCG</b> into blood &amp; urine. Urine hCG binds <b>free dye-labelled monoclonal antibodies</b>, forming sandwiches at the <b>immobilised Test line (T)</b>, while excess free antibodies bind the <b>Control line (C)</b> → 2 lines!", "<b>陽性（hCGあり）：</b>胚の栄養芽層が分泌した<b>hCG</b>が尿中の<b>色素標識モノクローナル抗体</b>と結合し、固定化された<b>判定線 (T)</b> で捕捉されて発色します。余剰抗体は<b>対照線 (C)</b> に結合し、2本線になります。", "<b>陽性（含 hCG）：</b>胚胎滋養層分泌的 <b>hCG</b> 隨尿液移動，與游離的<b>染料標記單克隆抗體</b>結合後，在固定化抗體的<b>測試線 (T)</b> 被捕捉呈色；多餘標識抗體則結合<b>控制線 (C)</b>，顯示兩條線。", "<b>양성(+hCG):</b> 배아 영양막이 분비한 <b>hCG</b>가 소변 속 <b>염료 표지 단일 클론 항체</b>와 결합한 뒤 고정된 <b>검사선(T)</b>에서 샌드위치 복합체를 이뤄 발색하고, 남은 표지 항체는 <b>대조선(C)</b>에 결합해 2줄이 나타난다."),
    hcgMsgNeg: L("<b>Negative (−hCG):</b> Without hCG, free dye-labelled monoclonal antibodies wash straight past the <b>Test line (T)</b> without binding, and are captured only at the <b>Control line (C)</b> (confirming the strip works) → 1 line.", "<b>陰性（hCGなし）：</b>hCGが存在しないため標識抗体は<b>判定線 (T)</b> を素通りし、<b>対照線 (C)</b> のみに結合して発色します（検査薬が正常に作動したことを示す1本線）。", "<b>陰性（無 hCG）：</b>沒有 hCG 搭橋，染料標記單克隆抗體直接流過<b>測試線 (T)</b> 不呈色，僅在<b>控制線 (C)</b> 被固定化次級抗體捕捉呈色（證明試紙有效），顯示一條線。", "<b>음성(−hCG):</b> hCG가 없으므로 표지 단일 클론 항체가 <b>검사선(T)</b>을 그냥 지나가고 <b>대조선(C)</b>에만 결합하여 1줄만 나타난다(스트립 정상 작동 확인)."),
    /* Childbirth */
    birthSlider: L("Cervical stretch / labour drive", "子宮頸部の伸展 / 分娩の進行", "子宮頸擴張 / 分娩進程", "자궁경부 확장 / 분만 진행"),
    birthJump0: L("Pre-labour", "陣痛前", "臨產前", "분만 전"),
    birthJump1: L("Active labour", "陣痛進行中", "產程推進", "분만 진행"),
    birthJump2: L("Delivery!", "娩出 (完了)", "胎兒娩出", "출산 완료"),
    p4DropLbl: L("Progesterone", "プロゲステロン", "孕酮", "프로게스테론"),
    oxLevelLbl: L("Oxytocin", "オキシトシン", "催產素", "옥시토신"),
    stretchNode: L("1. Foetal head stretches cervix", "1. 胎児の頭が子宮頸部を伸展", "1. 胎頭牽張子宮頸", "1. 태아 머리가 자궁경부 자극"),
    pitNode: L("2. Posterior pituitary → oxytocin", "2. 下垂体後葉 → オキシトシン", "2. 垂體後葉 → 催產素", "2. 뇌하수체 후엽 → 옥시토신"),
    myoNode: L("3. Myometrium contracts harder", "3. 子宮平滑筋が強く収縮", "3. 子宮肌層強力收縮", "3. 자궁 근층 강하게 수축"),
    loopTag: L("POSITIVE FEEDBACK", "正のフィードバック", "正反饋迴路", "양성 피드백"),
    birthMsg0: L("<b>Pre-labour:</b> High placental <b>progesterone</b> still inhibits myometrial contractions. As progesterone drops and oestrogen upregulates oxytocin receptors, labour can begin.", "<b>陣痛前：</b>胎盤からの高濃度<b>プロゲステロン</b>が子宮筋層の収縮を抑えています。プロゲステロンが低下すると収縮が始まります。", "<b>臨產前：</b>胎盤分泌的高濃度<b>孕酮</b>一直抑制子宮平滑肌收縮。當孕酮下降且雌二醇增加催產素受體後，分娩啟動。", "<b>분만 전:</b> 태반의 높은 <b>프로게스테론</b>이 자궁 평활근 수축을 억제하고 있다. 프로게스테론이 떨어지면 분만이 시작된다."),
    birthMsgMid: L("<b>Active labour (Positive feedback!):</b> Falling progesterone removes muscle inhibition. The foetal head stretches the cervix → nerve impulses trigger the <b>posterior pituitary</b> to secrete <b>oxytocin</b> → stronger uterine contractions → more cervical stretch → more oxytocin!", "<b>分娩進行中（正のフィードバック！）：</b>胎児の頭が子宮頸部を伸ばす刺激が脳へ伝わり、<b>下垂体後葉</b>から<b>オキシトシン (oxytocin)</b> が分泌されます。子宮収縮が強まり、さらに頸部が伸びてオキシトシンが急増します。", "<b>產程推進（正反饋放大！）：</b>孕酮下降解除抑制，胎頭向下壓迫並牽張子宮頸 → 神經衝動促使<b>垂體後葉</b>分泌<b>催產素 (oxytocin)</b> → 子宮肌層更強烈收縮 → 進一步牽張子宮頸 → 釋出更多催產素！", "<b>분만 진행(양성 피드백!):</b> 프로게스테론 감소로 억제가 풀리고 태아 머리가 자궁경부를 늘리면 신경 신호가 <b>뇌하수체 후엽</b>에서 <b>옥시토신(oxytocin)</b> 분비를 촉진해 자궁 수축이 강해지고 경부가 더 늘어나는 증폭 고리가 돌아간다!"),
    birthMsgEnd: L("<b>Delivery completes loop:</b> Once the baby passes through the cervix, cervical stretching stops — breaking the positive feedback cycle so oxytocin secretion subsides.", "<b>娩出でループ終了：</b>胎児が産道を出ると子宮頸部への伸展刺激が消えるため、正のフィードバックループが止まります。", "<b>胎兒娩出結束循環：</b>嬰兒娩出後，對子宮頸的牽張刺激消失，正反饋迴路隨即中止，催產素水平回落。", "<b>출산으로 고리 종료:</b> 아기가 태어나면 자궁경부 신전 자극이 사라져 양성 피드백 고리가 멈추고 옥시토신 분비가 가라앉는다."),
    ex2: L("Cortical granules harden the zona pellucida to block polyspermy. Blastocyst trophoblast secretes hCG (detected via dye-labelled + immobilised monoclonal antibodies). Childbirth = oxytocin positive feedback after progesterone falls.", "表層顆粒が透明帯を硬化させ多精を防ぐ。胚盤胞の栄養芽層が分泌するhCGをモノクローナル抗体で検出。分娩はプロゲステロン低下後のオキシトシンによる正のフィードバック。", "皮層顆粒釋酶硬化透明帶以防多精入卵。囊胚滋養層分泌 hCG（側向流試紙以標記及固定化單克隆抗體檢測）。分娩是由孕酮下降啟動的催產素正反饋迴路。", "피질 과립이 투명대를 경화시켜 다수정을 막는다. 포배 영양막이 분비하는 hCG는 단일 클론 항체로 검출한다. 분만은 프로게스테론 감소 후 옥시토신 양성 피드백으로 진행된다."),
    md2: L("Unlike homeostatic negative feedback (which restores a set point), childbirth positive feedback amplifies contractions until an end event (birth) removes the stimulus. hCG also maintains the corpus luteum during early pregnancy until the placenta takes over progesterone production.", "恒常性の負のフィードバックとは異なり、分娩の正のフィードバックは出産という終了事象で刺激がなくなるまで増幅し続けます。またhCGは妊娠初期に黄体を維持し、胎盤がプロゲステロン産生を引き継ぐまで内膜を保ちます。", "不同於維持穩態的負反饋，分娩的正反饋會持續放大收縮強度，直到胎兒娩出消除刺激為止。hCG 亦在懷孕早期維持黃體分泌孕酮，直至胎盤接手。", "항상성의 음성 피드백과 달리 분만의 양성 피드백은 출산이라는 종결 사건이 자극을 없앨 때까지 수축을 증폭한다. 또한 hCG는 태반이 기능을 넘겨받기 전 임신 초기에 황체를 유지한다."),
    ref2: L("Syllabus D3.1.15, D3.1.16, D3.1.17, D3.1.19 (AHL)", "シラバス D3.1.15, D3.1.16, D3.1.17, D3.1.19 (AHL)", "課程大綱 D3.1.15, D3.1.16, D3.1.17, D3.1.19 (AHL)", "교육과정 D3.1.15, D3.1.16, D3.1.17, D3.1.19 (AHL)")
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
  function isReduced() {
    try { return typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; }
  }

  /* Hormone profiles across Days 1..28 (0..100 normalized scale) */
  function hormonesAt(d) {
    var fsh = 20 + 18 * Math.exp(-Math.pow((d - 4.0) / 2.3, 2)) - 7 * Math.exp(-Math.pow((d - 9.5) / 2.2, 2)) + 34 * Math.exp(-Math.pow((d - 13.8) / 0.85, 2)) + 10 * Math.exp(-Math.pow((d - 27.8) / 1.8, 2));
    var lh = 11 + 82 * Math.exp(-Math.pow((d - 13.8) / 0.68, 2));
    var e2Scale = d < 13.6 ? 1 : 0.72;
    var e2 = 15 + 68 * Math.exp(-Math.pow((d - 12.6) / 2.0, 2)) * e2Scale + 34 * Math.exp(-Math.pow((d - 21.3) / 3.2, 2));
    var p4Rise = 1 / (1 + Math.exp(-(d - 14.8) * 1.6));
    var p4 = 6 + 78 * Math.exp(-Math.pow((d - 21.0) / 3.4, 2)) * (d < 13.5 ? 0.05 : p4Rise);
    return {
      fsh: clamp(fsh, 4, 98),
      lh: clamp(lh, 4, 98),
      e2: clamp(e2, 4, 98),
      p4: clamp(p4, 4, 98)
    };
  }
  function endoAt(d) {
    if (d <= 4.5) return 70 - ((d - 1) / 3.5) * 52;
    if (d <= 14) return 18 + ((d - 4.5) / 9.5) * 44;
    if (d <= 25) return 62 + 24 * Math.sin(((d - 14) / 11) * (Math.PI / 2));
    return 86 - ((d - 25) / 3) * 18;
  }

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
    if (el.classList) el.classList.add("w-reproduction-cycles");
    else el.className = (el.className ? el.className + " " : "") + "w-reproduction-cycles";

    var lang = (ctx && ctx.lang) || "en";
    var t = (ctx && typeof ctx.t === "function") ? ctx.t : function (o) {
      if (o == null) return "";
      if (typeof o === "string") return o;
      return o[lang] || o.en || "";
    };
    var opt = (ctx && ctx.options) || {};
    var tab = (typeof opt.tab === "number" && opt.tab >= 0 && opt.tab <= 2) ? Math.floor(opt.tab) : 0;

    var noMotion = isReduced();
    var dead = false, vis = true, raf = 0, lastTs = 0, io = null;

    /* State across tabs */
    var t0Mode = "natural"; // "natural" | "ivf"
    var t0Day = 14.0;
    var t0Play = false;
    var t0IvfStep = 0; // 0..4

    var t1Mode = "flower"; // "flower" | "seed"
    var t1Part = "anther";
    var t1Pollen = "s3"; // "s1" | "s2" | "s3"
    var t1Seed = { water: true, oxygen: true, warmth: true, ga: true };

    var t2Mode = "poly"; // "poly" | "hcg" | "birth"
    var t2PolyStep = 0; // 0..4
    var t2PolyPlay = false;
    var t2PolyAcc = 0;
    var t2HcgPos = true;
    var t2HcgProg = 100;
    var t2HcgPlay = false;
    var t2Birth = 58; // 0..100
    var t2BirthPlay = false;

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
      { label: t(T.tab1), ahl: false },
      { label: t(T.tab2), ahl: true }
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
        var badge = mk("span", "rc-ahl");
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
      if (k === "ArrowRight") nx = (tab + 1) % 3;
      else if (k === "ArrowLeft") nx = (tab + 2) % 3;
      else if (k === "Home") nx = 0;
      else if (k === "End") nx = 2;
      if (nx >= 0) {
        if (e.preventDefault) e.preventDefault();
        setTab(nx);
        if (tabBtns[nx] && tabBtns[nx].focus) tabBtns[nx].focus();
      }
    }
    tablist.addEventListener("keydown", onTabKey);

    function stopRaf() {
      if (raf && typeof cancelAnimationFrame === "function") cancelAnimationFrame(raf);
      raf = 0;
    }
    function needsRaf() {
      if (dead || !vis || noMotion) return false;
      if (tab === 0) return t0Mode === "natural" && t0Play;
      if (tab === 2) {
        return (t2Mode === "poly" && t2PolyPlay) ||
               (t2Mode === "hcg" && t2HcgPlay) ||
               (t2Mode === "birth" && t2BirthPlay);
      }
      return false;
    }
    function kick() {
      if (!raf && needsRaf() && typeof requestAnimationFrame === "function") {
        lastTs = 0;
        raf = requestAnimationFrame(frame);
      }
    }

    var E = {};

    function statCard(label) {
      var card = mk("div", "rc-stat");
      var k = mk("span", "rc-stat-k"); k.textContent = label;
      var v = mk("span", "rc-stat-v");
      card.appendChild(k); card.appendChild(v);
      return { card: card, val: v };
    }
    function legSolid(col, text) {
      var li = mk("li", "");
      li.innerHTML = '<i style="background:' + col + ';border-color:var(--line-strong)"></i><span>' + esc(text) + "</span>";
      return li;
    }
    function legLine(col, text) {
      var li = mk("li", "");
      li.innerHTML = '<i class="rc-sw-line" style="border-top-color:' + col + '"></i><span>' + esc(text) + "</span>";
      return li;
    }

    /* ==================== TAB 0: MENSTRUAL CYCLE & IVF ==================== */
    function buildTab0Panel() {
      panel.innerHTML = "";
      E = {};

      var modeRow = mk("div", "rc-row");
      modeRow.setAttribute("role", "group");
      var bNat = mk("button", "rc-btn", esc(t(T.modeNat)));
      bNat.type = "button";
      var bIvf = mk("button", "rc-btn", esc(t(T.modeIvf)));
      bIvf.type = "button";
      bNat.addEventListener("click", function () { t0Mode = "natural"; buildTab0Panel(); drawTab0(); });
      bIvf.addEventListener("click", function () { t0Mode = "ivf"; t0Play = false; stopRaf(); buildTab0Panel(); drawTab0(); });
      modeRow.appendChild(bNat); modeRow.appendChild(bIvf);
      panel.appendChild(modeRow);
      E.bNat = bNat; E.bIvf = bIvf;

      if (t0Mode === "natural") {
        var sl = mk("div", "rc-slider");
        var lbl = mk("label", ""); lbl.textContent = t(T.dayLbl);
        var out = mk("output", "mono");
        var inp = document.createElement("input");
        inp.type = "range"; inp.min = "1"; inp.max = "28"; inp.step = "1";
        inp.value = String(Math.round(t0Day));
        inp.setAttribute("aria-label", t(T.dayLbl));
        lbl.setAttribute("for", "rc-day-sl"); inp.id = "rc-day-sl";
        inp.addEventListener("input", function () {
          t0Play = false; stopRaf();
          t0Day = clamp(parseInt(inp.value, 10) || 1, 1, 28);
          drawTab0();
        });
        sl.appendChild(lbl); sl.appendChild(out); sl.appendChild(inp);
        panel.appendChild(sl);
        E.slInp = inp; E.slOut = out;

        var ctlRow = mk("div", "rc-row");
        if (!noMotion) {
          var pBtn = mk("button", "rc-btn rc-btn--sm");
          pBtn.type = "button";
          pBtn.addEventListener("click", function () {
            t0Play = !t0Play;
            if (!t0Play) stopRaf();
            drawTab0();
            kick();
          });
          ctlRow.appendChild(pBtn);
          E.pBtn = pBtn;
        }
        [
          { d: 3, lbl: T.jMens },
          { d: 9, lbl: T.jNeg1 },
          { d: 14, lbl: T.jSurge },
          { d: 21, lbl: T.jLut }
        ].forEach(function (jp) {
          var jb = mk("button", "rc-pill", esc(t(jp.lbl)));
          jb.type = "button";
          jb.addEventListener("click", function () {
            t0Play = false; stopRaf();
            t0Day = jp.d;
            drawTab0();
          });
          ctlRow.appendChild(jb);
        });
        panel.appendChild(ctlRow);

        var stats = mk("div", "rc-stats");
        var stP = statCard(t(T.kPhase));
        var stF = statCard(t(T.kFeedback));
        stats.appendChild(stP.card); stats.appendChild(stF.card);
        panel.appendChild(stats);
        E.stP = stP.val; E.stF = stF.val;
      } else {
        var ivfRow = mk("div", "rc-part-grid");
        E.ivfBtns = T.ivfSteps.map(function (st, idx) {
          var b = mk("button", "rc-pill", esc(t(st.pill)));
          b.type = "button";
          b.addEventListener("click", function () { t0IvfStep = idx; drawTab0(); });
          ivfRow.appendChild(b);
          return b;
        });
        panel.appendChild(ivfRow);

        var navRow = mk("div", "rc-row");
        var bPrev = mk("button", "rc-btn rc-btn--sm", "← " + esc(t(T.prev)));
        var bNext = mk("button", "rc-btn rc-btn--sm", esc(t(T.next)) + " →");
        bPrev.type = "button"; bNext.type = "button";
        bPrev.addEventListener("click", function () { t0IvfStep = Math.max(0, t0IvfStep - 1); drawTab0(); });
        bNext.addEventListener("click", function () { t0IvfStep = Math.min(4, t0IvfStep + 1); drawTab0(); });
        navRow.appendChild(bPrev); navRow.appendChild(bNext);
        panel.appendChild(navRow);
        E.bPrev = bPrev; E.bNext = bNext;
      }

      var msg = mk("div", "rc-card");
      msg.setAttribute("aria-live", "polite");
      panel.appendChild(msg);
      E.msg = msg;

      var ex = mk("p", "wl-exam");
      ex.innerHTML = "<strong>" + esc(t(T.exam)) + ":</strong> " + esc(t(T.ex0));
      panel.appendChild(ex);

      var det = mk("details", "");
      det.innerHTML = "<summary>" + esc(t(T.more)) + "</summary><p>" + esc(t(T.md0)) + "</p>";
      panel.appendChild(det);

      var ref = mk("p", "rc-ref"); ref.textContent = t(T.ref0);
      panel.appendChild(ref);
    }

    function drawTab0() {
      if (dead || tab !== 0) return;
      E.bNat.setAttribute("aria-pressed", t0Mode === "natural" ? "true" : "false");
      E.bIvf.setAttribute("aria-pressed", t0Mode === "ivf" ? "true" : "false");

      if (t0Mode === "natural") {
        var d = clamp(t0Day, 1, 28);
        var dInt = Math.round(d);
        if (E.slInp) E.slInp.value = String(dInt);
        if (E.slOut) E.slOut.textContent = fmt(t(T.dayUnit), { d: dInt });
        if (E.pBtn) {
          E.pBtn.textContent = t0Play ? ("❚❚ " + t(T.pause)) : ("▶ " + t(T.play));
          E.pBtn.setAttribute("aria-pressed", t0Play ? "true" : "false");
        }

        /* Status & feedback */
        var phTxt, fbTxt, msgHtml, cardCls = "rc-card";
        if (d < 4.5) {
          phTxt = t(T.phMens); fbTxt = t(T.fbWithdraw); msgHtml = t(T.msgMens); cardCls = "rc-card rc-card--bad";
        } else if (d < 11.5) {
          phTxt = t(T.phFoll); fbTxt = t(T.fbNegFoll); msgHtml = t(T.msgNeg1); cardCls = "rc-card rc-card--accent";
        } else if (d <= 14.8) {
          phTxt = d >= 13.5 ? t(T.phOvul) : t(T.phFoll); fbTxt = t(T.fbPosSurge); msgHtml = t(T.msgPos); cardCls = "rc-card rc-card--warn";
        } else if (d <= 25.5) {
          phTxt = t(T.phLut); fbTxt = t(T.fbNegLut); msgHtml = t(T.msgNeg2); cardCls = "rc-card rc-card--accent";
        } else {
          phTxt = t(T.phLate); fbTxt = t(T.fbWithdraw); msgHtml = t(T.msgLate); cardCls = "rc-card";
        }
        E.stP.textContent = phTxt;
        E.stF.textContent = fbTxt;
        E.msg.className = cardCls;
        E.msg.innerHTML = "<p>" + msgHtml + "</p>";

        /* Legend */
        leg.innerHTML = "";
        leg.appendChild(legLine("var(--theme-a)", t(T.legFsh)));
        leg.appendChild(legLine("var(--bad)", t(T.legLh)));
        leg.appendChild(legLine("var(--accent)", t(T.legE2)));
        leg.appendChild(legLine("var(--ahl)", t(T.legP4)));

        /* SVG plot */
        var W = 440, H = 288;
        var Lx = 36, Rx = 424, Ty = 28, By = 166;
        var pw = Rx - Lx, ph = By - Ty;
        function X(dv) { return Lx + ((dv - 1) / 27) * pw; }
        function Y(v) { return By - (v / 100) * ph; }

        var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.aria0Nat)) + '">';
        /* Feedback bands */
        s += '<rect x="' + f1(X(1)) + '" y="' + Ty + '" width="' + f1(X(4.5) - X(1)) + '" height="' + ph + '" fill="var(--bad-soft)" opacity="0.45"/>';
        s += '<rect x="' + f1(X(5)) + '" y="' + Ty + '" width="' + f1(X(11.5) - X(5)) + '" height="' + ph + '" fill="var(--theme-a-soft)" opacity="0.55"/>';
        s += '<rect x="' + f1(X(11.5)) + '" y="' + Ty + '" width="' + f1(X(14.8) - X(11.5)) + '" height="' + ph + '" fill="var(--warn-soft)" opacity="0.72"/>';
        s += '<rect x="' + f1(X(15.5)) + '" y="' + Ty + '" width="' + f1(X(25.5) - X(15.5)) + '" height="' + ph + '" fill="var(--ahl-soft)" opacity="0.52"/>';

        /* Top feedback pills */
        s += '<text x="' + f1((X(5) + X(11.5)) / 2) + '" y="' + (Ty - 8) + '" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:var(--theme-a)">' + esc(t(T.negTag)) + '</text>';
        s += '<text x="' + f1((X(11.5) + X(15.0)) / 2) + '" y="' + (Ty - 8) + '" text-anchor="middle" font-size="11.5" font-weight="800" style="fill:var(--warn)">' + esc(t(T.posTag)) + '</text>';
        s += '<text x="' + f1((X(15.5) + X(25.5)) / 2) + '" y="' + (Ty - 8) + '" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:var(--ahl)">' + esc(t(T.negTag)) + '</text>';

        /* Grid & ovulation line */
        [25, 50, 75].forEach(function (gv) {
          var yy = Y(gv);
          s += '<line x1="' + Lx + '" y1="' + f1(yy) + '" x2="' + Rx + '" y2="' + f1(yy) + '" stroke="var(--line)" stroke-width="1"/>';
        });
        var xOvul = X(14);
        s += '<line x1="' + f1(xOvul) + '" y1="' + Ty + '" x2="' + f1(xOvul) + '" y2="' + By + '" stroke="var(--warn)" stroke-width="1.4" stroke-dasharray="4 3"/>';
        s += '<text x="' + f1(xOvul + 4) + '" y="' + (Ty + 13) + '" font-size="11" font-weight="700" style="fill:var(--warn)">' + esc(t(T.ovulTag)) + '</text>';

        /* Axes */
        s += '<line x1="' + Lx + '" y1="' + Ty + '" x2="' + Lx + '" y2="' + By + '" stroke="var(--ink)" stroke-width="1.5"/>';
        s += '<line x1="' + Lx + '" y1="' + By + '" x2="' + Rx + '" y2="' + By + '" stroke="var(--ink)" stroke-width="1.5"/>';
        [1, 7, 14, 21, 28].forEach(function (dt) {
          var xx = X(dt);
          s += '<line x1="' + f1(xx) + '" y1="' + By + '" x2="' + f1(xx) + '" y2="' + (By + 4) + '" stroke="var(--ink-2)" stroke-width="1.2"/>';
          s += '<text x="' + f1(xx) + '" y="' + (By + 16) + '" text-anchor="middle" font-size="11.5" style="fill:var(--muted)">' + dt + '</text>';
        });
        s += '<text x="14" y="' + f1((Ty + By) / 2) + '" text-anchor="middle" font-size="12" font-weight="700" transform="rotate(-90 14 ' + f1((Ty + By) / 2) + ')">' + esc(t(T.yHormone)) + '</text>';

        /* Curves */
        var pFsh = [], pLh = [], pE2 = [], pP4 = [];
        for (var dv = 1; dv <= 28.01; dv += 0.25) {
          var h = hormonesAt(dv);
          var xx = f1(X(dv));
          pFsh.push(xx + "," + f1(Y(h.fsh)));
          pLh.push(xx + "," + f1(Y(h.lh)));
          pE2.push(xx + "," + f1(Y(h.e2)));
          pP4.push(xx + "," + f1(Y(h.p4)));
        }
        s += '<polyline fill="none" stroke="var(--theme-a)" stroke-width="2.4" points="' + pFsh.join(" ") + '"/>';
        s += '<polyline fill="none" stroke="var(--accent)" stroke-width="2.6" points="' + pE2.join(" ") + '"/>';
        s += '<polyline fill="none" stroke="var(--ahl)" stroke-width="2.6" points="' + pP4.join(" ") + '"/>';
        s += '<polyline fill="none" stroke="var(--bad)" stroke-width="2.8" points="' + pLh.join(" ") + '"/>';

        /* Day cursor line & dots */
        var xc = X(d);
        var hc = hormonesAt(d);
        s += '<line x1="' + f1(xc) + '" y1="' + Ty + '" x2="' + f1(xc) + '" y2="' + By + '" stroke="var(--ink)" stroke-width="1.8"/>';
        [
          { y: Y(hc.fsh), col: "var(--theme-a)" },
          { y: Y(hc.lh), col: "var(--bad)" },
          { y: Y(hc.e2), col: "var(--accent)" },
          { y: Y(hc.p4), col: "var(--ahl)" }
        ].forEach(function (pt) {
          s += '<circle cx="' + f1(xc) + '" cy="' + f1(pt.y) + '" r="4.2" fill="' + pt.col + '" stroke="var(--surface)" stroke-width="1.4"/>';
        });

        /* Bottom-left: Ovary card */
        var oX = 20, oY = 192, oW = 190, oH = 88;
        s += '<rect x="' + oX + '" y="' + oY + '" width="' + oW + '" height="' + oH + '" rx="4" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.3"/>';
        s += '<text x="' + (oX + 10) + '" y="' + (oY + 17) + '" font-size="12" font-weight="800">' + esc(t(T.ovaryTitle)) + '</text>';
        var ovX = oX + 95, ovY = oY + 49;
        s += '<ellipse cx="' + ovX + '" cy="' + ovY + '" rx="60" ry="22" fill="var(--theme-b-soft)" stroke="var(--theme-b)" stroke-width="1.5"/>';
        var ovDesc;
        if (d <= 5.5) {
          ovDesc = t(T.ovPrim);
          s += '<circle cx="' + (ovX - 24) + '" cy="' + ovY + '" r="6" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.6"/>';
          s += '<circle cx="' + (ovX - 24) + '" cy="' + ovY + '" r="2.2" fill="var(--theme-b)"/>';
          s += '<circle cx="' + (ovX - 6) + '" cy="' + (ovY - 6) + '" r="4.5" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.2"/>';
        } else if (d < 13.5) {
          ovDesc = t(T.ovGraaf);
          var fr = 7 + ((d - 5.5) / 8) * 9;
          s += '<circle cx="' + (ovX - 4) + '" cy="' + ovY + '" r="' + f1(fr) + '" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>';
          s += '<circle cx="' + (ovX - 4) + '" cy="' + ovY + '" r="' + f1(fr * 0.4) + '" fill="var(--surface)" stroke="var(--theme-b)" stroke-width="1.4"/>';
          s += '<circle cx="' + (ovX - 4) + '" cy="' + ovY + '" r="2.5" fill="var(--theme-b)"/>';
        } else if (d <= 15.2) {
          ovDesc = t(T.ovEgg);
          s += '<path d="M ' + (ovX - 10) + ' ' + (ovY - 12) + ' Q ' + (ovX + 6) + ' ' + ovY + ' ' + (ovX - 10) + ' ' + (ovY + 12) + '" fill="var(--warn-soft)" stroke="var(--bad)" stroke-width="1.8"/>';
          s += '<circle cx="' + (ovX + 26) + '" cy="' + (ovY - 6) + '" r="6" fill="var(--warn-soft)" stroke="var(--bad)" stroke-width="1.8"/>';
          s += '<circle cx="' + (ovX + 26) + '" cy="' + (ovY - 6) + '" r="2.2" fill="var(--bad)"/>';
        } else if (d <= 25) {
          ovDesc = t(T.ovCL);
          s += '<path d="M ' + (ovX + 2) + ' ' + (ovY - 14) + ' Q ' + (ovX + 22) + ' ' + (ovY - 16) + ' ' + (ovX + 22) + ' ' + ovY + ' Q ' + (ovX + 22) + ' ' + (ovY + 16) + ' ' + (ovX + 2) + ' ' + (ovY + 14) + ' Q ' + (ovX - 14) + ' ' + ovY + ' ' + (ovX + 2) + ' ' + (ovY - 14) + ' Z" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2"/>';
        } else {
          ovDesc = t(T.ovDeg);
          s += '<circle cx="' + (ovX + 12) + '" cy="' + ovY + '" r="7" fill="var(--surface-2)" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="2 2"/>';
        }
        s += '<text x="' + (oX + oW / 2) + '" y="' + (oY + oH - 6) + '" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:var(--ink-2)">' + esc(ovDesc) + '</text>';

        /* Bottom-right: Endometrium thickness strip */
        var uX = 222, uY = 192, uW = 202, uH = 88;
        s += '<rect x="' + uX + '" y="' + uY + '" width="' + uW + '" height="' + uH + '" rx="4" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.3"/>';
        s += '<text x="' + (uX + 10) + '" y="' + (uY + 17) + '" font-size="12" font-weight="800">' + esc(t(T.endoTitle)) + '</text>';
        var eL = uX + 12, eR = uX + uW - 12, eBase = uY + uH - 12, eTop = uY + 26;
        var ePts = [f1(eL) + "," + f1(eBase)];
        for (var dv2 = 1; dv2 <= 28.01; dv2 += 0.5) {
          var ex2 = eL + ((dv2 - 1) / 27) * (eR - eL);
          var ey2 = eBase - (endoAt(dv2) / 100) * (eBase - eTop);
          ePts.push(f1(ex2) + "," + f1(ey2));
        }
        ePts.push(f1(eR) + "," + f1(eBase));
        s += '<polygon points="' + ePts.join(" ") + '" fill="var(--theme-b-soft)" stroke="var(--theme-b)" stroke-width="1.8"/>';
        var curEx = eL + ((d - 1) / 27) * (eR - eL);
        var curEy = eBase - (endoAt(d) / 100) * (eBase - eTop);
        s += '<line x1="' + f1(curEx) + '" y1="' + eTop + '" x2="' + f1(curEx) + '" y2="' + eBase + '" stroke="var(--ink)" stroke-width="1.6"/>';
        s += '<circle cx="' + f1(curEx) + '" cy="' + f1(curEy) + '" r="4" fill="var(--theme-b)" stroke="var(--surface)" stroke-width="1.3"/>';
        s += '</svg>';
        svgHost.innerHTML = s;
      } else {
        /* IVF Protocol mode */
        E.ivfBtns.forEach(function (b, i) { b.setAttribute("aria-pressed", i === t0IvfStep ? "true" : "false"); });
        E.bPrev.disabled = t0IvfStep === 0;
        E.bNext.disabled = t0IvfStep === 4;
        var st = T.ivfSteps[t0IvfStep];
        E.msg.className = "rc-card rc-card--accent";
        E.msg.innerHTML = "<p>" + t(st.msg) + "</p>";

        leg.innerHTML = "";
        leg.appendChild(legSolid("var(--accent)", t(T.modeIvf)));

        var W = 440, H = 288;
        var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.aria0Ivf)) + '">';
        /* 5 step flow pills across top */
        for (var i = 0; i < 5; i++) {
          var bx = 14 + i * 84, by = 20, bw = 76, bh = 54;
          var active = i === t0IvfStep;
          var done = i < t0IvfStep;
          var bg = active ? "var(--accent-soft)" : (done ? "var(--good-soft)" : "var(--surface)");
          var bd = active ? "var(--accent)" : (done ? "var(--good)" : "var(--line-strong)");
          s += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="4" fill="' + bg + '" stroke="' + bd + '" stroke-width="' + (active ? "2.4" : "1.3") + '"/>';
          s += '<text x="' + (bx + bw / 2) + '" y="' + (by + 24) + '" text-anchor="middle" font-size="13" font-weight="800">' + (i + 1) + '</text>';
          s += '<text x="' + (bx + bw / 2) + '" y="' + (by + 42) + '" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:var(--ink-2)">' + esc(t(T.ivfSteps[i].pill).replace(/^\d\.\s*/, "")) + '</text>';
          if (i < 4) {
            s += '<line x1="' + (bx + bw + 1) + '" y1="' + (by + bh / 2) + '" x2="' + (bx + bw + 7) + '" y2="' + (by + bh / 2) + '" stroke="var(--ink-2)" stroke-width="1.8"/>';
          }
        }

        /* Main stage visual card for selected IVF step */
        s += '<rect x="14" y="92" width="412" height="182" rx="4" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.4"/>';
        s += '<text x="28" y="116" font-size="14" font-weight="800">' + esc(t(st.title)) + '</text>';
        s += '<text x="28" y="135" font-size="12" style="fill:var(--accent-ink)" font-weight="700">' + esc(t(st.short)) + '</text>';

        if (t0IvfStep === 0) {
          /* Down-regulation: GnRH blocker stops FSH/LH curve flat */
          s += '<rect x="34" y="154" width="128" height="44" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.6"/>';
          s += '<text x="98" y="180" text-anchor="middle" font-size="12" font-weight="700">' + esc(t(T.ivfSvgBlock)) + '</text>';
          s += '<line x1="162" y1="176" x2="210" y2="176" stroke="var(--bad)" stroke-width="2.5"/>';
          s += '<line x1="210" y1="164" x2="210" y2="188" stroke="var(--bad)" stroke-width="3"/>';
          s += '<rect x="224" y="150" width="184" height="104" rx="4" fill="var(--surface-2)" stroke="var(--line)"/>';
          s += '<line x1="240" y1="228" x2="394" y2="228" stroke="var(--theme-a)" stroke-width="2.5" stroke-dasharray="4 3"/>';
          s += '<line x1="240" y1="238" x2="394" y2="238" stroke="var(--bad)" stroke-width="2.5" stroke-dasharray="4 3"/>';
          s += '<text x="316" y="198" text-anchor="middle" font-size="11.5" font-weight="700">' + esc(t(T.ivfSvgLow)) + '</text>';
        } else if (t0IvfStep === 1) {
          /* FSH superovulation: multiple large follicles in ovary */
          s += '<ellipse cx="220" cy="206" rx="130" ry="48" fill="var(--theme-b-soft)" stroke="var(--theme-b)" stroke-width="1.8"/>';
          [[-64, -10], [-20, 12], [22, -12], [64, 6], [0, -24]].forEach(function (pt) {
            s += '<circle cx="' + (220 + pt[0]) + '" cy="' + (206 + pt[1]) + '" r="16" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>';
            s += '<circle cx="' + (220 + pt[0]) + '" cy="' + (206 + pt[1]) + '" r="4" fill="var(--theme-b)"/>';
          });
          s += '<text x="48" y="170" font-size="13" font-weight="800" style="fill:var(--theme-a)">+ FSH ↑↑</text>';
        } else if (t0IvfStep === 2) {
          /* hCG trigger + aspiration needle */
          s += '<ellipse cx="170" cy="208" rx="95" ry="44" fill="var(--theme-b-soft)" stroke="var(--theme-b)" stroke-width="1.8"/>';
          [[-35, -8], [10, 10], [40, -10]].forEach(function (pt) {
            s += '<circle cx="' + (170 + pt[0]) + '" cy="' + (208 + pt[1]) + '" r="14" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.8"/>';
            s += '<circle cx="' + (170 + pt[0]) + '" cy="' + (208 + pt[1]) + '" r="4" fill="var(--bad)"/>';
          });
          s += '<line x1="210" y1="198" x2="365" y2="156" stroke="var(--ink)" stroke-width="3"/>';
          s += '<circle cx="378" cy="212" r="24" fill="var(--surface-2)" stroke="var(--accent)" stroke-width="2"/>';
          s += '<circle cx="372" cy="208" r="4" fill="var(--bad)"/><circle cx="384" cy="216" r="4" fill="var(--bad)"/>';
          s += '<text x="378" y="252" text-anchor="middle" font-size="12" font-weight="700">' + esc(t(T.ivfSvgOva)) + '</text>';
        } else if (t0IvfStep === 3) {
          /* Petri dish fertilisation & cleavage */
          s += '<ellipse cx="165" cy="208" rx="96" ry="42" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.2"/>';
          s += '<circle cx="145" cy="206" r="15" fill="var(--warn-soft)" stroke="var(--bad)" stroke-width="1.8"/>';
          s += '<circle cx="145" cy="206" r="4" fill="var(--bad)"/>';
          s += '<path d="M 114 196 Q 124 202 132 206" fill="none" stroke="var(--ink)" stroke-width="2"/>';
          s += '<circle cx="200" cy="208" r="16" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.8"/>';
          s += '<circle cx="195" cy="204" r="5" fill="var(--good)"/><circle cx="205" cy="204" r="5" fill="var(--good)"/><circle cx="195" cy="213" r="5" fill="var(--good)"/><circle cx="205" cy="213" r="5" fill="var(--good)"/>';
          s += '<text x="342" y="206" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--good)">' + esc(t(T.ivfSvgEmb)) + '</text>';
        } else {
          /* Progesterone + Oestradiol support thick endometrium for transfer */
          s += '<path d="M 140 156 Q 220 144 300 156 L 280 250 Q 220 264 160 250 Z" fill="var(--theme-b-soft)" stroke="var(--theme-b)" stroke-width="2.2"/>';
          s += '<path d="M 162 172 Q 220 164 278 172 L 264 238 Q 220 248 176 238 Z" fill="var(--surface)" stroke="var(--theme-b)" stroke-width="1.4"/>';
          s += '<circle cx="220" cy="198" r="11" fill="var(--good-soft)" stroke="var(--good)" stroke-width="2.2"/>';
          s += '<circle cx="218" cy="196" r="4" fill="var(--good)"/>';
          s += '<text x="72" y="198" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:var(--ahl)">' + esc(t(T.ivfSvgP4)) + '</text>';
          s += '<text x="364" y="198" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:var(--accent-ink)">' + esc(t(T.ivfSvgE2)) + '</text>';
        }

        s += "</svg>";
        svgHost.innerHTML = s;
      }
    }

    /* ==================== TAB 1: FLOWER & SEED GERMINATION ==================== */
    function buildTab1Panel() {
      panel.innerHTML = "";
      E = {};

      var modeRow = mk("div", "rc-row");
      var bFl = mk("button", "rc-btn", esc(t(T.modeFlower))); bFl.type = "button";
      var bSd = mk("button", "rc-btn", esc(t(T.modeSeed))); bSd.type = "button";
      bFl.addEventListener("click", function () { t1Mode = "flower"; buildTab1Panel(); drawTab1(); });
      bSd.addEventListener("click", function () { t1Mode = "seed"; buildTab1Panel(); drawTab1(); });
      modeRow.appendChild(bFl); modeRow.appendChild(bSd);
      panel.appendChild(modeRow);
      E.bFl = bFl; E.bSd = bSd;

      if (t1Mode === "flower") {
        var partGrid = mk("div", "rc-part-grid");
        var partKeys = ["sepal", "petal", "anther", "filament", "pollen", "stigma", "style", "ovary", "ovule"];
        E.partBtns = {};
        partKeys.forEach(function (pk) {
          var b = mk("button", "rc-pill", esc(t(T.flParts[pk].name).split(" (")[0]));
          b.type = "button";
          b.addEventListener("click", function () { t1Part = pk; drawTab1(); });
          partGrid.appendChild(b);
          E.partBtns[pk] = b;
        });
        panel.appendChild(partGrid);

        var partCard = mk("div", "rc-card rc-card--accent");
        partCard.setAttribute("aria-live", "polite");
        panel.appendChild(partCard);
        E.partCard = partCard;

        var sLbl = mk("p", "");
        sLbl.style.fontSize = ".82rem"; sLbl.style.fontWeight = "700";
        sLbl.textContent = t(T.sTestLbl);
        panel.appendChild(sLbl);

        var sRow = mk("div", "rc-row");
        E.sBtns = {};
        [["s1", T.s1Btn], ["s2", T.s2Btn], ["s3", T.s3Btn]].forEach(function (pair) {
          var b = mk("button", "rc-btn rc-btn--sm", esc(t(pair[1])));
          b.type = "button";
          b.addEventListener("click", function () { t1Pollen = pair[0]; drawTab1(); });
          sRow.appendChild(b);
          E.sBtns[pair[0]] = b;
        });
        panel.appendChild(sRow);

        var sCard = mk("div", "rc-card");
        sCard.setAttribute("aria-live", "polite");
        panel.appendChild(sCard);
        E.sCard = sCard;
      } else {
        var togGrid = mk("div", "rc-stats");
        E.seedBtns = {};
        [
          ["water", T.sdWater],
          ["oxygen", T.sdOxygen],
          ["warmth", T.sdWarmth],
          ["ga", T.sdGA]
        ].forEach(function (pair) {
          var b = mk("button", "rc-btn", "");
          b.type = "button";
          b.addEventListener("click", function () {
            t1Seed[pair[0]] = !t1Seed[pair[0]];
            drawTab1();
          });
          togGrid.appendChild(b);
          E.seedBtns[pair[0]] = { btn: b, lbl: pair[1] };
        });
        panel.appendChild(togGrid);

        var sdMsg = mk("div", "rc-card");
        sdMsg.setAttribute("aria-live", "polite");
        panel.appendChild(sdMsg);
        E.sdMsg = sdMsg;
      }

      var ex = mk("p", "wl-exam");
      ex.innerHTML = "<strong>" + esc(t(T.exam)) + ":</strong> " + esc(t(T.ex1));
      panel.appendChild(ex);

      var det = mk("details", "");
      det.innerHTML = "<summary>" + esc(t(T.more)) + "</summary><p>" + esc(t(T.md1)) + "</p>";
      panel.appendChild(det);

      var ref = mk("p", "rc-ref"); ref.textContent = t(T.ref1);
      panel.appendChild(ref);
    }

    function drawTab1() {
      if (dead || tab !== 1) return;
      E.bFl.setAttribute("aria-pressed", t1Mode === "flower" ? "true" : "false");
      E.bSd.setAttribute("aria-pressed", t1Mode === "seed" ? "true" : "false");

      if (t1Mode === "flower") {
        Object.keys(E.partBtns).forEach(function (pk) {
          E.partBtns[pk].setAttribute("aria-pressed", pk === t1Part ? "true" : "false");
        });
        E.partCard.innerHTML = "<p>" + t(T.flParts[t1Part].desc) + "</p>";

        Object.keys(E.sBtns).forEach(function (sk) {
          E.sBtns[sk].setAttribute("aria-pressed", sk === t1Pollen ? "true" : "false");
        });
        var compat = t1Pollen === "s3";
        var pTxt = t1Pollen === "s1" ? "S₁" : (t1Pollen === "s2" ? "S₂" : "S₃");
        E.sCard.className = compat ? "rc-card rc-card--good" : "rc-card rc-card--bad";
        E.sCard.innerHTML = "<p>" + fmt(t(compat ? T.sMsgCross : T.sMsgBlocked), { p: pTxt }) + "</p>";

        leg.innerHTML = "";
        leg.appendChild(legSolid("var(--theme-d)", t(T.flParts.anther.name).split(" (")[0]));
        leg.appendChild(legSolid("var(--theme-c)", t(T.flParts.stigma.name).split(" (")[0]));
        leg.appendChild(legSolid("var(--theme-b)", t(T.flParts.petal.name)));

        function hi(part, baseStroke, baseW) {
          return part === t1Part ? 'stroke="var(--accent)" stroke-width="3.2"' : 'stroke="' + baseStroke + '" stroke-width="' + baseW + '"';
        }

        var W = 440, H = 288;
        var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.aria1Fl)) + '">';
        /* Receptacle & stem */
        s += '<rect x="130" y="230" width="16" height="44" fill="var(--theme-c-soft)" stroke="var(--theme-c)" stroke-width="1.5"/>';
        s += '<ellipse cx="138" cy="226" rx="34" ry="12" fill="var(--theme-c-soft)" stroke="var(--theme-c)" stroke-width="1.5"/>';

        /* Petals (clickable) */
        s += '<g class="rc-hit" data-part="petal" tabindex="0" role="button" aria-label="' + esc(t(T.flParts.petal.name)) + '">';
        s += '<path d="M 110 220 Q 32 166 44 64 Q 88 54 118 134 Z" fill="var(--theme-b-soft)" ' + hi("petal", "var(--theme-b)", "1.8") + '/>';
        s += '<path d="M 166 220 Q 244 166 232 64 Q 188 54 158 134 Z" fill="var(--theme-b-soft)" ' + hi("petal", "var(--theme-b)", "1.8") + '/>';
        s += '</g>';

        /* Sepals (clickable) */
        s += '<g class="rc-hit" data-part="sepal" tabindex="0" role="button" aria-label="' + esc(t(T.flParts.sepal.name)) + '">';
        s += '<path d="M 112 228 Q 62 232 48 206 Q 82 198 116 218 Z" fill="var(--good-soft)" ' + hi("sepal", "var(--good)", "1.8") + '/>';
        s += '<path d="M 164 228 Q 214 232 228 206 Q 194 198 160 218 Z" fill="var(--good-soft)" ' + hi("sepal", "var(--good)", "1.8") + '/>';
        s += '</g>';

        /* Stamens: Filaments + Anthers */
        s += '<g class="rc-hit" data-part="filament" tabindex="0" role="button" aria-label="' + esc(t(T.flParts.filament.name)) + '">';
        s += '<path d="M 112 216 Q 86 154 88 106" fill="none" ' + hi("filament", "var(--theme-d)", "3.5") + ' stroke-linecap="round"/>';
        s += '<path d="M 164 216 Q 190 154 188 106" fill="none" ' + hi("filament", "var(--theme-d)", "3.5") + ' stroke-linecap="round"/>';
        s += '</g>';
        s += '<g class="rc-hit" data-part="anther" tabindex="0" role="button" aria-label="' + esc(t(T.flParts.anther.name)) + '">';
        s += '<ellipse cx="86" cy="96" rx="14" ry="9" fill="var(--warn-soft)" ' + hi("anther", "var(--theme-d)", "2") + '/>';
        s += '<ellipse cx="190" cy="96" rx="14" ry="9" fill="var(--warn-soft)" ' + hi("anther", "var(--theme-d)", "2") + '/>';
        s += '</g>';

        /* Carpel: Ovary, Ovule, Style, Stigma */
        s += '<g class="rc-hit" data-part="ovary" tabindex="0" role="button" aria-label="' + esc(t(T.flParts.ovary.name)) + '">';
        s += '<ellipse cx="138" cy="190" rx="28" ry="34" fill="var(--theme-c-soft)" ' + hi("ovary", "var(--theme-c)", "2") + '/>';
        s += '</g>';
        s += '<g class="rc-hit" data-part="ovule" tabindex="0" role="button" aria-label="' + esc(t(T.flParts.ovule.name)) + '">';
        s += '<ellipse cx="138" cy="194" rx="14" ry="18" fill="var(--surface)" ' + hi("ovule", "var(--good)", "1.8") + '/>';
        s += '<circle cx="138" cy="196" r="4.5" fill="var(--theme-b)"/>';
        s += '</g>';
        s += '<g class="rc-hit" data-part="style" tabindex="0" role="button" aria-label="' + esc(t(T.flParts.style.name)) + '">';
        s += '<rect x="131" y="76" width="14" height="84" fill="var(--theme-c-soft)" ' + hi("style", "var(--theme-c)", "1.8") + '/>';
        s += '</g>';
        s += '<g class="rc-hit" data-part="stigma" tabindex="0" role="button" aria-label="' + esc(t(T.flParts.stigma.name)) + '">';
        s += '<path d="M 116 74 Q 138 58 160 74 Q 152 84 138 82 Q 124 84 116 74 Z" fill="var(--good-soft)" ' + hi("stigma", "var(--theme-c)", "2") + '/>';
        s += '</g>';

        /* Pollen grains */
        s += '<g class="rc-hit" data-part="pollen" tabindex="0" role="button" aria-label="' + esc(t(T.flParts.pollen.name)) + '">';
        s += '<circle cx="84" cy="84" r="4.5" fill="var(--warn)" ' + hi("pollen", "var(--ink)", "1") + '/>';
        s += '<circle cx="192" cy="84" r="4.5" fill="var(--warn)" ' + hi("pollen", "var(--ink)", "1") + '/>';
        s += '<circle cx="138" cy="64" r="5" fill="' + (compat ? "var(--good)" : "var(--bad)") + '" stroke="var(--ink)" stroke-width="1.2"/>';
        s += '</g>';

        /* Pollen tube animation/static inside style */
        if (compat) {
          s += '<path d="M 138 69 L 138 182" fill="none" stroke="var(--good)" stroke-width="2.4" stroke-dasharray="4 2"/>';
        } else {
          s += '<path d="M 138 69 L 138 92" fill="none" stroke="var(--bad)" stroke-width="2.6"/>';
          s += '<text x="150" y="96" font-size="13" font-weight="800" style="fill:var(--bad)">×</text>';
        }

        /* Active part callout label on left side */
        s += '<text x="138" y="24" text-anchor="middle" font-size="13" font-weight="800">' + esc(t(T.flParts[t1Part].name)) + '</text>';

        /* Right panel: S-allele self-incompatibility schematic */
        s += '<rect x="266" y="18" width="160" height="252" rx="4" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.4"/>';
        s += '<text x="346" y="40" text-anchor="middle" font-size="13" font-weight="800">' + esc(t(T.sTitleSvg)) + '</text>';
        s += '<text x="346" y="59" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--theme-c)">' + esc(t(T.sCarpelSvg)) + '</text>';

        /* Stigma-style-ovule mini schematic */
        s += '<path d="M 314 88 Q 346 72 378 88 L 358 106 L 358 192 Q 378 214 346 234 Q 314 214 334 192 L 334 106 Z" fill="var(--theme-c-soft)" stroke="var(--theme-c)" stroke-width="1.8"/>';
        s += '<circle cx="346" cy="212" r="12" fill="var(--surface)" stroke="var(--good)" stroke-width="1.5"/>';
        s += '<circle cx="346" cy="76" r="9" fill="' + (compat ? "var(--good-soft)" : "var(--bad-soft)") + '" stroke="' + (compat ? "var(--good)" : "var(--bad)") + '" stroke-width="2"/>';
        s += '<text x="346" y="80" text-anchor="middle" font-size="11" font-weight="800">' + esc(pTxt) + '</text>';
        if (compat) {
          s += '<path d="M 346 85 L 346 202" fill="none" stroke="var(--good)" stroke-width="3"/>';
          s += '<text x="346" y="256" text-anchor="middle" font-size="12.5" font-weight="800" style="fill:var(--good)">' + esc(t(T.sFertSvg)) + '</text>';
        } else {
          s += '<path d="M 346 85 L 346 116" fill="none" stroke="var(--bad)" stroke-width="3"/>';
          s += '<line x1="336" y1="118" x2="356" y2="118" stroke="var(--bad)" stroke-width="3"/>';
          s += '<text x="346" y="142" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--bad)">' + esc(t(T.sPollSvg)) + ' ✓</text>';
          s += '<text x="346" y="256" text-anchor="middle" font-size="12.5" font-weight="800" style="fill:var(--bad)">' + esc(t(T.sBlockedSvg)) + '</text>';
        }
        s += "</svg>";
        svgHost.innerHTML = s;

        [].forEach.call(svgHost.querySelectorAll("[data-part]"), function (node) {
          node.addEventListener("click", function () {
            t1Part = node.getAttribute("data-part");
            drawTab1();
          });
          node.addEventListener("keydown", function (ev) {
            if (ev.key === "Enter" || ev.key === " ") {
              ev.preventDefault();
              t1Part = node.getAttribute("data-part");
              drawTab1();
            }
          });
        });
      } else {
        /* Seed Germination Lab */
        Object.keys(E.seedBtns).forEach(function (k) {
          var o = E.seedBtns[k];
          o.btn.setAttribute("aria-pressed", t1Seed[k] ? "true" : "false");
          o.btn.textContent = (t1Seed[k] ? "✓ " : "✕ ") + t(o.lbl);
        });

        var hasW = t1Seed.water, hasO = t1Seed.oxygen, hasT = t1Seed.warmth, hasGA = t1Seed.ga;
        var s1Ok = hasW;
        var s2Ok = s1Ok && hasGA;
        var s3Ok = s2Ok;
        var s4Ok = s3Ok && hasO && hasT;

        if (s4Ok) {
          E.sdMsg.className = "rc-card rc-card--good";
          E.sdMsg.innerHTML = "<p>" + t(T.sdMsgOk) + "</p>";
        } else if (!hasW) {
          E.sdMsg.className = "rc-card rc-card--warn";
          E.sdMsg.innerHTML = "<p>" + t(T.sdMsgNoW) + "</p>";
        } else if (!hasGA) {
          E.sdMsg.className = "rc-card rc-card--bad";
          E.sdMsg.innerHTML = "<p>" + t(T.sdMsgNoGA) + "</p>";
        } else if (!hasO) {
          E.sdMsg.className = "rc-card rc-card--bad";
          E.sdMsg.innerHTML = "<p>" + t(T.sdMsgNoO2) + "</p>";
        } else {
          E.sdMsg.className = "rc-card rc-card--warn";
          E.sdMsg.innerHTML = "<p>" + t(T.sdMsgNoT) + "</p>";
        }

        leg.innerHTML = "";
        leg.appendChild(legSolid("var(--theme-a)", t(T.sdWater)));
        leg.appendChild(legSolid("var(--ahl)", t(T.sdGA)));
        leg.appendChild(legSolid("var(--good)", t(T.sdRadSvg) + " / " + t(T.sdPlumSvg)));

        var W = 440, H = 288;
        var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.aria1Sd)) + '">';

        /* Left: Germinating seed cross-section */
        s += '<rect x="14" y="16" width="212" height="256" rx="4" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.3"/>';
        /* Seed coat & cotyledon */
        s += '<ellipse cx="116" cy="144" rx="64" ry="72" fill="' + (s3Ok ? "var(--warn-soft)" : "var(--surface-2)") + '" stroke="' + (s1Ok ? "var(--theme-d)" : "var(--line-strong)") + '" stroke-width="3.2"/>';
        /* Starch granules vs hydrolysed sugars */
        for (var gi = 0; gi < 4; gi++) {
          var gx = 84 + (gi % 2) * 32, gy = 104 + Math.floor(gi / 2) * 30;
          if (!s3Ok) {
            s += '<circle cx="' + gx + '" cy="' + gy + '" r="8" fill="var(--line)" stroke="var(--ink-2)" stroke-width="1.2"/>';
          } else {
            s += '<circle cx="' + (gx - 5) + '" cy="' + gy + '" r="3.5" fill="var(--theme-d)"/><circle cx="' + (gx + 5) + '" cy="' + (gy + 3) + '" r="3.5" fill="var(--theme-d)"/>';
          }
        }
        s += '<text x="108" y="86" text-anchor="middle" font-size="11.5" font-weight="700">' + esc(t(s3Ok ? T.sdSugarSvg : T.sdStarchSvg)) + '</text>';

        /* Water droplets */
        if (hasW) {
          s += '<path d="M 32 144 L 54 144" stroke="var(--theme-a)" stroke-width="3" stroke-linecap="round"/>';
          s += '<polygon points="58,144 50,139 50,149" fill="var(--theme-a)"/>';
          s += '<text x="34" y="132" font-size="11.5" font-weight="800" style="fill:var(--theme-a)">H₂O</text>';
        }
        /* Gibberellin + amylase arrow */
        if (s2Ok) {
          s += '<path d="M 146 164 Q 134 140 116 128" fill="none" stroke="var(--ahl)" stroke-width="2.4"/>';
          s += '<text x="148" y="152" font-size="11" font-weight="800" style="fill:var(--ahl)">' + esc(t(T.sdAmylSvg)) + '</text>';
        }

        /* Embryo / Radicle & Plumule */
        s += '<ellipse cx="148" cy="176" rx="16" ry="22" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.8"/>';
        if (s4Ok) {
          /* Plumule shoot emerging up + Radicle root emerging down */
          s += '<path d="M 152 158 Q 178 104 190 52" fill="none" stroke="var(--good)" stroke-width="4.5" stroke-linecap="round"/>';
          s += '<ellipse cx="194" cy="48" rx="12" ry="7" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.8" transform="rotate(-25 194 48)"/>';
          s += '<text x="176" y="34" text-anchor="middle" font-size="11.5" font-weight="800" style="fill:var(--good)">' + esc(t(T.sdPlumSvg)) + '</text>';

          s += '<path d="M 148 196 Q 152 232 134 260" fill="none" stroke="var(--theme-d)" stroke-width="4.5" stroke-linecap="round"/>';
          s += '<text x="134" y="268" text-anchor="middle" font-size="11.5" font-weight="800" style="fill:var(--theme-d)">' + esc(t(T.sdRadSvg)) + '</text>';
        } else {
          s += '<text x="148" y="180" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--muted)">—</text>';
        }

        /* Right: 4-step cascade boxes */
        var cascade = [
          { lbl: T.sdStep1, ok: s1Ok },
          { lbl: T.sdStep2, ok: s2Ok },
          { lbl: T.sdStep3, ok: s3Ok },
          { lbl: T.sdStep4, ok: s4Ok }
        ];
        cascade.forEach(function (c, i) {
          var cy = 22 + i * 64;
          var bg = c.ok ? "var(--good-soft)" : "var(--bad-soft)";
          var bd = c.ok ? "var(--good)" : "var(--bad)";
          s += '<rect x="238" y="' + cy + '" width="188" height="46" rx="4" fill="' + bg + '" stroke="' + bd + '" stroke-width="1.8"/>';
          s += '<text x="332" y="' + (cy + 27) + '" text-anchor="middle" font-size="12" font-weight="800" style="fill:' + bd + '">' + (c.ok ? "✓ " : "✕ ") + esc(t(c.lbl)) + '</text>';
          if (i < 3) {
            s += '<line x1="332" y1="' + (cy + 46) + '" x2="332" y2="' + (cy + 64) + '" stroke="' + (c.ok ? "var(--good)" : "var(--line-strong)") + '" stroke-width="2"/>';
          }
        });
        s += "</svg>";
        svgHost.innerHTML = s;
      }
    }

    /* ==================== TAB 2: POLYSPERMY, hCG, CHILDBIRTH (AHL) ==================== */
    function buildTab2Panel() {
      panel.innerHTML = "";
      E = {};

      var modeRow = mk("div", "rc-row");
      var bPoly = mk("button", "rc-btn rc-btn--sm", esc(t(T.modePoly))); bPoly.type = "button";
      var bHcg = mk("button", "rc-btn rc-btn--sm", esc(t(T.modeHcg))); bHcg.type = "button";
      var bBirth = mk("button", "rc-btn rc-btn--sm", esc(t(T.modeBirth))); bBirth.type = "button";
      bPoly.addEventListener("click", function () { t2Mode = "poly"; t2HcgPlay = false; t2BirthPlay = false; stopRaf(); buildTab2Panel(); drawTab2(); });
      bHcg.addEventListener("click", function () { t2Mode = "hcg"; t2PolyPlay = false; t2BirthPlay = false; stopRaf(); buildTab2Panel(); drawTab2(); });
      bBirth.addEventListener("click", function () { t2Mode = "birth"; t2PolyPlay = false; t2HcgPlay = false; stopRaf(); buildTab2Panel(); drawTab2(); });
      modeRow.appendChild(bPoly); modeRow.appendChild(bHcg); modeRow.appendChild(bBirth);
      panel.appendChild(modeRow);
      E.bPoly = bPoly; E.bHcg = bHcg; E.bBirth = bBirth;

      if (t2Mode === "poly") {
        var stepGrid = mk("div", "rc-part-grid");
        E.polyBtns = T.polySteps.map(function (st, idx) {
          var b = mk("button", "rc-pill", esc(t(st.pill))); b.type = "button";
          b.addEventListener("click", function () { t2PolyPlay = false; stopRaf(); t2PolyStep = idx; drawTab2(); });
          stepGrid.appendChild(b);
          return b;
        });
        panel.appendChild(stepGrid);

        var navRow = mk("div", "rc-row");
        var bPrev = mk("button", "rc-btn rc-btn--sm", "← " + esc(t(T.prev))); bPrev.type = "button";
        var bNext = mk("button", "rc-btn rc-btn--sm", esc(t(T.next)) + " →"); bNext.type = "button";
        bPrev.addEventListener("click", function () { t2PolyPlay = false; stopRaf(); t2PolyStep = Math.max(0, t2PolyStep - 1); drawTab2(); });
        bNext.addEventListener("click", function () { t2PolyPlay = false; stopRaf(); t2PolyStep = Math.min(4, t2PolyStep + 1); drawTab2(); });
        navRow.appendChild(bPrev);
        if (!noMotion) {
          var pBtn = mk("button", "rc-btn rc-btn--sm"); pBtn.type = "button";
          pBtn.addEventListener("click", function () {
            t2PolyPlay = !t2PolyPlay; t2PolyAcc = 0;
            if (!t2PolyPlay) stopRaf();
            drawTab2(); kick();
          });
          navRow.appendChild(pBtn);
          E.pBtn = pBtn;
        }
        navRow.appendChild(bNext);
        panel.appendChild(navRow);
        E.bPrev = bPrev; E.bNext = bNext;
      } else if (t2Mode === "hcg") {
        var samRow = mk("div", "rc-row");
        var bPos = mk("button", "rc-btn", esc(t(T.hcgPosBtn))); bPos.type = "button";
        var bNeg = mk("button", "rc-btn", esc(t(T.hcgNegBtn))); bNeg.type = "button";
        bPos.addEventListener("click", function () { t2HcgPos = true; drawTab2(); });
        bNeg.addEventListener("click", function () { t2HcgPos = false; drawTab2(); });
        samRow.appendChild(bPos); samRow.appendChild(bNeg);
        panel.appendChild(samRow);
        E.bPos = bPos; E.bNeg = bNeg;

        var sl = mk("div", "rc-slider");
        var lbl = mk("label", ""); lbl.textContent = t(T.hcgFlowLbl);
        var out = mk("output", "mono");
        var inp = document.createElement("input");
        inp.type = "range"; inp.min = "0"; inp.max = "100"; inp.step = "2";
        inp.value = String(Math.round(t2HcgProg));
        inp.setAttribute("aria-label", t(T.hcgFlowLbl));
        inp.addEventListener("input", function () {
          t2HcgPlay = false; stopRaf();
          t2HcgProg = clamp(parseInt(inp.value, 10) || 0, 0, 100);
          drawTab2();
        });
        sl.appendChild(lbl); sl.appendChild(out); sl.appendChild(inp);
        panel.appendChild(sl);
        E.slInp = inp; E.slOut = out;

        if (!noMotion) {
          var runBtn = mk("button", "rc-btn rc-btn--sm"); runBtn.type = "button";
          runBtn.addEventListener("click", function () {
            if (!t2HcgPlay && t2HcgProg >= 98) t2HcgProg = 5;
            t2HcgPlay = !t2HcgPlay;
            if (!t2HcgPlay) stopRaf();
            drawTab2(); kick();
          });
          panel.appendChild(runBtn);
          E.pBtn = runBtn;
        }
      } else {
        var slB = mk("div", "rc-slider");
        var lblB = mk("label", ""); lblB.textContent = t(T.birthSlider);
        var outB = mk("output", "mono");
        var inpB = document.createElement("input");
        inpB.type = "range"; inpB.min = "0"; inpB.max = "100"; inpB.step = "1";
        inpB.value = String(Math.round(t2Birth));
        inpB.setAttribute("aria-label", t(T.birthSlider));
        inpB.addEventListener("input", function () {
          t2BirthPlay = false; stopRaf();
          t2Birth = clamp(parseInt(inpB.value, 10) || 0, 0, 100);
          drawTab2();
        });
        slB.appendChild(lblB); slB.appendChild(outB); slB.appendChild(inpB);
        panel.appendChild(slB);
        E.slInp = inpB; E.slOut = outB;

        var bRow = mk("div", "rc-row");
        if (!noMotion) {
          var pBtnB = mk("button", "rc-btn rc-btn--sm"); pBtnB.type = "button";
          pBtnB.addEventListener("click", function () {
            if (!t2BirthPlay && t2Birth >= 98) t2Birth = 10;
            t2BirthPlay = !t2BirthPlay;
            if (!t2BirthPlay) stopRaf();
            drawTab2(); kick();
          });
          bRow.appendChild(pBtnB);
          E.pBtn = pBtnB;
        }
        [[10, T.birthJump0], [60, T.birthJump1], [100, T.birthJump2]].forEach(function (jp) {
          var jb = mk("button", "rc-pill", esc(t(jp[1]))); jb.type = "button";
          jb.addEventListener("click", function () { t2BirthPlay = false; stopRaf(); t2Birth = jp[0]; drawTab2(); });
          bRow.appendChild(jb);
        });
        panel.appendChild(bRow);
      }

      var msg = mk("div", "rc-card");
      msg.setAttribute("aria-live", "polite");
      panel.appendChild(msg);
      E.msg = msg;

      var ex = mk("p", "wl-exam");
      ex.innerHTML = "<strong>" + esc(t(T.exam)) + ":</strong> " + esc(t(T.ex2));
      panel.appendChild(ex);

      var det = mk("details", "");
      det.innerHTML = "<summary>" + esc(t(T.more)) + "</summary><p>" + esc(t(T.md2)) + "</p>";
      panel.appendChild(det);

      var ref = mk("p", "rc-ref"); ref.textContent = t(T.ref2);
      panel.appendChild(ref);
    }

    function drawTab2() {
      if (dead || tab !== 2) return;
      E.bPoly.setAttribute("aria-pressed", t2Mode === "poly" ? "true" : "false");
      E.bHcg.setAttribute("aria-pressed", t2Mode === "hcg" ? "true" : "false");
      E.bBirth.setAttribute("aria-pressed", t2Mode === "birth" ? "true" : "false");

      var W = 440, H = 288;

      if (t2Mode === "poly") {
        E.polyBtns.forEach(function (b, i) { b.setAttribute("aria-pressed", i === t2PolyStep ? "true" : "false"); });
        E.bPrev.disabled = t2PolyStep === 0;
        E.bNext.disabled = t2PolyStep === 4;
        if (E.pBtn) {
          E.pBtn.textContent = t2PolyPlay ? ("❚❚ " + t(T.pause)) : ("▶ " + t(T.play));
          E.pBtn.setAttribute("aria-pressed", t2PolyPlay ? "true" : "false");
        }
        E.msg.className = t2PolyStep === 3 ? "rc-card rc-card--accent" : (t2PolyStep === 4 ? "rc-card rc-card--good" : "rc-card");
        E.msg.innerHTML = "<p>" + t(T.polySteps[t2PolyStep].msg) + "</p>";

        leg.innerHTML = "";
        leg.appendChild(legSolid("var(--warn-soft)", t(T.zonaLbl)));
        leg.appendChild(legSolid("var(--ahl)", t(T.cortLbl)));
        leg.appendChild(legSolid("var(--good)", t(T.icmLbl)));

        var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.aria2Poly)) + '">';
        s += '<text x="220" y="24" text-anchor="middle" font-size="13.5" font-weight="800">' + esc(t(T.polySteps[t2PolyStep].svgLbl)) + '</text>';

        if (t2PolyStep < 4) {
          /* Enlarged oocyte surface boundary on right */
          var hardened = t2PolyStep === 3;
          s += '<rect x="14" y="38" width="412" height="236" rx="4" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.3"/>';
          /* Egg cytoplasm right side */
          s += '<path d="M 278 44 Q 246 156 278 268 L 420 268 L 420 44 Z" fill="var(--theme-b-soft)"/>';
          /* Zona pellucida band */
          s += '<path d="M 220 44 Q 186 156 220 268 L 266 268 Q 232 156 266 44 Z" fill="' + (hardened ? "var(--warn)" : "var(--warn-soft)") + '" fill-opacity="' + (hardened ? "0.45" : "0.75") + '" stroke="' + (hardened ? "var(--bad)" : "var(--warn)") + '" stroke-width="' + (hardened ? "3" : "1.8") + '"/>';
          /* Egg plasma membrane */
          s += '<path d="M 276 44 Q 242 156 276 268" fill="none" stroke="var(--theme-b)" stroke-width="2.6"/>';
          /* Cortical granules */
          [78, 114, 152, 194, 232].forEach(function (cy) {
            if (!hardened) {
              s += '<circle cx="294" cy="' + cy + '" r="8" fill="var(--ahl-soft)" stroke="var(--ahl)" stroke-width="1.8"/>';
            } else {
              s += '<circle cx="256" cy="' + cy + '" r="4.5" fill="var(--ahl)" opacity="0.75"/>';
            }
          });
          s += '<text x="350" y="72" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--ahl)">' + esc(t(T.cortLbl)) + '</text>';
          s += '<text x="150" y="64" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--warn)">' + esc(t(T.zonaLbl)) + '</text>';

          /* Primary sperm advancing across steps 0..3 */
          var sx = t2PolyStep === 0 ? 176 : (t2PolyStep === 1 ? 218 : (t2PolyStep === 2 ? 256 : 272));
          if (t2PolyStep === 1 || t2PolyStep === 2) {
            s += '<rect x="198" y="144" width="60" height="22" fill="var(--surface)" opacity="0.8"/>';
          }
          s += '<path d="M ' + (sx - 92) + ' 156 Q ' + (sx - 66) + ' 144 ' + (sx - 44) + ' 156 Q ' + (sx - 22) + ' 168 ' + (sx - 12) + ' 156" fill="none" stroke="var(--ink)" stroke-width="2.6"/>';
          s += '<ellipse cx="' + sx + '" cy="156" rx="14" ry="9" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>';
          if (t2PolyStep === 0) {
            s += '<path d="M ' + (sx + 8) + ' 148 Q ' + (sx + 18) + ' 156 ' + (sx + 8) + ' 164 Z" fill="var(--warn)"/>';
          } else if (t2PolyStep === 1) {
            s += '<circle cx="' + (sx + 18) + '" cy="150" r="3" fill="var(--bad)"/><circle cx="' + (sx + 20) + '" cy="161" r="3" fill="var(--bad)"/>';
          } else if (t2PolyStep >= 2) {
            s += '<circle cx="' + (sx + 28) + '" cy="156" r="6" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.2"/>';
          }

          /* Second sperm blocked at step 3 */
          var bx = t2PolyStep === 3 ? 168 : 110;
          s += '<path d="M ' + (bx - 70) + ' 216 Q ' + (bx - 42) + ' 206 ' + (bx - 12) + ' 216" fill="none" stroke="var(--muted)" stroke-width="2"/>';
          s += '<ellipse cx="' + bx + '" cy="216" rx="12" ry="8" fill="var(--surface-2)" stroke="var(--muted)" stroke-width="1.6"/>';
          if (hardened) {
            s += '<text x="192" y="221" font-size="16" font-weight="800" style="fill:var(--bad)">✕</text>';
          }
        } else {
          /* Step 4: Blastocyst */
          s += '<rect x="14" y="38" width="412" height="236" rx="4" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.3"/>';
          s += '<circle cx="170" cy="158" r="82" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.2"/>';
          s += '<circle cx="170" cy="158" r="64" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.2"/>';
          /* Trophoblast cell ring */
          for (var a = 0; a < 18; a++) {
            var ang = (a / 18) * Math.PI * 2;
            var tx = 170 + Math.cos(ang) * 73, ty = 158 + Math.sin(ang) * 73;
            s += '<circle cx="' + f1(tx) + '" cy="' + f1(ty) + '" r="8" fill="var(--theme-d-soft)" stroke="var(--theme-d)" stroke-width="1.3"/>';
          }
          /* Inner cell mass cluster */
          [[-24, -14], [-8, -22], [8, -16], [-16, 0], [0, -4], [-26, 10]].forEach(function (p) {
            s += '<circle cx="' + (170 + p[0]) + '" cy="' + (140 + p[1]) + '" r="10" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.6"/>';
          });
          s += '<line x1="202" y1="128" x2="278" y2="104" stroke="var(--good)" stroke-width="1.6"/>';
          s += '<text x="284" y="108" font-size="12.5" font-weight="800" style="fill:var(--good)">' + esc(t(T.icmLbl)) + '</text>';
          s += '<line x1="246" y1="176" x2="278" y2="188" stroke="var(--theme-d)" stroke-width="1.6"/>';
          s += '<text x="284" y="192" font-size="12.5" font-weight="800" style="fill:var(--theme-d)">' + esc(t(T.trophLbl)) + '</text>';
        }
        s += "</svg>";
        svgHost.innerHTML = s;
      } else if (t2Mode === "hcg") {
        E.bPos.setAttribute("aria-pressed", t2HcgPos ? "true" : "false");
        E.bNeg.setAttribute("aria-pressed", t2HcgPos ? "false" : "true");
        E.slInp.value = String(Math.round(t2HcgProg));
        E.slOut.textContent = Math.round(t2HcgProg) + "%";
        if (E.pBtn) {
          E.pBtn.textContent = t2HcgPlay ? ("❚❚ " + t(T.pause)) : ("▶ " + t(T.play));
          E.pBtn.setAttribute("aria-pressed", t2HcgPlay ? "true" : "false");
        }
        E.msg.className = t2HcgPos ? "rc-card rc-card--accent" : "rc-card";
        E.msg.innerHTML = "<p>" + t(t2HcgPos ? T.hcgMsgPos : T.hcgMsgNeg) + "</p>";

        leg.innerHTML = "";
        leg.appendChild(legSolid("var(--ahl)", t(T.hcgConj)));
        leg.appendChild(legSolid("var(--theme-b)", t(T.hcgTest) + " / " + t(T.hcgCtrl)));

        var p = clamp(t2HcgProg, 0, 100) / 100;
        var frontX = 44 + p * 352;
        var showT = t2HcgPos && frontX >= 232;
        var showC = frontX >= 324;

        var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.aria2Hcg)) + '">';
        /* Lateral flow strip housing */
        s += '<rect x="18" y="34" width="404" height="92" rx="8" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>';
        /* Zones */
        s += '<rect x="30" y="50" width="76" height="60" rx="3" fill="var(--warn-soft)" stroke="var(--line-strong)"/>';
        s += '<text x="68" y="84" text-anchor="middle" font-size="11.5" font-weight="700">' + esc(t(T.hcgPad)) + '</text>';
        s += '<rect x="110" y="50" width="76" height="60" rx="3" fill="var(--ahl-soft)" stroke="var(--ahl)"/>';
        s += '<text x="148" y="84" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:var(--ahl)">' + esc(t(T.hcgConj)) + '</text>';
        /* Membrane track */
        s += '<rect x="190" y="50" width="218" height="60" rx="3" fill="var(--surface-2)" stroke="var(--line-strong)"/>';
        /* Urine capillary front tint */
        s += '<rect x="190" y="52" width="' + f1(Math.max(0, Math.min(218, frontX - 190))) + '" height="56" fill="var(--theme-a-soft)" opacity="0.5"/>';

        /* Test line T and Control line C */
        s += '<rect x="234" y="50" width="12" height="60" fill="' + (showT ? "var(--theme-b)" : "var(--surface)") + '" stroke="var(--line-strong)" stroke-width="1"/>';
        s += '<text x="240" y="25" text-anchor="middle" font-size="12" font-weight="800">' + esc(t(T.hcgTest)) + '</text>';

        s += '<rect x="326" y="50" width="12" height="60" fill="' + (showC ? "var(--theme-b)" : "var(--surface)") + '" stroke="var(--line-strong)" stroke-width="1"/>';
        s += '<text x="332" y="25" text-anchor="middle" font-size="12" font-weight="800">' + esc(t(T.hcgCtrl)) + '</text>';

        /* Bottom zoom boxes explaining T & C molecular binding */
        s += '<rect x="24" y="146" width="186" height="96" rx="4" fill="var(--surface)" stroke="' + (showT ? "var(--theme-b)" : "var(--line-strong)") + '" stroke-width="1.6"/>';
        s += '<text x="117" y="166" text-anchor="middle" font-size="12" font-weight="800">' + esc(t(T.hcgTest)) + '</text>';
        /* Immobilised Y antibody at bottom */
        s += '<path d="M 117 228 L 117 212 M 117 212 L 107 202 M 117 212 L 127 202" fill="none" stroke="var(--ink)" stroke-width="2.4"/>';
        if (t2HcgPos) {
          /* hCG antigen bridge + dye-labelled antibody */
          s += '<circle cx="117" cy="198" r="6" fill="var(--good)" stroke="var(--ink)" stroke-width="1"/>';
          s += '<path d="M 117 174 L 117 190 M 117 190 L 109 196 M 117 190 L 125 196" fill="none" stroke="var(--theme-b)" stroke-width="2.4"/>';
          s += '<circle cx="117" cy="172" r="5" fill="var(--theme-b)"/>';
        } else {
          s += '<text x="117" y="188" text-anchor="middle" font-size="12" style="fill:var(--muted)">' + esc(t(T.noHcgTag)) + '</text>';
        }

        s += '<rect x="230" y="146" width="186" height="96" rx="4" fill="var(--surface)" stroke="' + (showC ? "var(--theme-b)" : "var(--line-strong)") + '" stroke-width="1.6"/>';
        s += '<text x="323" y="166" text-anchor="middle" font-size="12" font-weight="800">' + esc(t(T.hcgCtrl)) + '</text>';
        s += '<path d="M 323 228 L 323 212 M 323 212 L 313 202 M 323 212 L 333 202" fill="none" stroke="var(--ink)" stroke-width="2.4"/>';
        s += '<path d="M 323 178 L 323 196 M 323 196 L 315 203 M 323 196 L 331 203" fill="none" stroke="var(--theme-b)" stroke-width="2.4"/>';
        s += '<circle cx="323" cy="176" r="5" fill="var(--theme-b)"/>';

        /* Result banner */
        if (showC) {
          var resTxt = t2HcgPos ? t(T.hcgResPos) : t(T.hcgResNeg);
          var resCol = t2HcgPos ? "var(--theme-b)" : "var(--good)";
          s += '<text x="220" y="269" text-anchor="middle" font-size="14" font-weight="800" style="fill:' + resCol + '">' + esc(resTxt) + '</text>';
        }
        s += "</svg>";
        svgHost.innerHTML = s;
      } else {
        /* Childbirth Positive Feedback Loop */
        var bp = clamp(t2Birth, 0, 100);
        E.slInp.value = String(Math.round(bp));
        E.slOut.textContent = Math.round(bp) + "%";
        if (E.pBtn) {
          E.pBtn.textContent = t2BirthPlay ? ("❚❚ " + t(T.pause)) : ("▶ " + t(T.play));
          E.pBtn.setAttribute("aria-pressed", t2BirthPlay ? "true" : "false");
        }
        if (bp < 20) {
          E.msg.className = "rc-card";
          E.msg.innerHTML = "<p>" + t(T.birthMsg0) + "</p>";
        } else if (bp < 96) {
          E.msg.className = "rc-card rc-card--warn";
          E.msg.innerHTML = "<p>" + t(T.birthMsgMid) + "</p>";
        } else {
          E.msg.className = "rc-card rc-card--good";
          E.msg.innerHTML = "<p>" + t(T.birthMsgEnd) + "</p>";
        }

        leg.innerHTML = "";
        leg.appendChild(legSolid("var(--ahl)", t(T.p4DropLbl)));
        leg.appendChild(legSolid("var(--bad)", t(T.oxLevelLbl)));

        var p4Level = bp < 96 ? clamp(90 - bp * 0.85, 10, 90) : 12;
        var oxLevel = bp < 96 ? clamp(10 + Math.pow(bp / 95, 1.5) * 86, 10, 96) : 18;
        var arrowW = 1.6 + (oxLevel / 100) * 3.0;

        var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t(T.aria2Birth)) + '">';
        /* Left: Uterus + fetus + cervix schematic */
        s += '<rect x="14" y="16" width="180" height="256" rx="4" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.3"/>';
        s += '<path d="M 52 54 Q 104 34 156 54 L 146 184 Q 104 206 62 184 Z" fill="var(--theme-b-soft)" stroke="var(--theme-b)" stroke-width="' + f1(2 + (oxLevel / 100) * 2.5) + '"/>';
        var headY = 148 + (bp / 100) * 44;
        s += '<circle cx="104" cy="' + f1(headY - 26) + '" r="26" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="1.8"/>';
        s += '<circle cx="104" cy="' + f1(headY) + '" r="17" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.8"/>';
        /* Progesterone & Oxytocin horizontal bars at bottom of left box */
        s += '<text x="24" y="228" font-size="11" font-weight="700">' + esc(t(T.p4DropLbl)) + '</text>';
        s += '<rect x="24" y="233" width="158" height="9" rx="2" fill="var(--surface-2)" stroke="var(--line)"/>';
        s += '<rect x="24" y="233" width="' + f1(158 * (p4Level / 100)) + '" height="9" rx="2" fill="var(--ahl)"/>';
        s += '<text x="24" y="255" font-size="11" font-weight="700">' + esc(t(T.oxLevelLbl)) + '</text>';
        s += '<rect x="24" y="260" width="158" height="9" rx="2" fill="var(--surface-2)" stroke="var(--line)"/>';
        s += '<rect x="24" y="260" width="' + f1(158 * (oxLevel / 100)) + '" height="9" rx="2" fill="var(--bad)"/>';

        /* Right: Positive feedback loop nodes */
        s += '<rect x="206" y="16" width="220" height="256" rx="4" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.3"/>';
        s += '<text x="316" y="38" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--bad)">' + esc(t(T.loopTag)) + '</text>';

        var nodes = [
          { y: 50, bg: "var(--warn-soft)", bd: "var(--warn)", txt: t(T.stretchNode) },
          { y: 122, bg: "var(--accent-soft)", bd: "var(--accent)", txt: t(T.pitNode) },
          { y: 194, bg: "var(--bad-soft)", bd: "var(--bad)", txt: t(T.myoNode) }
        ];
        nodes.forEach(function (nd) {
          s += '<rect x="214" y="' + nd.y + '" width="182" height="46" rx="4" fill="' + nd.bg + '" stroke="' + nd.bd + '" stroke-width="1.8"/>';
          var txt = nd.txt;
          var parts = txt.split(" → ");
          if (parts.length === 2 && txt.length > 16) {
            s += '<text x="305" y="' + (nd.y + 20) + '" text-anchor="middle" font-size="10.2" font-weight="700"><tspan x="305" dy="0">' + esc(parts[0]) + '</tspan><tspan x="305" dy="14">→ ' + esc(parts[1]) + '</tspan></text>';
          } else if (txt.length > 20 && txt.indexOf(" ") > 0) {
            var sp = txt.lastIndexOf(" ", Math.ceil(txt.length * 0.62));
            if (sp > 2) {
              s += '<text x="305" y="' + (nd.y + 20) + '" text-anchor="middle" font-size="10.2" font-weight="700"><tspan x="305" dy="0">' + esc(txt.slice(0, sp)) + '</tspan><tspan x="305" dy="14">' + esc(txt.slice(sp + 1)) + '</tspan></text>';
            } else {
              s += '<text x="305" y="' + (nd.y + 27) + '" text-anchor="middle" font-size="10.2" font-weight="700">' + esc(txt) + '</text>';
            }
          } else {
            s += '<text x="305" y="' + (nd.y + 27) + '" text-anchor="middle" font-size="10.5" font-weight="700">' + esc(txt) + '</text>';
          }
        });
        /* Connecting arrows */
        var loopCol = bp >= 20 && bp < 96 ? "var(--bad)" : "var(--ink-2)";
        s += '<line x1="305" y1="94" x2="305" y2="122" stroke="' + loopCol + '" stroke-width="' + f1(arrowW) + '"/>';
        s += '<line x1="305" y1="166" x2="305" y2="194" stroke="' + loopCol + '" stroke-width="' + f1(arrowW) + '"/>';
        s += '<path d="M 396 216 L 416 216 L 416 72 L 398 72" fill="none" stroke="' + loopCol + '" stroke-width="' + f1(arrowW) + '"/>';
        s += '<polygon points="396,72 405,67 405,77" fill="' + loopCol + '"/>';
        s += "</svg>";
        svgHost.innerHTML = s;
      }
    }

    function setTab(nextTab) {
      tab = nextTab === 1 ? 1 : (nextTab === 2 ? 2 : 0);
      t0Play = false; t2PolyPlay = false; t2HcgPlay = false; t2BirthPlay = false;
      stopRaf();
      tabBtns.forEach(function (b, i) {
        b.setAttribute("aria-selected", i === tab ? "true" : "false");
        b.setAttribute("tabindex", i === tab ? "0" : "-1");
      });
      if (tab === 0) { buildTab0Panel(); drawTab0(); }
      else if (tab === 1) { buildTab1Panel(); drawTab1(); }
      else { buildTab2Panel(); drawTab2(); }
    }

    function frame(ts) {
      raf = 0;
      if (!needsRaf()) return;
      var dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;

      if (tab === 0 && t0Mode === "natural" && t0Play) {
        t0Day += dt * 3.5;
        if (t0Day > 28) t0Day = 1;
        drawTab0();
      } else if (tab === 2 && t2Mode === "poly" && t2PolyPlay) {
        t2PolyAcc += dt;
        if (t2PolyAcc >= 1.5) {
          t2PolyAcc = 0;
          t2PolyStep = (t2PolyStep + 1) % 5;
          drawTab2();
        }
      } else if (tab === 2 && t2Mode === "hcg" && t2HcgPlay) {
        t2HcgProg += dt * 42;
        if (t2HcgProg >= 100) {
          t2HcgProg = 100;
          t2HcgPlay = false;
        }
        drawTab2();
      } else if (tab === 2 && t2Mode === "birth" && t2BirthPlay) {
        t2Birth += dt * 20;
        if (t2Birth >= 100) {
          t2Birth = 100;
          t2BirthPlay = false;
        }
        drawTab2();
      }

      if (needsRaf() && typeof requestAnimationFrame === "function") {
        raf = requestAnimationFrame(frame);
      }
    }

    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(function (entries) {
        if (!entries || !entries[0]) return;
        vis = !!entries[0].isIntersecting;
        if (!vis) stopRaf();
        else kick();
      }, { threshold: 0.05 });
      if (io.observe) io.observe(el);
    }

    var mql = null;
    function onMotionChange(ev) {
      noMotion = !!(ev && ev.matches);
      if (noMotion) {
        t0Play = false; t2PolyPlay = false; t2HcgPlay = false; t2BirthPlay = false;
        stopRaf();
        setTab(tab);
      }
    }
    try {
      if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
        mql = window.matchMedia("(prefers-reduced-motion: reduce)");
        if (mql && mql.addEventListener) mql.addEventListener("change", onMotionChange);
      }
    } catch (e) { /* ignore */ }

    setTab(tab);

    return function cleanup() {
      dead = true;
      t0Play = false; t2PolyPlay = false; t2HcgPlay = false; t2BirthPlay = false;
      stopRaf();
      if (io && io.disconnect) io.disconnect();
      if (mql && mql.removeEventListener) {
        try { mql.removeEventListener("change", onMotionChange); } catch (e) { /* ignore */ }
      }
      tablist.removeEventListener("keydown", onTabKey);
    };
  }

  IB.registerWidget("reproduction-cycles", {
    title: L("Reproduction cycles & development", "生殖周期と発生", "生殖週期與發育", "생식 주기와 발생"),
    mount: mount
  });
})();
