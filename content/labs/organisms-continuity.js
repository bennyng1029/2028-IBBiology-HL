/* Guided lab: Organisms: continuity & control (D3.1 reproduction, D3.2 inheritance, D3.3 homeostasis). Format: see SPEC.md "Labs (v2)". */
IB.registerLab({
  id: "organisms-continuity",
  order: 13,
  theme: "D",
  topics: ["D3.1", "D3.2", "D3.3"],
  title: {
    en: "Organisms: continuity & control lab",
    ja: "生物個体の連続性と調節ラボ",
    zh: "生物體的延續與控制實驗室"
  },
  intro: {
    en: "Seven guided steps exploring human menstrual cycles and IVF, flowering plant reproduction and germination, polyspermy prevention and childbirth, monohybrid/pedigree and linked dihybrid chi-squared crosses, and blood glucose, thermoregulation, kidney osmoregulation and organ blood flow. Subtopics D3.1, D3.2 and D3.3 (SL & AHL).",
    ja: "ヒトの月経周期と体外受精、植物の生殖と種子発芽、多精拒否と分娩、単性雑種・家系図と連鎖・χ²検定、血糖・体温・腎ネフロン浸透圧・器官血流の配分までを7つのステップで探究します。サブトピック D3.1・D3.2・D3.3（SL & AHL）です。",
    zh: "以七個引導步驟探索人類月經週期與體外受精、開花植物生殖與萌發、防多精與分娩、單基因／譜系圖與連鎖雙基因卡方檢驗，以及血糖、體溫、腎元滲透調節與器官血流分配。涵蓋子課題 D3.1、D3.2 及 D3.3（SL 與 AHL）。"
  },
  steps: [
    {
      title: {
        en: "Human menstrual cycle hormones & IVF",
        ja: "ヒトの月経周期ホルモンと体外受精 (IVF)",
        zh: "人類月經週期激素與體外受精 (IVF)"
      },
      ahl: false,
      refs: ["D3.1.5", "D3.1.7"],
      intro: {
        en: "<p>During the 28-day menstrual cycle, pituitary FSH and LH interact with ovarian oestradiol and progesterone via negative feedback to regulate follicle maturation and endometrium thickness, while peak oestradiol triggers positive feedback for the LH surge and ovulation. In vitro fertilisation (IVF) uses down-regulation, synthetic FSH superovulation, egg retrieval, external fertilisation, and hormone support for implantation.</p>",
        ja: "<p>28日間の月経周期では、下垂体の FSH・LH と卵巣のエストラジオール・プロゲステロンが負のフィードバックで卵胞成熟と子宮内膜を調節し、高濃度のエストラジオールが正のフィードバックで LH サージと排卵を引き起こします。体外受精 (IVF) では分泌抑制、FSH 過排卵、採卵、体外受精、ホルモン補充を行います。</p>",
        zh: "<p>在 28 天的月經週期中，垂體 FSH 和 LH 與卵巢雌二醇及孕酮透過負反饋調控卵泡成熟和子宮內膜厚度，而雌二醇峰值則觸發正反饋引致 LH 高峰與排卵。體外受精 (IVF) 運用降調節、合成 FSH 超排卵、取卵、體外受精及激素支持著床。</p>"
      },
      widget: "reproduction-cycles",
      options: { tab: 0 },
      task: {
        en: "Scrub the day slider across Days 9, 14 and 21 to contrast negative feedback (Days 5–11 and 16–25) with the positive-feedback LH surge (Days 12–14). Then switch to IVF protocol mode and identify the specific role of synthetic FSH versus progesterone/oestradiol.",
        ja: "日数スライダーで9日目・14日目・21日目を比較し、負のフィードバック（5〜11日・16〜25日）と正のフィードバックによる LH サージ（12〜14日）の違いを確認しましょう。次に IVF モードへ切り替え、合成 FSH とプロゲステロン・エストラジオールの役割を答えましょう。",
        zh: "把日數滑桿移至第 9、14 及 21 天，比較負反饋（第 5–11 及 16–25 天）與正反饋 LH 高峰（第 12–14 天）的差異。再切換到 IVF 療程模式，說明合成 FSH 與孕酮／雌二醇各自的作用。"
      }
    },
    {
      title: {
        en: "Insect-pollinated flowers & seed germination",
        ja: "虫媒花の構造と種子の発芽条件",
        zh: "蟲媒花結構與種子萌發"
      },
      ahl: false,
      refs: ["D3.1.9", "D3.1.11", "D3.1.12"],
      intro: {
        en: "<p>Insect-pollinated flowers use sepals for bud protection, showy petals to attract pollinators, stamens (anther and filament) to shed pollen, and carpels (stigma, style, ovary, ovules) to receive pollen and house fertilisation. Biochemical S-allele self-incompatibility promotes cross-pollination. Seed germination requires water, oxygen and warmth, plus embryo gibberellin stimulating amylase to hydrolyse starch into maltose and glucose.</p>",
        ja: "<p>虫媒花では、がく片がつぼみを守り、大きな花弁が昆虫を誘引し、雄しべ（葯・花糸）が花粉を出し、雌しべ（柱頭・花柱・子房・胚珠）で受粉・受精が行われます。S対立遺伝子による自家不和合性は他家受粉を促します。発芽には水・酸素・適温と、胚からのジベレリンによるアミラーゼ誘導・デンプン分解が必要です。</p>",
        zh: "<p>蟲媒花利用萼片保護花蕾、鮮豔花瓣吸引傳粉昆蟲、雄蕊（花藥和花絲）釋放花粉，並由雌蕊（柱頭、花柱、子房、胚珠）接收花粉及進行受精；S 等位基因自交不親和則促進異交。種子萌發需要水分、氧氣和適溫，以及胚胎釋出赤黴素刺激澱粉酶將澱粉水解為麥芽糖與葡萄糖。</p>"
      },
      widget: "reproduction-cycles",
      options: { tab: 1 },
      task: {
        en: "Select anther, stigma and ovule on the flower to distinguish pollination from fertilisation, then test self-pollen S<sub>1</sub> against cross-pollen S<sub>3</sub> on an S<sub>1</sub>S<sub>2</sub> carpel. Switch to Seed germination and turn off Gibberellin alone to observe why amylase production and growth stall.",
        ja: "花図で葯・柱頭・胚珠を選択して受粉と受精を区別し、S<sub>1</sub>S<sub>2</sub> 雌しべに対する自家花粉 S<sub>1</sub> と他家花粉 S<sub>3</sub> を試しましょう。次に種子発芽へ切り替え、ジベレリンだけをオフにしてアミラーゼ誘導と発芽が止まる理由を確かめましょう。",
        zh: "在花朵圖上點選花藥、柱頭與胚珠以區分傳粉和受精，並於 S<sub>1</sub>S<sub>2</sub> 雌蕊測試自花花粉 S<sub>1</sub> 與異花花粉 S<sub>3</sub>。切換至種子萌發實驗並單獨關閉赤黴素，觀察為何澱粉酶合成及胚根生長會停頓。"
      }
    },
    {
      title: {
        en: "Polyspermy prevention, hCG tests & childbirth (AHL)",
        ja: "多精拒否・hCG 妊娠検査・分娩の正のフィードバック (AHL)",
        zh: "防多精受精、hCG 驗孕與分娩正反饋 (AHL)"
      },
      ahl: true,
      refs: ["D3.1.15", "D3.1.17", "D3.1.19"],
      intro: {
        en: "<p>When sperm bind the zona pellucida, acrosome enzymes digest a path until the first sperm fuses; cortical granules then harden the zona pellucida to block polyspermy before cleavage forms a blastocyst. Embryonic hCG is detected in urine via dye-labelled and immobilised monoclonal antibodies. At birth, falling progesterone enables cervical stretch and posterior pituitary oxytocin to amplify contractions by positive feedback.</p>",
        ja: "<p>精子が透明帯に結合すると先体反応の酵素が道を開き、最初の精子が融合すると表層反応の顆粒が透明帯を硬化させて多精を防ぎ、その後胚盤胞へ発生します。胚の hCG は標識・固定化モノクローナル抗体で検出されます。分娩ではプロゲステロン低下後に子宮頸部の伸展と下垂体後葉のオキシトシンが正のフィードバックで収縮を増幅します。</p>",
        zh: "<p>精子結合透明帶後，頂體酶消化出通道，首枚精子融合觸發皮層顆粒釋酶硬化透明帶以防多精入卵，隨後卵裂形成囊胚。胚胎分泌的 hCG 可用染料標記與固定化單克隆抗體在尿液中檢出。分娩時孕酮下降，子宮頸牽張與垂體後葉催產素透過正反饋不斷放大子宮收縮。</p>"
      },
      widget: "reproduction-cycles",
      options: { tab: 2 },
      task: {
        en: "Step through all five stages of fertilisation and blastocyst formation, highlighting the role of cortical granules. Next, compare Pregnant (+hCG) and Non-pregnant (−hCG) urine strips to explain why the control line C must always appear, then animate the childbirth oxytocin positive-feedback loop.",
        ja: "受精から胚盤胞までの5段階を順に進めて表層顆粒の働きを確認しましょう。次に妊娠尿 (+hCG) と非妊娠尿 (−hCG) の検査薬を比べて対照線 C が必ず発色する理由を説明し、分娩のオキシトシン正のフィードバックを動かしてみましょう。",
        zh: "逐步運行受精至囊胚形成的五個階段並指出皮層顆粒的作用。接著比較陽性 (+hCG) 與陰性 (−hCG) 驗孕試紙，說明為何控制線 C 必須永遠顯色，最後動態觀察分娩催產素正反饋迴路。"
      }
    },
    {
      title: {
        en: "Monohybrid, multiple-allele & sex-linked crosses",
        ja: "単性雑種・複対立遺伝子・伴性遺伝と家系図",
        zh: "單基因、複等位基因與伴性遺傳雜交"
      },
      ahl: false,
      refs: ["D3.2.7", "D3.2.9", "D3.2.10", "D3.2.12", "D3.2.13"],
      intro: {
        en: "<p>Monohybrid inheritance encompasses autosomal recessive disorders such as phenylketonuria (PKU), multiple-allele ABO blood groups combining dominance over <em>i</em> with codominance of <em>I</em><sup>A</sup> and <em>I</em><sup>B</sup>, incomplete dominance producing pink <em>Mirabilis jalapa</em> heterozygotes, and X-linked recessive haemophilia affecting hemizygous males. Pedigree charts reveal whether disorders are dominant or recessive, and autosomal or X-linked.</p>",
        ja: "<p>一遺伝子の遺伝には、常染色体潜性のフェニルケトン尿症 (PKU)、<em>i</em> への顕性と <em>I</em><sup>A</sup>・<em>I</em><sup>B</sup> 間の共顕性をあわせ持つ ABO 式血液型、中間色のピンクの花をつけるオシロイバナ (<em>Mirabilis jalapa</em>) の不完全顕性、ヘミ接合の男性に多く現れる X 連鎖潜性の血友病が含まれます。家系図から遺伝様式を読み取ります。</p>",
        zh: "<p>單基因遺傳涵蓋常染色體隱性苯丙酮尿症 (PKU)、對 <em>i</em> 完全顯性而 <em>I</em><sup>A</sup> 與 <em>I</em><sup>B</sup> 之間共顯性的 ABO 血型、產生粉紅花雜合子的紫茉莉 (<em>Mirabilis jalapa</em>) 不完全顯性，以及主要影響半合子男性的 X 連鎖隱性血友病。譜系圖可用於推斷遺傳模式。</p>"
      },
      widget: "inheritance-lab",
      options: { tab: 0 },
      task: {
        en: "Test the PKU (Pp × Pp), ABO (I<sup>A</sup>i × I<sup>B</sup>i), Mirabilis (C<sup>R</sup>C<sup>W</sup> × C<sup>R</sup>C<sup>W</sup>) and Haemophilia (X<sup>H</sup>X<sup>h</sup> × X<sup>H</sup>Y) presets to verify phenotype ratios. Then open Pedigree checker and deduce why Sample A cannot be X-linked recessive.",
        ja: "PKU (Pp × Pp)・ABO (I<sup>A</sup>i × I<sup>B</sup>i)・オシロイバナ (C<sup>R</sup>C<sup>W</sup> × C<sup>R</sup>C<sup>W</sup>)・血友病 (X<sup>H</sup>X<sup>h</sup> × X<sup>H</sup>Y) の各プリセットで表現型比を確認しましょう。次に家系図判定で、家系図 A が X 連鎖潜性ではありえない理由を推論しましょう。",
        zh: "依次測試 PKU (Pp × Pp)、ABO (I<sup>A</sup>i × I<sup>B</sup>i)、紫茉莉 (C<sup>R</sup>C<sup>W</sup> × C<sup>R</sup>C<sup>W</sup>) 與血友病 (X<sup>H</sup>X<sup>h</sup> × X<sup>H</sup>Y) 預設並核對子代表現型比例。再切換到譜系圖推論測驗，說明為何譜系圖 A 不可能是 X 連鎖隱性遺傳。"
      }
    },
    {
      title: {
        en: "Dihybrid linkage, recombinants & chi-squared (AHL)",
        ja: "二遺伝子雑種・常染色体連鎖・組換え体と χ² 検定 (AHL)",
        zh: "雙基因連鎖、重組體與卡方檢驗 (AHL)"
      },
      ahl: true,
      refs: ["D3.2.17", "D3.2.19", "D3.2.20", "D3.2.21"],
      intro: {
        en: "<p>Unlinked autosomal genes assort independently in meiosis to yield a 9:3:3:1 F<sub>2</sub> ratio or 1:1:1:1 test-cross ratio (50% recombinants). Genes linked on the same autosome fail to assort independently, producing mostly parental gametes and fewer than 50% recombinants via crossing over. A chi-squared (χ<sup>2</sup>) test with df = 3 and critical value 7.815 (p = 0.05) tests departure from H<sub>0</sub>.</p>",
        ja: "<p>独立な常染色体遺伝子は減数分裂で独立に分配され、F<sub>2</sub> で 9:3:3:1、検定交雑で 1:1:1:1（組換え型 50%）を示します。同じ常染色体上の連鎖遺伝子は独立分配せず、乗換えによる組換え型は 50% 未満となります。自由度 df = 3・臨界値 7.815 (p = 0.05) の χ<sup>2</sup> 検定で H<sub>0</sub> からの逸脱を判定します。</p>",
        zh: "<p>非連鎖常染色體基因在減數分裂中獨立分配，F<sub>2</sub> 呈 9:3:3:1，測交則呈 1:1:1:1（50% 重組體）。位於同一常染色體上的連鎖基因無法獨立分配，經互換產生的重組體低於 50%。以 df = 3、臨界值 7.815 (p = 0.05) 的 χ<sup>2</sup> 檢定驗證是否偏離虛無假說 H<sub>0</sub>。</p>"
      },
      widget: "inheritance-lab",
      options: { tab: 1 },
      task: {
        en: "Compare Unlinked F<sub>2</sub> (9:3:3:1) and Unlinked test cross (1:1:1:1) against Linked test cross (AB/ab × ab/ab). Slowly drag the crossover frequency slider from 10% up to 50% while watching parental vs recombinant counts and note the threshold where χ<sup>2</sup> crosses 7.815.",
        ja: "独立 F<sub>2</sub> (9:3:3:1) と独立検定交雑 (1:1:1:1) を連鎖検定交雑 (AB/ab × ab/ab) と比べましょう。組換え価スライダーを 10% から 50% へ動かしながら親型と組換え型の割合および χ<sup>2</sup> が臨界値 7.815 をまたぐ境界を観察しましょう。",
        zh: "比較獨立 F<sub>2</sub> (9:3:3:1)、獨立測交 (1:1:1:1) 與連鎖測交 (AB/ab × ab/ab)。把重組頻率滑桿由 10% 緩緩拉高至 50%，觀察親本型與重組型數量變化及 χ<sup>2</sup> 跨越臨界值 7.815 的轉折點。"
      }
    },
    {
      title: {
        en: "Blood glucose, diabetes & thermoregulation",
        ja: "血糖値・糖尿病とヒトの体温調節",
        zh: "血糖、糖尿病與人類體溫調節"
      },
      ahl: false,
      refs: ["D3.3.3", "D3.3.4", "D3.3.5", "D3.3.6"],
      intro: {
        en: "<p>Homeostasis relies on negative feedback around a set point. Pancreatic β cells secrete insulin to stimulate glucose uptake and glycogenesis, whereas α cells release glucagon to trigger glycogenolysis; autoimmune β-cell loss causes type 1 diabetes while insulin resistance underlies type 2. Peripheral and hypothalamic thermoreceptors coordinate vasodilation/vasoconstriction, sweating, shivering, brown adipose uncoupled respiration, piloerection, and thyroxin.</p>",
        ja: "<p>恒常性は設定値周りの負のフィードバックで保たれます。膵臓の β 細胞はインスリンを出してグルコース取り込みとグリコーゲン合成を促し、α 細胞はグルカゴンでグリコーゲン分解を促します（1型＝β細胞破壊、2型＝インスリン抵抗性）。体温調節では皮膚と視床下部の受容器が血管収縮・拡張、発汗、ふるえ、褐色脂肪の脱共役呼吸、立毛、チロキシンを統合します。</p>",
        zh: "<p>體內平衡透過圍繞設定點的負反饋維持。胰島 β 細胞分泌胰島素促進葡萄糖攝取及糖原合成，α 細胞分泌胰高血糖素促進糖原分解；β 細胞受損引致 1 型糖尿病，胰島素抗性則導致 2 型。溫度感受器協調血管舒張/收縮、排汗、顫抖、褐色脂肪解偶聯呼吸、豎毛及甲狀腺素。</p>"
      },
      widget: "homeostasis-control",
      options: { tab: 0 },
      task: {
        en: "Trigger a Meal spike in Healthy, Type 1 and Type 2 diabetes and compare how glucose returns toward ~5 mmol dm<sup>−3</sup> versus remaining above the renal threshold. Switch to Thermoregulation and compare skin arterioles, shivering, brown adipose tissue and sweating at 8 °C versus 39 °C.",
        ja: "健常・1型・2型糖尿病で「食後の上昇」を比べ、約 5 mmol dm<sup>−3</sup> に戻るか尿糖閾値を超えるかを観察しましょう。次に体温調節へ切り替え、8 °C と 39 °C における皮膚細動脈・ふるえ・褐色脂肪・発汗の反応を比較しましょう。",
        zh: "在健康、I 型與 I1 型糖尿病中觸發「進食升高」，比較血糖能否回落至約 5 mmol dm<sup>−3</sup> 抑或維持在尿糖閾值以上。切換至體溫調節模式，比較 8 °C 與 39 °C 下皮膚小動脈、顫抖、褐色脂肪與排汗反應。"
      }
    },
    {
      title: {
        en: "Nephron osmoregulation, ADH & organ blood supply (AHL)",
        ja: "ネフロンの浸透圧調節・ADH と器官別血流配分 (AHL)",
        zh: "腎元滲透調節、ADH 與器官血流分配 (AHL)"
      },
      ahl: true,
      refs: ["D3.3.8", "D3.3.9", "D3.3.10", "D3.3.11"],
      intro: {
        en: "<p>In the kidney nephron, ultrafiltration at the glomerulus retains blood cells and plasma proteins while the PCT selectively reabsorbs 100% of glucose and amino acids. The loop of Henle builds a 300 to 1200 mOsm L<sup>−1</sup> medullary solute gradient, enabling ADH-regulated aquaporins in the collecting duct to concentrate urine. Across rest, sleep and exercise, arterioles redistribute blood while keeping brain perfusion constant.</p>",
        ja: "<p>腎ネフロンでは糸球体で限外ろ過（血球・血漿タンパク質は保持）が起き、近位尿細管でグルコースとアミノ酸が 100% 再吸収されます。ヘンレループが髄質に 300→1200 mOsm L<sup>−1</sup> の勾配をつくり、集合管で ADH がアクアポリンを増減させて尿を濃縮・希釈します。また活動状態が変わっても脳への絶対血流量は一定に保たれます。</p>",
        zh: "<p>在腎元中，腎小球超濾保留血細胞與血漿蛋白，近曲小管選擇性重吸收 100% 葡萄糖與氨基酸。亨利氏套建立 300 至 1200 mOsm L<sup>−1</sup> 髓質滲透壓梯度，配合集尿管受 ADH 調控的水通道蛋白調節尿液濃淡。由睡眠、靜止到劇烈運動，小動脈重新分配各器官血流，但腦部灌流量保持恆定。</p>"
      },
      widget: "homeostasis-control",
      options: { tab: 1 },
      task: {
        en: "Slide hydration from Dehydrated to Overhydrated while clicking the Loop of Henle and Collecting duct to trace aquaporin density and urine osmolarity. Switch to Organ blood flow and toggle both mL min<sup>−1</sup> and % share between Sleep and Vigorous activity to verify constant brain perfusion.",
        ja: "水分スライダーを脱水から過剰摂取へ動かし、ヘンレループと集合管をクリックしてアクアポリン数と尿浸透圧の変化を確認しましょう。次に器官の血流配分へ切り替え、睡眠と激しい運動の間で mL min<sup>−1</sup> と % を切り替えて脳血流が一定である理由を確かめましょう。",
        zh: "把水合狀態滑桿由脫水推至水分過多，同時點選亨利氏套與集尿管觀察水通道蛋白數量與尿液滲透壓變化。切換至器官血流量模式，在睡眠與劇烈運動之間對比 mL min<sup>−1</sup> 與百分比，驗證腦部血流量如何保持恆定。"
      }
    }
  ]
});
