/* C1.2 Cell respiration — IB Biology (first assessment 2025). Original explanations; see docs/syllabus-c.md for the guide statements. */
(function () {
  var L = function (en, ja, zh) { return { en: en, ja: ja, zh: zh }; };

  function mitoSvg(outerLbl) {
    return '<svg viewBox="0 0 420 225" width="100%" style="max-width:460px;height:auto;font-family:var(--font-body,sans-serif)" role="img" aria-label="Mitochondrion diagram with regions X, Y and Z">' +
      '<rect x="35" y="30" width="350" height="165" rx="82" fill="var(--surface-2,#edf1f6)" stroke="var(--ink-2,#364254)" stroke-width="2.5"/>' +
      '<path d="M 55 112 C 55 60, 88 46, 120 46 L 128 46 L 132 86 C 132 94, 146 94, 146 86 L 150 46 L 196 46 L 200 88 C 200 96, 214 96, 214 88 L 218 46 L 264 46 L 268 84 C 268 92, 282 92, 282 84 L 286 46 L 305 46 C 345 46, 365 68, 365 112 C 365 156, 345 178, 305 178 L 286 178 L 282 140 C 282 132, 268 132, 268 140 L 264 178 L 218 178 L 214 136 C 214 128, 200 128, 200 136 L 196 178 L 150 178 L 146 138 C 146 130, 132 130, 132 138 L 128 178 L 120 178 C 88 178, 55 164, 55 112 Z" fill="var(--accent-soft,#dceff2)" stroke="var(--accent,#0a6c7d)" stroke-width="2.5"/>' +
      '<g stroke="var(--ink,#101826)" stroke-width="1.6">' +
      '<line x1="72" y1="19" x2="88" y2="30"/>' +
      '<line x1="173" y1="19" x2="173" y2="38"/>' +
      '<line x1="170" y1="205" x2="147.5" y2="153"/>' +
      '<line x1="316" y1="205" x2="316" y2="122"/>' +
      '</g>' +
      '<g fill="var(--ink,#101826)">' +
      '<circle cx="88" cy="30" r="2.5"/>' +
      '<circle cx="173" cy="38" r="2.5"/>' +
      '<circle cx="147.5" cy="153" r="2.5"/>' +
      '<circle cx="316" cy="122" r="2.5"/>' +
      '</g>' +
      '<text x="72" y="15" font-size="12" text-anchor="middle" fill="var(--ink,#101826)">' + outerLbl + '</text>' +
      '<text x="173" y="15" font-size="14" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">X</text>' +
      '<text x="173" y="218" font-size="14" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">Y</text>' +
      '<text x="316" y="218" font-size="14" font-weight="700" text-anchor="middle" fill="var(--ink,#101826)">Z</text>' +
      '</svg>';
  }

  IB.registerTopic({
    id: "C1.2",
    slug: "c1-2",
    theme: "C",
    level: 1,
    ahlOnly: false,
    title: L("Cell respiration", "細胞呼吸", "細胞呼吸"),
    guidingQuestions: [
      L(
        "What are the roles of hydrogen and oxygen in the release of energy in cells?",
        "細胞でのエネルギー放出において、水素と酸素はどのような役割を果たすか。",
        "在細胞釋放能量的過程中，氫和氧分別扮演甚麼角色？"
      ),
      L(
        "How is energy distributed and used inside cells?",
        "細胞内でエネルギーはどのように分配され、使われるか。",
        "能量如何在細胞內分配和使用？"
      )
    ],
    summary: L(
      "Cells release energy from carbon compounds such as glucose and fatty acids to make ATP, the cell's immediate energy currency. Anaerobic respiration gives a small, rapid yield of ATP in the cytoplasm without oxygen, whereas aerobic respiration produces a much larger yield inside mitochondria. At HL, you trace how hydrogen carriers (NAD and FAD) transfer electrons from glycolysis, the link reaction and the Krebs cycle to the electron transport chain, where chemiosmosis synthesises ATP and oxygen acts as the terminal electron acceptor.",
      "細胞はグルコースや脂肪酸などの炭素化合物からエネルギーを取り出し、細胞内の直接的なエネルギー通貨である ATP をつくります。嫌気呼吸は酸素なしで細胞質において少量ながら素早く ATP を産生し、好気呼吸はミトコンドリア内でずっと多くの ATP を産生します。HL では、解糖系・リンク反応・クレブス回路で生じた水素伝達体 (NAD・FAD) が電子伝達系へ電子を渡し、化学浸透によって ATP が合成され、酸素が最終電子受容体として働く仕組みまで詳しく学びます。",
      "細胞從葡萄糖和脂肪酸等碳化合物釋放能量，用來製造細胞內的即時能量貨幣 ATP。無氧呼吸不需要氧氣，在細胞質中快速產生少量 ATP；有氧呼吸則在線粒體內產生多得多的 ATP。HL 學生還要追蹤氫載體 (NAD 和 FAD) 如何把糖酵解、連結反應和克雷伯氏循環的電子送到電子傳遞鏈，透過化學滲透合成 ATP，並由氧擔任最終電子受體。"
    ),

    sections: [
      {
        ref: "C1.2.1",
        ahl: false,
        heading: L("ATP: the energy currency of cells", "ATP：細胞のエネルギー通貨", "ATP：細胞的能量貨幣"),
        body: L(
          "<p><strong>ATP</strong> (adenosine triphosphate) is a <strong>nucleotide</strong> that distributes usable energy within cells. Like the RNA nucleotides in A1.2, it has adenine (a nitrogenous base) and ribose (a five-carbon sugar), but it carries <strong>three phosphate groups</strong> instead of one.</p>" +
          "<p>ATP is often called the cell's <strong>energy currency</strong> because it transfers energy in small, manageable packets from energy-releasing reactions (respiration) directly to energy-requiring cell processes:</p>" +
          "<ul><li>it is <strong>small and water-soluble</strong>, so it diffuses rapidly to anywhere inside the cell;</li>" +
          "<li>removing one phosphate releases a controlled amount of usable energy immediately, rather than wasting large amounts as heat;</li>" +
          "<li>it is easily recycled back into ATP inside the same cell.</li></ul>",
          "<p><strong>ATP</strong> (アデノシン三リン酸 (adenosine triphosphate)) は、細胞内で使えるエネルギーを分配する<strong>ヌクレオチド (nucleotide)</strong> です。A1.2 で学ぶ RNA ヌクレオチドと同様に、アデニン (窒素を含む塩基) とリボース (五炭糖) をもちますが、リン酸基は1個ではなく<strong>3個</strong>結合しています。</p>" +
          "<p>ATP は細胞の<strong>エネルギー通貨 (energy currency)</strong> と呼ばれます。エネルギーを放出する反応 (呼吸) から、エネルギーを必要とする細胞内の働きへ、小さく扱いやすい単位で直接エネルギーを受け渡すためです。</p>" +
          "<ul><li><strong>小さく水溶性</strong>であるため、細胞内のどこへでも速やかに拡散します。</li>" +
          "<li>リン酸を1個外すと、大きなエネルギーを熱として無駄にせず、制御された量の使えるエネルギーを即座に放出できます。</li>" +
          "<li>同じ細胞内で容易に ATP へ再生されます。</li></ul>",
          "<p><strong>ATP</strong> (腺苷三磷酸 (adenosine triphosphate)) 是一種在細胞內分配可用能量的<strong>核苷酸 (nucleotide)</strong>。與 A1.2 學過的 RNA 核苷酸一樣，它含有腺嘌呤 (含氮鹼基) 和核糖 (五碳糖)，但帶有<strong>三個磷酸基團</strong>而非一個。</p>" +
          "<p>ATP 常被稱為細胞的<strong>能量貨幣 (energy currency)</strong>，因為它以細小而易於運用的份量，把釋放能量的反應 (呼吸作用) 與需要能量的細胞過程直接連接起來：</p>" +
          "<ul><li>它<strong>體積細小且溶於水</strong>，能迅速擴散至細胞內任何位置；</li>" +
          "<li>移除一個磷酸基團即可即時釋出受控數量的可用能量，避免大量能量變成熱能散失；</li>" +
          "<li>可在同一細胞內輕易循環再造為 ATP。</li></ul>"
        )
      },
      {
        ref: "C1.2.2",
        ahl: false,
        heading: L("Cellular processes powered by ATP", "ATP によって駆動される細胞内の過程", "由 ATP 供能的細胞過程"),
        body: L(
          "<p>ATP supplies energy for three main groups of life processes inside cells:</p>" +
          "<ul><li><strong>Active transport across membranes:</strong> protein pumps use ATP to move ions or molecules against their concentration gradients (for example, the sodium–potassium pump in neurons or proton pumps).</li>" +
          "<li><strong>Synthesis of macromolecules (anabolism):</strong> condensation reactions that build large biological polymers from monomers—such as synthesising polypeptides at ribosomes, copying DNA, or assembling polysaccharides and lipids—require ATP.</li>" +
          "<li><strong>Movement of the whole cell or cell components:</strong> ATP powers motor proteins that move chromosomes during mitosis and meiosis, carry vesicles along the cytoskeleton, bend cilia and flagella, or cause muscle fibres to contract.</li></ul>",
          "<p>ATP は、細胞内の主に3つの生命過程にエネルギーを供給します。</p>" +
          "<ul><li><strong>膜を横切る能動輸送 (active transport):</strong> タンパク質ポンプが ATP を使い、イオンや分子を濃度勾配に逆らって運びます (例：ニューロンのナトリウム−カリウムポンプやプロトンポンプ)。</li>" +
          "<li><strong>高分子の合成 (同化 (anabolism)):</strong> 単量体から大きな生体ポリマーをつくる縮合反応 (リボソームでのポリペプチド合成、DNA 複製、多糖や脂質の合成など) には ATP が必要です。</li>" +
          "<li><strong>細胞全体や細胞内構造の運動 (movement):</strong> ATP はモータータンパク質を動かし、体細胞分裂や減数分裂での染色体の移動、細胞骨格に沿った小胞の輸送、繊毛・鞭毛の運動、筋線維の収縮などを駆動します。</li></ul>",
          "<p>ATP 為細胞內三大類生命過程提供能量：</p>" +
          "<ul><li><strong>跨膜的主動運輸 (active transport)：</strong>蛋白質泵利用 ATP 把離子或分子逆濃度梯度運送 (例如神經元的鈉鉀泵或質子泵)。</li>" +
          "<li><strong>大分子合成 (同化作用 (anabolism))：</strong>把單體連接成大型生物聚合物的縮合反應 (例如在核糖體合成多肽、複製 DNA，或合成多糖和脂質) 均需消耗 ATP。</li>" +
          "<li><strong>整個細胞或細胞組件的移動 (movement)：</strong>ATP 驅動馬達蛋白，在有絲分裂和減數分裂時移動染色體、沿細胞骨架運送囊泡、驅動纖毛和鞭毛擺動，以及使肌纖維收縮。</li></ul>"
        )
      },
      {
        ref: "C1.2.3",
        ahl: false,
        heading: L("Energy transfers between ATP and ADP", "ATP と ADP の間のエネルギー移動", "ATP 與 ADP 之間的能量轉移"),
        body: L(
          "<p>ATP and <strong>ADP</strong> (adenosine diphosphate) interconvert in a continuous cycle inside every living cell:</p>" +
          "<ul><li><strong>Hydrolysis (releasing usable energy):</strong><br>ATP + H<sub>2</sub>O → ADP + P<sub>i</sub><br>Adding water splits off the terminal inorganic phosphate ion (P<sub>i</sub>). This reaction is coupled to energy-requiring cellular work (such as active transport or anabolism).</li>" +
          "<li><strong>Phosphorylation / synthesis (storing energy):</strong><br>ADP + P<sub>i</sub> → ATP + H<sub>2</sub>O<br>Energy released by cell respiration drives a condensation reaction that reattaches an inorganic phosphate group to ADP, forming ATP ready to be used elsewhere in the cell.</li></ul>" +
          "<p>Because ATP is recycled rapidly, a cell holds only a tiny reserve of ATP at any moment—each molecule may be hydrolysed and resynthesised thousands of times a day.</p>",
          "<p>すべての生きた細胞内で、ATP と <strong>ADP</strong> (アデノシン二リン酸 (adenosine diphosphate)) は絶え間ないサイクルで相互に変換されています。</p>" +
          "<ul><li><strong>加水分解 (hydrolysis、使えるエネルギーの放出):</strong><br>ATP + H<sub>2</sub>O → ADP + P<sub>i</sub><br>水を加えて末端の無機リン酸イオン (P<sub>i</sub>) を切り離します。この反応は、能動輸送や同化などエネルギーを要する細胞の仕事と共役しています。</li>" +
          "<li><strong>リン酸化 / 合成 (phosphorylation、エネルギーの貯蔵):</strong><br>ADP + P<sub>i</sub> → ATP + H<sub>2</sub>O<br>細胞呼吸で放出されたエネルギーを使って縮合反応を起こし、ADP に再び無機リン酸基を結合させて ATP をつくり、細胞内の他の場所で使えるようにします。</li></ul>" +
          "<p>ATP は素早く再利用されるため、細胞がどの瞬間にもっている ATP の蓄えはごくわずかです。1つの分子が1日に何千回も加水分解と再合成を繰り返すことがあります。</p>",
          "<p>在每個活細胞內，ATP 與 <strong>ADP</strong> (腺苷二磷酸 (adenosine diphosphate)) 透過持續循環互相轉化：</p>" +
          "<ul><li><strong>水解 (hydrolysis，釋放可用能量)：</strong><br>ATP + H<sub>2</sub>O → ADP + P<sub>i</sub><br>加水把末端的無機磷酸離子 (P<sub>i</sub>) 切離。此反應與需要能量的細胞工作 (如主動運輸或同化作用) 偶聯。</li>" +
          "<li><strong>磷酸化／合成 (phosphorylation，儲存能量)：</strong><br>ADP + P<sub>i</sub> → ATP + H<sub>2</sub>O<br>細胞呼吸釋放的能量驅動縮合反應，把無機磷酸基團重新接回 ADP，形成 ATP 以供細胞內其他位置使用。</li></ul>" +
          "<p>由於 ATP 循環迅速，細胞在任何時刻都只存有極少量 ATP——每個分子一天內可被水解並再合成數千次。</p>"
        ),
        examTip: L(
          "Write P<sub>i</sub> for inorganic phosphate. Remember that ATP is NOT transported from cell to cell or stored long-term; each cell must continuously regenerate its own ATP from ADP + P<sub>i</sub>.",
          "無機リン酸は P<sub>i</sub> と書きます。ATP は細胞から細胞へ運ばれたり長期貯蔵されたりするのではなく、各細胞が ADP + P<sub>i</sub> から絶えず自分で再生しなければならない点を覚えておきましょう。",
          "無機磷酸記作 P<sub>i</sub>。記住 ATP 不會在細胞之間運送，也不會長期儲存；每個細胞都必須不斷由 ADP + P<sub>i</sub> 自行再生成 ATP。"
        )
      },
      {
        ref: "C1.2.4",
        ahl: false,
        heading: L("Cell respiration: releasing energy from carbon compounds", "細胞呼吸：炭素化合物からのエネルギー放出", "細胞呼吸：從碳化合物釋放能量"),
        body: L(
          "<p><strong>Cell respiration</strong> is the controlled, enzyme-catalysed release of energy from organic (carbon) compounds inside cells to produce ATP.</p>" +
          "<ul><li><strong>Substrates:</strong> carbohydrates (especially glucose) and lipids (fatty acids) are the main carbon compounds respired.</li>" +
          "<li><strong>Controlled steps:</strong> instead of burning glucose in one explosive step, enzymes oxidise substrates through many small reactions so that much of the energy can be captured in ATP.</li>" +
          "<li><strong>Heat generation:</strong> energy conversion is never 100% efficient, so some energy from carbon compounds is released as thermal energy (heat), which endotherms use to maintain body temperature (C1.1.12).</li></ul>" +
          "<p>Do not confuse <em>cell respiration</em> (chemical reactions inside every living cell) with <em>ventilation</em> or gas exchange (moving air into and out of lungs, B3.1).</p>",
          "<p><strong>細胞呼吸 (cell respiration)</strong> とは、細胞内で酵素の触媒作用により、有機物 (炭素化合物) からエネルギーを制御しながら放出して ATP をつくる仕組みです。</p>" +
          "<ul><li><strong>呼吸基質:</strong> 炭水化物 (特にグルコース) と脂質 (脂肪酸) が主な炭素化合物です。</li>" +
          "<li><strong>段階的な制御:</strong> グルコースを一度に爆発的に燃やすのではなく、酵素が多数の小さな反応に分けて酸化するため、エネルギーの多くを ATP に蓄えられます。</li>" +
          "<li><strong>熱の発生:</strong> エネルギー変換の効率は 100% ではないため、炭素化合物のエネルギーの一部は熱エネルギーとして放出され、内温動物では体温維持に利用されます (C1.1.12)。</li></ul>" +
          "<p><strong>細胞呼吸</strong> (すべての生きた細胞内の化学反応) と、<strong>換気</strong>やガス交換 (肺への空気の出入り、B3.1) を混同しないこと。</p>",
          "<p><strong>細胞呼吸 (cell respiration)</strong> 是指在細胞內受酶催化、有控制地從有機 (碳) 化合物釋放能量以製造 ATP 的系統。</p>" +
          "<ul><li><strong>底物：</strong>碳水化合物 (尤其是葡萄糖) 和脂質 (脂肪酸) 是主要的碳化合物。</li>" +
          "<li><strong>受控步驟：</strong>細胞不會把葡萄糖一次過劇烈燃燒，而是透過酶在多個細小步驟中把底物氧化，從而將大部分能量捕捉到 ATP 中。</li>" +
          "<li><strong>產生熱能：</strong>能量轉換永遠不會達 100% 效率，因此碳化合物釋放的部分能量會變成熱能，內溫動物藉此維持體溫 (C1.1.12)。</li></ul>" +
          "<p>切勿混淆<em>細胞呼吸</em> (每個活細胞內的化學反應) 與<em>通氣</em>或氣體交換 (空氣進出肺部，B3.1)。</p>"
        )
      },
      {
        ref: "C1.2.5",
        ahl: false,
        heading: L("Aerobic and anaerobic cell respiration in humans", "ヒトにおける好気呼吸と嫌気呼吸の違い", "人類的有氧與無氧細胞呼吸"),
        body: L(
          "<p>Human cells use two forms of cell respiration depending on oxygen availability. When skeletal muscles contract vigorously during sprinting, oxygen delivery cannot match ATP demand, so muscle cells supplement aerobic respiration with <strong>anaerobic cell respiration</strong>.</p>" +
          "<table><tr><th>Feature</th><th>Aerobic respiration</th><th>Anaerobic respiration (humans)</th></tr>" +
          "<tr><td><strong>Oxygen required?</strong></td><td>Yes</td><td>No</td></tr>" +
          "<tr><td><strong>ATP yield per glucose</strong></td><td>High (complete oxidation)</td><td>Small (2 ATP per glucose; incomplete breakdown)</td></tr>" +
          "<tr><td><strong>Location in cell</strong></td><td>Cytoplasm and mitochondria</td><td>Cytoplasm only</td></tr>" +
          "<tr><td><strong>End products</strong></td><td>Carbon dioxide (CO<sub>2</sub>) and water (H<sub>2</sub>O)</td><td>Lactate (lactic acid), no CO<sub>2</sub></td></tr>" +
          "<tr><td><strong>Substrates used</strong></td><td>Carbohydrates, lipids (and amino acids)</td><td>Carbohydrates (glucose) only</td></tr></table>" +
          "<p>Anaerobic respiration supplies ATP very quickly for short bursts, even when O<sub>2</sub> is scarce, but lactate accumulates and must later be broken down once oxygen supply recovers.</p>" +
          "<p>The interactive in section C1.2.6 lets you compare aerobic and anaerobic pathways and test respirometer measurements.</p>",
          "<p>ヒトの細胞は、酸素が十分にあるかどうかによって2種類の細胞呼吸を使い分けます。短距離走などで骨格筋が激しく収縮すると、酸素の供給が ATP の需要に追いつかなくなるため、筋細胞は好気呼吸に加えて<strong>嫌気呼吸 (anaerobic cell respiration)</strong> を行います。</p>" +
          "<table><tr><th>比較項目</th><th>好気呼吸 (aerobic respiration)</th><th>嫌気呼吸 (ヒト)</th></tr>" +
          "<tr><td><strong>酸素の必要性</strong></td><td>必要</td><td>不要</td></tr>" +
          "<tr><td><strong>グルコース1分子あたりの ATP 収量</strong></td><td>多い (完全酸化)</td><td>少ない (グルコース1分子あたり 2 ATP；不完全分解)</td></tr>" +
          "<tr><td><strong>細胞内の場所</strong></td><td>細胞質とミトコンドリア</td><td>細胞質のみ</td></tr>" +
          "<tr><td><strong>最終生成物</strong></td><td>二酸化炭素 (CO<sub>2</sub>) と水 (H<sub>2</sub>O)</td><td>乳酸 (lactate)、CO<sub>2</sub> は生じない</td></tr>" +
          "<tr><td><strong>利用できる基質</strong></td><td>炭水化物・脂質 (・アミノ酸)</td><td>炭水化物 (グルコース) のみ</td></tr></table>" +
          "<p>嫌気呼吸は酸素が乏しくても短時間の爆発的な運動向けに素早く ATP を供給できますが、乳酸が蓄積するため、後で酸素供給が回復したときに分解しなければなりません。</p>" +
          "<p>C1.2.6 のインタラクティブ教材では、好気呼吸と嫌気呼吸の比較や呼吸計の測定を試すことができます。</p>",
          "<p>人類細胞會視乎氧氣供應而採用兩種細胞呼吸。當骨骼肌在短跑等劇烈收縮時，氧氣供應追不上 ATP 需求，肌細胞便會以<strong>無氧細胞呼吸 (anaerobic cell respiration)</strong> 輔助有氧呼吸。</p>" +
          "<table><tr><th>比較項目</th><th>有氧呼吸 (aerobic respiration)</th><th>無氧呼吸 (人類)</th></tr>" +
          "<tr><td><strong>需要氧氣？</strong></td><td>需要</td><td>不需要</td></tr>" +
          "<tr><td><strong>每分子葡萄糖的 ATP 產量</strong></td><td>高 (完全氧化)</td><td>少 (每分子葡萄糖 2 個 ATP；不完全分解)</td></tr>" +
          "<tr><td><strong>細胞內位置</strong></td><td>細胞質及線粒體</td><td>只在細胞質</td></tr>" +
          "<tr><td><strong>最終產物</strong></td><td>二氧化碳 (CO<sub>2</sub>) 和水 (H<sub>2</sub>O)</td><td>乳酸 (lactate)，不產生 CO<sub>2</sub></td></tr>" +
          "<tr><td><strong>可用底物</strong></td><td>碳水化合物、脂質 (及氨基酸)</td><td>只限碳水化合物 (葡萄糖)</td></tr></table>" +
          "<p>即使缺氧，無氧呼吸也能快速提供少量 ATP 以應付短時間爆發活動，但乳酸會積聚，必須在氧氣恢復供應後分解。</p>" +
          "<p>C1.2.6 的互動工具讓你比較有氧與無氧呼吸途徑，並測試呼吸測定計的變量。</p>"
        ),
        examTip: L(
          "In humans, anaerobic respiration produces <strong>lactate</strong>—never ethanol and never CO<sub>2</sub>. When comparing pathways, state both sides (e.g. \"aerobic uses O<sub>2</sub> whereas anaerobic does not\").",
          "ヒトの嫌気呼吸の生成物は<strong>乳酸 (lactate)</strong> であり、エタノールや CO<sub>2</sub> は決して生じません。比較問題では「好気呼吸は O<sub>2</sub> を使うが、嫌気呼吸は使わない」のように両者に触れて答えます。",
          "人類無氧呼吸的產物是<strong>乳酸 (lactate)</strong>——絕不會產生乙醇，也不會產生 CO<sub>2</sub>。作比較題時要同時寫出兩者 (例如「有氧呼吸需要 O<sub>2</sub>，而無氧呼吸不需要」)。"
        )
      },
      {
        ref: "C1.2.6",
        ahl: false,
        heading: L("Variables affecting cell respiration and respirometers", "細胞呼吸の速度に影響する要因と呼吸計", "影響細胞呼吸速率的變量與呼吸測定計"),
        body: L(
          "<p>The rate of aerobic cell respiration can be measured experimentally using a <strong>respirometer</strong>—a sealed chamber connected to a capillary tube (manometer) containing a drop of coloured liquid, or digital O<sub>2</sub>/CO<sub>2</sub> sensors.</p>" +
          "<p><strong>How a simple respirometer works:</strong></p>" +
          "<ul><li><strong>Respiring organisms:</strong> germinating seeds (actively growing) or small invertebrates such as woodlice are placed in the chamber.</li>" +
          "<li><strong>CO<sub>2</sub> absorber:</strong> potassium hydroxide (<strong>KOH</strong>) solution or <strong>soda lime</strong> is placed in the tube (separated from the organisms by wire gauze) to absorb all CO<sub>2</sub> released.</li>" +
          "<li><strong>Measuring O<sub>2</sub> uptake:</strong> because all CO<sub>2</sub> is absorbed, any decrease in gas volume in the chamber equals the <strong>volume of O<sub>2</sub> consumed</strong>. Pressure drops and the coloured liquid moves towards the respiring tube.</li>" +
          "<li><strong>Control tube:</strong> a second tube with inert glass beads (or boiled/dead seeds) of equal volume and KOH corrects for any changes in atmospheric pressure or temperature.</li>" +
          "<li><strong>Calculating rate:</strong> volume of O<sub>2</sub> uptake <em>V</em> = π<em>r</em><sup>2</sup><em>d</em> (where <em>r</em> is capillary radius and <em>d</em> is corrected distance moved). Divide by time and organism mass: rate = <em>V</em> ÷ (time × mass), e.g. mm<sup>3</sup> min<sup>−1</sup> g<sup>−1</sup>.</li></ul>" +
          "<p><strong>Key variables affecting respiration rate:</strong></p>" +
          "<ul><li><strong>Temperature:</strong> controlled with a thermostatic water bath; raising temperature increases kinetic energy and enzyme–substrate collisions up to an optimum, above which enzymes denature.</li>" +
          "<li><strong>Substrate type and concentration:</strong> e.g. yeast respires some sugars faster than others depending on available enzymes.</li>" +
          "<li><strong>Oxygen availability and organism mass/activity:</strong> active or germinating tissues respire faster per gram than dormant tissues.</li></ul>",
          "<p>好気呼吸の速度は、<strong>呼吸計 (respirometer)</strong> を用いて実験的に測定できます。呼吸計は、着色液の滴を入れた毛細管 (マノメーター) に接続された密閉容器、またはデジタル式の O<sub>2</sub>・CO<sub>2</sub> センサーを備えた装置です。</p>" +
          "<p><strong>簡単な呼吸計の仕組み:</strong></p>" +
          "<ul><li><strong>呼吸する生物:</strong> 発芽しつつある種子や、ワラジムシなどの小型無脊椎動物を容器に入れます。</li>" +
          "<li><strong>CO<sub>2</sub> 吸収剤:</strong> 水酸化カリウム (<strong>KOH</strong>) 水溶液または<strong>ソーダ石灰 (soda lime)</strong> を管内に入れ (生物が触れないよう金網などで仕切る)、放出された CO<sub>2</sub> をすべて吸収させます。</li>" +
          "<li><strong>O<sub>2</sub> 消費量の測定:</strong> 生じた CO<sub>2</sub> がすべて吸収されるため、容器内の気体体積の減少分はそのまま<strong>消費された O<sub>2</sub> の体積</strong>に等しくなります。圧力が下がり、着色液は生物を入れた管の方へ移動します。</li>" +
          "<li><strong>対照管 (control):</strong> 同じ体積のガラスビーズ (または煮沸して死んだ種子) と KOH を入れた第2の管を用意し、気圧や温度の変化による誤差を補正します。</li>" +
          "<li><strong>速度の計算:</strong> O<sub>2</sub> 消費量 <em>V</em> = π<em>r</em><sup>2</sup><em>d</em> (<em>r</em> は毛細管の半径、<em>d</em> は補正後の移動距離)。時間と生物の質量で割って、速度 = <em>V</em> ÷ (時間 × 質量) (例：mm<sup>3</sup> min<sup>−1</sup> g<sup>−1</sup>) を求めます。</li></ul>" +
          "<p><strong>呼吸速度に影響する主な変数:</strong></p>" +
          "<ul><li><strong>温度:</strong> 恒温水槽 (water bath) で一定に保ちます。温度上昇により分子の運動エネルギーと酵素–基質の衝突頻度が増え、最適温度までは速度が上昇し、それを超えると酵素が変性します。</li>" +
          "<li><strong>基質の種類と濃度:</strong> たとえば酵母は、もつ酵素によって糖の種類ごとに異なる速度で呼吸します。</li>" +
          "<li><strong>酸素の利用可能性と生物の質量・活動度:</strong> 発芽中の種子や活発な動物は、休眠中の種子より単位質量あたりの呼吸速度が大きくなります。</li></ul>",
          "<p>有氧細胞呼吸的速率可用<strong>呼吸測定計 (respirometer)</strong> 實驗量度——這是一個連接著毛細管 (壓力計，內有色液滴) 的密封容器，或配合數碼 O<sub>2</sub>／CO<sub>2</sub> 感應器使用。</p>" +
          "<p><strong>簡易呼吸測定計的原理：</strong></p>" +
          "<ul><li><strong>呼吸生物：</strong>把發芽種子或小型無脊椎動物 (如潮蟲 woodlice) 放入反應管內。</li>" +
          "<li><strong>CO<sub>2</sub> 吸收劑：</strong>管內放入氫氧化鉀 (<strong>KOH</strong>) 溶液或<strong>鹼石灰 (soda lime)</strong> (以金屬網與生物隔開)，把釋出的 CO<sub>2</sub> 全部吸收。</li>" +
          "<li><strong>量度耗氧量：</strong>由於所有 CO<sub>2</sub> 都被吸收，密封管內氣體體積的減少就等於<strong>消耗的 O<sub>2</sub> 體積</strong>。氣壓下降，色液便向著放入生物的管移動。</li>" +
          "<li><strong>對照管 (control)：</strong>另一支管放入同等體積的惰性玻璃珠 (或煮熟的死種子) 及 KOH，用以校正大氣壓或溫度變化帶來的誤差。</li>" +
          "<li><strong>計算速率：</strong>耗氧體積 <em>V</em> = π<em>r</em><sup>2</sup><em>d</em> (<em>r</em> 為毛細管半徑，<em>d</em> 為校正後的移動距離)，再除以時間和生物質量：速率 = <em>V</em> ÷ (時間 × 質量)，例如 mm<sup>3</sup> min<sup>−1</sup> g<sup>−1</sup>。</li></ul>" +
          "<p><strong>影響呼吸速率的主要變量：</strong></p>" +
          "<ul><li><strong>溫度：</strong>以恆溫水浴控制；在最適溫度前，升溫會增加動能與酶–底物碰撞頻率，過高則使酶變性。</li>" +
          "<li><strong>底物種類與濃度：</strong>例如酵母因體內擁有的酶不同，呼吸不同糖類的速率有異。</li>" +
          "<li><strong>氧氣供應與生物質量／活躍度：</strong>正在發芽的種子或活躍動物每克的呼吸速率高於休眠組織。</li></ul>"
        ),
        widget: "cell-respiration",
        widgetOptions: { tab: 0 },
        examTip: L(
          "Always explain WHY KOH or soda lime is needed: without it, CO<sub>2</sub> released replaces O<sub>2</sub> absorbed, so gas volume barely changes during aerobic respiration of glucose and the manometer liquid will not measure O<sub>2</sub> uptake.",
          "KOH やソーダ石灰がなぜ必要かを必ず説明できるようにしましょう。これらがないと、グルコースの好気呼吸では消費された O<sub>2</sub> と同じ体積の CO<sub>2</sub> が放出されるため、気体の体積がほとんど変わらず、O<sub>2</sub> 吸収量を測れません。",
          "務必記住為何需要 KOH 或鹼石灰：若沒有它們，有氧呼吸葡萄糖時釋出的 CO<sub>2</sub> 會補回消耗的 O<sub>2</sub>，氣體體積幾乎不變，壓力計便無法量度耗氧量。"
        )
      },
      {
        ref: "C1.2.7",
        ahl: true,
        heading: L("NAD as a hydrogen carrier and oxidation", "水素伝達体としての NAD と酸化", "NAD 作為氫載體及氧化作用"),
        body: L(
          "<p>During aerobic cell respiration, carbon compounds are broken down in small steps by <strong>oxidation</strong>. In biological reactions, <strong>oxidation</strong> commonly occurs by the <strong>removal of hydrogen</strong> (each hydrogen atom carries one electron and one proton, H = H<sup>+</sup> + e<sup>−</sup>), whereas <strong>reduction</strong> is the <strong>gain of hydrogen / electrons</strong>.</p>" +
          "<p>The coenzyme <strong>NAD</strong> (nicotinamide adenine dinucleotide) acts as a reversible <strong>hydrogen carrier</strong>:</p>" +
          "<p>NAD<sup>+</sup> + 2H → NADH + H<sup>+</sup> &nbsp;(written simply as <strong>NAD → reduced NAD</strong>)</p>" +
          "<ul><li>When a substrate is oxidised (loses 2H), NAD<sup>+</sup> accepts the hydrogen (two electrons and one proton, with the second H<sup>+</sup> released into solution) and becomes <strong>reduced NAD</strong>.</li>" +
          "<li>Reduced NAD then carries those high-energy electrons to the electron transport chain in the mitochondrion—or, in anaerobic respiration, transfers hydrogen back to pyruvate to regenerate NAD<sup>+</sup>.</li></ul>" +
          "<p>A second hydrogen carrier, <strong>FAD</strong>, performs a similar role in the Krebs cycle, accepting 2H to form <strong>reduced FAD</strong> (FADH<sub>2</sub>).</p>",
          "<p>好気的な細胞呼吸では、炭素化合物は<strong>酸化 (oxidation)</strong> によって少しずつ分解されます。生体反応における<strong>酸化</strong>は多くの場合、<strong>水素の除去</strong>によって起こり (各水素原子は電子1個と陽子1個をもつ: H = H<sup>+</sup> + e<sup>−</sup>)、<strong>還元 (reduction)</strong> は<strong>水素／電子の獲得</strong>です。</p>" +
          "<p>補酵素 <strong>NAD</strong> (ニコチンアミドアデニンジヌクレオチド) は可逆的な<strong>水素伝達体 (hydrogen carrier)</strong> として働きます。</p>" +
          "<p>NAD<sup>+</sup> + 2H → NADH + H<sup>+</sup> &nbsp;(簡単に <strong>NAD → 還元型 NAD</strong> とも書く)</p>" +
          "<ul><li>基質が酸化されて 2H を失うと、NAD<sup>+</sup> が水素 (電子2個と陽子1個；もう1個の H<sup>+</sup> は溶液中へ) を受け取り、<strong>還元型 NAD (reduced NAD)</strong> になります。</li>" +
          "<li>還元型 NAD は高エネルギー電子をミトコンドリアの電子伝達系へ運びます。嫌気呼吸ではピルビン酸に水素を渡して NAD<sup>+</sup> を再生します。</li></ul>" +
          "<p>もう1つの水素伝達体 <strong>FAD</strong> もクレブス回路で同様の働きをし、2H を受け取って<strong>還元型 FAD (reduced FAD</strong>, FADH<sub>2</sub>) になります。</p>",
          "<p>在有氧細胞呼吸過程中，碳化合物透過<strong>氧化 (oxidation)</strong> 逐步分解。在生物化學反應中，<strong>氧化</strong>通常透過<strong>移除氫</strong>來進行 (每個氫原子包含一個電子和一個質子，H = H<sup>+</sup> + e<sup>−</sup>)，而<strong>還原 (reduction)</strong> 則是<strong>獲得氫／電子</strong>。</p>" +
          "<p>輔酶 <strong>NAD</strong> (煙酰胺腺嘌呤二核苷酸) 擔任可逆轉的<strong>氫載體 (hydrogen carrier)</strong>：</p>" +
          "<p>NAD<sup>+</sup> + 2H → NADH + H<sup>+</sup> &nbsp;(常簡寫為 <strong>NAD → 還原態 NAD</strong>)</p>" +
          "<ul><li>當底物被氧化 (失去 2H) 時，NAD<sup>+</sup> 接受氫 (兩個電子和一個質子，另一個 H<sup>+</sup> 釋放到溶液中) 而成為<strong>還原態 NAD (reduced NAD)</strong>。</li>" +
          "<li>還原態 NAD 把這些高能電子運送到線粒體的電子傳遞鏈；在無氧呼吸中，則把氫傳回丙酮酸以再生 NAD<sup>+</sup>。</li></ul>" +
          "<p>另一種氫載體 <strong>FAD</strong> 在克雷伯氏循環中扮演類似角色，接受 2H 後形成<strong>還原態 FAD (reduced FAD</strong>，即 FADH<sub>2</sub>)。</p>"
        )
      },
      {
        ref: "C1.2.8",
        ahl: true,
        heading: L("Glycolysis: glucose to pyruvate", "解糖系：グルコースからピルビン酸へ", "糖酵解：葡萄糖轉化為丙酮酸"),
        body: L(
          "<p><strong>Glycolysis</strong> is the first stage of both aerobic and anaerobic cell respiration. It takes place in the <strong>cytoplasm</strong> and requires <strong>no oxygen</strong>.</p>" +
          "<p>A 6-carbon (6C) glucose molecule is converted into two 3-carbon (3C) <strong>pyruvate</strong> molecules through four main steps:</p>" +
          "<ol><li><strong>Phosphorylation:</strong> <strong>2 ATP</strong> are hydrolysed to add two phosphate groups to 6C glucose, forming a phosphorylated 6C hexose sugar. This makes the molecule less stable and ready to split.</li>" +
          "<li><strong>Lysis:</strong> the phosphorylated 6C sugar splits into two <strong>3C triose phosphate</strong> molecules.</li>" +
          "<li><strong>Oxidation:</strong> hydrogen is removed from each 3C triose phosphate and accepted by NAD<sup>+</sup>, forming <strong>2 reduced NAD</strong> per glucose.</li>" +
          "<li><strong>ATP formation:</strong> phosphate groups are transferred directly from the 3C intermediates to ADP (substrate-level phosphorylation), producing <strong>4 ATP</strong> and leaving <strong>2 pyruvate (3C)</strong> molecules.</li></ol>" +
          "<p><strong>Net yield per glucose molecule:</strong> <strong>2 pyruvate</strong>, <strong>net 2 ATP</strong> (4 produced − 2 invested), and <strong>2 reduced NAD</strong>.</p>",
          "<p><strong>解糖系 (glycolysis)</strong> は好気呼吸と嫌気呼吸の両方に共通する最初の段階です。<strong>細胞質 (cytoplasm)</strong> で起こり、<strong>酸素を必要としません</strong>。</p>" +
          "<p>炭素6個 (6C) のグルコース1分子が、主に4つの段階を経て炭素3個 (3C) の<strong>ピルビン酸 (pyruvate)</strong> 2分子に変換されます。</p>" +
          "<ol><li><strong>リン酸化 (phosphorylation):</strong> <strong>2 ATP</strong> が加水分解されて 6C のグルコースにリン酸基2個が付加され、リン酸化された 6C 六炭糖になります。これにより分子が不安定になり、分裂しやすくなります。</li>" +
          "<li><strong>開裂 (lysis):</strong> リン酸化された 6C 糖が、2分子の <strong>3C トリオースリン酸 (triose phosphate)</strong> に分かれます。</li>" +
          "<li><strong>酸化 (oxidation):</strong> 各 3C トリオースリン酸から水素が奪われて NAD<sup>+</sup> に渡され、グルコース1分子あたり <strong>2個の還元型 NAD</strong> ができます。</li>" +
          "<li><strong>ATP 合成:</strong> 3C 中間体から ADP へ直接リン酸基が移され (基質レベルのリン酸化)、<strong>4 ATP</strong> がつくられ、<strong>2分子のピルビン酸 (3C)</strong> が残ります。</li></ol>" +
          "<p><strong>グルコース1分子あたりの正味収量:</strong> <strong>ピルビン酸 2分子</strong>、<strong>正味 2 ATP</strong> (4 ATP 生成 − 2 ATP 消費)、<strong>還元型 NAD 2分子</strong>。</p>",
          "<p><strong>糖酵解 (glycolysis)</strong> 是有氧和無氧細胞呼吸共同的第一階段，在<strong>細胞質 (cytoplasm)</strong> 中進行，且<strong>不需要氧氣</strong>。</p>" +
          "<p>一分子六碳 (6C) 葡萄糖透過四個主要步驟轉化為兩分子三碳 (3C) <strong>丙酮酸 (pyruvate)</strong>：</p>" +
          "<ol><li><strong>磷酸化 (phosphorylation)：</strong>水解 <strong>2 個 ATP</strong>，把兩個磷酸基團加到 6C 葡萄糖上，形成磷酸化的 6C 己糖，使其較不穩定並準備裂解。</li>" +
          "<li><strong>裂解 (lysis)：</strong>磷酸化的 6C 糖分裂為兩分子 <strong>3C 磷酸丙糖 (triose phosphate)</strong>。</li>" +
          "<li><strong>氧化 (oxidation)：</strong>每個 3C 磷酸丙糖被移除氫並由 NAD<sup>+</sup> 接受，每分子葡萄糖產生 <strong>2 個還原態 NAD</strong>。</li>" +
          "<li><strong>ATP 合成：</strong>磷酸基團由 3C 中間產物直接轉移到 ADP (底物水平磷酸化)，合成 <strong>4 個 ATP</strong>，剩下 <strong>2 分子丙酮酸 (3C)</strong>。</li></ol>" +
          "<p><strong>每分子葡萄糖的淨產量：</strong><strong>2 丙酮酸</strong>、<strong>淨 2 ATP</strong> (產生 4 個 − 消耗 2 個)、<strong>2 還原態 NAD</strong>。</p>"
        ),
        examTip: L(
          "Always specify a <strong>net</strong> yield of 2 ATP per glucose (4 made minus 2 used in phosphorylation). Remember glycolysis needs NO oxygen and happens in the cytoplasm.",
          "ATP の収量は必ずグルコース1分子あたり<strong>正味 (net) 2 ATP</strong> (4個生成 − リン酸化で2個消費) と書きます。解糖系は酸素不要で細胞質で起こる点も確認しましょう。",
          "答題時必須寫明每分子葡萄糖的<strong>淨 (net)</strong> 產量是 2 ATP (製造 4 個減去磷酸化消耗 2 個)。記住糖酵解不需要氧氣，在細胞質進行。"
        )
      },
      {
        ref: "C1.2.9",
        ahl: true,
        heading: L("Pyruvate to lactate: regenerating NAD in animals", "ピルビン酸から乳酸へ：動物での NAD の再生", "丙酮酸轉為乳酸：動物體內再生 NAD"),
        body: L(
          "<p>When oxygen is scarce in animal cells (such as vigorously contracting skeletal muscle), the mitochondrial electron transport chain cannot run and reduced NAD cannot be re-oxidised there.</p>" +
          "<p>If all NAD<sup>+</sup> stayed locked up as reduced NAD, triose phosphate oxidation in glycolysis would stop and even the 2 ATP from glycolysis would be lost.</p>" +
          "<p>To prevent this, animal cells reduce <strong>pyruvate (3C) to lactate (3C)</strong> in the cytoplasm:</p>" +
          "<p>pyruvate + reduced NAD → <strong>lactate</strong> + NAD<sup>+</sup></p>" +
          "<ul><li>Hydrogen is transferred from reduced NAD back to pyruvate (no CO<sub>2</sub> is released).</li>" +
          "<li>This <strong>regenerates oxidised NAD<sup>+</sup></strong>, allowing <strong>glycolysis to continue</strong> and maintain a net yield of 2 ATP per glucose.</li></ul>" +
          "<p>When oxygen becomes available again after exercise, lactate is transported to the liver and oxidised back to pyruvate (either entering aerobic respiration or converted back into glucose/glycogen).</p>",
          "<p>動物の細胞で酸素が不足すると (激しく収縮している骨格筋など)、ミトコンドリアの電子伝達系が止まり、そこで還元型 NAD を再酸化できなくなります。</p>" +
          "<p>もしすべての NAD<sup>+</sup> が還元型 NAD のままになると、解糖系のトリオースリン酸の酸化が止まり、解糖系の 2 ATP すら得られなくなります。</p>" +
          "<p>これを防ぐため、動物細胞は細胞質で<strong>ピルビン酸 (3C) を乳酸 (3C) に還元</strong>します。</p>" +
          "<p>ピルビン酸 + 還元型 NAD → <strong>乳酸 (lactate)</strong> + NAD<sup>+</sup></p>" +
          "<ul><li>還元型 NAD からピルビン酸へ水素が戻されます (CO<sub>2</sub> は放出されません)。</li>" +
          "<li>これにより<strong>酸化型の NAD<sup>+</sup> が再生</strong>され、<strong>解糖系が回り続ける</strong>ため、グルコース1分子あたり正味 2 ATP を得続けられます。</li></ul>" +
          "<p>運動後に酸素が再び十分供給されると、乳酸は肝臓へ運ばれてピルビン酸に酸化され、好気呼吸に入るかグルコース・グリコーゲンに戻されます。</p>",
          "<p>當動物細胞缺氧時 (例如劇烈收縮的骨骼肌)，線粒體內的電子傳遞鏈無法運作，還原態 NAD 無法在那裏被再氧化。</p>" +
          "<p>若所有 NAD<sup>+</sup> 都停留在還原態 NAD 的狀態，糖酵解中的磷酸丙糖氧化便會停止，連僅有的 2 個 ATP 也無法產生。</p>" +
          "<p>為避免這情況，動物細胞在細胞質中把<strong>丙酮酸 (3C) 還原為乳酸 (3C)</strong>：</p>" +
          "<p>丙酮酸 + 還原態 NAD → <strong>乳酸 (lactate)</strong> + NAD<sup>+</sup></p>" +
          "<ul><li>氫由還原態 NAD 轉回給丙酮酸 (沒有釋出 CO<sub>2</sub>)。</li>" +
          "<li>這過程<strong>再生了氧化態 NAD<sup>+</sup></strong>，使<strong>糖酵解得以繼續</strong>，維持每分子葡萄糖淨產生 2 個 ATP。</li></ul>" +
          "<p>運動過後氧氣恢復供應時，乳酸會運往肝臟再氧化為丙酮酸 (繼而進入有氧呼吸或轉回葡萄糖／糖原)。</p>"
        ),
        examTip: L(
          "If asked why pyruvate is converted to lactate, do NOT just say \"to make energy\". The conversion itself makes zero ATP—its purpose is to <strong>regenerate NAD<sup>+</sup> so glycolysis can continue</strong>.",
          "「なぜピルビン酸が乳酸に変えられるのか」と問われたとき、「エネルギーをつくるため」とだけ答えないこと。この反応自体では ATP はつくられず、目的は<strong>解糖系を続けるために NAD<sup>+</sup> を再生すること</strong>です。",
          "問及為何丙酮酸要轉化為乳酸時，切勿只答「為了產生能量」。這步本身不產生 ATP，其目的是<strong>再生 NAD<sup>+</sup>，好讓糖酵解繼續進行</strong>。"
        )
      },
      {
        ref: "C1.2.10",
        ahl: true,
        heading: L("Anaerobic respiration in yeast: baking and brewing", "酵母の嫌気呼吸：製パンと醸造", "酵母的無氧呼吸：烘焙與釀酒"),
        body: L(
          "<p>In the absence of oxygen, <strong>yeast</strong> carries out anaerobic cell respiration (ethanol fermentation) in its cytoplasm in two steps:</p>" +
          "<ol><li>Pyruvate (3C) is <strong>decarboxylated</strong> (loses one carbon as <strong>CO<sub>2</sub></strong>) to form a 2-carbon compound.</li>" +
          "<li>This 2-carbon compound accepts hydrogen from <strong>reduced NAD</strong> to form <strong>ethanol (2C)</strong>, <strong>regenerating NAD<sup>+</sup></strong> so glycolysis can continue producing 2 ATP per glucose.</li></ol>" +
          "<p>Summary: pyruvate (3C) + reduced NAD → <strong>ethanol (2C)</strong> + <strong>CO<sub>2</sub></strong> + NAD<sup>+</sup></p>" +
          "<p><strong>Commercial applications of yeast fermentation:</strong></p>" +
          "<ul><li><strong>Baking:</strong> yeast respires sugars in bread dough. The <strong>CO<sub>2</sub></strong> gas bubbles get trapped in the dough, causing it to rise and become light (the small amount of ethanol evaporates in the oven).</li>" +
          "<li><strong>Brewing and winemaking:</strong> yeast respires sugars from malted barley or grape juice in anaerobic vessels to produce <strong>ethanol</strong> (plus CO<sub>2</sub> in sparkling drinks and beer).</li></ul>",
          "<p>酸素がないとき、<strong>酵母 (yeast)</strong> は細胞質で2段階の嫌気呼吸 (アルコール発酵 (ethanol fermentation)) を行います。</p>" +
          "<ol><li>ピルビン酸 (3C) が<strong>脱炭酸 (decarboxylation)</strong> され (炭素1個を <strong>CO<sub>2</sub></strong> として失う)、炭素2個の化合物になります。</li>" +
          "<li>この 2C 化合物が<strong>還元型 NAD</strong> から水素を受け取って<strong>エタノール (2C)</strong> になり、<strong>NAD<sup>+</sup> を再生</strong>するため、解糖系がグルコース1分子あたり 2 ATP をつくり続けられます。</li></ol>" +
          "<p>まとめ：ピルビン酸 (3C) + 還元型 NAD → <strong>エタノール (2C)</strong> + <strong>CO<sub>2</sub></strong> + NAD<sup>+</sup></p>" +
          "<p><strong>酵母の発酵の利用:</strong></p>" +
          "<ul><li><strong>製パン (baking):</strong> 酵母がパン生地中の糖を呼吸します。生じた <strong>CO<sub>2</sub></strong> の気泡が生地の中に閉じ込められて生地を膨らませます (少量のエタノールは焼くときに蒸発します)。</li>" +
          "<li><strong>醸造 (brewing):</strong> 酸素を遮断した容器で酵母が麦芽やブドウ果汁の糖を呼吸し、<strong>エタノール</strong>をつくります (ビールやスパークリング飲料では CO<sub>2</sub> も残します)。</li></ul>",
          "<p>在缺氧環境下，<strong>酵母 (yeast)</strong> 會在細胞質內分兩步進行無氧細胞呼吸 (乙醇發酵)：</p>" +
          "<ol><li>丙酮酸 (3C) 進行<strong>脫羧作用 (decarboxylation)</strong> (以 <strong>CO<sub>2</sub></strong> 形式失去一個碳)，形成二碳化合物。</li>" +
          "<li>這個 2C 化合物從<strong>還原態 NAD</strong> 接受氫而變成<strong>乙醇 (ethanol, 2C)</strong>，同時<strong>再生 NAD<sup>+</sup></strong>，使糖酵解能繼續每分子葡萄糖產生 2 個 ATP。</li></ol>" +
          "<p>總結：丙酮酸 (3C) + 還原態 NAD → <strong>乙醇 (2C)</strong> + <strong>CO<sub>2</sub></strong> + NAD<sup>+</sup></p>" +
          "<p><strong>酵母發酵的應用：</strong></p>" +
          "<ul><li><strong>烘焙 (baking)：</strong>酵母呼吸麵糰中的糖類，釋出的 <strong>CO<sub>2</sub></strong> 氣泡被困在麵糰中使其發酵膨脹 (少量乙醇在烘焗時揮發)。</li>" +
          "<li><strong>釀酒 (brewing)：</strong>在缺氧容器中，酵母呼吸麥芽或葡萄汁的糖類以產生<strong>乙醇</strong> (啤酒和氣泡酒亦保留 CO<sub>2</sub>)。</li></ul>"
        )
      },
      {
        ref: "C1.2.11",
        ahl: true,
        heading: L("The link reaction: pyruvate to acetyl-CoA", "リンク反応：ピルビン酸からアセチル CoA へ", "連結反應：丙酮酸轉為乙酰輔酶 A"),
        body: L(
          "<p>When oxygen is present, pyruvate (3C) is transported from the cytoplasm into the <strong>mitochondrial matrix</strong>. Here it undergoes the <strong>link reaction</strong>, which connects glycolysis to the Krebs cycle:</p>" +
          "<ol><li><strong>Decarboxylation:</strong> one carbon atom is removed from 3C pyruvate and released as <strong>CO<sub>2</sub></strong>, leaving a <strong>2C acetyl group</strong>.</li>" +
          "<li><strong>Oxidation:</strong> hydrogen is removed from the carbon chain and accepted by NAD<sup>+</sup>, forming <strong>reduced NAD</strong>.</li>" +
          "<li><strong>Coenzyme A binding:</strong> the 2C acetyl group combines with <strong>coenzyme A (CoA)</strong> to form <strong>acetyl-CoA</strong>.</li></ol>" +
          "<p>Because each glucose molecule produces two pyruvates in glycolysis, the link reaction runs <strong>twice per glucose</strong>, yielding <strong>2 acetyl-CoA</strong>, <strong>2 CO<sub>2</sub></strong> and <strong>2 reduced NAD</strong> (and zero ATP directly).</p>",
          "<p>酸素があるとき、ピルビン酸 (3C) は細胞質から<strong>ミトコンドリアのマトリックス (matrix)</strong> へ運ばれます。ここで解糖系とクレブス回路をつなぐ<strong>リンク反応 (link reaction)</strong> が起こります。</p>" +
          "<ol><li><strong>脱炭酸 (decarboxylation):</strong> 3C のピルビン酸から炭素1個が <strong>CO<sub>2</sub></strong> として取り除かれ、<strong>2C のアセチル基 (acetyl group)</strong> が残ります。</li>" +
          "<li><strong>酸化 (oxidation):</strong> 水素が取り除かれて NAD<sup>+</sup> に渡され、<strong>還元型 NAD</strong> が生じます。</li>" +
          "<li><strong>補酵素 A との結合:</strong> 2C のアセチル基が<strong>補酵素 A (coenzyme A, CoA)</strong> と結合し、<strong>アセチル CoA (acetyl-CoA)</strong> になります。</li></ol>" +
          "<p>グルコース1分子につきピルビン酸が2分子できるため、リンク反応は<strong>グルコース1分子あたり2回</strong>進み、<strong>アセチル CoA 2分子</strong>、<strong>CO<sub>2</sub> 2分子</strong>、<strong>還元型 NAD 2分子</strong>ができます (この段階では直接 ATP はつくられません)。</p>",
          "<p>有氧氣時，丙酮酸 (3C) 會由細胞質運入<strong>線粒體基質 (matrix)</strong>，並在該處進行連接糖酵解與克雷伯氏循環的<strong>連結反應 (link reaction)</strong>：</p>" +
          "<ol><li><strong>脫羧作用 (decarboxylation)：</strong>從 3C 丙酮酸移除一個碳原子並釋出為 <strong>CO<sub>2</sub></strong>，剩下 <strong>2C 乙酰基 (acetyl group)</strong>。</li>" +
          "<li><strong>氧化 (oxidation)：</strong>移除氫並由 NAD<sup>+</sup> 接受，形成<strong>還原態 NAD</strong>。</li>" +
          "<li><strong>與輔酶 A 結合：</strong>2C 乙酰基與<strong>輔酶 A (coenzyme A, CoA)</strong> 結合，形成<strong>乙酰輔酶 A (acetyl-CoA)</strong>。</li></ol>" +
          "<p>由於每分子葡萄糖經糖酵解產生兩分子丙酮酸，連結反應<strong>每分子葡萄糖進行兩次</strong>，產生 <strong>2 個乙酰輔酶 A</strong>、<strong>2 個 CO<sub>2</sub></strong> 和 <strong>2 個還原態 NAD</strong> (此階段不直接產生 ATP)。</p>"
        )
      },
      {
        ref: "C1.2.12",
        ahl: true,
        heading: L("The Krebs cycle", "クレブス回路", "克雷伯氏循環"),
        body: L(
          "<p>The <strong>Krebs cycle</strong> is a cyclical metabolic pathway (C1.1.13) occurring in the <strong>mitochondrial matrix</strong>. Each turn processes one 2C acetyl group:</p>" +
          "<ol><li><strong>Entry (2C + 4C → 6C):</strong> acetyl-CoA delivers its 2C acetyl group to a <strong>4C</strong> compound to form a <strong>6C</strong> compound. Coenzyme A is released and returns to the link reaction.</li>" +
          "<li><strong>First decarboxylation and oxidation (6C → 5C):</strong> the 6C compound loses one carbon as <strong>CO<sub>2</sub></strong> and is oxidised, reducing NAD<sup>+</sup> to <strong>reduced NAD</strong>, forming a <strong>5C</strong> compound.</li>" +
          "<li><strong>Second decarboxylation and regeneration (5C → 4C):</strong> the 5C compound loses another <strong>CO<sub>2</sub></strong> and undergoes further oxidations, generating <strong>1 ATP</strong> (by substrate-level phosphorylation), more <strong>reduced NAD</strong>, and <strong>reduced FAD</strong>, while <strong>regenerating the original 4C compound</strong> ready for the next acetyl-CoA.</li></ol>" +
          "<table><tr><th>Output</th><th>Per turn (1 acetyl-CoA)</th><th>Per glucose (2 turns)</th></tr>" +
          "<tr><td>CO<sub>2</sub> released</td><td>2</td><td>4</td></tr>" +
          "<tr><td>ATP formed directly</td><td>1</td><td>2</td></tr>" +
          "<tr><td>Reduced NAD formed</td><td>3</td><td>6</td></tr>" +
          "<tr><td>Reduced FAD formed</td><td>1</td><td>2</td></tr></table>",
          "<p><strong>クレブス回路 (Krebs cycle</strong>、クエン酸回路) は、<strong>ミトコンドリアのマトリックス</strong>で起こる循環型の代謝経路 (C1.1.13) です。1回転ごとに 2C のアセチル基1個が処理されます。</p>" +
          "<ol><li><strong>導入 (2C + 4C → 6C):</strong> アセチル CoA が 2C のアセチル基を <strong>4C</strong> 化合物に渡し、<strong>6C</strong> 化合物がつくられます。CoA は離れてリンク反応へ戻ります。</li>" +
          "<li><strong>1回目の脱炭酸と酸化 (6C → 5C):</strong> 6C 化合物が <strong>CO<sub>2</sub></strong> として炭素1個を失い、酸化されて <strong>還元型 NAD</strong> を生じ、<strong>5C</strong> 化合物になります。</li>" +
          "<li><strong>2回目の脱炭酸と再生 (5C → 4C):</strong> 5C 化合物がさらに <strong>CO<sub>2</sub></strong> を失い酸化されて、<strong>1 ATP</strong> (基質レベルのリン酸化)、さらなる<strong>還元型 NAD</strong>、および<strong>還元型 FAD</strong> を生じながら、<strong>もとの 4C 化合物を再生</strong>します。</li></ol>" +
          "<table><tr><th>生成物</th><th>1回転 (アセチル CoA 1個)</th><th>グルコース1分子 (2回転)</th></tr>" +
          "<tr><td>放出される CO<sub>2</sub></td><td>2</td><td>4</td></tr>" +
          "<tr><td>直接つくられる ATP</td><td>1</td><td>2</td></tr>" +
          "<tr><td>つくられる還元型 NAD</td><td>3</td><td>6</td></tr>" +
          "<tr><td>つくられる還元型 FAD</td><td>1</td><td>2</td></tr></table>",
          "<p><strong>克雷伯氏循環 (Krebs cycle)</strong> 是在<strong>線粒體基質</strong>內進行的循環代謝途徑 (C1.1.13)。每轉一圈處理一個 2C 乙酰基：</p>" +
          "<ol><li><strong>進入循環 (2C + 4C → 6C)：</strong>乙酰輔酶 A 把 2C 乙酰基交給一個 <strong>4C</strong> 化合物，形成 <strong>6C</strong> 化合物；輔酶 A 被釋出並回到連結反應重用。</li>" +
          "<li><strong>第一次脫羧與氧化 (6C → 5C)：</strong>6C 化合物以 <strong>CO<sub>2</sub></strong> 形式失去一個碳並被氧化，使 NAD<sup>+</sup> 還原為<strong>還原態 NAD</strong>，形成 <strong>5C</strong> 化合物。</li>" +
          "<li><strong>第二次脫羧與再生 (5C → 4C)：</strong>5C 化合物再失去一個 <strong>CO<sub>2</sub></strong> 並進一步被氧化，產生 <strong>1 個 ATP</strong> (底物水平磷酸化)、更多<strong>還原態 NAD</strong> 及<strong>還原態 FAD</strong>，同時<strong>再生原本的 4C 化合物</strong>以結合下一個乙酰輔酶 A。</li></ol>" +
          "<table><tr><th>產物</th><th>每圈 (1 乙酰輔酶 A)</th><th>每分子葡萄糖 (2 圈)</th></tr>" +
          "<tr><td>釋出的 CO<sub>2</sub></td><td>2</td><td>4</td></tr>" +
          "<tr><td>直接形成的 ATP</td><td>1</td><td>2</td></tr>" +
          "<tr><td>形成的還原態 NAD</td><td>3</td><td>6</td></tr>" +
          "<tr><td>形成的還原態 FAD</td><td>1</td><td>2</td></tr></table>"
        ),
        examTip: L(
          "You only need carbon numbers (2C + 4C → 6C → 5C → 4C) and the outputs—you do not need to memorise intermediate names like citrate or succinate. Notice that all 6 carbons of glucose have now been released as CO<sub>2</sub> (2 in link reaction + 4 in Krebs cycle).",
          "炭素数 (2C + 4C → 6C → 5C → 4C) と生成物だけを覚えれば十分で、クエン酸やコハク酸などの中間体の名前を暗記する必要はありません。この時点でグルコースの炭素6個すべてが CO<sub>2</sub> として放出されたこと (リンク反応で2個 + クレブス回路で4個) に注目しましょう。",
          "你只需記住碳數變化 (2C + 4C → 6C → 5C → 4C) 及產物，不必背誦檸檬酸、琥珀酸等中間物名稱。留意此時葡萄糖的全部 6 個碳已變成 CO<sub>2</sub> 釋出 (連結反應 2 個 + 克雷伯氏循環 4 個)。"
        )
      },
      {
        ref: "C1.2.13",
        ahl: true,
        heading: L("Transfer of energy to the electron transport chain", "電子伝達系へのエネルギー伝達", "能量傳遞至電子傳遞鏈"),
        body: L(
          "<p>By the end of the Krebs cycle, most of the usable energy from glucose is held in the reduced hydrogen carriers <strong>reduced NAD</strong> and <strong>reduced FAD</strong>, not in ATP yet.</p>" +
          "<p>These carriers move to the <strong>inner mitochondrial membrane</strong>, which is folded into <strong>cristae</strong> to provide a large surface area (B2.2.4):</p>" +
          "<ul><li>Reduced NAD and reduced FAD are <strong>re-oxidised</strong> back into NAD<sup>+</sup> and FAD, releasing hydrogen atoms.</li>" +
          "<li>Each hydrogen atom splits into a <strong>proton (H<sup>+</sup>)</strong> and a <strong>high-energy electron (e<sup>−</sup>)</strong>.</li>" +
          "<li>The electrons enter the <strong>electron transport chain (ETC)</strong>—a sequence of electron-carrier protein complexes embedded in the cristae.</li>" +
          "<li>As electrons pass from carrier to carrier through redox reactions, they move to lower energy levels and <strong>release energy</strong>.</li></ul>",
          "<p>クレブス回路が終わった時点で、グルコースから得られた利用可能なエネルギーの大部分は、まだ ATP ではなく<strong>還元型 NAD</strong> と<strong>還元型 FAD</strong> に蓄えられています。</p>" +
          "<p>これらの伝達体は、表面積を広げるために<strong>クリステ (cristae)</strong> として折りたたまれた<strong>ミトコンドリア内膜</strong>へ移動します (B2.2.4)。</p>" +
          "<ul><li>還元型 NAD と還元型 FAD は再び酸化されて NAD<sup>+</sup> と FAD に戻り、水素原子を放出します。</li>" +
          "<li>各水素原子は<strong>陽子 (プロトン, H<sup>+</sup>)</strong> と<strong>高エネルギー電子 (e<sup>−</sup>)</strong> に分かれます。</li>" +
          "<li>電子はクリステに埋め込まれた一連の電子伝達体タンパク質である<strong>電子伝達系 (electron transport chain, ETC)</strong> に入ります。</li>" +
          "<li>電子は酸化還元反応によって伝達体から伝達体へと低いエネルギー準位へ移る際に、<strong>エネルギーを放出</strong>します。</li></ul>",
          "<p>克雷伯氏循環結束時，來自葡萄糖的大部分可用能量仍儲存在氫載體<strong>還原態 NAD</strong> 和<strong>還原態 FAD</strong> 中，尚未變成 ATP。</p>" +
          "<p>這些載體移動到摺疊成<strong>嵴 (cristae)</strong> 以提供大表面積的<strong>線粒體內膜</strong> (B2.2.4)：</p>" +
          "<ul><li>還原態 NAD 和還原態 FAD 被<strong>再氧化</strong>為 NAD<sup>+</sup> 和 FAD，釋出氫原子。</li>" +
          "<li>每個氫原子分解為一個<strong>質子 (H<sup>+</sup>)</strong> 和一個<strong>高能電子 (e<sup>−</sup>)</strong>。</li>" +
          "<li>電子進入嵌入在嵴中的一系列電子載體蛋白——<strong>電子傳遞鏈 (electron transport chain, ETC)</strong>。</li>" +
          "<li>電子透過一系列氧化還原反應由一個載體傳到下一個、能量逐級下降時，便<strong>釋出能量</strong>。</li></ul>"
        )
      },
      {
        ref: "C1.2.14",
        ahl: true,
        heading: L("Generation of a proton gradient", "プロトン勾配の形成", "質子梯度的產生"),
        body: L(
          "<p>The energy released by electrons flowing along the electron transport chain is not used to make ATP directly. Instead, it drives active proton pumping:</p>" +
          "<ul><li>Carrier proteins in the inner mitochondrial membrane use this energy to <strong>pump protons (H<sup>+</sup>)</strong> from the <strong>mitochondrial matrix</strong> across the inner membrane into the <strong>intermembrane space</strong>.</li>" +
          "<li>Because the inner membrane's phospholipid bilayer blocks H<sup>+</sup> ions from diffusing freely back, and because the intermembrane space has a <strong>very small volume</strong> (B2.2.4), the concentration of H<sup>+</sup> rises rapidly there.</li>" +
          "<li>This creates a steep <strong>electrochemical proton gradient</strong> across the inner mitochondrial membrane (more positive charge and higher H<sup>+</sup> concentration in the intermembrane space than in the matrix).</li></ul>",
          "<p>電子伝達系を流れる電子が放出したエネルギーは、直接 ATP をつくるのではなく、プロトン (H<sup>+</sup>) の能動輸送に使われます。</p>" +
          "<ul><li>ミトコンドリア内膜の伝達体タンパク質は、このエネルギーを使って<strong>陽子 (H<sup>+</sup>)</strong> を<strong>マトリックス</strong>から内膜の向こう側の<strong>膜間腔 (intermembrane space)</strong> へ汲み出します。</li>" +
          "<li>内膜のリン脂質二重層は H<sup>+</sup> の自由な拡散を通さず、しかも膜間腔は<strong>体積が非常に小さい</strong> (B2.2.4) ため、膜間腔の H<sup>+</sup> 濃度は急速に高まります。</li>" +
          "<li>これにより、内膜をはさんで急な<strong>電気化学的プロトン勾配 (electrochemical proton gradient)</strong> が生じます (マトリックスより膜間腔の方が正の電荷と H<sup>+</sup> 濃度が高い)。</li></ul>",
          "<p>電子沿電子傳遞鏈流動所釋放的能量不會直接合成 ATP，而是用來主動泵送質子：</p>" +
          "<ul><li>線粒體內膜上的載體蛋白利用這股能量，把<strong>質子 (H<sup>+</sup>)</strong> 從<strong>線粒體基質</strong>跨過內膜泵入<strong>膜間腔 (intermembrane space)</strong>。</li>" +
          "<li>由於內膜的磷脂雙層阻擋 H<sup>+</sup> 自由擴散回來，加上膜間腔的<strong>體積非常細小</strong> (B2.2.4)，其中的 H<sup>+</sup> 濃度迅速上升。</li>" +
          "<li>這在線粒體內膜兩側形成陡峭的<strong>電化學質子梯度 (electrochemical proton gradient)</strong> (膜間腔比基質帶更多正電荷且 H<sup>+</sup> 濃度更高)。</li></ul>"
        )
      },
      {
        ref: "C1.2.15",
        ahl: true,
        heading: L("Chemiosmosis and ATP synthesis", "化学浸透と ATP 合成", "化學滲透與 ATP 合成"),
        body: L(
          "<p>The energy stored in the proton gradient is harvested by <strong>chemiosmosis</strong>—the diffusion of ions across a membrane down an electrochemical gradient to drive ATP synthesis:</p>" +
          "<ul><li>H<sup>+</sup> ions can cross the inner mitochondrial membrane back into the matrix only through transmembrane channels formed by the enzyme <strong>ATP synthase</strong>.</li>" +
          "<li>As H<sup>+</sup> ions diffuse down their steep electrochemical gradient through ATP synthase, they cause parts of the enzyme to rotate and change shape.</li>" +
          "<li>This mechanical energy drives the phosphorylation of ADP: <strong>ADP + P<sub>i</sub> → ATP</strong>.</li></ul>" +
          "<p>Combining the electron transport chain and chemiosmosis is called <strong>oxidative phosphorylation</strong>, which produces the vast majority of ATP generated during aerobic cell respiration.</p>",
          "<p>プロトン勾配に蓄えられたエネルギーは、<strong>化学浸透 (chemiosmosis)</strong> (電気化学的勾配に従ってイオンが膜を通過して拡散し、その力で ATP を合成する過程) によって回収されます。</p>" +
          "<ul><li>H<sup>+</sup> イオンがミトコンドリア内膜を通ってマトリックスへ戻れるのは、酵素 <strong>ATP 合成酵素 (ATP synthase)</strong> がつくる膜貫通チャネルだけです。</li>" +
          "<li>H<sup>+</sup> が急な電気化学的勾配に沿って ATP 合成酵素を通り抜けて拡散すると、酵素の一部が回転して立体構造が変化します。</li>" +
          "<li>この力学的なエネルギーによって ADP のリン酸化 <strong>ADP + P<sub>i</sub> → ATP</strong> が駆動されます。</li></ul>" +
          "<p>電子伝達系と化学浸透を合わせた過程は<strong>酸化的リン酸化 (oxidative phosphorylation)</strong> と呼ばれ、好気呼吸でつくられる ATP の大部分を生み出します。</p>",
          "<p>儲存在質子梯度中的能量透過<strong>化學滲透 (chemiosmosis)</strong> 回收——即離子順電化學梯度擴散穿過膜以驅動 ATP 合成：</p>" +
          "<ul><li>H<sup>+</sup> 離子只能經由跨膜酶 <strong>ATP 合成酶 (ATP synthase)</strong> 形成的通道，從膜間腔流回線粒體基質。</li>" +
          "<li>當 H<sup>+</sup> 順著陡峭的電化學梯度通過 ATP 合成酶擴散時，會推動酶的部分結構旋轉及改變構象。</li>" +
          "<li>這股機械能驅動 ADP 磷酸化：<strong>ADP + P<sub>i</sub> → ATP</strong>。</li></ul>" +
          "<p>電子傳遞鏈與化學滲透合稱<strong>氧化磷酸化 (oxidative phosphorylation)</strong>，它製造了有氧細胞呼吸中絕大部分的 ATP。</p>"
        ),
        widget: "cell-respiration",
        widgetOptions: { tab: 1 },
        examTip: L(
          "In chemiosmosis answers, state the direction clearly: H<sup>+</sup> is pumped <strong>from matrix to intermembrane space</strong> by the ETC, and diffuses back <strong>from intermembrane space to matrix through ATP synthase</strong>.",
          "化学浸透の記述では向きを正確に書きます。H<sup>+</sup> は ETC によって<strong>マトリックスから膜間腔へ</strong>汲み出され、<strong>ATP 合成酵素を通って膜間腔からマトリックスへ</strong>拡散して戻ります。",
          "在化學滲透題目中必須寫清方向：H<sup>+</sup> 由 ETC <strong>從基質泵入膜間腔</strong>，再<strong>經 ATP 合成酶由膜間腔擴散回基質</strong>。"
        )
      },
      {
        ref: "C1.2.16",
        ahl: true,
        heading: L("Oxygen: the terminal electron acceptor", "酸素：最終電子受容体", "氧：最終電子受體"),
        body: L(
          "<p>At the end of the electron transport chain, <strong>oxygen (O<sub>2</sub>)</strong> acts as the <strong>terminal electron acceptor</strong>. It combines with electrons leaving the final carrier and protons (H<sup>+</sup>) from the matrix to form <strong>water</strong>:</p>" +
          "<p><sup>1</sup>⁄<sub>2</sub> O<sub>2</sub> + 2e<sup>−</sup> + 2H<sup>+</sup> → H<sub>2</sub>O</p>" +
          "<p><strong>Why all mitochondrial stages stop without oxygen:</strong></p>" +
          "<ol><li>Without O<sub>2</sub> to accept electrons, electrons back up along the carriers and the <strong>electron transport chain stops</strong>.</li>" +
          "<li>Without electron flow, H<sup>+</sup> pumping and <strong>chemiosmosis stop</strong>.</li>" +
          "<li>Because the ETC is halted, reduced NAD and reduced FAD <strong>cannot be re-oxidised</strong> to NAD<sup>+</sup> and FAD.</li>" +
          "<li>Without oxidised NAD<sup>+</sup> and FAD to accept hydrogen, the <strong>link reaction and Krebs cycle also halt</strong>—even though O<sub>2</sub> is not a direct reactant in either stage.</li></ol>" +
          "<p>Only glycolysis can continue, provided pyruvate is converted to lactate (animals) or ethanol + CO<sub>2</sub> (yeast) to regenerate NAD<sup>+</sup>.</p>",
          "<p>電子伝達系の最後では、<strong>酸素 (O<sub>2</sub>)</strong> が<strong>最終電子受容体 (terminal electron acceptor)</strong> として働きます。最後の伝達体から離れた電子とマトリックスの陽子 (H<sup>+</sup>) と結びついて<strong>水</strong>をつくります。</p>" +
          "<p><sup>1</sup>⁄<sub>2</sub> O<sub>2</sub> + 2e<sup>−</sup> + 2H<sup>+</sup> → H<sub>2</sub>O</p>" +
          "<p><strong>酸素がないとミトコンドリアの全段階が止まる理由:</strong></p>" +
          "<ol><li>電子を受け取る O<sub>2</sub> がないと、伝達体上に電子が滞り<strong>電子伝達系が停止</strong>します。</li>" +
          "<li>電子が流れないため、H<sup>+</sup> の汲み出しと<strong>化学浸透が停止</strong>します。</li>" +
          "<li>ETC が止まると、還元型 NAD と還元型 FAD は NAD<sup>+</sup> と FAD に<strong>再酸化できなくなります</strong>。</li>" +
          "<li>酸化型の NAD<sup>+</sup> と FAD がなければ水素を受け取れないため、O<sub>2</sub> が直接の反応物ではない<strong>リンク反応とクレブス回路も停止</strong>します。</li></ol>" +
          "<p>動物では乳酸、酵母ではエタノールと CO<sub>2</sub> の生成によって NAD<sup>+</sup> を再生する限り、解糖系だけは続けられます。</p>",
          "<p>在電子傳遞鏈的末端，<strong>氧 (O<sub>2</sub>)</strong> 擔任<strong>最終電子受體 (terminal electron acceptor)</strong>。它與離開最後一個載體的電子及基質中的質子 (H<sup>+</sup>) 結合，形成<strong>水</strong>：</p>" +
          "<p><sup>1</sup>⁄<sub>2</sub> O<sub>2</sub> + 2e<sup>−</sup> + 2H<sup>+</sup> → H<sub>2</sub>O</p>" +
          "<p><strong>為何缺氧會令線粒體所有階段停止：</strong></p>" +
          "<ol><li>沒有 O<sub>2</sub> 接收電子，電子在載體上積滯，<strong>電子傳遞鏈停止</strong>。</li>" +
          "<li>沒有電子流動，H<sup>+</sup> 泵送和<strong>化學滲透停止</strong>。</li>" +
          "<li>由於 ETC 停頓，還原態 NAD 和還原態 FAD <strong>無法再氧化</strong>回 NAD<sup>+</sup> 和 FAD。</li>" +
          "<li>缺少氧化態 NAD<sup>+</sup> 和 FAD 來接收氫，即使 O<sub>2</sub> 不是直接反應物，<strong>連結反應和克雷伯氏循環也會隨之停止</strong>。</li></ol>" +
          "<p>只要透過把丙酮酸轉化為乳酸 (動物) 或乙醇 + CO<sub>2</sub> (酵母) 來再生 NAD<sup>+</sup>，只有糖酵解能繼續進行。</p>"
        ),
        examTip: L(
          "A favourite Paper 2 question asks why the Krebs cycle stops without oxygen even though O<sub>2</sub> does not react in it. Always trace the chain backwards: no O<sub>2</sub> → ETC stops → reduced NAD/FAD not re-oxidised → no NAD<sup>+</sup>/FAD for Krebs cycle.",
          "Paper 2 の定番問題として「O<sub>2</sub> はクレブス回路に直接使われないのに、なぜ無酸素で止まるのか」が問われます。必ず「O<sub>2</sub> 不足 → ETC 停止 → 還元型 NAD/FAD が再酸化されない → クレブス回路用の NAD<sup>+</sup>/FAD 不足」と逆にたどって説明しましょう。",
          "Paper 2 常考為何克雷伯氏循環雖不直接使用 O<sub>2</sub>，但在缺氧時仍會停止。緊記逆向推論：無 O<sub>2</sub> → ETC 停止 → 還原態 NAD／FAD 無法再氧化 → 缺乏 NAD<sup>+</sup>／FAD 供克雷伯氏循環使用。"
        )
      },
      {
        ref: "C1.2.17",
        ahl: true,
        heading: L("Lipids and carbohydrates as respiratory substrates", "呼吸基質としての脂質と炭水化物の違い", "脂質與碳水化合物作為呼吸底物的比較"),
        body: L(
          "<p>Both carbohydrates and lipids are used as respiratory substrates, but they enter cell respiration differently and yield different amounts of energy.</p>" +
          "<p><strong>How lipids enter respiration:</strong> triglycerides are hydrolysed to glycerol and fatty acids. Long fatty acid chains are cleaved into <strong>2-carbon acetyl groups</strong>, which combine with coenzyme A to enter the <strong>Krebs cycle as acetyl-CoA</strong>.</p>" +
          "<table><tr><th>Property</th><th>Carbohydrates (glucose)</th><th>Lipids (fatty acids)</th></tr>" +
          "<tr><td><strong>Entry point</strong></td><td>Glycolysis (cytoplasm)</td><td>Krebs cycle as acetyl-CoA (matrix)</td></tr>" +
          "<tr><td><strong>H : O ratio (reduction state)</strong></td><td>Lower (~2 : 1); already partly oxidised</td><td>Much higher (few O atoms, many C–H bonds); more reduced</td></tr>" +
          "<tr><td><strong>Energy / ATP yield per gram</strong></td><td>Lower (~17 kJ g<sup>−1</sup>)</td><td>Roughly double (~38 kJ g<sup>−1</sup>); yields more reduced NAD/FAD per gram</td></tr>" +
          "<tr><td><strong>Anaerobic respiration?</strong></td><td>Yes (via glycolysis)</td><td>No—strictly aerobic (requires O<sub>2</sub> for ETC and Krebs cycle)</td></tr>" +
          "<tr><td><strong>Oxygen needed per gram</strong></td><td>Lower</td><td>Higher (more hydrogen to oxidise to H<sub>2</sub>O)</td></tr></table>",
          "<p>炭水化物も脂質も呼吸基質として使われますが、細胞呼吸への入り方も、取り出せるエネルギー量も異なります。</p>" +
          "<p><strong>脂質が呼吸に入る仕組み:</strong> トリグリセリドはグリセロールと脂肪酸に加水分解されます。長い脂肪酸鎖は<strong>炭素2個のアセチル基</strong>に分解され、補酵素 A と結びついて<strong>アセチル CoA としてクレブス回路に入ります</strong>。</p>" +
          "<table><tr><th>性質</th><th>炭水化物 (グルコース)</th><th>脂質 (脂肪酸)</th></tr>" +
          "<tr><td><strong>呼吸への入口</strong></td><td>解糖系 (細胞質)</td><td>アセチル CoA としてクレブス回路 (マトリックス)</td></tr>" +
          "<tr><td><strong>H : O 比 (還元度)</strong></td><td>低い (約 2 : 1)；すでにある程度酸化されている</td><td>ずっと高い (O が少なく C–H 結合が多い)；より還元されている</td></tr>" +
          "<tr><td><strong>1 g あたりのエネルギー・ATP 収量</strong></td><td>低い (約 17 kJ g<sup>−1</sup>)</td><td>約2倍 (約 38 kJ g<sup>−1</sup>)；1 g あたりより多くの還元型 NAD・FAD を生じる</td></tr>" +
          "<tr><td><strong>嫌気呼吸での利用</strong></td><td>可能 (解糖系による)</td><td>不可 — 好気条件が必須 (クレブス回路と ETC に O<sub>2</sub> が必要)</td></tr>" +
          "<tr><td><strong>1 g あたりの酸素消費量</strong></td><td>少ない</td><td>多い (H<sub>2</sub>O へ酸化する水素が多い)</td></tr></table>",
          "<p>碳水化合物和脂質都可用作呼吸底物，但它們進入細胞呼吸的途徑及釋放的能量各有不同。</p>" +
          "<p><strong>脂質如何進入呼吸作用：</strong>甘油三酯水解為甘油和脂肪酸。長碳鏈脂肪酸被拆解成 <strong>2 碳乙酰基</strong>，與輔酶 A 結合後<strong>以乙酰輔酶 A 形式進入克雷伯氏循環</strong>。</p>" +
          "<table><tr><th>性質</th><th>碳水化合物 (葡萄糖)</th><th>脂質 (脂肪酸)</th></tr>" +
          "<tr><td><strong>進入點</strong></td><td>糖酵解 (細胞質)</td><td>以乙酰輔酶 A 進入克雷伯氏循環 (基質)</td></tr>" +
          "<tr><td><strong>H : O 比例 (還原程度)</strong></td><td>較低 (約 2 : 1)；已部分氧化</td><td>高得多 (氧原子少、C–H 鍵多)；還原程度更高</td></tr>" +
          "<tr><td><strong>每克能量／ATP 產量</strong></td><td>較低 (約 17 kJ g<sup>−1</sup>)</td><td>約為兩倍 (約 38 kJ g<sup>−1</sup>)；每克產生更多還原態 NAD／FAD</td></tr>" +
          "<tr><td><strong>能否無氧呼吸？</strong></td><td>可以 (經糖酵解)</td><td>不能 — 嚴格需氧 (克雷伯氏循環和 ETC 均需 O<sub>2</sub>)</td></tr>" +
          "<tr><td><strong>每克需氧量</strong></td><td>較少</td><td>較多 (需把更多氫氧化成 H<sub>2</sub>O)</td></tr></table>"
        ),
        examTip: L(
          "Link the higher energy yield of lipids directly to hydrogen: lipids have more C–H bonds (higher H : O ratio) per gram, so oxidising them generates more reduced NAD/FAD, more electron transport, a steeper H<sup>+</sup> gradient and more ATP.",
          "脂質の高いエネルギー収量は、必ず水素と結びつけて説明します。脂質は 1 g あたり C–H 結合が多く (H : O 比が高い) ため、酸化するとより多くの還元型 NAD/FAD ができ、ETC と H<sup>+</sup> 勾配を経てより多くの ATP がつくられます。",
          "回答為何脂質每克產能較高時，要直接連繫到氫：脂質每克的 C–H 鍵較多 (H : O 比例較高)，氧化後產生更多還原態 NAD／FAD，推動更多電子傳遞及更陡的 H<sup>+</sup> 梯度，合成更多 ATP。"
        )
      }
    ],

    natureOfScience: [
      L(
        "Ethical considerations in respirometry: when using live invertebrates (such as woodlice) in a respirometer, researchers must ensure organisms are separated from corrosive KOH or soda lime by gauze, kept within non-harmful temperatures, handled minimally, and returned safely to their natural habitat promptly—or replaced with germinating seeds where suitable.",
        "呼吸測定における倫理的配慮：ワラジムシなどの生きた無脊椎動物を呼吸計で使う場合、腐食性のある KOH やソーダ石灰に触れないよう金網で隔て、害のない温度範囲を保ち、取り扱いを最小限にして、実験後は速やかに元の生息地へ戻す (あるいは発芽種子で代替する) 必要があります。",
        "呼吸測定實驗中的倫理考慮：在呼吸測定計中使用活體無脊椎動物 (例如潮蟲) 時，研究人員必須用金屬網把它們與具腐蝕性的 KOH 或鹼石灰隔開，保持在無害溫度範圍內，盡量減少觸碰，並在實驗後盡快安全放回自然棲息地——或在合適時以發芽種子代替。"
      )
    ],

    keyTerms: [
      {
        term: L("ATP (adenosine triphosphate)", "ATP (アデノシン三リン酸)", "ATP (腺苷三磷酸)"),
        def: L(
          "A nucleotide with three phosphate groups that distributes usable energy within cells.",
          "3個のリン酸基をもち、細胞内で使えるエネルギーを分配するヌクレオチド。",
          "帶有三個磷酸基團、在細胞內分配可用能量的核苷酸。"
        ),
        ahl: false
      },
      {
        term: L("cell respiration", "細胞呼吸", "細胞呼吸"),
        def: L(
          "The controlled release of energy from carbon compounds inside cells to produce ATP.",
          "細胞内で炭素化合物から制御しながらエネルギーを放出し、ATP をつくる過程。",
          "在細胞內有控制地從碳化合物釋放能量以製造 ATP 的過程。"
        ),
        ahl: false
      },
      {
        term: L("aerobic respiration", "好気呼吸", "有氧呼吸"),
        def: L(
          "Cell respiration requiring oxygen, completely oxidising substrates to CO₂ and H₂O with a high ATP yield.",
          "酸素を必要とし、基質を CO₂ と H₂O まで完全に酸化して多くの ATP を生む細胞呼吸。",
          "需要氧氣的細胞呼吸，把底物完全氧化成 CO₂ 和 H₂O，產生大量 ATP。"
        ),
        ahl: false
      },
      {
        term: L("anaerobic respiration", "嫌気呼吸", "無氧呼吸"),
        def: L(
          "Cell respiration without oxygen, giving a small ATP yield in the cytoplasm (producing lactate in humans, or ethanol + CO₂ in yeast).",
          "酸素なしで行われ、細胞質で少量の ATP を生む細胞呼吸 (ヒトでは乳酸、酵母ではエタノールと CO₂ を生じる)。",
          "無須氧氣進行的細胞呼吸，在細胞質中產生少量 ATP (人類產生乳酸，酵母產生乙醇與 CO₂)。"
        ),
        ahl: false
      },
      {
        term: L("lactate", "乳酸", "乳酸"),
        def: L(
          "A 3-carbon product formed when pyruvate accepts hydrogen from reduced NAD in anaerobic animal cells.",
          "嫌気状態の動物細胞で、ピルビン酸が還元型 NAD から水素を受け取ってできる炭素3個の生成物。",
          "在無氧動物細胞中，丙酮酸從還原態 NAD 接受氫後形成的三碳產物。"
        ),
        ahl: false
      },
      {
        term: L("respirometer", "呼吸計", "呼吸測定計"),
        def: L(
          "Apparatus using a CO₂ absorber (KOH or soda lime) and a manometer to measure the rate of oxygen uptake by organisms.",
          "CO₂ 吸収剤 (KOH やソーダ石灰) とマノメーターを用いて、生物の酸素消費速度を測る装置。",
          "利用 CO₂ 吸收劑 (KOH 或鹼石灰) 和壓力計量度生物耗氧速率的儀器。"
        ),
        ahl: false
      },
      {
        term: L("NAD", "NAD", "NAD"),
        def: L(
          "A hydrogen-carrier coenzyme; NAD⁺ accepts 2H during substrate oxidation to become reduced NAD (NADH + H⁺).",
          "水素伝達体として働く補酵素。基質の酸化時に NAD⁺ が 2H を受け取り、還元型 NAD になる。",
          "擔任氫載體的輔酶；底物氧化時 NAD⁺ 接受 2H 成為還原態 NAD (NADH + H⁺)。"
        ),
        ahl: true
      },
      {
        term: L("oxidation", "酸化", "氧化"),
        def: L(
          "Loss of electrons, occurring during cell respiration commonly by the removal of hydrogen from carbon compounds.",
          "電子を失うこと。細胞呼吸では炭素化合物から水素が取り除かれる形でよく起こる。",
          "失去電子的過程；在細胞呼吸中通常透過從碳化合物移除氫來發生。"
        ),
        ahl: true
      },
      {
        term: L("glycolysis", "解糖系", "糖酵解"),
        def: L(
          "Cytoplasmic pathway converting one 6C glucose into two 3C pyruvate molecules with a net yield of 2 ATP and 2 reduced NAD.",
          "細胞質で 6C のグルコース1分子を 3C のピルビン酸2分子に変え、正味 2 ATP と還元型 NAD 2分子を得る経路。",
          "在細胞質中把一分子 6C 葡萄糖轉化為兩分子 3C 丙酮酸的途徑，淨產量為 2 ATP 和 2 還原態 NAD。"
        ),
        ahl: true
      },
      {
        term: L("pyruvate", "ピルビン酸", "丙酮酸"),
        def: L(
          "The 3-carbon product of glycolysis that enters the link reaction in mitochondria when oxygen is present.",
          "解糖系の産物である炭素3個の化合物。酸素があるとミトコンドリアでリンク反応に入る。",
          "糖酵解的三碳產物；有氧時進入線粒體參與連結反應。"
        ),
        ahl: true
      },
      {
        term: L("link reaction", "リンク反応", "連結反應"),
        def: L(
          "Mitochondrial matrix reaction in which 3C pyruvate is decarboxylated and oxidised to 2C acetyl-CoA, releasing CO₂ and reduced NAD.",
          "ミトコンドリアのマトリックスで 3C ピルビン酸が脱炭酸・酸化され、CO₂ と還元型 NAD を放出して 2C アセチル CoA になる反応。",
          "在線粒體基質中把 3C 丙酮酸脫羧及氧化為 2C 乙酰輔酶 A 的反應，同時釋出 CO₂ 和還原態 NAD。"
        ),
        ahl: true
      },
      {
        term: L("acetyl-CoA", "アセチル CoA", "乙酰輔酶 A"),
        def: L(
          "A 2-carbon acetyl group joined to coenzyme A; carries carbons from pyruvate or fatty acids into the Krebs cycle.",
          "炭素2個のアセチル基に補酵素 A が結合したもの。ピルビン酸や脂肪酸由来の炭素をクレブス回路へ運ぶ。",
          "與輔酶 A 結合的二碳乙酰基；把來自丙酮酸或脂肪酸的碳送入克雷伯氏循環。"
        ),
        ahl: true
      },
      {
        term: L("Krebs cycle", "クレブス回路", "克雷伯氏循環"),
        def: L(
          "Cyclical pathway in the mitochondrial matrix that oxidises and decarboxylates 2C acetyl groups, yielding CO₂, ATP, reduced NAD and reduced FAD.",
          "ミトコンドリアのマトリックスで 2C アセチル基を酸化・脱炭酸し、CO₂・ATP・還元型 NAD・還元型 FAD を生じる循環経路。",
          "在線粒體基質中把 2C 乙酰基氧化和脫羧的循環途徑，產生 CO₂、ATP、還原態 NAD 和還原態 FAD。"
        ),
        ahl: true
      },
      {
        term: L("electron transport chain", "電子伝達系", "電子傳遞鏈"),
        def: L(
          "Chain of electron carriers in mitochondrial cristae whose redox reactions release energy to pump H⁺ into the intermembrane space.",
          "ミトコンドリアのクリステに並ぶ電子伝達体の連鎖。酸化還元反応でエネルギーを放出し、H⁺ を膜間腔へ汲み出す。",
          "位於線粒體嵴上的電子載體鏈，透過氧化還原反應釋放能量把 H⁺ 泵入膜間腔。"
        ),
        ahl: true
      },
      {
        term: L("chemiosmosis", "化学浸透", "化學滲透"),
        def: L(
          "Diffusion of H⁺ ions down an electrochemical gradient through ATP synthase across the inner mitochondrial membrane to synthesise ATP.",
          "電気化学的勾配に従い、H⁺ が ATP 合成酵素を通ってミトコンドリア内膜を拡散し ATP を合成する過程。",
          "H⁺ 離子順著電化學梯度通過位於線粒體內膜上的 ATP 合成酶擴散，從而合成 ATP 的過程。"
        ),
        ahl: true
      },
      {
        term: L("ATP synthase", "ATP 合成酵素", "ATP 合成酶"),
        def: L(
          "Transmembrane enzyme in mitochondrial cristae that uses the flow of H⁺ down its gradient to phosphorylate ADP into ATP.",
          "ミトコンドリアのクリステにある膜貫通酵素。勾配に従う H⁺ の流れを利用して ADP を ATP にリン酸化する。",
          "位於線粒體嵴上的跨膜酶，利用順梯度流動的 H⁺ 把 ADP 磷酸化成 ATP。"
        ),
        ahl: true
      },
      {
        term: L("terminal electron acceptor", "最終電子受容体", "最終電子受體"),
        def: L(
          "Oxygen (O₂) at the end of the electron transport chain, combining with electrons and H⁺ to form H₂O.",
          "電子伝達系の末端にある酸素 (O₂)。電子と H⁺ と結合して水 (H₂O) をつくる。",
          "位於電子傳遞鏈末端的氧 (O₂)，與電子和 H⁺ 結合形成水 (H₂O)。"
        ),
        ahl: true
      }
    ],

    misconceptions: [
      {
        wrong: L(
          "Cell respiration creates energy, and ATP releases energy simply because breaking a chemical bond releases energy stored inside it.",
          "細胞呼吸はエネルギーを「つくり出し」、ATP は化学結合を切ることだけで内部に蓄えられたエネルギーを放出する。",
          "細胞呼吸會「製造」能量，而 ATP 單純靠斷開化學鍵就能釋出儲存在鍵內的能量。"
        ),
        right: L(
          "Energy is transformed, never created. Breaking a bond always requires energy; net usable energy is released only when new, more stable interactions and products form (for example during ATP hydrolysis to ADP + P<sub>i</sub> or glucose oxidation to CO<sub>2</sub> and H<sub>2</sub>O).",
          "エネルギーは変換されるだけで新たに生み出されるわけではありません。結合を切るには常にエネルギーが必要であり、より安定な新しい結合や生成物 (ATP の加水分解での ADP + P<sub>i</sub>、酸化での CO<sub>2</sub> と H<sub>2</sub>O など) ができるときに正味のエネルギーが放出されます。",
          "能量只會轉化而不會無中生有。斷開化學鍵總是需要輸入能量；只有當形成更穩定的新結構和產物時 (例如 ATP 水解成 ADP + P<sub>i</sub>，或葡萄糖氧化成 CO<sub>2</sub> 和 H<sub>2</sub>O) 才會淨釋出可用能量。"
        )
      },
      {
        wrong: L(
          "Yeast produces lactate during anaerobic respiration, just like human muscle cells.",
          "酵母もヒトの筋細胞と同じように、嫌気呼吸で乳酸をつくる。",
          "酵母進行無氧呼吸時也像人類肌細胞一樣產生乳酸。"
        ),
        right: L(
          "Human cells reduce pyruvate to lactate with no CO<sub>2</sub> released, whereas yeast decarboxylates and reduces pyruvate to ethanol and CO<sub>2</sub>.",
          "ヒトの細胞ではピルビン酸が CO<sub>2</sub> を出さずに乳酸へ還元されますが、酵母では脱炭酸と還元によってエタノールと CO<sub>2</sub> が生じます。",
          "人類細胞把丙酮酸還原為乳酸且不釋出 CO<sub>2</sub>；酵母則把丙酮酸脫羧及還原成乙醇和 CO<sub>2</sub>。"
        )
      },
      {
        wrong: L(
          "The CO<sub>2</sub> produced in aerobic respiration comes from the oxygen gas (O<sub>2</sub>) breathed in.",
          "好気呼吸で放出される CO<sub>2</sub> は、吸い込んだ酸素ガス (O<sub>2</sub>) に由来する。",
          "有氧呼吸產生的 CO<sub>2</sub> 來自吸入的氧氣 (O<sub>2</sub>)。"
        ),
        right: L(
          "The CO<sub>2</sub> comes from decarboxylation of organic carbon compounds (pyruvate in the link reaction and acetyl groups in the Krebs cycle). Inhaled O<sub>2</sub> combines with electrons and H<sup>+</sup> at the end of the ETC to form water (H<sub>2</sub>O).",
          "CO<sub>2</sub> は有機炭素化合物の脱炭酸 (リンク反応のピルビン酸とクレブス回路のアセチル基) に由来します。吸い込んだ O<sub>2</sub> は ETC の最後で電子と H<sup>+</sup> と結合して水 (H<sub>2</sub>O) になります。",
          "CO<sub>2</sub> 來自碳化合物的脫羧作用 (連結反應中的丙酮酸和克雷伯氏循環中的乙酰基)。吸入的 O<sub>2</sub> 在電子傳遞鏈末端與電子和 H<sup>+</sup> 結合生成水 (H<sub>2</sub>O)。"
        )
      },
      {
        wrong: L(
          "In a respirometer, the coloured drop moves because CO<sub>2</sub> is pushed out of the tube.",
          "呼吸計で着色液が動くのは、放出された CO<sub>2</sub> が液滴を押し出すからである。",
          "呼吸測定計中的色液移動是因為排出的 CO<sub>2</sub> 把液滴推出。"
        ),
        right: L(
          "KOH or soda lime absorbs every CO<sub>2</sub> molecule produced, so gas volume falls as O<sub>2</sub> is consumed; the drop moves <em>towards</em> the organisms to measure O<sub>2</sub> uptake.",
          "発生した CO<sub>2</sub> は KOH またはソーダ石灰にすべて吸収されるため、O<sub>2</sub> が消費されるにつれて気体体積が減少し、液滴は生物の方へ動いて O<sub>2</sub> 消費量を示します。",
          "所有產生的 CO<sub>2</sub> 都會被 KOH 或鹼石灰吸收，所以隨着消耗 O<sub>2</sub>，管內氣體體積減少，色液會移<em>向</em>生物以量度耗氧量。"
        )
      },
      {
        wrong: L(
          "Because oxygen only reacts at the electron transport chain, the link reaction and Krebs cycle keep running normally without oxygen.",
          "酸素が働くのは電子伝達系だけなので、酸素がなくてもリンク反応とクレブス回路は通常どおり回り続ける。",
          "因為氧只參與電子傳遞鏈，所以即使沒有氧氣，連結反應和克雷伯氏循環仍會照常進行。"
        ),
        right: L(
          "Without oxygen as the terminal electron acceptor, the ETC halts, reduced NAD and reduced FAD cannot be re-oxidised to NAD<sup>+</sup> and FAD, and the link reaction and Krebs cycle stop immediately for lack of oxidised hydrogen carriers.",
          "最終電子受容体の酸素がないと ETC が止まり、還元型 NAD と還元型 FAD が NAD<sup>+</sup> と FAD に戻れなくなるため、酸化型水素伝達体の不足によりリンク反応とクレブス回路も止まります。",
          "沒有氧作為最終電子受體，電子傳遞鏈便會停頓，還原態 NAD 和還原態 FAD 無法再氧化回 NAD<sup>+</sup> 和 FAD，連結反應和克雷伯氏循環亦會因缺乏氧化態氫載體而停止。"
        )
      }
    ],

    beyondSyllabus: [
      L(
        "You do not need to name every intermediate or enzyme of glycolysis and the Krebs cycle (such as hexokinase, phosphofructokinase, citrate, alpha-ketoglutarate, succinate or oxaloacetate); only hexose, triose phosphate, pyruvate, acetyl-CoA and 4C/6C/5C carbon counts are required.",
        "解糖系やクレブス回路のすべての中間体や酵素名 (ヘキソキナーゼ、ホスホフルクトキナーゼ、クエン酸、α-ケトグルタル酸、コハク酸、オキサロ酢酸など) を覚える必要はありません。六炭糖、トリオースリン酸、ピルビン酸、アセチル CoA、および 4C/6C/5C の炭素数だけで十分です。",
        "你不需要背誦糖酵解和克雷伯氏循環的所有中間產物和酶名稱 (例如己糖激酶、磷酸果糖激酶、檸檬酸、α-酮戊二酸、琥珀酸或草酰乙酸)；只需掌握己糖、磷酸丙糖、丙酮酸、乙酰輔酶 A 及 4C／6C／5C 碳數變化。"
      ),
      L(
        "You do not need to name individual electron transport chain complexes (Complexes I–IV) or mobile carriers such as ubiquinone (coenzyme Q) and cytochrome c.",
        "電子伝達系の各複合体 (複合体 I〜IV) や、ユビキノン (コエンザイム Q)・シトクロム c などの個別の伝達体名を覚える必要はありません。",
        "你不需要記住電子傳遞鏈各個複合體 (複合體 I–IV) 或泛醌 (輔酶 Q)、細胞色素 c 等個別載體的名稱。"
      ),
      L(
        "You do not need the enzymes or individual reaction steps of fatty acid beta-oxidation; only know that fatty acids are broken into 2-carbon acetyl groups that enter as acetyl-CoA.",
        "脂肪酸の β 酸化に関わる酵素や個々の反応段階を覚える必要はありません。脂肪酸が炭素2個のアセチル基に分解され、アセチル CoA として入ることだけを押さえれば十分です。",
        "你不需要認識脂肪酸 β-氧化的酶或各步反應細節；只需知道脂肪酸會分解為二碳乙酰基並以乙酰輔酶 A 形式進入呼吸作用。"
      ),
      L(
        "You do not need to memorise a rigid total ATP tally per glucose molecule (30 vs 32 vs 38 ATP), as real yields vary between tissues and textbooks; know the net 2 ATP in glycolysis, 1 ATP per Krebs turn, and that oxidative phosphorylation yields the large majority.",
        "グルコース1分子あたりの総 ATP 数を厳密な1つの数値 (30、32、38 ATP など) として暗記する必要はありません (実際の収量は組織や教科書で異なります)。解糖系で正味 2 ATP、クレブス回路1回転で 1 ATP ができ、大部分は酸化的リン酸化でつくられることを理解しましょう。",
        "你不需要死記每分子葡萄糖的單一固定總 ATP 數值 (30、32 或 38 個 ATP)，因不同組織和教材的計算各有差異；只需掌握糖酵解淨產 2 ATP、克雷伯氏循環每圈 1 ATP，而絕大部分由氧化磷酸化產生。"
      ),
      L(
        "You do not need to draw the full chemical ring structures of ATP, NAD<sup>+</sup>, FAD or coenzyme A, nor calculate standard redox potentials.",
        "ATP、NAD<sup>+</sup>、FAD、補酵素 A の詳細な化学構造式を描いたり、標準酸化還元電位を計算したりする必要はありません。",
        "你不需要繪畫 ATP、NAD<sup>+</sup>、FAD 或輔酶 A 的詳細化學結構式，也不必計算標準氧化還原電勢。"
      )
    ],

    links: [
      {
        to: "A1.2",
        why: L(
          "ATP is a nucleotide built from adenine, ribose and three phosphate groups, sharing the same structural blueprint as RNA nucleotides.",
          "ATP はアデニン・リボース・3つのリン酸基からなるヌクレオチドであり、RNA ヌクレオチドと同じ基本構造を共有しています。",
          "ATP 是由腺嘌呤、核糖和三個磷酸基團組成的核苷酸，與 RNA 核苷酸擁有相同的基本結構。"
        )
      },
      {
        to: "B1.1",
        why: L(
          "Carbohydrates (glucose) and lipids (fatty acids) act as the main respiratory substrates; lipids yield more energy per gram.",
          "炭水化物 (グルコース) と脂質 (脂肪酸) が主な呼吸基質であり、脂質の方が 1 g あたりのエネルギー収量が高いです。",
          "碳水化合物 (葡萄糖) 和脂質 (脂肪酸) 是主要呼吸底物；脂質每克產生的能量較多。"
        )
      },
      {
        to: "B2.2",
        why: L(
          "Mitochondrial compartmentalisation—cristae surface area, narrow intermembrane space and matrix—directly enables the link reaction, Krebs cycle, ETC and chemiosmosis.",
          "ミトコンドリアの区画化 (クリステの広い表面積、狭い膜間腔、マトリックス) が、リンク反応・クレブス回路・ETC・化学浸透を可能にしています。",
          "線粒體的區室化——嵴的表面積、狹窄的膜間腔和基質——直接促成連結反應、克雷伯氏循環、電子傳遞鏈和化學滲透。"
        )
      },
      {
        to: "B3.1",
        why: L(
          "Gas exchange supplies oxygen as the terminal electron acceptor for aerobic respiration and removes the carbon dioxide produced by decarboxylation.",
          "ガス交換は、好気呼吸の最終電子受容体である酸素を供給し、脱炭酸で生じた二酸化炭素を排出します。",
          "氣體交換為有氧呼吸供應作為最終電子受體的氧氣，並排出脫羧作用產生的二氧化碳。"
        )
      },
      {
        to: "C1.1",
        why: L(
          "Glycolysis is a linear metabolic pathway and the Krebs cycle is a cyclical pathway, both controlled by specific enzymes and sensitive to temperature.",
          "解糖系は直鎖状の代謝経路、クレブス回路は循環型の代謝経路であり、どちらも特定の酵素によって制御され、温度の影響を受けます。",
          "糖酵解是線性代謝途徑，克雷伯氏循環是循環代謝途徑，兩者皆受特定酶控制並對溫度敏感。"
        )
      },
      {
        to: "C1.3",
        why: L(
          "Photosynthesis and cell respiration both rely on electron transport chains and chemiosmosis across a membrane through ATP synthase to synthesise ATP.",
          "光合成と細胞呼吸はどちらも、膜をはさんだ電子伝達系と ATP 合成酵素を通る化学浸透によって ATP を合成します。",
          "光合作用與細胞呼吸同樣依靠跨膜的電子傳遞鏈，以及透過 ATP 合成酶進行的化學滲透來合成 ATP。"
        )
      }
    ],

    questions: [
      {
        id: "c1-2-q01", type: "mcq", ahl: false, difficulty: 1, ref: "C1.2.1", paper: "1A",
        stem: L(
          "Why is ATP described as the \"energy currency\" of a cell?",
          "ATP が細胞の「エネルギー通貨」と呼ばれるのはなぜか。",
          "為何 ATP 被稱為細胞的「能量貨幣」？"
        ),
        options: [
          L(
            "It is a small, soluble nucleotide that supplies immediate, manageable packets of energy wherever needed in the cell.",
            "小さく水溶性のヌクレオチドであり、細胞内の必要な場所で即座に扱いやすい単位のエネルギーを供給できるから。",
            "它是細小且水溶性的核苷酸，能在細胞任何需要的地方即時提供適量的能量。"
          ),
          L(
            "It is transported between organs in blood plasma to fuel distant cells.",
            "血しょうによって器官間を運ばれ、遠くの細胞にエネルギーを供給するから。",
            "它經血漿在器官之間運送，為遠處細胞提供能量。"
          ),
          L(
            "It stores more energy per gram than triglycerides for long-term energy reserves.",
            "長期エネルギー貯蔵のために、トリグリセリドより 1 g あたり多くのエネルギーを蓄えるから。",
            "它每克儲存的能量比甘油三酯多，適合長期儲備。"
          ),
          L(
            "It is a fibrous protein that releases energy when it denatures.",
            "変性するときにエネルギーを放出する線維状タンパク質だから。",
            "它是變性時會釋放能量的纖維狀蛋白質。"
          )
        ],
        answer: 0,
        explanation: L(
          "A is correct: ATP is a soluble nucleotide distributing immediate energy inside cells. B is false: ATP is made and used within each cell, not carried in blood. C describes lipids (fats), not ATP. D is false: ATP is a nucleotide, not a protein.",
          "A が正解です。ATP は細胞内で即座に使えるエネルギーを分配する水溶性のヌクレオチドです。B は誤りで、ATP は血液で運ばれず各細胞内で合成・消費されます。C は脂肪の説明、D は誤り (ATP はヌクレオチド) です。",
          "答案是 A：ATP 是水溶性核苷酸，在細胞內即時分配能量。B 錯誤：ATP 在每個細胞內製造和使用，不會由血液運送。C 描述的是脂質 (脂肪)。D 錯誤：ATP 是核苷酸，不是蛋白質。"
        )
      },
      {
        id: "c1-2-q02", type: "multi", ahl: false, difficulty: 1, ref: "C1.2.2", paper: "1A",
        stem: L(
          "Which cellular processes directly require a supply of energy from ATP? Select all that apply.",
          "ATP からのエネルギー供給を直接必要とする細胞過程はどれか。当てはまるものをすべて選べ。",
          "下列哪些細胞過程直接需要 ATP 提供能量？選出所有適用項目。"
        ),
        options: [
          L("Active transport of ions across a plasma membrane", "細胞膜を横切るイオンの能動輸送", "離子跨質膜的主動運輸"),
          L("Synthesis of polypeptides at ribosomes (anabolism)", "リボソームでのポリペプチド合成 (同化)", "在核糖體合成多肽 (同化作用)"),
          L("Movement of chromosomes during mitosis", "体細胞分裂における染色体の移動", "有絲分裂時染色體的移動"),
          L("Passive osmosis of water into a root hair cell", "根毛細胞への水の受動的な浸透", "水被動滲透進入根毛細胞"),
          L("Simple diffusion of oxygen across an alveolar wall", "肺胞壁を横切る酸素の単純拡散", "氧氣跨肺泡壁的簡單擴散")
        ],
        answer: [0, 1, 2],
        explanation: L(
          "Active transport (A), macromolecule synthesis/anabolism (B) and intracellular movement of components such as chromosomes (C) are the three main ATP-requiring processes. Osmosis (D) and simple diffusion (E) are passive processes driven by kinetic energy down gradients.",
          "能動輸送 (A)、高分子合成・同化 (B)、染色体などの細胞内運動 (C) が ATP を要する主な過程です。浸透 (D) と単純拡散 (E) は受動輸送であり ATP を消費しません。",
          "主動運輸 (A)、大分子合成／同化作用 (B) 及染色體等細胞組件的移動 (C) 是需要 ATP 的三大過程。滲透 (D) 和簡單擴散 (E) 是被動過程，不消耗 ATP。"
        )
      },
      {
        id: "c1-2-q03", type: "mcq", ahl: false, difficulty: 2, ref: "C1.2.3", paper: "1A",
        stem: L(
          "Which statement correctly describes energy transfers in the ATP–ADP cycle?",
          "ATP–ADP サイクルにおけるエネルギー移動について正しい記述はどれか。",
          "下列哪項正確描述 ATP–ADP 循環中的能量轉移？"
        ),
        options: [
          L(
            "Energy released by cell respiration drives phosphorylation of ADP + P<sub>i</sub> to form ATP, and hydrolysis of ATP to ADP + P<sub>i</sub> supplies usable energy for cell work.",
            "細胞呼吸で放出されたエネルギーが ADP + P<sub>i</sub> のリン酸化を駆動して ATP をつくり、ATP から ADP + P<sub>i</sub> への加水分解が細胞の仕事に使えるエネルギーを供給する。",
            "細胞呼吸釋放的能量驅動 ADP + P<sub>i</sub> 磷酸化形成 ATP，而 ATP 水解為 ADP + P<sub>i</sub> 則為細胞工作提供可用能量。"
          ),
          L(
            "Hydrolysis of ADP + P<sub>i</sub> produces ATP, while condensation of ATP releases energy for active transport.",
            "ADP + P<sub>i</sub> の加水分解が ATP をつくり、ATP の縮合が能動輸送のためのエネルギーを放出する。",
            "ADP + P<sub>i</sub> 水解製造 ATP，而 ATP 縮合釋出能量供主動運輸。"
          ),
          L(
            "Once ATP is hydrolysed to ADP, the ADP is broken down completely and excreted as urea.",
            "ATP が ADP に加水分解されると、ADP は完全に分解されて尿素として排出される。",
            "ATP 水解成 ADP 後，ADP 會被完全分解並以尿素形式排出。"
          ),
          L(
            "ATP is synthesised from glucose in a single step with 100% energy efficiency and no heat loss.",
            "ATP は熱をまったく出さず 100% の効率でグルコースから1段階で合成される。",
            "ATP 在沒有任何熱量散失下以 100% 效率由葡萄糖單步合成。"
          )
        ],
        answer: 0,
        explanation: L(
          "A is correct. B reverses hydrolysis and condensation. C is false: ADP and P<sub>i</sub> are continuously recycled back into ATP. D is false: respiration occurs in many enzyme-catalysed steps and releases thermal energy.",
          "A が正解です。B は加水分解と縮合が逆です。C は誤りで、ADP と P<sub>i</sub> は繰り返し ATP に再生されます。D も誤りで、呼吸は多段階の反応であり熱も放出します。",
          "答案是 A。B 把水解與縮合顛倒了。C 錯誤：ADP 和 P<sub>i</sub> 不斷循環再生成 ATP。D 錯誤：呼吸是多步酶催化反應，亦會釋出熱能。"
        )
      },
      {
        id: "c1-2-q04", type: "match", ahl: false, difficulty: 2, ref: "C1.2.3–6", paper: "1A",
        stem: L(
          "Match each process or experimental component to its correct description.",
          "各過程または実験装置の各部分と、正しい説明を組み合わせよ。",
          "把每個過程或實驗裝置與其正確描述配對。"
        ),
        pairs: [
          {
            left: L("Aerobic respiration in humans", "ヒトの好気呼吸", "人類的有氧呼吸"),
            right: L("Requires O₂; produces CO₂ and H₂O with a high ATP yield", "O₂ を必要とし、CO₂ と H₂O を生じて多くの ATP を得る", "需要 O₂；產生 CO₂ 和 H₂O，ATP 產量高")
          },
          {
            left: L("Anaerobic respiration in humans", "ヒトの嫌気呼吸", "人類的無氧呼吸"),
            right: L("Occurs in the cytoplasm without O₂; produces lactate and a small ATP yield", "O₂ なしで細胞質において起こり、乳酸と少量の ATP を生じる", "在細胞質中無氧進行；產生乳酸和少量 ATP")
          },
          {
            left: L("Phosphorylation of ADP", "ADP のリン酸化", "ADP 磷酸化"),
            right: L("Uses energy released from carbon compounds to synthesise ATP", "炭素化合物から放出されたエネルギーを使って ATP を合成する", "利用碳化合物釋出的能量來合成 ATP")
          },
          {
            left: L("KOH or soda lime in a respirometer", "呼吸計内の KOH またはソーダ石灰", "呼吸測定計中的 KOH 或鹼石灰"),
            right: L("Absorbs CO₂ so manometer movement measures O₂ uptake", "CO₂ を吸収し、マノメーターの動きで O₂ 吸収量を測れるようにする", "吸收 CO₂，使壓力計移動只量度耗氧量")
          }
        ],
        explanation: L(
          "Aerobic respiration completely oxidises carbon substrates using O₂; anaerobic respiration in human cells yields only 2 ATP and lactate in the cytoplasm; phosphorylation rebuilds ATP from ADP + Pᵢ; KOH/soda lime removes CO₂ so volume change reflects O₂ consumption.",
          "好気呼吸は O₂ を用いて炭素基質を完全酸化し、ヒトの嫌気呼吸は細胞質で乳酸と 2 ATP のみを生じます。リン酸化は ADP + Pᵢ から ATP を再生し、KOH・ソーダ石灰は CO₂ を吸収して O₂ 消費量だけを測れるようにします。",
          "有氧呼吸利用 O₂ 把碳底物完全氧化；人類無氧呼吸只在細胞質產生乳酸和少量 ATP；磷酸化由 ADP + Pᵢ 重建 ATP；KOH 或鹼石灰吸收 CO₂，使體積變化反映耗氧量。"
        )
      },
      {
        id: "c1-2-q05", type: "short", ahl: false, difficulty: 2, ref: "C1.2.5", paper: "2",
        commandTerm: "Distinguish", marks: 4,
        stem: L(
          "Distinguish between aerobic and anaerobic cell respiration in human skeletal muscle cells.",
          "ヒトの骨格筋細胞における好気呼吸と嫌気呼吸を区別して述べよ。",
          "區分人類骨骼肌細胞中的有氧細胞呼吸與無氧細胞呼吸。"
        ),
        markscheme: [
          L("Aerobic respiration requires oxygen, whereas anaerobic respiration does not require oxygen.", "好気呼吸は酸素を必要とするが、嫌気呼吸は酸素を必要としない。", "有氧呼吸需要氧氣，而無氧呼吸不需要氧氣。"),
          L("Aerobic respiration produces carbon dioxide and water, whereas anaerobic respiration produces lactate (no CO<sub>2</sub>).", "好気呼吸は二酸化炭素と水を生じるが、嫌気呼吸は乳酸を生じる (CO<sub>2</sub> は生じない)。", "有氧呼吸產生二氧化碳和水，而無氧呼吸產生乳酸 (不產生 CO<sub>2</sub>)。"),
          L("Aerobic respiration gives a high ATP yield per glucose, whereas anaerobic respiration gives a small ATP yield (2 ATP per glucose).", "好気呼吸はグルコース1分子あたりの ATP 収量が多いが、嫌気呼吸は少ない (グルコース1分子あたり 2 ATP)。", "有氧呼吸每分子葡萄糖的 ATP 產量高，而無氧呼吸產量少 (每分子葡萄糖 2 ATP)。"),
          L("Aerobic respiration occurs in the cytoplasm and mitochondria, whereas anaerobic respiration occurs only in the cytoplasm.", "好気呼吸は細胞質とミトコンドリアで起こるが、嫌気呼吸は細胞質のみで起こる。", "有氧呼吸在細胞質和線粒體進行，而無氧呼吸只在細胞質進行。")
        ],
        modelAnswer: L(
          "Aerobic respiration requires oxygen, takes place in both the cytoplasm and mitochondria, completely oxidises glucose to carbon dioxide and water, and gives a high ATP yield. Anaerobic respiration does not require oxygen, occurs only in the cytoplasm, breaks glucose down incompletely into lactate, and gives a small yield of ATP.",
          "好気呼吸は酸素を必要とし、細胞質とミトコンドリアの両方で起こり、グルコースを二酸化炭素と水に完全酸化して多くの ATP を生む。嫌気呼吸は酸素を必要とせず、細胞質のみで起こり、グルコースを不完全に乳酸へ分解して少量の ATP のみを生む。",
          "有氧呼吸需要氧氣，在細胞質和線粒體進行，把葡萄糖完全氧化成二氧化碳和水並產生大量 ATP。無氧呼吸不需要氧氣，只在細胞質進行，把葡萄糖不完全分解成乳酸並只產生少量 ATP。"
        )
      },
      {
        id: "c1-2-q06", type: "short", ahl: false, difficulty: 3, ref: "C1.2.6", paper: "1B",
        commandTerm: "Calculate", marks: 5,
        data: L(
          "<p>A student used a simple respirometer to measure the oxygen uptake of 5.0 g of germinating pea seeds over 20 minutes at two temperatures. A control tube contained inert glass beads of equal volume. Both tubes contained potassium hydroxide (KOH). The capillary tube had a cross-sectional area of 2.0 mm<sup>2</sup> (illustrative data).</p>" +
          "<table><tr><th>Temperature / °C</th><th>Distance moved in seed tube / mm</th><th>Distance moved in control tube / mm</th></tr>" +
          "<tr><td>15</td><td>17.0</td><td>2.0</td></tr>" +
          "<tr><td>25</td><td>34.0</td><td>4.0</td></tr></table>" +
          "<p><em>Note: both menisci moved towards the experimental/control chambers.</em></p>",
          "<p>生徒が簡単な呼吸計を使い、発芽中のエンドウ豆の種子 5.0 g の酸素吸収量を、2つの温度で 20 分間測定した。対照管には同じ体積のガラスビーズを入れた。両方の管に水酸化カリウム (KOH) を入れ、毛細管の断面積は 2.0 mm<sup>2</sup> であった (説明用データ)。</p>" +
          "<table><tr><th>温度 / °C</th><th>種子を入れた管の移動距離 / mm</th><th>対照管の移動距離 / mm</th></tr>" +
          "<tr><td>15</td><td>17.0</td><td>2.0</td></tr>" +
          "<tr><td>25</td><td>34.0</td><td>4.0</td></tr></table>" +
          "<p><em>注：どちらのメニスカスも容器側へ移動した。</em></p>",
          "<p>一位學生用簡易呼吸測定計，在兩個溫度下量度 5.0 g 發芽豌豆種子在 20 分鐘內的耗氧量。對照管放入同等體積的惰性玻璃珠，兩支管均含有氫氧化鉀 (KOH)。毛細管的橫截面積為 2.0 mm<sup>2</sup> (示範數據)。</p>" +
          "<table><tr><th>溫度 / °C</th><th>種子管的液面移動距離 / mm</th><th>對照管的液面移動距離 / mm</th></tr>" +
          "<tr><td>15</td><td>17.0</td><td>2.0</td></tr>" +
          "<tr><td>25</td><td>34.0</td><td>4.0</td></tr></table>" +
          "<p><em>註：兩支管的液柱均移向反應管一端。</em></p>"
        ),
        stem: L(
          "(a) State the function of potassium hydroxide in both tubes. [1] (b) Calculate the corrected rate of oxygen uptake at 25 °C in mm<sup>3</sup> min<sup>−1</sup> g<sup>−1</sup>. Show your working. [2] (c) Explain the difference between the rates at 15 °C and 25 °C. [2]",
          "(a) 両方の管に入れた水酸化カリウムの働きを述べよ。[1] (b) 25 °C における補正後の酸素吸収速度を mm<sup>3</sup> min<sup>−1</sup> g<sup>−1</sup> で計算せよ。計算過程も示すこと。[2] (c) 15 °C と 25 °C での速度の違いを説明せよ。[2]",
          "(a) 說出兩支管中氫氧化鉀的功能。[1] (b) 計算 25 °C 下經校正的耗氧速率 (單位：mm<sup>3</sup> min<sup>−1</sup> g<sup>−1</sup>)，列出算式。[2] (c) 解釋 15 °C 與 25 °C 下速率差異的原因。[2]"
        ),
        markscheme: [
          L("(a) Absorbs carbon dioxide (CO<sub>2</sub>) released by respiration so that gas volume change reflects only oxygen uptake.", "(a) 呼吸で放出された二酸化炭素 (CO<sub>2</sub>) を吸収し、気体体積の変化が酸素吸収量だけを表すようにするため。", "(a) 吸收呼吸釋出的二氧化碳 (CO<sub>2</sub>)，使氣體體積變化只反映耗氧量。"),
          L("(b) Corrected distance = 34.0 − 4.0 = 30.0 mm; oxygen volume = 30.0 × 2.0 = 60.0 mm<sup>3</sup>.", "(b) 補正後の距離 = 34.0 − 4.0 = 30.0 mm、酸素体積 = 30.0 × 2.0 = 60.0 mm<sup>3</sup>。", "(b) 校正後距離 = 34.0 − 4.0 = 30.0 mm；耗氧體積 = 30.0 × 2.0 = 60.0 mm<sup>3</sup>。"),
          L("(b) Rate = 60.0 ÷ (20 × 5.0) = 0.60 mm<sup>3</sup> min<sup>−1</sup> g<sup>−1</sup>.", "(b) 速度 = 60.0 ÷ (20 × 5.0) = 0.60 mm<sup>3</sup> min<sup>−1</sup> g<sup>−1</sup>。", "(b) 速率 = 60.0 ÷ (20 × 5.0) = 0.60 mm<sup>3</sup> min<sup>−1</sup> g<sup>−1</sup>。"),
          L("(c) Respiration is enzyme-catalysed; higher temperature (25 °C vs 15 °C) increases kinetic energy of molecules.", "(c) 呼吸は酵素が触媒する反応であり、温度が高い (25 °C) 方が分子の運動エネルギーが大きい。", "(c) 呼吸作用由酶催化；較高溫度 (25 °C 較 15 °C) 增加分子動能。"),
          L("(c) More frequent successful collisions between substrates and enzyme active sites increase the rate of respiration (rate doubled from 0.30 to 0.60 mm<sup>3</sup> min<sup>−1</sup> g<sup>−1</sup>).", "(c) 基質と酵素の活性部位の有効衝突頻度が増え、呼吸速度が上がる (0.30 から 0.60 mm<sup>3</sup> min<sup>−1</sup> g<sup>−1</sup> へ倍増)。", "(c) 底物與酶活性位點成功碰撞的頻率增加，提高了呼吸速率 (速率由 0.30 增倍至 0.60 mm<sup>3</sup> min<sup>−1</sup> g<sup>−1</sup>)。")
        ],
        modelAnswer: L(
          "(a) KOH absorbs all CO<sub>2</sub> produced so the volume change measures O<sub>2</sub> consumption only. (b) Corrected movement = 34.0 − 4.0 = 30.0 mm. Volume = 30.0 mm × 2.0 mm<sup>2</sup> = 60.0 mm<sup>3</sup>. Rate = 60.0 ÷ (20 min × 5.0 g) = 0.60 mm<sup>3</sup> min<sup>−1</sup> g<sup>−1</sup>. (c) Higher temperature increases the kinetic energy of respiratory enzymes and substrates, causing more frequent collisions and faster enzyme-catalysed reactions (doubling the rate from 0.30 at 15 °C to 0.60 mm<sup>3</sup> min<sup>−1</sup> g<sup>−1</sup> at 25 °C).",
          "(a) KOH は発生した CO<sub>2</sub> をすべて吸収し、体積変化が O<sub>2</sub> 消費量のみを示すようにする。(b) 補正距離 = 34.0 − 4.0 = 30.0 mm。体積 = 30.0 × 2.0 = 60.0 mm<sup>3</sup>。速度 = 60.0 ÷ (20 × 5.0) = 0.60 mm<sup>3</sup> min<sup>−1</sup> g<sup>−1</sup>。(c) 温度が高いと呼吸酵素と基質の運動エネルギーが増え、衝突頻度が高まって酵素反応が速くなるため、速度が 15 °C の 0.30 から 25 °C の 0.60 mm<sup>3</sup> min<sup>−1</sup> g<sup>−1</sup> へと倍増する。",
          "(a) KOH 吸收所有產生的 CO<sub>2</sub>，令體積變化只反映耗氧量。(b) 校正移動距離 = 34.0 − 4.0 = 30.0 mm；體積 = 30.0 × 2.0 = 60.0 mm<sup>3</sup>；速率 = 60.0 ÷ (20 × 5.0) = 0.60 mm<sup>3</sup> min<sup>−1</sup> g<sup>−1</sup>。(c) 較高溫度增加呼吸酶和底物的動能，碰撞更頻繁，加快酶催化反應 (速率由 15 °C 的 0.30 增倍至 25 °C 的 0.60 mm<sup>3</sup> min<sup>−1</sup> g<sup>−1</sup>)。"
        )
      },
      {
        id: "c1-2-q07", type: "mcq", ahl: false, difficulty: 3, ref: "C1.2.6", paper: "1B",
        stem: L(
          "A student sets up a respirometer containing live woodlice respiring glucose aerobically at a constant 20 °C, but forgets to add KOH or soda lime. What will happen to the coloured fluid in the manometer?",
          "ある生徒が 20 °C 一定でグルコースを好気呼吸する生きたワラジムシを呼吸計に入れたが、KOH やソーダ石灰を入れ忘れた。マノメーターの着色液はどうなるか。",
          "一位學生在恆溫 20 °C 下把進行葡萄糖有氧呼吸的活潮蟲放入呼吸測定計，但忘了加入 KOH 或鹼石灰。壓力計中的色液會有甚麼變化？"
        ),
        options: [
          L(
            "It shows little or no net movement, because the volume of CO<sub>2</sub> released equals the volume of O<sub>2</sub> absorbed.",
            "ほとんど動かない。放出される CO<sub>2</sub> の体積が吸収される O<sub>2</sub> の体積と等しいから。",
            "幾乎沒有淨移動，因為釋出的 CO<sub>2</sub> 體積等於吸收的 O<sub>2</sub> 體積。"
          ),
          L(
            "It moves twice as fast towards the woodlice because CO<sub>2</sub> creates extra suction.",
            "CO<sub>2</sub> が余分な吸引力を生むため、ワラジムシの方へ2倍の速さで動く。",
            "因為 CO<sub>2</sub> 產生額外吸力，會以兩倍速度移向潮蟲。"
          ),
          L(
            "It moves rapidly away from the woodlice because woodlice produce more O<sub>2</sub> than they absorb.",
            "ワラジムシは吸収するより多くの O<sub>2</sub> を生じるため、ワラジムシから遠ざかる向きへ速く動く。",
            "迅速遠離潮蟲移動，因為潮蟲釋出的 O<sub>2</sub> 比吸收的多。"
          ),
          L(
            "It freezes because CO<sub>2</sub> lowers the temperature inside the water bath.",
            "CO<sub>2</sub> が恒温水槽の温度を下げるため、凍結する。",
            "色液會結冰，因為 CO<sub>2</sub> 降低水浴溫度。"
          )
        ],
        answer: 0,
        explanation: L(
          "A is correct: in aerobic respiration of glucose (C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub> → 6 CO<sub>2</sub> + 6 H<sub>2</sub>O), 6 volumes of CO<sub>2</sub> are released for every 6 volumes of O<sub>2</sub> consumed. Without KOH/soda lime to remove the CO<sub>2</sub>, total gas volume stays virtually constant. B, C and D are biologically and physically incorrect.",
          "A が正解です。グルコースの好気呼吸 (C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub> → 6 CO<sub>2</sub> + 6 H<sub>2</sub>O) では、消費した O<sub>2</sub> と同体積の CO<sub>2</sub> が放出されるため、KOH やソーダ石灰がないと気体の総体積がほぼ変わりません。B・C・D は誤りです。",
          "答案是 A：有氧呼吸葡萄糖 (C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub> → 6 CO<sub>2</sub> + 6 H<sub>2</sub>O) 每消耗 6 體積 O<sub>2</sub> 便釋出 6 體積 CO<sub>2</sub>。沒有 KOH／鹼石灰吸收 CO<sub>2</sub>，氣體總體積幾乎不變。B、C、D 在生物學和物理上都不正確。"
        )
      },
      {
        id: "c1-2-q08", type: "mcq", ahl: true, difficulty: 1, ref: "C1.2.7", paper: "1A",
        stem: L(
          "During cell respiration, what happens when hydrogen is removed from a respiratory substrate and transferred to NAD<sup>+</sup>?",
          "細胞呼吸において、呼吸基質から水素が取り除かれて NAD<sup>+</sup> に渡されるとき、何が起こるか。",
          "在細胞呼吸中，當氫從呼吸底物被移除並轉移至 NAD<sup>+</sup> 時，發生了甚麼？"
        ),
        options: [
          L(
            "The substrate is oxidised and NAD<sup>+</sup> is reduced to reduced NAD.",
            "基質は酸化され、NAD<sup>+</sup> は還元されて還元型 NAD になる。",
            "底物被氧化，而 NAD<sup>+</sup> 被還原為還原態 NAD。"
          ),
          L(
            "The substrate is reduced and NAD<sup>+</sup> is oxidised to reduced NAD.",
            "基質は還元され、NAD<sup>+</sup> は酸化されて還元型 NAD になる。",
            "底物被還原，而 NAD<sup>+</sup> 被氧化為還原態 NAD。"
          ),
          L(
            "Both the substrate and NAD<sup>+</sup> are hydrolysed to release CO<sub>2</sub>.",
            "基質も NAD<sup>+</sup> も加水分解されて CO<sub>2</sub> を放出する。",
            "底物和 NAD<sup>+</sup> 均被水解並釋出 CO<sub>2</sub>。"
          ),
          L(
            "Oxygen combines directly with NAD<sup>+</sup> in the cytoplasm.",
            "細胞質で酸素が NAD<sup>+</sup> と直接結合する。",
            "氧氣在細胞質中直接與 NAD<sup>+</sup> 結合。"
          )
        ],
        answer: 0,
        explanation: L(
          "A is correct: removal of hydrogen (containing electrons) is oxidation, while gaining hydrogen/electrons is reduction. B swaps oxidation and reduction. C and D describe reactions that do not happen.",
          "A が正解です。電子を含む水素の除去が酸化、水素・電子を受け取ることが還元です。B は酸化と還元が逆です。C と D は誤りです。",
          "答案是 A：移除帶電子的氫是氧化，獲得氫／電子是還原。B 顛倒了氧化和還原。C 和 D 描述的反應不會發生。"
        )
      },
      {
        id: "c1-2-q09", type: "order", ahl: true, difficulty: 2, ref: "C1.2.8", paper: "1A",
        stem: L(
          "Put the events of glycolysis in the correct order.",
          "解糖系で起こる出来事を正しい順に並べよ。",
          "把糖酵解的過程按正確次序排列。"
        ),
        items: [
          L("Two ATP molecules phosphorylate a 6-carbon glucose molecule.", "2分子の ATP が炭素6個のグルコースをリン酸化する。", "兩分子 ATP 把六碳葡萄糖磷酸化。"),
          L("The phosphorylated 6-carbon sugar splits (lysis) into two 3-carbon triose phosphates.", "リン酸化された6炭糖が2分子の3炭糖リン酸に開裂する。", "磷酸化的六碳糖裂解為兩分子三碳磷酸丙糖。"),
          L("Each triose phosphate is oxidised by removing hydrogen to form reduced NAD.", "各トリオースリン酸が水素を失って酸化され、還元型 NAD が生じる。", "每個磷酸丙糖被移除氫而氧化，形成還原態 NAD。"),
          L("Four ATP molecules are synthesised by substrate-level phosphorylation, leaving two pyruvate molecules.", "基質レベルのリン酸化で 4 ATP が合成され、2分子のピルビン酸が残る。", "透過底物水平磷酸化合成 4 個 ATP，留下兩分子丙酮酸。")
        ],
        explanation: L(
          "Glycolysis follows phosphorylation → lysis → oxidation (reducing NAD⁺) → ATP formation, yielding 2 pyruvate, net 2 ATP (4 made minus 2 used) and 2 reduced NAD.",
          "解糖系は「リン酸化 → 開裂 → 酸化 (NAD⁺ の還元) → ATP 合成」の順に進み、ピルビン酸2分子、正味 2 ATP (4生成 − 2消費)、還元型 NAD 2分子を生じます。",
          "糖酵解依次為：磷酸化 → 裂解 → 氧化 (還原 NAD⁺) → 合成 ATP，產生 2 丙酮酸、淨 2 ATP (製造 4 個減消耗 2 個) 及 2 還原態 NAD。"
        )
      },
      {
        id: "c1-2-q10", type: "mcq", ahl: true, difficulty: 2, ref: "C1.2.9–10", paper: "1A",
        stem: L(
          "Why must pyruvate be converted to lactate in anaerobic human muscle or to ethanol and CO<sub>2</sub> in anaerobic yeast?",
          "嫌気状態のヒトの筋肉でピルビン酸が乳酸に、酵母でエタノールと CO<sub>2</sub> に変換されなければならないのはなぜか。",
          "為何缺氧時人類肌肉必須把丙酮酸轉化為乳酸，或酵母必須將之轉化為乙醇和 CO<sub>2</sub>？"
        ),
        options: [
          L(
            "To re-oxidise reduced NAD back to NAD<sup>+</sup> so glycolysis can continue.",
            "還元型 NAD を NAD<sup>+</sup> に再酸化し、解糖系を続けられるようにするため。",
            "把還原態 NAD 再氧化回 NAD<sup>+</sup>，使糖酵解能夠繼續。"
          ),
          L(
            "To synthesise 2 extra ATP directly during the conversion of pyruvate.",
            "ピルビン酸が変換される段階で直接 2 ATP を余分につくるため。",
            "在轉化丙酮酸那一步直接額外合成 2 個 ATP。"
          ),
          L(
            "To supply acetyl-CoA directly to the Krebs cycle without oxygen.",
            "酸素なしでアセチル CoA を直接クレブス回路へ供給するため。",
            "在無氧下直接為克雷伯氏循環提供乙酰輔酶 A。"
          ),
          L(
            "To pump H<sup>+</sup> ions across the cristae into the intermembrane space.",
            "クリステを通して H<sup>+</sup> イオンを膜間腔へ汲み出すため。",
            "把 H<sup>+</sup> 離子跨嵴泵入膜間腔。"
          )
        ],
        answer: 0,
        explanation: L(
          "A is correct: without regenerating NAD<sup>+</sup>, triose phosphate oxidation in glycolysis would stop. B is wrong because no ATP is generated when pyruvate turns into lactate or ethanol. C and D describe mitochondrial aerobic processes that stop without O<sub>2</sub>.",
          "A が正解です。NAD<sup>+</sup> を再生しないと解糖系の酸化段階が止まります。B は誤りで、ピルビン酸の変換自体では ATP はつくられません。C と D は酸素がないと止まるミトコンドリアの過程です。",
          "答案是 A：若不再生 NAD<sup>+</sup>，糖酵解的氧化步驟便會停止。B 錯誤，丙酮酸轉化為乳酸或乙醇本身不產生 ATP。C 和 D 是缺氧時會停止的線粒體有氧過程。"
        )
      },
      {
        id: "c1-2-q11", type: "short", ahl: true, difficulty: 2, ref: "C1.2.10", paper: "2",
        commandTerm: "Compare and contrast", marks: 4,
        stem: L(
          "Compare and contrast anaerobic cell respiration in human muscle cells and in yeast cells, including one commercial use of yeast.",
          "ヒトの筋細胞と酵母における嫌気呼吸を比較対照し、酵母の産業上の利用例を1つ挙げよ。",
          "比較及對比人類肌細胞與酵母細胞中的無氧細胞呼吸，並舉出酵母的一項商業用途。"
        ),
        markscheme: [
          L("Similarity: both occur in the cytoplasm without oxygen and begin with glycolysis (net yield of 2 ATP per glucose).", "共通点：どちらも酸素なしで細胞質において起こり、解糖系 (グルコース1分子あたり正味 2 ATP) から始まる。", "相同：兩者都在細胞質中無氧進行，並以糖酵解開始 (每分子葡萄糖淨產 2 ATP)。"),
          L("Similarity: both regenerate oxidised NAD<sup>+</sup> from reduced NAD so glycolysis can continue.", "共通点：どちらも解糖系を続けるために還元型 NAD から NAD<sup>+</sup> を再生する。", "相同：兩者都從還原態 NAD 再生氧化態 NAD<sup>+</sup>，以維持糖酵解。"),
          L("Difference: human muscle converts pyruvate to lactate (no CO<sub>2</sub>), whereas yeast decarboxylates and reduces pyruvate to ethanol and CO<sub>2</sub>.", "相違点：ヒトの筋細胞はピルビン酸を乳酸 (CO<sub>2</sub> なし) に変えるが、酵母はエタノールと CO<sub>2</sub> に変える。", "差異：人類肌肉把丙酮酸轉化為乳酸 (無 CO<sub>2</sub>)，而酵母則將丙酮酸脫羧及還原成乙醇和 CO<sub>2</sub>。"),
          L("Commercial use: CO<sub>2</sub> makes bread dough rise in baking, OR ethanol is produced in brewing/winemaking.", "利用例：製パンで CO<sub>2</sub> がパン生地を膨らませる、または醸造でエタノールをつくる。", "商業用途：烘焙時 CO<sub>2</sub> 使麵糰發酵膨脹，或釀酒時產生乙醇。")
        ],
        modelAnswer: L(
          "Both pathways occur in the cytoplasm without oxygen, share glycolysis (producing a net 2 ATP per glucose), and regenerate NAD<sup>+</sup> from reduced NAD. They differ in their products: human muscle cells reduce pyruvate to lactate with no CO<sub>2</sub> released, whereas yeast decarboxylates and reduces pyruvate to ethanol and CO<sub>2</sub>. In baking, the CO<sub>2</sub> released by yeast raises bread dough (while in brewing, the ethanol produced is used in alcoholic drinks).",
          "どちらの経路も酸素なしで細胞質において起こり、解糖系 (正味 2 ATP) を共有し、還元型 NAD から NAD<sup>+</sup> を再生する。異なる点は生成物で、ヒトの筋細胞は CO<sub>2</sub> を出さずに乳酸をつくるのに対し、酵母は脱炭酸と還元によってエタノールと CO<sub>2</sub> をつくる。製パンでは酵母が出す CO<sub>2</sub> がパン生地を膨らませる (醸造ではエタノールを利用する)。",
          "兩條途徑均在細胞質無氧進行、共用糖酵解 (每分子葡萄糖淨產 2 ATP)，並從還原態 NAD 再生 NAD<sup>+</sup>。差異在於產物：人類肌細胞把丙酮酸還原為乳酸且不釋出 CO<sub>2</sub>，酵母則把丙酮酸脫羧和還原為乙醇及 CO<sub>2</sub>。在烘焙業中，酵母釋出的 CO<sub>2</sub> 使麵糰發酵膨脹 (而在釀酒業中則利用其產生的乙醇)。"
        )
      },
      {
        id: "c1-2-q12", type: "multi", ahl: true, difficulty: 2, ref: "C1.2.11–12", paper: "1A",
        stem: L(
          "Which events take place in the mitochondrial matrix during aerobic cell respiration? Select all that apply.",
          "好気呼吸のあいだにミトコンドリアのマトリックスで起こる出来事はどれか。当てはまるものをすべて選べ。",
          "有氧細胞呼吸期間，下列哪些事件在線粒體基質中發生？選出所有適用項目。"
        ),
        options: [
          L("Decarboxylation and oxidation of pyruvate to form acetyl-CoA", "ピルビン酸の脱炭酸と酸化によるアセチル CoA の形成", "丙酮酸脫羧及氧化以形成乙酰輔酶 A"),
          L("Joining of a 2-carbon acetyl group with a 4-carbon compound in the Krebs cycle", "クレブス回路で 2C アセチル基が 4C 化合物と結合すること", "克雷伯氏循環中 2C 乙酰基與 4C 化合物結合"),
          L("Release of CO<sub>2</sub> and reduction of NAD and FAD", "CO<sub>2</sub> の放出と NAD・FAD の還元", "釋出 CO<sub>2</sub> 並還原 NAD 和 FAD"),
          L("Phosphorylation of glucose to form two triose phosphate molecules", "グルコースのリン酸化による2分子のトリオースリン酸の形成", "葡萄糖磷酸化形成兩分子磷酸丙糖"),
          L("Pumping of H<sup>+</sup> ions across the cristae into the intermembrane space", "クリステを横切って H<sup>+</sup> を膜間腔へ汲み出すこと", "把 H<sup>+</sup> 離子跨嵴泵入膜間腔")
        ],
        answer: [0, 1, 2],
        explanation: L(
          "The link reaction (A) and Krebs cycle (B, C) both occur in the mitochondrial matrix. Glycolysis (D) happens in the cytoplasm, and proton pumping (E) takes place across the inner mitochondrial membrane (cristae) into the intermembrane space.",
          "リンク反応 (A) とクレブス回路 (B・C) はどちらもミトコンドリアのマトリックスで起こります。解糖系 (D) は細胞質で、プロトン汲み出し (E) は内膜 (クリステ) で起こります。",
          "連結反應 (A) 和克雷伯氏循環 (B、C) 都在線粒體基質進行。糖酵解 (D) 在細胞質發生，而泵送質子 (E) 則在內膜 (嵴) 上進行。"
        )
      },
      {
        id: "c1-2-q13", type: "short", ahl: true, difficulty: 3, ref: "C1.2.13–15", paper: "1B",
        commandTerm: "Explain", marks: 6,
        data: L(
          mitoSvg("Outer membrane"),
          mitoSvg("外膜"),
          mitoSvg("外膜")
        ),
        stem: L(
          "The diagram shows the structure of a mitochondrion. (a) Identify regions X, Y and Z. [3] (b) Explain how electron transport at Y leads to ATP synthesis by chemiosmosis. [3]",
          "図はミトコンドリアの構造を示している。(a) 領域 X、Y、Z の名称を答えよ。[3] (b) Y での電子伝達が化学浸透による ATP 合成にどのようにつながるか説明せよ。[3]",
          "圖示線粒體的結構。(a) 辨別區域 X、Y 和 Z。[3] (b) 解釋在 Y 處的電子傳遞如何經化學滲透合成 ATP。[3]"
        ),
        markscheme: [
          L("(a) X = intermembrane space.", "(a) X = 膜間腔。", "(a) X = 膜間腔。"),
          L("(a) Y = inner mitochondrial membrane / crista.", "(a) Y = ミトコンドリア内膜／クリステ。", "(a) Y = 線粒體內膜／嵴。"),
          L("(a) Z = mitochondrial matrix.", "(a) Z = ミトコンドリアのマトリックス。", "(a) Z = 線粒體基質。"),
          L("(b) Reduced NAD / reduced FAD deliver high-energy electrons to the electron transport chain in Y (cristae).", "(b) 還元型 NAD・還元型 FAD が Y (クリステ) の電子伝達系へ高エネルギー電子を渡す。", "(b) 還原態 NAD／還原態 FAD 把高能電子傳給位於 Y (嵴) 的電子傳遞鏈。"),
          L("(b) Energy released by electron flow pumps H<sup>+</sup> from Z (matrix) into X (intermembrane space), creating an electrochemical proton gradient.", "(b) 電子の流れで放出されたエネルギーが H<sup>+</sup> を Z (マトリックス) から X (膜間腔) へ汲み出し、電気化学的プロトン勾配をつくる。", "(b) 電子流動釋出的能量把 H<sup>+</sup> 從 Z (基質) 泵入 X (膜間腔)，形成電化學質子梯度。"),
          L("(b) H<sup>+</sup> ions diffuse down the gradient back into Z (matrix) through ATP synthase, driving phosphorylation of ADP + P<sub>i</sub> to ATP.", "(b) H<sup>+</sup> が勾配に従って ATP 合成酵素を通り Z (マトリックス) へ拡散して戻り、ADP + P<sub>i</sub> から ATP へのリン酸化を駆動する。", "(b) H<sup>+</sup> 順梯度經 ATP 合成酶擴散回 Z (基質)，驅動 ADP + P<sub>i</sub> 磷酸化成 ATP。")
        ],
        modelAnswer: L(
          "(a) X is the intermembrane space, Y is the inner mitochondrial membrane (crista), and Z is the mitochondrial matrix. (b) Reduced NAD and reduced FAD pass high-energy electrons into the electron transport chain on Y. As electrons move along the chain, energy is released to pump H<sup>+</sup> ions from Z into X, building a steep electrochemical gradient. H<sup>+</sup> ions then diffuse back into Z through ATP synthase, driving the synthesis of ATP from ADP and P<sub>i</sub> (chemiosmosis).",
          "(a) X は膜間腔、Y はミトコンドリア内膜 (クリステ)、Z はマトリックス。(b) 還元型 NAD と還元型 FAD が Y 上の電子伝達系へ高エネルギー電子を渡す。電子が移動する際に放出されるエネルギーで H<sup>+</sup> が Z から X へ汲み出され、急な電気化学的勾配ができる。その後 H<sup>+</sup> が ATP 合成酵素を通って Z へ拡散して戻り、ADP と P<sub>i</sub> から ATP が合成される (化学浸透)。",
          "(a) X 是膜間腔，Y 是線粒體內膜 (嵴)，Z 是線粒體基質。(b) 還原態 NAD 和還原態 FAD 把高能電子傳遞給位於 Y 上的電子傳遞鏈。電子沿鏈移動時釋放能量，把 H<sup>+</sup> 從 Z 泵入 X，形成陡峭的電化學梯度。隨後 H<sup>+</sup> 經 ATP 合成酶擴散回 Z，驅動 ADP 和 P<sub>i</sub> 合成 ATP (化學滲透)。"
        )
      },
      {
        id: "c1-2-q14", type: "order", ahl: true, difficulty: 2, ref: "C1.2.13–16", paper: "1A",
        stem: L(
          "Put these events of oxidative phosphorylation in the mitochondrion into the correct sequence.",
          "ミトコンドリアにおける酸化的リン酸化の過程を正しい順に並べよ。",
          "把線粒體內氧化磷酸化的一系列事件按正確次序排列。"
        ),
        items: [
          L("Reduced NAD transfers high-energy electrons to the electron transport chain on the cristae.", "還元型 NAD がクリステ上の電子伝達系に高エネルギー電子を渡す。", "還原態 NAD 把高能電子傳遞至嵴上的電子傳遞鏈。"),
          L("Energy from electron flow pumps H<sup>+</sup> ions from the matrix into the intermembrane space.", "電子の流れのエネルギーで H<sup>+</sup> イオンがマトリックスから膜間腔へ汲み出される。", "電子流動的能量把 H<sup>+</sup> 離子從基質泵入膜間腔。"),
          L("A steep electrochemical proton gradient builds up across the inner mitochondrial membrane.", "内膜をはさんで急な電気化学的プロトン勾配が形成される。", "在線粒體內膜兩側建立陡峭的電化學質子梯度。"),
          L("H<sup>+</sup> ions diffuse back into the matrix through ATP synthase, driving ATP synthesis.", "H<sup>+</sup> イオンが ATP 合成酵素を通ってマトリックスへ拡散し、ATP 合成を駆動する。", "H<sup>+</sup> 離子經 ATP 合成酶擴散回基質，驅動 ATP 合成。"),
          L("Oxygen accepts electrons and H<sup>+</sup> at the end of the chain to form water.", "連鎖の最後で酸素が電子と H<sup>+</sup> を受け取り、水をつくる。", "鏈末端的氧接收電子和 H<sup>+</sup> 以形成水。")
        ],
        explanation: L(
          "Reduced NAD supplies electrons to the ETC; electron flow pumps H⁺ to form a gradient; chemiosmosis through ATP synthase makes ATP; oxygen removes spent electrons and H⁺ as water so the chain keeps flowing.",
          "還元型 NAD が電子を供給し、電子流が H⁺ を汲み出して勾配をつくり、ATP 合成酵素を通る化学浸透で ATP が合成され、最後に酸素が電子と H⁺ を受け取って水に変えることで連鎖が止まらずに進みます。",
          "還原態 NAD 為 ETC 提供電子；電子流動泵送 H⁺ 建立梯度；經 ATP 合成酶進行化學滲透製造 ATP；最後氧把電子和 H⁺ 結合為水，令電子流得以維持。"
        )
      },
      {
        id: "c1-2-q15", type: "short", ahl: true, difficulty: 3, ref: "C1.2.16", paper: "2",
        commandTerm: "Explain", marks: 4,
        stem: L(
          "Explain why a lack of oxygen causes both the link reaction and the Krebs cycle to stop, even though oxygen is not a direct reactant in either stage.",
          "酸素はリンク反応にもクレブス回路にも直接の反応物として関わらないのに、酸素不足になると両方の段階が止まる理由を説明せよ。",
          "解釋為何即使氧氣並非連結反應或克雷伯氏循環的直接反應物，缺氧仍會導致這兩個階段停止。"
        ),
        markscheme: [
          L("Oxygen acts as the terminal electron acceptor at the end of the electron transport chain (combining with e<sup>−</sup> and H<sup>+</sup> to form H<sub>2</sub>O).", "酸素は電子伝達系の末端で最終電子受容体として働く (電子と H<sup>+</sup> と結合して H<sub>2</sub>O をつくる)。", "氧氣在電子傳遞鏈末端擔任最終電子受體 (與電子和 H<sup>+</sup> 結合生成 H<sub>2</sub>O)。"),
          L("Without oxygen, electrons cannot leave the chain, so electron transport stops.", "酸素がないと電子が伝達系から離れられず、電子伝達が止まる。", "缺氧時電子無法離開電子傳遞鏈，使電子傳遞停止。"),
          L("Therefore reduced NAD and reduced FAD cannot be re-oxidised to NAD<sup>+</sup> and FAD.", "そのため還元型 NAD と還元型 FAD を NAD<sup>+</sup> と FAD に再酸化できなくなる。", "因此還原態 NAD 和還原態 FAD 無法再氧化為 NAD<sup>+</sup> 和 FAD。"),
          L("Without oxidised NAD<sup>+</sup> and FAD to accept hydrogen during substrate oxidation, the link reaction and Krebs cycle stop.", "基質を酸化する際に水素を受け取る酸化型 NAD<sup>+</sup> と FAD が不足するため、リンク反応とクレブス回路が止まる。", "由於缺乏氧化態 NAD<sup>+</sup> 和 FAD 在底物氧化時接收氫，連結反應和克雷伯氏循環便會停止。")
        ],
        modelAnswer: L(
          "Oxygen is the terminal electron acceptor at the end of the electron transport chain, where it combines with electrons and H<sup>+</sup> to form water. Without oxygen, electrons back up and the electron transport chain halts. As a result, reduced NAD and reduced FAD cannot be re-oxidised back into NAD<sup>+</sup> and FAD. Because the link reaction and Krebs cycle require NAD<sup>+</sup> and FAD to accept hydrogen during oxidation steps, both pathways stop.",
          "酸素は電子伝達系の末端における最終電子受容体であり、電子と H<sup>+</sup> と結合して水をつくる。酸素がないと電子が滞って電子伝達系が止まる。その結果、還元型 NAD と還元型 FAD は NAD<sup>+</sup> と FAD に戻れなくなる。リンク反応とクレブス回路は酸化反応で水素を受け取る NAD<sup>+</sup> と FAD を必要とするため、両方の経路が停止する。",
          "氧在電子傳遞鏈末端作為最終電子受體，與電子和 H<sup>+</sup> 結合生成水。缺氧時電子積滯，電子傳遞鏈停頓，導致還原態 NAD 和還原態 FAD 無法再氧化回 NAD<sup>+</sup> 和 FAD。由於連結反應和克雷伯氏循環的氧化步驟都需要 NAD<sup>+</sup> 和 FAD 接收氫，兩條途徑隨之停止。"
        )
      },
      {
        id: "c1-2-q16", type: "short", ahl: true, difficulty: 3, ref: "C1.2.17", paper: "1B",
        commandTerm: "Explain", marks: 5,
        data: L(
          "<p>The table compares glucose (a carbohydrate) and stearic acid (a fatty acid from a lipid) as respiratory substrates.</p>" +
          "<table><tr><th>Substrate</th><th>Formula</th><th>H : O ratio</th><th>Energy yield / kJ g<sup>−1</sup></th><th>O<sub>2</sub> required / dm<sup>3</sup> g<sup>−1</sup> (STP)</th><th>Used anaerobically?</th></tr>" +
          "<tr><td>Glucose</td><td>C<sub>6</sub>H<sub>12</sub>O<sub>6</sub></td><td>2 : 1</td><td>17</td><td>0.75</td><td>Yes</td></tr>" +
          "<tr><td>Stearic acid</td><td>C<sub>18</sub>H<sub>36</sub>O<sub>2</sub></td><td>18 : 1</td><td>38</td><td>2.05</td><td>No</td></tr></table>",
          "<p>表は、呼吸基質としてのグルコース (炭水化物) とステアリン酸 (脂質由来の脂肪酸) を比較したものである。</p>" +
          "<table><tr><th>基質</th><th>化学式</th><th>H : O 比</th><th>エネルギー収量 / kJ g<sup>−1</sup></th><th>必要 O<sub>2</sub> 量 / dm<sup>3</sup> g<sup>−1</sup> (STP)</th><th>嫌気条件での利用</th></tr>" +
          "<tr><td>グルコース</td><td>C<sub>6</sub>H<sub>12</sub>O<sub>6</sub></td><td>2 : 1</td><td>17</td><td>0.75</td><td>可</td></tr>" +
          "<tr><td>ステアリン酸</td><td>C<sub>18</sub>H<sub>36</sub>O<sub>2</sub></td><td>18 : 1</td><td>38</td><td>2.05</td><td>不可</td></tr></table>",
          "<p>下表比較作為呼吸底物的葡萄糖 (碳水化合物) 與硬脂酸 (來自脂質的脂肪酸)。</p>" +
          "<table><tr><th>底物</th><th>分子式</th><th>H : O 比例</th><th>能量產量 / kJ g<sup>−1</sup></th><th>所需 O<sub>2</sub> / dm<sup>3</sup> g<sup>−1</sup> (STP)</th><th>能否無氧使用？</th></tr>" +
          "<tr><td>葡萄糖</td><td>C<sub>6</sub>H<sub>12</sub>O<sub>6</sub></td><td>2 : 1</td><td>17</td><td>0.75</td><td>可以</td></tr>" +
          "<tr><td>硬脂酸</td><td>C<sub>18</sub>H<sub>36</sub>O<sub>2</sub></td><td>18 : 1</td><td>38</td><td>2.05</td><td>不能</td></tr></table>"
        ),
        stem: L(
          "(a) Using the data, compare the energy yield and oxygen demand per gram of stearic acid and glucose. [2] (b) Explain why stearic acid yields more energy per gram than glucose, and why it cannot be respired anaerobically. [3]",
          "(a) データを用いて、ステアリン酸とグルコースの 1 g あたりのエネルギー収量と酸素必要量を比較せよ。[2] (b) ステアリン酸がグルコースより 1 g あたり多くのエネルギーを生む理由と、嫌気呼吸で使えない理由を説明せよ。[3]",
          "(a) 利用數據比較每克硬脂酸和葡萄糖的能量產量及需氧量。[2] (b) 解釋為何硬脂酸每克釋出的能量比葡萄糖多，以及為何不能在無氧下進行呼吸。[3]"
        ),
        markscheme: [
          L("(a) Stearic acid yields more than twice as much energy per gram (38 vs 17 kJ g<sup>−1</sup>).", "(a) ステアリン酸は 1 g あたりのエネルギー収量がグルコースの2倍以上高い (38 対 17 kJ g<sup>−1</sup>)。", "(a) 硬脂酸每克的能量產量超過葡萄糖的兩倍 (38 對 17 kJ g<sup>−1</sup>)。"),
          L("(a) Stearic acid requires almost three times more oxygen per gram (2.05 vs 0.75 dm<sup>3</sup> g<sup>−1</sup>).", "(a) ステアリン酸は 1 g あたり約3倍の酸素を必要とする (2.05 対 0.75 dm<sup>3</sup> g<sup>−1</sup>)。", "(a) 硬脂酸每克所需的氧氣約為葡萄糖的三倍 (2.05 對 0.75 dm<sup>3</sup> g<sup>−1</sup>)。"),
          L("(b) Stearic acid has a much higher H : O ratio (18 : 1 vs 2 : 1) / more C–H bonds / is more reduced, so its oxidation yields more reduced NAD and reduced FAD per gram.", "(b) ステアリン酸は H : O 比がずっと高く (18 : 1 対 2 : 1) C–H 結合が多いため (より還元されている)、酸化で 1 g あたりより多くの還元型 NAD・FAD を生じる。", "(b) 硬脂酸的 H : O 比例高得多 (18 : 1 對 2 : 1)／含有更多 C–H 鍵 (更還原)，氧化每克產生更多還原態 NAD 和還原態 FAD。"),
          L("(b) More reduced hydrogen carriers drive more electron transport and chemiosmosis, synthesising more ATP.", "(b) より多くの還元型水素伝達体が電子伝達と化学浸透を駆動し、より多くの ATP を合成する。", "(b) 更多還原態氫載體推動更多電子傳遞與化學滲透，合成更多 ATP。"),
          L("(b) Fatty acids are cleaved into 2C acetyl groups entering as acetyl-CoA into the Krebs cycle (bypassing glycolysis), and both the Krebs cycle and ETC require oxygen.", "(b) 脂肪酸は 2C アセチル基に分解されてアセチル CoA としてクレブス回路に入り (解糖系を通らない)、クレブス回路と ETC はどちらも酸素を必須とするため嫌気的には使えない。", "(b) 脂肪酸被分解為 2C 乙酰基以乙酰輔酶 A 形式進入克雷伯氏循環 (繞過糖酵解)，而克雷伯氏循環和電子傳遞鏈均必須有氧才能進行。")
        ],
        modelAnswer: L(
          "(a) Stearic acid yields over twice as much energy per gram as glucose (38 kJ g<sup>−1</sup> compared with 17 kJ g<sup>−1</sup>), and requires nearly three times as much oxygen per gram (2.05 dm<sup>3</sup> g<sup>−1</sup> compared with 0.75 dm<sup>3</sup> g<sup>−1</sup>). (b) Stearic acid has a much higher H : O ratio (18 : 1 versus 2 : 1) and is more reduced, so oxidising each gram produces far more reduced NAD and reduced FAD to power the electron transport chain and chemiosmosis. However, fatty acids are broken into 2C acetyl groups that enter respiration as acetyl-CoA in the Krebs cycle—skipping glycolysis—so they cannot be used without oxygen.",
          "(a) ステアリン酸はグルコースの2倍以上のエネルギー (38 対 17 kJ g<sup>−1</sup>) を生むが、1 g あたり約3倍の酸素 (2.05 対 0.75 dm<sup>3</sup> g<sup>−1</sup>) を必要とする。(b) ステアリン酸は H : O 比がずっと高く (18 : 1 対 2 : 1) より還元された状態にあるため、1 g を酸化するとより多くの還元型 NAD と還元型 FAD が生じ、電子伝達系と化学浸透で多くの ATP がつくられる。しかし脂肪酸は 2C アセチル基に分解されてアセチル CoA としてクレブス回路に入り (解糖系を通らない)、酸素なしでは進めないため嫌気呼吸では利用できない。",
          "(a) 硬脂酸每克的能量產量超過葡萄糖的兩倍 (38 對 17 kJ g<sup>−1</sup>)，同時每克所需氧氣接近三倍 (2.05 對 0.75 dm<sup>3</sup> g<sup>−1</sup>)。(b) 硬脂酸的 H : O 比例高得多 (18 : 1 對 2 : 1)，還原程度更高，因此每克氧化後能產生多得多的還原態 NAD 和還原態 FAD 來推動電子傳遞鏈和化學滲透。然而，脂肪酸會被拆解為 2C 乙酰基，以乙酰輔酶 A 形式進入克雷伯氏循環 (不經過糖酵解)，因此缺氧時無法進行呼吸。"
        )
      }
    ]
  });
})();
