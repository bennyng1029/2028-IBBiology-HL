/* C2.1 Chemical signalling — AHL-only subtopic. Content written from the IB guide (first assessment 2025). */
(function () {
  const L = (en, ja, zh) => ({ en, ja, zh });

  function quorumSvg(lang) {
    const T = {
      aria: {
        en: "Line graph showing bioluminescence against bacterial cell density in Vibrio fischeri Culture X (fresh medium) and Culture Y (with added autoinducer)",
        ja: "ビブリオ・フィッシェリ（Vibrio fischeri）の培養X（新鮮培地）と培養Y（オートインデューサー添加）における細胞密度と生物発光の折れ線グラフ",
        zh: "費氏弧菌 (Vibrio fischeri) 培養物 X（新鮮培養基）與培養物 Y（加入自誘導物）的細胞密度與生物發光折線圖"
      },
      xAxis: {
        en: "Bacterial cell density (× 10⁸ cells cm⁻³)",
        ja: "細菌の細胞密度 (× 10⁸ cells cm⁻³)",
        zh: "細菌細胞密度 (× 10⁸ cells cm⁻³)"
      },
      yAxis: {
        en: "Bioluminescence (a.u.)",
        ja: "生物発光 (任意単位 a.u.)",
        zh: "生物發光 (任意單位 a.u.)"
      },
      curX: {
        en: "Culture X (fresh medium)",
        ja: "培養X（新鮮培地）",
        zh: "培養物 X（新鮮培養基）"
      },
      curY: {
        en: "Culture Y (+ autoinducer)",
        ja: "培養Y（+ オートインデューサー）",
        zh: "培養物 Y（+ 自誘導物）"
      }
    };
    return `<svg viewBox="0 0 400 240" width="100%" style="max-width:460px;height:auto;font-family:var(--font-body,sans-serif)" role="img" aria-label="${T.aria[lang]}">` +
      `<g stroke="var(--line, #c3d0d7)" stroke-width="1">` +
      `<line x1="55" y1="185" x2="355" y2="185"/>` +
      `<line x1="55" y1="25" x2="55" y2="185"/>` +
      `<line x1="55" y1="145" x2="355" y2="145" stroke-dasharray="3 4"/>` +
      `<line x1="55" y1="105" x2="355" y2="105" stroke-dasharray="3 4"/>` +
      `<line x1="55" y1="65" x2="355" y2="65" stroke-dasharray="3 4"/>` +
      `<line x1="55" y1="25" x2="355" y2="25" stroke-dasharray="3 4"/>` +
      `</g>` +
      `<polyline fill="none" stroke="var(--accent, #0a6c7d)" stroke-width="2.5" stroke-linejoin="round" points="55,185 115,181.8 175,178.6 205,153 235,97 295,41 355,33"/>` +
      `<polyline fill="none" stroke="var(--ahl, #6238cc)" stroke-width="2.5" stroke-dasharray="6 3" stroke-linejoin="round" points="55,185 85,145 115,113 175,73 235,49 295,36.2 355,31.4"/>` +
      `<g fill="var(--accent, #0a6c7d)"><circle cx="55" cy="185" r="3"/><circle cx="115" cy="181.8" r="3"/><circle cx="175" cy="178.6" r="3"/><circle cx="205" cy="153" r="3"/><circle cx="235" cy="97" r="3"/><circle cx="295" cy="41" r="3"/><circle cx="355" cy="33" r="3"/></g>` +
      `<g fill="var(--ahl, #6238cc)"><rect x="52" y="182" width="6" height="6"/><rect x="82" y="142" width="6" height="6"/><rect x="112" y="110" width="6" height="6"/><rect x="172" y="70" width="6" height="6"/><rect x="232" y="46" width="6" height="6"/><rect x="292" y="33.2" width="6" height="6"/><rect x="352" y="28.4" width="6" height="6"/></g>` +
      `<g font-size="11" fill="var(--ink, #101826)" text-anchor="end">` +
      `<text x="48" y="189">0</text><text x="48" y="149">25</text><text x="48" y="109">50</text><text x="48" y="69">75</text><text x="48" y="29">100</text>` +
      `</g>` +
      `<g font-size="11" fill="var(--ink, #101826)" text-anchor="middle">` +
      `<text x="55" y="202">0</text><text x="115" y="202">1</text><text x="175" y="202">2</text><text x="235" y="202">3</text><text x="295" y="202">4</text><text x="355" y="202">5</text>` +
      `<text x="205" y="224" font-weight="600">${T.xAxis[lang]}</text>` +
      `</g>` +
      `<text x="16" y="105" font-size="11" font-weight="600" text-anchor="middle" fill="var(--ink, #101826)" transform="rotate(-90 16 105)">${T.yAxis[lang]}</text>` +
      `<g font-size="10.5" fill="var(--ink, #101826)">` +
      `<line x1="72" y1="14" x2="94" y2="14" stroke="var(--accent, #0a6c7d)" stroke-width="2.5"/><circle cx="83" cy="14" r="3" fill="var(--accent, #0a6c7d)"/><text x="99" y="18">${T.curX[lang]}</text>` +
      `<line x1="226" y1="14" x2="248" y2="14" stroke="var(--ahl, #6238cc)" stroke-width="2.5" stroke-dasharray="6 3"/><rect x="234" y="11" width="6" height="6" fill="var(--ahl, #6238cc)"/><text x="253" y="18">${T.curY[lang]}</text>` +
      `</g></svg>`;
  }

  function pathwaySvg(lang) {
    const T = {
      aria: {
        en: "Diagram comparing Pathway P (transmembrane receptor with intracellular second messenger cascade) and Pathway Q (hydrophobic ligand crossing membrane to an intracellular receptor affecting transcription)",
        ja: "経路P（細胞内二次メッセンジャーカスケードを伴う膜貫通受容体）と経路Q（膜を通過して転写を調節する細胞内受容体）を比較する模式図",
        zh: "比較途徑 P（經跨膜受體與胞內第二信使級聯）與途徑 Q（疏水性配體穿膜與胞內受體調控轉錄）的示意圖"
      },
      pTitle: { en: "Pathway P", ja: "経路 P", zh: "途徑 P" },
      qTitle: { en: "Pathway Q", ja: "経路 Q", zh: "途徑 Q" },
      pm: { en: "Plasma membrane", ja: "細胞膜", zh: "質膜" },
      nuc: { en: "Nuclear envelope", ja: "核膜", zh: "核膜" },
      enz: { en: "Membrane enzyme", ja: "膜酵素", zh: "膜酶" },
      sm: { en: "Second messenger M", ja: "二次メッセンジャー M", zh: "第二信使 M" },
      kin: { en: "Protein cascade", ja: "酵素カスケード", zh: "蛋白質級聯" },
      act: { en: "Rapid enzyme activation", ja: "迅速な酵素活性化", zh: "迅速酶活化" },
      rec: { en: "Receptor R", ja: "受容体 R", zh: "受體 R" },
      dna: { en: "DNA regulatory site", ja: "DNA調節配列", zh: "DNA調控序列" },
      mrna: { en: "New mRNA → protein", ja: "新mRNA → タンパク質", zh: "新mRNA → 蛋白質" }
    };
    return `<svg viewBox="0 0 420 220" width="100%" style="max-width:480px;height:auto;font-family:var(--font-body,sans-serif)" role="img" aria-label="${T.aria[lang]}">` +
      `<defs><marker id="c21-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-2, #364254)"/></marker></defs>` +
      `<rect x="6" y="6" width="198" height="208" rx="6" fill="var(--surface-2, #edf1f6)" stroke="var(--line, #d3dae5)"/>` +
      `<rect x="216" y="6" width="198" height="208" rx="6" fill="var(--surface-2, #edf1f6)" stroke="var(--line, #d3dae5)"/>` +
      `<text x="18" y="24" font-size="12" font-weight="700" fill="var(--accent-ink, #075363)">${T.pTitle[lang]}</text>` +
      `<text x="228" y="24" font-size="12" font-weight="700" fill="var(--ahl, #6238cc)">${T.qTitle[lang]}</text>` +
      `<rect x="14" y="66" width="182" height="14" rx="2" fill="var(--warn-soft, #fdf0d5)" stroke="var(--warn-line, #d99b26)"/>` +
      `<rect x="224" y="66" width="182" height="14" rx="2" fill="var(--warn-soft, #fdf0d5)" stroke="var(--warn-line, #d99b26)"/>` +
      `<text x="190" y="62" font-size="9.5" text-anchor="end" fill="var(--muted, #566376)">${T.pm[lang]}</text>` +
      `<text x="400" y="62" font-size="9.5" text-anchor="end" fill="var(--muted, #566376)">${T.pm[lang]}</text>` +
      `<circle cx="52" cy="40" r="8" fill="var(--accent, #0a6c7d)"/><text x="52" y="43.5" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--on-accent, #ffffff)">L₁</text>` +
      `<rect x="41" y="56" width="22" height="34" rx="4" fill="var(--surface, #ffffff)" stroke="var(--accent, #0a6c7d)" stroke-width="2"/>` +
      `<line x1="52" y1="48" x2="52" y2="55" stroke="var(--ink-2, #364254)" stroke-width="1.5" marker-end="url(#c21-arr)"/>` +
      `<rect x="86" y="72" width="76" height="24" rx="4" fill="var(--surface, #ffffff)" stroke="var(--line-strong, #9facbd)"/>` +
      `<text x="124" y="87" font-size="9.5" text-anchor="middle" fill="var(--ink, #101826)">${T.enz[lang]}</text>` +
      `<line x1="63" y1="84" x2="84" y2="84" stroke="var(--ink-2, #364254)" stroke-width="1.5" marker-end="url(#c21-arr)"/>` +
      `<rect x="44" y="110" width="122" height="22" rx="4" fill="var(--accent-soft, #dceff2)" stroke="var(--accent, #0a6c7d)"/>` +
      `<text x="105" y="124.5" font-size="10" font-weight="600" text-anchor="middle" fill="var(--ink, #101826)">${T.sm[lang]}</text>` +
      `<line x1="124" y1="96" x2="112" y2="108" stroke="var(--ink-2, #364254)" stroke-width="1.5" marker-end="url(#c21-arr)"/>` +
      `<rect x="44" y="144" width="122" height="22" rx="4" fill="var(--surface, #ffffff)" stroke="var(--line-strong, #9facbd)"/>` +
      `<text x="105" y="158.5" font-size="10" text-anchor="middle" fill="var(--ink, #101826)">${T.kin[lang]}</text>` +
      `<line x1="105" y1="132" x2="105" y2="142" stroke="var(--ink-2, #364254)" stroke-width="1.5" marker-end="url(#c21-arr)"/>` +
      `<rect x="28" y="178" width="154" height="24" rx="4" fill="var(--good-soft, #ddf2e6)" stroke="var(--good, #14724a)"/>` +
      `<text x="105" y="193.5" font-size="10" font-weight="600" text-anchor="middle" fill="var(--ink, #101826)">${T.act[lang]}</text>` +
      `<line x1="105" y1="166" x2="105" y2="176" stroke="var(--ink-2, #364254)" stroke-width="1.5" marker-end="url(#c21-arr)"/>` +
      `<circle cx="270" cy="40" r="8" fill="var(--ahl, #6238cc)"/><text x="270" y="43.5" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--ahl-ink, #ffffff)">L₂</text>` +
      `<line x1="270" y1="48" x2="270" y2="90" stroke="var(--ink-2, #364254)" stroke-width="1.5" marker-end="url(#c21-arr)"/>` +
      `<rect x="242" y="94" width="84" height="22" rx="4" fill="var(--surface, #ffffff)" stroke="var(--ahl, #6238cc)" stroke-width="1.6"/>` +
      `<text x="284" y="108.5" font-size="10" font-weight="600" text-anchor="middle" fill="var(--ink, #101826)">L₂ + ${T.rec[lang]}</text>` +
      `<line x1="224" y1="132" x2="406" y2="132" stroke="var(--muted, #566376)" stroke-width="1.2" stroke-dasharray="4 3"/>` +
      `<text x="402" y="128" font-size="9" text-anchor="end" fill="var(--muted, #566376)">${T.nuc[lang]}</text>` +
      `<line x1="284" y1="116" x2="284" y2="142" stroke="var(--ink-2, #364254)" stroke-width="1.5" marker-end="url(#c21-arr)"/>` +
      `<rect x="242" y="144" width="146" height="22" rx="4" fill="var(--ahl-soft, #eee9fb)" stroke="var(--ahl, #6238cc)"/>` +
      `<text x="315" y="158.5" font-size="10" text-anchor="middle" fill="var(--ink, #101826)">${T.dna[lang]}</text>` +
      `<rect x="242" y="178" width="146" height="24" rx="4" fill="var(--good-soft, #ddf2e6)" stroke="var(--good, #14724a)"/>` +
      `<text x="315" y="193.5" font-size="10" font-weight="600" text-anchor="middle" fill="var(--ink, #101826)">${T.mrna[lang]}</text>` +
      `<line x1="315" y1="166" x2="315" y2="176" stroke="var(--ink-2, #364254)" stroke-width="1.5" marker-end="url(#c21-arr)"/>` +
      `</svg>`;
  }

  IB.registerTopic({
    id: "C2.1",
    slug: "c2-1",
    theme: "C",
    level: 2,
    ahlOnly: true,
    title: L("Chemical signalling", "化学的シグナル伝達", "化學訊號傳遞"),
    guidingQuestions: [
      L(
        "How do cells distinguish between the different signals that they receive?",
        "細胞は受け取るさまざまなシグナルをどのように見分けているのか。",
        "細胞如何區分所接收到的不同訊號？"
      ),
      L(
        "What interactions occur inside animal cells in response to chemical signals?",
        "化学的シグナルに応じて、動物細胞の内部ではどのような相互作用が起こるのか。",
        "動物細胞內部會發生甚麼相互作用以回應化學訊號？"
      )
    ],
    summary: L(
      "This whole subtopic is Additional Higher Level (AHL). Cells detect specific chemical ligands using complementary receptor proteins, allowing coordinated behaviour from bacterial quorum sensing to animal hormone and neurotransmitter action. Hydrophilic signals bind transmembrane receptors (such as ion channels, G-protein-coupled receptors and receptor tyrosine kinases) to trigger rapid intracellular transduction cascades, whereas hydrophobic steroid hormones enter the cell to regulate gene transcription directly, all controlled by feedback loops.",
      "このサブトピック全体が追加高等レベル (AHL) です。細胞は相補的な受容体タンパク質を用いて特定の化学的リガンドを検出し、細菌のクオラムセンシングから動物のホルモン・神経伝達物質による調節まで協調的な応答を行います。親水性シグナルは膜貫通受容体（イオンチャネル、Gタンパク質共役受容体、受容体チロシンキナーゼなど）に結合して迅速な細胞内シグナル伝達カスケードを開始し、疎水性ステロイドホルモンは細胞内に進入して遺伝子転写を直接調節し、これらはフィードバック機構によって制御されます。",
      "整個副課題屬於附加高階程度 (AHL)。細胞利用互補的受體蛋白質偵測特定的化學配體，使生物能從細菌的群體感應到動物的激素及神經遞質調控作出協調反應。親水性訊號結合細胞膜上的跨膜受體（如離子通道、G蛋白偶聯受體和受體酪氨酸激酶），引發快速的胞內訊號轉導級聯；疏水性類固醇激素則進入細胞，直接調控基因轉錄，整個過程受反饋機制精細調節。"
    ),
    sections: [
      {
        ref: "C2.1.1",
        ahl: true,
        heading: L(
          "Receptors and specific binding of ligands",
          "受容体とリガンドの特異的結合",
          "受體與配體的特異性結合"
        ),
        body: L(
          `<p>Cells are constantly exposed to thousands of molecules in their surroundings, yet each cell responds only to specific messages. This selectivity depends on <strong>receptors</strong>.</p>
<ul>
<li><strong>Receptors are proteins</strong> located either in the plasma membrane or inside the cell (in the cytoplasm or nucleus).</li>
<li>Each receptor has a binding site with a specific three-dimensional shape and chemical properties (such as charge and polarity) that are <strong>complementary</strong> to a specific signalling molecule, called a <strong>ligand</strong>.</li>
<li>Because of this specificity, only <strong>target cells</strong> carrying the matching receptor respond to a given signal; cells lacking that receptor ignore it.</li>
<li>Binding between a ligand and its receptor is typically <strong>non-covalent and reversible</strong>, allowing the response to switch off once the ligand concentration falls.</li>
<li>When the ligand binds, it induces a <strong>conformational change</strong> (shape change) in the receptor protein. This structural shift activates the receptor and initiates a cellular response.</li>
</ul>`,
          `<p>細胞は周囲にある何千もの分子に常にさらされていますが、特定のメッセージにしか応答しません。この選択性は<strong>受容体 (receptor)</strong> によって決まります。</p>
<ul>
<li><strong>受容体はタンパク質</strong>であり、細胞膜（原形質膜）に埋め込まれているか、細胞内部（細胞質または核）に存在します。</li>
<li>各受容体には、<strong>リガンド (ligand)</strong> と呼ばれる特定のシグナル分子に対して立体構造と化学的性質（電荷や極性など）が<strong>相補的な (complementary)</strong> 結合部位があります。</li>
<li>この特異性により、対応する受容体をもつ<strong>標的細胞 (target cell)</strong> だけがそのシグナルに応答し、受容体をもたない細胞は反応しません。</li>
<li>リガンドと受容体の結合は通常<strong>非共有結合で可逆的 (reversible)</strong> であり、リガンド濃度が下がると応答を停止できます。</li>
<li>リガンドが結合すると、受容体タンパク質に<strong>立体構造の変化 (conformational change)</strong> が生じ、受容体が活性化されて細胞応答が始まります。</li>
</ul>`,
          `<p>細胞周圍不斷接觸數以千計的分子，但只會對特定訊息作出反應。這種選擇性取決於<strong>受體 (receptor)</strong>。</p>
<ul>
<li><strong>受體是蛋白質</strong>，位於質膜上或細胞內部（細胞質或細胞核內）。</li>
<li>每個受體都有一個結合位點，其三維形狀和化學性質（如電荷和極性）與特定的訊號分子——即<strong>配體 (ligand)</strong>——<strong>互補 (complementary)</strong>。</li>
<li>由於這種特異性，只有帶有所需受體的<strong>靶細胞 (target cell)</strong> 才會對該訊號作出反應；沒有該受體的細胞則不受影響。</li>
<li>配體與受體的結合通常是<strong>非共價且可逆的 (reversible)</strong>，因此當配體濃度下降時，反應便可以關閉。</li>
<li>配體結合後會引起受體蛋白質的<strong>構象變化 (conformational change)</strong>（形狀改變），從而啟動細胞反應。</li>
</ul>`
        ),
        examTip: L(
          "Always link ligand binding to a <strong>conformational change</strong> in the receptor protein. Simply writing 'the ligand fits the receptor like a key' without mentioning shape change and specificity often drops a mark.",
          "リガンドの結合は、必ず受容体タンパク質の<strong>立体構造の変化 (conformational change)</strong> と結びつけて記述しましょう。単に「鍵と鍵穴のように合う」だけでは不十分で、特異性と構造変化を明記します。",
          "作答時必須把配體結合與受體蛋白質的<strong>構象變化 (conformational change)</strong> 連繫起來；只寫「像鎖匙配鎖」而沒有指出特異性及形狀改變，往往會失分。"
        )
      },
      {
        ref: "C2.1.2",
        ahl: true,
        widget: "chemical-signalling",
        widgetOptions: { tab: 0 },
        heading: L(
          "Bacterial signalling: quorum sensing in Vibrio fischeri",
          "細菌の細胞間シグナル伝達：ビブリオ・フィッシェリのクオラムセンシング",
          "細菌的細胞訊號傳遞：費氏弧菌的群體感應"
        ),
        body: L(
          `<p>Although bacteria are single-celled organisms, populations can coordinate their gene expression according to how crowded they are. This density-dependent communication is called <strong>quorum sensing</strong>.</p>
<p>The required IB example is the marine bacterium <strong><em>Vibrio fischeri</em></strong>, which lives inside the specialised light organ of the Hawaiian bobtail squid (<em>Euprymna scolopes</em>):</p>
<ul>
<li>Each <em>V. fischeri</em> cell continuously synthesises and releases a small, diffusible signalling molecule called an <strong>autoinducer</strong>.</li>
<li><strong>At low population density</strong> (such as when free-living in open seawater), the autoinducer diffuses away into the environment. Its concentration stays below threshold, so receptors remain unbound and bioluminescence genes remain switched off—saving ATP.</li>
<li><strong>At high population density</strong> (inside the confined cavity of the squid's light organ), autoinducer cannot disperse quickly and accumulates above a <strong>threshold concentration</strong>.</li>
<li>Autoinducer binds to intracellular receptor proteins inside the bacteria, triggering transcription of genes for enzymes that produce <strong>bioluminescence</strong> (blue-green light).</li>
<li><strong>Mutualistic benefit:</strong> the squid supplies nutrients and shelter to the bacteria, while the bacteria's downward glow matches moonlight from above, camouflaging the squid's shadow from predators below (counter-illumination).</li>
</ul>
<p>Explore the interactive quorum sensing model below to see how cell density controls autoinducer concentration and light emission.</p>`,
          `<p>細菌は単細胞生物ですが、集団の密度に応じて遺伝子発現を協調させることができます。このような密度依存的な細胞間コミュニケーションを<strong>クオラムセンシング (quorum sensing、定足数感知)</strong> と呼びます。</p>
<p>IBで必須の例は、ハワイミミイカ (<em>Euprymna scolopes</em>) の特殊な発光器内に共生する海洋細菌 <strong><em>Vibrio fischeri</em>（ビブリオ・フィッシェリ）</strong> です。</p>
<ul>
<li>各 <em>V. fischeri</em> 細胞は、拡散性の高い小さなシグナル分子である<strong>オートインデューサー (autoinducer)</strong> を常に合成・放出しています。</li>
<li><strong>低密度のとき</strong>（外洋を浮遊しているときなど）、オートインデューサーは周囲の海水へ拡散してしまうため、濃度は閾値未満にとどまります。受容体に十分結合しないため生物発光遺伝子はオフのままとなり、ATPを節約できます。</li>
<li><strong>高密度のとき</strong>（イカの発光器の限られた空間内など）、オートインデューサーが蓄積して<strong>閾値濃度 (threshold concentration)</strong> を超えます。</li>
<li>オートインデューサーが細菌内の受容体タンパク質に結合すると、<strong>生物発光 (bioluminescence)</strong>（青緑色の光）を生じる酵素遺伝子の転写が活性化されます。</li>
<li><strong>相利共生の利点：</strong>イカは細菌に栄養と安全なすみかを与え、細菌の下向きの光は上からの月明かりと一致してイカの影を消し（カウンターイルミネーション）、下方の捕食者から身を守ります。</li>
</ul>
<p>下のインタラクティブモデルで、細胞密度がオートインデューサー濃度と発光をどのように制御するか試してみましょう。</p>`,
          `<p>雖然細菌是單細胞生物，但群體可以根據自身密度協調基因表現。這種依賴密度的細胞間通訊稱為<strong>群體感應 (quorum sensing)</strong>。</p>
<p>IB 指定的例子是海洋細菌<strong>費氏弧菌 (<em>Vibrio fischeri</em>)</strong>，它生活在夏威夷短尾烏賊 (<em>Euprymna scolopes</em>) 的特化發光器官內：</p>
<ul>
<li>每個費氏弧菌細胞都會持續合成並釋放一種細小、可擴散的訊號分子，稱為<strong>自誘導物 (autoinducer)</strong>。</li>
<li><strong>低種群密度時</strong>（例如在開闊海水中自由生活），自誘導物會向周圍擴散，濃度維持在閾值以下。受體未充分結合，生物發光基因保持關閉，從而節省 ATP。</li>
<li><strong>高種群密度時</strong>（在烏賊發光器官的狹窄腔室內），自誘導物無法迅速散失，累積至超過<strong>閾值濃度 (threshold concentration)</strong>。</li>
<li>自誘導物與細菌內的受體蛋白質結合，啟動產生<strong>生物發光 (bioluminescence)</strong>（藍綠色光）所需的酶基因轉錄。</li>
<li><strong>互利共生的好處：</strong>烏賊為細菌提供養分和庇護，而細菌向下發出的光線與上方的月光相配，遮掩烏賊的陰影（反照明偽裝），助其躲避下方的捕食者。</li>
</ul>
<p>利用下方的互動模型，觀察細胞密度如何控制自誘導物濃度及發光。</p>`
        ),
        examTip: L(
          "In quorum sensing answers, state three steps clearly: (1) bacteria release autoinducer, (2) at high density it accumulates above threshold (at low density it diffuses away), and (3) receptor binding activates transcription of bioluminescence genes.",
          "クオラムセンシングの問題では次の3段階を明確に書きます。(1) 細菌がオートインデューサーを放出する、(2) 高密度で閾値以上に蓄積する（低密度では拡散する）、(3) 受容体への結合が生物発光遺伝子の転写を活性化する。",
          "回答群體感應題目時要清楚寫出三個步驟：(1) 細菌釋放自誘導物；(2) 高密度時累積至超過閾值（低密度時則擴散流失）；(3) 結合受體後激活生物發光基因的轉錄。"
        )
      },
      {
        ref: "C2.1.3",
        ahl: true,
        heading: L(
          "Functional categories of signalling chemicals in animals",
          "動物におけるシグナル伝達物質の機能的分類",
          "動物體內訊號化學物質的功能分類"
        ),
        body: L(
          `<p>Multicellular animals coordinate billions of cells using four major functional categories of signalling chemicals:</p>
<table>
<tr><th>Category</th><th>Where produced &amp; released</th><th>Primary signalling role</th><th>Examples</th></tr>
<tr><td><strong>Hormones</strong></td><td>Secreted by endocrine glands directly into blood plasma</td><td>Coordinate slower, longer-lasting responses in distant target organs (metabolism, growth, reproduction)</td><td>Insulin, epinephrine, oestradiol, progesterone</td></tr>
<tr><td><strong>Neurotransmitters</strong></td><td>Released by exocytosis from presynaptic neurons into a synaptic cleft</td><td>Transmit rapid signals locally across a synapse to another neuron, muscle fibre or gland cell</td><td>Acetylcholine</td></tr>
<tr><td><strong>Cytokines</strong></td><td>Secreted primarily by immune cells (e.g. helper T cells, macrophages)</td><td>Regulate immune cell activation, inflammation, cell division and differentiation locally or systemically</td><td>Interleukins, interferons</td></tr>
<tr><td><strong>Calcium ions (Ca<sup>2+</sup>)</strong></td><td>Enter across plasma membrane channels or released from endoplasmic reticulum</td><td>Act as rapid intracellular second messengers and trigger synaptic vesicle exocytosis</td><td>Ca<sup>2+</sup> influx at presynaptic terminals (link to C2.2)</td></tr>
</table>`,
          `<p>多細胞動物は、次の4つの主要な機能的カテゴリーの化学物質を用いて、何十億もの細胞を協調させています。</p>
<table>
<tr><th>カテゴリー</th><th>産生・放出場所</th><th>主なシグナル伝達の役割</th><th>例</th></tr>
<tr><td><strong>ホルモン (hormones)</strong></td><td>内分泌腺から血漿中へ直接分泌</td><td>離れた標的器官での比較的ゆっくりで持続的な応答（代謝、成長、生殖）を調節</td><td>インスリン、エピネフリン、エストラジオール、プロゲステロン</td></tr>
<tr><td><strong>神経伝達物質 (neurotransmitters)</strong></td><td>シナプス前ニューロンからシナプス間隙へ開口分泌により放出</td><td>シナプスを横切って隣接するニューロン・筋繊維・腺細胞へ局所的に迅速な信号を伝達</td><td>アセチルコリン</td></tr>
<tr><td><strong>サイトカイン (cytokines)</strong></td><td>主に免疫細胞（ヘルパーT細胞やマクロファージなど）から分泌</td><td>免疫細胞の活性化、炎症、細胞分裂や分化を局所的または全身的に調節</td><td>インターロイキン、インターフェロン</td></tr>
<tr><td><strong>カルシウムイオン (Ca<sup>2+</sup>)</strong></td><td>細胞膜のチャネルから流入、または小胞体から放出</td><td>迅速な細胞内二次メッセンジャーとして働き、シナプス小胞の開口分泌も引き起こす</td><td>シナプス前終末への Ca<sup>2+</sup> 流入（C2.2 参照）</td></tr>
</table>`,
          `<p>多細胞動物使用四大功能類別的訊號化學物質來協調體內數以十億計的細胞：</p>
<table>
<tr><th>類別</th><th>產生與釋放位置</th><th>主要訊號角色</th><th>例子</th></tr>
<tr><td><strong>激素 (hormones)</strong></td><td>由內分泌腺直接分泌入血漿</td><td>協調遠距離靶器官較慢而持久的反應（代謝、生長、生殖）</td><td>胰島素、腎上腺素、雌二醇、孕酮</td></tr>
<tr><td><strong>神經遞質 (neurotransmitters)</strong></td><td>由突觸前神經元經胞吐釋放至突觸間隙</td><td>跨越突觸把快速訊號局部傳遞至相鄰神經元、肌纖維或腺細胞</td><td>乙醯膽鹼</td></tr>
<tr><td><strong>細胞因子 (cytokines)</strong></td><td>主要由免疫細胞（如輔助性T細胞、巨噬細胞）分泌</td><td>局部或全身調控免疫細胞活化、炎症、細胞分裂與分化</td><td>白細胞介素、干擾素</td></tr>
<tr><td><strong>鈣離子 (Ca<sup>2+</sup>)</strong></td><td>經質膜通道進入或由內質網釋放</td><td>作為快速的胞內第二信使，並觸發突觸囊泡胞吐</td><td>Ca<sup>2+</sup> 流入突觸前末梢（見 C2.2）</td></tr>
</table>`
        )
      },
      {
        ref: "C2.1.4",
        ahl: true,
        heading: L(
          "Chemical diversity of hormones and neurotransmitters",
          "ホルモンと神経伝達物質の化学的多様性",
          "激素與神經遞質的化學多樣性"
        ),
        body: L(
          `<p>Signalling molecules belong to diverse chemical classes. Their molecular structure determines whether they are <strong>hydrophilic (water-soluble)</strong> or <strong>hydrophobic (lipid-soluble / lipophilic)</strong>, which in turn dictates how they travel in blood and where their receptors are located.</p>
<ul>
<li><strong>Amines:</strong> small molecules derived from single amino acids (such as tyrosine or tryptophan). Examples include <strong>epinephrine (adrenaline)</strong> and dopamine. Most amine hormones and neurotransmitters (including epinephrine and the ester-amine <strong>acetylcholine</strong>) are hydrophilic and cannot cross the phospholipid bilayer.</li>
<li><strong>Peptides and proteins:</strong> chains of amino acids joined by peptide bonds, ranging from short peptides (e.g. oxytocin, 9 amino acids) to larger proteins (e.g. <strong>insulin</strong>, glucagon and cytokines). Because they are large and polar or charged, they are <strong>hydrophilic</strong> and dissolve freely in blood plasma, but cannot pass through the hydrophobic core of cell membranes.</li>
<li><strong>Steroids:</strong> lipids built around a four-ring cholesterol skeleton, such as <strong>oestradiol</strong>, <strong>progesterone</strong> and testosterone. Because they are mostly nonpolar, steroids are <strong>hydrophobic (lipid-soluble)</strong>: they require carrier proteins to travel through blood plasma, yet diffuse readily across plasma membranes.</li>
</ul>`,
          `<p>シグナル分子は多様な化学的クラスに属しています。その分子構造によって<strong>親水性（水溶性、hydrophilic）</strong>か<strong>疎水性（脂溶性、hydrophobic / lipophilic）</strong>かが決まり、それが血液中での輸送方法と受容体の位置を決定します。</p>
<ul>
<li><strong>アミン類 (amines)：</strong>単一のアミノ酸（チロシンやトリプトファンなど）に由来する小さな分子です。例として<strong>エピネフリン（アドレナリン）</strong>やドーパミンがあります。ほとんどのアミン系ホルモンや神経伝達物質（エピネフリンやエステルアミンである<strong>アセチルコリン</strong>など）は親水性で、リン脂質二重層を通過できません。</li>
<li><strong>ペプチド・タンパク質 (peptides and proteins)：</strong>ペプチド結合でつながったアミノ酸鎖で、短いペプチド（オキシトシンなど）から大きなタンパク質（<strong>インスリン</strong>、グルカゴン、サイトカインなど）まであります。大きく極性や電荷をもつため<strong>親水性</strong>であり、血漿に溶けやすい一方、細胞膜の疎水性内部を通過できません。</li>
<li><strong>ステロイド (steroids)：</strong>コレステロール由来の4つの環状骨格をもつ脂質で、<strong>エストラジオール</strong>、<strong>プロゲステロン</strong>、テストステロンなどがあります。ほとんどが非極性であるため<strong>疎水性（脂溶性）</strong>であり、血漿中では輸送タンパク質に結合して運ばれますが、細胞膜は容易に拡散して通過できます。</li>
</ul>`,
          `<p>訊號分子屬於不同的化學類別。它們的分子結構決定了其屬<strong>親水性（水溶性，hydrophilic）</strong>還是<strong>疏水性（脂溶性，hydrophobic / lipophilic）</strong>，從而決定它們在血液中的運輸方式及受體的位置。</p>
<ul>
<li><strong>胺類 (amines)：</strong>由單個氨基酸（如酪氨酸或色氨酸）衍生的小分子，例如<strong>腎上腺素 (epinephrine / adrenaline)</strong> 和多巴胺。大多數胺類激素與神經遞質（包括腎上腺素及酯胺類的<strong>乙醯膽鹼 (acetylcholine)</strong>）皆為親水性，不能穿過磷脂雙層。</li>
<li><strong>肽和蛋白質 (peptides and proteins)：</strong>由肽鍵連接而成的氨基酸鏈，由短肽（如催產素）至較大蛋白質（如<strong>胰島素 (insulin)</strong>、胰高血糖素和細胞因子）不等。由於體積較大且帶極性或電荷，它們屬<strong>親水性</strong>，易溶於血漿，但不能穿過細胞膜的疏水核心。</li>
<li><strong>類固醇 (steroids)：</strong>以四環膽固醇為骨架的脂質，例如<strong>雌二醇 (oestradiol)</strong>、<strong>孕酮 (progesterone)</strong> 和睪酮。由於大部分結構為非極性，類固醇屬<strong>疏水性（脂溶性）</strong>：在血漿中需要載體蛋白運輸，但能輕易擴散穿過質膜。</li>
</ul>`
        )
      },
      {
        ref: "C2.1.5",
        ahl: true,
        heading: L(
          "Localised and distant effects of signalling molecules",
          "シグナル分子の局所的作用と遠隔的作用",
          "訊號分子的局部效應與遠距離效應"
        ),
        body: L(
          `<p>Signalling molecules also differ in how far they travel and how long their effects persist:</p>
<table>
<tr><th>Feature</th><th>Localised signalling (e.g. neurotransmitters)</th><th>Distant signalling (e.g. hormones)</th></tr>
<tr><td><strong>Pathway &amp; distance</strong></td><td>Released into a microscopic <strong>synaptic cleft</strong> (~20 nm wide) to act only on the adjacent postsynaptic cell</td><td>Secreted into the <strong>bloodstream</strong> and transported throughout the entire body to distant target organs</td></tr>
<tr><td><strong>Specificity</strong></td><td>Targeted anatomically (the axon terminal terminates directly beside the specific postsynaptic membrane) as well as by receptors</td><td>Achieved exclusively by receptor expression: only target cells with the complementary receptor respond</td></tr>
<tr><td><strong>Speed of onset</strong></td><td>Very rapid (milliseconds)</td><td>Slower (seconds to minutes for epinephrine/insulin; hours to days for steroid transcription changes)</td></tr>
<tr><td><strong>Duration &amp; termination</strong></td><td>Very brief; quickly inactivated by enzymes in the cleft (e.g. acetylcholinesterase) or removed by presynaptic reuptake</td><td>Longer-lasting; continues until the hormone is broken down (often by the liver) or excreted by the kidneys</td></tr>
</table>`,
          `<p>シグナル分子は、移動する距離と効果の持続時間でも大きく異なります。</p>
<table>
<tr><th>特徴</th><th>局所的シグナル伝達（例：神経伝達物質）</th><th>遠隔的シグナル伝達（例：ホルモン）</th></tr>
<tr><td><strong>経路と距離</strong></td><td>ごく狭い<strong>シナプス間隙</strong>（約20 nm）に放出され、隣接するシナプス後細胞のみに作用</td><td><strong>血流</strong>に分泌され、全身をめぐって遠くの標的器官へ運ばれる</td></tr>
<tr><td><strong>特異性の仕組み</strong></td><td>受容体に加え、解剖学的な接続（軸索終末が特定のシナプス後膜のすぐ隣にある）によって標的に絞られる</td><td>受容体の発現のみで決まる：相補的な受容体をもつ標的細胞だけが応答する</td></tr>
<tr><td><strong>応答開始の速さ</strong></td><td>非常に速い（ミリ秒単位）</td><td>比較的遅い（エピネフリンやインスリンは秒〜分単位、ステロイドの転写変化は時間〜日単位）</td></tr>
<tr><td><strong>持続時間と終了</strong></td><td>非常に短い。間隙内の酵素（アセチルコリンエステラーゼなど）による分解やシナプス前細胞への再取り込みで速やかに消失</td><td>比較的長い。ホルモンが（主に肝臓で）分解されるか腎臓から排出されるまで作用が続く</td></tr>
</table>`,
          `<p>訊號分子在傳遞距離和效應持續時間上也有顯著差異：</p>
<table>
<tr><th>特徵</th><th>局部訊號傳遞（例如神經遞質）</th><th>遠距離訊號傳遞（例如激素）</th></tr>
<tr><td><strong>途徑與距離</strong></td><td>釋放至極狹窄的<strong>突觸間隙</strong>（約 20 nm），只作用於相鄰的突觸後細胞</td><td>分泌入<strong>血液</strong>，隨循環系統運送到全身遠處的靶器官</td></tr>
<tr><td><strong>特異性來源</strong></td><td>除受體外，亦靠解剖連接定位（軸突末梢緊貼特定突觸後膜）</td><td>完全取決於受體表現：只有帶互補受體的靶細胞才會反應</td></tr>
<tr><td><strong>起效速度</strong></td><td>極快（毫秒級）</td><td>較慢（腎上腺素／胰島素需數秒至數分鐘；類固醇的轉錄變化需數小時至數天）</td></tr>
<tr><td><strong>持續時間與終止</strong></td><td>極短暫；迅速被間隙中的酶（如乙醯膽鹼酯酶）分解或被突觸前細胞重吸收</td><td>較持久；持續作用至激素（通常於肝臟）被分解或經腎臟排泄為止</td></tr>
</table>`
        ),
        examTip: L(
          "Contrast both distance and termination: neurotransmitters act across a narrow synaptic cleft and are rapidly broken down or reuptaken, whereas hormones travel in blood and remain active longer.",
          "距離と終了方法の両方を対比しましょう。神経伝達物質は狭いシナプス間隙で働き、分解や再取り込みで素早く終了します。ホルモンは血流で運ばれ、より長く作用します。",
          "作答時須同時比較傳遞距離和終止方式：神經遞質跨越狹窄的突觸間隙並迅速被分解或重吸收；激素經血液運輸，作用時間較長。"
        )
      },
      {
        ref: "C2.1.6",
        ahl: true,
        heading: L(
          "Transmembrane receptors vs intracellular receptors",
          "膜貫通受容体と細胞内受容体の違い",
          "跨膜受體與胞內受體的差異"
        ),
        body: L(
          `<p>The location of a cell's receptor matches the chemical nature of its ligand because the <strong>phospholipid bilayer</strong> has a hydrophobic fatty-acid core that blocks polar or charged molecules (link to B2.1).</p>
<table>
<tr><th>Property</th><th>Transmembrane receptors</th><th>Intracellular receptors</th></tr>
<tr><td><strong>Location in cell</strong></td><td>Span the <strong>plasma membrane</strong> (extracellular binding site + intracellular signalling domain)</td><td>Soluble proteins located in the <strong>cytoplasm or nucleus</strong></td></tr>
<tr><td><strong>Ligand chemistry</strong></td><td><strong>Hydrophilic</strong> (water-soluble, polar, charged or large): peptides, proteins, most amines, neurotransmitters</td><td><strong>Hydrophobic</strong> (lipid-soluble, nonpolar): steroid hormones (oestradiol, progesterone)</td></tr>
<tr><td><strong>Membrane crossing</strong></td><td>Ligand <strong>cannot cross</strong> the phospholipid bilayer; it binds on the outer cell surface</td><td>Ligand <strong>diffuses directly across</strong> the phospholipid bilayer into the cytoplasm/nucleus</td></tr>
<tr><td><strong>Primary mechanism</strong></td><td>Conformational change triggers an intracellular signal transduction pathway (ion channels, G proteins or kinase cascades)</td><td>Hormone–receptor complex enters the nucleus, binds DNA regulatory sequences and directly alters gene transcription</td></tr>
</table>`,
          `<p>リン脂質二重層には極性分子や荷電分子を通さない疎水性の脂肪酸層があるため（B2.1 参照）、受容体の位置はリガンドの化学的性質と一致しています。</p>
<table>
<tr><th>性質</th><th>膜貫通受容体 (transmembrane receptor)</th><th>細胞内受容体 (intracellular receptor)</th></tr>
<tr><td><strong>細胞内の位置</strong></td><td><strong>細胞膜（原形質膜）を貫通</strong>（細胞外に結合部位、細胞内にシグナル伝達ドメイン）</td><td><strong>細胞質または核</strong>の内部に存在する可溶性タンパク質</td></tr>
<tr><td><strong>リガンドの性質</strong></td><td><strong>親水性</strong>（水溶性・極性・荷電・大型）：ペプチド、タンパク質、多くのアミン、神経伝達物質</td><td><strong>疎水性</strong>（脂溶性・非極性）：ステロイドホルモン（エストラジオール、プロゲステロン）</td></tr>
<tr><td><strong>膜の通過</strong></td><td>リガンドはリン脂質二重層を<strong>通過できず</strong>、細胞表面に結合する</td><td>リガンドはリン脂質二重層を<strong>直接拡散して通過</strong>し、細胞質や核に入る</td></tr>
<tr><td><strong>主な作用機構</strong></td><td>立体構造変化により細胞内シグナル伝達経路（イオンチャネル、Gタンパク質、キナーゼカスケード）を始動</td><td>ホルモン–受容体複合体が核に入り、DNAの調節配列に結合して遺伝子の転写を直接変化させる</td></tr>
</table>`,
          `<p>由於磷脂雙層具有阻擋極性或帶電分子的疏水脂肪酸核心（見 B2.1），受體在細胞中的位置與配體的化學性質互相配合。</p>
<table>
<tr><th>特性</th><th>跨膜受體 (transmembrane receptor)</th><th>胞內受體 (intracellular receptor)</th></tr>
<tr><td><strong>在細胞內的位置</strong></td><td>橫跨<strong>質膜</strong>（胞外具結合位點，胞內具訊號傳導結構域）</td><td>位於<strong>細胞質或細胞核</strong>內的可溶性蛋白質</td></tr>
<tr><td><strong>配體化學性質</strong></td><td><strong>親水性</strong>（水溶性、極性、帶電或較大）：肽、蛋白質、大多數胺類、神經遞質</td><td><strong>疏水性</strong>（脂溶性、非極性）：類固醇激素（雌二醇、孕酮）</td></tr>
<tr><td><strong>穿過質膜能力</strong></td><td>配體<strong>不能穿過</strong>磷脂雙層，只能結合在細胞外表面</td><td>配體<strong>直接擴散穿過</strong>磷脂雙層進入細胞質或細胞核</td></tr>
<tr><td><strong>主要機制</strong></td><td>構象變化觸發胞內訊號轉導途徑（離子通道、G蛋白或激酶級聯）</td><td>激素–受體複合物進入細胞核，結合 DNA 調控序列，直接改變基因轉錄</td></tr>
</table>`
        ),
        examTip: L(
          "If an exam question gives an unfamiliar hormone and states it is water-soluble (or a polypeptide), deduce immediately that it binds a <strong>transmembrane receptor</strong>; if it is lipid-soluble (or a steroid), it diffuses across the membrane to an <strong>intracellular receptor</strong>.",
          "未知のホルモンが出題されても、「水溶性（またはポリペプチド）」とあれば<strong>膜貫通受容体</strong>、「脂溶性（またはステロイド）」とあれば膜を通過して<strong>細胞内受容体</strong>に結合すると即座に推論できます。",
          "若題目提及陌生激素並說明它屬水溶性（或多肽），應立即推斷它結合<strong>跨膜受體</strong>；若說明屬脂溶性（或類固醇），則可穿膜並結合<strong>胞內受體</strong>。"
        )
      },
      {
        ref: "C2.1.7",
        ahl: true,
        widget: "chemical-signalling",
        widgetOptions: { tab: 1 },
        heading: L(
          "Initiation of signal transduction pathways and amplification",
          "シグナル伝達経路の開始と増幅",
          "訊號轉導途徑的啟動與放大"
        ),
        body: L(
          `<p>When a hydrophilic ligand binds to a transmembrane receptor without entering the cell, the message must be converted into an intracellular response. This conversion is called <strong>signal transduction</strong>.</p>
<ul>
<li><strong>Conformational relay:</strong> ligand binding on the extracellular side changes the shape of the receptor's intracellular domain.</li>
<li><strong>Transduction cascade:</strong> the activated receptor switches on an intracellular relay—opening an ion channel, activating a G protein, or triggering enzyme phosphorylation.</li>
<li><strong>Signal amplification:</strong> a key feature of enzyme-linked pathways is that one activated receptor can activate multiple relay enzymes, and each enzyme can generate hundreds of second messenger molecules or phosphorylate many downstream target enzymes. Thus a tiny concentration of hormone in the blood produces a rapid, large-scale cellular response.</li>
</ul>
<p>Use the receptor pathways tab in the interactive model below to compare all four IB pathways covered across <strong>C2.1.7–C2.1.13</strong>: ligand-gated ion channels, GPCR/cAMP, receptor tyrosine kinase (insulin), and intracellular steroid receptors.</p>`,
          `<p>親水性リガンドが細胞内に入らずに膜貫通受容体へ結合した場合、そのメッセージは細胞内の応答に変換されなければなりません。この変換過程を<strong>シグナル伝達 (signal transduction)</strong> といいます。</p>
<ul>
<li><strong>立体構造による伝達：</strong>細胞外側でのリガンド結合が、受容体の細胞内側ドメインの形状を変化させます。</li>
<li><strong>伝達カスケード：</strong>活性化された受容体は、イオンチャネルの開口、Gタンパク質の活性化、または酵素のリン酸化といった細胞内リレーを開始します。</li>
<li><strong>シグナル増幅 (signal amplification)：</strong>酵素を介する経路の大きな特徴は、1つの活性化受容体が多数のリレー酵素を活性化し、各酵素が何百もの二次メッセンジャーを生成したり、多くの標的酵素をリン酸化したりする点です。そのため、血中のごくわずかなホルモン濃度でも、迅速かつ大規模な細胞応答を引き起こせます。</li>
</ul>
<p>下のインタラクティブモデルの受容体経路タブで、<strong>C2.1.7〜C2.1.13</strong> で学ぶ4つの経路（リガンド依存性イオンチャネル、GPCR/cAMP、受容体チロシンキナーゼ、細胞内ステロイド受容体）を比較してみましょう。</p>`,
          `<p>當親水性配體結合跨膜受體而沒有進入細胞時，訊息必須轉換成胞內反應，這個轉換過程稱為<strong>訊號轉導 (signal transduction)</strong>。</p>
<ul>
<li><strong>構象傳遞：</strong>配體在胞外結合後，改變受體胞內結構域的形狀。</li>
<li><strong>轉導級聯：</strong>活化的受體啟動胞內接力——打開離子通道、激活 G 蛋白或觸發酶磷酸化。</li>
<li><strong>訊號放大 (signal amplification)：</strong>與酶相連的途徑有一項關鍵優勢：一個活化的受體能激活多個接力酶，而每個酶可產生數百個第二信使分子或磷酸化大量下游靶酶，使血液中極低濃度的激素也能迅速產生顯著的細胞反應。</li>
</ul>
<p>請使用下方互動模型的受體途徑分頁，比較 <strong>C2.1.7–C2.1.13</strong> 涵蓋的四種 IB 途徑：配體門控離子通道、GPCR/cAMP、受體酪氨酸激酶（胰島素）及胞內類固醇受體。</p>`
        )
      },
      {
        ref: "C2.1.8",
        ahl: true,
        heading: L(
          "Transmembrane receptors for neurotransmitters: ligand-gated ion channels",
          "神経伝達物質の膜貫通受容体：リガンド依存性イオンチャネル",
          "神經遞質的跨膜受體：配體門控離子通道"
        ),
        body: L(
          `<p>At fast chemical synapses (including neuromuscular junctions), neurotransmitter receptors are <strong>ligand-gated ion channels</strong>—transmembrane protein complexes that act as both receptor and ion channel.</p>
<p>The required IB example is the receptor for <strong>acetylcholine (ACh)</strong>:</p>
<ol>
<li>Acetylcholine is released into the synaptic cleft and binds to complementary sites on the transmembrane receptor on the postsynaptic membrane.</li>
<li>Ligand binding causes a <strong>conformational change</strong> that opens the central pore of the channel across the phospholipid bilayer.</li>
<li>Positively charged sodium ions (<strong>Na<sup>+</sup></strong>) diffuse rapidly <strong>into</strong> the postsynaptic cell down their electrochemical gradient.</li>
<li>The influx of positive charge makes the inside of the membrane less negative, causing <strong>depolarisation</strong> (an excitatory postsynaptic potential; link to C2.2). If the threshold potential is reached, an action potential is triggered.</li>
<li>When acetylcholine is hydrolysed by acetylcholinesterase and unbinds, the channel closes and the resting membrane potential is restored.</li>
</ol>`,
          `<p>高速な化学シナプス（神経筋接合部を含む）では、神経伝達物質受容体は<strong>リガンド依存性イオンチャネル (ligand-gated ion channel)</strong> であり、受容体とイオンチャネルの両方の役割をもつ膜貫通タンパク質です。</p>
<p>IBで必須の例は<strong>アセチルコリン (acetylcholine, ACh)</strong> 受容体です。</p>
<ol>
<li>アセチルコリンがシナプス間隙に放出され、シナプス後膜にある膜貫通受容体の相補的結合部位に結合します。</li>
<li>リガンドの結合により<strong>立体構造変化</strong>が起こり、リン脂質二重層を貫くチャネルの中央の孔が開きます。</li>
<li>正に帯電したナトリウムイオン (<strong>Na<sup>+</sup></strong>) が電気化学的勾配に従ってシナプス後細胞内へ急速に<strong>流入</strong>します。</li>
<li>正電荷の流入により細胞膜の内側が負からプラス側へ傾き、<strong>脱分極 (depolarisation)</strong>（興奮性シナプス後電位、C2.2 参照）が起こります。閾値に達すると活動電位が発生します。</li>
<li>アセチルコリンがアセチルコリンエステラーゼで分解されて離れるとチャネルは閉じ、静止膜電位が回復します。</li>
</ol>`,
          `<p>在快速化學突觸（包括神經肌肉接合處）中，神經遞質受體屬於<strong>配體門控離子通道 (ligand-gated ion channel)</strong>，是一種同時兼作受體和離子通道的跨膜蛋白質。</p>
<p>IB 指定的例子是<strong>乙醯膽鹼 (acetylcholine, ACh)</strong> 受體：</p>
<ol>
<li>乙醯膽鹼釋放至突觸間隙，結合突觸後膜上跨膜受體的互補位點。</li>
<li>配體結合引起<strong>構象變化</strong>，打開橫跨磷脂雙層的通道中央孔道。</li>
<li>帶正電的鈉離子 (<strong>Na<sup>+</sup></strong>) 順着電化學梯度迅速擴散<strong>進入</strong>突觸後細胞。</li>
<li>正電荷流入使膜內側負電位減少，導致<strong>去極化 (depolarisation)</strong>（興奮性突觸後電位，見 C2.2）。若達到閾值電位，便會觸發動作電位。</li>
<li>當乙醯膽鹼被乙醯膽鹼酯酶水解並脫離受體後，通道關閉，膜回復靜息電位。</li>
</ol>`
        ),
        examTip: L(
          "Be precise: acetylcholine binds a <strong>ligand-gated</strong> Na<sup>+</sup> channel (opened by a chemical ligand), NOT a voltage-gated Na<sup>+</sup> channel (which opens later in response to depolarisation during an action potential).",
          "正確に区別しましょう。アセチルコリンが結合するのは（化学的リガンドで開く）<strong>リガンド依存性</strong> Na<sup>+</sup> チャネルであり、（脱分極に応じて開く）電位依存性 Na<sup>+</sup> チャネルではありません。",
          "切勿混淆：乙醯膽鹼結合的是（由化學配體打開的）<strong>配體門控</strong> Na<sup>+</sup> 通道，而不是（隨後因去極化而打開的）電壓門控 Na<sup>+</sup> 通道。"
        )
      },
      {
        ref: "C2.1.9",
        ahl: true,
        heading: L(
          "Transmembrane receptors that activate G proteins (GPCRs)",
          "Gタンパク質を活性化する膜貫通受容体 (GPCR)",
          "激活 G 蛋白的跨膜受體 (GPCR)"
        ),
        body: L(
          `<p><strong>G-protein-coupled receptors (GPCRs)</strong> form the largest family of transmembrane receptors in animals. Instead of forming an ion pore or acting as an enzyme themselves, they relay signals via an intracellular <strong>G protein</strong> attached to the inner surface of the plasma membrane.</p>
<ol>
<li>A hydrophilic ligand (the <strong>first messenger</strong>) binds to the extracellular binding site of the GPCR.</li>
<li>Ligand binding causes a conformational change in the cytoplasmic portion of the receptor.</li>
<li>The altered receptor activates its coupled intracellular <strong>G protein</strong>.</li>
<li>The activated G protein moves along the inner face of the plasma membrane and activates a membrane-bound <strong>effector enzyme</strong>.</li>
<li>This enzyme catalyses the formation of many molecules of an intracellular <strong>second messenger</strong> (such as cyclic AMP), which amplifies the signal and triggers a cellular response.</li>
</ol>`,
          `<p><strong>Gタンパク質共役受容体 (G-protein-coupled receptor, GPCR)</strong> は動物で最大の膜貫通受容体ファミリーです。それ自体がイオン孔や酵素になるのではなく、細胞膜の内側面に結合した細胞内 <strong>Gタンパク質 (G protein)</strong> を介してシグナルを伝えます。</p>
<ol>
<li>親水性リガンド（<strong>一次メッセンジャー</strong>）が GPCR の細胞外結合部位に結合します。</li>
<li>リガンドの結合により、受容体の細胞質側部分に立体構造変化が起こります。</li>
<li>変化した受容体が、結合している細胞内 <strong>Gタンパク質</strong>を活性化します。</li>
<li>活性化された Gタンパク質は細胞膜の内側面に沿って移動し、膜結合型の<strong>エフェクター酵素</strong>を活性化します。</li>
<li>この酵素が多数の細胞内<strong>二次メッセンジャー (second messenger)</strong>（環状AMPなど）の生成を触媒し、シグナルを増幅して細胞応答を引き起こします。</li>
</ol>`,
          `<p><strong>G蛋白偶聯受體 (G-protein-coupled receptor, GPCR)</strong> 是動物體內最大的一類跨膜受體。它們本身既不是離子孔道，也不是酶，而是透過附着在質膜內側面的胞內 <strong>G 蛋白 (G protein)</strong> 來傳遞訊號。</p>
<ol>
<li>親水性配體（<strong>第一信使</strong>）結合 GPCR 的胞外結合位點。</li>
<li>配體結合使受體胞質側發生構象變化。</li>
<li>構象改變的受體激活其偶聯的胞內 <strong>G 蛋白</strong>。</li>
<li>活化的 G 蛋白沿質膜內表面移動，並激活膜上的<strong>效應酶</strong>。</li>
<li>該酶催化產生大量胞內<strong>第二信使 (second messenger)</strong>（例如環腺苷酸），從而放大訊號並觸發細胞反應。</li>
</ol>`
        )
      },
      {
        ref: "C2.1.10",
        ahl: true,
        heading: L(
          "Mechanism of action of epinephrine (adrenaline) receptors",
          "エピネフリン（アドレナリン）受容体の作用機構",
          "腎上腺素受體的作用機制"
        ),
        body: L(
          `<p><strong>Epinephrine</strong> (also known as <strong>adrenaline</strong>) is a hydrophilic amine hormone released during stress or danger to prepare the body for vigorous activity ("fight-or-flight"). Its mechanism in liver and skeletal muscle cells is the classic IB example of a GPCR pathway:</p>
<ol>
<li><strong>Epinephrine</strong> binds to a specific transmembrane <strong>GPCR</strong> on the plasma membrane of target liver or muscle cells.</li>
<li>Conformational change in the GPCR activates an intracellular <strong>G protein</strong>.</li>
<li>The activated G protein activates the plasma-membrane enzyme <strong>adenylyl cyclase</strong>.</li>
<li><strong>Adenylyl cyclase</strong> catalyses the conversion of <strong>ATP</strong> into <strong>cyclic AMP (cAMP)</strong>, which acts as the intracellular <strong>second messenger</strong>.</li>
<li><strong>cAMP</strong> activates protein kinases inside the cytoplasm, initiating a <strong>phosphorylation cascade</strong> (each activated enzyme phosphorylates and activates many copies of the next enzyme, amplifying the signal enormously).</li>
<li>The final activated enzyme catalyses the <strong>breakdown of glycogen into glucose</strong>. In liver cells, glucose is released into the blood; in muscle cells, glucose enters cell respiration to generate ATP rapidly for contraction.</li>
</ol>`,
          `<p><strong>エピネフリン (epinephrine)</strong>（<strong>アドレナリン adrenaline</strong> とも呼ばれます）は、ストレスや危険時に分泌され、激しい活動（「闘争・逃走反応」）に備える親水性アミンホルモンです。肝細胞や骨格筋細胞での作用は GPCR 経路の代表的な IB 例です。</p>
<ol>
<li><strong>エピネフリン</strong>が標的となる肝細胞や筋細胞の細胞膜上にある特定の膜貫通 <strong>GPCR</strong> に結合します。</li>
<li>GPCR の立体構造変化により、細胞内の <strong>Gタンパク質</strong>が活性化されます。</li>
<li>活性化された Gタンパク質が、細胞膜の酵素である<strong>アデニル酸シクラーゼ (adenylyl cyclase)</strong> を活性化します。</li>
<li><strong>アデニル酸シクラーゼ</strong>は <strong>ATP</strong> を<strong>環状AMP (cyclic AMP, cAMP)</strong> へ変換する反応を触媒し、cAMP が細胞内<strong>二次メッセンジャー</strong>として働きます。</li>
<li><strong>cAMP</strong> が細胞質内のプロテインキナーゼを活性化し、<strong>リン酸化カスケード (phosphorylation cascade)</strong> を開始します（活性化した各酵素が次の酵素を多数リン酸化して活性化し、シグナルを大きく増幅します）。</li>
<li>最終的に活性化された酵素が<strong>グリコーゲンのグルコースへの分解</strong>を触媒します。肝細胞ではグルコースが血中へ放出され、筋細胞では収縮用 ATP を素早くつくる細胞呼吸に使われます。</li>
</ol>`,
          `<p><strong>腎上腺素 (epinephrine / adrenaline)</strong> 是一種親水性胺類激素，在壓力或危險時釋放，使身體準備應對劇烈活動（「戰或逃」反應）。它在肝細胞和骨骼肌細胞中的作用是 GPCR 途徑的經典 IB 例子：</p>
<ol>
<li><strong>腎上腺素</strong>結合靶肝細胞或肌細胞質膜上的特定跨膜 <strong>GPCR</strong>。</li>
<li>GPCR 的構象變化激活胞內的 <strong>G 蛋白</strong>。</li>
<li>活化的 G 蛋白激活質膜上的酶——<strong>腺苷酸環化酶 (adenylyl cyclase)</strong>。</li>
<li><strong>腺苷酸環化酶</strong>催化 <strong>ATP</strong> 轉化為<strong>環腺苷酸 (cyclic AMP, cAMP)</strong>，cAMP 作為胞內<strong>第二信使</strong>發揮作用。</li>
<li><strong>cAMP</strong> 激活細胞質內的蛋白激酶，啟動<strong>磷酸化級聯 (phosphorylation cascade)</strong>（每個活化的酶會磷酸化並激活大量下一級的酶，極大放大訊號）。</li>
<li>最後活化的酶催化<strong>糖原分解為葡萄糖</strong>。在肝細胞中，葡萄糖釋放進入血液；在肌細胞中，葡萄糖進入細胞呼吸以迅速產生 ATP 供收縮之用。</li>
</ol>`
        ),
        examTip: L(
          "Learn the exact epinephrine sequence in order: Epinephrine → GPCR → G protein → adenylyl cyclase → ATP converted to cAMP → phosphorylation cascade → glycogen broken down to glucose.",
          "エピネフリンの正確な順序を覚えましょう：エピネフリン → GPCR → Gタンパク質 → アデニル酸シクラーゼ → ATPがcAMPに変換 → リン酸化カスケード → グリコーゲンがグルコースに分解。",
          "務必熟記腎上腺素途徑的準確順序：腎上腺素 → GPCR → G 蛋白 → 腺苷酸環化酶 → ATP 轉化為 cAMP → 磷酸化級聯 → 糖原分解為葡萄糖。"
        )
      },
      {
        ref: "C2.1.11",
        ahl: true,
        heading: L(
          "Transmembrane receptors with tyrosine kinase activity: insulin",
          "チロシンキナーゼ活性をもつ膜貫通受容体：インスリン",
          "具酪氨酸激酶活性的跨膜受體：胰島素"
        ),
        body: L(
          `<p>Some transmembrane receptors have built-in enzyme activity on their intracellular domain rather than acting through G proteins. These are <strong>receptor tyrosine kinases (RTKs)</strong>—kinases that attach phosphate groups from ATP onto specific <strong>tyrosine</strong> amino acids.</p>
<p>The required IB example is the <strong>insulin receptor</strong> in target cells such as skeletal muscle and adipose (fat) cells:</p>
<ol>
<li><strong>Insulin</strong> (a hydrophilic peptide hormone released when blood glucose rises) binds to the extracellular domain of its transmembrane receptor.</li>
<li>Binding induces a conformational change that activates the receptor's intracellular <strong>tyrosine kinase</strong> domains.</li>
<li>The receptor catalyses <strong>autophosphorylation</strong>: each half transfers phosphate groups from ATP onto tyrosine residues on the intracellular domain.</li>
<li>The phosphorylated tyrosines trigger an <strong>intracellular signalling cascade</strong> of protein activations.</li>
<li>In muscle and adipose cells, this cascade causes intracellular vesicles containing <strong>GLUT4</strong> glucose transporter proteins to move to and fuse with the plasma membrane (exocytosis).</li>
<li>Inserting more <strong>GLUT4</strong> transporters into the plasma membrane increases the rate of facilitated diffusion of glucose into the cells, lowering blood glucose concentration.</li>
</ol>`,
          `<p>一部の膜貫通受容体は、Gタンパク質を介さずに細胞内ドメイン自体が酵素活性をもっています。これが<strong>受容体チロシンキナーゼ (receptor tyrosine kinase, RTK)</strong> であり、ATPのリン酸基を特定の<strong>チロシン (tyrosine)</strong> アミノ酸残基に付加するキナーゼです。</p>
<p>IBで必須の例は、骨格筋細胞や脂肪細胞などの標的細胞にある<strong>インスリン受容体 (insulin receptor)</strong> です。</p>
<ol>
<li><strong>インスリン (insulin)</strong>（血糖値上昇時に分泌される親水性ペプチドホルモン）が、膜貫通受容体の細胞外ドメインに結合します。</li>
<li>結合による立体構造変化が、受容体の細胞内<strong>チロシンキナーゼ</strong>ドメインを活性化します。</li>
<li>受容体は<strong>自己リン酸化 (autophosphorylation)</strong> を触媒し、ATPからリン酸基を細胞内ドメインのチロシン残基へ転移します。</li>
<li>リン酸化されたチロシンが起点となり、細胞内でのタンパク質活性化の<strong>シグナル伝達カスケード</strong>が起こります。</li>
<li>筋細胞や脂肪細胞では、このカスケードによって <strong>GLUT4</strong> グルコース輸送体タンパク質を含む細胞内小胞が細胞膜へ移動し、融合（開口分泌）します。</li>
<li>細胞膜に挿入された <strong>GLUT4</strong> の数が増えることで、促進拡散による細胞内へのグルコース取り込み速度が上がり、血糖値が低下します。</li>
</ol>`,
          `<p>有些跨膜受體不經由 G 蛋白，而是其胞內結構域本身具有酶活性。這類受體稱為<strong>受體酪氨酸激酶 (receptor tyrosine kinase, RTK)</strong>——能把 ATP 上的磷酸基轉移到特定<strong>酪氨酸 (tyrosine)</strong> 氨基酸殘基上的激酶。</p>
<p>IB 指定的例子是骨骼肌細胞和脂肪細胞等靶細胞上的<strong>胰島素受體 (insulin receptor)</strong>：</p>
<ol>
<li><strong>胰島素 (insulin)</strong>（血糖升高時釋放的親水性肽類激素）結合跨膜受體的胞外結構域。</li>
<li>結合引起的構象變化激活受體的胞內<strong>酪氨酸激酶</strong>結構域。</li>
<li>受體催化<strong>自磷酸化 (autophosphorylation)</strong>，把 ATP 的磷酸基轉移至胞內結構域的酪氨酸殘基上。</li>
<li>磷酸化的酪氨酸觸發胞內蛋白質活化的<strong>訊號轉導級聯</strong>。</li>
<li>在肌細胞和脂肪細胞中，這個級聯促使含有 <strong>GLUT4</strong> 葡萄糖轉運蛋白的胞內囊泡移向質膜並融合（胞吐）。</li>
<li>質膜上增加的 <strong>GLUT4</strong> 轉運蛋白提高了葡萄糖經易化擴散進入細胞的速率，從而降低血糖濃度。</li>
</ol>`
        ),
        examTip: L(
          "Do not mix up insulin and epinephrine: epinephrine uses a <strong>GPCR + cAMP</strong> to break down glycogen; insulin uses <strong>tyrosine kinase autophosphorylation</strong> to insert <strong>GLUT4</strong> vesicles into the plasma membrane.",
          "インスリンとエピネフリンを混同しないこと：エピネフリンは <strong>GPCR + cAMP</strong> でグリコーゲンを分解し、インスリンは<strong>チロシンキナーゼの自己リン酸化</strong>で <strong>GLUT4</strong> 小胞を細胞膜に挿入します。",
          "切勿混淆胰島素與腎上腺素：腎上腺素透過 <strong>GPCR + cAMP</strong> 分解糖原；胰島素透過<strong>酪氨酸激酶自磷酸化</strong>把 <strong>GLUT4</strong> 囊泡插入質膜。"
        )
      },
      {
        ref: "C2.1.12",
        ahl: true,
        heading: L(
          "Intracellular receptors that affect gene expression",
          "遺伝子発現を調節する細胞内受容体",
          "影響基因表現的胞內受體"
        ),
        body: L(
          `<p>Unlike hydrophilic ligands, hydrophobic signalling molecules such as steroid hormones act directly on genetic regulation inside the cell.</p>
<ol>
<li>The hydrophobic hormone diffuses directly across the phospholipid bilayer of the plasma membrane.</li>
<li>Inside the cytoplasm (or nucleus), it binds to a complementary <strong>intracellular receptor</strong> protein, inducing a conformational change.</li>
<li>The activated <strong>hormone–receptor complex</strong> moves into the nucleus (if formed in the cytoplasm) and binds to specific <strong>DNA regulatory sequences</strong> near target genes.</li>
<li>Acting as a <strong>transcription factor</strong>, the complex promotes or inhibits the binding of <strong>RNA polymerase</strong>, thereby increasing or decreasing <strong>transcription</strong> of specific genes into mRNA (link to D2.2).</li>
<li>Translation of that mRNA produces new proteins (enzymes, receptors or structural proteins), generating slower-onset but long-lasting changes in the target cell.</li>
</ol>`,
          `<p>親水性リガンドとは異なり、ステロイドホルモンなどの疎水性シグナル分子は細胞内の遺伝子調節に直接作用します。</p>
<ol>
<li>疎水性ホルモンは細胞膜のリン脂質二重層を直接拡散して通過します。</li>
<li>細胞質（または核）の中で相補的な<strong>細胞内受容体 (intracellular receptor)</strong> タンパク質に結合し、立体構造変化を引き起こします。</li>
<li>活性化された<strong>ホルモン–受容体複合体</strong>は（細胞質で形成された場合は）核へ移動し、標的遺伝子近くの特定の <strong>DNA 調節配列</strong>に結合します。</li>
<li>この複合体は<strong>転写因子 (transcription factor)</strong> として働き、<strong>RNAポリメラーゼ</strong>の結合を促進または阻害することで、特定遺伝子の mRNA への<strong>転写 (transcription)</strong> を増加または減少させます（D2.2 参照）。</li>
<li>その mRNA が翻訳されると新しいタンパク質（酵素、受容体、構造タンパク質など）が作られ、立ち上がりは遅いものの持続的な変化が標的細胞に生じます。</li>
</ol>`,
          `<p>與親水性配體不同，類固醇激素等疏水性訊號分子直接作用於細胞內的基因調控。</p>
<ol>
<li>疏水性激素直接擴散穿過質膜的磷脂雙層。</li>
<li>在細胞質（或細胞核）內，它結合互補的<strong>胞內受體 (intracellular receptor)</strong> 蛋白質，引發構象變化。</li>
<li>活化的<strong>激素–受體複合物</strong>進入細胞核（若在細胞質形成），結合靶基因附近的特定 <strong>DNA 調控序列</strong>。</li>
<li>該複合物作為<strong>轉錄因子 (transcription factor)</strong>，促進或抑制 <strong>RNA 聚合酶</strong>的結合，從而增加或減少特定基因轉錄成 mRNA（見 D2.2）。</li>
<li>該 mRNA 經轉譯產生新的蛋白質（酶、受體或結構蛋白），為靶細胞帶來起效較慢但較持久的變化。</li>
</ol>`
        ),
        examTip: L(
          "Intracellular steroid receptors do not just 'turn on a cell': specify that the <strong>hormone–receptor complex binds DNA</strong> and promotes or inhibits <strong>transcription</strong> into mRNA.",
          "細胞内ステロイド受容体の説明では「細胞を活性化する」だけでなく、<strong>ホルモン–受容体複合体が DNA に結合し、mRNA への転写を促進または阻害する</strong>と明記しましょう。",
          "描述胞內類固醇受體時，不可只寫「激活細胞」，必須明確指出<strong>激素–受體複合物結合 DNA</strong>，並促進或抑制<strong>轉錄</strong>成 mRNA。"
        )
      },
      {
        ref: "C2.1.13",
        ahl: true,
        heading: L(
          "Effects of oestradiol and progesterone on target cells",
          "エストラジオールとプロゲステロンの標的細胞への作用",
          "雌二醇與孕酮對靶細胞的作用"
        ),
        body: L(
          `<p><strong>Oestradiol</strong> and <strong>progesterone</strong> are hydrophobic steroid hormones secreted mainly by the ovaries (and by the placenta during pregnancy). Both cross the plasma membrane and bind intracellular receptors to alter gene transcription in target tissues (link to D3.1):</p>
<ul>
<li><strong>Oestradiol:</strong>
  <ul>
  <li>In <strong>uterine lining (endometrial) cells</strong>, oestradiol stimulates transcription of genes driving mitosis and tissue growth, causing <strong>thickening (proliferation) of the endometrium</strong>, growth of blood vessels and increased expression of progesterone receptors.</li>
  <li>In the <strong>pituitary gland and hypothalamus</strong>, low oestradiol inhibits gonadotrophin release, whereas sustained high oestradiol triggers positive feedback to produce the <strong>LH surge</strong> that stimulates ovulation.</li>
  </ul>
</li>
<li><strong>Progesterone:</strong>
  <ul>
  <li>In <strong>endometrial cells</strong>, progesterone stimulates maturation, blood-vessel development and secretion of nutrients, <strong>maintaining the thickened endometrium</strong> ready for embryo implantation and pregnancy.</li>
  <li>In <strong>uterine smooth muscle (myometrial) cells</strong>, progesterone suppresses genes needed for forceful muscle contraction, <strong>inhibiting uterine contractions</strong> so a developing embryo or foetus is not expelled prematurely.</li>
  <li>In the <strong>pituitary gland and hypothalamus</strong>, progesterone exerts negative feedback to inhibit FSH and LH secretion, preventing another follicle from maturing during the luteal phase or pregnancy.</li>
  </ul>
</li>
</ul>`,
          `<p><strong>エストラジオール (oestradiol)</strong> と<strong>プロゲステロン (progesterone)</strong> は、主に卵巣（および妊娠中は胎盤）から分泌される疎水性ステロイドホルモンです。どちらも細胞膜を通過して細胞内受容体に結合し、標的組織の遺伝子転写を変化させます（D3.1 参照）。</p>
<ul>
<li><strong>エストラジオール：</strong>
  <ul>
  <li><strong>子宮内膜細胞</strong>では、有糸分裂や組織成長を促す遺伝子の転写を活性化し、<strong>子宮内膜の肥厚（増殖）</strong>、血管の発達、プロゲステロン受容体の発現増加を引き起こします。</li>
  <li><strong>下垂体および視床下部</strong>では、低濃度では生殖腺刺激ホルモンの分泌を抑えますが、高濃度が続くと正のフィードバックを引き起こして <strong>LH サージ</strong>を誘発し、排卵を促します。</li>
  </ul>
</li>
<li><strong>プロゲステロン：</strong>
  <ul>
  <li><strong>子宮内膜細胞</strong>では、成熟、血管発達、栄養分の分泌を促進し、胚の着床と妊娠に向けて<strong>肥厚した子宮内膜を維持</strong>します。</li>
  <li><strong>子宮平滑筋（子宮筋層）細胞</strong>では、強い筋収縮に必要な遺伝子の発現を抑え、<strong>子宮収縮を抑制</strong>して発育中の胚や胎児が早期に排出されるのを防ぎます。</li>
  <li><strong>下垂体および視床下部</strong>では、負のフィードバックにより FSH と LH の分泌を抑制し、黄体期や妊娠中に新たな卵胞が成熟するのを防ぎます。</li>
  </ul>
</li>
</ul>`,
          `<p><strong>雌二醇 (oestradiol)</strong> 和<strong>孕酮 (progesterone)</strong> 是主要由卵巢（懷孕期間亦由胎盤）分泌的疏水性類固醇激素。兩者皆穿過質膜並結合胞內受體，改變靶組織的基因轉錄（見 D3.1）：</p>
<ul>
<li><strong>雌二醇 (oestradiol)：</strong>
  <ul>
  <li>在<strong>子宮內膜細胞</strong>中，雌二醇促進驅動有絲分裂與組織生長的基因轉錄，引起<strong>子宮內膜增厚（增生）</strong>、血管生長及孕酮受體表現增加。</li>
  <li>在<strong>腦垂體與下丘腦</strong>中，低濃度雌二醇抑制促性腺激素釋放，但持續高濃度則引發正反饋，產生 <strong>LH 峰 (LH surge)</strong> 以觸發排卵。</li>
  </ul>
</li>
<li><strong>孕酮 (progesterone)：</strong>
  <ul>
  <li>在<strong>子宮內膜細胞</strong>中，孕酮促進內膜成熟、血管發育及分泌養分，<strong>維持增厚的子宮內膜</strong>以準備胚胎着床和懷孕。</li>
  <li>在<strong>子宮平滑肌（子宮肌層）細胞</strong>中，孕酮抑制促進強烈收縮的基因，從而<strong>抑制子宮收縮</strong>，避免發育中的胚胎或胎兒過早被排出。</li>
  <li>在<strong>腦垂體與下丘腦</strong>中，孕酮透過負反饋抑制 FSH 和 LH 分泌，防止黃體期或懷孕期間再有卵泡成熟。</li>
  </ul>
</li>
</ul>`
        ),
        examTip: L(
          "Note IB British spelling: <strong>oestradiol</strong> (starts with 'oe-'). Distinguish clearly: oestradiol drives endometrial growth and the LH surge; progesterone maintains the endometrium and inhibits uterine contractions.",
          "IB のイギリス英語表記 <strong>oestradiol</strong> に注意。明確に区別しましょう：エストラジオールは子宮内膜の増殖と LH サージを促し、プロゲステロンは子宮内膜を維持して子宮収縮を抑えます。",
          "留意 IB 的英式拼法 <strong>oestradiol</strong>，並清楚區分：雌二醇促進子宮內膜生長及觸發 LH 峰；孕酮維持子宮內膜並抑制子宮收縮。"
        )
      },
      {
        ref: "C2.1.14",
        ahl: true,
        heading: L(
          "Regulation of signalling pathways by positive and negative feedback",
          "正のフィードバックと負のフィードバックによるシグナル伝達経路の調節",
          "正反饋與負反饋對訊號傳導途徑的調控"
        ),
        body: L(
          `<p>Cell signalling pathways must be tightly regulated so that responses are proportional to need and shut off appropriately. Regulation relies on <strong>negative feedback</strong> and <strong>positive feedback</strong>.</p>
<ul>
<li><strong>Negative feedback:</strong> the response produced by a pathway feeds back to <strong>inhibit</strong> an earlier step, restoring conditions towards a <strong>set point</strong> and maintaining <strong>homeostasis</strong>.
  <ul>
  <li><em>Blood glucose control:</em> high blood glucose stimulates insulin secretion → insulin triggers GLUT4 insertion and glucose uptake → blood glucose falls back to normal → insulin secretion slows.</li>
  <li><em>Hormone regulation:</em> progesterone inhibits FSH and LH release from the pituitary gland, keeping reproductive cycles regulated and preventing ovulation during pregnancy.</li>
  <li><em>Intracellular shut-off:</em> breakdown of cAMP and removal of phosphate groups reset pathways once the external signal disappears.</li>
  </ul>
</li>
<li><strong>Positive feedback:</strong> the response <strong>amplifies or reinforces</strong> the original signal, driving a biological process rapidly to an endpoint rather than stabilising it.
  <ul>
  <li><em>Oxytocin in childbirth:</em> stretching of the cervix stimulates oxytocin release → oxytocin stimulates stronger uterine contractions → greater cervical stretching → more oxytocin until delivery is complete.</li>
  <li><em>Quorum sensing in V. fischeri:</em> autoinducer binding increases synthesis of more autoinducer, creating a sharp switch-like jump into full bioluminescence once threshold density is reached.</li>
  <li><em>Pre-ovulatory LH surge:</em> high oestradiol increases LH secretion, driving further oestradiol production until ovulation occurs.</li>
  </ul>
</li>
</ul>`,
          `<p>細胞シグナル伝達経路は、必要な量だけ応答し、適切なタイミングで停止するよう厳密に調節されています。この調節は<strong>負のフィードバック (negative feedback)</strong> と<strong>正のフィードバック (positive feedback)</strong> によって行われます。</p>
<ul>
<li><strong>負のフィードバック：</strong>経路による応答が上流の段階を<strong>抑制</strong>し、状態を<strong>基準値（セットポイント）</strong>に戻して<strong>恒常性 (homeostasis)</strong> を維持します。
  <ul>
  <li><em>血糖値調節：</em>血糖値上昇 → インスリン分泌 → GLUT4 挿入とグルコース取り込み → 血糖値が正常値へ低下 → インスリン分泌が減少。</li>
  <li><em>ホルモン調節：</em>プロゲステロンが下垂体からの FSH・LH 分泌を抑制し、周期の制御と妊娠中の排卵防止を行います。</li>
  <li><em>細胞内の停止：</em>cAMP の分解や脱リン酸化により、外部シグナルが消えると経路が静止状態に戻ります。</li>
  </ul>
</li>
<li><strong>正のフィードバック：</strong>応答が元のシグナルを<strong>増幅・強化</strong>し、基準値に戻すのではなく反応を急速に完了へと導きます。
  <ul>
  <li><em>分娩時のオキシトシン：</em>子宮頸管の伸展 → オキシトシン分泌 → より強い子宮収縮 → さらなる頸管伸展 → 出産完了までオキシトシン分泌が増幅。</li>
  <li><em>V. fischeri のクオラムセンシング：</em>オートインデューサーの結合がさらなるオートインデューサー合成を促し、閾値密度を超えると一気に強い生物発光へ切り替わります。</li>
  <li><em>排卵前の LH サージ：</em>高濃度のエストラジオールが LH 分泌を増やし、排卵に至るまでさらにエストラジオール産生を高めます。</li>
  </ul>
</li>
</ul>`,
          `<p>細胞訊號傳導途徑必須受到嚴格調控，使反應與需要相稱並能適時關閉。調控依賴<strong>負反饋 (negative feedback)</strong> 和<strong>正反饋 (positive feedback)</strong>。</p>
<ul>
<li><strong>負反饋 (negative feedback)：</strong>途徑產生的反應反過來<strong>抑制</strong>較早的步驟，使狀況回復至<strong>設定點 (set point)</strong> 並維持<strong>體內平衡 (homeostasis)</strong>。
  <ul>
  <li><em>血糖調節：</em>血糖升高刺激胰島素分泌 → 胰島素促使 GLUT4 插入質膜及細胞攝取葡萄糖 → 血糖回落至正常水平 → 胰島素分泌減慢。</li>
  <li><em>激素調控：</em>孕酮抑制腦垂體釋放 FSH 和 LH，調控月經週期並防止懷孕期間排卵。</li>
  <li><em>胞內關閉機制：</em>當外界訊號消失時，分解 cAMP 和去除磷酸基可把途徑重設回靜止狀態。</li>
  </ul>
</li>
<li><strong>正反饋 (positive feedback)：</strong>反應會<strong>放大或加強</strong>原來的訊號，把生理過程迅速推向終點，而非回復穩定水平。
  <ul>
  <li><em>分娩時的催產素：</em>子宮頸受牽拉刺激催產素釋放 → 催產素刺激更強烈的子宮收縮 → 子宮頸進一步牽拉 → 釋放更多催產素，直至分娩完成。</li>
  <li><em>費氏弧菌的群體感應：</em>自誘導物結合後促進更多自誘導物的合成，一旦超過閾值密度便觸發急劇而全面的生物發光。</li>
  <li><em>排卵前 LH 峰：</em>高濃度雌二醇增加 LH 分泌，進一步推動雌二醇產生，直至排卵發生。</li>
  </ul>
</li>
</ul>`
        ),
        examTip: L(
          "Never say positive feedback is 'bad' and negative feedback is 'good': both are normal biological mechanisms—negative feedback maintains stability (homeostasis), whereas positive feedback drives rapid, all-or-nothing events to completion.",
          "「正のフィードバック＝悪い」「負のフィードバック＝良い」と書いてはいけません。どちらも正常な調節機構であり、負は安定（恒常性）を保ち、正は反応を完了へ急速に推し進めます。",
          "不要寫「正反饋是不好的，負反饋是好的」：兩者都是正常的生物調控機制——負反饋維持穩定（體內平衡），正反饋則推動迅速的過程直至完成。"
        )
      }
    ],
    natureOfScience: [
      L(
        "Using model organisms: studying simple organisms such as the marine bacterium <em>Vibrio fischeri</em> makes it possible to isolate and test general mechanisms of cell-to-cell signalling (such as autoinducer thresholds and gene regulation) that are far harder to disentangle in complex multicellular animals.",
        "モデル生物の利用：海洋細菌 <em>Vibrio fischeri</em> のような単純な生物を研究することで、複雑な多細胞動物では切り分けにくい細胞間シグナル伝達の基本原理（オートインデューサーの閾値や遺伝子発現調節など）を明確に検証できる。",
        "運用模式生物：研究海洋細菌費氏弧菌 (<em>Vibrio fischeri</em>) 等較簡單的生物，有助拆解並檢驗細胞間訊號傳遞的基本原理（如自誘導物閾值與基因調控），這些機制在複雜的多細胞動物中較難單獨分離研究。"
      ),
      L(
        "Using pathway diagrams as models: simplified linear diagrams (ligand → receptor → second messenger → response) help biologists communicate how signal transduction works, even though real cells contain branching networks, feedback loops and cross-talk between multiple pathways.",
        "モデルとしての経路図の利用：簡略化された直線的な経路図（リガンド → 受容体 → 二次メッセンジャー → 応答）はシグナル伝達の理解と説明に役立つが、実際の細胞内では複数の経路が分岐・交差し、フィードバックで結びついている。",
        "以途徑圖作為模型：簡化的線性途徑圖（配體 → 受體 → 第二信使 → 反應）有助生物學家溝通並理解訊號轉導如何運作，儘管真實細胞內存在多個互相交織、分支及受反饋調控的網絡。"
      )
    ],
    keyTerms: [
      {
        ahl: true,
        term: L("ligand", "リガンド", "配體"),
        def: L(
          "A specific signalling molecule (such as a hormone, neurotransmitter or autoinducer) that binds reversibly to a complementary binding site on a receptor protein.",
          "受容体タンパク質の相補的な結合部位に可逆的に結合する特異的なシグナル分子（ホルモン、神経伝達物質、オートインデューサーなど）。",
          "可逆地結合在受體蛋白質互補結合位點上的特定訊號分子（例如激素、神經遞質或自誘導物）。"
        )
      },
      {
        ahl: true,
        term: L("receptor", "受容体", "受體"),
        def: L(
          "A protein with a specific binding site for a ligand; ligand binding causes a conformational change that initiates a cellular response.",
          "リガンドに対する特異的な結合部位をもつタンパク質。リガンドが結合すると立体構造が変化し、細胞応答が始まる。",
          "具有特定配體結合位點的蛋白質；配體結合後會引起構象變化，從而啟動細胞反應。"
        )
      },
      {
        ahl: true,
        term: L("quorum sensing", "クオラムセンシング（定足数感知）", "群體感應"),
        def: L(
          "Cell-to-cell signalling in bacteria where cells detect population density via accumulated autoinducer molecules and alter gene expression above a threshold.",
          "細菌が蓄積したオートインデューサー分子を通じて集団密度を感知し、閾値以上で遺伝子発現を変化させる細胞間シグナル伝達。",
          "細菌透過累積的自誘導物分子偵測種群密度，並在超過閾值時改變基因表現的細胞間訊號傳遞機制。"
        )
      },
      {
        ahl: true,
        term: L("autoinducer", "オートインデューサー", "自誘導物"),
        def: L(
          "A small diffusible signalling molecule synthesised and released by bacteria (such as Vibrio fischeri) to coordinate population-density responses like bioluminescence.",
          "ビブリオ・フィッシェリなどの細菌が合成・放出する拡散性の小さなシグナル分子で、生物発光などの集団密度に応じた応答を協調させる。",
          "由細菌（如費氏弧菌）合成並釋放的細小可擴散訊號分子，用於協調如生物發光等隨種群密度而變的反應。"
        )
      },
      {
        ahl: true,
        term: L("hormone", "ホルモン", "激素"),
        def: L(
          "A chemical messenger secreted by endocrine glands into the blood to act on distant target cells that carry complementary receptors.",
          "内分泌腺から血中へ分泌され、相補的な受容体をもつ遠くの標的細胞に作用する化学的メッセンジャー。",
          "由內分泌腺分泌進入血液，作用於帶有互補受體的遠距離靶細胞的化學信使。"
        )
      },
      {
        ahl: true,
        term: L("neurotransmitter", "神経伝達物質", "神經遞質"),
        def: L(
          "A signalling chemical released from a presynaptic neuron into a synaptic cleft to produce a rapid, localised response in an adjacent postsynaptic cell.",
          "シナプス前ニューロンからシナプス間隙へ放出され、隣接するシナプス後細胞に迅速で局所的な応答を起こすシグナル物質。",
          "由突觸前神經元釋放至突觸間隙，在相鄰突觸後細胞產生迅速且局部反應的訊號化學物質。"
        )
      },
      {
        ahl: true,
        term: L("cytokine", "サイトカイン", "細胞因子"),
        def: L(
          "A signalling peptide or protein secreted mainly by immune cells to regulate immune responses, inflammation, and cell growth or differentiation.",
          "主に免疫細胞から分泌され、免疫応答、炎症、細胞の成長や分化を調節するシグナルペプチドまたはタンパク質。",
          "主要由免疫細胞分泌，用於調控免疫反應、炎症及細胞生長或分化的訊號肽或蛋白質。"
        )
      },
      {
        ahl: true,
        term: L("transmembrane receptor", "膜貫通受容体", "跨膜受體"),
        def: L(
          "A receptor protein spanning the plasma membrane that binds hydrophilic ligands outside the cell and relays the signal across the membrane.",
          "細胞膜を貫通する受容体タンパク質。細胞外で親水性リガンドに結合し、膜を越えて細胞内へシグナルを伝える。",
          "橫跨質膜的受體蛋白質，在細胞外結合親水性配體，並把訊號跨膜傳遞至細胞內部。"
        )
      },
      {
        ahl: true,
        term: L("intracellular receptor", "細胞内受容体", "胞內受體"),
        def: L(
          "A receptor protein inside the cytoplasm or nucleus that binds hydrophobic ligands (such as steroid hormones) after they diffuse across the plasma membrane.",
          "細胞質または核内にある受容体タンパク質。細胞膜を拡散通過した疎水性リガンド（ステロイドホルモンなど）に結合する。",
          "位於細胞質或細胞核內的受體蛋白質，結合擴散穿過質膜的疏水性配體（例如類固醇激素）。"
        )
      },
      {
        ahl: true,
        term: L("signal transduction", "シグナル伝達", "訊號轉導"),
        def: L(
          "The conversion of an extracellular chemical signal into an intracellular cascade of molecular interactions that triggers a specific cellular response.",
          "細胞外の化学的シグナルが、特定の細胞応答を引き起こす細胞内の分子間相互作用カスケードへと変換される過程。",
          "把細胞外的化學訊號轉換成胞內一連串分子相互作用級聯，從而觸發特定細胞反應的過程。"
        )
      },
      {
        ahl: true,
        term: L("ligand-gated ion channel", "リガンド依存性イオンチャネル", "配體門控離子通道"),
        def: L(
          "A transmembrane receptor channel that opens when a specific neurotransmitter (e.g. acetylcholine) binds, allowing ions such as Na⁺ to cross the membrane and alter membrane potential.",
          "特定の神経伝達物質（アセチルコリンなど）が結合すると開き、Na⁺などのイオンを膜通過させて膜電位を変化させる膜貫通受容体チャネル。",
          "當特定神經遞質（如乙醯膽鹼）結合時便會打開的跨膜受體通道，讓 Na⁺ 等離子穿膜並改變膜電位。"
        )
      },
      {
        ahl: true,
        term: L("G-protein-coupled receptor (GPCR)", "Gタンパク質共役受容体 (GPCR)", "G蛋白偶聯受體 (GPCR)"),
        def: L(
          "A transmembrane receptor that, upon binding its ligand, undergoes a conformational change to activate an intracellular G protein and downstream effector enzyme.",
          "リガンド結合による立体構造変化を通じて、細胞内のGタンパク質および下流のエフェクター酵素を活性化する膜貫通受容体。",
          "結合配體後藉構象變化激活胞內 G 蛋白及下游效應酶的跨膜受體。"
        )
      },
      {
        ahl: true,
        term: L("second messenger", "二次メッセンジャー", "第二信使"),
        def: L(
          "A small intracellular signalling molecule or ion (such as cAMP or Ca²⁺) produced or released inside the cell to relay and amplify a signal from a surface receptor.",
          "細胞表面の受容体からのシグナルを細胞内で中継・増幅するために生成または放出される小さな分子またはイオン（cAMP や Ca²⁺ など）。",
          "在細胞內產生或釋放的小分子或離子（如 cAMP 或 Ca²⁺），用來傳遞並放大來自細胞表面受體的訊號。"
        )
      },
      {
        ahl: true,
        term: L("cyclic AMP (cAMP)", "環状AMP (cAMP)", "環腺苷酸 (cAMP)"),
        def: L(
          "An intracellular second messenger synthesised from ATP by adenylyl cyclase (e.g. in response to epinephrine), activating protein phosphorylation cascades.",
          "アデニル酸シクラーゼによって ATP から合成される細胞内二次メッセンジャー（例：エピネフリン応答）で、リン酸化カスケードを活性化する。",
          "由腺苷酸環化酶催化 ATP 生成的胞內第二信使（如腎上腺素反應中），用於激活蛋白質磷酸化級聯。"
        )
      },
      {
        ahl: true,
        term: L("receptor tyrosine kinase", "受容体チロシンキナーゼ", "受體酪氨酸激酶"),
        def: L(
          "A transmembrane receptor (such as the insulin receptor) whose intracellular kinase domain phosphorylates its own tyrosine residues upon ligand binding to start an intracellular cascade.",
          "インスリン受容体などの膜貫通受容体で、リガンドが結合すると細胞内キナーゼドメインが自身のチロシン残基をリン酸化して細胞内カスケードを開始する。",
          "一種跨膜受體（例如胰島素受體），配體結合後其胞內激酶結構域會使自身的酪氨酸殘基磷酸化，從而啟動胞內級聯。"
        )
      },
      {
        ahl: true,
        term: L("negative feedback", "負のフィードバック", "負反饋"),
        def: L(
          "A regulatory loop in which a pathway's output inhibits an earlier step, restoring a variable towards a set point and maintaining homeostasis.",
          "経路の出力が上流の段階を抑制し、変数を基準値に戻して恒常性を維持する調節ループ。",
          "途徑的產物或效應反過來抑制較早步驟的調控迴路，使變量回復設定點並維持體內平衡。"
        )
      },
      {
        ahl: true,
        term: L("positive feedback", "正のフィードバック", "正反饋"),
        def: L(
          "A regulatory loop in which a pathway's output reinforces and amplifies the original signal, driving a process rapidly to completion.",
          "経路の出力が元のシグナルを強化・増幅し、反応を急速に完了へと推し進める調節ループ。",
          "途徑的產物或效應加強並放大原初訊號的調控迴路，推動過程迅速進行直至完成。"
        )
      }
    ],
    misconceptions: [
      {
        wrong: L(
          "All signalling ligands must enter the target cell to trigger a response.",
          "すべてのシグナルリガンドは応答を起こすために標的細胞の中へ入らなければならない。",
          "所有訊號配體都必須進入靶細胞才能觸發反應。"
        ),
        right: L(
          "Hydrophilic ligands (such as insulin, epinephrine and acetylcholine) cannot cross the hydrophobic phospholipid bilayer. They bind transmembrane receptors on the cell surface, which relay the signal inside.",
          "親水性リガンド（インスリン、エピネフリン、アセチルコリンなど）は疎水性のリン脂質二重層を通過できません。細胞表面の膜貫通受容体に結合し、受容体が細胞内へシグナルを伝えます。",
          "親水性配體（如胰島素、腎上腺素和乙醯膽鹼）不能穿過疏水的磷脂雙層；它們結合細胞表面的跨膜受體，再由受體把訊號傳入細胞內。"
        )
      },
      {
        wrong: L(
          "Steroid hormones such as oestradiol and progesterone bind to G-protein-coupled receptors on the plasma membrane.",
          "エストラジオールやプロゲステロンなどのステロイドホルモンは細胞膜のGPCRに結合する。",
          "雌二醇和孕酮等類固醇激素結合質膜上的 G 蛋白偶聯受體。"
        ),
        right: L(
          "Steroid hormones are hydrophobic (lipid-soluble), so they diffuse across the plasma membrane and bind to intracellular receptors in the cytoplasm or nucleus to alter gene transcription.",
          "ステロイドホルモンは疎水性（脂溶性）であるため、細胞膜を拡散通過し、細胞質または核内の細胞内受容体に結合して遺伝子転写を調節します。",
          "類固醇激素屬疏水性（脂溶性），能擴散穿過質膜，結合細胞質或細胞核內的胞內受體，以改變基因轉錄。"
        )
      },
      {
        wrong: L(
          "One hormone molecule triggers only one product molecule inside the target cell.",
          "1つのホルモン分子は標的細胞内で1つの生成物分子しか生じない。",
          "一個激素分子在靶細胞內只會引發產生一個產物分子。"
        ),
        right: L(
          "Enzyme-linked pathways produce massive signal amplification: one activated receptor activates many enzyme molecules, generating large amounts of second messengers (e.g. cAMP) and downstream phosphorylated enzymes.",
          "酵素を介する経路では大きなシグナル増幅が起こります。1つの活性化受容体が多数の酵素を活性化し、大量の二次メッセンジャー（cAMPなど）とリン酸化酵素を生み出します。",
          "酶聯途徑能產生顯著的訊號放大：一個活化的受體可激活許多酶分子，繼而產生大量第二信使（如 cAMP）及下游磷酸化酶。"
        )
      },
      {
        wrong: L(
          "An individual Vibrio fischeri bacterium emits light continuously as long as it has enough oxygen and nutrients.",
          "個々のビブリオ・フィッシェリ細菌は、酸素と栄養があれば常に発光する。",
          "只要有足夠氧氣和養分，單獨一顆費氏弧菌就會持續發光。"
        ),
        right: L(
          "At low cell density, autoinducer diffuses away so its concentration stays below threshold and bioluminescence genes remain off. Light is emitted only at high population density inside the squid's light organ.",
          "低密度ではオートインデューサーが拡散して閾値未満にとどまるため、発光遺伝子はオフのままです。イカの発光器内のような高密度条件下でのみ発光します。",
          "低細胞密度時自誘導物擴散流失，濃度低於閾值，因此生物發光基因保持關閉；只有在烏賊發光器官內達高密度時才會發光。"
        )
      },
      {
        wrong: L(
          "Negative feedback turns off life processes, whereas positive feedback maintains homeostasis.",
          "負のフィードバックは生命活動を止め、正のフィードバックは恒常性を維持する。",
          "負反饋會關閉生命過程，而正反饋負責維持體內平衡。"
        ),
        right: L(
          "Negative feedback maintains homeostasis by restoring variables to a set point (e.g. insulin lowering elevated blood glucose), whereas positive feedback amplifies a change to drive an event to completion (e.g. oxytocin in childbirth).",
          "負のフィードバックは変数を基準値に戻して恒常性を維持します（例：インスリンによる血糖値低下）。正のフィードバックは変化を増幅して出来事を完了へと導きます（例：出産時のオキシトシン）。",
          "負反饋把變量拉回設定點以維持體內平衡（如胰島素降低升高的血糖），而正反饋則放大變化以把過程推向完成（如分娩時的催產素）。"
        )
      }
    ],
    beyondSyllabus: [
      L(
        "You do not need to know the names of G-protein subunits (Gα, Gβ, Gγ) or the detailed mechanics of GDP/GTP exchange and GTP hydrolysis. Know only that ligand binding to a GPCR activates an associated G protein, which activates a membrane enzyme such as adenylyl cyclase.",
        "Gタンパク質のサブユニット名（Gα、Gβ、Gγ）や GDP/GTP 交換および GTP 加水分解の詳しい機構は不要です。GPCR へのリガンド結合が G タンパク質を活性化し、それがアデニル酸シクラーゼなどの酵素を活性化することを理解していれば十分です。",
        "你不需要認識 G 蛋白亞基名稱（Gα、Gβ、Gγ）或 GDP/GTP 交換及 GTP 水解的詳細機制。只須知道配體結合 GPCR 會激活相連的 G 蛋白，進而激活腺苷酸環化酶等膜酶。"
      ),
      L(
        "You do not need to learn the phospholipase C / IP<sub>3</sub> / DAG second-messenger pathway. For IB Biology C2.1, focus on cyclic AMP (cAMP) in GPCR signalling and Ca<sup>2+</sup> as a signalling ion.",
        "ホスホリパーゼC／IP<sub>3</sub>／DAG 経路の詳細は不要です。C2.1 では GPCR における cAMP とシグナルイオンとしての Ca<sup>2+</sup> に集中してください。",
        "你不需要學習磷脂酶 C／IP<sub>3</sub>／DAG 第二信使途徑。在 C2.1 中，只需掌握 GPCR 訊號傳導中的環腺苷酸 (cAMP) 及作為訊號離子的 Ca<sup>2+</sup>。"
      ),
      L(
        "You do not need to memorise specific protein names in tyrosine kinase cascades (such as Ras, Raf, MEK, MAPK, PI3K or Akt). For insulin signalling, state autophosphorylation of tyrosine residues, intracellular signalling cascade, and insertion of GLUT4 into the plasma membrane.",
        "受容体チロシンキナーゼ下流の具体的なタンパク質名（Ras、Raf、MEK、MAPK、PI3K、Akt など）を暗記する必要はありません。インスリンではチロシン残基の自己リン酸化、細胞内カスケード、GLUT4 の細胞膜への挿入を押さえましょう。",
        "你不需要背誦受體酪氨酸激酶下游級聯的特定蛋白名稱（例如 Ras、Raf、MEK、MAPK、PI3K 或 Akt）。對於胰島素訊號，重點是酪氨酸殘基自磷酸化、胞內訊號級聯及 GLUT4 插入質膜。"
      ),
      L(
        "You do not need to draw or memorise the chemical structural formulas of individual hormones or neurotransmitters (such as epinephrine, oestradiol, progesterone or acetylcholine); know their general chemical class and solubility.",
        "個々のホルモンや神経伝達物質（エピネフリン、エストラジオール、プロゲステロン、アセチルコリンなど）の化学構造式を描いたり暗記したりする必要はありません。化学的分類と溶解性を理解していれば十分です。",
        "你不需要繪畫或背誦個別激素或神經遞質（如腎上腺素、雌二醇、孕酮或乙醯膽鹼）的化學結構式；掌握其一般化學類別與溶解性即可。"
      ),
      L(
        "You do not need to name the bacterial <em>luxI</em> or <em>luxR</em> genes or know the chemical structure of acyl-homoserine lactone (AHL) for quorum sensing in <em>Vibrio fischeri</em>.",
        "<em>Vibrio fischeri</em> のクオラムセンシングにおける <em>luxI</em>・<em>luxR</em> 遺伝子名や、アシルホモセリンラクトン (AHL) の化学構造は出題範囲外です。",
        "你不需要記住費氏弧菌群體感應中的細菌 <em>luxI</em> 或 <em>luxR</em> 基因名稱，也不需要認識醯基高絲氨酸內酯 (AHL) 的化學結構。"
      )
    ],
    links: [
      {
        to: "B1.2",
        why: L(
          "Receptor proteins, peptide hormones (insulin) and cascade enzymes depend on specific tertiary conformations and binding sites that change shape when ligands bind.",
          "受容体タンパク質、ペプチドホルモン（インスリン）、カスケード酵素は、リガンド結合で変化する固有の三次構造と結合部位に依存している。",
          "受體蛋白質、肽類激素（胰島素）及級聯酶都依賴特定的三級結構與結合位點，配體結合時會改變其構象。"
        )
      },
      {
        to: "B2.1",
        why: L(
          "The hydrophobic fatty-acid core of the phospholipid bilayer explains why hydrophilic signals require transmembrane receptors and GLUT4 exocytosis while hydrophobic steroids diffuse straight across.",
          "リン脂質二重層の疎水性内部があるため、親水性シグナルには膜貫通受容体や GLUT4 の開口分泌が必要であり、疎水性ステロイドは直接拡散して通過できる。",
          "磷脂雙層的疏水核心解釋了為何親水性訊號需要跨膜受體及 GLUT4 胞吐，而疏水性類固醇能直接擴散穿過。"
        )
      },
      {
        to: "C1.1",
        why: L(
          "Signal transduction rapidly alters the activity of metabolic enzymes (such as adenylyl cyclase and glycogen-degrading enzymes) through conformational change and phosphorylation.",
          "シグナル伝達は立体構造変化とリン酸化を通じて、代謝酵素（アデニル酸シクラーゼやグリコーゲン分解酵素など）の活性を素早く調節する。",
          "訊號轉導透過構象變化與磷酸化，迅速調控代謝酶（如腺苷酸環化酶及糖原分解酶）的活性。"
        )
      },
      {
        to: "C2.2",
        why: L(
          "Binding of acetylcholine to ligand-gated Na⁺ channels is the mechanism that generates excitatory postsynaptic potentials at chemical synapses.",
          "リガンド依存性 Na⁺ チャネルへのアセチルコリンの結合は、化学シナプスで興奮性シナプス後電位を生み出す仕組みそのものである。",
          "乙醯膽鹼結合配體門控 Na⁺ 通道正是化學突觸中產生興奮性突觸後電位的機制。"
        )
      },
      {
        to: "C3.1",
        why: L(
          "Hormones and neurotransmitters integrate tissues and organ systems across the body, coordinated by negative and positive feedback loops.",
          "ホルモンと神経伝達物質は全身の組織や器官系を統合し、負と正のフィードバックによって協調させている。",
          "激素與神經遞質整合全身各組織及器官系統，並由負反饋與正反饋迴路協調。"
        )
      },
      {
        to: "D2.2",
        why: L(
          "Activated intracellular steroid receptors act directly as transcription factors binding DNA regulatory sequences to up- or down-regulate gene expression.",
          "活性化された細胞内ステロイド受容体は転写因子として DNA 調節配列に直接結合し、遺伝子発現を促進または抑制する。",
          "活化的胞內類固醇受體直接作為轉錄因子結合 DNA 調控序列，從而上調或下調基因表現。"
        )
      },
      {
        to: "D3.1",
        why: L(
          "Oestradiol and progesterone coordinate the menstrual cycle and pregnancy by regulating endometrial growth, the pre-ovulatory LH surge and uterine quiescence.",
          "エストラジオールとプロゲステロンは、子宮内膜の成長、排卵前の LH サージ、子宮収縮の抑制を通じて月経周期と妊娠を調節する。",
          "雌二醇與孕酮透過調控子宮內膜生長、排卵前 LH 峰及抑制子宮收縮，協調月經週期與懷孕。"
        )
      }
    ],
    questions: [
      {
        id: "c2-1-q01",
        type: "mcq",
        ahl: true,
        difficulty: 1,
        ref: "C2.1.1",
        paper: "1A",
        stem: L(
          "A hormone travels in the bloodstream past muscle cells, kidney cells and liver cells, yet only the liver cells respond. What explains this specificity?",
          "あるホルモンが血流に乗って筋細胞、腎細胞、肝細胞の近くを流れるが、肝細胞だけが応答する。この特異性を説明するものはどれか。",
          "某種激素隨血液流經肌細胞、腎細胞和肝細胞，但只有肝細胞作出反應。甚麼解釋了這種特異性？"
        ),
        options: [
          L(
            "Only the liver cells possess receptor proteins with a binding site complementary to that hormone.",
            "そのホルモンに相補的な結合部位をもつ受容体タンパク質を肝細胞だけがもっている。",
            "只有肝細胞擁有具與該激素互補結合位點的受體蛋白質。"
          ),
          L(
            "Only the liver cells have a phospholipid bilayer permeable to all signalling chemicals.",
            "すべてのシグナル物質を透過させるリン脂質二重層を肝細胞だけがもっている。",
            "只有肝細胞的磷脂雙層能讓所有訊號化學物質穿過。"
          ),
          L(
            "The hormone is actively pumped out of blood capillaries only inside the liver.",
            "ホルモンは肝臓の毛細血管からのみ能動輸送でくみ出される。",
            "該激素只在肝臟內被主動運輸出毛細血管。"
          ),
          L(
            "Muscle and kidney cells lack DNA and therefore cannot respond to hormones.",
            "筋細胞と腎細胞には DNA がないためホルモンに応答できない。",
            "肌細胞和腎細胞沒有 DNA，因此不能對激素作出反應。"
          )
        ],
        answer: 0,
        explanation: L(
          "Target-cell specificity depends on whether a cell expresses receptor proteins whose binding sites have a complementary shape and chemical properties to the ligand. B is false because phospholipid bilayers are selectively permeable everywhere. C is false because hormones leave capillaries passively/by diffusion. D is false because muscle and kidney cells have full nuclei and DNA.",
          "標的細胞の特異性は、リガンドに相補的な立体構造と化学的性質をもつ受容体タンパク質を発現しているかどうかで決まります。Bはリン脂質二重層がどの細胞でも選択的透過性をもつため誤り。Cはホルモンが能動輸送で選択的に毛細血管から出るわけではないため誤り。Dは筋細胞や腎細胞にも DNA があるため誤りです。",
          "靶細胞的特異性取決於細胞是否表現出具有與配體互補的形狀和化學性質的受體蛋白質。B 錯，所有細胞的磷脂雙層皆具選擇透過性；C 錯，激素並非只由肝臟主動泵出；D 錯，肌細胞和腎細胞均有完整的 DNA。"
        )
      },
      {
        id: "c2-1-q02",
        type: "order",
        ahl: true,
        difficulty: 1,
        ref: "C2.1.2",
        paper: "1A",
        stem: L(
          "Place the events of quorum sensing in <em>Vibrio fischeri</em> inside a bobtail squid's light organ into the correct chronological order, from low to high population density.",
          "ミミイカの発光器内における <em>Vibrio fischeri</em> のクオラムセンシングの過程を、低密度から高密度への正しい時間順に並べよ。",
          "把短尾烏賊發光器官內費氏弧菌 (<em>Vibrio fischeri</em>) 群體感應的事件，按由低密度至高密度的正確先後次序排列。"
        ),
        items: [
          L(
            "Bacteria at low density release autoinducer that diffuses away, keeping concentration below threshold.",
            "低密度の細菌がオートインデューサーを放出するが拡散するため、濃度は閾値未満にとどまる。",
            "低密度的細菌釋放自誘導物，但因擴散流失，濃度維持在閾值以下。"
          ),
          L(
            "Bacteria divide inside the light organ until population density becomes high.",
            "発光器内で細菌が分裂し、細胞密度が高くなる。",
            "細菌在發光器官內分裂，直至種群密度變高。"
          ),
          L(
            "Autoinducer accumulates inside the confined organ and exceeds the threshold concentration.",
            "限られた空間内にオートインデューサーが蓄積し、閾値濃度を超える。",
            "自誘導物在狹窄的器官內累積，並超過閾值濃度。"
          ),
          L(
            "Autoinducer binds to bacterial receptors and triggers transcription of bioluminescence genes.",
            "オートインデューサーが細菌の受容体に結合し、生物発光遺伝子の転写を活性化する。",
            "自誘導物結合細菌受體，並觸發生物發光基因的轉錄。"
          )
        ],
        explanation: L(
          "At low density, autoinducer is too dilute to activate receptors. As bacteria multiply in the enclosed light organ, autoinducer builds up past the threshold, binds receptors and switches on bioluminescence.",
          "低密度ではオートインデューサーが薄すぎて受容体を活性化できません。閉じられた発光器内で細菌が増殖すると閾値以上に蓄積し、受容体に結合して生物発光をオンにします。",
          "低密度時自誘導物太稀薄而未能激活受體；隨着細菌在封閉的發光器官內繁殖，自誘導物累積超過閾值，結合受體並開啟生物發光。"
        )
      },
      {
        id: "c2-1-q03",
        type: "match",
        ahl: true,
        difficulty: 1,
        ref: "C2.1.3–4",
        paper: "1A",
        stem: L(
          "Match each animal signalling molecule to its chemical class and primary mode of action.",
          "動物の各シグナル分子を、その化学的分類および主な作用様式と対応させよ。",
          "把每種動物訊號分子與其化學類別及主要作用方式配對。"
        ),
        pairs: [
          {
            left: L("Insulin", "インスリン", "胰島素"),
            right: L(
              "Hydrophilic peptide hormone binding a receptor tyrosine kinase",
              "受容体チロシンキナーゼに結合する親水性ペプチドホルモン",
              "結合受體酪氨酸激酶的親水性肽類激素"
            )
          },
          {
            left: L("Oestradiol", "エストラジオール", "雌二醇"),
            right: L(
              "Hydrophobic steroid hormone binding an intracellular receptor",
              "細胞内受容体に結合する疎水性ステロイドホルモン",
              "結合胞內受體的疏水性類固醇激素"
            )
          },
          {
            left: L("Acetylcholine", "アセチルコリン", "乙醯膽鹼"),
            right: L(
              "Localised neurotransmitter opening ligand-gated Na⁺ channels",
              "リガンド依存性 Na⁺ チャネルを開く局所的神経伝達物質",
              "打開配體門控 Na⁺ 通道的局部神經遞質"
            )
          },
          {
            left: L("Epinephrine", "エピネフリン", "腎上腺素"),
            right: L(
              "Hydrophilic amine hormone activating a GPCR and cAMP cascade",
              "GPCR と cAMP カスケードを活性化する親水性アミンホルモン",
              "激活 GPCR 及 cAMP 級聯的親水性胺類激素"
            )
          }
        ],
        explanation: L(
          "Knowing each molecule's chemical class links directly to its solubility and receptor type: peptide (insulin -> RTK), steroid (oestradiol -> intracellular), amine hormone (epinephrine -> GPCR), and synaptic neurotransmitter (acetylcholine -> ligand-gated ion channel).",
          "各分子の化学的分類を理解すると溶解性と受容体の種類が直接結びつきます（ペプチド：インスリン→RTK、ステロイド：エストラジオール→細胞内受容体、アミンホルモン：エピネフリン→GPCR、神経伝達物質：アセチルコリン→イオンチャネル）。",
          "掌握每種分子的化學類別即可連繫其溶解度及受體類型：肽類（胰島素→RTK）、類固醇（雌二醇→胞內受體）、胺類激素（腎上腺素→GPCR）及突觸神經遞質（乙醯膽鹼→離子通道）。"
        )
      },
      {
        id: "c2-1-q04",
        type: "mcq",
        ahl: true,
        difficulty: 1,
        ref: "C2.1.5",
        paper: "1A",
        stem: L(
          "Which statement accurately contrasts synaptic neurotransmitter signalling with endocrine hormone signalling?",
          "シナプスにおける神経伝達物質による情報伝達と、内分泌ホルモンによる情報伝達を正しく対比している記述はどれか。",
          "下列哪項準確對比突觸神經遞質訊號傳遞與內分泌激素訊號傳遞？"
        ),
        options: [
          L(
            "Neurotransmitters act locally across a narrow synaptic cleft and are quickly broken down or reuptaken, whereas hormones travel in the blood for distant, longer-lasting effects.",
            "神経伝達物質は狭いシナプス間隙で局所的に働き速やかに分解または再取り込みされるが、ホルモンは血流で運ばれ遠くでより長く作用する。",
            "神經遞質跨越狹窄的突觸間隙局部作用並迅速被分解或重吸收，而激素經血液運送產生遠距離且較持久的效應。"
          ),
          L(
            "Neurotransmitters travel in blood plasma to distant organs, whereas hormones diffuse only across a 20 nm cleft.",
            "神経伝達物質は血漿で遠くの器官へ運ばれるが、ホルモンは 20 nm の間隙のみを拡散する。",
            "神經遞質隨血漿運送到遠處器官，而激素只擴散穿過 20 nm 的間隙。"
          ),
          L(
            "Hormones always produce faster cellular responses than neurotransmitters because blood circulates rapidly.",
            "血液が速く循環するため、ホルモンは常に神経伝達物質より速い応答を起こす。",
            "由於血液循環快速，激素總是比神經遞質產生更快的細胞反應。"
          ),
          L(
            "Neurotransmitters bind only to intracellular receptors in the nucleus, whereas hormones bind only to plasma-membrane channels.",
            "神経伝達物質は核内の細胞内受容体にのみ結合し、ホルモンは細胞膜チャネルにのみ結合する。",
            "神經遞質只結合細胞核內的胞內受體，而激素只結合質膜通道。"
          )
        ],
        answer: 0,
        explanation: L(
          "Neurotransmitters mediate rapid, localised signalling across a synaptic cleft and are rapidly cleared by enzymes or reuptake. Hormones circulate in blood to distant targets and exert longer-lasting control. B reverses the two; C reverses their relative speed; D swaps receptor types inaccurately.",
          "神経伝達物質はシナプス間隙での迅速かつ局所的な伝達を担い、酵素分解や再取り込みで素早く除去されます。ホルモンは血流で遠くの標的へ運ばれ、より長く作用します。Bは両者が逆、Cは速度が逆、Dは受容体の説明が誤りです。",
          "神經遞質在突觸間隙進行快速而局部的訊號傳遞，並迅速被酶分解或重吸收；激素隨血液到達遠距離靶細胞並產生較持久的調節。B 把兩者顛倒；C 顛倒速度比較；D 對受體類型的描述錯誤。"
        )
      },
      {
        id: "c2-1-q05",
        type: "multi",
        ahl: true,
        difficulty: 2,
        ref: "C2.1.6",
        paper: "1A",
        stem: L(
          "Select ALL statements that correctly describe intracellular receptors rather than transmembrane receptors.",
          "膜貫通受容体ではなく、細胞内受容体を正しく説明する記述をすべて選べ。",
          "選出所有正確描述胞內受體（而非跨膜受體）的陳述。"
        ),
        options: [
          L(
            "They are located in the cytoplasm or nucleus of the target cell.",
            "標的細胞の細胞質または核の内部に位置する。",
            "它們位於靶細胞的細胞質或細胞核內。"
          ),
          L(
            "Their ligands are hydrophobic molecules that diffuse across the phospholipid bilayer.",
            "リガンドはリン脂質二重層を拡散通過する疎水性分子である。",
            "其配體是可以擴散穿過磷脂雙層的疏水性分子。"
          ),
          L(
            "They act by opening Na⁺ pores directly in the plasma membrane.",
            "細胞膜に Na⁺ の孔を直接開くことで働く。",
            "它們直接在質膜打開 Na⁺ 孔道而發揮作用。"
          ),
          L(
            "The ligand–receptor complex binds DNA regulatory sequences to alter gene transcription.",
            "リガンド–受容体複合体が DNA 調節配列に結合して遺伝子転写を変化させる。",
            "配體–受體複合物結合 DNA 調控序列以改變基因轉錄。"
          ),
          L(
            "They bind hydrophilic peptide hormones such as insulin.",
            "インスリンのような親水性ペプチドホルモンに結合する。",
            "它們結合胰島素等親水性肽類激素。"
          )
        ],
        answer: [0, 1, 3],
        explanation: L(
          "Intracellular receptors sit in the cytoplasm or nucleus, bind hydrophobic ligands (such as steroids) that cross the bilayer, and regulate transcription as DNA-binding complexes. Opening Na⁺ pores (option C) and binding insulin (option E) are properties of transmembrane receptors.",
          "細胞内受容体は細胞質または核にあり、膜を通過する疎水性リガンド（ステロイドなど）に結合し、DNA結合複合体として転写を調節します。Na⁺ 孔の開口 (C) とインスリン結合 (E) は膜貫通受容体の性質です。",
          "胞內受體位於細胞質或細胞核內，結合能穿過雙層的疏水性配體（如類固醇），並作為結合 DNA 的複合物調控轉錄。打開 Na⁺ 孔道 (C) 及結合胰島素 (E) 皆屬跨膜受體的特徵。"
        )
      },
      {
        id: "c2-1-q06",
        type: "short",
        ahl: true,
        difficulty: 2,
        ref: "C2.1.8",
        paper: "2",
        commandTerm: "Explain",
        marks: 3,
        stem: L(
          "Explain how binding of the neurotransmitter acetylcholine to its transmembrane receptor changes the membrane potential of a postsynaptic cell.",
          "神経伝達物質アセチルコリンがその膜貫通受容体に結合すると、どのようにシナプス後細胞の膜電位が変化するか説明せよ。",
          "解釋神經遞質乙醯膽鹼與其跨膜受體結合後，如何改變突觸後細胞的膜電位。"
        ),
        markscheme: [
          L(
            "The acetylcholine receptor is a ligand-gated ion channel",
            "アセチルコリン受容体はリガンド依存性イオンチャネルである",
            "乙醯膽鹼受體是配體門控離子通道"
          ),
          L(
            "Binding of acetylcholine causes a conformational change that opens the channel pore",
            "アセチルコリンの結合により立体構造変化が起こり、チャネルの孔が開く",
            "乙醯膽鹼結合引發構象變化，打開通道孔道"
          ),
          L(
            "Na⁺ ions diffuse into the postsynaptic cell down their electrochemical gradient",
            "Na⁺ イオンが電気化学的勾配に従ってシナプス後細胞内へ流入する",
            "Na⁺ 離子順電化學梯度擴散進入突觸後細胞"
          ),
          L(
            "Influx of positive charge causes depolarisation of the postsynaptic membrane (accept excitatory postsynaptic potential)",
            "正電荷の流入によりシナプス後膜が脱分極する（興奮性シナプス後電位も可）",
            "正電荷流入導致突觸後膜去極化（接受興奮性突觸後電位）"
          )
        ],
        modelAnswer: L(
          "The acetylcholine receptor is a ligand-gated ion channel. When acetylcholine binds to it, the receptor undergoes a conformational change that opens its pore, allowing Na⁺ ions to diffuse rapidly into the postsynaptic cell. This influx of positive charge makes the inside of the membrane less negative, causing depolarisation.",
          "アセチルコリン受容体はリガンド依存性イオンチャネルです。アセチルコリンが結合すると立体構造が変化して孔が開き、Na⁺ イオンがシナプス後細胞内へ急速に流入します。この正電荷の流入により膜内側が正側へ傾き、脱分極が起こります。",
          "乙醯膽鹼受體是一種配體門控離子通道。當乙醯膽鹼結合時，受體發生構象變化使孔道打開，讓 Na⁺ 離子迅速擴散進入突觸後細胞。正電荷流入使膜內側負電位減弱，導致去極化。"
        )
      },
      {
        id: "c2-1-q07",
        type: "order",
        ahl: true,
        difficulty: 2,
        ref: "C2.1.9–10",
        paper: "1A",
        stem: L(
          "Put the steps of epinephrine signalling in a liver cell in the correct order from hormone binding to cellular response.",
          "肝細胞におけるエピネフリンのシグナル伝達を、ホルモン結合から細胞応答までの正しい順に並べよ。",
          "把腎上腺素在肝細胞中的訊號傳導步驟，由激素結合至細胞反應按正確順序排列。"
        ),
        items: [
          L(
            "Epinephrine binds to a transmembrane GPCR on the liver cell plasma membrane.",
            "エピネフリンが肝細胞膜上の GPCR に結合する。",
            "腎上腺素結合肝細胞質膜上的跨膜 GPCR。"
          ),
          L(
            "Conformational change in the GPCR activates an intracellular G protein.",
            "GPCR の立体構造変化により細胞内の G タンパク質が活性化される。",
            "GPCR 的構象變化激活胞內的 G 蛋白。"
          ),
          L(
            "The activated G protein activates adenylyl cyclase, converting ATP into cyclic AMP (cAMP).",
            "活性化した G タンパク質がアデニル酸シクラーゼを活性化し、ATP を環状AMP (cAMP) に変換する。",
            "活化的 G 蛋白激活腺苷酸環化酶，把 ATP 轉化為環腺苷酸 (cAMP)。"
          ),
          L(
            "cAMP initiates a phosphorylation cascade of intracellular enzymes.",
            "cAMP が細胞内酵素のリン酸化カスケードを開始する。",
            "cAMP 啟動胞內酶的磷酸化級聯。"
          ),
          L(
            "Glycogen is broken down into glucose for release into the blood.",
            "グリコーゲンがグルコースへ分解され、血中へ放出される。",
            "糖原分解為葡萄糖並釋放進入血液。"
          )
        ],
        explanation: L(
          "Epinephrine acts as the first messenger at the GPCR, activating a G protein and then adenylyl cyclase to make the second messenger cAMP, which triggers a phosphorylation cascade ending in glycogenolysis.",
          "エピネフリンは一次メッセンジャーとして GPCR に結合し、G タンパク質とアデニル酸シクラーゼを介して二次メッセンジャー cAMP を産生し、リン酸化カスケードを経てグリコーゲン分解を起こします。",
          "腎上腺素作為第一信使結合 GPCR，激活 G 蛋白和腺苷酸環化酶以產生第二信使 cAMP，從而觸發磷酸化級聯並導致糖原分解。"
        )
      },
      {
        id: "c2-1-q08",
        type: "mcq",
        ahl: true,
        difficulty: 2,
        ref: "C2.1.10",
        paper: "1A",
        stem: L(
          "In the mechanism of action of epinephrine on muscle cells, what is the direct role of cyclic AMP (cAMP)?",
          "筋細胞に対するエピネフリンの作用機構において、環状AMP (cAMP) の直接の役割はどれか。",
          "在腎上腺素作用於肌細胞的機制中，環腺苷酸 (cAMP) 的直接作用是甚麼？"
        ),
        options: [
          L(
            "It acts as an intracellular second messenger that activates protein kinases in a phosphorylation cascade.",
            "リン酸化カスケードにおいてプロテインキナーゼを活性化する細胞内二次メッセンジャーとして働く。",
            "作為胞內第二信使，在磷酸化級聯中激活蛋白激酶。"
          ),
          L(
            "It crosses the plasma membrane as a first messenger to bind epinephrine receptors on neighbouring cells.",
            "一次メッセンジャーとして細胞膜を通過し、隣り合う細胞のエピネフリン受容体に結合する。",
            "作為第一信使穿過質膜，結合相鄰細胞的腎上腺素受體。"
          ),
          L(
            "It directly hydrolyses glycosidic bonds in glycogen without any enzyme involvement.",
            "酵素の関与なしに、グリコーゲンのグリコシド結合を直接加水分解する。",
            "在沒有任何酶參與下，直接水解糖原中的糖苷鍵。"
          ),
          L(
            "It acts as a transcription factor inside the nucleus to inhibit insulin gene expression.",
            "核内で転写因子として働き、インスリン遺伝子の発現を抑制する。",
            "在細胞核內作為轉錄因子抑制胰島素基因表現。"
          )
        ],
        answer: 0,
        explanation: L(
          "cAMP is generated intracellularly from ATP by adenylyl cyclase and acts as a second messenger to activate protein kinases, driving the phosphorylation cascade that activates glycogen breakdown. B is false (epinephrine is the first messenger). C is false (enzymes break down glycogen). D confuses cAMP with steroid hormone–receptor complexes.",
          "cAMP はアデニル酸シクラーゼにより ATP から細胞内で作られる二次メッセンジャーであり、プロテインキナーゼを活性化してグリコーゲン分解に至るリン酸化カスケードを進めます。B（一次メッセンジャーはエピネフリン）、C（酵素が分解する）、D（核内転写因子はステロイド複合体）はいずれも誤りです。",
          "cAMP 是腺苷酸環化酶在細胞內由 ATP 合成的第二信使，用於激活蛋白激酶，推動導致糖原分解的磷酸化級聯。B 錯（腎上腺素才是第一信使）；C 錯（糖原由酶分解）；D 把 cAMP 與類固醇受體複合物混淆。"
        )
      },
      {
        id: "c2-1-q09",
        type: "short",
        ahl: true,
        difficulty: 2,
        ref: "C2.1.11",
        paper: "2",
        commandTerm: "Explain",
        marks: 4,
        stem: L(
          "Explain how insulin increases glucose uptake into skeletal muscle cells.",
          "インスリンが骨格筋細胞へのグルコース取り込みを増加させる仕組みを説明せよ。",
          "解釋胰島素如何增加葡萄糖進入骨骼肌細胞的攝取量。"
        ),
        markscheme: [
          L(
            "Insulin binds to a transmembrane receptor with tyrosine kinase activity on the plasma membrane",
            "インスリンが細胞膜上のチロシンキナーゼ活性をもつ膜貫通受容体に結合する",
            "胰島素結合質膜上具酪氨酸激酶活性的跨膜受體"
          ),
          L(
            "Binding triggers autophosphorylation of tyrosine residues on the receptor using ATP",
            "結合により ATP を用いた受容体のチロシン残基の自己リン酸化が起こる",
            "結合觸發受體利用 ATP 使自身的酪氨酸殘基自磷酸化"
          ),
          L(
            "This initiates an intracellular signalling cascade",
            "これが細胞内シグナル伝達カスケードを開始する",
            "這啟動胞內訊號轉導級聯"
          ),
          L(
            "Vesicles containing GLUT4 glucose transporters move to and fuse with the plasma membrane (exocytosis), increasing facilitated diffusion of glucose into the cell",
            "GLUT4 グルコース輸送体を含む小胞が細胞膜へ移動して融合（開口分泌）し、促進拡散による細胞内へのグルコース取り込みが増加する",
            "含有 GLUT4 葡萄糖轉運蛋白的囊泡移向質膜並融合（胞吐），提高葡萄糖經易化擴散進入細胞的速率"
          )
        ],
        modelAnswer: L(
          "Insulin binds to a transmembrane receptor tyrosine kinase on the muscle cell's plasma membrane. This activates the receptor's kinase activity, causing autophosphorylation of its intracellular tyrosine residues. The phosphorylated receptor triggers an intracellular signalling cascade that causes vesicles carrying GLUT4 glucose transporters to fuse with the plasma membrane, increasing facilitated diffusion of glucose into the cell.",
          "インスリンは筋細胞膜上の受容体チロシンキナーゼに結合します。これによりキナーゼ活性がオンになり、細胞内ドメインのチロシン残基が自己リン酸化されます。それが細胞内シグナル伝達カスケードを引き起こし、GLUT4 グルコース輸送体を含む小胞が細胞膜に融合することで、促進拡散による細胞内へのグルコース取り込みが増えます。",
          "胰島素結合肌細胞質膜上的受體酪氨酸激酶，激活激酶活性並使胞內酪氨酸殘基自磷酸化。磷酸化的受體觸發胞內訊號級聯，促使帶有 GLUT4 葡萄糖轉運蛋白的囊泡與質膜融合，增加葡萄糖經易化擴散進入細胞的速率。"
        )
      },
      {
        id: "c2-1-q10",
        type: "match",
        ahl: true,
        difficulty: 2,
        ref: "C2.1.13",
        paper: "1A",
        stem: L(
          "Match each steroid hormone target-cell action to the correct hormone and physiological effect.",
          "各ステロイドホルモンの標的細胞への作用を、対応するホルモンおよび生理的効果と結びつけよ。",
          "把每項類固醇激素對靶細胞的作用與正確的激素及生理效應配對。"
        ),
        pairs: [
          {
            left: L("Oestradiol on endometrial cells", "子宮内膜細胞に対するエストラジオール", "雌二醇對子宮內膜細胞"),
            right: L(
              "Stimulates mitosis and proliferation (thickening) of the uterine lining",
              "有糸分裂と子宮内膜の増殖（肥厚）を促す",
              "刺激有絲分裂及子宮內膜增生（增厚）"
            )
          },
          {
            left: L("Sustained high oestradiol on pituitary", "下垂体に対する持続的な高濃度エストラジオール", "持續高濃度雌二醇對腦垂體"),
            right: L(
              "Triggers positive feedback causing the pre-ovulatory LH surge",
              "正のフィードバックを引き起こし排卵前の LH サージを誘発する",
              "引發正反饋，導致排卵前 LH 峰"
            )
          },
          {
            left: L("Progesterone on endometrial cells", "子宮内膜細胞に対するプロゲステロン", "孕酮對子宮內膜細胞"),
            right: L(
              "Maintains the thickened endometrium and stimulates secretions for implantation",
              "肥厚した子宮内膜を維持し着床に向けた分泌を促す",
              "維持增厚的子宮內膜並促進分泌以備着床"
            )
          },
          {
            left: L("Progesterone on uterine smooth muscle", "子宮平滑筋に対するプロゲステロン", "孕酮對子宮平滑肌"),
            right: L(
              "Inhibits uterine contractions during pregnancy",
              "妊娠中の子宮収縮を抑制する",
              "在懷孕期間抑制子宮收縮"
            )
          }
        ],
        explanation: L(
          "Oestradiol builds up the endometrium and, at peak concentration, drives the LH surge via positive feedback. Progesterone maintains the prepared endometrium, suppresses uterine contractions and inhibits FSH/LH via negative feedback.",
          "エストラジオールは子宮内膜を増殖させ、高濃度では正のフィードバックにより LH サージを起こします。プロゲステロンは整った子宮内膜を維持し、子宮収縮を抑え、負のフィードバックで FSH・LH を抑制します。",
          "雌二醇促進子宮內膜增厚並在高峰濃度時藉正反饋觸發 LH 峰；孕酮維持已準備好的子宮內膜、抑制子宮收縮，並藉負反饋抑制 FSH 及 LH。"
        )
      },
      {
        id: "c2-1-q11",
        type: "short",
        ahl: true,
        difficulty: 2,
        ref: "C2.1.2",
        paper: "1B",
        commandTerm: "Deduce",
        marks: 4,
        data: L(quorumSvg("en"), quorumSvg("ja"), quorumSvg("zh")),
        stem: L(
          "The graph shows bioluminescence against bacterial cell density for <em>Vibrio fischeri</em> grown in fresh medium (Culture X) and in medium supplemented with autoinducer extracted from a dense culture (Culture Y) (illustrative data). (a) State the threshold cell density at which bioluminescence begins to rise steeply in Culture X. (b) Calculate the difference in bioluminescence between Culture Y and Culture X at 1.0 × 10<sup>8</sup> cells cm<sup>−3</sup>. (c) Explain why Culture Y emits strong light at 1.0 × 10<sup>8</sup> cells cm<sup>−3</sup> whereas Culture X emits almost none. (d) Suggest why switching off bioluminescence at low density is advantageous in open seawater.",
          "グラフは、新鮮培地で培養した <em>Vibrio fischeri</em>（培養X）と、高密度培養から抽出したオートインデューサーを添加した培地（培養Y）における細胞密度と生物発光の測定結果（説明用データ）である。(a) 培養Xで生物発光が急上昇し始める閾値細胞密度を答えよ。(b) 細胞密度 1.0 × 10<sup>8</sup> cells cm<sup>−3</sup> における培養Yと培養Xの発光量の差を計算せよ。(c) 1.0 × 10<sup>8</sup> cells cm<sup>−3</sup> において培養Yが強く発光するのに対し、培養Xがほとんど発光しない理由を説明せよ。(d) 外洋の低密度状態で生物発光をオフにすることが有利である理由を示唆せよ。",
          "下圖顯示費氏弧菌 (<em>Vibrio fischeri</em>) 在新鮮培養基（培養物 X）及加入了從高密度培養物提取的自誘導物的培養基（培養物 Y）中，生物發光隨細胞密度變化的情況（示意數據）。(a) 寫出培養物 X 中生物發光開始急升的閾值細胞密度。(b) 計算在 1.0 × 10<sup>8</sup> cells cm<sup>−3</sup> 時培養物 Y 與培養物 X 的生物發光差值。(c) 解釋為何在 1.0 × 10<sup>8</sup> cells cm<sup>−3</sup> 時培養物 Y 發出強光而培養物 X 幾乎不發光。(d) 提出在開闊海水中低密度時關閉生物發光的優勢。"
        ),
        markscheme: [
          L(
            "(a) 2.0 × 10⁸ cells cm⁻³ (accept 2 × 10⁸ cells cm⁻³)",
            "(a) 2.0 × 10⁸ cells cm⁻³（2 × 10⁸ cells cm⁻³ 可）",
            "(a) 2.0 × 10⁸ cells cm⁻³（接受 2 × 10⁸ cells cm⁻³）"
          ),
          L(
            "(b) 45 − 2 = 43 arbitrary units (a.u.)",
            "(b) 45 − 2 = 43 任意単位 (a.u.)",
            "(b) 45 − 2 = 43 任意單位 (a.u.)"
          ),
          L(
            "(c) In Culture X at 1.0 × 10⁸ cells cm⁻³, autoinducer produced by the few cells is too dilute (below threshold) to trigger receptors; in Culture Y, added autoinducer exceeds the threshold concentration, binds bacterial receptors and activates bioluminescence genes",
            "(c) 1.0 × 10⁸ cells cm⁻³ の培養Xでは細菌数が少なくオートインデューサーが希薄（閾値未満）なため受容体が活性化されない。培養Yでは添加されたオートインデューサーが閾値を超えて受容体に結合し、発光遺伝子を活性化する",
            "(c) 在 1.0 × 10⁸ cells cm⁻³ 時，培養物 X 因細菌少而自誘導物過稀（低於閾值），未能激活受體；培養物 Y 中外加的自誘導物已超過閾值濃度，結合細菌受體並激活發光基因"
          ),
          L(
            "(d) Conserves ATP / metabolic energy when isolated in open seawater where faint light gives no benefit",
            "(d) わずかな光が役に立たない外洋での単独生活時に ATP や代謝エネルギーを節約できる",
            "(d) 在微弱光線沒有益處的開闊海水中，可節省 ATP／代謝能量"
          )
        ],
        modelAnswer: L(
          "(a) 2.0 × 10⁸ cells cm⁻³. (b) 45 − 2 = 43 a.u. (c) At 1.0 × 10⁸ cells cm⁻³, Culture X has not yet accumulated enough autoinducer to exceed the threshold, so bioluminescence genes stay off. Culture Y already contains exogenous autoinducer above threshold, which binds receptors and activates bioluminescence transcription even at low cell density. (d) Producing light requires ATP; keeping it switched off at low density avoids wasting energy when single cells cannot produce effective illumination.",
          "(a) 2.0 × 10⁸ cells cm⁻³。(b) 45 − 2 = 43 a.u.。(c) 1.0 × 10⁸ cells cm⁻³ の時点では培養Xは閾値を超えるだけのオートインデューサーをまだ蓄積していないため発光遺伝子がオフのままです。一方、培養Yにはすでに閾値以上のオートインデューサーが含まれているため、低密度でも受容体に結合して発光遺伝子の転写を活性化します。(d) 発光には ATP が必要なため、単独では効果がない低密度時にオフにすることでエネルギーの浪費を防げます。",
          "(a) 2.0 × 10⁸ cells cm⁻³。(b) 45 − 2 = 43 任意單位。(c) 在 1.0 × 10⁸ cells cm⁻³ 時，培養物 X 尚未累積足夠自誘導物超越閾值，發光基因保持關閉；培養物 Y 已含有高於閾值的外加自誘導物，故在低密度下仍能結合受體並激活發光基因轉錄。(d) 發光需要消耗 ATP，低密度時關閉發光可避免在單細胞無法有效照明時浪費能量。"
        )
      },
      {
        id: "c2-1-q12",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "C2.1.11",
        paper: "1B",
        commandTerm: "Explain",
        marks: 4,
        data: L(
          `<table><tr><th>Treatment of skeletal muscle cells</th><th>Phosphorylated insulin receptor (a.u.)</th><th>Plasma-membrane GLUT4 (a.u.)</th><th>Glucose uptake rate (mmol min<sup>−1</sup> kg<sup>−1</sup>)</th></tr><tr><td>1. Control (no insulin)</td><td>5</td><td>8</td><td>1.2</td></tr><tr><td>2. Insulin added</td><td>92</td><td>84</td><td>7.8</td></tr><tr><td>3. Insulin + tyrosine kinase inhibitor</td><td>7</td><td>10</td><td>1.4</td></tr><tr><td>4. Insulin + vesicle-fusion inhibitor</td><td>90</td><td>11</td><td>1.6</td></tr></table>`,
          `<table><tr><th>骨格筋細胞への処理</th><th>リン酸化インスリン受容体 (a.u.)</th><th>細胞膜の GLUT4 (a.u.)</th><th>グルコース取り込み速度 (mmol min<sup>−1</sup> kg<sup>−1</sup>)</th></tr><tr><td>1. 対照（インスリンなし）</td><td>5</td><td>8</td><td>1.2</td></tr><tr><td>2. インスリン添加</td><td>92</td><td>84</td><td>7.8</td></tr><tr><td>3. インスリン + チロシンキナーゼ阻害剤</td><td>7</td><td>10</td><td>1.4</td></tr><tr><td>4. インスリン + 小胞融合阻害剤</td><td>90</td><td>11</td><td>1.6</td></tr></table>`,
          `<table><tr><th>骨骼肌細胞處理</th><th>磷酸化胰島素受體 (a.u.)</th><th>質膜 GLUT4 含量 (a.u.)</th><th>葡萄糖攝取速率 (mmol min<sup>−1</sup> kg<sup>−1</sup>)</th></tr><tr><td>1. 對照組（無胰島素）</td><td>5</td><td>8</td><td>1.2</td></tr><tr><td>2. 加入胰島素</td><td>92</td><td>84</td><td>7.8</td></tr><tr><td>3. 胰島素 + 酪氨酸激酶抑制劑</td><td>7</td><td>10</td><td>1.4</td></tr><tr><td>4. 胰島素 + 囊泡融合抑制劑</td><td>90</td><td>11</td><td>1.6</td></tr></table>`
        ),
        stem: L(
          "An experiment investigated how two inhibitors affect insulin signalling in skeletal muscle cells (illustrative data). (a) Calculate the percentage increase in glucose uptake rate when insulin is added (Treatment 2 vs Treatment 1). (b) Using the data, explain the effect of the tyrosine kinase inhibitor (Treatment 3). (c) Deduce which stage of the insulin signalling pathway is blocked in Treatment 4 and explain why glucose uptake stays low.",
          "骨格筋細胞におけるインスリンのシグナル伝達に対する2種類の阻害剤の影響を調べた実験結果（説明用データ）が表に示されている。(a) インスリン添加によるグルコース取り込み速度の増加率（％）（処理2対処理1）を計算せよ。(b) データを用いて、チロシンキナーゼ阻害剤（処理3）の効果を説明せよ。(c) 処理4で阻害されているインスリンシグナル伝達経路の段階を推論し、グルコース取り込みが低いままになる理由を説明せよ。",
          "一項實驗研究兩種抑制劑對骨骼肌細胞胰島素訊號傳導的影響（示意數據）。(a) 計算加入胰島素後葡萄糖攝取速率的增加百分率（處理 2 相對處理 1）。(b) 利用數據解釋酪氨酸激酶抑制劑（處理 3）的效果。(c) 推斷處理 4 阻斷了胰島素訊號途徑的哪個階段，並解釋為何葡萄糖攝取率維持偏低。"
        ),
        markscheme: [
          L(
            "(a) (7.8 − 1.2) ÷ 1.2 × 100 = 550%",
            "(a) (7.8 − 1.2) ÷ 1.2 × 100 = 550%",
            "(a) (7.8 − 1.2) ÷ 1.2 × 100 = 550%"
          ),
          L(
            "(b) Tyrosine kinase inhibitor prevents receptor autophosphorylation (stays low at 7 vs 92 a.u.), so the intracellular cascade cannot start, membrane GLUT4 stays low (10 vs 84 a.u.) and glucose uptake remains near control (1.4 vs 1.2 mmol min⁻¹ kg⁻¹)",
            "(b) チロシンキナーゼ阻害剤により受容体の自己リン酸化が阻止される（92 に対し 7 a.u.）。そのため細胞内カスケードが始まらず、膜の GLUT4 も増えず（84 に対し 10 a.u.）、グルコース取り込みは対照付近（1.4 vs 1.2）にとどまる",
            "(b) 酪氨酸激酶抑制劑阻止受體自磷酸化（維持在 7 對 92 a.u.），使胞內級聯無法啟動，質膜 GLUT4 維持偏低（10 對 84 a.u.），葡萄糖攝取速率接近對照組（1.4 對 1.2 mmol min⁻¹ kg⁻¹）"
          ),
          L(
            "(c) Receptor autophosphorylation still occurs normally (90 a.u.), so the block is downstream at exocytosis / fusion of GLUT4 vesicles with the plasma membrane",
            "(c) 受容体の自己リン酸化は正常に起こっている（90 a.u.）ため、阻害されているのは下流の GLUT4 小胞の細胞膜への移動・融合（開口分泌）の段階である",
            "(c) 受體自磷酸化仍正常發生（90 a.u.），所以受阻的是下游 GLUT4 囊泡與質膜融合（胞吐）的階段"
          ),
          L(
            "(c) Without GLUT4 inserted into the plasma membrane (stays at 11 a.u.), facilitated diffusion of glucose into the cell cannot increase (1.6 mmol min⁻¹ kg⁻¹)",
            "(c) GLUT4 が細胞膜に挿入されない（11 a.u. のまま）ため、促進拡散によるグルコース取り込みが増加しない（1.6 mmol min⁻¹ kg⁻¹）",
            "(c) 沒有 GLUT4 插入質膜（維持在 11 a.u.），葡萄糖經易化擴散進入細胞的速率便無法提升（1.6 mmol min⁻¹ kg⁻¹）"
          )
        ],
        modelAnswer: L(
          "(a) (7.8 − 1.2) ÷ 1.2 × 100 = 550%. (b) The tyrosine kinase inhibitor blocks autophosphorylation of the insulin receptor (7 vs 92 a.u.), preventing the downstream signalling cascade so GLUT4 remains inside the cell (10 a.u.) and glucose uptake stays at 1.4 mmol min⁻¹ kg⁻¹. (c) In Treatment 4, autophosphorylation still occurs (90 a.u.), showing the receptor and kinase are active, but fusion of GLUT4-containing vesicles with the plasma membrane is blocked. Membrane GLUT4 stays at 11 a.u., limiting facilitated diffusion of glucose to 1.6 mmol min⁻¹ kg⁻¹.",
          "(a) (7.8 − 1.2) ÷ 1.2 × 100 = 550%。(b) チロシンキナーゼ阻害剤はインスリン受容体の自己リン酸化を阻害する（7 対 92 a.u.）ため下流のカスケードが働かず、GLUT4 が細胞膜へ移らず（10 a.u.）、取り込み速度は 1.4 mmol min⁻¹ kg⁻¹ にとどまります。(c) 処理4では自己リン酸化は起きており（90 a.u.）受容体は活性化していますが、GLUT4 小胞と細胞膜の融合が阻害されています。そのため膜の GLUT4 が 11 a.u. にとどまり、促進拡散によるグルコース取り込みが 1.6 mmol min⁻¹ kg⁻¹ に抑えられます。",
          "(a) (7.8 − 1.2) ÷ 1.2 × 100 = 550%。(b) 酪氨酸激酶抑制劑阻斷了胰島素受體的自磷酸化（7 對 92 a.u.），使下游級聯無法啟動，GLUT4 留在細胞內（10 a.u.），葡萄糖攝取速率停留在 1.4 mmol min⁻¹ kg⁻¹。(c) 處理 4 中自磷酸化仍然發生（90 a.u.），證明受體激酶活性正常，但含有 GLUT4 的囊泡與質膜融合受阻，質膜 GLUT4 維持在 11 a.u.，限制葡萄糖經易化擴散進入細胞（1.6 mmol min⁻¹ kg⁻¹）。"
        )
      },
      {
        id: "c2-1-q13",
        type: "mcq",
        ahl: true,
        difficulty: 3,
        ref: "C2.1.7",
        paper: "1A",
        data: L(pathwaySvg("en"), pathwaySvg("ja"), pathwaySvg("zh")),
        stem: L(
          "The diagram shows two chemical signalling pathways (P and Q) in an animal cell. If a drug selectively blocks RNA polymerase inside this cell, what is the most accurate prediction?",
          "図は動物細胞における2つの化学的シグナル伝達経路（P と Q）を示している。細胞内の RNA ポリメラーゼを選択的に阻害する薬物を加えた場合、最も正確な予測はどれか。",
          "圖示動物細胞內的兩種化學訊號傳導途徑（P 與 Q）。若一種藥物選擇性阻斷此細胞內的 RNA 聚合酶，哪項預測最準確？"
        ),
        options: [
          L(
            "Pathway Q's response will be prevented because it requires transcription of new mRNA, whereas Pathway P's immediate enzyme activation can still occur.",
            "経路Qは新しい mRNA の転写を必要とするため応答が阻止されるが、経路Pの迅速な酵素活性化はなお起こりうる。",
            "途徑 Q 需要轉錄新的 mRNA，故其反應會被阻斷；途徑 P 的迅速酶活化則仍可發生。"
          ),
          L(
            "Pathway P's response will be prevented because second messenger M must enter the nucleus to activate RNA polymerase.",
            "二次メッセンジャー M が核に入って RNA ポリメラーゼを活性化する必要があるため、経路Pの応答が阻止される。",
            "途徑 P 會被阻斷，因為第二信使 M 必須進入細胞核激活 RNA 聚合酶。"
          ),
          L(
            "Neither pathway will operate because RNA polymerase is required for ligand binding at the plasma membrane.",
            "細胞膜でのリガンド結合に RNA ポリメラーゼが必要なため、どちらの経路も機能しなくなる。",
            "兩條途徑都會失效，因為質膜上的配體結合需要 RNA 聚合酶。"
          ),
          L(
            "Pathway Q will occur faster than Pathway P because ligand L₂ enters the cell directly without activating any enzyme.",
            "リガンド L₂ は酵素を活性化せず直接細胞内に入るため、経路Qは経路Pより速く起こる。",
            "由於配體 L₂ 不經激活酶便直接進入細胞，途徑 Q 會比途徑 P 更快發生。"
          )
        ],
        answer: 0,
        explanation: L(
          "Pathway P represents a hydrophilic ligand acting via a transmembrane receptor and second messenger (e.g. epinephrine -> GPCR -> cAMP) to activate pre-existing cytoplasmic enzymes without requiring new transcription. Pathway Q represents a hydrophobic steroid ligand binding an intracellular receptor to regulate DNA transcription via RNA polymerase. Therefore blocking RNA polymerase stops Pathway Q directly. B, C and D are factually wrong (Pathway Q is slower because transcription and translation take time).",
          "経路Pは親水性リガンドが膜貫通受容体と二次メッセンジャー（例：エピネフリン→GPCR→cAMP）を介して既存の酵素を活性化する経路であり、新たな転写を必要としません。経路Qは疎水性ステロイドが細胞内受容体に結合して RNA ポリメラーゼによる転写を調節する経路です。したがって RNA ポリメラーゼ阻害は経路Qを止めます。B、Cは誤りで、Dも転写・翻訳に時間がかかるため経路Qのほうが遅く、誤りです。",
          "途徑 P 代表親水性配體經跨膜受體與第二信使（如腎上腺素→GPCR→cAMP）直接激活胞內既有酶，不需新轉錄；途徑 Q 代表疏水性類固醇結合胞內受體並藉 RNA 聚合酶調控轉錄。因此阻斷 RNA 聚合酶會直接阻止途徑 Q。B、C 均錯；D 錯，因轉錄和轉譯需時，途徑 Q 較慢。"
        )
      },
      {
        id: "c2-1-q14",
        type: "multi",
        ahl: true,
        difficulty: 3,
        ref: "C2.1.12–13",
        paper: "1A",
        stem: L(
          "Select ALL accurate comparisons between transmembrane GPCR/tyrosine-kinase pathways and intracellular steroid receptor pathways.",
          "膜貫通型 GPCR／チロシンキナーゼ経路と細胞内ステロイド受容体経路の比較として正しいものをすべて選べ。",
          "選出所有準確比較跨膜 GPCR／酪氨酸激酶途徑與胞內類固醇受體途徑的陳述。"
        ),
        options: [
          L(
            "Transmembrane pathways rely on second messengers or phosphorylation cascades to amplify the signal in the cytoplasm, whereas steroid receptors directly bind DNA regulatory sequences.",
            "膜貫通経路は細胞質で二次メッセンジャーやリン酸化カスケードによりシグナルを増幅するのに対し、ステロイド受容体は DNA 調節配列に直接結合する。",
            "跨膜途徑依賴第二信使或磷酸化級聯在胞質放大訊號，而類固醇受體直接結合 DNA 調控序列。"
          ),
          L(
            "Steroid hormones like oestradiol and progesterone cross the plasma membrane without needing protein channels.",
            "エストラジオールやプロゲステロンなどのステロイドホルモンはタンパク質チャネルを使わずに細胞膜を通過する。",
            "雌二醇與孕酮等類固醇激素不需蛋白質通道即可穿過質膜。"
          ),
          L(
            "Transmembrane pathways generally produce slower responses than steroid transcription changes because cascades have many steps.",
            "カスケードに多くの段階があるため、膜貫通経路は一般にステロイドによる転写変化より応答が遅い。",
            "由於級聯步驟繁多，跨膜途徑通常比類固醇引起的轉錄變化更慢。"
          ),
          L(
            "Both receptor types undergo a conformational change upon binding their complementary ligand.",
            "どちらの受容体も相補的なリガンドが結合すると立体構造が変化する。",
            "兩類受體在結合互補配體後都會發生構象變化。"
          ),
          L(
            "Insulin and epinephrine cross into the nucleus together with their receptors to trigger glycogen synthesis.",
            "インスリンとエピネフリンは受容体とともに核へ入り、グリコーゲン合成を引き起こす。",
            "胰島素與腎上腺素會連同其受體進入細胞核以觸發糖原合成。"
          )
        ],
        answer: [0, 1, 3],
        explanation: L(
          "Statements A, B and D are accurate: transmembrane pathways use cytoplasmic relays/amplification while steroids cross the bilayer directly and regulate DNA transcription, and both receptor classes work via ligand-induced conformational change. C is false because modifying existing enzymes via cascades is much faster than transcribing and translating new proteins. E is false because insulin and epinephrine are hydrophilic and bind plasma-membrane receptors.",
          "A、B、D が正しい記述です。膜貫通経路は細胞質リレーと増幅を使い、ステロイドは二重層を直接通過して DNA 転写を調節し、どちらもリガンド結合に伴う立体構造変化で働きます。Cは既存の酵素を修飾するカスケードのほうが新たな転写・翻訳よりずっと速いため誤り。Eはインスリンとエピネフリンが親水性で細胞膜受容体に結合するため誤りです。",
          "A、B 和 D 正確：跨膜途徑利用胞質接力及放大，類固醇直接穿過雙層並調控 DNA 轉錄，而兩者皆透過配體誘導的構象變化運作。C 錯，因修飾現有酶的級聯比轉錄和轉譯新蛋白質快得多；E 錯，胰島素與腎上腺素屬親水性，結合質膜受體。"
        )
      },
      {
        id: "c2-1-q15",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "C2.1.10",
        paper: "2",
        commandTerm: "Predict",
        marks: 4,
        stem: L(
          "A mutation makes the epinephrine GPCR in liver cells remain permanently active even when no epinephrine is bound. Predict and explain the effect on cAMP concentration, enzyme phosphorylation, glycogen stores and blood glucose concentration.",
          "ある突然変異により、肝細胞のエピネフリン GPCR がエピネフリン未結合の状態でも常に活性化したままになった。cAMP 濃度、酵素のリン酸化、グリコーゲン貯蔵量、血糖値への影響を予測し説明せよ。",
          "一項突變使肝細胞上的腎上腺素 GPCR 即使在沒有腎上腺素結合時仍保持持續活化。預測並解釋此情況對 cAMP 濃度、酶磷酸化、糖原儲備及血糖濃度的影響。"
        ),
        markscheme: [
          L(
            "The permanently active GPCR continuously activates G proteins and adenylyl cyclase",
            "常に活性化した GPCR が G タンパク質とアデニル酸シクラーゼを持続的に活性化する",
            "持續活化的 GPCR 不斷激活 G 蛋白及腺苷酸環化酶"
          ),
          L(
            "cAMP concentration remains elevated (ATP continuously converted to cAMP)",
            "cAMP 濃度が高いまま維持される（ATP が継続的に cAMP へ変換される）",
            "cAMP 濃度維持偏高（ATP 持續轉化為 cAMP）"
          ),
          L(
            "The phosphorylation cascade remains continuously active, stimulating excessive breakdown of glycogen into glucose",
            "リン酸化カスケードが連続して働き、グリコーゲンからグルコースへの分解が過剰に進む",
            "磷酸化級聯持續活躍，過度促進糖原分解為葡萄糖"
          ),
          L(
            "Liver glycogen stores become depleted and blood glucose concentration rises abnormally high (unless cleared by insulin)",
            "肝臓のグリコーゲン貯蔵が枯渇し、血糖値が異常に上昇する（インスリンで処理されない限り）",
            "肝臟糖原儲備耗盡，血糖濃度異常升高（除非被胰島素清除）"
          )
        ],
        modelAnswer: L(
          "Because the mutated GPCR is permanently active without ligand binding, it continuously activates G proteins and adenylyl cyclase, keeping intracellular cAMP levels high. High cAMP keeps the protein phosphorylation cascade active, causing continuous glycogen breakdown into glucose. As a result, liver glycogen stores become depleted and excess glucose is released into the blood, raising blood glucose concentration.",
          "変異した GPCR はリガンドなしでも常に活性化しているため、Gタンパク質とアデニル酸シクラーゼを持続的に活性化し、細胞内 cAMP 濃度が高止まりします。その結果、リン酸化カスケードが止まらずグリコーゲンが絶えずグルコースに分解され、肝臓のグリコーゲン貯蔵が減少して過剰なグルコースが血中へ放出され、血糖値が上昇します。",
          "由於突變的 GPCR 在沒有配體結合下仍持續活化，它不斷激活 G 蛋白和腺苷酸環化酶，使胞內 cAMP 濃度維持偏高。高濃度 cAMP 令蛋白質磷酸化級聯持續進行，不斷把糖原分解為葡萄糖，導致肝臟糖原儲備耗竭，過量葡萄糖釋放進入血液使血糖升高。"
        )
      },
      {
        id: "c2-1-q16",
        type: "short",
        ahl: true,
        difficulty: 3,
        ref: "C2.1.14",
        paper: "2",
        commandTerm: "Distinguish",
        marks: 4,
        stem: L(
          "Distinguish between negative feedback and positive feedback in the regulation of cell signalling pathways, giving one named biological example of each.",
          "細胞シグナル伝達経路の調節における負のフィードバックと正のフィードバックを区別し、それぞれについて具体的な生物学的例を1つ挙げよ。",
          "區分細胞訊號傳導途徑調控中的負反饋與正反饋，並各舉一個具體的生物學例子。"
        ),
        markscheme: [
          L(
            "Negative feedback: the cellular/physiological response inhibits an earlier step in the pathway, restoring a variable towards a set point (maintains homeostasis)",
            "負のフィードバック：応答が経路の前の段階を抑制し、変数を基準値へ戻す（恒常性を維持する）",
            "負反饋：細胞／生理反應抑制途徑中較早的步驟，使變量回復設定點（維持體內平衡）"
          ),
          L(
            "Valid example of negative feedback: e.g. high blood glucose triggers insulin/GLUT4 uptake to lower blood glucose back to normal, or progesterone inhibiting FSH/LH secretion",
            "負のフィードバックの有効な例：高血糖がインスリン・GLUT4 取り込みを促して血糖値を正常に戻す、またはプロゲステロンによる FSH・LH 分泌抑制など",
            "負反饋的有效例子：例如高血糖觸發胰島素／GLUT4 攝取使血糖回落至正常水平，或孕酮抑制 FSH／LH 分泌"
          ),
          L(
            "Positive feedback: the response reinforces/amplifies the original signal, driving a process rapidly to completion rather than back to a set point",
            "正のフィードバック：応答が元のシグナルを強化・増幅し、基準値へ戻すのではなく過程を完了へと急速に進める",
            "正反饋：反應加強／放大原初訊號，推動過程迅速趨向完成而非回到設定點"
          ),
          L(
            "Valid example of positive feedback: e.g. oxytocin amplifying uterine contractions during childbirth, high oestradiol triggering the LH surge, or bacterial quorum sensing autoinducer amplification",
            "正のフィードバックの有効な例：出産時にオキシトシンが子宮収縮を増幅する、高エストラジオールによる LH サージ、または細菌クオラムセンシングでのオートインデューサー増幅など",
            "正反饋的有效例子：例如分娩時催產素放大子宮收縮、高濃度雌二醇觸發 LH 峰，或細菌群體感應中自誘導物的放大"
          )
        ],
        modelAnswer: L(
          "In negative feedback, the response feeds back to inhibit an earlier step, restoring a variable to its set point to maintain homeostasis; for example, rising blood glucose triggers insulin release and GLUT4-mediated glucose uptake until glucose returns to normal, slowing further insulin release. In positive feedback, the response amplifies the initial signal to drive a process rapidly to an endpoint; for example, during childbirth oxytocin causes uterine contractions that increase cervical stretching, triggering even more oxytocin release until delivery is complete.",
          "負のフィードバックでは、応答が上流を抑制して変数を基準値に戻し恒常性を保ちます。例えば、血糖値上昇がインスリン分泌と GLUT4 による取り込みを促し、血糖値が正常に戻るとインスリン分泌が抑えられます。正のフィードバックでは、応答が最初のシグナルを増幅し出来事を急速に完了へ導きます。例えば、出産時にオキシトシンが子宮収縮を起こすと頸管がさらに伸び、出産が完了するまでより多くのオキシトシンが放出されます。",
          "在負反饋中，反應反過來抑制較早步驟，把變量帶回設定點以維持體內平衡；例如血糖升高觸發胰島素分泌及由 GLUT4 介導的葡萄糖攝取，直至血糖回復正常，從而減慢胰島素釋放。在正反饋中，反應會放大原初訊號並推動過程迅速完成；例如分娩時催產素引起子宮收縮並加劇子宮頸牽拉，促使更多催產素釋放，直至嬰兒出生為止。"
        )
      }
    ]
  });
})();
