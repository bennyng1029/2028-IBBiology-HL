/* Guided lab: Molecular genetics (D1.1 DNA replication, D1.2 protein synthesis, D1.3 mutation and gene editing). Format: see SPEC.md "Labs (v2)". */
IB.registerLab({
  id: "genetics-molecular",
  order: 11,
  theme: "D",
  topics: ["D1.1", "D1.2", "D1.3"],
  title: {
    en: "Molecular genetics lab",
    ja: "分子遺伝学ラボ",
    zh: "分子遺傳學實驗室"
  },
  intro: {
    en: "Six guided steps tracing how DNA replicates semi-conservatively and is amplified by PCR and profiled on gels, how genes are transcribed and translated (plus eukaryotic splicing, insulin cleavage and proteasomes), and how mutations and CRISPR–Cas9 reshape sequences across SL and AHL (D1.1–D1.3).",
    ja: "DNAの半保存的複製・PCR・電気泳動プロファイリングから、転写・翻訳・鎌状赤血球症、真核生物のスプライシング・インスリン加工・プロテアソーム、さらに突然変異とCRISPR–Cas9・保存配列までをSLとAHLの6ステップで体験します（D1.1–D1.3）。",
    zh: "以六個引導步驟貫通 DNA 半保留複製、PCR 擴增與凝膠圖譜、轉錄與翻譯（及真核選擇性剪接、胰島素加工與蛋白酶體回收），以至基因突變、CRISPR–Cas9 編輯及保守序列（D1.1–D1.3，涵蓋 SL 與 AHL）。"
  },
  steps: [
    {
      title: {
        en: "Semi-conservative DNA replication, PCR & profiling",
        ja: "半保存的DNA複製・PCR・DNAプロファイリング",
        zh: "半保留 DNA 複製、PCR 與 DNA 圖譜"
      },
      ahl: false,
      refs: ["D1.1.2", "D1.1.4", "D1.1.5"],
      intro: {
        en: "<p>During semi-conservative replication, helicase breaks hydrogen bonds and two DNA polymerases build complementary strands (A–T, C–G), yielding daughter helices with one parent and one new strand. In biotechnology, PCR cycles heat-stable <em>Taq</em> polymerase through 95 °C, 58 °C and 72 °C to amplify DNA 2<sup>n</sup>-fold, and gel electrophoresis separates negatively charged fragments by size toward the positive anode.</p>",
        ja: "<p>半保存的複製では、ヘリカーゼが水素結合を切り、2つのDNAポリメラーゼが相補鎖（A–T、C–G）を合成して親鎖1本＋新鎖1本の娘DNAを生じます。PCRは耐熱性<em>Taq</em>ポリメラーゼで95 °C・58 °C・72 °Cを繰り返し2<sup>n</sup>倍に増幅し、ゲル電気泳動は負電荷のDNA断片を陽極側へ長さ別に分離します。</p>",
        zh: "<p>半保留複製由解旋酶斷開氫鍵，兩個 DNA 聚合酶按 A–T、C–G 合成互補鏈，使子代 DNA 各含一條舊鏈和一條新鏈。PCR 運用耐熱 <em>Taq</em> 聚合酶循環 95 °C、58 °C 與 72 °C 達致 2<sup>n</sup> 擴增，而凝膠電泳則按長度將帶負電的 DNA 片段推向正極分離。</p>"
      },
      widget: "dna-replication",
      options: { tab: 0 },
      task: {
        en: "Play the replication fork to completion and count the hydrogen bonds in A=T versus C≡G. Then switch to PCR (set n = 5 cycles) and finish in Gel electrophoresis to identify both the forensic suspect match and the biological father.",
        ja: "複製フォークを最後まで動かし、A=TとC≡Gの水素結合数の違いを確認しましょう。次にPCRモードでn = 5サイクル時のコピー数を確かめ、ゲル電気泳動で犯行現場の一致者と実父を特定しましょう。",
        zh: "播放複製叉至完成，比較 A=T 與 C≡G 的氫鍵數目。然後切換至 PCR 模式觀察 n = 5 循環的複本數，並在凝膠電泳模式分別找出罪案現場吻合疑犯及生父。"
      }
    },
    {
      title: {
        en: "5′→3′ directionality, Okazaki fragments & proofreading (AHL)",
        ja: "5′→3′方向性・岡崎フラグメント・DNA校正 (AHL)",
        zh: "5′→3′ 方向性、岡崎片段與校對修復 (AHL)"
      },
      ahl: true,
      refs: ["D1.1.6", "D1.1.7", "D1.1.8", "D1.1.9"],
      intro: {
        en: "<p>DNA polymerases only attach the 5′ phosphate of a free nucleotide to the free 3′ –OH of deoxyribose, synthesising strictly 5′→3′. Consequently, the leading strand forms continuously towards the fork from one RNA primer, whereas the lagging strand forms discontinuously away from the fork as Okazaki fragments. DNA primase, Pol III, Pol I and DNA ligase coordinate synthesis while Pol III proofreads mismatches.</p>",
        ja: "<p>DNAポリメラーゼは5′リン酸をデオキシリボースの3′–OHにしか付加できず、常に5′→3′方向に合成します。そのためリーディング鎖は複製フォーク向きに連続合成され、ラギング鎖は逆向きに岡崎フラグメントとして不連続合成されます。プライマーゼ、Pol III、Pol I、リガーゼが協調し、Pol IIIが塩基の誤りを校正します。</p>",
        zh: "<p>DNA 聚合酶只能將游離核苷酸的 5′ 磷酸接上脫氧核糖的 3′ –OH，故合成必為 5′→3′。前導鏈朝複製叉連續延伸，滯後鏈則背離複製叉不連續形成岡崎片段。引物酶、Pol III、Pol I 與連接酶協同完成複製，並由 Pol III 校對錯配。</p>"
      },
      widget: "dna-replication",
      options: { tab: 1 },
      task: {
        en: "Step through all four enzymes (DNA primase → Pol III → Pol I → DNA ligase) and watch where RNA primers and backbone nicks are resolved. Then inject a G–T mismatch and trigger Pol III exonuclease proofreading.",
        ja: "4つの酵素（DNAプライマーゼ → Pol III → Pol I → DNAリガーゼ）を順に選び、RNAプライマー除去と骨格ニック封鎖を追跡しましょう。続いてG–Tミスマッチを発生させ、Pol IIIの校正修復を実行しましょう。",
        zh: "依次點選四種複製酶（DNA 引物酶 → Pol III → Pol I → DNA 連接酶），追蹤 RNA 引物替換及骨架缺口封合。隨後觸發 G–T 錯配並執行 Pol III 核酸外切酶校對修復。"
      }
    },
    {
      title: {
        en: "From DNA to polypeptide & sickle cell anaemia",
        ja: "DNAからポリペプチドへ・鎌状赤血球症",
        zh: "由 DNA 至多肽鏈與鐮狀細胞貧血"
      },
      ahl: false,
      refs: ["D1.2.1", "D1.2.6", "D1.2.8", "D1.2.11"],
      intro: {
        en: "<p>RNA polymerase transcribes the DNA antisense/template strand into complementary mRNA (A→U, T→A, C↔G), leaving the DNA unchanged. At the ribosome, mRNA codons pair with tRNA anticodons across the E, P and A sites using the triplet, degenerate, universal genetic code. In sickle cell anaemia (Hb<sup>S</sup>), DNA GAG→GTG swaps polar glutamic acid (Glu) for non-polar valine (Val), aggregating haemoglobin into fibres under low O<sub>2</sub>.</p>",
        ja: "<p>RNAポリメラーゼがDNA鋳型鎖（アンチセンス鎖）を相補的mRNAへ転写し（A→U、T→A）、元のDNAはそのまま保たれます。リボソームのE・P・A部位でmRNAコドンとtRNAアンチコドンが対合して翻訳されます。鎌状赤血球症（Hb<sup>S</sup>）ではGAG→GTG置換により極性のGluが非極性のValに変わり、低O<sub>2</sub>下でヘモグロビンが繊維化します。</p>",
        zh: "<p>RNA 聚合酶以反義 DNA 模板鏈轉錄互補 mRNA（A→U、T→A），DNA 原封不動保留。核糖體利用 E、P、A 位點把密碼子與 tRNA 反密碼子配對翻譯。在鐮狀細胞貧血（Hb<sup>S</sup>）中，GAG→GTG 把極性谷氨酸 (Glu) 換成非極性纈氨酸 (Val)，在低氧下聚成血紅蛋白纖維。</p>"
      },
      widget: "protein-synthesis",
      options: { tab: 0 },
      task: {
        en: "Step through Transcription and Translation for Normal HbA, then switch to Sickle Cell HbS. Open Haemoglobin & RBC and toggle Low O<sub>2</sub> versus High O<sub>2</sub> to compare haemoglobin fibre formation and capillary blood flow.",
        ja: "正常HbAで転写と翻訳をステップ実行したあと、鎌状赤血球HbSへ切り替えましょう。「Hbと赤血球」ビューで高O<sub>2</sub>と低O<sub>2</sub>を切り替え、繊維形成と毛細血管の流れを比較しましょう。",
        zh: "先以正常 HbA 逐步運行轉錄與翻譯，再切換至鐮狀 HbS。在「血紅蛋白與紅血球」畫面對比高 O<sub>2</sub> 與低 O<sub>2</sub> 下纖維聚集及微血管流通情況。"
      }
    },
    {
      title: {
        en: "Alternative splicing, preproinsulin & proteasomes (AHL)",
        ja: "選択的スプライシング・プレプロインスリン・プロテアソーム (AHL)",
        zh: "選擇性剪接、前胰島素原與蛋白酶體 (AHL)"
      },
      ahl: true,
      refs: ["D1.2.15", "D1.2.16", "D1.2.18", "D1.2.19"],
      intro: {
        en: "<p>In eukaryotic nuclei, pre-mRNA receives a 5′ cap, 3′ poly-A tail and intron splicing; alternative exon splicing generates distinct protein isoforms from one gene. Newly translated polypeptides also undergo modification—such as preproinsulin losing its signal peptide, forming disulfide bonds into proinsulin, and excising C-peptide to yield active insulin—while proteasomes hydrolyse unneeded polypeptides back into reusable amino acids.</p>",
        ja: "<p>真核生物の核内ではpre-mRNAに5′キャップと3′ポリA尾部が付き、イントロンが除去されます。選択的スプライシングにより1遺伝子から複数のアイソフォームが生じます。さらにプレプロインスリンはシグナルペプチド切断とジスルフィド結合後にCペプチドを切除して成熟インスリンとなり、不要タンパク質はプロテアソームでアミノ酸へ再利用されます。</p>",
        zh: "<p>真核細胞核內前體 mRNA 經 5′ 加帽、3′ 加尾並切除內含子，選擇性剪接更能由同一基因產生多種異構體。多肽亦會進一步加工，例如前胰島素原切去訊號肽、形成二硫鍵並切除 C 肽成為成熟胰島素；過期或異常蛋白質則由蛋白酶體水解並回收氨基酸。</p>"
      },
      widget: "protein-synthesis",
      options: { tab: 1 },
      task: {
        en: "Compare Isoform A (skip Exon 3) against Isoform B (skip Exon 2). Then switch to Insulin processing to trace signal peptide and C-peptide removal, and finish with Proteasome recycling.",
        ja: "アイソフォームA（エクソン3除去）とB（エクソン2除去）を比較しましょう。次にインスリン加工モードでシグナルペプチドとCペプチドの切断を追い、最後にプロテアソームの再利用を確認しましょう。",
        zh: "比較異構體 A（跳過外顯子 3）與異構體 B（跳過外顯子 2）；隨後在胰島素加工模式追蹤訊號肽和 C 肽切除，並於蛋白酶體模式檢視氨基酸回收。"
      }
    },
    {
      title: {
        en: "Base substitutions vs frameshift mutations",
        ja: "塩基置換とフレームシフト突然変異",
        zh: "鹼基置換與移碼突變"
      },
      ahl: false,
      refs: ["D1.3.1", "D1.3.2", "D1.3.3", "D1.3.6"],
      intro: {
        en: "<p>Gene mutations alter DNA sequence by base substitution, insertion or deletion. Due to genetic code degeneracy, substitutions can be silent, missense or premature-stop nonsense. Insertions or deletions not in multiples of three cause frameshifts affecting every downstream codon, whereas 3-bp deletions stay in-frame. Mutations in germ cells are inherited across all offspring cells; somatic mutations remain restricted to mitotic clones.</p>",
        ja: "<p>遺伝子突然変異には塩基置換・挿入・欠失があります。遺伝暗号の縮重により置換はサイレント・ミスセンス・ナンセンス（早期終止）に分かれます。3の倍数以外の挿入・欠失は下流すべてを変えるフレームシフトを起こしますが、3塩基欠失は読み枠を保ちます。生殖細胞の変異は子孫の全細胞に遺伝し、体細胞変異は遺伝しません。</p>",
        zh: "<p>基因突變包括鹼基置換、插入與缺失。因密碼簡併性，置換可引致靜默、錯義或提前終止的無義突變；非 3 倍數的插入或缺失會導致改變下游所有密碼子的移碼突變，而 3 鹼基缺失則保持閱讀框。生殖細胞突變會遺傳予子代所有細胞，體細胞突變則只限於有絲分裂細胞群。</p>"
      },
      widget: "mutation-crispr",
      options: { tab: 0 },
      task: {
        en: "Compare Silent, Missense, Nonsense, +1 Insertion frameshift and 3-bp In-frame deletion on the 15-nt sequence, and click Codon #3 bases directly to test custom point mutations. Then toggle Somatic versus Germ cell to contrast inheritance.",
        ja: "サイレント・ミスセンス・ナンセンス・+1挿入・3塩基欠失を比較し、コドン3の塩基をクリックして独自の置換も試しましょう。その後、体細胞と生殖細胞を切り替えて遺伝の有無を比べましょう。",
        zh: "對比靜默、錯義、無義、+1 插入移碼與 3 鹼基整碼缺失，並直接點按第 3 密碼子鹼基測試不同點突變。再切換體細胞與生殖細胞比較遺傳後果。"
      }
    },
    {
      title: {
        en: "Gene knockout, CRISPR–Cas9 & conserved sequences (AHL)",
        ja: "遺伝子ノックアウト・CRISPR–Cas9・保存配列 (AHL)",
        zh: "基因敲除、CRISPR–Cas9 與保守序列 (AHL)"
      },
      ahl: true,
      refs: ["D1.3.8", "D1.3.9", "D1.3.10"],
      intro: {
        en: "<p>Gene knockout disables a target gene to reveal its function from phenotype changes. In CRISPR–Cas9 editing, a synthetic ~20-base guide RNA directs Cas9 endonuclease to make a double-strand cut for gene knockout or template-guided precision editing—raising ethical considerations around off-target cuts and germline edits. Conserved sequences (e.g. histone H4) are explained by purifying natural selection and/or slower local mutation rates.</p>",
        ja: "<p>遺伝子ノックアウトは標的遺伝子を不活性化して表現型から機能を調べます。CRISPR–Cas9では約20塩基の合成ガイドRNAがCas9を導き二本鎖切断を行い、ノックアウトや精密編集を可能にします（オフターゲットや生殖細胞系編集の倫理的課題あり）。ヒストンH4などの保存配列は純化自然選択や低い局所変異率という2つの仮説で説明されます。</p>",
        zh: "<p>基因敲除透過使目標基因失活來推斷其功能。CRISPR–Cas9 利用約 20 核苷酸合成引導 RNA 引導 Cas9 內切核酸酶進行雙鏈切割，達成敲除或模板精準編輯，同時引發脫靶與生殖系編輯的倫理討論。組蛋白 H4 等高度保守序列則由純化自然選擇及／或較低局部突變率假說解釋。</p>"
      },
      widget: "mutation-crispr",
      options: { tab: 1 },
      task: {
        en: "Run CRISPR–Cas9 with both Gene knockout and Precision edit outcomes while increasing gRNA mismatches to observe off-target risk. Then switch to Conserved sequences to compare Histone H4 against intron DNA under both evolutionary hypotheses.",
        ja: "CRISPR–Cas9でノックアウトと精密編集の両方を試し、ミスマッチ数を増やしてオフターゲット危険度を確認しましょう。次に保存配列モードでヒストンH4とイントロンを比較し、2つの仮説を検討しましょう。",
        zh: "在 CRISPR–Cas9 模式分別測試基因敲除與精準編輯，並調高錯配數觀察脫靶風險。最後切換至保守序列模式，對比組蛋白 H4 與內含子並檢視兩項演化假說。"
      }
    }
  ]
});
