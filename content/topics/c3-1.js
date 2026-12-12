/* C3.1 Integration of body systems — IB Biology (first assessment 2025). Original explanations; see docs/syllabus-c.md for the guide statements. */
(function () {
  var L = function (en, ja, zh) { return { en: en, ja: ja, zh: zh }; };

  IB.registerTopic({
    id: "C3.1",
    slug: "c3-1",
    theme: "C",
    level: 3,
    ahlOnly: false,
    title: L("Integration of body systems", "体内のシステムの統合", "身體系統的整合"),
    guidingQuestions: [
      L("What are the roles of nerves and hormones in integration of body systems?",
        "体内のシステムの統合において、神経とホルモンはどのような役割を果たすか。",
        "神經和激素在身體系統的整合中擔當甚麼角色？"),
      L("What are the roles of feedback mechanisms in regulation of body systems?",
        "体内のシステムの調節において、フィードバック機構はどのような役割を果たすか。",
        "反饋機制在身體系統的調節中擔當甚麼角色？")
    ],
    summary: L(
      "Multicellular organisms stay alive because cells, tissues and organs work together as integrated systems. In animals, fast electrical signalling along nerves, slower hormonal signalling in the blood, and negative feedback loops through the brain, spinal cord and enteric nervous system coordinate movement, sleep, stress responses, heart rate, ventilation and digestion. At HL, you also study plant tropisms and how phytohormones—auxin (via PIN efflux carriers and proton pumps), cytokinin and ethylene—coordinate directional growth, branching and fruit ripening.",
      "多細胞生物が生き続けられるのは、細胞・組織・器官が統合されたシステムとして協力し合うからです。動物では、神経を伝わる速い電気信号、血液を介した比較的ゆっくりしたホルモン信号、そして脳・脊髄・腸管神経系による負のフィードバックが、運動、睡眠、ストレス応答、心拍数、換気、消化を統合します。HLでは植物の屈性も学び、植物ホルモンであるオーキシン（PIN排出輸送体とプロトンポンプを介する）、サイトカイニン、エチレンが、方向性のある成長、側枝の分岐、果実の成熟をどう調節するかを理解します。",
      "多細胞生物能維持生命，是因為細胞、組織和器官作為整合系統協同運作。在動物體內，沿神經傳遞的快速電訊號、經血液傳送的較慢激素訊號，以及通過腦、脊髓和腸神經系統的負反饋迴路，共同協調運動、睡眠、應激反應、心率、通氣與消化。在 HL 課程中，你亦會學習植物的向性反應，以及植物激素——生長素（經 PIN 外排載體與質子泵）、細胞分裂素和乙烯——如何調節定向生長、側枝分枝和果實成熟。"
    ),

    sections: [
      {
        ref: "C3.1.1–3",
        ahl: false,
        heading: L("System integration, hierarchy and animal coordination", "システムの統合・階層構造と動物における調節", "系統整合、生物層次與動物協調"),
        body: L(
          "<p><strong>System integration</strong> is the coordination of separate parts of an organism so that they act together. When systems are integrated, the whole organism shows <strong>emergent properties</strong> necessary for survival—such as fleeing a predator, maintaining posture or regulating internal conditions—that individual cells or isolated organs cannot achieve alone.</p>" +
          "<p>A multicellular organism is built as a hierarchy of interacting subsystems (<strong>C3.1.2</strong>):</p>" +
          "<ul>" +
          "<li><strong>Cells:</strong> specialised basic living units (for example, cardiac muscle cells, smooth muscle cells, sensory neurons).</li>" +
          "<li><strong>Tissues:</strong> groups of similar cells working together (for example, muscle tissue, nervous tissue).</li>" +
          "<li><strong>Organs:</strong> structures made of two or more tissue types performing a specific role (for example, heart, stomach, brain).</li>" +
          "<li><strong>Body systems:</strong> groups of organs working together for a major physiological function (for example, nervous, endocrine, circulatory and digestive systems).</li>" +
          "</ul>" +
          "<p>In animals, organs are integrated in three complementary ways (<strong>C3.1.3</strong>):</p>" +
          "<ol>" +
          "<li><strong>Nervous signalling:</strong> rapid electrical impulses (action potentials) along neurons and neurotransmitters across synapses produce fast, targeted responses.</li>" +
          "<li><strong>Hormonal signalling:</strong> endocrine glands secrete hormones into the blood, producing slower, wider and longer-lasting effects on cells that carry matching receptors.</li>" +
          "<li><strong>Transport of materials and energy:</strong> blood carries oxygen, glucose, amino acids, ions, hormones, waste (such as CO<sub>2</sub> and urea) and thermal energy (heat) between organs so that every tissue supports the whole body.</li>" +
          "</ol>",
          "<p><strong>システムの統合 (system integration)</strong> とは、生物の各部分が協調して働くように調整されることです。システムが統合されることで、捕食者からの逃避、姿勢の維持、体内環境の調節など、個々の細胞や単独の器官では成し得ない、生存に必要な<strong>創発的特性 (emergent properties)</strong> が個体全体として現れます。</p>" +
          "<p>多細胞生物は、相互作用するサブシステムの階層として構成されています（<strong>C3.1.2</strong>）。</p>" +
          "<ul>" +
          "<li><strong>細胞 (cells)：</strong>特殊化した基本単位（例：心筋細胞、平滑筋細胞、感覚ニューロン）。</li>" +
          "<li><strong>組織 (tissues)：</strong>共通の働きをもつ類似細胞の集まり（例：筋組織、神経組織）。</li>" +
          "<li><strong>器官 (organs)：</strong>2種類以上の組織からなり特定の機能を担う構造（例：心臓、胃、脳）。</li>" +
          "<li><strong>器官系 (body systems)：</strong>大きな生理機能を担うために協力する器官の集まり（例：神経系、内分泌系、循環系、消化系）。</li>" +
          "</ul>" +
          "<p>動物の体内で器官を統合する仕組みは3つあります（<strong>C3.1.3</strong>）。</p>" +
          "<ol>" +
          "<li><strong>神経による信号伝達 (nervous signalling)：</strong>ニューロンを伝わる速い電気インパルスとシナプスの神経伝達物質により、迅速で標的を絞った応答を起こします。</li>" +
          "<li><strong>ホルモンによる信号伝達 (hormonal signalling)：</strong>内分泌腺が血液中にホルモンを分泌し、対応する受容体をもつ標的細胞に比較的ゆっくりと持続的な作用をもたらします。</li>" +
          "<li><strong>物質とエネルギーの輸送 (transport of materials and energy)：</strong>血液が酸素、グルコース、アミノ酸、イオン、ホルモン、老廃物（CO<sub>2</sub> や尿素）、熱エネルギーを器官間で運びます。</li>" +
          "</ol>",
          "<p><strong>系統整合 (system integration)</strong> 是指生物體內各部分互相協調、共同運作。當系統整合後，整個生物體便會展現出單一細胞或孤立器官無法獨立完成的<strong>突現特性 (emergent properties)</strong>，例如逃避捕食者、維持姿勢和調節體內環境，對生存不可或缺。</p>" +
          "<p>多細胞生物由層層相扣的子系統組成（<strong>C3.1.2</strong>）：</p>" +
          "<ul>" +
          "<li><strong>細胞 (cells)：</strong>特化的基本生命單位（例如心肌細胞、平滑肌細胞、感覺神經元）。</li>" +
          "<li><strong>組織 (tissues)：</strong>功能相同的相似細胞群（例如肌肉組織、神經組織）。</li>" +
          "<li><strong>器官 (organs)：</strong>由兩種或以上組織組成、執行特定功能的結構（例如心臟、胃、腦）。</li>" +
          "<li><strong>身體系統 (body systems)：</strong>多個器官協作執行主要生理功能（例如神經系統、內分泌系統、循環系統和消化系統）。</li>" +
          "</ul>" +
          "<p>在動物體內，器官透過三種互補方式整合（<strong>C3.1.3</strong>）：</p>" +
          "<ol>" +
          "<li><strong>神經訊號傳遞 (nervous signalling)：</strong>沿神經元傳導的快速電衝動及跨越突觸的神經遞質，帶來迅速而精準的反應。</li>" +
          "<li><strong>激素訊號傳遞 (hormonal signalling)：</strong>內分泌腺把激素分泌入血液，對帶有相應受體的靶細胞產生較慢但持久的效應。</li>" +
          "<li><strong>物質與能量運輸 (transport of materials and energy)：</strong>血液在器官之間運送氧氣、葡萄糖、氨基酸、離子、激素、代謝廢物（如 CO<sub>2</sub> 和尿素）以及熱能。</li>" +
          "</ol>"
        )
      },
      {
        ref: "C3.1.4–5",
        ahl: false,
        heading: L("The brain and spinal cord as integrating centres", "統合中枢としての脳と脊髄", "腦與脊髓作為整合中心"),
        body: L(
          "<p>The <strong>central nervous system (CNS)</strong> consists of the <strong>brain</strong> and the <strong>spinal cord</strong>. Both integrate incoming signals and direct outgoing responses, but they handle different levels of processing.</p>" +
          "<ul>" +
          "<li><strong>The brain (C3.1.4)</strong> is the central information integration organ. It receives sensory input from receptors across the body, compares and integrates signals (including memory and emotion), and initiates coordinated motor outputs and endocrine responses.</li>" +
          "<li><strong>The spinal cord (C3.1.5)</strong> relays sensory information up to the brain and motor commands down from the brain. Equally important, it acts as an <strong>integrating centre for unconscious processes</strong>—coordinating rapid reflexes locally without waiting for conscious decisions from the cerebral hemispheres.</li>" +
          "</ul>",
          "<p><strong>中枢神経系 (central nervous system, CNS)</strong> は<strong>脳 (brain)</strong> と<strong>脊髄 (spinal cord)</strong> からなります。どちらも入力信号を統合して出力応答を指令しますが、担う処理のレベルが異なります。</p>" +
          "<ul>" +
          "<li><strong>脳 (C3.1.4)：</strong>中心的な情報統合器官です。全身の受容器から感覚入力を受け取り、記憶や状況と照らし合わせて統合し、協調した運動出力や内分泌応答を開始します。</li>" +
          "<li><strong>脊髄 (C3.1.5)：</strong>体と脳の間で感覚情報や運動指令を中継するだけでなく、<strong>無意識の過程の統合中枢 (integrating centre for unconscious processes)</strong> として働き、大脳半球の意識的判断を待たずに素早い反射を統合します。</li>" +
          "</ul>",
          "<p><strong>中樞神經系統 (central nervous system, CNS)</strong> 由<strong>腦 (brain)</strong> 和<strong>脊髓 (spinal cord)</strong> 組成。兩者都負責整合傳入訊號並發出傳出反應，但處理的層次不同。</p>" +
          "<ul>" +
          "<li><strong>腦 (C3.1.4)：</strong>是中樞資訊整合器官，接收全身感受器的感覺輸入，加以比較和整合（包括記憶與情緒），並啟動協調的運動輸出和內分泌反應。</li>" +
          "<li><strong>脊髓 (C3.1.5)：</strong>負責在身體與腦之間傳遞感覺資訊和運動指令；更重要的是，它是<strong>無意識過程的整合中心 (integrating centre for unconscious processes)</strong>，可在局部直接協調快速反射，無需等待大腦半球的意識決定。</li>" +
          "</ul>"
        )
      },
      {
        ref: "C3.1.6–8",
        ahl: false,
        heading: L("Sensory neurons, motor neurons and mixed nerves", "感覚ニューロン・運動ニューロンと混合神経", "感覺神經元、運動神經元與混合神經"),
        body: L(
          "<p>Signals travel between peripheral receptors, effectors and the CNS along specialised neurons:</p>" +
          "<ul>" +
          "<li><strong>Sensory neurons (C3.1.6):</strong> carry nerve impulses from sensory receptors (such as skin, eyes and internal stretch receptors) <em>into</em> the <strong>spinal cord</strong> and up to the <strong>cerebral hemispheres</strong> for processing and perception.</li>" +
          "<li><strong>Motor neurons (C3.1.7):</strong> carry nerve impulses <em>out</em> from the <strong>cerebral hemispheres</strong> (via relay pathways in the CNS) to <strong>muscles</strong> to produce voluntary movements, as well as to effectors in reflexes.</li>" +
          "</ul>" +
          "<p><strong>Nerves (C3.1.8)</strong> are not single cells. A <em>neuron</em> is one cell; a <em>nerve fibre</em> is a long axon; and a <strong>nerve</strong> is a cable-like bundle containing hundreds or thousands of nerve fibres wrapped in connective tissue. Most peripheral nerves (such as the sciatic nerve) are <strong>mixed nerves</strong>: they contain fibres of <strong>both sensory and motor neurons</strong> bundled together, carrying impulses in opposite directions at the same time.</p>",
          "<p>信号は末梢の受容器・効果器と中枢神経系の間を、特殊化したニューロンに沿って伝わります。</p>" +
          "<ul>" +
          "<li><strong>感覚ニューロン (sensory neurons, C3.1.6)：</strong>皮膚、目、体内の伸展受容器などの感覚受容器から、神経インパルスを<strong>脊髄</strong>および<strong>大脳半球 (cerebral hemispheres)</strong> <em>へ</em>運び、処理と知覚を可能にします。</li>" +
          "<li><strong>運動ニューロン (motor neurons, C3.1.7)：</strong>随意運動を生み出すために、<strong>大脳半球</strong>から（中枢神経系の中継経路を経て）<strong>筋肉</strong> <em>へ</em>神経インパルスを運びます（反射で効果器へ指令を運ぶ際も働きます）。</li>" +
          "</ul>" +
          "<p><strong>神経 (nerves, C3.1.8)</strong> は1個の細胞ではありません。<em>ニューロン (neuron)</em> は1個の細胞、<em>神経繊維 (nerve fibre)</em> は1本の長い軸索であり、<strong>神経</strong>は結合組織に包まれた数百〜数千本の神経繊維の束です。末梢神経の多くは<strong>混合神経</strong>であり、<strong>感覚ニューロンと運動ニューロンの両方の神経繊維</strong>を同じ束に含み、互いに逆向きのインパルスを同時に伝えています。</p>",
          "<p>訊號透過特化的神經元在外周感受器、效應器與中樞神經系統之間傳遞：</p>" +
          "<ul>" +
          "<li><strong>感覺神經元 (sensory neurons, C3.1.6)：</strong>把神經衝動從感覺受容器（如皮膚、眼睛和內部牽張感受器）傳<em>入</em><strong>脊髓</strong>，並上傳至<strong>大腦半球 (cerebral hemispheres)</strong> 進行處理與感知。</li>" +
          "<li><strong>運動神經元 (motor neurons, C3.1.7)：</strong>把神經衝動從<strong>大腦半球</strong>（經中樞神經系統的中繼路徑）傳<em>出</em>至<strong>肌肉</strong>以產生隨意運動（亦在反射中傳導指令至效應器）。</li>" +
          "</ul>" +
          "<p><strong>神經 (nerves, C3.1.8)</strong> 並非單一細胞。<em>神經元 (neuron)</em> 是單個細胞，<em>神經纖維 (nerve fibre)</em> 是一條長軸突，而<strong>神經</strong>是由結締組織包裹、包含數百至數千條神經纖維的束狀結構。大多數外周神經都是<strong>混合神經</strong>，同一束內同時包含<strong>感覺神經元與運動神經元</strong>的纖維，各自朝相反方向傳導衝動。</p>"
        )
      },
      {
        ref: "C3.1.9",
        ahl: false,
        heading: L("Pain reflex arcs", "痛み反射弓", "痛覺反射弧"),
        body: L(
          "<p>A <strong>reflex</strong> is a rapid, automatic, <strong>involuntary</strong> response to a stimulus. In a <strong>pain reflex arc</strong> (such as pulling your hand away from a hot pan or sharp pin), a <strong>skeletal muscle</strong> acts as the <strong>effector</strong>.</p>" +
          "<ol>" +
          "<li><strong>Pain receptor (nociceptor):</strong> free nerve endings in the skin detect tissue damage, high heat or sharp pressure and trigger an action potential.</li>" +
          "<li><strong>Sensory neuron:</strong> conducts the impulse along a peripheral nerve into the spinal cord.</li>" +
          "<li><strong>Interneuron (relay neuron) in the spinal cord:</strong> synapses with the sensory neuron in the spinal grey matter and passes the impulse directly to a motor neuron (while a separate branch sends signals up to the brain).</li>" +
          "<li><strong>Motor neuron:</strong> conducts the impulse out of the spinal cord to the target skeletal muscle.</li>" +
          "<li><strong>Skeletal muscle effector:</strong> contracts immediately to withdraw the limb from danger.</li>" +
          "</ol>" +
          "<p>Because the spinal cord completes the circuit without waiting for conscious processing in the cerebral hemispheres, the muscle moves <em>before</em> you consciously feel the pain. Use the interactive below (Tab 1) to trace and trigger each step of the reflex arc.</p>",
          "<p><strong>反射 (reflex)</strong> とは、刺激に対する速く自動的で<strong>不随意な (involuntary)</strong> 応答です。熱い鍋や画びょうに触れて手を引っ込めるような<strong>痛み反射弓 (pain reflex arc)</strong> では、<strong>骨格筋</strong>が<strong>効果器 (effector)</strong> として働きます。</p>" +
          "<ol>" +
          "<li><strong>痛覚受容器 (pain receptor / nociceptor)：</strong>皮膚の自由神経終末が組織の損傷や高温・鋭い圧力を感知し、活動電位を発生させます。</li>" +
          "<li><strong>感覚ニューロン (sensory neuron)：</strong>末梢神経を通って脊髄へインパルスを伝えます。</li>" +
          "<li><strong>脊髄内の介在ニューロン (interneuron / relay neuron)：</strong>脊髄の灰白質で感覚ニューロンとシナプスを作り、運動ニューロンへ直接インパルスを渡します（別の経路は脳へも信号を送ります）。</li>" +
          "<li><strong>運動ニューロン (motor neuron)：</strong>脊髄から出て標的の骨格筋へインパルスを伝えます。</li>" +
          "<li><strong>効果器としての骨格筋 (skeletal muscle effector)：</strong>即座に収縮し、危険から手足を引っ込めます。</li>" +
          "</ol>" +
          "<p>大脳半球での意識的な処理を待たずに脊髄で回路が完結するため、痛みを感じたときにはすでに筋肉が動いています。下のインタラクティブ（タブ1）で反射弓の各段階をたどってみましょう。</p>",
          "<p><strong>反射 (reflex)</strong> 是對刺激作出的迅速、自動且<strong>非隨意 (involuntary)</strong> 的反應。在<strong>痛覺反射弧 (pain reflex arc)</strong>（例如觸碰熱鍋或尖針後縮手）中，<strong>骨骼肌</strong>作為<strong>效應器 (effector)</strong>。</p>" +
          "<ol>" +
          "<li><strong>痛覺感受器 (pain receptor / nociceptor)：</strong>皮膚中的游離神經末梢探測組織損傷、高熱或尖銳壓力，並產生動作電位。</li>" +
          "<li><strong>感覺神經元 (sensory neuron)：</strong>沿外周神經把衝動傳入脊髓。</li>" +
          "<li><strong>脊髓內的中間神經元 (interneuron / relay neuron)：</strong>在脊髓灰質與感覺神經元形成突觸，直接把衝動傳給運動神經元（同時另有分支把訊號傳上腦部）。</li>" +
          "<li><strong>運動神經元 (motor neuron)：</strong>把衝動傳出脊髓至目標骨骼肌。</li>" +
          "<li><strong>骨骼肌效應器 (skeletal muscle effector)：</strong>立即收縮，把肢體縮離危險。</li>" +
          "</ol>" +
          "<p>由於脊髓在無需等待大腦半球產生意識前便完成迴路，肌肉會在你意識到痛楚<em>之前</em>就已經移動。使用下方的互動工具（分頁 1）追蹤並觸發反射弧的每一步。</p>"
        ),
        widget: "body-integration",
        widgetOptions: { tab: 0 },
        examTip: L(
          "Always list all five components in exact sequence: receptor → sensory neuron → interneuron in spinal cord → motor neuron → skeletal muscle effector. State that it is involuntary and faster than conscious brain processing.",
          "必ず5つの要素を正しい順に挙げましょう：受容器 → 感覚ニューロン → 脊髄の介在ニューロン → 運動ニューロン → 効果器（骨格筋）。不随意であり、脳での意識的処理より速いことも明記します。",
          "務必按正確次序列出五個組成部分：感受器 → 感覺神經元 → 脊髓中間神經元 → 運動神經元 → 骨骼肌效應器；並說明反應是非隨意且快於意識感知。"
        )
      },
      {
        ref: "C3.1.10",
        ahl: false,
        heading: L("The cerebellum: balance and muscle coordination", "小脳：バランスと骨格筋の協調", "小腦：平衡與骨骼肌協調"),
        body: L(
          "<p>The <strong>cerebellum</strong> lies at the back of the brain below the cerebral hemispheres. Its primary role is to <strong>coordinate skeletal muscle contraction and balance</strong>.</p>" +
          "<ul>" +
          "<li>Voluntary movements are <em>initiated</em> by the cerebral hemispheres, not by the cerebellum.</li>" +
          "<li>The cerebellum receives continuous sensory feedback from joints, tendons, skeletal muscles, eyes and the balance organs of the inner ear.</li>" +
          "<li>It compares intended movement with actual body position and adjusts the timing and strength of muscle contractions, keeping movements smooth, accurate and balanced (for example, walking, catching a ball or standing upright).</li>" +
          "</ul>",
          "<p><strong>小脳 (cerebellum)</strong> は大脳半球の下、脳の後部に位置しています。主な働きは、<strong>骨格筋の収縮の協調とバランス（平衡）の維持</strong>です。</p>" +
          "<ul>" +
          "<li>随意運動を<em>開始</em>するのは大脳半球であり、小脳ではありません。</li>" +
          "<li>小脳は関節、腱、骨格筋、目、内耳の平衡器官から絶えず感覚情報を受け取っています。</li>" +
          "<li>意図した動きと実際の体の位置を比較し、筋収縮のタイミングや強さを微調整することで、歩行やボールを捕る動作、姿勢維持などを滑らかで正確かつ安定したものにします。</li>" +
          "</ul>",
          "<p><strong>小腦 (cerebellum)</strong> 位於腦部後方、大腦半球之下。它的主要作用是<strong>協調骨骼肌收縮與維持平衡</strong>。</p>" +
          "<ul>" +
          "<li>隨意運動由大腦半球<em>啟動</em>，而非小腦。</li>" +
          "<li>小腦持續接收來自關節、肌腱、骨骼肌、眼睛以及內耳平衡器官的感覺回饋。</li>" +
          "<li>它把預期的動作與實際身體姿勢作比較，調節肌肉收縮的時機與力度，使動作流暢、準確並保持平衡（例如步行、接球或直立站穩）。</li>" +
          "</ul>"
        )
      },
      {
        ref: "C3.1.11–12",
        ahl: false,
        heading: L("Melatonin and epinephrine: hormones for sleep and vigorous activity", "メラトニンとアドレナリン：睡眠と激しい活動のホルモン", "褪黑素與腎上腺素：睡眠與劇烈活動的激素"),
        body: L(
          "<p>Two key hormones integrate whole-body physiology over very different timescales:</p>" +
          "<p><strong>1. Melatonin and circadian rhythms (C3.1.11).</strong> Humans follow roughly 24-hour <strong>circadian rhythms</strong> in alertness, body temperature and sleep patterns.</p>" +
          "<ul>" +
          "<li>Light entering the eyes is detected by specialised retinal cells and signals the <strong>suprachiasmatic nuclei (SCN)</strong> in the hypothalamus, our master circadian clock.</li>" +
          "<li>In daylight, the SCN inhibits the <strong>pineal gland</strong>. In darkness, inhibition lifts and the pineal gland secretes <strong>melatonin</strong> into the blood.</li>" +
          "<li>High melatonin promotes sleepiness and lowers core activity; as light returns in the morning, melatonin secretion falls and wakefulness returns. Travelling rapidly across time zones causes jet lag because external light cues fall out of step with the SCN–melatonin rhythm.</li>" +
          "</ul>" +
          "<p><strong>2. Epinephrine (adrenaline) and vigorous activity (C3.1.12).</strong> In stress, danger or vigorous exercise, sympathetic nerve signals stimulate the <strong>adrenal glands</strong> to release <strong>epinephrine</strong> (adrenaline) into the blood, preparing the body for rapid physical effort:</p>" +
          "<ul>" +
          "<li><strong>Increased heart rate</strong> (and stronger contraction): delivers oxygenated blood and glucose faster to muscles.</li>" +
          "<li><strong>Bronchodilation:</strong> widens bronchioles to increase airflow into the alveoli.</li>" +
          "<li><strong>Blood flow redistribution:</strong> <strong>vasodilation</strong> of arterioles to <strong>skeletal muscles</strong> increases blood supply there, while <strong>vasoconstriction</strong> of arterioles to the <strong>gut</strong> (and skin) diverts blood away from digestion.</li>" +
          "<li><strong>Glycogenolysis:</strong> stimulates liver and muscle cells to break down glycogen into glucose for aerobic respiration.</li>" +
          "</ul>",
          "<p>次の2つの重要なホルモンは、異なる時間スケールで全身の生理機能を統合します。</p>" +
          "<p><strong>1. メラトニンと概日リズム (C3.1.11)：</strong>ヒトの覚醒・体温・睡眠パターンには約24時間周期の<strong>概日リズム (circadian rhythm)</strong> があります。</p>" +
          "<ul>" +
          "<li>目に入った光は網膜の特殊な細胞に感知され、体内時計の中枢である視床下部の<strong>視交叉上核 (suprachiasmatic nuclei, SCN)</strong> へ信号を送ります。</li>" +
          "<li>日中はSCNが<strong>松果体 (pineal gland)</strong> を抑制し、暗くなると抑制が解けて松果体から血液中へ<strong>メラトニン (melatonin)</strong> が分泌されます。</li>" +
          "<li>メラトニン濃度が高まると眠気が促され、朝の光とともに分泌が減って覚醒に向かいます。時差ぼけは、外環境の明暗とSCN–メラトニンのリズムがずれることで生じます。</li>" +
          "</ul>" +
          "<p><strong>2. アドレナリン (epinephrine) と激しい活動 (C3.1.12)：</strong>ストレスや危険、激しい運動時には交感神経の信号により<strong>副腎 (adrenal glands)</strong> から血液中へ<strong>アドレナリン (epinephrine / adrenaline)</strong> が分泌され、体を激しい運動に備えさせます。</p>" +
          "<ul>" +
          "<li><strong>心拍数の増加：</strong>筋肉へ酸素とグルコースをより速く届けます。</li>" +
          "<li><strong>気管支拡張 (bronchodilation)：</strong>細気管支を広げ、肺胞への空気の流れを増やします。</li>" +
          "<li><strong>血流の再配分：</strong><strong>骨格筋</strong>へ向かう細動脈の<strong>血管拡張 (vasodilation)</strong> と、<strong>消化管</strong>などへ向かう細動脈の<strong>血管収縮 (vasoconstriction)</strong> により、血液を運動する筋肉へ優先配分します。</li>" +
          "<li><strong>グリコーゲン分解 (glycogenolysis)：</strong>肝臓や筋細胞でグリコーゲンをグルコースへ分解し、有気呼吸の燃料を供給します。</li>" +
          "</ul>",
          "<p>兩種關鍵激素在不同時間尺度上整合全身的生理活動：</p>" +
          "<p><strong>1. 褪黑素與晝夜節律 (C3.1.11)：</strong>人類的警覺性、體溫和睡眠模式呈現約 24 小時的<strong>晝夜節律 (circadian rhythms)</strong>。</p>" +
          "<ul>" +
          "<li>進入眼睛的光線由視網膜特化細胞偵測，向位於下丘腦的主生物鐘——<strong>視交叉上核 (suprachiasmatic nuclei, SCN)</strong> 發出訊號。</li>" +
          "<li>日間光線下，SCN 抑制<strong>松果體 (pineal gland)</strong>；進入黑暗後抑制解除，松果體便向血液分泌<strong>褪黑素 (melatonin)</strong>。</li>" +
          "<li>褪黑素上升會促進睡意，天亮時分泌下降使人清醒。跨時區飛行造成的時差反應，正是由於外界光照線索與體內 SCN–褪黑素節律不同步所致。</li>" +
          "</ul>" +
          "<p><strong>2. 腎上腺素 (epinephrine) 與劇烈活動 (C3.1.12)：</strong>在壓力、危險或劇烈運動時，交感神經訊號刺激<strong>腎上腺 (adrenal glands)</strong> 把<strong>腎上腺素 (epinephrine / adrenaline)</strong> 釋放入血液，使身體準備進行高強度活動：</p>" +
          "<ul>" +
          "<li><strong>心率加快</strong>（並增強心肌收縮力）：把含氧血與葡萄糖更快送往肌肉。</li>" +
          "<li><strong>支氣管擴張 (bronchodilation)：</strong>使細支氣管擴闊，增加進入肺泡的氣流。</li>" +
          "<li><strong>血流重新分配：</strong>通往<strong>骨骼肌</strong>的小動脈發生<strong>血管舒張 (vasodilation)</strong> 以增加供血，而通往<strong>腸胃</strong>（及皮膚）的小動脈發生<strong>血管收縮 (vasoconstriction)</strong>，把血液調往工作的肌肉。</li>" +
          "<li><strong>糖原分解 (glycogenolysis)：</strong>促使肝臟和肌肉細胞把糖原分解為葡萄糖，供有氧呼吸使用。</li>" +
          "</ul>"
        ),
        examTip: L(
          "IB Biology uses 'epinephrine' (often with 'adrenaline' in brackets). Link each effect directly to physical performance: more O₂ and glucose delivered to skeletal muscle for faster ATP production.",
          "IB生物では「epinephrine」（括弧付きで adrenaline）という用語を使います。各効果を「骨格筋へのO₂とグルコース供給増→ATP産生増」に結び付けて説明しましょう。",
          "IB 生物學通常採用「epinephrine」（常括註 adrenaline）。解釋其效應時，要逐一扣緊「為骨骼肌提供更多 O<sub>2</sub> 和葡萄糖，加快產生 ATP」。"
        )
      },
      {
        ref: "C3.1.13",
        ahl: false,
        heading: L("Hypothalamus and pituitary gland: bridging nerves and hormones", "視床下部と脳下垂体：神経系と内分泌系の橋渡し", "下丘腦與垂體：連接神經系統與內分泌系統"),
        body: L(
          "<p>The nervous and endocrine systems do not work separately. The <strong>hypothalamus</strong> (a region of the brain) and the <strong>pituitary gland</strong> (an endocrine gland lying directly beneath it) form the master link between them:</p>" +
          "<ul>" +
          "<li>The <strong>hypothalamus</strong> monitors internal conditions (such as blood solute concentration, temperature and circulating hormone levels) and receives neural inputs from other brain regions.</li>" +
          "<li>It controls the <strong>pituitary gland</strong> using both direct neural signals and neurosecretory releasing hormones carried down a short stalk.</li>" +
          "<li>The <strong>pituitary gland</strong> secretes hormones into the general bloodstream that either act directly on target organs (for example, ADH acting on the kidneys) or stimulate other endocrine glands across the body (such as the thyroid gland, adrenal cortex and ovaries/testes).</li>" +
          "</ul>",
          "<p>神経系と内分泌系は独立して働いているわけではありません。脳の一部である<strong>視床下部 (hypothalamus)</strong> と、その直下にある内分泌器官の<strong>脳下垂体 (pituitary gland)</strong> が両者をつなぐ要となります。</p>" +
          "<ul>" +
          "<li><strong>視床下部</strong>は血液の浸透圧・体温・血中ホルモン濃度などの体内環境を監視し、脳の他領域からの神経入力も受け取ります。</li>" +
          "<li>視床下部は、直接的な神経信号と放出ホルモン・抑制ホルモンの両方を用いて<strong>脳下垂体</strong>を制御します。</li>" +
          "<li><strong>脳下垂体</strong>は血液中へホルモンを分泌し、標的器官に直接作用したり（例：腎臓に働くADH）、甲状腺・副腎皮質・生殖腺など他の内分泌腺の分泌を調節したりします。</li>" +
          "</ul>",
          "<p>神經系統與內分泌系統並非各自運作。位於腦部的<strong>下丘腦 (hypothalamus)</strong> 與緊接其下的內分泌腺——<strong>垂體 (pituitary gland)</strong>，共同構成兩者之間的核心橋樑：</p>" +
          "<ul>" +
          "<li><strong>下丘腦</strong>監測體內狀況（例如血液溶質濃度、體溫與激素水平），並接收腦部其他區域傳來的神經輸入。</li>" +
          "<li>它透過直接的神經訊號及釋放／抑制激素控制<strong>垂體</strong>的活動。</li>" +
          "<li><strong>垂體</strong>向全身血液分泌激素，既可直接作用於靶器官（例如作用於腎臟的 ADH），亦可調節體內其他內分泌腺（如甲狀腺、腎上腺皮質及性腺）。</li>" +
          "</ul>"
        )
      },
      {
        ref: "C3.1.14–15",
        ahl: false,
        heading: L("Negative feedback control of heart rate and ventilation rate", "心拍数と換気速度の負のフィードバック調節", "心率與通氣速率的負反饋控制"),
        body: L(
          "<p>Both heart rate and breathing rate are regulated unconsciously by <strong>negative feedback</strong>—where any deviation from a set point triggers a response that reverses the change—coordinated by centres in the <strong>medulla oblongata</strong> (brainstem).</p>" +
          "<p><strong>1. Feedback control of heart rate (C3.1.14).</strong> While the sinoatrial (SA) node (pacemaker) initiates each beat on its own, the rate is adjusted to match blood pressure and gas transport needs:</p>" +
          "<ul>" +
          "<li><strong>Sensors:</strong> <strong>baroreceptors</strong> (stretch receptors detecting blood pressure) and <strong>chemoreceptors</strong> (detecting blood CO<sub>2</sub>/pH and O<sub>2</sub>) in the walls of the <strong>aorta</strong> and <strong>carotid arteries</strong> send sensory impulses to the cardiovascular centre in the <strong>medulla oblongata</strong>.</li>" +
          "<li><strong>Low blood pressure or high CO<sub>2</sub>:</strong> the medulla sends impulses down the sympathetic <strong>cardiac accelerator nerve</strong> to the <strong>SA node</strong>, <strong>increasing heart rate</strong>.</li>" +
          "<li><strong>High blood pressure or returning to rest:</strong> the medulla sends impulses down the parasympathetic <strong>vagus nerve</strong> to the <strong>SA node</strong>, <strong>decreasing heart rate</strong>.</li>" +
          "</ul>" +
          "<p><strong>2. Feedback control of ventilation rate (C3.1.15).</strong> Active tissues release more CO<sub>2</sub> into the blood, which reacts with water to form carbonic acid and lowers blood pH.</p>" +
          "<ul>" +
          "<li><strong>Chemoreceptors</strong> (in the brainstem, aorta and carotid arteries) detect rising <strong>blood CO<sub>2</sub></strong> and falling <strong>pH</strong>.</li>" +
          "<li>They stimulate the breathing centre in the <strong>medulla oblongata</strong> (brainstem), which sends more frequent nerve impulses to the <strong>diaphragm</strong> and <strong>intercostal muscles</strong>.</li>" +
          "<li>Breathing rate and depth (tidal volume) increase, exhaling CO<sub>2</sub> faster until blood CO<sub>2</sub> and pH return to their normal set point.</li>" +
          "</ul>" +
          "<p>Use Tab 2 of the interactive below to test how changing blood pressure and blood CO<sub>2</sub> alter nerve output to the heart and breathing muscles.</p>",
          "<p>心拍数と換気速度はどちらも、基準値からのずれを元に戻す方向へ働く<strong>負のフィードバック (negative feedback)</strong> によって無意識のうちに調節されており、脳幹の<strong>延髄 (medulla oblongata)</strong> にある中枢が統合します。</p>" +
          "<p><strong>1. 心拍数のフィードバック調節 (C3.1.14)：</strong>洞房結節 (SA node) は自発的に拍動を始めますが、その速さは血圧とガス運搬の需要に合わせて調節されます。</p>" +
          "<ul>" +
          "<li><strong>受容器：</strong><strong>大動脈</strong>と<strong>頸動脈</strong>の壁にある<strong>圧受容器 (baroreceptors)</strong>（血圧を感知）と<strong>化学受容器 (chemoreceptors)</strong>（血中 CO<sub>2</sub>・pH・O<sub>2</sub> を感知）が、<strong>延髄</strong>の循環中枢へ感覚信号を送ります。</li>" +
          "<li><strong>血圧低下または CO<sub>2</sub> 上昇時：</strong>延髄は交感神経（<strong>心臓促進神経 cardiac accelerator nerve</strong>）を通じて <strong>SA node</strong> を刺激し、<strong>心拍数を増加</strong>させます。</li>" +
          "<li><strong>血圧上昇または安静復帰時：</strong>延髄は副交感神経（<strong>迷走神経 vagus nerve</strong>）を通じて <strong>SA node</strong> の興奮を抑え、<strong>心拍数を減少</strong>させます。</li>" +
          "</ul>" +
          "<p><strong>2. 換気速度のフィードバック調節 (C3.1.15)：</strong>活動中の組織が CO<sub>2</sub> を多く放出すると、水に溶けて炭酸を生じ血液の pH が下がります。</p>" +
          "<ul>" +
          "<li>脳幹・大動脈・頸動脈の<strong>化学受容器</strong>が血中 CO<sub>2</sub> の上昇と pH の低下を感知します。</li>" +
          "<li><strong>延髄（脳幹）</strong>の呼吸中枢が刺激され、<strong>横隔膜</strong>と<strong>肋間筋</strong>へより高頻度のインパルスを送ります。</li>" +
          "<li>呼吸数と1回換気量（呼吸の深さ）が増え、CO<sub>2</sub> が速く排出されて血中 CO<sub>2</sub> と pH が正常値に戻ります。</li>" +
          "</ul>" +
          "<p>下のインタラクティブ（タブ2）で、血圧や血中 CO<sub>2</sub> を変化させたときの心臓・呼吸筋への神経出力を確かめましょう。</p>",
          "<p>心率和通氣速率均由<strong>負反饋 (negative feedback)</strong> 機制在無意識下調節——當數值偏離設定點時，反應會把變化逆轉——並由腦幹的<strong>延髓 (medulla oblongata)</strong> 中樞負責協調。</p>" +
          "<p><strong>1. 心率的反饋控制 (C3.1.14)：</strong>雖然竇房結 (SA node，起搏點) 能自行啟動每次心跳，但心跳速率會因應血壓和氣體運輸需求而調整：</p>" +
          "<ul>" +
          "<li><strong>感受器：</strong>位於<strong>主動脈</strong>與<strong>頸動脈</strong>壁的<strong>壓力感受器 (baroreceptors)</strong>（偵測血壓）和<strong>化學感受器 (chemoreceptors)</strong>（偵測血液 CO<sub>2</sub>／pH 與 O<sub>2</sub>）把感覺衝動傳至<strong>延髓</strong>的心血管控制中樞。</li>" +
          "<li><strong>血壓下降或 CO<sub>2</sub> 上升時：</strong>延髓沿交感神經（<strong>心加速神經 cardiac accelerator nerve</strong>）向 <strong>SA node</strong> 發出衝動，<strong>加快心率</strong>。</li>" +
          "<li><strong>血壓過高或恢復休息時：</strong>延髓沿副交感神經（<strong>迷走神經 vagus nerve</strong>）向 <strong>SA node</strong> 發出衝動，<strong>減慢心率</strong>。</li>" +
          "</ul>" +
          "<p><strong>2. 通氣速率的反饋控制 (C3.1.15)：</strong>活躍組織釋放更多 CO<sub>2</sub> 入血液，溶於水後形成碳酸，使血液 pH 下降。</p>" +
          "<ul>" +
          "<li>位於腦幹、主動脈和頸動脈的<strong>化學感受器</strong>偵測血液 <strong>CO<sub>2</sub> 上升</strong>及 <strong>pH 下降</strong>。</li>" +
          "<li>它們刺激<strong>延髓（腦幹）</strong>的呼吸中樞，向<strong>橫膈膜</strong>和<strong>肋間肌</strong>發出更頻密的神經衝動。</li>" +
          "<li>呼吸頻率與深度（潮氣量）增加，加快呼出 CO<sub>2</sub>，直至血液 CO<sub>2</sub> 與 pH 回復正常水平。</li>" +
          "</ul>" +
          "<p>使用下方互動工具的分頁 2，觀察改變血壓與血液 CO<sub>2</sub> 如何改變傳往心臟與呼吸肌的神經輸出。</p>"
        ),
        widget: "body-integration",
        widgetOptions: { tab: 1 },
        examTip: L(
          "Under normal conditions, ventilation rate is driven primarily by rising blood CO₂ (falling blood pH), not by low O₂. For heart rate, always name the medulla oblongata, the baroreceptors/chemoreceptors, and the cardiac accelerator (sympathetic) vs vagus (parasympathetic) nerves acting on the SA node.",
          "通常時、換気速度を動かす主な刺激は酸素不足ではなく「血中CO₂上昇（血液pH低下）」です。心拍数では、延髄、圧受容器・化学受容器、SA nodeに働く交感神経（心臓促進神経）と迷走神経（副交感神経）を必ず書きましょう。",
          "在正常情況下，推動通氣速率上升的主要刺激是血液 CO<sub>2</sub> 升高（血液 pH 下降），而非低 O<sub>2</sub>。答心率調節題時，務必寫出延髓、壓力／化學感受器，以及作用於竇房結的交感心加速神經與副交感迷走神經。"
        )
      },
      {
        ref: "C3.1.16",
        ahl: false,
        heading: L("Control of peristalsis: CNS and enteric nervous system", "蠕動運動の制御：中枢神経系と腸管神経系", "蠕動的協調：中樞神經系統與腸神經系統"),
        body: L(
          "<p>Moving food through the digestive tract combines <strong>voluntary</strong> control by the central nervous system (CNS) at the entry and exit with <strong>involuntary</strong> local control by the <strong>enteric nervous system (ENS)</strong> along the gut:</p>" +
          "<ul>" +
          "<li><strong>Central nervous system (CNS):</strong> controls <strong>swallowing</strong> (initiating movement at the top of the <strong>oesophagus</strong>) and <strong>egestion</strong> (defaecation via skeletal muscles of the external anal sphincter). Both actions involve conscious skeletal muscle control.</li>" +
          "<li><strong>Enteric nervous system (ENS):</strong> an extensive web of interconnected neurons embedded directly within the wall of the oesophagus, stomach and intestines. Stretch receptors detect a food bolus and trigger rhythmic, involuntary waves of contraction of circular and longitudinal <strong>smooth muscle</strong>—<strong>peristalsis</strong>—pushing food steadily forward without requiring instructions from the brain.</li>" +
          "</ul>",
          "<p>消化管での食物の移動は、入口と出口における<strong>中枢神経系 (CNS)</strong> による<strong>随意的</strong>制御と、消化管全体に沿った<strong>腸管神経系 (enteric nervous system, ENS)</strong> による<strong>不随意的</strong>な局所制御の組み合わせで行われます。</p>" +
          "<ul>" +
          "<li><strong>中枢神経系 (CNS)：</strong><strong>嚥下（飲み込み）</strong>（食道入口での運動開始）と<strong>排便 (egestion)</strong>（外肛門括約筋の骨格筋による制御）を担います。これらには意識的な骨格筋の制御が関わります。</li>" +
          "<li><strong>腸管神経系 (ENS)：</strong>食道・胃・腸の壁の中に埋め込まれた広大なニューロン網です。食塊による伸展刺激を感知し、脳からの意識的指令なしに、輪走筋と縦走筋からなる<strong>平滑筋</strong>の律動的で不随意な収縮波——<strong>蠕動運動 (peristalsis)</strong>——を協調させて食物を先へ送ります。</li>" +
          "</ul>",
          "<p>食物在消化道內的推進結合了兩端由<strong>中樞神經系統 (CNS)</strong> 負責的<strong>隨意</strong>控制，以及沿腸道由<strong>腸神經系統 (enteric nervous system, ENS)</strong> 負責的<strong>非隨意</strong>局部協調：</p>" +
          "<ul>" +
          "<li><strong>中樞神經系統 (CNS)：</strong>控制<strong>吞嚥</strong>（在<strong>食道</strong>頂端啟動推動）和<strong>排遺 (egestion)</strong>（經肛門外括約肌的骨骼肌控制排便），兩者均涉及有意識的骨骼肌控制。</li>" +
          "<li><strong>腸神經系統 (ENS)：</strong>是直接嵌入食道、胃和腸道壁內的龐大神經元網絡。食團撐開腸壁時，感受器激活 ENS，在無需腦部意識指令的情況下，協調環肌與縱肌等<strong>平滑肌</strong>產生有節律的非隨意收縮波——即<strong>蠕動 (peristalsis)</strong>——把食物穩定向前推進。</li>" +
          "</ul>"
        )
      },
      {
        ref: "C3.1.17",
        ahl: true,
        heading: L("Observations of tropic responses in seedlings", "芽生えにおける屈性応答の観察", "幼苗向性反應的觀察"),
        body: L(
          "<p>A <strong>tropism</strong> is a directional growth response of a plant to a directional external stimulus—such as <strong>phototropism</strong> (response to unilateral light) or <strong>gravitropism</strong> (response to gravity). Studying seedlings (for example, oat or wheat coleoptiles or cress seedlings) requires both <strong>qualitative</strong> and <strong>quantitative</strong> observations:</p>" +
          "<ul>" +
          "<li><strong>Qualitative observations:</strong> draw clear, <strong>labelled diagrams</strong> showing the direction of the stimulus (e.g. an arrow for lateral light or gravity), the initial upright seedling, the final bent orientation of the shoot or root, and the region where bending occurs (just below the shoot tip).</li>" +
          "<li><strong>Quantitative observations:</strong> measure the <strong>angle of curvature</strong> (in degrees from the vertical axis, using a protractor or digital image analysis) and shoot elongation over time across replicate seedlings to calculate means and standard deviations.</li>" +
          "</ul>" +
          "<p><strong>Good experimental control:</strong> keep seedling age, species, temperature, moisture and light intensity/wavelength constant; compare unilateral light with dark or uniformly illuminated controls; and avoid observer bias by coding dishes or measuring angles blindly.</p>",
          "<p><strong>屈性 (tropism)</strong> とは、一方向からの光（<strong>光屈性 phototropism</strong>）や重力（<strong>重力屈性 gravitropism</strong>）といった方向性のある外部刺激に対する植物の方向性のある成長応答です。芽生え（エンバクやコムギの子葉鞘、クレソンなど）を用いた実験では、<strong>定性的観察</strong>と<strong>定量的観察</strong>の両方が求められます。</p>" +
          "<ul>" +
          "<li><strong>定性的観察 (qualitative observations)：</strong>刺激の向き（側方からの光や重力の矢印）、最初の直立状態、屈曲後の茎や根の向き、屈曲が起きている部位（先端のすぐ下）を明確に示した<strong>ラベル付きの図</strong>を描きます。</li>" +
          "<li><strong>定量的観察 (quantitative observations)：</strong>複数の反復個体について、分度器や画像解析ソフトを用いて<strong>屈曲角（angle of curvature、度）</strong>や伸長量を時間経過とともに測定し、平均値と標準偏差を求めます。</li>" +
          "</ul>" +
          "<p><strong>適切な実験対照：</strong>芽生えの齢、種、温度、水分、光の強さと波長を一定に保ち、一方向光と暗黒条件や均等照明の対照群を比較します。また、試料を番号化して盲検的に角度を測ることで観察者バイアスを防ぎます。</p>",
          "<p><strong>向性 (tropism)</strong> 是植物對定向外界刺激作出的定向生長反應，例如<strong>向光性 (phototropism)</strong>（對單側光的反應）或<strong>向地性 (gravitropism)</strong>（對重力的反應）。研究幼苗（例如燕麥／小麥胚芽鞘或水芹幼苗）需要同時進行<strong>定性</strong>與<strong>定量</strong>觀察：</p>" +
          "<ul>" +
          "<li><strong>定性觀察 (qualitative observations)：</strong>繪畫清晰的<strong>標註圖</strong>，標明刺激方向（如單側光或重力箭頭）、幼苗原本的直立狀態、莖或根彎曲後的方向，以及彎曲發生的區域（緊接頂端下方）。</li>" +
          "<li><strong>定量觀察 (quantitative observations)：</strong>使用量角器或影像分析軟件，量度重複樣本幼苗偏離垂直軸的<strong>彎曲角度 (angle of curvature，單位為度)</strong> 及莖伸長量隨時間的變化，並計算平均值與標準差。</li>" +
          "</ul>" +
          "<p><strong>良好實驗控制：</strong>保持幼苗年齡、物種、溫度、水分及光強度／波長一致；以黑暗或均勻光照作為對照；並透過將樣本編號以盲測方式量度角度，避免觀察者偏差。</p>"
        ),
        examTip: L(
          "If a question asks how to observe seedling tropisms, include BOTH qualitative labelled diagrams (showing stimulus direction and bending zone) AND quantitative measurements (angle of curvature in degrees across replicates).",
          "芽生えの屈性の観察方法を問われたら、定性的観察（刺激の向きと屈曲部位を示すラベル付きの図）と定量的観察（反復実験での屈曲角の測定）の両方を必ず挙げましょう。",
          "如題目問及如何觀察幼苗的向性反應，務必同時寫出定性方法（標示刺激方向和彎曲部位的標註圖）和定量方法（於多個重複樣本量度彎曲角度）。"
        )
      },
      {
        ref: "C3.1.18–20",
        ahl: true,
        heading: L("Positive phototropism, phytohormones and auxin efflux carriers", "正の光屈性・植物ホルモンとオーキシン排出輸送体", "正向光性、植物激素與生長素外排載體"),
        body: L(
          "<p><strong>Positive phototropism (C3.1.18)</strong> is the directional growth of plant shoots <em>towards</em> a lateral (unilateral) light source, increasing light capture for photosynthesis. Classic shoot-tip experiments demonstrate a division of labour: <strong>light is sensed at the shoot tip</strong> (covering or removing the tip stops bending), whereas <strong>bending occurs in the elongation zone below the tip</strong>.</p>" +
          "<p>Plants coordinate such responses using <strong>phytohormones (C3.1.19)</strong>—signalling chemicals produced in tiny amounts that control plant growth, development and responses to stimuli.</p>" +
          "<p><strong>How auxin gradients are built by efflux carriers (C3.1.20):</strong></p>" +
          "<ol>" +
          "<li>The growth-promoting phytohormone <strong>auxin</strong> (IAA) is made in the shoot tip and enters cells easily by diffusion across the plasma membrane.</li>" +
          "<li>Once inside the cytoplasm, auxin becomes ionised and <strong>cannot diffuse back out</strong> across the lipid bilayer.</li>" +
          "<li>It can only exit cells through membrane transport proteins called <strong>auxin efflux carriers</strong> (<strong>PIN proteins</strong>).</li>" +
          "<li>Under overhead light, PIN proteins sit at the bottom of cells and pump auxin evenly downward. Under <strong>lateral light</strong>, PIN proteins are repositioned laterally to the <strong>shaded side</strong> of the plasma membrane, pumping auxin across to accumulate at a higher concentration on the <strong>shaded side</strong> of the shoot.</li>" +
          "</ol>" +
          "<p>Use Tab 3 of the interactive below to switch between overhead and lateral light and watch PIN proteins redistribute auxin to the shaded side (driving cell elongation in C3.1.21).</p>",
          "<p><strong>正の光屈性 (positive phototropism, C3.1.18)</strong> とは、植物の茎が一方向からの光（側方光）に<em>向かって</em>成長する性質であり、光合成のための光捕集を高めます。古典的な子葉鞘の実験から、<strong>光を感じ取るのは茎の先端</strong>であり（先端を覆ったり切り取ったりすると屈曲が止まる）、<strong>実際に曲がるのは先端より下の伸長帯</strong>であることがわかります。</p>" +
          "<p>植物はこの応答を<strong>植物ホルモン (phytohormones, C3.1.19)</strong>—微量で合成され、成長・発生・環境刺激への応答を制御する信号物質—によって調節しています。</p>" +
          "<p><strong>オーキシン排出輸送体による濃度勾配の形成 (C3.1.20)：</strong></p>" +
          "<ol>" +
          "<li>茎の先端で作られた成長促進ホルモンである<strong>オーキシン (auxin / IAA)</strong> は、細胞膜を拡散して容易に細胞内へ入ります。</li>" +
          "<li>細胞質に入るとオーキシンはイオン化し、リン脂質二重層を<strong>拡散して外へ出られなくなります</strong>。</li>" +
          "<li>そのため、細胞外へ出るには膜輸送タンパク質である<strong>オーキシン排出輸送体 (auxin efflux carriers / PINタンパク質)</strong> を通るしかありません。</li>" +
          "<li>真上からの光のもとではPINタンパク質は細胞の下端にありオーキシンを均等に下方へ送ります。<strong>側方からの光</strong>を受けると、PINタンパク質は細胞膜の<strong>日陰側</strong>へ横方向に再配置され、オーキシンを日陰側へ送り出して高濃度勾配を作ります。</li>" +
          "</ol>" +
          "<p>下のインタラクティブ（タブ3）で上方光と側方光を切り替え、PINタンパク質が日陰側へオーキシンを偏らせる仕組み（C3.1.21の細胞伸長へと続く過程）を観察しましょう。</p>",
          "<p><strong>正向光性 (positive phototropism, C3.1.18)</strong> 是植物莖朝向單側光源生長的定向反應，能增加葉片獲取光能以進行光合作用。經典的胚芽鞘實驗顯示明確分工：<strong>光線由莖尖感應</strong>（遮蓋或切除頂端會阻止彎曲），而<strong>彎曲發生在頂端下方的伸長區</strong>。</p>" +
          "<p>植物透過<strong>植物激素 (phytohormones, C3.1.19)</strong> 來協調這類反應——這些微量產生的訊號化學物控制植物的生長、發育及對刺激的反應。</p>" +
          "<p><strong>生長素外排載體如何建立濃度梯度 (C3.1.20)：</strong></p>" +
          "<ol>" +
          "<li>促進生長的植物激素<strong>生長素 (auxin, IAA)</strong> 在莖尖合成，並能容易地經細胞膜擴散進入細胞。</li>" +
          "<li>進入細胞質後，生長素會離子化，<strong>無法自由擴散穿過磷脂雙分子層離開細胞</strong>。</li>" +
          "<li>它只能透過膜上的<strong>生長素外排載體 (auxin efflux carriers)</strong>——即 <strong>PIN 蛋白</strong>——離開細胞。</li>" +
          "<li>在正上方均勻光照下，PIN 蛋白位於細胞底部，均勻向下泵送生長素。當受到<strong>單側光</strong>照射時，PIN 蛋白會橫向重新定位至細胞膜朝向<strong>背光面（陰暗側）</strong>的一邊，把生長素泵向背光側，使該側建立並維持較高的生長素濃度梯度。</li>" +
          "</ol>" +
          "<p>使用下方互動工具的分頁 3 切換上方光與單側光，觀察 PIN 蛋白如何把生長素重新分佈至背光側（從而在 C3.1.21 驅動細胞伸長）。</p>"
        ),
        widget: "body-integration",
        widgetOptions: { tab: 2 }
      },
      {
        ref: "C3.1.21",
        ahl: true,
        heading: L("How auxin drives cell elongation", "オーキシンが細胞伸長を促す仕組み", "生長素如何促進細胞伸長"),
        body: L(
          "<p>Once PIN efflux carriers concentrate auxin on the <strong>shaded side</strong> of the shoot below the tip, auxin promotes cell growth through the <strong>acid-growth mechanism</strong>:</p>" +
          "<ol>" +
          "<li>Auxin binds receptors on target cells and stimulates <strong>proton pumps (H<sup>+</sup>-ATPases)</strong> in the plasma membrane.</li>" +
          "<li>Proton pumps actively transport <strong>H<sup>+</sup> ions</strong> out of the cytoplasm into the <strong>cell wall (apoplast)</strong>, lowering cell-wall pH (acidification).</li>" +
          "<li>The acidic conditions break/loosen cross-links between <strong>cellulose microfibrils</strong>, increasing cell-wall extensibility.</li>" +
          "<li>Water enters the cell by osmosis and internal <strong>turgor pressure</strong> stretches the loosened wall, causing irreversible <strong>cell elongation</strong>.</li>" +
          "</ol>" +
          "<p>Because cells on the <strong>shaded side</strong> receive more auxin, they elongate more than cells on the illuminated side. This uneven elongation bends the shoot tip <strong>towards the light</strong>.</p>",
          "<p>PIN排出輸送体によって先端より下の日陰側に集められたオーキシンは、<strong>酸成長 (acid-growth)</strong> の仕組みで細胞成長を促進します。</p>" +
          "<ol>" +
          "<li>オーキシンは標的細胞の受容体に結合し、細胞膜の<strong>プロトンポンプ (proton pumps / H<sup>+</sup>-ATPase)</strong> を活性化します。</li>" +
          "<li>プロトンポンプが細胞質から<strong>細胞壁（アポプラスト）</strong>へ <strong>H<sup>+</sup> イオン</strong> を能動輸送し、細胞壁のpHを下げます（酸性化）。</li>" +
          "<li>酸性条件により<strong>セルロースミクロフィブリル間の架橋（cross-links）が緩み</strong>、細胞壁が伸びやすくなります。</li>" +
          "<li>浸透によって水が細胞内に流入し、細胞内の<strong>膨圧 (turgor pressure)</strong> が緩んだ細胞壁を押し広げて、不可逆的な<strong>細胞伸長 (cell elongation)</strong> を引き起こします。</li>" +
          "</ol>" +
          "<p><strong>日陰側</strong>の細胞ほど多くのオーキシンを受け取って大きく伸長するため、光の当たる側との伸長差によって茎は<strong>光に向かって</strong>曲がります。</p>",
          "<p>當 PIN 外排載體把生長素集中在莖尖下方的<strong>背光側</strong>後，生長素透過<strong>酸生長機制 (acid-growth mechanism)</strong> 促進細胞生長：</p>" +
          "<ol>" +
          "<li>生長素與靶細胞上的受體結合，激活細胞膜上的<strong>質子泵 (proton pumps / H<sup>+</sup>-ATPase)</strong>。</li>" +
          "<li>質子泵主動把 <strong>H<sup>+</sup> 離子</strong>從細胞質泵入<strong>細胞壁（質外體 apoplast）</strong>，令細胞壁酸化（pH 下降）。</li>" +
          "<li>酸性環境鬆開<strong>纖維素微纖絲 (cellulose microfibrils) 之間的交聯</strong>，使細胞壁更易伸展。</li>" +
          "<li>水分藉滲透進入細胞，細胞內的<strong>膨壓 (turgor pressure)</strong> 撐開已鬆弛的細胞壁，推動不可逆的<strong>細胞伸長 (cell elongation)</strong>。</li>" +
          "</ol>" +
          "<p>由於<strong>背光側</strong>細胞獲得較多生長素，它們比向光側細胞伸長得更快更長，結果令莖部朝<strong>向光源</strong>彎曲。</p>"
        ),
        examTip: L(
          "Bending in phototropism comes from differential cell ELONGATION, not faster cell division. Always state: shaded side gets more auxin → H⁺ pumped into cell wall → cellulose cross-links loosen → turgor pressure drives elongation.",
          "光屈性の屈曲は細胞分裂の差ではなく「細胞伸長」の差によって起こります。「日陰側にオーキシンが多い→細胞壁へH⁺放出→セルロースの架橋が緩む→膨圧で伸長」の流れを正確に書きましょう。",
          "向光彎曲是由兩側細胞「伸長」速率不同所致，而非細胞分裂加快。務必寫清楚：背光側生長素較多 → H<sup>+</sup> 泵入細胞壁 → 纖維素交聯鬆弛 → 膨壓推動細胞伸長。"
        )
      },
      {
        ref: "C3.1.22",
        ahl: true,
        heading: L("Interactions between auxin and cytokinin", "オーキシンとサイトカイニンの相互作用", "生長素與細胞分裂素的相互作用"),
        body: L(
          "<p>Plants balance upward stem growth, branching and root development through opposing transport and interactions between two phytohormones: <strong>auxin</strong> and <strong>cytokinin</strong>.</p>" +
          "<table>" +
          "<tr><th>Phytohormone</th><th>Where made &amp; direction of travel</th><th>Main regulatory effects</th></tr>" +
          "<tr><td><strong>Auxin</strong></td><td>Produced mainly in <strong>shoot tips</strong> (apical buds); travels <strong>downward</strong></td><td><strong>Inhibits axillary (lateral) bud outgrowth</strong> (causing apical dominance); <strong>promotes root initiation and growth</strong></td></tr>" +
          "<tr><td><strong>Cytokinin</strong></td><td>Produced mainly in <strong>root tips</strong>; travels <strong>upward</strong> in xylem</td><td><strong>Promotes axillary bud growth</strong> and lateral shoot branching; stimulates cell division</td></tr>" +
          "</table>" +
          "<p>Their balance controls plant shape: when the shoot tip is intact, downward auxin suppresses side branches so the main stem grows tall towards light. If the shoot tip is removed (pruned), auxin levels drop while upward <strong>cytokinin</strong> from the roots continues, releasing axillary buds from inhibition so bushy lateral branches grow.</p>",
          "<p>植物は、<strong>オーキシン</strong>と<strong>サイトカイニン (cytokinin)</strong> という2つの植物ホルモンが逆方向に輸送されて相互作用することで、上向きの茎の伸長、側枝の分岐、根の発達のバランスを保っています。</p>" +
          "<table>" +
          "<tr><th>植物ホルモン</th><th>産生場所と移動方向</th><th>主な調節作用</th></tr>" +
          "<tr><td><strong>オーキシン (auxin)</strong></td><td>主に<strong>茎の先端</strong>（頂芽）で作られ、<strong>下向き</strong>に移動</td><td><strong>腋芽（側芽）の成長を抑制</strong>（頂芽優勢）；<strong>根の形成と成長を促進</strong></td></tr>" +
          "<tr><td><strong>サイトカイニン (cytokinin)</strong></td><td>主に<strong>根の先端</strong>で作られ、道管を通って<strong>上向き</strong>に移動</td><td><strong>腋芽の成長と側枝の分岐を促進</strong>；細胞分裂を刺激</td></tr>" +
          "</table>" +
          "<p>両者のバランスが植物の形を決めます。茎の先端があると下方へのオーキシンが側芽を抑え、主茎が光に向かって高く伸びます。先端を切り取る（摘心）とオーキシンが減少し、根から上昇してくるサイトカイニンの働きが勝るため、腋芽の抑制が解けて側枝が伸び始めます。</p>",
          "<p>植物透過兩種植物激素——<strong>生長素</strong>與<strong>細胞分裂素 (cytokinin)</strong>——的雙向運輸與互相作用，協調莖向上生長、分枝和根部發育：</p>" +
          "<table>" +
          "<tr><th>植物激素</th><th>合成位置與運輸方向</th><th>主要調節作用</th></tr>" +
          "<tr><td><strong>生長素 (auxin)</strong></td><td>主要在<strong>莖尖</strong>（頂芽）產生；<strong>向下</strong>運輸</td><td><strong>抑制腋芽（側芽）生長</strong>（維持頂端優勢）；<strong>促進根的形成與生長</strong></td></tr>" +
          "<tr><td><strong>細胞分裂素 (cytokinin)</strong></td><td>主要在<strong>根尖</strong>產生；沿木質部<strong>向上</strong>運輸</td><td><strong>促進腋芽生長</strong>與側枝分枝；刺激細胞分裂</td></tr>" +
          "</table>" +
          "<p>兩者的比例決定植物形態：頂芽完整時，向下運輸的生長素抑制側芽，使主莖優先向上爭取陽光。若剪去莖尖（打頂），生長素供應驟減而來自根部的<strong>細胞分裂素</strong>繼續向上輸送，腋芽解除抑制並長出茂密側枝。</p>"
        )
      },
      {
        ref: "C3.1.23",
        ahl: true,
        heading: L("Positive feedback in fruit ripening and ethylene", "果実の成熟とエチレンにおける正のフィードバック", "果實成熟與乙烯中的正反饋"),
        body: L(
          "<p><strong>Ethylene</strong> (IUPAC name: <strong>ethene</strong>, C<sub>2</sub>H<sub>4</sub>) is a gaseous phytohormone that coordinates <strong>fruit ripening</strong> in fruits such as bananas, apples and tomatoes. Unlike heart rate and ventilation—which use negative feedback to stay stable—fruit ripening is driven by <strong>positive feedback</strong>:</p>" +
          "<ol>" +
          "<li>An initial small rise in <strong>ethylene</strong> activates genes encoding ripening enzymes: enzymes that break down pectin/cellulose in cell walls (causing <strong>softening</strong>), convert starch into soluble <strong>sugars</strong> (sweetening), alter pigments (changing colour) and produce aroma molecules.</li>" +
          "<li>At the same time, ethylene stimulates the fruit cells to synthesise <strong>even more ethylene</strong>.</li>" +
          "<li>Because it is a gas, ethylene also diffuses through the air to neighbouring fruits, triggering the same self-amplifying cascade in them (the basis of \"one ripe apple ripens the bunch\").</li>" +
          "</ol>" +
          "<p>Positive feedback amplifies the response until the fruit is fully ripe rather than returning the system to its starting state.</p>",
          "<p><strong>エチレン (ethylene)</strong>（IUPAC名：<strong>エテン ethene</strong>、C<sub>2</sub>H<sub>4</sub>）は気体の植物ホルモンであり、バナナ、リンゴ、トマトなどの<strong>果実の成熟 (fruit ripening)</strong> を統合的に促進します。安定を保つ負のフィードバックを用いる心拍数や換気と異なり、果実の成熟は<strong>正のフィードバック (positive feedback)</strong> によって駆動されます。</p>" +
          "<ol>" +
          "<li>わずかな<strong>エチレン</strong>の増加が成熟に関わる酵素の遺伝子を活性化し、細胞壁のペクチンやセルロースを分解して果実を<strong>軟らかく</strong>し、デンプンを<strong>糖</strong>に変えて甘くし、色素の変化や香り成分の合成を起こします。</li>" +
          "<li>同時に、エチレンは果実の細胞に<strong>さらに多くのエチレンを合成</strong>するよう刺激します。</li>" +
          "<li>気体であるため周囲の果実にも拡散し、同じ自己増幅のカスケードを引き起こします。</li>" +
          "</ol>" +
          "<p>このように正のフィードバックは、元の状態に戻すのではなく、果実が完全に熟すまで反応を急速に増幅させます。</p>",
          "<p><strong>乙烯 (ethylene)</strong>（IUPAC 名稱：<strong>ethene</strong>，C<sub>2</sub>H<sub>4</sub>）是一種氣態植物激素，負責協調香蕉、蘋果和番茄等果實的<strong>成熟 (fruit ripening)</strong>。與依賴負反饋維持穩定的心率和通氣不同，果實成熟由<strong>正反饋 (positive feedback)</strong> 驅動：</p>" +
          "<ol>" +
          "<li>最初少量的<strong>乙烯</strong>上升會激活編碼成熟酶的基因：分解細胞壁的果膠和纖維素（令果實<strong>變軟</strong>）、把澱粉轉化為可溶性<strong>糖類</strong>（變甜）、改變色素（轉色）並產生芳香化合物。</li>" +
          "<li>同時，乙烯刺激果實細胞合成<strong>更多乙烯</strong>。</li>" +
          "<li>由於乙烯是氣體，它亦能經空氣擴散至鄰近果實，在它們體內觸發同樣的自我放大級聯反應。</li>" +
          "</ol>" +
          "<p>正反饋並非把系統帶回起點，而是不斷放大反應，直至果實完全成熟。</p>"
        ),
        examTip: L(
          "Know both names: ethylene and its IUPAC name ethene. Emphasise that ethylene stimulates BOTH ripening enzymes AND further ethylene synthesis (positive feedback).",
          "一般名の ethylene と IUPAC 構造名の ethene の両方を知っておきましょう。エチレンが「成熟酵素の活性化」と「さらなるエチレン合成の促進」の両方を引き起こす（正のフィードバック）点が重要です。",
          "緊記兩個名稱：ethylene 與其 IUPAC 名稱 ethene。答題要強調乙烯既啟動成熟酶，亦同時刺激合成更多乙烯（正反饋）。"
        )
      }
    ],

    natureOfScience: [
      L("<strong>Qualitative and quantitative observations in seedling tropisms:</strong> Qualitative observations (clear, labelled diagrams showing light direction and the region of bending) capture spatial form, while quantitative measurements (recording curvature angle in degrees and shoot length over time across replicates) allow statistical comparison. Controlling environmental variables (temperature, moisture, light wavelength) and measuring angles blindly minimise bias.",
        "<strong>芽生えの屈性における定性的・定量的観察：</strong>定性的観察（光の向きと屈曲部位を示すラベル付きの図）は空間的な形態を捉え、定量的測定（複数の反復個体で屈曲角と伸長量を経時的に測ること）は統計的な比較を可能にします。環境条件（温度・水分・光の波長）を統制し、盲検的に角度を測ることでバイアスを最小限に抑えます。",
        "<strong>幼苗向性實驗中的定性與定量觀察：</strong>定性觀察（標示光線方向與彎曲區域的清晰標註圖）記錄空間形態變化；定量量度（在重複樣本中量度偏轉角度與莖長隨時間的變化）則可作統計比較。控制環境變量（溫度、水分、光波長）及盲測角度可減少誤差與偏差。")
    ],

    keyTerms: [
      { term: L("sensory neuron", "感覚ニューロン", "感覺神經元"),
        def: L("A neuron that conducts nerve impulses from sensory receptors into the spinal cord and cerebral hemispheres.", "感覚受容器から脊髄および大脳半球へ神経インパルスを伝えるニューロン。", "把神經衝動從感覺受容器傳入脊髓和大腦半球的神經元。"),
        ahl: false },
      { term: L("motor neuron", "運動ニューロン", "運動神經元"),
        def: L("A neuron that conducts nerve impulses from the central nervous system (including the cerebral hemispheres) to effectors such as skeletal muscles.", "中枢神経系（大脳半球を含む）から骨格筋などの効果器へ神経インパルスを伝えるニューロン。", "把神經衝動從中樞神經系統（包括大腦半球）傳往骨骼肌等效應器的神經元。"),
        ahl: false },
      { term: L("interneuron", "介在ニューロン", "中間神經元"),
        def: L("A neuron inside the central nervous system (such as the spinal cord) that connects sensory neurons to motor neurons in a reflex arc.", "中枢神経系（脊髄など）の内部にあり、反射弓で感覚ニューロンと運動ニューロンをつなぐニューロン。", "位於中樞神經系統（如脊髓）內，在反射弧中連接感覺神經元與運動神經元的神經元。"),
        ahl: false },
      { term: L("reflex arc", "反射弓", "反射弧"),
        def: L("The neural pathway producing an involuntary, rapid reflex response: receptor → sensory neuron → interneuron in spinal cord → motor neuron → effector.", "受容器→感覚ニューロン→脊髄の介在ニューロン→運動ニューロン→効果器からなる、不随意的で素早い反射を起こす神経経路。", "產生非隨意快速反射反應的神經路徑：感受器 → 感覺神經元 → 脊髓中間神經元 → 運動神經元 → 效應器。"),
        ahl: false },
      { term: L("effector", "効果器", "效應器"),
        def: L("A muscle or gland that carries out a response to a nervous or hormonal signal (for example, a skeletal muscle in a pain reflex).", "神経信号やホルモン信号に応じて反応を実行する筋肉または腺（例：痛み反射における骨格筋）。", "執行神經或激素訊號反應的肌肉或腺體（例如痛覺反射中的骨骼肌）。"),
        ahl: false },
      { term: L("cerebellum", "小脳", "小腦"),
        def: L("The region of the brain below the cerebral hemispheres that coordinates skeletal muscle contraction and maintains balance.", "大脳半球の下に位置し、骨格筋の収縮を協調させ平衡（バランス）を保つ脳の領域。", "位於大腦半球下方的腦區，負責協調骨骼肌收縮與維持平衡。"),
        ahl: false },
      { term: L("melatonin", "メラトニン", "褪黑素"),
        def: L("A hormone secreted by the pineal gland during darkness, regulated by the suprachiasmatic nuclei (SCN), that modulates sleep patterns and circadian rhythms.", "暗期に視交叉上核 (SCN) の制御を受けて松果体から分泌され、睡眠パターンと概日リズムを調節するホルモン。", "在黑暗時受視交叉上核 (SCN) 調控、由松果體分泌的激素，調節睡眠模式與晝夜節律。"),
        ahl: false },
      { term: L("epinephrine (adrenaline)", "アドレナリン (epinephrine)", "腎上腺素"),
        def: L("A hormone secreted by the adrenal glands that prepares the body for vigorous activity by increasing heart rate, dilating bronchioles, diverting blood to skeletal muscles and stimulating glycogen breakdown.", "副腎から分泌され、心拍数増加・気管支拡張・骨格筋への血流増・グリコーゲン分解によって体を激しい活動に備えさせるホルモン。", "由腎上腺分泌的激素，藉加快心率、擴張細支氣管、把血液調往骨骼肌及促進糖原分解，使身體準備進行劇烈活動。"),
        ahl: false },
      { term: L("hypothalamus and pituitary gland", "視床下部と脳下垂体", "下丘腦與垂體"),
        def: L("Brain and endocrine structures that link the nervous and endocrine systems to regulate other glands and internal body conditions.", "神経系と内分泌系を結び付け、他の内分泌腺や体内環境を調節する脳と内分泌の構造。", "連接神經系統與內分泌系統的腦部與內分泌結構，用以調控其他腺體及體內環境。"),
        ahl: false },
      { term: L("medulla oblongata", "延髄", "延髓"),
        def: L("The region of the brainstem containing cardiovascular and breathing control centres that regulate heart rate and ventilation unconsciously via negative feedback.", "心拍数や換気を負のフィードバックによって無意識に調節する循環中枢・呼吸中枢を含む脳幹の領域。", "位於腦幹的區域，內含心血管中樞與呼吸中樞，透過負反饋無意識地調節心率與通氣速率。"),
        ahl: false },
      { term: L("baroreceptors and chemoreceptors", "圧受容器と化学受容器", "壓力感受器與化學感受器"),
        def: L("Sensory receptors in the aorta, carotid arteries (and brainstem for chemoreceptors) that detect blood pressure (baroreceptors) or blood CO₂/pH and O₂ (chemoreceptors).", "大動脈や頸動脈（化学受容器は脳幹にもある）にあり、血圧（圧受容器）や血中CO₂・pH・O₂（化学受容器）を感知する感覚受容器。", "位於主動脈與頸動脈（化學感受器亦位於腦幹）的感覺感受器，分別偵測血壓（壓力感受器）或血液 CO<sub>2</sub>／pH 與 O<sub>2</sub>（化學感受器）。"),
        ahl: false },
      { term: L("enteric nervous system (ENS)", "腸管神経系 (ENS)", "腸神經系統 (ENS)"),
        def: L("The network of neurons embedded in the wall of the digestive tract that coordinates involuntary smooth-muscle peristalsis independently of conscious brain input.", "消化管の壁に組み込まれたニューロン網で、意識的な脳の指令とは独立して平滑筋の不随意な蠕動運動を協調させる。", "嵌入消化道管壁內的神經元網絡，可在無需腦部意識指令下獨立協調平滑肌的非隨意蠕動。"),
        ahl: false },
      { term: L("positive phototropism", "正の光屈性", "正向光性"),
        def: L("Directional growth of a plant shoot towards a lateral light source, sensed at the shoot tip and produced by bending below the tip.", "側方からの光に向かって植物の茎が成長する反応。先端で光を感知し、先端より下で屈曲する。", "植物莖朝向單側光源的定向生長反應，由莖尖感應光線並在頂端下方發生彎曲。"),
        ahl: true },
      { term: L("phytohormone", "植物ホルモン", "植物激素"),
        def: L("A signalling chemical produced by plants in low concentrations to regulate growth, development and responses to environmental stimuli.", "植物が微量に産生し、成長・発生・環境刺激への応答を調節する信号物質。", "植物微量產生的訊號化學物，用以調節生長、發育及對環境刺激的反應。"),
        ahl: true },
      { term: L("auxin", "オーキシン", "生長素"),
        def: L("A phytohormone made in shoot tips that promotes cell elongation in shoots, inhibits axillary buds (apical dominance) and promotes root initiation.", "茎の先端で作られ、茎での細胞伸長を促進し、腋芽を抑え（頂芽優勢）、発根を促す植物ホルモン。", "在莖尖合成的植物激素，可促進莖細胞伸長、抑制腋芽生長（頂端優勢）並促進生根。"),
        ahl: true },
      { term: L("auxin efflux carrier (PIN protein)", "オーキシン排出輸送体（PINタンパク質）", "生長素外排載體（PIN 蛋白）"),
        def: L("A plasma-membrane transport protein that pumps ionised auxin out of cells in one direction; lateral repositioning to the shaded side builds an auxin gradient.", "イオン化したオーキシンを細胞外へ一方向に送り出す細胞膜の輸送タンパク質。日陰側への再配置によりオーキシン濃度勾配を作る。", "把已離子化的生長素單向泵出細胞的質膜運輸蛋白；在單側光下重新定位至背光側以建立生長素濃度梯度。"),
        ahl: true },
      { term: L("cytokinin", "サイトカイニン", "細胞分裂素"),
        def: L("A phytohormone synthesised mainly in root tips and transported upward to promote axillary bud outgrowth and lateral shoot branching.", "主に根の先端で合成され、上方へ運ばれて腋芽の伸長と側枝の分岐を促進する植物ホルモン。", "主要在根尖合成並向上運輸的植物激素，促進腋芽生長及側枝分枝。"),
        ahl: true },
      { term: L("ethylene (ethene)", "エチレン（エテン）", "乙烯"),
        def: L("A gaseous phytohormone (C₂H₄) that promotes fruit ripening and stimulates its own synthesis in a positive feedback loop.", "果実の成熟を促進し、正のフィードバックによって自身の合成も促進する気体の植物ホルモン (C₂H₄)。", "一種氣態植物激素 (C<sub>2</sub>H<sub>4</sub>)，能促進果實成熟並透過正反饋迴路刺激自身的進一步合成。"),
        ahl: true }
    ],

    misconceptions: [
      { wrong: L("In a pain reflex, nerve impulses must reach the brain and be consciously felt before the skeletal muscle contracts.",
          "痛み反射では、骨格筋が収縮する前に神経インパルスが脳に届き、痛みを感じなければならない。",
          "在痛覺反射中，神經衝動必須先傳到腦部並產生痛覺意識，骨骼肌才會收縮。"),
        right: L("The spinal cord integrates the reflex directly via an interneuron between the sensory and motor neurons. The muscle moves before pain signals reach conscious awareness in the cerebral hemispheres.",
          "脊髄が感覚ニューロンと運動ニューロンをつなぐ介在ニューロンを介して直接反射を統合するため、大脳半球で痛みを感じる前に筋肉が動きます。",
          "脊髓透過連接感覺與運動神經元的中間神經元直接完成整合，肌肉在大腦半球意識到痛楚之前便已收縮。") },
      { wrong: L("Breathing rate increases during exercise mainly because chemoreceptors detect falling blood oxygen concentration.",
          "運動中に呼吸数が増えるのは、主に化学受容器が血中酸素濃度の低下を感知するからである。",
          "運動時呼吸率上升主要是因為化學感受器偵測到血液氧氣濃度下降。"),
        right: L("Ventilation rate is normally driven by rising blood CO₂ (which lowers blood pH). Chemoreceptors detect higher CO₂ / lower pH and signal the medulla oblongata to increase diaphragm and intercostal contraction.",
          "通常の換気調節の主な刺激は血中CO₂の上昇（血液pHの低下）です。化学受容器がこれを感知し、延髄が横隔膜と肋間筋の収縮を増やします。",
          "正常情況下，通氣速率主要由升高的血液 CO<sub>2</sub>（令血液 pH 下降）驅動；化學感受器偵測高 CO<sub>2</sub>／低 pH 後通知延髓加快橫膈膜與肋間肌的收縮。") },
      { wrong: L("The brain consciously controls peristalsis along the entire digestive tract just as it controls swallowing.",
          "嚥下と同じように、消化管全体の蠕動運動も脳が意識的に制御している。",
          "正如控制吞嚥一樣，整個消化道的蠕動都由腦部有意識地控制。"),
        right: L("The central nervous system controls voluntary swallowing and egestion, whereas involuntary smooth-muscle peristalsis along the gut is coordinated locally by the enteric nervous system (ENS).",
          "中枢神経系が制御するのは随意的な嚥下と排便であり、消化管に沿った平滑筋の不随意な蠕動運動は腸管神経系 (ENS) が局所的に調節します。",
          "中樞神經系統控制隨意的吞嚥與排遺，而沿腸道平滑肌的非隨意蠕動則由腸神經系統 (ENS) 局部協調。") },
      { wrong: L("In positive phototropism, auxin moves towards the illuminated side of the shoot to make it grow towards light.",
          "正の光屈性では、光の方へ曲げるためにオーキシンが茎の光の当たる側へ移動する。",
          "在正向光性中，生長素會移向莖的向光側，使莖向光生長。"),
        right: L("Lateral light repositions PIN efflux carriers to the shaded side of shoot cells, pumping auxin to the shaded side. Higher auxin there activates proton pumps and loosens cell walls so the shaded side elongates faster, bending the shoot towards the light.",
          "側方光を受けるとPIN排出輸送体が日陰側へ移動し、オーキシンを日陰側へ送り出します。日陰側でプロトンポンプが働き細胞壁が緩んでより速く伸長するため、茎は光側へ曲がります。",
          "單側光使 PIN 外排載體重新定位至細胞的背光側，把生長素泵向背光側；背光側生長素較高，激活質子泵並鬆弛細胞壁使該側伸長更快，從而令莖向光彎曲。") },
      { wrong: L("Ethylene (ethene) inhibits its own production by negative feedback once fruit ripening begins.",
          "果実の成熟が始まると、エチレン（エテン）は負のフィードバックによって自身の産生を抑える。",
          "果實開始成熟後，乙烯會透過負反饋抑制自身的產生。"),
        right: L("Ethylene drives ripening through positive feedback: it triggers ripening enzymes and simultaneously stimulates cells to produce even more ethylene, rapidly amplifying ripening.",
          "エチレンは正のフィードバックで成熟を進めます。成熟酵素を活性化すると同時にさらに多くのエチレンを合成させ、成熟を急速に増幅します。",
          "乙烯透過正反饋推動果實成熟：它既啟動成熟酶，同時刺激細胞合成更多乙烯，使成熟過程迅速自我放大。") }
    ],

    beyondSyllabus: [
      L("You do not need to name the 12 cranial nerves (apart from knowing the vagus nerve slows the heart in C3.1.14) or spinal nerve plexuses.",
        "12対の脳神経の名称（C3.1.14で心拍を下げる迷走神経は除く）や脊髄神経叢を覚える必要はありません。",
        "你不需要背誦 12 對腦神經的名稱（除 C3.1.14 減慢心率的迷走神經外）或脊神經叢的名稱。"),
      L("You do not need to learn named brain lobes or regions beyond the cerebral hemispheres, cerebellum, medulla oblongata, hypothalamus, pituitary gland and pineal gland.",
        "大脳半球・小脳・延髄・視床下部・脳下垂体・松果体以外の、細かな脳葉や脳領域の名称は不要です。",
        "除了大腦半球、小腦、延髓、下丘腦、垂體和松果體外，你不需要認識其他具名腦葉或腦區。"),
      L("You do not need to study other plant hormones such as gibberellins or abscisic acid (ABA); only auxin, cytokinin and ethylene (ethene) are required here.",
        "ジベレリンやアブシシン酸など他の植物ホルモンは範囲外です。ここで必要なのはオーキシン、サイトカイニン、エチレンのみです。",
        "你不需要學習赤黴素或脫落酸等其他植物激素；本課題只需掌握生長素、細胞分裂素和乙烯。"),
      L("You do not need to draw or memorise the chemical structural formula or biochemical synthesis pathway of IAA (indole-3-acetic acid).",
        "IAA（インドール-3-酢酸）の化学構造式や生合成経路を暗記・描画する必要はありません。",
        "你不需要繪畫或背誦吲哚-3-乙酸 (IAA) 的化學結構式或生物合成途徑。"),
      L("You do not need to name expansin proteins or detailed cell-wall enzyme names; explaining that H⁺ pumping acidifies the wall and loosens cellulose cross-links is sufficient.",
        "エクスパンシンなどの詳細な細胞壁タンパク質の名称は不要です。H⁺の能動輸送による酸性化がセルロース架橋を緩める説明で十分です。",
        "你不需要背誦擴展蛋白 (expansins) 等詳細細胞壁蛋白名稱；只要解釋 H<sup>+</sup> 泵送使細胞壁酸化並鬆弛纖維素交聯即可。")
    ],

    links: [
      { to: "B3.1", why: L("Ventilation movements driven by the diaphragm and intercostal muscles are regulated by brainstem chemoreceptors detecting blood CO₂ and pH.", "横隔膜と肋間筋による換気運動は、血中CO₂とpHを感知する脳幹の化学受容器によって調節されます。", "由橫膈膜與肋間肌驅動的通氣運動，受偵測血液 CO<sub>2</sub> 與 pH 的腦幹化學感受器調節。") },
      { to: "B3.2", why: L("The SA node initiates each heartbeat myogenically, while sympathetic and vagus nerves adjust its rate; blood also transports hormones such as melatonin and epinephrine.", "洞房結節が自律的に拍動を始め、交感神経と迷走神経がその速さを調節します。血液はメラトニンやアドレナリンなどのホルモンも運びます。", "竇房結自主啟動每次心跳，並由交感與迷走神經調節速率；血液亦運送褪黑素與腎上腺素等激素。") },
      { to: "B3.3", why: L("Skeletal muscles act as effectors in reflexes and voluntary movement, coordinated by motor neurons and the cerebellum.", "骨格筋は反射や随意運動の効果器として働き、運動ニューロンと小脳によって協調されます。", "骨骼肌在反射和隨意運動中充當效應器，由運動神經元及小腦共同協調。") },
      { to: "C2.1", why: L("Epinephrine binds transmembrane GPCRs to raise cAMP and trigger glycogenolysis; plant and animal hormones both bind specific receptors to initiate signal transduction.", "アドレナリンはGPCRに結合してcAMPを増やしグリコーゲン分解を起こします。動植物のホルモンはいずれも特異的受容体に結合して情報伝達を始めます。", "腎上腺素與 GPCR 結合以提升 cAMP 並觸發糖原分解；動植物激素皆透過結合特定受體啟動訊號轉導。") },
      { to: "C2.2", why: L("Skin nociceptors generate action potentials conducted along myelinated sensory neurons and integrated across synapses in the spinal cord and brain.", "皮膚の痛覚受容器で生じた活動電位は有髄の感覚ニューロンを伝わり、脊髄や脳のシナプスで統合されます。", "皮膚痛覺感受器產生的動作電位沿有髓鞘感覺神經元傳導，並在脊髓與腦部的突觸進行整合。") },
      { to: "D3.3", why: L("Negative feedback control of blood pressure and blood CO₂/pH in C3.1 illustrates the same homeostatic principles that regulate blood glucose and body temperature.", "C3.1の血圧や血中CO₂・pHの負のフィードバック調節は、血糖値や体温を保つ恒常性と同じ原理に基づきます。", "C3.1 中對血壓與血液 CO<sub>2</sub>／pH 的負反饋控制，體現與調節血糖和體溫相同的體內平衡原理。") }
    ],

    questions: [
      {
        id: "c3-1-q01", type: "mcq", ahl: false, difficulty: 1, ref: "C3.1.1–2", paper: "1A",
        stem: L("Which sequence correctly orders the biological hierarchy of subsystems from lowest to highest level in a multicellular animal?",
          "多細胞動物におけるサブシステムの階層構造を、低いレベルから高いレベルへ正しく並べたものはどれか。",
          "以下哪項正確按由低至高的層次排列多細胞動物的子系統？"),
        options: [
          L("Cells → tissues → organs → body systems", "細胞 → 組織 → 器官 → 器官系", "細胞 → 組織 → 器官 → 身體系統"),
          L("Tissues → cells → organs → body systems", "組織 → 細胞 → 器官 → 器官系", "組織 → 細胞 → 器官 → 身體系統"),
          L("Cells → organs → tissues → body systems", "細胞 → 器官 → 組織 → 器官系", "細胞 → 器官 → 組織 → 身體系統"),
          L("Organs → tissues → cells → body systems", "器官 → 組織 → 器官 → 器官系", "器官 → 組織 → 細胞 → 身體系統")
        ],
        answer: 0,
        explanation: L(
          "A is correct: specialised cells form tissues, tissues combine into organs, and organs coordinate as body systems producing emergent properties for survival. B, C and D place cells, tissues or organs in the wrong order.",
          "Aが正解です。特殊化した細胞が組織を作り、組織が集まって器官となり、器官が器官系として統合されて生存に必要な創発的特性を生み出します。B・C・Dは階層順が誤りです。",
          "A 正確：特化細胞組成組織，組織構成器官，器官協調成為身體系統並產生維持生存的突現特性。B、C 和 D 的層次次序錯誤。"
        )
      },
      {
        id: "c3-1-q02", type: "match", ahl: false, difficulty: 1, ref: "C3.1.4–10", paper: "1A",
        stem: L("Match each nervous-system structure with its primary role.",
          "神経系の各構造と、その主な働きを組み合わせなさい。",
          "把神經系統各結構與其主要功能配對。"),
        pairs: [
          { left: L("Cerebellum", "小脳", "小腦"),
            right: L("Coordinates skeletal muscle contraction and balance", "骨格筋の収縮を協調させ、バランスを保つ", "協調骨骼肌收縮並維持平衡") },
          { left: L("Spinal cord", "脊髄", "脊髓"),
            right: L("Integrates unconscious reflexes and relays impulses between body and brain", "無意識の反射を統合し、体と脳の間でインパルスを中継する", "整合無意識反射並在身體與腦之間傳遞衝動") },
          { left: L("Cerebral hemispheres", "大脳半球", "大腦半球"),
            right: L("Receives sensory input and initiates voluntary motor output", "感覚入力を受け取り、随意運動の出力を開始する", "接收感覺輸入並啟動隨意運動輸出") },
          { left: L("Peripheral nerve", "末梢神経", "外周神經"),
            right: L("A bundle of nerve fibres containing both sensory and motor axons", "感覚ニューロンと運動ニューロンの両方の軸索を含む神経繊維の束", "包含感覺與運動軸突的神經纖維束") }
        ],
        explanation: L(
          "Voluntary movement starts in the cerebral hemispheres, the cerebellum fine-tunes balance and coordination, the spinal cord integrates unconscious reflexes and relays signals, and peripheral nerves bundle sensory and motor fibres together.",
          "随意運動は大脳半球で始まり、小脳がバランスと協調を微調整し、脊髄が無意識の反射と中継を担い、末梢神経は感覚繊維と運動繊維を束ねています。",
          "隨意運動由大腦半球啟動，小腦微調平衡與協調，脊髓整合無意識反射並傳遞訊號，而外周神經將感覺與運動纖維捆綁在一起。"
        )
      },
      {
        id: "c3-1-q03", type: "order", ahl: false, difficulty: 2, ref: "C3.1.9", paper: "1A",
        stem: L("Put the events of a pain reflex arc in the correct order after a finger touches a hot pan.",
          "指が熱い鍋に触れたときの痛み反射弓の出来事を正しい順に並べなさい。",
          "手指觸碰熱鍋後，把痛覺反射弧的事件按正確次序排列。"),
        items: [
          L("Pain receptor in the skin detects heat and triggers an impulse", "皮膚の痛覚受容器が熱を感知してインパルスを発生させる", "皮膚痛覺感受器偵測高熱並產生衝動"),
          L("Sensory neuron carries the impulse to the spinal cord", "感覚ニューロンが脊髄へインパルスを伝える", "感覺神經元把衝動傳至脊髓"),
          L("Interneuron in the spinal cord relays the signal to a motor neuron", "脊髄内の介在ニューロンが運動ニューロンへ信号を伝える", "脊髓中的中間神經元把訊號傳遞給運動神經元"),
          L("Motor neuron conducts the impulse to the arm muscle", "運動ニューロンが腕の筋肉へインパルスを伝える", "運動神經元把衝動傳往手臂肌肉"),
          L("Skeletal muscle effector contracts to pull the hand away", "効果器である骨格筋が収縮して手を引っ込める", "骨骼肌效應器收縮把手縮回")
        ],
        explanation: L(
          "A pain reflex arc always follows: receptor → sensory neuron → interneuron in spinal cord → motor neuron → skeletal muscle effector.",
          "痛み反射弓は常に「受容器 → 感覚ニューロン → 脊髄の介在ニューロン → 運動ニューロン → 効果器（骨格筋）」の順に伝わります。",
          "痛覺反射弧永遠依循：感受器 → 感覺神經元 → 脊髓中間神經元 → 運動神經元 → 骨骼肌效應器。"
        )
      },
      {
        id: "c3-1-q04", type: "mcq", ahl: false, difficulty: 2, ref: "C3.1.8–9", paper: "1A",
        stem: L("A person steps on a sharp tack and pulls their foot up before consciously feeling pain. Which statement explains why?",
          "画びょうを踏んだとき、痛みを感じる前に足を引っ込める。その理由を説明しているのはどれか。",
          "某人踩到尖釘後，在意識到痛楚前便縮起腳。哪項陳述解釋了原因？"),
        options: [
          L("The sensory neuron synapses directly with an interneuron in the spinal cord that activates the motor neuron without waiting for the cerebral hemispheres.",
            "感覚ニューロンが脊髄内の介在ニューロンにシナプスし、大脳半球での処理を待たずに運動ニューロンを活性化するため。",
            "感覺神經元與脊髓中的中間神經元形成突觸，無需等待大腦半球處理便激活運動神經元。"),
          L("Nerves contain only motor fibres in the leg, so sensory signals cannot reach the brain.",
            "脚の神経には運動繊維しか含まれておらず、感覚信号は脳に届かないため。",
            "腿部的神經只含運動纖維，因此感覺訊號無法到達腦部。"),
          L("The cerebellum initiates the withdrawal reflex directly via epinephrine.",
            "小脳がアドレナリンを介して直接逃避反射を開始するため。",
            "小腦透過腎上腺素直接啟動縮回反射。"),
          L("Smooth muscle in the foot responds faster than skeletal muscle controlled by the CNS.",
            "足の平滑筋が中枢神経系に制御される骨格筋よりも速く反応するため。",
            "足部平滑肌比受中樞神經系統控制的骨骼肌反應更快。")
        ],
        answer: 0,
        explanation: L(
          "A is correct: spinal cord integration allows rapid involuntary contraction of the skeletal muscle effector before ascending impulses reach conscious awareness in the cerebral hemispheres. B is wrong because peripheral nerves are mixed bundles of sensory and motor fibres. C and D confuse the cerebellum/hormones and smooth vs skeletal muscle.",
          "Aが正解です。脊髄での統合により、上行する信号が大脳半球で意識される前に効果器である骨格筋が素早く収縮します。Bは末梢神経が混合神経であるため誤り、CとDは小脳や平滑筋と混同しています。",
          "A 正確：脊髓整合使骨骼肌效應器在上行衝動到達大腦半球產生意識前便迅速收縮。B 錯誤，因為外周神經是感覺與運動纖維的混合束；C 與 D 混淆了小腦／激素及平滑肌與骨骼肌。"
        )
      },
      {
        id: "c3-1-q05", type: "multi", ahl: false, difficulty: 2, ref: "C3.1.12", paper: "1A",
        stem: L("Which physiological changes are caused by epinephrine (adrenaline) secreted from the adrenal glands during vigorous activity? Select all that apply.",
          "激しい活動の際、副腎から分泌されるアドレナリン (epinephrine) によって起こる生理変化はどれか。当てはまるものをすべて選びなさい。",
          "劇烈活動時，腎上腺分泌的腎上腺素 (epinephrine) 會引起哪些生理變化？選出所有適用者。"),
        options: [
          L("Increase in heart rate", "心拍数の増加", "心率加快"),
          L("Bronchodilation (widening of bronchioles)", "気管支拡張（細気管支の拡張）", "支氣管擴張（細支氣管擴闊）"),
          L("Vasodilation of arterioles supplying skeletal muscles", "骨格筋へ向かう細動脈の血管拡張", "通往骨骼肌的小動脈血管舒張"),
          L("Vasoconstriction of arterioles supplying the digestive tract", "消化管へ向かう細動脈の血管収縮", "通往消化道的小動脈血管收縮"),
          L("Inhibition of glycogen breakdown in the liver", "肝臓におけるグリコーゲン分解の抑制", "抑制肝臟中的糖原分解")
        ],
        answer: [0, 1, 2, 3],
        explanation: L(
          "Epinephrine increases heart rate, dilates bronchioles for airflow, vasodilates vessels to skeletal muscles and vasoconstricts vessels to the gut. Option E is false: epinephrine stimulates glycogenolysis (glycogen breakdown to glucose) to supply working muscles.",
          "アドレナリンは心拍数増・気管支拡張・骨格筋への血管拡張・消化管への血管収縮を引き起こします。Eは誤りで、実際にはグリコーゲン分解（グリコーゲンからグルコースへの分解）を促進します。",
          "腎上腺素加快心率、擴張細支氣管、舒張通往骨骼肌的血管並收縮通往腸胃的血管。E 錯誤：腎上腺素刺激糖原分解以釋出葡萄糖供應肌肉。"
        )
      },
      {
        id: "c3-1-q06", type: "short", ahl: false, difficulty: 2, ref: "C3.1.11, C3.1.13", paper: "2", commandTerm: "Outline", marks: 4,
        stem: L("Outline how the nervous and endocrine systems interact to regulate sleep–wake patterns using melatonin.",
          "メラトニンを用いて睡眠と覚醒のパターンを調節する際、神経系と内分泌系がどのように連携するかを概説しなさい。",
          "概述神經系統與內分泌系統如何互相配合，透過褪黑素調節睡眠與清醒模式。"),
        markscheme: [
          L("Light cues are detected by retinal cells and sent to the suprachiasmatic nuclei (SCN) in the hypothalamus",
            "光の情報が網膜の細胞で感知され、視床下部の視交叉上核 (SCN) へ送られる",
            "視網膜細胞偵測光線訊號並傳送至下丘腦的視交叉上核 (SCN)"),
          L("The hypothalamus / SCN links neural light signals to endocrine control of the pineal gland",
            "視床下部／SCNが光の神経信号を松果体の内分泌制御に結び付ける",
            "下丘腦／SCN 把光線神經訊號連接至松果體的內分泌控制"),
          L("Darkness stops inhibition so the pineal gland secretes melatonin into the blood (daylight inhibits melatonin release)",
            "暗くなると抑制が解けて松果体から血液中にメラトニンが分泌される（日中は分泌が抑制される）",
            "黑暗解除抑制，使松果體向血液分泌褪黑素（日間光照抑制褪黑素釋放）"),
          L("Rising melatonin promotes sleepiness / sets circadian rhythm; falling melatonin in light promotes wakefulness",
            "メラトニン上昇が眠気と概日リズムを促し、光のもとでの減少が覚醒を促す",
            "褪黑素上升促進睡意及維持晝夜節律；光照下下降使人清醒")
        ],
        modelAnswer: L(
          "Light is detected by the retina and signals the suprachiasmatic nuclei (SCN) in the hypothalamus, linking nervous input to endocrine output. In daylight, the SCN inhibits the pineal gland; in darkness, inhibition is lifted and the pineal gland secretes melatonin into the blood. Elevated melatonin promotes sleep as part of the circadian rhythm, while falling melatonin in the morning promotes wakefulness.",
          "光は網膜で感知され、神経信号を視床下部の視交叉上核 (SCN) へ送り、神経系と内分泌系をつなぐ。日中はSCNが松果体を抑制するが、暗くなると抑制が解けて松果体から血液中にメラトニンが分泌される。血中メラトニンの上昇は概日リズムの一部として睡眠を促し、朝の減少は覚醒を促す。",
          "視網膜偵測光線後把神經訊號傳至下丘腦的視交叉上核 (SCN)，連接神經輸入與內分泌輸出。日間光線下 SCN 抑制松果體；黑暗時抑制解除，松果體把褪黑素分泌入血液。褪黑素升高作為晝夜節律的一部分促進睡眠，清晨下降則使人清醒。"
        )
      },
      {
        id: "c3-1-q07", type: "short", ahl: false, difficulty: 3, ref: "C3.1.14–15", paper: "1B", commandTerm: "Explain", marks: 5,
        stem: L("The table shows physiological measurements recorded from a healthy adult under three controlled conditions (illustrative data). (a) Deduce which receptor type triggers the change in heart rate in Condition B and explain how the nervous system produces this change. (b) Explain why ventilation rate doubles in Condition C.",
          "表は、健康な成人から3つの統制された条件下で記録された生理測定値である（説明用データ）。(a) 条件Bで心拍数の変化を引き起こす受容器の種類を推論し、神経系がどのようにその変化を起こすか説明しなさい。(b) 条件Cで換気速度が2倍になる理由を説明しなさい。",
          "下表顯示健康成人在三種受控條件下錄得的生理測量數據（示範數據）。(a) 推斷條件 B 中觸發心率變化的感受器類型，並解釋神經系統如何產生該變化。(b) 解釋為何條件 C 中通氣速率加倍。"),
        data: L(
          "<table><tr><th>Condition</th><th>Mean arterial pressure / mmHg</th><th>Blood CO<sub>2</sub> / kPa</th><th>Blood pH</th><th>Heart rate / beats min<sup>−1</sup></th><th>Ventilation rate / breaths min<sup>−1</sup></th></tr><tr><td>A: Resting quietly</td><td>95</td><td>5.3</td><td>7.40</td><td>68</td><td>14</td></tr><tr><td>B: Sudden rise in blood pressure at rest</td><td>125</td><td>5.3</td><td>7.40</td><td>54</td><td>14</td></tr><tr><td>C: Breathing air enriched with CO<sub>2</sub> at rest</td><td>95</td><td>6.4</td><td>7.29</td><td>86</td><td>28</td></tr></table>",
          "<table><tr><th>条件</th><th>平均動脈血圧 / mmHg</th><th>血中CO<sub>2</sub> / kPa</th><th>血液pH</th><th>心拍数 / 回 min<sup>−1</sup></th><th>換気速度 / 回 min<sup>−1</sup></th></tr><tr><td>A：安静時</td><td>95</td><td>5.3</td><td>7.40</td><td>68</td><td>14</td></tr><tr><td>B：安静時の急激な血圧上昇</td><td>125</td><td>5.3</td><td>7.40</td><td>54</td><td>14</td></tr><tr><td>C：安静時にCO<sub>2</sub>濃度の高い空気を吸入</td><td>95</td><td>6.4</td><td>7.29</td><td>86</td><td>28</td></tr></table>",
          "<table><tr><th>條件</th><th>平均動脈壓 / mmHg</th><th>血液 CO<sub>2</sub> / kPa</th><th>血液 pH</th><th>心率 / 次 min<sup>−1</sup></th><th>通氣速率 / 次 min<sup>−1</sup></th></tr><tr><td>A：平靜休息</td><td>95</td><td>5.3</td><td>7.40</td><td>68</td><td>14</td></tr><tr><td>B：靜止時血壓突然升高</td><td>125</td><td>5.3</td><td>7.40</td><td>54</td><td>14</td></tr><tr><td>C：靜止時吸入含較高 CO<sub>2</sub> 空氣</td><td>95</td><td>6.4</td><td>7.29</td><td>86</td><td>28</td></tr></table>"
        ),
        markscheme: [
          L("(a) Baroreceptors (stretch receptors in aorta / carotid arteries) detect the rise in arterial blood pressure (95 to 125 mmHg)",
            "(a) 大動脈・頸動脈の圧受容器が動脈血圧の上昇（95から125 mmHg）を感知する",
            "(a) 主動脈／頸動脈的壓力感受器偵測動脈壓上升（95 至 125 mmHg）"),
          L("(a) Sensory impulses travel to the medulla oblongata (cardiovascular centre)",
            "(a) 感覚インパルスが延髄（循環中枢）へ送られる",
            "(a) 感覺衝動傳送至延髓（心血管中樞）"),
          L("(a) Medulla sends more impulses down the parasympathetic vagus nerve (and fewer along the sympathetic accelerator nerve) to the SA node, slowing heart rate (68 to 54 beats min⁻¹)",
            "(a) 延髄は副交感神経である迷走神経を通じてSA結節への抑制信号を強め（交感神経の促進信号を減らし）、心拍数を下げる（68から54回 min⁻¹）",
            "(a) 延髓經副交感迷走神經向竇房結發出較多抑制衝動（同時減少交感心加速神經輸出），減慢心率（68 降至 54 次 min<sup>−1</sup>）"),
          L("(b) Higher blood CO₂ (5.3 to 6.4 kPa) lowers blood pH (7.40 to 7.29), detected by chemoreceptors (aorta, carotid arteries, brainstem)",
            "(b) 血中CO₂上昇（5.3から6.4 kPa）と血液pH低下（7.40から7.29）を化学受容器（大動脈・頸動脈・脳幹）が感知する",
            "(b) 化學感受器（主動脈、頸動脈及腦幹）偵測血液 CO<sub>2</sub> 上升（5.3 至 6.4 kPa）及血液 pH 下降（7.40 至 7.29）"),
          L("(b) Breathing centre in medulla oblongata increases impulses to the diaphragm and intercostal muscles, increasing ventilation rate (14 to 28) to expel CO₂ by negative feedback",
            "(b) 延髄の呼吸中枢が横隔膜と肋間筋へのインパルスを増やし、換気速度（14から28）を上げて負のフィードバックでCO₂を排出する",
            "(b) 延髓呼吸中樞增加傳往橫膈膜與肋間肌的衝動，令通氣速率加倍（14 至 28）藉負反饋排出 CO<sub>2</sub>")
        ],
        modelAnswer: L(
          "(a) In Condition B, CO₂ and pH are unchanged while arterial pressure rises from 95 to 125 mmHg, so baroreceptors in the aorta and carotid arteries are stimulated. They send impulses to the medulla oblongata, which increases parasympathetic vagus nerve output (and decreases sympathetic cardiac accelerator output) to the SA node, lowering heart rate from 68 to 54 beats min⁻¹. (b) In Condition C, blood CO₂ rises (5.3 to 6.4 kPa) and pH drops (7.40 to 7.29). Chemoreceptors detect this and stimulate the breathing centre in the medulla oblongata, which sends more frequent impulses to the diaphragm and intercostal muscles, doubling ventilation rate from 14 to 28 breaths min⁻¹ to restore blood CO₂ and pH.",
          "(a) 条件BではCO₂とpHが一定のまま動脈圧が95から125 mmHgへ上がっているため、大動脈・頸動脈の圧受容器が刺激される。延髄へ信号が送られ、延髄が迷走神経（副交感神経）の活動を強めてSA結節に働き（交感神経の促進を抑え）、心拍数を68から54回 min⁻¹へ下げる。(b) 条件Cでは血中CO₂が上昇し（5.3→6.4 kPa）、pHが低下している（7.40→7.29）。化学受容器がこれを感知して延髄の呼吸中枢を刺激し、横隔膜と肋間筋への指令を増やすことで換気速度を14から28回 min⁻¹へ2倍にし、CO₂とpHを元に戻す。",
          "(a) 條件 B 中 CO<sub>2</sub> 和 pH 不變而動脈壓由 95 升至 125 mmHg，因此刺激主動脈和頸動脈的壓力感受器。它們把訊號傳至延髓，延髓增加副交感迷走神經向竇房結的輸出（並減少交感心加速神經輸出），使心率由 68 降至 54 次 min<sup>−1</sup>。(b) 條件 C 中血液 CO<sub>2</sub> 上升（5.3 至 6.4 kPa）令 pH 下降（7.40 至 7.29）。化學感受器偵測此變化並刺激延髓呼吸中樞，向橫膈膜及肋間肌發出更頻密衝動，使通氣速率由 14 加倍至 28 次 min<sup>−1</sup> 以恢復正常 CO<sub>2</sub> 與 pH。"
        )
      },
      {
        id: "c3-1-q08", type: "mcq", ahl: false, difficulty: 3, ref: "C3.1.14", paper: "1A",
        stem: L("During exercise, muscle cells consume oxygen and release carbon dioxide rapidly. Which pathway increases heart rate in response to the resulting rise in blood CO₂?",
          "運動中、筋細胞は酸素を消費し二酸化炭素を急速に放出する。その結果生じる血中CO₂上昇に応じて心拍数を上げる経路はどれか。",
          "運動時，肌肉細胞快速消耗氧氣並釋放二氧化碳。哪條路徑會因應血液 CO<sub>2</sub> 上升而加快心率？"),
        options: [
          L("Chemoreceptors → medulla oblongata → cardiac accelerator (sympathetic) nerve → SA node",
            "化学受容器 → 延髄 → 心臓促進神経（交感神経） → 洞房結節",
            "化學感受器 → 延髓 → 心加速神經（交感神經） → 竇房結"),
          L("Baroreceptors → cerebellum → vagus nerve → SA node",
            "圧受容器 → 小脳 → 迷走神経 → 洞房結節",
            "壓力感受器 → 小腦 → 迷走神經 → 竇房結"),
          L("Chemoreceptors → cerebral hemispheres → vagus nerve → AV valves",
            "化学受容器 → 大脳半球 → 迷走神経 → 房室弁",
            "化學感受器 → 大腦半球 → 迷走神經 → 房室瓣"),
          L("Baroreceptors → spinal cord → somatic motor neuron → cardiac muscle",
            "圧受容器 → 脊髄 → 体性運動ニューロン → 心筋",
            "壓力感受器 → 脊髓 → 軀體運動神經元 → 心肌")
        ],
        answer: 0,
        explanation: L(
          "A is correct: chemoreceptors detect elevated blood CO₂ / lower pH and signal the medulla oblongata, which stimulates the sinoatrial (SA) node via the sympathetic cardiac accelerator nerve. B and C wrongly name the vagus nerve (which slows heart rate) and wrong brain regions (cerebellum/cerebral hemispheres). D wrongly uses somatic motor neurons instead of autonomic nerves to the SA node.",
          "Aが正解です。化学受容器が血中CO₂上昇・pH低下を感知して延髄に伝え、延髄が交感神経の心臓促進神経を介して洞房結節 (SA node) を刺激します。B・Cは心拍数を下げる迷走神経や異なる脳領域（小脳・大脳半球）を挙げているため誤り、Dは自律神経ではなく体性運動ニューロンとしている点が誤りです。",
          "A 正確：化學感受器偵測高血液 CO<sub>2</sub>／低 pH 並通知延髓，延髓經交感心加速神經刺激竇房結 (SA node)。B 和 C 錯用減慢心率的迷走神經及錯誤腦區（小腦／大腦半球）；D 錯用軀體運動神經元而非作用於竇房結的自主神經。"
        )
      },
      {
        id: "c3-1-q09", type: "short", ahl: false, difficulty: 2, ref: "C3.1.16", paper: "2", commandTerm: "Distinguish", marks: 3,
        stem: L("Distinguish between the roles of the central nervous system (CNS) and the enteric nervous system (ENS) in controlling movement in the digestive system.",
          "消化系における運動の制御において、中枢神経系 (CNS) と腸管神経系 (ENS) の役割を区別しなさい。",
          "區分中樞神經系統 (CNS) 與腸神經系統 (ENS) 在控制消化系統運動中的角色。"),
        markscheme: [
          L("CNS controls voluntary stages at the two ends: swallowing (top of oesophagus) and egestion (external anal sphincter)",
            "CNSは消化管の両端における随意的な段階（嚥下と排便）を制御する",
            "CNS 控制消化道兩端的隨意階段：吞嚥（食道頂端）和排遺（肛門外括約肌）"),
          L("CNS acts through skeletal muscles (conscious control), whereas ENS coordinates smooth muscle involuntarily",
            "CNSは骨格筋を介して意識的に働くのに対し、ENSは平滑筋を不随意に協調させる",
            "CNS 經骨骼肌作有意識控制，而 ENS 則非隨意地協調平滑肌"),
          L("ENS is embedded in the gut wall and drives peristalsis along the oesophagus, stomach and intestines without conscious brain input",
            "ENSは消化管の壁に存在し、脳からの意識的な指令なしに食道・胃・腸に沿った蠕動運動を起こす",
            "ENS 嵌入腸道管壁內，在無需腦部意識輸入下沿食道、胃和腸道推動蠕動")
        ],
        modelAnswer: L(
          "The central nervous system controls voluntary movements involving skeletal muscle at the entry and exit of the gut—swallowing and egestion. By contrast, the enteric nervous system is a local network of neurons in the gut wall that coordinates involuntary smooth-muscle peristalsis along the oesophagus, stomach and intestines without conscious input from the brain.",
          "中枢神経系は消化管の入口と出口における骨格筋の随意運動（嚥下と排便）を制御する。これに対し、腸管神経系は消化管壁にある局所的なニューロン網であり、脳からの意識的指令なしに食道・胃・腸に沿った平滑筋の不随意な蠕動運動を協調させる。",
          "中樞神經系統控制消化道出入口涉及骨骼肌的隨意運動——吞嚥和排遺。相反，腸神經系統是位於腸壁的局部神經元網絡，在無需腦部意識輸入下，協調沿食道、胃和腸道平滑肌的非隨意蠕動。"
        )
      },
      {
        id: "c3-1-q10", type: "short", ahl: false, difficulty: 3, ref: "C3.1.15", paper: "1B", commandTerm: "Deduce", marks: 4,
        stem: L("The graph shows ventilation rate and blood CO₂ partial pressure in a person before, during and after 4 minutes of moderate exercise (shaded from 2 to 6 min; illustrative data). (a) Calculate the percentage increase in ventilation rate from rest (t = 2 min) to the end of exercise (t = 6 min). (b) Explain how negative feedback brings both ventilation rate and blood CO₂ back to baseline between t = 6 min and t = 10 min.",
          "グラフは、4分間の中等度の運動（網掛けの2〜6分）の前後における換気速度と血中CO₂分圧を示している（説明用データ）。(a) 安静時（t = 2分）から運動終了時（t = 6分）までの換気速度の増加率（%）を計算しなさい。(b) t = 6分からt = 10分の間に、負のフィードバックによって換気速度と血中CO₂が基準値に戻る仕組みを説明しなさい。",
          "圖表顯示一名人士在進行 4 分鐘中等強度運動（陰影區 2 至 6 分鐘）前後的通氣速率與血液 CO<sub>2</sub> 分壓（示範數據）。(a) 計算由休息（t = 2 分鐘）至運動結束（t = 6 分鐘）通氣速率的百分比升幅。(b) 解釋在 t = 6 分鐘至 10 分鐘期間，負反饋如何使通氣速率及血液 CO<sub>2</sub> 回復基線水平。"),
        data: (function () {
          var svg = function (aria, xl, yl1, yl2, leg1, leg2, exLbl) {
            return '<svg viewBox="0 0 420 245" style="width:100%;max-width:460px;height:auto" role="img" aria-label="' + aria + '">' +
              '<rect x="55" y="30" width="290" height="160" fill="none" stroke="var(--line, #D3DAE5)" stroke-width="1"/>' +
              '<rect x="113" y="30" width="116" height="160" fill="var(--accent-soft, #DCEFF2)" opacity="0.5"/>' +
              '<text x="171" y="44" font-size="10" text-anchor="middle" fill="var(--accent-ink, #075363)">' + exLbl + '</text>' +
              '<g stroke="var(--line, #D3DAE5)" stroke-width="0.8" stroke-dasharray="2 4">' +
              '<line x1="55" y1="150" x2="345" y2="150"/><line x1="55" y1="110" x2="345" y2="110"/><line x1="55" y1="70" x2="345" y2="70"/>' +
              '</g>' +
              '<polyline fill="none" stroke="var(--accent, #0A6C7D)" stroke-width="2.4" stroke-linejoin="round" points="55,134 113,134 142,102 171,78 229,62 258,94 287,118 345,134"/>' +
              '<polyline fill="none" stroke="var(--bad, #B93227)" stroke-width="2.2" stroke-dasharray="5 3" stroke-linejoin="round" points="55,142 113,142 142,114 171,98 229,94 258,118 287,134 345,142"/>' +
              '<g font-size="10.5" fill="var(--ink, #101826)" text-anchor="end">' +
              '<text x="50" y="194">0</text><text x="50" y="154">10</text><text x="50" y="114">20</text><text x="50" y="74">30</text><text x="50" y="34">40</text>' +
              '</g>' +
              '<g font-size="10.5" fill="var(--bad, #B93227)" text-anchor="start">' +
              '<text x="350" y="194">4.0</text><text x="350" y="154">5.0</text><text x="350" y="114">6.0</text><text x="350" y="74">7.0</text><text x="350" y="34">8.0</text>' +
              '</g>' +
              '<g font-size="10.5" fill="var(--ink, #101826)" text-anchor="middle">' +
              '<text x="55" y="206">0</text><text x="113" y="206">2</text><text x="171" y="206">4</text><text x="229" y="206">6</text><text x="287" y="206">8</text><text x="345" y="206">10</text>' +
              '</g>' +
              '<text x="200" y="222" font-size="10.5" text-anchor="middle" fill="var(--ink, #101826)">' + xl + '</text>' +
              '<text x="14" y="110" font-size="10.5" text-anchor="middle" fill="var(--accent, #0A6C7D)" transform="rotate(-90 14 110)">' + yl1 + '</text>' +
              '<text x="404" y="110" font-size="10.5" text-anchor="middle" fill="var(--bad, #B93227)" transform="rotate(90 404 110)">' + yl2 + '</text>' +
              '<g font-size="10" fill="var(--ink, #101826)">' +
              '<line x1="65" y1="236" x2="88" y2="236" stroke="var(--accent, #0A6C7D)" stroke-width="2.4"/><text x="93" y="239">' + leg1 + '</text>' +
              '<line x1="225" y1="236" x2="248" y2="236" stroke="var(--bad, #B93227)" stroke-width="2.2" stroke-dasharray="5 3"/><text x="253" y="239">' + leg2 + '</text>' +
              '</g></svg>';
          };
          return L(
            svg("Graph of ventilation rate and blood CO₂ against time", "Time / min", "Ventilation rate / breaths min⁻¹", "Blood CO₂ / kPa", "Ventilation rate", "Blood CO₂", "Exercise"),
            svg("時間に対する換気速度と血中CO₂のグラフ", "時間 / 分", "換気速度 / 回 min⁻¹", "血中CO₂ / kPa", "換気速度", "血中CO₂", "運動"),
            svg("通氣速率與血液 CO₂ 隨時間變化的圖表", "時間 / 分鐘", "通氣速率 / 次 min⁻¹", "血液 CO₂ / kPa", "通氣速率", "血液 CO₂", "運動")
          );
        })(),
        markscheme: [
          L("(a) ((32 − 14) ÷ 14) × 100 = 128.6% [accept 129%]",
            "(a) ((32 − 14) ÷ 14) × 100 = 128.6% [129%も可]",
            "(a) ((32 − 14) ÷ 14) × 100 = 128.6% [接受 129%]"),
          L("(b) When exercise stops at t = 6 min, muscles produce less CO₂ while elevated breathing continues to expel CO₂, so blood CO₂ falls (6.4 to 5.2 kPa) and blood pH rises back to normal",
            "(b) t = 6分で運動が止まると筋でのCO₂産生が減る一方、高い換気がCO₂を排出し続けるため、血中CO₂が下がり（6.4→5.2 kPa）、血液pHが正常に戻る",
            "(b) 在 t = 6 分鐘停止運動後，肌肉產生的 CO<sub>2</sub> 減少，同時較高通氣繼續排出 CO<sub>2</sub>，令血液 CO<sub>2</sub> 下降（6.4 至 5.2 kPa）及血液 pH 回升至正常"),
          L("(b) Chemoreceptors detect the fall in CO₂ / rise in pH and reduce stimulation of the breathing centre in the medulla oblongata",
            "(b) 化学受容器がCO₂低下／pH回復を感知し、延髄の呼吸中枢への刺激を減らす",
            "(b) 化學感受器偵測到 CO<sub>2</sub> 下降／pH 回升，減少對延髓呼吸中樞的刺激"),
          L("(b) Fewer impulses are sent to the diaphragm and intercostal muscles, so ventilation rate returns to 14 breaths min⁻¹ (negative feedback)",
            "(b) 横隔膜と肋間筋へのインパルスが減少し、換気速度が14回 min⁻¹に戻る（負のフィードバック）",
            "(b) 傳往橫膈膜與肋間肌的衝動減少，使通氣速率回落至 14 次 min<sup>−1</sup>（負反饋）")
        ],
        modelAnswer: L(
          "(a) Ventilation rate rises from 14 to 32 breaths min⁻¹: (32 − 14) ÷ 14 × 100 = 128.6% (129%). (b) Once exercise stops at t = 6 min, muscle respiration produces less CO₂ while rapid ventilation blows off the excess CO₂, dropping blood CO₂ from 6.4 back to 5.2 kPa and raising pH toward normal. Chemoreceptors reduce stimulation of the medulla oblongata breathing centre, which sends fewer impulses to the diaphragm and intercostal muscles, returning ventilation rate to 14 breaths min⁻¹.",
          "(a) 換気速度は14から32回 min⁻¹に増加した：(32 − 14) ÷ 14 × 100 = 128.6%（129%）。(b) t = 6分で運動が終わると、筋でのCO₂産生が減り、速い換気により余分なCO₂が排出されて血中CO₂が6.4から5.2 kPaへ戻り、pHも正常に戻る。化学受容器から延髄の呼吸中枢への刺激が減るため、横隔膜と肋間筋へのインパルスが減り、換気速度が元の14回 min⁻¹に戻る。",
          "(a) 通氣速率由 14 升至 32 次 min<sup>−1</sup>：(32 − 14) ÷ 14 × 100 = 128.6%（129%）。(b) 在 t = 6 分鐘停止運動後，肌肉產生的 CO<sub>2</sub> 減少而快速通氣把過量 CO<sub>2</sub> 排出，使血液 CO<sub>2</sub> 由 6.4 降至 5.2 kPa、pH 回升至正常。化學感受器減少對延髓呼吸中樞的刺激，傳往橫膈膜及肋間肌的衝動隨之減少，令通氣速率回復至 14 次 min<sup>−1</sup>。"
        )
      },
      {
        id: "c3-1-q11", type: "mcq", ahl: true, difficulty: 1, ref: "C3.1.17–19", paper: "1A",
        stem: L("Which pair correctly matches a qualitative and a quantitative observation in a seedling phototropism investigation?",
          "芽生えの光屈性の実験における定性的観察と定量的観察の正しい組み合わせはどれか。",
          "在幼苗向光性實驗中，哪一對正確配對定性觀察與定量觀察？"),
        options: [
          L("Qualitative: a labelled diagram showing bending below the shoot tip; Quantitative: measuring the angle of curvature in degrees",
            "定性的：茎の先端より下での屈曲を示すラベル付きの図／定量的：屈曲角を度（°）で測定",
            "定性：標示莖尖下方彎曲的標註圖；定量：以度數量度彎曲角度"),
          L("Qualitative: recording curvature angle in degrees; Quantitative: describing the seedling as green",
            "定性的：屈曲角を度で記録／定量的：芽生えが緑色であると記述",
            "定性：以度數記錄彎曲角度；定量：描述幼苗呈綠色"),
          L("Qualitative: calculating mean curvature angle across 20 seedlings; Quantitative: sketching the light source",
            "定性的：20個体の屈曲角の平均を計算／定量的：光源をスケッチ",
            "定性：計算 20 株幼苗的平均彎曲角度；定量：繪畫光源草圖"),
          L("Qualitative: measuring shoot height in millimetres; Quantitative: naming the phytohormone responsible",
            "定性的：茎の高さをミリメートルで測定／定量的：関与する植物ホルモン名を挙げる",
            "定性：以毫米量度莖高；定量：說出相關植物激素的名稱")
        ],
        answer: 0,
        explanation: L(
          "A is correct: qualitative observations describe visual/spatial features such as labelled diagrams of direction and bending zone, whereas quantitative observations record numerical measurements such as curvature angle in degrees. B, C and D swap or misclassify qualitative and quantitative data.",
          "Aが正解です。定性的観察は屈曲の向きや部位を示すラベル付き図などの記述的観察であり、定量的観察は屈曲角などの数値測定です。B・C・Dは定性と定量を逆にしたり誤分類したりしています。",
          "A 正確：定性觀察以標註圖等描述形態與彎曲部位，定量觀察則記錄彎曲角度等數值。B、C 和 D 混淆了定性與定量觀察。"
        )
      },
      {
        id: "c3-1-q12", type: "short", ahl: true, difficulty: 3, ref: "C3.1.17–18, C3.1.20", paper: "1B", commandTerm: "Deduce", marks: 5,
        stem: L("Oat coleoptile seedlings were exposed to unilateral blue light for 6 hours under five treatments (n = 20 per group; illustrative data). Positive curvature angles indicate bending towards the light. (a) State one variable that must be kept constant across all five groups. (b) Compare Groups 2 and 3 to deduce where lateral light is detected. (c) Deduce from Groups 4 and 5 how the growth signal travels below the tip, and name the membrane proteins responsible for establishing its lateral gradient.",
          "エンバクの子葉鞘の芽生えを5つの処理群（各群 n = 20、説明用データ）に分け、6時間一方向から青色光を当てた。正の屈曲角は光側への屈曲を示す。(a) 全5群で一定に保つべき変数を1つ挙げなさい。(b) 群2と群3を比較し、側方光がどこで感知されるかを推論しなさい。(c) 群4と群5から、成長信号が先端の下をどのように伝わるかを推論し、その横方向の濃度勾配を作る膜タンパク質の名称を答えなさい。",
          "燕麥胚芽鞘幼苗分成五組處理（每組 n = 20；示範數據），置於單側藍光下照射 6 小時。正彎曲角度代表朝向光源彎曲。(a) 說出一項五組均須保持不變的控制變量。(b) 比較第 2 組與第 3 組，推斷單側光在何處被感應。(c) 根據第 4 組與第 5 組，推斷生長訊號如何在頂端下方傳遞，並說出負責建立其橫向梯度的膜蛋白名稱。"),
        data: L(
          "<table><tr><th>Group</th><th>Treatment applied to coleoptile</th><th>Mean angle of curvature / ° (± SD)</th></tr><tr><td>1</td><td>Intact coleoptile (control)</td><td>+38 ± 4</td></tr><tr><td>2</td><td>Opaque foil cap covering shoot tip</td><td>+1 ± 2</td></tr><tr><td>3</td><td>Transparent glass cap covering shoot tip</td><td>+36 ± 5</td></tr><tr><td>4</td><td>Impermeable mica sheet inserted halfway on <strong>shaded</strong> side below tip</td><td>+2 ± 2</td></tr><tr><td>5</td><td>Impermeable mica sheet inserted halfway on <strong>illuminated</strong> side below tip</td><td>+35 ± 4</td></tr></table>",
          "<table><tr><th>群</th><th>子葉鞘への処理</th><th>平均屈曲角 / ° (± SD)</th></tr><tr><td>1</td><td>無処理（対照群）</td><td>+38 ± 4</td></tr><tr><td>2</td><td>先端を不透明なアルミ箔キャップで覆う</td><td>+1 ± 2</td></tr><tr><td>3</td><td>先端を透明なガラスキャップで覆う</td><td>+36 ± 5</td></tr><tr><td>4</td><td>先端の下の<strong>日陰側</strong>に不透過性の雲母片を半分挿入</td><td>+2 ± 2</td></tr><tr><td>5</td><td>先端の下の<strong>光側</strong>に不透過性の雲母片を半分挿入</td><td>+35 ± 4</td></tr></table>",
          "<table><tr><th>組別</th><th>對胚芽鞘施加的處理</th><th>平均彎曲角度 / ° (± SD)</th></tr><tr><td>1</td><td>完整胚芽鞘（對照組）</td><td>+38 ± 4</td></tr><tr><td>2</td><td>不透明錫紙帽遮蓋莖尖</td><td>+1 ± 2</td></tr><tr><td>3</td><td>透明玻璃帽罩住莖尖</td><td>+36 ± 5</td></tr><tr><td>4</td><td>於莖尖下方<strong>背光側</strong>半插入不透水雲母片</td><td>+2 ± 2</td></tr><tr><td>5</td><td>於莖尖下方<strong>向光側</strong>半插入不透水雲母片</td><td>+35 ± 4</td></tr></table>"
        ),
        markscheme: [
          L("(a) Light intensity / wavelength / duration of exposure / seedling age / species / temperature / moisture (any one)",
            "(a) 光の強さ・波長・照射時間・芽生えの齢・種・温度・水分（いずれか1つ）",
            "(a) 光強度／光波長／照射時間／幼苗年齡／物種／溫度／水分（任選其一）"),
          L("(b) Group 3 bends normally (+36°) while Group 2 does not bend (+1°), showing that light is detected at the shoot tip (and the cap itself does not stop bending)",
            "(b) 群3は正常に曲がり（+36°）、群2は曲がらない（+1°）ことから、光は茎の先端で感知される（キャップの物理的接触自体が妨げているのではない）と推論できる",
            "(b) 第 3 組正常彎曲（+36°）而第 2 組不彎曲（+1°），顯示光線由莖尖感應（而非帽蓋本身阻礙彎曲）"),
          L("(c) Blocking the shaded side prevents bending (+2° in Group 4) whereas blocking the illuminated side still allows bending (+35° in Group 5)",
            "(c) 日陰側を遮ると屈曲が止まり（群4で+2°）、光側を遮っても屈曲が起こる（群5で+35°）",
            "(c) 阻斷背光側會阻止彎曲（第 4 組 +2°），而阻斷向光側仍可彎曲（第 5 組 +35°）"),
          L("(c) Therefore the chemical signal (auxin) travels downwards along the shaded side from the tip to the elongation zone",
            "(c) したがって化学信号（オーキシン）は先端から伸長帯へ日陰側を通って下向きに移動する",
            "(c) 因此化學訊號（生長素）由頂端沿背光側向下傳遞至伸長區"),
          L("(c) Auxin efflux carriers / PIN proteins (repositioned laterally to the shaded-side membrane)",
            "(c) オーキシン排出輸送体／PINタンパク質（日陰側の細胞膜へ横方向に再配置される）",
            "(c) 生長素外排載體／PIN 蛋白（橫向重新定位至背光側細胞膜）")
        ],
        modelAnswer: L(
          "(a) Light intensity (or temperature, moisture, seedling age or exposure time) must be kept constant. (b) Covering the tip with an opaque cap (Group 2, +1°) stops bending, whereas a transparent cap (Group 3, +36°) allows almost normal curvature, showing that lateral light is detected at the shoot tip. (c) Inserting mica on the shaded side prevents bending (+2° in Group 4), while mica on the illuminated side has little effect (+35° in Group 5). Thus auxin moves down the shaded side from the tip, concentrated there by polar auxin efflux carriers (PIN proteins) repositioned to the shaded side of the plasma membrane.",
          "(a) 光の強さ（または温度・水分・芽生えの齢・照射時間）を一定に保つ。(b) 不透明キャップで先端を覆うと屈曲が止まり（群2、+1°）、透明キャップではほぼ正常に曲がる（群3、+36°）ことから、側方光は茎の先端で感知されるとわかる。(c) 日陰側に雲母片を挿入すると屈曲が止まり（群4、+2°）、光側に挿入してもほぼ影響がない（群5、+35°）ため、オーキシンは日陰側を通って下方へ移動すると推論できる。この偏りは日陰側の細胞膜へ移動したオーキシン排出輸送体（PINタンパク質）によって作られる。",
          "(a) 光強度（或溫度、水分、幼苗年齡、照射時間）必須保持不變。(b) 用不透明帽遮蓋頂端會阻止彎曲（第 2 組 +1°），而透明帽仍幾乎正常彎曲（第 3 組 +36°），證明單側光由莖尖感應。(c) 在背光側插入雲母片會阻止彎曲（第 4 組 +2°），插在向光側則影響甚微（第 5 組 +35°），故可推斷生長素沿背光側向下運輸，並由重新定位至背光側細胞膜的生長素外排載體（PIN 蛋白）建立濃度梯度。"
        )
      },
      {
        id: "c3-1-q13", type: "order", ahl: true, difficulty: 2, ref: "C3.1.20–21", paper: "1A",
        stem: L("Put the steps explaining positive phototropism in a plant shoot in the correct chronological order.",
          "植物の茎における正の光屈性の過程を正しい時間順に並べなさい。",
          "把解釋植物莖正向光性的步驟按正確時間先後排列。"),
        items: [
          L("Lateral light is detected at the shoot tip", "茎の先端で側方からの光が感知される", "莖尖感應到單側光"),
          L("PIN auxin efflux carriers reposition to the shaded side of the cell membrane", "PINオーキシン排出輸送体が細胞膜の日陰側へ再配置される", "PIN 生長素外排載體重新定位至細胞膜的背光側"),
          L("Auxin accumulates at higher concentration on the shaded side below the tip", "先端より下の日陰側にオーキシンが高濃度で蓄積する", "生長素在頂端下方的背光側累積至較高濃度"),
          L("Auxin stimulates proton pumps to secrete H⁺ into the cell wall, loosening cellulose cross-links", "オーキシンがプロトンポンプを活性化して細胞壁へH⁺を分泌させ、セルロース架橋を緩める", "生長素刺激質子泵把 H<sup>+</sup> 分泌入細胞壁，鬆弛纖維素交聯"),
          L("Turgor pressure drives greater cell elongation on the shaded side, bending the shoot towards the light", "膨圧により日陰側の細胞が大きく伸長し、茎が光へ向かって曲がる", "膨壓推動背光側細胞更大幅度伸長，使莖朝向光源彎曲")
        ],
        explanation: L(
          "Light detection at the tip triggers lateral PIN redistribution, creating an auxin gradient towards the shaded side. Auxin then stimulates proton pumping, wall acidification/loosening and turgor-driven elongation.",
          "先端での光感知がPINタンパク質の横方向再配置を起こし、日陰側へのオーキシン勾配を作ります。その後オーキシンがプロトンポンプ、細胞壁の酸性化・弛緩、膨圧による伸長を引き起こします。",
          "莖尖感應光線觸發 PIN 蛋白橫向重排，建立朝向背光側的生長素梯度；接著生長素刺激質子泵運作、酸化並鬆弛細胞壁，使膨壓驅動細胞伸長。"
        )
      },
      {
        id: "c3-1-q14", type: "mcq", ahl: true, difficulty: 2, ref: "C3.1.20", paper: "1A",
        stem: L("Why does auxin require PIN efflux carriers to leave plant cells in a controlled direction?",
          "オーキシンが制御された方向へ植物細胞から出るためにPIN排出輸送体を必要とするのはなぜか。",
          "為何生長素需要透過 PIN 外排載體才能以受控方向離開植物細胞？"),
        options: [
          L("Once inside the cytoplasm, auxin becomes ionised and cannot diffuse back out across the lipid bilayer, so it exits only where PIN carriers are placed.",
            "細胞質に入るとオーキシンはイオン化してリン脂質二重層を拡散できなくなるため、PIN輸送体が配置された側からしか出られない。",
            "進入細胞質後生長素會離子化，無法自由擴散穿過磷脂雙分子層離開，只能從裝有 PIN 載體的一側排出。"),
          L("Auxin is a large polypeptide that must leave the cell by exocytosis through PIN vesicles.",
            "オーキシンは大きなポリペプチドであり、PIN小胞によるエキソサイトーシスで出なければならないため。",
            "生長素是大型多肽，必須經由 PIN 囊泡藉胞吐作用排出細胞。"),
          L("PIN proteins destroy auxin on the illuminated side of the shoot by enzymatic hydrolysis.",
            "PINタンパク質が光側のオーキシンを加水分解して破壊するため。",
            "PIN 蛋白透過酶促水解破壞向光側的生長素。"),
          L("Auxin can diffuse freely out of all sides of the membrane, so PIN proteins pump it back inside from the wall.",
            "オーキシンは膜のどの面からも自由に拡散して出るため、PINタンパク質が細胞壁から内部へ戻す必要がある。",
            "生長素可自由從細胞膜各方向擴散出去，因此 PIN 蛋白把它從細胞壁泵回細胞內。")
        ],
        answer: 0,
        explanation: L(
          "A is correct: protonated auxin enters easily, ionises inside the cytoplasm (becoming trapped inside the bilayer), and can exit only via polarly positioned PIN efflux carriers. B is wrong because auxin is a small molecule, not a polypeptide. C and D describe the wrong mechanism and wrong transport direction.",
          "Aが正解です。オーキシンは細胞質内でイオン化して脂質二重層を通れなくなるため、極性をもって配置されたPIN排出輸送体からのみ出られます。Bは低分子である点で誤り、CとDは分解や逆向きの輸送と誤解しています。",
          "A 正確：生長素進入細胞質後離子化而被困於膜內，只能經極性定位的 PIN 外排載體離開。B 錯誤，因生長素不是大型多肽；C 與 D 把機制與方向弄錯。"
        )
      },
      {
        id: "c3-1-q15", type: "match", ahl: true, difficulty: 2, ref: "C3.1.21–23", paper: "1A",
        stem: L("Match each plant signalling component with its direct action.",
          "植物の信号伝達に関わる各要素と、その直接の働きを組み合わせなさい。",
          "把各項植物訊號傳遞組件與其直接作用配對。"),
        pairs: [
          { left: L("Proton pumps (H⁺-ATPases)", "プロトンポンプ (H⁺-ATPase)", "質子泵 (H<sup>+</sup>-ATPase)"),
            right: L("Secrete H⁺ into the cell wall, loosening cellulose cross-links so turgor pressure elongates the cell", "細胞壁へH⁺を分泌してセルロース架橋を緩め、膨圧による細胞伸長を起こす", "把 H<sup>+</sup> 泵入細胞壁並鬆弛纖維素交聯，讓膨壓推動細胞伸長") },
          { left: L("PIN efflux carriers", "PIN排出輸送体", "PIN 外排載體"),
            right: L("Reposition to the shaded-side membrane to generate a lateral auxin concentration gradient", "日陰側の細胞膜へ移動し、横方向のオーキシン濃度勾配を作る", "重新定位至背光側細胞膜以建立橫向生長素濃度梯度") },
          { left: L("Cytokinin from root tips", "根端由来のサイトカイニン", "源自根尖的細胞分裂素"),
            right: L("Travels upward to promote axillary bud outgrowth and lateral branching", "上方へ移動し、腋芽の伸長と側枝の分岐を促進する", "向上運輸以促進腋芽生長與側枝分枝") },
          { left: L("Ethylene (ethene)", "エチレン（エテン）", "乙烯"),
            right: L("Triggers fruit-ripening enzymes while amplifying its own synthesis via positive feedback", "果実成熟の酵素を活性化しつつ、正のフィードバックで自身の合成も増幅する", "激活果實成熟酶，同時透過正反饋放大自身合成") }
        ],
        explanation: L(
          "PIN proteins build the auxin gradient; proton pumps acidify cell walls for elongation; root-derived cytokinin stimulates branching; and ethylene drives fruit ripening by positive feedback.",
          "PINタンパク質がオーキシン勾配を作り、プロトンポンプが細胞壁を酸性化して伸長させ、根のサイトカイニンが分岐を促し、エチレンが正のフィードバックで果実を熟させます。",
          "PIN 蛋白建立生長素梯度；質子泵酸化細胞壁促進伸長；來自根尖的細胞分裂素促進分枝；乙烯透過正反饋推動果實成熟。"
        )
      },
      {
        id: "c3-1-q16", type: "multi", ahl: true, difficulty: 2, ref: "C3.1.22", paper: "1A",
        stem: L("A gardener cuts off the apical shoot tip of a young dicotyledonous plant. Which changes are expected over the following two weeks? Select all that apply.",
          "園芸家が若い双子葉植物の茎の先端（頂芽）を切り落とした。その後2週間に起こると予想される変化はどれか。当てはまるものをすべて選びなさい。",
          "園丁剪去一株年輕雙子葉植物的莖頂（頂芽）。預計隨後兩星期會出現哪些變化？選出所有適用者。"),
        options: [
          L("Downward auxin supply from the shoot tip drops sharply.",
            "茎の先端からの下方へのオーキシン供給が大きく減少する。",
            "來自莖尖向下運輸的生長素供應急劇減少。"),
          L("Cytokinin moving upward from the root tips continues to reach the stem.",
            "根の先端から上方へ移動するサイトカイニンが引き続き茎に届く。",
            "由根尖向上運輸的細胞分裂素繼續到達莖部。"),
          L("Axillary (lateral) buds are released from inhibition and grow into side branches.",
            "腋芽（側芽）の抑制が解け、側枝へと成長する。",
            "腋芽（側芽）解除抑制並長成側枝。"),
          L("Root initiation is stimulated to twice its normal rate by extra shoot-tip auxin.",
            "茎先端からの過剰なオーキシンによって発根が通常の2倍に促進される。",
            "莖尖額外的生長素把生根速率刺激至正常的兩倍。")
        ],
        answer: [0, 1, 2],
        explanation: L(
          "Removing the shoot tip removes the main source of downward auxin (A), while upward cytokinin from the roots persists (B), lifting apical dominance so axillary buds sprout (C). Option D is false because cutting the tip reduces, rather than increases, shoot-derived auxin.",
          "茎の先端を除くと下方へのオーキシン供給源が失われ（A）、根から上るサイトカイニンは続くため（B）、頂芽優勢が解けて腋芽が伸びます（C）。先端を切ればオーキシンは減るためDは誤りです。",
          "剪去莖尖會減少向下的生長素來源（A），而來自根尖向上的細胞分裂素持續輸送（B），從而解除頂端優勢讓腋芽長成側枝（C）。D 錯誤，因為切除頂端會減少而非增加來自莖尖的生長素。"
        )
      },
      {
        id: "c3-1-q17", type: "short", ahl: true, difficulty: 3, ref: "C3.1.23", paper: "2", commandTerm: "Explain", marks: 4,
        stem: L("The graph shows ethylene (ethene) production rate and fruit firmness in harvested bananas over 8 days (illustrative data). (a) Describe the relationship between ethylene production and fruit firmness between Day 2 and Day 7. (b) Explain how positive feedback produces the steep rise in ethylene production and causes fruit softening.",
          "グラフは収穫したバナナにおける8日間のエチレン（エテン）産生速度と果実の硬さの変化を示している（説明用データ）。(a) 2日目から7日目の間の、エチレン産生速度と果実の硬さの関係を述べなさい。(b) 正のフィードバックがどのようにエチレン産生の急増と果実の軟化を引き起こすか説明しなさい。",
          "圖表顯示已採收香蕉在 8 天內的乙烯（ethene）產生速率與果實硬度變化（示範數據）。(a) 描述第 2 天至第 7 天期間乙烯產生與果實硬度之間的關係。(b) 解釋正反饋如何導致乙烯產生急劇上升及果實變軟。"),
        data: (function () {
          var svg = function (aria, xl, yl1, yl2, leg1, leg2) {
            return '<svg viewBox="0 0 420 245" style="width:100%;max-width:460px;height:auto" role="img" aria-label="' + aria + '">' +
              '<rect x="55" y="30" width="290" height="160" fill="none" stroke="var(--line, #D3DAE5)" stroke-width="1"/>' +
              '<g stroke="var(--line, #D3DAE5)" stroke-width="0.8" stroke-dasharray="2 4">' +
              '<line x1="55" y1="150" x2="345" y2="150"/><line x1="55" y1="110" x2="345" y2="110"/><line x1="55" y1="70" x2="345" y2="70"/>' +
              '</g>' +
              '<polyline fill="none" stroke="var(--ahl, #6238CC)" stroke-width="2.4" stroke-linejoin="round" points="55,186 127.5,182 200,166 236.25,138 272.5,86 308.75,42 345,34"/>' +
              '<polyline fill="none" stroke="var(--theme-c, #117347)" stroke-width="2.2" stroke-dasharray="5 3" stroke-linejoin="round" points="55,46 127.5,54 200,82 236.25,118 272.5,154 308.75,170 345,174"/>' +
              '<g font-size="10.5" fill="var(--ahl, #6238CC)" text-anchor="end">' +
              '<text x="50" y="194">0</text><text x="50" y="154">20</text><text x="50" y="114">40</text><text x="50" y="74">60</text><text x="50" y="34">80</text>' +
              '</g>' +
              '<g font-size="10.5" fill="var(--theme-c, #117347)" text-anchor="start">' +
              '<text x="350" y="194">0</text><text x="350" y="154">20</text><text x="350" y="114">40</text><text x="350" y="74">60</text><text x="350" y="34">80</text>' +
              '</g>' +
              '<g font-size="10.5" fill="var(--ink, #101826)" text-anchor="middle">' +
              '<text x="55" y="206">0</text><text x="127.5" y="206">2</text><text x="200" y="206">4</text><text x="272.5" y="206">6</text><text x="345" y="206">8</text>' +
              '</g>' +
              '<text x="200" y="222" font-size="10.5" text-anchor="middle" fill="var(--ink, #101826)">' + xl + '</text>' +
              '<text x="14" y="110" font-size="10.5" text-anchor="middle" fill="var(--ahl, #6238CC)" transform="rotate(-90 14 110)">' + yl1 + '</text>' +
              '<text x="404" y="110" font-size="10.5" text-anchor="middle" fill="var(--theme-c, #117347)" transform="rotate(90 404 110)">' + yl2 + '</text>' +
              '<g font-size="10" fill="var(--ink, #101826)">' +
              '<line x1="55" y1="236" x2="78" y2="236" stroke="var(--ahl, #6238CC)" stroke-width="2.4"/><text x="83" y="239">' + leg1 + '</text>' +
              '<line x1="225" y1="236" x2="248" y2="236" stroke="var(--theme-c, #117347)" stroke-width="2.2" stroke-dasharray="5 3"/><text x="253" y="239">' + leg2 + '</text>' +
              '</g></svg>';
          };
          return L(
            svg("Graph of ethylene production rate and fruit firmness over 8 days", "Time / days", "Ethylene / nmol g⁻¹ h⁻¹", "Fruit firmness / N", "Ethylene production", "Fruit firmness"),
            svg("8日間のエチレン産生速度と果実の硬さのグラフ", "時間 / 日", "エチレン / nmol g⁻¹ h⁻¹", "果実の硬さ / N", "エチレン産生速度", "果実の硬さ"),
            svg("8 天內乙烯產生速率與果實硬度的圖表", "時間 / 天", "乙烯 / nmol g⁻¹ h⁻¹", "果實硬度 / N", "乙烯產生速率", "果實硬度")
          );
        })(),
        markscheme: [
          L("(a) Negative relationship: as ethylene production rises steeply (4 to 74 nmol g⁻¹ h⁻¹ between Day 2 and Day 7), fruit firmness falls sharply (68 to 10 N)",
            "(a) 負の関係：2日目から7日目にかけエチレン産生速度が急増する（4から74 nmol g⁻¹ h⁻¹）につれ、果実の硬さは急激に低下する（68から10 N）",
            "(a) 負相關關係：在第 2 至第 7 天期間，隨着乙烯產生速率急升（4 升至 74 nmol g<sup>−1</sup> h<sup>−1</sup>），果實硬度大幅下降（68 降至 10 N）"),
          L("(b) Initial ethylene binds receptors in fruit cells and stimulates synthesis of even more ethylene",
            "(b) 少量のエチレンが果実細胞の受容体に結合し、さらに多くのエチレンの合成を刺激する",
            "(b) 最初的乙烯與果實細胞受體結合後，刺激細胞合成更多乙烯"),
          L("(b) This self-amplifying positive feedback loop causes ethylene production to accelerate exponentially",
            "(b) この自己増幅する正のフィードバックにより、エチレン産生が指数関数的に加速する",
            "(b) 這種自我放大的正反饋迴路令乙烯產生呈指數式加快"),
          L("(b) Ethylene also activates ripening enzymes (breaking down cell walls/pectin/cellulose), softening the fruit",
            "(b) エチレンは成熟酵素（細胞壁・ペクチン・セルロースを分解）も活性化し、果実を軟らかくする",
            "(b) 乙烯同時激活成熟酶（分解細胞壁／果膠／纖維素），使果實變軟")
        ],
        modelAnswer: L(
          "(a) Between Day 2 and Day 7, ethylene production and fruit firmness show an inverse relationship: ethylene surges from 4 to 74 nmol g⁻¹ h⁻¹ while fruit firmness falls from 68 N to 10 N. (b) Ethylene triggers positive feedback because it stimulates fruit cells to produce even more ethylene, amplifying its own concentration rapidly. At the same time, ethylene switches on genes for ripening enzymes that break down cell-wall components (such as cellulose and pectin), softening the fruit tissue.",
          "(a) 2日目から7日目にかけて、エチレン産生速度と果実の硬さは逆の関係を示す。エチレンは4から74 nmol g⁻¹ h⁻¹へ急増する一方、硬さは68 Nから10 Nへ低下する。(b) エチレンは果実細胞にさらなるエチレン合成を促すため正のフィードバックが起こり、濃度が急速に増幅される。同時にエチレンは細胞壁成分（セルロースやペクチンなど）を分解する成熟酵素の遺伝子を活性化し、果実を軟化させる。",
          "(a) 在第 2 天至第 7 天期間，乙烯產生與果實硬度呈相反變化：乙烯由 4 急升至 74 nmol g<sup>−1</sup> h<sup>−1</sup>，同時果實硬度由 68 N 降至 10 N。(b) 乙烯刺激果實細胞產生更多乙烯，透過正反饋迅速自我放大其濃度；與此同時，乙烯激活編碼成熟酶的基因，分解細胞壁成分（如纖維素和果膠），使果實組織變軟。"
        )
      }
    ]
  });
})();
