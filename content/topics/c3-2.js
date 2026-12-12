/* C3.2 Defence against disease — SL & HL (no AHL content in the guide). Original explanations; see docs/syllabus-c.md for guide statements. */
(function () {
  const L = (en, ja, zh) => ({ en, ja, zh });

  function antibodySvg(lang) {
    const T = {
      yAxis: {
        en: "Antibody concentration (arbitrary units)",
        ja: "抗体濃度 (任意単位)",
        zh: "抗體濃度 (任意單位)"
      },
      xAxis: {
        en: "Time (days)",
        ja: "時間 (日)",
        zh: "時間 (日)"
      },
      exp1: {
        en: "1st exposure: X",
        ja: "初回曝露: X",
        zh: "首次接觸: X"
      },
      exp2: {
        en: "2nd X + 1st Y",
        ja: "2回目 X + 初回 Y",
        zh: "第2次 X + 首次 Y"
      },
      antiX: {
        en: "Anti-X antibody",
        ja: "抗 X 抗体",
        zh: "抗 X 抗體"
      },
      antiY: {
        en: "Anti-Y antibody",
        ja: "抗 Y 抗体",
        zh: "抗 Y 抗體"
      },
      aria: {
        en: "Graph of blood antibody concentration over 56 days showing primary and secondary responses to antigen X and primary response to antigen Y",
        ja: "56日間の血中抗体濃度の変化を示すグラフ。抗原Xへの一次・二次応答と抗原Yへの一次応答を比較。",
        zh: "顯示56日內血液抗體濃度變化的圖表，比較對抗原X的初次及再次反應，以及對抗原Y的初次反應。"
      }
    };
    const l = (k) => T[k][lang] || T[k].en;
    return `<figure><svg viewBox="0 0 470 230" role="img" aria-label="${l("aria")}" style="width:100%;max-width:540px;color:var(--ink,#0f2029)" font-family="sans-serif" font-size="11">` +
      `<g stroke="var(--line,#d0d7de)" stroke-width="1">` +
      `<line x1="56" y1="144" x2="448" y2="144"/><line x1="56" y1="116" x2="448" y2="116"/>` +
      `<line x1="56" y1="88" x2="448" y2="88"/><line x1="56" y1="60" x2="448" y2="60"/>` +
      `<line x1="56" y1="32" x2="448" y2="32"/></g>` +
      `<g stroke="var(--line-strong,#5a6570)" stroke-width="1.5" fill="none">` +
      `<line x1="56" y1="24" x2="56" y2="172"/><line x1="56" y1="172" x2="452" y2="172"/></g>` +
      `<g fill="currentColor" text-anchor="end" font-size="10">` +
      `<text x="50" y="176">0</text><text x="50" y="148">20</text><text x="50" y="120">40</text>` +
      `<text x="50" y="92">60</text><text x="50" y="64">80</text><text x="50" y="36">100</text></g>` +
      `<g fill="currentColor" text-anchor="middle" font-size="10">` +
      `<text x="56" y="187">0</text><text x="105" y="187">7</text><text x="154" y="187">14</text>` +
      `<text x="203" y="187">21</text><text x="252" y="187">28</text><text x="301" y="187">35</text>` +
      `<text x="350" y="187">42</text><text x="399" y="187">49</text><text x="448" y="187">56</text></g>` +
      `<text x="16" y="98" transform="rotate(-90 16 98)" text-anchor="middle" fill="currentColor" font-size="10.5">${l("yAxis")}</text>` +
      `<text x="252" y="205" text-anchor="middle" fill="currentColor" font-size="10.5">${l("xAxis")}</text>` +
      `<g stroke="var(--ink-2,#445)" stroke-width="1.5" fill="none">` +
      `<line x1="56" y1="210" x2="56" y2="178"/><polygon points="56,174 52,181 60,181" fill="var(--ink-2,#445)" stroke="none"/>` +
      `<line x1="252" y1="210" x2="252" y2="178"/><polygon points="252,174 248,181 256,181" fill="var(--ink-2,#445)" stroke="none"/></g>` +
      `<text x="58" y="222" fill="currentColor" font-size="10">${l("exp1")}</text>` +
      `<text x="252" y="222" text-anchor="middle" fill="currentColor" font-size="10">${l("exp2")}</text>` +
      `<path d="M56 172 L91 171 Q122 162 154 147 Q195 156 252 164 L266 161 Q288 85 308 39 Q325 41 350 66 Q400 84 448 95" fill="none" stroke="var(--accent,#0b6bcb)" stroke-width="2.6" stroke-linecap="round"/>` +
      `<path d="M252 172 L287 171 Q318 162 350 147 Q395 156 448 164" fill="none" stroke="var(--bad,#c9372c)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linecap="round"/>` +
      `<g font-size="10.5" fill="currentColor">` +
      `<line x1="320" y1="18" x2="342" y2="18" stroke="var(--accent,#0b6bcb)" stroke-width="2.6"/><text x="347" y="22">${l("antiX")}</text>` +
      `<line x1="320" y1="33" x2="342" y2="33" stroke="var(--bad,#c9372c)" stroke-width="2.2" stroke-dasharray="5 4"/><text x="347" y="37">${l("antiY")}</text>` +
      `</g></svg></figure>`;
  }

  IB.registerTopic({
    id: "C3.2",
    slug: "c3-2",
    theme: "C",
    level: 3,
    ahlOnly: false,
    title: L("Defence against disease", "病気に対する防御", "防禦疾病"),
    guidingQuestions: [
      L(
        "How do body systems recognise pathogens and fight infections?",
        "体のシステムはどのように病原体を認識し、感染と闘うのか。",
        "身體系統如何識別病原體並對抗感染？"
      ),
      L(
        "What factors influence the incidence of disease in populations?",
        "集団における病気の発生率には、どのような要因が影響を与えるか。",
        "有甚麼因素影響疾病在種羣中的發病率？"
      )
    ],
    summary: L(
      "Infectious diseases are caused by pathogens such as viruses, bacteria, fungi and protists. The body keeps most out with primary barriers (skin, mucous membranes and blood clotting) and clears invaders internally through innate phagocytes and an antigen-specific adaptive response led by helper T-lymphocytes and antibody-secreting plasma cells. Memory cells formed after infection or vaccination give long-term immunity and herd immunity, while HIV, antibiotic resistance and zoonoses remain major global health challenges.",
      "感染症はウイルス・細菌・真菌・原生生物などの病原体 (pathogen) によって引き起こされます。体は一次防御（皮膚・粘膜・血液凝固）で侵入を防ぎ、侵入した病原体は自然免疫の食細胞 (phagocyte) と、ヘルパーTリンパ球 (helper T-lymphocyte) や形質細胞 (plasma cell) が関わる特異的な獲得免疫で排除します。感染やワクチン接種でできた記憶細胞 (memory cell) は長期免疫と集団免疫 (herd immunity) をもたらしますが、HIV、抗生物質耐性、人獣共通感染症は今も大きな課題です。",
      "傳染病由病毒、細菌、真菌和原生生物等病原體 (pathogen) 引起。身體藉初級防線（皮膚、黏膜與凝血）阻擋大部分病原體，並透過先天免疫的吞噬細胞 (phagocyte) 及由輔助 T 淋巴細胞 (helper T-lymphocyte) 與分泌抗體的漿細胞 (plasma cell) 主導的抗原特異性適應性免疫來清除入侵者。感染或接種疫苗後保留的記憶細胞 (memory cell) 帶來長期免疫與群體免疫 (herd immunity)，而 HIV、抗生素耐藥性與人畜共患病則是全球重大的健康挑戰。"
    ),

    sections: [
      /* ---------------------------------------------------------------- */
      {
        ref: "C3.2.1",
        ahl: false,
        heading: L(
          "Pathogens as the cause of infectious diseases",
          "感染症の原因となる病原体",
          "引起傳染病的病原體"
        ),
        body: L(
          `<p>A <span class="term">pathogen</span> is an organism or virus that enters a host and causes an <strong>infectious disease</strong> (a disease that can be transmitted from one host to another). Pathogens damage host tissues directly or release harmful toxins.</p>
<p>Four main groups of pathogens cause disease in humans and other organisms:</p>
<table>
<tr><th>Pathogen group</th><th>Cell structure</th><th>How they cause disease (examples)</th></tr>
<tr><td><strong>Viruses</strong></td><td>Non-cellular; DNA or RNA inside a protein capsid (some with a lipid envelope)</td><td>Hijack host cell machinery to replicate, often destroying host cells (e.g. HIV, influenza, SARS-CoV-2, rabies, Japanese encephalitis)</td></tr>
<tr><td><strong>Bacteria</strong></td><td>Prokaryotic cells with 70S ribosomes and a peptidoglycan cell wall (no nucleus)</td><td>Multiply rapidly by binary fission and release toxins or damage tissues (e.g. <em>Mycobacterium bovis</em> causing bovine tuberculosis, MRSA)</td></tr>
<tr><td><strong>Fungi</strong></td><td>Eukaryotic cells with chitin cell walls; may grow as thread-like hyphae or single-celled yeasts</td><td>Digest surface tissues or invade lungs in weakened hosts (e.g. athlete's foot, thrush)</td></tr>
<tr><td><strong>Protists</strong></td><td>Eukaryotic organisms, mostly unicellular (with a nucleus and organelles)</td><td>Reproduce inside host cells or tissues, often spread by insect vectors (e.g. <em>Plasmodium</em>, which causes malaria)</td></tr>
</table>
<p>Pathogens enter the body through breaks in the skin, inhaled droplets, contaminated food or water (faeces-to-mouth route), biting vectors such as mosquitoes, or direct exchange of body fluids.</p>`,
          `<p><strong>病原体 (pathogen)</strong> とは、宿主に侵入して<strong>感染症</strong>（他の個体へうつる病気）を引き起こす生物またはウイルスのことです。宿主の組織を直接傷つけたり、有害な毒素を出したりします。</p>
<p>ヒトや他の生物に病気を起こす主な病原体は次の4グループです。</p>
<table>
<tr><th>病原体の種類</th><th>細胞構造</th><th>病気の起こし方（例）</th></tr>
<tr><td><strong>ウイルス (viruses)</strong></td><td>非細胞性。タンパク質のカプシド内にDNAまたはRNA（エンベロープをもつものもある）</td><td>宿主細胞の仕組みを乗っ取って複製し、細胞を壊すことが多い（例：HIV、インフルエンザ、SARS-CoV-2、狂犬病、日本脳炎）</td></tr>
<tr><td><strong>細菌 (bacteria)</strong></td><td>70Sリボソームとペプチドグリカン細胞壁をもつ原核細胞（核なし）</td><td>二分裂で急速に増え、毒素を出したり組織を傷つけたりする（例：ウシ型結核菌、MRSA）</td></tr>
<tr><td><strong>真菌 (fungi)</strong></td><td>キチン質の細胞壁をもつ真核細胞。菌糸または単細胞の酵母として増える</td><td>体表の組織を分解したり、免疫が弱った宿主の肺に侵入したりする（例：水虫、カンジダ症）</td></tr>
<tr><td><strong>原生生物 (protists)</strong></td><td>主に単細胞の真核生物（核や細胞小器官をもつ）</td><td>宿主の細胞や組織の中で増殖し、昆虫の媒介で広がることも多い（例：マラリア原虫 <em>Plasmodium</em>）</td></tr>
</table>
<p>病原体は、皮膚の傷、吸い込んだ飛沫、汚染された水や食物（糞口感染）、蚊などの媒介動物、体液の直接接触などから侵入します。</p>`,
          `<p><strong>病原體 (pathogen)</strong> 是進入宿主並引起<strong>傳染病</strong>（可在宿主之間傳播的疾病）的生物或病毒。病原體會直接破壞宿主組織或釋放有害毒素。</p>
<p>引起人類及其他生物疾病的主要病原體分為四大類：</p>
<table>
<tr><th>病原體類別</th><th>結構特徵</th><th>致病方式（例子）</th></tr>
<tr><td><strong>病毒 (viruses)</strong></td><td>非細胞結構；蛋白質衣殼內含 DNA 或 RNA（部分具脂質包膜）</td><td>劫持宿主細胞機制進行複製，常破壞宿主細胞（如 HIV、流感、SARS-CoV-2、狂犬病、日本腦炎）</td></tr>
<tr><td><strong>細菌 (bacteria)</strong></td><td>原核細胞，具 70S 核糖體及肽聚糖細胞壁（沒有細胞核）</td><td>以二分裂快速繁殖，並釋放毒素或破壞組織（如引起牛結核病的牛分枝桿菌、MRSA）</td></tr>
<tr><td><strong>真菌 (fungi)</strong></td><td>真核細胞，具幾丁質細胞壁；以菌絲或單細胞酵母形態生長</td><td>消化表層組織，或在免疫力低弱時侵入肺部（如足癬、念珠菌病）</td></tr>
<tr><td><strong>原生生物 (protists)</strong></td><td>真核生物，多為單細胞（具細胞核和細胞器）</td><td>在宿主細胞或組織內繁殖，常經昆蟲媒介傳播（如引起瘧疾的瘧原蟲 <em>Plasmodium</em>）</td></tr>
</table>
<p>病原體可透過皮膚傷口、吸入飛沫、受污染的食物或食水（經糞便傳播）、蚊蟲等媒介或體液直接交換而進入體內。</p>`
        )
      },

      /* ---------------------------------------------------------------- */
      {
        ref: "C3.2.2",
        ahl: false,
        heading: L(
          "Skin and mucous membranes as a primary defence",
          "一次防御としての皮膚と粘膜",
          "皮膚與黏膜作為初級防線"
        ),
        body: L(
          `<p>The first line of defence stops pathogens entering the body in the first place. Both physical and chemical barriers work together.</p>
<ul>
<li><strong>Skin (physical and chemical barrier):</strong> the outer layer (epidermis) consists of tightly packed, dead, <strong>keratinised</strong> cells filled with tough waterproof protein (keratin), forming an unbroken physical shield. Sebaceous glands secrete oily sebum that lowers skin pH and inhibits bacterial growth, while harmless resident bacteria outcompete incoming pathogens.</li>
<li><strong>Mucous membranes (lining internal tracts):</strong> gas exchange surfaces (trachea and bronchi), the gut and reproductive tracts must stay thin and moist to absorb gases or nutrients, so they cannot be covered in thick dry skin. Instead they are lined with <span class="term">mucous membranes</span>.</li>
<li><strong>Sticky mucus and cilia:</strong> goblet cells secrete sticky <strong>mucus</strong> that traps dust, bacteria and viruses. In the airways, ciliated epithelial cells bear tiny beating hairs (<strong>cilia</strong>) that sweep the pathogen-laden mucus upwards to the throat, where it is swallowed or coughed out.</li>
<li><strong>Enzymes and acid:</strong> tears, saliva and mucus contain the enzyme <strong>lysozyme</strong>, which hydrolyses peptidoglycan in bacterial cell walls. In the stomach, <strong>hydrochloric acid</strong> (pH 1.5–2) destroys most pathogens swallowed in food, water or airway mucus.</li>
</ul>`,
          `<p>一次防御は、そもそも病原体が体内に侵入するのを防ぐ仕組みです。物理的障壁と化学的障壁が協力して働きます。</p>
<ul>
<li><strong>皮膚（物理的・化学的障壁）：</strong>外側の表皮は、丈夫で防水性のタンパク質（ケラチン）が詰まった死んだ<strong>角質化 (keratinised)</strong> 細胞がすき間なく並び、途切れない物理的な盾をつくります。皮脂腺から出る皮脂は皮膚を弱酸性にして細菌の増殖を抑え、常在菌も侵入した病原体との競争で増殖を阻みます。</li>
<li><strong>粘膜 (mucous membranes)（体内の管の内張り）：</strong>気道（気管・気管支）、消化管、生殖器などの表面は、ガス交換や吸収のために薄く湿っている必要があり、厚く乾いた皮膚で覆うことができません。そのため粘膜で覆われています。</li>
<li><strong>粘着性のある粘液と線毛：</strong>杯細胞が分泌する粘り気のある<strong>粘液 (mucus)</strong> が、ほこり・細菌・ウイルスをからめ取ります。気道では、線毛上皮細胞の<strong>線毛 (cilia)</strong> が一定方向に動き、病原体を含んだ粘液をのどの方へ掃き上げ、飲み込むか咳で外へ出します。</li>
<li><strong>酵素と酸：</strong>涙・唾液・粘液には<strong>リゾチーム (lysozyme)</strong> という酵素が含まれ、細菌の細胞壁のペプチドグリカンを加水分解します。胃の中では強い<strong>塩酸</strong> (pH 1.5〜2) が食物・水・飲み込んだ粘液中の病原体の多くを殺します。</li>
</ul>`,
          `<p>初級防線從一開始便阻擋病原體進入體內，由物理屏障與化學屏障共同運作。</p>
<ul>
<li><strong>皮膚（物理與化學屏障）：</strong>外層表皮由緊密排列、已死亡且富含堅韌防水角蛋白的<strong>角質化 (keratinised)</strong> 細胞組成，形成完整的物理屏障。皮脂腺分泌皮脂，使皮膚呈微酸性以抑制細菌生長，而無害的常駐細菌亦與外來病原體競爭。</li>
<li><strong>黏膜 (mucous membranes)（體內通道內襯）：</strong>氣體交換表面（氣管與支氣管）、消化道及生殖道必須保持薄而濕潤，才能讓氣體或養分通過，因此不能覆蓋厚而乾燥的皮膚，而改由黏膜覆蓋。</li>
<li><strong>黏稠黏液與纖毛：</strong>杯狀細胞分泌黏稠的<strong>黏液 (mucus)</strong> 黏住塵埃、細菌和病毒。在呼吸道中，纖毛上皮細胞的<strong>纖毛 (cilia)</strong> 有節律地擺動，把夾帶病原體的黏液向上掃至咽喉，然後吞下或咳出。</li>
<li><strong>酶與胃酸：</strong>淚液、唾液和黏液含有<strong>溶菌酶 (lysozyme)</strong>，能水解細菌細胞壁的肽聚糖。胃內的<strong>鹽酸</strong> (pH 1.5–2) 則可殺滅隨食物、食水或咽下黏液進入的大部分病原體。</li>
</ul>`
        ),
        examTip: L(
          "Contrast skin (dry, tough, keratinised dead cells) with mucous membranes (moist, thin, sticky mucus + cilia in airways + lysozyme/stomach acid).",
          "皮膚（乾いた丈夫な角質化細胞）と粘膜（湿って薄い粘液・気道の線毛・リゾチームや胃酸）を対比して説明できるようにしましょう。",
          "作答時要對比皮膚（乾燥、堅韌、角質化死細胞）與黏膜（濕潤、薄層、黏液＋呼吸道纖毛＋溶菌酶／胃酸）。"
        )
      },

      /* ---------------------------------------------------------------- */
      {
        ref: "C3.2.3",
        ahl: false,
        heading: L(
          "Sealing of cuts in skin by blood clotting",
          "血液凝固による皮膚の傷口の封鎖",
          "藉凝血封閉皮膚傷口"
        ),
        body: L(
          `<p>When a cut breaks the skin and small blood vessels, rapid <span class="term">blood clotting</span> prevents further blood loss and seals the opening before pathogens can enter the bloodstream.</p>
<ol>
<li><strong>Platelet plug and clotting factors:</strong> damaged tissue cells and <strong>platelets</strong> (cell fragments in blood) stick to exposed collagen at the wound and release <strong>clotting factors</strong>.</li>
<li><strong>Activation of thrombin:</strong> clotting factors (with Ca<sup>2+</sup> ions) trigger an enzyme cascade that converts the inactive soluble plasma protein <strong>prothrombin</strong> (synthesised in the liver using vitamin K) into the active enzyme <strong>thrombin</strong>.</li>
<li><strong>Fibrinogen to fibrin:</strong> thrombin catalyses the conversion of the <strong>soluble</strong> plasma protein <strong>fibrinogen</strong> into long, <strong>insoluble</strong> threads of <span class="term">fibrin</span>.</li>
<li><strong>Clot and scab formation:</strong> the insoluble <strong>fibrin mesh</strong> weaves across the cut, trapping red blood cells and platelets to form a solid <strong>clot</strong>. As the surface dries, it hardens into a protective <strong>scab</strong> while new skin cells divide underneath.</li>
</ol>
<p class="note"><strong>Link to coronary disease (B3.2.6):</strong> if a clot forms inappropriately inside an undamaged or plaque-lined coronary artery (thrombosis), it can block blood flow and cause a heart attack.</p>`,
          `<p>切り傷で皮膚と細い血管が破れると、速やかな<strong>血液凝固 (blood clotting)</strong> が起こり、出血を止めるとともに病原体が血流に入る前に傷口をふさぎます。</p>
<ol>
<li><strong>血小板栓と凝固因子：</strong>傷ついた組織の細胞と<strong>血小板 (platelets)</strong>（血液中の細胞片）が傷口の露出したコラーゲンに付着し、<strong>凝固因子 (clotting factors)</strong> を放出します。</li>
<li><strong>トロンビンの活性化：</strong>凝固因子は（Ca<sup>2+</sup> イオンの助けで）酵素の連鎖反応を引き起こし、血漿中の不活性なタンパク質<strong>プロトロンビン (prothrombin)</strong>（肝臓でビタミンKを用いて合成）を活性型酵素<strong>トロンビン (thrombin)</strong> に変換します。</li>
<li><strong>フィブリノーゲンからフィブリンへ：</strong>トロンビンは、血漿に<strong>溶けている（可溶性の）</strong>タンパク質<strong>フィブリノーゲン (fibrinogen)</strong> を、<strong>溶けない（不溶性の）</strong>長い繊維状の<strong>フィブリン (fibrin)</strong> へと変換する反応を触媒します。</li>
<li><strong>血餅とかさぶたの形成：</strong>不溶性の<strong>フィブリン網</strong>が傷口に張りめぐらされ、赤血球や血小板を絡め取って固い<strong>血餅（血の塊）</strong>をつくります。表面が乾くと保護用の<strong>かさぶた</strong>になり、その下で新しい皮膚細胞が分裂して修復します。</li>
</ol>
<p class="note"><strong>冠動脈疾患とのつながり (B3.2.6)：</strong>プラークのある冠動脈の内側で誤って血栓ができると、血流が遮断されて心筋梗塞を起こします。</p>`,
          `<p>當割傷破壞皮膚和微血管時，迅速的<strong>凝血 (blood clotting)</strong> 可阻止繼續失血，並在病原體進入血液前封閉傷口。</p>
<ol>
<li><strong>血小板栓與凝血因子：</strong>受損組織細胞和血液中的<strong>血小板 (platelets)</strong> 黏附在傷口暴露的膠原蛋白上，並釋放<strong>凝血因子 (clotting factors)</strong>。</li>
<li><strong>凝血酶原轉化為凝血酶：</strong>凝血因子（在 Ca<sup>2+</sup> 離子協助下）觸發酶促級聯反應，把血漿中無活性的蛋白質<strong>凝血酶原 (prothrombin)</strong>（在肝臟中藉維生素 K 合成）轉化為具活性的酶——<strong>凝血酶 (thrombin)</strong>。</li>
<li><strong>纖維蛋白原轉化為纖維蛋白：</strong>凝血酶催化<strong>可溶性</strong>的血漿蛋白<strong>纖維蛋白原 (fibrinogen)</strong> 轉化為長而<strong>不溶性</strong>的<strong>纖維蛋白 (fibrin)</strong> 絲。</li>
<li><strong>形成血凝塊與痂：</strong>不溶性的<strong>纖維蛋白網</strong>交織覆蓋傷口，困住紅血球和血小板形成固體<strong>血凝塊</strong>。表面風乾後變硬成為保護性的<strong>痂</strong>，讓下方的新皮膚細胞分裂癒合。</li>
</ol>
<p class="note"><strong>與冠心病的連繫 (B3.2.6)：</strong>若血凝塊在受斑塊阻塞的冠狀動脈內異常形成，便會阻斷血流並引發心臟病發作。</p>`
        ),
        examTip: L(
          "Always state that thrombin catalyses the conversion of soluble fibrinogen into insoluble fibrin threads, which form a mesh trapping blood cells. You do not need clotting factor numbers I–XIII.",
          "「トロンビンが可溶性のフィブリノーゲンを不溶性のフィブリンに変え、網目をつくって血球を絡め取る」と正確に書きましょう。凝固因子 I〜XIII の番号は不要です。",
          "必須寫明「凝血酶催化可溶性的纖維蛋白原轉化為不溶性的纖維蛋白絲，形成網狀結構困住血細胞」。不需要背誦凝血因子 I–XIII 編號。"
        )
      },

      /* ---------------------------------------------------------------- */
      {
        ref: "C3.2.4",
        ahl: false,
        heading: L(
          "Innate versus adaptive immunity",
          "自然免疫と獲得免疫の違い",
          "先天免疫與適應性免疫的差異"
        ),
        body: L(
          `<p>If pathogens cross the skin or mucous membranes, two interacting branches of the immune system respond internally: the <span class="term">innate immune system</span> and the <span class="term">adaptive immune system</span>.</p>
<table>
<tr><th>Feature</th><th>Innate immune system</th><th>Adaptive immune system</th></tr>
<tr><td><strong>Specificity</strong></td><td><strong>Non-specific</strong> — responds in the same general way to any foreign pathogen</td><td><strong>Antigen-specific</strong> — targets exact molecular shapes (antigens) on one pathogen</td></tr>
<tr><td><strong>Speed (first exposure)</strong></td><td><strong>Immediate</strong> (minutes to hours); always ready from birth</td><td><strong>Slower</strong> primary response (days to ~2 weeks) while matching clones multiply</td></tr>
<tr><td><strong>Immunological memory</strong></td><td><strong>No memory</strong> — responds with the same speed and strength on repeat exposure</td><td><strong>Long-term memory</strong> — memory cells give a faster, much larger secondary response</td></tr>
<tr><td><strong>Key cells / molecules</strong></td><td>Phagocytes (neutrophils, macrophages), barrier secretions</td><td>Lymphocytes (helper T-lymphocytes, B-lymphocytes, plasma cells), antibodies</td></tr>
</table>`,
          `<p>病原体が皮膚や粘膜を突破すると、体内で2つの免疫系が連携して働きます。<strong>自然免疫系 (innate immune system)</strong> と<strong>獲得免疫系（適応免疫系, adaptive immune system）</strong>です。</p>
<table>
<tr><th>特徴</th><th>自然免疫系</th><th>獲得免疫系</th></tr>
<tr><td><strong>特異性</strong></td><td><strong>非特異的</strong> — どの異物に対しても同じ一般的な反応を示す</td><td><strong>抗原特異的</strong> — 特定の病原体の抗原分子だけを標的にする</td></tr>
<tr><td><strong>反応速度（初回）</strong></td><td><strong>即時</strong>（数分〜数時間）。生まれつき常に備わっている</td><td>一次応答は<strong>遅い</strong>（数日〜約2週間）。適合するクローンが増えるのに時間がかかる</td></tr>
<tr><td><strong>免疫記憶</strong></td><td><strong>記憶なし</strong> — 同じ病原体に再び出会っても反応の速さや強さは同じ</td><td><strong>長期記憶あり</strong> — 記憶細胞により、再感染時ははるかに速く強い二次応答を起こす</td></tr>
<tr><td><strong>主な細胞・分子</strong></td><td>食細胞（好中球、マクロファージ）、防御分泌物</td><td>リンパ球（ヘルパーTリンパ球、Bリンパ球、形質細胞）、抗体</td></tr>
</table>`,
          `<p>若病原體突破皮膚或黏膜，體內兩個互相配合的免疫分支便會作出反應：<strong>先天免疫系統 (innate immune system)</strong> 與<strong>適應性免疫系統 (adaptive immune system)</strong>。</p>
<table>
<tr><th>特徵</th><th>先天免疫系統</th><th>適應性免疫系統</th></tr>
<tr><td><strong>特異性</strong></td><td><strong>非特異性</strong>——以相同的一般方式對付任何外來病原體</td><td><strong>抗原特異性</strong>——針對某一種病原體上的特定抗原分子</td></tr>
<tr><td><strong>速度（首次接觸）</strong></td><td><strong>即時反應</strong>（數分鐘至數小時）；與生俱來、隨時準備好</td><td>初次反應<strong>較慢</strong>（數天至約兩星期），需時讓配對的細胞株增殖</td></tr>
<tr><td><strong>免疫記憶</strong></td><td><strong>沒有記憶</strong>——再次接觸同一病原體時，速度與強度不變</td><td><strong>具長期記憶</strong>——記憶細胞能在再次接觸時產生更快、更強的反應</td></tr>
<tr><td><strong>主要細胞／分子</strong></td><td>吞噬細胞（嗜中性白血球、巨噬細胞）、屏障分泌物</td><td>淋巴細胞（輔助 T 淋巴細胞、B 淋巴細胞、漿細胞）、抗體</td></tr>
</table>`
        )
      },

      /* ---------------------------------------------------------------- */
      {
        ref: "C3.2.5",
        ahl: false,
        heading: L(
          "Infection control by phagocytes",
          "食細胞による感染の制御",
          "吞噬細胞對感染的控制"
        ),
        body: L(
          `<p><span class="term">Phagocytes</span> are white blood cells (such as macrophages and neutrophils) that patrol the blood and tissues. As part of the innate immune system, they recognise broad molecular features common to pathogens and engulf them by <strong>phagocytosis</strong>.</p>
<ol>
<li><strong>Exiting capillaries:</strong> chemical signals released at a wound or infection site attract phagocytes. Using amoeboid movement, phagocytes <strong>squeeze out through narrow gaps between cells in capillary walls</strong> into the infected tissue.</li>
<li><strong>Engulfing by endocytosis:</strong> the phagocyte binds the pathogen and extends folds of its plasma membrane (pseudopodia) around it, taking the pathogen inside by <strong>endocytosis</strong> (B2.1).</li>
<li><strong>Phagosome formation:</strong> the engulfed pathogen is enclosed inside an intracellular membrane-bound vesicle called a <strong>phagosome</strong>.</li>
<li><strong>Lysosome fusion and digestion:</strong> <strong>lysosomes</strong> (B2.2) containing hydrolytic digestive enzymes (such as proteases and lysozyme) fuse with the phagosome. The enzymes break down and kill the pathogen.</li>
</ol>
<p>Harmless digested fragments are released by exocytosis, while specialised phagocytes (macrophages) display fragments of pathogen <strong>antigens</strong> on their plasma membrane to activate the adaptive immune system.</p>`,
          `<p><strong>食細胞 (phagocytes)</strong> は、血液や組織をパトロールする白血球（マクロファージや好中球など）です。自然免疫系の一部として病原体に共通する特徴を認識し、<strong>食作用 (phagocytosis)</strong> によって取り込みます。</p>
<ol>
<li><strong>毛細血管からの移動：</strong>傷や感染部位から出た化学物質が食細胞を引き寄せます。食細胞はアメーバ運動で<strong>毛細血管壁の細胞間のすき間をすり抜け</strong>、感染した組織へ出ていきます。</li>
<li><strong>エンドサイトーシスによる取り込み：</strong>食細胞は病原体に結合し、細胞膜を伸ばして包み込み、<strong>エンドサイトーシス (endocytosis)</strong>（B2.1）によって細胞内に取り込みます。</li>
<li><strong>食胞（ファゴソーム）の形成：</strong>取り込まれた病原体は、膜で包まれた小胞である<strong>ファゴソーム (phagosome)</strong> の中に入ります。</li>
<li><strong>リソソームとの融合と消化：</strong>加水分解酵素（プロテアーゼやリゾチームなど）を含む<strong>リソソーム (lysosomes)</strong>（B2.2）がファゴソームと融合し、酵素が病原体を分解して殺します。</li>
</ol>
<p>無害になった分解物はエキソサイトーシスで放出され、一部の食細胞（マクロファージ）は病原体の<strong>抗原</strong>の断片を細胞膜表面に出して獲得免疫系を活性化します。</p>`,
          `<p><strong>吞噬細胞 (phagocytes)</strong> 是巡邏於血液和組織的白血球（如巨噬細胞和嗜中性白血球）。作為先天免疫系統的一部分，它們識別病原體表面的共通特徵，並透過<strong>吞噬作用 (phagocytosis)</strong> 清除病原體。</p>
<ol>
<li><strong>穿出微血管：</strong>傷口或感染部位釋出的化學信號吸引吞噬細胞。吞噬細胞藉阿米巴運動<strong>擠過微血管壁細胞之間的狹窄縫隙</strong>，進入受感染的組織。</li>
<li><strong>以內吞作用吞入：</strong>吞噬細胞結合病原體並伸出質膜突起包圍它，藉<strong>內吞作用 (endocytosis)</strong>（B2.1）把病原體吞入細胞內。</li>
<li><strong>形成吞噬體：</strong>被吞入的病原體被包在細胞內一個具膜的囊泡中，稱為<strong>吞噬體 (phagosome)</strong>。</li>
<li><strong>溶酶體融合與消化：</strong>內含水解消化酶（如蛋白酶與溶菌酶）的<strong>溶酶體 (lysosomes)</strong>（B2.2）與吞噬體融合，酶把病原體分解並殺滅。</li>
</ol>
<p>無害的消化碎屑經胞吐作用排出，而巨噬細胞等吞噬細胞更會把病原體的<strong>抗原</strong>片段呈遞在質膜表面，以啟動適應性免疫系統。</p>`
        )
      },

      /* ---------------------------------------------------------------- */
      {
        ref: "C3.2.6",
        ahl: false,
        heading: L(
          "Lymphocytes cooperating in the adaptive immune system",
          "獲得免疫系で協力して働くリンパ球",
          "在適應性免疫系統中協同作用的淋巴細胞"
        ),
        body: L(
          `<p>When innate defences cannot contain an infection, the adaptive immune system mounts a targeted attack led by <span class="term">lymphocytes</span> — white blood cells with large round nuclei that circulate through blood and <strong>lymph nodes</strong> (B3.2.13).</p>
<p>The body contains millions of distinct lymphocyte clones, generated before any infection occurs. Each clone carries receptor molecules on its plasma membrane shaped to bind <strong>only one specific antigen</strong>:</p>
<ul>
<li><span class="term">B-lymphocytes</span> (B cells, which mature in bone marrow) carry membrane-bound antibodies and, once activated, divide and differentiate into plasma cells that secrete soluble antibodies.</li>
<li><span class="term">Helper T-lymphocytes</span> (T<sub>H</sub> cells, which mature in the thymus) carry T-cell receptors and coordinate the adaptive response by binding antigens presented by phagocytes and activating the matching B-lymphocytes.</li>
</ul>
<p>No single cell type completes the adaptive response alone: phagocytes, helper T-lymphocytes and B-lymphocytes must cooperate inside lymph nodes and tissues so that only the exact antibodies needed against the invading pathogen are produced.</p>`,
          `<p>自然免疫だけで感染を抑えきれない場合、獲得免疫系が<strong>リンパ球 (lymphocytes)</strong> を中心に標的を絞った攻撃を行います。リンパ球は大きな丸い核をもつ白血球で、血液や<strong>リンパ節 (lymph nodes)</strong>（B3.2.13）を巡っています。</p>
<p>感染が起こる前から、体内には何百万種類もの異なるリンパ球クローンが存在し、それぞれの細胞膜には<strong>ただ1種類の特定の抗原</strong>だけに結合する受容体が並んでいます。</p>
<ul>
<li><strong>Bリンパ球 (B-lymphocytes)</strong>（骨髄で成熟）は細胞膜に結合した抗体様受容体をもち、活性化されると分裂・分化して、可溶性の抗体を大量に分泌する形質細胞になります。</li>
<li><strong>ヘルパーTリンパ球 (helper T-lymphocytes)</strong>（胸腺で成熟）はT細胞受容体をもち、食細胞が提示した抗原に結合して適合するBリンパ球を活性化することで、獲得免疫を統括します。</li>
</ul>
<p>1種類の細胞だけでは獲得免疫は成り立ちません。食細胞、ヘルパーTリンパ球、Bリンパ球がリンパ節などで協力し合うことで、侵入した病原体にぴったりの抗体だけがつくられます。</p>`,
          `<p>當先天防線未能控制感染時，適應性免疫系統便由<strong>淋巴細胞 (lymphocytes)</strong> 帶領展開精準反擊。淋巴細胞是細胞核大而圓的白血球，經血液與<strong>淋巴結 (lymph nodes)</strong>（B3.2.13）循環。</p>
<p>人體在未遇任何感染前，體內已預先存在數以百萬計不同的淋巴細胞株，每一株的質膜上都帶有只與<strong>一種特定抗原</strong>互補結合的受體：</p>
<ul>
<li><strong>B 淋巴細胞 (B-lymphocytes)</strong>（在骨髓成熟）表面帶有受體抗體；被激活後會分裂並分化為大量分泌可溶性抗體的漿細胞。</li>
<li><strong>輔助 T 淋巴細胞 (helper T-lymphocytes)</strong>（在胸腺成熟）表面帶有 T 細胞受體，透過結合吞噬細胞呈遞的抗原，並激活相配的 B 淋巴細胞來協調適應性反應。</li>
</ul>
<p>沒有任何一種細胞能獨力完成適應性免疫；吞噬細胞、輔助 T 淋巴細胞和 B 淋巴細胞必須在淋巴結和組織中互相合作，才能製造出只針對入侵病原體的特異抗體。</p>`
        )
      },

      /* ---------------------------------------------------------------- */
      {
        ref: "C3.2.7",
        ahl: false,
        heading: L(
          "Antigens, self vs non-self recognition, and ABO blood groups",
          "抗原・自己と非自己の認識・ABO式血液型",
          "抗原、自我與非我識別及 ABO 血型"
        ),
        body: L(
          `<p>An <span class="term">antigen</span> is a molecule (usually a <strong>glycoprotein</strong> or protein on the surface of a pathogen, toxin, or foreign cell) that triggers a specific immune response and stimulates <strong>antibody</strong> production when detected.</p>
<p><strong>Self vs non-self recognition:</strong> your own cells carry surface glycoproteins that act as "self" identity markers (B1.1.7, B2.1.9). Lymphocytes that react to your own molecules are normally removed or silenced during development, so your immune system tolerates <strong>self</strong> cells and attacks only <strong>non-self</strong> antigens.</p>
<p><strong>ABO blood groups — a classic exam example:</strong> human red blood cells (<strong>erythrocytes</strong>) carry specific <strong>ABO blood group glycoprotein antigens</strong> on their plasma membrane (A, B, both, or neither). Your blood plasma naturally contains antibodies against whichever A or B antigen your own erythrocytes <em>lack</em>:</p>
<table>
<tr><th>Blood group</th><th>Glycoprotein antigen(s) on red blood cells</th><th>Antibodies in blood plasma</th><th>Safe packed RBC donor groups</th></tr>
<tr><td><strong>A</strong></td><td>A antigen</td><td>Anti-B</td><td>A, O</td></tr>
<tr><td><strong>B</strong></td><td>B antigen</td><td>Anti-A</td><td>B, O</td></tr>
<tr><td><strong>AB</strong></td><td>A and B antigens</td><td>Neither anti-A nor anti-B</td><td>A, B, AB, O</td></tr>
<tr><td><strong>O</strong></td><td>Neither A nor B</td><td>Anti-A and anti-B</td><td>O only</td></tr>
</table>
<p><strong>Consequence of a mismatched transfusion:</strong> if a recipient receives red blood cells carrying an antigen that matches the recipient's plasma antibodies (for example, giving group A blood to a group B recipient whose plasma contains anti-A), antibodies bind across multiple donor red blood cells. This causes:</p>
<ul>
<li><span class="term">Agglutination</span> — clumping together of red blood cells, which blocks narrow capillaries and cuts off oxygen supply to tissues.</li>
<li><span class="term">Haemolysis</span> — bursting of the clumped red blood cells, releasing haemoglobin into the plasma, which can damage the kidneys and be fatal.</li>
</ul>`,
          `<p><strong>抗原 (antigen)</strong> とは、免疫系に認識されると特異的な免疫応答と<strong>抗体 (antibody)</strong> の産生を引き起こす分子（多くは病原体や異物細胞の表面にある<strong>糖タンパク質</strong>やタンパク質）のことです。</p>
<p><strong>自己と非自己の認識：</strong>自分の細胞の表面には「自己」を示す糖タンパク質があります (B1.1.7, B2.1.9)。発達の過程で自己分子に反応するリンパ球は排除・不活化されるため、免疫系は<strong>自己 (self)</strong> の細胞を攻撃せず、<strong>非自己 (non-self)</strong> の抗原だけを攻撃します。</p>
<p><strong>ABO式血液型 — 重要な試験例：</strong>ヒトの赤血球 (erythrocytes) の細胞膜上には、<strong>ABO式血液型の糖タンパク質抗原</strong>（A、B、両方、またはどちらもなし）が存在します。血漿中には、自分の赤血球に<em>存在しない</em>抗原に対する抗体が自然に備わっています。</p>
<table>
<tr><th>血液型</th><th>赤血球上の糖タンパク質抗原</th><th>血漿中の抗体</th><th>安全な赤血球輸血ドナー</th></tr>
<tr><td><strong>A</strong></td><td>A抗原</td><td>抗B抗体</td><td>A, O</td></tr>
<tr><td><strong>B</strong></td><td>B抗原</td><td>抗A抗体</td><td>B, O</td></tr>
<tr><td><strong>AB</strong></td><td>A抗原とB抗原</td><td>抗A抗体も抗B抗体もなし</td><td>A, B, AB, O</td></tr>
<tr><td><strong>O</strong></td><td>A抗原もB抗原もなし</td><td>抗A抗体と抗B抗体</td><td>Oのみ</td></tr>
</table>
<p><strong>不適合輸血の結果：</strong>受血者の血漿中の抗体と反応する抗原をもつ赤血球を輸血すると（例：抗A抗体をもつB型患者にA型赤血球を輸血）、抗体が複数の赤血球を橋渡しして結合します。その結果、次の現象が起こります。</p>
<ul>
<li><strong>凝集 (agglutination)</strong> — 赤血球どうしが塊になって毛細血管をふさぎ、組織への酸素供給を止めてしまいます。</li>
<li><strong>溶血 (haemolysis)</strong> — 塊になった赤血球が破壊されてヘモグロビンが血漿中に流れ出し、腎臓などを傷つけて死に至ることがあります。</li>
</ul>`,
          `<p><strong>抗原 (antigen)</strong> 是指當被免疫系統偵測到時，能觸發特異性免疫反應並刺激產生<strong>抗體 (antibody)</strong> 的分子（通常是病原體、毒素或外來細胞表面的<strong>糖蛋白</strong>或蛋白質）。</p>
<p><strong>自我與非我識別：</strong>人體自身細胞表面帶有作為「自我」標籤的糖蛋白（見 B1.1.7、B2.1.9）。對自身分子有反應的淋巴細胞在發育期間已被清除或抑制，因此免疫系統能容忍<strong>自我 (self)</strong> 細胞，只攻擊<strong>非我 (non-self)</strong> 抗原。</p>
<p><strong>ABO 血型——必考例子：</strong>人類紅血球 (erythrocytes) 質膜上帶有特定的 <strong>ABO 血型糖蛋白抗原</strong>（A、B、兩者皆有或兩者皆無）。血漿中則天然帶有針對自身紅血球<em>所欠缺</em>抗原的抗體：</p>
<table>
<tr><th>血型</th><th>紅血球表面的糖蛋白抗原</th><th>血漿中的抗體</th><th>安全的濃縮紅血球捐血者</th></tr>
<tr><td><strong>A</strong></td><td>A 抗原</td><td>抗 B 抗體</td><td>A、O</td></tr>
<tr><td><strong>B</strong></td><td>B 抗原</td><td>抗 A 抗體</td><td>B、O</td></tr>
<tr><td><strong>AB</strong></td><td>A 與 B 抗原</td><td>沒有抗 A 或抗 B 抗體</td><td>A、B、AB、O</td></tr>
<tr><td><strong>O</strong></td><td>沒有 A 或 B 抗原</td><td>抗 A 與抗 B 抗體</td><td>只限 O</td></tr>
</table>
<p><strong>血型不配合輸血的後果：</strong>若受血者輸入了帶有與其血漿抗體相配的抗原之紅血球（例如把 A 型血輸給血漿含抗 A 抗體的 B 型受血者），抗體便會把多個紅血球連接起來，引起：</p>
<ul>
<li><strong>凝集 (agglutination)</strong>——紅血球聚集成團，堵塞狹窄的微血管並切斷組織的氧氣供應。</li>
<li><strong>溶血 (haemolysis)</strong>——凝集的紅血球破裂，釋出血紅蛋白進入血漿，可損害腎臟甚至致命。</li>
</ul>`
        ),
        examTip: L(
          "Keep locations clear: ABO antigens are glycoproteins on the red blood cell membrane; anti-A and anti-B antibodies are dissolved in the blood plasma. Always name both agglutination and haemolysis for mismatched transfusions.",
          "場所を混同しないこと：ABO抗原は赤血球膜上の糖タンパク質、抗A・抗B抗体は血漿中にあります。不適合輸血では「凝集」と「溶血」の両方を挙げましょう。",
          "切勿混淆位置：ABO 抗原是紅血球質膜上的糖蛋白，抗 A 與抗 B 抗體則在血漿內。解釋不配合輸血時，務必同時寫出「凝集」和「溶血」。"
        )
      },

      /* ---------------------------------------------------------------- */
      {
        ref: "C3.2.8–10",
        ahl: false,
        widget: "immune-response",
        widgetOptions: { tab: 0 },
        heading: L(
          "Adaptive response: helper T activation, clonal expansion and memory cells",
          "獲得免疫の仕組み：ヘルパーT細胞・クローン増殖・記憶細胞",
          "適應性免疫反應：輔助 T 細胞激活、克隆增殖與記憶細胞"
        ),
        body: L(
          `<p>The adaptive immune response converts one matching lymphocyte into an army of antibody-secreting cells and leaves long-lasting protection behind.</p>
<p><strong>1. Activation of B-lymphocytes by helper T-lymphocytes (C3.2.8):</strong></p>
<ol>
<li>A phagocyte (macrophage) engulfs a pathogen and displays its <strong>antigens</strong> on the phagocyte's cell surface.</li>
<li>A <strong>helper T-lymphocyte</strong> carrying the complementary receptor binds to the displayed antigen and becomes activated.</li>
<li>Meanwhile, a <strong>B-lymphocyte</strong> with complementary surface antibodies binds the same antigen directly.</li>
<li>The activated helper T-lymphocyte binds to this matching B-lymphocyte and releases signalling chemicals (cytokines) that <strong>activate</strong> the B-lymphocyte.</li>
</ol>
<p><strong>2. Clonal selection and plasma cells (C3.2.9):</strong></p>
<p>Once activated, the B-lymphocyte divides repeatedly by <strong>mitosis</strong> — a process called <strong>clonal selection</strong> (selecting the single matching clone) and <strong>clonal expansion</strong>. Most cells in the clone differentiate into <span class="term">plasma cells</span>, which are packed with rough endoplasmic reticulum and Golgi apparatus to synthesise and secrete thousands of identical, antigen-specific <strong>antibodies</strong> per second. Antibodies are Y-shaped proteins whose variable tips bind specifically to the antigen, clumping (agglutinating) pathogens, marking them for phagocytosis, and neutralising toxins or blocking viral entry.</p>
<p><strong>3. Memory cells and long-term immunity (C3.2.10):</strong></p>
<p>A smaller group of cloned B- and helper T-lymphocytes do not become short-lived plasma cells; instead they remain in the blood and lymph nodes for years as <span class="term">memory cells</span>.</p>
<ul>
<li><strong>Primary response:</strong> on first exposure, rare matching lymphocytes take several days to find the antigen and multiply, so antibody concentration rises slowly and symptoms often appear.</li>
<li><strong>Secondary response:</strong> if the same pathogen enters again, abundant memory cells recognise the antigen immediately, divide rapidly into plasma cells, and produce a <strong>much faster and much larger</strong> antibody surge — destroying the pathogen before symptoms develop (<strong>immunity</strong>).</li>
</ul>
<p>Explore the primary and secondary adaptive cascade in Tab 1 of the interactive immune-response lab below.</p>`,
          `<p>獲得免疫では、抗原に適合した1つのリンパ球クローンが増殖して抗体を大量に産生し、さらに長期的な防御（免疫記憶）を残します。</p>
<p><strong>1. ヘルパーTリンパ球によるBリンパ球の活性化 (C3.2.8)：</strong></p>
<ol>
<li>食細胞（マクロファージ）が病原体を取り込み、分解した<strong>抗原</strong>を自分の細胞表面に提示します。</li>
<li>相補的な受容体をもつ<strong>ヘルパーTリンパ球 (helper T-lymphocyte)</strong> が提示された抗原に結合して活性化します。</li>
<li>同時に、同じ抗原に結合できる表面抗体をもつ<strong>Bリンパ球 (B-lymphocyte)</strong> もその抗原に直接結合します。</li>
<li>活性化したヘルパーTリンパ球が、適合するBリンパ球に結合してシグナル分子（サイトカイン）を放出し、Bリンパ球を<strong>活性化</strong>します。</li>
</ol>
<p><strong>2. クローン選択と形質細胞 (C3.2.9)：</strong></p>
<p>活性化したBリンパ球は<strong>体細胞分裂</strong>を繰り返します。これが<strong>クローン選択 (clonal selection)</strong> と<strong>クローン増殖</strong>です。クローンの大部分は<strong>形質細胞 (plasma cells)</strong> に分化し、発達した粗面小胞体とゴルジ体を使って特異的な<strong>抗体</strong>を大量に合成・分泌します。抗体はY字型のタンパク質で、先端の可変部が抗原に特異的に結合し、病原体を凝集させたり、食細胞に食べられやすくしたり、毒素やウイルスの侵入を中和したりします。</p>
<p><strong>3. 記憶細胞と長期免疫 (C3.2.10)：</strong></p>
<p>クローン化したBリンパ球とヘルパーTリンパ球の一部は形質細胞にならず、<strong>記憶細胞 (memory cells)</strong> として血液やリンパ節に長期間とどまります。</p>
<ul>
<li><strong>一次応答 (primary response)：</strong>最初の感染では適合するリンパ球の数が少なく、見つけて増やすのに数日かかるため、抗体濃度はゆっくり上昇し、発症することが多いです。</li>
<li><strong>二次応答 (secondary response)：</strong>同じ病原体が再び侵入すると、多数の記憶細胞が即座に抗原を認識して急速に形質細胞へ分化し、<strong>はるかに速く、はるかに大量の</strong>抗体を産生して、発症する前に病原体を排除します（<strong>免疫</strong>）。</li>
</ul>
<p>下のインタラクティブ教材（タブ1）で一次応答と二次応答の流れを確認しましょう。</p>`,
          `<p>適應性免疫把少數配對的淋巴細胞大量複製成抗體生產軍團，並留下長久的免疫記憶。</p>
<p><strong>1. 輔助 T 淋巴細胞激活 B 淋巴細胞 (C3.2.8)：</strong></p>
<ol>
<li>吞噬細胞（巨噬細胞）吞噬病原體，並把其<strong>抗原</strong>呈遞在自身表面。</li>
<li>帶有互補受體的<strong>輔助 T 淋巴細胞 (helper T-lymphocyte)</strong> 結合呈遞出來的抗原並被激活。</li>
<li>同時，表面帶有互補抗體的 <strong>B 淋巴細胞 (B-lymphocyte)</strong> 亦直接結合同一抗原。</li>
<li>已激活的輔助 T 淋巴細胞與配對的 B 淋巴細胞結合，並釋出化學訊號（細胞因子）<strong>激活</strong> B 淋巴細胞。</li>
</ol>
<p><strong>2. 克隆選擇與漿細胞 (C3.2.9)：</strong></p>
<p>被激活的 B 淋巴細胞反覆進行<strong>有絲分裂</strong>，即<strong>克隆選擇 (clonal selection)</strong> 與<strong>克隆擴增</strong>。當中大部分細胞分化為<strong>漿細胞 (plasma cells)</strong>（內含大量粗糙內質網與高爾基體），每秒合成並分泌大量特異性<strong>抗體</strong>。抗體是 Y 形蛋白質，其抗原結合位點能專一結合抗原，使病原體凝集、標記以便吞噬細胞吞噬，並中和毒素或阻擋病毒進入宿主細胞。</p>
<p><strong>3. 記憶細胞與長期免疫 (C3.2.10)：</strong></p>
<p>部分已複製的 B 淋巴細胞與輔助 T 淋巴細胞不會變成短壽命的漿細胞，而是作為<strong>記憶細胞 (memory cells)</strong> 留在血液與淋巴結多年。</p>
<ul>
<li><strong>初次反應 (primary response)：</strong>首次接觸抗原時，配對的淋巴細胞極少，需數天才能增殖，抗體濃度上升較慢，患者通常會出現病徵。</li>
<li><strong>再次反應 (secondary response)：</strong>當同一病原體再次入侵，大量記憶細胞能即時識別抗原並迅速分裂成漿細胞，產生<strong>快得多且多得多</strong>的抗體高峰，在病徵出現前消滅病原體（<strong>免疫</strong>）。</li>
</ul>
<p>在下方互動模擬器（分頁 1）探索初次與再次適應性免疫反應。</p>`
        ),
        examTip: L(
          "In extended answers, follow the chain: antigen displayed by phagocyte → helper T activated → activates matching B cell → clonal expansion by mitosis → plasma cells secrete specific antibodies → memory cells give faster, greater secondary response.",
          "記述問題では「食細胞による抗原提示 → ヘルパーT活性化 → B細胞活性化 → 体細胞分裂でクローン増殖 → 形質細胞が抗体分泌 → 記憶細胞による速く強い二次応答」の順で書きましょう。",
          "長答題請按連鎖次序作答：吞噬細胞呈遞抗原 → 激活輔助 T 細胞 → 激活配對 B 細胞 → 有絲分裂進行克隆擴增 → 漿細胞分泌特異抗體 → 記憶細胞帶來更快更強的再次反應。"
        )
      },

      /* ---------------------------------------------------------------- */
      {
        ref: "C3.2.11–12",
        ahl: false,
        heading: L(
          "HIV transmission and the development of AIDS",
          "HIVの感染経路とAIDSの発症",
          "HIV 的傳播途徑與愛滋病 (AIDS) 的發展"
        ),
        body: L(
          `<p><strong>HIV (Human Immunodeficiency Virus)</strong> is an enveloped single-stranded RNA virus (A2.3.2) that damages the immune system itself.</p>
<p><strong>Transmission in body fluids (C3.2.11):</strong></p>
<p>HIV breaks down rapidly outside the human body, so it is <em>not</em> transmitted by coughing, sharing food, touching, or mosquito bites. It passes from person to person only through infected <strong>body fluids</strong>: <strong>blood, semen, vaginal fluids and breast milk</strong>.</p>
<ul>
<li>Unprotected vaginal, anal or oral sexual intercourse (direct contact across mucous membranes).</li>
<li>Sharing contaminated needles or syringes (e.g. injecting drug use).</li>
<li>Transfusion of unscreened blood or blood products.</li>
<li>Mother-to-child transmission across the placenta, during childbirth, or through breast milk.</li>
</ul>
<p><strong>Infection of helper T-lymphocytes and AIDS (C3.2.12):</strong></p>
<ol>
<li>HIV specifically infects <strong>helper T-lymphocytes</strong>. Using the enzyme reverse transcriptase, the virus copies its RNA into DNA, integrates into the host genome, and uses the cell to make new HIV particles, destroying the helper T cell in the process.</li>
<li>For several years the body replaces lost helper T cells and makes anti-HIV antibodies (the symptomless HIV-positive phase), while the virus continues mutating rapidly (A2.3.6).</li>
<li>Eventually, helper T-cell numbers decline sharply. Without helper T-lymphocytes to activate B-lymphocytes, <strong>antibody production falls</strong> and adaptive immunity collapses.</li>
<li>This severe immunodeficiency is <strong>AIDS (Acquired Immunodeficiency Syndrome)</strong>. Patients develop normally harmless <strong>opportunistic infections</strong> (such as fungal pneumonia, tuberculosis or persistent diarrhoea) and rare <strong>cancers</strong> (such as Kaposi's sarcoma), which are often fatal if untreated.</li>
</ol>
<p class="note">Combination antiretroviral drug therapy (A2.3.6) suppresses HIV replication, preserves helper T-lymphocytes and prevents progression to AIDS.</p>`,
          `<p><strong>HIV（ヒト免疫不全ウイルス）</strong>はエンベロープをもつ一本鎖RNAウイルス (A2.3.2) であり、免疫系そのものを破壊します。</p>
<p><strong>体液による感染経路 (C3.2.11)：</strong></p>
<p>HIVは体外ではすぐに不活化するため、咳・食事の共有・握手・蚊に刺されることなどでは感染しません。感染者の<strong>体液</strong>——<strong>血液・精液・膣分泌液・母乳</strong>——を介してのみ感染します。</p>
<ul>
<li>コンドームを使用しない性交渉（粘膜を通じた接触）。</li>
<li>汚染された注射針やシリンジの共用。</li>
<li>検査されていない血液や血液製剤の輸血。</li>
<li>母子感染（胎盤・出産時・授乳）。</li>
</ul>
<p><strong>ヘルパーTリンパ球の破壊とAIDSの発症 (C3.2.12)：</strong></p>
<ol>
<li>HIVは<strong>ヘルパーTリンパ球 (helper T-lymphocytes)</strong> に特異的に感染します。逆転写酵素でRNAをDNAに写し、宿主の仕組みを使って新しいHIVを増殖させ、ヘルパーT細胞を破壊します。</li>
<li>数年間は新しいヘルパーT細胞が補われ抗HIV抗体も作られるため無症状の時期が続きますが、ウイルスは急速に変異しながら増殖を続けます (A2.3.6)。</li>
<li>やがて活性のあるヘルパーTリンパ球の数が大きく減少すると、Bリンパ球を活性化できなくなり、<strong>抗体産生が失われて</strong>獲得免疫が機能しなくなります。</li>
<li>この重い免疫不全状態が <strong>AIDS（後天性免疫不全症候群）</strong> です。健康な人なら発病しない<strong>日和見感染症 (opportunistic infections)</strong>（真菌性肺炎や結核など）やまれながんを発症し、治療しなければ命に関わります。</li>
</ol>
<p class="note">複数の抗レトロウイルス薬の併用療法 (A2.3.6) によりHIVの増殖を抑えれば、ヘルパーT細胞数を保ってAIDSの発症を防ぐことができます。</p>`,
          `<p><strong>人類免疫缺乏病毒 (HIV)</strong> 是一種具包膜的單鏈 RNA 病毒 (A2.3.2)，專門攻擊免疫系統本身。</p>
<p><strong>經體液傳播 (C3.2.11)：</strong></p>
<p>HIV 在人體外極易失活，因此<em>不會</em>經咳嗽、共餐、日常接觸或蚊叮傳播，只會透過受感染的<strong>體液</strong>——<strong>血液、精液、陰道分泌液和母乳</strong>——傳染他人：</p>
<ul>
<li>不安全性行為（經黏膜直接接觸）。</li>
<li>共用受污染的針筒或注射器。</li>
<li>輸入未經篩查的血液或血製品。</li>
<li>母嬰傳播（經胎盤、分娩過程或母乳餵哺）。</li>
</ul>
<p><strong>感染輔助 T 淋巴細胞與愛滋病 (AIDS) (C3.2.12)：</strong></p>
<ol>
<li>HIV 專門感染<strong>輔助 T 淋巴細胞 (helper T-lymphocytes)</strong>，利用逆轉錄酶把病毒 RNA 轉錄為 DNA，再操控宿主細胞製造新病毒並破壞輔助 T 細胞。</li>
<li>首數年體內仍能補充輔助 T 細胞並產生抗 HIV 抗體（無症狀 HIV 陽性階段），但病毒持續快速突變 (A2.3.6)。</li>
<li>最終輔助 T 淋巴細胞數量持續急跌，無法激活 B 淋巴細胞，導致<strong>抗體生產失效</strong>及適應性免疫崩潰。</li>
<li>這種嚴重免疫缺陷稱為<strong>愛滋病 (AIDS，後天免疫缺乏症候群)</strong>。患者會染上一般人不會患上的嚴重<strong>機會性感染 (opportunistic infections)</strong>（如真菌性肺炎、結核病、持續腹瀉）及罕見癌症，若無治療往往致命。</li>
</ol>
<p class="note">使用多種抗逆轉錄病毒藥物合併療法 (A2.3.6) 可抑制 HIV 複製，保護輔助 T 細胞並阻止發展成愛滋病。</p>`
        )
      },

      /* ---------------------------------------------------------------- */
      {
        ref: "C3.2.13",
        ahl: false,
        heading: L(
          "Antibiotics: blocking bacterial processes, not viral infections",
          "抗生物質が細菌に効き、ウイルスに効かない理由",
          "抗生素如何阻斷細菌過程但對病毒無效"
        ),
        body: L(
          `<p><span class="term">Antibiotics</span> are chemicals (originally discovered from saprotrophic fungi such as <em>Penicillium</em> and soil bacteria, C4.1.18) that treat bacterial infections by blocking structures or metabolic processes found in <strong>prokaryotic bacterial cells</strong> but <em>absent</em> in eukaryotic human cells:</p>
<ul>
<li><strong>Bacterial cell wall synthesis:</strong> antibiotics such as penicillin block enzymes that cross-link the peptidoglycan cell wall, causing dividing bacteria to burst by osmosis. Human cells have no cell wall, so they are unharmed.</li>
<li><strong>Prokaryotic 70S ribosomes:</strong> antibiotics such as tetracycline bind bacterial 70S ribosomes and stop protein synthesis without blocking the larger 80S cytoplasmic ribosomes of eukaryotic cells.</li>
<li><strong>Bacterial enzymes:</strong> some antibiotics inhibit bacterial DNA-copying enzymes or metabolic pathways that synthesise nutrients humans obtain from food.</li>
</ul>
<p><strong>Why antibiotics fail against viruses:</strong> viruses are non-cellular (A2.3.1). They have <strong>no peptidoglycan cell wall</strong>, <strong>no 70S ribosomes</strong>, and <strong>no metabolism of their own</strong>. Instead, a virus replicates inside a host cell by using the host's eukaryotic 80S ribosomes, enzymes and ATP. Taking antibiotics for viral diseases such as influenza, the common cold or COVID-19 cannot stop the virus and only wastes the drug and drives bacterial resistance.</p>`,
          `<p><strong>抗生物質 (antibiotics)</strong> は（もともとアオカビ <em>Penicillium</em> などの腐生菌や土壌細菌から見つかった化学物質で、C4.1.18）、<strong>原核生物である細菌</strong>にはあるが真核生物であるヒトの細胞には<em>ない</em>構造や代謝過程を阻害して細菌感染症を治療します。</p>
<ul>
<li><strong>細菌の細胞壁合成：</strong>ペニシリンなどはペプチドグリカン細胞壁の架橋酵素を阻害し、分裂中の細菌を浸透圧で破裂させます。ヒトの細胞には細胞壁がないため無害です。</li>
<li><strong>原核型の70Sリボソーム：</strong>テトラサイクリンなどは細菌の70Sリボソームに結合してタンパク質合成を止めますが、ヒトの細胞質の80Sリボソームには影響しません。</li>
<li><strong>細菌特有の酵素：</strong>細菌のDNA複製酵素や独自の代謝経路を阻害する抗生物質もあります。</li>
</ul>
<p><strong>抗生物質がウイルスに効かない理由：</strong>ウイルスは非細胞性であり (A2.3.1)、<strong>細胞壁も 70Sリボソームも独自の代謝ももっていません</strong>。ウイルスは宿主であるヒト細胞の 80Sリボソーム、酵素、ATPを乗っ取って増殖するため、抗生物質には標的がありません。インフルエンザ、風邪、COVID-19 などのウイルス性疾患に抗生物質を使っても効果はなく、耐性菌を増やす原因にしかなりません。</p>`,
          `<p><strong>抗生素 (antibiotics)</strong> 是源自青黴菌 (<em>Penicillium</em>) 等腐生真菌或土壤細菌的化學物質 (C4.1.18)，透過阻斷<strong>原核細菌細胞</strong>獨有、而真核人類細胞<em>沒有</em>的結構或代謝過程來治療細菌感染：</p>
<ul>
<li><strong>細菌細胞壁合成：</strong>青黴素等抗生素阻斷肽聚糖細胞壁的交聯反應，使分裂中的細菌因滲透吸水而脹破；人類細胞沒有細胞壁，故不受傷害。</li>
<li><strong>原核 70S 核糖體：</strong>四環素等抗生素結合細菌的 70S 核糖體並停止蛋白質合成，而不影響真核細胞質中的 80S 核糖體。</li>
<li><strong>細菌特有酶系：</strong>部分抗生素抑制細菌特有的 DNA 複製酶或代謝途徑。</li>
</ul>
<p><strong>為何抗生素對病毒無效：</strong>病毒屬非細胞結構 (A2.3.1)，<strong>沒有肽聚糖細胞壁、沒有 70S 核糖體，也沒有自身代謝</strong>。病毒完全依賴宿主真核細胞的 80S 核糖體、酶與 ATP 進行複製。對流感、普通感冒或 COVID-19 等病毒感染服用抗生素不但無法殺滅病毒，更會加速細菌產生耐藥性。</p>`
        )
      },

      /* ---------------------------------------------------------------- */
      {
        ref: "C3.2.14",
        ahl: false,
        heading: L(
          "Evolution of multi-drug antibiotic resistance in bacteria",
          "多剤耐性菌の進化",
          "致病細菌多重抗生素耐藥性的演化"
        ),
        body: L(
          `<p>Some strains of pathogenic bacteria have evolved resistance to multiple antibiotics, making infections much harder to treat (for example <strong>MRSA</strong>, methicillin-resistant <em>Staphylococcus aureus</em>). This is a clear example of <strong>natural selection</strong> (D4.1):</p>
<ol>
<li><strong>Random genetic variation:</strong> random <strong>mutations</strong> in bacterial DNA (or uptake of resistance genes on <strong>plasmids</strong> transferred from other bacteria) occasionally produce a cell able to survive an antibiotic — for instance by making an enzyme that breaks down the drug or a pump that expels it.</li>
<li><strong>Selection pressure:</strong> when a patient takes an antibiotic, susceptible bacteria are killed, while any resistant variants survive.</li>
<li><strong>Survival and reproduction:</strong> freed from competition, the surviving resistant bacteria multiply rapidly by binary fission and pass the resistance allele or plasmid to their offspring. Over generations, the population becomes dominated by resistant bacteria.</li>
</ol>
<p><strong>Human practices that speed up multi-drug resistance:</strong></p>
<ul>
<li><strong>Overuse and misuse:</strong> prescribing antibiotics for viral infections or adding antibiotics routinely to livestock feed creates constant selection pressure.</li>
<li><strong>Incomplete courses:</strong> stopping antibiotics early once symptoms ease kills only the weakest bacteria and leaves partially resistant survivors alive to multiply and accumulate further mutations or resistance plasmids.</li>
</ul>`,
          `<p>複数の抗生物質に耐性をもつ病原細菌（例：<strong>MRSA</strong>＝メチシリン耐性黄色ブドウ球菌）が出現し、治療が難しくなっています。これは<strong>自然選択 (natural selection)</strong>（D4.1）の典型例です。</p>
<ol>
<li><strong>ランダムな遺伝的変異：</strong>細菌DNAの<strong>突然変異</strong>、または他の細菌からの<strong>プラスミド (plasmid)</strong> による耐性遺伝子の取り込みがランダムに起こり、抗生物質を分解する酵素や薬を排出するポンプをもつ耐性菌がまれに生じます。</li>
<li><strong>選択圧：</strong>抗生物質を使用すると、感受性の細菌は死滅し、耐性をもつ細菌だけが生き残ります。</li>
<li><strong>生存と増殖：</strong>競争相手がいなくなった耐性菌は二分裂で急速に増え、耐性対立遺伝子やプラスミドを子孫に伝えます。こうして集団全体に耐性菌が広がります。</li>
</ol>
<p><strong>多剤耐性を加速させる人間の行動：</strong></p>
<ul>
<li><strong>過剰使用・誤用：</strong>ウイルス感染に対する不必要な処方や、家畜の飼料への日常的な添加により、強い選択圧がかかり続けます。</li>
<li><strong>服用の途中中断：</strong>症状が軽くなったからと処方を途中でやめると、弱い菌だけが死に、やや耐性のある菌が生き残って増え、さらに別の薬への耐性変異やプラスミドを蓄積してしまいます。</li>
</ul>`,
          `<p>部分致病細菌已演化出對多種抗生素的耐藥性，令感染極難治療（例如 <strong>MRSA</strong>，耐甲氧西林金黃葡萄球菌）。這是<strong>自然選擇 (natural selection)</strong> (D4.1) 的典型例子：</p>
<ol>
<li><strong>隨機遺傳變異：</strong>細菌 DNA 發生隨機<strong>突變</strong>，或透過細菌間轉移的<strong>質粒 (plasmids)</strong> 獲得耐藥基因，偶然產生能抵抗抗生素的個體（例如製造分解藥物的酶或把藥物泵出細胞的泵）。</li>
<li><strong>選擇壓力：</strong>使用抗生素時，不具耐藥性的細菌死亡，帶有耐藥性的變異株則存活下來。</li>
<li><strong>存活與繁殖：</strong>失去競爭者的耐藥細菌藉二分裂迅速繁殖，把耐藥等位基因或質粒傳給後代，使耐藥細菌在種羣中佔主導。</li>
</ol>
<p><strong>加速多重耐藥性出現的人類行為：</strong></p>
<ul>
<li><strong>濫用與誤用：</strong>在病毒感染時誤服抗生素，或在禽畜飼料中常規添加抗生素，持續施加選擇壓力。</li>
<li><strong>未完成整個療程：</strong>症狀一減輕便停藥，只殺死了最弱的細菌，留下具部分耐藥性的細菌繼續繁殖並累積更多耐藥突變或質粒。</li>
</ul>`
        ),
        examTip: L(
          "Never write that 'patients become immune to antibiotics' or that 'bacteria mutate in order to survive'. Say mutations and plasmid transfer happen randomly, and antibiotics act as a selection pressure favouring resistant bacteria.",
          "「人が抗生物質に免疫をもつ」や「細菌が生き残るために変異する」と書いてはいけません。「突然変異やプラスミド移動はランダムに起こり、抗生物質が選択圧となって耐性菌が有利になる」と書きましょう。",
          "切勿寫「人體對抗生素產生免疫」或「細菌為了生存而突變」。正確說法是：突變和質粒轉移隨機發生，抗生素作為選擇壓力篩選出耐藥細菌。"
        )
      },

      /* ---------------------------------------------------------------- */
      {
        ref: "C3.2.15",
        ahl: false,
        heading: L(
          "Zoonoses: infectious diseases transferred from other species",
          "人獣共通感染症：他の種からヒトへ移る感染症",
          "人畜共患病：由其他物種傳給人類的傳染病"
        ),
        body: L(
          `<p>A <span class="term">zoonosis</span> (plural: <strong>zoonoses</strong>) is an infectious disease caused by a pathogen that can transfer naturally to humans from non-human vertebrate species. Pathogens cross species barriers when human–animal contact is close or when mutations allow a pathogen to bind human cell-surface receptors.</p>
<p>Four required IB examples of zoonoses:</p>
<table>
<tr><th>Zoonosis</th><th>Pathogen type</th><th>Animal source / vector</th><th>Main transfer route to humans</th></tr>
<tr><td><strong>Rabies</strong></td><td>Virus (RNA virus)</td><td>Infected mammals (dogs, bats, foxes, raccoons)</td><td>Infected saliva entering a wound via an animal bite or scratch; attacks the nervous system</td></tr>
<tr><td><strong>Bovine tuberculosis</strong></td><td>Bacterium (<em>Mycobacterium bovis</em>)</td><td>Cattle (and wildlife such as badgers or deer)</td><td>Drinking unpasteurised milk/dairy or inhaling respiratory aerosols from infected cattle</td></tr>
<tr><td><strong>Japanese encephalitis</strong></td><td>Virus (RNA flavivirus)</td><td>Waterbirds (reservoir) &amp; pigs (amplifying host); <em>Culex</em> mosquito vector</td><td>Bite of an infected mosquito transferring the virus from pigs/birds to humans; causes brain inflammation</td></tr>
<tr><td><strong>COVID-19</strong></td><td>Virus (SARS-CoV-2 coronavirus)</td><td>Animal reservoir (bats; likely an intermediate mammal)</td><td>Initial animal-to-human spillover followed by rapid human-to-human respiratory droplets and aerosols</td></tr>
</table>
<p>Animal reservoirs make zoonoses difficult to eradicate, because the pathogen persists in wild or farmed animals even when human cases are controlled.</p>`,
          `<p><strong>人獣共通感染症 (zoonosis)</strong> とは、ヒト以外の脊椎動物からヒトへ自然に移る病原体による感染症のことです。人と動物の接触が密接な場合や、突然変異で病原体がヒト細胞の受容体に結合できるようになった場合に、種の壁を越えて感染が起こります。</p>
<p>IBシラバスで必須となる4つの例：</p>
<table>
<tr><th>人獣共通感染症</th><th>病原体の種類</th><th>動物宿主・媒介者</th><th>ヒトへの主な感染経路</th></tr>
<tr><td><strong>狂犬病 (rabies)</strong></td><td>ウイルス（RNAウイルス）</td><td>イヌ・コウモリ・キツネなどの哺乳類</td><td>咬傷や引っかき傷から唾液中のウイルスが侵入し、中枢神経系を侵す</td></tr>
<tr><td><strong>ウシ型結核 (bovine tuberculosis)</strong></td><td>細菌（ウシ型結核菌 <em>Mycobacterium bovis</em>）</td><td>ウシ（およびアナグマ・シカなどの野生動物）</td><td>未殺菌の生乳・乳製品の摂取、または感染したウシの飛沫・エアロゾルの吸入</td></tr>
<tr><td><strong>日本脳炎 (Japanese encephalitis)</strong></td><td>ウイルス（RNAウイルス）</td><td>水鳥（自然宿主）・ブタ（増幅動物）／コガタアカイエカなどの蚊が媒介</td><td>感染した蚊に刺されてヒトへ感染し、脳炎を引き起こす</td></tr>
<tr><td><strong>COVID-19</strong></td><td>ウイルス（SARS-CoV-2 コロナウイルス）</td><td>動物宿主（コウモリ、および中間宿主とみられる哺乳類）</td><td>動物からヒトへのスピルオーバー後、呼吸器飛沫・エアロゾルでヒトからヒトへ急速に拡大</td></tr>
</table>
<p>動物という病原巣（リザーバー）が存在するため、ヒトの患者を抑えても動物集団に病原体が残り、根絶が難しくなります。</p>`,
          `<p><strong>人畜共患病 (zoonosis)</strong> 是指由非人類脊椎動物天然傳播給人類的病原體所引起的傳染病。當人畜接觸頻繁，或突變令病原體能結合人類細胞受體時，病原體便會跨越物種屏障。</p>
<p>IB 課程必須認識的四個例子：</p>
<table>
<tr><th>人畜共患病</th><th>病原體類別</th><th>動物來源／媒介</th><th>傳給人類的主要途徑</th></tr>
<tr><td><strong>狂犬病 (rabies)</strong></td><td>病毒（RNA 病毒）</td><td>受感染哺乳動物（狗、蝙蝠、狐狸等）</td><td>經動物咬傷或抓傷，令含病毒的唾液進入傷口；攻擊中樞神經系統</td></tr>
<tr><td><strong>牛結核病 (bovine tuberculosis)</strong></td><td>細菌（牛分枝桿菌 <em>Mycobacterium bovis</em>）</td><td>牛隻（及獾、鹿等野生動物）</td><td>飲用未經巴斯德消毒的生乳或乳製品，或吸入患病牛隻的呼吸道飛沫／氣溶膠</td></tr>
<tr><td><strong>日本腦炎 (Japanese encephalitis)</strong></td><td>病毒（RNA 黃病毒）</td><td>水鳥（天然宿主）及豬隻（擴增宿主）；由庫蚊（蚊媒）傳播</td><td>受感染的蚊叮咬人類並傳入病毒，引起腦部發炎（腦炎）</td></tr>
<tr><td><strong>COVID-19</strong></td><td>病毒（SARS-CoV-2 冠狀病毒）</td><td>動物宿主（蝙蝠；可能經中間哺乳類宿主）</td><td>最初由動物外溢傳人，其後經呼吸道飛沫與氣溶膠在人群中快速傳播</td></tr>
</table>
<p>由於野生或飼養動物成為病原體儲存庫，即使人類病例減少，人畜共患病亦難以徹底根除。</p>`
        )
      },

      /* ---------------------------------------------------------------- */
      {
        ref: "C3.2.16–17",
        ahl: false,
        widget: "immune-response",
        widgetOptions: { tab: 1 },
        heading: L(
          "Vaccines, immunisation and herd immunity",
          "ワクチン・予防接種・集団免疫",
          "疫苗、免疫接種與群體免疫"
        ),
        body: L(
          `<p>A <span class="term">vaccine</span> provides <strong>artificial active immunity</strong> by training the adaptive immune system safely before the person meets the dangerous live pathogen (C3.2.16).</p>
<ul>
<li><strong>What is in a vaccine:</strong> a harmless version of the pathogen's <strong>antigens</strong> — for example killed (inactivated) pathogens, weakened (attenuated) strains, purified surface protein subunits, or <strong>mRNA</strong> instructions that host cells temporarily translate into a viral surface protein (such as the SARS-CoV-2 spike protein).</li>
<li><strong>How immunisation works:</strong> phagocytes and helper T-lymphocytes recognise the vaccine antigen and activate matching B-lymphocytes, triggering clonal expansion, antibody production and — crucially — long-lived <strong>memory cells</strong> without causing severe illness.</li>
<li><strong>Protection on later exposure:</strong> if the real pathogen enters the body months or years later, memory cells mount an immediate, massive <strong>secondary response</strong>, clearing the infection before symptoms develop. Some diseases require booster doses or updated vaccines when viral antigens mutate rapidly (A2.3.6).</li>
</ul>
<p><strong>Herd immunity and epidemic prevention (C3.2.17):</strong></p>
<p>An <strong>epidemic</strong> is a rapid rise in cases within a population or region (a <strong>pandemic</strong> spreads worldwide). When a high enough percentage of a population is immune through vaccination, <span class="term">herd immunity</span> is achieved:</p>
<ul>
<li>An infected person rarely encounters a susceptible host, so <strong>chains of transmission are broken</strong> and outbreaks die out.</li>
<li>Herd immunity protects <strong>vulnerable individuals who cannot be vaccinated</strong>, including newborn babies, pregnant people in certain situations, and immunocompromised patients.</li>
<li>If vaccination coverage drops below the herd-immunity threshold, pockets of unvaccinated people allow epidemics to return (e.g. measles outbreaks).</li>
</ul>
<p>Switch to Tab 2 of the interactive simulation below to test how vaccination coverage controls pathogen spread and protects unvaccinated individuals.</p>`,
          `<p><strong>ワクチン (vaccine)</strong> は、危険な生の病原体に出会う前に獲得免疫系を安全に訓練することで、<strong>能動免疫（人工免疫）</strong>を与える仕組みです (C3.2.16)。</p>
<ul>
<li><strong>ワクチンの成分：</strong>病原性をなくした無害な<strong>抗原</strong>（不活化病原体、弱毒化株、精製された表面タンパク質、あるいはヒトの細胞が一時的にウイルス表面タンパク質を翻訳する <strong>mRNA</strong> など）が含まれます。</li>
<li><strong>免疫獲得の流れ：</strong>食細胞とヘルパーTリンパ球がワクチンの抗原を認識し、適合するBリンパ球を活性化してクローン増殖と抗体産生を起こし、重篤な発症なしに<strong>記憶細胞 (memory cells)</strong> をつくります。</li>
<li><strong>再曝露時の防御：</strong>その後、本物の病原体が侵入すると、記憶細胞が即座に強力な<strong>二次応答</strong>を起こし、発症する前に病原体を排除します。変異が速いウイルス (A2.3.6) や免疫の減衰に対しては、追加接種（ブースター）やワクチンの更新が必要です。</li>
</ul>
<p><strong>集団免疫と流行の防止 (C3.2.17)：</strong></p>
<p>ある地域で感染症が急速に広がることを<strong>流行 (epidemic)</strong>（世界規模の拡大を<strong>パンデミック (pandemic)</strong>）といいます。ワクチン接種により十分な割合の人が免疫をもつと、<strong>集団免疫 (herd immunity)</strong> が成立します。</p>
<ul>
<li>感染者が未免疫の宿主にほとんど出会わなくなるため、<strong>感染の連鎖が断ち切られ</strong>、流行が終息します。</li>
<li>集団免疫は、新生児や免疫不全患者など<strong>ワクチンを接種できない弱い立場の人</strong>も間接的に守ります。</li>
<li>接種率が閾値を下回ると、未接種者の間で麻疹などの流行が再び起こりやすくなります。</li>
</ul>
<p>下のインタラクティブ教材（タブ2）で、接種率と集団免疫の効果を試してみましょう。</p>`,
          `<p><strong>疫苗 (vaccine)</strong> 在人體尚未接觸危險的活病原體前，安全地訓練適應性免疫系統，從而提供<strong>人工主動免疫</strong> (C3.2.16)。</p>
<ul>
<li><strong>疫苗成分：</strong>含無害的病原體<strong>抗原</strong>——例如已殺滅（滅活）病原體、減毒株、純化的表面蛋白亞單位，或讓人體細胞短暫翻譯出病毒表面蛋白（如 SARS-CoV-2 刺突蛋白）的 <strong>mRNA</strong>。</li>
<li><strong>免疫接種機制：</strong>吞噬細胞與輔助 T 淋巴細胞識別疫苗抗原並激活配對的 B 淋巴細胞，引發克隆擴增與抗體分泌，最重要的是在不引致嚴重疾病下保留<strong>記憶細胞 (memory cells)</strong>。</li>
<li><strong>日後遇上真病原體：</strong>數月或數年後若真病原體入侵，記憶細胞會立即引發強大的<strong>再次反應</strong>，在病徵出現前清除感染。當抗體水平下降或病毒快速突變時 (A2.3.6)，便需要加強劑或更新疫苗。</li>
</ul>
<p><strong>群體免疫與預防流行病 (C3.2.17)：</strong></p>
<p>傳染病在地區種羣中迅速擴散稱為<strong>流行病 (epidemic)</strong>（跨洲及全球擴散稱為<strong>大流行 pandemic</strong>）。當人口中足夠高比例因接種疫苗而免疫時，便能達致<strong>群體免疫 (herd immunity)</strong>：</p>
<ul>
<li>受感染者極少遇上未免疫的易感宿主，<strong>傳播鏈因而中斷</strong>，疫情逐漸消退。</li>
<li>群體免疫保護<strong>無法接種疫苗的脆弱人群</strong>，例如新生嬰兒或免疫系統受損的病人。</li>
<li>若接種率跌破群體免疫門檻，未接種人群便會再度爆發流行病（例如麻疹復發）。</li>
</ul>
<p>在下方互動模擬器（分頁 2）調校疫苗接種率，觀察群體免疫如何阻斷傳染病擴散。</p>`
        )
      },

      /* ---------------------------------------------------------------- */
      {
        ref: "C3.2.18",
        ahl: false,
        heading: L(
          "Evaluating COVID-19 pandemic data",
          "COVID-19 パンデミックに関するデータの評価",
          "評估 COVID-19 大流行數據"
        ),
        body: L(
          `<p>Evaluating public-health data from the COVID-19 pandemic requires both accurate calculations and critical analysis of study design and bias.</p>
<p><strong>1. Percentage change vs percentage difference:</strong></p>
<ul>
<li><strong>Percentage change</strong> compares a new value against a specific <em>starting / baseline</em> value:<br>
<code>Percentage change = ((New value − Original value) ÷ Original value) × 100%</code><br>
A drop from 80 to 20 hospitalisations per 100 000 is <code>((20 − 80) ÷ 80) × 100% = −75%</code> (a 75% decrease).</li>
<li><strong>Percentage difference</strong> compares two values symmetrically when neither is a "before" baseline, dividing the absolute difference by their <em>mean</em>:<br>
<code>Percentage difference = (|Value A − Value B| ÷ ((Value A + Value B) ÷ 2)) × 100%</code></li>
<li><strong>Do not confuse percentage change with percentage points:</strong> if test positivity drops from 20% to 10%, that is a 10 <em>percentage-point</em> fall, which is a <code>−50%</code> percentage change.</li>
</ul>
<p><strong>2. Evaluating pandemic trends, vaccine efficacy and bias:</strong></p>
<ul>
<li><strong>Testing bias:</strong> confirmed case counts depend on how many tests are done and who gets tested (asymptomatic infections are often missed); excess mortality or per-100 000 hospitalisation rates are often more reliable.</li>
<li><strong>Confounding variables:</strong> lockdowns, mask rules, seasonal behaviour and new viral variants (e.g. Omicron) often change at the same time as vaccine rollouts, so correlation in raw time-series data does not prove a single cause.</li>
<li><strong>Simpson's paradox / age confounding:</strong> older people were prioritised first for vaccination and have higher baseline risk of severe illness. Comparing unstratified ("crude") totals without separating age groups can make vaccines appear less effective than age-stratified data show.</li>
<li><strong>Randomised controlled trials (RCTs) vs observational data:</strong> RCTs randomly assign participants to vaccine or placebo groups to minimise selection bias, whereas observational data require matching for age, health and exposure.</li>
</ul>`,
          `<p>COVID-19 パンデミックの公衆衛生データを評価するには、正確な計算と、調査デザイン・バイアスの批判的な検討の両方が必要です。</p>
<p><strong>1. 変化率 (percentage change) とパーセント差 (percentage difference)：</strong></p>
<ul>
<li><strong>変化率</strong>は、基準となる<em>元の値</em>に対する新しい値の変化割合を表します。<br>
<code>変化率 = ((新しい値 − 元の値) ÷ 元の値) × 100%</code><br>
10万人あたりの入院数が80から20に減った場合、<code>((20 − 80) ÷ 80) × 100% = −75%</code>（75%減少）です。</li>
<li><strong>パーセント差</strong>は、どちらも基準ではない2つの値を対称的に比べる際に、差の絶対値を2つの値の<em>平均</em>で割ります。<br>
<code>パーセント差 = (|A − B| ÷ ((A + B) ÷ 2)) × 100%</code></li>
<li><strong>変化率とパーセントポイントの混同に注意：</strong>陽性率が20%から10%に下がったとき、差は10パーセントポイントですが、変化率は <code>−50%</code> です。</li>
</ul>
<p><strong>2. 流行の傾向・ワクチン有効性・バイアスの評価：</strong></p>
<ul>
<li><strong>検査バイアス：</strong>陽性者数は検査数や対象者によって左右されます（無症状感染は見逃されやすい）。超過死亡や人口10万人あたり入院率の方が信頼できる場合があります。</li>
<li><strong>交絡変数：</strong>行動制限、マスク着用、季節変動、新しい変異株の出現などがワクチン接種と同時に変化するため、単純な時系列の相関だけでは因果関係を断定できません。</li>
<li><strong>年齢構成による交絡（シンプソンのパラドックス）：</strong>重症化リスクの高い高齢者が優先的に接種を受けた場合、年齢層を分けずに粗死亡率を比べると、ワクチンの効果が実際より低く見えることがあります。</li>
<li><strong>無作為化比較試験 (RCT) と観察データ：</strong>RCTは接種群とプラセボ群を無作為に分けて選択バイアスを抑えますが、観察データでは年齢・基礎疾患・曝露機会の違いに注意が必要です。</li>
</ul>`,
          `<p>評估 COVID-19 大流行的公共衞生數據，需要準確的百分比計算，以及對研究設計與偏差的批判性分析。</p>
<p><strong>1. 百分比變化 (percentage change) 與百分比差異 (percentage difference)：</strong></p>
<ul>
<li><strong>百分比變化</strong>以特定<em>原有／基線數值</em>為分母比較新數值：<br>
<code>百分比變化 = ((新數值 − 原數值) ÷ 原數值) × 100%</code><br>
例如每 10 萬人住院率由 80 降至 20，百分比變化為 <code>((20 − 80) ÷ 80) × 100% = −75%</code>（減少 75%）。</li>
<li><strong>百分比差異</strong>對稱比較兩個獨立數值（兩者皆非前後基線），把差值除以兩者之<em>平均值</em>：<br>
<code>百分比差異 = (|數值 A − 數值 B| ÷ ((數值 A + 數值 B) ÷ 2)) × 100%</code></li>
<li><strong>切勿混淆百分比變化與百分點：</strong>若檢測陽性率由 20% 跌至 10%，這是下跌 10 個<em>百分點</em>，但百分比變化是 <code>−50%</code>。</li>
</ul>
<p><strong>2. 評估疫情趨勢、疫苗效力與數據偏差：</strong></p>
<ul>
<li><strong>檢測偏差：</strong>確診個案受檢測量與政策影響（無症狀者常被遺漏）；每 10 萬人住院率或超額死亡率往往較確診數可靠。</li>
<li><strong>混雜變量：</strong>封控措施、佩戴口罩、季節因素及新變異株（如 Omicron）常與疫苗接種同期變化，單靠時間序列相關性不能證明單一因果。</li>
<li><strong>年齡混雜（辛普森悖論）：</strong>高齡及高風險人士最先接種疫苗，若不按年齡分層而直接比較整體粗死亡率，會低估疫苗的真實保護效力。</li>
<li><strong>隨機對照試驗 (RCT) 與觀察性數據：</strong>RCT 隨機分配疫苗組與安慰劑組以減少選擇偏差；觀察性數據則須校正年齡、健康狀況及接觸風險等差異。</li>
</ul>`
        ),
        examTip: L(
          "Check which denominator is asked: percentage change divides by the original value; percentage difference divides by the mean of the two values. In evaluation answers, name specific biases (testing rate, unstratified age, confounding interventions).",
          "分母を確認しましょう。変化率は「元の値」、パーセント差は「2値の平均」で割ります。評価問題では具体的なバイアス（検査率、年齢未層別化、交絡因子）を明記します。",
          "留意分母：百分比變化除以原數值；百分比差異除以兩者的平均值。在評價題中，具體指出偏差來源（檢測率、未按年齡分層、其他干預措施混雜）。"
        )
      }
    ],

    natureOfScience: [
      L(
        "Risk and benefit evaluation in vaccination: public-health decisions weigh rare adverse side effects of a vaccine against the far greater risks of severe illness, long-term complications, death and transmission during an epidemic.",
        "ワクチン接種におけるリスクと利益の評価：公衆衛生上の判断では、まれな副反応のリスクと、感染症流行による重症化・後遺症・死亡・感染拡大というはるかに大きなリスクを比較衡量します。",
        "疫苗接種的風險與利益評估：公共衞生決策必須權衡極罕見的疫苗不良反應風險，與傳染病引致的重症、長期後遺症、死亡及社區傳播等遠大得多的風險。"
      ),
      L(
        "Interpreting pandemic data objectively: scientists scrutinise sample sizes, testing bias, age stratification and confounding variables when evaluating epidemiological claims and vaccine efficacy.",
        "パンデミックデータの客観的解釈：疫学的主張やワクチンの有効性を評価する際、科学者は標本サイズ、検査バイアス、年齢層別化、交絡変数を精査します。",
        "客觀解讀大流行數據：評估流行病學數據與疫苗效力時，科學家必須審視樣本大小、檢測偏差、年齡分層及混雜變量。"
      ),
      L(
        "Antibiotic stewardship: evidence-based prescribing, completing full courses and restricting routine agricultural antibiotic use are global responsibilities required to slow the evolution of multi-drug-resistant bacteria.",
        "抗菌薬の適正使用（スチュワードシップ）：根拠に基づく処方、処方日数の遵守、家畜への日常的な使用制限は、多剤耐性菌の進化を遅らせるための国際的責任です。",
        "抗生素管理 (antibiotic stewardship)：循證處方、完成整個療程及限制農業常規使用抗生素，是減緩多重耐藥菌演化的全球責任。"
      )
    ],

    keyTerms: [
      {
        term: L("pathogen", "病原体", "病原體"),
        def: L(
          "An organism or virus that enters a host and causes an infectious disease.",
          "宿主に侵入して感染症を引き起こす生物またはウイルス。",
          "進入宿主並引起傳染病的生物或病毒。"
        ),
        ahl: false
      },
      {
        term: L("mucous membrane", "粘膜", "黏膜"),
        def: L(
          "Moist epithelial lining of internal tracts (airways, gut, reproductive tract) that traps pathogens in sticky mucus and uses cilia or enzymes such as lysozyme.",
          "気道・消化管・生殖器などの内面を覆う湿った上皮層。粘液で病原体を捕らえ、線毛やリゾチームなどの酵素で防御する。",
          "覆蓋體內通道（呼吸道、消化道、生殖道）的濕潤表層組織，藉黏稠黏液困住病原體，並利用纖毛或溶菌酶等防禦。"
        ),
        ahl: false
      },
      {
        term: L("fibrin", "フィブリン", "纖維蛋白"),
        def: L(
          "Insoluble protein threads formed from soluble plasma fibrinogen (catalysed by thrombin) that weave a mesh trapping blood cells to clot a wound.",
          "トロンビンの触媒によって可溶性フィブリノーゲンから作られる不溶性タンパク質繊維。網目をつくって血球を絡め取り血餅を形成する。",
          "在凝血酶催化下由可溶性纖維蛋白原轉化而成的不溶性蛋白質絲，形成網狀結構困住血細胞以封閉傷口。"
        ),
        ahl: false
      },
      {
        term: L("innate immune system", "自然免疫系", "先天免疫系統"),
        def: L(
          "Immediate, non-specific defence present from birth (barriers and phagocytes) that shows no immunological memory.",
          "生まれつき備わる即時的・非特異的な防御系（障壁や食細胞）。免疫記憶をもたない。",
          "與生俱來、即時反應且非特異性的防禦系統（屏障與吞噬細胞），沒有免疫記憶。"
        ),
        ahl: false
      },
      {
        term: L("adaptive immune system", "獲得免疫系", "適應性免疫系統"),
        def: L(
          "Antigen-specific defence mediated by lymphocytes (T and B cells) and antibodies; slower on first exposure but builds long-term memory.",
          "リンパ球（T細胞・B細胞）と抗体が担う抗原特異的な防御系。初回は遅いが長期的な免疫記憶を形成する。",
          "由淋巴細胞（T 與 B 細胞）與抗體介導的抗原特異性防禦系統；首次反應較慢但會建立長期免疫記憶。"
        ),
        ahl: false
      },
      {
        term: L("phagocyte", "食細胞", "吞噬細胞"),
        def: L(
          "White blood cell (e.g. macrophage or neutrophil) that squeezes out of capillaries, engulfs pathogens by endocytosis into a phagosome, and digests them with lysosomal enzymes.",
          "毛細血管をすり抜け、エンドサイトーシスで病原体を食胞に取り込み、リソソーム酵素で消化する白血球（マクロファージや好中球など）。",
          "能穿出微血管、以內吞作用把病原體吞入吞噬體，並藉溶酶體酶將其消化的白血球（如巨噬細胞、嗜中性白血球）。"
        ),
        ahl: false
      },
      {
        term: L("antigen", "抗原", "抗原"),
        def: L(
          "A molecule (typically a cell-surface glycoprotein or protein) recognised as non-self that triggers a specific immune response and antibody production.",
          "非自己と認識されたときに特異的な免疫応答と抗体産生を引き起こす分子（主に細胞表面の糖タンパク質やタンパク質）。",
          "被識別為非我時能觸發特異性免疫反應並刺激產生抗體的分子（通常為細胞表面的糖蛋白或蛋白質）。"
        ),
        ahl: false
      },
      {
        term: L("agglutination", "凝集", "凝集"),
        def: L(
          "Clumping together of cells or pathogens by antibodies binding antigens on multiple targets (e.g. mismatched red blood cells before haemolysis).",
          "抗体が複数の標的の抗原に結合して塊にすること（不適合輸血での赤血球凝集など）。",
          "抗體同時結合多個目標表面的抗原，使其聚集成團（如不配合輸血時紅血球先凝集再發生溶血）。"
        ),
        ahl: false
      },
      {
        term: L("antibody", "抗体", "抗體"),
        def: L(
          "A specific Y-shaped globular protein secreted by plasma cells that binds a matching antigen to agglutinate, opsonise or neutralise pathogens.",
          "形質細胞が分泌するY字型の特異的球状タンパク質。適合する抗原に結合して凝集・オプソニン化・中和を行う。",
          "由漿細胞分泌的 Y 形特異性球狀蛋白，與相配抗原結合以使病原體凝集、標記吞噬或中和毒性。"
        ),
        ahl: false
      },
      {
        term: L("helper T-lymphocyte", "ヘルパーTリンパ球", "輔助 T 淋巴細胞"),
        def: L(
          "Lymphocyte that recognises antigens displayed by phagocytes and activates matching B-lymphocytes; destroyed by HIV in AIDS.",
          "食細胞が提示した抗原を認識し、適合するBリンパ球を活性化するリンパ球。AIDSではHIVに破壊される。",
          "識別吞噬細胞呈遞的抗原並激活相配 B 淋巴細胞的淋巴細胞；在愛滋病中被 HIV 破壞。"
        ),
        ahl: false
      },
      {
        term: L("B-lymphocyte", "Bリンパ球", "B 淋巴細胞"),
        def: L(
          "Lymphocyte bearing antigen-specific surface receptors that, once activated by a helper T-lymphocyte, clones by mitosis into plasma cells and memory cells.",
          "抗原特異的な受容体をもち、ヘルパーTリンパ球に活性化されると体細胞分裂でクローン増殖し、形質細胞と記憶細胞になるリンパ球。",
          "表面帶抗原特異性受體的淋巴細胞；被輔助 T 淋巴細胞激活後經有絲分裂克隆出漿細胞與記憶細胞。"
        ),
        ahl: false
      },
      {
        term: L("plasma cell", "形質細胞", "漿細胞"),
        def: L(
          "Differentiated B-lymphocyte clone specialised to synthesise and secrete large quantities of specific antibodies.",
          "特定の抗体を大量に合成・分泌するために分化したBリンパ球のクローン細胞。",
          "由 B 淋巴細胞分化而成的細胞株，專門大量合成及分泌特異性抗體。"
        ),
        ahl: false
      },
      {
        term: L("memory cell", "記憶細胞", "記憶細胞"),
        def: L(
          "Long-lived B- or T-lymphocyte retained after primary exposure that drives a faster, much larger secondary antibody response on re-exposure.",
          "初回感染やワクチン接種後に体内に残り、再曝露時に速く強い二次抗体応答を起こす長寿命のB・Tリンパ球。",
          "初次感染或接種後長期保留的 B 或 T 淋巴細胞，在再次接觸同一抗原時產生更快、更強的再次抗體反應。"
        ),
        ahl: false
      },
      {
        term: L("antibiotic resistance", "抗生物質耐性", "抗生素耐藥性"),
        def: L(
          "Inherited ability of bacteria (via random mutation or plasmid transfer and natural selection) to survive and multiply in the presence of an antibiotic.",
          "突然変異やプラスミド移動と自然選択により、細菌が抗生物質の存在下でも生き残って増殖できる遺伝的性質。",
          "細菌透過隨機突變或質粒轉移，並在自然選擇下獲得在抗生素存在時仍能存活及繁殖的可遺傳能力。"
        ),
        ahl: false
      },
      {
        term: L("zoonosis", "人獣共通感染症", "人畜共患病"),
        def: L(
          "An infectious disease whose pathogen can transfer from non-human animal species to humans (e.g. rabies, bovine TB, Japanese encephalitis, COVID-19).",
          "ヒト以外の動物からヒトへ伝播しうる感染症（例：狂犬病、ウシ型結核、日本脳炎、COVID-19）。",
          "病原體可由非人類動物物種傳染給人類的傳染病（例如狂犬病、牛結核病、日本腦炎、COVID-19）。"
        ),
        ahl: false
      },
      {
        term: L("vaccine", "ワクチン", "疫苗"),
        def: L(
          "A preparation containing harmless antigens or mRNA encoding an antigen that triggers a primary adaptive response and memory cells without causing severe disease.",
          "無害な抗原または抗原をコードするmRNAを含み、発症させずに一次獲得免疫応答と記憶細胞形成を誘導する製剤。",
          "含無害抗原或編碼抗原的 mRNA 製劑，在不引致嚴重疾病下激發初次適應性免疫反應及產生記憶細胞。"
        ),
        ahl: false
      },
      {
        term: L("herd immunity", "集団免疫", "群體免疫"),
        def: L(
          "Protection of an entire population, including vulnerable unvaccinated individuals, when a high proportion of people are immune and break chains of transmission.",
          "集団の高い割合が免疫をもつことで感染の連鎖が断ち切られ、未接種の弱い立場の人々も含めて集団全体が守られる状態。",
          "當人群中足夠高比例具備免疫力而切斷傳播鏈時，使整個群體（包括未接種的脆弱個體）獲得保護的狀態。"
        ),
        ahl: false
      }
    ],

    misconceptions: [
      {
        wrong: L(
          "Antibiotics can cure viral illnesses such as colds, influenza or COVID-19.",
          "抗生物質は風邪・インフルエンザ・COVID-19 などのウイルス性の病気を治せる。",
          "抗生素能治癒感冒、流感或 COVID-19 等病毒性疾病。"
        ),
        right: L(
          "Antibiotics block bacterial processes such as peptidoglycan cell wall synthesis or prokaryotic 70S ribosomes. Viruses are non-cellular and use host eukaryotic machinery, so antibiotics have no effect on them.",
          "抗生物質は細菌の細胞壁合成や70Sリボソームなどの細菌特有の過程を阻害します。ウイルスは細胞をもたず宿主細胞の仕組みを使うため、抗生物質は効きません。",
          "抗生素針對細菌肽聚糖細胞壁合成或原核 70S 核糖體等細菌獨有過程；病毒沒有細胞結構且利用宿主真核細胞機制，所以抗生素對病毒完全無效。"
        )
      },
      {
        wrong: L(
          "Taking antibiotics frequently makes a person's body immune or resistant to the antibiotic.",
          "抗生物質を何度も飲むと、人の体が抗生物質に慣れて効かなくなる（免疫ができる）。",
          "經常服用抗生素會令人的身體對抗生素產生免疫或耐藥性。"
        ),
        right: L(
          "The person does not become resistant; the bacteria evolve resistance. Random mutations or plasmid transfer create resistant bacteria, which survive antibiotic treatment and reproduce by natural selection.",
          "耐性を獲得するのはヒトではなく細菌です。ランダムな突然変異やプラスミド移動で生じた耐性菌が、抗生物質のもとで生き残り、自然選択によって増えます。",
          "並非人體產生耐藥性，而是細菌演化出耐藥性。隨機突變或質粒轉移產生耐藥細菌，在抗生素選擇壓力下存活並繁殖。"
        )
      },
      {
        wrong: L(
          "Blood clots form simply because blood dries in air, or solid fibrin floats around in normal plasma.",
          "血液が空気中で乾くだけでかさぶたになる、または血漿中に最初から固体のフィブリンが浮いている。",
          "血凝塊只是血液在空氣中乾涸而成，或正常血漿內本來已有固體纖維蛋白。"
        ),
        right: L(
          "Clotting is an enzyme cascade: platelets and damaged tissue release clotting factors that convert prothrombin into thrombin, which catalyses the conversion of soluble fibrinogen into an insoluble fibrin mesh.",
          "血液凝固は酵素の連鎖反応です。血小板と傷ついた組織が出す凝固因子によりプロトロンビンがトロンビンになり、トロンビンが可溶性フィブリノーゲンを不溶性フィブリンの網へと変換します。",
          "凝血是酶促級聯反應：血小板及受損組織釋放凝血因子，促使凝血酶原轉化為凝血酶，再催化可溶性纖維蛋白原轉化為不溶性纖維蛋白網。"
        )
      },
      {
        wrong: L(
          "Vaccines act like medicines that kill pathogens already inside the body, or must give you the real disease to work.",
          "ワクチンは体内にいる病原体を直接殺す薬である、または実際に発症しないと免疫がつかない。",
          "疫苗像藥物一樣直接殺死體內現有的病原體，或必須令你真正患病才有效。"
        ),
        right: L(
          "Vaccines act preventively: they present harmless antigens (or antigen mRNA) to stimulate a primary adaptive response and form memory cells, so future exposure triggers a fast secondary response.",
          "ワクチンは予防的に働きます。無害な抗原（または抗原mRNA）によって一次獲得免疫応答と記憶細胞形成を促し、将来の感染時に速い二次応答を起こせるようにします。",
          "疫苗是預防性的：它提供無害抗原（或抗原 mRNA）激發初次適應性免疫反應並保留記憶細胞，使日後真病原體入侵時能迅速觸發再次反應。"
        )
      },
      {
        wrong: L(
          "HIV is easily caught from mosquitoes or shared cutlery, and directly destroys red blood cells or lung tissue.",
          "HIVは蚊や食器の共用で簡単にうつり、赤血球や肺組織を直接破壊する。",
          "HIV 容易經蚊叮或共用食具傳播，並直接破壞紅血球或肺組織。"
        ),
        right: L(
          "HIV transmits only through infected body fluids (blood, semen, vaginal fluids, breast milk). It infects and destroys helper T-lymphocytes, causing loss of antibody production and fatal opportunistic infections (AIDS).",
          "HIVは感染者の体液（血液・精液・膣分泌液・母乳）でのみ感染します。標的はヘルパーTリンパ球であり、その減少で抗体産生が失われ、日和見感染症（AIDS）を引き起こします。",
          "HIV 只透過受感染的體液（血液、精液、陰道分泌液、母乳）傳播；它專門破壞輔助 T 淋巴細胞，使抗體無法有效產生，因而引發致命的機會性感染 (AIDS)。"
        )
      }
    ],

    beyondSyllabus: [
      L(
        "You do not need the five antibody classes (IgG, IgM, IgA, IgE, IgD) or their heavy-chain structures.",
        "抗体の5つのクラス（IgG・IgM・IgA・IgE・IgD）やH鎖の構造の詳細は不要です。",
        "你不需要記憶五種抗體類別（IgG、IgM、IgA、IgE、IgD）或其重鏈結構。"
      ),
      L(
        "You do not need the molecular structure of MHC class I and MHC class II proteins or intracellular antigen-processing pathways; only know that phagocytes display antigens to activate helper T-lymphocytes.",
        "MHCクラスI・II分子の立体構造や細胞内の抗原プロセシング経路は不要です。食細胞が抗原を提示してヘルパーTリンパ球を活性化することだけ知っていれば十分です。",
        "你不需要 MHC I 類與 II 類分子的結構或細胞內抗原加工途徑細節；只需知道吞噬細胞呈遞抗原以激活輔助 T 淋巴細胞。"
      ),
      L(
        "You do not need cytotoxic (CD8+) T-cells or the perforin/granzyme mechanism for destroying virus-infected cells.",
        "細胞傷害性T細胞（CD8+ T細胞）やパーフォリン／グランザイムによる感染細胞破壊の仕組みは不要です。",
        "你不需要學習細胞毒性 (CD8+) T 細胞或穿孔素／顆粒酶破壞受感染細胞的機制。"
      ),
      L(
        "You do not need the complement cascade proteins or membrane attack complex pathways.",
        "補体カスケードのタンパク質群や膜侵襲複合体の経路は不要です。",
        "你不需要記憶補體級聯蛋白或膜攻擊複合物的反應途徑。"
      ),
      L(
        "You do not need monoclonal antibody production using hybridoma cells (removed from the 2025 core guide) or the Roman numeral names of clotting factors I–XIII.",
        "ハイブリドーマを用いたモノクローナル抗体の作製法（2025年新課程コアから削除）や、血液凝固因子I〜XIIIの番号・名称は不要です。",
        "你不需要使用雜交瘤細胞製造單克隆抗體的步驟（已從 2025 年核心課程移除），亦不需要記憶凝血因子 I–XIII 的羅馬數字編號。"
      )
    ],

    links: [
      {
        to: "A2.3",
        why: L(
          "Structure of viruses (capsid, RNA genome in HIV and coronaviruses), obligate parasitism explaining why antibiotics fail on viruses, and rapid viral evolution.",
          "ウイルスの構造（カプシド、HIVやコロナウイルスのRNAゲノム）、抗生物質が効かない理由となる偏性寄生、急速なウイルス進化。",
          "病毒結構（衣殼、HIV 與冠狀病毒的 RNA 基因組）、解釋為何抗生素對病毒無效的專性寄生方式，以及病毒的快速演化。"
        )
      },
      {
        to: "B1.1",
        why: L(
          "Glycoproteins as cell-surface recognition molecules, including ABO blood group antigens on red blood cells.",
          "赤血球表面のABO血液型抗原を含む、細胞認識分子としての糖タンパク質。",
          "作為細胞表面識別分子的糖蛋白，包括紅血球上的 ABO 血型抗原。"
        )
      },
      {
        to: "B2.1",
        why: L(
          "Endocytosis during phagocytosis, exocytosis of antibodies and mucus, and membrane glycoproteins in self vs non-self recognition.",
          "食作用におけるエンドサイトーシス、抗体や粘液のエキソサイトーシス、自己・非自己認識に関わる膜糖タンパク質。",
          "吞噬作用中的內吞作用、抗體與黏液的胞吐作用，以及參與自我與非我識別的膜糖蛋白。"
        )
      },
      {
        to: "B3.2",
        why: L(
          "Plasma, erythrocytes, tissue fluid and lymph ducts transporting lymphocytes and antibodies; coronary occlusion by blood clots.",
          "血漿・赤血球・組織液とリンパ管によるリンパ球と抗体の輸送、血栓による冠動脈閉塞。",
          "血漿、紅血球、組織液及淋巴管運送淋巴細胞與抗體；血凝塊引致的冠狀動脈閉塞。"
        )
      },
      {
        to: "C3.1",
        why: L(
          "Integration of organ systems via chemical signalling (cytokines) and circulatory transport during immune responses.",
          "免疫応答における化学的シグナル（サイトカイン）と循環系を通じた器官系の統合。",
          "免疫反應中透過化學訊號（細胞因子）與循環運輸實現的器官系統整合。"
        )
      },
      {
        to: "D4.1",
        why: L(
          "Natural selection acting on random mutations and plasmid transfer to drive multi-drug antibiotic resistance such as MRSA.",
          "突然変異とプラスミド移動に自然選択が働き、MRSAなどの多剤耐性菌を進化させる仕組み。",
          "自然選擇作用於隨機突變與質粒轉移，推動 MRSA 等多重抗生素耐藥性的演化。"
        )
      }
    ],

    questions: [
      /* Q1 - match - diff 1 - 1A - C3.2.2 */
      {
        id: "c3-2-q01",
        type: "match",
        ahl: false,
        difficulty: 1,
        ref: "C3.2.2",
        paper: "1A",
        stem: L(
          "Match each primary defence barrier to its protective mechanism.",
          "各一次防御障壁をその防御の仕組みと対応させよ。",
          "把每項初級防禦屏障與其保護機制配對。"
        ),
        pairs: [
          {
            left: L("Keratinised epidermis", "角質化した表皮", "角質化表皮"),
            right: L("Forms a tough, unbroken physical barrier on the outside of the body", "体の外側で丈夫で途切れない物理的障壁をつくる", "在身體外側形成堅韌完整的物理屏障")
          },
          {
            left: L("Mucus and cilia in airways", "気道の粘液と線毛", "呼吸道黏液與纖毛"),
            right: L("Traps inhaled pathogens and sweeps them upwards to the throat", "吸い込んだ病原体を捕らえ、のどの方へ掃き上げる", "黏附吸入的病原體並向上掃往咽喉")
          },
          {
            left: L("Lysozyme in tears and saliva", "涙・唾液中のリゾチーム", "淚液和唾液中的溶菌酶"),
            right: L("Enzymatically breaks down bacterial cell walls", "細菌の細胞壁を酵素で分解する", "以酶分解細菌細胞壁")
          },
          {
            left: L("Stomach hydrochloric acid", "胃の塩酸", "胃部鹽酸"),
            right: L("Creates a very low pH that kills ingested pathogens", "強い酸性で飲み込んだ病原体を殺す", "提供極低 pH 環境殺滅吞入的病原體")
          }
        ],
        explanation: L(
          "Skin is a dry keratinised physical shield; airways rely on sticky mucus swept by cilia; lysozyme digests bacterial walls chemically; stomach acid kills swallowed microbes.",
          "皮膚は乾いた角質層の物理的防御、気道は粘液と線毛による排出、リゾチームは細菌細胞壁の酵素分解、胃酸は強酸による殺菌を担います。",
          "皮膚是乾燥角質化的物理屏障；呼吸道靠黏稠黏液與纖毛掃出；溶菌酶以化學方式分解細菌細胞壁；胃酸殺死吞入的微生物。"
        )
      },

      /* Q2 - mcq - diff 1 - 1A - C3.2.1 */
      {
        id: "c3-2-q02",
        type: "mcq",
        ahl: false,
        difficulty: 1,
        ref: "C3.2.1",
        paper: "1A",
        stem: L(
          "Which pathogen group consists of non-cellular particles containing DNA or RNA inside a protein capsid and cannot reproduce without a host cell?",
          "タンパク質カプシドの内部にDNAまたはRNAをもち、宿主細胞なしでは増殖できない非細胞性の病原体はどれか。",
          "哪類病原體屬於非細胞粒子，蛋白質衣殼內含 DNA 或 RNA，且不能離開宿主細胞自行繁殖？"
        ),
        options: [
          L("Bacteria", "細菌", "細菌"),
          L("Fungi", "真菌", "真菌"),
          L("Protists", "原生生物", "原生生物"),
          L("Viruses", "ウイルス", "病毒")
        ],
        answer: 3,
        explanation: L(
          "D is correct: viruses are non-cellular (capsid + nucleic acid) and depend entirely on host cells. Bacteria are prokaryotic cells (A); fungi (B) and protists (C) are eukaryotic cells.",
          "Dが正解です。ウイルスはカプシドと核酸からなる非細胞性で、宿主細胞に完全に依存します。細菌は原核細胞 (A)、真菌 (B) と原生生物 (C) は真核細胞です。",
          "D 正確：病毒是非細胞結構（衣殼加核酸），完全依賴宿主細胞。細菌是原核細胞 (A)；真菌 (B) 與原生生物 (C) 則是真核細胞。"
        )
      },

      /* Q3 - order - diff 2 - 1A - C3.2.3 */
      {
        id: "c3-2-q03",
        type: "order",
        ahl: false,
        difficulty: 2,
        ref: "C3.2.3",
        paper: "1A",
        stem: L(
          "Put the events of blood clotting after a cut in the skin into the correct order.",
          "皮膚が切れた後の血液凝固の出来事を正しい順番に並べよ。",
          "把皮膚割傷後凝血過程的事件按正確次序排列。"
        ),
        items: [
          L("Platelets and damaged tissue cells release clotting factors.", "血小板と傷ついた組織細胞が凝固因子を放出する。", "血小板和受損組織細胞釋放凝血因子。"),
          L("Prothrombin is converted into the active enzyme thrombin.", "プロトロンビンが活性型酵素トロンビンに変換される。", "凝血酶原轉化為活性酶凝血酶。"),
          L("Thrombin catalyses the conversion of soluble fibrinogen into insoluble fibrin.", "トロンビンが可溶性フィブリノーゲンを不溶性フィブリンへ変換する。", "凝血酶催化可溶性纖維蛋白原轉化為不溶性纖維蛋白。"),
          L("An insoluble fibrin mesh traps red blood cells and platelets to form a clot.", "不溶性のフィブリン網が赤血球と血小板を絡め取って血餅をつくる。", "不溶性纖維蛋白網困住紅血球和血小板形成血凝塊。")
        ],
        explanation: L(
          "Clotting factors released by platelets/damaged cells trigger conversion of prothrombin to thrombin; thrombin then turns soluble fibrinogen into insoluble fibrin threads that mesh together to trap blood cells.",
          "血小板や損傷組織が出す凝固因子がプロトロンビンをトロンビンに変え、トロンビンが可溶性フィブリノーゲンを不溶性フィブリンに変えて網をつくり血球を閉じ込めます。",
          "血小板及受損細胞釋放凝血因子，啟動凝血酶原轉化為凝血酶，隨後凝血酶把可溶性纖維蛋白原變為不溶性纖維蛋白網，困住血細胞形成血凝塊。"
        )
      },

      /* Q4 - multi - diff 1 - 1A - C3.2.4 */
      {
        id: "c3-2-q04",
        type: "multi",
        ahl: false,
        difficulty: 1,
        ref: "C3.2.4",
        paper: "1A",
        stem: L(
          "Which statements describe features of the innate immune system? Select all that apply.",
          "自然免疫系の特徴を表す記述をすべて選べ。",
          "下列哪些敘述描述先天免疫系統的特徵？選出所有適用者。"
        ),
        options: [
          L("It responds immediately (within minutes to hours) when pathogens enter.", "病原体が侵入すると即座（数分〜数時間以内）に反応する。", "病原體入侵時即時反應（數分鐘至數小時內）。"),
          L("It is non-specific and treats different foreign pathogens in the same way.", "非特異的であり、異なる種類の病原体に対しても同様に反応する。", "屬非特異性，以相同方式應對不同外來病原體。"),
          L("It retains memory cells so secondary responses are much faster.", "記憶細胞を残すため、二次応答がはるかに速くなる。", "保留記憶細胞，使再次反應更快。"),
          L("It includes phagocytosis by white blood cells such as macrophages.", "マクロファージなどの白血球による食作用を含む。", "包括巨噬細胞等白血球進行的吞噬作用。"),
          L("It relies on plasma cells secreting antigen-specific antibodies.", "形質細胞による抗原特異的な抗体の分泌に依存する。", "依賴漿細胞分泌抗原特異性抗體。")
        ],
        answer: [0, 1, 3],
        explanation: L(
          "Innate immunity is immediate (A), non-specific (B), and involves phagocytes (D). Memory cells (C) and specific antibodies secreted by plasma cells (E) belong to the adaptive immune system.",
          "自然免疫は即時的 (A)・非特異的 (B) であり、食細胞 (D) が関与します。記憶細胞 (C) と形質細胞による特異的抗体の産生 (E) は獲得免疫の特徴です。",
          "先天免疫反應即時 (A)、非特異性 (B)，並包含吞噬細胞的吞噬作用 (D)。記憶細胞 (C) 與漿細胞分泌特異抗體 (E) 屬於適應性免疫系統。"
        )
      },

      /* Q5 - order - diff 2 - 1A - C3.2.5 */
      {
        id: "c3-2-q05",
        type: "order",
        ahl: false,
        difficulty: 2,
        ref: "C3.2.5",
        paper: "1A",
        stem: L(
          "Order the steps by which a phagocyte controls a bacterial infection in tissue.",
          "組織内で食細胞が細菌感染を抑える手順を正しい順に並べよ。",
          "把吞噬細胞在組織中控制細菌感染的步驟按正確次序排列。"
        ),
        items: [
          L("The phagocyte squeezes out through gaps between capillary wall cells.", "食細胞が毛細血管壁の細胞のすき間をすり抜ける。", "吞噬細胞擠過微血管壁細胞之間的縫隙。"),
          L("The phagocyte engulfs the bacterium by endocytosis.", "食細胞がエンドサイトーシスによって細菌を取り込む。", "吞噬細胞以內吞作用吞入細菌。"),
          L("The bacterium is enclosed inside a membrane-bound phagosome.", "細菌が膜で包まれたファゴソームに入る。", "細菌被包裹在具膜的吞噬體內。"),
          L("Lysosomes fuse with the phagosome and digestive enzymes destroy the bacterium.", "リソソームがファゴソームと融合し、消化酵素が細菌を分解する。", "溶酶體與吞噬體融合，消化酶把細菌分解。")
        ],
        explanation: L(
          "Phagocytes first leave capillaries between endothelial cells, engulf pathogens by endocytosis into a phagosome, and then fuse lysosomes with the phagosome to digest the pathogen.",
          "食細胞はまず毛細血管から出て、エンドサイトーシスで病原体をファゴソームに取り込み、次にリソソームが融合して酵素で消化します。",
          "吞噬細胞先穿出微血管壁，藉內吞作用將病原體包入吞噬體，再與溶酶體融合並以消化酶將其分解。"
        )
      },

      /* Q6 - mcq - diff 2 - 1A - C3.2.7 */
      {
        id: "c3-2-q06",
        type: "mcq",
        ahl: false,
        difficulty: 2,
        ref: "C3.2.7",
        paper: "1A",
        stem: L(
          "A patient with blood group B is accidentally given packed red blood cells from a group A donor. What occurs in the patient's bloodstream?",
          "B型の患者に誤ってA型の赤血球製剤が輸血された。患者の血液中で何が起こるか。",
          "一名 B 型血患者誤被輸入 A 型捐血者的濃縮紅血球。患者血液內會發生甚麼？"
        ),
        options: [
          L(
            "Anti-B antibodies on the donor red blood cells bind to B antigens in the patient's plasma.",
            "ドナー赤血球上の抗B抗体が患者の血漿中のB抗原に結合する。",
            "捐血者紅血球上的抗 B 抗體結合患者血漿中的 B 抗原。"
          ),
          L(
            "Anti-A antibodies in the patient's plasma bind to A glycoprotein antigens on the donor red blood cells, causing agglutination and haemolysis.",
            "患者の血漿中の抗A抗体がドナー赤血球上のA糖タンパク質抗原に結合し、凝集と溶血を起こす。",
            "患者血漿中的抗 A 抗體結合捐血者紅血球表面的 A 糖蛋白抗原，引致凝集與溶血。"
          ),
          L(
            "The patient's B-lymphocytes immediately lyse without producing antibodies.",
            "患者のBリンパ球が抗体を産生せずに直ちに溶血する。",
            "患者的 B 淋巴細胞沒有產生抗體便立即溶血。"
          ),
          L(
            "No reaction occurs because group B blood contains neither anti-A nor anti-B antibodies.",
            "B型血液には抗A抗体も抗B抗体も含まれないため、反応は起こらない。",
            "不會有反應，因為 B 型血同時沒有抗 A 與抗 B 抗體。"
          )
        ],
        answer: 1,
        explanation: L(
          "B is correct: a group B person has B antigens on red blood cells and anti-A antibodies in plasma. Anti-A binds A glycoprotein antigens on donor red cells, triggering clumping (agglutination) and bursting (haemolysis). A swaps antibody/antigen locations; D describes group AB plasma.",
          "Bが正解です。B型の人は赤血球にB抗原、血漿に抗A抗体をもちます。抗A抗体がドナー赤血球のA糖タンパク質抗原に結合して凝集と溶血を起こします。Aは抗原と抗体の場所が逆、DはAB型の説明です。",
          "B 正確：B 型血人士的紅血球有 B 抗原、血漿有抗 A 抗體。抗 A 抗體會結合捐血者紅血球表面的 A 糖蛋白抗原，造成凝集和溶血。A 顛倒了抗原和抗體的位置；D 描述的是 AB 型。"
        )
      },

      /* Q7 - short - diff 3 - 1B - C3.2.7 (ABO blood compatibility data-based) */
      {
        id: "c3-2-q07",
        type: "short",
        ahl: false,
        difficulty: 3,
        ref: "C3.2.7",
        paper: "1B",
        commandTerm: "Deduce",
        marks: 4,
        data: L(
          `<p>A hospital laboratory tested red blood cell samples from one patient (X) and three potential donors (1, 2 and 3) by mixing drops with anti-A serum and anti-B serum (+ = agglutination observed; − = no agglutination).</p>
<table><tr><th>Sample</th><th>Mixed with anti-A serum</th><th>Mixed with anti-B serum</th></tr>
<tr><td>Patient X</td><td>+</td><td>−</td></tr>
<tr><td>Donor 1</td><td>−</td><td>−</td></tr>
<tr><td>Donor 2</td><td>+</td><td>+</td></tr>
<tr><td>Donor 3</td><td>−</td><td>+</td></tr></table>`,
          `<p>病院の検査室で、患者Xと3人のドナー候補（1・2・3）の赤血球を抗A血清および抗B血清と混ぜて反応を調べた（+ = 凝集あり、− = 凝集なし）。</p>
<table><tr><th>検体</th><th>抗A血清と混合</th><th>抗B血清と混合</th></tr>
<tr><td>患者 X</td><td>+</td><td>−</td></tr>
<tr><td>ドナー 1</td><td>−</td><td>−</td></tr>
<tr><td>ドナー 2</td><td>+</td><td>+</td></tr>
<tr><td>ドナー 3</td><td>−</td><td>+</td></tr></table>`,
          `<p>醫院化驗室把一名患者 (X) 與三名潛在捐血者（1、2 和 3）的紅血球樣本，分別與抗 A 血清及抗 B 血清混合測試（+ = 出現凝集；− = 沒有凝集）。</p>
<table><tr><th>樣本</th><th>與抗 A 血清混合</th><th>與抗 B 血清混合</th></tr>
<tr><td>患者 X</td><td>+</td><td>−</td></tr>
<tr><td>捐血者 1</td><td>−</td><td>−</td></tr>
<tr><td>捐血者 2</td><td>+</td><td>+</td></tr>
<tr><td>捐血者 3</td><td>−</td><td>+</td></tr></table>`
        ),
        stem: L(
          "(a) Deduce the ABO blood groups of Patient X and Donor 1, stating the glycoprotein antigens present on their red blood cells. (b) Identify which donor(s) could safely donate packed red blood cells to Patient X, and explain why transfusing Donor 2's red blood cells would be dangerous.",
          "(a) 患者Xとドナー1のABO血液型を推定し、それぞれの赤血球表面にある糖タンパク質抗原を述べよ。(b) 患者Xに安全に赤血球を輸血できるドナーをすべて挙げ、ドナー2の赤血球を輸血すると危険である理由を説明せよ。",
          "(a) 推論患者 X 與捐血者 1 的 ABO 血型，並指出兩者紅血球表面的糖蛋白抗原。(b) 指出哪名（些）捐血者可安全捐出濃縮紅血球給患者 X，並解釋輸入捐血者 2 紅血球為何危險。"
        ),
        markscheme: [
          L("Patient X is blood group A and has A glycoprotein antigens (only) on red blood cells", "患者XはA型で、赤血球表面にA糖タンパク質抗原（のみ）をもつ", "患者 X 屬 A 型血，紅血球表面（只）有 A 糖蛋白抗原"),
          L("Donor 1 is blood group O and has neither A nor B glycoprotein antigens on red blood cells", "ドナー1はO型で、赤血球表面にA抗原もB抗原ももたない", "捐血者 1 屬 O 型血，紅血球表面既沒有 A 也沒有 B 糖蛋白抗原"),
          L("Only Donor 1 (group O) can safely donate packed red blood cells to Patient X (among donors 1–3)", "（ドナー1〜3の中で）患者Xに安全に輸血できるのはドナー1（O型）のみ", "在捐血者 1–3 中，只有捐血者 1（O 型）能安全捐出濃縮紅血球給患者 X"),
          L("Donor 2 is group AB (carries B antigens); anti-B antibodies in Patient X's plasma would bind B antigens on Donor 2's RBCs causing agglutination and haemolysis", "ドナー2はAB型（B抗原をもつ）であり、患者Xの血漿中の抗B抗体がドナー2の赤血球のB抗原に結合して凝集と溶血を起こすため", "捐血者 2 屬 AB 型（帶有 B 抗原）；患者 X 血漿中的抗 B 抗體會結合捐血者 2 紅血球上的 B 抗原，引起凝集與溶血")
        ],
        modelAnswer: L(
          "(a) Patient X agglutinated only with anti-A serum, so Patient X is blood group A and carries A glycoprotein antigens on red blood cells. Donor 1 showed no agglutination with either serum, so Donor 1 is blood group O and carries neither A nor B antigens. (b) Only Donor 1 can safely donate packed red blood cells to Patient X, because group O cells lack A and B antigens. Donor 2 is group AB and carries B antigens; anti-B antibodies in Patient X's plasma would bind to those B antigens, causing agglutination (clumping that blocks capillaries) and haemolysis (rupturing of red blood cells).",
          "(a) 患者Xは抗A血清のみで凝集したためA型であり、赤血球上にA糖タンパク質抗原をもつ。ドナー1はどちらの血清でも凝集しなかったためO型であり、赤血球上にA抗原もB抗原ももたない。(b) O型の赤血球にはA抗原もB抗原もないため、安全に輸血できるのはドナー1のみである。ドナー2はAB型でB抗原をもつため、患者Xの血漿中の抗B抗体がB抗原に結合し、凝集（毛細血管の閉塞）や溶血（赤血球の破壊）を引き起こす。",
          "(a) 患者 X 只與抗 A 血清凝集，故屬 A 型血，紅血球表面帶有 A 糖蛋白抗原。捐血者 1 與兩種血清皆無凝集，故屬 O 型血，紅血球表面沒有 A 或 B 抗原。(b) 只有捐血者 1（O 型）可安全捐贈濃縮紅血球給患者 X，因 O 型紅血球沒有 A 或 B 抗原。捐血者 2 屬 AB 型並帶有 B 抗原，患者 X 血漿中的抗 B 抗體會結合這些 B 抗原，引致凝集（堵塞微血管）和溶血（紅血球破裂）。"
        )
      },

      /* Q8 - short - diff 2 - 2 - C3.2.6–9 */
      {
        id: "c3-2-q08",
        type: "short",
        ahl: false,
        difficulty: 2,
        ref: "C3.2.6–9",
        paper: "2",
        commandTerm: "Explain",
        marks: 5,
        stem: L(
          "Explain how phagocytes, helper T-lymphocytes and B-lymphocytes cooperate to produce specific antibodies against a pathogen.",
          "病原体に対する特異的抗体を産生するために、食細胞・ヘルパーTリンパ球・Bリンパ球がどのように協力するか説明せよ。",
          "解釋吞噬細胞、輔助 T 淋巴細胞與 B 淋巴細胞如何協同合作，製造針對病原體的特異抗體。"
        ),
        markscheme: [
          L("Phagocytes engulf the pathogen by endocytosis and display its antigens on their cell surface", "食細胞がエンドサイトーシスで病原体を取り込み、細胞表面に抗原を提示する", "吞噬細胞以內吞作用吞噬病原體，並把其抗原呈遞在細胞表面"),
          L("A helper T-lymphocyte with a complementary receptor binds the displayed antigen and is activated", "相補的な受容体をもつヘルパーTリンパ球が提示された抗原に結合して活性化する", "帶有互補受體的輔助 T 淋巴細胞結合呈遞的抗原並被激活"),
          L("A B-lymphocyte with complementary surface antibodies binds the same antigen", "同じ抗原が、相補的な表面抗体をもつBリンパ球に結合する", "帶有互補表面抗體的 B 淋巴細胞亦結合同一抗原"),
          L("The activated helper T-lymphocyte binds and activates the matching B-lymphocyte (via signalling chemicals)", "活性化したヘルパーTリンパ球が適合するBリンパ球に結合し、シグナル分子で活性化する", "已激活的輔助 T 淋巴細胞結合並（透過化學訊號）激活相配的 B 淋巴細胞"),
          L("The activated B-lymphocyte divides by mitosis (clonal selection) to form plasma cells that secrete specific antibodies", "活性化したBリンパ球が体細胞分裂（クローン選択）で増殖し、特異的抗体を分泌する形質細胞に分化する", "被激活的 B 淋巴細胞經有絲分裂（克隆選擇）增殖，分化成漿細胞大量分泌特異抗體")
        ],
        modelAnswer: L(
          "A phagocyte engulfs the pathogen by endocytosis, digests it, and displays fragments of its antigens on the phagocyte surface. A helper T-lymphocyte with a complementary receptor binds this displayed antigen and becomes activated. Meanwhile, a B-lymphocyte with complementary surface antibodies binds the same antigen. The activated helper T-lymphocyte binds to the matching B-lymphocyte and activates it. The B-lymphocyte then divides repeatedly by mitosis (clonal selection and expansion) to produce a clone of plasma cells that synthesise and secrete large quantities of antibodies specific to that antigen.",
          "食細胞がエンドサイトーシスで病原体を取り込んで分解し、その抗原の断片を細胞表面に提示する。相補的な受容体をもつヘルパーTリンパ球がこれに結合して活性化する。同時に同じ抗原に結合したBリンパ球に対し、活性化したヘルパーTリンパ球が結合して活性化する。活性化されたBリンパ球は体細胞分裂（クローン選択と増殖）を繰り返し、その抗原に特異的な抗体を大量に分泌する形質細胞のクローンをつくる。",
          "吞噬細胞以內吞作用吞噬並消化病原體，把其抗原片段呈遞在表面。具互補受體的輔助 T 淋巴細胞結合此抗原而被激活；同時帶有互補表面抗體的 B 淋巴細胞亦結合同一抗原。已激活的輔助 T 淋巴細胞結合並激活該配對 B 淋巴細胞，使其藉有絲分裂反覆分裂（克隆選擇與擴增），分化為漿細胞並大量分泌針對該抗原的特異抗體。"
        )
      },

      /* Q9 - short - diff 3 - 1B - C3.2.10 (SVG antibody response graph) */
      {
        id: "c3-2-q09",
        type: "short",
        ahl: false,
        difficulty: 3,
        ref: "C3.2.10",
        paper: "1B",
        commandTerm: "Explain",
        marks: 4,
        data: L(antibodySvg("en"), antibodySvg("ja"), antibodySvg("zh")),
        stem: L(
          "An individual was exposed to antigen X on day 0, and then exposed to both antigen X and a new antigen Y on day 28. (a) Using data from the graph, compare the anti-X antibody response after day 0 with that after day 28. (b) Explain why the anti-Y antibody response after day 28 differs from the anti-X response after day 28.",
          "ある人に0日目に抗原Xを曝露し、28日目に抗原Xと新しい抗原Yの両方を曝露した。(a) グラフの数値を引用して、0日目以降と28日目以降の抗X抗体の反応を比較せよ。(b) 28日目以降の抗Y抗体の反応が抗X抗体の反応と異なる理由を説明せよ。",
          "一名個體於第 0 日接觸抗原 X，並於第 28 日同時接觸抗原 X 及新抗原 Y。(a) 引用圖表數據，比較第 0 日後與第 28 日後的抗 X 抗體反應。(b) 解釋為何第 28 日後的抗 Y 抗體反應與第 28 日後的抗 X 抗體反應不同。"
        ),
        markscheme: [
          L("(a) After day 28 (secondary response) the lag time is shorter (~1–2 days vs ~5 days) and antibody concentration rises much faster", "(a) 28日目以降（二次応答）は潜伏期間が短く（約1〜2日 vs 約5日）、抗体濃度の上昇がはるかに速い", "(a) 第 28 日後（再次反應）潛伏期較短（約 1–2 日對約 5 日），抗體濃度上升快得多"),
          L("(a) Peak anti-X concentration is much higher (~95 vs ~18 arbitrary units) and remains higher for longer", "(a) 抗X抗体のピーク濃度がはるかに高く（約95 vs 約18 任意単位）、高濃度が長く続く", "(a) 抗 X 抗體峰值高得多（約 95 對約 18 任意單位），且較長時間維持高水平"),
          L("(b) Memory cells specific to antigen X were retained after day 0, allowing rapid cloning into plasma cells upon re-exposure", "(b) 0日目の反応で抗原X特異的な記憶細胞が残っていたため、再曝露時にすぐ形質細胞へ増殖できた", "(b) 第 0 日後保留了針對抗原 X 的記憶細胞，再次接觸時能迅速克隆成漿細胞"),
          L("(b) Antigen Y is encountered for the first time on day 28, so no anti-Y memory cells exist yet (primary response only)", "(b) 抗原Yには28日目に初めて出会うため、抗Y記憶細胞がまだ存在せず一次応答になる", "(b) 抗原 Y 在第 28 日才首次接觸，體內尚未有抗 Y 記憶細胞，故只會產生初次反應")
        ],
        modelAnswer: L(
          "(a) After day 0, anti-X antibodies appear after a ~5-day lag and peak slowly at about 18 arbitrary units around day 14. After day 28, the secondary response begins within 1–2 days, rises steeply, and reaches a peak around 95 arbitrary units (over five times higher), staying elevated for weeks. (b) Exposure to X on day 0 left long-lived anti-X memory cells that immediately divide into plasma cells on day 28. Because antigen Y is new on day 28, no memory cells exist for Y, so the body must mount a slower, smaller primary response.",
          "(a) 0日目の後、抗X抗体は約5日の遅れの後に上昇し、14日目ごろ約18単位の低いピークにとどまる。一方、28日目以降の二次応答は1〜2日以内に始まり、急上昇して約95単位（5倍以上）の高いピークに達し、その後も高い水準を保つ。(b) 0日目の曝露でできた抗原X専用の記憶細胞が28日目に即座に形質細胞へ分化するのに対し、抗原Yは初回曝露であるため記憶細胞がなく、遅く小さい一次応答しか起こらない。",
          "(a) 第 0 日後，抗 X 抗體經約 5 日潛伏期才緩慢上升，至第 14 日僅達約 18 任意單位。第 28 日後，再次反應在 1–2 日內便急升至約 95 任意單位（高出五倍以上），並長期維持較高水平。(b) 第 0 日接觸抗原 X 後保留了專一記憶細胞，第 28 日可立即分裂成漿細胞；由於第 28 日是首次遇上抗原 Y，尚未有抗 Y 記憶細胞，只能啟動較慢且較弱的初次反應。"
        )
      },

      /* Q10 - mcq - diff 2 - 1A - C3.2.11–12 */
      {
        id: "c3-2-q10",
        type: "mcq",
        ahl: false,
        difficulty: 2,
        ref: "C3.2.11–12",
        paper: "1A",
        stem: L(
          "Which sequence best explains how HIV infection leads to AIDS?",
          "HIV感染がどのようにAIDSにつながるかを最もよく説明する流れはどれか。",
          "哪個過程最準確解釋 HIV 感染如何導致愛滋病 (AIDS)？"
        ),
        options: [
          L(
            "HIV destroys phagocytes → blood cannot clot → fatal blood loss",
            "HIVが食細胞を破壊 → 血液が凝固できなくなる → 致命的な出血",
            "HIV 破壞吞噬細胞 → 血液不能凝固 → 致命失血"
          ),
          L(
            "HIV destroys helper T-lymphocytes → B-lymphocytes are not activated and antibody production falls → severe opportunistic infections occur",
            "HIVがヘルパーTリンパ球を破壊 → Bリンパ球が活性化されず抗体産生が低下 → 重い日和見感染症が起きる",
            "HIV 破壞輔助 T 淋巴細胞 → B 淋巴細胞未能激活，抗體產量下降 → 出現嚴重機會性感染"
          ),
          L(
            "HIV mutates into a bacterium → antibiotics cannot kill it → AIDS develops",
            "HIVが細菌に変異 → 抗生物質が効かなくなる → AIDSが発症",
            "HIV 突變成細菌 → 抗生素無法殺滅 → 引致愛滋病"
          ),
          L(
            "HIV is transmitted by mosquito vectors → destroys plasma cells directly → autoimmunity",
            "HIVが蚊で媒介 → 形質細胞を直接破壊 → 自己免疫疾患",
            "HIV 經蚊媒傳播 → 直接破壞漿細胞 → 自體免疫疾病"
          )
        ],
        answer: 1,
        explanation: L(
          "B is correct: HIV specifically infects and destroys helper T-lymphocytes, reducing B-cell activation and antibody production so opportunistic infections and rare cancers develop (AIDS). HIV spreads in body fluids (not mosquitoes, D) and does not turn into bacteria (C).",
          "Bが正解です。HIVはヘルパーTリンパ球に感染して破壊するため、B細胞の活性化と抗体産生が低下し、日和見感染症やがん (AIDS) が起こります。HIVは蚊で媒介されず (D)、細菌にも変異しません (C)。",
          "B 正確：HIV 專門感染並破壞輔助 T 淋巴細胞，使 B 淋巴細胞無法有效激活及產生抗體，最終因機會性感染及癌症而形成愛滋病。HIV 經體液傳播而非蚊媒 (D)，亦不會變成細菌 (C)。"
        )
      },

      /* Q11 - mcq - diff 2 - 1A - C3.2.13 */
      {
        id: "c3-2-q11",
        type: "mcq",
        ahl: false,
        difficulty: 2,
        ref: "C3.2.13",
        paper: "1A",
        stem: L(
          "Why are antibiotics such as penicillin ineffective in treating viral infections like influenza or COVID-19?",
          "ペニシリンなどの抗生物質が、インフルエンザやCOVID-19のようなウイルス感染症に効かないのはなぜか。",
          "為何青黴素等抗生素對流感或 COVID-19 等病毒感染無效？"
        ),
        options: [
          L(
            "Viruses are too small to enter human cells.",
            "ウイルスは小さすぎてヒトの細胞に入れないから。",
            "病毒太小，無法進入人類細胞。"
          ),
          L(
            "Antibiotics only block metabolic pathways in eukaryotic fungal cells.",
            "抗生物質は真核生物である真菌の代謝経路だけを阻害するから。",
            "抗生素只阻斷真核真菌細胞的代謝途徑。"
          ),
          L(
            "Viruses lack bacterial cell walls and 70S ribosomes and instead replicate using host cell machinery.",
            "ウイルスには細菌の細胞壁や70Sリボソームがなく、宿主細胞の仕組みを使って複製するから。",
            "病毒沒有細菌細胞壁或 70S 核糖體，而是利用宿主細胞的機制進行複製。"
          ),
          L(
            "Humans become immune to antibiotics after one viral illness.",
            "一度ウイルス性疾患にかかるとヒトが抗生物質に対して免疫をもつから。",
            "人類患過一次病毒性疾病後便會對抗生素產生免疫。"
          )
        ],
        answer: 2,
        explanation: L(
          "C is correct: antibiotics target prokaryotic bacterial structures/processes (cell wall synthesis, 70S ribosomes), which viruses completely lack because they rely on eukaryotic host enzymes and 80S ribosomes.",
          "Cが正解です。抗生物質は原核細菌に特有の細胞壁や70Sリボソームを標的にします。ウイルスはそれらをもたず真核の宿主細胞の仕組みで増えるため、抗生物質は作用しません。",
          "C 正確：抗生素針對原核細菌的細胞壁合成或 70S 核糖體等結構；病毒沒有這些結構，而是依賴宿主真核細胞的酶與 80S 核糖體複製。"
        )
      },

      /* Q12 - short - diff 3 - 2 - C3.2.14 */
      {
        id: "c3-2-q12",
        type: "short",
        ahl: false,
        difficulty: 3,
        ref: "C3.2.14",
        paper: "2",
        commandTerm: "Explain",
        marks: 5,
        stem: L(
          "Explain how multi-drug antibiotic resistance (such as in MRSA) evolves in bacterial populations, and why failing to finish a prescribed course of antibiotics makes this more likely.",
          "細菌集団において多剤耐性（MRSAなど）がどのように進化するか、また処方された抗生物質を最後まで飲み切らないことがなぜ耐性化を助長するか説明せよ。",
          "解釋細菌種羣如何演化出多重抗生素耐藥性（如 MRSA），以及為何未完成整個抗生素療程會加速此過程。"
        ),
        markscheme: [
          L("Variation arises from random mutations in bacterial DNA or transfer of resistance plasmids between bacteria", "細菌DNAのランダムな突然変異、または細菌間での耐性プラスミドの移動により変異が生じる", "細菌 DNA 發生隨機突變，或細菌之間轉移耐藥質粒，產生遺傳變異"),
          L("Antibiotics act as a selection pressure: susceptible bacteria die while resistant individuals survive", "抗生物質が選択圧となり、感受性の菌は死滅し耐性をもつ菌だけが生き残る", "抗生素成為選擇壓力：不耐藥細菌死亡，耐藥個體存活"),
          L("Surviving resistant bacteria reproduce rapidly by binary fission and pass resistance alleles/plasmids to offspring", "生き残った耐性菌が二分裂で急速に増殖し、耐性遺伝子やプラスミドを子孫に伝える", "存活的耐藥細菌藉二分裂快速繁殖，把耐藥等位基因／質粒傳給後代"),
          L("Stopping an antibiotic course early leaves partially resistant mutants alive to multiply and accumulate further mutations or resistance plasmids to other drugs", "服用を途中でやめると、部分的に耐性をもつ変異株が生き残って増え、他の薬剤への耐性変異やプラスミドを蓄積する", "提早停藥會留下具部分耐藥性的細菌繼續繁殖，並累積對其他抗生素的突變或耐藥質粒"),
          L("Overuse / misusing antibiotics for viral infections increases selection pressure across bacterial populations", "過剰使用やウイルス感染への誤用も細菌集団への選択圧を高める", "濫用抗生素（如用於病毒感染）亦加劇整個細菌種羣的選擇壓力")
        ],
        modelAnswer: L(
          "Genetic variation exists in bacterial populations through random mutations or the transfer of plasmids carrying resistance genes. When an antibiotic is applied, it acts as a selection pressure: susceptible bacteria are killed, while resistant bacteria survive, multiply without competition, and pass the resistance genes to their offspring. Stopping a prescribed course early kills only the most sensitive bacteria and allows partially resistant survivors to reproduce and accumulate resistance to additional antibiotics (through further mutations or plasmid uptake), leading to multi-drug-resistant strains such as MRSA.",
          "細菌集団には、ランダムな突然変異や耐性遺伝子をもつプラスミドの受け渡しによる遺伝的変異がある。抗生物質を使うと選択圧が働き、感受性菌は死滅して耐性菌だけが生き残り、競争相手なしに増殖して耐性遺伝子を子孫に伝える。処方された薬を途中でやめると、特に弱い菌だけが死んで部分的な耐性菌が生き残り、さらなる突然変異やプラスミド獲得で複数の薬に耐性をもつMRSAのような株が出現しやすくなる。",
          "細菌種羣中因隨機突變或轉移含耐藥基因的質粒而存在遺傳變異。使用抗生素構成選擇壓力：敏感細菌死亡，耐藥細菌則存活並無競爭地繁殖，將耐藥基因傳給後代。若未完成療程便停藥，只殺死最敏感的細菌，留下部分耐藥的細菌繼續繁殖並透過進一步突變或獲得質粒而累積對多種藥物的耐藥性，最終形成如 MRSA 的多重耐藥菌株。"
        )
      },

      /* Q13 - match - diff 2 - 1A - C3.2.15 */
      {
        id: "c3-2-q13",
        type: "match",
        ahl: false,
        difficulty: 2,
        ref: "C3.2.15",
        paper: "1A",
        stem: L(
          "Match each zoonosis to its pathogen type and main transmission route to humans.",
          "各人獣共通感染症を、その病原体の種類およびヒトへの主な感染経路と対応させよ。",
          "把每種人畜共患病與其病原體類別及傳給人類的主要途徑配對。"
        ),
        pairs: [
          {
            left: L("Rabies", "狂犬病", "狂犬病"),
            right: L("Virus transmitted in saliva via bites from infected mammals", "感染した哺乳類の咬傷による唾液からのウイルス感染", "病毒，經受感染哺乳動物咬傷由唾液傳播")
          },
          {
            left: L("Bovine tuberculosis", "ウシ型結核", "牛結核病"),
            right: L("Bacterium (Mycobacterium bovis) spread from cattle via unpasteurised milk or aerosols", "未殺菌乳や飛沫を通じてウシから広がる細菌感染", "細菌（牛分枝桿菌），經未經消毒牛乳或氣溶膠由牛傳人")
          },
          {
            left: L("Japanese encephalitis", "日本脳炎", "日本腦炎"),
            right: L("Virus transmitted from pigs and waterbirds to humans by mosquito vectors", "水鳥・ブタから蚊の媒介によってヒトへ移るウイルス感染", "病毒，由蚊媒把病毒從水鳥和豬隻傳給人類")
          },
          {
            left: L("COVID-19", "COVID-19", "COVID-19"),
            right: L("Coronavirus that spilled over from an animal reservoir and spreads via respiratory droplets", "動物宿主からスピルオーバーし、呼吸器飛沫で広がるコロナウイルス", "冠狀病毒，由動物宿主外溢後經呼吸道飛沫傳播")
          }
        ],
        explanation: L(
          "All four are required examples of zoonoses: rabies (virus, mammal bites), bovine TB (bacterium, cattle/unpasteurised milk), Japanese encephalitis (virus, mosquito vector from pigs/birds), and COVID-19 (coronavirus spillover, respiratory spread).",
          "いずれも必須の人獣共通感染症です。狂犬病（ウイルス・哺乳類の咬傷）、ウシ型結核（細菌・ウシや未殺菌乳）、日本脳炎（ウイルス・ブタや鳥から蚊が媒介）、COVID-19（コロナウイルス・動物宿主からのスピルオーバーと飛沫感染）を正確に区別しましょう。",
          "這四種均為課程必考的人畜共患病例子：狂犬病（病毒、哺乳動物咬傷）、牛結核病（細菌、牛隻／未消毒奶類）、日本腦炎（病毒、經蚊媒由豬和鳥傳人）及 COVID-19（冠狀病毒外溢、呼吸道傳播）。"
        )
      },

      /* Q14 - multi - diff 2 - 1A - C3.2.16–17 */
      {
        id: "c3-2-q14",
        type: "multi",
        ahl: false,
        difficulty: 2,
        ref: "C3.2.16–17",
        paper: "1A",
        stem: L(
          "Which statements accurately describe how vaccines and herd immunity work? Select all that apply.",
          "ワクチンと集団免疫の働きを正しく説明しているものをすべて選べ。",
          "下列哪些敘述準確描述疫苗與群體免疫的作用？選出所有適用者。"
        ),
        options: [
          L(
            "Vaccines introduce harmless antigens or antigen-encoding mRNA to trigger memory cell formation.",
            "ワクチンは無害な抗原または抗原をコードするmRNAを導入し、記憶細胞の形成を促す。",
            "疫苗引入無害抗原或編碼抗原的 mRNA，以誘發記憶細胞形成。"
          ),
          L(
            "Herd immunity breaks chains of transmission because few susceptible hosts are available.",
            "集団免疫は、未免疫の宿主が少なくなることで感染の連鎖を断ち切る。",
            "群體免疫因易感宿主減少而切斷傳播鏈。"
          ),
          L(
            "Vaccines work by supplying antibiotics directly to infected body tissues.",
            "ワクチンは感染組織に抗生物質を直接届けることで効果を発揮する。",
            "疫苗藉着直接向受感染組織輸送抗生素來發揮作用。"
          ),
          L(
            "High vaccination coverage helps protect vulnerable people who cannot be vaccinated.",
            "高いワクチン接種率は、接種できない弱い立場の人々を守るのに役立つ。",
            "高疫苗接種率有助保護無法接種疫苗的脆弱人群。"
          )
        ],
        answer: [0, 1, 3],
        explanation: L(
          "A, B and D are correct. C is wrong: vaccines stimulate adaptive immunity and memory cells rather than acting as antibiotics.",
          "A・B・Dが正解です。Cは誤りで、ワクチンは抗生物質ではなく獲得免疫と記憶細胞の形成を促します。",
          "A、B 和 D 正確。C 錯誤：疫苗是刺激適應性免疫與記憶細胞形成，並非提供抗生素。"
        )
      },

      /* Q15 - short - diff 3 - 1B - C3.2.18 (COVID-19 percentage change & difference calculation + evaluation) */
      {
        id: "c3-2-q15",
        type: "short",
        ahl: false,
        difficulty: 3,
        ref: "C3.2.18",
        paper: "1B",
        commandTerm: "Calculate",
        marks: 5,
        data: L(
          `<p>The table shows illustrative public-health surveillance data for severe COVID-19 hospitalisations per 100 000 adults in a city before widespread vaccination (Month 1) and after 80% of adults had been vaccinated (Month 4).</p>
<table><tr><th>Month</th><th>Overall hospitalisations per 100 000 adults</th><th>Unvaccinated rate per 100 000</th><th>Vaccinated rate per 100 000</th></tr>
<tr><td>Month 1 (pre-rollout)</td><td>80</td><td>80</td><td>—</td></tr>
<tr><td>Month 4 (80% vaccinated)</td><td>20</td><td>60</td><td>10</td></tr></table>`,
          `<p>ある都市における、ワクチン普及前（1か月目）と成人の80%が接種完了後（4か月目）の、成人10万人あたりCOVID-19重症入院数の調査データ（説明用の数値）を示す。</p>
<table><tr><th>時期</th><th>成人10万人あたり全体入院数</th><th>未接種者の入院率（10万人あたり）</th><th>接種済者の入院率（10万人あたり）</th></tr>
<tr><td>1か月目（接種開始前）</td><td>80</td><td>80</td><td>—</td></tr>
<tr><td>4か月目（接種率80%）</td><td>20</td><td>60</td><td>10</td></tr></table>`,
          `<p>下表顯示某城市在廣泛接種疫苗前（第 1 個月）及 80% 成年人已接種後（第 4 個月），每 10 萬名成年人因 COVID-19 嚴重住院的監測數據（示意數據）。</p>
<table><tr><th>月份</th><th>整體每 10 萬名成年人住院數</th><th>未接種組每 10 萬人比率</th><th>已接種組每 10 萬人比率</th></tr>
<tr><td>第 1 個月（未推行接種）</td><td>80</td><td>80</td><td>—</td></tr>
<tr><td>第 4 個月（80% 已接種）</td><td>20</td><td>60</td><td>10</td></tr></table>`
        ),
        stem: L(
          "(a) Calculate the percentage change in overall hospitalisations per 100 000 adults between Month 1 and Month 4. (b) Calculate the percentage difference between the unvaccinated and vaccinated hospitalisation rates in Month 4. (c) Evaluate two limitations or sources of bias to consider before concluding that vaccination alone caused this drop.",
          "(a) 1か月目から4か月目にかけての、成人10万人あたり全体入院数の変化率 (%) を計算せよ。(b) 4か月目における未接種者と接種済者の入院率のパーセント差を計算せよ。(c) ワクチン接種だけがこの減少を引き起こしたと結論づける前に考慮すべきデータの限界またはバイアスを2つ評価せよ。",
          "(a) 計算第 1 個月至第 4 個月整體每 10 萬名成年人住院數的百分比變化。(b) 計算第 4 個月未接種組與已接種組住院率之間的百分比差異。(c) 在下結論指「單靠接種疫苗引致此下降」前，評估兩個須考慮的數據局限或偏差來源。"
        ),
        markscheme: [
          L("(a) ((20 − 80) ÷ 80) × 100% = −75% (a 75% decrease)", "(a) ((20 − 80) ÷ 80) × 100% = −75%（75%の減少）", "(a) ((20 − 80) ÷ 80) × 100% = −75%（減少 75%）"),
          L("(b) Mean = (60 + 10) ÷ 2 = 35; (|60 − 10| ÷ 35) × 100% = 142.9% [accept 143%]", "(b) 平均 = (60 + 10) ÷ 2 = 35；(|60 − 10| ÷ 35) × 100% = 142.9% [143% も可]", "(b) 平均值 = (60 + 10) ÷ 2 = 35；(|60 − 10| ÷ 35) × 100% = 142.9% [接受 143%]"),
          L("(c) Unvaccinated vs vaccinated groups may differ in age, underlying health or exposure risk (selection bias / confounding)", "(c) 未接種群と接種群で年齢構成・基礎疾患・感染機会が異なる可能性がある（選択バイアス・交絡）", "(c) 未接種組與已接種組在年齡分佈、基礎健康狀況或接觸風險上可能不同（選擇偏差／混雜因素）"),
          L("(c) Other interventions (masks, lockdowns, social distancing) or natural immunity from prior infection may have changed between Month 1 and Month 4", "(c) 1か月目と4か月目の間にマスク着用・行動制限・自然感染による免疫獲得など他の要因が変化した可能性がある", "(c) 第 1 個月至第 4 個月期間其他措施（口罩、社交距離）或自然感染免疫亦可能同時改變"),
          L("(c) A new viral variant with altered transmissibility/severity, or changes in hospital admission/testing criteria, could affect rates", "(c) 変異株の流行変化や、入院基準・検査方針の変更が入院数に影響した可能性がある", "(c) 新變異株的致病力改變，或入院及檢測標準變動，亦可能影響住院率")
        ],
        modelAnswer: L(
          "(a) Percentage change = ((20 − 80) ÷ 80) × 100% = −75% (a 75% decrease). (b) The mean of 60 and 10 is 35, so percentage difference = (|60 − 10| ÷ 35) × 100% = 142.9%. (c) Although the vaccinated rate is much lower than the unvaccinated rate (supporting vaccine effectiveness), the groups are observational rather than randomised, so age, health and risk behaviour could confound the comparison. In addition, changes in public-health measures (such as masking or lockdowns), increasing natural immunity from earlier infections, or a shift in viral variant between Month 1 and Month 4 could also contribute to the overall drop.",
          "(a) 変化率 = ((20 − 80) ÷ 80) × 100% = −75%（75%減少）。(b) 60と10の平均は35なので、パーセント差 = (|60 − 10| ÷ 35) × 100% = 142.9%。(c) 接種済者の入院率は未接種者より大幅に低くワクチンの有効性を示唆するが、無作為化試験ではないため年齢層や健康状態・行動様式の差（交絡因子・選択バイアス）が結果に影響しうる。また1か月目から4か月目の間にマスク着用や規制、既感染による自然免疫の増加、変異株の変化なども同時に起きている可能性がある。",
          "(a) 百分比變化 = ((20 − 80) ÷ 80) × 100% = −75%（減少 75%）。(b) 60 與 10 的平均值為 35，故百分比差異 = (|60 − 10| ÷ 35) × 100% = 142.9%。(c) 雖然已接種組住院率遠低於未接種組（支持疫苗有效），但此為觀察性數據而非隨機對照試驗，兩組的年齡、健康狀況及防疫行為差異可能造成混雜偏差；此外，第 1 至第 4 個月間的口罩／社交措施、先前感染累積的自然免疫或病毒變異株轉換，亦可能共同促成住院率下降。"
        )
      },

      /* Q16 - short - diff 3 - 2 - C3.2.15–17 */
      {
        id: "c3-2-q16",
        type: "short",
        ahl: false,
        difficulty: 3,
        ref: "C3.2.15–17",
        paper: "2",
        commandTerm: "Discuss",
        marks: 6,
        stem: L(
          "Discuss how vaccination establishes both individual immunity and herd immunity, and explain two biological reasons why some infectious diseases (such as influenza or zoonoses) are difficult to eradicate.",
          "ワクチン接種がどのように個人の免疫と集団免疫の両方を確立するかを論じ、さらにインフルエンザや人獣共通感染症などの一部の感染症が根絶しにくい生物学的な理由を2つ説明せよ。",
          "討論疫苗接種如何同時建立個人免疫與群體免疫，並解釋為何部分傳染病（如流感或人畜共患病）難以根除（兩項生物學原因）。"
        ),
        markscheme: [
          L("Individual immunity: vaccine introduces harmless antigen (or mRNA) causing clonal selection of B/T cells and antibody production", "個人の免疫：ワクチンが無害な抗原（またはmRNA）を導入し、B/T細胞のクローン選択と抗体産生を起こす", "個人免疫：疫苗引入無害抗原（或 mRNA），誘發 B/T 細胞克隆選擇與抗體生產"),
          L("Individual immunity: memory cells retained, producing a faster, larger secondary response upon real infection", "個人の免疫：記憶細胞が残り、本物の感染時に速く強い二次応答を起こす", "個人免疫：保留記憶細胞，在真正感染時引發更快更強的再次反應"),
          L("Herd immunity: high proportion of immune individuals leaves few susceptible hosts, breaking chains of transmission", "集団免疫：免疫保有者の割合が高まると未免疫の宿主が減り、感染の連鎖が断ち切られる", "群體免疫：高比例人口具免疫力使易感宿主大幅減少，從而中斷傳播鏈"),
          L("Herd immunity protects vulnerable individuals who cannot be vaccinated (e.g. infants, immunocompromised)", "集団免疫により、乳児や免疫不全者など接種できない人も間接的に守られる", "群體免疫可保護不能接種疫苗的脆弱群體（如嬰兒、免疫系統受損者）"),
          L("Reason 1 (rapid viral mutation): RNA viruses (e.g. influenza, SARS-CoV-2) mutate rapidly, altering surface antigens so existing memory cells/antibodies no longer bind", "理由1（速いウイルス変異）：インフルエンザやコロナウイルスなどのRNAウイルスは変異が速く、表面抗原が変化して既存の抗体や記憶細胞が結合できなくなる", "原因一（病毒快速突變）：RNA 病毒（如流感、SARS-CoV-2）突變極快，改變表面抗原，使原有抗體與記憶細胞不再有效結合"),
          L("Reason 2 (animal reservoirs / zoonoses): pathogens persist in wild or farmed animals (e.g. rabies in bats/dogs, Japanese encephalitis in pigs/birds, bovine TB in cattle/wildlife) and can spill back into humans", "理由2（動物リザーバー／人獣共通感染症）：野生動物や家畜の中に病原体が残り続け（狂犬病・日本脳炎・ウシ型結核など）、再びヒトへ移る可能性がある", "原因二（動物儲存庫／人畜共患病）：病原體持續存在於野生或飼養動物中（如狂犬病、日本腦炎、牛結核病），可再次外溢傳回人類")
        ],
        modelAnswer: L(
          "A vaccine introduces a harmless antigen or mRNA encoding an antigen, triggering a primary adaptive immune response without causing severe disease and leaving long-lived memory cells. On later exposure to the pathogen, memory cells drive a rapid, massive secondary antibody response that clears the infection before illness develops. When a high percentage of a population is vaccinated, herd immunity breaks transmission chains because infected individuals rarely meet susceptible hosts, protecting even vulnerable unvaccinated people. However, eradication is difficult when RNA viruses (such as influenza or SARS-CoV-2) mutate rapidly and change their surface antigens so old memory cells no longer recognise them, or when zoonotic pathogens persist in non-human animal reservoirs (such as rabies in mammals, bovine tuberculosis in cattle/wildlife, or Japanese encephalitis in birds and pigs) from which they can repeatedly re-infect humans.",
          "ワクチンは無害な抗原または抗原mRNAを導入し、発症させずに一次獲得免疫応答と記憶細胞の形成を促す。後に本物の病原体が侵入すると、記憶細胞が速く大量の二次抗体応答を起こして発症前に排除する。集団内の高い割合が接種を受けると、感染者が未免疫の宿主に出会いにくくなって感染の連鎖が断たれ（集団免疫）、接種できない人も守られる。しかし、RNAウイルス（インフルエンザなど）が急速に変異して表面抗原が変わると既存の記憶細胞が認識できなくなり、また狂犬病・ウシ型結核・日本脳炎などの人獣共通感染症は動物の病原巣に病原体が残るため、根絶は極めて難しい。",
          "疫苗引入無害抗原或編碼抗原的 mRNA，在不引起嚴重疾病下觸發初次適應性免疫反應並保留記憶細胞。日後真正遇上病原體時，記憶細胞會迅速引發大量抗體的再次反應，在病發前清除病原體。當人口接種率足夠高時，群體免疫令感染者極少遇上易感宿主而切斷傳播鏈，連無法接種的脆弱人士亦受保護。然而，當 RNA 病毒（如流感或 SARS-CoV-2）快速突變而改變表面抗原，使原有記憶細胞無法識別；或當人畜共患病原體長期存留於動物宿主中（如哺乳動物的狂犬病、牛隻及野生動物的牛結核病、鳥類與豬隻的日本腦炎）並可反覆傳回人類時，該疾病便極難被徹底根除。"
        )
      }
    ]
  });
})();
