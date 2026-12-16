/* Guided lab: Evolution, stability & climate (D4.1 natural selection, D4.2 stability and change, D4.3 climate change). Format: see SPEC.md "Labs (v2)". */
IB.registerLab({
  id: "evolution-climate",
  order: 14,
  theme: "D",
  topics: ["D4.1", "D4.2", "D4.3"],
  title: {
    en: "Evolution, stability & climate lab",
    ja: "進化・生態系の安定性・気候変動ラボ",
    zh: "演化、生態穩定性與氣候變化實驗室"
  },
  intro: {
    en: "Six guided steps through natural and sexual selection, Hardy–Weinberg equilibrium, ecosystem tipping points, eutrophication, biomagnification, primary succession and climate change impacts. Steps marked AHL are for HL students only. Subtopics D4.1, D4.2 and D4.3.",
    ja: "自然選択と性選択、ハーディ＝ワインベルグ平衡、生態系の転換点、富栄養化、生物濃縮、一次遷移、気候変動の影響を6つのステップで学びます。AHLと表示されたステップはHL学習者向けです。サブトピックD4.1、D4.2、D4.3です。",
    zh: "以六個引導步驟探索自然選擇與性選擇、哈代—溫伯格平衡、生態臨界點、富營養化、生物放大、初生演替及氣候變化影響。標示 AHL 的步驟只適用於 HL 學生。涵蓋子課題 D4.1、D4.2 和 D4.3。"
  },
  steps: [
    {
      title: {
        en: "Endler's guppies: sexual vs predator selection",
        ja: "エンドラーのグッピー：性選択と捕食圧の自然選択",
        zh: "恩德勒孔雀魚：性選擇與捕食自然選擇"
      },
      ahl: false,
      refs: ["D4.1.4", "D4.1.7", "D4.1.8"],
      intro: {
        en: "<p>Both abiotic factors and biotic pressures such as predation and mate choice drive natural selection on heritable traits. In John Endler's mesocosm ponds, female preference for bright male spots (sexual selection) competed directly against visual predation by pike-cichlids (favouring dull camouflage) over successive generations.</p>",
        ja: "<p>非生物的要因や捕食・配偶者選択などの生物的圧力は、遺伝する形質に自然選択を働かせます。ジョン・エンドラーのメソコズム池実験では、派手な斑点への雌の選好（性選択）と、目立つ雄を狙うパイクシクリッドによる視覚捕食（地味な保護色が有利）が世代を超えてせめぎ合いました。</p>",
        zh: "<p>非生物因素及捕食、配偶選擇等生物壓力都會對可遺傳性狀施展自然選擇。在約翰·恩德勒的中宇宙實驗池中，雌魚對鮮豔雄魚斑點的偏好（性選擇）與梭鱸慈鯛針對顯眼雄魚的視覺捕食（有利暗淡保護色）跨世代相互抗衡。</p>"
      },
      widget: "natural-selection",
      options: { tab: 0 },
      task: {
        en: "Run 15 generations under No predator, Weak killifish and Dangerous pike-cichlid. Compare the final mean spot counts and explain why weak killifish ponds still evolve bright males.",
        ja: "「捕食者なし」「弱いキリフィッシュ」「強いパイクシクリッド」の3条件で15世代進め、最終的な平均斑点数を比較しましょう。弱いキリフィッシュの池でも派手な雄が増える理由を説明してください。",
        zh: "分別在「無捕食者」、「弱捕食者：鱂魚」及「強捕食者：梭鱸慈鯛」條件下推進 15 代，比較最終平均斑點數，並解釋為何鱂魚池仍演化出鮮豔雄魚。"
      }
    },
    {
      title: {
        en: "Selection modes & Hardy–Weinberg equilibrium (AHL)",
        ja: "自然選択の様式とハーディ＝ワインベルグ平衡 (AHL)",
        zh: "選擇模式與哈代—溫伯格平衡 (AHL)"
      },
      ahl: true,
      refs: ["D4.1.12", "D4.1.13", "D4.1.14"],
      intro: {
        en: "<p>Natural selection acts as directional, stabilising or disruptive selection depending on which phenotypes enjoy highest fitness. Under the Hardy–Weinberg null model (p + q = 1 and p<sup>2</sup> + 2pq + q<sup>2</sup> = 1), allele frequencies stay constant only when all five equilibrium conditions hold.</p>",
        ja: "<p>自然選択は、最も適応度の高い表現型によって方向性選択・安定化選択・分断選択に分かれます。ハーディ＝ワインベルグの帰無モデル (p + q = 1, p<sup>2</sup> + 2pq + q<sup>2</sup> = 1) では、5つの平衡条件がすべて満たされるときのみ対立遺伝子頻度が一定に保たれます。</p>",
        zh: "<p>視乎哪類表現型適應度最高，自然選擇表現為定向、穩定或分歧選擇。在哈代—溫伯格零模型（p + q = 1 及 p<sup>2</sup> + 2pq + q<sup>2</sup> = 1）下，唯有五項平衡條件全部成立時，等位基因頻率才跨世代不變。</p>"
      },
      widget: "natural-selection",
      options: { tab: 1 },
      task: {
        en: "Compare directional, stabilising and disruptive curves with their IB examples. Then switch to Hardy–Weinberg, set p = 0.70, record 2pq, and test how violating non-random mating differs from violating selection.",
        ja: "方向性・安定化・分断選択の曲線とIBの例を確認しましょう。続いてハーディ＝ワインベルグに切り替え、p = 0.70 のときの 2pq を記録し、非無作為交配と自然選択の違反で結果がどう違うか比べましょう。",
        zh: "比較定向、穩定與分歧選擇曲線及其 IB 例子。然後切換至哈代—溫伯格平衡，設定 p = 0.70 記下 2pq，並測試違反「隨機交配」與違反「無自然選擇」的差異。"
      }
    },
    {
      title: {
        en: "Tipping points, eutrophication, biomagnification & MSY",
        ja: "転換点・富栄養化・生物濃縮・最大持続収量",
        zh: "臨界點、富營養化、生物放大與最大可持續產量"
      },
      ahl: false,
      refs: ["D4.2.3", "D4.2.6", "D4.2.8", "D4.2.9"],
      intro: {
        en: "<p>Ecosystem stability requires continuous energy, nutrient recycling and high biodiversity. Human pressures threaten stability: Amazon deforestation can cross an irreversible rainfall tipping point, fertiliser leaching triggers eutrophication and surging BOD, persistent DDT/mercury biomagnify up food chains, and harvesting past maximum sustainable yield (~½K) collapses populations.</p>",
        ja: "<p>生態系の安定にはエネルギー供給・栄養塩循環・高い生物多様性が必要です。森林伐採はアマゾンの降雨の不可逆な転換点を超え、肥料流出は富栄養化と BOD 急増を招き、DDT や水銀は生物濃縮し、½K 付近の最大持続収量 (MSY) を超える採取は資源を崩壊させます。</p>",
        zh: "<p>生態系統穩定依賴持續能量供應、養分循環及高生物多樣性。人類干擾會威脅穩定：亞馬遜砍伐可跨過不可逆降雨臨界點；化肥淋溶引發富營養化與 BOD 飆升；DDT 與汞沿食物鏈生物放大；超出 ½K 最大可持續產量 (MSY) 的採收會導致種群崩潰。</p>"
      },
      widget: "ecosystem-stability",
      options: { tab: 0 },
      task: {
        en: "Push Amazon deforestation past 25%, raise fertiliser runoff until dissolved O<sub>2</sub> falls into hypoxia, and compare biomagnification of DDT against an MSY harvest exceeding 100%.",
        ja: "アマゾン伐採率を 25% 超へ動かし、続いて肥料流出を増やして溶存酸素が貧酸素領域へ落ちる過程を確認しましょう。さらに DDT の生物濃縮と MSY 100% 超の乱獲を比較しましょう。",
        zh: "把亞馬遜砍伐率推高至 25% 以上，再提高化肥徑流觀察溶氧跌入缺氧死區；然後切換比較 DDT 生物放大與超過 100% MSY 過度採收的後果。"
      }
    },
    {
      title: {
        en: "Primary succession & arrested plagioclimax (AHL)",
        ja: "一次遷移と人為的に停止した偏向極相 (AHL)",
        zh: "初生演替與演替受阻（偏途頂級）(AHL)"
      },
      ahl: true,
      refs: ["D4.2.12", "D4.2.13", "D4.2.15"],
      intro: {
        en: "<p>During primary succession from bare rock to climax forest, reciprocal biotic–abiotic interactions build soil and progressively increase plant size, primary production, species diversity, food-web complexity and nutrient cycling. Persistent human interventions such as livestock grazing or wetland drainage arrest succession into a plagioclimax.</p>",
        ja: "<p>裸岩から極相林へ至る一次遷移では、生物と非生物環境の相互作用で土壌が形成され、植物サイズ・一次生産・種多様性・食物網の複雑さ・栄養塩循環がすべて増大します。家畜の放牧や湿地排水は遷移を途中で止め、偏向極相 (plagioclimax) を作ります。</p>",
        zh: "<p>在由裸岩演替至頂級群落（頂級森林）的初生演替過程中，生物與非生物相互作用累積土壤，使植物體型、初級生產量、物種多樣性、食物網複雜度與養分循環持續上升。牲畜放牧或濕地排水等持續干擾會阻斷演替，形成偏途頂級。</p>"
      },
      widget: "ecosystem-stability",
      options: { tab: 1 },
      task: {
        en: "Play the natural primary succession timeline from 0 to 250 years and observe all five rising trend curves. Then enable Livestock grazing and Wetland drainage to see how succession stalls at a plagioclimax.",
        ja: "自然遷移のタイムラインを0年から250年まで再生し、5つの指標がすべて上昇することを確かめましょう。次に「家畜の放牧」と「湿地の排水」を選び、偏向極相で遷移が止まる様子を確認しましょう。",
        zh: "播放 0 至 250 年的自然初生演替時間線，觀察五項指標如何齊升。再分別啟用「牲畜放牧」和「濕地排水」，觀察演替如何停滯於偏途頂級。"
      }
    },
    {
      title: {
        en: "Warming feedbacks, polar ice & coral reef collapse",
        ja: "温暖化の正のフィードバック・極氷・サンゴ礁崩壊",
        zh: "暖化正反饋、極冰消退與珊瑚礁崩潰"
      },
      ahl: false,
      refs: ["D4.3.2", "D4.3.3", "D4.3.4", "D4.3.6", "D4.3.7"],
      intro: {
        en: "<p>Five positive feedback loops amplify global warming and can flip boreal forests from carbon sinks into carbon sources. Polar warming melts Arctic sea ice (stranding walruses) and Antarctic landfast ice (harming emperor penguins), pushes tropical montane species upslope, and drives coral bleaching plus ocean acidification.</p>",
        ja: "<p>5つの正のフィードバックが温暖化を増幅し、北方林を炭素吸収源から放出源へ逆転させ得ます。極地の氷減少はセイウチの海氷やコウテイペンギンの定着氷を奪い、熱帯高山種を山頂へ追い詰め、海水温上昇と海洋酸性化がサンゴ礁の白化と骨格崩壊を招きます。</p>",
        zh: "<p>五項正反饋循環放大全球暖化，更可令北方針葉林由碳匯翻轉為碳源。極地升溫融化北極海冰（影響海象）與南極陸連冰（威脅皇帝企鵝），逼使熱帶山地物種向上遷移，並透過海水暖化與酸化引致珊瑚白化與骨骼受損。</p>"
      },
      widget: "climate-ecosystems",
      options: { tab: 0 },
      task: {
        en: "Raise warming past +2.0 °C to trigger the boreal sink-to-source flip, compare Arctic walrus sea-ice loss against Antarctic penguin landfast-ice loss, and push CO<sub>2</sub> and sea temperature up to induce bleaching and reduced calcification.",
        ja: "昇温を +2.0 °C 以上にして北方林が放出源へ変わる様子を確認し、セイウチの海氷減少とペンギンの定着氷減少を比較しましょう。さらに CO<sub>2</sub> と海水温を上げてサンゴ白化と石灰化低下を確かめましょう。",
        zh: "把升溫調高至 +2.0 °C 以上觀察北方林轉為淨碳源，比較海象海冰與企鵝陸連冰消退，並調高 CO<sub>2</sub> 與海溫觀察珊瑚白化及鈣化率下降。"
      }
    },
    {
      title: {
        en: "Phenological mismatch, bark beetles & tawny owls (AHL)",
        ja: "生物季節の不一致・キクイムシ・モリフクロウの進化 (AHL)",
        zh: "物候營養錯配、樹皮甲蟲與灰林鴞演化 (AHL)"
      },
      ahl: true,
      refs: ["D4.3.9", "D4.3.10", "D4.3.11", "D4.3.12"],
      intro: {
        en: "<p>Because temperature advances plant and insect emergence while photoperiod cues stay constant, warming widens trophic mismatch for migrating reindeer and great tits. Warmer summers allow spruce bark beetles to complete two or more annual generations, while milder Finnish winters select for brown tawny owls over grey morphs.</p>",
        ja: "<p>気温上昇で植物や昆虫の発生が早まる一方、日長に依存する動物は時期を変えられずトナカイやシジュウカラで栄養段階の不一致が広がります。暖かい夏はトウヒキクイムシを年2世代以上に増やし、少雪の冬はフィンランドのモリフクロウを褐色型へと進化させています。</p>",
        zh: "<p>升溫使植物與昆蟲物候提前，而受光週期調控的動物滯後，加劇馴鹿與大山雀的營養錯配。暖夏令雲杉樹皮甲蟲每年完成 2 個以上世代；芬蘭暖冬少雪則使自然選擇有利棕色型灰林鴞。</p>"
      },
      widget: "climate-ecosystems",
      options: { tab: 1 },
      task: {
        en: "Increase spring warming for both chickweed–reindeer and caterpillar–great tit pairs to measure the trophic mismatch gap. Then test summer warming on bark beetle cycles and scrub Finnish owl data from 1960 to 2020.",
        ja: "ミミナグサとトナカイ、イモムシとシジュウカラの両方で春の昇温を上げ、ズレ日数を測りましょう。次に夏の昇温でキクイムシの世代数変化を確かめ、フィンランドのフクロウを1960年から2020年へ動かしましょう。",
        zh: "調高春季升溫，測量北極鼠耳卷耳草—馴鹿與毛蟲—大山雀兩組的營養錯配天數。再測試夏季升溫對樹皮甲蟲世代數的影響，並把芬蘭灰林鴞時間軸由 1960 拖曳至 2020 年。"
      }
    }
  ]
});
