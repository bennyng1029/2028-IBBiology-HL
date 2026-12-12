/* C4.1 Populations and communities — IB Biology (first assessment 2025). SL & HL (no AHL content). */
(function () {
  var L = function (en, ja, zh) { return { en: en, ja: ja, zh: zh }; };

  function growthCurvesSvg(lang) {
    var T = {
      aria: {
        en: "Comparison of a sigmoid population growth curve on a linear y-axis and the same data on a logarithmic y-axis showing a straight line during exponential growth",
        ja: "通常の縦軸のS字型成長曲線と、対数縦軸で指数関数的増加期が直線になるグラフの比較",
        zh: "線性縱軸的S形種群增長曲線與對數縱軸上指數增長期呈直線的對比圖"
      },
      leftTitle: { en: "Linear y-axis (N vs time)", ja: "通常の縦軸 (N と時間)", zh: "線性縱軸 (N 與時間)" },
      rightTitle: { en: "Logarithmic y-axis (log N vs time)", ja: "対数縦軸 (log N と時間)", zh: "對數縱軸 (log N 與時間)" },
      yLeft: { en: "Population size (N)", ja: "個体数 (N)", zh: "種群大小 (N)" },
      yRight: { en: "log₁₀ N", ja: "log₁₀ N", zh: "log₁₀ N" },
      xAxis: { en: "Time →", ja: "時間 →", zh: "時間 →" },
      kLabel: { en: "Carrying capacity (K)", ja: "環境収容力 (K)", zh: "環境承載力 (K)" },
      logK: { en: "log₁₀ K", ja: "log₁₀ K", zh: "log₁₀ K" },
      exp: { en: "1. Exponential", ja: "1. 指数関数的増加期", zh: "1. 指數增長期" },
      trans: { en: "2. Transitional", ja: "2. 移行期", zh: "2. 過渡期" },
      plat: { en: "3. Plateau", ja: "3. 平衡期", zh: "3. 平穩期" },
      straight: { en: "Straight line = exponential", ja: "直線＝指数関数的増加", zh: "直線＝指數增長" },
      slows: { en: "Curve flattens near K", ja: "K に近づくと緩やかに", zh: "接近 K 時趨平" }
    };
    var tx = function (k) { return T[k][lang] || T[k].en; };
    return '<figure><svg viewBox="0 0 640 245" width="100%" role="img" aria-label="' + tx("aria") + '" style="max-width:640px;font-family:var(--font-body,sans-serif)">' +
      /* Left panel: Linear sigmoid */
      '<rect x="44" y="24" width="248" height="176" fill="var(--surface-2,#edf1f6)" fill-opacity="0.45" stroke="var(--line,#d3dae5)"/>' +
      '<line x1="44" y1="200" x2="292" y2="200" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      '<line x1="44" y1="24" x2="44" y2="200" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      '<line x1="44" y1="52" x2="292" y2="52" stroke="var(--bad,#b93227)" stroke-width="1.3" stroke-dasharray="5 4"/>' +
      '<path d="M 48 194 C 102 192, 128 176, 152 132 C 176 88, 198 56, 232 53 L 288 52" fill="none" stroke="var(--theme-c,#117347)" stroke-width="3"/>' +
      '<line x1="146" y1="24" x2="146" y2="200" stroke="var(--line-strong,#9facbd)" stroke-dasharray="2 3"/>' +
      '<line x1="216" y1="24" x2="216" y2="200" stroke="var(--line-strong,#9facbd)" stroke-dasharray="2 3"/>' +
      '<text x="168" y="15" font-size="11.5" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">' + tx("leftTitle") + '</text>' +
      '<text x="288" y="45" font-size="10" text-anchor="end" fill="var(--bad,#b93227)">' + tx("kLabel") + '</text>' +
      '<text x="95" y="170" font-size="9.5" text-anchor="middle" fill="var(--ink,#101826)">' + tx("exp") + '</text>' +
      '<text x="181" y="118" font-size="9.5" text-anchor="middle" fill="var(--ink,#101826)">' + tx("trans") + '</text>' +
      '<text x="253" y="70" font-size="9.5" text-anchor="middle" fill="var(--ink,#101826)">' + tx("plat") + '</text>' +
      '<text x="168" y="220" font-size="10.5" text-anchor="middle" fill="var(--muted,#566376)">' + tx("xAxis") + '</text>' +
      '<text x="14" y="112" font-size="10.5" text-anchor="middle" fill="var(--muted,#566376)" transform="rotate(-90 14 112)">' + tx("yLeft") + '</text>' +
      /* Right panel: Logarithmic y-axis */
      '<rect x="356" y="24" width="248" height="176" fill="var(--surface-2,#edf1f6)" fill-opacity="0.45" stroke="var(--line,#d3dae5)"/>' +
      '<line x1="356" y1="200" x2="604" y2="200" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      '<line x1="356" y1="24" x2="356" y2="200" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      '<line x1="356" y1="52" x2="604" y2="52" stroke="var(--bad,#b93227)" stroke-width="1.3" stroke-dasharray="5 4"/>' +
      '<path d="M 362 190 L 462 96 C 482 77, 504 56, 540 53 L 600 52" fill="none" stroke="var(--accent,#0a6c7d)" stroke-width="3"/>' +
      '<line x1="462" y1="24" x2="462" y2="200" stroke="var(--line-strong,#9facbd)" stroke-dasharray="2 3"/>' +
      '<text x="480" y="15" font-size="11.5" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">' + tx("rightTitle") + '</text>' +
      '<text x="600" y="45" font-size="10" text-anchor="end" fill="var(--bad,#b93227)">' + tx("logK") + '</text>' +
      '<text x="415" y="160" font-size="9.5" text-anchor="middle" fill="var(--accent-ink,#075363)">' + tx("straight") + '</text>' +
      '<text x="540" y="72" font-size="9.5" text-anchor="middle" fill="var(--ink,#101826)">' + tx("slows") + '</text>' +
      '<text x="480" y="220" font-size="10.5" text-anchor="middle" fill="var(--muted,#566376)">' + tx("xAxis") + '</text>' +
      '<text x="326" y="112" font-size="10.5" text-anchor="middle" fill="var(--muted,#566376)" transform="rotate(-90 326 112)">' + tx("yRight") + '</text>' +
      '</svg></figure>';
  }

  function lynxHareSvg(lang, isDataQuestion) {
    var T = {
      aria: {
        en: "Graph of snowshoe hare and Canadian lynx population cycles showing about ten-year oscillations with lynx peaks lagging behind hare peaks",
        ja: "カンジキウサギとカナダオオヤマネコの約10年周期の個体数変動グラフ。オオヤマネコのピークがウサギより遅れている",
        zh: "雪兔與加拿大猞猁約10年週期種群波動圖，顯示猞猁高峰滯後於雪兔高峰"
      },
      xAxis: { en: "Time / years", ja: "時間 / 年", zh: "時間 / 年" },
      yAxis: {
        en: isDataQuestion ? "Relative population index (thousands)" : "Relative population size",
        ja: isDataQuestion ? "相対個体数指数 (千単位)" : "相対個体数",
        zh: isDataQuestion ? "相對種群指數 (千隻計)" : "相對種群大小"
      },
      hare: { en: "Snowshoe hare (prey)", ja: "カンジキウサギ (被食者)", zh: "雪兔 (獵物)" },
      lynx: { en: "Canadian lynx (predator)", ja: "カナダオオヤマネコ (捕食者)", zh: "加拿大猞猁 (捕食者)" },
      lag: { en: "Predator peak lags 1–2 years", ja: "捕食者のピークは1〜2年遅れる", zh: "捕食者高峰滯後 1–2 年" }
    };
    var tx = function (k) { return T[k][lang] || T[k].en; };
    /* 30-year span mapped cleanly: x = 52 + (yr/30)*478 -> [52..530], y = 186 - (val/120)*150 -> [36..186] */
    var X = function (yr) { return (52 + (yr / 30) * 478).toFixed(1); };
    var Y = function (v) { return (186 - (v / 120) * 150).toFixed(1); };
    var harePts = [
      [0, 20], [2, 32], [4, 68], [6, 100], [8, 60], [10, 14],
      [12, 16], [14, 48], [16, 94], [18, 56], [20, 12],
      [22, 18], [24, 58], [26, 102], [28, 50], [30, 16]
    ];
    var lynxPts = [
      [0, 14], [2, 12], [4, 22], [6, 36], [8, 46], [10, 26],
      [12, 8], [14, 14], [16, 30], [18, 44], [20, 22],
      [22, 10], [24, 18], [26, 38], [28, 46], [30, 20]
    ];
    var toStr = function (pts) { return pts.map(function (p) { return X(p[0]) + "," + Y(p[1]); }).join(" "); };
    var grid = "";
    [0, 30, 60, 90, 120].forEach(function (v) {
      grid += '<line x1="52" y1="' + Y(v) + '" x2="530" y2="' + Y(v) + '" stroke="var(--line,#d3dae5)" stroke-width="0.8"/>';
      if (isDataQuestion) grid += '<text x="46" y="' + (Number(Y(v)) + 4) + '" font-size="10" text-anchor="end" fill="var(--muted,#566376)">' + v + '</text>';
    });
    [0, 5, 10, 15, 20, 25, 30].forEach(function (yr) {
      grid += '<line x1="' + X(yr) + '" y1="36" x2="' + X(yr) + '" y2="186" stroke="var(--line,#d3dae5)" stroke-width="0.6" stroke-dasharray="2 3"/>';
      grid += '<text x="' + X(yr) + '" y="201" font-size="10" text-anchor="middle" fill="var(--muted,#566376)">' + yr + '</text>';
    });
    var lagAnnot = isDataQuestion ? "" :
      '<line x1="' + X(6) + '" y1="' + Y(106) + '" x2="' + X(8) + '" y2="' + Y(106) + '" stroke="var(--ink,#101826)" stroke-width="1.3"/>' +
      '<line x1="' + X(6) + '" y1="' + Y(102) + '" x2="' + X(6) + '" y2="' + Y(110) + '" stroke="var(--ink,#101826)" stroke-width="1.2"/>' +
      '<line x1="' + X(8) + '" y1="' + Y(50) + '" x2="' + X(8) + '" y2="' + Y(110) + '" stroke="var(--ink,#101826)" stroke-width="1.2" stroke-dasharray="2 2"/>' +
      '<text x="' + X(7.2) + '" y="24" font-size="10" font-weight="600" text-anchor="middle" fill="var(--ink,#101826)">' + tx("lag") + '</text>';
    return '<figure><svg viewBox="0 0 560 232" width="100%" role="img" aria-label="' + tx("aria") + '" style="max-width:560px;font-family:var(--font-body,sans-serif)">' +
      grid +
      '<line x1="52" y1="186" x2="530" y2="186" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      '<line x1="52" y1="36" x2="52" y2="186" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      '<polyline fill="none" stroke="var(--theme-c,#117347)" stroke-width="2.5" stroke-linejoin="round" points="' + toStr(harePts) + '"/>' +
      '<polyline fill="none" stroke="var(--bad,#b93227)" stroke-width="2.5" stroke-dasharray="6 4" stroke-linejoin="round" points="' + toStr(lynxPts) + '"/>' +
      lagAnnot +
      /* Legend */
      '<line x1="340" y1="20" x2="365" y2="20" stroke="var(--theme-c,#117347)" stroke-width="2.5"/>' +
      '<text x="370" y="24" font-size="10" fill="var(--ink,#101826)">' + tx("hare") + '</text>' +
      '<line x1="340" y1="34" x2="365" y2="34" stroke="var(--bad,#b93227)" stroke-width="2.5" stroke-dasharray="6 4"/>' +
      '<text x="370" y="38" font-size="10" fill="var(--ink,#101826)">' + tx("lynx") + '</text>' +
      '<text x="291" y="222" font-size="11" text-anchor="middle" fill="var(--ink,#101826)">' + tx("xAxis") + '</text>' +
      '<text x="14" y="111" font-size="11" text-anchor="middle" fill="var(--ink,#101826)" transform="rotate(-90 14 111)">' + tx("yAxis") + '</text>' +
      '</svg></figure>';
  }

  IB.registerTopic({
    id: "C4.1",
    slug: "c4-1",
    theme: "C",
    level: 4,
    ahlOnly: false,
    title: L("Populations and communities", "個体群と群集", "種群與群落"),
    guidingQuestions: [
      L("How do interactions between organisms regulate sizes of populations in a community?",
        "生物どうしの相互作用は、群集内の個体群の大きさをどのように調節するか。",
        "生物之間的相互作用如何調節群落中種群的大小？"),
      L("What interactions within a community make its populations interdependent?",
        "群集内のどのような相互作用が、その中の個体群を相互依存させているか。",
        "群落內有哪些相互作用使當中的種群相互依存？")
    ],
    summary: L(
      "A population is a group of organisms of the same species living in one area, whose size can be estimated by random quadrat sampling or the Lincoln index. Limited resources set a carrying capacity (K), while density-dependent factors regulate populations around K through negative feedback. Populations also interact within communities through herbivory, predation, competition, mutualism, parasitism, pathogenicity and chemical inhibition such as allelopathy.",
      "個体群 (population) とは同じ地域に住む同種の生物の集まりで、その大きさはランダムコドラート法やリンカーン指数で推定できます。限られた資源が環境収容力 (K) を決め、密度依存要因が負のフィードバックによって個体数を K の周囲に調節します。さらに群集内では、植食、捕食、競争、相利共生、寄生、病原性、アレロパシーなどの化学的阻害を通じて個体群どうしが相互作用します。",
      "種群 (population) 是生活在同一地區的同種生物群體，其大小可用隨機樣方抽樣或林肯指數估算。有限資源決定了環境承載力 (K)，而密度依賴因素透過負反饋把種群大小調節在 K 附近。群落內的種群亦透過草食、捕食、競爭、互利共生、寄生、致病性以及化感作用等化學抑制而相互依存。"
    ),

    sections: [
      {
        ref: "C4.1.1",
        ahl: false,
        heading: L("Populations and reproductive isolation", "個体群と生殖的隔離", "種群與生殖隔離"),
        body: L(
          "<p>A <strong>population</strong> is a group of interacting organisms of the <strong>same species</strong> living in the <strong>same area</strong> at the same time. Members of a population interact with one another, compete for the same resources, and can interbreed to produce fertile offspring.</p>" +
          "<p>A species often lives in several separate places. Two populations of the same species are distinguished by <strong>reproductive isolation</strong>: barriers such as oceans, mountain ranges, deserts or large distances stop individuals from meeting and interbreeding, even though they remain genetically capable of doing so if brought together.</p>" +
          "<ul><li>For example, brown bears (<em>Ursus arctos</em>) in Hokkaido and brown bears in Alaska belong to the same species, yet form separate populations because the Pacific Ocean isolates them reproductively.</li>" +
          "<li>Oak trees in two separated valleys likewise form distinct populations because very little pollen travels between them.</li></ul>",
          "<p><strong>個体群 (population)</strong> とは、同じ時期に<strong>同じ地域</strong>に住み、互いに相互作用する<strong>同種</strong>の生物の集まりです。同じ個体群の個体は同じ資源をめぐって競争し、交配して生殖能力のある子をつくることができます。</p>" +
          "<p>1つの種が離れた複数の場所に生息することはよくあります。同種の2つの個体群は<strong>生殖的隔離 (reproductive isolation)</strong> によって区別されます。海、山脈、砂漠、大きな距離などの障壁があると、たとえ出会えば交配できる能力を保っていても、実際には交配できなくなります。</p>" +
          "<ul><li>たとえば、北海道のヒグマ (<em>Ursus arctos</em>) とアラスカのヒグマは同じ種ですが、太平洋によって生殖的に隔離されているため、別々の個体群です。</li>" +
          "<li>離れた2つの谷にあるオークの木も、花粉の行き来がほとんどないため、異なる個体群をつくります。</li></ul>",
          "<p><strong>種群 (population)</strong> 是指同一時期生活在<strong>同一地區</strong>、並互相作用的<strong>同種</strong>生物群體。同一種群內的個體會競爭相同資源，並能互相交配產生可育後代。</p>" +
          "<p>同一個物種常分佈在幾個分開的地方。同一物種的不同種群以<strong>生殖隔離 (reproductive isolation)</strong> 區分：海洋、山脈、沙漠或遙遠距離等屏障阻止兩地個體相遇和交配，即使把牠們放在一起時仍能繁殖。</p>" +
          "<ul><li>例如，北海道的棕熊 (<em>Ursus arctos</em>) 與阿拉斯加的棕熊屬於同一物種，但被太平洋隔開而形成兩個生殖隔離的種群。</li>" +
          "<li>兩個相隔山谷中的橡樹亦因為很少花粉在兩谷之間傳播，而屬於不同種群。</li></ul>"
        ),
        examTip: L(
          "When defining a population, always include three parts: same species, same area (at the same time), and interbreeding/interacting individuals.",
          "個体群を定義するときは、①同じ種、②同じ地域 (同時期)、③交配・相互作用する個体、の3要素を必ず書きましょう。",
          "定義種群時，務必包括三個要素：同一物種、同一地區 (同一時間)，以及互相交配或作用的個體。"
        )
      },

      {
        ref: "C4.1.2",
        ahl: false,
        heading: L("Estimating population size by random sampling", "無作為抽出法による個体群サイズの推定", "以隨機抽樣估算種群大小"),
        body: L(
          "<p>Counting every single organism in a habitat (a total census) is rarely practical. It can take too long, cost too much, disturb sensitive animals, or damage the habitat. Instead, ecologists estimate total population size from <strong>representative samples</strong>.</p>" +
          "<p>To make an estimate reliable, samples must be chosen by <strong>random sampling</strong> rather than by eye:</p>" +
          "<ul><li><strong>Why random coordinates matter:</strong> if a researcher walks across a field and drops frames where plants look abundant or easy to reach, the estimate suffers from <strong>observer bias</strong>.</li>" +
          "<li><strong>How to sample randomly:</strong> mark out the study area with two perpendicular measuring tapes as x- and y-axes, then generate pairs of <strong>random coordinates</strong> using a random-number generator or table. Every point in the area has an equal chance of being sampled.</li>" +
          "<li><strong>Sampling error:</strong> by chance, any finite sample can differ slightly from the true population mean. Random sampling removes <em>bias</em>, while taking a larger number of samples reduces <strong>sampling error</strong> and narrows uncertainty.</li></ul>",
          "<p>生息地内のすべての個体を数える悉皆調査は、ほとんどの場合現実的ではありません。時間と費用がかかりすぎ、敏感な動物を驚かせたり、生息地を傷めたりするからです。そのため生態学者は、<strong>代表的な標本 (sample)</strong> から個体群全体の大きさを推定します。</p>" +
          "<p>信頼できる推定を行うには、見た目で選ぶのではなく<strong>無作為抽出 (random sampling)</strong> を用います。</p>" +
          "<ul><li><strong>乱数座標を使う理由：</strong>調査者が目分量で植物が多そうな場所や歩きやすい場所に枠を置くと、<strong>選択の偏り (バイアス、bias)</strong> が生じます。</li>" +
          "<li><strong>無作為抽出の方法：</strong>調査地をx軸・y軸となる2本の巻き尺で区切り、乱数表や乱数発生器で<strong>無作為座標 (random coordinates)</strong> の組を決めます。調査地内のどの地点も等しい確率で選ばれるようにします。</li>" +
          "<li><strong>標本誤差 (sampling error)：</strong>限られた標本では、偶然により真の母集団の平均とわずかにずれることがあります。無作為抽出は偏りを取り除き、標本数 (サンプル数) を増やすと標本誤差が小さくなります。</li></ul>",
          "<p>要數算生境內每一個個體 (全面普查) 通常並不實際，因為太費時、成本太高，亦可能驚擾動物或破壞生境。因此生態學家會用<strong>具代表性的樣本</strong>來估算種群總數。</p>" +
          "<p>要使估算可靠，必須採用<strong>隨機抽樣 (random sampling)</strong> 而非憑眼挑選：</p>" +
          "<ul><li><strong>隨機坐標的重要性：</strong>若研究人員隨意把樣方放在植物看似茂密或方便到達的位置，數據便會出現<strong>人為偏差 (bias)</strong>。</li>" +
          "<li><strong>隨機抽樣步驟：</strong>用兩條互相垂直的捲尺把研究區劃出 x 軸和 y 軸網格，再用隨機數表或隨機數生成器產生<strong>隨機坐標 (random coordinates)</strong>，確保研究區內每一點都有均等機會被抽中。</li>" +
          "<li><strong>抽樣誤差 (sampling error)：</strong>有限樣本的結果難免因隨機機率而與真實種群大小略有差異。隨機抽樣能消除偏差，而增加樣本數目則可減少抽樣誤差。</li></ul>"
        )
      },

      {
        ref: "C4.1.3",
        ahl: false,
        heading: L("Random quadrat sampling for sessile organisms", "固着性生物に対するランダムコドラート法", "固着生物的隨機樣方抽樣"),
        body: L(
          "<p><strong>Quadrat sampling</strong> is used to estimate the population size of <strong>sessile</strong> (immobile or very slow-moving) organisms such as wildflowers, grasses, mosses, barnacles and limpets.</p>" +
          "<ol><li>Map the study area as a grid and pick at least 10–20 sampling sites using random coordinates.</li>" +
          "<li>Place a square frame of known area (a <strong>quadrat</strong>, e.g. 0.5 m × 0.5 m = 0.25 m<sup>2</sup> or 1 m × 1 m = 1 m<sup>2</sup>) at each coordinate.</li>" +
          "<li>Count the number of individuals of the target species inside each quadrat (following a consistent rule for plants touching the border, such as counting top and left edges only).</li>" +
          "<li>Calculate the <strong>mean density</strong> per quadrat (or per m<sup>2</sup>) and multiply by the total habitat area:</li></ol>" +
          "<p><strong>Estimated total population = mean density (individuals per m<sup>2</sup>) × total area (m<sup>2</sup>)</strong></p>" +
          "<p><em>Worked example:</em> Twelve 1 m<sup>2</sup> quadrats in a 400 m<sup>2</sup> meadow give a mean of 6.5 dandelions per m<sup>2</sup>. Estimated population = 6.5 × 400 = <strong>2600 dandelions</strong>.</p>" +
          "<p><strong>Standard deviation (SD):</strong> calculating the standard deviation of the quadrat counts shows how spread out the data are around the mean. A small SD indicates a fairly even distribution and high precision; a large SD suggests the organisms are clumped in patches (or that more quadrats are needed).</p>",
          "<p><strong>コドラート法 (quadrat sampling)</strong> は、野草、イネ科植物、コケ、フジツボ、カサガイなどの<strong>固着性 (sessile)</strong>（動かない、またはごくゆっくりしか動かない）生物の個体群サイズを推定する方法です。</p>" +
          "<ol><li>調査地を格子状に設定し、無作為座標を使って少なくとも10〜20か所の地点を決めます。</li>" +
          "<li>各地点に既知の面積の方形枠 (<strong>コドラート (quadrat)</strong>、例：0.5 m × 0.5 m = 0.25 m<sup>2</sup>、または 1 m × 1 m = 1 m<sup>2</sup>) を置きます。</li>" +
          "<li>各コドラート内の対象種の個体数を数えます（枠線に触れる個体は「上辺と左辺のみ数える」など一定の規則を決めます）。</li>" +
          "<li>1 m<sup>2</sup>あたりの<strong>平均密度 (mean density)</strong> を計算し、生息地の総面積を掛けます。</li></ol>" +
          "<p><strong>推定個体群サイズ ＝ 平均密度 (個体 / m<sup>2</sup>) × 総面積 (m<sup>2</sup>)</strong></p>" +
          "<p><em>計算例：</em>面積 400 m<sup>2</sup> の草地で 1 m<sup>2</sup> のコドラートを12個調べたところ、タンポポの平均密度が 6.5 個体 / m<sup>2</sup> でした。推定個体数 ＝ 6.5 × 400 ＝ <strong>2600 本</strong>となります。</p>" +
          "<p><strong>標準偏差 (standard deviation, SD)：</strong>コドラートごとの個体数のばらつきを示します。SD が小さければ分布が均一で精度が高く、SD が大きければ生物が塊状 (パッチ状) に分布している（または標本数を増やす必要がある）ことが分かります。</p>",
          "<p><strong>樣方抽樣 (quadrat sampling)</strong> 用於估算<strong>固着 (sessile)</strong>（不能移動或移動極慢）生物的種群大小，例如野花、草類、苔蘚、藤壺和帽貝。</p>" +
          "<ol><li>把研究區畫成網格，利用隨機坐標選出至少 10–20 個抽樣點。</li>" +
          "<li>在每個坐標放置已知面積的正方形框 (<strong>樣方 (quadrat)</strong>，例如 0.5 m × 0.5 m = 0.25 m<sup>2</sup> 或 1 m × 1 m = 1 m<sup>2</sup>)。</li>" +
          "<li>數算每個樣方內目標物種的個體數目（須訂立一致規則處理壓在邊線上的個體，例如只數上邊和左邊）。</li>" +
          "<li>計算每平方米的<strong>平均密度 (mean density)</strong>，再乘以生境總面積：</li></ol>" +
          "<p><strong>估算種群總數 = 平均密度 (個體 / m<sup>2</sup>) × 總面積 (m<sup>2</sup>)</strong></p>" +
          "<p><em>計算例子：</em>在面積 400 m<sup>2</sup> 的草地上放置 12 個 1 m<sup>2</sup> 樣方，平均每 m<sup>2</sup> 有 6.5 株蒲公英。估算種群總數 = 6.5 × 400 = <strong>2600 株</strong>。</p>" +
          "<p><strong>標準差 (standard deviation, SD)：</strong>計算各樣方計數的標準差，可反映數據相對於平均值的離散程度。SD 細代表分佈較均勻、精確度較高；SD 大則代表生物呈斑塊狀聚集分佈（或需要增加樣方數目）。</p>"
        )
      },

      {
        ref: "C4.1.4",
        ahl: false,
        heading: L("Capture–mark–release–recapture and the Lincoln index", "標識再捕法とリンカーン指数", "標誌重捕法與林肯指數"),
        body: L(
          "<p>Quadrats cannot count <strong>motile</strong> animals (such as beetles, woodlice, snails, fish or small mammals) that run, swim or hide. Ecologists instead use <strong>capture–mark–release–recapture</strong> and calculate the <strong>Lincoln index</strong>:</p>" +
          "<ol><li><strong>Capture and mark:</strong> trap a first sample of <strong><em>M</em></strong> individuals, mark each one with a harmless, persistent tag (such as non-toxic paint, a leg ring or ear tag), and release them back into the habitat.</li>" +
          "<li><strong>Allow mixing:</strong> wait long enough for marked animals to mix randomly throughout the population.</li>" +
          "<li><strong>Recapture:</strong> trap a second sample of <strong><em>n</em></strong> individuals in total, and count how many of them (<strong><em>m</em></strong>) carry the mark from the first capture.</li></ol>" +
          "<p>Assuming the proportion of marked animals in the second sample matches the proportion in the whole population:</p>" +
          "<p><strong><em>N</em> = (<em>M</em> × <em>n</em>) ÷ <em>m</em></strong></p>" +
          "<ul><li><strong><em>N</em></strong> = estimated total population size</li>" +
          "<li><strong><em>M</em></strong> = number of individuals caught, marked and released in the first sample</li>" +
          "<li><strong><em>n</em></strong> = total number of individuals caught in the second sample (marked + unmarked)</li>" +
          "<li><strong><em>m</em></strong> = number of marked individuals recaptured in the second sample</li></ul>" +
          "<p><em>Worked example:</em> 50 snails are marked and released (<em>M</em> = 50). Next week, 40 snails are caught (<em>n</em> = 40), of which 10 are marked (<em>m</em> = 10). Estimated population <em>N</em> = (50 × 40) ÷ 10 = <strong>200 snails</strong>.</p>" +
          "<p><strong>Five assumptions required for the Lincoln index to be valid:</strong></p>" +
          "<ol><li><strong>Closed population:</strong> no significant immigration, emigration, births or deaths occur between the first and second captures.</li>" +
          "<li><strong>Equal (random) mixing:</strong> marked individuals disperse and mix randomly into the whole population before recapture.</li>" +
          "<li><strong>Marks are harmless:</strong> marking does not injure the animal, slow it down, or make it easier for predators to spot.</li>" +
          "<li><strong>Marks are persistent:</strong> marks do not wash off, fade, fall off or get lost through moulting before the second sample.</li>" +
          "<li><strong>Equal catchability:</strong> marked and unmarked animals have the same chance of being caught (animals do not become \"trap-happy\" for bait or \"trap-shy\" after a stressful first capture).</li></ol>",
          "<p>動き回る<strong>移動性 (motile)</strong> の動物（甲虫、ワラジムシ、カタツムリ、魚、小型哺乳類など）はコドラートでは数えられません。そこで<strong>標識再捕法 (capture–mark–release–recapture)</strong> を行い、<strong>リンカーン指数 (Lincoln index)</strong> で推定します。</p>" +
          "<ol><li><strong>捕獲と標識：</strong>最初の標本として <strong><em>M</em></strong> 個体を捕獲し、無害で落ちない印（無毒のペイント、足環、耳標など）を付けて生息地に放します。</li>" +
          "<li><strong>混合：</strong>標識個体が個体群全体の中に無作為に混ざるのに十分な時間を置きます。</li>" +
          "<li><strong>再捕獲：</strong>2回目の標本として合計 <strong><em>n</em></strong> 個体を捕獲し、その中に最初の印が付いた個体 (<strong><em>m</em></strong>) が何個体いるかを数えます。</li></ol>" +
          "<p>2回目の標本における標識個体の割合が、個体群全体での割合と等しいと仮定すると、次の式になります。</p>" +
          "<p><strong><em>N</em> ＝ (<em>M</em> × <em>n</em>) ÷ <em>m</em></strong></p>" +
          "<ul><li><strong><em>N</em></strong> ＝ 推定総個体数</li>" +
          "<li><strong><em>M</em></strong> ＝ 1回目に捕獲・標識して放した個体数</li>" +
          "<li><strong><em>n</em></strong> ＝ 2回目に捕獲した総個体数 (標識あり＋なし)</li>" +
          "<li><strong><em>m</em></strong> ＝ 2回目で再捕獲された標識個体数</li></ul>" +
          "<p><em>計算例：</em>カタツムリ50個体に標識して放しました (<em>M</em> = 50)。翌週40個体を捕獲し (<em>n</em> = 40)、そのうち10個体に標識がありました (<em>m</em> = 10)。推定個体数 <em>N</em> ＝ (50 × 40) ÷ 10 ＝ <strong>200 個体</strong>です。</p>" +
          "<p><strong>リンカーン指数が成り立つための5つの前提条件：</strong></p>" +
          "<ol><li><strong>閉鎖個体群 (closed population)：</strong>1回目と2回目の捕獲の間に、顕著な移入・移出・出生・死亡が起こらない。</li>" +
          "<li><strong>均等な混合 (random mixing)：</strong>再捕獲の前に、標識個体が個体群全体に無作為に混ざる。</li>" +
          "<li><strong>標識が無害：</strong>標識が動物を傷つけたり、動きを鈍らせたり、捕食者に見つかりやすくしたりしない。</li>" +
          "<li><strong>標識が落ちない (持続的)：</strong>再捕獲前に標識が洗い流されたり、消えたり、脱皮で失われたりしない。</li>" +
          "<li><strong>捕獲されやすさが等しい：</strong>標識個体と非標識個体が同じ確率で捕獲される（餌目当てで「わな好き (trap-happy)」になったり、警戒して「わな嫌い (trap-shy)」になったりしない）。</li></ol>",
          "<p>會跑動、游泳或躲藏的<strong>活動性 (motile)</strong> 動物（例如甲蟲、潮蟲、蝸牛、魚或小型哺乳動物）不能用樣方計數。生態學家改用<strong>標誌重捕法 (capture–mark–release–recapture)</strong> 並計算<strong>林肯指數 (Lincoln index)</strong>：</p>" +
          "<ol><li><strong>捕捉與標誌：</strong>捕捉第一批共 <strong><em>M</em></strong> 隻個體，以無害且持久的標記（如無毒油漆、腳環或耳標）標記後放回生境。</li>" +
          "<li><strong>混合：</strong>給予足夠時間讓已標記個體隨機混入整個種群。</li>" +
          "<li><strong>重捕：</strong>捕捉第二批共 <strong><em>n</em></strong> 隻個體，點算當中帶有第一次標記的個體數目 (<strong><em>m</em></strong>)。</li></ol>" +
          "<p>假設第二批樣本中被標記個體所佔比例，與整個種群中的比例相同：</p>" +
          "<p><strong><em>N</em> = (<em>M</em> × <em>n</em>) ÷ <em>m</em></strong></p>" +
          "<ul><li><strong><em>N</em></strong> = 估算種群總數</li>" +
          "<li><strong><em>M</em></strong> = 第一次捕捉、標記並放回的個體數</li>" +
          "<li><strong><em>n</em></strong> = 第二次捕捉的總個體數（包括有標記及無標記）</li>" +
          "<li><strong><em>m</em></strong> = 第二次捕捉中重捕到的已標記個體數</li></ul>" +
          "<p><em>計算例子：</em>標記並放回 50 隻蝸牛 (<em>M</em> = 50)。一星期後捕捉 40 隻蝸牛 (<em>n</em> = 40)，當中有 10 隻帶有標記 (<em>m</em> = 10)。估算種群總數 <em>N</em> = (50 × 40) ÷ 10 = <strong>200 隻</strong>。</p>" +
          "<p><strong>林肯指數成立的五項假設：</strong></p>" +
          "<ol><li><strong>封閉種群 (closed population)：</strong>兩次捕捉之間沒有顯著遷入、遷出、出生或死亡。</li>" +
          "<li><strong>均勻隨機混合：</strong>已標記個體在重捕前能完全隨機混入整個種群。</li>" +
          "<li><strong>標記無害：</strong>標記不會傷害動物、影響其活動，或令牠更容易被捕食者發現。</li>" +
          "<li><strong>標記持久：</strong>標記在重捕前不會脫落、被水洗掉、褪色或因蛻皮而遺失。</li>" +
          "<li><strong>被捕機率均等：</strong>有標記和無標記個體被捕的機會相同（動物不會因誘餌而變得「喜陷」，也不會因受驚而變得「避陷」）。</li></ol>"
        ),
        examTip: L(
          "Think about direction of error if an assumption fails: if marks wash off or animals become trap-shy, m is smaller, so N = (M × n) ÷ m overestimates population size. If marked animals stay near the trap (trap-happy), m is larger, so N underestimates.",
          "前提条件が崩れたときの誤差の向きを押さえましょう。標識が落ちたりわな嫌いになったりすると m が小さくなり、N = (M × n) ÷ m は過大評価になります。わなの近くに留まる (わな好き) と m が大きくなり過小評価になります。",
          "留意假設失效時的誤差方向：若標記脫落或動物避陷，m 會變小，令 N = (M × n) ÷ m 高估種群大小；若動物喜陷，m 會變大，令 N 低估。"
        )
      },

      {
        ref: "C4.1.5",
        ahl: false,
        heading: L("Carrying capacity (K) and limited resources", "環境収容力 (K) と限られた資源", "環境承載力 (K) 與有限資源"),
        body: L(
          "<p>No population can grow without limit for ever. Every environment has a <strong>carrying capacity (<em>K</em>)</strong>: the maximum population size of a species that a given environment can support sustainably over time.</p>" +
          "<p>Carrying capacity is set by competition for <strong>limited resources</strong>, including:</p>" +
          "<ul><li><strong>Food / organic nutrients</strong> (for heterotrophs)</li>" +
          "<li><strong>Water</strong> (for terrestrial plants and animals)</li>" +
          "<li><strong>Light</strong> and <strong>mineral nutrients</strong> such as nitrate and phosphate (for plants and algae)</li>" +
          "<li><strong>Space, nesting sites and shelter</strong> (such as burrows, territories or attachment surfaces on a rocky shore)</li></ul>" +
          "<p>When population size is well below <em>K</em>, each individual gets plenty of resources and reproduction outpaces mortality. As the population approaches <em>K</em>, individuals compete harder for the shrinking share of resources per individual, slowing growth until births and deaths balance.</p>",
          "<p>どの個体群も永遠に増え続けることはできません。環境にはそれぞれ<strong>環境収容力 (carrying capacity, <em>K</em>)</strong> があり、その環境が長期的に持続して支えられる最大の個体群サイズを意味します。</p>" +
          "<p>環境収容力は、次のような<strong>限られた資源</strong>をめぐる競争によって決まります。</p>" +
          "<ul><li><strong>食物・有機栄養素</strong>（従属栄養生物にとって）</li>" +
          "<li><strong>水</strong>（陸上の植物や動物にとって）</li>" +
          "<li><strong>光</strong>と硝酸塩・リン酸塩などの<strong>無機養分</strong>（植物や藻類にとって）</li>" +
          "<li><strong>空間、営巣場所、隠れ家</strong>（巣穴、縄張り、岩礁海岸の付着面など）</li></ul>" +
          "<p>個体数が <em>K</em> より十分少ないときは1個体あたりの資源が豊富で、出生率が死亡率を上回ります。個体数が <em>K</em> に近づくにつれ、1個体あたりの資源が減って競争が激しくなり、やがて出生と死亡がつり合って増加が止まります。</p>",
          "<p>沒有任何種群能永遠無限增長。每個環境都有一個<strong>環境承載力 (carrying capacity, <em>K</em>)</strong>，即該環境能長期可持續地支持某物種的最大種群大小。</p>" +
          "<p>環境承載力由爭奪<strong>有限資源</strong>的競爭所決定，包括：</p>" +
          "<ul><li><strong>食物／有機養分</strong>（對異養生物而言）</li>" +
          "<li><strong>水分</strong>（對陸生植物與動物而言）</li>" +
          "<li><strong>光線</strong>以及硝酸鹽、磷酸鹽等<strong>礦物質養分</strong>（對植物與藻類而言）</li>" +
          "<li><strong>空間、築巢地點與庇護所</strong>（例如洞穴、領地或岩岸的附着表面）</li></ul>" +
          "<p>當種群數量遠低於 <em>K</em> 時，每個個體都能獲得充足資源，出生率高於死亡率；當種群接近 <em>K</em> 時，個體對有限資源的競爭加劇，增長逐漸放緩，直至出生與死亡達到平衡。</p>"
        )
      },

      {
        ref: "C4.1.6",
        ahl: false,
        heading: L("Density-dependent negative feedback vs density-independent factors", "密度依存的な負のフィードバックと密度非依存要因", "密度依賴負反饋與密度無關因素"),
        body: L(
          "<p>Population size fluctuates around <em>K</em> because of <strong>negative feedback</strong> exerted by <strong>density-dependent factors</strong>. A factor is <strong>density-dependent</strong> if its impact intensifies as population density increases (and weakens when density falls):</p>" +
          "<ul><li><strong>Intraspecific competition:</strong> higher density leaves less food, light or territory per individual, lowering birth rates and increasing starvation.</li>" +
          "<li><strong>Infectious disease and parasites:</strong> pathogens spread much more rapidly when hosts are crowded closely together.</li>" +
          "<li><strong>Predation:</strong> predators encounter and catch prey more easily, or congregate where prey density is high.</li>" +
          "<li><strong>Accumulation of toxic waste:</strong> metabolic wastes (such as ethanol in yeast cultures or ammonia in dense fish tanks) poison individuals faster at high density.</li></ul>" +
          "<p>If a population overshoots <em>K</em>, these factors rise and push numbers back down; if it drops below <em>K</em>, they relax and allow recovery.</p>" +
          "<p><strong>Contrast with density-independent factors:</strong> abiotic events such as <strong>sudden frost, wildfire, flood, hurricane or drought</strong> kill a similar proportion of individuals regardless of whether the population is sparse or crowded. Because their severity does not depend on population density, they cause sudden drops rather than negative-feedback regulation around <em>K</em>.</p>",
          "<p>個体群サイズは、<strong>密度依存要因 (density-dependent factors)</strong> による<strong>負のフィードバック (negative feedback)</strong> の働きで <em>K</em> の周囲に保たれます。密度依存要因とは、個体群密度が高くなるほど影響が強まり、密度が下がると弱まる要因です。</p>" +
          "<ul><li><strong>種内競争：</strong>密度が高いほど1個体あたりの食物・光・縄張りが減り、出生率が下がって餓死が増えます。</li>" +
          "<li><strong>感染症と寄生虫：</strong>宿主が密集するほど病原体がすばやく広がります。</li>" +
          "<li><strong>捕食：</strong>被食者の密度が高いと、捕食者は獲物を見つけて捕らえやすくなります。</li>" +
          "<li><strong>有毒な老廃物の蓄積：</strong>代謝産物（酵母培養液中のエタノールや過密な水槽のアンモニアなど）が高密度ほど急速に蓄積して個体を害します。</li></ul>" +
          "<p>個体数が <em>K</em> を超えるとこれらの要因が強まって数を引き戻し、<em>K</em> を下回ると弱まって回復させます。</p>" +
          "<p><strong>密度非依存要因 (density-independent factors) との対比：</strong><strong>遅霜、山火事、洪水、台風、干ばつ</strong>などの非生物的出来事は、個体群が疎でも密でも同じような割合で個体を死亡させます。影響の強さが密度に依存しないため、<em>K</em> を中心とした負のフィードバック制御は行いません。</p>",
          "<p>種群大小能維持在 <em>K</em> 附近波動，是因為<strong>密度依賴因素 (density-dependent factors)</strong> 發揮<strong>負反饋 (negative feedback)</strong> 調節作用。當種群密度上升時影響加劇（密度下降時影響減弱）的因素稱為密度依賴因素：</p>" +
          "<ul><li><strong>種內競爭：</strong>密度愈高，每個個體分配到的食物、光線或領地愈少，導致出生率下降、死亡率上升。</li>" +
          "<li><strong>傳染病與寄生蟲：</strong>個體擠迫時，病原體和寄生蟲更容易迅速傳播。</li>" +
          "<li><strong>捕食：</strong>獵物密度高時，捕食者更容易遇見和捕獲獵物。</li>" +
          "<li><strong>有毒代謝廢物累積：</strong>例如酵母培養液中的乙醇或高密度魚缸中的氨，在密度高時會更快毒害個體。</li></ul>" +
          "<p>當種群數量高於 <em>K</em> 時，這些因素增強並壓低種群數量；低於 <em>K</em> 時則減弱，讓種群回升。</p>" +
          "<p><strong>對比密度無關因素 (density-independent factors)：</strong><strong>突如其來的嚴霜、山火、洪水、颱風或乾旱</strong>等非生物災害，無論種群稀疏還是擠迫，都會造成相若比例的死亡。由於其強度不取決於密度，它們只會令數量驟降，而不會把種群負反饋調節在 <em>K</em> 附近。</p>"
        )
      },

      {
        ref: "C4.1.7–8",
        ahl: false,
        widget: "population-dynamics",
        widgetOptions: { tab: 0 },
        heading: L("Sigmoid population growth curves and modelling with yeast or duckweed", "S字型成長曲線と酵母・ウキクサを用いたモデル化", "S形種群增長曲線與酵母或浮萍實驗模擬"),
        body: {
          en: "<p>When a small population colonises a new habitat with abundant resources, population size plotted against time typically follows a <strong>sigmoid (S-shaped) growth curve</strong> with three phases:</p>" +
            "<ol><li><strong>Exponential (log) phase:</strong> numbers increase rapidly at an accelerating rate. Resources are plentiful, waste is minimal, and birth/division rate far exceeds death rate.</li>" +
            "<li><strong>Transitional phase:</strong> resources begin to run short, waste builds up, and disease or predation rises. Growth continues, but at a progressively slower rate as natality falls and/or mortality increases.</li>" +
            "<li><strong>Plateau (stationary) phase:</strong> population size levels off and fluctuates around the carrying capacity (<em>K</em>), where birth rate approximately equals death rate (net growth ≈ 0).</li></ol>" +
            "<p><strong>Testing for exponential growth with a logarithmic y-axis:</strong> if population size <em>N</em> is truly growing exponentially (multiplying by a constant factor per unit time), plotting <strong>log<sub>10</sub> <em>N</em> against time</strong> produces a <strong>straight line</strong> with a constant positive slope. As soon as density-dependent limits slow the growth rate, the log plot bends away from the straight line towards a horizontal plateau at log<sub>10</sub> <em>K</em>.</p>" +
            growthCurvesSvg("en") +
            "<p><strong>Experimental modelling (C4.1.8):</strong> you can collect real sigmoid growth data in the laboratory using organisms with short generation times:</p>" +
            "<ul><li><strong>Yeast (<em>Saccharomyces cerevisiae</em>):</strong> inoculated into a sterile glucose nutrient broth at a controlled temperature (e.g. 25–30 °C). Population density is sampled at regular intervals by counting cells under a microscope with a <strong>haemocytometer</strong> or by measuring broth turbidity (absorbance) with a colorimeter. (Note: in a closed flask where nutrients are not replaced and ethanol accumulates, yeast eventually declines after the plateau.)</li>" +
            "<li><strong>Duckweed (<em>Lemna</em>):</strong> a tiny floating aquatic plant placed on standard mineral nutrient solution under constant light and temperature. Count total floating fronds (or measure leaf area) every 2–3 days until crowding and nutrient depletion produce a plateau at <em>K</em>.</li></ul>" +
            "<p>Use Tab 1 of the interactive simulator below to vary the intrinsic growth rate and carrying capacity (<em>K</em>), compare linear and log<sub>10</sub> plots, and explore experimental data.</p>",
          ja: "<p>少数の個体が資源豊富な新しい生息地に定着すると、時間に対する個体数グラフは一般に3つの相からなる <strong>S字型 (シグモイド) 成長曲線 (sigmoid growth curve)</strong> を描きます。</p>" +
            "<ol><li><strong>指数関数的増加期 (対数期、exponential phase)：</strong>資源が豊富で老廃物も少なく、出生 (分裂) 率が死亡率を大きく上回るため、個体数が加速度的に増えます。</li>" +
            "<li><strong>移行期 (transitional phase)：</strong>資源が不足し始め、老廃物の蓄積や病気・捕食が増えます。個体数はまだ増えますが、出生率の低下や死亡率の上昇により増加速度は次第に遅くなります。</li>" +
            "<li><strong>平衡期 (定常期、plateau phase)：</strong>出生率と死亡率がほぼつり合い (純増加 ≈ 0)、個体数は環境収容力 (<em>K</em>) の周りでほぼ一定になります。</li></ol>" +
            "<p><strong>対数縦軸による指数関数的増加の検定：</strong>個体数 <em>N</em> が本当に指数関数的に増加している（一定時間ごとに一定の倍率で増える）なら、縦軸を <strong>log<sub>10</sub> <em>N</em> として時間に対してプロットすると直線</strong>になります。密度依存的な制限が働き始めると、対数グラフは直線から外れて横ばい (log<sub>10</sub> <em>K</em>) へ向かいます。</p>" +
            growthCurvesSvg("ja") +
            "<p><strong>実験によるモデル化 (C4.1.8)：</strong>世代時間が短い生物を使って、実験室で実際のS字型成長データを集めることができます。</p>" +
            "<ul><li><strong>酵母 (<em>Saccharomyces cerevisiae</em>)：</strong>一定温度 (例：25〜30 °C) の滅菌グルコース液体培地に接種し、一定時間ごとに<strong>血球計算板 (haemocytometer)</strong> での顕微鏡計数や比色計での濁度 (吸光度) 測定で密度を記録します。（密閉フラスコで栄養を補給しない場合は、平衡期の後に減少期に入ります。）</li>" +
            "<li><strong>ウキクサ (<em>Lemna</em>)：</strong>一定光量・一定温度の無機栄養液に浮かべ、2〜3日ごとに葉状体 (frond) の数または被覆面積を数えます。水面が混み合い養分が減ると <em>K</em> で平衡期に達します。</li></ul>" +
            "<p>下のインタラクティブ (タブ1) で内的自然増加率と環境収容力 (<em>K</em>) を変え、通常軸と対数軸の違いや実験データを確かめてみましょう。</p>",
          zh: "<p>當少數個體進入資源充裕的新生境時，種群大小隨時間的變化通常呈三階段的 <strong>S形增長曲線 (sigmoid growth curve)</strong>：</p>" +
            "<ol><li><strong>指數增長期 (對數期，exponential phase)：</strong>資源充足、廢物極少，出生（或分裂）率遠高於死亡率，數目以愈來愈快的速度倍增。</li>" +
            "<li><strong>過渡期 (transitional phase)：</strong>資源開始短缺，廢物累積，疾病或捕食增加；種群仍繼續增長，但因出生率下降及／或死亡率上升，增長速率逐漸減慢。</li>" +
            "<li><strong>平穩期 (plateau phase)：</strong>種群大小穩定下來並在環境承載力 (<em>K</em>) 附近波動，此時出生率約等於死亡率（淨增長 ≈ 0）。</li></ol>" +
            "<p><strong>以對數縱軸檢驗指數增長：</strong>若種群大小 <em>N</em> 真正呈指數增長（每單位時間乘以固定倍數），把 <strong>log<sub>10</sub> <em>N</em> 對時間作圖</strong>會得出斜率固定的<strong>直線</strong>。一旦密度依賴的限制減慢增長速率，對數圖便會偏離直線，彎向 log<sub>10</sub> <em>K</em> 的水平高原。</p>" +
            growthCurvesSvg("zh") +
            "<p><strong>實驗模擬 (C4.1.8)：</strong>可用世代時間短的生物在實驗室收集實際的S形增長數據：</p>" +
            "<ul><li><strong>酵母 (<em>Saccharomyces cerevisiae</em>)：</strong>接種於恆溫（如 25–30 °C）的無菌葡萄糖培養液中，定時用<strong>血球計數板 (haemocytometer)</strong> 在顯微鏡下點算細胞密度，或用比色計量度混濁度（吸光度）。（註：在密封燒瓶中若不補充養分且乙醇累積，酵母在平穩期後會進入衰退期。）</li>" +
            "<li><strong>浮萍 (<em>Lemna</em>)：</strong>置於恆定光照和溫度的標準礦物質營養液中，每隔 2–3 天數算葉狀體 (fronds) 總數或量度覆蓋面積，直至空間擠迫與養分耗盡令增長在 <em>K</em> 趨於平穩。</li></ul>" +
            "<p>使用下面互動模擬器的第 1 個分頁，調校增長率與環境承載力 (<em>K</em>)，比較線性圖與對數圖及實驗數據。</p>"
        },
        examTip: L(
          "When explaining why growth slows in the transitional phase, name the specific limiting factor (e.g. decreasing nutrient concentration, shading, or rising toxic waste), not just \"more competition\".",
          "移行期で増加が遅くなる理由を問われたら、単に「競争が増える」だけでなく、具体的な制限要因（栄養塩の枯渇、遮光、老廃物の蓄積など）を挙げましょう。",
          "解釋過渡期增長放緩時，要指明具體限制因素（如養分耗盡、遮光、有毒廢物累積），不要只籠統寫「競爭加劇」。"
        )
      },

      {
        ref: "C4.1.9",
        ahl: false,
        heading: L("Intraspecific competition vs cooperation", "種内関係における競争と協力", "種內關係：競爭與合作"),
        body: L(
          "<p>Individuals of the <strong>same species</strong> have almost identical resource needs, so <strong>intraspecific relationships</strong> can involve either competition or cooperation:</p>" +
          "<ul><li><strong>Intraspecific competition:</strong> individuals compete for limited <strong>food, water, light, soil minerals, territory or mates</strong>. Competition grows fiercer at high population density, limiting population size and favouring individuals with advantageous inherited traits (natural selection). Examples include saplings shading one another in a woodland and male red deer fighting for mates.</li>" +
          "<li><strong>Intraspecific cooperation:</strong> individuals work together in ways that improve survival or reproductive success for group members:<ul>" +
          "<li><em>Cooperative hunting:</em> packs of wolves, African wild dogs or pods of orcas coordinate to catch prey larger or faster than one individual could catch alone.</li>" +
          "<li><em>Group defence and vigilance:</em> meerkats take turns keeping watch for eagles; musk oxen form a defensive ring with horns facing outward around calves.</li>" +
          "<li><em>Huddling for warmth:</em> emperor penguins crowd together and rotate positions during Antarctic blizzards to conserve heat.</li>" +
          "<li><em>Cooperative parental care:</em> elephants, meerkats and social insects share care and feeding of offspring.</li></ul></li></ul>",
          "<p><strong>同じ種</strong>の個体どうしは必要な資源がほぼ同じであるため、<strong>種内関係 (intraspecific relationships)</strong> には競争と協力の両方が見られます。</p>" +
          "<ul><li><strong>種内競争 (intraspecific competition)：</strong>個体が限られた<strong>食物、水、光、土壌養分、縄張り、配偶相手</strong>をめぐって競争します。個体群密度が高いほど競争は激しくなり、個体数を制限するとともに、有利な形質をもつ個体を選ぶ自然選択を促します（例：林の中で光を奪い合う幼木、雌をめぐって争うアカシカの雄）。</li>" +
          "<li><strong>種内協力 (intraspecific cooperation)：</strong>群れの個体が協力して生存率や繁殖成功率を高める行動です。<ul>" +
          "<li><em>協力的な狩り：</em>オオカミ、リカオン、シャチなどが連携し、単独では捕らえられない大きな獲物を仕留めます。</li>" +
          "<li><em>集団防御と警戒：</em>ミーアキャットが交代で見張りをしたり、ジャコウウシが子牛を囲んで角を外に向けた防衛陣形をつくったりします。</li>" +
          "<li><em>身を寄せ合う保温 (huddling)：</em>コウテイペンギンが南極の吹雪の中で密集し、位置を交代しながら体温を保ちます。</li>" +
          "<li><em>共同育児：</em>ゾウ、ミーアキャット、社会性昆虫が子育てを分担します。</li></ul></li></ul>",
          "<p><strong>同一物種</strong>的個體對資源的需求幾乎相同，因此<strong>種內關係 (intraspecific relationships)</strong> 既包含競爭，也包含合作：</p>" +
          "<ul><li><strong>種內競爭 (intraspecific competition)：</strong>個體爭奪有限的<strong>食物、水分、光線、礦物質、領地或配偶</strong>。種群密度愈高，競爭愈激烈，從而限制種群大小並推動自然選擇（例如林中幼樹互相遮光、雄性紅鹿爭奪配偶）。</li>" +
          "<li><strong>種內合作 (intraspecific cooperation)：</strong>個體互相協作，提高群體成員的存活率或繁殖成功率：<ul>" +
          "<li><em>合作狩獵：</em>狼群、非洲野犬或虎鯨互相配合，捕獲單獨無法捕殺的大型獵物。</li>" +
          "<li><em>集體防禦與警戒：</em>狐獴輪流站崗警戒天敵；麝牛把牛角朝外圍成防禦圈保護幼牛。</li>" +
          "<li><em>聚攏取暖：</em>皇帝企鵝在南極暴風雪中擠在一起並輪流換位以減少散熱。</li>" +
          "<li><em>合作育幼：</em>象群、狐獴和社會性昆蟲共同照顧和餵養幼體。</li></ul></li></ul>"
        )
      },

      {
        ref: "C4.1.10",
        ahl: false,
        heading: L("Communities in ecosystems", "生態系における群集", "生態系統中的群落"),
        body: L(
          "<p>A <strong>community</strong> consists of <strong>all of the interacting organisms in an ecosystem</strong>. Crucially, a community includes not just the visible plants and animals, but <strong>every living group</strong> sharing that habitat:</p>" +
          "<ul><li><strong>Plants</strong> and <strong>algae</strong> (producers)</li>" +
          "<li><strong>Animals</strong> (consumers and detritivores)</li>" +
          "<li><strong>Fungi</strong> (decomposers and symbionts such as mycorrhizae)</li>" +
          "<li><strong>Bacteria</strong>, <strong>archaea</strong> and <strong>protists</strong> (decomposers, nitrogen fixers, pathogens and plankton)</li></ul>" +
          "<p>Keep the ecological levels clear: a <strong>population</strong> is one species in an area; a <strong>community</strong> is all populations of all species interacting together; an <strong>ecosystem</strong> is the community <em>plus</em> the abiotic (non-living) environment.</p>",
          "<p><strong>群集 (community)</strong> とは、<strong>ある生態系の中で互いに相互作用するすべての生物</strong>の集まりです。目に見える植物や動物だけでなく、その場に生息する<strong>あらゆる生物群</strong>を含みます。</p>" +
          "<ul><li><strong>植物</strong>と<strong>藻類</strong>（生産者）</li>" +
          "<li><strong>動物</strong>（消費者・腐食動物）</li>" +
          "<li><strong>菌類</strong>（分解者や菌根などの共生菌）</li>" +
          "<li><strong>細菌</strong>、<strong>古細菌</strong>、<strong>原生生物</strong>（分解者、窒素固定菌、病原体、プランクトン）</li></ul>" +
          "<p>階層の区別を明確にしておきましょう。<strong>個体群</strong>は1つの種の集まり、<strong>群集</strong>はそこに共存・相互作用するすべての種の集まり、<strong>生態系</strong>は群集に非生物的環境を加えたものです。</p>",
          "<p><strong>群落 (community)</strong> 是指<strong>一個生態系統內所有互相作用的生物</strong>。重要的是，群落不僅包含肉眼可見的植物和動物，還包含生境內<strong>所有生物類群</strong>：</p>" +
          "<ul><li><strong>植物</strong>與<strong>藻類</strong>（生產者）</li>" +
          "<li><strong>動物</strong>（消費者與食碎屑者）</li>" +
          "<li><strong>真菌</strong>（分解者與菌根等共生菌）</li>" +
          "<li><strong>細菌</strong>、<strong>古菌</strong>與<strong>原生生物</strong>（分解者、固氮細菌、病原體與浮游生物）</li></ul>" +
          "<p>分清生態層次：<strong>種群</strong>是同一地區內的單一物種；<strong>群落</strong>是該處所有物種種群互相作用的總和；<strong>生態系統</strong>則是群落<em>加上</em>非生物環境。</p>"
        )
      },

      {
        ref: "C4.1.11",
        ahl: false,
        heading: L("Interspecific relationships in communities", "群集内の種間関係", "群落內的種間關係"),
        body: L(
          "<p>Interactions between individuals of <strong>different species</strong> are called <strong>interspecific relationships</strong>. The IB guide requires six categories, each defined by whether partner A and partner B benefit (<strong>+</strong>) or are harmed (<strong>−</strong>):</p>" +
          "<table><tr><th>Relationship</th><th>Effect (A / B)</th><th>Description and example</th></tr>" +
          "<tr><td><strong>Herbivory</strong></td><td>+ / −</td><td>An animal (herbivore) feeds on a plant or alga, usually without killing the whole plant (e.g. rabbits grazing clover; aphids sucking phloem sap).</td></tr>" +
          "<tr><td><strong>Predation</strong></td><td>+ / −</td><td>A predator hunts, kills and eats another animal (prey) (e.g. Canadian lynx eating snowshoe hare; owls eating voles).</td></tr>" +
          "<tr><td><strong>Interspecific competition</strong></td><td>− / −</td><td>Two species compete for the same limited resource (food, water, light, space), reducing survival or growth of both (e.g. two barnacle species competing for rock space).</td></tr>" +
          "<tr><td><strong>Mutualism</strong></td><td>+ / +</td><td>Both species benefit from living closely or interacting together (e.g. legumes and <em>Rhizobium</em>; corals and zooxanthellae).</td></tr>" +
          "<tr><td><strong>Parasitism</strong></td><td>+ / −</td><td>A parasite lives on or inside a host, obtaining nutrients at the host's expense, usually without killing it immediately (e.g. tapeworms in mammals; mistletoe on oak trees).</td></tr>" +
          "<tr><td><strong>Pathogenicity</strong></td><td>+ / −</td><td>A pathogen (bacterium, virus, fungus or protist) infects a host and causes disease by damaging host cells or producing toxins (e.g. <em>Mycobacterium tuberculosis</em> in humans; potato blight <em>Phytophthora infestans</em>).</td></tr></table>",
          "<p><strong>異なる種</strong>の個体どうしの相互作用を<strong>種間関係 (interspecific relationships)</strong> といいます。IBガイドでは次の6つの区分を学びます。それぞれ2種 (A / B) が利益 (<strong>+</strong>) を得るか害 (<strong>−</strong>) を受けるかで整理できます。</p>" +
          "<table><tr><th>関係</th><th>影響 (A / B)</th><th>説明と例</th></tr>" +
          "<tr><td><strong>植食 (herbivory)</strong></td><td>+ / −</td><td>動物 (草食動物) が植物や藻類を食べる関係。通常は植物全体を殺さない（例：シロツメクサを食べるウサギ、師管液を吸うアブラムシ）。</td></tr>" +
          "<tr><td><strong>捕食 (predation)</strong></td><td>+ / −</td><td>捕食者が別の動物 (被食者) を殺して食べる関係（例：カンジキウサギを食べるカナダオオヤマネコ）。</td></tr>" +
          "<tr><td><strong>種間競争 (interspecific competition)</strong></td><td>− / −</td><td>2種が同じ限られた資源（食物、水、光、空間）をめぐって争い、双方の成長や生存率が下がる関係（例：岩の付着面を争う2種のフジツボ）。</td></tr>" +
          "<tr><td><strong>相利共生 (mutualism)</strong></td><td>+ / +</td><td>両方の種が利益を得る関係（例：マメ科植物と根粒菌、造礁サンゴと褐虫藻）。</td></tr>" +
          "<tr><td><strong>寄生 (parasitism)</strong></td><td>+ / −</td><td>寄生者が宿主の体内・体表にすみ、宿主をすぐに殺さずに栄養を奪う関係（例：哺乳類腸内のサナダムシ、ヤドリギ）。</td></tr>" +
          "<tr><td><strong>病原性 (pathogenicity)</strong></td><td>+ / −</td><td>病原体（細菌、ウイルス、菌類、原生生物）が宿主に感染し、細胞破壊や毒素によって病気を引き起こす関係（例：ヒトの結核菌、ジャガイモ疫病菌）。</td></tr></table>",
          "<p><strong>不同物種</strong>個體之間的相互作用稱為<strong>種間關係 (interspecific relationships)</strong>。IB 課程指引要求掌握六種關係，可按雙方獲得利益 (<strong>+</strong>) 或受損害 (<strong>−</strong>) 分類：</p>" +
          "<table><tr><th>關係</th><th>影響 (A / B)</th><th>說明與例子</th></tr>" +
          "<tr><td><strong>草食 (herbivory)</strong></td><td>+ / −</td><td>動物（草食動物）取食植物或藻類，通常不會立即殺死整株植物（例如兔吃三葉草、蚜蟲吸食韌皮部汁液）。</td></tr>" +
          "<tr><td><strong>捕食 (predation)</strong></td><td>+ / −</td><td>捕食者獵殺並吃掉另一隻動物（獵物）（例如加拿大猞猁捕食雪兔、貓頭鷹捕食田鼠）。</td></tr>" +
          "<tr><td><strong>種間競爭 (interspecific competition)</strong></td><td>− / −</td><td>兩個物種爭奪相同有限資源（食物、水、光、空間），削弱雙方的生長或存活（例如兩種藤壺爭奪岩石表面空間）。</td></tr>" +
          "<tr><td><strong>互利共生 (mutualism)</strong></td><td>+ / +</td><td>兩個物種從相互作用中雙方都得益（例如豆科植物與根瘤菌、石珊瑚與共生藻）。</td></tr>" +
          "<tr><td><strong>寄生 (parasitism)</strong></td><td>+ / −</td><td>寄生生物住在宿主體內或體表，從宿主獲取養分並損害宿主，通常不會立即殺死宿主（例如哺乳動物腸內的絛蟲、槲寄生）。</td></tr>" +
          "<tr><td><strong>致病性 (pathogenicity)</strong></td><td>+ / −</td><td>病原體（細菌、病毒、真菌或原生生物）感染宿主，透過破壞細胞或釋放毒素引起疾病（例如感染人類的結核分枝桿菌、馬鈴薯晚疫病菌）。</td></tr></table>"
        )
      },

      {
        ref: "C4.1.12",
        ahl: false,
        heading: L("Mutualism: three required examples", "相利共生：必須の3例", "互利共生：三個必修例子"),
        body: L(
          "<p><strong>Mutualism</strong> is an interspecific relationship where <strong>both partners benefit (+ / +)</strong>. You must know all three required IB examples, including the exact benefits gained by <em>both</em> species:</p>" +
          "<table><tr><th>Mutualism</th><th>Partner 1 receives</th><th>Partner 2 receives</th></tr>" +
          "<tr><td><strong>1. Root nodules in Fabaceae (legumes, e.g. peas, clover)</strong><br>Legume plant + <em>Rhizobium</em> bacteria</td><td><strong>Legume receives:</strong> fixed nitrogen in the form of <strong>ammonium ions (NH<sub>4</sub><sup>+</sup>)</strong> converted from atmospheric N<sub>2</sub>, used to make amino acids and proteins in nitrogen-poor soil.</td><td><strong><em>Rhizobium</em> receives:</strong> <strong>sugars (carbohydrates)</strong> from plant photosynthesis as an energy/carbon source, plus a protected <strong>low-oxygen (anaerobic) shelter</strong> inside root nodules (plant leghaemoglobin binds O<sub>2</sub> so nitrogenase works).</td></tr>" +
          "<tr><td><strong>2. Mycorrhizae in Orchidaceae (orchids)</strong><br>Orchid plant + mycorrhizal fungus</td><td><strong>Orchid receives:</strong> <strong>water and mineral ions</strong> (especially phosphate and nitrate) absorbed by fungal hyphae, plus <strong>organic carbon (sugars)</strong> during germination because tiny orchid seeds lack food reserves.</td><td><strong>Fungus receives:</strong> <strong>sugars (carbohydrates)</strong> produced by the orchid once its green leaves begin photosynthesis (and shelter in root cells).</td></tr>" +
          "<tr><td><strong>3. Zooxanthellae in hard corals</strong><br>Coral polyp (animal) + photosynthetic dinoflagellate algae (zooxanthellae)</td><td><strong>Coral polyp receives:</strong> photosynthetic products (<strong>glucose, glycerol, amino acids</strong>), <strong>oxygen (O<sub>2</sub>)</strong> for aerobic respiration, and faster <strong>calcification</strong> to build its calcium carbonate (CaCO<sub>3</sub>) skeleton.</td><td><strong>Zooxanthellae receive:</strong> a safe <strong>shelter</strong> inside coral endoderm cells in shallow sunlit water, <strong>CO<sub>2</sub></strong> from coral respiration, and <strong>nitrogenous and phosphorus wastes</strong> for synthesising proteins and nucleic acids.</td></tr></table>",
          "<p><strong>相利共生 (mutualism)</strong> とは、<strong>両方の種が利益を得る (+ / +)</strong> 種間関係です。IBで必須とされる次の3例について、<em>両者それぞれ</em>が何を受け取るかを正確に押さえましょう。</p>" +
          "<table><tr><th>相利共生の例</th><th>パートナー1が受け取るもの</th><th>パートナー2が受け取るもの</th></tr>" +
          "<tr><td><strong>1. マメ科 (Fabaceae) の根粒 (root nodules)</strong><br>マメ科植物 (エンドウ・クローバーなど) ＋ 根粒菌 (<em>Rhizobium</em>)</td><td><strong>マメ科植物：</strong>根粒菌が大気中の N<sub>2</sub> を固定してつくる<strong>アンモニウムイオン (NH<sub>4</sub><sup>+</sup>)</strong>（アミノ酸やタンパク質の材料になり、窒素の乏しい土壌でも育てる）。</td><td><strong>根粒菌 (<em>Rhizobium</em>)：</strong>植物の光合成による<strong>糖 (炭水化物)</strong> と、根粒内の<strong>低酸素 (嫌気的) なすみか</strong>（植物のレグヘモグロビンが O<sub>2</sub> を結合し、酸素に弱いニトロゲナーゼを守る）。</td></tr>" +
          "<tr><td><strong>2. ラン科 (Orchidaceae) の菌根 (mycorrhizae)</strong><br>ラン科植物 ＋ 菌根菌</td><td><strong>ラン：</strong>菌糸が吸収する<strong>水と無機養分</strong>（特にリン酸塩や硝酸塩）。またランの種子はごく小さく栄養蓄えが乏しいため、発芽初期には菌から<strong>有機炭素 (糖)</strong> も受け取る。</td><td><strong>菌根菌：</strong>ランが緑の葉を伸ばして光合成できるようになると、ランから<strong>糖 (炭水化物)</strong>（および根細胞内のすみか）を受け取る。</td></tr>" +
          "<tr><td><strong>3. 造礁サンゴの褐虫藻 (zooxanthellae)</strong><br>サンゴ虫 (動物) ＋ 光合成を行う渦鞭毛藻 (褐虫藻)</td><td><strong>サンゴ虫：</strong>光合成産物（<strong>グルコース、グリセロール、アミノ酸</strong>）、呼吸に使う<strong>酸素 (O<sub>2</sub>)</strong>、および炭酸カルシウム (CaCO<sub>3</sub>) 骨格をつくる<strong>石灰化の促進</strong>。</td><td><strong>褐虫藻 (zooxanthellae)：</strong>浅瀬の明るい場所での<strong>安全なすみか</strong>（サンゴ内胚葉細胞内）、サンゴの呼吸による <strong>CO<sub>2</sub></strong>、および<strong>窒素・リンを含む老廃物</strong>。</td></tr></table>",
          "<p><strong>互利共生 (mutualism)</strong> 是<strong>雙方都得益 (+ / +)</strong> 的種間關係。你必須掌握以下三個 IB 必修例子，並能準確說出<em>雙方各自</em>獲得的好處：</p>" +
          "<table><tr><th>互利共生例子</th><th>夥伴 1 獲得</th><th>夥伴 2 獲得</th></tr>" +
          "<tr><td><strong>1. 豆科植物 (Fabaceae) 的根瘤 (root nodules)</strong><br>豆科植物（如豌豆、三葉草）+ 根瘤菌 (<em>Rhizobium</em>)</td><td><strong>豆科植物獲得：</strong>根瘤菌把大氣 N<sub>2</sub> 固定而成的<strong>銨離子 (NH<sub>4</sub><sup>+</sup>)</strong>，用來合成氨基酸和蛋白質，使植物能在貧氮土壤生長。</td><td><strong>根瘤菌 (<em>Rhizobium</em>) 獲得：</strong>植物光合作用製造的<strong>糖（碳水化合物）</strong>作為能量和碳源，以及根瘤內受保護的<strong>低氧（厭氧）居所</strong>（植物豆血紅蛋白結合 O<sub>2</sub> 以保護固氮酶）。</td></tr>" +
          "<tr><td><strong>2. 蘭科植物 (Orchidaceae) 的菌根 (mycorrhizae)</strong><br>蘭花 + 菌根真菌</td><td><strong>蘭花獲得：</strong>菌絲吸收的<strong>水分和礦物質離子</strong>（特別是磷酸鹽和硝酸鹽），以及在萌發初期因微小蘭花種子缺乏儲糧而由真菌供應的<strong>有機碳（糖）</strong>。</td><td><strong>菌根真菌獲得：</strong>當蘭花長出綠葉並進行光合作用後，由蘭花供應<strong>糖（碳水化合物）</strong>（以及根細胞內的居所）。</td></tr>" +
          "<tr><td><strong>3. 硬珊瑚（造礁珊瑚）內的共生藻 (zooxanthellae)</strong><br>珊瑚蟲（動物）+ 光合甲藻（共生藻）</td><td><strong>珊瑚蟲獲得：</strong>光合產物（<strong>葡萄糖、甘油、氨基酸</strong>）、有氧呼吸所需的<strong>氧氣 (O<sub>2</sub>)</strong>，以及促進製造碳酸鈣 (CaCO<sub>3</sub>) 骨骼的<strong>鈣化作用</strong>。</td><td><strong>共生藻 (zooxanthellae) 獲得：</strong>在淺水陽光充足處珊瑚內胚層細胞內的<strong>安全居所與保護</strong>、珊瑚呼吸釋出的 <strong>CO<sub>2</sub></strong>，以及<strong>含氮和含磷廢物</strong>。</td></tr></table>"
        ),
        examTip: L(
          "In a mutualism question, never just write \"they help each other\". Name the exact resources traded by BOTH partners (for example, NH₄⁺ vs sugars + anaerobic shelter in root nodules).",
          "相利共生の記述問題では「助け合う」だけで終わらせず、両者がやり取りする具体的な物質（根粒なら NH₄⁺ と 糖・嫌気的環境 など）を必ず書きましょう。",
          "回答互利共生題目時，切勿只寫「互相幫助」，必須具體寫出雙方交換的物質（如根瘤中植物得 NH₄⁺，細菌得糖和低氧居所）。"
        )
      },

      {
        ref: "C4.1.13",
        ahl: false,
        heading: L("Endemic vs invasive species: competition and niche shrinkage", "固有種と侵略的外来種：競争とニッチの縮小", "特有物種與入侵物種：競爭與生態位收窄"),
        body: L(
          "<p>An <strong>endemic species</strong> is a native species found naturally in only one restricted geographical area (such as an island or isolated mountain range). An <strong>invasive alien species</strong> is a non-native species introduced by humans that establishes, spreads rapidly, and harms native organisms or ecosystems.</p>" +
          "<p>Invasive species often outcompete endemic species because:</p>" +
          "<ul><li>In their new habitat, invasive species frequently escape their natural predators, herbivores and pathogens (<strong>enemy release</strong>), so their numbers grow quickly.</li>" +
          "<li>They often reproduce rapidly, tolerate wide conditions, or consume limited resources (food, light, water, nesting sites) more efficiently than native species.</li></ul>" +
          "<p><strong>Impact on the endemic species' niche:</strong> when an invasive competitor takes over shared resources, the endemic species can no longer occupy its full <strong>fundamental niche</strong>. Intense interspecific competition forces the endemic species into a much smaller <strong>realised niche</strong>—or drives it to local extinction through <strong>competitive exclusion</strong> (as when the invasive North American grey squirrel replaced the native red squirrel across most of Britain, or invasive cane toads and lantana displace native species).</p>",
          "<p><strong>固有種 (endemic species)</strong> とは、ある限られた地域（島や孤立した山脈など）だけに自然分布する在来種です。<strong>侵略的外来種 (invasive alien species)</strong> とは、人間によって別の地域から持ち込まれ、定着・急速に広がって在来種や生態系に害を与える非在来種です。</p>" +
          "<p>侵略的外来種が固有種を競争で圧倒しやすい理由は次のとおりです。</p>" +
          "<ul><li>新しい生息地には本来の天敵、草食動物、病原体がいないことが多く、抑制されずに急増できます。</li>" +
          "<li>繁殖が速く、幅広い環境条件に耐え、限られた資源（食物、光、水、営巣場所）を固有種より効率よく奪う場合が多いです。</li></ul>" +
          "<p><strong>固有種のニッチへの影響：</strong>侵略的競争者が共有資源を奪うと、固有種は本来の<strong>基本ニッチ (fundamental niche)</strong> 全体を使えなくなります。激しい種間競争によって固有種の<strong>実現ニッチ (realised niche)</strong> は大幅に縮小し、<strong>競争的排除 (competitive exclusion)</strong> により地域絶滅に至ることもあります（英国で外来種のトウブハイイロリスが在来のキタリスを置き換えた例など）。</p>",
          "<p><strong>特有物種 (endemic species)</strong> 是指自然分佈僅限於單一地理區域（如某島嶼或孤立山脈）的本地物種。<strong>外來入侵物種 (invasive alien species)</strong> 則是經人類活動引入的非本地物種，能迅速建立種群、擴散並損害本地生物或生態系統。</p>" +
          "<p>入侵物種往往在競爭中擊敗特有物種，原因包括：</p>" +
          "<ul><li>在新生境中，入侵物種往往擺脫了原產地的天敵、草食動物和病原體（天敵釋放），得以迅速繁殖擴張。</li>" +
          "<li>牠們通常繁殖快、耐受範圍廣，或比本地種更有效地奪取食物、光線、水分或築巢空間等有限資源。</li></ul>" +
          "<p><strong>對特有物種生態位的影響：</strong>當入侵物種搶佔共有資源時，特有物種便無法使用其全部<strong>基礎生態位 (fundamental niche)</strong>。劇烈的種間競爭會把特有物種的<strong>實現生態位 (realised niche)</strong> 壓縮得更小，甚至透過<strong>競爭排斥 (competitive exclusion)</strong> 導致其局部滅絕（例如入侵英國的北美灰松鼠逐步取代本地歐亞紅松鼠）。</p>"
        )
      },

      {
        ref: "C4.1.14",
        ahl: false,
        heading: L("Testing for interspecific competition", "種間競争を確かめる方法", "檢驗種間競爭的方法"),
        body: L(
          "<p>Seeing two species living separately does not by itself prove they are competing—they might simply prefer different abiotic conditions. Biologists test for <strong>interspecific competition</strong> using three lines of evidence:</p>" +
          "<ol><li><strong>Laboratory experiments:</strong> grow each species alone (control) and together under identical controlled temperature, light and nutrient conditions. In classic experiments with two <em>Paramecium</em> species given the same bacterial food, both thrived alone, but when grown together <em>P. aurelia</em> drove <em>P. caudatum</em> to extinction. Lab studies control variables tightly, though conditions are simpler than nature.</li>" +
          "<li><strong>Field observations by random sampling:</strong> sample many random quadrats in nature and use a chi-squared test (C4.1.15) to detect negative association. This shows real-world patterns, but abiotic differences across quadrats can act as confounding variables.</li>" +
          "<li><strong>Field manipulation (removal experiments):</strong> deliberately remove one species from experimental plots while leaving control plots untouched. In <strong>Joseph Connell's classic barnacle experiment</strong> on rocky shores in Scotland, <em>Chthamalus</em> normally lived only on the upper shore while <em>Balanus</em> lived lower down. When Connell scraped away <em>Balanus</em> from the lower shore, <em>Chthamalus</em> survived and grew well there—proving that interspecific competition with <em>Balanus</em> (not intolerance of submersion) was shrinking <em>Chthamalus</em>'s realised niche.</li></ol>",
          "<p>2つの種が別々の場所で見つかるだけでは、種間競争をしている証明にはなりません（単に好む非生物的条件が違うだけかもしれないからです）。生態学者は次の3つの方法で<strong>種間競争 (interspecific competition)</strong> を検証します。</p>" +
          "<ol><li><strong>実験室での実験：</strong>温度・光・栄養を統一した管理下で、2種を単独培養 (対照) と混合培養で育てます。同じ餌で2種のゾウリムシ (<em>Paramecium</em>) を育てた実験では、単独では両方増えましたが、混合すると一方が他方を排除しました。変数を厳密に制御できますが、自然界より単純化された環境です。</li>" +
          "<li><strong>無作為抽出による野外観察：</strong>自然環境で多数のランダムコドラートを調べ、カイ二乗検定 (C4.1.15) で負の関連を探します。現実のパターンが分かりますが、非生物的環境の違いが交絡要因になり得ます。</li>" +
          "<li><strong>野外での人為的操作 (除去実験、removal experiment)：</strong>実験区から一方の種だけを人為的に取り除き、対照区と比べます。スコットランドの岩礁海岸における<strong>コネル (Connell) のフジツボ実験</strong>では、<em>Chthamalus</em> は通常上部にしかいませんでしたが、下部の <em>Balanus</em> を削り取ると <em>Chthamalus</em> が下部でもよく育ち、種間競争が <em>Chthamalus</em> の実現ニッチを狭めていたことが証明されました。</li></ol>",
          "<p>只看到兩個物種分開生活並不足以證明存在種間競爭——牠們可能只是各自偏好不同的非生物條件。生物學家透過三種途徑檢驗<strong>種間競爭 (interspecific competition)</strong>：</p>" +
          "<ol><li><strong>實驗室實驗：</strong>在受控的温度、光照和養分條件下，把兩個物種分開培養（對照組）及混合培養（實驗組）。例如以相同食物培養兩種草履蟲 (<em>Paramecium</em>)，單獨培養時兩者均生長良好，一起培養時其中一種淘汰另一種。優點是變量控制嚴謹，缺點是比自然界簡化。</li>" +
          "<li><strong>隨機抽樣野外觀察：</strong>在自然生境放置大量隨機樣方，配合卡方檢定 (C4.1.15) 尋找負相關。優點是反映真實自然分佈，但不同樣方之間的非生物差異可能成為干擾變量。</li>" +
          "<li><strong>野外移除實驗 (removal experiment)：</strong>人為地從實驗樣區移走其中一個物種，同時保留未改動的對照區。在<strong>康奈爾 (Connell) 的經典蘇格蘭岩岸藤壺實驗</strong>中，<em>Chthamalus</em> 通常只見於高岸，而 <em>Balanus</em> 在低岸。當康奈爾刮走低岸的 <em>Balanus</em> 後，<em>Chthamalus</em> 得以在低岸存活並生長，證明是與 <em>Balanus</em> 的種間競爭（而非不耐受海水浸沒）把 <em>Chthamalus</em> 的實現生態位收窄至高岸。</li></ol>"
        )
      },

      {
        ref: "C4.1.15",
        ahl: false,
        widget: "population-dynamics",
        widgetOptions: { tab: 1 },
        heading: L("Chi-squared (χ²) test for association between two species", "2種間の関連を調べるカイ二乗 (χ²) 検定", "兩個物種關聯性的卡方 (χ²) 檢定"),
        body: L(
          "<p>Random quadrat sampling records whether two sessile species occur together more often or less often than expected by chance. Ecologists test this using a <strong>chi-squared (χ<sup>2</sup>) test for association</strong> in a <strong>2 × 2 contingency table</strong>.</p>" +
          "<ol><li><strong>State the hypotheses:</strong><ul>" +
          "<li><strong>Null hypothesis (<em>H</em><sub>0</sub>):</strong> There is <strong>no significant association</strong> between Species A and Species B (their distributions are independent).</li>" +
          "<li><strong>Alternative hypothesis (<em>H</em><sub>1</sub>):</strong> There <strong>is a significant association</strong> between Species A and Species B.</li></ul></li>" +
          "<li><strong>Build the 2 × 2 observed table (<em>O</em>):</strong> count quadrats with (1) both A and B present, (2) A only, (3) B only, and (4) neither present, plus row totals, column totals and the grand total <em>N</em>.</li>" +
          "<li><strong>Calculate expected frequencies (<em>E</em>)</strong> for each of the four cells assuming <em>H</em><sub>0</sub> is true:<br><strong><em>E</em> = (row total × column total) ÷ grand total</strong></li>" +
          "<li><strong>Calculate χ<sup>2</sup>:</strong> sum across all four cells:<br><strong>χ<sup>2</sup> = Σ [ (<em>O</em> − <em>E</em>)<sup>2</sup> ÷ <em>E</em> ]</strong></li>" +
          "<li><strong>Find degrees of freedom (<em>df</em>) and critical value:</strong><br><strong><em>df</em> = (number of rows − 1) × (number of columns − 1) = (2 − 1) × (2 − 1) = 1</strong><br>At significance level <strong><em>p</em> = 0.05 (5%)</strong> with <em>df</em> = 1, the critical value is <strong>3.841</strong>.</li>" +
          "<li><strong>Draw your conclusion:</strong><ul>" +
          "<li>If <strong>χ<sup>2</sup> ≥ 3.841</strong> (<em>p</em> ≤ 0.05): <strong>reject <em>H</em><sub>0</sub></strong> and accept <em>H</em><sub>1</sub>. The association is statistically significant. Compare <em>O</em> and <em>E</em> in the \"both present\" cell: if <em>O</em> &gt; <em>E</em>, it is a <strong>positive association</strong> (found together); if <em>O</em> &lt; <em>E</em>, it is a <strong>negative association</strong> (found apart).</li>" +
          "<li>If <strong>χ<sup>2</sup> &lt; 3.841</strong> (<em>p</em> &gt; 0.05): <strong>do not reject <em>H</em><sub>0</sub></strong>. Any difference from expected counts is consistent with chance; there is no significant association.</li></ul></li></ol>" +
          "<p>Try Tab 2 of the interactive tool below to enter your own quadrat counts and see expected values, χ<sup>2</sup>, and the decision step by step.</p>",
          "<p>ランダムコドラート調査では、2種の固着性生物が偶然より多く一緒に見つかるか、あるいは別々に見つかるかを調べます。これには <strong>2 × 2 分割表を用いたカイ二乗 (χ<sup>2</sup>) 検定 (chi-squared test)</strong> を使います。</p>" +
          "<ol><li><strong>仮説を立てる：</strong><ul>" +
          "<li><strong>帰無仮説 (<em>H</em><sub>0</sub>)：</strong>種Aと種Bの分布には<strong>有意な関連がない</strong>（互いに独立である）。</li>" +
          "<li><strong>対立仮説 (<em>H</em><sub>1</sub>)：</strong>種Aと種Bの分布には<strong>有意な関連がある</strong>。</li></ul></li>" +
          "<li><strong>2 × 2 の観測度数表 (<em>O</em>) をつくる：</strong>「両方あり」「Aのみ」「Bのみ」「両方なし」のコドラート数を数え、行の合計・列の合計・総計 <em>N</em> を求めます。</li>" +
          "<li><strong>期待度数 (<em>E</em>) を計算する：</strong>4つの各マスについて、<em>H</em><sub>0</sub> が成り立つと仮定した期待値を求めます。<br><strong><em>E</em> ＝ (行の合計 × 列の合計) ÷ 総計</strong></li>" +
          "<li><strong>χ<sup>2</sup> 値を計算する：</strong>4つのマスすべてについて合計します。<br><strong>χ<sup>2</sup> ＝ Σ [ (<em>O</em> − <em>E</em>)<sup>2</sup> ÷ <em>E</em> ]</strong></li>" +
          "<li><strong>自由度 (<em>df</em>) と臨界値を確認する：</strong><br><strong><em>df</em> ＝ (行数 − 1) × (列数 − 1) ＝ (2 − 1) × (2 − 1) ＝ 1</strong><br>有意水準 <strong><em>p</em> = 0.05 (5%)</strong>、<em>df</em> = 1 のとき、臨界値は <strong>3.841</strong> です。</li>" +
          "<li><strong>結論を出す：</strong><ul>" +
          "<li><strong>χ<sup>2</sup> ≥ 3.841</strong> (<em>p</em> ≤ 0.05) なら <strong><em>H</em><sub>0</sub> を棄却</strong>し、<em>H</em><sub>1</sub> を採択します（有意な関連あり）。「両方あり」のマスで <em>O</em> &gt; <em>E</em> なら<strong>正の関連</strong>（一緒に見られる傾向）、<em>O</em> &lt; <em>E</em> なら<strong>負の関連</strong>（離れて見られる傾向）です。</li>" +
          "<li><strong>χ<sup>2</sup> &lt; 3.841</strong> (<em>p</em> &gt; 0.05) なら <strong><em>H</em><sub>0</sub> を棄却しない</strong>。期待値との差は偶然の範囲内であり、有意な関連があるとはいえません。</li></ul></li></ol>" +
          "<p>下のインタラクティブのタブ2で観測数を変えて、期待度数や χ<sup>2</sup> 値の計算と判定を確かめてみましょう。</p>",
          "<p>隨機樣方抽樣記錄兩個固着生物物種同時出現的頻率，比隨機機率預期的更高還是更低。生態學家使用<strong>2 × 2 列聯表的卡方 (χ<sup>2</sup>) 檢定 (chi-squared test)</strong> 來檢驗：</p>" +
          "<ol><li><strong>寫出假設：</strong><ul>" +
          "<li><strong>虛無假設 (<em>H</em><sub>0</sub>)：</strong>物種 A 與物種 B 之間<strong>沒有顯著關聯</strong>（兩者的分佈互相獨立）。</li>" +
          "<li><strong>備擇假設 (<em>H</em><sub>1</sub>)：</strong>物種 A 與物種 B 之間<strong>有顯著關聯</strong>。</li></ul></li>" +
          "<li><strong>建立 2 × 2 觀察頻數表 (<em>O</em>)：</strong>統計「兩者俱存」、「只有 A」、「只有 B」和「兩者俱缺」的樣方數目，並求出行總和、列總和與總樣方數 <em>N</em>。</li>" +
          "<li><strong>計算預期頻數 (<em>E</em>)：</strong>假設 <em>H</em><sub>0</sub> 成立，計算四個格各自的值：<br><strong><em>E</em> = (行總和 × 列總和) ÷ 總數</strong></li>" +
          "<li><strong>計算 χ<sup>2</sup> 值：</strong>把四個格的值相加：<br><strong>χ<sup>2</sup> = Σ [ (<em>O</em> − <em>E</em>)<sup>2</sup> ÷ <em>E</em> ]</strong></li>" +
          "<li><strong>求自由度 (<em>df</em>) 與臨界值：</strong><br><strong><em>df</em> = (行數 − 1) × (列數 − 1) = (2 − 1) × (2 − 1) = 1</strong><br>在顯著性水平 <strong><em>p</em> = 0.05 (5%)</strong>、<em>df</em> = 1 時，臨界值為 <strong>3.841</strong>。</li>" +
          "<li><strong>得出結論：</strong><ul>" +
          "<li>若 <strong>χ<sup>2</sup> ≥ 3.841</strong> (<em>p</em> ≤ 0.05)：<strong>拒絕 <em>H</em><sub>0</sub></strong> 並接受 <em>H</em><sub>1</sub>（有統計學顯著關聯）。比較「兩者俱存」一格：若 <em>O</em> &gt; <em>E</em> 為<strong>正關聯</strong>（傾向一起出現）；若 <em>O</em> &lt; <em>E</em> 為<strong>負關聯</strong>（傾向分開出現）。</li>" +
          "<li>若 <strong>χ<sup>2</sup> &lt; 3.841</strong> (<em>p</em> &gt; 0.05)：<strong>不拒絕 <em>H</em><sub>0</sub></strong>，觀察值與預期值的差異可由隨機機率解釋，沒有顯著關聯。</li></ul></li></ol>" +
          "<p>可在下方互動工具的第 2 個分頁輸入不同樣方計數，逐步查看預期頻數、χ<sup>2</sup> 值和檢定結論。</p>"
        ),
        examTip: L(
          "In Paper 1B and Paper 2, clearly state whether you reject or do not reject H₀ by comparing your calculated χ² to 3.841 (df = 1, p = 0.05), AND check whether observed \"both present\" is higher or lower than expected before calling it positive or negative association.",
          "検定問題の結論では、計算した χ² 値を臨界値 3.841 (df = 1, p = 0.05) と比較して「H₀ を棄却する／しない」を明記し、「両方あり」の O と E の大小から正か負かも述べましょう。",
          "在試卷 1B 和試卷 2 中，務必把計算出的 χ² 值與 3.841 (df = 1, p = 0.05) 比較以說明是否拒絕 H₀，並比較「兩者俱存」格的 O 與 E，指出是正關聯還是負關聯。"
        )
      },

      {
        ref: "C4.1.16",
        ahl: false,
        heading: L("Predator–prey cycles: Canadian lynx and snowshoe hare", "捕食者・被食者の周期変動：カナダオオヤマネコとカンジキウサギ", "捕食者與獵物週期：加拿大猞猁與雪兔"),
        body: {
          en: "<p>Predator–prey interactions provide a classic example of <strong>density-dependent population control</strong> in animals. In northern boreal forests, the <strong>Canadian lynx</strong> (<em>Lynx canadensis</em>) feeds almost exclusively on the <strong>snowshoe hare</strong> (<em>Lepus americanus</em>). Both populations show regular <strong>~10-year cycles</strong>, with the predator peak lagging <strong>1–2 years behind</strong> the prey peak:</p>" +
            lynxHareSvg("en", false) +
            "<ol><li><strong>Hare numbers rise:</strong> with few predators and plentiful winter twigs/browse, hares reproduce rapidly.</li>" +
            "<li><strong>Lynx numbers follow:</strong> abundant hares let lynx survive winter and raise larger litters, so the lynx population climbs after a 1–2 year lag.</li>" +
            "<li><strong>Hare numbers crash:</strong> heavy predation by many lynx—combined with overgrazing and stress in crowded hares—causes hare numbers to plummet.</li>" +
            "<li><strong>Lynx numbers crash:</strong> with very few hares left, lynx starve and fail to breed, so lynx numbers drop steeply. With low predation, vegetation and hares then recover and the cycle repeats.</li></ol>" +
            "<p><strong>Correlational fur data vs field experiments:</strong> the original ~10-year pattern came from Hudson's Bay Company pelt-trading records (1845–1935). Because fur sales are <strong>correlational</strong> and can reflect trapping effort or pelt prices rather than true population size, ecologists later ran <strong>manipulative field experiments</strong> in the Yukon (adding food and using fences to exclude lynx). Those experiments proved that <strong>both</strong> lynx predation and winter food availability interact to drive the cycle.</p>",
          ja: "<p>捕食者と被食者の関係は、動物の個体群が<strong>密度依存的に制御</strong>される代表例です。北米のタイガでは、<strong>カナダオオヤマネコ (<em>Lynx canadensis</em>)</strong> が主に<strong>カンジキウサギ (<em>Lepus americanus</em>)</strong> を捕食します。両者の個体数は <strong>約10年周期</strong>で増減し、捕食者のピークは被食者のピークより <strong>1〜2年遅れて</strong>現れます。</p>" +
            lynxHareSvg("ja", false) +
            "<ol><li><strong>ウサギの増加：</strong>捕食者が少なく冬の餌 (小枝など) が豊富なため、ウサギが急増します。</li>" +
            "<li><strong>オオヤマネコの追随：</strong>豊富な獲物により冬を生き延びて多くの子を育てられるため、1〜2年遅れてオオヤマネコが増えます。</li>" +
            "<li><strong>ウサギの激減：</strong>増えたオオヤマネコによる強い捕食圧に加え、高密度による食料不足やストレスでウサギが急減します。</li>" +
            "<li><strong>オオヤマネコの激減：</strong>獲物が減って飢えや繁殖失敗が増え、オオヤマネコも急減します。捕食圧が下がると植生とウサギが回復し、周期が繰り返されます。</li></ol>" +
            "<p><strong>相関的な毛皮データと野外実験：</strong>約10年周期はもともとハドソン湾会社の毛皮取引記録から見つかりました。しかし取引数は捕獲努力や毛皮価格にも影響される<strong>相関データ (correlational data)</strong> にすぎません。その後ユーコンで行われた<strong>野外操作実験</strong>（フェンスによる捕食者排除と給餌）により、この周期は捕食者と冬の食料の両方の相互作用で駆動されることが確かめられました。</p>",
          zh: "<p>捕食者與獵物的關係展示了動物種群受<strong>密度依賴負反饋</strong>調控的經典例子。在北方針葉林，<strong>加拿大猞猁 (<em>Lynx canadensis</em>)</strong> 幾乎專以<strong>雪兔 (<em>Lepus americanus</em>)</strong> 為食。兩個種群均呈現約 <strong>10 年為一週期</strong>的規律波動，捕食者的數量高峰通常<strong>滯後於獵物高峰約 1–2 年</strong>：</p>" +
            lynxHareSvg("zh", false) +
            "<ol><li><strong>雪兔上升：</strong>捕食者少而冬季植物枝條充足，雪兔迅速繁殖。</li>" +
            "<li><strong>猞猁隨後上升：</strong>獵物充裕提高猞猁存活率與繁殖率，令猞猁數量在約 1–2 年後攀升。</li>" +
            "<li><strong>雪兔驟降：</strong>大量猞猁的密集捕食，加上高密度下的食物短缺與壓力，使雪兔數目暴跌。</li>" +
            "<li><strong>猞猁驟降：</strong>缺乏雪兔導致猞猁飢餓和繁殖失敗，數量大減；之後捕食壓力下降，植物和雪兔得以恢復，週期重演。</li></ol>" +
            "<p><strong>相關性毛皮數據與野外實驗：</strong>最初的 10 年週期線索來自哈德遜灣公司的毛皮交易紀錄。由於皮毛收購量屬於<strong>相關性數據 (correlational data)</strong>，可能受捕獵人數或皮毛價格影響，生態學家後來在育空進行<strong>野外操控實驗</strong>（以圍欄排除猞猁及額外供糧），證實是猞猁捕食與冬季食物供應共同驅動了週期。</p>"
        },
        examTip: L(
          "Always mention two features of the lynx–hare graph: (1) ~10-year periodicity and (2) the lynx curve peaks and troughs lag slightly behind the hare curve.",
          "ウサギとオオヤマネコのグラフでは、①約10年周期であること、②オオヤマネコの山と谷がウサギより少し遅れること、の2点を必ず述べましょう。",
          "描述猞猁與雪兔圖表時，必提兩項特徵：(1) 約 10 年週期；(2) 猞猁的高峰和低谷稍微滯後於雪兔。"
        )
      },

      {
        ref: "C4.1.17",
        ahl: false,
        heading: L("Top-down and bottom-up control in communities", "群集におけるトップダウン制御とボトムアップ制御", "群落中的由上而下與由下而上控制"),
        body: L(
          "<p>Ecologists describe two contrasting ways in which population sizes across trophic levels are limited in a community:</p>" +
          "<table><tr><th>Control type</th><th>Direction of limitation</th><th>Examples</th></tr>" +
          "<tr><td><strong>Top-down control</strong></td><td>Populations are limited by organisms in <strong>higher trophic levels</strong> (predators, herbivores/grazers, parasites or pathogens).</td><td>Sea otters preying on sea urchins keep urchin numbers low, allowing kelp forests to thrive; removing top predators triggers a trophic cascade.</td></tr>" +
          "<tr><td><strong>Bottom-up control</strong></td><td>Populations are limited from <strong>below</strong> by the supply of <strong>energy or resources</strong> (light, water, mineral nutrients such as nitrate/phosphate, or primary producer biomass).</td><td>Low dissolved phosphate in a lake limits phytoplankton growth, which in turn limits zooplankton and fish populations; shortage of winter browse limits snowshoe hares.</td></tr></table>" +
          "<p>In most real ecosystems, <strong>both top-down and bottom-up forces operate together</strong>, although one may dominate depending on the habitat or season.</p>",
          "<p>群集内の栄養段階をまたいで個体群の大きさが制限されるしくみには、対照的な2つの考え方があります。</p>" +
          "<table><tr><th>制御の型</th><th>制限の向き</th><th>例</th></tr>" +
          "<tr><td><strong>トップダウン制御 (top-down control)</strong></td><td>より<strong>上位の栄養段階</strong>の生物（捕食者、草食動物、寄生者、病原体）が下位の個体数を制限する。</td><td>ラッコがウニを捕食してウニの数を抑えることで、ケルプ（コンブ）の森が保たれる。上位捕食者を除くと栄養カスケードが起こる。</td></tr>" +
          "<tr><td><strong>ボトムアップ制御 (bottom-up control)</strong></td><td>より<strong>下位からのエネルギーや資源の供給</strong>（光、水、硝酸塩・リン酸塩などの無機養分、生産者のバイオマス）が上位の個体数を制限する。</td><td>湖のリン酸塩不足が植物プランクトンの増殖を抑え、その結果動物プランクトンや魚の個体数も抑えられる。</td></tr></table>" +
          "<p>実際のほとんどの生態系では、生息地や季節によってどちらかが強く働きつつも、<strong>トップダウン制御とボトムアップ制御の両方が同時に作用</strong>しています。</p>",
          "<p>生態學家以兩種對立的作用描述群落內各營養級種群大小如何受到限制：</p>" +
          "<table><tr><th>控制類型</th><th>限制方向</th><th>例子</th></tr>" +
          "<tr><td><strong>由上而下控制 (top-down control)</strong></td><td>種群數量受到<strong>較高營養級</strong>生物（捕食者、草食動物、寄生生物或病原體）的限制。</td><td>海獺捕食海膽以壓低海膽數量，從而使海藻林維持繁茂；若移走頂級捕食者會引發營養級聯效應。</td></tr>" +
          "<tr><td><strong>由下而上控制 (bottom-up control)</strong></td><td>種群數量從<strong>底部</strong>受到<strong>能量或資源供應</strong>（光、水、硝酸鹽／磷酸鹽等礦物質養分，或初級生產者生物量）的限制。</td><td>湖泊中磷酸鹽不足限制浮游植物生長，進而限制浮游動物和魚類種群；冬季樹枝食物不足限制雪兔數量。</td></tr></table>" +
          "<p>在大多數真實生態系統中，<strong>由上而下與由下而上控制往往同時作用</strong>，只是在不同生境或季節中其中一方較佔主導。</p>"
        )
      },

      {
        ref: "C4.1.18",
        ahl: false,
        heading: L("Allelopathy and secretion of antibiotics", "アレロパシーと抗生物質の分泌", "化感作用與抗生素分泌"),
        body: L(
          "<p>Not all interspecific competition involves passively consuming the same resource first. Some organisms practise biochemical interference—releasing chemicals that directly inhibit competitors:</p>" +
          "<ul><li><strong>Allelopathy in plants:</strong> certain plants release toxic or growth-inhibiting secondary metabolites (<strong>allelochemicals</strong>) from their roots, bark or fallen leaves into the surrounding soil. These chemicals suppress seed germination, root growth or respiration of neighbouring competing plants, securing more light, water and mineral ions for the allelopathic plant.<ul>" +
          "<li><em>Black walnut (Juglans nigra):</em> releases <strong>juglone</strong> from its roots, husks and leaves, killing or stunting sensitive plants such as tomatoes and pines nearby.</li>" +
          "<li><em>Tree of heaven (Ailanthus altissima):</em> an invasive tree whose roots secrete <strong>ailanthone</strong>, inhibiting native seedlings.</li></ul></li>" +
          "<li><strong>Secretion of antibiotics by microorganisms:</strong> saprotrophic fungi and some soil bacteria secrete <strong>antibiotics</strong> into dead organic matter to kill or inhibit competing microbes. For example, the mould fungus <strong><em>Penicillium</em></strong> secretes <strong>penicillin</strong>, which blocks bacterial cell wall (peptidoglycan) synthesis. By suppressing saprotrophic bacteria, <em>Penicillium</em> keeps more sugars and amino acids from dead matter for itself.</li></ul>",
          "<p>種間競争には、資源を先に奪い合うだけでなく、化学物質を放出して競争相手を直接阻害する戦略もあります。</p>" +
          "<ul><li><strong>植物のアレロパシー (allelopathy、他感作用)：</strong>植物が根、樹皮、落ち葉から周囲の土壌へ阻害性の化学物質 (<strong>アレロケミカル</strong>) を放出し、近くの競合植物の発芽や根の成長・呼吸を抑えて、光・水・無機養分を独占しやすくする現象です。<ul>" +
          "<li><em>クロクルミ (Juglans nigra)：</em>根や葉・果皮から<strong>ジュグロン (juglone)</strong> を放出し、近くのトマトやマツなどの生育を抑えます。</li>" +
          "<li><em>ニワウルシ (Ailanthus altissima)：</em>根から<strong>アイラントン (ailanthone)</strong> を分泌し、在来植物の実生を阻害します。</li></ul></li>" +
          "<li><strong>微生物による抗生物質の分泌：</strong>腐生性の菌類や一部の土壌細菌は、枯死有機物中に<strong>抗生物質 (antibiotics)</strong> を分泌して競合する微生物の増殖を抑えます。たとえばアオカビ (<strong><em>Penicillium</em></strong>) は<strong>ペニシリン (penicillin)</strong> を分泌し、細菌の細胞壁 (ペプチドグリカン) 合成を阻害することで、腐生細菌との養分競争を有利にします。</li></ul>",
          "<p>種間競爭不限於單純搶奪資源，部分生物還會透過生物化學干擾——釋放化學物質直接抑制競爭對手：</p>" +
          "<ul><li><strong>植物的化感作用 (allelopathy)：</strong>某些植物從根部、樹皮或落葉向周圍土壤釋放有毒或抑制生長的次生代謝物（<strong>化感物質</strong>），抑制鄰近競爭植物的種子萌發、根部生長或呼吸作用，藉此為自己保留更多光線、水分和礦物質離子。<ul>" +
          "<li><em>黑胡桃 (Juglans nigra)：</em>從根部、果殼和葉釋放<strong>胡桃醌 (juglone)</strong>，毒害或抑制鄰近番茄、松樹等植物生長。</li>" +
          "<li><em>臭椿 (Ailanthus altissima)：</em>一種入侵喬木，其根部分泌<strong>臭椿酮 (ailanthone)</strong> 抑制本地幼苗生長。</li></ul></li>" +
          "<li><strong>微生物分泌抗生素：</strong>腐生真菌及部分土壤細菌會向死去有機物中分泌<strong>抗生素 (antibiotics)</strong>，殺死或抑制競爭微生物。例如<strong>青黴菌 (<em>Penicillium</em>)</strong> 分泌<strong>青黴素 (penicillin)</strong>，阻斷細菌細胞壁（肽聚糖）的合成，抑制腐生細菌競爭，讓真菌獨佔更多分解養分。</li></ul>"
        )
      }
    ],

    natureOfScience: [
      L(
        "Hypotheses are tested by both observations and manipulative experiments: random quadrat surveys and historical trapping data reveal associations and cycles, whereas field removal experiments (such as Connell's barnacles) and predator-exclusion fences (Krebs' snowshoe hare experiments) establish cause and effect.",
        "仮説は観察と操作実験の両方で検証される。無作為コドラート調査や過去の毛皮記録は関連や周期を示すが、因果関係を立証するには野外除去実験 (コネルのフジツボ) や捕食者排除実験 (クレブスのウサギ実験) が必要である。",
        "科學假設需同時透過觀察與操控實驗檢驗：隨機樣方調查與歷史皮毛紀錄揭示關聯性和週期，而野外移除實驗（如康奈爾的藤壺研究）和捕食者排除圍欄（克雷布斯的雪兔實驗）才能確立因果關係。"
      ),
      L(
        "Limits of correlational data: Hudson's Bay Company fur-trading records suggest ~10-year lynx–hare cycles, but pelt sales also reflect trapper effort and market prices. Similarly, a significant χ² association between two species does not prove competition or mutualism without experimental tests.",
        "相関データの限界：ハドソン湾会社の毛皮取引記録は約10年周期を示唆するが、取引量は罠猟の労力や価格にも左右される。同様に、2種間の有意な χ² 関連だけでは、実験なしに競争や相利共生を証明できない。",
        "相關性數據的局限：哈德遜灣公司的毛皮收購紀錄雖顯示約 10 年的猞猁—雪兔週期，但銷量亦受捕獵力度和皮毛價格影響。同樣地，兩個物種之間顯著的 χ² 關聯在沒有實驗檢驗前，並不能證明競爭或互利共生。"
      )
    ],

    keyTerms: [
      {
        ahl: false,
        term: L("population", "個体群", "種群"),
        def: L("A group of interacting organisms of the same species living in the same area at the same time, separated from other populations by reproductive isolation.", "同じ時期に同じ地域に住み相互作用する同種の生物の集まり。他の個体群とは生殖的隔離で区別される。", "同一時期生活在同一地區並互相作用的同種生物群體，與其他種群之間存在生殖隔離。")
      },
      {
        ahl: false,
        term: L("random sampling", "無作為抽出法", "隨機抽樣"),
        def: L("A sampling method using random coordinates so that every point in the study area has an equal chance of selection, eliminating observer bias.", "調査地内のどの地点も等しい確率で選ばれるよう無作為座標を用い、選択の偏りをなくす抽出法。", "利用隨機坐標使研究區內每一點都有均等機會被選中的抽樣方法，用以消除人為偏差。")
      },
      {
        ahl: false,
        term: L("quadrat", "コドラート（方形枠）", "樣方"),
        def: L("A square frame of known area placed at random or systematic coordinates to count or estimate cover of sessile organisms.", "固着性生物の個体数や被度を調べるために、無作為または系統的な座標に置く既知面積の方形枠。", "在隨機或系統坐標放置、已知面積的正方形框，用以點算固着生物數量或覆蓋度。")
      },
      {
        ahl: false,
        term: L("Lincoln index", "リンカーン指数", "林肯指數"),
        def: L("An estimate of motile animal population size from capture–mark–release–recapture data: N = (M × n) ÷ m.", "標識再捕法のデータから移動性動物の個体群サイズを推定する式：N = (M × n) ÷ m。", "由標誌重捕法數據估算活動性動物種群大小的公式：N = (M × n) ÷ m。")
      },
      {
        ahl: false,
        term: L("carrying capacity (K)", "環境収容力 (K)", "環境承載力 (K)"),
        def: L("The maximum population size of a species that a given environment can sustainably support over time.", "ある環境が長期的に持続して支えられる、その種の最大の個体群サイズ。", "特定環境能夠長期可持續地支持某物種的最大種群大小。")
      },
      {
        ahl: false,
        term: L("density-dependent factor", "密度依存要因", "密度依賴因素"),
        def: L("A limiting factor whose effect intensifies as population density rises (e.g. disease, predation, competition, waste build-up), creating negative feedback around K.", "個体群密度が高まるほど影響が強まり (病気、捕食、競争、老廃物の蓄積など)、K の周囲で負のフィードバック制御を行う制限要因。", "隨種群密度上升而作用加劇的限制因素（如疾病、捕食、競爭、廢物累積），使種群藉負反饋維持在 K 附近。")
      },
      {
        ahl: false,
        term: L("density-independent factor", "密度非依存要因", "密度無關因素"),
        def: L("An abiotic factor (such as frost, fire or flood) that reduces survival regardless of population density and does not provide negative feedback.", "霜、火災、洪水などのように、個体群密度に関係なく生存率を下げ、負のフィードバックを行わない非生物的要因。", "不論種群密度高低都造成相若比例死亡的非生物因素（如嚴霜、山火或洪水），不具負反饋調節作用。")
      },
      {
        ahl: false,
        term: L("sigmoid growth curve", "S字型成長曲線", "S形增長曲線"),
        def: L("An S-shaped population growth curve showing an exponential phase, a transitional phase as limits act, and a plateau phase around K.", "指数関数的増加期、制限が働く移行期、K 付近での平衡期からなるS字型の個体群成長曲線。", "呈 S 形的種群增長曲線，依次包括指數增長期、受資源限制的過渡期及維持在 K 附近的平穩期。")
      },
      {
        ahl: false,
        term: L("intraspecific competition", "種内競争", "種內競爭"),
        def: L("Competition between individuals of the same species for limited resources such as food, water, light, space or mates.", "食物、水、光、空間、配偶相手などの限られた資源をめぐる、同種の個体間の競争。", "同一物種個體之間爭奪食物、水、光、空間或配偶等有限資源的競爭。")
      },
      {
        ahl: false,
        term: L("community", "群集", "群落"),
        def: L("All of the interacting organisms (plants, animals, fungi, bacteria, archaea and protists) living together in an ecosystem.", "生態系内で互いに相互作用するすべての生物（植物、動物、菌類、細菌、古細菌、原生生物）の集まり。", "生態系統內所有互相作用的生物（植物、動物、真菌、細菌、古菌和原生生物）之總和。")
      },
      {
        ahl: false,
        term: L("mutualism", "相利共生", "互利共生"),
        def: L("An interspecific relationship in which both species benefit (+ / +), such as Rhizobium in legume root nodules, orchid mycorrhizae and coral zooxanthellae.", "2種の双方が利益を得る (+ / +) 種間関係。マメ科の根粒菌、ランの菌根、サンゴの褐虫藻など。", "兩個物種雙方都獲得利益 (+ / +) 的種間關係，例如豆科植物根瘤菌、蘭花菌根和珊瑚共生藻。")
      },
      {
        ahl: false,
        term: L("invasive alien species", "侵略的外来種", "外來入侵物種"),
        def: L("A non-native species introduced by humans that spreads rapidly without natural enemies and outcompetes native or endemic species.", "人為的に持ち込まれ、天敵のいない環境で急増して在来種・固有種を圧倒する非在来種。", "經人類引入的非本地物種，因缺少天敵而迅速擴散，並在競爭中壓倒本地或特有物種。")
      },
      {
        ahl: false,
        term: L("realised niche", "実現ニッチ", "實現生態位"),
        def: L("The actual part of a species' fundamental niche that it occupies when constrained by interspecific competition or predation.", "種間競争や捕食による制約のもとで、種が実際に占める基本ニッチの一部。", "物種在受到種間競爭或捕食限制時，實際佔據的基礎生態位部分。")
      },
      {
        ahl: false,
        term: L("chi-squared test", "カイ二乗検定", "卡方檢定"),
        def: L("A statistical test comparing observed (O) and expected (E) counts in a contingency table to decide whether two species show a significant association.", "分割表で観測度数 (O) と期待度数 (E) を比べ、2種間に有意な関連があるかを判定する統計検定。", "比較列聯表中觀察頻數 (O) 與預期頻數 (E) 的統計檢定，用以判斷兩物種間是否有顯著關聯。")
      },
      {
        ahl: false,
        term: L("top-down control", "トップダウン制御", "由上而下控制"),
        def: L("Regulation of lower trophic levels by organisms at higher trophic levels, such as predators, herbivores or pathogens.", "捕食者、草食動物、病原体などの上位の栄養段階が、下位の栄養段階の個体数を制限すること。", "由較高營養級生物（如捕食者、草食動物或病原體）限制較低營養級種群數量的調控方式。")
      },
      {
        ahl: false,
        term: L("bottom-up control", "ボトムアップ制御", "由下而上控制"),
        def: L("Regulation of population sizes from the base of a food web by the supply of light, water, mineral nutrients or primary producer biomass.", "光、水、無機養分、一次生産者の量など、食物網の下位からの資源供給によって個体数が制限されること。", "由食物網底部的光、水、礦物質養分或初級生產者生物量供應來限制各營養級種群數量的調控方式。")
      },
      {
        ahl: false,
        term: L("allelopathy", "アレロパシー（他感作用）", "化感作用"),
        def: L("Release of growth-inhibiting chemicals by a plant into the surrounding soil to suppress competing neighbouring plants.", "植物が周囲の土壌へ成長阻害物質を放出し、近くの競合植物の生育を抑えること。", "植物向周圍土壤釋放抑制生長的化學物質，以壓抑鄰近競爭植物的生長。")
      }
    ],

    misconceptions: [
      {
        wrong: L(
          "A population at high density always keeps growing faster because there are more parents reproducing.",
          "個体群密度が高いほど親の数が多いので、総個体数はいつまでも速く増え続ける。",
          "種群密度愈高，親代數量愈多，總數就會永遠增長得愈快。"
        ),
        right: L(
          "As density rises, density-dependent factors (competition for limited food/space, disease, waste build-up) act as negative feedback, slowing growth until births and deaths balance at carrying capacity K.",
          "密度が高まると、限られた資源をめぐる競争、病気、老廃物の蓄積などの密度依存要因が負のフィードバックとして働き、環境収容力 K で増加が頭打ちになる。",
          "隨密度上升，爭奪有限資源的競爭、疾病和廢物累積等密度依賴因素會引發負反饋，使增長放緩，直至在環境承載力 K 達至平衡。"
        )
      },
      {
        wrong: L(
          "A statistically significant chi-squared (χ²) result proves that two species compete with or help each other.",
          "カイ二乗検定で有意な関連が出れば、2種間に競争または相利共生があると証明されたことになる。",
          "卡方檢定得出顯著結果，就足以證明兩個物種之間存在競爭或互利共生。"
        ),
        right: L(
          "A χ² test only shows whether presence/absence is statistically associated. Negative or positive association could reflect opposite or shared abiotic tolerances (e.g. soil pH or moisture); experimental removal or controlled tests are needed to prove competition.",
          "χ² 検定が示すのは統計的な関連の有無だけである。土壌pHや水分など非生物的好みの違いでも関連は生じるため、競争の証明には除去実験や対照実験が必要である。",
          "χ² 檢定只能顯示分佈是否有統計關聯。正或負關聯亦可能源於對土壤 pH 或濕度等非生物因素的相同或相反偏好，要證明競爭必須靠移除或受控實驗。"
        )
      },
      {
        wrong: L(
          "The Lincoln index gives an accurate estimate even if paint marks wash off or animals learn to avoid traps.",
          "標識のペイントが落ちたり動物がわなを警戒して避けたりしても、リンカーン指数の推定値は正確である。",
          "即使油漆標記脫落或動物學會避開陷阱，林肯指數的估算仍準確無誤。"
        ),
        right: L(
          "If marks are lost or animals become trap-shy, fewer marked animals (m) are recaptured, so N = (M × n) ÷ m overestimates population size. Conversely, trap-happy behaviour inflates m and underestimates N.",
          "標識が落ちたりわな嫌いになったりすると再捕獲数 m が減るため、N = (M × n) ÷ m は過大評価になる。逆にわな好きになると m が増えて過小評価になる。",
          "若標記脫落或動物避陷，重捕到的標記數 m 會偏少，令 N = (M × n) ÷ m 高估種群；相反，若動物喜陷，m 偏大，則會低估 N。"
        )
      },
      {
        wrong: L(
          "Density-independent factors like frost or wildfires regulate a population around carrying capacity by negative feedback.",
          "霜や山火事などの密度非依存要因は、負のフィードバックによって個体数を環境収容力 K の周囲に調節している。",
          "嚴霜或山火等密度無關因素能透過負反饋把種群大小調節在環境承載力附近。"
        ),
        right: L(
          "Density-independent abiotic disasters kill a similar fraction of individuals regardless of density, so they reduce population size unpredictably rather than providing negative feedback around K.",
          "密度非依存の災害は密度の高低に関係なく同様の割合を死亡させるため、K に戻す負のフィードバック調節にはならず、個体数を急減させる。",
          "密度無關的非生物災害無論種群疏密都殺死相若比例的個體，只會令數量突降，並不能把種群負反饋調節在 K 附近。"
        )
      },
      {
        wrong: L(
          "Communities are always regulated purely by top-down predation or purely by bottom-up nutrients.",
          "群集は常にトップダウン制御だけ、またはボトムアップ制御だけのどちらか一方で調節されている。",
          "群落要麼純粹受由上而下捕食控制，要麼純粹受由下而上養分控制。"
        ),
        right: L(
          "Both top-down control (predators/grazers) and bottom-up control (nutrients/light/food supply) act together in most ecosystems—as Yukon experiments on snowshoe hares and lynx demonstrated.",
          "ほとんどの生態系では、捕食者などによるトップダウン制御と、栄養・食料供給によるボトムアップ制御の両方が同時に働いている（ユーコンのウサギ・オオヤマネコ実験が示すとおり）。",
          "大多數生態系統中，由上而下的捕食／草食控制與由下而上的養分／食物供應同時共同發揮作用，育空地區的雪兔實驗正證明了這一點。"
        )
      }
    ],

    beyondSyllabus: [
      L(
        "Lotka–Volterra differential equations for predator–prey cycles and two-species competition are NOT required.",
        "捕食者・被食者モデルや種間競争を表すロトカ＝ヴォルテラ微分方程式は出題範囲外です。",
        "描述捕食者—獵物週期與雙物種競爭的洛特卡—沃爾泰拉 (Lotka–Volterra) 微分方程不在考試範圍內。"
      ),
      L(
        "The logistic differential calculus formula dN/dt = rN(1 − N/K) is NOT required; you only need to describe and explain the three phases of the sigmoid curve and the log y-axis test.",
        "ロジスティック成長の微分方程式 dN/dt = rN(1 − N/K) は不要です。S字型曲線の3つの相と対数縦軸による検定が説明できれば十分です。",
        "邏輯斯諦增長的微積分公式 dN/dt = rN(1 − N/K) 不在範圍內；只需描述並解釋 S 形曲線的三個階段及對數縱軸檢驗。"
      ),
      L(
        "r/K selection theory (classifying species formally as r-strategists or K-strategists) is NOT part of the C4.1 syllabus.",
        "r/K 選択説（r戦略者・K戦略者の分類）は C4.1 のシラバスには含まれません。",
        "r/K 選擇理論（把物種正式劃分為 r-策略者或 K-策略者）不屬於 C4.1 課程內容。"
      ),
      L(
        "Type I, Type II and Type III survivorship curves are NOT required in C4.1.",
        "I型・II型・III型の生存曲線は C4.1 では求められていません。",
        "I 型、II 型及 III 型存活曲線不屬於 C4.1 必修內容。"
      ),
      L(
        "Calculating the Shannon–Wiener diversity index (H') is beyond the syllabus (note: Simpson's reciprocal index D is one of the guide's general mathematics tools, but Shannon–Wiener is not required).",
        "シャノン＝ウィーナー多様度指数 (H') の計算は範囲外です（なお、シンプソンの逆数指数 D はガイド共通の数学ツールですが、シャノン指数は不要です）。",
        "計算香農—維納多樣性指數 (H') 超出課程範圍（注意：辛普森倒數指數 D 屬於課程指引的通用數學工具，但不需要香農指數）。"
      )
    ],

    links: [
      {
        to: "A4.1",
        why: L(
          "Reproductive isolation between separated populations (C4.1.1) combined with differential selection can lead to speciation over generations.",
          "隔離された個体群間の生殖的隔離 (C4.1.1) に異なる選択圧が加わると、世代を経て種分化につながります。",
          "分隔種群之間的生殖隔離 (C4.1.1) 加上差異選擇，可經世代演變導致物種形成。"
        )
      },
      {
        to: "A4.2",
        why: L(
          "Spread of invasive alien species by global transport is a major driver of the current biodiversity crisis and extinction of endemic species.",
          "世界的な輸送による侵略的外来種の拡散は、現在の生物多様性の危機と固有種絶滅の大きな原因です。",
          "全球運輸令外來入侵物種擴散，是當前生物多樣性危機及特有物種滅絕的主要原因之一。"
        )
      },
      {
        to: "B4.1",
        why: L(
          "Abiotic factors and ranges of tolerance restrict where populations can survive; random sampling and transects measure those distributions in the field.",
          "非生物的要因と耐性の範囲が個体群の生息可能域を決め、無作為抽出やトランセクトがその分布を野外で測定します。",
          "非生物因素與耐受範圍限制種群能存活的地方；隨機抽樣與樣帶調查則在野外量度這些分佈。"
        )
      },
      {
        to: "B4.2",
        why: L(
          "Interspecific competition restricts a species from its fundamental niche to a smaller realised niche or causes competitive exclusion.",
          "種間競争は基本ニッチをより狭い実現ニッチへと制限するか、競争的排除を引き起こします。",
          "種間競爭會把物種從基礎生態位限制至較小的實現生態位，或造成競爭排斥。"
        )
      },
      {
        to: "C4.2",
        why: L(
          "Feeding interactions such as herbivory, predation and saprotrophic decomposition transfer chemical energy and recycle matter across community food webs.",
          "植食・捕食・腐生分解などの摂食関係を通じて、群集の食物網内で化学エネルギーが移動し物質が循環します。",
          "草食、捕食和腐生分解等攝食關係在群落食物網內傳遞化學能並循環物質。"
        )
      },
      {
        to: "D4.1",
        why: L(
          "Intraspecific competition for limited resources and carrying capacity constraints drive differential survival and natural selection.",
          "限られた資源をめぐる種内競争と環境収容力の制約が、生存・繁殖の差を生み自然選択を駆動します。",
          "爭奪有限資源的種內競爭與環境承載力限制，造成存活與繁殖差異並推動自然選擇。"
        )
      },
      {
        to: "D4.2",
        why: L(
          "Keystone species, top-down trophic cascades and mutualisms help determine whether a community remains stable or reaches a tipping point.",
          "キーストーン種、トップダウンの栄養カスケード、相利共生などが、群集の安定性と転換点を左右します。",
          "關鍵物種、由上而下的營養級聯和互利共生共同決定群落能否維持穩定或跨過臨界點。"
        )
      }
    ],

    questions: [
      {
        id: "c4-1-q01",
        type: "mcq",
        ahl: false,
        difficulty: 1,
        ref: "C4.1.1",
        paper: "1A",
        stem: L(
          "Two groups of red squirrels belong to the same species but live in forests separated by a wide river they cannot swim across. Why are they classified as two separate populations?",
          "同じ種に属する2つのキタリスの集団が、泳いで渡れない広い川で隔てられた別々の森に住んでいる。これらが別の個体群とみなされる理由はどれか。",
          "兩群屬於同一物種的歐亞紅松鼠分別生活在被寬闊河流隔開的兩片森林中，且牠們無法游過河。為何牠們被歸類為兩個獨立種群？"
        ),
        options: [
          L("They live in different trophic levels.", "異なる栄養段階に属しているから。", "牠們處於不同營養級。"),
          L("They are reproductively isolated from each other.", "互いに生殖的に隔離されているから。", "牠們彼此處於生殖隔離狀態。"),
          L("They have completely different fundamental niches.", "基本ニッチがまったく異なるから。", "牠們的基礎生態位完全不同。"),
          L("They cannot produce fertile offspring even if placed together.", "一緒に置いても生殖能力のある子をつくれないから。", "即使放在一起也無法產生可育後代。")
        ],
        answer: 1,
        explanation: L(
          "Populations of the same species are distinguished by reproductive isolation caused by barriers such as a wide river. Because they are still the same species, they could still interbreed if brought together (so D is wrong).",
          "同種の個体群は、川などの障壁による生殖的隔離によって区別されます。同じ種であるため、出会えば生殖能力のある子をつくれます（Dは誤り）。",
          "同一物種的不同種群是以屏障（如寬闊河流）所致的生殖隔離來區分。由於牠們仍屬同一物種，若放在一起仍能交配產生可育後代（故 D 錯誤）。"
        )
      },

      {
        id: "c4-1-q02",
        type: "order",
        ahl: false,
        difficulty: 1,
        ref: "C4.1.3",
        paper: "1A",
        stem: L(
          "Put the steps of random quadrat sampling in the correct order to estimate the population size of daisies on a school field.",
          "校庭のヒナギクの個体群サイズを推定するためのランダムコドラート法の手順を、正しい順に並べよ。",
          "把隨機樣方抽樣的步驟按正確次序排列，以估算學校草地上雛菊的種群大小。"
        ),
        items: [
          L("Lay out two perpendicular measuring tapes to form a coordinate grid across the field.", "2本の巻き尺を直角に張って校庭に座標格子をつくる。", "拉出兩條互相垂直的捲尺，在草地上建立坐標網格。"),
          L("Use a random-number generator to select 20 pairs of x and y coordinates.", "乱数発生器を使って x と y の座標を20組選ぶ。", "使用隨機數生成器選出 20 組 x 和 y 坐標。"),
          L("Place a 1 m × 1 m quadrat at each coordinate and count the daisies inside each frame.", "各座標に 1 m × 1 m のコドラートを置き、枠内のヒナギクの数を数える。", "在每個坐標放置 1 m × 1 m 的樣方，點算框內的雛菊數目。"),
          L("Calculate the mean density per m² and standard deviation across the 20 quadrats.", "20個のコドラートから 1 m² あたりの平均密度と標準偏差を計算する。", "根據 20 個樣方計算每平方米的平均密度和標準差。"),
          L("Multiply the mean density by the total area of the field to estimate total population size.", "平均密度に校庭の総面積を掛けて総個体数を推定する。", "把平均密度乘以草地總面積，以估算種群總數。")
        ],
        explanation: L(
          "First establish a grid, then generate unbiased random coordinates, collect quadrat counts, calculate mean density (and SD), and finally scale up by total area.",
          "最初に格子をつくり、次に偏りのない乱数座標を選び、各枠で計数し、平均密度（と標準偏差）を求め、最後に総面積を掛けて全体を推定します。",
          "先建立網格，再產生無偏差的隨機坐標，放置樣方點算，計算平均密度（及標準差），最後乘以總面積推算全場數量。"
        )
      },

      {
        id: "c4-1-q03",
        type: "multi",
        ahl: false,
        difficulty: 2,
        ref: "C4.1.4",
        paper: "1A",
        stem: L(
          "Which assumptions MUST hold for the Lincoln index N = (M × n) ÷ m to give an unbiased estimate of a beetle population? Select ALL that apply.",
          "リンカーン指数 N = (M × n) ÷ m が甲虫の個体群サイズの偏りのない推定値を与えるために満たすべき前提条件をすべて選べ。",
          "要令林肯指數 N = (M × n) ÷ m 為甲蟲種群提供無偏差估算，下列哪些假設必須成立？(選出所有適用者)"
        ),
        options: [
          L("No significant immigration, emigration, births or deaths occur between captures.", "捕獲と再捕獲の間に、顕著な移入・移出・出生・死亡が起こらないこと。", "兩次捕捉之間沒有顯著的遷入、遷出、出生或死亡。"),
          L("Marked beetles mix randomly back into the population before recapture.", "標識された甲虫が再捕獲の前に個体群全体に無作為に混ざること。", "已標記的甲蟲在重捕前隨機混入整個種群。"),
          L("The marks are harmless and do not wash or rub off.", "標識が無害であり、洗い流されたりこすれて消えたりしないこと。", "標記無害且不會被洗掉或磨甩。"),
          L("Marked and unmarked beetles are equally likely to be captured.", "標識個体と非標識個体が同じ確率で捕獲されること。", "已標記與未標記甲蟲被捕捉的機率相同。"),
          L("Beetles must stay completely sessile inside fixed quadrats.", "甲虫が固定されたコドラート内でまったく動かないこと。", "甲蟲必須在固定樣方內完全保持靜止。")
        ],
        answer: [0, 1, 2, 3],
        explanation: L(
          "The five assumptions are closed population (A), random mixing (B), harmless and persistent marks (C), and equal catchability (D). Option E describes sessile organisms sampled with quadrats, not motile beetles sampled with the Lincoln index.",
          "5つの前提条件は、閉鎖個体群 (A)、無作為な混合 (B)、無害かつ落ちない標識 (C)、等しい捕獲確率 (D) です。Eはコドラート法で調べる固着性生物の説明です。",
          "五項假設為封閉種群 (A)、隨機混合 (B)、標記無害且持久 (C)，以及被捕機率均等 (D)。選項 E 描述的是用樣方抽樣的固着生物，而非活動性甲蟲。"
        )
      },

      {
        id: "c4-1-q04",
        type: "short",
        ahl: false,
        difficulty: 3,
        ref: "C4.1.4",
        paper: "1B",
        commandTerm: "Calculate",
        marks: 4,
        data: L(
          "<p>A field class used capture–mark–release–recapture to estimate the population size of woodlice (<em>Oniscus asellus</em>) under logs in a woodland (illustrative data).</p>" +
          "<table><tr><th>Sampling stage</th><th>Number of woodlice</th></tr>" +
          "<tr><td>First sample caught, marked and released (<em>M</em>)</td><td>60</td></tr>" +
          "<tr><td>Total caught in second sample two days later (<em>n</em>)</td><td>80</td></tr>" +
          "<tr><td>Marked individuals recaptured in second sample (<em>m</em>)</td><td>15</td></tr></table>",
          "<p>野外実習で、林内の倒木の下にいるワラジムシ (<em>Oniscus asellus</em>) の個体群サイズを標識再捕法で推定した (説明用データ)。</p>" +
          "<table><tr><th>調査段階</th><th>ワラジムシの個体数</th></tr>" +
          "<tr><td>1回目に捕獲・標識して放した数 (<em>M</em>)</td><td>60</td></tr>" +
          "<tr><td>2日後の2回目に捕獲した総数 (<em>n</em>)</td><td>80</td></tr>" +
          "<tr><td>2回目で再捕獲された標識個体数 (<em>m</em>)</td><td>15</td></tr></table>",
          "<p>野外實習使用標誌重捕法估算林地枯木下潮蟲 (<em>Oniscus asellus</em>) 的種群大小（示意數據）。</p>" +
          "<table><tr><th>抽樣階段</th><th>潮蟲數目</th></tr>" +
          "<tr><td>第一次捕捉、標記並放回數目 (<em>M</em>)</td><td>60</td></tr>" +
          "<tr><td>兩天後第二次捕捉總數 (<em>n</em>)</td><td>80</td></tr>" +
          "<tr><td>第二次重捕到的已標記個體數 (<em>m</em>)</td><td>15</td></tr></table>"
        ),
        stem: L(
          "(a) Calculate the estimated population size of woodlice using the Lincoln index (2 marks). (b) Suppose rain washed the paint off 3 recaptured woodlice so only 12 appeared marked (<em>m</em> = 12). Calculate the new estimate and state whether lost marks cause an overestimate or underestimate (2 marks).",
          "(a) リンカーン指数を用いてワラジムシの推定個体群サイズを計算せよ (2点)。(b) 雨で3個体の標識が落ち、標識個体が12個体 (<em>m</em> = 12) しか確認できなかったとする。新しい推定値を計算し、標識の脱落が過大評価と過小評価のどちらを招くか述べよ (2点)。",
          "(a) 利用林肯指數計算潮蟲的估算種群大小（2 分）。(b) 假設雨水洗掉了其中 3 隻重捕潮蟲上的油漆，使看起來有標記的只有 12 隻 (<em>m</em> = 12)。計算新的估算值，並指出標記脫落會造成高估還是低估（2 分）。"
        ),
        markscheme: [
          L("(a) N = (M × n) ÷ m = (60 × 80) ÷ 15 = 4800 ÷ 15", "(a) N = (M × n) ÷ m = (60 × 80) ÷ 15 = 4800 ÷ 15", "(a) N = (M × n) ÷ m = (60 × 80) ÷ 15 = 4800 ÷ 15"),
          L("(a) Estimated population = 320 woodlice", "(a) 推定個体数 = 320 個体", "(a) 估算種群大小 = 320 隻潮蟲"),
          L("(b) New estimate = 4800 ÷ 12 = 400 woodlice", "(b) 新しい推定値 = 4800 ÷ 12 = 400 個体", "(b) 新估算值 = 4800 ÷ 12 = 400 隻潮蟲"),
          L("(b) Lost marks reduce m (denominator), causing an overestimate of population size", "(b) 標識が落ちると分母 m が小さくなるため、個体群サイズの過大評価になる", "(b) 標記脫落令分母 m 變小，導致高估種群大小")
        ],
        modelAnswer: L(
          "(a) N = (60 × 80) ÷ 15 = 4800 ÷ 15 = 320 woodlice. (b) If m falls to 12, N = 4800 ÷ 12 = 400 woodlice. Losing marks decreases the denominator m, so the Lincoln index overestimates the true population size.",
          "(a) N = (60 × 80) ÷ 15 = 4800 ÷ 15 = 320 個体。(b) m が 12 に減ると N = 4800 ÷ 12 = 400 個体になる。標識が落ちると分母の m が小さくなるため、リンカーン指数は実際の個体群サイズを過大評価する。",
          "(a) N = (60 × 80) ÷ 15 = 4800 ÷ 15 = 320 隻潮蟲。(b) 若 m 跌至 12，N = 4800 ÷ 12 = 400 隻。標記脫落減小了分母 m，因此林肯指數會高估真實的種群大小。"
        )
      },

      {
        id: "c4-1-q05",
        type: "mcq",
        ahl: false,
        difficulty: 2,
        ref: "C4.1.6",
        paper: "1A",
        stem: L(
          "A severe late-spring frost kills 40% of oak seedlings in both a dense woodland (120 seedlings per m²) and an open meadow (4 seedlings per m²). How should this frost be classified?",
          "春の遅い時期の激しい霜が、高密度の林地 (120個体/m²) でも低密度の草地 (4個体/m²) でも、同様にナラの芽生えの40%を枯らした。この霜はどのように分類されるか。",
          "一場嚴重的晚春霜害殺死了高密度林地 (120 株/m²) 和稀疏草地 (4 株/m²) 各 40% 的橡樹幼苗。這場霜害應如何分類？"
        ),
        options: [
          L("A density-dependent factor producing negative feedback", "負のフィードバックを生み出す密度依存要因", "產生負反饋的密度依賴因素"),
          L("A density-independent factor that does not regulate via negative feedback", "負のフィードバックによる調節をしない密度非依存要因", "不經由負反饋調節的密度無關因素"),
          L("Intraspecific competition for water", "水をめぐる種内競争", "爭奪水分的種內競爭"),
          L("An example of allelopathy", "アレロパシーの例", "化感作用的例子")
        ],
        answer: 1,
        explanation: L(
          "The frost kills the same percentage (40%) regardless of whether population density is high or low, so it is density-independent and does not exert negative feedback around K.",
          "個体群密度の高低に関係なく同じ割合 (40%) を枯らしているため、密度非依存要因であり、K を中心とした負のフィードバックは働きません。",
          "無論種群密度高或低，霜害都殺死相同比例 (40%) 的幼苗，因此屬於密度無關因素，不會透過負反饋把種群調節在 K 附近。"
        )
      },

      {
        id: "c4-1-q06",
        type: "short",
        ahl: false,
        difficulty: 2,
        ref: "C4.1.7",
        paper: "2",
        commandTerm: "Explain",
        marks: 4,
        stem: L(
          "Explain why plotting population size on a logarithmic y-axis tests for exponential growth, and why a real population eventually enters a transitional and plateau phase.",
          "個体数を対数縦軸でプロットすると指数関数的増加を検定できる理由と、実際の個体群がやがて移行期と平衡期に入る理由を説明せよ。",
          "解釋為何把種群大小繪於對數縱軸上可以檢驗指數增長，以及為何真實種群最終會進入過渡期和平穩期。"
        ),
        markscheme: [
          L("During exponential growth, population multiplies by a constant factor per unit time, so plotting log₁₀ N against time produces a straight line", "指数関数的増加期には単位時間ごとに一定の倍率で増えるため、log₁₀ N を時間に対してプロットすると直線になる", "指數增長期間，種群每單位時間乘以固定倍數，因此將 log₁₀ N 對時間作圖會得出直線"),
          L("Deviation (bending downward) from the straight line shows growth is slowing (end of exponential phase)", "直線から下向きに外れると、増加速度が落ち始めたこと (指数関数的増加期の終わり) が分かる", "向下偏離直線表示增長正在放緩（指數增長期結束）"),
          L("Transitional phase: limited resources (food, space, light) become scarce and/or toxic waste builds up, reducing birth rate or raising death rate", "移行期：限られた資源 (食物・空間・光) が不足したり老廃物が蓄積したりして、出生率の低下や死亡率の上昇が起こる", "過渡期：有限資源（食物、空間、光）短缺及／或有毒廢物累積，使出生率下降或死亡率上升"),
          L("Plateau phase: density-dependent negative feedback brings birth rate equal to death rate around carrying capacity K", "平衡期：密度依存的な負のフィードバックにより、環境収容力 K の付近で出生率と死亡率がつり合う", "平穩期：密度依賴負反饋使出生率與死亡率在環境承載力 K 附近達至相等")
        ],
        modelAnswer: L(
          "In exponential growth, population size multiplies by a constant factor in equal time steps, so log₁₀ N increases linearly and forms a straight line against time. As population density rises, limited resources such as food or space become scarcer and waste or disease increases, slowing growth in the transitional phase until birth rate equals death rate at the carrying capacity K (plateau phase).",
          "指数関数的増加では一定時間ごとに個体数が定数倍されるため、log₁₀ N は時間に対して一定の傾きの直線になる。密度が高まると食物や空間などの限られた資源が不足し、老廃物や病気も増えるため移行期で増加が遅くなり、ついに出生率と死亡率が環境収容力 K でつり合う平衡期に達する。",
          "指數增長時種群大小每經過相同時間便乘以固定倍數，因此 log₁₀ N 對時間呈直線上升。隨密度增加，食物或空間等有限資源漸趨短缺、廢物或疾病增加，於過渡期拖慢增長，直至在環境承載力 K 出生率等於死亡率而進入平穩期。"
        )
      },

      {
        id: "c4-1-q07",
        type: "short",
        ahl: false,
        difficulty: 2,
        ref: "C4.1.8",
        paper: "1B",
        commandTerm: "Describe",
        marks: 4,
        data: L(
          "<p>A student grew duckweed (<em>Lemna minor</em>) in a beaker containing 200 cm³ of standard mineral nutrient solution under constant light and temperature, counting total fronds every 4 days (illustrative data).</p>" +
          "<table><tr><th>Time / days</th><th>0</th><th>4</th><th>8</th><th>12</th><th>16</th><th>20</th></tr>" +
          "<tr><td>Number of fronds</td><td>4</td><td>8</td><td>16</td><td>30</td><td>40</td><td>40</td></tr></table>",
          "<p>ある生徒が、一定の光量と温度のもとで標準無機栄養液 200 cm³ を入れたビーカーでコウキクサ (<em>Lemna minor</em>) を育て、4日ごとに葉状体 (frond) の総数を数えた (説明用データ)。</p>" +
          "<table><tr><th>日数 / 日</th><th>0</th><th>4</th><th>8</th><th>12</th><th>16</th><th>20</th></tr>" +
          "<tr><td>葉状体の数</td><td>4</td><td>8</td><td>16</td><td>30</td><td>40</td><td>40</td></tr></table>",
          "<p>一名學生在恆定光照與溫度下，把小浮萍 (<em>Lemna minor</em>) 培養於盛有 200 cm³ 標準礦物質營養液的燒杯中，每 4 天點算葉狀體總數一次（示意數據）。</p>" +
          "<table><tr><th>時間 / 天</th><th>0</th><th>4</th><th>8</th><th>12</th><th>16</th><th>20</th></tr>" +
          "<tr><td>葉狀體數目</td><td>4</td><td>8</td><td>16</td><td>30</td><td>40</td><td>40</td></tr></table>"
        ),
        stem: L(
          "(a) Identify the phase of growth between days 0 and 8, giving evidence from the table (2 marks). (b) Suggest two reasons why frond count stopped increasing after day 16 (2 marks).",
          "(a) 0日目から8日目までの成長の相を特定し、表からの根拠を述べよ (2点)。(b) 16日目以降に葉状体の数が増えなくなった理由を2つ挙げよ (2点)。",
          "(a) 指出第 0 天至第 8 天屬於哪個增長階段，並從表中舉出證據（2 分）。(b) 提出兩項解釋為何第 16 天後葉狀體數目不再增加（2 分）。"
        ),
        markscheme: [
          L("(a) Exponential phase", "(a) 指数関数的増加期 (対数期)", "(a) 指數增長期（對數期）"),
          L("(a) Evidence: frond number doubles every 4 days (4 → 8 → 16)", "(a) 根拠：4日ごとに数が2倍になっている (4 → 8 → 16)", "(a) 證據：葉狀體數目每 4 天倍增（4 → 8 → 16）"),
          L("(b) Mineral nutrients (e.g. nitrate/phosphate) in the 200 cm³ solution were depleted", "(b) 200 cm³ の培養液中の無機養分 (硝酸塩・リン酸塩など) が枯渇した", "(b) 200 cm³ 營養液中的礦物質養分（如硝酸鹽／磷酸鹽）被耗盡"),
          L("(b) Water surface space in the beaker became crowded / fronds shaded each other, reaching carrying capacity K", "(b) ビーカーの水面が混み合った／互いに光を遮り合い、環境収容力 K に達した", "(b) 燒杯水面空間擠迫／葉狀體互相遮光，達至環境承載力 K")
        ],
        modelAnswer: L(
          "(a) Days 0–8 show the exponential phase because the frond count doubles every 4 days (from 4 to 8 to 16). (b) By day 16, mineral nutrients such as nitrate and phosphate in the unreplenished solution ran low, and crowding on the beaker surface limited space and light, so the population reached its carrying capacity K of 40 fronds.",
          "(a) 0〜8日目は、葉状体の数が4日ごとに2倍 (4 → 8 → 16) になっているため指数関数的増加期である。(b) 16日目までに培養液中の硝酸塩やリン酸塩などの無機養分が乏しくなり、さらに水面がいっぱいになって空間や光が制限されたため、環境収容力 K (= 40) に達して増加が止まった。",
          "(a) 第 0–8 天是指數增長期，因為葉狀體數目每 4 天翻倍（4 → 8 → 16）。(b) 至第 16 天，未補充的營養液中硝酸鹽和磷酸鹽等礦物質漸趨耗盡，加上燒杯水面擠迫限制了空間與光照，使種群達到承載力 K（40 個葉狀體）。"
        )
      },

      {
        id: "c4-1-q08",
        type: "mcq",
        ahl: false,
        difficulty: 1,
        ref: "C4.1.9",
        paper: "1A",
        stem: L(
          "Which behaviour is an example of intraspecific cooperation rather than intraspecific competition?",
          "種内競争ではなく、種内協力の例はどれか。",
          "下列哪項行為屬於種內合作，而非種內競爭？"
        ),
        options: [
          L("Two oak seedlings growing in the same gap, shading one another's leaves.", "同じ林冠ギャップで育つ2本のナラの幼木が互いの葉に影をつくる。", "同一林間空隙中的兩棵橡樹幼苗互相遮蔽對方葉片。"),
          L("Emperor penguins huddling tightly together and taking turns on the outside during blizzards.", "吹雪の中でコウテイペンギンが密集し、外側の位置を交代しながら暖め合う。", "皇帝企鵝在暴風雪中緊密聚攏並輪流站到外側以共同保暖。"),
          L("Two male robins fighting to defend exclusive territories.", "2羽のオスのコマドリが単独の縄張りを守って争う。", "兩隻雄性知更鳥打鬥以爭奪各自領地。"),
          L("A lynx stalking and killing a snowshoe hare.", "カナダオオヤマネコがカンジキウサギを忍び寄って仕留める。", "加拿大猞猁潛行並捕殺雪兔。")
        ],
        answer: 1,
        explanation: L(
          "Huddling between emperor penguins helps members of the same species survive extreme cold (intraspecific cooperation). Options A and C are intraspecific competition, and D is interspecific predation.",
          "コウテイペンギンの身を寄せ合う行動 (huddling) は、同種どうしが極寒を生き延びるための協力です。AとCは種内競争、Dは種間の捕食関係です。",
          "皇帝企鵝聚攏取暖是同種個體合作提高存活率的例子。A 和 C 屬種內競爭，D 則是種間捕食。"
        )
      },

      {
        id: "c4-1-q09",
        type: "match",
        ahl: false,
        difficulty: 1,
        ref: "C4.1.11",
        paper: "1A",
        stem: L(
          "Match each interspecific interaction with its biological example.",
          "それぞれの種間関係を、対応する生物学的具体例と結び付けよ。",
          "把每種種間關係與其生物學例子配對。"
        ),
        pairs: [
          {
            left: L("Herbivory (+ / −)", "植食 (+ / −)", "草食 (+ / −)"),
            right: L("An aphid piercing a bean stem to feed on phloem sap.", "ソラマメの茎に口針を刺して師管液を吸うアブラムシ。", "蚜蟲刺穿豆莖吸食韌皮部汁液。")
          },
          {
            left: L("Parasitism (+ / −)", "寄生 (+ / −)", "寄生 (+ / −)"),
            right: L("A tapeworm living in a pig's intestine and absorbing digested food.", "ブタの腸内にすみ、消化された養分を奪うサナダムシ。", "絛蟲住在豬腸內吸取已消化的養分。")
          },
          {
            left: L("Pathogenicity (+ / −)", "病原性 (+ / −)", "致病性 (+ / −)"),
            right: L("The oomycete (water mould) Phytophthora infestans infecting potato leaves and causing blight.", "ジャガイモの葉に感染して疫病を起こす卵菌（原生生物） Phytophthora infestans。", "馬鈴薯晚疫病菌感染馬鈴薯葉片並引起病害。")
          },
          {
            left: L("Interspecific competition (− / −)", "種間競争 (− / −)", "種間競爭 (− / −)"),
            right: L("Two barnacle species crowding each other for attachment space on a rocky shore.", "岩礁海岸で付着場所をめぐって押し合う2種のフジツボ。", "兩種藤壺在岩岸爭奪附着表面空間。")
          }
        ],
        explanation: L(
          "Herbivores feed on living plants/algae; parasites live on or in a host taking nutrients; pathogens cause infectious disease; interspecific competitors both suffer reduced resource access.",
          "植食は植物・藻類の摂食、寄生は宿主からの養分収奪、病原性は感染症の発症、種間競争は資源をめぐる双方の不利益を指します。",
          "草食動物取食植物或藻類；寄生生物依附宿主吸取養分；病原體引起傳染病；種間競爭則使雙方同時受損。"
        )
      },

      {
        id: "c4-1-q10",
        type: "short",
        ahl: false,
        difficulty: 3,
        ref: "C4.1.12",
        paper: "2",
        commandTerm: "Outline",
        marks: 6,
        stem: L(
          "Outline the mutualistic benefits received by BOTH partners in each of the following three relationships: (a) Rhizobium bacteria in legume root nodules, (b) mycorrhizal fungi in orchids, and (c) zooxanthellae in hard corals.",
          "次の3つの相利共生について、双方のパートナーが受け取る利益をそれぞれ概説せよ。(a) マメ科植物の根粒と根粒菌 (Rhizobium)、(b) ラン科植物と菌根菌、(c) 造礁サンゴと褐虫藻 (zooxanthellae)。",
          "概述以下三種互利共生關係中雙方夥伴各自獲得的利益：(a) 豆科植物根瘤與根瘤菌 (Rhizobium)，(b) 蘭科植物與菌根真菌，以及 (c) 硬珊瑚與共生藻 (zooxanthellae)。"
        ),
        markscheme: [
          L("(a) Legume receives fixed nitrogen / ammonium ions (NH₄⁺) for amino acids/proteins", "(a) マメ科植物は窒素固定によるアンモニウムイオン (NH₄⁺) を受け取る", "(a) 豆科植物獲得固定氮／銨離子 (NH₄⁺) 用以合成氨基酸和蛋白質"),
          L("(a) Rhizobium receives sugars/carbohydrates and a low-oxygen/anaerobic shelter inside root nodules", "(a) 根粒菌は糖 (炭水化物) と根粒内の低酸素 (嫌気的) 環境を受け取る", "(a) 根瘤菌獲得糖／碳水化合物及根瘤內的低氧（厭氧）居所"),
          L("(b) Orchid receives water, mineral ions (e.g. phosphate) and organic carbon/sugars during seed germination", "(b) ランは水・無機イオン (リン酸塩など) と発芽期の有機炭素 (糖) を受け取る", "(b) 蘭花獲得水分、礦物質離子（如磷酸鹽）及種子萌發期的有機碳（糖）"),
          L("(b) Mycorrhizal fungus receives sugars/carbohydrates once the orchid photosynthesises", "(b) 菌根菌はランが光合成を始めた後に糖 (炭水化物) を受け取る", "(b) 當蘭花開始光合作用後，菌根真菌獲得糖（碳水化合物）"),
          L("(c) Coral receives photosynthetic glucose/amino acids, O₂ and enhanced calcification", "(c) サンゴは光合成によるグルコース・アミノ酸、O₂、および石灰化の促進を受け取る", "(c) 珊瑚獲得光合產物葡萄糖／氨基酸、O₂ 及增強的鈣化作用"),
          L("(c) Zooxanthellae receive shelter/light access, CO₂ from coral respiration and nitrogenous/phosphorus wastes", "(c) 褐虫藻はすみか・光へのアクセス、CO₂、および窒素・リン老廃物を受け取る", "(c) 共生藻獲得庇護所與光照機會、珊瑚呼吸釋出的 CO₂ 及含氮／磷廢物")
        ],
        modelAnswer: L(
          "(a) Rhizobium fixes atmospheric N₂ into NH₄⁺ for the legume to build proteins, while the legume supplies Rhizobium with sugars and an anaerobic shelter inside root nodules. (b) Fungal mycorrhizae supply orchids with water, mineral ions and early organic carbon needed for tiny orchid seeds to germinate; mature green orchids supply the fungus with photosynthetic sugars. (c) Zooxanthellae supply hard corals with glucose, amino acids, O₂ and enhanced CaCO₃ calcification, while receiving safe shelter in sunlit coral tissue plus CO₂ and nitrogen/phosphorus wastes.",
          "(a) 根粒菌は N₂ を NH₄⁺ に固定してマメ科植物に与え、植物は糖と根粒内の低酸素のすみかを与える。(b) 菌根菌はランに水・無機養分と発芽に必要な有機炭素を与え、成長したランは光合成で得た糖を菌に与える。(c) 褐虫藻はサンゴにグルコース・アミノ酸・O₂ を与えて石灰化を助け、サンゴは明るい環境でのすみかと CO₂・窒素老廃物を褐虫藻に与える。",
          "(a) 根瘤菌把 N₂ 固定為 NH₄⁺ 供豆科植物合成蛋白質，豆科植物則向根瘤菌提供糖及根瘤內的厭氧居所。(b) 菌根真菌向蘭花供應水分、礦物質離子及微小種子萌發所需的早期有機碳，成熟的綠葉蘭花則向真菌供應光合糖類。(c) 共生藻向硬珊瑚供應葡萄糖、氨基酸、O₂ 並促進碳酸鈣鈣化，同時獲得陽光充足的珊瑚組織庇護所、CO₂ 及含氮和含磷廢物。"
        )
      },

      {
        id: "c4-1-q11",
        type: "mcq",
        ahl: false,
        difficulty: 2,
        ref: "C4.1.13",
        paper: "1A",
        stem: L(
          "An invasive grass is accidentally introduced to an island and quickly dominates open sunny soils where an endemic shrub once grew. Which statement best explains this ecological outcome?",
          "ある島に外来種のイネ科植物が偶然持ち込まれ、かつて固有の低木が育っていた日当たりのよい土地を急速に占拠した。この結果を最もよく説明しているのはどれか。",
          "一種外來草本植物意外被引進一個島嶼，並迅速主導了原本生長着一種特有灌木的向陽土壤。哪項陳述最能解釋這生態結果？"
        ),
        options: [
          L("The invasive grass lacks natural predators or pathogens on the island and outcompetes the endemic shrub, shrinking the shrub's realised niche.", "外来種には島に天敵や病原体がおらず、固有種を競争で圧倒して固有種の実現ニッチを狭めた。", "入侵草本在島上缺少天敵或病原體，在競爭中壓倒特有灌木，壓縮了灌木的實現生態位。"),
          L("The invasive grass permanently increases the endemic shrub's fundamental niche.", "外来種が固有種の基本ニッチを恒久的に広げた。", "入侵草本永久擴大了特有灌木的基礎生態位。"),
          L("The endemic shrub and the invasive grass form an obligate mutualism.", "固有種と外来種が絶対的な相利共生を結んだ。", "特有灌木與入侵草本形成了專性互利共生。"),
          L("Density-independent frost affects only the invasive species.", "密度非依存の霜が外来種だけに作用した。", "密度無關的霜害只影響入侵物種。")
        ],
        answer: 0,
        explanation: L(
          "Invasive species often escape their natural enemies and outcompete endemic species for shared resources, shrinking the endemic species' realised niche (never expanding its fundamental niche).",
          "侵略的外来種は天敵や病原体がいない環境で資源を奪い、固有種の実現ニッチを縮小させます（基本ニッチが広がることはありません）。",
          "入侵物種往往擺脫天敵並爭贏共有資源，令特有物種的實現生態位收窄（不會擴大基礎生態位）。"
        )
      },

      {
        id: "c4-1-q12",
        type: "short",
        ahl: false,
        difficulty: 3,
        ref: "C4.1.14",
        paper: "1B",
        commandTerm: "Evaluate",
        marks: 4,
        data: L(
          "<p>Ecologists studied two sessile intertidal barnacles, Species P and Species Q, on a rocky shore. They measured percentage cover of Species P in control plots (Species Q present) and experimental plots (Species Q scraped off and kept removed for 6 months) (illustrative data).</p>" +
          "<table><tr><th>Shore height</th><th>Species P cover with Q present / %</th><th>Species P cover with Q removed / %</th></tr>" +
          "<tr><td>Upper shore (dry at low tide)</td><td>68</td><td>70</td></tr>" +
          "<tr><td>Lower shore (often submerged)</td><td>2</td><td>58</td></tr></table>",
          "<p>生態学者が岩礁海岸の2種の固着性フジツボ (種Pと種Q) を調べた。種Qがいる対照区と、種Qを6か月間取り除き続けた実験区で、種Pの被度 (%) を測定した (説明用データ)。</p>" +
          "<table><tr><th>海岸の高さ</th><th>Qがいる場合のPの被度 / %</th><th>Qを除去した場合のPの被度 / %</th></tr>" +
          "<tr><td>上部 (干潮時に乾燥)</td><td>68</td><td>70</td></tr>" +
          "<tr><td>下部 (しばしば水没)</td><td>2</td><td>58</td></tr></table>",
          "<p>生態學家研究了岩岸兩種固着藤壺（物種 P 與物種 Q），量度在有 Q 存在的對照樣區及連續 6 個月刮走 Q 的實驗樣區中，物種 P 的覆蓋百分率（示意數據）。</p>" +
          "<table><tr><th>岸帶高度</th><th>有 Q 時的 P 覆蓋率 / %</th><th>移走 Q 後的 P 覆蓋率 / %</th></tr>" +
          "<tr><td>高岸（退潮時乾燥）</td><td>68</td><td>70</td></tr>" +
          "<tr><td>低岸（經常浸沒）</td><td>2</td><td>58</td></tr></table>"
        ),
        stem: L(
          "(a) Deduce what the data show about interspecific competition and the realised niche of Species P (2 marks). (b) Evaluate why this field removal experiment provides stronger evidence for competition than quadrat sampling alone (2 marks).",
          "(a) データから種間競争と種Pの実現ニッチについて何が推論できるか述べよ (2点)。(b) この野外除去実験がコドラート調査だけの観察より競争の強い証拠となる理由を評価せよ (2点)。",
          "(a) 從數據推斷有關種間競爭及物種 P 實現生態位的結論（2 分）。(b) 評價為何這項野外移除實驗比單靠樣方抽樣觀察能提供更有力的競爭證據（2 分）。"
        ),
        markscheme: [
          L("(a) On the lower shore, removing Q increases P cover from 2% to 58%, showing Q outcompetes P there", "(a) 下部では Q を除くと P の被度が 2% から 58% に増え、Q が種間競争で P を抑えていたことが分かる", "(a) 在低岸移走 Q 後，P 的覆蓋率由 2% 升至 58%，顯示 Q 在低岸於競爭中壓倒 P"),
          L("(a) Interspecific competition with Q shrinks P's realised niche mainly to the upper shore (though its fundamental niche includes the lower shore)", "(a) Q との種間競争によって、P の実現ニッチは主に上部に制限されている（基本ニッチには下部も含まれる）", "(a) 與 Q 的種間競爭把 P 的實現生態位收窄至主要在高岸（雖然其基礎生態位亦包括低岸）"),
          L("(b) Observation alone only shows negative correlation/association, which could be caused by different abiotic tolerances (e.g. desiccation/submersion)", "(b) 観察だけでは負の相関しか分からず、乾燥や水没などの非生物的耐性の違いによる可能性を排除できない", "(b) 單靠觀察只能發現負相關／負關聯，可能源於對乾燥或浸沒等非生物因素的耐受性差異"),
          L("(b) Removing only Q while keeping abiotic conditions identical directly isolates Q as the cause (manipulation establishes causation; limitation: scraping may alter rock surface)", "(b) 非生物的条件を同じに保ったまま Q だけを除去する操作により、Q による競争が原因であると直接立証できる（限界：削り取りによる岩面への影響など）", "(b) 保持非生物條件不變而只移走 Q，能直接確立 Q 的因果作用（局限：刮除可能輕微改變岩石表面）")
        ],
        modelAnswer: L(
          "(a) Removing Species Q increased Species P cover on the lower shore from 2% to 58%, showing that Species P can tolerate lower-shore conditions (part of its fundamental niche) but interspecific competition from Q restricts P's realised niche largely to the upper shore. (b) Random quadrat observations alone can only show a negative correlation, which could reflect abiotic preferences rather than competition; manipulating only Q in situ while abiotic conditions stay unchanged directly demonstrates that Q causes the restriction.",
          "(a) 下部で種Qを取り除くと種Pの被度が 2% から 58% に増えたことから、P は下部でも生きられるが (基本ニッチ)、Q との種間競争によって実現ニッチがほぼ上部に狭められていることが分かる。(b) コドラート観察だけでは非生物的環境の違いと競争を区別できないが、同じ環境条件のもとで Q だけを操作的に除去することで、Q による競争が原因であることを直接証明できる。",
          "(a) 移走物種 Q 後，物種 P 在低岸的覆蓋率由 2% 升至 58%，顯示 P 原可耐受低岸環境（屬其基礎生態位），但與 Q 的種間競爭把 P 的實現生態位限制至主要在高岸。(b) 單靠隨機樣方觀察只顯示負相關，無法排除非生物偏好的影響；在相同自然條件下只操控移走 Q，可直接證明競爭是成因。"
        )
      },

      {
        id: "c4-1-q13",
        type: "short",
        ahl: false,
        difficulty: 3,
        ref: "C4.1.15",
        paper: "1B",
        commandTerm: "Calculate",
        marks: 5,
        data: L(
          "<p>Students sampled 100 random 1 m<sup>2</sup> quadrats in a coastal meadow and recorded the presence or absence of two plant species, <em>Plantago</em> (Species A) and <em>Trifolium</em> (Species B).</p>" +
          "<table><tr><th></th><th>Species B present</th><th>Species B absent</th><th>Row total</th></tr>" +
          "<tr><td><strong>Species A present</strong></td><td>28</td><td>12</td><td>40</td></tr>" +
          "<tr><td><strong>Species A absent</strong></td><td>12</td><td>48</td><td>60</td></tr>" +
          "<tr><td><strong>Column total</strong></td><td>40</td><td>60</td><td><strong>100</strong></td></tr></table>",
          "<p>生徒たちが海岸沿いの草地で 1 m<sup>2</sup> のランダムコドラートを100か所調べ、オオバコ属 (種A) とシャジクソウ属 (種B) の有無を記録した。</p>" +
          "<table><tr><th></th><th>種B あり</th><th>種B なし</th><th>行合計</th></tr>" +
          "<tr><td><strong>種A あり</strong></td><td>28</td><td>12</td><td>40</td></tr>" +
          "<tr><td><strong>種A なし</strong></td><td>12</td><td>48</td><td>60</td></tr>" +
          "<tr><td><strong>列合計</strong></td><td>40</td><td>60</td><td><strong>100</strong></td></tr></table>",
          "<p>學生在沿海草地隨機抽樣 100 個 1 m<sup>2</sup> 樣方，記錄兩種植物——車前草 (物種 A) 與三葉草 (物種 B) 的出現情況。</p>" +
          "<table><tr><th></th><th>物種 B 存在</th><th>物種 B 缺席</th><th>行總和</th></tr>" +
          "<tr><td><strong>物種 A 存在</strong></td><td>28</td><td>12</td><td>40</td></tr>" +
          "<tr><td><strong>物種 A 缺席</strong></td><td>12</td><td>48</td><td>60</td></tr>" +
          "<tr><td><strong>列總和</strong></td><td>40</td><td>60</td><td><strong>100</strong></td></tr></table>"
        ),
        stem: L(
          "(a) State the null hypothesis (<em>H</em><sub>0</sub>) for this chi-squared test (1 mark). (b) Calculate the expected frequencies for all four cells and the total χ<sup>2</sup> value (2 marks). (c) With <em>df</em> = 1 and a critical value of 3.841 at <em>p</em> = 0.05, state your statistical conclusion and whether the association is positive or negative (2 marks).",
          "(a) このカイ二乗検定の帰無仮説 (<em>H</em><sub>0</sub>) を述べよ (1点)。(b) 4つのマスすべての期待度数と χ<sup>2</sup> の合計値を計算せよ (2点)。(c) <em>df</em> = 1、<em>p</em> = 0.05 の臨界値を 3.841 として、統計的結論と関連の向き (正か負か) を述べよ (2点)。",
          "(a) 寫出這項卡方檢定的虛無假設 (<em>H</em><sub>0</sub>)（1 分）。(b) 計算四個格的預期頻數及 χ<sup>2</sup> 總值（2 分）。(c) 已知 <em>df</em> = 1、<em>p</em> = 0.05 時臨界值為 3.841，寫出統計結論並指出屬於正關聯還是負關聯（2 分）。"
        ),
        markscheme: [
          L("(a) H₀: There is no significant association between Species A and Species B (their distributions are independent)", "(a) H₀：種Aと種Bの間には有意な関連がない（分布は互いに独立である）", "(a) H₀：物種 A 與物種 B 之間沒有顯著關聯（兩者分佈互相獨立）"),
          L("(b) Expected values: both present = (40×40)÷100 = 16; A only = (40×60)÷100 = 24; B only = (60×40)÷100 = 24; neither = (60×60)÷100 = 36", "(b) 期待度数：両方あり = 16、Aのみ = 24、Bのみ = 24、両方なし = 36", "(b) 預期頻數：兩者俱存 = 16、只有 A = 24、只有 B = 24、兩者俱缺 = 36"),
          L("(b) χ² = (28−16)²÷16 + (12−24)²÷24 + (12−24)²÷24 + (48−36)²÷36 = 9 + 6 + 6 + 4 = 25.0", "(b) χ² = 144÷16 + 144÷24 + 144÷24 + 144÷36 = 9 + 6 + 6 + 4 = 25.0", "(b) χ² = 144÷16 + 144÷24 + 144÷24 + 144÷36 = 9 + 6 + 6 + 4 = 25.0"),
          L("(c) Since χ² = 25.0 ≥ 3.841 (p < 0.05), reject H₀ and accept H₁ (significant association exists)", "(c) χ² = 25.0 ≥ 3.841 (p < 0.05) より H₀ を棄却し、有意な関連があるとする", "(c) 因 χ² = 25.0 ≥ 3.841 (p < 0.05)，拒絕 H₀ 並接受 H₁（存在顯著關聯）"),
          L("(c) Positive association, because observed 'both present' (28) is greater than expected (16)", "(c) 「両方あり」の観測値 (28) が期待値 (16) より大きいため、正の関連である", "(c) 屬於正關聯，因為「兩者俱存」的觀察值 (28) 高於預期值 (16)")
        ],
        modelAnswer: L(
          "(a) H₀: There is no significant association between Species A and Species B. (b) Expected frequencies are E(both) = 16, E(A only) = 24, E(B only) = 24, E(neither) = 36. Thus χ² = 144/16 + 144/24 + 144/24 + 144/36 = 9 + 6 + 6 + 4 = 25.0. (c) Since 25.0 > 3.841 (df = 1, p = 0.05), reject H₀: there is a significant positive association because the two species occur together more often (28) than expected (16).",
          "(a) H₀：種Aと種Bの間に有意な関連はない。(b) 期待度数は順に 16, 24, 24, 36。よって χ² = 9 + 6 + 6 + 4 = 25.0。(c) 25.0 > 3.841 (df = 1, p = 0.05) なので H₀ を棄却する。「両方あり」の観測数 (28) が期待値 (16) より大きいため、有意な正の関連がある。",
          "(a) H₀：物種 A 與物種 B 之間沒有顯著關聯。(b) 預期頻數分別為 16、24、24、36，因此 χ² = 9 + 6 + 6 + 4 = 25.0。(c) 由於 25.0 > 3.841 (df = 1, p = 0.05)，拒絕 H₀：兩物種同時出現的觀察次數 (28) 多於預期值 (16)，存在顯著的正關聯。"
        )
      },

      {
        id: "c4-1-q14",
        type: "short",
        ahl: false,
        difficulty: 3,
        ref: "C4.1.16",
        paper: "1B",
        commandTerm: "Explain",
        marks: 4,
        data: L(
          lynxHareSvg("en", true),
          lynxHareSvg("ja", true),
          lynxHareSvg("zh", true)
        ),
        stem: L(
          "(a) Use the graph to describe the pattern of population changes between snowshoe hares and Canadian lynx, quoting values from the first cycle (2 marks). (b) Explain why historical fur-trapping records alone cannot prove that lynx predation solely causes the hare cycle (2 marks).",
          "(a) グラフからカンジキウサギとカナダオオヤマネコの個体数変動のパターンを、最初の周期の数値を引用して述べよ (2点)。(b) 過去の毛皮取引記録だけではオオヤマネコの捕食のみがウサギの周期の原因だと証明できない理由を説明せよ (2点)。",
          "(a) 利用圖表引用第一個週期的數值，描述雪兔與加拿大猞猁種群變化的規律（2 分）。(b) 解釋為何單靠歷史毛皮交易紀錄無法證明猞猁捕食是造成雪兔週期的唯一原因（2 分）。"
        ),
        markscheme: [
          L("(a) Both populations show regular ~10-year cycles (peaks around years 6, 16, 26 for hares)", "(a) 両種とも約10年周期で変動している (ウサギは6年・16年・26年頃にピーク)", "(a) 兩個種群均呈現約 10 年週期波動（雪兔約在第 6、16、26 年達高峰）"),
          L("(a) Lynx peaks lag ~2 years behind hare peaks (e.g. hare peaks at 100 thousand in year 6; lynx peaks at 46 thousand in year 8) and hare numbers remain larger", "(a) オオヤマネコのピークはウサギより約2年遅れ (例：ウサギが6年目に100千、オオヤマネコは8年目に46千)、ウサギの方が個体数が多い", "(a) 猞猁高峰滯後於雪兔約 2 年（例如雪兔在第 6 年達 100 千，猞猁在第 8 年達 46 千），且雪兔數量多於猞猁"),
          L("(b) Fur-trapping records are correlational data (not controlled experiments) and depend on human trapping effort / pelt prices", "(b) 毛皮記録は相関データであり、罠猟の努力量や毛皮価格の影響を受けるため", "(b) 毛皮紀錄屬於相關性數據而非受控實驗，且受捕獵力度與皮毛價格影響"),
          L("(b) Other density-dependent factors such as winter food availability / plant toxicity / stress also affect hares (shown by field experiments)", "(b) 冬の食物不足やストレスなど他の密度依存要因もウサギの減少に関わる（野外実験で確認）", "(b) 冬季食物供應或壓力等其他密度依賴因素亦會影響雪兔（經野外實驗證實）")
        ],
        modelAnswer: L(
          "(a) Both populations oscillate with an approximately 10-year cycle, with hares reaching higher peaks (100 thousand in year 6) and lynx peaks lagging about 2 years behind (46 thousand in year 8) before both crash around years 10–12. (b) Fur records are correlational and reflect trapping effort and prices as well as animal numbers, and correlation does not prove causation; field experiments in the Yukon showed that both lynx predation and winter food supply interact to drive the hare cycle.",
          "(a) 両種とも約10年周期で増減し、ウサギが6年目に100千でピークを迎えた後、約2年遅れて8年目にオオヤマネコが46千でピークとなり、10〜12年目頃に両方とも急減している。(b) 毛皮記録は相関データであって捕獲努力や価格の影響を受けるため因果関係を証明できず、実際には野外実験により捕食と冬の食料供給の両方が関わることが示されている。",
          "(a) 兩個種群均呈約 10 年週期波動：雪兔數量較多，第 6 年達 100 千高峰後，猞猁於約 2 年後（第 8 年）達 46 千高峰，隨後兩者於第 10–12 年雙雙驟降。(b) 毛皮紀錄屬相關性數據且受捕獵力度及價格影響，相關不等於因果；育空野外實驗證明猞猁捕食與冬季食物供應共同驅動雪兔週期。"
        )
      },

      {
        id: "c4-1-q15",
        type: "multi",
        ahl: false,
        difficulty: 2,
        ref: "C4.1.17",
        paper: "1A",
        stem: L(
          "Which factors represent BOTTOM-UP control of population sizes in a freshwater lake community? Select ALL that apply.",
          "淡水湖の群集において、個体群サイズのボトムアップ制御に当てはまる要因をすべて選べ。",
          "在淡水湖群落中，下列哪些因素屬於對種群大小的「由下而上控制」？(選出所有適用者)"
        ),
        options: [
          L("Low dissolved phosphate concentration limiting phytoplankton growth", "植物プランクトンの増殖を制限する低い溶存リン酸塩濃度", "限制浮游植物生長的低溶解磷酸鹽濃度"),
          L("Turbid water reducing light penetration for submerged aquatic plants", "沈水植物に届く光を減らす水の濁り", "減弱水底植物所得光照的混濁水體"),
          L("Large predatory pike eating smaller perch", "小さなパーチを食べる大型の捕食魚カワカマス", "捕食小型鱸魚的大型掠食性狗魚"),
          L("Water fleas (Daphnia) grazing down algal populations", "藻類を食べて減らすミジンコ (Daphnia)", "大量攝食並壓低藻類數量的水蚤 (Daphnia)")
        ],
        answer: [0, 1],
        explanation: L(
          "Bottom-up control acts from resources at the base of the food web (mineral nutrients like phosphate and light for producers). Predatory pike (C) and grazing Daphnia (D) act from higher trophic levels downward, which is top-down control.",
          "ボトムアップ制御は、光や無機養分など食物網の底辺からの資源制限です。捕食者のカワカマス (C) と植食者のミジンコ (D) は上位からの制限なのでトップダウン制御です。",
          "由下而上控制源自食物網底部的資源（礦物質養分和光照）。狗魚捕食 (C) 和水蚤啃食藻類 (D) 均為較高營養級向下的限制，屬於由上而下控制。"
        )
      },

      {
        id: "c4-1-q16",
        type: "mcq",
        ahl: false,
        difficulty: 2,
        ref: "C4.1.18",
        paper: "1A",
        stem: L(
          "The mould fungus Penicillium secretes penicillin into decaying fruit, while black walnut roots release juglone into soil. What do both processes have in common?",
          "アオカビ (Penicillium) は腐敗した果実にペニシリンを分泌し、クロクルミの根は土壌にジュグロンを放出する。これら2つの現象に共通していることはどれか。",
          "青黴菌 (Penicillium) 向腐爛果實分泌青黴素，黑胡桃根部則向土壤釋放胡桃醌。這兩個過程有何共通之處？"
        ),
        options: [
          L("Both are mutualisms that supply carbon compounds to neighbouring organisms.", "どちらも周囲の生物に炭素化合物を供給する相利共生である。", "兩者都是向鄰近生物提供含碳化合物的互利共生。"),
          L("Both involve secreting chemicals into the environment to inhibit competing species.", "どちらも競争相手となる他種を阻害するために環境中へ化学物質を分泌する点。", "兩者都透過向環境釋放化學物質來抑制競爭物種。"),
          L("Both are examples of density-independent abiotic mortality.", "どちらも密度非依存的な非生物的死亡の例である。", "兩者都是密度無關的非生物致死例子。"),
          L("Both allow the organism to fix atmospheric nitrogen gas.", "どちらも大気中の窒素ガスを固定できるようにする点。", "兩者都能讓生物固定大氣中的氮氣。")
        ],
        answer: 1,
        explanation: L(
          "Allelopathy in plants (juglone from black walnut) and antibiotic secretion in saprotrophic fungi (penicillin from Penicillium) both inhibit competing species chemically—bacteria for Penicillium, neighbouring plants for black walnut.",
          "植物のアレロパシー (ジュグロン) と腐生菌の抗生物質分泌 (ペニシリン) は、どちらも化学物質を分泌して競争相手（クロクルミは近くの植物、アオカビは腐生細菌）を抑えるしくみです。",
          "植物的化感作用（胡桃醌）與腐生真菌分泌抗生素（青黴素）都是透過向環境釋放化學物質來抑制競爭物種（分別抑制鄰近植物及競爭細菌）。"
        )
      }
    ]
  });
})();
