/* Guided lab: Metabolism (C1.1 enzymes, C1.2 cell respiration, C1.3 photosynthesis). Format: see SPEC.md "Labs (v2)". */
IB.registerLab({
  id: "metabolism",
  order: 8,
  theme: "C",
  topics: ["C1.1", "C1.2", "C1.3"],
  title: {
    en: "Metabolism lab",
    ja: "代謝ラボ",
    zh: "代謝實驗室"
  },
  intro: {
    en: "Seven guided steps through enzymes, cell respiration and photosynthesis. Explore activation energy, inhibition, respirometry, chemiosmosis, pigment spectra, limiting factors and the Calvin cycle. Subtopics C1.1, C1.2 and C1.3.",
    ja: "酵素、細胞呼吸、光合成を7つのステップで学びます。活性化エネルギー、酵素阻害、呼吸計の実験、化学浸透、色素の吸収スペクトル、制限要因、カルビン回路を順番に試せます。サブトピックC1.1、C1.2、C1.3です。",
    zh: "以七個引導步驟探索酶、細胞呼吸和光合作用，涵蓋活化能、酶抑制、呼吸測定計實驗、化學滲透、色素光譜、限制因子和卡爾文循環。涵蓋子課題 C1.1、C1.2 和 C1.3。"
  },
  steps: [
    {
      title: {
        en: "Enzymes, temperature, pH & activation energy",
        ja: "酵素の反応速度：温度・pH・基質濃度・活性化エネルギー",
        zh: "酶、溫度、pH 與活化能"
      },
      ahl: false,
      refs: ["C1.1.7", "C1.1.8", "C1.1.10"],
      intro: {
        en: "<p>Enzymes are globular proteins whose active site binds substrates by induced fit, lowering the activation energy (E<sub>a</sub>) without changing the overall energy difference between reactants and products. Temperature, pH and substrate concentration each shape the rate curve differently.</p>",
        ja: "<p>酵素は球状タンパク質であり、誘導適合によって活性部位に基質が結合し、反応物と生成物のエネルギー差を変えずに活性化エネルギー（E<sub>a</sub>）を下げます。温度、pH、基質濃度はそれぞれ異なる形で反応速度のグラフを変化させます。</p>",
        zh: "<p>酶是球狀蛋白質，其活性部位透過誘導契合與受質結合，在不改變反應物與生成物總能量差的情況下降低活化能（E<sub>a</sub>）。溫度、pH 和受質濃度各有不同的反應速率曲線。</p>"
      },
      widget: "enzyme-kinetics",
      options: { tab: 0 },
      task: {
        en: "Raise temperature from 20 °C to 65 °C and explain why the rate drops steeply past the optimum. Then switch to pH and compare pepsin (pH 2) with trypsin (pH 8), and check the E<sub>a</sub> profile to confirm ΔH does not change.",
        ja: "温度を20 °Cから65 °Cまで上げ、最適温度を超えると反応速度が急落する理由を説明しましょう。次にpHに切り替え、ペプシン（最適pH 2）とトリプシン（最適pH 8）を比較し、活性化エネルギー図で反応熱ΔHが変わらないことを確かめましょう。",
        zh: "把溫度由 20 °C 調高至 65 °C，解釋為何超過最適溫度後速率急跌。再切換至 pH 比較胃蛋白酶（pH 2）與胰蛋白酶（pH 8），並查看活化能剖面圖，確認反應焓變 ΔH 維持不變。"
      }
    },
    {
      title: {
        en: "Enzyme inhibition & feedback control (AHL)",
        ja: "酵素阻害とフィードバック調節 (AHL)",
        zh: "酶抑制與反饋調節 (AHL)"
      },
      ahl: true,
      refs: ["C1.1.14", "C1.1.15", "C1.1.16", "C1.1.17"],
      intro: {
        en: "<p>Reversible inhibitors can compete directly at the active site (such as statins) or bind an allosteric site away from the active site (non-competitive). End-product feedback inhibition (threonine to isoleucine) prevents overproduction, whereas mechanism-based inhibitors such as penicillin irreversibly modify bacterial transpeptidases.</p>",
        ja: "<p>可逆的阻害剤には、活性部位で直接競合するもの（スタチンなど）と、活性部位から離れたアロステリック部位に結合して立体構造を変えるもの（非競合阻害）があります。最終産物によるフィードバック阻害（トレオニンからイソロイシン）は過剰生産を防ぎ、ペニシリンのような機構に基づく阻害剤は細菌のトランスペプチダーゼを不可逆的に変化させます。</p>",
        zh: "<p>可逆抑制劑可在活性部位直接競爭（例如他汀類藥物），或結合到遠離活性部位的別構位點（非競爭性）。終產物反饋抑制（蘇氨酸轉化為異亮氨酸）可防止過量合成，而青黴素等基於機制的抑制劑則不可逆地改變細菌轉肽酶。</p>"
      },
      widget: "enzyme-kinetics",
      options: { tab: 1 },
      task: {
        en: "Compare Competitive (statins) and Non-competitive curves while pushing the substrate slider to maximum. Which curve recovers to the uninhibited maximum rate, and why? Then test high isoleucine in the feedback pathway.",
        ja: "競合阻害（スタチン）と非競合阻害の曲線を選び、基質濃度スライダーを最大まで上げて比較しましょう。元の最大反応速度まで回復するのはどちらで、それはなぜでしょうか。続いてフィードバック経路でイソロイシン濃度を高くして反応を確認しましょう。",
        zh: "比較競爭性（他汀類）與非競爭性抑制曲線，同時把受質濃度滑桿推至最高。哪一條曲線能恢復至無抑制時的最大速率？為什麼？然後在反饋途徑中測試高異亮氨酸濃度的效果。"
      }
    },
    {
      title: {
        en: "Aerobic vs anaerobic & the respirometer",
        ja: "好気呼吸・嫌気呼吸と呼吸計の実験",
        zh: "有氧與無氧呼吸及呼吸測定計"
      },
      ahl: false,
      refs: ["C1.2.5", "C1.2.6"],
      intro: {
        en: "<p>Aerobic respiration transfers hydrogen from carbon compounds to oxygen via mitochondria, yielding much more ATP per glucose than anaerobic breakdown to lactate in the cytoplasm. A respirometer absorbs CO<sub>2</sub> with potassium hydroxide (KOH) or soda lime so manometer movement measures net oxygen uptake.</p>",
        ja: "<p>好気呼吸はミトコンドリアを使い、炭素化合物の水素を酸素へ渡すことで、細胞質での乳酸への嫌気的分解よりもグルコース1分子あたりはるかに多くのATPを生み出します。呼吸計ではKOH（水酸化カリウム）またはソーダ石灰でCO<sub>2</sub>を吸収することで、マノメーターの液面移動から正味のO<sub>2</sub>消費量を測定します。</p>",
        zh: "<p>有氧呼吸在線粒體中把碳化合物的氫傳遞給氧，每分子葡萄糖生成的 ATP 遠高於細胞質內轉化為乳酸的無氧分解。呼吸測定計利用氫氧化鉀（KOH）或鹼石灰吸收 CO<sub>2</sub>，令壓力計液柱移動只反映淨 O<sub>2</sub> 吸收量。</p>"
      },
      widget: "cell-respiration",
      options: { tab: 0 },
      task: {
        en: "Run the respirometer with germinating peas and the CO<sub>2</sub> absorber (KOH) ON, then switch KOH OFF and run again. Explain why the manometer stops moving when KOH is switched off during aerobic respiration.",
        ja: "発芽中のエンドウ豆とCO<sub>2</sub>吸収剤（KOH）オンで呼吸計を動かした後、KOHをオフにして再測定しましょう。好気呼吸のときにKOHをオフにするとマノメーターがほとんど動かなくなる理由を説明してください。",
        zh: "先開啟 CO<sub>2</sub> 吸收劑（KOH）並以發芽豌豆運行呼吸測定計，再關閉 KOH 重測一次。解釋為何有氧呼吸時關閉 KOH 會令壓力計液柱幾乎不動。"
      }
    },
    {
      title: {
        en: "Electron transport chain & chemiosmosis (AHL)",
        ja: "電子伝達系と化学浸透 (AHL)",
        zh: "電子傳遞鏈與化學滲透 (AHL)"
      },
      ahl: true,
      refs: ["C1.2.13", "C1.2.14", "C1.2.15", "C1.2.16"],
      intro: {
        en: "<p>Reduced NAD transfers high-energy electrons into the inner mitochondrial membrane (cristae), powering proton pumps that move H<sup>+</sup> from the matrix into the intermembrane space. The electrochemical gradient drives protons back through ATP synthase to phosphorylate ADP, while oxygen acts as the final electron acceptor forming water.</p>",
        ja: "<p>還元型NADがもたらす高エネルギー電子はミトコンドリア内膜（クリステ）の電子伝達系を流れ、マトリックスから膜間腔へH<sup>+</sup>を汲み出します。この電気化学的勾配に従ってH<sup>+</sup>がATP合成酵素を通ってマトリックスへ戻る際にATPが合成され、酸素は電子とH<sup>+</sup>を受け取る最終電子受容体として水をつくります。</p>",
        zh: "<p>還原態 NAD 把高能電子傳遞至線粒體內膜（嵴）上的電子傳遞鏈，驅動質子泵把 H<sup>+</sup> 由基質泵入膜間隙。質子順電化學梯度經 ATP 合成酶流回基質以合成 ATP，而氧作為最終電子受體接收電子和 H<sup>+</sup> 生成水。</p>"
      },
      widget: "cell-respiration",
      options: { tab: 1 },
      task: {
        en: "Compare Normal Aerobic respiration with No O<sub>2</sub> (anoxia) and Leaky Membrane. Why does shutting off oxygen stall not just the electron transport chain, but also the link reaction and Krebs cycle?",
        ja: "「通常の好気呼吸」「無酸素状態」「膜の漏出（脱共役）」を切り替えましょう。酸素を断つと、電子伝達系だけでなくリンク反応やクレブス回路まで止まるのはなぜですか。",
        zh: "比較「正常有氧呼吸」、「缺氧」和「膜滲漏」。為何切斷氧氣供應不單令電子傳遞鏈停頓，連連接反應與克雷伯氏循環也會停止？"
      }
    },
    {
      title: {
        en: "Photosynthetic pigments & action spectra",
        ja: "光合成色素の吸収スペクトルと作用スペクトル",
        zh: "光合色素、吸收光譜與作用光譜"
      },
      ahl: false,
      refs: ["C1.3.4", "C1.3.5", "C1.3.6"],
      intro: {
        en: "<p>Photosynthetic pigments absorb specific wavelengths of visible light (400–700 nm) and reflect green light around 520–560 nm. Comparing the absorption spectra of chlorophyll a, chlorophyll b and carotenoids with the overall action spectrum explains how accessory pigments widen the useful wavelength range, while paper chromatography separates each pigment by its R<sub>f</sub> value.</p>",
        ja: "<p>光合成色素は可視光線（400〜700 nm）の特定の波長を吸収し、520〜560 nm付近の緑色光を反射します。クロロフィルa・bとカロテノイドの吸収スペクトル全体の重なりと作用スペクトルを比べることで、補助色素が利用できる波長を広げるしくみが分かり、ペーパークロマトグラフィーではR<sub>f</sub>値から各色素を同定できます。</p>",
        zh: "<p>光合色素吸收特定波長的可見光（400–700 nm），並反射約 520–560 nm 的綠光。比較葉綠素 a、葉綠素 b 和類胡蘿蔔素的吸收光譜與整體作用光譜，可解釋輔助色素如何拓寬可用波長範圍，而色層分析則可憑 R<sub>f</sub> 值分離及識別各色素。</p>"
      },
      widget: "photosynthesis",
      options: { tab: 0 },
      task: {
        en: "Toggle chlorophyll b and carotenoids on and off alongside chlorophyll a and inspect 480–500 nm. Explain how accessory pigments make the action spectrum broader than chlorophyll a's absorption spectrum alone, then measure one pigment's R<sub>f</sub>.",
        ja: "クロロフィルaに加えてクロロフィルbやカロテノイドをオン・オフし、480〜500 nm付近を観察しましょう。クロロフィルa単独より作用スペクトルが広い理由を説明したあと、クロマトグラフィー図でR<sub>f</sub>値を計算しましょう。",
        zh: "在葉綠素 a 之外切換顯示葉綠素 b 與類胡蘿蔔素，觀察 480–500 nm 一帶。解釋為何作用光譜比單獨葉綠素 a 的吸收光譜更闊，然後計算其中一種色素的 R<sub>f</sub> 值。"
      }
    },
    {
      title: {
        en: "Limiting factors & CO₂ enrichment",
        ja: "光合成の制限要因とCO₂富化実験",
        zh: "限制因子與二氧化碳富集實驗"
      },
      ahl: false,
      refs: ["C1.3.7", "C1.3.8"],
      intro: {
        en: "<p>At any given moment, photosynthesis rate is constrained by whichever factor — light intensity, CO<sub>2</sub> concentration or temperature — is closest to its minimum value. When that limiting factor increases, rate rises until another factor plateaus the curve or excess heat denatures photosynthetic enzymes.</p>",
        ja: "<p>光合成速度は、光強度、CO<sub>2</sub>濃度、温度のうち最も不足している要因（制限要因）によって決まります。その要因を増やすと速度は上がりますが、やがて別の要因が制限となって頭打ちになるか、高温で酵素が変性して速度が低下します。</p>",
        zh: "<p>任何時刻的光合作用速率，均受光強度、CO<sub>2</sub> 濃度或溫度中最缺乏的一項因素（限制因子）所掣肘。提高該限制因子會令速率上升，直至受另一因子所限而出現平台，或因過高溫度使酶變性而下跌。</p>"
      },
      widget: "photosynthesis",
      options: { tab: 1 },
      task: {
        en: "Raise light intensity above 70% while keeping CO<sub>2</sub> low (0.04%), then increase CO<sub>2</sub> to enriched levels. Identify which factor is limiting along the steep slope versus along the plateau.",
        ja: "CO<sub>2</sub>濃度を低い値（0.04%）に保ったまま光強度を70%以上へ上げ、次にCO<sub>2</sub>濃度を高めましょう。急上昇する部分と水平になる部分で、それぞれ何が制限要因になっているかを答えてください。",
        zh: "先把 CO<sub>2</sub> 保持在低水平（0.04%）並把光強度升至 70% 以上，再提高 CO<sub>2</sub> 至富集水平。指出斜坡上升段與平台段各自的限制因子。"
      }
    },
    {
      title: {
        en: "Photophosphorylation & the Calvin cycle (AHL)",
        ja: "光リン酸化とカルビン回路の相互依存 (AHL)",
        zh: "光合磷酸化與卡爾文循環的互相依存 (AHL)"
      },
      ahl: true,
      refs: ["C1.3.12", "C1.3.15", "C1.3.16", "C1.3.17", "C1.3.19"],
      intro: {
        en: "<p>Light-dependent reactions in the thylakoids generate ATP by chemiosmosis and reduce NADP<sup>+</sup> using photolysis of water at PSII. In the stroma, Rubisco fixes CO<sub>2</sub> with RuBP into GP, which ATP and reduced NADP convert into triose phosphate (TP) before ATP regenerates RuBP. Both stages depend tightly on each other.</p>",
        ja: "<p>チラコイドでの光依存反応は、PSIIでの水の光分解と電子伝達系による化学浸透でATPと還元型NADPをつくります。ストロマではルビスコがCO<sub>2</sub>とRuBPからGPを固定し、ATPと還元型NADPを用いてTPへ還元し、さらにATPでRuBPを再生します。二つの段階は密接に依存し合っています。</p>",
        zh: "<p>類囊體中的光依賴反應透過 PSII 光解水與化學滲透產生 ATP 與還原態 NADP。在基質中，Rubisco 把 CO<sub>2</sub> 與 RuBP 固定成 GP，再以 ATP 和還原態 NADP 把它還原成 TP，並用 ATP 再生 RuBP。兩個階段緊密互相依存。</p>"
      },
      widget: "photosynthesis",
      options: { tab: 2 },
      task: {
        en: "First switch Light OFF while keeping CO<sub>2</sub> ON and observe how GP and RuBP pools change. Next turn Light back ON and switch CO<sub>2</sub> OFF: explain why RuBP rises, GP falls and even the light-dependent reactions slow down.",
        ja: "まずCO<sub>2</sub>オンのまま光をオフにし、GPとRuBPの量がどう変わるか観察しましょう。次に光をオンに戻してCO<sub>2</sub>をオフにし、RuBPが増えてGPが減り、光依存反応まで遅くなる理由を説明してください。",
        zh: "先保持 CO<sub>2</sub> 開啟並關掉光照，觀察 GP 與 RuBP 含量如何變化。再重開光照並關掉 CO<sub>2</sub>：解釋為何 RuBP 上升、GP 下降，而且連光依賴反應亦會放緩。"
      }
    }
  ]
});
