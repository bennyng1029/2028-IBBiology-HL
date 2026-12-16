/* Guided lab: Cells & continuity (D2.1 cell and nuclear division, D2.2 gene expression [AHL], D2.3 water potential). Format: see SPEC.md "Labs (v2)". */
IB.registerLab({
  id: "cells-continuity",
  order: 12,
  theme: "D",
  topics: ["D2.1", "D2.2", "D2.3"],
  title: {
    en: "Cells & continuity lab",
    ja: "細胞と連続性ラボ",
    zh: "細胞與連續性實驗室"
  },
  intro: {
    en: "Six guided steps exploring mitosis, meiosis and nondisjunction, cyclins and the mitotic index, transcriptional switches and epigenetics, external gene regulation and imprinting, osmosis and potato cores, and water potential (Ψ = Ψₛ + Ψₚ) with xylem tension. Subtopics D2.1, D2.2 and D2.3.",
    ja: "体細胞分裂・減数分裂と染色体不分離、サイクリンと分裂指数、転写スイッチとエピジェネティクス、外的要因による遺伝子調節とゲノム刷り込み、浸透圧とジャガイモ実験、水ポテンシャル (Ψ = Ψₛ + Ψₚ) と道管張力を6つのステップで学びます。サブトピックD2.1、D2.2、D2.3です。",
    zh: "以六個引導步驟探索有絲分裂、減數分裂與不分離、週期蛋白與有絲分裂指數、轉錄開關與表觀遺傳、外在因素與基因組印記、滲透與馬鈴薯實驗，以及水勢 (Ψ = Ψₛ + Ψₚ) 與木質部張力。涵蓋子課題 D2.1、D2.2 與 D2.3。"
  },
  steps: [
    {
      title: {
        en: "Mitosis, meiosis, cytokinesis & nondisjunction",
        ja: "体細胞分裂・減数分裂・細胞質分裂と染色体不分離",
        zh: "有絲分裂、減數分裂、胞質分裂與不分離"
      },
      ahl: false,
      refs: ["D2.1.2", "D2.1.7", "D2.1.9", "D2.1.10", "D2.1.11"],
      intro: {
        en: "<p>Mitosis preserves diploid chromosome number (2n) across genetically identical daughter cells, splitting cytoplasm by cleavage furrow in animals or Golgi-derived cell plate in plants. Meiosis I separates homologous pairs (2n → n reduction), generating variation via crossing over and 2<sup>n</sup> random orientation before Meiosis II splits sister chromatids. Nondisjunction produces n+1 and n−1 gametes, causing trisomy 21 (Down syndrome).</p>",
        ja: "<p>体細胞分裂は動物の分裂溝または植物の細胞板による細胞質分裂を伴い、二倍体 (2n) の遺伝的連続性を保ちます。減数第一分裂は相同染色体を分けて 2n → n の還元分裂を行い、乗換えと 2<sup>n</sup> 通りの無作為配向で多様性を生み、第二分裂で姉妹染色分体を分けます。不分離は n+1 と n−1 配子を生み、21トリソミー（ダウン症候群）の原因となります。</p>",
        zh: "<p>有絲分裂維持二倍體 (2n) 遺傳連續性，並藉動物分裂溝或植物細胞板完成細胞質分裂。減數分裂 I 分離同源染色體實現 2n → n 減數，透過互換和 2<sup>n</sup> 隨機排列產生變異，再於減數分裂 II 分離姊妹染色單體。不分離則產生 n+1 與 n−1 配子，引致 21-三體症（唐氏綜合症）。</p>"
      },
      widget: "cell-division",
      options: { tab: 0 },
      task: {
        en: "Compare animal cleavage furrow vs plant cell plate in Mitosis Cytokinesis, plus unequal budding/oogenesis. Next, toggle Crossing over and flip Metaphase I bivalents in Meiosis, then compare Anaphase I vs Anaphase II nondisjunction gamete ratios.",
        ja: "体細胞分裂の細胞質分裂で動物（分裂溝）と植物（細胞板）、さらに出芽酵母や卵形成の不均等分裂を比較しましょう。次に減数分裂で乗換えと第一中期の配向反転を切り替え、最後に第一後期と第二後期の不分離による配偶子の割合を比べてください。",
        zh: "先在有絲分裂的細胞質分裂比較動物分裂溝、植物細胞板及酵母出芽／卵子發生的不均等分裂；再於減數分裂切換互換與翻轉減數中期 I 方向；最後對比減數後期 I 與後期 II 不分離的配子比例。"
      }
    },
    {
      title: {
        en: "Cyclins, checkpoints, cancer & mitotic index (AHL)",
        ja: "サイクリン・検査点・がんと分裂指数 (AHL)",
        zh: "週期蛋白、檢查點、癌症與分裂指數 (AHL)"
      },
      ahl: true,
      refs: ["D2.1.13", "D2.1.15", "D2.1.16", "D2.1.17"],
      intro: {
        en: "<p>During interphase (G<sub>1</sub>, S, G<sub>2</sub>), cells transcribe genes, grow and replicate DNA and organelles before mitosis. Cyclins D, E, A and B activate checkpoints at G<sub>1</sub>, G<sub>2</sub> and M, while differentiated cells exit to G<sub>0</sub>. Accumulated mutations in proto-oncogenes and tumour-suppressor genes trigger uncontrolled proliferation and metastasis, measured clinically using the mitotic index.</p>",
        ja: "<p>間期 (G<sub>1</sub>・S・G<sub>2</sub>) には転写・成長・DNAや細胞小器官の複製が盛んに進みます。サイクリン D・E・A・B が G<sub>1</sub>・G<sub>2</sub>・M チェックポイントを制御し、分化した細胞は G<sub>0</sub> 期へ移行します。がん原遺伝子とがん抑制遺伝子の変異が蓄積すると無制御増殖や転移が起こり、分裂指数で評価されます。</p>",
        zh: "<p>在間期（G<sub>1</sub>、S、G<sub>2</sub>），細胞進行轉錄、生長並複製 DNA 與細胞器。週期蛋白 D、E、A、B 調控 G<sub>1</sub>、G<sub>2</sub> 與 M 檢查點，分化細胞則可退出至 G<sub>0</sub> 期。原癌基因與腫瘤抑制基因突變累積會導致失控增殖與轉移，臨床上以有絲分裂指數評估。</p>"
      },
      widget: "cell-division",
      options: { tab: 1 },
      task: {
        en: "Scrub through G<sub>1</sub>, S, G<sub>2</sub> and M to track Cyclins D, E, A and B, then activate both oncogene and tumour-suppressor mutations. Switch to the Mitotic Index Lab to inspect cells and compare normal biopsy vs malignant tumour values.",
        ja: "スライダーを G<sub>1</sub>・S・G<sub>2</sub>・M に動かしてサイクリン D・E・A・B の波を追い、がん遺伝子化とがん抑制遺伝子欠損の両方をオンにしましょう。次に分裂指数ラボで細胞を観察し、正常組織と悪性腫瘍の数値を比較してください。",
        zh: "拖動週期進度滑桿觀察 G<sub>1</sub>、S、G<sub>2</sub>、M 期中週期蛋白 D、E、A、B 的升降，再同時開啟癌基因與腫瘤抑制基因突變。然後切換至有絲分裂指數實驗，比較正常活檢與惡性腫瘤的指數。"
      }
    },
    {
      title: {
        en: "Transcription switches & epigenetic tags (AHL)",
        ja: "転写スイッチとエピジェネティック標識 (AHL)",
        zh: "轉錄開關與表觀遺傳標記 (AHL)"
      },
      ahl: true,
      refs: ["D2.2.2", "D2.2.3", "D2.2.6"],
      intro: {
        en: "<p>Eukaryotic transcription is controlled by activator proteins binding enhancers via DNA looping and repressors binding silencers. In the cytoplasm, longer 3′ poly-A tails delay nuclease digestion and boost polypeptide yield. Epigenetic tags regulate access without mutating DNA: promoter methylation silences transcription, whereas histone acetylation neutralises positive lysine tails to loosen chromatin.</p>",
        ja: "<p>真核生物の転写はDNAループを介したエンハンサーへの活性化因子結合やサイレンサーへの抑制因子結合で調節されます。細胞質では長い3′ポリA尾がヌクレアーゼ分解を遅らせ翻訳量を増やします。DNA塩基配列を変えずに、プロモーターのメチル化は転写を抑制し、ヒストンのアセチル化はリシン正電荷を中和してクロマチンを緩めます。</p>",
        zh: "<p>真核生物轉錄受結合增強子（經 DNA 成環）的激活蛋白與結合沉默子的抑制蛋白調控；在細胞質中，較長 3′ poly-A 尾延緩核酸酶降解並提升蛋白質產量。表觀遺傳標記不改變 DNA 序列：啟動子甲基化抑制轉錄，而組蛋白乙醯化中和賴氨酸正電荷令染色質鬆散。</p>"
      },
      widget: "gene-expression",
      options: { tab: 0 },
      task: {
        en: "Toggle Activator DNA looping and Repressor silencing, then vary 3′ poly-A tail length to see how nuclease stability changes protein yield. Switch to Chromatin Epigenetics to test promoter methylation, histone acetylation and air-pollution effects.",
        ja: "活性化因子のDNAループと抑制因子を切り替え、3′ポリA尾の長さでmRNA寿命とタンパク質収量がどう変わるか確かめましょう。次にクロマチン・エピジェネティクスでメチル化・アセチル化・大気汚染の影響を試してください。",
        zh: "切換激活子 DNA 成環與抑制子沉默效果，並調較 3′ poly-A 尾長度觀察核酸酶對蛋白質產量的影響。再轉到染色質表觀遺傳測試啟動子甲基化、組蛋白乙醯化及空氣污染的影響。"
      }
    },
    {
      title: {
        en: "Lactose in E. coli, oestradiol & imprinting (AHL)",
        ja: "大腸菌の乳糖調節・エストラジオールと刷り込み (AHL)",
        zh: "大腸桿菌乳糖調節、雌二醇與印記 (AHL)"
      },
      ahl: true,
      refs: ["D2.2.9", "D2.2.10", "D2.2.11"],
      intro: {
        en: "<p>Environmental signals dynamically alter gene expression. In <em>E. coli</em>, lactose binds the repressor so it detaches from the operator, allowing lactase synthesis. Lipid-soluble oestradiol crosses endometrial membranes to bind intracellular transcription-factor receptors. Parent-of-origin genomic imprinting explains why reciprocal hybrids (ligers vs tigons) differ in size, while monozygotic twin studies isolate environmental epigenetics.</p>",
        ja: "<p>環境シグナルは遺伝子発現を動的に変化させます。大腸菌ではラクトースがリプレッサーに結合してオペレーターから外れ、ラクターゼが合成されます。脂溶性のエストラジオールは膜を通過し細胞内受容体に結合して転写因子として働きます。ゲノム刷り込みはライガーとタイゴンの体格差を、一卵性双生児研究は環境によるエピゲノム差を示します。</p>",
        zh: "<p>環境訊號動態調控基因表現。在大腸桿菌中，乳糖結合抑制蛋白使其脫離操縱位點以合成乳糖酶。脂溶性雌二醇穿過子宮內膜細胞膜結合胞內轉錄因子受體。親代特異性基因組印記解釋獅虎獸與虎獅獸的體型差異，而同卵雙生兒研究則分離出環境引起的表觀遺傳變化。</p>"
      },
      widget: "gene-expression",
      options: { tab: 1 },
      task: {
        en: "Switch lactose from Absent to Present in <em>E. coli</em>, step through all four stages of oestradiol endometrial activation, and compare liger vs tigon imprinting alongside the monozygotic twin age/environment divergence slider.",
        ja: "大腸菌でラクトースの有無を切り替え、エストラジオールによる子宮内膜活性化の4段階を順に確認しましょう。最後にライガーとタイゴンのゲノム刷り込みと、一卵性双生児の年齢・環境差スライダーを比較してください。",
        zh: "切換大腸桿菌的乳糖有無狀態，逐步運行雌二醇激活子宮內膜基因的四個步驟，最後比較獅虎獸與虎獅獸印記及拖動同卵雙生兒年齡差異滑桿。"
      }
    },
    {
      title: {
        en: "Osmosis, tonicity, turgor & potato cores",
        ja: "浸透・張度・膨圧とジャガイモ切片実験",
        zh: "滲透、張力、膨壓與馬鈴薯切片"
      },
      ahl: false,
      refs: ["D2.3.3", "D2.3.4", "D2.3.5", "D2.3.6", "D2.3.7"],
      intro: {
        en: "<p>Osmosis is passive net water movement across a partially permeable membrane toward higher osmolarity, reaching dynamic equilibrium in isotonic media such as medical normal saline (~300 mOsm L<sup>−1</sup>). Animal cells lyse or crenate without walls, whereas walled plant cells become turgid or plasmolysed and freshwater <em>Paramecium</em> pump out water using contractile vacuoles. Potato-core mass change interpolates isotonic tissue osmolarity.</p>",
        ja: "<p>浸透は半透膜を通って浸透圧の高い方へ水が受動的に移動する現象で、生理食塩水 (~300 mOsm L<sup>−1</sup>) などの等張液では動的平衡になります。細胞壁のない動物細胞は溶血・皺縮し、植物細胞は膨潤・原形質分離を起こし、淡水ゾウリムシは収縮胞で排水します。ジャガイモ切片の質量変化率0%から等張濃度を補間できます。</p>",
        zh: "<p>滲透是水經半透膜向較高滲透濃度被動淨移動，在生理鹽水 (~300 mOsm L<sup>−1</sup>) 等等滲液中達動態平衡。無壁動物細胞會溶血或皺縮，有壁植物細胞則呈膨潤或質壁分離，淡水草履蟲靠伸縮泡泵水。馬鈴薯質量變化曲線於 0% 處可內插組織等滲濃度。</p>"
      },
      widget: "water-potential",
      options: { tab: 0 },
      task: {
        en: "Test Hypotonic, Isotonic (~300 mOsm L<sup>−1</sup> normal saline) and Hypertonic baths on RBCs, plant cells and <em>Paramecium</em>. Then open the Potato Core % Mass plotter and read the 0% mass change intercept across plant tissues.",
        ja: "赤血球・植物細胞・ゾウリムシそれぞれで低張・等張（生理食塩水 ~300 mOsm L<sup>−1</sup>）・高張液を試しましょう。続いてジャガイモ切片の質量変化グラフを開き、0% 交点から各植物組織の等張濃度を読み取ってください。",
        zh: "分別以紅血球、植物細胞及草履蟲測試低滲、等滲（生理鹽水 ~300 mOsm L<sup>−1</sup>）和高滲溶液。然後打開馬鈴薯質量變化圖，讀取不同組織在 0% 質量變化處的等滲截距。"
      }
    },
    {
      title: {
        en: "Water potential (Ψ = Ψₛ + Ψₚ) & xylem tension (AHL)",
        ja: "水ポテンシャル (Ψ = Ψₛ + Ψₚ) と道管張力 (AHL)",
        zh: "水勢 (Ψ = Ψₛ + Ψₚ) 與木質部張力 (AHL)"
      },
      ahl: true,
      refs: ["D2.3.8", "D2.3.9", "D2.3.10", "D2.3.11"],
      intro: {
        en: "<p>Water potential (Ψ, in kPa; pure water = 0 kPa) measures water's potential energy per unit volume, driving passive flow from higher (less negative) to lower (more negative) Ψ. In walled cells, Ψ = Ψ<sub>s</sub> + Ψ<sub>p</sub>: turgor pressure keeps Ψ<sub>p</sub> ≥ 0 until incipient plasmolysis (Ψ<sub>p</sub> = 0), whereas transpiring xylem vessels develop negative Ψ<sub>p</sub> (tension).</p>",
        ja: "<p>水ポテンシャル (Ψ, kPa; 純水 = 0 kPa) は単位体積あたりの水のポテンシャルエネルギーを表し、水は高い（負が小さい）方から低い（より負の）方へ流れます。細胞壁のある細胞では Ψ = Ψ<sub>s</sub> + Ψ<sub>p</sub> となり、膨圧で Ψ<sub>p</sub> ≥ 0（限界原形質分離では Ψ<sub>p</sub> = 0）ですが、蒸散中の道管は負の Ψ<sub>p</sub>（張力）をもちます。</p>",
        zh: "<p>水勢 (Ψ，單位 kPa；純水為 0 kPa) 量度單位體積水的勢能，驅動水由較高（較不負）移向較低（更負）的 Ψ。在有壁植物細胞中，Ψ = Ψ<sub>s</sub> + Ψ<sub>p</sub>，膨壓令 Ψ<sub>p</sub> ≥ 0（起始質壁分離時 Ψ<sub>p</sub> = 0），而蒸騰中的木質部導管則形成負 Ψ<sub>p</sub>（張力）。</p>"
      },
      widget: "water-potential",
      options: { tab: 1 },
      task: {
        en: "Vary bath Ψ<sub>ext</sub> and initial cell Ψ<sub>s</sub> to compare Pure water (turgor equilibrium), Incipient plasmolysis (Ψ<sub>p</sub> = 0) and Full plasmolysis. Then switch to Xylem Tension mode to inspect negative Ψ<sub>p</sub> (−600 kPa) pulling water from soil to air.",
        ja: "外液 Ψ<sub>ext</sub> と細胞 Ψ<sub>s</sub> を変えて、純水での膨潤平衡・限界原形質分離 (Ψ<sub>p</sub> = 0)・完全な原形質分離における初期値と平衡値を比べましょう。次に道管張力モードに切り替え、負の Ψ<sub>p</sub> (−600 kPa) による土壌から大気への水移動を確認してください。",
        zh: "調較外液 Ψ<sub>ext</sub> 與初始細胞 Ψ<sub>s</sub>，比較純水膨潤平衡、起始質壁分離 (Ψ<sub>p</sub> = 0) 與完全質壁分離的初始與平衡數值。再切換至木質部張力模式，觀察負 Ψ<sub>p</sub> (−600 kPa) 如何把水從土壤拉升至大氣。"
      }
    }
  ]
});
