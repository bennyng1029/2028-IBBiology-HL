/* Guided lab: Signalling & immunity (C2.1 chemical signalling, C2.2 neural signalling, C3.1 body integration, C3.2 defence against disease). */
IB.registerLab({
  id: "signalling",
  order: 9,
  theme: "C",
  topics: ["C2.1", "C2.2", "C3.1", "C3.2"],
  title: {
    en: "Signalling & immunity lab",
    ja: "シグナル伝達と免疫ラボ",
    zh: "訊號傳遞與免疫實驗室"
  },
  intro: {
    en: "Nine guided steps linking bacterial quorum sensing, animal signal transduction, action potentials, synapses, nervous and endocrine integration, seedling phototropism, adaptive immunity and herd protection. Subtopics C2.1, C2.2, C3.1 and C3.2.",
    ja: "細菌のクオラムセンシングから動物の細胞内シグナル伝達、活動電位、シナプス、神経・内分泌の統合、植物の光屈性、獲得免疫、集団免疫までを9つのステップで探究します。サブトピックC2.1、C2.2、C3.1、C3.2です。",
    zh: "以九個引導步驟貫通細菌群體感應、動物訊號傳遞、動作電位、突觸、神經與內分泌整合、幼苗正向光性、適應性免疫及群體免疫。涵蓋子課題 C2.1、C2.2、C3.1 和 C3.2。"
  },
  steps: [
    {
      title: {
        en: "Bacterial quorum sensing (AHL)",
        ja: "細菌のクオラムセンシング (AHL)",
        zh: "細菌群體感應 (AHL)"
      },
      ahl: true,
      refs: ["C2.1.2"],
      intro: {
        en: "<p>Marine <em>Vibrio fischeri</em> bacteria live inside the light organ of bobtail squid and secrete autoinducer molecules. At low population density the signal diffuses away, but at high density autoinducer accumulates inside cells above threshold, binding receptors to switch on bioluminescence genes.</p>",
        ja: "<p>海洋性細菌<em>Vibrio fischeri</em>はミミイカ類の発光器に生息し、オートインデューサーを分泌します。低密度では分子が外へ拡散しますが、高密度になると細胞内に蓄積して閾値を超え、受容体に結合して生物発光遺伝子をオンにします。</p>",
        zh: "<p>海洋細菌費氏弧菌（<em>Vibrio fischeri</em>）居於耳烏賊發光器內並分泌自體誘導物。種群密度低時訊號向外擴散；當密度升至高水平，自體誘導物在胞內累積並超越閾值，結合受體啟動生物發光基因。</p>"
      },
      widget: "chemical-signalling",
      options: { tab: 0 },
      task: {
        en: "Drag the bacterial density slider from low to high inside the squid light organ. Describe why glowing at low density would waste ATP without benefiting the symbiosis, and identify the feedback role of autoinducer above threshold.",
        ja: "発光器内の細菌密度スライダーを低から高へ動かし、低密度のときに発光しない（ATPを無駄にしない）理由と、閾値を超えたあとの正のフィードバックの働きを説明しましょう。",
        zh: "把發光器內的細菌密度滑桿由低推高，解釋為何低密度時發光只會浪費 ATP，並指出超過閾值後的正反饋機制。"
      }
    },
    {
      title: {
        en: "Transmembrane & intracellular pathways (AHL)",
        ja: "細胞膜受容体と細胞内受容体の伝達経路 (AHL)",
        zh: "跨膜受體與胞內受體訊號路徑 (AHL)"
      },
      ahl: true,
      refs: ["C2.1.6", "C2.1.8", "C2.1.10", "C2.1.11", "C2.1.13"],
      intro: {
        en: "<p>Hydrophilic ligands (acetylcholine, epinephrine, insulin) cannot cross the phospholipid bilayer and bind transmembrane receptors on the surface, activating ion channels, G proteins with cyclic AMP (cAMP) or receptor tyrosine kinases. Hydrophobic steroid hormones (oestradiol, progesterone) diffuse across the membrane to bind intracellular receptors that alter transcription.</p>",
        ja: "<p>親水性リガンド（アセチルコリン、アドレナリン、インスリン）はリン脂質二重層を通れず膜表面の受容体に結合し、イオンチャネル、cAMPを介するGタンパク質共役受容体、または受容体型チロシンキナーゼを活性化します。疎水性のステロイドホルモン（エストラジオール、プロゲステロン）は膜を通過して細胞内受容体に結合し、遺伝子転写を調節します。</p>",
        zh: "<p>親水配體（乙醯膽鹼、腎上腺素、胰島素）不能穿過磷脂雙層，須結合跨膜受體以激活離子通道、G 蛋白偶聯 cAMP 路徑或受體酪氨酸激酶。疏水類固醇激素（雌二醇、孕酮）則直接穿過細胞膜，與胞內受體結合並調節基因轉錄。</p>"
      },
      widget: "chemical-signalling",
      options: { tab: 1 },
      task: {
        en: "Step through all four pathways. Contrast epinephrine (GPCR and cAMP second messenger) with oestradiol/progesterone (intracellular receptor) in terms of solubility, receptor location and speed of response.",
        ja: "4つの伝達経路をすべてステップ実行し、アドレナリン（GPCRと二次メッセンジャーcAMP）とエストラジオール／プロゲステロン（細胞内受容体）を、溶解性・受容体の場所・応答の速さの点で比較しましょう。",
        zh: "逐步運行全部四條路徑，並從溶解度、受體位置和反應速度三方面，對比腎上腺素（GPCR 及第二信使 cAMP）與雌二醇／孕酮（胞內受體）。"
      }
    },
    {
      title: {
        en: "Resting potential, action potential & myelination (SL & HL)",
        ja: "静止電位・活動電位と髄鞘化 (SL & HL)",
        zh: "靜息電位、動作電位與有髓鞘傳導 (SL & HL)"
      },
      ahl: false,
      refs: ["C2.2.2", "C2.2.3", "C2.2.4", "C2.2.8", "C2.2.10"],
      intro: {
        en: "<p>The ATP-driven Na<sup>+</sup>/K<sup>+</sup> pump maintains ion gradients across the axon membrane (3 Na<sup>+</sup> out, 2 K<sup>+</sup> in) to hold a resting potential near −70 mV. Once depolarisation crosses threshold (−55 mV), voltage-gated Na<sup>+</sup> channels spike the potential to +30 mV before K<sup>+</sup> efflux restores resting charge, propagating along the axon.</p>",
        ja: "<p>ATPを使うNa<sup>+</sup>/K<sup>+</sup>ポンプが軸索膜の内外に濃度勾配（Na<sup>+</sup>を3個出し、K<sup>+</sup>を2個入れる）を維持し、約−70 mVの静止電位を保ちます。脱分極が閾値（−55 mV）に達すると電位依存性Na<sup>+</sup>チャネルが開いて+30 mVへ跳ね上がり、続いてK<sup>+</sup>流出で再分極して伝導が伝わります。</p>",
        zh: "<p>耗能的 Na<sup>+</sup>/K<sup>+</sup> 泵（泵出 3 個 Na<sup>+</sup>、泵入 2 個 K<sup>+</sup>）維持約 −70 mV 的靜息電位。當去極化跨越閾電位（−55 mV），電壓門控 Na<sup>+</sup> 通道開啟令電位升至 +30 mV，其後 K<sup>+</sup> 外流恢復靜息電位，使神經衝動沿軸突傳導。</p>"
      },
      widget: "action-potential",
      options: { tab: 0 },
      task: {
        en: "Switch Myelination ON to see why mammalian myelinated fibres conduct faster than unmyelinated squid giant axons (SL). Then (HL extension) test a sub-threshold stimulus vs threshold to trigger a +30 mV action potential and scrub the oscilloscope trace.",
        ja: "「有髄」をオンにし、無髄のイカ巨大軸索よりも哺乳類の有髄神経のほうが速く伝導できる理由を説明しましょう（SL）。続いて（HL発展）閾値未満の刺激と閾値を超える刺激を比べ、オシロスコープ波形を時間スライダーで確認しましょう。",
        zh: "開啟有髓鞘選項，說明為何哺乳類較細的有髓鞘纖維傳導速度快過烏賊無髓鞘巨型軸突（SL）。再（HL 延伸）比較低於閾值與高於閾值的刺激以觸發 +30 mV 動作電位，並拖動時間軸觀察示波器波形。"
      }
    },
    {
      title: {
        en: "Synapses (SL), summation & exogenous chemicals (HL)",
        ja: "シナプス伝達 (SL)・加重と外因性化学物質 (HL)",
        zh: "突觸傳遞 (SL)、總和作用與外源化學物 (HL)"
      },
      ahl: false,
      refs: ["C2.2.5", "C2.2.6", "C2.2.7", "C2.2.12", "C2.2.13", "C2.2.14"],
      intro: {
        en: "<p>At a chemical synapse, Ca<sup>2+</sup> entry triggers exocytosis of neurotransmitter vesicles. Acetylcholine opens postsynaptic Na<sup>+</sup> channels to create an excitatory potential (EPSP) before acetylcholinesterase breaks it down. At HL, inhibitory inputs, summation, and drugs/insecticides disrupting binding or reuptake are explored.</p>",
        ja: "<p>化学シナプスではCa<sup>2+</sup>流入をきっかけに小胞のエキソサイトーシスが起こり、アセチルコリンがシナプス後膜のNa<sup>+</sup>チャネルを開いて興奮性シナプス後電位（EPSP）を生み、その後アセチルコリンエステラーゼで分解されます。HLでは抑制性入力・加重・薬物や殺虫剤による結合や再取り込みの阻害を学びます。</p>",
        zh: "<p>在化學突觸中，Ca<sup>2+</sup> 內流觸發突觸囊泡胞吐，乙醯膽鹼開啟突觸後膜 Na<sup>+</sup> 通道產生興奮性突觸後電位（EPSP），隨後被乙醯膽鹼酯酶分解。HL 部分則探討抑制性輸入、總和作用，以及藥物與殺蟲劑如何干擾受體結合或再攝取。</p>"
      },
      widget: "action-potential",
      options: { tab: 1 },
      task: {
        en: "Run normal acetylcholine transmission (SL). Then (HL) test Summation by switching inhibitory input ON alongside two excitatory inputs, and compare neonicotinoids (irreversible receptor block) with cocaine (blocked dopamine reuptake).",
        ja: "通常のアセチルコリン伝達を実行しましょう（SL）。続いて（HL）「加重」モードで2つの興奮性入力と1つの抑制性入力を組み合わせ、最後にネオニコチノイド（受容体への不可逆結合）とコカイン（ドーパミン再取り込み阻害）の違いを比べましょう。",
        zh: "先運行正常乙醯膽鹼傳遞（SL）。再於（HL）「總和」模式測試兩個興奮性輸入加一個抑制性輸入如何決定是否跨過閾值，最後比較新煙鹼類殺蟲劑與可卡因的作用機制。"
      }
    },
    {
      title: {
        en: "The pain reflex arc",
        ja: "痛覚反射弧と脊髄での統合",
        zh: "痛覺反射弧與脊髓整合"
      },
      ahl: false,
      refs: ["C3.1.9"],
      intro: {
        en: "<p>Unconscious reflex arcs protect tissues by completing the loop inside the spinal cord before conscious sensation reaches the cerebral hemispheres. A skin pain receptor sends impulses along a sensory neuron via the dorsal root to a spinal interneuron, which stimulates a motor neuron to contract the skeletal muscle effector.</p>",
        ja: "<p>無意識の反射弧は、大脳半球に痛みが意識されるより早く脊髄内で回路を完結させて身体を守ります。皮膚の痛覚受容器からの興奮は感覚ニューロン（後根）を通って脊髄の介在ニューロンへ入り、運動ニューロンを経て骨格筋（効果器）を収縮させます。</p>",
        zh: "<p>無意識的反射弧於脊髓內完成迴路，在痛覺傳抵大腦半球引起意識前迅速保護組織。皮膚痛覺受體經感覺神經元（背根）傳入脊髓中間神經元，再經運動神經元觸發骨骼肌效應器收縮。</p>"
      },
      widget: "body-integration",
      options: { tab: 0 },
      task: {
        en: "Trigger the painful stimulus and step through the impulse path. List the exact three neuron types in sequence and explain why withdrawal happens before conscious pain awareness.",
        ja: "痛み刺激を与え、信号経路を順番にたどりましょう。関わる3種類のニューロンを順に挙げ、意識で痛みを感じるより先に手が引っ込む理由を説明してください。",
        zh: "觸發痛覺刺激並逐步追蹤衝動路徑。按順序列出涉及的三類神經元，並解釋為何縮手反應快於大腦察覺疼痛。"
      }
    },
    {
      title: {
        en: "Feedback control of heart rate & breathing",
        ja: "心拍数と換気率のフィードバック調節",
        zh: "心率與通氣率的反饋控制"
      },
      ahl: false,
      refs: ["C3.1.14", "C3.1.15"],
      intro: {
        en: "<p>Vigorous respiration raises blood CO<sub>2</sub> and lowers blood pH, while arterial pressure fluctuates with posture and exercise. Chemoreceptors and baroreceptors in the aorta and carotid arteries signal the medulla oblongata, which adjusts heart rate (accelerator vs vagus nerves to the SA node) and ventilation depth and rate.</p>",
        ja: "<p>激しい運動で細胞呼吸が盛んになると血中CO<sub>2</sub>が増えpHが下がり、血圧も変化します。大動脈や頸動脈の化学受容器・圧受容器が延髄へ入力を送り、延髄は心臓促進神経・迷走神経を介して洞房結節の心拍数を変え、呼吸筋を動かす換気率も調節します。</p>",
        zh: "<p>劇烈運動時細胞呼吸加快，令血液 CO<sub>2</sub> 上升、pH 下降。主動脈與頸動脈內的化學感受器和壓力感受器向延髓傳送輸入訊號，從而經交感加速神經或迷走神經調節竇房結心率，同時調整橫膈膜與肋間肌的通氣速率與深度。</p>"
      },
      widget: "body-integration",
      options: { tab: 1 },
      task: {
        en: "Move activity intensity from Rest to Sprint and observe blood pH, baroreceptor/chemoreceptor firing, sympathetic vs vagus balance, heart rate and ventilation rate. Explain why breathing stays elevated briefly after exercise stops.",
        ja: "運動強度を「安静」から「全力疾走」へ上げ、血中pH・受容器の発火・交感神経と迷走神経のバランス・心拍数・換気率の変化を観察しましょう。運動直後も呼吸がすぐ元に戻らない理由を説明してください。",
        zh: "把活動強度由「靜息」推高至「衝刺」，觀察血液 pH、感受器脈衝頻率、交感與迷走神經平衡、心率與通氣率的變化，並解釋為何停下運動後呼吸仍會暫時維持急速。"
      }
    },
    {
      title: {
        en: "Phototropism, PIN carriers & auxin elongation (AHL)",
        ja: "正の光屈性・PIN輸送体・オーキシンによる伸長 (AHL)",
        zh: "正向光性、PIN 載體與生長素伸長 (AHL)"
      },
      ahl: true,
      refs: ["C3.1.17", "C3.1.18", "C3.1.20", "C3.1.21"],
      intro: {
        en: "<p>Shoot tips detect unilateral light and reposition polar PIN auxin efflux carriers toward the shaded side, accumulating auxin along shaded cells. Auxin stimulates proton pumps to acidify the cell wall apoplast, loosening cellulose cross-links so turgor pressure elongates the shaded flank faster and bends the stem toward light.</p>",
        ja: "<p>茎頂が片側からの光を感知すると、極性をもつPINオーキシン排出輸送体が日陰側の膜へ配置され、日陰側にオーキシンが集中します。オーキシンはプロトンポンプを活性化して細胞壁を酸性化し、セルロース間の結合を緩めて膨圧による日陰側の細胞伸長を促し、茎を光の方向へ曲げます。</p>",
        zh: "<p>幼苗莖尖感受單側光照後，把極性的 PIN 生長素外排載體重新分佈至背光側細胞膜，使生長素於背光側積聚。生長素促進質子泵把 H<sup>+</sup> 泵入細胞壁並使其酸化，鬆開纖維素交聯，令背光側細胞在膨壓下伸長得更快，引致莖向光彎曲。</p>"
      },
      widget: "body-integration",
      options: { tab: 2 },
      task: {
        en: "Compare Light Left with Light Overhead, Tip Covered and Mica Barrier on Shaded Side while watching the curvature angle protractor and H<sup>+</sup> wall pH readout. Explain why the shoot bends even though cell division rate barely changes.",
        ja: "「左から光」「真上から光」「先端を覆う」「日陰側に雲母板」を切り替えて、屈曲角度と細胞壁H<sup>+</sup>・pHの変化を比べましょう。細胞分裂ではなく何が屈曲を引き起こすのか説明してください。",
        zh: "比較「左側光照」、「正上方光照」、「遮蓋莖尖」和「背光側插入雲母片」實驗，同時觀察彎曲角度量角器及細胞壁 pH 讀數。解釋為何主要驅動彎曲的不是細胞分裂速率。"
      }
    },
    {
      title: {
        en: "Adaptive immunity, memory & ABO blood antigens",
        ja: "獲得免疫・記憶細胞とABO式血液型抗原",
        zh: "適應性免疫、記憶細胞與 ABO 血型抗原"
      },
      ahl: false,
      refs: ["C3.2.7", "C3.2.8", "C3.2.9", "C3.2.10"],
      intro: {
        en: "<p>Phagocytes display non-self antigens to activate matching helper T-lymphocytes, which in turn activate specific B-lymphocytes to divide into clones of antibody-secreting plasma cells and memory cells. Red blood cells carry glycoprotein antigens (ABO system) that must match recipient plasma antibodies to avoid dangerous agglutination and haemolysis.</p>",
        ja: "<p>食細胞が非自己抗原を提示して適合するヘルパーTリンパ球を活性化すると、対応するBリンパ球がクローン増殖して抗体を分泌する形質細胞と記憶細胞へと分化します。また、赤血球表面の糖タンパク質抗原（ABO式血液型）は輸血時に受血者の抗体と反応しないことが不可欠で、不適合だと凝集と溶血が起こります。</p>",
        zh: "<p>吞噬細胞呈遞非自身抗原以激活配對的輔助 T 淋巴細胞，後者再激活特定 B 淋巴細胞進行克隆選擇，分化為分泌抗體的漿細胞及記憶細胞。紅細胞表面帶有 ABO 糖蛋白抗原，輸血時若與受血者血漿抗體不配，便會造成凝集與溶血。</p>"
      },
      widget: "immune-response",
      options: { tab: 0 },
      task: {
        en: "Step through the primary and secondary antibody curves and explain why memory cells make the secondary peak both faster and steeper. Then test mismatched donor/recipient blood types (such as Type A donor to Type O recipient) in the ABO checker.",
        ja: "一次応答と二次応答の抗体濃度曲線をステップ実行し、記憶細胞によって二次応答が速く大きくなる理由を説明しましょう。続いてABOチェッカーで不適合な組み合わせ（例：A型からO型への輸血）を試して凝集のしくみを確かめましょう。",
        zh: "逐步觀察初次與二次免疫抗體濃度曲線，解釋為何記憶細胞令二次反應更快且峰值更高。再用 ABO 血型檢測器測試不配對組合（例如 A 型捐血給 O 型受血者），說明凝集反應的原因。"
      }
    },
    {
      title: {
        en: "Vaccination & herd immunity",
        ja: "ワクチン接種と集団免疫",
        zh: "疫苗接種與群體免疫"
      },
      ahl: false,
      refs: ["C3.2.16", "C3.2.17"],
      intro: {
        en: "<p>Vaccines introduce harmless antigens or mRNA to stimulate memory-cell formation without causing severe disease. When a high enough proportion of a population is immune, pathogens run out of susceptible hosts and transmission chains break — indirectly shielding vulnerable unvaccinated individuals through herd immunity.</p>",
        ja: "<p>ワクチンは無害化した抗原やmRNAを導入し、重症化させずに記憶細胞をつくらせます。集団内で免疫をもつ割合が十分に高くなると、感染連鎖が途切れて病原体が広がれなくなり、接種できない人々も間接的に守られます（集団免疫）。</p>",
        zh: "<p>疫苗引入無害抗原或 mRNA，在不引起嚴重疾病下建立記憶細胞。當社區中具有免疫力的比例夠高，病原體便找不到足夠易感宿主，傳播鏈中斷，透過群體免疫間接保護未接種的脆弱群體。</p>"
      },
      widget: "immune-response",
      options: { tab: 1 },
      task: {
        en: "Run outbreaks at 20%, 60% and 90% vaccination rates for moderate and high R<sub>0</sub>. Observe how higher transmissibility demands a higher vaccination percentage to achieve herd immunity.",
        ja: "基本再生産数R<sub>0</sub>が中程度の場合と高い場合の両方で、ワクチン接種率20%・60%・90%の流行シミュレーションを実行しましょう。感染力が高い病原体ほど集団免疫に必要な接種率が高くなる理由を説明してください。",
        zh: "在中等及高 R<sub>0</sub> 兩種情境下，分別測試 20%、60% 和 90% 疫苗接種率的疫情模擬。解釋為何傳染性愈高的病原體，所需群體免疫接種門檻愈高。"
      }
    }
  ]
});
