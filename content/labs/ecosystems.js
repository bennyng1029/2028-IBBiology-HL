/* Guided lab: Ecosystems (C4.1 populations and communities, C4.2 transfers of energy and matter). Format: see SPEC.md "Labs (v2)". */
IB.registerLab({
  id: "ecosystems",
  order: 10,
  theme: "C",
  topics: ["C4.1", "C4.2"],
  title: {
    en: "Ecosystems lab",
    ja: "生態系ラボ",
    zh: "生態系統實驗室"
  },
  intro: {
    en: "Four guided steps through population growth curves, the Lincoln index, chi-squared species association tests, scaled pyramids of energy and the carbon cycle / Keeling curve. Subtopics C4.1 and C4.2 (all SL & HL).",
    ja: "S字型個体群成長曲線、リンカーン指数、カイ二乗独立性検定、比例尺つきエネルギーピラミッド、炭素循環とキーリング曲線を4つのステップで体験します。サブトピックC4.1とC4.2（すべてSL・HL共通）です。",
    zh: "以四個引導步驟探索種群增長曲線、林肯指數、卡方物種關聯檢定、按比例繪製的能量金字塔，以及碳循環與基林曲線。涵蓋子課題 C4.1 和 C4.2（全屬 SL 及 HL 共通）。"
  },
  steps: [
    {
      title: {
        en: "Population curves, log axes & the Lincoln index",
        ja: "個体群成長曲線・対数軸とリンカーン指数",
        zh: "種群增長曲線、對數縱軸與林肯指數"
      },
      ahl: false,
      refs: ["C4.1.4", "C4.1.5", "C4.1.6", "C4.1.7"],
      intro: {
        en: "<p>In a closed environment with abundant resources a population initially grows exponentially, then slows during the transitional phase as density-dependent limiting factors resist growth, reaching a plateau around carrying capacity (K). Motile animal populations can be estimated by capture–mark–release–recapture using the Lincoln index: N = (M × n) / m.</p>",
        ja: "<p>資源が豊富な閉鎖環境では個体群は最初指数関数的に増加し、やがて密度依存的要因（競争・病気・捕食・老廃物）による負のフィードバックが強まって移行期を経て環境収容力（K）付近でプラトー（定常期）に達します。動く動物の個体数は標識再捕法とリンカーン指数 N = (M × n) / m で推定できます。</p>",
        zh: "<p>在資源充裕的封閉環境中，種群起初呈指數增長，隨後因密度依賴限制因子（競爭、疾病、捕食、廢物累積）負反饋增強而進入過渡期，最終在環境承載力（K）附近達致穩定期。可移動動物的種群數量可用標誌重捕法及林肯指數 N = (M × n) / m 估算。</p>"
      },
      widget: "population-dynamics",
      options: { tab: 0 },
      task: {
        en: "Switch between Linear and Logarithmic y-axes and observe how the exponential phase appears as a straight line on a log plot. Then change K and calculate an estimate with the Lincoln index tool, noting two key assumptions.",
        ja: "縦軸を「通常（線形）」と「対数（log）」で切り替え、指数増加期が対数グラフで直線になることを確認しましょう。次にKを変え、リンカーン指数計算ツールで推定値を出して、成立するための前提条件を2つ挙げましょう。",
        zh: "切換「線性」和「對數」縱軸，觀察指數期如何在對數圖上呈直線。再調較 K 值，並用林肯指數工具計算一次種群估算，同時列出兩項必要假設。"
      }
    },
    {
      title: {
        en: "Quadrat sampling & chi-squared association test",
        ja: "コドラート法と種間関連のカイ二乗検定",
        zh: "樣方抽樣與物種關聯卡方檢定"
      },
      ahl: false,
      refs: ["C4.1.15"],
      intro: {
        en: "<p>Random quadrat presence/absence sampling tests whether two sessile species occur together more often (positive association) or less often (negative association) than expected by chance. With a 2×2 contingency table, degrees of freedom df = 1 and critical χ<sup>2</sup> = 3.841 at p = 0.05.</p>",
        ja: "<p>無作為抽出のコドラートによる在・不在データを使い、2種の固着性生物が偶然より多く共在するか（正の関連）、少なく共在するか（負の関連）を検定できます。2×2分割表では自由度 df = 1、有意水準 p = 0.05 の臨界値は χ<sup>2</sup> = 3.841 です。</p>",
        zh: "<p>隨機樣方有／無記錄可檢驗兩個固著物種同時出現的頻率，是否顯著高於（正關聯）或低於（負關聯）隨機預期。在 2×2 列聯表中，自由度 df = 1，p = 0.05 時的臨界 χ<sup>2</sup> 值為 3.841。</p>"
      },
      widget: "population-dynamics",
      options: { tab: 1 },
      task: {
        en: "Load all three quadrat presets (positive, negative and random distribution), inspect expected (E) versus observed (O) values and compare χ<sup>2</sup> against 3.841. State H<sub>0</sub> and H<sub>1</sub> clearly for the negative association case.",
        ja: "「正の関連」「負の関連」「関連なし」の3つのプリセットを順に開き、期待度数（E）と観測度数（O）、および算出されたχ<sup>2</sup>値と臨界値3.841を比較しましょう。負の関連について帰無仮説H<sub>0</sub>と対立仮説H<sub>1</sub>を述べましょう。",
        zh: "載入「正關聯」、「負關聯」及「無關聯」三個預設，對比預期值 (E) 與觀察值 (O)，並比較計算出的 χ<sup>2</sup> 與臨界值 3.841。就負關聯情境清楚寫出零假設 H<sub>0</sub> 與對立假設 H<sub>1</sub>。"
      }
    },
    {
      title: {
        en: "Scaled pyramids of energy & trophic losses",
        ja: "比例尺つきエネルギーピラミッドと栄養段階間の損失",
        zh: "按比例的能量金字塔與營養級能量損耗"
      },
      ahl: false,
      refs: ["C4.2.11", "C4.2.12", "C4.2.13", "C4.2.14"],
      intro: {
        en: "<p>Energy pyramids must always be drawn as horizontal stepped bars to scale in kJ m<sup>−2</sup> yr<sup>−1</sup>. Typically only about 10% of energy reaches the next trophic level because most is lost as respiratory heat (which living things cannot recycle), uneaten tissues and egested faeces. This sharp drop restricts ecosystems to 4 or 5 trophic levels.</p>",
        ja: "<p>エネルギーピラミッドは必ず単位（kJ m<sup>−2</sup> yr<sup>−1</sup>）に沿った正確な長さの水平な段差つき棒グラフで描きます。呼吸による熱放出（生物が再利用できないエネルギー）・未摂取・未消化の排出などの損失が大きいため、次の栄養段階へ渡るのは通常約10%にとどまり、食物連鎖は4〜5段階までに制限されます。</p>",
        zh: "<p>能量金字塔必須以 kJ m<sup>−2</sup> yr<sup>−1</sup> 為單位，繪成嚴格按比例縮放的階梯狀水平長條圖。由於大量能量以呼吸熱散失（生物不能循環再用熱能）、未被攝食或經糞便排出，每一級通常只約 10% 能傳至下一級，令食物鏈一般止於 4 至 5 個營養級。</p>"
      },
      widget: "energy-carbon",
      options: { tab: 0 },
      task: {
        en: "Keep transfer efficiency at 10% first and calculate the exact kJ m<sup>−2</sup> yr<sup>−1</sup> at trophic level 4, then reduce efficiency to 5%. Explain why ecosystems cannot recycle heat the way they recycle carbon and mineral elements.",
        ja: "伝達効率10%の状態で第4栄養段階の正確なエネルギー量（kJ m<sup>−2</sup> yr<sup>−1</sup>）を計算したあと、効率を5%へ下げて違いを確かめましょう。炭素や無機元素と違って熱エネルギーが再利用できない理由を説明してください。",
        zh: "先保持傳遞效率在 10%，計算第 4 營養級的精確能量（kJ m<sup>−2</sup> yr<sup>−1</sup>），再把效率降至 5% 觀察變化。解釋為何生態系統不能像循環碳和礦質元素般循環利用熱能。"
      }
    },
    {
      title: {
        en: "Carbon sinks, sources & the Keeling curve",
        ja: "炭素吸収源・放出源とキーリング曲線",
        zh: "碳匯、碳源與基林曲線"
      },
      ahl: false,
      refs: ["C4.2.17", "C4.2.18", "C4.2.19", "C4.2.20"],
      intro: {
        en: "<p>Carbon moves continuously between atmospheric CO<sub>2</sub>, living biomass, soils/peat, oceans and fossil fuels via photosynthesis, feeding, respiration, decomposition, fossilisation and combustion. The Mauna Loa Keeling curve captures both the ~6 ppm annual Northern Hemisphere photosynthesis/respiration sawtooth and the steep upward rise driven by burning fossil fuels.</p>",
        ja: "<p>炭素は大気中のCO<sub>2</sub>、生物体、土壌・泥炭、海洋、化石燃料の間を、光合成・摂食・呼吸・分解・化石化・燃焼によって循環します。マウナロアのキーリング曲線には、北半球の季節変化による約6 ppmの年周期の上下動と、化石燃料燃焼による長期的な急上昇の両方が表れています。</p>",
        zh: "<p>碳透過光合作用、攝食、呼吸、分解、化石化和燃燒，在大氣 CO<sub>2</sub>、生物量、土壤／泥炭、海洋和化石燃料之間移動。莫納羅亞山基林曲線同時顯示了北半球季節性光合與呼吸造成每年約 6 ppm 的鋸齒波動，以及燃燒化石燃料引致的長期急升趨勢。</p>"
      },
      widget: "energy-carbon",
      options: { tab: 1 },
      task: {
        en: "Switch to the seasonal 2-year zoom on the Keeling curve and identify which months see atmospheric CO<sub>2</sub> drop and why. Then raise fossil fuel combustion in the carbon flux balance until the atmosphere switches from steady state into net rapid accumulation.",
        ja: "キーリング曲線の「2年間の季節拡大表示」を開き、どの季節に大気中CO<sub>2</sub>が下がるかとその理由を答えましょう。次に炭素収支スライダーで化石燃料燃焼を増やし、正味の変化が大きく増加へ傾くことを確認しましょう。",
        zh: "打開基林曲線的「兩年季節放大」視圖，辨認大氣 CO<sub>2</sub> 在哪些月份下降及其原因。然後在碳通量平衡中調高化石燃料燃燒，觀察系統如何轉為淨排放積聚。"
      }
    }
  ]
});
